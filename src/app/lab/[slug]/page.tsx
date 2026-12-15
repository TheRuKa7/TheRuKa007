import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/lab"
        className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Lab
      </Link>

      <header className="mt-6 border-b border-[var(--line)] pb-6">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase text-[var(--accent-secondary)]">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.status}</span>
          <span>·</span>
          <span>{project.authorship}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl text-[var(--ink)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg text-[var(--muted)]">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-xs text-[var(--ink)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-8 space-y-6">
        {project.distinctionNote && (
          <div className="rounded-xl border border-[var(--accent)] bg-[var(--surface-elevated)] p-4 text-sm text-[var(--ink)]">
            {project.distinctionNote}
          </div>
        )}

        <section>
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            Overview
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink)]/90">
            {project.summary}
          </p>
        </section>

        <section>
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            Implementation
          </h2>
          <p className="mt-2 text-base leading-relaxed text-[var(--ink)]/90">
            {project.implementation}
          </p>
        </section>

        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
            Honest Reflection
          </h2>
          <p className="mt-2 font-display text-2xl italic leading-snug text-[var(--ink)]">
            “{project.reflection}”
          </p>
        </section>

        {project.repoUrl && (
          <div className="pt-2">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              Inspect Repository on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
