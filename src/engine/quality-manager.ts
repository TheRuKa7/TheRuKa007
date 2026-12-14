import type { QualityTier } from "@/types/portfolio";

export interface DeviceCapabilities {
  webglSupported: boolean;
  reducedMotion: boolean;
  saveData: boolean;
  viewportWidth: number;
  hardwareConcurrency: number;
}

export interface TierConfig {
  tier: QualityTier;
  dpr: [number, number];
  shadows: boolean;
  antialias: boolean;
  signalSegments: number;
  enableParallax: boolean;
}

export function detectQualityTier(caps: DeviceCapabilities): QualityTier {
  if (!caps.webglSupported || caps.reducedMotion || caps.saveData) {
    return "static";
  }
  if (caps.viewportWidth < 768) {
    return "mobile";
  }
  if (caps.hardwareConcurrency >= 6 && caps.viewportWidth >= 1024) {
    return "high";
  }
  return "standard";
}

export function getTierConfig(tier: QualityTier): TierConfig {
  switch (tier) {
    case "high":
      return {
        tier,
        dpr: [1, 2],
        shadows: true,
        antialias: true,
        signalSegments: 96,
        enableParallax: true,
      };
    case "standard":
      return {
        tier,
        dpr: [1, 1.5],
        shadows: true,
        antialias: true,
        signalSegments: 64,
        enableParallax: true,
      };
    case "mobile":
      return {
        tier,
        dpr: [1, 1.25],
        shadows: false,
        antialias: false,
        signalSegments: 40,
        enableParallax: false,
      };
    case "static":
    default:
      return {
        tier: "static",
        dpr: [1, 1],
        shadows: false,
        antialias: false,
        signalSegments: 24,
        enableParallax: false,
      };
  }
}

export function probeBrowserCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") {
    return {
      webglSupported: false,
      reducedMotion: false,
      saveData: false,
      viewportWidth: 1280,
      hardwareConcurrency: 4,
    };
  }

  let webglSupported = false;
  try {
    const canvas = document.createElement("canvas");
    webglSupported = Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl")
    );
  } catch {
    webglSupported = false;
  }

  const reducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  const saveData = Boolean(nav.connection?.saveData);

  return {
    webglSupported,
    reducedMotion,
    saveData,
    viewportWidth: window.innerWidth || 1280,
    hardwareConcurrency: navigator.hardwareConcurrency || 4,
  };
}
