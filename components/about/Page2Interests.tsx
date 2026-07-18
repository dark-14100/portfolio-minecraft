import { ScaleToFit } from './ScaleToFit';
import { ScrapbookDoodle } from './ScrapbookDoodle';

/**
 * Right leaf of spread 1 (page 2) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadIntro.tsx),
 * which already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Content is authored at a fixed 560x723 canvas and scaled to fit the
 * leaf's actual box via `ScaleToFit` (see its docstring, and Page1Bio's)
 * instead of the previous per-element `cqh`/`cqw`/`calc()` mix — that
 * approach needed a bespoke `calc(% + Ncqw)` fix here (the list colliding
 * with the polaroid photo above it) and then broke again on Page3Build in
 * the same session, because different elements were scaling on different
 * axes and could drift out of proportion with each other. Scaling one
 * rigid 560x723 block means every element here — photo, frame, doodles,
 * list, headphones — moves together in lockstep; nothing can drift.
 * Percent-based `top`/`left`/`width` (frame/photo/doodles) work unchanged
 * against a fixed-size canvas; the old `cqh` list values and the `calc()`
 * offsets became plain px (× 723 ÷ 100, and × 560 ÷ 100 for the former
 * `cqw` terms).
 */

// These three are direct Figma exports with rotation already baked into the
// pixels (angles pre-aligned) — no CSS `rotate()` should be applied to them.
const imgPolaroid = '/gui/book/about_pg1and2/photo-final.png';
const imgFrame = '/gui/book/about_pg1and2/frame-final.png';
const imgFlower = '/gui/book/about_pg1and2/flower-final.png';
const imgGuitarAccent = '/gui/book/about_pg1and2/guitar-final.png';

const imgIconGuitar = '/gui/book/about_pg1and2/icon-guitar.png';
const imgIconCricket = '/gui/book/about_pg1and2/icon-cricket.png';
const imgIconPhysics = '/gui/book/about_pg1and2/icon-physics.png';
const imgIconBuilding = '/gui/book/about_pg1and2/icon-building.png';
const imgHeadphones = '/gui/book/about_pg1and2/icon-headphones.png';

const enjoyList = [
  { icon: imgIconGuitar, label: 'Guitar' },
  { icon: imgIconCricket, label: 'Cricket' },
  { icon: imgIconPhysics, label: 'Physics' },
  { icon: imgIconBuilding, label: 'Building Stuff' },
];

export function Page2Interests() {
  return (
    <ScaleToFit width={560} height={723}>
      {/* Item-frame texture sits behind the photo as its border — sized
          noticeably larger than the photo so its brown edge actually shows
          (a thin reveal just read as a black sliver). Both already rotated
          to match, so neither needs a CSS transform. */}
      <img
        src={imgFrame}
        alt=""
        draggable={false}
        className="absolute select-none pointer-events-none"
        style={{ top: '8%', left: '17%', width: '59%' }}
      />
      <img
        src={imgPolaroid}
        alt="Aditya playing guitar"
        draggable={false}
        className="absolute select-none pointer-events-none scale-105"
        style={{ top: '11%', left: '21%', width: '51%' }}
      />

      <ScrapbookDoodle src={imgFlower} top="9%" left="12%" width="16%" />

      {/* Guitar accent leaning off the photo's bottom-right corner — shifted
          up so the guitar's body (the lower portion of the source image,
          not the transparent canvas edge) is what overlaps the corner. */}
      <ScrapbookDoodle
        src={imgGuitarAccent}
        top="31%"
        left="59%"
        width="36%"
        className="drop-shadow-lg"
      />

      {/* Headphones, right of the "Things I Enjoy" list */}
      <img
        src={imgHeadphones}
        alt=""
        draggable={false}
        className="absolute select-none pointer-events-none scale-110"
        style={{ top: 421, left: '45%', width: '42%' }}
      />

      {/* Things I Enjoy list — flex row per item so every icon sits in an
          identical bounding box regardless of its source PNG's padding. */}
      <div className="absolute" style={{ top: 404, left: '1%', width: '58.5%' }}>
        <h2 className="font-semibold text-black" style={{ fontSize: 24, marginBottom: 12 }}>
          Things I Enjoy
        </h2>

        <div className="flex flex-col" style={{ gap: 12 }}>
          {enjoyList.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <div
                className="flex items-center justify-center shrink-0"
                style={{ width: 40, height: 40 }}
              >
                <img
                  src={item.icon}
                  alt=""
                  draggable={false}
                  className="max-w-full max-h-full object-contain select-none pointer-events-none"
                />
              </div>
              <p className="text-black" style={{ fontSize: 20 }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ScaleToFit>
  );
}
