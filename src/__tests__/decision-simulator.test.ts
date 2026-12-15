import { describe, expect, it } from "vitest";
import { evaluateDecision } from "@/engine/decision-simulator";
import { SCENARIOS } from "@/content/scenarios";

describe("Decision Simulator", () => {
  it("evaluates all three scenarios deterministically", () => {
    expect(SCENARIOS).toHaveLength(3);

    for (const scenario of SCENARIOS) {
      for (const option of scenario.options) {
        const res = evaluateDecision(scenario.id, option.id);
        expect(res).not.toBeNull();
        expect(res?.isIllustrative).toBe(true);
        expect(res?.selectedOption.id).toBe(option.id);
        expect(res?.historicalContext).toBe(scenario.historicalContext);
      }
    }
  });

  it("returns null for unknown scenario or option ids", () => {
    expect(evaluateDecision("nonexistent", "clarify")).toBeNull();
    expect(evaluateDecision("route-agent", "nonexistent")).toBeNull();
  });
});
