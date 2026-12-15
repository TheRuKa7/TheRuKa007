import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { RESUME_VARIANTS, getResumeVariant } from "@/content/experience";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const dynamicParams = false;

export function generateStaticParams() {
  return RESUME_VARIANTS.map((r) => ({ track: r.track }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  const variant = getResumeVariant(track);
  if (!variant) return { title: "Résumé Not Found" };
  return {
    title: `${variant.title} Résumé`,
    description: variant.summary,
  };
}

export default async function ResumeTrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const variant = getResumeVariant(track);
  if (!variant) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Résumés
        </Link>

        <div className="flex items-center gap-2">
          {RESUME_VARIANTS.map((r) => (
            <Link
              key={r.track}
              href={`/resume/${r.track}`}
              className={`rounded-full border px-3 py-1 font-mono-tech text-xs uppercase ${
                r.track === variant.track
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border-[var(--line)] text-[var(--ink)]"
              }`}
            >
              {r.track}
            </Link>
          ))}
          <PrintResumeButton />
        </div>
      </div>

      <section className="print-sheet rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-8 shadow-sm">
        <header className="border-b border-[var(--line)] pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl text-[var(--ink)]">
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[var(--accent-secondary)]">
                {variant.title} — {variant.headline}
              </p>
            </div>
            <div className="text-right font-mono-tech text-xs text-[var(--muted)]">
              <p>{PROFILE.location}</p>
              <p>{PROFILE.email}</p>
              <p>github.com/TheRuKa7 · rushilkaul.com</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[var(--ink)]/90">
            {variant.summary}
          </p>
        </header>

        <div className="mt-6 space-y-6">
          <div>
            <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Experience
            </h2>
            <div className="mt-3 space-y-5">
              {variant.experienceBullets.map((item) => (
                <div key={`${item.company}-${item.role}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {item.role} · {item.company}
                    </h3>
                    <span className="font-mono-tech text-xs text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink)]/90">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Core Capabilities
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">
                {variant.coreSkills.join(" · ")}
              </p>
            </div>
            <div>
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Education
              </h2>
              <p className="mt-2 text-sm text-[var(--ink)]/90">
                {variant.education}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
