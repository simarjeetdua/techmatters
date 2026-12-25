import "server-only";
import { createHash } from "node:crypto";
import type { ContactInput } from "@/lib/validation/contact";
import { connectToDatabase } from "@/server/db/connection";
import { ContactMessage } from "@/server/db/models";
import { ownerEmail, sendEmail, type EmailSender } from "./email";
import { withinHourlyLimit } from "./rate-limit";

const PER_VISITOR = 5;
// Caps what a distributed flood could send, so it cannot use up the email allowance.
const PER_HOUR = 40;

/** Saves first, then emails, so an email problem never loses a message. */
export async function submitContactMessage(
  input: ContactInput,
  visitorAddress: string,
  send: EmailSender = sendEmail,
): Promise<"saved" | "rate-limited"> {
  await connectToDatabase();
  // Only a short-lived hash of the address is stored.
  const visitor = createHash("sha256").update(visitorAddress).digest("hex").slice(0, 32);
  if (!(await withinHourlyLimit(`contact:${visitor}`, PER_VISITOR))) return "rate-limited";
  if (!(await withinHourlyLimit("contact:everyone", PER_HOUR))) return "rate-limited";

  const saved = await ContactMessage.create(input);
  const to = ownerEmail();
  const delivered =
    to !== undefined &&
    (await send({
      to,
      replyTo: input.email,
      subject: `[TechMatters] ${input.subject}`,
      text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
    }));
  if (delivered) await ContactMessage.updateOne({ _id: saved._id }, { emailDelivered: true });
  return "saved";
}
