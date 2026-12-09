import { titleStyle, INK, useChrono } from './chrono'

const A = '/figma/course/lastcall'

/** Petites étoiles blanches à 4 branches (Figma « Star 15 », rayon intérieur 23 %), retirées des visuels exportés
 *  et animées façon jeu : chaque étoile « pop » à tour de rôle (grossit d'un coup avec rebond, quart de tour,
 *  éclat lumineux + rayons en croix), puis se repose en scintillant. Des étincelles « bonus » apparaissent entre deux.
 *  Le cycle est commun (2,4 s) et les étoiles sont décalées : elles s'allument l'une après l'autre, comme une guirlande. */
type Etoile = { x: number; y: number; s: number; d: number; bonus?: boolean }
const CYCLE = 2.4
const PATH = 'M1 0 L1.1626 0.8374 L2 1 L1.1626 1.1626 L1 2 L0.8374 1.1626 L0 1 L0.8374 0.8374 Z'
function Etoiles({ items }: { items: Etoile[] }) {
  return (<>
    {items.map((e, i) => {
      const c = e.s * 3 // zone de l'éclat autour de l'étoile
      return (
        <span key={i} aria-hidden className="pointer-events-none absolute block"
          style={{ left: e.x + e.s / 2 - c / 2, top: e.y + e.s / 2 - c / 2, width: c, height: c, ['--d' as string]: `${e.d}s` }}>
          <span className="lc-eclat absolute inset-0 rounded-full" />
          <span className="lc-rayons absolute inset-0" />
          <svg viewBox="0 0 2 2" className={`${e.bonus ? 'lc-bonus' : 'lc-etoile'} absolute block`}
            style={{ left: e.s, top: e.s, width: e.s, height: e.s }}>
            <path d={PATH} fill="#fff" />
          </svg>
        </span>
      )
    })}
    <style>{`
      .lc-etoile, .lc-bonus, .lc-eclat, .lc-rayons { transform-origin: 50% 50%; will-change: transform, opacity;
        animation-duration: ${CYCLE}s; animation-iteration-count: infinite; animation-delay: var(--d); animation-fill-mode: both; }
      .lc-etoile { filter: drop-shadow(0 0 2px rgba(255,255,255,.9)) drop-shadow(0 0 5px rgba(170,200,255,.8)); animation-name: lc-pop; }
      .lc-bonus  { filter: drop-shadow(0 0 3px rgba(255,255,255,.9)); animation-name: lc-bonus; }
      .lc-eclat  { background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(190,215,255,.55) 35%, rgba(150,120,255,0) 70%); animation-name: lc-eclat; }
      .lc-rayons { background:
          linear-gradient(90deg, transparent 0%, rgba(255,255,255,.9) 50%, transparent 100%) center / 100% 1.5px no-repeat,
          linear-gradient(0deg,  transparent 0%, rgba(255,255,255,.9) 50%, transparent 100%) center / 1.5px 100% no-repeat;
        animation-name: lc-rayons; }
      /* repos scintillant → pop avec rebond → retour, en un quart de tour (la forme revient identique) */
      @keyframes lc-pop {
        0%   { opacity: .7; transform: scale(.75) rotate(0deg); animation-timing-function: ease-in-out; }
        20%  { opacity: .95; transform: scale(.95) rotate(0deg); animation-timing-function: ease-in-out; }
        40%  { opacity: .7; transform: scale(.75) rotate(0deg); animation-timing-function: cubic-bezier(.2,.9,.3,1.4); }
        52%  { opacity: 1;  transform: scale(2) rotate(45deg); animation-timing-function: cubic-bezier(.3,0,.2,1); }
        68%  { opacity: 1;  transform: scale(1) rotate(90deg); animation-timing-function: ease-in-out; }
        100% { opacity: .7; transform: scale(.75) rotate(90deg); }
      }
      @keyframes lc-eclat {
        0%, 42% { opacity: 0; transform: scale(.2); }
        52%     { opacity: 1; transform: scale(1); animation-timing-function: ease-out; }
        75%, 100% { opacity: 0; transform: scale(1.5); }
      }
      @keyframes lc-rayons {
        0%, 44% { opacity: 0; transform: scale(.3) rotate(0deg); }
        54%     { opacity: 1; transform: scale(1.6) rotate(0deg); animation-timing-function: ease-out; }
        72%, 100% { opacity: 0; transform: scale(2) rotate(0deg); }
      }
      /* étincelle bonus : naît de rien, pop, disparaît en tournant */
      @keyframes lc-bonus {
        0%, 40% { opacity: 0; transform: scale(0) rotate(0deg); animation-timing-function: cubic-bezier(.2,.9,.3,1.5); }
        52%     { opacity: 1; transform: scale(1.4) rotate(45deg); animation-timing-function: ease-in; }
        72%, 100% { opacity: 0; transform: scale(0) rotate(180deg); }
      }
      @media (prefers-reduced-motion: reduce) {
        .lc-etoile, .lc-bonus, .lc-eclat, .lc-rayons { animation: none; }
        .lc-eclat, .lc-rayons, .lc-bonus { opacity: 0; }
      }
    `}</style>
  </>)
}
// positions Figma (coin haut-gauche + taille) : carte 21:18755, encart 21:23875 ; d = décalage dans le cycle (guirlande)
const ETOILES_CARTE: Etoile[] = [
  { x: 126, y: 42, s: 7, d: 0 }, { x: 9, y: 86, s: 5, d: 0.6 }, { x: 128, y: 108, s: 4, d: 1.2 },
  { x: 16, y: 40, s: 6, d: 1.8, bonus: true },
]
const ETOILES_ENCART: Etoile[] = [
  { x: 330, y: 24, s: 8, d: 0 }, { x: 15, y: 68, s: 8, d: 0.6 }, { x: 300, y: 150, s: 5, d: 1.2 },
  { x: 352, y: 84, s: 7, d: 1.8, bonus: true }, { x: 122, y: 90, s: 5, d: 0.9, bonus: true },
]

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
