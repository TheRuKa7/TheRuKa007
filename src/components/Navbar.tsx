"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Command,
  FileText,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useMachineStore } from "@/store/machine-store";
import { STATIONS } from "@/content/stations";
import { audioEngine } from "@/engine/audio-engine";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = useMachineStore((s) => s.theme);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);
  const visitedStations = useMachineStore((s) => s.visitedStations);
  const activeStation = useMachineStore((s) => s.activeStation);
  const toggleTheme = useMachineStore((s) => s.toggleTheme);
  const toggleSound = useMachineStore((s) => s.toggleSound);
  const setCommandPaletteOpen = useMachineStore((s) => s.setCommandPaletteOpen);
  const setResumeDrawerOpen = useMachineStore((s) => s.setResumeDrawerOpen);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand + 6-Station Progress */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-baseline gap-2 text-base font-medium tracking-tight text-[var(--ink)]"
          >
            <span className="font-display text-xl italic">Rushil Kaul</span>
            <span className="hidden font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] sm:inline">
              / Decision Machine
            </span>
          </Link>

          <div
            className="hidden items-center gap-1 rounded-full border border-[var(--line)] px-2 py-1 lg:flex"
            title={`${visitedStations.length} of ${STATIONS.length} machine stations explored`}
          >
            {STATIONS.map((s) => {
              const isCurrent = s.id === activeStation;
              const isVisited = visitedStations.includes(s.id);
              return (
                <span
                  key={s.id}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    isCurrent
                      ? "bg-[var(--accent)]"
                      : isVisited
                        ? "bg-[var(--accent-secondary)]"
                        : "bg-[var(--line)]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop Primary Navigation (4 destinations) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm transition-colors ${
                  active
                    ? "font-medium text-[var(--accent)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions & Preferences */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setResumeDrawerOpen(true);
              audioEngine.playRelayClick(soundEnabled);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Résumé</span>
          </button>

          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 font-mono-tech text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleTheme();
              audioEngine.playSwitchSnap(soundEnabled);
            }}
            aria-label={
              theme === "day"
                ? "Switch to Night Workshop theme"
                : "Switch to Day Workshop theme"
            }
            title={theme === "day" ? "Day Workshop" : "Night Workshop"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            {theme === "day" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute mechanical audio" : "Enable mechanical audio"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "Sound On" : "Sound Muted"}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:inline-flex"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[var(--muted)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[var(--ink)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-[var(--line)] pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCommandPaletteOpen(true);
                }}
                className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink)]"
              >
                Command Palette
              </button>
              <button
                type="button"
                onClick={toggleSound}
                className="rounded-full border border-[var(--line)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink)]"
              >
                {soundEnabled ? "Sound: On" : "Sound: Off"}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
