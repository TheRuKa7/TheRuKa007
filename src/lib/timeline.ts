/**
 * BECOMING — Particle Character Timeline
 * Eight life-stages that drive character morphing + side panels + scrubber.
 */

export type StageId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Stage = {
  id: StageId;
  year: string;
  yearShort: string;
  era: string;
  label: string;
  leftHeadline: string;
  leftKicker: string;
  rightCompany: string;
  rightRole: string;
  rightMetric: string;
  rightTactical: string;
  characterNote: string;
};

export const STAGES: readonly Stage[] = [
  {
    id: 0,
    year: "2018",
    yearShort: "2018",
    era: "Genesis",
    label: "Science-fair finalist",
    leftHeadline: "Becoming",
    leftKicker: "Stage 00 — the cluster",
    rightCompany: "CBSE Science Exhibition",
    rightRole: "National Finalist, 10th grade",
    rightMetric: "1st in Uttar Pradesh",
    rightTactical:
      "Smart Railway System — accident detection + routing, hand-soldered prototype, jury round in Delhi.",
    characterNote: "loose cluster · 120 particles · no form yet",
  },
  {
    id: 1,
    year: "2019 — 2020",
    yearShort: "2019",
    era: "First touch",
    label: "Marketing intern · Thapar begins",
    leftHeadline: "First touch",
    leftKicker: "Stage 01 — the outline",
    rightCompany: "InCube³ · Thapar Institute",
    rightRole: "Marketing intern · BE-MBA freshman",
    rightMetric: "First paid work · first campus brief",
    rightTactical:
      "Social funnels for a D2C stack — copy, creative, a cheap Meta buy that actually paid back. Learned the loop.",
    characterNote: "silhouette tightens · ~250 particles",
  },
  {
    id: 2,
    year: "2020 — 2021",
    yearShort: "2021",
    era: "Builder",
    label: "Freelance full-stack",
    leftHeadline: "Builder",
    leftKicker: "Stage 02 — ship something",
    rightCompany: "Fiverr · 10+ clients",
    rightRole: "Full-stack + product designer",
    rightMetric: "MERN · Figma · micro-landings",
    rightTactical:
      "Built dashboards, storefronts and landing pages on weekends — learned how to ship before learning how to scope.",
    characterNote: "+laptop cluster appears in front of figure",
  },
  {
    id: 3,
    year: "2023",
    yearShort: "2023",
    era: "Analyst",
    label: "Business analyst · Fundsroom",
    leftHeadline: "Analyst",
    leftKicker: "Stage 03 — make the numbers talk",
    rightCompany: "Fundsroom",
    rightRole: "Business Analyst",
    rightMetric: "31 leads · 14 conversions · 45% rate",
    rightTactical:
      "Wired Power BI over a messy CRM — turned vibes into a scoreboard, pushed the funnel from 22% → 45% in a quarter.",
    characterNote: "+chart-shaped particles emerge to the side",
  },
  {
    id: 4,
    year: "2024 H1",
    yearShort: "2024",
    era: "First spec",
    label: "Product Management Intern · Quark",
    leftHeadline: "First spec",
    leftKicker: "Stage 04 — wireframes on paper",
    rightCompany: "Quark Software",
    rightRole: "PM Intern",
    rightMetric: "3 features · 2 sprints · 0 regressions",
    rightTactical:
      "First real PRDs, first Jira standups, first time seeing a spec survive contact with engineers.",
    characterNote: "+wireframe particles · figure straightens",
  },
  {
    id: 5,
    year: "2024 — 2025",
    yearShort: "2025",
    era: "Owner",
    label: "Associate Product Owner · Quark",
    leftHeadline: "Owner",
    leftKicker: "Stage 05 — meet your stakeholders",
    rightCompany: "Quark · Barclays · S&P · Novavax",
    rightRole: "Associate Product Owner",
    rightMetric: "50+ FRDs · 3 enterprise accounts",
    rightTactical:
      "Owned regulated-doc pipelines for banks, ratings agencies and pharma. Learned how to say no to enterprise scope.",
    characterNote: "+suit silhouette + stakeholder dots ringing the figure",
  },
  {
    id: 6,
    year: "2025 — 2026",
    yearShort: "2025",
    era: "Manager",
    label: "APM · TestMU AI",
    leftHeadline: "Manager",
    leftKicker: "Stage 06 — the portfolio",
    rightCompany: "TestMU AI (LambdaTest)",
    rightRole: "Associate Product Manager",
    rightMetric: "7 products · 50 engineers · $500K → $1M ARR",
    rightTactical:
      "SmartUI, HyperExecute, KaneAI — developer tools where the user is the engineer. Doubled SmartUI ARR in 9 months.",
    characterNote: "+team particles + 7 product orbits",
  },
  {
    id: 7,
    year: "Now",
    yearShort: "Now",
    era: "Shipping",
    label: "Agentic tooling · Pathforge",
    leftHeadline: "Shipping",
    leftKicker: "Stage 07 — and beyond",
    rightCompany: "TestMU AI · Pathforge (side)",
    rightRole: "APM · founder-adjacent",
    rightMetric: "100+ tickets · 77 PRs · 136 commits",
    rightTactical:
      "Agentic workflows for PMs. If AI ships the code, the PM has to ship the spec at twice the pace. Building for that.",
    characterNote: "full silhouette + lime halo + ambient breathing",
  },
] as const;

export const STAGE_COUNT = STAGES.length;

/** Find the stage object the given float `stage` value belongs to. */
export function stageAt(value: number): Stage {
  const idx = Math.min(
    STAGE_COUNT - 1,
    Math.max(0, Math.round(value))
  );
  return STAGES[idx];
}
