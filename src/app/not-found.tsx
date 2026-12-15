import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
        Signal 404 · Misplaced Route
      </p>
      <h1 className="mt-3 font-display text-5xl text-[var(--ink)]">
        This signal left the track.
      </h1>
      <p className="mt-3 text-base text-[var(--muted)]">
        The relay could not resolve that destination. Route back to the main
        Decision Machine or explore the case studies.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Decision Machine
        </Link>
        <Link
          href="/work"
          className="rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
        >
          Browse Work
        </Link>
      </div>
    </div>
  );
}
