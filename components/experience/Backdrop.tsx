"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { useReducedMotion } from "@/lib/useReducedMotion";

const DAWN_SRC = "/experience/background/dawn.png";
const DUSK_SRC = "/experience/background/dusk.png";

// Crossfade duration, matching the day/night backdrops on /projects and /about.
const FADE_MS = 400;

/**
 * Always-mounted background layer behind the map: a blurred in-game village
 * screenshot, dawn or dusk flavor per the same persisted `timeOfDay` setting
 * used site-wide (toggled from /about, or `/time set day|night`). Both
 * layers stay mounted so switching is a pure opacity crossfade with no image
 * load — same pattern as components/projects/Backdrop.tsx.
 */
export default function Backdrop() {
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#1a1a1a]" aria-hidden="true">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${DAWN_SRC})` }} />
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${DUSK_SRC})`,
          opacity: timeOfDay === "night" ? 1 : 0,
          transition: reducedMotion ? "none" : `opacity ${FADE_MS}ms ease`,
        }}
      />

      {/* Subtle vignette so the centered map stays the focus, consistent
          with the projects/about backdrop treatment. */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(90% 80% at 50% 40%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
