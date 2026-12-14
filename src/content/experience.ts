import {
  ExperienceSchema,
  ResumeVariantSchema,
  type Experience,
  type ResumeVariant,
} from "@/types/portfolio";
import { z } from "zod";

const RAW_EXPERIENCE: Experience[] = [
  {
    id: "moglix",
    period: "2026 — Present",
    company: "Moglix",
    role: "Product Manager — AI, Voice & Operations",
    location: "Delhi NCR, India",
    era: "Now · Scale & Judgment",
    summary:
      "Leading AI agents, commercial Voice AI, procurement marketplaces, and logistics field products where software meets physical supply chains.",
    highlights: [
      "Expanded procurement AI adoption from 20% in 1 region to 60%+ across 18 regions via declarative regional policy guardrails.",
      "Packaged and benchmarked Voice AI workflows for commercial enterprise readiness.",
      "Revived the deprecated eAuction platform and closed 3 enterprise contracts; streamlined MogliExpress rider onboarding.",
    ],
    artifactNote: "The Network & Exchange — multi-region signal routing",
    relatedWorkSlugs: [
      "procurement-ai-agents",
      "voice-ai-platform",
      "mogliexpress",
      "eauction-revival",
    ],
  },
  {
    id: "testmu-ai",
    period: "2025 — 2026",
    company: "TestMu AI (formerly LambdaTest)",
    role: "Associate Product Manager",
    location: "Delhi NCR, India",
    era: "Autonomy & Commercial SaaS",
    summary:
      "Owned KaneAI, developer quality products, and self-serve monetization across a 15,000+ customer B2B engineering ecosystem.",
    highlights: [
      "Managed product strategy, model routing, and human-escalation design for an $890K ARR AI testing portfolio.",
      "Redesigned SaaS onboarding milestones and pricing triggers to align trial limits with developer activation.",
      "Partnered closely with engineering pods on evaluation harnesses for autonomous browser tests.",
    ],
    artifactNote: "The Intelligence Engine — 3-way confidence fork",
    relatedWorkSlugs: ["kaneai", "saas-growth-pricing"],
  },
  {
    id: "quark",
    period: "2024 — 2025",
    company: "Quark Software",
    role: "Associate Product Owner & PM Intern",
    location: "Chandigarh / Hybrid",
    era: "Enterprise Rigor",
    summary:
      "Progressed from PM Intern to Associate Product Owner, shipping regulated content and enterprise publishing workflows.",
    highlights: [
      "Authored 50+ structured functional specifications and led cross-functional sprint execution across global enterprise accounts.",
      "Learned how to defend product boundaries against bespoke enterprise scope creep.",
    ],
    artifactNote: "Precision interlock — structured spec discipline",
    relatedWorkSlugs: ["eauction-revival", "saas-growth-pricing"],
  },
  {
    id: "university-thapar",
    period: "2019 — 2024",
    company: "Thapar Institute of Engineering & Technology",
    role: "B.E. + MBA (Integrated Engineering & Management)",
    location: "Patiala, India",
    era: "Dual Craft",
    summary:
      "Combined systems engineering (C, ML, computer vision capstone iDAS) with business strategy, analytics, and freelance full-stack delivery.",
    highlights: [
      "Built the iDAS driver-assistance computer vision capstone and low-level systems projects.",
      "Shipped freelance web products and analytics pipelines across early-stage teams.",
    ],
    artifactNote: "The Workshop — bench of prototypes",
    relatedWorkSlugs: [],
  },
  {
    id: "railway-2018",
    period: "2018",
    company: "CBSE National Science Exhibition",
    role: "National Finalist · 1st in Uttar Pradesh",
    location: "Uttar Pradesh & New Delhi",
    era: "The Origin",
    summary:
      "Built an automated Arduino railway crossing that sensed approaching trains, evaluated safety state, and actuated physical barrier gates.",
    highlights: [
      "First hands-on lesson in signal detection, debouncing noisy inputs, and fail-safe automation.",
      "Direct philosophical ancestor to deciding when an AI agent should act autonomously vs. escalate to a human.",
    ],
    artifactNote: "The Origin — miniature striped crossing gate",
    relatedWorkSlugs: ["kaneai", "procurement-ai-agents"],
  },
];

export const EXPERIENCE = z.array(ExperienceSchema).parse(RAW_EXPERIENCE);

export const PRINCIPLES = [
  {
    number: "01",
    title: "Design the escalation before the autonomy",
    body: "An AI product earns trust not when it answers everything, but when it knows cleanly what it does not know and hands context to a human.",
  },
  {
    number: "02",
    title: "Separate policy from probability",
    body: "Put deterministic compliance, pricing, and safety rules in explicit guardrails so models only reason where ambiguity genuinely lives.",
  },
  {
    number: "03",
    title: "Pricing is a product surface",
    body: "Trial gates, usage units, and upgrade triggers shape user behavior just as powerfully as onboarding copy or UI flows.",
  },
  {
    number: "04",
    title: "Verify in the field, not the slide deck",
    body: "Whether it is an engineer debugging CI flakiness or a logistics rider on 3G connectivity, edge conditions define real adoption.",
  },
] as const;

export const TOOLS_STACK = [
  {
    group: "AI & Evaluations",
    items: ["Model Routing", "Eval Harnesses", "Voice AI Benchmarking", "Prompt & Policy Guardrails"],
  },
  {
    group: "Product & Strategy",
    items: ["PRDs & FRDs", "Pricing & Packaging", "Funnel Telemetry", "SQL & Cohort Analysis"],
  },
  {
    group: "Engineering & Prototyping",
    items: ["TypeScript / Next.js", "Python", "Three.js / WebGL", "APIs & Webhooks"],
  },
] as const;

