import { ListingForm } from "@/components/admin/listing-form";
import { Messages } from "@/components/admin/messages";
import { Overview } from "@/components/admin/overview";
import { Team } from "@/components/admin/team";

const message = {
  id: "0123456789abcdef01234567",
  name: "Example Visitor",
  email: "visitor@example.com",
  subject: "A project for a clinic",
  message: "Could you build a booking site for a small clinic?",
  status: "new" as const,
  emailDelivered: true,
  createdAt: new Date("2026-12-25T10:00:00Z"),
};

/** Owner screens with sample data. Development only. */
export default function AdminPreview() {
  return (
    <div className="container-page py-10">
      <Overview
        summary={{ toCheck: 1, awaitingPayment: 2, sold: 3, receivedInr: 11000, newMessages: 1, published: 7, projects: 8 }}
      />
      <Messages messages={[message, { ...message, id: "1123456789abcdef01234567", subject: "Thank you", status: "replied" }]} />
      <div className="mt-10 divide-y border-y">
        <ListingForm project={{ slug: "prepflow", title: "PrepFlow", priceInr: 5000, published: true, featured: true }} />
        <ListingForm project={{ slug: "real-time-user-editor", title: "Real-Time User Editor", priceInr: 1000, published: false, featured: false }} />
      </div>
      <Team admins={[{ email: "helper@example.com", since: message.createdAt }]} canManage />
    </div>
  );
}
