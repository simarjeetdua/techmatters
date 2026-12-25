"use client";

const pageStyle = {
  margin: 0,
  padding: "20vh 24px",
  background: "#0c0d10",
  color: "#f2f3f5",
  fontFamily: "system-ui, sans-serif",
};

// Replaces the root layout when it fails, so it cannot rely on the site's components or styles.
export default function GlobalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <html lang="en">
      <body style={pageStyle}>
        <title>TechMatters could not load</title>
        <h1>TechMatters could not load</h1>
        <p>Something failed on our side. Trying again often fixes it.</p>
        <button type="button" onClick={() => retry()} style={{ minHeight: 44, padding: "0 20px", font: "inherit" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
