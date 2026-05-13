import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <section className="hero" style={{ textAlign: "center", paddingTop: 100 }}>
        <h1 style={{ fontSize: 80 }}>404</h1>
        <p style={{ marginBottom: 24 }}>This post doesn&apos;t exist — or it&apos;s still a draft.</p>
        <Link href="/" className="subscribe-btn">← Back to home</Link>
      </section>
    </main>
  );
}
