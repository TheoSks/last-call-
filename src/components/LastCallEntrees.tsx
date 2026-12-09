import { titleStyle, INK, useChrono } from './chrono'

const A = '/figma/course/lastcall'

/** Petites étoiles blanches à 4 branches (Figma « Star 15 », rayon intérieur 23 %), retirées des visuels exportés
 *  pour scintiller en douceur : respiration lente (taille + opacité + légère rotation), décalée d'une étoile à l'autre. */
type Etoile = { x: number; y: number; s: number; d: number; t: number }
function Etoiles({ items }: { items: Etoile[] }) {
  return (<>
    {items.map((e, i) => (
      <svg key={i} viewBox="0 0 2 2" aria-hidden className="lc-etoile pointer-events-none absolute block"
        style={{ left: e.x, top: e.y, width: e.s, height: e.s, animationDuration: `${e.t}s`, animationDelay: `${e.d}s` }}>
        <path d="M1 0 L1.1626 0.8374 L2 1 L1.1626 1.1626 L1 2 L0.8374 1.1626 L0 1 L0.8374 0.8374 Z" fill="#fff" />
      </svg>
    ))}
    <style>{`
      .lc-etoile { transform-origin: 50% 50%; filter: drop-shadow(0 0 2px rgba(255,255,255,.75)); will-change: transform, opacity;
        animation-name: lc-scintille; animation-iteration-count: infinite; animation-timing-function: cubic-bezier(.45,0,.55,1); animation-fill-mode: both; }
      @keyframes lc-scintille {
        0%, 100% { opacity: .45; transform: scale(.6) rotate(0deg); }
        50%      { opacity: 1;   transform: scale(1.15) rotate(20deg); }
      }
      @media (prefers-reduced-motion: reduce) { .lc-etoile { animation: none; opacity: 1; } }
    `}</style>
  </>)
}
// positions Figma (coin haut-gauche + taille) : carte 21:18755, encart 21:23875
const ETOILES_CARTE: Etoile[] = [{ x: 126, y: 42, s: 7, d: 0, t: 3.2 }, { x: 9, y: 86, s: 5, d: -1.1, t: 2.8 }, { x: 128, y: 108, s: 4, d: -2.0, t: 3.6 }]
const ETOILES_ENCART: Etoile[] = [{ x: 330, y: 24, s: 8, d: 0, t: 3.4 }, { x: 15, y: 68, s: 8, d: -1.3, t: 3 }, { x: 300, y: 150, s: 5, d: -2.2, t: 3.8 }]

/** E1 · « LC / Carte carrousel Last Call » — Figma 21:18755 (146×148).
 *  Visuel exporté @3x avec ses effets (image 166×168, carte à 10,10) ; chrono et promesse en texte réel. */
export function CarteCarrouselLC({ onOpen }: { onOpen: () => void }) {
  const chrono = useChrono()
  return (
    <button type="button" onClick={onOpen} aria-label={`Last Call : départ dans ${chrono}, l'IA choisit tes chevaux. Jouer`}
      className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px] cursor-pointer border-0 bg-transparent p-0 text-left" data-node-id="21:18755">
      <img src={`${A}/carte-lc.png`} alt="" draggable={false} className="pointer-events-none absolute left-[-10px] top-[-10px] block h-[168px] w-[166px] max-w-none" />
      <Etoiles items={ETOILES_CARTE} />
      <div className="absolute left-[8px] top-[55px] flex w-[130px] flex-col items-center" data-name="Textes">
        <p className="m-0 whitespace-nowrap" style={{ font: '800 italic 15px/18px Betclic', ...titleStyle(0.75) }}>Départ dans {chrono}</p>
        <p className="m-0 mt-[1px] whitespace-nowrap text-white" style={{ font: '500 italic 10.5px/13px Betclic' }}>L'IA choisit tes chevaux</p>
      </div>
    </button>
  )
}

/** E2 · chip « Last Call » en tête de « Choisis ton pari » — Figma 21:23845 (99×40, état actif). */
export function ChipLC({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Last Call"
      className="relative h-[40px] w-[99px] shrink-0 cursor-pointer border-0 bg-transparent p-0" data-node-id="21:23845">
      <img src={`${A}/chip-lc.png`} alt="" draggable={false} className="pointer-events-none absolute left-[-8px] top-[-8px] block h-[56px] w-[115px] max-w-none" />
    </button>
  )
}

/** E2 · « Encart Last Call » — Figma 21:23875 (369×217) : promesse, chrono, réassurance, JOUER.
 *  Visuel exporté @3x (image 417×269, encart à 24,24) ; chrono de la pastille en texte réel. */
export function EncartLC({ onPlay }: { onPlay: () => void }) {
  const chrono = useChrono()
  return (
    <div className="relative h-[217px] w-[369px] shrink-0" data-node-id="21:23875" data-name="Encart Last Call"
      style={{ animation: 'lc-encart-in 320ms cubic-bezier(.32,.72,0,1) both' }}>
      <img src={`${A}/encart-lc.png`} alt="Last Call : tu choisis ton pari, l'IA choisit les chevaux. Aucun pari avant d'avoir vu tes chevaux. Pas convaincu ? Relance une autre sélection."
        draggable={false} className="pointer-events-none absolute left-[-24px] top-[-24px] block h-[269px] w-[417px] max-w-none" />
      <Etoiles items={ETOILES_ENCART} />
      <p className="absolute left-[129.5px] top-[66.5px] m-0 w-[161px] text-center whitespace-nowrap" style={{ font: '800 italic 12px/14px Betclic', color: INK }}>
        R1C4 · Départ dans {chrono}
      </p>
      <button type="button" onClick={onPlay} aria-label="Jouer" className="absolute left-[18px] top-[158px] h-[40px] w-[334px] cursor-pointer rounded-[20px] border-0 bg-transparent p-0" />
      <style>{`@keyframes lc-encart-in { from { opacity: 0; transform: translateY(-8px) scale(.98); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  )
}
