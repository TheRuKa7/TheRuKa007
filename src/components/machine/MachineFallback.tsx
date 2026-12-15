"use client";

import { STATIONS } from "@/content/stations";
import { useMachineStore } from "@/store/machine-store";
import { audioEngine } from "@/engine/audio-engine";

interface MachineFallbackProps {
  reason?: "loading" | "static" | "context-lost" | "error";
}

const NODE_COORDS: Record<string, { x: number; y: number }> = {
  origin: { x: 90, y: 215 },
  intelligence: { x: 205, y: 165 },
  exchange: { x: 335, y: 185 },
  network: { x: 340, y: 78 },
  workshop: { x: 105, y: 82 },
  signal: { x: 225, y: 52 },
};

export function MachineFallback({ reason = "loading" }: MachineFallbackProps) {
  const activeStation = useMachineStore((s) => s.activeStation);
  const activeForkChoice = useMachineStore((s) => s.activeForkChoice);
  const selectStation = useMachineStore((s) => s.selectStation);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[var(--surface)] p-4 sm:p-6">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] font-mono-tech">
        <span>Blueprint Schematic · 6 Stations</span>
        <span>
          {reason === "loading"
            ? "Initializing 3D"
            : reason === "static"
              ? "Schematic Mode"
              : "Fallback Active"}
        </span>
      </div>

      <svg
        viewBox="0 0 440 270"
        className="my-2 h-auto w-full"
        role="img"
        aria-label="Architectural schematic of The Decision Machine showing six interactive stations"
      >
        <defs>
          <pattern
            id="blueprint-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect
          x="12"
          y="12"
          width="416"
          height="246"
          rx="10"
          fill="url(#blueprint-grid)"
          stroke="var(--line)"
          strokeWidth="1.2"
        />

        {/* Signal Conduit Path */}
        <path
          d="M 90 215 Q 145 190 205 165 T 335 185 Q 355 130 340 78 Q 225 65 105 82 Q 160 40 225 52"
          fill="none"
          stroke="var(--accent-secondary)"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />

        {/* 3-Way Fork Highlight at Station 2 */}
        <path
          d={
            activeForkChoice === "continue"
              ? "M 205 165 Q 270 198 335 185"
              : activeForkChoice === "clarify"
                ? "M 205 165 Q 270 142 335 185"
                : "M 205 165 Q 145 120 105 82"
          }
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
        />

        {STATIONS.map((station) => {
          const pt = NODE_COORDS[station.id];
          const isActive = activeStation === station.id;
          return (
            <g
              key={station.id}
              onClick={() => {
                selectStation(station.id);
                audioEngine.playRelayClick(soundEnabled);
              }}
              className="cursor-pointer"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isActive ? 19 : 14}
                fill={isActive ? "var(--accent)" : "var(--surface-elevated)"}
                stroke={isActive ? "var(--accent)" : "var(--ink)"}
                strokeWidth="1.5"
              />
              <text
                x={pt.x}
                y={pt.y + 4}
                textAnchor="middle"
                fontSize="10"
                fontFamily="monospace"
                fill={isActive ? "var(--accent-ink)" : "var(--ink)"}
              >
                0{station.index}
              </text>
              <text
                x={pt.x}
                y={pt.y + 32}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fill="var(--ink)"
              >
                {station.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="flex items-center justify-between border-t border-[var(--line)] pt-2.5 text-xs text-[var(--muted)]">
        <span className="font-mono-tech">
          Fork: <strong className="text-[var(--ink)]">{activeForkChoice}</strong>
        </span>
        <span>Select any station node to inspect</span>
      </div>
    </div>
  );
}
