"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={label}
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setResult("copied"),
            () => setResult("failed"),
          )
        }
      >
        {result === "copied" ? <CheckIcon className="text-live" /> : <CopyIcon />}
      </Button>
      <span role="status" className="sr-only">
        {result === "copied" ? "Copied" : result === "failed" ? "Could not copy. Select the text instead." : ""}
      </span>
    </>
  );
}
