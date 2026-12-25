import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { Order, RateLimit } from "@/server/db/models";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import type { Email } from "@/server/services/email";
import {
  completeOrder,
  confirmPayment,
  createOrder,
  findOrder,
  findOrders,
  findOrdersForOwner,
  rejectPayment,
  reportPayment,
} from "@/server/services/orders";
import { seedProjects } from "../../scripts/seed-projects";

const OWNER = "owner@example.com";
const buyer = { name: "Buyer Name", email: "buyer@example.com", note: "A private note", slug: "worklance" };
let server: MongoMemoryServer;
let sent: Email[] = [];
const send = async (email: Email) => sent.push(email) > 0;
const to = (address: string) => sent.filter((email) => email.to === address);

async function order(clerkId = "user_a", input = buyer) {
  const result = await createOrder(input, clerkId, send);
  if (result.status !== "created") throw new Error(result.status);
  sent = [];
  return result.reference;
}

beforeAll(async () => {
  server = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  process.env.MONGODB_URI = server.getUri("techmatters_orders");
  process.env.CONTACT_TO_EMAIL = OWNER;
  process.env.UPI_ID = "example@invalid";
  await connectToDatabase();
  await createIndexes();
  await seedDatabase(seedProjects, []);
});

beforeEach(async () => {
  sent = [];
  await Promise.all([Order.deleteMany({}), RateLimit.deleteMany({})]);
});

afterAll(async () => {
  await disconnectFromDatabase();
  await server?.stop();
});

describe("orders", () => {
  it("takes the price from the database and emails the buyer and the owner", async () => {
    const tampered = { ...buyer, priceInr: 1 };
    const result = await createOrder(tampered, "user_a", send);
    expect(result).toMatchObject({ status: "created", reference: expect.stringMatching(/^TM-[A-Z2-9]{8}$/) });
    expect(await Order.findOne().lean()).toMatchObject({ priceInr: 1000, status: "awaiting-payment", buyerEmailed: true });
    expect(to(buyer.email)[0]?.text).toContain("WorkLance for ₹1,000");
    expect(to(OWNER)[0]?.text).toContain(buyer.note);
    expect(to(OWNER)[0]?.replyTo).toBe(buyer.email);
  });

  it("never repeats what a visitor typed in an email to the buyer address", async () => {
    await createOrder(buyer, "user_a", send);
    expect(JSON.stringify(to(buyer.email))).not.toMatch(/Buyer Name|private note/);
  });

  it("refuses projects that are not for sale", async () => {
    for (const slug of ["expensex", "missing"])
      expect(await createOrder({ ...buyer, slug }, "user_a", send)).toEqual({ status: "not-for-sale" });
    expect(sent).toHaveLength(0);
  });

  it("returns to the same unpaid order, and limits new ones", async () => {
    const first = await order();
    expect(await createOrder(buyer, "user_a", send)).toEqual({ status: "created", reference: first });
    expect(sent).toHaveLength(0);
    for (let i = 0; i < 4; i++) await order("user_a", { ...buyer, email: `other${i}@example.com` });
    expect(await createOrder({ ...buyer, email: "last@example.com" }, "user_a", send)).toEqual({ status: "rate-limited" });
  });

  it("shows an order only to the person who placed it", async () => {
    const reference = await order();
    expect((await findOrder(reference, "user_a"))?.title).toBe("WorkLance");
    expect(await findOrder(reference, "user_b")).toBeNull();
    expect(await findOrders("user_b")).toEqual([]);
    expect(await reportPayment(reference, "user_b", "123456789012", send)).toBe("unavailable");
  });

  it("does not treat a reported payment as paid", async () => {
    const reference = await order();
    expect(await reportPayment(reference, "user_a", "123456789012", send)).toBe("saved");
    const view = await findOrder(reference, "user_a");
    expect(view).toMatchObject({ status: "checking", utr: "123456789012" });
    expect(view?.delivery).toBeUndefined();
    expect(to(OWNER)[0]?.text).toContain("not proof of payment");
    expect(await reportPayment(reference, "user_a", "999999999999", send)).toBe("unavailable");
  });

  it("accepts a UPI reference for one order only, even at the same moment", async () => {
    const references = [await order("user_a"), await order("user_b")];
    const results = await Promise.all([
      reportPayment(references[0]!, "user_a", "123456789012", send),
      reportPayment(references[1]!, "user_b", "123456789012", send),
    ]);
    expect(results.sort()).toEqual(["saved", "used"]);
  });

  it("sends the code once the owner confirms, and only once", async () => {
    const reference = await order();
    await reportPayment(reference, "user_a", "123456789012", send);
    sent = [];
    expect(await confirmPayment(reference, "https://example.com/code.zip", send)).toBe(true);
    expect(to(buyer.email)[0]?.text).toContain("https://example.com/code.zip");
    expect(await findOrder(reference, "user_a")).toMatchObject({ status: "paid", delivery: "https://example.com/code.zip" });
    expect(await confirmPayment(reference, "again", send)).toBe(false);
    expect(await rejectPayment(reference, send)).toBe(false);
    expect(sent).toHaveLength(1);
  });

  it("is completed only by its buyer, only after payment, and keeps a dated history", async () => {
    const reference = await order();
    expect(await completeOrder(reference, "user_a", send)).toBe(false);
    await reportPayment(reference, "user_a", "123456789012", send);
    await rejectPayment(reference, send);
    await reportPayment(reference, "user_a", "123456789012", send);
    await confirmPayment(reference, "https://example.com/code.zip", send);
    expect(await completeOrder(reference, "user_b", send)).toBe(false);
    expect(await completeOrder(reference, "user_a", send)).toBe(true);
    expect(await confirmPayment(reference, "again", send)).toBe(false);
    const view = await findOrder(reference, "user_a");
    expect(view).toMatchObject({ status: "completed", delivery: "https://example.com/code.zip" });
    expect(view?.history.map(({ event }) => event)).toEqual([
      "placed",
      "payment-sent",
      "payment-not-found",
      "payment-sent",
      "payment-confirmed",
      "completed",
    ]);
    expect(view?.history.every(({ at }) => at instanceof Date)).toBe(true);
  });

  it("shows orders saved before history existed", async () => {
    const reference = await order();
    await Order.collection.updateOne({ reference }, { $unset: { history: 1 } });
    expect((await findOrder(reference, "user_a"))?.history).toHaveLength(1);
  });

  it("lets the buyer try again when the payment is not found, and frees the number", async () => {
    const reference = await order();
    await reportPayment(reference, "user_a", "123456789012", send);
    expect(await rejectPayment(reference, send)).toBe(true);
    const view = await findOrder(reference, "user_a");
    expect(view).toMatchObject({ status: "awaiting-payment", paymentNotFound: true });
    expect(view?.utr).toBeUndefined();
    expect(await reportPayment(await order("user_b"), "user_b", "123456789012", send)).toBe("saved");
  });

  it("keeps the order when emails fail, and tells the owner so", async () => {
    const result = await createOrder(buyer, "user_a", async () => false);
    expect(result.status).toBe("created");
    expect(await findOrdersForOwner()).toMatchObject([{ buyerEmailed: false, name: buyer.name }]);
  });
});
