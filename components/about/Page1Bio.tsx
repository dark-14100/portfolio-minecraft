import { ScaleToFit } from './ScaleToFit';
import { ScrapbookDoodle } from './ScrapbookDoodle';

/**
 * Left leaf of spread 1 (page 1) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadIntro.tsx),
 * which already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Content is authored at a fixed 560x723 canvas (this page's original
 * design/screenshot size, ~1440x900) and scaled to fit the leaf's actual
 * rendered box via `ScaleToFit` — see that component's docstring for why
 * (in short: the leaf's width barely moves across real viewports but its
 * height swings hard, 540-790px, and scaling one rigid block on both axes
 * at once is what guarantees text and doodles never drift into each other,
 * instead of hand-tuning `cqw`/`cqh` per element). Percentage-based
 * `top`/`left`/`width` (h1 wrapper, ScrapbookDoodle) work unchanged inside
 * a fixed-size canvas — they're just relative to a constant instead of a
 * variable, so no conversion needed there; only the old `cqh` font
 * sizes/margins became plain px (× 723 ÷ 100).
 *
 * Heading + prose share one flow container (rather than two independently
 * top-positioned blocks) so they stack by their own rendered height and
 * never overlap.
 */

const imgTree = '/gui/book/about_pg1and2/tree.png';
// bee-1 and bee-3 are pixel-identical; bee-2 is a differently-oriented
// sprite, so it's excluded here — every bee on the page must face the same
// direction, matching the spec. Two instances are mirrored via the `flip`
// prop so the scatter doesn't read as one repeated sticker.
const imgBee = '/gui/book/about_pg1and2/bee-1.png';

export function Page1Bio() {
  return (
    <ScaleToFit width={560} height={723}>
      <div className="absolute" style={{ top: '9%', left: '10.5%', width: '83%' }}>
        <h1 className="font-semibold leading-tight text-black" style={{ fontSize: 32, marginBottom: 12 }}>
          Hey, I&apos;m Aditya
        </h1>
        <div className="leading-snug text-black" style={{ fontSize: 22.56 }}>
          <p style={{ marginBottom: 16 }}>
            I&apos;m a developer from Chennai who loves building AI-powered applications and
            scalable backend systems.
          </p>
          <p>
            I&apos;m currently studying at IIIT Kottayam while pursuing a BS in Data Science
            from IIT Madras. Outside of tech, you&apos;ll find me playing cricket or strumming
            my guitar.
          </p>
        </div>
      </div>

      {/* Tree anchor, bottom-left */}
      <ScrapbookDoodle src={imgTree} top="62%" left="2.5%" width="38%" />

      {/* Bee scatter in the open space above the tree — two flipped so it
          doesn't read as one repeated sticker */}
      <ScrapbookDoodle src={imgBee} top="60%" left="41%" width="16%" />
      <ScrapbookDoodle src={imgBee} top="60%" left="69%" width="16%" flip={true} />
      <ScrapbookDoodle src={imgBee} top="67%" left="52%" width="16%" />
      <ScrapbookDoodle src={imgBee} top="65%" left="83%" width="16%" flip={true} />
      <ScrapbookDoodle src={imgBee} top="74%" left="66%" width="16%" />
      <ScrapbookDoodle src={imgBee} top="79%" left="41%" width="16%" />
    </ScaleToFit>
  );
}
