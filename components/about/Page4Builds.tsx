import { ScaleToFit } from './ScaleToFit';

/**
 * Right leaf of spread 2 (page 4) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadWork.tsx), which
 * already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Content is authored at a fixed 735x837 canvas (this leaf's Figma frame,
 * get_metadata on node 58:2, fileKey MrWodstksESXJk3QaIciQ3) and scaled to
 * fit the leaf's actual box via `ScaleToFit` — see its docstring and
 * Page3Build's (this page's twin leaf) for the full rationale. `left`/
 * `width` stay in the original Figma %-of-leaf values; `top` and font
 * sizes are plain px (the original Figma px this page was authored at).
 */

const imgFloatchat = '/gui/book/about_pg3and4/floatchat_logo.png';
const imgMedscribe = '/gui/book/about_pg3and4/medscribe_logo.png';
const imgHelios = '/gui/book/about_pg3and4/helios_logo.png';
const imgMedal = '/gui/book/about_pg3and4/medal.png';

export function Page4Builds() {
  return (
    <ScaleToFit width={735} height={837}>
      <h1
        className="absolute font-semibold leading-tight text-black"
        style={{ top: 69, left: '5%', width: '79.7%', fontSize: 39 }}
      >
        Featured Builds
      </h1>

      <img
        src={imgFloatchat}
        alt="FloatChat AI logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.02]"
        style={{ top: 146, left: '3.80%', width: '10.20%' }}
      />
      <div
        className="absolute leading-snug text-black"
        style={{ top: 146, left: '17.10%', width: '66.56%', fontSize: 24 }}
      >
        <span className="font-semibold">FloatChat AI:</span> AI-powered NL querying for ARGO
        ocean float data
      </div>

      <div
        className="absolute leading-snug text-black"
        style={{ top: 279, left: '3.80%', width: '68.56%', fontSize: 24 }}
      >
        <span className="font-semibold">MedScribe:</span> Medical documentation AI with patient
        trajectory tracking
      </div>
      <img
        src={imgMedscribe}
        alt="MedScribe logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.05]"
        style={{ top: 269, left: '75.06%', width: '15.24%' }}
      />

      <img
        src={imgHelios}
        alt="Helios logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.02]"
        style={{ top: 440, left: '3.80%', width: '14.56%' }}
      />
      <div
        className="absolute leading-snug text-black"
        style={{ top: 422, left: '21.10%', width: '66.56%', fontSize: 24 }}
      >
        <span className="font-semibold">Helios:</span> 3D solar system sim with real Keplerian
        orbital mechanics
      </div>

      <div
        className="absolute leading-snug text-black"
        style={{ top: 581, left: '5.18%', width: '66.56%', fontSize: 24 }}
      >
        <span className="font-semibold">Hackmate:</span> AI compatibility-matching for hackathon
        teams — 2nd place, BetaLabs
      </div>
      <img
        src={imgMedal}
        alt="Hackmate 2nd place medal"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.15]"
        style={{ top: 579, left: '71.52%', width: '14.14%' }}
      />
    </ScaleToFit>
  );
}
