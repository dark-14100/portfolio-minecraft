// TODO: drop ambient.mp3 / click.mp3 into public/audio/
// Until those files exist, playback errors are swallowed and every
// function here becomes a safe no-op.

const MUSIC_SRC = "/audio/ambient.mp3";
const CLICK_SRC = "/audio/click.mp3";

let musicEl: HTMLAudioElement | null = null;
let clickEl: HTMLAudioElement | null = null;
let musicUnlocked = false;

function getMusicElement(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!musicEl) {
    musicEl = new Audio(MUSIC_SRC);
    musicEl.loop = true;
    musicEl.preload = "auto";
  }
  return musicEl;
}

function getClickElement(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!clickEl) {
    clickEl = new Audio(CLICK_SRC);
    clickEl.preload = "auto";
  }
  return clickEl;
}

export function setMusicVolume(volume: number): void {
  const el = getMusicElement();
  if (!el) return;
  el.volume = Math.min(1, Math.max(0, volume));
}

/**
 * Starts the looping ambient track. Must be called from a real user
 * interaction handler (click) — browsers block unrequested audio.
 * Safe to call repeatedly; only the first call has an effect.
 */
export function unlockMusic(volume: number): void {
  if (musicUnlocked) return;
  const el = getMusicElement();
  if (!el) return;
  musicUnlocked = true;
  el.volume = Math.min(1, Math.max(0, volume));
  el.play().catch(() => {
    // Missing file or blocked autoplay — fail silently.
  });
}

/**
 * Plays the menu click sound effect from the start, at the given volume.
 */
export function playClickSfx(volume: number): void {
  const el = getClickElement();
  if (!el) return;
  try {
    el.volume = Math.min(1, Math.max(0, volume));
    el.currentTime = 0;
    el.play().catch(() => {
      // Missing file — fail silently.
    });
  } catch {
    // Some browsers throw synchronously if the element failed to load.
  }
}
