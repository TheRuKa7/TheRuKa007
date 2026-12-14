"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal, X } from "lucide-react";
import { useMachineStore } from "@/store/machine-store";
import { PROFILE } from "@/content/profile";
import { CASE_STUDIES } from "@/content/work";
import { PROJECTS } from "@/content/projects";

export function HiddenTerminal() {
  const router = useRouter();
  const open = useMachineStore((s) => s.terminalOpen);
  const setOpen = useMachineStore((s) => s.setTerminalOpen);
  const toggleTheme = useMachineStore((s) => s.toggleTheme);
  const theme = useMachineStore((s) => s.theme);
  const earnedTokens = useMachineStore((s) => s.earnedTokens);
  const railwayUnlocked = useMachineStore((s) => s.railwayUnlocked);
  const resetProgress = useMachineStore((s) => s.resetProgress);
  const setResumeDrawerOpen = useMachineStore((s) => s.setResumeDrawerOpen);

  const [input, setInput] = useState("");
  const [log, setLog] = useState<string[]>([
    "Decision Machine Console v1.0 — type `help` to list commands.",
  ]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const push = (...lines: string[]) =>
      setLog((prev) => [...prev, `> ${raw}`, ...lines]);

    switch (cmd) {
      case "help":
        push(
          "Available: help, work, about, projects, resume, theme, contact, tokens, credits, reset, clear"
        );
        break;
      case "work":
        push(...CASE_STUDIES.map((c) => `  /work/${c.slug} — ${c.title} (${c.company})`));
        break;
      case "projects":
        push(...PROJECTS.map((p) => `  /lab/${p.slug} — ${p.title} [${p.status}]`));
        break;
      case "about":
        push(
          `${PROFILE.name} — ${PROFILE.positioning}`,
          `Currently at ${PROFILE.currentCompany}; previously ${PROFILE.previousCompanies.join(", ")}.`
        );
        break;
      case "resume":
        push("Opening Résumé Drawer (/resume/ai, /resume/saas, /resume/ops)...");
        setResumeDrawerOpen(true);
        break;
      case "theme":
        toggleTheme();
        push(`Switched workshop lighting from ${theme}.`);
        break;
      case "contact":
        push(
          `Email: ${PROFILE.email}`,
          `GitHub: ${PROFILE.socials.github}`,
          `LinkedIn: ${PROFILE.socials.linkedin}`
        );
        break;
      case "tokens":
        push(
          `Tokens earned (${earnedTokens.length}/3): ${
            earnedTokens.length ? earnedTokens.join(", ") : "none yet"
          }`,
          `2018 Railway Crossing unlock: ${railwayUnlocked ? "UNLOCKED" : "locked"}`
        );
        break;
      case "credits":
        push(
          "Opening /colophon — built with Next.js 16, React 19, Three.js/R3F, GLSL, Zustand."
        );
        setOpen(false);
        router.push("/colophon");
        break;
      case "reset":
        resetProgress();
        push("Machine challenge tokens and station progress reset.");
        break;
      case "clear":
        setLog([]);
        break;
      default:
        push(`Unknown command "${cmd}". Type \`help\`.`);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Workshop terminal"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[#111411] text-[#e8e5dc] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-white/70">
            <Terminal className="h-3.5 w-3.5 text-[#f45124]" />
            <span>decision-machine://console</span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close terminal"
            className="rounded p-1 text-white/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 space-y-1.5 overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed">
          {log.map((line, i) => (
            <pre key={i} className="whitespace-pre-wrap break-words text-white/85">
              {line}
            </pre>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono-tech text-xs"
        >
          <span className="text-[#f45124]">$</span>
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help"
            aria-label="Terminal command input"
            className="w-full bg-transparent text-white placeholder:text-white/35 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
