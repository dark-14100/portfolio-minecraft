import { ScaleToFit } from './ScaleToFit';

/**
 * Left leaf of spread 3 (page 5) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadBeyond.tsx),
 * which already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Content is authored at a fixed 560x723 canvas and scaled to fit the
 * leaf's actual box via `ScaleToFit` (see its docstring, and Page1Bio's)
 * instead of fixed px directly on the leaf — this page originally used
 * plain px on the assumption its copy was short enough not to need
 * anything fancier, but that only held at the specific leaf height it was
 * eyeballed against; on a shorter leaf the 4th row ("Peak coding hours")
 * clipped under `overflow: hidden` same as pages 1-2 originally did.
 *
 * Everything lives in one flow container (title -> subheading -> list),
 * like Page1Bio, rather than each row being independently top-positioned
 * by percentage: at narrow leaf widths the item labels wrap to a second
 * line, and flow layout lets each row grow and push the next one down
 * instead of the two overlapping.
 */

const imgCube = '/gui/book/about_pg5and6/cube.png';
const imgGaming = '/gui/book/about_pg5and6/gaming.png';
const imgClover = '/gui/book/about_pg5and6/clover.png';
const imgMoon = '/gui/book/about_pg5and6/moon.png';

const items = [
  { icon: imgCube, label: 'Cubing', value: 'PB 3x3 : 31.2s' },
  { icon: imgGaming, label: 'Gaming', value: 'No-lifing Hollow Knight' },
  { icon: imgClover, label: 'Currently learning', value: 'MLOps' },
  { icon: imgMoon, label: 'Peak coding hours', value: '11PM - 2AM' },
];

export function Page5Beyond() {
  return (
    <ScaleToFit width={560} height={723}>
      <div className="absolute" style={{ top: '9.5%', left: '9%', width: '84%' }}>
        <h1 className="font-semibold text-[24px] text-black">Beyond Code</h1>

        <p className="text-[20px] text-black mt-3">Some other things about me :</p>

        <div className="flex flex-col gap-4 mt-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <div
                className="flex items-center justify-center shrink-0"
                style={{ width: 95, aspectRatio: '1 / 1' }}
              >
                <img
                  src={item.icon}
                  alt=""
                  draggable={false}
                  className="max-w-full max-h-full object-contain select-none pointer-events-none"
                />
              </div>
              <div className="leading-snug">
                <p className="font-semibold text-[20px] text-black">{item.label}</p>
                <p className="text-[20px] text-black">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ScaleToFit>
  );
}
