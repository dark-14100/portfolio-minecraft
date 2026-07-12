"use client";

import CubemapBackground from "@/components/CubemapBackground";

// BoxGeometry material order: [+X, -X, +Y, -Y, +Z, -Z]
// Side ring must be cyclically sequential: +X→+Z→-X→-Z. Same face mapping
// as the title-screen panorama (components/PanoramaBackground.tsx); only
// one (day) set exists for this location, so there's no night crossfade.
const DAY_FACE_TEXTURE_PATHS = [
  "/gui/skills/cubemap/0.jpeg", // +X
  "/gui/skills/cubemap/2.jpeg", // -X
  "/gui/skills/cubemap/panorama_4.jpeg", // +Y  up
  "/gui/skills/cubemap/panorama_5.jpeg", // -Y  down
  "/gui/skills/cubemap/1.jpeg", // +Z
  "/gui/skills/cubemap/3.jpeg", // -Z
];

/**
 * Rotating cubemap backdrop for /skills, replacing the flat blurred-image
 * Backdrop used on /projects. Same skybox mechanics as the title screen
 * (rotation speed, reduced-motion) minus the day/night crossfade.
 */
export default function SkillsBackdrop() {
  return (
    <>
      <CubemapBackground dayFacePaths={DAY_FACE_TEXTURE_PATHS} />

      {/* Vignette so the centered inventory panel stays the focus,
          consistent with the projects/about backdrop treatment. */}
      <div
        className="fixed inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(90% 80% at 50% 40%, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </>
  );
}
