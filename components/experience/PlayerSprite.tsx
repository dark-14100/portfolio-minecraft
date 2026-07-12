"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate, useMotionValue, useTransform, motion } from "framer-motion";
import { buildGraph, findPath, buildRoute, type MapNodeInput } from "./mapGraph";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface PlayerSpriteProps {
  /** Full node config (id/x/y/connections) — see data/experience.ts. */
  nodes: MapNodeInput[];
  width: number;
  height: number;
  /** Id of the node the sprite should be walking to / resting at. */
  targetId: string | null;
}

// 8x8 pixel-art "player" figure (row-major, "X" = filled) — same bitmap
// technique as DayNightToggle's sun/moon, so it reads as site-native chrome.
const PLAYER_BITMAP = [
  "..XX....",
  "..XX....",
  ".XXXX...",
  ".XXXX...",
  ".XXXX...",
  "..XX....",
  ".X.XX...",
  "X...X...",
];

// Constant walking speed rather than a fixed per-trip duration, so routes
// through more hops (more graph edges) take proportionally longer instead
// of being rushed to fit some fixed budget.
const TRAVEL_PX_PER_S = 260;
const MIN_TRAVEL_S = 0.25;

/**
 * The white "you are here" marker. It rests at a node and walks the dashed
 * trail to whichever node is clicked (`targetId`) — it never moves on its
 * own. The route between any two nodes is found by BFS over the graph built
 * from every node's `connections` (see mapGraph.ts), so it always stays on
 * a drawn path even when the clicked node isn't directly connected to
 * wherever the sprite currently is — it walks through whatever's between.
 *
 * Simplification: a click while the sprite is already mid-walk is ignored
 * for the sprite's movement (the side panel still opens immediately,
 * driven independently by the caller's own selection state) — rerouting
 * mid-flight would need tracking the sprite's exact fractional position on
 * a route that's about to be replaced, which isn't worth the complexity for
 * a decorative touch. Wait for it to arrive, then click the next one.
 */
export default function PlayerSprite({ nodes, width, height, targetId }: PlayerSpriteProps) {
  const reducedMotion = useReducedMotion();
  const offsetDistance = useMotionValue(0);
  const offsetDistancePx = useTransform(offsetDistance, (v) => `${v}px`);
  const [supported, setSupported] = useState(true);
  const [routeD, setRouteD] = useState<string | null>(null);

  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const settledIdRef = useRef<string | null>(null);
  const travelingRef = useRef(false);

  useEffect(() => {
    setSupported(typeof CSS !== "undefined" && CSS.supports("offset-path", "path('M0 0')"));
  }, []);

  const graph = useMemo(() => buildGraph(nodes, width, height), [nodes, width, height]);

  // Default starting node: lowest `order` (falling back to array position)
  // among whatever's actually placed on the graph.
  const startId = useMemo(() => {
    if (nodes.length === 0) return null;
    const sorted = nodes
      .map((n, i) => ({ id: n.id, rank: n.order ?? i }))
      .sort((a, b) => a.rank - b.rank);
    return sorted[0]?.id ?? null;
  }, [nodes]);

  useEffect(() => {
    const to = targetId ?? startId;
    if (!to || graph.edges.length === 0) return;

    // First placement: park at the starting node's position with no travel
    // animation (there's nothing to walk from yet) — a single-point "path"
    // is enough for offset-path to place the element there.
    if (settledIdRef.current === null) {
      const node = nodes.find((n) => n.id === to);
      if (!node) return;
      const px = { x: (node.x / 100) * width, y: (node.y / 100) * height };
      setRouteD(`M ${px.x} ${px.y}`);
      offsetDistance.set(0);
      settledIdRef.current = to;
      return;
    }

    if (to === settledIdRef.current || travelingRef.current) return;

    const path = findPath(graph.adjacency, settledIdRef.current, to);
    const route = path ? buildRoute(graph.edgeMap, path) : null;
    if (!route) return; // unreachable / isolated node — leave the sprite where it is

    if (reducedMotion) {
      setRouteD(route.d);
      offsetDistance.set(route.length);
      settledIdRef.current = to;
      return;
    }

    controlsRef.current?.stop();
    setRouteD(route.d);
    offsetDistance.set(0);
    travelingRef.current = true;

    const duration = Math.max(MIN_TRAVEL_S, route.length / TRAVEL_PX_PER_S);
    controlsRef.current = animate(offsetDistance, route.length, {
      duration,
      ease: "easeInOut",
      onComplete: () => {
        travelingRef.current = false;
        settledIdRef.current = to;
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId, startId, graph, nodes, width, height, reducedMotion]);

  useEffect(() => () => controlsRef.current?.stop(), []);

  if (!routeD || !supported) return null;

  return (
    <motion.div
      className="player-sprite"
      aria-hidden="true"
      style={{
        offsetPath: `path("${routeD}")`,
        offsetDistance: offsetDistancePx,
        offsetRotate: "0deg",
      }}
    >
      <svg viewBox="0 0 8 8" width={16} height={16} shapeRendering="crispEdges">
        {PLAYER_BITMAP.flatMap((row, y) =>
          row.split("").map((cell, x) =>
            cell === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#ffffff" /> : null
          )
        )}
      </svg>
    </motion.div>
  );
}
