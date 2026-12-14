import { describe, expect, it } from "vitest";
import { detectQualityTier } from "@/engine/quality-manager";

describe("Quality Manager", () => {
  it("selects static tier when WebGL unsupported, reduced motion, or saveData", () => {
    expect(
      detectQualityTier({
        webglSupported: false,
        reducedMotion: false,
        saveData: false,
        viewportWidth: 1440,
        hardwareConcurrency: 8,
      })
    ).toBe("static");

    expect(
      detectQualityTier({
        webglSupported: true,
        reducedMotion: true,
        saveData: false,
        viewportWidth: 1440,
        hardwareConcurrency: 8,
      })
    ).toBe("static");

    expect(
      detectQualityTier({
        webglSupported: true,
        reducedMotion: false,
        saveData: true,
        viewportWidth: 1440,
        hardwareConcurrency: 8,
      })
    ).toBe("static");
  });

  it("selects mobile, standard, and high tiers appropriately", () => {
    expect(
      detectQualityTier({
        webglSupported: true,
        reducedMotion: false,
        saveData: false,
        viewportWidth: 390,
        hardwareConcurrency: 8,
      })
    ).toBe("mobile");

    expect(
      detectQualityTier({
        webglSupported: true,
        reducedMotion: false,
        saveData: false,
        viewportWidth: 1200,
        hardwareConcurrency: 4,
      })
    ).toBe("standard");

    expect(
      detectQualityTier({
        webglSupported: true,
        reducedMotion: false,
        saveData: false,
        viewportWidth: 1440,
        hardwareConcurrency: 8,
      })
    ).toBe("high");
  });
});
