"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Award, CheckCircle2 } from "lucide-react";
import { evaluateDecision } from "@/engine/decision-simulator";
import { getScenarioById } from "@/content/scenarios";
import { useMachineStore } from "@/store/machine-store";
import { audioEngine } from "@/engine/audio-engine";

interface DecisionChallengeProps {
  scenarioId: string;
  compact?: boolean;
}

export function DecisionChallenge({
  scenarioId,
  compact = false,
}: DecisionChallengeProps) {
  const scenario = getScenarioById(scenarioId);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const completedChallenges = useMachineStore((s) => s.completedChallenges);
  const completeChallenge = useMachineStore((s) => s.completeChallenge);
  const selectStation = useMachineStore((s) => s.selectStation);
  const setActiveForkChoice = useMachineStore((s) => s.setActiveForkChoice);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);

  if (!scenario) return null;

  const isCompleted = completedChallenges.includes(scenario.id);
  const evaluation = selectedId
    ? evaluateDecision(scenario.id, selectedId)
    : null;

  const handleSelect = (optionId: string) => {
    const option = scenario.options.find((o) => o.id === optionId);
    if (!option) return;

    setSelectedId(optionId);
    selectStation(scenario.stationId);
    if (option.forkChoice) {
      setActiveForkChoice(option.forkChoice);
    }

    const wasDone = completedChallenges.includes(scenario.id);
    completeChallenge(scenario.id);
    if (wasDone) {
      audioEngine.playSwitchSnap(soundEnabled);
    } else {
      audioEngine.playTokenChime(soundEnabled);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
            Simulation · {scenario.title}
          </span>
          <span className="rounded-full border border-[var(--line)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--muted)]">
            Illustrative Model
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] ${
            isCompleted
              ? "bg-[var(--accent-secondary)] text-[var(--accent-ink)]"
              : "border border-[var(--line)] text-[var(--muted)]"
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-3 w-3" />
              Token Earned
            </>
          ) : (
            <>
              <Award className="h-3 w-3" />
              {scenario.tokenName}
            </>
          )}
        </span>
      </div>

      <p className="mt-3 text-base font-medium leading-snug text-[var(--ink)] sm:text-lg">
        {scenario.prompt}
      </p>

      <div
        className={`mt-4 grid gap-2.5 ${
          compact ? "sm:grid-cols-3" : "md:grid-cols-3"
        }`}
      >
        {scenario.options.map((opt) => {
          const active = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              aria-pressed={active}
              className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                active
                  ? "border-[var(--accent)] bg-[var(--surface)] shadow-xs"
                  : "border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink)]"
              }`}
            >
              <span className="text-sm font-semibold text-[var(--ink)]">
                {opt.label}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                {opt.shortDetail}
              </span>
            </button>
          );
        })}
      </div>

      {evaluation && (
        <div className="mt-4 space-y-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[var(--ink)]">
              {evaluation.selectedOption.outcome.summary}
            </p>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
              {scenario.contextNote}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[var(--muted)]">
            {evaluation.selectedOption.outcome.consequence}
          </p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5">
              <span className="block font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                Latency
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--ink)]">
                {evaluation.selectedOption.outcome.illustrativeMetrics.latency}
              </span>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5">
              <span className="block font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                Reliability
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--ink)]">
                {
                  evaluation.selectedOption.outcome.illustrativeMetrics
                    .reliability
                }
              </span>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5">
              <span className="block font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                Cost / Load
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--ink)]">
                {
                  evaluation.selectedOption.outcome.illustrativeMetrics
                    .costOrEffort
                }
              </span>
            </div>
            <div className="rounded-lg border border-[var(--line)] bg-[var(--bg)] p-2.5">
              <span className="block font-mono-tech text-[10px] uppercase text-[var(--muted)]">
                Trust
              </span>
              <span className="mt-0.5 block text-xs font-medium text-[var(--ink)]">
                {
                  evaluation.selectedOption.outcome.illustrativeMetrics
                    .trustImpact
                }
              </span>
            </div>
          </div>

          <div className="border-t border-[var(--line)] pt-3 text-xs leading-relaxed text-[var(--ink)]">
            <p className="font-medium">
              {evaluation.selectedOption.outcome.rushilComparison}
            </p>
            <p className="mt-1 text-[var(--muted)]">
              {evaluation.historicalContext}
            </p>
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-[var(--muted)]">
          Illustrative outcomes stay separate from verified historical data.
        </span>
        <Link
          href={`/work/${scenario.caseStudySlug}`}
          className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
        >
          Read case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
