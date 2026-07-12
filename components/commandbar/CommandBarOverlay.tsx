"use client";

import { motion } from "framer-motion";

interface CommandBarOverlayProps {
  /** Skip the fade animation (the blur itself stays — it's not motion). */
  reducedMotion: boolean;
  /** Click-outside handler — fires when the dimmed area is pressed. */
  onMouseDown: () => void;
}

/**
 * Full-bleed blur + scrim that sits above any page background but below the
 * command bar, matching Minecraft dimming the world while chat is open.
 * Generic on purpose: it blurs whatever is painted beneath it, so it works
 * over the title panorama, the About village, or anything else.
 */
export default function CommandBarOverlay({ reducedMotion, onMouseDown }: CommandBarOverlayProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[70]"
      onMouseDown={onMouseDown}
      aria-hidden="true"
      initial={{ opacity: reducedMotion ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: reducedMotion ? 1 : 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18, ease: "easeOut" }}
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    />
  );
}
