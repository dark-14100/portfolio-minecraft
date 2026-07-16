import { ScrapbookDoodle } from './ScrapbookDoodle';

/**
 * Left leaf of spread 1 (page 1) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadIntro.tsx),
 * which already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Heading + prose share one flow container (rather than two independently
 * top-positioned blocks) so they stack by their own rendered height and
 * never overlap, regardless of the leaf's actual aspect ratio.
 *
 * Font sizes/margins use `cqh` (1cqh = 1% of the container's own height),
 * via `containerType: 'size'` on the wrapper below, instead of fixed px.
 * The leaf's rendered WIDTH barely moves across real laptop viewports —
 * react-pageflip clamps it near a constant ~560px — but its HEIGHT swings
 * hard (measured ~540px at 1366x768 vs ~790px at 1920x1080, react-pageflip
 * "stretch" sizing) since it tracks window.innerHeight (see OpenBook's
 * bookHeight). Fixed-px text kept its footprint constant while the tree/bee
 * doodles below it (positioned in %, which IS relative to height) crept
 * upward on shorter screens, so short-viewport laptops saw the bio text
 * collide with the bee scatter. cqh ties the text's rendered height to the
 * same axis the doodles already scale on, so the gap between them holds at
 * any leaf height. Values are calibrated against a 723px-tall leaf (this
 * page's original design/screenshot size, ~1440x900) — 32px/18px/16px/12px
 * become 4.427/2.49/2.213/1.66 (px ÷ 723 × 100).
 */

const imgTree = '/gui/book/about_pg1and2/tree.png';
// bee-1 and bee-3 are pixel-identical; bee-2 is a differently-oriented
// sprite, so it's excluded here — every bee on the page must face the same
// direction, matching the spec. Two instances are mirrored via the `flip`
// prop so the scatter doesn't read as one repeated sticker.
const imgBee = '/gui/book/about_pg1and2/bee-1.png';

export function Page1Bio() {
  return (
    <div className="absolute inset-0" style={{ containerType: 'size' }}>
      <div className="absolute" style={{ top: '9%', left: '10.5%', width: '83%' }}>
        <h1
          className="font-semibold leading-tight text-black"
          style={{ fontSize: '4.427cqh', marginBottom: '1.66cqh' }}
        >
          Hey, I&apos;m Aditya
        </h1>
        <div className="leading-snug text-black" style={{ fontSize: '3.12cqh' }}>
          <p style={{ marginBottom: '2.213cqh' }}>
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
    </div>
  );
}