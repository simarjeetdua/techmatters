/**
 * The link every UPI app understands, as text for a QR code or a button on a phone.
 * Spaces must be %20: some UPI apps show the "+" that URLSearchParams writes.
 */
export function upiPaymentLink(payment: { upiId: string; payee: string; priceInr: number; reference: string }): string {
  const fields = {
    pa: payment.upiId,
    pn: payment.payee,
    am: payment.priceInr.toFixed(2),
    cu: "INR",
    tn: payment.reference,
  };
  return `upi://pay?${Object.entries(fields)
    .map(([key, value]) => `${key}=${encodeURIComponent(value).replace("%40", "@")}`)
    .join("&")}`;
}
