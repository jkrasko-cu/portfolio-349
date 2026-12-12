// [Next] app/not-found.tsx renders for unknown URLs and whenever notFound()
// is called. Even an error page should still offer a way out.

import Link from "next/link";
import Bracket from "@/components/Bracket";

export default function NotFound() {
  return (
    <main
      id="main"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <p style={{ color: "var(--muted)" }}>&gt; cat ./this-page</p>
        <Bracket corners="diagonal">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 500,
              fontSize: "clamp(3rem, 12vw, 8rem)",
              margin: 0,
              lineHeight: 1,
            }}
          >
            404
          </h1>
        </Bracket>
        <p>No such file or directory.</p>
        <Link href="/">← back to ~</Link>
      </div>
    </main>
  );
}
