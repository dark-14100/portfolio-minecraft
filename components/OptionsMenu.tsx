"use client";

import { useEffect } from "react";
import { useAudio } from "@/hooks/useAudio";
import { useSettingsStore } from "@/store/settingsStore";
import PixelSlider from "./PixelSlider";

interface OptionsMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function OptionsMenu({ open, onClose }: OptionsMenuProps) {
  const { playClick } = useAudio();

  const musicVolume = useSettingsStore((s) => s.musicVolume);
  const sfxVolume = useSettingsStore((s) => s.sfxVolume);
  const panoramaSpeed = useSettingsStore((s) => s.panoramaSpeed);
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const setMusicVolume = useSettingsStore((s) => s.setMusicVolume);
  const setSfxVolume = useSettingsStore((s) => s.setSfxVolume);
  const setPanoramaSpeed = useSettingsStore((s) => s.setPanoramaSpeed);
  const toggleTimeOfDay = useSettingsStore((s) => s.toggleTimeOfDay);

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

  const handleToggleTimeOfDay = () => {
    playClick();
    toggleTimeOfDay();
  };

  return (
    <div className="mc-overlay">
      <h2 className="mc-overlay-title">Options</h2>

      <div className="mc-options-grid">
        <PixelSlider
          label="Music"
          value={musicVolume}
          min={0}
          max={100}
          step={5}
          onChange={setMusicVolume}
          formatValue={(v) => (v === 0 ? "OFF" : `${v}%`)}
        />

        <PixelSlider
          label="Sound"
          value={sfxVolume}
          min={0}
          max={100}
          step={5}
          onChange={setSfxVolume}
          formatValue={(v) => (v === 0 ? "OFF" : `${v}%`)}
        />

        <PixelSlider
          label="Panorama Speed"
          value={panoramaSpeed}
          min={0}
          max={200}
          step={10}
          onChange={setPanoramaSpeed}
          formatValue={(v) => (v === 0 ? "Paused" : v === 100 ? "Normal" : `${v}%`)}
        />

        <button type="button" className="mc-button" onClick={handleToggleTimeOfDay}>
          Time: {timeOfDay === "day" ? "Day" : "Night"}
        </button>
      </div>

      <button type="button" className="mc-button" onClick={handleDone}>
        Done
      </button>
    </div>
  );
}
