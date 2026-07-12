"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { useAudio } from "@/hooks/useAudio";

// 8x8 pixel-art bitmaps (row-major, "X" = filled) so the icon reads as
// crisp Minecraft-style chrome instead of a system color-emoji glyph —
// the ☀/☾ characters render as fixed-color bitmap emoji on most platforms,
// ignoring the `fill`/`color` we'd set for day vs. night.
const SUN_BITMAP = [
  "...XX...",
  ".X.XX.X.",
  "..XXXX..",
  "X.XXXX.X",
  "X.XXXX.X",
  "..XXXX..",
  ".X.XX.X.",
  "...XX...",
];

const MOON_BITMAP = [
  "...XXX..",
  "..XXXXX.",
  ".XXXXXX.",
  ".XXXX...",
  ".XXXX...",
  ".XXXXXX.",
  "..XXXXX.",
  "...XXX..",
];

function PixelIcon({ bitmap, color }: { bitmap: string[]; color: string }) {
  return (
    <svg
      viewBox="0 0 8 8"
      width={26}
      height={26}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ imageRendering: "pixelated", filter: "drop-shadow(1px 1px 0 #3f3f3f)" }}
    >
      {bitmap.flatMap((row, y) =>
        row.split("").map((cell, x) =>
          cell === "X" ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} /> : null
        )
      )}
    </svg>
  );
}

/**
 * Fixed top-right toggle for the shared `timeOfDay` setting. Because it
 * writes the global store, the change persists and also reflects on the
 * title screen — intended.
 */
export default function DayNightToggle() {
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const toggleTimeOfDay = useSettingsStore((s) => s.toggleTimeOfDay);
  const { playClick } = useAudio();

  const handleToggle = () => {
    playClick();
    toggleTimeOfDay();
  };

  const isDay = timeOfDay === "day";

  return (
    // The positioning lives on a plain wrapper, not on the border-image
    // button itself: an individually-positioned element with border-image +
    // image-rendering:pixelated gets its own compositor layer whose hit-test
    // region can be lost, letting pointer events fall through. Keeping the
    // button a static child (as in NavBar) avoids that.
    <div className="absolute right-4 top-4 z-50">
      <button
        type="button"
        onClick={handleToggle}
        className="mc-icon-button"
        aria-label={isDay ? "Switch to night" : "Switch to day"}
        title={isDay ? "Switch to night" : "Switch to day"}
      >
        <PixelIcon bitmap={isDay ? SUN_BITMAP : MOON_BITMAP} color={isDay ? "#ffd95a" : "#cfe0ff"} />
      </button>
    </div>
  );
}
