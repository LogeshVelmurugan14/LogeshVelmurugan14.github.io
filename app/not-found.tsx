import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="label mb-4">Error 404</p>
      <h1 className="text-5xl md:text-7xl font-extrabold">Lost in the code.</h1>
      <p className="text-stone mt-4 max-w-md">This page doesn&apos;t exist. Head back and keep exploring.</p>
      <Link href="/" className="btn btn-gold mt-8">Back to home</Link>
    </main>
  );
}
