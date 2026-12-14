import { z } from "zod";

export const TrackSchema = z.enum(["ai", "saas", "ops"]);
export type Track = z.infer<typeof TrackSchema>;

export const RecruiterLensSchema = z.enum(["all", "ai", "saas", "ops"]);
export type RecruiterLens = z.infer<typeof RecruiterLensSchema>;

export const StationIdSchema = z.enum([
  "origin",
  "intelligence",
  "exchange",
  "network",
  "workshop",
  "signal",
]);
export type StationId = z.infer<typeof StationIdSchema>;

export const ForkChoiceSchema = z.enum(["continue", "clarify", "escalate"]);
export type ForkChoice = z.infer<typeof ForkChoiceSchema>;

export const QualityTierSchema = z.enum(["high", "standard", "mobile", "static"]);
export type QualityTier = z.infer<typeof QualityTierSchema>;

export const MetricSchema = z.object({
  id: z.string(),
  value: z.string(),
  label: z.string(),
  definition: z.string(),
  context: z.string(),
  source: z.string(),
  caseStudySlug: z.string(),
  track: TrackSchema,
  verified: z.boolean(),
  publishable: z.boolean(),
});
export type Metric = z.infer<typeof MetricSchema>;

export const ProfileSchema = z.object({
  name: z.string(),
  headline: z.string(),
  subheadline: z.string(),
  positioning: z.string(),
  location: z.string(),
  email: z.string().email(),
  currentCompany: z.string(),
  previousCompanies: z.array(z.string()),
  socials: z.object({
    github: z.string().url(),
    linkedin: z.string().url(),
  }),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const ExperienceSchema = z.object({
  id: z.string(),
  period: z.string(),
  company: z.string(),
  role: z.string(),
  location: z.string(),
  era: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
  artifactNote: z.string(),
  relatedWorkSlugs: z.array(z.string()),
});
export type Experience = z.infer<typeof ExperienceSchema>;

export const ArchitectureNodeSchema = z.object({
  step: z.string(),
  label: z.string(),
  detail: z.string(),
});

export const CaseStudySchema = z.object({
  slug: z.string(),
  title: z.string(),
  subtitle: z.string(),
  company: z.string(),
  period: z.string(),
  track: TrackSchema,
  stationId: StationIdSchema,
  centralQuestion: z.string(),
  headlineMetric: z.string(),
  outcome: z.string(),
  ownership: z.object({
    role: z.string(),
    scope: z.string(),
    boundaries: z.string(),
  }),
  problem: z.string(),
  decision: z.object({
    summary: z.string(),
    optionsConsidered: z.array(
      z.object({
        title: z.string(),
        tradeoff: z.string(),
        chosen: z.boolean(),
      })
    ),
  }),
  simulationId: z.string().optional(),
  architectureFlow: z.array(ArchitectureNodeSchema),
  whatShipped: z.array(z.string()),
  whatChanged: z.array(z.string()),
  whatILearned: z.string(),
  relatedSlugs: z.array(z.string()),
});
export type CaseStudy = z.infer<typeof CaseStudySchema>;

export const ProjectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  category: z.enum(["ai", "systems", "product", "hardware", "creative"]),
  featured: z.boolean(),
  year: z.string(),
  status: z.enum(["Active", "Shipped", "Prototype", "Archived"]),
  authorship: z.string(),
  stack: z.array(z.string()),
  repoUrl: z.string().url().optional(),
  summary: z.string(),
  implementation: z.string(),
  reflection: z.string(),
  distinctionNote: z.string().optional(),
});
export type Project = z.infer<typeof ProjectSchema>;

export const StationSchema = z.object({
  id: StationIdSchema,
  index: z.number().int().min(1).max(6),
  name: z.string(),
  mechanism: z.string(),
  story: z.string(),
  routeHref: z.string(),
  routeLabel: z.string(),
  cameraPosition: z.tuple([z.number(), z.number(), z.number()]),
  lookAt: z.tuple([z.number(), z.number(), z.number()]),
  anchorPosition: z.tuple([z.number(), z.number(), z.number()]),
});
export type Station = z.infer<typeof StationSchema>;

export const DecisionOutcomeSchema = z.object({
  summary: z.string(),
  consequence: z.string(),
  illustrativeMetrics: z.object({
    latency: z.string(),
    reliability: z.string(),
    costOrEffort: z.string(),
    trustImpact: z.string(),
  }),
  rushilComparison: z.string(),
  recommended: z.boolean(),
});
export type DecisionOutcome = z.infer<typeof DecisionOutcomeSchema>;

export const DecisionOptionSchema = z.object({
  id: z.string(),
  label: z.string(),
  shortDetail: z.string(),
  forkChoice: ForkChoiceSchema.optional(),
  outcome: DecisionOutcomeSchema,
});
export type DecisionOption = z.infer<typeof DecisionOptionSchema>;

export const DecisionScenarioSchema = z.object({
  id: z.string(),
  tokenName: z.string(),
  stationId: StationIdSchema,
  title: z.string(),
  prompt: z.string(),
  contextNote: z.string(),
  caseStudySlug: z.string(),
  historicalContext: z.string(),
  options: z.array(DecisionOptionSchema).min(3),
});
export type DecisionScenario = z.infer<typeof DecisionScenarioSchema>;

export const ResumeVariantSchema = z.object({
  track: TrackSchema,
  title: z.string(),
  headline: z.string(),
  summary: z.string(),
  coreSkills: z.array(z.string()),
  featuredCaseSlugs: z.array(z.string()),
  experienceBullets: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      period: z.string(),
      bullets: z.array(z.string()),
    })
  ),
  education: z.string(),
});
export type ResumeVariant = z.infer<typeof ResumeVariantSchema>;

export interface VisitorPreferences {
  theme: "day" | "night";
  soundEnabled: boolean;
  recruiterLens: RecruiterLens;
}
