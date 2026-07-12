"use client";

import type { ExperienceNode } from "@/data/experience";

interface MapPinProps {
  node: ExperienceNode;
  onSelect: (id: string) => void;
}

/** Deterministic -8..8deg tilt from the node's own id, so every new config
 *  entry gets a stable, varied X angle for free — no per-node rotate field
 *  to hand-pick. */
function hashRotate(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 17) - 8);
}

/**
 * Red "X marks the spot" — drawn as four rough, slightly-bowed strokes (two
 * darker underlays + two brighter overlays, each pair offset) so it reads as
 * paint daubed on twice by hand rather than a crisp UI glyph. The whole mark
 * is tilted off-axis per node.
 */
function RedX({ rotate }: { rotate: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* darker underlay, offset a touch down-right for a painted-twice look */}
      <g stroke="#7d1c12" strokeWidth="4.4" opacity="0.9">
        <path d="M5.5 5 Q 11 11 19.5 19.5" />
        <path d="M18.5 5.5 Q 12 11 5 19" />
      </g>
      {/* brighter top coat */}
      <g stroke="#cc3324" strokeWidth="3.2">
        <path d="M5 4.5 Q 12 10 19 19" />
        <path d="M19 5 Q 11.5 11 5.5 19.5" />
      </g>
    </svg>
  );
}

/**
 * One waypoint on the /experience map: a small wooden signpost tag (kept as
 * the click target so it stays legible on busy terrain) marked with a red X,
 * org name beneath. The clickable hit target is a plain, untransformed
 * <button> — the hover scale/glow lives on the inner `.map-pin-marker` span
 * instead, same trick used by ClosedBook and DayNightToggle elsewhere: an
 * individually-transformed element gets its own compositor layer whose
 * hit-test region can be lost, letting clicks fall through.
 */
export default function MapPin({ node, onSelect }: MapPinProps) {
  return (
    <div className="map-pin" style={{ left: `${node.x}%`, top: `${node.y}%` }}>
      <button
        type="button"
        className="map-pin-button"
        onClick={() => onSelect(node.id)}
        aria-label={`${node.org} — ${node.title}`}
      >
        <span className="map-pin-marker">
          <span className="map-pin-xmark">
            <RedX rotate={hashRotate(node.id)} />
          </span>
        </span>
      </button>
      <span className="map-pin-label">{node.org}</span>
    </div>
  );
}
