"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/content/work";
import { useMachineStore } from "@/store/machine-store";
import type { RecruiterLens } from "@/types/portfolio";

const FILTERS: { id: RecruiterLens; label: string }[] = [
  { id: "all", label: "All Tracks (6)" },
  { id: "ai", label: "AI Systems (3)" },
  { id: "saas", label: "Enterprise SaaS (1)" },
  { id: "ops", label: "Operations & Marketplaces (2)" },
];

export function WorkIndexClient() {
  const recruiterLens = useMachineStore((s) => s.recruiterLens);
  const setRecruiterLens = useMachineStore((s) => s.setRecruiterLens);

  const visible =
    recruiterLens === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.track === recruiterLens);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
        Professional Case Studies
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)] sm:text-5xl">
        Decisions shipped in production
      </h1>
      <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
        Every case study covers the outcome, exact ownership boundaries,
        rejected alternatives, architecture flow, and verified impact.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setRecruiterLens(f.id)}
            aria-pressed={recruiterLens === f.id}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              recruiterLens === f.id
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--ink)]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((study) => (
          <Link
            key={study.slug}
            href={`/work/${study.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 transition-all hover:border-[var(--accent)]"
          >
            <div>
              <div className="flex items-center justify-between font-mono-tech text-xs text-[var(--muted)]">
                <span className="uppercase text-[var(--accent-secondary)]">
                  {study.company} · {study.track}
                </span>
                <span>{study.period}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                {study.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {study.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]/90">
                {study.outcome}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--line)] pt-4 text-xs">
              <span className="font-mono-tech text-[var(--ink)]">
                {study.headlineMetric}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-[var(--accent)]">
                Read 9-part breakdown
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
