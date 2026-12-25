/** For the owner only. Buyers see that payment is not open yet. */
export function UpiSetupNotice() {
  return (
    <div className="mt-8 max-w-2xl rounded-xl border border-primary/50 p-5 leading-7">
      <h2 className="font-medium">Buyers cannot pay yet</h2>
      <p className="mt-1 text-muted-foreground">
        Add your UPI ID as <code className="font-mono text-foreground">UPI_ID</code> in{" "}
        <code className="font-mono text-foreground">.env.local</code> and restart the site. The QR code and UPI button then
        appear on every unpaid order. Only you can see this message.
      </p>
    </div>
  );
}
