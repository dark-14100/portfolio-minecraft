"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useSettingsStore } from "@/store/settingsStore";

const BASE_ROTATION_SPEED = 0.015;
const BOX_SIZE = 1000;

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

// BackSide rendering shows the inside of each face, which mirrors the
// texture horizontally. Flip the 4 side faces back so the source images
// appear un-mirrored and line up edge-to-edge in the given order.
function prepareTextures(textures: THREE.Texture[]) {
  textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));

  [textures[0], textures[1], textures[4], textures[5]].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = -1;
    t.offset.x = 1;
  });

  // rotate top (+Y) and bottom (-Y) to align with the side ring.
  [textures[2], textures[3]].forEach((t) => {
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI;
  });
}

function Skybox() {
  const groupRef = useRef<THREE.Group>(null);
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const panoramaSpeed = useSettingsStore((s) => s.panoramaSpeed);

  const dayTextures = useTexture(DAY_FACE_TEXTURE_PATHS);
  const nightTextures = useTexture(NIGHT_FACE_TEXTURE_PATHS);

  // Both sets are preloaded once and kept resident; toggling time of day
  // just swaps which set feeds the materials below, so there is no
  // repeated load/dispose cycle to leak.
  useMemo(() => {
    prepareTextures(dayTextures);
    prepareTextures(nightTextures);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayTextures, nightTextures]);

  const textures = timeOfDay === "night" ? nightTextures : dayTextures;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * BASE_ROTATION_SPEED * (panoramaSpeed / 100);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[BOX_SIZE, BOX_SIZE, BOX_SIZE]} />
        {textures.map((texture, i) => (
          <meshBasicMaterial
            key={i}
            attach={`material-${i}`}
            map={texture}
            side={THREE.BackSide}
            toneMapped={false}
          />
        ))}
      </mesh>
    </group>
  );
}

export default function PanoramaBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 2000 }}>
        <Skybox />
      </Canvas>
    </div>
  );
}
