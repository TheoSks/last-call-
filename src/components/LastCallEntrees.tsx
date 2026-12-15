import { titleStyle, INK, useChrono } from './chrono'
import { useDA } from './FondXP'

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
      .lc-or .lc-etoile { filter: drop-shadow(0 0 2px rgba(255,255,255,.9)) drop-shadow(0 0 5px rgba(255,214,120,.85)); }
      .lc-eclat  { background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(190,215,255,.55) 35%, rgba(150,120,255,0) 70%); animation-name: lc-eclat; }
      .lc-or .lc-eclat { background: radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(255,226,150,.55) 35%, rgba(242,185,53,0) 70%); }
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

/** E1 v3 · carte carrousel Last Call « badge hippodrome S2 » — Figma 292:57486 (flows 294:57489 / 294:57505), 146×148.
 *  Demande Alexis (11 déc.) : plus de chrono sur la carte. Tout est construit en code : socle en relief, face
 *  (texture étoilée de Figma + liseré dégradé), badge hippodrome « LAST CALL » (logique UI du DS), promesse au style
 *  « Chrono départ » et bouton JOUER. Seule la texture de la face est une image. */
const LISERE_CARTE = 'linear-gradient(180deg,#e3ecff 0%,#8fb2ff 60%,#6a7dff 100%)'
export function CarteCarrouselLC({ onOpen }: { onOpen: () => void }) {
  if (useDA() === 'noir-or') return <CarteCarrouselLCOr onOpen={onOpen} />
  return (
    <button type="button" onClick={onOpen} aria-label="Last Call : ta sélection d'expert en 1 clic. Jouer"
      className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px] cursor-pointer border-0 bg-transparent p-0 text-left" data-node-id="292:57486">
      {/* Relief : socle 3D sous la face (6 px plus bas) */}
      <span aria-hidden className="absolute left-0 top-[30px] block h-[118px] w-[146px] rounded-[22px]"
        style={{ border: '5px solid transparent', background: 'linear-gradient(180deg,#4f6ff5,#3a3fc9) padding-box, linear-gradient(180deg,#7fa6ff,#3a3fc9) border-box' }} />
      {/* Face : texture étoilée (image Figma, recadrage « cover ») + liseré 1 px */}
      <span aria-hidden className="absolute left-0 top-[24px] block h-[118px] w-[146px] rounded-[22px]"
        style={{ border: '1px solid transparent', background: `url(${A}/carte-face.jpg) center / cover padding-box, ${LISERE_CARTE} border-box` }} />
      <Etoiles items={ETOILES_CARTE} />
      {/* Badge hippodrome « LAST CALL » : même logique que le badge DS, couleurs Last Call (S2) */}
      <span aria-hidden className="absolute left-[26px] top-[10px] flex h-[28px] w-[95px] items-center justify-center rounded-[14px]"
        style={{ border: '1.75px solid transparent', background: 'linear-gradient(180deg,#262c4d,#11152a) padding-box, linear-gradient(180deg,#e3ecff 0%,#b9cfff 50%,#6a7dff 100%) border-box',
          boxShadow: '0 0 7px rgba(168,194,255,.5), 0 2px 4px rgba(0,0,0,.35)' }}>
        <span className="absolute left-[10px] right-[2px] top-0 block h-[1px]" style={{ background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.35),rgba(255,255,255,0))' }} />
        <span className="relative whitespace-nowrap text-white" style={{ font: '800 italic 12px/14px Betclic' }}>LAST CALL</span>
      </span>
      {/* Promesse au style « Chrono départ » : blanc, contour encre 1,5 px à l'extérieur, ombre dure 2 px */}
      <p className="absolute left-0 top-[52px] m-0 w-[146px] text-center" style={{ font: '800 italic 14px/16px Betclic', ...titleStyle(1.5) }}>
        Ta sélection<br />d’expert en 1 clic
      </p>
      {/* CTA JOUER */}
      <span aria-hidden className="absolute left-[18px] top-[98px] flex h-[30px] w-[110px] items-center justify-center rounded-[16px]"
        style={{ border: '1px solid #ffee00',
          background: 'radial-gradient(ellipse 60% 95% at 50% 30%, #ffee00 0%, rgba(255,204,0,0) 100%), #ffcc00',
          boxShadow: '0 5px 12px rgba(5,5,18,.3), 0 2px 0 #ffea01, inset 0 1px 0 rgba(255,255,255,.5), inset 0 -1px 0 rgba(255,255,255,.5)' }}>
        <span className="text-black" style={{ font: 'italic 700 20px/24px "Betclic Condensed"' }}>JOUER</span>
      </span>
    </button>
  )
}

