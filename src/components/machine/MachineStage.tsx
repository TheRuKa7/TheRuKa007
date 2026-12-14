"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";
import { STATIONS, getStationById } from "@/content/stations";
import { useMachineStore } from "@/store/machine-store";
import {
  detectQualityTier,
  probeBrowserCapabilities,
} from "@/engine/quality-manager";
import { audioEngine } from "@/engine/audio-engine";
import { MachineFallback } from "@/components/machine/MachineFallback";

const DecisionMachineCanvas = dynamic(
  () => import("@/components/machine/DecisionMachineCanvas"),
  {
    ssr: false,
    loading: () => <MachineFallback reason="loading" />,
  }
);

export function MachineStage() {
  const activeStation = useMachineStore((s) => s.activeStation);
  const visitedStations = useMachineStore((s) => s.visitedStations);
  const selectStation = useMachineStore((s) => s.selectStation);
  const qualityTier = useMachineStore((s) => s.qualityTier);
  const setQualityTier = useMachineStore((s) => s.setQualityTier);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);
  const ready = useMachineStore((s) => s.machineInteractiveReady);

  const [forceSchematic, setForceSchematic] = useState(false);

  useEffect(() => {
    const caps = probeBrowserCapabilities();
    setQualityTier(detectQualityTier(caps));
  }, [setQualityTier]);

  const current = getStationById(activeStation);
  const effectiveTier = forceSchematic ? "static" : qualityTier;

  return (
    <div
      id="machine-stage"
      className="flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] shadow-[var(--shadow-soft)]"
    >
      {/* Machine Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-mono-tech">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              ready && effectiveTier !== "static"
                ? "bg-[var(--accent)]"
                : "bg-[var(--accent-secondary)]"
            }`}
            aria-hidden="true"
          />
          <span className="uppercase tracking-[0.12em] text-[var(--muted)]">
            Decision Machine · Station 0{current.index}/06
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-[var(--line)] px-2 py-0.5 font-mono-tech text-[10px] uppercase text-[var(--muted)] sm:inline-flex items-center gap-1">
            <Cpu className="h-3 w-3" />
            {effectiveTier}
          </span>
          <button
            type="button"
            onClick={() => setForceSchematic((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <Layers className="h-3 w-3" />
            {forceSchematic ? "Enable 3D" : "Schematic"}
          </button>
        </div>
      </div>

      {/* Interactive Canvas or Schematic */}
      <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
        {effectiveTier === "static" ? (
          <MachineFallback reason="static" />
        ) : (
          <DecisionMachineCanvas qualityTier={effectiveTier} />
        )}
      </div>

      {/* Station Switcher Rail */}
      <div
        className="grid grid-cols-3 gap-1.5 border-t border-[var(--line)] bg-[var(--surface)] p-2 sm:grid-cols-6"
        role="tablist"
        aria-label="Decision Machine Stations"
      >
        {STATIONS.map((station) => {
          const isActive = station.id === activeStation;
          const isVisited = visitedStations.includes(station.id);
          return (
            <button
              key={station.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                selectStation(station.id);
                audioEngine.playRelayClick(soundEnabled);
              }}
              className={`flex flex-col items-start rounded-lg border px-2.5 py-2 text-left transition-colors ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--surface-elevated)] text-[var(--ink)]"
                  : "border-transparent bg-transparent text-[var(--muted)] hover:border-[var(--line)] hover:text-[var(--ink)]"
              }`}
            >
              <div className="flex w-full items-center justify-between font-mono-tech text-[10px]">
                <span>0{station.index}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive
                      ? "bg-[var(--accent)]"
                      : isVisited
                        ? "bg-[var(--accent-secondary)]"
                        : "bg-[var(--line)]"
                  }`}
                />
              </div>
              <span className="mt-1 line-clamp-1 text-xs font-medium">
                {station.name.replace(/^The\s+/, "")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Museum Nameplate Caption */}
      <div className="flex flex-col justify-between gap-3 border-t border-[var(--line)] px-4 py-3.5 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--accent-secondary)]">
            {current.name} — {current.mechanism}
          </p>
          <p className="mt-0.5 text-sm text-[var(--muted)]">{current.story}</p>
        </div>
        <Link
          href={current.routeHref}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {current.routeLabel}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
