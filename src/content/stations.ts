import { StationSchema, type Station } from "@/types/portfolio";
import { z } from "zod";

const RAW_STATIONS: Station[] = [
  {
    id: "origin",
    index: 1,
    name: "The Origin",
    mechanism: "Miniature Railway Crossing",
    story:
      "2018 Arduino sensor & servo gate build. Detecting an incoming signal and deciding when to close the barrier.",
    routeHref: "/about",
    routeLabel: "Read Becoming Story",
    cameraPosition: [-3.4, 2.7, 4.4],
    lookAt: [-2.2, 0.35, 1.3],
    anchorPosition: [-2.2, 0.35, 1.3],
  },
  {
    id: "intelligence",
    index: 2,
    name: "The Intelligence Engine",
    mechanism: "Transparent 3-Way Routing Prism",
    story:
      "KaneAI, Voice AI, model routing, and human escalation. Deciding when an agent acts, clarifies, or hands off.",
    routeHref: "/work/kaneai",
    routeLabel: "Inspect KaneAI Case",
    cameraPosition: [-0.2, 2.8, 4.8],
    lookAt: [-0.3, 0.65, 0.2],
    anchorPosition: [-0.3, 0.65, 0.2],
  },
  {
    id: "exchange",
    index: 3,
    name: "The Exchange",
    mechanism: "Rotating Brass & Aluminum Drum",
    story:
      "Enterprise SaaS pricing, onboarding funnels, and reverse-auction marketplaces balancing value and friction.",
    routeHref: "/work/saas-growth-pricing",
    routeLabel: "Inspect SaaS & eAuction",
    cameraPosition: [2.8, 2.9, 4.4],
    lookAt: [1.8, 0.55, 0.4],
    anchorPosition: [1.8, 0.55, 0.4],
  },
  {
    id: "network",
    index: 4,
    name: "The Network",
    mechanism: "18-Region Dispatch Conduit Matrix",
    story:
      "Moglix procurement automation and MogliExpress rider onboarding—bridging policy rules with field reality.",
    routeHref: "/work/procurement-ai-agents",
    routeLabel: "Inspect Procurement AI",
    cameraPosition: [3.2, 3.2, -2.8],
    lookAt: [1.7, 0.45, -1.4],
    anchorPosition: [1.7, 0.45, -1.4],
  },
  {
    id: "workshop",
    index: 5,
    name: "The Workshop",
    mechanism: "Open Workbench Artifacts",
    story:
      "Tactile prototypes and engineering builds: HELM, JobAuto, Pathforge, palav.ai, and iDAS.",
    routeHref: "/lab",
    routeLabel: "Open Lab & Archive",
    cameraPosition: [-2.8, 3.0, -2.6],
    lookAt: [-1.7, 0.4, -1.3],
    anchorPosition: [-1.7, 0.4, -1.3],
  },
  {
    id: "signal",
    index: 6,
    name: "The Signal",
    mechanism: "Illuminated Beacon Relay",
    story:
      "The signal reaches its terminal relay—direct contact, role-tailored résumés, and what we build next.",
    routeHref: "/contact",
    routeLabel: "Open Contact & Résumés",
    cameraPosition: [0.4, 3.6, 6.2],
    lookAt: [0, 0.45, 0],
    anchorPosition: [0, 0.85, -1.9],
  },
];

export const STATIONS = z.array(StationSchema).parse(RAW_STATIONS);

export function getStationById(id: string): Station {
  return STATIONS.find((s) => s.id === id) ?? STATIONS[1];
}
