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
 */

const imgTree = '/gui/book/about_pg1and2/tree.png';
// bee-1 and bee-3 are pixel-identical; bee-2 is a differently-oriented
// sprite, so it's excluded here — every bee on the page must face the same
// direction, matching the spec. Two instances are mirrored via the `flip`
// prop so the scatter doesn't read as one repeated sticker.
const imgBee = '/gui/book/about_pg1and2/bee-1.png';

export function Page1Bio() {
  return (
    <>
      <div className="absolute" style={{ top: '9%', left: '10.5%', width: '83%' }}>
        <h1 className="font-semibold text-[32px] leading-tight text-black mb-3">
          Hey, I&apos;m Aditya
        </h1>
        <div className="text-[18px] leading-snug text-black">
          <p className="mb-4">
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
    </>
  );
}