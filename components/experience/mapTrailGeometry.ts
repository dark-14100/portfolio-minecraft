/**
 * Shared bezier geometry for the /experience map. MapTrail (the visible
 * dashed lines) and mapGraph (the routes PlayerSprite walks) both build on
 * `buildSegment`, so a walked route is structurally the same curve as what's
 * drawn — not a separately re-derived approximation that could drift out of
 * sync with it.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Segment {
  /** This segment alone, as a standalone SVG path ("M ... Q ..."). */
  d: string;
  start: Point;
  control: Point;
  end: Point;
  /** Approximate pixel length (sampled), used to time travel along it. */
  length: number;
}

/** Sampled arc length of a quadratic bezier — exact enough for pacing an animation. */
function quadraticLength(p0: Point, c: Point, p1: Point, samples = 24): number {
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= samples; i++) {
    const t = i / samples;
    const mt = 1 - t;
    const x = mt * mt * p0.x + 2 * mt * t * c.x + t * t * p1.x;
    const y = mt * mt * p0.y + 2 * mt * t * c.y + t * t * p1.y;
    len += Math.hypot(x - prev.x, y - prev.y);
    prev = { x, y };
  }
  return len;
}

/**
 * Builds one quadratic-bezier segment between two absolute pixel points,
 * bowing gently to one side (`bowSign`) so it reads as sketched rather than
 * ruled — alternating `bowSign` per edge (see mapGraph) gives the trail
 * visual variety instead of every segment curving the same way.
 */
export function buildSegment(p0: Point, p1: Point, bowSign: 1 | -1): Segment {
  const mx = (p0.x + p1.x) / 2;
  const my = (p0.y + p1.y) / 2;
  const dx = p1.x - p0.x;
  const dy = p1.y - p0.y;
  const len = Math.hypot(dx, dy) || 1;
  const bow = Math.min(30, len * 0.12) * bowSign;
  const control = { x: mx + (-dy / len) * bow, y: my + (dx / len) * bow };

  return {
    d: `M ${p0.x} ${p0.y} Q ${control.x} ${control.y} ${p1.x} ${p1.y}`,
    start: p0,
    control,
    end: p1,
    length: quadraticLength(p0, control, p1),
  };
}

/**
 * Reverses a segment's direction while keeping the same control point, so
 * the reversed curve exactly retraces the original — used when a walked
 * route crosses an edge in the direction opposite to how it was declared.
 */
export function reverseSegment(seg: Segment): Segment {
  return {
    d: `M ${seg.end.x} ${seg.end.y} Q ${seg.control.x} ${seg.control.y} ${seg.start.x} ${seg.start.y}`,
    start: seg.end,
    control: seg.control,
    end: seg.start,
    length: seg.length,
  };
}
