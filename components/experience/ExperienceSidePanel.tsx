"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { ExperienceNode } from "@/data/experience";
import { useAudio } from "@/hooks/useAudio";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ExperienceSidePanelProps {
  node: ExperienceNode;
  onClose: () => void;
}

/**
 * Slide-in "field notes" drawer for a clicked pin — from the right on
 * desktop, from the bottom on mobile — reusing the map's own book_frame
 * parchment chrome (see .experience-drawer in globals.css) rather than the
 * Projects modal's dark pdx-card theme, so it reads as part of the map
 * rather than a foreign dialog dropped onto it. Non-modal by design (per
 * the brief: overlay part of the map, not hide it) — click-outside-to-close
 * is a plain `document` pointerdown listener rather than a full-screen
 * scrim, so it never blocks a click from reaching whatever's underneath it:
 * clicking a *different* pin still switches the drawer's content (that
 * pin's own onClick handles it) instead of just closing it, and clicking
 * empty terrain closes it.
 *
 * Mount/unmount (and the resulting slide-in/out) is owned by the caller via
 * AnimatePresence, keyed on a constant "drawer" key — see ExperienceScreen.
 * That way switching between pins while the drawer is already open swaps
 * its content in place instead of replaying the slide each time.
 */
export default function ExperienceSidePanel({ node, onClose }: ExperienceSidePanelProps) {
  const { playClick } = useAudio();
  const reducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Lazy initializer, not a post-mount effect: this component only ever
  // mounts client-side (selectedNode starts null and only flips from a
  // click, well after hydration), so reading window here is safe and avoids
  // a wrong-axis first frame — an effect-driven fixup would commit
  // framer-motion's `initial` with the desktop (x) axis, then switch the
  // element to bottom-sheet (y) positioning without ever clearing that
  // stale x transform, leaving the sheet stuck off-screen to the right.
  const [isNarrow, setIsNarrow] = useState(() => window.innerWidth < 640);
  useEffect(() => {
    const check = () => setIsNarrow(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleClose = () => {
    playClick();
    onClose();
  };

  // Capture the triggering pin, focus the panel, trap Tab, close on Esc —
  // and restore focus to the pin on unmount (including the exit-animation
  // unmount driven by the caller's AnimatePresence).
  useEffect(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Click-outside-to-close. A pin click is left alone entirely — its own
  // onClick already decides what happens (switch content, or no-op if it's
  // the same node) — so this only fires handleClose for clicks that land
  // outside both the panel and every pin (empty terrain, the Back button,
  // etc).
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (target.closest(".map-pin")) return;
      handleClose();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasBullets = node.bullets.length > 0;
  const offscreen = isNarrow ? { y: "100%" } : { x: "100%" };
  const onscreen = isNarrow ? { y: 0 } : { x: 0 };

  return (
    <motion.div
      ref={panelRef}
      className={`experience-drawer${isNarrow ? " experience-drawer--bottom" : " experience-drawer--right"}`}
      role="dialog"
      aria-labelledby="exp-drawer-title"
      tabIndex={-1}
      initial={reducedMotion ? onscreen : offscreen}
      animate={onscreen}
      exit={reducedMotion ? onscreen : offscreen}
      transition={{ duration: reducedMotion ? 0 : 0.32, ease: "easeOut" }}
    >
      <button type="button" className="experience-drawer-close" onClick={handleClose}>
        ✕ Close
      </button>

      <div className="experience-drawer-body">
        <h2 id="exp-drawer-title" className="journal-heading" style={{ fontSize: "1.4rem" }}>
          {node.org}
        </h2>
        <p className="journal-subtle" style={{ marginBottom: 14 }}>
          {node.title}
          {node.dateRange ? ` · ${node.dateRange}` : ""}
        </p>

        {hasBullets ? (
          <ul className="pdx-desc-list">
            {node.bullets.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="journal-prose">{node.summary || "More details coming soon."}</p>
        )}
      </div>
    </motion.div>
  );
}
