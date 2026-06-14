"use client";

import { useAudio } from "@/hooks/useAudio";
import { useOverlay } from "./OverlayProvider";

export default function InfoButton({ className }: { className?: string }) {
  const { playClick } = useAudio();
  const { openDisclaimer } = useOverlay();

  const handleClick = () => {
    playClick();
    openDisclaimer();
  };

  return (
    <button
      type="button"
      className={`mc-icon-button ${className ?? ""}`}
      aria-label="About this site"
      onClick={handleClick}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gui/info.png" alt="" />
    </button>
  );
}
