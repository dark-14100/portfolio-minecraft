"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useAudio } from "@/hooks/useAudio";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Transparent RGBA hero render of the slanted closed book. If it ever
// fails to load, the book_cover.png sprite stand-in is shown instead.
const HERO_SRC = "/gui/book/book-closed-transparent.png";

interface ClosedBookProps {
  onOpen: () => void;
  /** True while the parent is animating the book out (opening/closing). */
  exiting?: boolean;
  /** Focus the book on mount (used when returning from the open book). */
  autoFocus?: boolean;
}

/**
 * Slanted, gently floating closed-book hero. Click / Enter / Space opens
 * the journal. Falls back to a CSS book shape until the real render lands.
 */
export default function ClosedBook({ onOpen, exiting = false, autoFocus = false }: ClosedBookProps) {
  const { playWhoosh } = useAudio();
  const reducedMotion = useReducedMotion();
  const [heroFailed, setHeroFailed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  // Return focus to the book when coming back from the open journal.
  useEffect(() => {
    if (autoFocus) buttonRef.current?.focus();
  }, [autoFocus]);

  // Fade the "click to open" hint in after a short idle beat.
  useEffect(() => {
    const id = setTimeout(() => setShowHint(true), 2000);
    return () => clearTimeout(id);
  }, []);

  // The hero <img> is server-rendered, so a 404 can fire its error event
  // before React attaches onError. Catch that already-failed case on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHeroFailed(true);
    }
  }, []);

  const handleOpen = () => {
    playWhoosh();
    onOpen();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleOpen();
    }
  };

  return (
    <div
      className="pointer-events-none flex h-full w-full flex-col items-center justify-center gap-6"
      style={{ perspective: 1400 }}
    >
      {/* The click target is a plain (untransformed) button so its hit-test
          region survives compositing. The 3D slant/float/hover live on the
          inner motion.div — a transformed element on its own composited layer
          can otherwise drop its hit region and let pointer events fall through
          (most visible under reduced motion, where the float is static). */}
      <button
        ref={buttonRef}
        type="button"
        aria-label="Open journal"
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        className="pointer-events-auto cursor-pointer border-0 bg-transparent p-0 outline-none focus-visible:drop-shadow-[0_0_14px_rgba(255,255,160,0.8)]"
      >
        <motion.div
          style={{ transformStyle: "preserve-3d" }}
          initial={false}
          animate={{
            // Static isometric slant (composed by framer alongside the float).
            rotateX: 8,
            rotateY: -14,
            rotateZ: -3,
            // Gentle infinite float unless reduced motion is requested.
            y: reducedMotion ? 0 : [-6, 6, -6],
            scale: exiting ? 1.05 : 1,
            opacity: exiting ? 0 : 1,
          }}
          whileHover={{ scale: 1.03 }}
          transition={{
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 0 },
            rotateY: { duration: 0 },
            rotateZ: { duration: 0 },
            scale: { duration: 0.25 },
            opacity: { duration: 0.2 },
          }}
        >
          {heroFailed ? (
            <PlaceholderBook />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={imgRef}
              src={HERO_SRC}
              alt="Closed journal book"
              onError={() => setHeroFailed(true)}
              className="block w-auto select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
              style={{
                height: "clamp(360px, 70vh, 760px)",
                objectFit: "contain",
                imageRendering: "pixelated",
              }}
              draggable={false}
            />
          )}
        </motion.div>
      </button>

      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: showHint && !exiting ? 0.85 : 0 }}
        transition={{ duration: 1 }}
        className="text-white"
        style={{
          fontFamily: "var(--font-monocraft)",
          fontSize: "1rem",
          textShadow: "2px 2px 0 #3f3f3f",
        }}
      >
        click to open
      </motion.span>
    </div>
  );
}

/**
 * Stand-in for the closed-book hero until the transparent slanted render is
 * dropped in at {@link HERO_SRC}. Uses the authentic Bedrock book_cover.png
 * sprite scaled up (pixelated) so the page reads as themed rather than broken.
 */
function PlaceholderBook() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/gui/book/book_cover.png"
      alt="Closed journal book"
      className="block w-auto select-none drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
      style={{
        height: "clamp(320px, 64vh, 680px)",
        objectFit: "contain",
        imageRendering: "pixelated",
      }}
      draggable={false}
    />
  );
}
