import { getScenarioById } from "@/content/scenarios";
import type { DecisionOption, DecisionScenario } from "@/types/portfolio";

export interface SimulationEvaluation {
  scenario: DecisionScenario;
  selectedOption: DecisionOption;
  isIllustrative: true;
  historicalContext: string;
}

/**
 * Pure deterministic simulation runner.
 * Separates hypothetical/illustrative decision outcomes from verified historical metrics.
 */
export function evaluateDecision(
  scenarioId: string,
  optionId: string
): SimulationEvaluation | null {
  const scenario = getScenarioById(scenarioId);
  if (!scenario) return null;

  const selectedOption = scenario.options.find((opt) => opt.id === optionId);
  if (!selectedOption) return null;

  return {
    scenario,
    selectedOption,
    isIllustrative: true,
    historicalContext: scenario.historicalContext,
  };
}
