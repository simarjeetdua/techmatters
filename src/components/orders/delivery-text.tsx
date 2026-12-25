import { ExternalLink } from "@/components/external-link";

/** Turns https addresses in the owner's message into links. Everything else stays plain text. */
export function DeliveryText({ text }: { text: string }) {
  return (
    <p className="leading-7 break-words whitespace-pre-wrap">
      {text.split(/(https:\/\/[^\s]+)/).map((part, index) =>
        index % 2 === 1 ? (
          <ExternalLink key={index} href={part} className="text-primary underline underline-offset-4">
            {part}
          </ExternalLink>
        ) : (
          part
        ),
      )}
    </p>
  );
}
