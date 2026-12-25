import { describe, expect, it } from "vitest";
import { parseServerEnv } from "@/lib/env/schema";
import { upiPaymentLink } from "@/lib/upi";
import { deliverySchema, orderReferenceSchema, utrSchema } from "@/lib/validation/purchase";

describe("UPI payments", () => {
  it("writes a link UPI apps can read", () => {
    const link = upiPaymentLink({ upiId: "name.x@okaxis", payee: "Asha & Sons", priceInr: 5000, reference: "TM-ABCDEFGH" });
    expect(link).toBe("upi://pay?pa=name.x@okaxis&pn=Asha%20%26%20Sons&am=5000.00&cu=INR&tn=TM-ABCDEFGH");
  });

  it("accepts only 12-digit references, ignoring spaces", () => {
    expect(utrSchema.parse(" 1234 5678 9012 ")).toBe("123456789012");
    for (const bad of ["", "12345678901", "1234567890123", "12345678901a"]) expect(utrSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects malformed order references and empty delivery text", () => {
    for (const good of ["TM-ABCDEFGH", "DL-ABCDEFGH"]) expect(orderReferenceSchema.safeParse(good).success).toBe(true);
    for (const bad of ["TM-ABC", "tm-abcdefgh", "TM-ABCDEFG1"]) expect(orderReferenceSchema.safeParse(bad).success).toBe(false);
    expect(deliverySchema.safeParse("   ").success).toBe(false);
  });

  it("checks the UPI ID and cleans the Gmail app password", () => {
    const base = { MONGODB_URI: "mongodb://localhost/x" };
    expect(parseServerEnv({ ...base, UPI_ID: "", UPI_NAME: "" })).toMatchObject({ UPI_NAME: "Simarjeet Singh Dua" });
    expect(parseServerEnv({ ...base, UPI_ID: "" }).UPI_ID).toBeUndefined();
    expect(parseServerEnv({ ...base, UPI_ID: "9876543210@ybl", GMAIL_APP_PASSWORD: "abcd efgh" })).toMatchObject({
      UPI_ID: "9876543210@ybl",
      GMAIL_APP_PASSWORD: "abcdefgh",
    });
    expect(() => parseServerEnv({ ...base, UPI_ID: "name@example.com" })).toThrow(/UPI_ID/);
  });
});
