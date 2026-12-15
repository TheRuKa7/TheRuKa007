import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { EXPERIENCE, PRINCIPLES, TOOLS_STACK } from "@/content/experience";

export const metadata: Metadata = {
  title: "About — Becoming & Principles",
  description:
    "Career journey from a 2018 automated railway crossing to AI Product Management at Moglix, TestMu AI, and Quark.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
        About · Becoming & Principles
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)] sm:text-5xl">
        {PROFILE.name} — {PROFILE.headline}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)]">
        {PROFILE.positioning} Based in {PROFILE.location}.
      </p>

      {/* Experience Reverse Chronology */}
      <section className="mt-12">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
          Experience (Present → 2018)
        </h2>
        <div className="mt-4 space-y-4">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--ink)]">
                    {exp.company}
                  </h3>
                  <p className="text-sm text-[var(--muted)]">
                    {exp.role} · {exp.location}
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  {exp.period}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/90">
                {exp.summary}
              </p>

              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--muted)]">
                {exp.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {exp.relatedWorkSlugs.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--line)] pt-3">
                  {exp.relatedWorkSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
                    >
                      {slug} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="mt-14">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
          Product Principles
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p.number}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5"
            >
              <span className="font-mono-tech text-xs text-[var(--accent)]">
                {p.number}
              </span>
              <h3 className="mt-1 font-display text-2xl text-[var(--ink)]">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools */}
      <section className="mt-14">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
          Tools & Craft
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {TOOLS_STACK.map((group) => (
            <div
              key={group.group}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/70 p-5"
            >
              <h3 className="text-sm font-semibold text-[var(--ink)]">
                {group.group}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
                {group.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
