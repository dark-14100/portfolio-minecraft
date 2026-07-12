import { ScrapbookDoodle } from './ScrapbookDoodle';

/**
 * Right leaf of spread 1 (page 2) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadIntro.tsx),
 * which already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * The "Things I Enjoy" list's font sizes/icon boxes/gaps use `cqh` (see
 * Page1Bio's docstring for the full rationale) instead of fixed px — the
 * leaf's rendered width barely moves across real laptop viewports but its
 * height swings hard with window.innerHeight, and this list's fixed-px row
 * height meant the last row ("Building Stuff") got clipped under
 * `overflow: hidden` on shorter screens. Calibrated against the same
 * 723px-tall reference leaf as Page1Bio: 24px/20px/40px/12px become
 * 3.32/2.766/5.533/1.66 (px ÷ 723 × 100).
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
    <div className="absolute inset-0" style={{ containerType: 'size' }}>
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
        style={{ top: '61%', left: '45%', width: '42%' }}
      />

      {/* Things I Enjoy list — flex row per item so every icon sits in an
          identical bounding box regardless of its source PNG's padding.
          Tightened top offset + gaps so all 4 rows clear the page bottom
          instead of the last one clipping under overflow-hidden. */}
      <div className="absolute" style={{ top: '59%', left: '1%', width: '58.5%' }}>
        <h2
          className="font-semibold text-black"
          style={{ fontSize: '3.32cqh', marginBottom: '1.66cqh' }}
        >
          Things I Enjoy
        </h2>

        <div className="flex flex-col" style={{ gap: '1.66cqh' }}>
          {enjoyList.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <div
                className="flex items-center justify-center shrink-0"
                style={{ width: '5.533cqh', height: '5.533cqh' }}
              >
                <img
                  src={item.icon}
                  alt=""
                  draggable={false}
                  className="max-w-full max-h-full object-contain select-none pointer-events-none"
                />
              </div>
              <p className="text-black" style={{ fontSize: '2.766cqh' }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}