/** v4 « noir nuit & or » · carte carrousel « projecteurs or » — Figma 402:22050 (146×148), validée le 15 déc.
 *  Scène construite en code : fond noir chaud (sans motif), lumière ambiante or, deux faisceaux de projecteur
 *  partis des coins hauts et inclinés de 12° vers le centre (dégradé or, flou Figma 5 = 2,5 px CSS, mode « screen »),
 *  sol de scène.
 *  Bord or métal 2,5 px avec reflet (éclat haut-gauche + étincelle, balayage périodique — Figma 407:21047), relief or → bronze, badge noir et or, halo or chaud. Les projecteurs balaient doucement
 *  la scène depuis leur source (animation, coupée si l'utilisateur réduit les animations). */
const OR_METAL = '#FFF6D2 0%, #FFD96A 20%, #F2B935 45%, #B97A0E 75%, #FFE08A 100%'
const FAISCEAU = 'linear-gradient(180deg, rgba(255,233,168,.95) 0%, rgba(247,198,74,.6) 40%, rgba(217,150,28,0) 100%)'
/** Faisceau : polygone (coordonnées de la face décalées de +10 px en y) qui pivote autour de sa source (ox, oy). */
function Faisceau({ pts, ox, oy, anim }: { pts: string; ox: number; oy: number; anim: string }) {
  return (
    <span aria-hidden className="lc-faisceau absolute left-0 top-[-10px] block h-[140px] w-[146px]"
      style={{ transformOrigin: `${ox}px ${oy}px`, animationName: anim, filter: 'blur(2.5px)', mixBlendMode: 'screen', opacity: .8 }}>
      <span className="absolute inset-0 block" style={{ clipPath: `polygon(${pts})`, background: FAISCEAU }} />
    </span>
  )
}
/** Anneau de 3 px à l'intérieur du contour de la face (146×118, rayon 22), pour les reflets du bord or. */
const ANNEAU = { border: '3px solid transparent', WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)' } as const
/** Reflet du contour (Figma 407:21047) : bande de lumière diagonale qui ne s'allume que sur le bord or —
 *  éclat sur l'angle haut-gauche, rappel plus doux en bas à droite (« to bottom right » = même diagonale que Figma). */
const REFLET = 'linear-gradient(to bottom right, rgba(255,255,255,0) 0%, rgba(255,255,255,.2) 1.5%, #fff 6%, rgba(255,255,255,.15) 13%, rgba(255,255,255,0) 20%, rgba(255,255,255,0) 86%, rgba(255,255,255,.6) 93%, rgba(255,255,255,.15) 97.5%, rgba(255,255,255,0) 100%)'
/** Balayage : un éclat parcourt tout le contour de haut-gauche en bas-droite, toutes les 4,5 s. */
const BALAYAGE = 'linear-gradient(to bottom right, rgba(255,255,255,0) calc(var(--lc-reflet) - 9%), rgba(255,255,255,.95) var(--lc-reflet), rgba(255,255,255,0) calc(var(--lc-reflet) + 9%))'
const lueur = (w: number, h: number, x: number, y: number, bg: string, blur: number, cls = '') =>
  <span aria-hidden className={`absolute block rounded-full ${cls}`} style={{ left: x, top: y, width: w, height: h, background: bg, filter: `blur(${blur}px)`, mixBlendMode: 'screen' }} />
