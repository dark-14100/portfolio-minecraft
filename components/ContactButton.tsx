"use client";

import { useAudio } from "@/hooks/useAudio";
import { useUIStore } from "@/store/uiStore";

/**
 * Title-screen corner icon button that opens the contact ("Send a Letter")
 * modal. Reuses the shared `mc-icon-button` 9-slice styling (same as the
 * former InfoButton) with the vanilla envelope/invite sprite, and opens the
 * same globally-mounted <ContactModal> the `/mail` command does via the
 * shared uiStore.
 */
export default function ContactButton({ className }: { className?: string }) {
  const { playClick } = useAudio();
  const openContact = useUIStore((s) => s.openContact);

  const handleClick = () => {
    playClick();
    openContact();
  };

  return (
    <button
      type="button"
      className={`mc-icon-button ${className ?? ""}`}
      aria-label="Send a letter"
      title="Send a letter"
      onClick={handleClick}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gui/invite.png" alt="" />
    </button>
  );
}
