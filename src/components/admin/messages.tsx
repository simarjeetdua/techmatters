import { orderDate } from "@/lib/dates";
import type { OwnerMessage } from "@/types/admin";
import { MessageStatusForm } from "./message-status-form";

export function Messages({ messages }: { messages: OwnerMessage[] }) {
  if (messages.length === 0) return <p className="mt-10 text-muted-foreground">No messages yet.</p>;
  return (
    <ul className="mt-10 space-y-5">
      {messages.map((message) => (
        <li key={message.id} className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 className="text-xl font-medium break-words">{message.subject}</h2>
            <p className={message.status === "new" ? "text-primary" : "text-muted-foreground"}>
              {message.status === "new" ? "New" : "Done"}
            </p>
          </div>
          <p className="mt-2 text-sm leading-6 break-words text-muted-foreground">
            {message.name},{" "}
            <a
              href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
              className="text-foreground underline underline-offset-4"
            >
              {message.email}
            </a>
            <br />
            {orderDate(message.createdAt)}
            {!message.emailDelivered && ". This message was not emailed to you."}
          </p>
          <p className="mt-4 leading-7 break-words whitespace-pre-wrap">{message.message}</p>
          <MessageStatusForm id={message.id} done={message.status !== "new"} subject={message.subject} />
        </li>
      ))}
    </ul>
  );
}
