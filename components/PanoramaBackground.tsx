"use client";

import CubemapBackground from "@/components/CubemapBackground";

// BoxGeometry material order: [+X, -X, +Y, -Y, +Z, -Z]
// Side ring must be cyclically sequential: +X→+Z→-X→-Z
const DAY_FACE_TEXTURE_PATHS = [
  "/panorama/panorama_0.png", // +X
  "/panorama/panorama_2.png", // -X
  "/panorama/panorama_4.png", // +Y  up
  "/panorama/panorama_5.png", // -Y  down
  "/panorama/panorama_1.png", // +Z
  "/panorama/panorama_3.png", // -Z
];

const NIGHT_FACE_TEXTURE_PATHS = [
  "/panorama/night/panorama_0.png",
  "/panorama/night/panorama_2.png",
  "/panorama/night/panorama_4.png",
  "/panorama/night/panorama_5.png",
  "/panorama/night/panorama_1.png",
  "/panorama/night/panorama_3.png",
];

export default function PanoramaBackground() {
  return (
    <CubemapBackground
      dayFacePaths={DAY_FACE_TEXTURE_PATHS}
      nightFacePaths={NIGHT_FACE_TEXTURE_PATHS}
    />
  );
}
