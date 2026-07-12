"use client";

import { useEffect } from "react";
import { useAudio } from "@/hooks/useAudio";

/**
 * Starts ambient music on the first user interaction anywhere on the
 * page (click, tap, or keypress), Minecraft-style. Renders nothing.
 */
export default function AudioUnlocker() {
  const { unlock } = useAudio();

  useEffect(() => {
    const handleInteraction = () => {
      unlock();
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };

    window.addEventListener("pointerdown", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, [unlock]);

  return null;
}
