"use client";

import { create } from "zustand";

/**
 * Transient, cross-page UI state (not persisted — unlike settingsStore).
 *
 * The contact modal lives here rather than in OverlayProvider because that
 * provider is only mounted on the home page, whereas this modal is opened
 * both by the title-screen envelope button AND by the global `/mail` command
 * (which can fire from any route). A plain Zustand store is the same
 * mechanism the command registry already uses for settings
 * (`useSettingsStore.getState()`), so both entry points share one source of
 * truth and one globally-mounted <ContactModal>.
 */
interface UIState {
  contactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  contactOpen: false,
  openContact: () => set({ contactOpen: true }),
  closeContact: () => set({ contactOpen: false }),
}));
