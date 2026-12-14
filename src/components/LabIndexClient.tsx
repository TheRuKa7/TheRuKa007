"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { getArchiveProjects, getFeaturedProjects } from "@/content/projects";

const CATEGORIES = ["all", "ai", "product", "systems", "hardware", "creative"] as const;

export function LabIndexClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const featured = getFeaturedProjects();
  const archive = getArchiveProjects();

  const filterList = (items: typeof archive) =>
    items.filter((p) => {
      const catMatch = category === "all" || p.category === category;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return catMatch && qMatch;
    });

  const visibleFeatured = filterList(featured);
  const visibleArchive = filterList(archive);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
        The Workshop & Project Archive
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)] sm:text-5xl">
        Prototypes, systems, and experiments
      </h1>
      <p className="mt-3 max-w-2xl text-base text-[var(--muted)]">
        Hands-on builds across AI orchestration, systems programming, hardware,
        and design—with clear authorship and status labels.
      </p>

      {/* Search & Category Filter */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search lab projects"
            className="w-full rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] py-2 pl-10 pr-4 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3 py-1 font-mono-tech text-xs uppercase transition-colors ${
                category === cat
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured */}
      <section className="mt-10">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
          Featured Builds
        </h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatured.map((p) => (
            <Link
              key={p.slug}
              href={`/lab/${p.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase text-[var(--muted)]">
                  <span>{p.year}</span>
                  <span>{p.status}</span>
                </div>
                <h3 className="mt-2 font-display text-3xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{p.tagline}</p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink)]/85">
                  {p.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
                <span className="font-mono-tech text-[11px] text-[var(--muted)]">
                  {p.stack.slice(0, 3).join(" · ")}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Archive */}
      <section className="mt-14">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
          Searchable Archive
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleArchive.map((p) => (
            <Link
              key={p.slug}
              href={`/lab/${p.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)]/70 p-5 transition-colors hover:border-[var(--accent)]"
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                  <span>{p.year}</span>
                  <span>{p.category}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                  {p.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                  {p.tagline}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                Details & reflection <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
