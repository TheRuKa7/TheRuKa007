import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Circle } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/work";
import { DecisionChallenge } from "@/components/DecisionChallenge";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: study.title,
    description: study.outcome,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const related = study.relatedSlugs
    .map((s) => getCaseStudyBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Work
      </Link>

      <header className="mt-6 border-b border-[var(--line)] pb-8">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--accent-secondary)]">
          <span>{study.company}</span>
          <span>·</span>
          <span>{study.period}</span>
          <span>·</span>
          <span>{study.track.toUpperCase()}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl text-[var(--ink)] sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--muted)]">{study.subtitle}</p>

        <div className="mt-5 inline-flex items-center rounded-full border border-[var(--accent)] bg-[var(--surface-elevated)] px-4 py-1.5 font-mono-tech text-xs text-[var(--ink)]">
          {study.headlineMetric}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {/* 1. The outcome */}
        <section>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            01 · The Outcome
          </p>
          <p className="mt-2 text-lg leading-relaxed text-[var(--ink)]">
            {study.outcome}
          </p>
        </section>

        {/* 2. My ownership */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
            02 · My Ownership
          </p>
          <h2 className="mt-1 text-lg font-semibold text-[var(--ink)]">
            {study.ownership.role}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">
            {study.ownership.scope}
          </p>
          <p className="mt-2 text-xs text-[var(--muted)]">
            <strong>Boundaries:</strong> {study.ownership.boundaries}
          </p>
        </section>

        {/* 3. The problem */}
        <section>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            03 · The Problem
          </p>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink)]/90">
            {study.problem}
          </p>
        </section>

        {/* 4. The decision */}
        <section>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            04 · The Decision — {study.centralQuestion}
          </p>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink)]/90">
            {study.decision.summary}
          </p>
          <div className="mt-4 space-y-3">
            {study.decision.optionsConsidered.map((opt) => (
              <div
                key={opt.title}
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  opt.chosen
                    ? "border-[var(--accent)] bg-[var(--surface-elevated)]"
                    : "border-[var(--line)] bg-[var(--surface)]/50"
                }`}
              >
                {opt.chosen ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--muted)]" />
                )}
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    {opt.title}{" "}
                    {opt.chosen && (
                      <span className="ml-2 font-mono-tech text-[10px] uppercase text-[var(--accent)]">
                        Chosen Path
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {opt.tradeoff}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Try it yourself / Interactive Flow */}
        <section className="space-y-4">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
            05 · Try It Yourself & System Flow
          </p>
          {study.simulationId && (
            <DecisionChallenge scenarioId={study.simulationId} />
          )}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {study.architectureFlow.map((node) => (
              <div
                key={node.step}
                className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4"
              >
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  {node.step}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-[var(--ink)]">
                  {node.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. What shipped */}
        <section>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            06 · What Shipped
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink)]/90">
            {study.whatShipped.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 7. What changed */}
        <section>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            07 · What Changed
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ink)]/90">
            {study.whatChanged.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 8. What I learned */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
            08 · What I Learned
          </p>
          <p className="mt-2 font-display text-2xl italic leading-snug text-[var(--ink)]">
            “{study.whatILearned}”
          </p>
        </section>

        {/* 9. Related work */}
        <section className="border-t border-[var(--line)] pt-8">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
            09 · Related Work & Next
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 hover:border-[var(--accent)]"
              >
                <span className="font-mono-tech text-[10px] uppercase text-[var(--accent-secondary)]">
                  {rel.company}
                </span>
                <p className="mt-1 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {rel.title}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                  Open <ArrowUpRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
