import type { ReactNode } from 'react'
import IconePari from './IconePari'
import type { BetType } from '../pari'
import { casaque, partant, useCourse, type TagTipster } from '../courses'

/** Cartes du carrousel race page, construites en code — Figma « Live betting » 6002:87298 (cartes ×3) et composant
 *  « Turf / Carte carrousel race page » 3923:192887 (146×148 : badge hippodrome à cheval sur une carte de 146×124).
 *  Seuls le motif de fond (motif.svg, une forme blanche teintée par carte) et les icônes sont des visuels.
 *  Couches, du fond vers le dessus : fond → motif → 4 lueurs → contenu → liseré → reflet → badge. */
const A = '/figma/course/carrousel'

/** [couleur, position %] */
type Stops = [string, number][]
type Theme = {
  bord: Stops          // liseré de la carte et du badge, teinte du motif
  bordBadge?: Stops    // liseré du badge s'il diffère de celui de la carte
  motif?: Stops        // teinte du motif si elle diffère du liseré
  lueurs: [string, string] // grande lueur (150 px), petite lueur (70 px)
  lueursBas?: [string, string] // idem en bas à droite, si la couleur change
  halo: string         // halo de la carte (35 %)
  haloBadge: string    // halo du badge (50 %)
  badge?: Stops        // liseré du badge propre à la carte : horizontal, 2 px (sinon le même que la carte)
  fond?: string        // fond de la carte (sinon encre #161a2e)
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
      <div className="absolute inset-x-0 bottom-0 top-[24px] isolate overflow-hidden rounded-[12px]" style={{ background: theme.fond ?? '#161a2e' }}>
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
        {theme.badge ? <Lisere bg={`linear-gradient(90deg, ${css(theme.badge)})`} r={12} trait={2} /> : <Lisere bg={theme.bordBadge ? diagonale(theme.bordBadge) : bord} r={12} />}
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
        <img src={`${A}/live.svg`} alt="" draggable={false} className="absolute left-[76.17px] top-[-2.33px] block max-w-none" />
      </>}
      badgeFond={<span aria-hidden className="absolute inset-0 block" style={{ background: 'linear-gradient(90deg, rgba(255,0,0,0) 48.1%, rgba(255,0,0,.3) 86.8%, rgba(255,0,0,.36))' }} />}>
      <div className="flex h-full flex-col gap-[8px] px-[6px] pt-[28px] text-center text-white">
        <div className="flex flex-col gap-[2px]" style={ombre}>
          <span className="block whitespace-nowrap" style={{ font: 'italic 800 14px/16px Betclic' }}>55 s pour parier</span>
          <span className="block whitespace-nowrap" style={{ font: 'italic 500 10.5px/13px Betclic' }}>pendant la course</span>
        </div>
        <span className="flex h-[32.33px] items-center justify-center rounded-[8px] bg-white text-black"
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
  // 5 px de marge à droite, reprise en négatif : l'italique dépasse de sa boîte et serait coupée par le dégradé
  return <span className="-mr-[5px] block whitespace-nowrap bg-clip-text pr-[5px] text-transparent"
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

/** Dégradé du fond biseauté (transformée Figma [[.75 .6 -.1]] sur 26×30). */
const biseau = (de: string, a: string) => `linear-gradient(124.7deg, ${de} 7.4%, ${a} 81.5%)`
const SF = '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif'

