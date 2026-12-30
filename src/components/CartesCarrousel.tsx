import type { ReactNode } from 'react'
import IconePari from './IconePari'
import type { BetType } from '../pari'

/** Cartes du carrousel race page, construites en code — Figma « Live betting » 6002:87298 (cartes ×3) et composant
 *  « Turf / Carte carrousel race page » 3923:192887 (146×148 : badge hippodrome à cheval sur une carte de 146×124).
 *  Seuls le motif de fond (motif.svg, une forme blanche teintée par carte) et les icônes sont des visuels.
 *  Couches, du fond vers le dessus : fond → motif → 4 lueurs → contenu → liseré → reflet → badge. */
const A = '/figma/course/carrousel'

/** [couleur, position %] */
type Stops = [string, number][]
type Theme = {
  bord: Stops          // liseré de la carte et du badge, teinte du motif
  motif?: Stops        // teinte du motif si elle diffère du liseré
  lueurs: [string, string] // grande lueur (150 px), petite lueur (70 px)
  lueursBas?: [string, string] // idem en bas à droite, si la couleur change
  halo: string         // halo de la carte (35 %)
  haloBadge: string    // halo du badge (50 %)
  badge?: Stops        // liseré du badge propre à la carte : horizontal, 2 px (sinon le même que la carte)
  dedans?: boolean     // liseré à l'intérieur de la carte (sinon à cheval sur le bord)
}

const css = (s: Stops) => s.map(([c, p]) => `${c} ${p}%`).join(', ')
/** Diagonale Figma [[.7 .7 -.2]] : les couleurs vont de 14,3 % à 85,7 % de la diagonale CSS. */
const diagonale = (s: Stops) => `linear-gradient(to bottom right, ${css(s.map(([c, p]) => [c, (p + 20) / 1.4]))})`
const reflet = (o: number) => `linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,${o}) 50%, rgba(255,255,255,0))`

/** Contour en dégradé, sans fond (l'intérieur est évidé par un masque). */
function Lisere({ bg, r, inset = 0, trait = 1.75 }: { bg: string; r: number; inset?: number; trait?: number }) {
  return (
    <span aria-hidden className="absolute block" style={{ inset, borderRadius: r, padding: trait, background: bg,
      WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor',
      mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)' }} />
  )
}

function Lueur({ taille, coin, couleur }: { taille: 150 | 70; coin: 'hg' | 'bd'; couleur: string }) {
  const [x, y] = taille === 150 ? [-67, -69] : [-27, -29]
  return (
    <span aria-hidden className="absolute block rounded-full" style={{ width: taille, height: taille, background: couleur,
      ...(coin === 'hg' ? { left: x, top: y } : { right: x, bottom: y }),
      opacity: taille === 150 ? .38 : .55, filter: `blur(${taille === 150 ? 22 : 11}px)`, mixBlendMode: 'screen' }} />
  )
}

/** Coque commune : tout sauf le contenu. `badge` = intérieur du badge (sa largeur suit le texte). */
function Coque({ theme, label, badge, badgeFond, badgeClass = 'px-[16px]', id, children }:
  { theme: Theme; label: string; badge: ReactNode; badgeFond?: ReactNode; badgeClass?: string; id: string; children: ReactNode }) {
  const bord = diagonale(theme.bord)
  const bas = theme.lueursBas ?? theme.lueurs
  return (
    <article aria-label={label} data-node-id={id} className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px]">
      <div className="absolute inset-x-0 bottom-0 top-[24px] isolate overflow-hidden rounded-[12px] bg-[#161a2e]">
        {/* flou sur le parent : en CSS, un filtre posé sur l'élément masqué passe avant le masque */}
        <span aria-hidden className="absolute left-[-174px] top-[-233px] block h-[772px] w-[772px]" style={{ opacity: .42, filter: 'blur(.5px)' }}>
          <span className="absolute inset-0 block" style={{ background: `linear-gradient(90deg, ${css(theme.motif ?? theme.bord)})`, WebkitMask: `url(${A}/motif.svg)`, mask: `url(${A}/motif.svg)` }} />
        </span>
        <Lueur taille={150} coin="hg" couleur={theme.lueurs[0]} />
        <Lueur taille={70} coin="hg" couleur={theme.lueurs[1]} />
        <Lueur taille={150} coin="bd" couleur={bas[0]} />
        <Lueur taille={70} coin="bd" couleur={bas[1]} />
        <div className="absolute inset-[3px]">{children}</div>
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-0 top-[24px] block" style={{ filter: `drop-shadow(0 0 8px ${theme.halo})` }}>
        {theme.dedans ? <Lisere bg={bord} r={12} /> : <Lisere bg={bord} r={12.875} inset={-.875} />}
      </span>
      <span aria-hidden className="absolute inset-x-[16px] top-[27px] block h-px" style={{ background: reflet(.25) }} />
      <div className={`absolute left-1/2 top-[10px] flex h-[28px] -translate-x-1/2 items-start overflow-hidden pt-[7px] whitespace-nowrap rounded-[14px] text-white ${badgeClass}`}
        style={{ background: 'linear-gradient(180deg, #262c4d, #11152a)', boxShadow: `0 0 7px ${theme.haloBadge}, 0 2px 4px rgba(0,0,0,.35)`, font: 'italic 800 12px/16px Betclic' }}>
        {badgeFond}
        <span aria-hidden className={`absolute inset-x-[12px] block h-px ${theme.badge ? 'top-[2px]' : 'top-px'}`} style={{ background: reflet(.35) }} />
        {theme.badge ? <Lisere bg={`linear-gradient(90deg, ${css(theme.badge)})`} r={12} trait={2} /> : <Lisere bg={bord} r={12} />}
        {badge}
      </div>
    </article>
  )
}

