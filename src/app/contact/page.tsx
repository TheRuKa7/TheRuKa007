import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { RESUME_VARIANTS } from "@/content/experience";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact & Résumés",
  description:
    "Contact Rushil Kaul or download role-tailored résumés across AI Product Management, Enterprise SaaS, and Operations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
        The Signal · Direct Channels
      </p>
      <h1 className="mt-2 font-display text-4xl italic text-[var(--ink)] sm:text-5xl">
        What should we build next?
      </h1>
      <p className="mt-3 max-w-xl text-base text-[var(--muted)]">
        Currently building AI, Voice, and Procurement products at{" "}
        {PROFILE.currentCompany}. Open to high-ownership AI and product
        leadership conversations.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CopyEmailButton />
        <a
          href={`mailto:${PROFILE.email}`}
          className="rounded-full bg-[var(--ink)] px-5 py-2 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
        >
          Send Email
        </a>
        <a
          href={PROFILE.socials.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
        >
          LinkedIn <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
        >
          GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <section className="mt-14">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
          Three Role-Tailored Résumés
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {RESUME_VARIANTS.map((variant) => (
            <Link
              key={variant.track}
              href={`/resume/${variant.track}`}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 hover:border-[var(--accent)]"
            >
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  Track · {variant.track.toUpperCase()}
                </span>
                <h3 className="mt-2 font-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {variant.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {variant.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                View & Print PDF <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
