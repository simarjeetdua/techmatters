import "server-only";
import { getServerEnv } from "@/lib/env/server";

export interface Email {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

/** Returns whether the email was accepted for sending. Never throws: the data it is about is already saved. */
export type EmailSender = (email: Email) => Promise<boolean>;

const RESEND_TEST_SENDER = "onboarding@resend.dev";

/** Logs name the kind of problem only, never an address or the text of an email. */
export const sendEmail: EmailSender = async (email) => {
  const env = getServerEnv();
  try {
    if (env.GMAIL_USER && env.GMAIL_APP_PASSWORD) return await sendWithGmail(email, env.GMAIL_USER, env.GMAIL_APP_PASSWORD);
    if (!env.RESEND_API_KEY) {
      console.warn("Email skipped: neither Gmail nor Resend is set up.");
      return false;
    }
    if (env.CONTACT_FROM_EMAIL === RESEND_TEST_SENDER && email.to !== env.CONTACT_TO_EMAIL) {
      console.warn("Email to a buyer skipped: set up Gmail, or verify a domain in Resend.");
      return false;
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `TechMatters <${env.CONTACT_FROM_EMAIL}>`,
        to: [email.to],
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.error(`Email failed: Resend answered ${response.status}.`);
    return response.ok;
  } catch (error) {
    const { code, name } = error as { code?: string; name?: string };
    console.error(`Email failed: ${code ?? name ?? "unknown error"}.`);
    return false;
  }
};

async function sendWithGmail({ to, subject, text, replyTo }: Email, user: string, pass: string): Promise<boolean> {
  const { createTransport } = await import("nodemailer");
  const transport = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
  await transport.sendMail({ from: { name: "TechMatters", address: user }, to: { name: "", address: to }, replyTo, subject, text });
  return true;
}

/** The owner's address stays on the server. Undefined until it is configured. */
export function ownerEmail(): string | undefined {
  return getServerEnv().CONTACT_TO_EMAIL;
}
