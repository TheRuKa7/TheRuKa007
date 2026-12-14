import { MetricSchema, type Metric } from "@/types/portfolio";
import { z } from "zod";

const RAW_METRICS: Metric[] = [
  {
    id: "kaneai-arr",
    value: "$890K ARR",
    label: "KaneAI product portfolio",
    definition:
      "Annual recurring revenue under product ownership for the autonomous testing agent and adjacent AI quality workflows.",
    context: "TestMu AI (formerly LambdaTest) · Verified commercial scope.",
    source: "Verified product portfolio record",
    caseStudySlug: "kaneai",
    track: "ai",
    verified: true,
    publishable: true,
  },
  {
    id: "procurement-adoption",
    value: "20% → 60%+",
    label: "Procurement AI across 18 regions",
    definition:
      "Automation adoption expanded from 20% in a single pilot region to 60%+ across 18 operating regions by introducing regional rule overrides.",
    context: "Moglix · Procurement AI agent rollout.",
    source: "Verified rollout record",
    caseStudySlug: "procurement-ai-agents",
    track: "ai",
    verified: true,
    publishable: true,
  },
  {
    id: "eauction-contracts",
    value: "3 enterprise",
    label: "Contracts on revived eAuction",
    definition:
      "Enterprise contracts closed after scoping and relaunching a deprecated reverse-auction platform with modern bidding formats.",
    context: "Moglix · Enterprise procurement marketplace.",
    source: "Verified commercial delivery record",
    caseStudySlug: "eauction-revival",
    track: "ops",
    verified: true,
    publishable: true,
  },
  {
    id: "dev-platform-scale",
    value: "15,000+",
    label: "Customers on developer suite",
    definition:
      "Enterprise and self-serve engineering teams using the testing cloud where KaneAI, SmartUI, and Accessibility Testing operated.",
    context: "TestMu AI · Platform customer scale.",
    source: "Public platform benchmark",
    caseStudySlug: "saas-growth-pricing",
    track: "saas",
    verified: true,
    publishable: true,
  },
  // Internal / pending verification metrics — excluded from public UI via getPublicMetrics()
  {
    id: "internal-self-serve-reconcile",
    value: "Pending reconciliation",
    label: "Self-serve ARR attribution",
    definition:
      "Withheld from public display pending reconciliation of self-serve vs. expansion attribution.",
    context: "Held back per pre-publication content verification gate.",
    source: "Internal audit",
    caseStudySlug: "saas-growth-pricing",
    track: "saas",
    verified: false,
    publishable: false,
  },
  {
    id: "internal-rider-multiplier",
    value: "Pending definition",
    label: "Rider onboarding multiplier",
    definition:
      "Withheld until exact before/after cohort measurement window is finalized.",
    context: "Held back per pre-publication content verification gate.",
    source: "Internal audit",
    caseStudySlug: "mogliexpress",
    track: "ops",
    verified: false,
    publishable: false,
  },
];

export const ALL_METRICS = z.array(MetricSchema).parse(RAW_METRICS);

/**
 * Returns only verified and explicitly publishable metrics.
 * Unverified or disputed commercial figures are excluded from production output.
 */
export function getPublicMetrics(): Metric[] {
  return ALL_METRICS.filter((m) => m.verified && m.publishable);
}
