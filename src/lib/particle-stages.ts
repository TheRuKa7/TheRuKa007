/**
 * Procedural position generators for the BECOMING character.
 *
 * 800 particles · 8 stages · single seeded RNG so every mount is identical.
 * Each particle has a fixed "role" (head / torso / laptop / halo / …). Before
 * its birth stage it sits inside the origin cluster; after its birth stage it
 * occupies its role position. Result: the character visibly grows as the user
 * scrolls, without swapping meshes.
 *
 * Coordinate system: ~[-1, +1] square. Y is up. Z is small (slight depth only).
 */

export const PARTICLE_COUNT = 800;
export const STAGE_COUNT = 8;

/** Inclusive role ranges (sum = 800). */
const ROLES = {
  head: { start: 0, end: 120 }, // 120
  torso: { start: 120, end: 340 }, // 220
  legs: { start: 340, end: 520 }, // 180
  laptop: { start: 520, end: 590 }, // 70
  chart: { start: 590, end: 650 }, // 60
  wireframe: { start: 650, end: 700 }, // 50
  stakeholders: { start: 700, end: 730 }, // 30
  orbits: { start: 730, end: 780 }, // 50
  halo: { start: 780, end: 800 }, // 20
} as const;

type Role = keyof typeof ROLES;

/** Stage at which each role group moves out of the origin cluster. */
const BIRTH: Record<Role, number> = {
  head: 1,
  torso: 1,
  legs: 1,
  laptop: 2,
  chart: 3,
  wireframe: 4,
  stakeholders: 5,
  orbits: 6,
  halo: 7,
};

/** Tiny, fast, deterministic PRNG. */
function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return function () {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

type Seed = {
  role: Role;
  // four stable random values used by shape samplers
  a: number;
  b: number;
  c: number;
  d: number;
  // persistent cluster seat (used before birth) — small jitter around origin
  cx: number;
  cy: number;
  cz: number;
};

function roleOf(index: number): Role {
  for (const name in ROLES) {
    const r = ROLES[name as Role];
    if (index >= r.start && index < r.end) return name as Role;
  }
  return "halo";
}

function buildSeeds(): Seed[] {
  const rng = mulberry32(0x42c0ffee);
  const seeds: Seed[] = new Array(PARTICLE_COUNT);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // cluster seat — compact ellipse around origin
    const theta = rng() * Math.PI * 2;
    const r = Math.sqrt(rng()) * 0.28;
    seeds[i] = {
      role: roleOf(i),
      a: rng(),
      b: rng(),
      c: rng(),
      d: rng(),
      cx: Math.cos(theta) * r * 0.9,
      cy: Math.sin(theta) * r * 1.15 + 0.05,
      cz: (rng() - 0.5) * 0.02,
    };
  }
  return seeds;
}

// ─── shape samplers (deterministic given seed) ───────────────────────────────

function headPos(s: Seed): [number, number, number] {
  const theta = s.a * Math.PI * 2;
  const r = Math.sqrt(s.b) * 0.17;
  return [Math.cos(theta) * r, Math.sin(theta) * r + 0.55, s.c * 0.02 - 0.01];
}

function torsoPos(s: Seed, tightness = 1): [number, number, number] {
  // trapezoid: narrower at bottom than at top
  const v = s.a; // vertical 0..1
  const y = 0.35 - v * 0.6; // 0.35 down to -0.25
  const halfW = (0.32 - v * 0.12) * tightness;
  const x = (s.b - 0.5) * 2 * halfW;
  return [x, y, s.c * 0.02 - 0.01];
}

function legsPos(s: Seed): [number, number, number] {
  const v = s.a;
  const y = -0.25 - v * 0.6; // -0.25 down to -0.85
  // two columns
  const leftLeg = s.b < 0.5;
  const halfW = 0.1 - v * 0.03;
  const cx = leftLeg ? -0.12 : 0.12;
  const x = cx + ((s.c - 0.5) * 2 * halfW);
  return [x, y, s.d * 0.02 - 0.01];
}

function laptopPos(s: Seed): [number, number, number] {
  // rectangle centered ~ (0, -0.08) in front of torso
  const x = (s.a - 0.5) * 0.56;
  const y = -0.06 + (s.b - 0.5) * 0.12;
  const z = 0.04 + s.c * 0.04;
  return [x, y, z];
}

