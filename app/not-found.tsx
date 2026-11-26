import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col justify-center py-24">
      <p className="eyebrow eyebrow-accent mb-5">Error 404</p>
      <h1 className="h-section">This page<br />doesn&apos;t exist.</h1>
      <p className="body-lg mt-6 max-w-md">The link may be broken or the page may have moved.</p>
      <Link href="/" className="btn btn-primary mt-10 self-start">Back to the portfolio →</Link>
    </main>
  );
}
