"use client";

import { useEffect, useRef } from "react";
import { useUIStore } from "@/store/uiStore";
import { useAudio } from "@/hooks/useAudio";

/** In-world "letter" — the three ways to reach me. Static, no form/backend. */
const CONTACT_LINKS = [
  { label: "Email", value: "aditya.s141007@gmail.com", href: "mailto:aditya.s141007@gmail.com" },
  { label: "GitHub", value: "github.com/dark-14100", href: "https://github.com/dark-14100" },
  { label: "LinkedIn", value: "linkedin.com/in/adityaseethamraju", href: "https://linkedin.com/in/adityaseethamraju" },
] as const;

/**
 * Contact ("Send a Letter") modal. Mounted once globally (see app/layout.tsx)
 * so it's reachable from every route — opened by the title-screen envelope
 * button and the `/mail` command alike, both flipping the shared
 * `useUIStore` flag.
 *
 * Styled as a parchment letter (book_frame 9-slice + cream + ink, matching
 * the About journal), NOT the stone Options panel. Behaviorally it mirrors
 * the Options modal exactly: a plain conditional render (no entrance
 * animation) behind the same `mc-overlay` scrim, with the title-screen
 * button stack hidden while it's open (see TitleScreen's `contactOpen`
 * check) so the backdrop dims/hides identically. Esc + click-outside + the
 * Done button all close it.
 */
export default function ContactModal() {
  const open = useUIStore((s) => s.contactOpen);
  const closeContact = useUIStore((s) => s.closeContact);
  const { playClick } = useAudio();
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = () => {
    playClick();
    closeContact();
  };

  // Esc-to-close + focus trap while open; restore focus to the opener on close.
  useEffect(() => {
    if (!open) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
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
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="mc-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        className="contact-letter"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        tabIndex={-1}
      >
        <h2 id="contact-title" className="contact-letter-heading">
          Send a Letter
        </h2>
        <p className="contact-letter-intro">Find me at any of these — I usually write back.</p>

        <ul className="contact-letter-lines">
          {CONTACT_LINKS.map((link) => (
            <li key={link.label} className="contact-letter-line">
              <span className="contact-letter-label">{link.label}</span>
              {" — "}
              <a
                className="contact-letter-link"
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={playClick}
              >
                {link.value}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <button type="button" className="mc-button" onClick={handleClose}>
        Done
      </button>
    </div>
  );
}