function chartPos(s: Seed): [number, number, number] {
  // 5 bars at x = 0.55..0.85, heights vary; bars go up from y=-0.15
  const bar = Math.floor(s.a * 5); // 0..4
  const barX = 0.55 + bar * 0.065;
  const heights = [0.14, 0.22, 0.3, 0.18, 0.34];
  const h = heights[bar] ?? 0.2;
  const x = barX + (s.b - 0.5) * 0.04;
  const y = -0.15 + s.c * h;
  return [x, y, s.d * 0.02];
}

function wireframePos(s: Seed): [number, number, number] {
  // 6x5 grid in front-lower-left of figure (blueprint look)
  const col = Math.floor(s.a * 6);
  const row = Math.floor(s.b * 5);
  const x = -0.82 + col * 0.05;
  const y = -0.25 + row * 0.06;
  const jitter = (s.c - 0.5) * 0.005;
  return [x + jitter, y + jitter, 0.03 + s.d * 0.02];
}

function stakeholderPos(s: Seed): [number, number, number] {
  // ring around the figure at radius ~0.78
  const theta = s.a * Math.PI * 2;
  const r = 0.72 + s.b * 0.08;
  return [Math.cos(theta) * r * 1.05, Math.sin(theta) * r * 0.95 + 0.05, 0];
}

function orbitsPos(s: Seed): [number, number, number] {
  // 7 product clusters orbiting the figure; 50 particles split across clusters
  const cluster = Math.floor(s.a * 7); // 0..6
  const baseAngle = (cluster / 7) * Math.PI * 2 + 0.4;
  const r = 0.92 + (cluster % 2) * 0.06;
  const cx = Math.cos(baseAngle) * r;
  const cy = Math.sin(baseAngle) * r * 0.9 + 0.05;
  const theta = s.b * Math.PI * 2;
  const localR = Math.sqrt(s.c) * 0.05;
  return [cx + Math.cos(theta) * localR, cy + Math.sin(theta) * localR, 0.02];
}

function haloPos(s: Seed): [number, number, number] {
  // thin ring around the head
  const theta = s.a * Math.PI * 2;
  const r = 0.23 + s.b * 0.01;
  return [Math.cos(theta) * r, Math.sin(theta) * r + 0.55, 0.03];
}

// ─── per-stage role resolver ────────────────────────────────────────────────

function rolePosForStage(role: Role, stage: number, s: Seed): [number, number, number] {
  switch (role) {
    case "head":
      return headPos(s);
    case "torso":
      return torsoPos(s, stage === 7 ? 0.94 : stage === 5 ? 1.05 : 1);
    case "legs":
      return legsPos(s);
    case "laptop":
      return laptopPos(s);
    case "chart":
      return chartPos(s);
    case "wireframe":
      return wireframePos(s);
    case "stakeholders":
      return stakeholderPos(s);
    case "orbits":
      return orbitsPos(s);
    case "halo":
      return haloPos(s);
  }
}

/**
 * Generate all eight stage attribute buffers.
 * Returned array has length 8, each Float32Array has length 800 * 3.
 */
export function generateStagePositions(): Float32Array[] {
  const seeds = buildSeeds();
  const stages: Float32Array[] = [];

  for (let s = 0; s < STAGE_COUNT; s++) {
    const buf = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const seed = seeds[i];
      const born = s >= BIRTH[seed.role];
      let x: number;
      let y: number;
      let z: number;
      if (s === 0) {
        // Stage 0 — entire system sits in the origin cluster.
        x = seed.cx;
        y = seed.cy;
        z = seed.cz;
      } else if (!born) {
        // Pre-birth roles stay tucked inside the torso/chest area.
        x = seed.cx * 0.6;
        y = seed.cy * 0.6 + 0.1;
        z = seed.cz;
      } else {
        [x, y, z] = rolePosForStage(seed.role, s, seed);
      }
      buf[i * 3] = x;
      buf[i * 3 + 1] = y;
      buf[i * 3 + 2] = z;
    }
    stages.push(buf);
  }
  return stages;
}
