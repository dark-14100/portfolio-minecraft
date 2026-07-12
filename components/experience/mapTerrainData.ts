/**
 * Deterministic procedural terrain for the /experience map, styled after a
 * Minecraft in-game map: chunky top-down pixels of grass, forest, water,
 * sand, and stone. Fully seeded so SSR and client render byte-identical
 * output (no hydration mismatch) and the "world" is stable across reloads.
 *
 * Pure (no React) so it can be unit-reasoned about and shared. MapTerrain
 * renders the run-length-encoded rows it returns.
 */

export const TERRAIN_N = 48;

// Minecraft-map-ish palette.
const DEEP_WATER = "#39479a";
const WATER = "#4657ad";
const SHALLOW = "#5a6cc0";
const SAND = "#d8cc93";
const GRASS = ["#6fa049", "#79ab4f", "#66973f", "#82b657"];
const FOREST = "#4f7d30";
const FOREST_DARK = "#406a26";
const STONE = "#8b8b8b";
const STONE_LIGHT = "#9c9c9c";

/** Fast integer hash → float in [0,1). */
function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** Smooth value noise via bilinear interpolation of hashed lattice corners. */
function valueNoise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const tl = hash(xi, yi, seed);
  const tr = hash(xi + 1, yi, seed);
  const bl = hash(xi, yi + 1, seed);
  const br = hash(xi + 1, yi + 1, seed);
  const top = tl + (tr - tl) * u;
  const bot = bl + (br - bl) * u;
  return top + (bot - top) * v;
}

/** 4-octave fractal noise, normalized to ~[0,1]. */
function fbm(x: number, y: number, seed: number): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let o = 0; o < 4; o++) {
    val += amp * valueNoise(x * freq, y * freq, seed + o * 17);
    freq *= 2;
    amp *= 0.5;
  }
  return val / 0.9375;
}

function colorAt(x: number, y: number, seed: number): string {
  // Elevation drives land/water/mountain; a low-frequency field so features
  // read as continents and lakes rather than per-pixel static.
  const e = fbm(x / 15, y / 15, seed);
  const m = fbm((x + 60) / 12, (y + 40) / 12, seed + 991);

  if (e < 0.32) return DEEP_WATER;
  if (e < 0.38) return WATER;
  if (e < 0.41) return SHALLOW;
  if (e < 0.435) return SAND;
  if (e > 0.79) return STONE_LIGHT;
  if (e > 0.71) return STONE;

  // Land: moist regions grow forest, drier regions are grass with the odd
  // speckled tree.
  const t = hash(x, y, seed + 7);
  if (m > 0.57) return t > 0.5 ? FOREST_DARK : FOREST;
  if (t > 0.88) return FOREST;
  return GRASS[Math.floor(hash(x, y, seed + 3) * GRASS.length)];
}

export interface TerrainRun {
  x: number;
  y: number;
  w: number;
  color: string;
}

/**
 * Generates the terrain grid, run-length-encoding each row (merging
 * consecutive same-color cells) so the SVG draws a few hundred wide rects
 * instead of ~2,300 single-cell ones.
 */
export function buildTerrain(seed = 1410): TerrainRun[] {
  const runs: TerrainRun[] = [];
  for (let y = 0; y < TERRAIN_N; y++) {
    let x = 0;
    while (x < TERRAIN_N) {
      const color = colorAt(x, y, seed);
      let x2 = x + 1;
      while (x2 < TERRAIN_N && colorAt(x2, y, seed) === color) x2++;
      runs.push({ x, y, w: x2 - x, color });
      x = x2;
    }
  }
  return runs;
}