const RAW_RESUMES: ResumeVariant[] = [
  {
    track: "ai",
    title: "AI Product Manager",
    headline: "Autonomous Agents · Model Routing · Evals · Voice AI",
    summary:
      "AI Product Manager with engineering roots (BE-MBA) owning autonomous agent workflows, evaluation harnesses, human-escalation UX, and commercial Voice AI across enterprise platforms.",
    coreSkills: [
      "Autonomous Agent UX",
      "Model Routing & Cost/Latency Tradeoffs",
      "Production Evals",
      "Human-in-the-Loop Escalation",
      "Voice AI",
      "Python · TypeScript · SQL",
    ],
    featuredCaseSlugs: ["kaneai", "procurement-ai-agents", "voice-ai-platform"],
    experienceBullets: [
      {
        company: "Moglix",
        role: "Product Manager — AI & Procurement Automation",
        period: "2026 — Present",
        bullets: [
          "Scaled procurement AI agent adoption from 20% in 1 pilot region to 60%+ across 18 regions by separating deterministic regional policy gates from LLM reasoning.",
          "Led Voice AI vendor benchmarking, latency/accent evaluation rubrics, and commercial enterprise packaging.",
        ],
      },
      {
        company: "TestMu AI (formerly LambdaTest)",
        role: "Associate Product Manager — KaneAI",
        period: "2025 — 2026",
        bullets: [
          "Owned product roadmap, model routing, and human-escalation flows across an $890K ARR AI testing portfolio.",
          "Designed evaluation frameworks balancing step latency, token budget, and regression reliability across 15,000+ customer scale.",
        ],
      },
      {
        company: "Quark Software",
        role: "Associate Product Owner & PM Intern",
        period: "2024 — 2025",
        bullets: [
          "Authored 50+ functional specifications for regulated enterprise publishing pipelines and led sprint delivery.",
        ],
      },
    ],
    education: "B.E. + MBA (Integrated Engineering & Management) — Thapar Institute",
  },
  {
    track: "saas",
    title: "Enterprise SaaS Product Manager",
    headline: "B2B SaaS · Pricing & Packaging · Activation · ARR Ownership",
    summary:
      "Product Manager combining developer-first UX sensibility with commercial P&L rigor—driving onboarding activation, self-serve monetization, and enterprise product revivals.",
    coreSkills: [
      "B2B SaaS Growth",
      "Pricing & Packaging",
      "Self-Serve Activation",
      "Enterprise Product Discovery",
      "Funnel Telemetry & SQL",
      "Cross-Functional Delivery",
    ],
    featuredCaseSlugs: ["saas-growth-pricing", "kaneai", "eauction-revival"],
    experienceBullets: [
      {
        company: "Moglix",
        role: "Product Manager — Enterprise SaaS & Procurement",
        period: "2026 — Present",
        bullets: [
          "Revived a deprecated eAuction product around core reverse-bidding formats and closed 3 enterprise contracts.",
          "Defined commercial packaging and SLA tiers for enterprise Voice AI and procurement automation.",
        ],
      },
      {
        company: "TestMu AI (formerly LambdaTest)",
        role: "Associate Product Manager",
        period: "2025 — 2026",
        bullets: [
          "Managed an $890K ARR AI product line while redesigning onboarding milestones and trial upgrade triggers across a 15,000+ customer ecosystem.",
          "Aligned pricing limits to active CI/CD value moments rather than arbitrary time expirations.",
        ],
      },
      {
        company: "Quark Software",
        role: "Associate Product Owner",
        period: "2024 — 2025",
        bullets: [
          "Delivered enterprise content automation features across regulated global accounts with disciplined scope control.",
        ],
      },
    ],
    education: "B.E. + MBA (Integrated Engineering & Management) — Thapar Institute",
  },
  {
    track: "ops",
    title: "Operations & Marketplace PM",
    headline: "Multi-Region Ops · Procurement · Logistics Field Apps · Marketplaces",
    summary:
      "Product Manager turning messy multi-region operational bottlenecks into reliable software—spanning procurement automation, reverse-auction marketplaces, and mobile field onboarding.",
    coreSkills: [
      "Procurement Automation",
      "Marketplace & Auction Design",
      "Field Mobile UX",
      "Exception Queue Workflows",
      "Multi-Region Rollouts",
      "Process Instrumentation",
    ],
    featuredCaseSlugs: ["procurement-ai-agents", "mogliexpress", "eauction-revival"],
    experienceBullets: [
      {
        company: "Moglix",
        role: "Product Manager — Operations, Marketplace & AI",
        period: "2026 — Present",
        bullets: [
          "Expanded automated procurement adoption from 20% in 1 region to 60%+ across 18 regions with configurable territory compliance.",
          "Redesigned MogliExpress rider onboarding with on-device pre-checks and exception-only hub queues.",
          "Rebuilt eAuction bidding workflows and closed 3 enterprise marketplace contracts.",
        ],
      },
      {
        company: "TestMu AI (formerly LambdaTest)",
        role: "Associate Product Manager",
        period: "2025 — 2026",
        bullets: [
          "Owned developer execution reliability and automated quality workflows across large-scale cloud infrastructure.",
        ],
      },
      {
        company: "Quark Software",
        role: "Associate Product Owner",
        period: "2024 — 2025",
        bullets: [
          "Structured complex multi-stakeholder approval workflows across enterprise operations teams.",
        ],
      },
    ],
    education: "B.E. + MBA (Integrated Engineering & Management) — Thapar Institute",
  },
];

export const RESUME_VARIANTS = z.array(ResumeVariantSchema).parse(RAW_RESUMES);

export function getResumeVariant(track: string): ResumeVariant | undefined {
  return RESUME_VARIANTS.find((r) => r.track === track);
}