export function CarteCarrouselLCOr({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} aria-label="Last Call : ta sélection d'expert en 1 clic. Jouer"
      className="lc-or relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px] cursor-pointer border-0 bg-transparent p-0 text-left" data-node-id="402:22050"
      style={{ filter: 'drop-shadow(0 2px 7px rgba(255,184,48,.4))' }}>
      {/* Relief : socle or → bronze, contour or 5 px */}
      <span aria-hidden className="absolute left-0 top-[30px] block h-[118px] w-[146px] rounded-[22px]"
        style={{ border: '5px solid transparent', background: 'linear-gradient(180deg,#E8A92A,#9A600A 60%,#5C3806) padding-box, linear-gradient(180deg,#FFE58A,#F0B637 45%,#8E5A08) border-box' }} />
      {/* Face : la scène */}
      <span aria-hidden className="absolute left-0 top-[24px] block h-[118px] w-[146px] overflow-hidden rounded-[22px]"
        style={{ background: 'linear-gradient(180deg,#2E1F0A 0%,#1A1106 55%,#0D0904 100%)', isolation: 'isolate' }}>
        {lueur(130, 90, 8, 22, 'radial-gradient(closest-side, rgba(242,185,53,.38) 0%, rgba(185,122,14,.15) 55%, rgba(92,56,6,0) 100%)', 5, 'lc-ambiance')}
        {/* géométrie Figma 402:22050 (vecteurs tournés de ±12°), ramenée dans le repère de la face */}
        <Faisceau pts="5.7px 7.3px, 21.4px 4px, 94.1px 115.3px, 19.8px 131.1px" ox={13.6} oy={5.7} anim="lc-proj-g" />
        <Faisceau pts="126.7px 8px, 142.4px 11.3px, 128.3px 135.1px, 54px 119.3px" ox={134.6} oy={9.7} anim="lc-proj-d" />
        {lueur(150, 34, -2, 92, 'radial-gradient(closest-side, rgba(255,224,138,.8) 0%, rgba(242,185,53,.4) 45%, rgba(138,90,10,0) 100%)', 2, 'lc-sol')}
        {/* bord or métal 2,5 px (dégradé diagonal), à l'intérieur de la face */}
        <span className="absolute inset-0 block rounded-[22px]"
          style={{ border: '2.5px solid transparent', background: `linear-gradient(135deg, ${OR_METAL}) border-box`,
            WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', mask: 'linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)' }} />
      </span>
      {/* reflets du bord or : le halo (drop-shadow) est posé sur un parent pour ne pas être coupé par le masque */}
      <span aria-hidden className="absolute left-0 top-[24px] block h-[118px] w-[146px]" style={{ filter: 'drop-shadow(0 0 2px rgba(255,242,191,1))' }}>
        <span className="absolute inset-0 block rounded-[22px]" style={{ ...ANNEAU, background: `${REFLET} border-box` }} />
        <span className="lc-balayage absolute inset-0 block rounded-[22px]" style={{ ...ANNEAU, background: `${BALAYAGE} border-box` }} />
      </span>
      {/* étincelle sur l'angle haut-gauche, qui scintille quand le balayage part */}
      <svg aria-hidden viewBox="0 0 2 2" className="lc-etincelle absolute block" style={{ left: 3, top: 26, width: 11, height: 11 }}>
        <path d="M1 0 L1.1626 0.8374 L2 1 L1.1626 1.1626 L1 2 L0.8374 1.1626 L0 1 L0.8374 0.8374 Z" fill="#fff" />
      </svg>
      <Etoiles items={[{ x: 126, y: 42, s: 7, d: 0 }, { x: 9, y: 86, s: 5, d: .8 }, { x: 128, y: 108, s: 4, d: 1.6 }]} />
      {/* Badge « LAST CALL » noir et or */}
      <span aria-hidden className="absolute left-[26px] top-[10px] flex h-[28px] w-[95px] items-center justify-center rounded-[14px]"
        style={{ border: '2px solid transparent', background: `linear-gradient(180deg,#1e1709,#07060a) padding-box, linear-gradient(180deg, ${OR_METAL}) border-box`,
          boxShadow: '0 0 7px rgba(216,183,57,.45), 0 2px 4px rgba(0,0,0,.35)' }}>
        <span className="absolute left-[10px] right-[2px] top-0 block h-[1px]" style={{ background: 'linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.35),rgba(255,255,255,0))' }} />
        <span className="relative whitespace-nowrap text-white" style={{ font: '800 italic 12px/14px Betclic' }}>LAST CALL</span>
      </span>
      <p className="absolute left-0 top-[52px] m-0 w-[146px] text-center" style={{ font: '800 italic 14px/16px Betclic', ...titleStyle(1.5) }}>
        Ta sélection<br />d’expert en 1 clic
      </p>
      <span aria-hidden className="absolute left-[18px] top-[98px] flex h-[30px] w-[110px] items-center justify-center rounded-[16px]"
        style={{ border: '1px solid #ffee00',
          background: 'radial-gradient(ellipse 60% 95% at 50% 30%, #ffee00 0%, rgba(255,204,0,0) 100%), #ffcc00',
          boxShadow: '0 5px 12px rgba(5,5,18,.3), 0 2px 0 #ffea01, inset 0 1px 0 rgba(255,255,255,.5), inset 0 -1px 0 rgba(255,255,255,.5)' }}>
        <span className="text-black" style={{ font: 'italic 700 20px/24px "Betclic Condensed"' }}>JOUER</span>
      </span>
      <style>{`
        /* projecteurs : chaque faisceau pivote autour de sa lampe, en sens opposé, et respire un peu */
        .lc-faisceau { animation-duration: 5.2s; animation-iteration-count: infinite; animation-timing-function: ease-in-out; animation-direction: alternate; will-change: transform, opacity; }
        /* croisement léger : 2° au-delà de la pose Figma vers le centre au plus, puis les faisceaux s'écartent (9°) */
        @keyframes lc-proj-g { 0% { transform: rotate(-2deg); opacity: .65; } 50% { opacity: .9; } 100% { transform: rotate(9deg); opacity: .7; } }
        @keyframes lc-proj-d { 0% { transform: rotate(2deg); opacity: .7; } 50% { opacity: .9; } 100% { transform: rotate(-9deg); opacity: .65; } }
        /* le sol suit les faisceaux : la flaque de lumière glisse et s'intensifie quand ils se croisent */
        .lc-sol { animation: lc-sol 5.2s ease-in-out infinite alternate; }
        @keyframes lc-sol { 0% { transform: translateX(-6px) scaleX(.92); opacity: .8; } 50% { opacity: 1; } 100% { transform: translateX(6px) scaleX(1.04); opacity: .85; } }
        .lc-ambiance { animation: lc-amb 5.2s ease-in-out infinite alternate; }
        @keyframes lc-amb { from { opacity: .8; } to { opacity: 1; } }
        /* reflet du bord : l'éclat parcourt le contour en 1,3 s, puis repos (cycle 4,5 s) */
        @property --lc-reflet { syntax: '<percentage>'; inherits: false; initial-value: -20%; }
        .lc-balayage { animation: lc-balayage 4.5s cubic-bezier(.45,.05,.35,1) infinite; }
        @keyframes lc-balayage { 0% { --lc-reflet: -20%; } 29% { --lc-reflet: 120%; } 100% { --lc-reflet: 120%; } }
        .lc-etincelle { transform-origin: 50% 50%; filter: drop-shadow(0 0 2px rgba(255,224,140,.95)); animation: lc-etincelle 4.5s ease-in-out infinite; }
        @keyframes lc-etincelle { 0% { transform: scale(.7) rotate(0deg); opacity: .8; } 8% { transform: scale(1.25) rotate(45deg); opacity: 1; } 22% { transform: scale(.85) rotate(90deg); opacity: .9; } 100% { transform: scale(.7) rotate(90deg); opacity: .8; } }
        @media (prefers-reduced-motion: reduce) { .lc-faisceau, .lc-sol, .lc-ambiance, .lc-balayage, .lc-etincelle { animation: none; } }
      `}</style>
    </button>
  )
}

/** E1 v2 · ancienne carte (chrono + « L'IA choisit tes chevaux ») — Figma 21:18755. Gardée hors parcours (remplacée le 11 déc.). */
export function CarteCarrouselLCv2({ onOpen }: { onOpen: () => void }) {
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
