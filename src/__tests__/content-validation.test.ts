import { describe, expect, it } from "vitest";
import { ALL_METRICS, getPublicMetrics } from "@/content/metrics";
import { CASE_STUDIES } from "@/content/work";
import { PROJECTS } from "@/content/projects";
import { STATIONS } from "@/content/stations";
import { PROFILE } from "@/content/profile";
import { RESUME_VARIANTS } from "@/content/experience";

describe("Content & Publication Validation", () => {
  it("keeps Moglix as current employer and excludes private phone/customer names", () => {
    expect(PROFILE.currentCompany).toBe("Moglix");
    expect(JSON.stringify(PROFILE)).not.toContain("95994");
    expect(JSON.stringify(RESUME_VARIANTS)).not.toContain("Barclays");
    expect(JSON.stringify(RESUME_VARIANTS)).not.toContain("Novavax");
  });

  it("filters unverified or unpublishable metrics from public output", () => {
    const publicMetrics = getPublicMetrics();
    expect(publicMetrics.length).toBeGreaterThan(0);
    expect(publicMetrics.length).toBeLessThan(ALL_METRICS.length);
    for (const m of publicMetrics) {
      expect(m.verified).toBe(true);
      expect(m.publishable).toBe(true);
    }
  });

  it("validates 6 case studies, 6 stations, 3 resumes, and iDAS distinction", () => {
    expect(CASE_STUDIES).toHaveLength(6);
    expect(STATIONS).toHaveLength(6);
    expect(RESUME_VARIANTS).toHaveLength(3);

    const idas = PROJECTS.find((p) => p.slug === "idas");
    expect(idas?.distinctionNote).toContain("idas-scene-ai");
  });
});