/** Partant : numéro sur fond biseauté + casaque (46×30), puis nom du cheval (coupé par « … » s'il est trop long). */
function Partant({ numero, casaque, fond, police = 14, x, grande, children }: { numero: number; casaque: string; fond: string; police?: 14 | 16; x?: number; grande?: boolean; children: ReactNode }) {
  return (
    <div className="-mr-[4px] flex h-[30px] items-center gap-[6px]">
      <span className="relative block h-[30px] w-[46px] shrink-0 overflow-hidden rounded-[8px]">
        <span className="absolute left-[18px] top-0 block h-[30px] w-[28px]" style={{ background: diagonale([['#2e3657', 0], ['#1b2038', 100]]) }}>
          <img src={casaque} alt="" draggable={false} className={`absolute block max-w-none ${grande ? 'left-[7.06px] top-[4.41px] h-[23.82px] w-[19.41px] object-cover' : 'left-[6.85px] top-[4.22px] h-[21.56px] w-[18.18px] object-cover'}`} />
        </span>
        <span className="absolute left-0 top-0 block h-[30px] w-[26px]" style={{ filter: 'drop-shadow(1px 0 2px rgba(0,0,13,.35))' }}>
          <span className="absolute inset-0 block" style={{ background: fond, clipPath: 'polygon(0 0, 100% 0, 20px 100%, 0 100%)' }} />
        </span>
        <span className={`absolute block text-white ${x == null ? 'left-0 w-[26px] pr-[1px] text-center' : ''}`} style={{ left: x, top: police === 16 ? 5 : 6, font: `italic 800 ${police}px/${police + 2}px Betclic` }}>{numero}</span>
      </span>
      <span className="relative top-[-.33px] block min-w-0 truncate text-white" style={{ font: '700 12px/14px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}>{children}</span>
    </div>
  )
}

/** 3 · Smart Tipster — Figma 5691:62141 (Leader), 5691:62364 (Challenger), 5691:62587 (Outsider) : une carte par cheval du
 *  classement (PRD). Ce sont les chevaux mis en avant avec le même tag dans la liste des partants. */
export const TIPSTERS = { leader: ['LEADER', 77, '6002:85782'], challenger: ['CHALLENGER', 116, '5691:62364'], outsider: ['OUTSIDER', 92, '5691:62587'] } as const
export function CarteSmartTipster({ tag = 'leader' }: { tag?: TagTipster }) {
  const [texte, largeur, id] = TIPSTERS[tag]
  const course = useCourse(), p = partant(course, course.tipster[tag]), numero = p.num, cheval = p.nom
  return (
    <Coque id={id} theme={TIPSTER} label={`Smart Tipster, ${tag} : ${numero} ${cheval}`} badge={<span className="relative left-[.33px]">SMART TIPSTER</span>}>
      <div className="flex h-full flex-col gap-[10px] px-[6px] pt-[28px]">
        <Partant numero={numero} casaque={casaque(p)} fond={biseau('#9500ff', '#5c9cff')}>{cheval}</Partant>
        <div className="flex h-[32px] items-center justify-center pl-[15.5px]">
          <span className="relative block h-[20px] shrink-0 rounded-[4px] pl-[18px] text-white" style={{ width: largeur, background: 'linear-gradient(90deg, #5c9cff, #9500ff)' }}>
            <span className="relative left-[.33px] block whitespace-nowrap pt-[1.83px]" style={{ font: 'italic 800 14px/16px Betclic' }}>{texte}</span>
            <img src={`${A}/${tag}.svg`} alt="" draggable={false} className="absolute left-[-19.17px] top-[-8.9px] block max-w-none" />
          </span>
        </div>
      </div>
    </Coque>
  )
}

const ROUGE: Theme = {
  bord: [['#ff8a65', 0], ['#d61f2c', 30], ['#ff5a4e', 60], ['#ffb199', 82], ['#d61f2c', 100]],
  lueurs: ['#d61f2c', '#ff6a4d'], halo: 'rgba(214,31,44,.35)', haloBadge: 'rgba(214,31,44,.5)',
}
const BLEU: Theme = {
  bord: [['#7cc8ff', 0], ['#1f5bff', 30], ['#4fb3ff', 60], ['#bfe3ff', 82], ['#1f5bff', 100]],
  lueurs: ['#1f5bff', '#4fb3ff'], halo: 'rgba(31,91,255,.35)', haloBadge: 'rgba(31,91,255,.5)',
}
const GRIS: Theme = {
  bord: [['#8c90a8', 0], ['#b8bbcc', 22.6], ['#454961', 37.5], ['#b8bbcc', 49], ['#6b7090', 60], ['#b8bbcc', 82], ['#454961', 100]],
  bordBadge: [['#8c90a8', 0], ['#b8bbcc', 21.6], ['#454961', 41.8], ['#6b7090', 60], ['#b8bbcc', 82], ['#454961', 100]],
  motif: [['#8c90a8', 0], ['#454961', 30], ['#6b7090', 60], ['#b8bbcc', 82], ['#454961', 100]],
  lueurs: ['#454961', '#6b7090'], halo: 'rgba(69,73,97,.35)', haloBadge: 'rgba(69,73,97,.5)',
  fond: 'linear-gradient(to bottom right, #454961 20%, #161a2e 75.5%)',
}

/** Tag de performance du DS : « 2V » (victoires) ou « 5P » (places). */
function Perf({ n, lettre }: { n: number; lettre: 'V' | 'P' }) {
  return (
    <span className="block h-[20px] whitespace-nowrap rounded-[4px] px-[7px] pt-[1px]"
      style={{ font: 'italic 700 16px/18px "Betclic Condensed"', ...(lettre === 'V' ? { background: '#018c54', color: '#fff' } : { background: '#0b3b2a', color: '#34d399' }) }}>
      {n}<span style={{ fontSize: 12 }}>{lettre}</span>
    </span>
  )
}

/** Les trois Top Jockey de la maquette : rouge (Figma 6002:88265), bleu (6002:87745), gris (6002:87299).
 *  Les jockeys et leurs chiffres viennent de la course ouverte. */
const JOCKEYS = {
  rouge: { id: '6002:88265', theme: ROUGE, fond: biseau('#d61f2c', '#ff5a4e') },
  bleu: { id: '6002:87745', theme: BLEU, fond: biseau('#1f5bff', '#4fb3ff') },
  gris: { id: '6002:87299', theme: GRIS, fond: biseau('#454961', '#6b7090') },
} as const

/** 4, 5, 6 · Top Jockey : partant, classement du jockey, victoires et places sur ses 20 dernières courses. */
export function CarteTopJockey({ v }: { v: keyof typeof JOCKEYS }) {
  const course = useCourse(), s = course.jockeys[v], p = partant(course, s.num)
  const j = { ...JOCKEYS[v], ...s, numero: p.num, nom: p.jockey }, e = j.classement === 1 ? 'er' : 'e'
  return (
    <Coque id={j.id} theme={j.theme} badge={<span className="relative">TOP JOCKEY</span>} badgeClass={`justify-center ${v === 'gris' ? 'w-[113px]' : 'w-[105px]'}`}
      label={`Top Jockey : ${j.nom}, numéro ${j.numero}, ${j.classement}${e} au classement, ${j.victoires} victoires et ${j.places} places sur ses 20 dernières courses`}>
      <div className="flex h-full flex-col gap-[10px] px-[6px] pt-[28px]">
        <Partant numero={j.numero} {...(v === 'bleu' ? { x: 5, grande: true } : { police: 16 as const })} casaque={casaque(p)} fond={j.fond}>{j.nom}</Partant>
        <div className="flex h-[32px] items-center justify-between pr-[2px] text-white" style={{ font: `500 10px/12px ${SF}`, letterSpacing: -.08 }}>
          <div className="flex h-[32.67px] shrink-0 flex-col items-center gap-[1px] rounded-[8px] bg-white/10 px-[10px] pt-[2px]">
            <span className="relative top-[-.17px] block">Class.</span>
            <span className="flex items-start gap-[1px]">
              <span className="relative top-[-.33px] block" style={{ font: `700 13px/15.67px ${SF}` }}>{j.classement}</span>
              <span className="block" style={{ font: `500 9px/10.67px ${SF}` }}>{e}</span>
            </span>
          </div>
          <div className="relative top-[-.5px] flex shrink-0 flex-col items-end gap-[1px]">
            <span className="relative top-[.33px] block whitespace-nowrap">20 dernières</span>
            <span className="relative top-[.33px] flex gap-[4.5px]"><Perf n={j.victoires} lettre="V" /><Perf n={j.places} lettre="P" /></span>
          </div>
        </div>
      </div>
    </Coque>
  )
}

/** Cagnotte : mauve. Le halo orange de la carte est celui de la maquette. */
const MAUVE: Theme = {
  bord: [['#e6c7ff', 0], ['#b54cff', 30], ['#dfb1ff', 60], ['#f1e0ff', 82], ['#b54cff', 100]],
  lueurs: ['#b54cff', '#dfb1ff'], halo: 'rgba(255,138,0,.35)', haloBadge: 'rgba(225,182,255,.5)',
  badge: [['#b54cff', 0], ['#dfb1ff', 50], ['#dfb1ff', 100]], dedans: true,
}

/** 7, 8 · Cagnotte : Tirelire (Figma 6002:85989) ou Report (6002:86416). */
export function CarteCagnotte({ v }: { v: 'tirelire' | 'report' }) {
  const c = v === 'tirelire'
    ? { id: '6002:85989', titre: 'Tirelire', texte: 'Minimum à partager', montant: '150 000 €', k: 'quio' as BetType, pari: 'Quinté Ordre' }
    : { id: '6002:86416', titre: 'Report', texte: 'Ajouté à la cagnotte', montant: '+5 000 €', k: 'qui' as BetType, pari: 'Quinté' }
  return (
    <Coque id={c.id} theme={v === 'tirelire' ? { ...MAUVE, haloBadge: '#e1b6ff' } : MAUVE} label={`${c.titre} : ${c.texte.toLowerCase()} ${c.montant}, ${c.pari}`} badgeClass={v === 'tirelire' ? 'w-[85px] justify-center' : 'w-[80px] justify-center'} badge={<span className="relative">{c.titre.toUpperCase()}</span>}>
      <div className="flex h-full flex-col items-center gap-[6px] pt-[20px]">
        <span className="relative top-[.17px] block whitespace-nowrap text-white" style={{ font: 'italic 500 12px/18px Betclic' }}>{c.texte}</span>
        <div className="flex h-[32px] items-center gap-[4px]">
          {/* jeton cagnotte 26 px, déjà tourné de 6° dans le SVG */}
          <img src={`${A}/cagnotte.svg`} alt="" draggable={false} className="block shrink-0 max-w-none" style={{ filter: 'drop-shadow(0 1.4px 4px rgba(0,0,0,.45))' }} />
          <Montant de="#f0d9ff" a="#a93cf5">{c.montant}</Montant>
        </div>
        <Marche k={c.k} couleur="#dfb1ff">{c.pari}</Marche>
      </div>
    </Coque>
  )
}

const VERT: Theme = {
  bord: [['#65f3c8', 0], ['#12e0a2', 30], ['#23edb1', 60], ['#8ff6d7', 82], ['#12e0a2', 100]],
  lueurs: ['#12e0a2', '#23edb1'], halo: 'rgba(18,224,162,.35)', haloBadge: 'rgba(18,224,162,.5)',
  badge: [['#12e0a2', 0], ['#29eeb3', 50], ['#12e0a2', 100]], dedans: true,
}

/** 9 · Tes paris — 3 paris (30 déc.) : variante « 2 à 4 paris, Mobile » du composant, Figma 5511:72354. */
const TES_PARIS = [
  { nom: 'Solo placé', chevaux: '1', couleur: '#6fd8ff', icone: <img src={`${A}/solo.svg`} alt="" draggable={false} className="block shrink-0" /> },
  { nom: 'Tertio', chevaux: '1-2-3', couleur: '#ff8a90', icone: <IconePari k="ter" taille={16} couleur="#e81e2b" /> },
  { nom: 'Duo gagnant', chevaux: '4-7', couleur: '#6beba6', icone: <IconePari k="duo" taille={16} couleur="#e38110" /> },
]
export function CarteTesParis() {
  return (
    <Coque id="5511:72354" theme={VERT} label={`Tes paris : 3 paris, ${TES_PARIS.map(p => `${p.nom} ${p.chevaux}`).join(', ')}`} badge={<span className="relative">TES PARIS · 3</span>}>
      <div className="flex flex-col gap-[3px] px-[8px] pt-[19px]">
        {TES_PARIS.map(p => (
          <div key={p.nom} className="flex h-[22px] shrink-0 items-center justify-between rounded-[6px] pl-[5px] pr-[8.4px] text-white"
            style={{ background: 'linear-gradient(rgba(10,13,28,.75), rgba(10,13,28,.75)), rgba(0,0,0,.45)', backdropFilter: 'blur(4px)', font: `700 10.5px/12.67px ${SF}`,
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.28), 0 2px 6px rgba(0,0,0,.45)' }}>
            <span className="flex items-center gap-[5px] whitespace-nowrap" style={{ color: p.couleur }}>{p.icone}<span style={{ letterSpacing: -.1 }}>{p.nom}</span></span>
            <span>{p.chevaux}</span>
          </div>
        ))}
        <span className="relative left-[-.2px] mt-[1.33px] block text-right text-white" style={{ font: `700 11px/13px ${SF}` }}>Voir plus ›</span>
      </div>
    </Coque>
  )
}

/** 10 · Skeleton — Figma 6002:91220 : affiché pendant le chargement du carrousel. */
export function CarteSkeleton() {
  const barre = (x: number, y: number, w: number, h: number, r: number, o = .2) =>
    <span className="absolute block" style={{ left: x, top: y, width: w, height: h, borderRadius: r, background: `rgba(5,5,18,${o})` }} />
  return (
    <div aria-hidden data-node-id="6002:91220" className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px]">
      <div className="absolute inset-x-0 bottom-0 top-[24px] rounded-[12px] bg-[#eff0f1]" style={{ boxShadow: 'inset 0 0 0 1px #e2e2e2' }}>
        {barre(30, 29, 86, 8, 4)}{barre(23, 52, 100, 16, 8)}{barre(14, 86, 118, 25, 8, .1)}{barre(40, 95, 66, 7, 3.5)}
      </div>
      {barre(30.5, 10, 85, 28, 14)}
    </div>
  )
}
