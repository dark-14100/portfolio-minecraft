"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { IdleAnimation, type SkinViewer as SkinViewerInstance } from "skinview3d";
import { skin } from "@/data/aboutContent";

// react-skinview3d touches WebGL/DOM, so keep it client-only. It's a named
// export, so unwrap it for next/dynamic.
const ReactSkinview3d = dynamic(
  () => import("react-skinview3d").then((m) => m.ReactSkinview3d),
  { ssr: false }
);

interface SkinViewerProps {
  width?: number;
  height?: number;
}

/**
 * Animated 3D Minecraft skin (idle pose, drag-to-rotate). Spins up its own
 * WebGL context separate from the title-screen panorama.
 *
 * NOTE: react-skinview3d@7 does NOT dispose its SkinViewer on unmount, so
 * we capture the instance and dispose it ourselves to avoid leaking WebGL
 * contexts when leaving the spread / page.
 */
export default function SkinViewer({ width = 220, height = 300 }: SkinViewerProps) {
  const viewerRef = useRef<SkinViewerInstance | null>(null);

  useEffect(() => {
    return () => {
      // Dispose on unmount (and StrictMode double-invoke is safe: dispose()
      // guards via the `disposed` flag internally).
      viewerRef.current?.dispose();
      viewerRef.current = null;
    };
  }, []);

  return (
    <div
      className="flex items-center justify-center"
      aria-label={skin.ariaLabel}
      role="img"
    >
      <ReactSkinview3d
        skinUrl={skin.url}
        width={width}
        height={height}
        onReady={({ viewer }) => {
          viewerRef.current = viewer;
          // Idle only — no walk/run (locked decision).
          viewer.animation = new IdleAnimation();
          // Drag to rotate; no zoom/pan so it doesn't hijack page scroll.
          viewer.controls.enableRotate = true;
          viewer.controls.enableZoom = false;
          viewer.controls.enablePan = false;
          viewer.zoom = 0.9;
        }}
      />
    </div>
  );
}
