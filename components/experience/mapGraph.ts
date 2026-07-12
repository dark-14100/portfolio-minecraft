/**
 * Turns experienceNodes' per-node `connections` into a deduplicated graph:
 * each pair only gets one drawn edge no matter which side(s) declared it,
 * and PlayerSprite can BFS-route across it to reach any node reachable via
 * drawn paths.
 */

import { buildSegment, reverseSegment, type Point, type Segment } from "./mapTrailGeometry";

export interface MapNodeInput {
  id: string;
  x: number;
  y: number;
  connections: string[];
  /** Optional override for default-start selection (lowest order wins);
   *  see PlayerSprite's startId. */
  order?: number;
}

export interface MapEdge {
  key: string;
  aId: string;
  bId: string;
  /** Built from a -> b; reverse it (see mapTrailGeometry) to walk b -> a. */
  segment: Segment;
}

function edgeKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

export interface MapGraph {
  edges: MapEdge[];
  edgeMap: Map<string, MapEdge>;
  adjacency: Map<string, string[]>;
}

/**
 * Builds every unique edge (deduped regardless of which node declared the
 * connection, and silently dropping connections to unknown ids) plus an
 * adjacency list for pathfinding. Segments alternate their bow direction in
 * edge-discovery order, same visual-variety rule MapTrail always used.
 */
export function buildGraph(nodes: MapNodeInput[], width: number, height: number): MapGraph {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const toPx = (n: MapNodeInput): Point => ({ x: (n.x / 100) * width, y: (n.y / 100) * height });

  const edgeMap = new Map<string, MapEdge>();
  const adjacency = new Map<string, string[]>();

  if (width > 0 && height > 0) {
    let bowToggle = 0;
    for (const n of nodes) {
      for (const otherId of n.connections) {
        const other = byId.get(otherId);
        if (!other || otherId === n.id) continue;
        const key = edgeKey(n.id, otherId);
        if (edgeMap.has(key)) continue;

        const [aId, bId] = n.id < otherId ? [n.id, otherId] : [otherId, n.id];
        const a = byId.get(aId)!;
        const b = byId.get(bId)!;
        const segment = buildSegment(toPx(a), toPx(b), bowToggle % 2 === 0 ? 1 : -1);
        bowToggle++;

        edgeMap.set(key, { key, aId, bId, segment });
        adjacency.set(aId, [...(adjacency.get(aId) ?? []), bId]);
        adjacency.set(bId, [...(adjacency.get(bId) ?? []), aId]);
      }
    }
  }

  return { edges: Array.from(edgeMap.values()), edgeMap, adjacency };
}

/** BFS shortest hop-count path from `fromId` to `toId`, inclusive of both ends. Null if unreachable. */
export function findPath(adjacency: Map<string, string[]>, fromId: string, toId: string): string[] | null {
  if (fromId === toId) return [fromId];
  const visited = new Set([fromId]);
  const queue: string[][] = [[fromId]];

  while (queue.length > 0) {
    const path = queue.shift()!;
    const last = path[path.length - 1];
    for (const next of adjacency.get(last) ?? []) {
      if (visited.has(next)) continue;
      if (next === toId) return [...path, next];
      visited.add(next);
      queue.push([...path, next]);
    }
  }
  return null;
}

/**
 * Concatenates the edge segments for a node-id path (as returned by
 * findPath) into one continuous SVG path, reversing any edge that's crossed
 * opposite to how it was declared. Null if any hop isn't an actual edge.
 */
export function buildRoute(edgeMap: Map<string, MapEdge>, path: string[]): { d: string; length: number } | null {
  if (path.length < 2) return null;

  const segs: Segment[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];
    const edge = edgeMap.get(edgeKey(from, to));
    if (!edge) return null;
    segs.push(edge.aId === from ? edge.segment : reverseSegment(edge.segment));
  }

  const first = segs[0];
  const d = [
    `M ${first.start.x} ${first.start.y}`,
    ...segs.map((s) => `Q ${s.control.x} ${s.control.y} ${s.end.x} ${s.end.y}`),
  ].join(" ");
  const length = segs.reduce((sum, s) => sum + s.length, 0);

  return { d, length };
}
