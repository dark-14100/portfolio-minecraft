// TODO: drop ambient.mp3 / click.mp3 into public/audio/
// TODO: drop about-page SFX (whoosh.mp3 / page-turn.mp3) into public/audio/
// Until those files exist, playback errors are swallowed and every
// function here becomes a safe no-op.

const MUSIC_SRC = "/audio/ambient.mp3";
const CLICK_SRC = "/audio/click.mp3";
const WHOOSH_SRC = "/audio/whoosh.mp3";
const PAGE_TURN_SRC = "/audio/page-turn.mp3";

let musicEl: HTMLAudioElement | null = null;
let clickEl: HTMLAudioElement | null = null;
let whooshEl: HTMLAudioElement | null = null;
let pageTurnEl: HTMLAudioElement | null = null;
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

function getWhooshElement(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!whooshEl) {
    whooshEl = new Audio(WHOOSH_SRC);
    whooshEl.preload = "auto";
  }
  return whooshEl;
}

function getPageTurnElement(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!pageTurnEl) {
    pageTurnEl = new Audio(PAGE_TURN_SRC);
    pageTurnEl.preload = "auto";
  }
  return pageTurnEl;
}

/** Plays a one-shot SFX from the start, swallowing any load/play error. */
function playOneShot(el: HTMLAudioElement | null, volume: number): void {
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

/**
 * Plays the menu click sound effect from the start, at the given volume.
 */
export function playClickSfx(volume: number): void {
  playOneShot(getClickElement(), volume);
}

/**
 * Plays the page-flurry whoosh/flutter when the journal opens.
 */
export function playWhooshSfx(volume: number): void {
  playOneShot(getWhooshElement(), volume);
}

/**
 * Plays the soft page-turn sound on each journal page flip.
 */
export function playPageTurnSfx(volume: number): void {
  playOneShot(getPageTurnElement(), volume);
}
