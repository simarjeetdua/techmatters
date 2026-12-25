"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Exercises the error page. */
export default function BrokenPage() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error("Deliberate test error");
  return (
    <div className="container-page py-16">
      <h1 className="mb-6 text-4xl font-semibold tracking-tight">Error page test</h1>
      <Button onClick={() => setBroken(true)}>Break this page</Button>
    </div>
  );
}
