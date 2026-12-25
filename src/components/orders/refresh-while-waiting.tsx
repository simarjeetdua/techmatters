"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Checks for news every 30 seconds while the page is on screen, so nobody has to reload it. */
export function RefreshWhileWaiting() {
  const router = useRouter();
  useEffect(() => {
    const check = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = setInterval(check, 30_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [router]);
  return null;
}
