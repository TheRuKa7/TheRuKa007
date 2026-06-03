export type StageId =
  | "science-fair-2018"
  | "thapar-2019"
  | "leadership-2020"
  | "freelance-2020"
  | "fundsroom-2023"
  | "quark-intern-2024"
  | "quark-apo-2024"
  | "testmu-apm-2025";

export interface Palette {
  paper: string;
  ink: string;
  inkMuted: string;
  accent: string;
  hairline: string;
  feel: string;
}

export type MetricKind =
  | "revenue"
  | "scale"
  | "team"
  | "recognition"
  | "craft"
  | "velocity";

export interface EraMetric {
  value: string;
  label: string;
  kind?: MetricKind;
}

export interface EraLink {
  label: string;
  href: string;
}

export interface EraLeft {
  kicker: string;
  title: string;
  subtitle: string;
  location: string;
  body: string;
  tags?: string[];
}

export interface EraRight {
  eyebrow: string;
  metrics: EraMetric[];
  highlights: string[];
  link?: EraLink;
}

export type AmbientParticles =
  | "paper"
  | "pixel-rain"
  | "grid-scan"
  | "spark"
  | "none";

export interface TimelineStage {
  id: StageId;
  index: number;
  dateRange: { start: string; end: string | "present" };
  displayDate: string;
  scrollProgress: number;
  characterFrame: number;
  palette: Palette;
  characterLabel: string;
  left: EraLeft;
  right: EraRight;
  ambient: AmbientParticles;
}

export interface TimelineConfig {
  stages: TimelineStage[];
  scrollVhPerStage: number;
  introVh: number;
}
