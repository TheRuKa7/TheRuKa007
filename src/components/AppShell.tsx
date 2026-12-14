"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useMachineStore } from "@/store/machine-store";
import { prefersReducedMotion } from "@/engine/motion-director";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ResumeDrawer } from "@/components/ResumeDrawer";
import { HiddenTerminal } from "@/components/HiddenTerminal";

export function AppShell({ children }: { children: React.ReactNode }) {
  const theme = useMachineStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const store = useMachineStore.getState();
        store.setCommandPaletteOpen(!store.commandPaletteOpen);
        return;
      }

      if (e.key === "`" && !inInput) {
        e.preventDefault();
        const store = useMachineStore.getState();
        store.setTerminalOpen(!store.terminalOpen);
        return;
      }

      if (e.key === "Escape") {
        const store = useMachineStore.getState();
        if (store.commandPaletteOpen) store.setCommandPaletteOpen(false);
        if (store.resumeDrawerOpen) store.setResumeDrawerOpen(false);
        if (store.terminalOpen) store.setTerminalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <CommandPalette />
      <ResumeDrawer />
      <HiddenTerminal />
    </div>
  );
}
