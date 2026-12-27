import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-heading text-4xl">Page not found</h1>
      <p className="mt-3">That card or page is not available.</p>
      <Link className="btn btn-primary mt-6" href="/">
        Back to TapCard
      </Link>
    </main>
  );
}
