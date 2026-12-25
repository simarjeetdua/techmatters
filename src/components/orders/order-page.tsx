import Link from "next/link";
import { Button } from "@/components/ui/button";
import { priceLabel } from "@/lib/labels";
import { upiPaymentLink } from "@/lib/upi";
import type { OrderView } from "@/types/order";
import { CopyButton } from "./copy-button";
import { DeliveryText } from "./delivery-text";
import { OrderDetails } from "./order-details";
import { OrderProgress } from "./order-progress";
import { PaymentForm } from "./payment-form";
import { QrCode } from "./qr-code";
import { ReceiptButton } from "./receipt-button";
import { RefreshWhileWaiting } from "./refresh-while-waiting";
import { UpiSetupNotice } from "./upi-setup-notice";

const headings = {
  "awaiting-payment": "Pay with UPI",
  checking: "Your payment is being checked",
  paid: "Your code is ready",
  completed: "Order completed",
} as const;

interface OrderPageProps {
  order: OrderView;
  payment: { upiId: string; payee: string } | null;
  /** The site owner is looking at an order of their own. */
  owner?: boolean;
}

export function OrderPage({ order, payment, owner = false }: OrderPageProps) {
  const waiting = order.status === "awaiting-payment";
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="text-sm text-muted-foreground">
        Order {order.reference} for{" "}
        <Link href={`/projects/${order.slug}`} className="text-foreground underline underline-offset-4">
          {order.title}
        </Link>
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {waiting && !payment ? "Your order is saved" : headings[order.status]}
      </h1>

      <OrderProgress status={order.status} className="mt-9" />
      {order.status === "checking" && <RefreshWhileWaiting />}

      <div className="mt-12">
        {waiting && payment && <Pay order={order} {...payment} />}
        {waiting && !payment && (
          <>
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              Payment is not open yet. The QR code to pay {priceLabel(order.priceInr)} by UPI will appear on this page. Your
              order stays saved until then.
            </p>
            {owner && <UpiSetupNotice />}
          </>
        )}
        {order.status === "checking" && (
          <div className="max-w-xl space-y-4 text-lg leading-8 text-muted-foreground">
            <p>
              You reported {priceLabel(order.priceInr)} with UPI reference{" "}
              <span className="font-mono text-foreground">{order.utr}</span>. Simarjeet checks each payment by hand, so this can
              take a while.
            </p>
            <p>This page and your email will show the result. You do not need to pay again.</p>
          </div>
        )}
        {(order.status === "paid" || order.status === "completed") && (
          <div className="max-w-2xl rounded-xl border bg-card p-6 sm:p-8">
            <h2 className="text-xl font-medium">Get your source code</h2>
            <div className="mt-3 text-muted-foreground">
              {order.delivery && <DeliveryText text={order.delivery} />}
            </div>
            {order.status === "paid" && <ReceiptButton reference={order.reference} />}
          </div>
        )}
      </div>
      <p className="mt-10 max-w-xl text-sm leading-6 text-muted-foreground">
        {order.buyerEmailed
          ? `The latest update was emailed to ${order.email}.`
          : `We could not email ${order.email}, so check this page for updates.`}{" "}
        <Link href="/orders" className="text-foreground underline underline-offset-4">
          All your orders
        </Link>
      </p>
      <OrderDetails order={order} />
    </div>
  );
}

function Pay({ order, upiId, payee }: { order: OrderView; upiId: string; payee: string }) {
  const price = priceLabel(order.priceInr);
  const link = upiPaymentLink({ upiId, payee, priceInr: order.priceInr, reference: order.reference });
  return (
    <>
      {order.paymentNotFound && (
        <p role="alert" className="mb-8 max-w-2xl rounded-xl border border-destructive/50 p-5 leading-7">
          No payment matched the UPI reference you entered. Check the number in your UPI app and enter it again.
        </p>
      )}
      <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <div className="stage mx-auto w-full max-w-[22rem]">
          <div className="stage-screen">
            <QrCode text={link} label={`QR code to pay ${price} to ${payee}`} />
          </div>
          <Button asChild size="lg" className="mt-4 hidden w-full pointer-coarse:inline-flex">
            <a href={link}>Pay {price} in a UPI app</a>
          </Button>
        </div>
        <ol className="space-y-10">
          <li>
            <h2 className="text-xl font-medium">1. Pay {price}</h2>
            <p className="mt-2 max-w-lg leading-7 text-muted-foreground">
              Scan the code with PhonePe, Google Pay, Paytm, BHIM or your bank&apos;s app. The amount is filled in for you.
            </p>
            <dl className="mt-5 max-w-lg divide-y border-y">
              <div className="flex min-h-14 items-center justify-between gap-4 py-2">
                <dt className="text-sm text-muted-foreground">UPI ID</dt>
                <dd className="flex items-center gap-1 font-mono text-sm break-all">
                  {upiId}
                  <CopyButton text={upiId} label="Copy the UPI ID" />
                </dd>
              </div>
              <div className="flex min-h-14 items-center justify-between gap-4 py-2">
                <dt className="text-sm text-muted-foreground">Name</dt>
                <dd>{payee}</dd>
              </div>
            </dl>
          </li>
          <li>
            <h2 className="text-xl font-medium">2. Enter the UPI reference</h2>
            <p className="mt-2 mb-5 max-w-lg leading-7 text-muted-foreground">
              After paying, open the payment in your app and copy its 12-digit number. It may be called UTR, UPI reference or
              UPI transaction ID.
            </p>
            <div className="max-w-sm">
              <PaymentForm reference={order.reference} />
            </div>
          </li>
        </ol>
      </div>
    </>
  );
}
