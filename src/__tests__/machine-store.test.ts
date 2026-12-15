import { beforeEach, describe, expect, it } from "vitest";
import { useMachineStore } from "@/store/machine-store";
import { SCENARIOS } from "@/content/scenarios";

describe("Machine Store", () => {
  beforeEach(() => {
    useMachineStore.getState().resetProgress();
  });

  it("tracks visited stations without duplicates", () => {
    const store = useMachineStore.getState();
    store.selectStation("origin");
    store.selectStation("origin");
    store.selectStation("network");

    const updated = useMachineStore.getState();
    expect(updated.activeStation).toBe("network");
    expect(updated.visitedStations).toContain("origin");
    expect(updated.visitedStations).toContain("network");
    expect(
      updated.visitedStations.filter((s) => s === "origin")
    ).toHaveLength(1);
  });

  it("awards mechanical tokens and unlocks 2018 railway crossing after 3 challenges", () => {
    for (const sc of SCENARIOS) {
      useMachineStore.getState().completeChallenge(sc.id);
    }

    const state = useMachineStore.getState();
    expect(state.completedChallenges).toHaveLength(3);
    expect(state.earnedTokens).toHaveLength(3);
    expect(state.railwayUnlocked).toBe(true);

    state.resetProgress();
    expect(useMachineStore.getState().railwayUnlocked).toBe(false);
    expect(useMachineStore.getState().earnedTokens).toHaveLength(0);
  });
});
