import { CaseStudySchema, type CaseStudy } from "@/types/portfolio";
import { z } from "zod";

const RAW_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "procurement-ai-agents",
    title: "Scaling Procurement AI Agents",
    subtitle: "Expanding autonomous purchasing workflows without breaking regional compliance",
    company: "Moglix",
    period: "2026 — Present",
    track: "ai",
    stationId: "network",
    centralQuestion:
      "How do you expand automation without losing regional flexibility?",
    headlineMetric: "20% → 60%+ adoption across 18 regions",
    outcome:
      "Redesigned the procurement agent architecture around composable regional policy layers, lifting automated workflow adoption from 20% in a single pilot region to 60%+ across 18 operating regions.",
    ownership: {
      role: "Product Manager — Procurement AI & Operations",
      scope:
        "Owned agent workflow specs, regional rule configuration, fallback escalation design, and rollout metrics across engineering and operations.",
      boundaries:
        "Model infrastructure was shared with platform ML; regional operations leads owned local tax/compliance sign-off.",
    },
    problem:
      "The first procurement agent worked well in one standardized pilot region (20% automation), but failed when deployed to 17 additional regions. Every territory had distinct approval thresholds, vendor preferences, and tax validation rules. Hardcoding exceptions in prompts caused brittle failures and low operator trust.",
    decision: {
      summary:
        "Separated deterministic regional rules from probabilistic agent reasoning so operations teams could trust boundaries while AI handled fuzzy catalog matching and RFQ drafting.",
      optionsConsidered: [
        {
          title: "Single global prompt with few-shot regional examples",
          tradeoff: "Fast to ship, but unpredictable compliance violations when prompts drifted.",
          chosen: false,
        },
        {
          title: "18 separate agent forks per territory",
          tradeoff: "High local fit, but unsustainable engineering maintenance.",
          chosen: false,
        },
        {
          title: "Core agent + declarative regional policy guardrails + confidence handoff",
          tradeoff:
            "Required upfront policy schema design, but gave operators deterministic safety and scaled across all 18 regions.",
          chosen: true,
        },
      ],
    },
    simulationId: "scale-network",
    architectureFlow: [
      {
        step: "01",
        label: "Requisition Intake",
        detail: "Normalizes unstructured buyer requests and line-item specs.",
      },
      {
        step: "02",
        label: "Policy Gate",
        detail: "Evaluates deterministic regional tax, budget, and vendor-tier rules.",
      },
      {
        step: "03",
        label: "Agent Routing",
        detail: "Executes catalog match & quote comparison when confidence exceeds threshold.",
      },
      {
        step: "04",
        label: "Operator Escalation",
        detail: "Packages partial reasoning and edge-case flags for human sign-off.",
      },
    ],
    whatShipped: [
      "Declarative regional rule engine decoupling compliance from LLM prompts.",
      "Confidence-gated RFQ drafting and vendor shortlisting flow.",
      "Exception queue surfacing exact policy blockers so buyers resolve edge cases in one click.",
    ],
    whatChanged: [
      "Expanded active procurement automation from 20% (1 region) to 60%+ across 18 regions.",
      "Reduced manual back-and-forth on routine requisitions while keeping auditability intact.",
      "Established a repeatable onboarding template for new territories.",
    ],
    whatILearned:
      "Enterprise AI adoption stalls less from model IQ than from undefined boundaries. Giving operators a deterministic veto makes them willing to automate the remaining majority.",
    relatedSlugs: ["kaneai", "mogliexpress", "voice-ai-platform"],
  },
  {
    slug: "kaneai",
    title: "KaneAI Autonomous Testing Agent",
    subtitle: "Designing model routing, evaluation loops, and human escalation for DevTools AI",
    company: "TestMu AI",
    period: "2025 — 2026",
    track: "ai",
    stationId: "intelligence",
    centralQuestion: "When should an autonomous testing agent trust itself?",
    headlineMetric: "$890K ARR portfolio ownership",
    outcome:
      "Led product strategy, model routing, and human-in-the-loop escalation mechanics for KaneAI across an $890K ARR enterprise testing portfolio, improving reliability on multi-step browser test generation.",
    ownership: {
      role: "Associate Product Manager — AI Quality Suite",
      scope:
        "Owned roadmap, evaluation rubrics, model-routing tradeoffs, pricing tiers, and enterprise customer discovery across engineering pods.",
      boundaries:
        "Browser execution grid was managed by the core infra team; I owned the agent decision layer and developer UX.",
    },
    problem:
      "Engineers distrust autonomous QA agents that silently guess when UI selectors or intent are ambiguous. Running the largest reasoning model on every step drove latency and token costs up, while blind execution produced flaky tests that teams deleted.",
    decision: {
      summary:
        "Built a tiered confidence router with explicit fork states: execute autonomously on deterministic assertions, pause for lightweight clarification on intent ambiguity, and escalate to a human engineer on broken environment state.",
      optionsConsidered: [
        {
          title: "Always-auto execution with single frontier model",
          tradeoff: "Simple UX, but slow step times and high silent failure rate on ambiguous DOM states.",
          chosen: false,
        },
        {
          title: "Fully manual step-by-step confirmation",
          tradeoff: "High accuracy, but defeated the promise of autonomous authoring.",
          chosen: false,
        },
        {
          title: "Confidence-based model routing + 3-way uncertainty fork",
          tradeoff:
            "Added state management complexity, but balanced sub-second routine steps with trusted escalation.",
          chosen: true,
        },
      ],
    },
    simulationId: "route-agent",
    architectureFlow: [
      {
        step: "01",
        label: "Intent Parser",
        detail: "Translates natural-language test goal into candidate DOM actions.",
      },
      {
        step: "02",
        label: "Tiered Router",
        detail: "Sends routine clicks to fast low-latency models; reserves reasoning models for recovery.",
      },
      {
        step: "03",
        label: "Uncertainty Fork",
        detail: "Evaluates selector confidence and environment health before committing.",
      },
      {
        step: "04",
        label: "Eval Harness",
        detail: "Scores generated test stability across real customer-style regression suites.",
      },
    ],
    whatShipped: [
      "Tiered model routing architecture separating routine step execution from complex recovery.",
      "Interactive ambiguity resolution allowing engineers to steer tests mid-run.",
      "Production evaluation framework tracking test pass-stability across real web apps.",
    ],
    whatChanged: [
      "Owned product growth and delivery across an $890K ARR AI testing portfolio.",
      "Shifted customer conversations from novelty demos to repeatable CI/CD regression reliability.",
    ],
    whatILearned:
      "An agent that knows when to stop is more valuable than an agent that always answers. Designing the escalation UX is half the AI product.",
    relatedSlugs: ["procurement-ai-agents", "voice-ai-platform", "saas-growth-pricing"],
  },
  {
    slug: "voice-ai-platform",
    title: "Commercial Voice AI Platform",
    subtitle: "Turning an experimental voice capability into a packaged enterprise product",
    company: "Moglix",
    period: "2026 — Present",
    track: "ai",
    stationId: "intelligence",
    centralQuestion:
      "How do you turn a technical capability into an enterprise product?",
    headlineMetric: "End-to-end commercial packaging & benchmarking",
    outcome:
      "Structured evaluation benchmarks, operator fallback workflows, and commercial packaging to move Voice AI from an internal engineering demo into deployable enterprise B2B workflows.",
    ownership: {
      role: "Product Manager — Voice AI",
      scope:
        "Defined target call workflows, ASR/TTS latency benchmarks, commercial pricing structure, and enterprise pilot acceptance criteria.",
      boundaries:
        "Telephony carriers and SIP integration were handled by infra engineers; I owned conversation design, benchmarks, and go-to-market readiness.",
    },
    problem:
      "Voice AI demos sound impressive in quiet rooms and collapse in noisy B2B supply-chain calls with regional accents, interruptions, and strict turnaround times. Without standardized benchmarks or clear pricing metrics, enterprise buyers treated it as an R&D curiosity.",
    decision: {
      summary:
        "Scoped launch around bounded, verifiable call workflows (order confirmation, status verification, structured follow-ups) paired with latency/accuracy scorecards and outcome-aligned packaging.",
      optionsConsidered: [
        {
          title: "Open-ended conversational concierge for all inbound calls",
          tradeoff: "Broad pitch, but unacceptably high hallucination and barge-in failure risk.",
          chosen: false,
        },
        {
          title: "Bounded operational workflows + benchmarked handoff to human desk",
          tradeoff:
            "Narrower initial scope, but measurable SLA guarantees and immediate enterprise utility.",
          chosen: true,
        },
      ],
    },
    architectureFlow: [
      {
        step: "01",
        label: "Audio Stream & VAD",
        detail: "Detects turn-taking and barge-in under real network jitter.",
      },
      {
        step: "02",
        label: "Domain Lexicon",
        detail: "Biases transcription toward SKU codes, order IDs, and regional terms.",
      },
      {
        step: "03",
        label: "Workflow State Machine",
        detail: "Keeps dialogue anchored to verifiable business slots.",
      },
      {
        step: "04",
        label: "Warm Transfer",
        detail: "Hands live transcript and slot summary to an operator if confidence drops.",
      },
    ],
    whatShipped: [
      "Vendor and model benchmarking matrix covering turn latency, accent robustness, and cost per minute.",
      "Structured call state machine with automatic human warm-transfer.",
      "Enterprise commercial packaging tying tiers to verified completed workflows.",
    ],
    whatChanged: [
      "Established repeatable quality gates before customer rollouts.",
      "Enabled commercial sales teams to pitch concrete ROI and SLA boundaries.",
    ],
    whatILearned:
      "In Voice AI, 400ms of turn-taking latency matters more to user trust than a smarter paragraph response. Packaging starts with constraining the problem.",
    relatedSlugs: ["kaneai", "procurement-ai-agents", "eauction-revival"],
  },
  {
    slug: "saas-growth-pricing",
    title: "SaaS Growth & Pricing Architecture",
    subtitle: "Reworking developer onboarding, trial gates, and self-serve monetization",
    company: "TestMu AI",
    period: "2025 — 2026",
    track: "saas",
    stationId: "exchange",
    centralQuestion:
      "How can onboarding and pricing improve product adoption and revenue?",
    headlineMetric: "15,000+ customer ecosystem · funnel & pricing overhaul",
    outcome:
      "Redesigned first-run activation, trial usage limits, and tier upgrades across developer tools so teams experienced value before hitting commercial friction.",
    ownership: {
      role: "Associate Product Manager — Growth & Monetization",
      scope:
        "Owned activation funnel diagnostics, pricing-page packaging experiments, paywall trigger design, and self-serve upgrade flows.",
      boundaries:
        "Enterprise custom contracts remained with sales; I owned self-serve conversion and product-led expansion triggers.",
    },
    problem:
      "Developers signing up for visual regression and testing tools frequently stalled before their first meaningful run due to complex setup steps and poorly timed trial caps. At the same time, high-intent teams hit opaque paywalls without understanding tier differences.",
    decision: {
      summary:
        "Shifted gating from time-based expiry to value-aligned usage milestones, pairing interactive zero-config sandbox runs with transparent upgrade prompts at natural team moments.",
      optionsConsidered: [
        {
          title: "Tighten 7-day hard trial lock to force sales calls",
          tradeoff: "Boosts MQL volume briefly, but frustrates developer evaluators.",
          chosen: false,
        },
        {
          title: "Remove all limits until enterprise scale",
          tradeoff: "Maximizes top-of-funnel, but erodes self-serve conversion.",
          chosen: false,
        },
        {
          title: "Milestone-based onboarding + transparent usage-triggered upgrade paths",
          tradeoff:
            "Required tighter instrumentation across product and billing, but aligned revenue with realized value.",
          chosen: true,
        },
      ],
    },
    simulationId: "fix-funnel",
    architectureFlow: [
      {
        step: "01",
        label: "Zero-Config Sandbox",
        detail: "Lets engineers see a real visual diff or test output within minutes.",
      },
      {
        step: "02",
        label: "CI/CD Hook",
        detail: "Guides connection to GitHub Actions or PR checks once value is proven.",
      },
      {
        step: "03",
        label: "Usage Telemetry",
        detail: "Measures active project signals rather than passive logins.",
      },
      {
        step: "04",
        label: "Contextual Upgrade",
        detail: "Surfaces self-serve plan comparison exactly when team concurrency scales.",
      },
    ],
    whatShipped: [
      "Streamlined developer onboarding reducing time-to-first-meaningful-check.",
      "Value-metric aligned pricing structure and self-serve checkout triggers.",
      "Instrumentation linking activation cohorts to retention and upgrade propensity.",
    ],
    whatChanged: [
      "Clarified upgrade paths across self-serve and sales-assisted developer motions.",
      "Reduced friction between first signup and recurring CI usage.",
    ],
    whatILearned:
      "Pricing is a product surface, not a finance spreadsheet. When limits match how teams actually grow, paywalls feel like natural milestones instead of traps.",
    relatedSlugs: ["kaneai", "eauction-revival", "procurement-ai-agents"],
  },
  {
    slug: "mogliexpress",
    title: "MogliExpress Rider Onboarding",
    subtitle: "Removing manual bottlenecks from last-mile logistics onboarding",
    company: "Moglix",
    period: "2026 — Present",
    track: "ops",
    stationId: "network",
    centralQuestion:
      "Which manual steps should disappear from rider onboarding?",
    headlineMetric: "Streamlined field verification & mobile-first flow",
    outcome:
      "Audited field operations end to end and collapsed fragmented manual document checks into a guided mobile onboarding flow, cutting operator intervention and turnaround delays.",
    ownership: {
      role: "Product Manager — Logistics & Field Apps",
      scope:
        "Conducted field shadow sessions, mapped every handoff between riders and hub coordinators, and shipped the redesigned mobile onboarding workflow.",
      boundaries:
        "Background legal verification relied on external APIs; I designed the capture, validation, and hub exception UX.",
    },
    problem:
      "Rider onboarding relied on spreadsheets, messaging apps, and repeated in-person hub visits. Blurry document uploads and missing fields forced hub coordinators to manually chase applicants days later, losing qualified riders mid-funnel.",
    decision: {
      summary:
        "Moved validation to the moment of capture on the rider's device—using real-time document framing, automated OCR pre-fill, and hub-only exception review.",
      optionsConsidered: [
        {
          title: "Hire more hub coordinators to clear the review backlog",
          tradeoff: "Linear cost scaling and persistent multi-day rider wait times.",
          chosen: false,
        },
        {
          title: "On-device guided capture + automated pre-check + exception-only hub queue",
          tradeoff:
            "Required building resilient offline-tolerant mobile flows, but eliminated redundant back-and-forth.",
          chosen: true,
        },
      ],
    },
    architectureFlow: [
      {
        step: "01",
        label: "Guided Mobile Capture",
        detail: "Checks image clarity and required fields before submission.",
      },
      {
        step: "02",
        label: "Auto-Extraction",
        detail: "Pre-fills rider profile fields from verified ID artifacts.",
      },
      {
        step: "03",
        label: "Automated Checks",
        detail: "Runs synchronous eligibility rules without waiting for hub staff.",
      },
      {
        step: "04",
        label: "Hub Exception Queue",
        detail: "Routes only flagged discrepancies to operations coordinators.",
      },
    ],
    whatShipped: [
      "Step-by-step low-bandwidth mobile onboarding flow for field riders.",
      "Pre-submission quality checks preventing unreadable document retries.",
      "Consolidated hub operations dashboard replacing ad-hoc spreadsheets.",
    ],
    whatChanged: [
      "Eliminated multiple manual touchpoints between field applicants and hub teams.",
      "Improved data accuracy entering dispatch and payout systems.",
    ],
    whatILearned:
      "Operational software succeeds when you design for low-connectivity edge cases and eliminate errors before they enter the back-office queue.",
    relatedSlugs: ["procurement-ai-agents", "eauction-revival", "voice-ai-platform"],
  },
  {
    slug: "eauction-revival",
    title: "Reviving Enterprise eAuction",
    subtitle: "Rebuilding a deprecated bidding platform into three closed enterprise contracts",
    company: "Moglix",
    period: "2026 — Present",
    track: "ops",
    stationId: "exchange",
    centralQuestion: "When is a deprecated product worth rebuilding?",
    headlineMetric: "3 enterprise contracts closed post-revival",
    outcome:
      "Evaluated latent enterprise procurement demand, scoped a focused rebuild of the deprecated eAuction engine with modern reverse-auction formats, and closed three enterprise contracts.",
    ownership: {
      role: "Product Manager — Enterprise Procurement",
      scope:
        "Led the build-vs-retire business case, auction format specification, supplier bidding UX, and launch readiness with enterprise account teams.",
      boundaries:
        "Enterprise sales led commercial negotiations; I partnered directly on buyer demos and technical scoping.",
    },
    problem:
      "The legacy eAuction module had been deprecated due to rigid auction rules, fragile real-time bidding state, and poor supplier adoption. Yet enterprise procurement accounts repeatedly requested structured reverse-bidding events during RFPs.",
    decision: {
      summary:
        "Instead of cloning every legacy screen, rebuilt only the highest-demand auction formats (rank-based, Japanese, and dynamic extension reverse auctions) on a reliable event-driven bidding core.",
      optionsConsidered: [
        {
          title: "Keep deprecated and refer buyers to third-party auction tools",
          tradeoff: "Zero engineering cost, but broke end-to-end procurement data continuity.",
          chosen: false,
        },
        {
          title: "Full 1:1 rewrite of every historical legacy feature",
          tradeoff: "Multi-quarter delay for features rarely used in practice.",
          chosen: false,
        },
        {
          title: "Focused rebuild around core enterprise auction formats + live audit trail",
          tradeoff:
            "Required saying no to niche edge rules initially, but delivered a sellable platform fast.",
          chosen: true,
        },
      ],
    },
    architectureFlow: [
      {
        step: "01",
        label: "Event Configuration",
        detail: "Buyer defines lot structure, reserve bounds, and auction format.",
      },
      {
        step: "02",
        label: "Supplier Pre-Qualification",
        detail: "Invites verified vendors with clear rule transparency before clock start.",
      },
      {
        step: "03",
        label: "Live Bidding Core",
        detail: "Synchronized rank feedback and anti-sniping auto-extension timers.",
      },
      {
        step: "04",
        label: "Award & Audit Log",
        detail: "Exports tamper-evident bid history directly into PO workflows.",
      },
    ],
    whatShipped: [
      "Revived reverse-auction engine supporting competitive enterprise lot formats.",
      "Real-time supplier bidding room with anti-sniping extensions and rank indicators.",
      "Direct integration with downstream procurement evaluation and PO creation.",
    ],
    whatChanged: [
      "Turned a retired internal module into an active commercial wedge winning 3 enterprise contracts.",
      "Preserved procurement savings telemetry inside a single system of record.",
    ],
    whatILearned:
      "Deprecated products aren't always bad ideas—sometimes they were just built at the wrong architectural layer. Pruning 70% of legacy scope unlocked rapid commercial wins.",
    relatedSlugs: ["procurement-ai-agents", "saas-growth-pricing", "mogliexpress"],
  },
];

export const CASE_STUDIES = z.array(CaseStudySchema).parse(RAW_CASE_STUDIES);

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
