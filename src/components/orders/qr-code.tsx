import { encode } from "uqr";

/** Drawn on the server as one SVG path, so it needs no image request and no browser JavaScript. */
export function QrCode({ text, label }: { text: string; label: string }) {
  // Dark on white with a clear border: scanners struggle with inverted codes.
  const { data, size } = encode(text, { ecc: "M", border: 3 });
  const path = data.flatMap((row, y) => row.flatMap((dark, x) => (dark ? [`M${x} ${y}h1v1h-1z`] : []))).join("");
  return (
    <svg role="img" aria-label={label} viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges" className="w-full rounded-xl">
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  );
}
