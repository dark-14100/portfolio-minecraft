"use client";

import { useAudio } from "@/hooks/useAudio";
import { TOTAL_SPREADS } from "@/data/aboutContent";

interface NavBarProps {
  currentSpread: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

/**
 * Fixed bottom navigation for the open journal: prev / page indicator /
 * next / close. Reuses the authentic 9-slice button chrome. Each control
 * plays the shared click SFX.
 */
export default function NavBar({ currentSpread, onPrev, onNext, onClose }: NavBarProps) {
  const { playClick } = useAudio();

  const withClick = (fn: () => void) => () => {
    playClick();
    fn();
  };

  const atStart = currentSpread <= 0;
  const atEnd = currentSpread >= TOTAL_SPREADS - 1;

  return (
    <nav className="journal-navbar" aria-label="Journal navigation">
      <button
        type="button"
        className="book-arrow book-arrow-prev"
        onClick={withClick(onPrev)}
        disabled={atStart}
        aria-label="Previous spread"
      />

      <span className="journal-indicator" aria-live="polite">
        {currentSpread + 1} / {TOTAL_SPREADS}
      </span>

      <button
        type="button"
        className="book-arrow book-arrow-next"
        onClick={withClick(onNext)}
        disabled={atEnd}
        aria-label="Next spread"
      />

      <button
        type="button"
        className="mc-button mc-button-half"
        style={{ width: "min(150px, 34vw)", height: 44, fontSize: "0.9rem" }}
        onClick={withClick(onClose)}
        aria-label="Close book"
      >
        Close book
      </button>
    </nav>
  );
}
