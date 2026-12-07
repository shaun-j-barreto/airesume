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
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#FAF9F6",
          color: "#111113",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
        }}
      >
        <main style={{ maxWidth: 560, padding: "48px 24px" }}>
          <p
            style={{
              margin: 0,
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#BE123C",
            }}
          >
            Application error
          </p>
          <h1
            style={{
              margin: "16px 0 0",
              fontSize: 44,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              fontWeight: 400,
            }}
          >
            Shortlist could not load.
          </h1>
          <p
            style={{
              marginTop: 20,
              fontSize: 14,
              lineHeight: 1.6,
              color: "#52525B",
            }}
          >
            The application shell failed before the page could render. Retry,
            or reload the site. No uploaded file is retained.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: 28,
              height: 44,
              padding: "0 20px",
              border: 0,
              background: "#C2410C",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          {error.digest ? (
            <p
              style={{
                marginTop: 28,
                paddingTop: 14,
                borderTop: "1px solid #E4E2DC",
                fontSize: 9,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#52525B",
              }}
            >
              Error digest · {error.digest}
            </p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
