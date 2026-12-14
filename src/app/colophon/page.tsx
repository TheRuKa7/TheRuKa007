import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Colophon — Engineering & Architecture",
  description:
    "How The Decision Machine portfolio is engineered: 6-subsystem interaction framework, procedural Three.js/R3F world, rendering tiers, and accessibility.",
};

const SUBSYSTEMS = [
  {
    name: "1. Scene Director",
    file: "src/engine/scene-director.ts",
    role: "Interpolates camera coordinates and lookAt targets smoothly across the six stations without React re-renders.",
  },
  {
    name: "2. Signal Engine",
    file: "src/engine/signal-engine.ts",
    role: "Generates CatmullRomCurve3 signal paths, fork branches, and custom GLSL pulse shaders.",
  },
  {
    name: "3. Motion Director",
    file: "src/engine/motion-director.ts",
    role: "Centralizes frame-rate-independent damping, timing tokens, and prefers-reduced-motion behavior.",
  },
  {
    name: "4. Decision Simulator",
    file: "src/engine/decision-simulator.ts",
    role: "Evaluates deterministic product challenge tradeoffs while isolating illustrative simulations from verified historical metrics.",
  },
  {
    name: "5. Quality Manager",
    file: "src/engine/quality-manager.ts",
    role: "Probes WebGL support, reduced motion, save-data, viewport, and concurrency to pick high, standard, mobile, or static rendering tiers.",
  },
  {
    name: "6. Audio Engine",
    file: "src/engine/audio-engine.ts",
    role: "Synthesizes subtle opt-in Web Audio relay clicks and chimes (strictly muted by default).",
  },
];

export default function ColophonPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Return to Machine
      </Link>

      <h1 className="mt-6 font-display text-4xl text-[var(--ink)] sm:text-5xl">
        Engineering Colophon
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
        Built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4,
        Three.js & React Three Fiber, custom GLSL shaders, Lenis, Zustand, and
        Zod. Every essential route is statically pre-rendered and remains 100%
        usable with WebGL disabled.
      </p>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        {SUBSYSTEMS.map((sub) => (
          <div
            key={sub.name}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] p-5"
          >
            <h2 className="text-base font-semibold text-[var(--ink)]">
              {sub.name}
            </h2>
            <p className="mt-1 font-mono-tech text-[11px] text-[var(--accent-secondary)]">
              {sub.file}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              {sub.role}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
        <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
          Typography & Workshop Palette
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/90">
          Set in Instrument Serif, Geist Sans, and Geist Mono. Day Workshop uses
          Warm Porcelain (#F3F0E8), Carbon (#171916), Signal Orange (#F45124), and
          Deep Petrol (#14534B); Night Workshop transitions to Graphite
          (#101311).
        </p>
      </section>
    </div>
  );
}
