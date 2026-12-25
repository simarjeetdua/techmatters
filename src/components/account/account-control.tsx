"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { ReceiptIndianRupeeIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/** Public pages are static, so this starts as "Sign in" and changes once the session is known. */
export function AccountControl() {
  const { isLoaded, isSignedIn } = useAuth();
  if (isLoaded && isSignedIn) return (
      <>
        <Button asChild variant="ghost" size="icon">
          <Link href="/orders" aria-label="Your orders">
            <ReceiptIndianRupeeIcon />
          </Link>
        </Button>
        <UserButton>
        <UserButton.MenuItems>
          <UserButton.Link label="Your orders" labelIcon={<ReceiptIndianRupeeIcon className="size-4" />} href="/orders" />
        </UserButton.MenuItems>
        </UserButton>
      </>
    );
  return (
    <Button asChild variant="outline">
      <Link href="/sign-in">Sign in</Link>
    </Button>
  );
}
