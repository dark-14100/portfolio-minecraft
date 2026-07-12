"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { useAudio } from "@/hooks/useAudio";
import ScreenshotCarousel from "./ScreenshotCarousel";

interface ServerInfoWindowProps {
  /** The selected project, or null when the window is closed. */
  project: Project | null;
  onClose: () => void;
}

/** Split an overview paragraph into sentence bullets for the description box. */
function toBullets(text: string): string[] {
  return text
    .split(/\.\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => (s.endsWith(".") ? s : `${s}.`));
}

/**
 * Uniform dark overlay behind the card content — identical for every project.
 * Mirrors the darkened site backdrop (near-black base + a soft radial vignette)
 * so the modal reads as the same surface. Pure inline SVG, no per-project
 * variation, kept behind the bars and book paper above.
 */
function BiomeBackground() {
  return (
    <svg className="pdx-bg" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="pdx-vignette" cx="50%" cy="40%" r="75%">
          <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      {/* Consistent dark base + vignette, matching the backdrop scrim. */}
      <rect x="0" y="0" width="400" height="280" fill="#1b1e2a" />
      <rect x="0" y="0" width="400" height="280" fill="url(#pdx-vignette)" />
    </svg>
  );
}

/**
 * Project "Pokédex" card — a single continuous view (header banner,
 * screenshots, description) reskinned entirely in the Minecraft UI language.
 * Opened via local state in the list page; NOT a route. Focus is trapped
 * while open and restored to the triggering row on close.
 */
export default function ServerInfoWindow({ project, onClose }: ServerInfoWindowProps) {
  const { playClick } = useAudio();
  const windowRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const open = project !== null;
  const locked = project?.status === "locked";

  // Esc to close + focus trap.
  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = windowRef.current?.querySelectorAll<HTMLElement>(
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
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Move focus into the window on open; restore to the triggering row on close.
  useEffect(() => {
    if (open) {
      windowRef.current?.focus();
    } else {
      returnFocusRef.current?.focus();
    }
  }, [open]);

  if (!project) return null;

  const handleClose = () => {
    playClick();
    onClose();
  };

  const dexNumber = String(projects.findIndex((p) => p.slug === project.slug) + 1).padStart(3, "0");
  const screenshots = project.screenshots ?? [];

  return (
    <div
      className="mc-overlay server-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={windowRef}
        className={`pdx-card${locked ? " pdx-card--locked" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdx-title"
        tabIndex={-1}
      >
        <BiomeBackground />

        <button type="button" className="pdx-close" onClick={handleClose} aria-label="Close">
          ✕
        </button>

        {/* 1. Header banner — number + title, tagline sub-bar. */}
        <div className="pdx-banner">
          <span className="pdx-banner-icon" style={{ backgroundColor: project.accent }} aria-hidden="true" />
          <span className="pdx-banner-num" style={{ color: project.accent }}>
            {dexNumber}
          </span>
          <h2 id="pdx-title" className="pdx-banner-title">
            {project.name}
          </h2>
        </div>
        <div className="pdx-subbar">{project.tagline}</div>

        {/* 2. Screenshots — inline gallery with ‹ › nav + thumbnail strip.
             0 → one placeholder frame. */}
        <div className="pdx-screenshots">
          {screenshots.length === 0 ? (
            <div className="pdx-screenshot pdx-screenshot--placeholder">SCREENSHOT</div>
          ) : (
            <ScreenshotCarousel
              key={project.slug}
              images={screenshots}
              projectName={project.name}
            />
          )}
        </div>

        {/* 3. Parchment description box — bulleted overview + live/repo links. */}
        <div className="pdx-desc">
          {project.overview ? (
            <ul className="pdx-desc-list">
              {toBullets(project.overview).map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          ) : (
            "No description yet."
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="pdx-desc-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdx-desc-link"
                  onClick={() => playClick()}
                >
                  Live deployment ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdx-desc-link"
                  onClick={() => playClick()}
                >
                  GitHub repo ↗
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
