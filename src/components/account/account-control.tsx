"use client";

import { UserButton, useAuth } from "@clerk/nextjs";
import { LayoutDashboardIcon, ReceiptIndianRupeeIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

/** Public pages are static, so this starts as "Sign in" and changes once the session is known. */
export function AccountControl() {
  const { isLoaded, isSignedIn, userId } = useAuth();
  if (isLoaded && isSignedIn) return <SignedInControl key={userId} />;
  return (
    <Button asChild variant="outline">
      <Link href="/sign-in">Sign in</Link>
    </Button>
  );
}

function SignedInControl() {
  const [admin, setAdmin] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    fetch("/admin/access", { signal: request.signal })
      .then((response) => response.json())
      .then((answer: { admin?: boolean }) => setAdmin(answer.admin === true))
      // Without an answer there is simply no link. The admin pages still open by address.
      .catch(() => {});
    return () => request.abort();
  }, []);

  return (
    <>
      {admin && (
        <Button asChild variant="outline">
          <Link href="/admin">
            <LayoutDashboardIcon aria-hidden="true" />
            <span className="max-sm:sr-only">Admin</span>
          </Link>
        </Button>
      )}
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
}
