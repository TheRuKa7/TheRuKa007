"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, FileText, Play } from "lucide-react";
import { PROFILE, CAPABILITIES } from "@/content/profile";
import { getPublicMetrics } from "@/content/metrics";
import { CASE_STUDIES } from "@/content/work";
import { EXPERIENCE } from "@/content/experience";
import { getFeaturedProjects } from "@/content/projects";
import { SCENARIOS } from "@/content/scenarios";
import { useMachineStore } from "@/store/machine-store";
import { MachineStage } from "@/components/machine/MachineStage";
import { DecisionChallenge } from "@/components/DecisionChallenge";
import { RailwayReward } from "@/components/RailwayReward";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import type { RecruiterLens } from "@/types/portfolio";

const LENS_OPTIONS: { id: RecruiterLens; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "ai", label: "AI Systems" },
  { id: "saas", label: "Enterprise SaaS" },
  { id: "ops", label: "Operations & Marketplaces" },
];

export function HomeClient() {
  const recruiterLens = useMachineStore((s) => s.recruiterLens);
  const setRecruiterLens = useMachineStore((s) => s.setRecruiterLens);
  const setResumeDrawerOpen = useMachineStore((s) => s.setResumeDrawerOpen);
  const selectStation = useMachineStore((s) => s.selectStation);

  const [hoveredMetricId, setHoveredMetricId] = useState<string | null>(null);
  const [activeChallengeTab, setActiveChallengeTab] = useState(SCENARIOS[0].id);

  const metrics = getPublicMetrics();
  const featuredProjects = getFeaturedProjects();

  const orderedStudies =
    recruiterLens === "all"
      ? CASE_STUDIES
      : [
          ...CASE_STUDIES.filter((c) => c.track === recruiterLens),
          ...CASE_STUDIES.filter((c) => c.track !== recruiterLens),
        ];

  const activeMetric =
    metrics.find((m) => m.id === hoveredMetricId) ?? metrics[0];

  return (
    <div className="workshop-grid">
      {/* SCENE 01 — INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] px-3 py-1 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>
                Currently at {PROFILE.currentCompany} · Previously{" "}
                {PROFILE.previousCompanies.join(" & ")}
              </span>
            </div>

            <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-[var(--ink)] sm:text-6xl">
              {PROFILE.headline}{" "}
              <span className="italic text-[var(--accent)]">
                {PROFILE.subheadline}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {PROFILE.positioning}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#selected-work"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                Explore my work
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#first-decision"
                onClick={() => selectStation("intelligence")}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
              >
                <Play className="h-3.5 w-3.5 text-[var(--accent)]" />
                Play with the machine
              </a>

              <button
                type="button"
                onClick={() => setResumeDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <FileText className="h-4 w-4 text-[var(--accent-secondary)]" />
                Résumé
              </button>
            </div>

            {/* Verified Outcomes Strip */}
            <div className="mt-9 rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {metrics.map((metric) => {
                  const active = activeMetric?.id === metric.id;
                  return (
                    <Link
                      key={metric.id}
                      href={`/work/${metric.caseStudySlug}`}
                      onMouseEnter={() => setHoveredMetricId(metric.id)}
                      onFocus={() => setHoveredMetricId(metric.id)}
                      className={`rounded-xl border p-2.5 transition-colors ${
                        active
                          ? "border-[var(--accent)] bg-[var(--surface)]"
                          : "border-transparent hover:border-[var(--line)]"
                      }`}
                    >
                      <span className="block font-display text-2xl text-[var(--ink)] tabular-nums">
                        {metric.value}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-[var(--muted)]">
                        {metric.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
              {activeMetric && (
                <p className="mt-3 border-t border-[var(--line)] pt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                  <strong className="font-mono-tech uppercase text-[var(--accent-secondary)]">
                    {activeMetric.value}:
                  </strong>{" "}
                  {activeMetric.definition}{" "}
                  <span className="font-mono-tech text-[11px]">
                    ({activeMetric.context})
                  </span>
                </p>
              )}
            </div>

            {/* Recruiter 30-second lens */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                Recruiter lens:
              </span>
              {LENS_OPTIONS.map((opt) => {
                const selected = recruiterLens === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRecruiterLens(opt.id)}
                    aria-pressed={selected}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Machine Column */}
          <div className="lg:col-span-6">
            <MachineStage />
          </div>
        </div>
      </section>

      {/* SCENE 02 — MAKE YOUR FIRST DECISION */}
      <section
        id="first-decision"
        className="border-t border-[var(--line)] bg-[var(--surface)]/65 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Scene 02 · Make Your First Decision
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)] sm:text-4xl">
                Operate the Intelligence Engine fork
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--muted)]">
              Selecting a control below physically pivots the 3-way routing
              paddle on the 3D machine and shows the modeled product tradeoff.
            </p>
          </div>

          <DecisionChallenge scenarioId="route-agent" />
        </div>
      </section>

      {/* SCENE 03 — SELECTED WORK */}
      <section
        id="selected-work"
        className="border-t border-[var(--line)] py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                Scene 03 · Selected Professional Work
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)] sm:text-4xl">
                Six product decisions across AI, SaaS & Operations
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              View all case studies
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {orderedStudies.map((study) => {
              const highlighted =
                recruiterLens !== "all" && study.track === recruiterLens;
              return (
                <Link
                  key={study.slug}
                  href={`/work/${study.slug}`}
                  className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] ${
                    highlighted
                      ? "border-[var(--accent)] bg-[var(--surface-elevated)] shadow-[var(--shadow-soft)]"
                      : "border-[var(--line)] bg-[var(--surface-elevated)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em]">
                      <span className="text-[var(--accent-secondary)]">
                        {study.company} · {study.track}
                      </span>
                      <span className="text-[var(--muted)]">{study.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-sm italic text-[var(--muted)]">
                      “{study.centralQuestion}”
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]/85">
                      {study.outcome}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs">
                    <span className="font-mono-tech text-[var(--ink)]">
                      {study.headlineMetric}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCENE 04 — BECOMING (REVERSE CHRONOLOGY) */}
      <section
        id="becoming"
        className="border-t border-[var(--line)] bg-[var(--surface)]/65 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Scene 04 · Becoming (Present → 2018)
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)] sm:text-4xl">
                From autonomous agents back to a 2018 Arduino gate
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Full career story & principles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={exp.id}
                className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    0{idx + 1} · {exp.period}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--ink)]">
                    {exp.company}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">{exp.role}</p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--ink)]/85 md:col-span-6">
                  {exp.summary}
                </p>

                <div className="md:col-span-3 md:text-right">
                  <span className="inline-block rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--muted)]">
                    {exp.artifactNote}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Capability Positioning Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 05 — THE WORKSHOP */}
      <section id="workshop" className="border-t border-[var(--line)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                Scene 05 · The Workshop
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)] sm:text-4xl">
                Hands-on prototypes & technical builds
              </h2>
            </div>
            <Link
              href="/lab"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Explore Lab & Archive
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/lab/${project.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    <span>{project.year}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    {project.tagline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                  Inspect build
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 06 — CHALLENGES HUB & CONTACT */}
      <section
        id="challenges"
        className="border-t border-[var(--line)] bg-[var(--surface)]/65 py-16"
      >
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Scene 06 · Playable Challenges & The Signal
              </p>
              <h2 className="mt-1 font-display text-3xl text-[var(--ink)] sm:text-4xl">
                Earn all three mechanical tokens
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCENARIOS.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    setActiveChallengeTab(sc.id);
                    selectStation(sc.stationId);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeChallengeTab === sc.id
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--line)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                  }`}
                >
                  {sc.title}
                </button>
              ))}
            </div>
          </div>

          <DecisionChallenge scenarioId={activeChallengeTab} compact />

          <RailwayReward />

          {/* Final Contact Banner */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                The Signal · Open for Product & AI Roles
              </p>
              <h2 className="mt-1 font-display text-3xl italic text-[var(--ink)] sm:text-4xl">
                What should we build next?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--muted)]">
                Reach out directly by email, inspect my GitHub repositories, or
                grab the role-tailored résumé that fits your team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton />
              <button
                type="button"
                onClick={() => setResumeDrawerOpen(true)}
                className="rounded-full bg-[var(--ink)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                Tailored Résumés
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
              >
                Contact page
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
