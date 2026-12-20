"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          backgroundColor: "#f7f4ee",
          color: "#1b1916",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "48px 24px",
          maxWidth: "640px",
          margin: "0 auto",
        }}
      >
        <p style={{ color: "#9e2a1c", fontFamily: "monospace", fontSize: "13px" }}>
          COMSATS Bulletin · Recovery
        </p>
        <h1 style={{ fontSize: "30px", fontWeight: 500, marginTop: "8px" }}>
          Something went wrong while loading the page
        </h1>
        <p style={{ color: "#4e4941", marginTop: "12px", lineHeight: 1.6 }}>
          Reload to restore the application state. If the problem persists, verify the deployment
          logs.
        </p>
        {error.digest && (
          <p style={{ fontFamily: "monospace", fontSize: "12px", color: "#6c665c", marginTop: "12px" }}>
            Digest: {error.digest}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "20px",
            padding: "10px 18px",
            backgroundColor: "#9e2a1c",
            color: "#fbf9f5",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Reload application
        </button>
      </body>
    </html>
  );
}