const LIVE: Theme = {
  bord: [['#ff8a65', 0], ['#e81e2b', 30], ['#ff4f9a', 60], ['#ffb199', 82], ['#e81e2b', 100]],
  lueurs: ['#e81e2b', '#ff6a4d'], halo: 'rgba(232,30,43,.35)', haloBadge: 'rgba(240,31,31,.5)',
}

/** 1 · Paris Live — Figma 6002:88563 (composant 3923:191296, État=Annoncé). */
export function CarteParisLive() {
  const ombre = { textShadow: '0 1px 1.5px rgba(0,0,0,.45)' }
  return (
    <Coque id="6002:88563" theme={LIVE} label="Paris Live" badgeClass="w-[106px] pl-[9px]"
      badge={<>
        <span className="relative">PARIS <span className="text-[#f00]">LIVE</span></span>
        <img src={`${A}/live.svg`} alt="" draggable={false} className="absolute left-[76.5px] top-[-2px] block max-w-none" />
      </>}
      badgeFond={<span aria-hidden className="absolute inset-0 block" style={{ background: 'linear-gradient(90deg, rgba(255,0,0,0) 48.1%, rgba(255,0,0,.3) 86.8%, rgba(255,0,0,.36))' }} />}>
      <div className="flex h-full flex-col gap-[8px] px-[6px] pt-[28px] text-center text-white">
        <div className="flex flex-col gap-[2px]" style={ombre}>
          <span className="block whitespace-nowrap" style={{ font: 'italic 800 14px/16px Betclic' }}>55 s pour parier</span>
          <span className="block whitespace-nowrap" style={{ font: 'italic 500 10.5px/13px Betclic' }}>pendant la course</span>
        </div>
        <span className="flex h-[33px] items-center justify-center rounded-[8px] bg-white text-black"
          style={{ font: '700 12px/16px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}>En savoir plus</span>
      </div>
    </Coque>
  )
}

const BOOST: Theme = {
  bord: [['#ffd36b', 0], ['#ff8a00', 30], ['#ffb020', 60], ['#ffe29a', 82], ['#ffa200', 100]],
  lueurs: ['#ff8a00', '#ffb020'], halo: 'rgba(255,138,0,.35)', haloBadge: 'rgba(255,138,0,.5)',
  badge: [['#ff8a00', 0], ['#ffd126', 50], ['#ffcc00', 100]], dedans: true,
}

/** Montant ou pourcentage en Betclic Condensed 28/32, dégradé vertical dans le texte. */
function Montant({ de, a, children }: { de: string; a: string; children: ReactNode }) {
  // 2 px de marge à droite, reprise en négatif : l'italique dépasse de sa boîte et serait coupée par le dégradé
  return <span className="-mr-[2px] block whitespace-nowrap bg-clip-text pr-[2px] text-transparent"
    style={{ font: 'italic 700 28px/32px "Betclic Condensed"', backgroundImage: `linear-gradient(180deg, ${de}, ${a})` }}>{children}</span>
}

/** Pastille du pari : icône du marché 24 px + nom. */
function Marche({ k, couleur, children }: { k: BetType; couleur?: string; children: ReactNode }) {
  return (
    <span className="flex h-[30px] items-center gap-[6px] whitespace-nowrap rounded-[8px] bg-white/10 pl-[6px] pr-[10px] text-white"
      style={{ font: '700 12px/16px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}>
      <IconePari k={k} couleur={couleur} taille={24} />{children}
    </span>
  )
}

/** 2 · Boost — Figma 6002:88994 (composant 3923:191685). Niveaux du PRD : Super, Mega ou Giga Boost. */
export function CarteBoost({ niveau = 'Mega Boost', pourcent = '+20 %', k = 'duo', pari = 'Duo Gagnant' }: { niveau?: 'Super Boost' | 'Mega Boost' | 'Giga Boost'; pourcent?: string; k?: BetType; pari?: string }) {
  return (
    <Coque id="6002:88994" theme={BOOST} label={niveau} badge={<span className="relative">{niveau.toUpperCase()}</span>}>
      <div className="flex h-full flex-col items-center gap-[10px] pt-[28px]">
        <div className="flex h-[32px] items-center gap-[4px]">
          {/* jeton fusée 30 px : le SVG est déjà tourné de 6° (33×32), pour garder des bords nets */}
          <img src={`${A}/fusee.svg`} alt="" draggable={false} className="block shrink-0 max-w-none" style={{ filter: 'drop-shadow(0 1.4px 4px rgba(0,0,0,.45))' }} />
          <Montant de="#fde241" a="#fe8000">{pourcent}</Montant>
        </div>
        <Marche k={k}>{pari}</Marche>
      </div>
    </Coque>
  )
}

const TIPSTER: Theme = {
  bord: [['#c59cff', 0], ['#9500ff', 25], ['#5c9cff', 50], ['#b9d4ff', 75], ['#5c9cff', 100]],
  motif: [['#c59cff', 0], ['#9500ff', 24.4], ['#5c9cff', 31.9], ['#b9d4ff', 37.6], ['#5c9cff', 100]],
  lueurs: ['#9500ff', '#b07cff'], lueursBas: ['#3b6ff5', '#5c9cff'], halo: 'rgba(149,0,255,.35)', haloBadge: 'rgba(149,0,255,.5)',
}

/** Partant : numéro sur fond biseauté + casaque (46×30), puis nom du cheval (coupé par « … » s'il est trop long). */
function Partant({ numero, casaque, fond, children }: { numero: number; casaque: string; fond: string; children: ReactNode }) {
  return (
    <div className="flex h-[30px] items-center gap-[6px]">
      <span className="relative block h-[30px] w-[46px] shrink-0 overflow-hidden rounded-[8px]">
        <span className="absolute left-[18px] top-0 block h-[30px] w-[28px]" style={{ background: diagonale([['#2e3657', 0], ['#1b2038', 100]]) }}>
          <img src={casaque} alt="" draggable={false} className="absolute left-[6.85px] top-[4.22px] block h-[21.56px] w-[18.18px] max-w-none" />
        </span>
        <span className="absolute left-0 top-0 block h-[30px] w-[26px]" style={{ filter: 'drop-shadow(1px 0 2px rgba(0,0,13,.35))' }}>
          <span className="absolute inset-0 block" style={{ background: fond, clipPath: 'polygon(0 0, 100% 0, 20px 100%, 0 100%)' }} />
        </span>
        <span className="absolute left-0 top-[6px] block w-[26px] pr-[1px] text-center text-white" style={{ font: 'italic 800 14px/16px Betclic' }}>{numero}</span>
      </span>
      <span className="block min-w-0 truncate text-white" style={{ font: '700 12px/14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}>{children}</span>
    </div>
  )
}

/** 3 · Smart Tipster — Figma 6002:85782 (composant 3923:192078), tag « Leader » du DS. */
export function CarteSmartTipster({ numero = 1, cheval = 'Alpinista', casaque = `${A}/casaque-1.png` }: { numero?: number; cheval?: string; casaque?: string }) {
  return (
    <Coque id="6002:85782" theme={TIPSTER} label={`Smart Tipster, leader : ${numero} ${cheval}`} badge={<span className="relative">SMART TIPSTER</span>}>
      <div className="flex h-full flex-col gap-[10px] px-[6px] pt-[28px]">
        <Partant numero={numero} casaque={casaque} fond="linear-gradient(124.7deg, #9500ff 7.4%, #5c9cff 81.5%)">{cheval}</Partant>
        <div className="flex h-[32px] items-center justify-center pl-[15.5px]">
          <span className="relative block h-[20px] w-[77px] rounded-[4px] pl-[18px] text-white" style={{ background: 'linear-gradient(90deg, #5c9cff, #9500ff)' }}>
            <span className="block whitespace-nowrap pt-[2.67px]" style={{ font: 'italic 800 14px/16px Betclic' }}>LEADER</span>
            <img src={`${A}/leader.svg`} alt="" draggable={false} className="absolute left-[-19.5px] top-[-8.9px] block max-w-none" />
          </span>
        </div>
      </div>
    </Coque>
  )
}
