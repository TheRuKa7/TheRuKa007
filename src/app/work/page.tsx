import type { Metadata } from "next";
import { WorkIndexClient } from "@/components/WorkIndexClient";

export const metadata: Metadata = {
  title: "Work — Case Studies",
  description:
    "Six professional product case studies across autonomous AI agents, enterprise B2B SaaS growth, Voice AI, procurement automation, and logistics.",
};

export default function WorkPage() {
  return <WorkIndexClient />;
}
