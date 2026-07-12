"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useSettingsStore } from "@/store/settingsStore";
import { useReducedMotion } from "@/lib/useReducedMotion";

const BASE_ROTATION_SPEED = 0.015;
const BOX_SIZE = 1000;
// Day/night crossfade duration, matching the journal Backdrop (400ms).
const FADE_SECONDS = 0.4;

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

type SkyboxProps = {
  dayFacePaths: string[];
  nightFacePaths?: string[];
};

function Skybox({ dayFacePaths, nightFacePaths }: SkyboxProps) {
  const groupRef = useRef<THREE.Group>(null);
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const panoramaSpeed = useSettingsStore((s) => s.panoramaSpeed);
  const reducedMotion = useReducedMotion();
  const hasNight = Boolean(nightFacePaths);

  const dayTextures = useTexture(dayFacePaths);
  // Rules of hooks require this to run unconditionally; when there's no
  // night set, it just re-reads the (already cached) day textures and the
  // night mesh below is never mounted.
  const nightTextures = useTexture(nightFacePaths ?? dayFacePaths);

  // Both sets are preloaded once and kept resident; toggling time of day
  // just fades the night layer over the day layer, so there is no repeated
  // load/dispose cycle to leak.
  useMemo(() => {
    prepareTextures(dayTextures);
    if (hasNight) prepareTextures(nightTextures);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayTextures, nightTextures, hasNight]);

  // Live handles to the night-layer materials + current crossfade opacity.
  // Seeded to the current setting so the first paint matches state with no
  // flash, then eased toward the target in the frame loop.
  const nightMatsRef = useRef<THREE.MeshBasicMaterial[]>([]);
  const nightOpacityRef = useRef(hasNight && timeOfDay === "night" ? 1 : 0);
  const initialNightOpacity = useRef(
    hasNight && timeOfDay === "night" ? 1 : 0
  ).current;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * BASE_ROTATION_SPEED * (panoramaSpeed / 100);
    }

    if (!hasNight) return;

    // Crossfade the night layer toward 1 (night) or 0 (day) over FADE_SECONDS.
    const target = timeOfDay === "night" ? 1 : 0;
    const current = nightOpacityRef.current;
    if (current !== target) {
      const step = reducedMotion ? 1 : delta / FADE_SECONDS;
      const next =
        target > current
          ? Math.min(target, current + step)
          : Math.max(target, current - step);
      nightOpacityRef.current = next;
      for (const mat of nightMatsRef.current) {
        if (mat) mat.opacity = next;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Day layer: always opaque, behind. */}
      <mesh>
        <boxGeometry args={[BOX_SIZE, BOX_SIZE, BOX_SIZE]} />
        {dayTextures.map((texture, i) => (
          <meshBasicMaterial
            key={i}
            attach={`material-${i}`}
            map={texture}
            side={THREE.BackSide}
            toneMapped={false}
          />
        ))}
      </mesh>

      {/* Night layer: same box, drawn on top with depthTest off so its
          per-material opacity cleanly crossfades over the day layer. The
          shared group keeps both perfectly aligned while rotating. Only
          mounted when a distinct night set was actually provided. */}
      {hasNight && (
        <mesh renderOrder={1}>
          <boxGeometry args={[BOX_SIZE, BOX_SIZE, BOX_SIZE]} />
          {nightTextures.map((texture, i) => (
            <meshBasicMaterial
              key={i}
              attach={`material-${i}`}
              ref={(mat: THREE.MeshBasicMaterial | null) => {
                if (mat) nightMatsRef.current[i] = mat;
              }}
              map={texture}
              side={THREE.BackSide}
              toneMapped={false}
              transparent
              depthTest={false}
              opacity={initialNightOpacity}
            />
          ))}
        </mesh>
      )}
    </group>
  );
}

export type CubemapBackgroundProps = SkyboxProps;

/**
 * Rotating skybox cubemap, fixed behind page content. Takes 6 face
 * textures (BoxGeometry material order: [+X, -X, +Y, -Y, +Z, -Z], side
 * ring cyclically sequential +X→+Z→-X→-Z) and an optional night set that
 * crossfades in per the persisted time-of-day setting.
 */
export default function CubemapBackground({ dayFacePaths, nightFacePaths }: CubemapBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 0], fov: 75, near: 0.1, far: 2000 }}>
        <Skybox dayFacePaths={dayFacePaths} nightFacePaths={nightFacePaths} />
      </Canvas>
    </div>
  );
}
