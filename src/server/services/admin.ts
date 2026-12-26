import "server-only";
import type { ListingInput } from "@/lib/validation/admin";
import { connectToDatabase } from "@/server/db/connection";
import { ContactMessage, Order, Project } from "@/server/db/models";
import type { ContactMessageRecord } from "@/server/db/models/contact-message";
import type { ProjectRecord } from "@/server/db/models/project";
import type { OwnerMessage, OwnerSummary, ProjectListing } from "@/types/admin";

export async function findOwnerSummary(): Promise<OwnerSummary> {
  await connectToDatabase();
  const [toCheck, awaitingPayment, sales, newMessages, published, projects] = await Promise.all([
    Order.countDocuments({ status: "checking" }),
    Order.countDocuments({ status: "awaiting-payment" }),
    Order.aggregate<{ count: number; total: number }>([
      { $match: { status: { $in: ["paid", "completed"] } } },
      { $group: { _id: null, count: { $sum: 1 }, total: { $sum: "$priceInr" } } },
    ]),
    ContactMessage.countDocuments({ status: "new" }),
    Project.countDocuments({ published: true }),
    Project.countDocuments(),
  ]);
  return {
    toCheck,
    awaitingPayment,
    sold: sales[0]?.count ?? 0,
    receivedInr: sales[0]?.total ?? 0,
    newMessages,
    published,
    projects,
  };
}

export async function findMessages(): Promise<OwnerMessage[]> {
  await connectToDatabase();
  const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(200).lean<ContactMessageRecord[]>();
  return messages
    .map(({ _id, name, email, subject, message, status, emailDelivered, createdAt }) => ({
      id: _id.toString(),
      name,
      email,
      subject,
      message,
      status,
      emailDelivered,
      createdAt,
    }))
    .sort((a, b) => Number(b.status === "new") - Number(a.status === "new"));
}

export async function setMessageStatus(id: string, status: "new" | "replied"): Promise<boolean> {
  await connectToDatabase();
  return (await ContactMessage.updateOne({ _id: id }, { status })).matchedCount === 1;
}

export async function findListings(): Promise<ProjectListing[]> {
  await connectToDatabase();
  const projects = await Project.find()
    .sort({ published: -1, featured: -1, title: 1 })
    .select("slug title priceInr published featured")
    .lean<ProjectRecord[]>();
  return projects.map(({ slug, title, priceInr, published, featured }) => ({
    slug,
    title,
    ...(priceInr && { priceInr }),
    published,
    featured,
  }));
}

/** Existing orders keep the price they were placed at. */
export async function updateListing(slug: string, listing: ListingInput): Promise<boolean> {
  await connectToDatabase();
  const { matchedCount } = await Project.updateOne({ slug }, { $set: listing });
  if (matchedCount === 1 && listing.published)
    await Project.updateOne({ slug, publishedAt: { $exists: false } }, { $set: { publishedAt: new Date() } });
  return matchedCount === 1;
}
