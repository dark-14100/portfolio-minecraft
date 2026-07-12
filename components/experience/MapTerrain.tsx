"use client";

import { useMemo } from "react";
import { buildTerrain, TERRAIN_N } from "./mapTerrainData";

/**
 * The map's Minecraft-style terrain fill — a chunky top-down pixel world of
 * grass, forest, water, and stone (see mapTerrain.ts). Generated once with a
 * fixed seed, so it's stable and hydration-safe. Fills the panel's inner
 * area behind the trail, pins, and player sprite.
 */
export default function MapTerrain() {
  const runs = useMemo(() => buildTerrain(), []);

  return (
    <svg
      className="map-terrain"
      viewBox={`0 0 ${TERRAIN_N} ${TERRAIN_N}`}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {runs.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.color} />
      ))}
    </svg>
  );
}
