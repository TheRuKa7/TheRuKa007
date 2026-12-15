import { ProfileSchema, type Profile } from "@/types/portfolio";

export const PROFILE: Profile = ProfileSchema.parse({
  name: "Rushil Kaul",
  headline: "I build products that make decisions.",
  subheadline: "And decide when they shouldn't.",
  positioning:
    "AI Product Manager working across autonomous agents, enterprise software, and real-world operations.",
  location: "Delhi NCR, India",
  email: "rushilkaul7@gmail.com",
  currentCompany: "Moglix",
  previousCompanies: ["TestMu AI", "Quark"],
  socials: {
    github: "https://github.com/TheRuKa7",
    linkedin: "https://www.linkedin.com/in/rushil-kaul",
  },
});

export const CAPABILITIES = [
  {
    title: "AI Product Judgment",
    detail:
      "KaneAI autonomous testing, model routing, production evaluations, human escalation thresholds, and Voice AI workflows.",
  },
  {
    title: "Commercial Ownership",
    detail:
      "P&L accountability, enterprise packaging, self-serve activation, and contract renewals across B2B developer and procurement platforms.",
  },
  {
    title: "Operational Product Design",
    detail:
      "Multi-region procurement automation, dispatch networks, and rider onboarding across high-friction real-world workflows.",
  },
  {
    title: "Technical Building",
    detail:
      "Engineering foundation (BE-MBA), hands-on prototyping with HELM, JobAuto, Pathforge, palav.ai, and iDAS.",
  },
] as const;
