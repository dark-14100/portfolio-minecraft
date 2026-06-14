"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useEffect, useState } from "react";

export type TimeOfDay = "day" | "night";

interface SettingsState {
  musicVolume: number; // 0-100
  sfxVolume: number; // 0-100
  panoramaSpeed: number; // 0-200 (%)
  timeOfDay: TimeOfDay;
  setMusicVolume: (value: number) => void;
  setSfxVolume: (value: number) => void;
  setPanoramaSpeed: (value: number) => void;
  setTimeOfDay: (value: TimeOfDay) => void;
  toggleTimeOfDay: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      musicVolume: 50,
      sfxVolume: 100,
      panoramaSpeed: 100,
      timeOfDay: "day",
      setMusicVolume: (musicVolume) => set({ musicVolume }),
      setSfxVolume: (sfxVolume) => set({ sfxVolume }),
      setPanoramaSpeed: (panoramaSpeed) => set({ panoramaSpeed }),
      setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
      toggleTimeOfDay: () =>
        set((state) => ({
          timeOfDay: state.timeOfDay === "day" ? "night" : "day",
        })),
    }),
    {
      name: "mc-portfolio-settings",
      // Avoid reading localStorage during the initial render so the
      // server-rendered HTML and the client's first render match.
      // `useSettingsHydration` triggers the real read after mount.
      skipHydration: true,
    }
  )
);

/**
 * Rehydrates the persisted store from localStorage after mount and
 * reports whether that has happened yet. Call this once near the root
 * of the title screen.
 */
export function useSettingsHydration(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    useSettingsStore.persist.rehydrate();
    setHydrated(true);
  }, []);

  return hydrated;
}
