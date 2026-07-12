"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useSettingsHydration } from "@/store/settingsStore";
import AudioUnlocker from "./AudioUnlocker";
import OptionsMenu from "./OptionsMenu";
import DisclaimerModal from "./DisclaimerModal";

interface OverlayContextValue {
  openOptions: () => void;
  openDisclaimer: () => void;
  /** True while any overlay (Options or Disclaimer) is open. */
  isOverlayOpen: boolean;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function useOverlay(): OverlayContextValue {
  const ctx = useContext(OverlayContext);
  if (!ctx) {
    throw new Error("useOverlay must be used within an OverlayProvider");
  }
  return ctx;
}

export default function OverlayProvider({ children }: { children: ReactNode }) {
  useSettingsHydration();

  const [optionsOpen, setOptionsOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);

  return (
    <OverlayContext.Provider
      value={{
        openOptions: () => setOptionsOpen(true),
        openDisclaimer: () => setDisclaimerOpen(true),
        isOverlayOpen: optionsOpen || disclaimerOpen,
      }}
    >
      {children}
      <AudioUnlocker />
      <OptionsMenu open={optionsOpen} onClose={() => setOptionsOpen(false)} />
      <DisclaimerModal open={disclaimerOpen} onClose={() => setDisclaimerOpen(false)} />
    </OverlayContext.Provider>
  );
}
