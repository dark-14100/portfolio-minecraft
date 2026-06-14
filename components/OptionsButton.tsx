"use client";

import { useAudio } from "@/hooks/useAudio";
import { useOverlay } from "./OverlayProvider";

export default function OptionsButton() {
  const { playClick } = useAudio();
  const { openOptions } = useOverlay();

  const handleClick = () => {
    playClick();
    openOptions();
  };

  return (
    <button type="button" className="mc-button mc-button-half" onClick={handleClick}>
      Options...
    </button>
  );
}
