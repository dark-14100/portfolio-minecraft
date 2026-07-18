import { ScaleToFit } from './ScaleToFit';

/**
 * Left leaf of spread 2 (page 3) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadWork.tsx), which
 * already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Content is authored at a fixed 735x837 canvas — this leaf's Figma frame
 * (get_metadata on node 58:2, fileKey MrWodstksESXJk3QaIciQ3) — and scaled
 * to fit the leaf's actual box via `ScaleToFit` (see its docstring). This
 * replaces a per-element `cqw`/`cqh` mix (font sizes tied to width so text
 * wrapping stayed correct, image positions/sizes tied to height so they'd
 * shrink on short leaves) that went through three rounds of overlap/
 * clipping fixes in the same session, each one correcting one axis and
 * breaking the other — because different elements were scaling against
 * different container dimensions instead of moving together. A single
 * fixed-size canvas, scaled as one block, can't have that problem: text
 * wrapping is always correct (it's rendered at its one true width, 735px,
 * before any scaling), and images can never drift relative to the text
 * they sit below, since literally everything moves by the same factor.
 *
 * `left`/`width` stay in the original Figma %-of-leaf values (percentages
 * against a fixed-size canvas are just as valid as pixels — simpler to
 * leave alone); `top` values and font sizes became plain px (the original
 * Figma px this page was already commented as being authored at).
 */

const imgComputer = '/gui/book/about_pg3and4/computer.png';
const imgPrinter = '/gui/book/about_pg3and4/printer.png';
const imgLoading = '/gui/book/about_pg3and4/loading.png';

export function Page3Build() {
  return (
    <ScaleToFit width={735} height={837}>
      <div className="absolute" style={{ top: 75, left: 0, width: '100%' }}>
        <div style={{ marginLeft: '10.15%', width: '88.7%' }}>
          <h1
            className="font-semibold leading-tight text-black"
            style={{ fontSize: 39, marginBottom: 15 }}
          >
            What I Build
          </h1>

          <div className="leading-snug text-black" style={{ fontSize: 25 }}>
            <p style={{ marginBottom: 13 }}>
              I enjoy working on the parts of AI systems that come after the initial prototype;
              retrieval, fine-tuning, evaluation, and figuring out why something isn&apos;t
              working.
            </p>
            <p style={{ marginBottom: 13 }}>
              Most of my time goes into retrieval, backend APIs, evaluation, and making
              everything work together.
            </p>
            <p>I mostly work with Python, FastAPI, and Next.js.</p>
          </div>
        </div>

        {/* Image group's left values stay in the original Figma %-of-leaf;
            top/width are px (converted from the previous cqh values). */}
        <div className="relative" style={{ marginTop: 15 }}>
          <img
            src={imgComputer}
            alt="Pixel-art desktop computer"
            draggable={false}
            className="absolute select-none pointer-events-none"
            style={{ top: 41, left: '5.32%', width: 294 }}
          />
          <img
            src={imgPrinter}
            alt="Pixel-art printer"
            draggable={false}
            className="absolute select-none pointer-events-none"
            style={{ top: 138, left: '69.70%', width: 234 }}
          />
          <img
            src={imgLoading}
            alt="Loading bar"
            draggable={false}
            className="absolute select-none pointer-events-none"
            style={{ top: 0, left: '43.78%', width: 221 }}
          />
        </div>
      </div>
    </ScaleToFit>
  );
}
