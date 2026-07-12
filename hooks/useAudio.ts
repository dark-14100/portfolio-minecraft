"use client";

import { useCallback, useEffect } from "react";
import { useSettingsStore } from "@/store/settingsStore";
import {
  playClickSfx,
  playPageTurnSfx,
  playWhooshSfx,
  setMusicVolume,
  unlockMusic,
} from "@/lib/audio";

/**
 * Provides menu click SFX and ambient music control, kept in sync with
 * the persisted settings store. Music playback only starts once
 * `unlock()` is called from a real user interaction (see AudioUnlocker).
 */
export function useAudio() {
  const musicVolume = useSettingsStore((s) => s.musicVolume);
  const sfxVolume = useSettingsStore((s) => s.sfxVolume);

  useEffect(() => {
    setMusicVolume(musicVolume / 100);
  }, [musicVolume]);

  const playClick = useCallback(() => {
    playClickSfx(sfxVolume / 100);
  }, [sfxVolume]);

  const playWhoosh = useCallback(() => {
    playWhooshSfx(sfxVolume / 100);
  }, [sfxVolume]);

  const playPageTurn = useCallback(() => {
    playPageTurnSfx(sfxVolume / 100);
  }, [sfxVolume]);

  const unlock = useCallback(() => {
    unlockMusic(musicVolume / 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { playClick, playWhoosh, playPageTurn, unlock };
}
