"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Two screenshots of the same village (dusk + aurora-night), same camera
// angle, so the opacity crossfade lands clean. Optimized JPEGs (~80KB each)
// re-encoded from the source PNGs; they sit under a darken + blur overlay so
// JPEG softness is invisible.
const BACKDROP = {
  day: {
    image: "/gui/book/day.jpg",
    // Bright sky vs. cream book is a contrast problem, so the day shot is
    // darkened a touch less but leans on the blur + overlay below.
    darken: "rgba(0, 0, 0, 0.35)",
  },
  night: {
    image: "/gui/book/night.jpg",
    darken: "rgba(0, 0, 0, 0.5)",
  },
} as const;

/**
 * Always-mounted background layer behind the whole journal experience.
 * Both day and night images stay mounted (so neither needs to decode on
 * switch); the active one is faded in via opacity. A flat darken overlay
 * driven by `timeOfDay` keeps the centered cream book the clear focal point.
 */
export default function Backdrop() {
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const reducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Solid base so there's never a flash of nothing before decode. */}
      <div className="absolute inset-0" style={{ backgroundColor: "#0c0d14" }} />

      {(["day", "night"] as const).map((variant) => (
        <div
          key={variant}
          className="absolute inset-0"
          style={{
            backgroundImage: `url("${BACKDROP[variant].image}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            // Slight blur so the busy scene recedes behind the book.
            filter: "blur(2px)",
            // Scale up a hair so the blur doesn't reveal soft edges.
            transform: "scale(1.03)",
            opacity: timeOfDay === variant ? 1 : 0,
            transition: reducedMotion ? "none" : "opacity 400ms ease-in-out",
          }}
        />
      ))}

      {/* Vignette toward the edges so the centered book stays the focus. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 70% at 50% 45%, transparent 40%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* Flat darken overlay guaranteeing contrast in both day and night. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: BACKDROP[timeOfDay].darken,
          transition: reducedMotion ? "none" : "background-color 400ms ease-in-out",
        }}
      />
    </div>
  );
}
