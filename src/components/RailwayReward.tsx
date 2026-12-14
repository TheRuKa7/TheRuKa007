"use client";

import { Award, RotateCcw, TrainFront } from "lucide-react";
import { SCENARIOS } from "@/content/scenarios";
import { useMachineStore } from "@/store/machine-store";

export function RailwayReward() {
  const earnedTokens = useMachineStore((s) => s.earnedTokens);
  const railwayUnlocked = useMachineStore((s) => s.railwayUnlocked);
  const resetProgress = useMachineStore((s) => s.resetProgress);
  const selectStation = useMachineStore((s) => s.selectStation);

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
            Discovery Progress · {earnedTokens.length} / {SCENARIOS.length} Tokens
          </p>
          <h3 className="mt-1 font-display text-2xl text-[var(--ink)]">
            Engraved Mechanical Token Tray
          </h3>
        </div>
        <button
          type="button"
          onClick={resetProgress}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1 font-mono-tech text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Progress
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {SCENARIOS.map((sc) => {
          const unlocked = earnedTokens.includes(sc.tokenName);
          return (
            <div
              key={sc.id}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 ${
                unlocked
                  ? "border-[var(--accent)] bg-[var(--surface)]"
                  : "border-dashed border-[var(--line)]"
              }`}
            >
              <Award
                className={`h-5 w-5 shrink-0 ${
                  unlocked ? "text-[var(--accent)]" : "text-[var(--muted)]"
                }`}
              />
              <div>
                <p className="font-mono-tech text-xs font-medium text-[var(--ink)]">
                  {sc.tokenName}
                </p>
                <p className="text-[11px] text-[var(--muted)]">
                  {unlocked ? "Engraved & locked in" : `Complete "${sc.title}"`}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {railwayUnlocked && (
        <div className="mt-5 rounded-xl border border-[var(--accent)] bg-[var(--surface)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <TrainFront className="h-5 w-5 text-[var(--accent)]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                All 3 Tokens Collected · 2018 Railway Crossing Unlocked
              </span>
            </div>
            <button
              type="button"
              onClick={() => selectStation("origin")}
              className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-medium text-[var(--accent-ink)]"
            >
              Lower Gate on 3D Machine
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
            In 2018, I soldered infrared sensors onto an Arduino board so a
            model railway barrier knew when to close—and when to hold open if a
            sensor drifted. Eight years later, the core question in AI product
            management is identical: when should the system act on its own, and
            when should it raise the gate for a human?
          </p>
        </div>
      )}
    </div>
  );
}
