import { DecisionScenarioSchema, type DecisionScenario } from "@/types/portfolio";
import { z } from "zod";

const RAW_SCENARIOS: DecisionScenario[] = [
  {
    id: "route-agent",
    tokenName: "Relay Token I · Agent Routing",
    stationId: "intelligence",
    title: "Route the Agent",
    prompt:
      "An autonomous QA agent hits a checkout screen with two nearly identical 'Confirm' buttons. Confidence is 0.58. What should the system do?",
    contextNote:
      "Illustrative simulation — outputs reflect modeled tradeoff behavior, not production telemetry.",
    caseStudySlug: "kaneai",
    historicalContext:
      "Actual outcome: At TestMu AI, designing confidence-gated routing and uncertainty forks across KaneAI supported an $890K ARR portfolio without breaking developer trust.",
    options: [
      {
        id: "continue",
        label: "Continue automatically",
        shortDetail: "Pick the higher-scoring selector immediately without pausing.",
        forkChoice: "continue",
        outcome: {
          summary: "Fastest step completion, highest silent failure risk.",
          consequence:
            "The run finishes in under a second, but when confidence is 0.58 the agent clicks the wrong button ~35% of the time—causing flaky tests engineers delete.",
          illustrativeMetrics: {
            latency: "0.4s step time (Illustrative)",
            reliability: "64% pass stability (Illustrative)",
            costOrEffort: "Low token cost",
            trustImpact: "Erodes developer trust on false passes",
          },
          rushilComparison:
            "Rushil's call: Reserve blind auto-execution only for confidence > 0.88 on deterministic selectors.",
          recommended: false,
        },
      },
      {
        id: "clarify",
        label: "Ask for clarification",
        shortDetail: "Pause briefly with two highlighted candidates and let the user pick once.",
        forkChoice: "clarify",
        outcome: {
          summary: "Balanced autonomy—learns intent without losing momentum.",
          consequence:
            "Prompts the author inline with visual bounding boxes, stores the disambiguated anchor for future runs, and keeps token spend bounded.",
          illustrativeMetrics: {
            latency: "4.2s one-time pause (Illustrative)",
            reliability: "94% pass stability (Illustrative)",
            costOrEffort: "Optimal cost / accuracy",
            trustImpact: "High — engineer stays in control",
          },
          rushilComparison:
            "Rushil's call: Best default when intent is ambiguous—turns uncertainty into a durable test assertion.",
          recommended: true,
        },
      },
      {
        id: "escalate",
        label: "Escalate to a human",
        shortDetail: "Halt the autonomous run and hand full debug state to an operator.",
        forkChoice: "escalate",
        outcome: {
          summary: "Maximum safety, but introduces queue delay if overused.",
          consequence:
            "Protects production pipelines from bad assertions, though escalating minor UI ambiguity creates alert fatigue.",
          illustrativeMetrics: {
            latency: "Minutes to human review (Illustrative)",
            reliability: "98% accuracy (Illustrative)",
            costOrEffort: "High human review load",
            trustImpact: "Safe, but feels manual if triggered too often",
          },
          rushilComparison:
            "Rushil's call: Reserve full human escalation for environment failures, auth blocks, or irreversible actions.",
          recommended: false,
        },
      },
    ],
  },
  {
    id: "scale-network",
    tokenName: "Relay Token II · Regional Policy",
    stationId: "network",
    title: "Scale the Network",
    prompt:
      "Your procurement AI hits 20% automation in 1 pilot region. Expanding to 17 new regions surfaces conflicting tax rules and vendor caps. How do you scale?",
    contextNote:
      "Illustrative simulation — separates modeled platform dynamics from actual historical figures.",
    caseStudySlug: "procurement-ai-agents",
    historicalContext:
      "Actual outcome: Separating declarative regional rules from LLM reasoning lifted Moglix procurement AI adoption from 20% in 1 region to 60%+ across 18 regions.",
    options: [
      {
        id: "global-prompt",
        label: "Stuff all regional rules into one mega-prompt",
        shortDetail: "Keep a single prompt and append territory exceptions as text.",
        outcome: {
          summary: "Quick launch, brittle compliance under edge cases.",
          consequence:
            "Prompt instructions collide across territories, causing silent policy slips that force ops leads to turn automation off.",
          illustrativeMetrics: {
            latency: "Fast initial rollout (Illustrative)",
            reliability: "71% compliance (Illustrative)",
            costOrEffort: "High prompt token overhead",
            trustImpact: "Low — regional leads distrust black-box rules",
          },
          rushilComparison:
            "Rushil's call: Never rely on probabilistic text prompts for hard compliance or tax boundaries.",
          recommended: false,
        },
      },
      {
        id: "policy-guardrails",
        label: "Split deterministic policy gates + core AI agent",
        shortDetail: "Enforce regional rules in schema; let the agent reason on fuzzy catalog matching.",
        outcome: {
          summary: "Predictable compliance with scalable territory onboarding.",
          consequence:
            "Local operations teams configure their exact approval thresholds once, while the shared AI core handles RFQ drafting across all regions.",
          illustrativeMetrics: {
            latency: "1.1s policy + agent check (Illustrative)",
            reliability: "97% policy compliance (Illustrative)",
            costOrEffort: "One shared core across 18 regions",
            trustImpact: "High — ops retains deterministic veto",
          },
          rushilComparison:
            "Rushil's call: Shipped architecture—combining deterministic policy gates with AI matching drove adoption past 60%.",
          recommended: true,
        },
      },
      {
        id: "fork-18",
        label: "Build 18 independent regional agents",
        shortDetail: "Let engineering maintain custom codebases per territory.",
        outcome: {
          summary: "Strong local fit at the cost of crushing maintenance drag.",
          consequence:
            "Every core model upgrade has to be ported 18 times, slowing iteration velocity to a crawl.",
          illustrativeMetrics: {
            latency: "Slow feature cadence (Illustrative)",
            reliability: "89% local fit (Illustrative)",
            costOrEffort: "18× maintenance burden",
            trustImpact: "Uneven quality across regions",
          },
          rushilComparison:
            "Rushil's call: Rejected—declarative configuration scales far better than duplicated agent code.",
          recommended: false,
        },
      },
    ],
  },
  {
    id: "fix-funnel",
    tokenName: "Relay Token III · Commercial Funnel",
    stationId: "exchange",
    title: "Fix the Funnel",
    prompt:
      "Developer signups are healthy, but teams churn during setup before seeing their first visual diff—and high-intent users bounce off an opaque paywall. What changes?",
    contextNote:
      "Illustrative simulation — reflects modeled SaaS activation tradeoffs.",
    caseStudySlug: "saas-growth-pricing",
    historicalContext:
      "Actual outcome: At TestMu AI, aligning onboarding to first-value milestones and transparent usage triggers improved self-serve clarity across a 15,000+ customer platform.",
    options: [
      {
        id: "hard-lock",
        label: "Shorten trial to 3 days & gate behind sales",
        shortDetail: "Require a demo call before teams run CI integrations.",
        outcome: {
          summary: "Artificially boosts demo bookings while starving developer adoption.",
          consequence:
            "Engineers abandon evaluation before proving internal value, lowering qualified pipeline conversion.",
          illustrativeMetrics: {
            latency: "High sales friction (Illustrative)",
            reliability: "Low self-serve activation (Illustrative)",
            costOrEffort: "Heavy SDR burden",
            trustImpact: "Frustrates technical evaluators",
          },
          rushilComparison:
            "Rushil's call: Developer tools must prove utility in the terminal/CI before asking for a procurement meeting.",
          recommended: false,
        },
      },
      {
        id: "milestone-pricing",
        label: "Zero-config sandbox + usage-triggered upgrade",
        shortDetail: "Deliver an instant sample diff, then gate cleanly at team concurrency.",
        outcome: {
          summary: "Value precedes monetization; upgrades align with team growth.",
          consequence:
            "Developers verify accuracy in minutes and encounter transparent self-serve upgrade tiers only when scaling real CI pipelines.",
          illustrativeMetrics: {
            latency: "< 3m to first value (Illustrative)",
            reliability: "High activation completion (Illustrative)",
            costOrEffort: "Self-serve scalable",
            trustImpact: "High — fair, predictable pricing",
          },
          rushilComparison:
            "Rushil's call: Shipped approach—let users experience the core 'aha' moment before introducing commercial limits.",
          recommended: true,
        },
      },
      {
        id: "unlimited-free",
        label: "Make CI concurrency unlimited free forever",
        shortDetail: "Optimize purely for signups without monetization triggers.",
        outcome: {
          summary: "High usage growth, unsustainable compute margin.",
          consequence:
            "Infrastructure costs rise linearly with free CI runs while enterprise teams never feel urgency to convert.",
          illustrativeMetrics: {
            latency: "Fast signup (Illustrative)",
            reliability: "Weak revenue conversion (Illustrative)",
            costOrEffort: "Negative unit margin",
            trustImpact: "Misaligned commercial model",
          },
          rushilComparison:
            "Rushil's call: Generous sandboxes beat uncapped compute—monetize team scale and governance.",
          recommended: false,
        },
      },
    ],
  },
];

export const SCENARIOS = z.array(DecisionScenarioSchema).parse(RAW_SCENARIOS);

export function getScenarioById(id: string): DecisionScenario | undefined {
  return SCENARIOS.find((s) => s.id === id);
}
