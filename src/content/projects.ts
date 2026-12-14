import { ProjectSchema, type Project } from "@/types/portfolio";
import { z } from "zod";

const RAW_PROJECTS: Project[] = [
  {
    slug: "helm",
    title: "HELM",
    tagline: "Product decision & orchestration cockpit for agentic workflows",
    category: "ai",
    featured: true,
    year: "2026",
    status: "Active",
    authorship: "Solo build · Rushil Kaul",
    stack: ["TypeScript", "Next.js", "LLM Routing", "Eval Harness"],
    summary:
      "An internal decision-routing and specification cockpit exploring how product managers inspect, constrain, and evaluate autonomous agent runs.",
    implementation:
      "Built typed policy schemas, step-level trace inspection, and deterministic fallback simulation before connecting live model endpoints.",
    reflection:
      "Reinforced that observability and human-override ergonomics matter more to PM velocity than prompt tweaking alone.",
  },
  {
    slug: "jobauto",
    title: "JobAuto",
    tagline: "Structured role-fit scoring and application tailoring pipeline",
    category: "ai",
    featured: true,
    year: "2025",
    status: "Shipped",
    authorship: "Solo build · Rushil Kaul",
    stack: ["Python", "Structured Outputs", "Workflow Automation"],
    summary:
      "Automates role signal extraction, requirement matching, and tailored narrative drafting while keeping human review before any submission.",
    implementation:
      "Separates deterministic eligibility checks from LLM synthesis so candidates never ship fabricated experience or unverified claims.",
    reflection:
      "Automation should prepare the briefing packet—never silently impersonate the person.",
  },
  {
    slug: "pathforge",
    title: "Pathforge",
    tagline: "Agentic spec-to-execution workspace for fast-moving PMs",
    category: "product",
    featured: true,
    year: "2025 — 2026",
    status: "Shipped",
    authorship: "Creator · Rushil Kaul",
    stack: ["Next.js", "TypeScript", "AI Agents", "Product Specs"],
    repoUrl: "https://github.com/TheRuKa7/pathforge-teaser",
    summary:
      "When AI accelerates code generation, product specification and tradeoff clarity become the bottleneck. Pathforge structures PRDs, edge cases, and acceptance tests.",
    implementation:
      "Public teaser repository demonstrates the core specification graph, interactive flow breakdowns, and product framing.",
    reflection:
      "Taught me how quickly ungrounded AI specs turn into technical debt unless constraints are first-class citizens.",
  },
  {
    slug: "palav-ai",
    title: "palav.ai",
    tagline: "Conversational intelligence and structured dialogue experiment",
    category: "ai",
    featured: true,
    year: "2025",
    status: "Prototype",
    authorship: "Creator · Rushil Kaul",
    stack: ["Python", "Conversational AI", "FastAPI", "React"],
    repoUrl: "https://github.com/TheRuKa7/palav.ai",
    summary:
      "Explores low-latency conversational turn handling and intent grounding across multilingual and noisy user inputs.",
    implementation:
      "Combines lightweight intent classification with stateful dialogue slots to keep responses crisp and predictable.",
    reflection:
      "Early lessons from palav.ai directly informed how I benchmarked turn latency and warm handoffs in commercial Voice AI.",
  },
  {
    slug: "idas",
    title: "iDAS & Scene AI",
    tagline: "Intelligent Driver Assistance capstone evolved into scene-understanding research",
    category: "ai",
    featured: true,
    year: "2023 — 2026",
    status: "Shipped",
    authorship: "Team Capstone (2023) & Solo Scene AI Extension (TheRuKa7)",
    stack: ["Computer Vision", "Python", "PyTorch", "Edge Inference"],
    repoUrl: "https://github.com/TheRuKa7/idas-scene-ai",
    summary:
      "Two distinct chapters under one lineage: the original undergraduate iDAS driver-assistance capstone, followed by the newer idas-scene-ai repository focused on structured scene analysis.",
    implementation:
      "The original iDAS capstone targeted real-time hazard alerts on constrained hardware; idas-scene-ai rebuilds the visual understanding pipeline with modern scene-parsing models.",
    reflection:
      "Separating perception confidence from driver alert thresholds taught me early lessons about false-positive fatigue.",
    distinctionNote:
      "Note: The 2023 iDAS engineering capstone and the newer TheRuKa7/idas-scene-ai repository are distinct builds with separate scopes.",
  },
  {
    slug: "railway-crossing-2018",
    title: "Automated Railway Crossing",
    tagline: "2018 CBSE National Science Exhibition finalist — where the machine began",
    category: "hardware",
    featured: false,
    year: "2018",
    status: "Shipped",
    authorship: "Solo hardware build (10th grade) · Rushil Kaul",
    stack: ["Arduino", "IR & Ultrasonic Sensors", "Servo Actuators", "C++"],
    summary:
      "Detected approaching model trains, evaluated crossing clearance, triggered audio-visual warnings, and actuated physical barrier gates automatically.",
    implementation:
      "Hand-soldered sensor pairs along the track connected to an Arduino state machine controlling servo gates and warning LEDs; placed 1st in Uttar Pradesh before nationals in Delhi.",
    reflection:
      "My first encounter with real-world failure modes—sensor noise, timing debounces, and why a system must fail safe when uncertain.",
  },
  {
    slug: "c-shell",
    title: "POSIX C Shell",
    tagline: "Custom Unix shell with piping, redirection, and signal handling",
    category: "systems",
    featured: false,
    year: "2022",
    status: "Archived",
    authorship: "Solo systems build · Rushil Kaul",
    stack: ["C", "POSIX", "Fork/Exec", "Pipelines"],
    summary:
      "Built a minimal interactive shell from scratch to understand process trees, file descriptors, and foreground/background job control.",
    implementation:
      "Tokenizes command lines, sets up pipe descriptors across child processes, and traps SIGINT/SIGCHLD cleanly.",
    reflection:
      "Understanding OS primitives makes debugging distributed worker queues and container timeouts far less mysterious.",
  },
  {
    slug: "embedded-ml",
    title: "Embedded TinyML Classifier",
    tagline: "Quantized edge inference under kilobyte RAM constraints",
    category: "hardware",
    featured: false,
    year: "2023",
    status: "Archived",
    authorship: "Solo hardware/ML build · Rushil Kaul",
    stack: ["C++", "TensorFlow Lite Micro", "Sensors"],
    summary:
      "Deployed quantized sensor classification directly on microcontroller hardware without cloud round-trips.",
    implementation:
      "Applied 8-bit quantization and sliding-window feature extraction to keep latency predictable in offline conditions.",
    reflection:
      "Constraints force clarity—a lesson that carries straight into model routing budgets today.",
  },
  {
    slug: "haystack-search",
    title: "Haystack Semantic Search",
    tagline: "Hybrid sparse + dense document retrieval pipeline",
    category: "ai",
    featured: false,
    year: "2024",
    status: "Archived",
    authorship: "Solo prototype · Rushil Kaul",
    stack: ["Python", "Haystack", "BM25", "Embeddings"],
    summary:
      "Benchmarked hybrid keyword + semantic search over noisy technical documentation to reduce retrieval hallucinations.",
    implementation:
      "Combined BM25 lexical scoring with dense reranking and citation anchors.",
    reflection:
      "Pure vector search fails on exact part numbers and error codes—hybrid retrieval won on every technical query.",
  },
  {
    slug: "editorial-photography",
    title: "Architectural & Street Photography",
    tagline: "Visual study in geometry, light, and quiet mechanical detail",
    category: "creative",
    featured: false,
    year: "2021 — Present",
    status: "Active",
    authorship: "Personal visual archive · Rushil Kaul",
    stack: ["35mm / Digital", "Color Grading", "Composition"],
    summary:
      "An ongoing visual practice focused on brutalist concrete, transit geometry, and high-contrast natural light.",
    implementation:
      "Informs the warm porcelain daylight and graphite night-workshop aesthetic across this portfolio.",
    reflection:
      "Framing a photograph and framing a product screen share the same discipline: deciding what to leave out.",
  },
  {
    slug: "streetwear-capsule",
    title: "Independent Streetwear Capsule",
    tagline: "Small-batch garment design, sourcing, and D2C drop operations",
    category: "creative",
    featured: false,
    year: "2021",
    status: "Archived",
    authorship: "Co-creator · Rushil Kaul",
    stack: ["Brand Design", "Supply Chain", "E-Commerce"],
    summary:
      "Designed, sourced, and shipped a limited physical apparel run—my earliest crash course in physical inventory, unit economics, and supplier lead times.",
    implementation:
      "Managed vendor sampling, print tolerances, packaging, and direct online fulfillment.",
    reflection:
      "Dealing with fabric GSM tolerances and factory delays gave me real empathy for supply-chain operators years later.",
  },
];

export const PROJECTS = z.array(ProjectSchema).parse(RAW_PROJECTS);

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getArchiveProjects(): Project[] {
  return PROJECTS.filter((p) => !p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
