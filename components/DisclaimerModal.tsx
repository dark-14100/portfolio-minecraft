"use client";

import { useEffect } from "react";
import { useAudio } from "@/hooks/useAudio";

interface DisclaimerModalProps {
  open: boolean;
  onClose: () => void;
}

export default function DisclaimerModal({ open, onClose }: DisclaimerModalProps) {
  const { playClick } = useAudio();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDone = () => {
    playClick();
    onClose();
  };

  return (
    <div className="mc-overlay">
      <div className="mc-panel">
        <p className="mc-panel-text">
          NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR
          MICROSOFT.
        </p>
        <p className="mc-panel-text mc-panel-text--small">Built by dark_1410</p>
      </div>

      <button type="button" className="mc-button" onClick={handleDone}>
        Done
      </button>
    </div>
  );
}
