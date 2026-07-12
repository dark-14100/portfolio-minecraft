"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Skill } from "@/lib/skills";

interface SkillSlotProps {
  skill: Skill;
}

// Tooltip flips below the slot instead of above when there isn't enough
// clearance — top-row slots sit right under the search bar, and reserving
// a permanent gap there would leave a dead strip across the whole panel.
const TOOLTIP_FLIP_THRESHOLD = 40;

/**
 * One item slot in the creative-inventory grid. Every icon renders as the
 * same dark rounded tile: skillicons.dev assets ship that tile baked into
 * the SVG (`icon.baked`) and render full-size; manual SVGs and react-icons
 * glyphs get wrapped in `.mc-slot-badge`, a CSS tile drawn to the same spec
 * (#242938, matching corner radius), so both sources read identically.
 *
 * Hover/focus shows a Minecraft item-name tooltip, portaled to
 * `document.body` and positioned from the slot's own bounding rect so the
 * grid's `overflow-y: auto` can never clip it. Purely decorative otherwise:
 * no click behavior.
 */
export default function SkillSlot({ skill }: SkillSlotProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; below: boolean } | null>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  const showTooltip = () => {
    const rect = slotRef.current?.getBoundingClientRect();
    if (!rect) return;
    const below = rect.top < TOOLTIP_FLIP_THRESHOLD;
    setTooltip({
      x: rect.left + rect.width / 2,
      y: below ? rect.bottom + 6 : rect.top - 6,
      below,
    });
  };
  const hideTooltip = () => setTooltip(null);

  const icon = skill.icon;
  const showImg = icon.kind === "img" && !imgFailed;

  return (
    <div
      ref={slotRef}
      className="mc-slot"
      tabIndex={0}
      aria-label={skill.name}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={icon.src}
          alt=""
          className={`mc-slot-img${icon.baked ? "" : " mc-slot-badge"}`}
          draggable={false}
          // The error event can fire during SSR HTML parsing, before React
          // attaches onError — so also check a ref on mount for an image
          // that has already finished loading with no pixels (same trick
          // as ProjectIcon).
          ref={(img) => {
            if (img && img.complete && img.naturalWidth === 0) setImgFailed(true);
          }}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="mc-slot-badge">
          {icon.kind === "react-icon" ? (
            <icon.Icon className="mc-slot-glyph" style={{ color: icon.color }} aria-hidden="true" />
          ) : (
            // Manual SVG not dropped in yet — generic Tabler glyph reads as
            // "placeholder for a real logo", never a bare letter.
            <icon.fallbackIcon
              className="mc-slot-glyph"
              style={{ color: icon.fallbackColor }}
              aria-hidden="true"
            />
          )}
        </div>
      )}

      {tooltip &&
        typeof document !== "undefined" &&
        createPortal(
          <span
            className={`mc-slot-tooltip${tooltip.below ? " mc-slot-tooltip--below" : ""}`}
            aria-hidden="true"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {skill.name}
          </span>,
          document.body
        )}
    </div>
  );
}
