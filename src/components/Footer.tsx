"use client";

import Link from "next/link";
import { Terminal } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useMachineStore } from "@/store/machine-store";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function Footer() {
  const setTerminalOpen = useMachineStore((s) => s.setTerminalOpen);

  return (
    <footer className="no-print border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-2xl italic text-[var(--ink)]">
            Rushil Kaul — The Decision Machine
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            AI Product Manager at {PROFILE.currentCompany}. Previously{" "}
            {PROFILE.previousCompanies.join(" & ")}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CopyEmailButton />
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
          >
            GitHub
          </a>
          <Link
            href="/colophon"
            className="rounded-full border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
          >
            Colophon
          </Link>
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 py-2 font-mono-tech text-xs text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            <Terminal className="h-3.5 w-3.5" />
            Console (`)
          </button>
        </div>
      </div>
    </footer>
  );
}
