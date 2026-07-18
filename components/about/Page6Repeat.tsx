/**
 * Right leaf of spread 3 (page 6) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadBeyond.tsx).
 *
 * Content is authored at a fixed 560x723 canvas and scaled to fit the
 * leaf's actual box via `ScaleToFit` (see its docstring, and Page1Bio's).
 * This page's own layout was already plain `%` throughout (no `cqw`/`cqh`
 * mixing), so it wasn't one of the pages that broke — wrapped here anyway
 * for consistency with the rest of the book. The Spotify iframe's `height:
 * 152px` deliberately stays an unscaled literal even inside the canvas:
 * `transform: scale()` on an ancestor is purely visual/paint, it doesn't
 * change a descendant's actual layout box, so the iframe's own internal
 * document still sees a true 152px viewport and reliably picks Spotify's
 * compact layout breakpoint regardless of the leaf's rendered size.
 *
 * Position pulled from Figma (get_metadata on node 84:2, fileKey
 * MrWodstksESXJk3QaIciQ3): the header sits at the same top offset as
 * "Beyond Code" on the facing leaf. Figma marks this title Regular weight
 * (vs. the facing page's SemiBold), so no font-semibold here.
 *
 * The bottom-corner tree + bee scatter mirrors Page1Bio's — same assets,
 * horizontally flipped and re-anchored to the opposite corner, so it reads
 * as growing out of the far corner of the whole book (page 1 is the first
 * leaf, page 6 the last). Mirroring is two steps per doodle: reflect `left`
 * across the page (`100% - left - width`) and invert its `flip`, since
 * ScrapbookDoodle's scaleX(-1) mirrors within a fixed box rather than
 * moving it.
 */

import { ScaleToFit } from './ScaleToFit';
import { ScrapbookDoodle } from './ScrapbookDoodle';

const imgSpotify = '/gui/book/about_pg5and6/spotify-logo.png';
const imgTree = '/gui/book/about_pg1and2/tree.png';
const imgBee = '/gui/book/about_pg1and2/bee-1.png';

// Spotify's default "full" track embed is laid out with fixed internal
// px (fonts, padding) tuned for ~480x352 — it doesn't scale down, so
// squeezing it into a smaller box (to fit between the header and the
// bee/tree doodles below, only ~41% of the leaf's height) just clips its
// content instead of shrinking it. Spotify's "compact" embed is a
// single-row layout (thumbnail + title/artist + play button) designed to
// reflow safely at small sizes instead — it's triggered purely by giving
// the iframe Spotify's documented compact height, 152px, used as a fixed
// px value below rather than leaf-relative: the leaf's rendered width
// barely moves across real viewports but its height swings 540-790px, so
// a % height would drift in and out of the 152px breakpoint.
const spotifyTrackId = '2jdAk8ATWIL3dwT47XpRfu';

export function Page6Repeat() {
  return (
    <ScaleToFit width={560} height={723}>
      <div className="absolute flex items-center gap-3" style={{ top: '9.5%', left: '4%', width: '90%' }}>
        <h1 className="text-[24px] text-black">On Repeat</h1>
        <img
          src={imgSpotify}
          alt="Spotify"
          draggable={false}
          className="select-none pointer-events-none"
          style={{ width: '7%', aspectRatio: '1 / 1' }}
        />
      </div>

      <div className="absolute" style={{ top: '25%', left: '1%', width: '90%', height: '152px' }}>
        <iframe
          title="Spotify player — On Repeat"
          src={`https://open.spotify.com/embed/track/${spotifyTrackId}?utm_source=generator`}
          width="100%"
          height="100%"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          style={{ borderRadius: 12, border: 'none' }}
        />
      </div>

      {/* Mirror of Page1Bio's bottom-left tree + bee scatter, re-anchored
          to this leaf's bottom-right corner (the far end of the book) and
          rendered after the iframe so it reads as a scrapbook sticker
          peeking over its corner rather than being hidden behind it. */}
      <ScrapbookDoodle src={imgTree} top="65%" left="59.5%" width="38%" flip />

      <ScrapbookDoodle src={imgBee} top="60%" left="43%" width="16%" flip />
      <ScrapbookDoodle src={imgBee} top="60%" left="15%" width="16%" />
      <ScrapbookDoodle src={imgBee} top="67%" left="32%" width="16%" flip />
      <ScrapbookDoodle src={imgBee} top="65%" left="1%" width="16%" />
      <ScrapbookDoodle src={imgBee} top="74%" left="18%" width="16%" flip />
      <ScrapbookDoodle src={imgBee} top="79%" left="43%" width="16%" flip />
    </ScaleToFit>
  );
}
