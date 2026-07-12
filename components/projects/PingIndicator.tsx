"use client";

import type { ProjectStatus } from "@/data/projects";

interface PingIndicatorProps {
  status: ProjectStatus;
}

// Authentic Minecraft server-list ping sprites (10x8 each), mapped to project
// status. Offline rows show full bars faded to grey (via CSS) rather than the
// red cannot-connect glyph — the red signal lives in the flavor text instead.
const SPRITE: Record<ProjectStatus, string> = {
  online: "/gui/ping_5.png", // 5 green bars (full signal)
  demo: "/gui/ping_3.png", // 3 green bars
  offline: "/gui/ping_5.png", // greyed out below
  locked: "/gui/ping_1.png", // 1 dim bar
};

const LABEL: Record<ProjectStatus, string> = {
  online: "Online",
  demo: "Demo available",
  offline: "Offline — cannot connect",
  locked: "Locked",
};

/**
 * Minecraft server-list "ping" / connection glyph, using the real game ping
 * sprites scaled 2x with image-rendering: pixelated to stay crisp.
 */
export default function PingIndicator({ status }: PingIndicatorProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`ping-indicator${status === "offline" ? " ping-indicator--faded" : ""}`}
      src={SPRITE[status]}
      alt={LABEL[status]}
      title={LABEL[status]}
      width={20}
      height={16}
      draggable={false}
    />
  );
}
