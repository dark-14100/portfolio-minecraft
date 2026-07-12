"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useSettingsHydration } from "@/store/settingsStore";
import { useReducedMotion } from "@/lib/useReducedMotion";
import AudioUnlocker from "@/components/AudioUnlocker";
import { useSettingsStore } from "@/store/settingsStore";
import { useAudio } from "@/hooks/useAudio";
import Backdrop from "./Backdrop";
import ClosedBook from "./ClosedBook";
import OpenBook from "./OpenBook";

export type BookState = "closed" | "opening" | "open" | "closing";
export type SpreadIndex = 0 | 1 | 2;

// Authentic Minecraft book-open: understated, ~300-400ms. The closed book
// scales up + fades while the open spread scales in from 0.92 → 1.0. These
// timers hand the state machine across the opening/closing beats.
const OPEN_MS = 350;
const CLOSE_MS = 250;
const REDUCED_MS = 200;

/**
 * The brain of the /about journal page. Owns the closed → opening → open →
 * closing state machine and decides which layers are mounted in each state.
 */
export default function JournalExperience() {
  // Rehydrate the persisted settings store on this route (the title screen
  // does this via OverlayProvider; the journal page is standalone).
  useSettingsHydration();
  const reducedMotion = useReducedMotion();
  const timeOfDay = useSettingsStore((s) => s.timeOfDay);
  const { playClick } = useAudio();

  const [bookState, setBookState] = useState<BookState>("closed");
  const [currentSpread, setCurrentSpread] = useState<SpreadIndex>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Whether the journal has been opened at least once, so the closed book is
  // only auto-focused when returning from the open book (never on first load).
  const hasOpenedRef = useRef(false);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const handleOpen = useCallback(() => {
    hasOpenedRef.current = true;
    setCurrentSpread(0);
    setBookState((prev) => (prev === "closed" ? "opening" : prev));
  }, []);

  const handleClose = useCallback(() => {
    setBookState((prev) => (prev === "open" ? "closing" : prev));
  }, []);

  // opening → open after the open-up beat.
  useEffect(() => {
    if (bookState !== "opening") return;
    const delay = reducedMotion ? REDUCED_MS : OPEN_MS;
    clearTimer();
    timerRef.current = setTimeout(() => setBookState("open"), delay);
    return clearTimer;
  }, [bookState, reducedMotion]);

  // closing → closed after the close-down beat.
  useEffect(() => {
    if (bookState !== "closing") return;
    const delay = reducedMotion ? REDUCED_MS : CLOSE_MS;
    clearTimer();
    timerRef.current = setTimeout(() => setBookState("closed"), delay);
    return clearTimer;
  }, [bookState, reducedMotion]);

  const showClosed = bookState !== "open";
  const showOpen = bookState !== "closed";
  const isClosing = bookState === "closing";

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <Backdrop />
      <AudioUnlocker />

      {/* Back-to-title control, mirroring the /projects screen's corner control. */}
      <div className="absolute left-4 top-4 z-50">
        <Link
          href="/"
          className="mc-button mc-button-half"
          style={{ width: "min(160px, 40vw)", height: 48, fontSize: "1rem" }}
          onClick={playClick}
        >
          Back
        </Link>
      </div>

      <AnimatePresence>
        {showClosed && (
          <motion.div
            key="closed-book"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            <ClosedBook
              onOpen={handleOpen}
              exiting={bookState === "opening" || bookState === "closing"}
              autoFocus={bookState === "closed" && hasOpenedRef.current}
            />
          </motion.div>
        )}

        {showOpen && (
          <motion.div
            key="open-book"
            className="pointer-events-none absolute inset-0"
            data-time={timeOfDay}
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.92 }}
            animate={{
              opacity: isClosing ? 0 : 1,
              scale: reducedMotion ? 1 : isClosing ? 0.96 : 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0.2 : isClosing ? 0.25 : 0.3,
              ease: "easeOut",
            }}
          >
            <OpenBook
              currentSpread={currentSpread}
              onSpreadChange={setCurrentSpread}
              onClose={handleClose}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
