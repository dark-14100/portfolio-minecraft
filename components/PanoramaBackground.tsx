"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const ROTATION_SPEED = 0.15;
const BOX_SIZE = 1000;

// BoxGeometry material order: [+X, -X, +Y, -Y, +Z, -Z]
// Side ring must be cyclically sequential: +X→+Z→-X→-Z
const FACE_TEXTURE_PATHS = [
  "/panorama/panorama_0.png", // +X
  "/panorama/panorama_2.png", // -X  (was 3 — the bug)
  "/panorama/panorama_4.png", // +Y  up
  "/panorama/panorama_5.png", // -Y  down
  "/panorama/panorama_1.png", // +Z
  "/panorama/panorama_3.png", // -Z  (was 2 — the bug)
];

function Skybox() {
  const groupRef = useRef<THREE.Group>(null);
  const textures = useTexture(FACE_TEXTURE_PATHS);

  textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));

  // BackSide rendering shows the inside of each face, which mirrors the
  // texture horizontally. Flip the 4 side faces back so the source images
  // appear un-mirrored and line up edge-to-edge in the given order.
  [textures[0], textures[1], textures[4], textures[5]].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.x = -1;
    t.offset.x = 1;
  });

  // rotate top (+Y) and bottom (-Y) to align with the side ring.
  // tune: try Math.PI/2 or -Math.PI/2 if up/down don't line up.
  [textures[2], textures[3]].forEach((t) => {
    t.center.set(0.5, 0.5);
    t.rotation = Math.PI;
  });

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * ROTATION_SPEED;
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