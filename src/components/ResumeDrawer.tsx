"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { RESUME_VARIANTS } from "@/content/experience";
import { useMachineStore } from "@/store/machine-store";

export function ResumeDrawer() {
  const open = useMachineStore((s) => s.resumeDrawerOpen);
  const setOpen = useMachineStore((s) => s.setResumeDrawerOpen);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Select a tailored résumé"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Document Drawer · 3 Pathways
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)]">
                Choose a résumé specialization
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Each pathway highlights the most relevant systems, commercial
                outcomes, and case studies—ready to inspect or save as a clean
                single-page PDF.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close résumé drawer"
              className="rounded-full border border-[var(--line)] p-2 text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {RESUME_VARIANTS.map((variant) => (
              <div
                key={variant.track}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                      Track · {variant.track.toUpperCase()}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-[var(--ink)]">
                      {variant.title}
                    </h3>
                  </div>
                  <FileText className="h-5 w-5 text-[var(--muted)]" />
                </div>

                <p className="mt-1 font-mono-tech text-xs text-[var(--muted)]">
                  {variant.headline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/85">
                  {variant.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {variant.coreSkills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                  <Link
                    href={`/resume/${variant.track}`}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    Open & Save PDF
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                    Print-ready A4
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-[var(--line)] pt-4 text-xs text-[var(--muted)]">
          Public editions omit personal phone numbers and confidential customer
          identifiers. Verified metrics only.
        </p>
      </div>
    </div>
  );
}
