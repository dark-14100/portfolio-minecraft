"use client";

import { buildGraph, type MapNodeInput } from "./mapGraph";

interface MapTrailProps {
  /** Full node config (id/x/y/connections) — see data/experience.ts. */
  nodes: MapNodeInput[];
  /** Panel's measured pixel size — see ExperienceScreen's ResizeObserver. */
  width: number;
  height: number;
}

/**
 * Hand-drawn-style dashed trail connecting every node to whichever ids it
 * lists in `connections` — one line per unique pair, so adding a node to
 * data/experience.ts with a `connections` entry draws its paths with no
 * changes here. Built in actual pixel space (not a stretched 0-100 viewBox)
 * so the dashed stroke stays visually uniform.
 *
 * Each edge is drawn twice: a solid cream halo underneath, then the dark
 * dashed line on top, so it stays legible over any terrain color.
 *
 * Edge geometry lives in mapGraph.ts (built on mapTrailGeometry.ts),
 * shared with PlayerSprite so the walking sprite traces exactly these
 * curves, not re-derived ones.
 */
export default function MapTrail({ nodes, width, height }: MapTrailProps) {
  const { edges } = buildGraph(nodes, width, height);
  if (edges.length === 0) return null;

  return (
    <svg className="map-trail" width={width} height={height} aria-hidden="true">
      {edges.map((edge) => (
        <path key={`halo-${edge.key}`} d={edge.segment.d} className="map-trail-halo" />
      ))}
      {edges.map((edge) => (
        <path key={`dash-${edge.key}`} d={edge.segment.d} className="map-trail-dash" />
      ))}
    </svg>
  );
}
