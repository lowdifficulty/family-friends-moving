import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="d2-wrap">
        <span className="d2-kicker">Page not found</span>
        <h1>This path doesn&apos;t lead anywhere yet.</h1>
        <p className="d2-tagline">Let&apos;s get you back on the journey.</p>
        <div className="d2-btns">
          <Link href="/" className="d2-btn">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
