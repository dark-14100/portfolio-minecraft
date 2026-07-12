/**
 * Placeholder content for the Journal (/about) page.
 *
 * Everything here is dummy copy / gray-box photos for the skeleton build.
 * Swapping in real content later should be a one-file edit: keep the shape
 * of these objects stable and the page components pick the changes up.
 *
 * Photo `src` values point at placeholder gray boxes under
 * `public/about/placeholders/`. Those files do not exist yet — the
 * <ItemFrame> component degrades gracefully (renders an empty framed box)
 * when the image is missing, so this is safe for the skeleton.
 */

export interface PhotoItem {
  src: string;
  alt: string;
  caption: string;
}

const PLACEHOLDER_DIR = "/about/placeholders";

/** Identity / handle used across nametag captions. */
export const HANDLE = "dark_1410";

/** Spread 1 — Intro. */
export const intro = {
  heading: "Hi, I'm Aditya",
  handle: HANDLE,
  // TODO: replace with real intro copy.
  prose: [
    "This is placeholder intro prose. A couple of sentences that introduce who I am, what I care about, and the kind of work that pulls me in.",
    "Second placeholder paragraph. Keep it readable and warm — this is the friendly front door to the journal.",
  ],
  nametag: HANDLE,
  location: {
    from: "Kerala",
    to: "Chennai",
  },
};

/** Spread 2 — Work. */
export const work = {
  heading: "What I do",
  // TODO: replace with real AI/RAG prose.
  prose: [
    "Placeholder paragraph about what I build — AI systems, retrieval-augmented generation, and the glue that makes them useful.",
    "Second placeholder paragraph going a little deeper into the kind of problems I like solving.",
  ],
  projects: [
    { src: `${PLACEHOLDER_DIR}/ph-1.png`, alt: "FloatChat project thumbnail", caption: "FloatChat" },
    { src: `${PLACEHOLDER_DIR}/ph-2.png`, alt: "MedScribe project thumbnail", caption: "MedScribe" },
    { src: `${PLACEHOLDER_DIR}/ph-3.png`, alt: "Helios project thumbnail", caption: "Helios" },
    { src: `${PLACEHOLDER_DIR}/ph-4.png`, alt: "Hackmate project thumbnail", caption: "Hackmate" },
  ] satisfies PhotoItem[],
};

/** Spread 3 — Beyond code. */
export const beyond = {
  heading: "Beyond code",
  // TODO: replace with real interests copy.
  prose: [
    "Placeholder paragraph about life outside the editor — music, sport, games, and staying in shape.",
    "Second placeholder paragraph rounding out the personal side.",
  ],
  photos: [
    { src: `${PLACEHOLDER_DIR}/ph-5.png`, alt: "Playing guitar", caption: "guitar" },
    { src: `${PLACEHOLDER_DIR}/ph-6.png`, alt: "Football", caption: "football" },
    { src: `${PLACEHOLDER_DIR}/ph-7.png`, alt: "Minecraft", caption: "minecraft" },
    { src: `${PLACEHOLDER_DIR}/ph-8.png`, alt: "Fitness", caption: "fitness" },
  ] satisfies PhotoItem[],
};

/** Skin shown in the 3D viewer on spread 1. */
export const skin = {
  url: "/skin.png",
  ariaLabel: `3D view of ${HANDLE}'s Minecraft skin`,
};

/** Total leaf count and spread mapping shared by OpenBook + NavBar. */
export const TOTAL_PAGES = 6;
export const TOTAL_SPREADS = 3;
