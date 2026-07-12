/**
 * Right leaf of spread 2 (page 4) of the About/Journal book. Rendered as
 * children of the existing `<Page>` leaf wrapper (see SpreadWork.tsx), which
 * already supplies the parchment background, leather frame, and
 * "Page X of Y" header — this component only contributes its own content.
 *
 * Positions are pulled directly from Figma (get_metadata on node 58:2,
 * fileKey MrWodstksESXJk3QaIciQ3): every element's absolute x/y/width/height
 * converted to a percentage of the full two-page spread frame
 * (x=-736,y=-420,w=1470,h=837), then rescaled to this single leaf — left
 * shifted by the spread's left-half offset (50%) then divided by 0.5, width
 * divided by 0.5 (this leaf is the right half of the spread), top unchanged
 * (leaf height equals the full spread height).
 *
 * Same two adjustments as Page3Build, for the same reason (leaf's rendered
 * aspect ratio != Figma's per-leaf ratio):
 *  - Images set only `width` (no `height` %); height follows natural aspect.
 *  - Font sizes use `cqw` (container-query width) instead of a fixed px
 *    value, matching Figma's ~24px body / 32px title in a 735px-wide leaf
 *    (see containerType: inline-size on the wrapper below).
 */

const imgFloatchat = '/gui/book/about_pg3and4/floatchat_logo.png';
const imgMedscribe = '/gui/book/about_pg3and4/medscribe_logo.png';
const imgHelios = '/gui/book/about_pg3and4/helios_logo.png';
const imgMedal = '/gui/book/about_pg3and4/medal.png';

export function Page4Builds() {
  return (
    <div className="absolute inset-0" style={{ containerType: 'inline-size' }}>
      <h1
        className="absolute font-semibold leading-tight text-black"
        style={{ top: '8.3%', left: '5%', width: '79.7%', fontSize: '5.354cqw'  }}
      >
        Featured Builds
      </h1>

      <img
        src={imgFloatchat}
        alt="FloatChat AI logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.02]"
        style={{ top: '17.5%', left: '3.80%', width: '10.20%' }}
      />
      <div
        className="absolute leading-snug text-black"
        style={{ top: '17.50%', left: '17.10%', width: '66.56%', fontSize: '3.2cqw' }}
      >
        <span className="font-semibold">FloatChat AI:</span> AI-powered NL querying for ARGO
        ocean float data
      </div>

      <div
        className="absolute leading-snug text-black"
        style={{ top: '33.38%', left: '3.80%', width: '68.56%', fontSize: '3.2cqw' }}
      >
        <span className="font-semibold">MedScribe:</span> Medical documentation AI with patient
        trajectory tracking
      </div>
      <img
        src={imgMedscribe}
        alt="MedScribe logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.05]"
        style={{ top: '32.16%', left: '75.06%', width: '15.24%' }}
      />

      <img
        src={imgHelios}
        alt="Helios logo"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.02]"
        style={{ top: '52.57%', left: '3.80%', width: '14.56%' }}
      />
      <div
        className="absolute leading-snug text-black"
        style={{ top: '50.41%', left: '21.10%', width: '66.56%', fontSize: '3.2cqw' }}
      >
        <span className="font-semibold">Helios:</span> 3D solar system sim with real Keplerian
        orbital mechanics
      </div>

      <div
        className="absolute leading-snug text-black"
        style={{ top: '69.43%', left: '5.18%', width: '66.56%', fontSize: '3.2cqw' }}
      >
        <span className="font-semibold">Hackmate:</span> AI compatibility-matching for hackathon
        teams — 2nd place, BetaLabs
      </div>
      <img
        src={imgMedal}
        alt="Hackmate 2nd place medal"
        draggable={false}
        className="absolute select-none pointer-events-none scale-[1.15]"
        style={{ top: '69.16%', left: '71.52%', width: '14.14%' }}
      />
    </div>
  );
}
