import Link from "next/link";

import ThemeToggle from "../components/ThemeToggle";

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <div className="mb-4 flex justify-center"><ThemeToggle /></div>
        <h1 className="text-4xl font-bold">Page not found</h1>
        <p className="mt-2 text-[var(--muted)]">The page you’re looking for doesn’t exist.</p>
        <Link href="/" className="inline-block mt-6 underline">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
