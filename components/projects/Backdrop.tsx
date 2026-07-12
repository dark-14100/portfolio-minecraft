"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { useReducedMotion } from "@/lib/useReducedMotion";

const DAY_SRC = "/backgrounds/day.png";
const NIGHT_SRC = "/backgrounds/night.png";

// Day/night crossfade duration, matching the title-screen panorama (400ms).
const FADE_MS = 400;

/**
 * Always-mounted background layer behind the "Select a World" server list:
 * a heavily blurred in-game village screenshot, in day or night flavor per
 * the persisted time-of-day setting. Both layers stay mounted (day below,
 * night above) so toggling is a pure opacity crossfade with no image load.
 */
export default function Backdrop() {
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#1a1a1a]" aria-hidden="true">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${DAY_SRC})` }}
      />
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${NIGHT_SRC})`,
          opacity: timeOfDay === "night" ? 1 : 0,
          transition: reducedMotion ? "none" : `opacity ${FADE_MS}ms ease`,
        }}
      />

      {/* Subtle vignette so the centered list stays the focus, consistent
          with the about page's backdrop treatment. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 80% at 50% 40%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
