import type { Metadata } from "next";
import { LabIndexClient } from "@/components/LabIndexClient";

export const metadata: Metadata = {
  title: "Lab — Engineering Builds & Archive",
  description:
    "Featured builds (HELM, JobAuto, Pathforge, palav.ai, iDAS) and searchable project archive back to the 2018 Arduino railway crossing.",
};

export default function LabPage() {
  return <LabIndexClient />;
}
