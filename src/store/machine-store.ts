"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ForkChoice,
  QualityTier,
  RecruiterLens,
  StationId,
} from "@/types/portfolio";
import { SCENARIOS } from "@/content/scenarios";

export interface MachineState {
  activeStation: StationId;
  hoveredStation: StationId | null;
  visitedStations: StationId[];
  completedChallenges: string[];
  earnedTokens: string[];
  railwayUnlocked: boolean;
  theme: "day" | "night";
  soundEnabled: boolean;
  recruiterLens: RecruiterLens;
  commandPaletteOpen: boolean;
  terminalOpen: boolean;
  resumeDrawerOpen: boolean;
  qualityTier: QualityTier;
  activeForkChoice: ForkChoice;
  machineInteractiveReady: boolean;

  selectStation: (station: StationId) => void;
  setHoveredStation: (station: StationId | null) => void;
  completeChallenge: (scenarioId: string) => void;
  toggleTheme: () => void;
  setTheme: (theme: "day" | "night") => void;
  toggleSound: () => void;
  setRecruiterLens: (lens: RecruiterLens) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setTerminalOpen: (open: boolean) => void;
  setResumeDrawerOpen: (open: boolean) => void;
  setQualityTier: (tier: QualityTier) => void;
  setActiveForkChoice: (choice: ForkChoice) => void;
  setMachineInteractiveReady: (ready: boolean) => void;
  resetProgress: () => void;
}

const INITIAL_VISITED: StationId[] = ["intelligence"];

export const useMachineStore = create<MachineState>()(
  persist(
    (set) => ({
      activeStation: "intelligence",
      hoveredStation: null,
      visitedStations: INITIAL_VISITED,
      completedChallenges: [],
      earnedTokens: [],
      railwayUnlocked: false,
      theme: "day",
      soundEnabled: false,
      recruiterLens: "all",
      commandPaletteOpen: false,
      terminalOpen: false,
      resumeDrawerOpen: false,
      qualityTier: "standard",
      activeForkChoice: "clarify",
      machineInteractiveReady: false,

      selectStation: (station) =>
        set((state) => ({
          activeStation: station,
          visitedStations: state.visitedStations.includes(station)
            ? state.visitedStations
            : [...state.visitedStations, station],
        })),

      setHoveredStation: (station) => set({ hoveredStation: station }),

      completeChallenge: (scenarioId) =>
        set((state) => {
          const scenario = SCENARIOS.find((s) => s.id === scenarioId);
          if (!scenario) return state;

          const completedChallenges = state.completedChallenges.includes(
            scenarioId
          )
            ? state.completedChallenges
            : [...state.completedChallenges, scenarioId];

          const earnedTokens = state.earnedTokens.includes(scenario.tokenName)
            ? state.earnedTokens
            : [...state.earnedTokens, scenario.tokenName];

          const railwayUnlocked =
            completedChallenges.length >= SCENARIOS.length;

          return {
            completedChallenges,
            earnedTokens,
            railwayUnlocked,
          };
        }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "day" ? "night" : "day",
        })),

      setTheme: (theme) => set({ theme }),

      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),

      setRecruiterLens: (recruiterLens) => set({ recruiterLens }),

      setCommandPaletteOpen: (commandPaletteOpen) =>
        set({ commandPaletteOpen }),

      setTerminalOpen: (terminalOpen) => set({ terminalOpen }),

      setResumeDrawerOpen: (resumeDrawerOpen) => set({ resumeDrawerOpen }),

      setQualityTier: (qualityTier) => set({ qualityTier }),

      setActiveForkChoice: (activeForkChoice) => set({ activeForkChoice }),

      setMachineInteractiveReady: (machineInteractiveReady) =>
        set({ machineInteractiveReady }),

      resetProgress: () =>
        set({
          activeStation: "intelligence",
          visitedStations: INITIAL_VISITED,
          completedChallenges: [],
          earnedTokens: [],
          railwayUnlocked: false,
          activeForkChoice: "clarify",
        }),
    }),
    {
      name: "rushil-decision-machine-v1",
      partialize: (state) => ({
        activeStation: state.activeStation,
        visitedStations: state.visitedStations,
        completedChallenges: state.completedChallenges,
        earnedTokens: state.earnedTokens,
        railwayUnlocked: state.railwayUnlocked,
        theme: state.theme,
        recruiterLens: state.recruiterLens,
        activeForkChoice: state.activeForkChoice,
      }),
    }
  )
);
