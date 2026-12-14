"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useMachineStore } from "@/store/machine-store";
import { CASE_STUDIES } from "@/content/work";
import { PROJECTS } from "@/content/projects";
import { STATIONS } from "@/content/stations";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const open = useMachineStore((s) => s.commandPaletteOpen);
  const setOpen = useMachineStore((s) => s.setCommandPaletteOpen);
  const toggleTheme = useMachineStore((s) => s.toggleTheme);
  const toggleSound = useMachineStore((s) => s.toggleSound);
  const selectStation = useMachineStore((s) => s.selectStation);
  const setResumeDrawerOpen = useMachineStore((s) => s.setResumeDrawerOpen);
  const setTerminalOpen = useMachineStore((s) => s.setTerminalOpen);
  const theme = useMachineStore((s) => s.theme);
  const soundEnabled = useMachineStore((s) => s.soundEnabled);

  const [query, setQuery] = useState("");

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => {
      setOpen(false);
      router.push(href);
    };

    return [
      ...CASE_STUDIES.map((c) => ({
        id: `work-${c.slug}`,
        group: "Case Studies",
        label: c.title,
        hint: `${c.company} · ${c.track.toUpperCase()}`,
        action: () => go(`/work/${c.slug}`),
      })),
      ...STATIONS.map((s) => ({
        id: `station-${s.id}`,
        group: "Machine Stations",
        label: `0${s.index} · ${s.name}`,
        hint: s.mechanism,
        action: () => {
          selectStation(s.id);
          setOpen(false);
          router.push("/");
        },
      })),
      ...PROJECTS.map((p) => ({
        id: `lab-${p.slug}`,
        group: "Workshop & Lab",
        label: p.title,
        hint: `${p.year} · ${p.status}`,
        action: () => go(`/lab/${p.slug}`),
      })),
      {
        id: "action-resume-ai",
        group: "Résumés & Actions",
        label: "Open Résumé Drawer (AI / SaaS / Ops)",
        hint: "3 role variants",
        action: () => {
          setOpen(false);
          setResumeDrawerOpen(true);
        },
      },
      {
        id: "action-theme",
        group: "Preferences",
        label: `Switch to ${theme === "day" ? "Night" : "Day"} Workshop`,
        hint: "Theme",
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
      {
        id: "action-sound",
        group: "Preferences",
        label: soundEnabled ? "Mute Mechanical Audio" : "Enable Mechanical Audio",
        hint: "Web Audio",
        action: () => {
          toggleSound();
          setOpen(false);
        },
      },
      {
        id: "action-terminal",
        group: "Discovery",
        label: "Open Hidden Workshop Terminal",
        hint: "Shortcut: `",
        action: () => {
          setOpen(false);
          setTerminalOpen(true);
        },
      },
      {
        id: "action-colophon",
        group: "Discovery",
        label: "Read Engineering Colophon",
        hint: "/colophon",
        action: () => go("/colophon"),
      },
      {
        id: "action-contact",
        group: "Résumés & Actions",
        label: "Contact Rushil Kaul",
        hint: "/contact",
        action: () => go("/contact"),
      },
    ];
  }, [
    router,
    selectStation,
    setOpen,
    setResumeDrawerOpen,
    setTerminalOpen,
    soundEnabled,
    theme,
    toggleSound,
    toggleTheme,
  ]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q) ||
          item.hint.toLowerCase().includes(q)
      )
    : items;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-elevated)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a case study, station, résumé, or command..."
            aria-label="Search commands and pages"
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded-md p-1 text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="p-4 text-center text-sm text-[var(--muted)]">
              No matching command or route.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[var(--surface)]"
              >
                <div>
                  <span className="block text-sm font-medium text-[var(--ink)]">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {item.group}
                  </span>
                </div>
                <span className="font-mono-tech text-xs text-[var(--muted)]">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
