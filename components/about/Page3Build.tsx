/**
 * Left leaf of spread 2 (page 3) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadWork.tsx), which
 * already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Positions are pulled directly from Figma (get_metadata on node 58:2,
 * fileKey MrWodstksESXJk3QaIciQ3): every element's absolute x/y/width/height
 * converted to a percentage of the full two-page spread frame
 * (x=-736,y=-420,w=1470,h=837), then rescaled to this single leaf — left/
 * width divided by 0.5 (this leaf is the left half of the spread), top
 * unchanged (leaf height equals the full spread height).
 *
 * Two things can't be plain "% of leaf", since the leaf's rendered aspect
 * ratio doesn't match Figma's per-leaf ratio (735:837):
 *  - Images set only `width` (no `height` %) — height instead follows the
 *    <img>'s natural aspect ratio, which matches the Figma box aspect
 *    almost exactly for every asset here.
 *  - Font sizes use `cqw` (1cqw = 1% of the container's own width) instead
 *    of a fixed px value, via `containerType: inline-size` on the wrapper
 *    below. Figma's paragraph text sits at ~24px in a 735px-wide leaf
 *    (24/735 ≈ 3.265cqw); the title at 32px (32/735 ≈ 4.354cqw). Because
 *    both the text box width (%) and the font size (cqw) are fractions of
 *    the same reference width, their ratio — and therefore the line
 *    wrapping — stays correct at any rendered leaf size, not just the one
 *    size this was eyeballed against.
 */

const imgComputer = '/gui/book/about_pg3and4/computer.png';
const imgPrinter = '/gui/book/about_pg3and4/printer.png';
const imgLoading = '/gui/book/about_pg3and4/loading.png';

export function Page3Build() {
  return (
    <div className="absolute inset-0" style={{ containerType: 'inline-size' }}>
      <h1
        className="absolute font-semibold leading-tight text-black"
        style={{ top: '9%', left: '10.15%', width: '79.7%', fontSize: '5.354cqw' }}
      >
        What I Build
      </h1>

      <div
        className="absolute leading-snug text-black"
        style={{ top: '17%', left: '10.15%', width: '88.7%', fontSize: '3.45cqw' }}
      >
        <p style={{ marginBottom: '1.8cqw' }}>
          I enjoy working on the parts of AI systems that come after the initial prototype;
          retrieval, fine-tuning, evaluation, and figuring out why something isn&apos;t working.
        </p>
        <p style={{ marginBottom: '1.8cqw' }}>
          Most of my time goes into retrieval, backend APIs, evaluation, and making everything
          work together.
        </p>
        <p>I mostly work with Python, FastAPI, and Next.js.</p>
      </div>

      <img
        src={imgComputer}
        alt="Pixel-art desktop computer"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.35]"
        style={{ top: '64.00%', left: '5.32%', width: '33.60%' }}
      />
      <img
        src={imgPrinter}
        alt="Pixel-art printer"
        draggable={false}
        className="absolute select-none pointer-events-none scale-150"
        style={{ top: '75.55%', left: '69.70%', width: '24.08%' }}
      />
      <img
        src={imgLoading}
        alt="Loading bar"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.25]"
        style={{ top: '59.09%', left: '43.78%', width: '27.34%' }}
      />
    </div>
  );
}
