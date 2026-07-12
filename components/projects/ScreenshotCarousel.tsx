"use client";

import { useCallback, useEffect, useState } from "react";
import { useAudio } from "@/hooks/useAudio";

interface ScreenshotCarouselProps {
  /** All screenshots for the current project. */
  images: string[];
  /** Project name, used for alt text. */
  projectName: string;
}

/**
 * Inline screenshot gallery shown directly inside the Server Info window —
 * one framed screenshot at a time with ‹ › paging buttons, Left/Right arrow-key
 * navigation, and a row of Reddit-style pagination dots below (active dot
 * highlighted, click to jump). No overlay, no click-to-open.
 */
export default function ScreenshotCarousel({ images, projectName }: ScreenshotCarouselProps) {
  const { playClick } = useAudio();
  const [index, setIndex] = useState(0);
  const count = images.length;

  const goPrev = useCallback(() => {
    playClick();
    setIndex((i) => (i - 1 + count) % count);
  }, [count, playClick]);

  const goNext = useCallback(() => {
    playClick();
    setIndex((i) => (i + 1) % count);
  }, [count, playClick]);

  // Arrow-key paging while the gallery is on screen. Ignored when the user is
  // interacting with a text field (there are none here today, but stay safe).
  useEffect(() => {
    if (count < 2) return;
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [count, goPrev, goNext]);

  return (
    <div className="pdx-carousel">
      <div className="pdx-carousel-stage">
        {count > 1 && (
          <button
            type="button"
            className="pdx-carousel-nav pdx-carousel-nav--prev"
            onClick={goPrev}
            aria-label="Previous screenshot"
          >
            ‹
          </button>
        )}

        <div className="pdx-screenshot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[index]} alt={`${projectName} screenshot ${index + 1}`} />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="pdx-carousel-nav pdx-carousel-nav--next"
              onClick={goNext}
              aria-label="Next screenshot"
            >
              ›
            </button>
            <span className="pdx-carousel-counter" aria-hidden="true">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="pdx-carousel-dots">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`pdx-carousel-dot${i === index ? " pdx-carousel-dot--active" : ""}`}
              onClick={() => {
                playClick();
                setIndex(i);
              }}
              aria-label={`Go to screenshot ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
