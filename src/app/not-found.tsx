import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-serif text-4xl font-semibold text-stone-900">Page not found</h1>
      <p className="mt-4 text-lg text-stone-600">
        That page doesn&apos;t exist. It may have moved when the site was updated.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Go to the home page
      </Link>
    </div>
  );
}
