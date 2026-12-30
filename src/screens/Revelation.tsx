import { createContext, useContext, useEffect, useRef, useState, type CSSProperties } from 'react'
import BoutonAide from '../components/BoutonAide'
import SheetNonPartant from '../components/SheetNonPartant'
import FondXP, { LogoLC, useDA } from '../components/FondXP'
import StatusLegal from '../components/StatusLegal'
import { VOILE, teinte } from './Tirage'
import { INK, titleStyle, useChrono } from '../components/chrono'
import TimerDepart from '../components/TimerDepart'
import { betInfo, type Pari } from '../pari'
import { casaque, favori, useCourse } from '../courses'
import { cote, nbCombinaisons, rapport, selection, type Partant } from '../partants'
import SelectionH2, { TOP_TICKET, hauteurTicket } from '../components/TicketH2'

/** Révélation (le joueur choisit ensuite sa mise dans Last Call). Depuis le 29 déc. : « ticket H2 » (Figma 760:24798), retenu le 28 déc.
 *  Anciennes présentations gardées dans le code (hors panneau) :
 *  « Liste » 29:21908 (recommandée) · « Ticket holographique » C3 57:23398 / 67:23685 (cas max)
 *  · « Tuiles » 47:22534 · « Ticket simple » 48:22804.
 *  Jusqu'à 4 chevaux : avec la musique ; au-delà : version compacte sans musique (comme le cas max du board). */
export type FormatA = 'h2' | 'lignes' | 'C3' | 'tuiles' | 'ticket'
const C = '/figma/config/'
const R = '/figma/revelation/'
const betclic = "font-['Betclic'] font-extrabold italic leading-[normal]"
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'

// géométrie du ticket (repère écran)
const TOP = 212           // haut de la sélection (aéré sous le timer et le titre, 10 déc.)
const HAUT_TETE = 84      // tête 54 + filet + en-tête colonnes 28 + filet
const BAS = 75            // perforation 20 + récap 55

/** Rectangle arrondi échancré à gauche et à droite (cercles de centre cx∓, rayon nr, à la hauteur cy). */
function encoche(w: number, h: number, r: number, cy: number, dx: number, nr: number) {
  // dx : distance du centre du cercle au bord du rectangle (vers l'extérieur) ; dy : demi-hauteur de l'échancrure
  const dy = Math.sqrt(nr * nr - dx * dx)
  return `M${r},0 H${w - r} A${r},${r} 0 0 1 ${w},${r} V${cy - dy} A${nr},${nr} 0 0 0 ${w},${cy + dy} V${h - r} A${r},${r} 0 0 1 ${w - r},${h} H${r} A${r},${r} 0 0 1 0,${h - r} V${cy + dy} A${nr},${nr} 0 0 0 0,${cy - dy} V${r} A${r},${r} 0 0 1 ${r},0 Z`
}

const clamp = (x: number) => Math.min(1, Math.max(0, x))
const HOLO = 'conic-gradient(from var(--holo, 90deg), #fff 0%, #a9c2ff 14%, #8f9eff 28%, #b88cff 42%, #e3ecff 56%, #8fb2ff 70%, #b88cff 84%, #fff 100%)'

function Tag({ v }: { v: string }) {
  const c = v === '1p' ? ['#018c54', '#fff'] : v === '2p' || v === '3p' ? ['#e6f5ef', '#018c54'] : ['#eff0f1', '#555b69']
  return <span className={`${sf} flex h-[20px] w-[22px] items-center justify-center rounded-[4px] text-[12px] font-medium leading-[16px]`} style={{ background: c[0], color: c[1] }}>{v}</span>
}

/** Entrée des lignes : délai de départ et pas entre deux lignes (1re arrivée puis relance : 80 ms). */
const Entree = createContext({ base: .25, pas: .07 })
const entree = (i: number, base: number, pas: number) => ({ animationDelay: `${base + i * pas}s`, '--d': `${base + i * pas}s` } as CSSProperties)

/** Nom, jockey · entraîneur et musique (5 dernières courses) — commun aux deux présentations. */
function Infos({ p, musique, np = false }: { p: Partant; musique: boolean; np?: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
      <p className={`${betclic} truncate text-[17px] leading-[20px] text-white`} style={np ? { opacity: .5 } : undefined}>{p.nom}</p>
      <div className={`${sf} flex h-[14px] items-center gap-[4px] whitespace-nowrap text-[12px] leading-[14px]`} style={np ? { opacity: .5 } : undefined}>
        <img alt="" src={R + 'jockey.png'} className="block size-[12px] max-w-none" />
        <span className="font-bold text-white">{p.jockey}</span>
        <span className="font-medium text-white/60">·</span>
        {/* v4 : icône jumelles du DS (« pronostics », Figma 384:20971) devant l'entraîneur, à la place de « Entr. » */}
        <img alt="Entraîneur" src="/figma/fond-v4/jumelles.svg" className="block size-[12px] max-w-none" />
        <span className="font-medium text-white/80">{p.entr}</span>
      </div>
      {/* v4-7 : non-partant — la musique laisse place au statut (Figma 389:22203, SF Pro Bold 12, #FF8A80) */}
      {np ? <p className={`${sf} flex h-[20px] items-center text-[12px] font-bold leading-[14px] text-[#ff8a80]`}>Non partant</p>
        : musique && <div className="flex gap-[3px]">{p.musique.map((m, j) => <Tag key={j} v={m} />)}</div>}
    </div>
  )
}

const Cote = ({ c }: { c: number }) => (
  <div className="lc-in flex h-[40px] w-[72px] shrink-0 flex-col items-center justify-center rounded-[8px] border border-solid border-[rgba(117,132,158,0.1)] bg-[#ffcc00] shadow-[0px_1px_2px_0px_rgba(5,5,18,0.1)]" style={{ animationDelay: 'calc(var(--d, 0s) + .18s)' }}>
    <p className={`${sf} text-[10px] font-medium leading-[12px] text-[#050512]`}>Cote</p>
    <p className={`${sf} text-[18px] font-black italic leading-[20px] text-[#050512]`}>{cote(c)}</p>
  </div>
)

/** Cote de la présentation « Liste » : simple information (pas de fond ni de bord), pour ne pas ressembler
 *  à un bouton de cote cliquable — fin séparateur, libellé discret, valeur en blanc (lisible sur tout le dégradé). */
/** Cote « information » (DS Turf « Cote selection / Results », mode Dark), sans fond de bouton.
 *  v4 (15 déc., Figma 359:73606) : sans le libellé « Cote », valeur seule en SF Pro Text Heavy Italic 18, calée à droite.
 *  Valeurs = cotes Gagnant de la page course (cohérence avec la race page). */
/** v4-15 : cote favorite (Figma 452:77015) — dégradé « diamant » #FF2200 80 % (8,7 %) → #FF7A4C (27 %) → #FF2200 80 % (43 %) → #FF2200 (67 %),
 *  centré sur le texte et assez large pour que l'orange tombe vers les bords des chiffres ; contour 0,5 px #B41700.
 *  Le diamant (distance |x|+|y|) n'existe pas en CSS : approché par une ellipse de même étendue (≈ 57 × 48 px). */
const FAV: CSSProperties = { backgroundImage: 'radial-gradient(57px 48px at 52% 48%, rgba(255,34,0,.8) 8.7%, #ff7a4c 27.2%, rgba(255,34,0,.8) 43.1%, #ff2200 66.8%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: '.5px #b41700', paddingRight: 2, marginRight: -2 }
const CoteInfo = ({ c, np = false, fav = false }: { c: number; np?: boolean; fav?: boolean }) => (
  <div className="lc-in flex h-[40px] shrink-0 flex-col items-end justify-center" style={{ animationDelay: 'calc(var(--d, 0s) + .18s)' }}>
    <p className={`${sf} text-[18px] font-black italic leading-[22px] text-white`} style={np ? { opacity: .5 } : fav ? FAV : undefined} aria-label={fav ? `${cote(c)}, favori` : undefined}>{np ? '–' : cote(c)}</p>
  </div>
)

/** Ligne du ticket C3 (57:23398). */
function Ligne({ p, haute, i, simple }: { p: Partant; haute: boolean; i: number; simple: boolean }) {
  const { base, pas } = useContext(Entree)
  return (
    <div className="lc-in flex items-center py-[12px]" style={{ height: haute ? 80 : 56, gap: simple ? 12 : 8, paddingLeft: simple ? 16 : 12, paddingRight: simple ? 16 : 12, ...entree(i, base, pas) }}>
      <div className="flex shrink-0 items-center" style={{ width: simple ? 66 : 64, gap: simple ? 10 : 8 }}>
        <div className="flex size-[26px] items-center justify-center rounded-[7px] bg-white" style={{ boxShadow: `0 2px 0 ${INK}` }}>
          <p className={`${betclic} text-[15px] text-[var(--lc-ink)]`}>{p.num}</p>
        </div>
        <img alt="" src={casaque(p)} className="block h-[34px] w-[30px] max-w-none" />
      </div>
      <Infos p={p} musique={haute} />
      <Cote c={p.cote} />
    </div>
  )
}

/** Carte verre de la présentation « Liste » (29:21908) : n° en tuile dans le coin, casaque dessous.
 *  Cas chargé (5-6 chevaux, pas de maquette Figma) : même carte resserrée à 72 px, la musique reste affichée. */
const H_CARTE = (haute: boolean) => (haute ? 80 : 72)
/** Recalage horizontal de chaque chiffre dans sa tuile : le corps du chiffre (sans son ombre portée) est centré
 *  dans la tuile 36×30 — mesuré sur les exports num-N.png. */
const NUM_DX: Record<number, number> = { 1: .45, 2: 0, 4: .3, 7: .15, 9: 0, 11: .6 }
/** v4-7 (Figma 389:21911) : carte d'un non-partant — n° à 45 %, casaque à 40 %, nom, jockey et cote à 50 %, cote « – »,
 *  « Non partant » à la place de la musique. Le verre de la carte ne change pas. */
function Carte({ p, haute, i, np = false }: { p: Partant; haute: boolean; i: number; np?: boolean }) {
  const { base, pas } = useContext(Entree)
  return (
    <div className="lc-in lc-verre relative flex w-[361px] shrink-0 items-center rounded-[16px]" aria-label={np ? `${p.nom}, non partant` : undefined} style={{ height: H_CARTE(haute), ...entree(i, base - .15, pas + .01) }}>
      {/* tuile du n° resserrée (36×30) : le chiffre (≈ 21 px) y est centré, la casaque garde sa place dessous */}
      <div className="lc-verre lc-verre-fin absolute left-0 top-0 h-[30px] w-[36px] overflow-hidden rounded-br-[12px] rounded-tl-[16px]" style={np ? { opacity: .45 } : undefined}>
        <img alt={String(p.num)} src={`${R}num-${p.num}.png`} className="absolute block h-[34.2px] w-[36px] max-w-none" style={{ left: NUM_DX[p.num] ?? 0, top: -5.1 }} />
      </div>
      <img alt="" src={casaque(p)} className="absolute left-[4px] block h-[32px] w-[28px] max-w-none" style={{ top: 30 + (H_CARTE(haute) - 30 - 32) / 2, opacity: np ? .4 : 1 }} />
      <div className="flex min-w-0 flex-1 items-center gap-[12px] pl-[44px] pr-[12px]">
        <Infos p={p} musique np={np} />
        <CoteInfo c={p.cote} np={np} fav={p.num === favori(useCourse())} />
      </div>
    </div>
  )
}

const Filet = ({ m = 12 }: { m?: number }) => <div className="h-px shrink-0 bg-white/[.18]" style={{ marginLeft: m, marginRight: m }} />

/** Relance (storyboard 82:26127 → 81:25859), 1,5 s, sur place :
 *  0 → 0,4 s les lignes s'estompent, un reflet balaie la sélection une fois, boutons inactifs (pastille « L'IA cherche… » retirée en v4-12, absente du Figma 5b) ;
 *  0,4 → 1,2 s les nouvelles lignes entrent une à une (80 ms, fondu + 8 px), cotes puis rapport en dernier ; 1,5 s fin. */
const RELANCE = 1.5
function useRelance(actif: boolean, onFin: () => void, setV: (f: (x: number) => number) => void) {
  const fige = new URLSearchParams(location.search).get('rt')
  const [r, setR] = useState<number | null>(fige ? Number(fige) : null)
  const enCours = useRef(false)
  useEffect(() => {
    if (!actif || fige || enCours.current) return
    enCours.current = true
    navigator.vibrate?.(10) // retour haptique léger
    const t0 = performance.now()
    let raf = 0, change = false
    const tick = () => {
      const s = (performance.now() - t0) / 1000
      if (!change && s >= .4) { change = true; setV(x => x + 1) }
      if (s >= RELANCE) { setR(null); enCours.current = false; onFin(); return }
      setR(s); raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); enCours.current = false }
  }, [actif])
  return { r }
}

/** Non-partant (v4-7) : cheval déclaré au tirage `tirage` ; `sheet` = bottom sheet ouverte. */
export type NonPartant = { num: number; tirage: number; sheet: boolean }

export default function Revelation({ cotesLongues = false, nomsLongs = false, format, pari, nChevaux, tirage, setTirage, relance = false, intro = false, cta = 'Choisir ma mise', np = null, onFermerNP, onRelancerNP, onClose, onRelance, onRelanceFin, onAjouter }: {
  np?: NonPartant | null; onFermerNP?: () => void; onRelancerNP?: () => void
  /** cas de test : cotes à 3 chiffres sur le 2e et le 3e cheval (Figma Last-Call-flow, 30 déc.) */
  cotesLongues?: boolean
  /** cas de test : nom d'entraîneur long et fictif sur le 2e cheval (30 déc.) */
  nomsLongs?: boolean
  /** arrivée depuis le tirage : l'écran sort du voile clair sur lequel finit l'animation de la boule */
  intro?: boolean
  format: FormatA; pari: Pari; nChevaux: number; tirage: number; setTirage: (f: (x: number) => number) => void; relance?: boolean
  cta?: string; onClose: () => void; onRelance: () => void; onRelanceFin: () => void; onAjouter: () => void
}) {
  const da = useDA()
  const chrono = useChrono()
  const course = useCourse()
  const t = betInfo(pari.type)
  const fige = new URLSearchParams(location.search).get('rt')
  const v = fige && Number(fige) >= .4 ? 1 : tirage               // n° du tirage affiché
  const { r } = useRelance(relance, onRelanceFin, setTirage)
  const rel = r !== null
  // non-partant : grisé dans la sélection où il a été déclaré, retiré des sélections suivantes (relance)
  const chevaux = selection(course, nChevaux, v, np && v > np.tirage ? [np.num] : [])
  const npNum = np && v === np.tirage ? np.num : null
  const npCheval = chevaux.find(p => p.num === npNum)
  const sortie = rel && r < .4 ? 1 - .65 * clamp(r / .3) : 1           // anciennes lignes estompées
  const actifs = !rel || r > 1.35                                      // boutons inactifs pendant la relance
  const rapportTxt = rel && r < 1.2 ? '…' : rapport(pari.type, chevaux)
  const entreeCtx = v > 0 ? { base: 0, pas: .08 } : { base: .25, pas: .07 }
  const lien = rel && r < .4 ? 0 : 1                                    // lien « Pourquoi » masqué pendant la sortie
  const anim = { sortie, lien, v }
  const n = chevaux.length
  const haute = n <= 4 || n >= 7   // cas max 7 : cartes 80 px + défilement (Figma), 5-6 : version compacte
  const hLignes = haute ? n * 81 + 34 : n * 57 - 1     // lignes + filets (+ légende musique)
  const H = HAUT_TETE + hLignes + BAS                  // 517 (4 chevaux) · 500 (6 chevaux)
  const cy = H - BAS + 10                              // centre de la perforation (repère ticket)
  const simple = format === 'ticket'                   // ticket simple 48:22804 : pleine largeur, bord dégradé, sans aura
  const X = simple ? 16 : 24, W = simple ? 361 : 345, P = simple ? 16 : 12
  const bas = TOP + H + (simple ? 0 : 8)
  const zone = format === 'h2' ? { left: 16, top: TOP_TICKET, width: 361, height: hauteurTicket(n), r: 18 }
    : format === 'lignes' ? { left: 16, top: TOP, width: 361, height: Math.min(n * (haute ? 88 : 62) - (haute ? 8 : 6), BAS_LISTE - TOP), r: 16 }
    : format === 'tuiles' ? (() => { const c = haute ? 2 : 3, rg = Math.ceil(n / c); return { left: 16, top: TOP, width: 361, height: rg * (haute ? 223 : 176) - (haute ? 9 : 8), r: 16 } })()
    : { left: X, top: TOP, width: W, height: H, r: 20 }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062519]" data-node-id={{ h2: '760:24798', lignes: '29:21908', tuiles: '47:22534', ticket: '48:22804', C3: haute ? '57:23398' : '67:23685' }[format]}>
      <FondXP />

      <button type="button" onClick={onClose} aria-label="Fermer"
        className="absolute left-[16px] top-[101px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)] active:bg-[rgba(255,255,255,0.22)]">
        <img alt="" src={C + 'd00aeb26dd525989ab5a6afffa3c07c96ddea90f.svg'} className="block size-[20px] max-w-none" />
      </button>
      <BoutonAide top={101} />

      {/* v3 : timer du DS (tag rouge, comme sur la race page) — Figma 294:57481 */}
      <TimerDepart />
      {format !== 'h2' && <>
      <p className={`${betclic} pointer-events-none absolute left-0 top-[158px] z-10 w-[393px] text-center text-[22px]`} style={titleStyle(2)}>
        {t.label} · {n} chevaux
      </p>
      {/* v4 : nombre de combinaisons sous le titre (Figma 390:21042 · SF Pro Text Bold 14/18, blanc, ombre portée) */}
      <p className={`${sf} pointer-events-none absolute left-0 top-[186px] z-10 m-0 w-[393px] text-center text-[14px] font-bold leading-[18px] text-white`} style={{ textShadow: '0 1px 1px rgba(5,4,3,.8)' }}>
        {nbCombinaisons(pari.type, n)} {nbCombinaisons(pari.type, n) > 1 ? 'combinaisons' : 'combinaison'}
      </p>
      </>}

      <Entree.Provider value={entreeCtx}>
      {format === 'h2' ? <SelectionH2 type={pari.type} titre={t.label} sousTitre={`${n} chevaux · ${nbCombinaisons(pari.type, n)} ${nbCombinaisons(pari.type, n) > 1 ? 'combinaisons' : 'combinaison'}`}
          chevaux={chevaux.map((p, i) => ({ ...p, ...(cotesLongues && i === 1 ? { cote: 999 } : cotesLongues && i === 2 ? { cote: 120 } : {}), ...(nomsLongs && i === 1 ? { entr: 'Delacroix-Montmorency J.-B.' } : {}) }))} v={v} sortie={sortie} npNum={npNum} base={entreeCtx.base} pas={entreeCtx.pas} enTete={f => <FlouHaut force={f} />} /> :
       format === 'lignes' ? <Liste chevaux={chevaux} haute={haute} combis={nbCombinaisons(pari.type, n)} rapport={rapportTxt} chrono={chrono} npNum={npNum} {...anim} /> :
       format === 'tuiles' ? <Tuiles chevaux={chevaux} haute={haute} combis={nbCombinaisons(pari.type, n)} rapport={rapportTxt} chrono={chrono} {...anim} /> : <>
      <div className="lc-ticket pointer-events-none absolute left-0 top-0 h-full w-full" style={{ transformOrigin: `196.5px ${TOP + H / 2}px` }}>
        {simple ? <>
          {/* ticket simple : fond image échancré, bord dégradé 4 px, lueur bleue + ombre dure */}
          <div className="absolute left-[16px]" style={{ top: TOP, width: W, height: H, filter: 'drop-shadow(0 6px 0 #3a3fc9) drop-shadow(0 0 7px rgba(143,178,255,.6))' }}>
            <div className="size-full" style={{ clipPath: `path('${encoche(W, H, 20, cy, 0, 11)}')`, background: `url(${R}fond-ticket.webp) center/cover` }}>
              <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 8px rgb(var(--lc-ink-rgb) / .35)' }} />
            </div>
          </div>
          <svg className="pointer-events-none absolute left-[16px] overflow-visible" style={{ top: TOP }} width={W} height={H}>
            <defs>
              <linearGradient id="lcBord" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#a8c2ff" /><stop offset=".7" stopColor="#8f9eff" /><stop offset="1" stopColor="#b88cff" /></linearGradient>
              <clipPath id="lcFondS"><path d={encoche(W, H, 20, cy, 0, 11)} /></clipPath>
            </defs>
            <path d={encoche(W, H, 20, cy, 0, 11)} fill="none" stroke="url(#lcBord)" strokeWidth={8} clipPath="url(#lcFondS)" />
          </svg>
        </> : <>
        {/* ticket holographique : aura, cadre irisé échancré, fond, filets */}
        <div className="absolute left-[4px] rounded-[40px] opacity-[.28]" style={{ top: TOP - 20, width: 385, height: H + 40, background: HOLO, filter: 'blur(32px)' }} />
        <div className="absolute left-[16px]" style={{ top: TOP - 8, width: 361, height: H + 16, filter: 'drop-shadow(0 12px 11px rgb(var(--lc-ink-rgb) / .35))' }}>
          <div className="size-full" style={{ background: HOLO, clipPath: `path('${encoche(361, H + 16, 28, cy + 8, 0, 11)}')` }} />
        </div>
        <div className="absolute left-[24px]" style={{ top: TOP, width: W, height: H, clipPath: `path('${encoche(W, H, 20, cy, 8, 11)}')`, background: `url(${R}fond-ticket.webp) center/cover` }}>
          <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 8px rgb(var(--lc-ink-rgb) / .3)' }} />
        </div>
        <svg className="pointer-events-none absolute left-[24px] overflow-visible" style={{ top: TOP }} width={W} height={H}>
          <path d={encoche(W, H, 20, cy, 8, 11)} fill="none" style={{ stroke: INK }} strokeOpacity={.85} strokeWidth={2.4} clipPath="url(#lcFond)" />
          <clipPath id="lcFond"><path d={encoche(W, H, 20, cy, 8, 11)} /></clipPath>
          <path d={encoche(335, H - 10, 15, cy - 5, 13, 16)} transform="translate(5 5)" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth={1} />
        </svg>
        </>}

        {/* contenu du ticket */}
        <div className="absolute flex flex-col" style={{ left: X, top: TOP, width: W, height: H }}>
          <div className="relative h-[54px] shrink-0">
            <LogoLC className="absolute top-[12px] h-[32px] w-[57.33px] max-w-none" style={{ left: P }} />
            <div className={`${sf} absolute top-[13.5px] text-right`} style={{ right: P }}>
              <p className="text-[12px] font-bold leading-[14px] text-white">{course.code} · {course.nom}</p>
              <p className="mt-[2px] text-[11px] font-medium leading-[13px] text-white/75">{course.hippodrome}</p>
            </div>
          </div>
          <Filet m={P} />
          <div className={`${sf} relative h-[28px] shrink-0 text-[10px] font-bold uppercase leading-[12px] tracking-[0.08em] text-white/80`}>
            <p className="absolute top-[8px]" style={{ left: P }}>N°</p>
            <p className="absolute top-[8px]" style={{ left: simple ? 94 : 82 }}>Cheval · jockey · entr.</p>
            <p className="absolute top-[8px] w-[72px] text-center" style={{ left: W - P - 72 }}>Cote</p>
          </div>
          <Filet m={P} />
          <div className="flex shrink-0 flex-col" style={{ opacity: sortie }}>
            {chevaux.map((p, i) => <div key={v + '-' + p.num}>{i > 0 && <Filet m={P} />}<Ligne p={p} haute={haute} i={i} simple={simple} /></div>)}
          </div>
          {haute && <>
            <Filet m={P} />
            <p className={`${sf} h-[34px] shrink-0 pt-[8px] text-[11px] font-medium leading-[14px] text-white`} style={{ paddingLeft: P }}>Musique : 5 dernières courses (1p = 1er, 2p = 2e…)</p>
          </>}
          <div className="relative h-[20px] shrink-0">
            <svg className="absolute top-[9px]" style={{ left: simple ? 18 : 12 }} width={W - (simple ? 36 : 24)} height="2"><line x1="0" y1="1" x2={W - (simple ? 36 : 24)} y2="1" stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeDasharray="6 6" /></svg>
          </div>
          <div className={`${sf} relative h-[55px] shrink-0`}>
            <div className="absolute top-[8px]" style={{ left: P }}>
              <p className="text-[11px] font-medium leading-[13px] text-white/80">Départ dans</p>
              <p className={`${betclic} mt-px text-[16px]`} style={{ color: simple ? '#ffcc00' : '#fff' }}>{chrono}</p>
            </div>
            <div className="absolute top-[8px] w-[75px] text-center" style={{ left: simple ? 115.5 : 107.5 }}>
              <p className="text-[11px] font-medium leading-[13px] text-white/80">Combinaisons</p>
              <p className={`${betclic} mt-px text-[16px] text-white`}>{nbCombinaisons(pari.type, n)}</p>
            </div>
            <div className="absolute top-[8px] text-right" style={{ right: P }}>
              <p className="text-[11px] font-medium leading-[13px] text-white/80">Rapport probable (1 €)</p>
              <p className={`${betclic} mt-px text-[16px] text-white`}>{rapportTxt}</p>
            </div>
          </div>
        </div>
      </div>

      </>}
      </Entree.Provider>

      {/* relance : reflet holographique qui balaie la sélection une fois + message */}
      {rel && r < .6 && <div className="pointer-events-none absolute overflow-hidden" style={{ left: zone.left, top: zone.top, width: zone.width, height: zone.height, borderRadius: zone.r }}>
        <div className="absolute inset-y-0" style={{ left: 0, width: zone.width * 2, transform: `translateX(${-zone.width * 1.6 + zone.width * 2.2 * clamp((r - .04) / .45)}px)`, background: 'linear-gradient(115deg, rgba(255,255,255,0) 38%, rgba(214,226,255,.25) 45%, rgba(255,255,255,.6) 50%, rgba(220,200,255,.25) 55%, rgba(255,255,255,0) 62%)' }} />
      </div>}

      {/* boutons côte à côte (Figma 359:73606, choix du 16 déc. — la propal empilée 432:21072 n'est pas retenue) :
          ButtonSecondary ALT blanc « Rejouer » + icône refresh, ButtonPrimary rouge « Ajouter la sélection » */}
      <button type="button" onClick={onRelance} disabled={!actifs}
        className="absolute left-[16px] top-[754px] flex h-[44px] w-[128px] cursor-pointer items-center justify-center gap-[4px] rounded-[8px] bg-white transition-[transform,opacity] duration-200 active:scale-[0.97]" style={{ opacity: actifs ? 1 : .45 }}>
        <img alt="" src={R + 'relancer.png'} className="block size-[20px] max-w-none" />
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-black`}>Rejouer</p>
      </button>
      <button type="button" onClick={onAjouter} disabled={!actifs}
        className="absolute left-[152px] top-[754px] flex h-[44px] w-[225px] cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] transition-[transform,filter,opacity] duration-200 active:scale-[0.98] active:brightness-90" style={{ opacity: actifs ? 1 : .45 }}>
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-white`}>{cta}</p>
      </button>

      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      {intro && <div className="lc-dissipe pointer-events-none absolute inset-0" style={{ background: teinte(VOILE, da) }} />}
      <StatusLegal />
      {npCheval && np?.sheet && !rel && <SheetNonPartant cheval={npCheval} onFermer={() => onFermerNP?.()} onRelancer={() => onRelancerNP?.()} />}
    </div>
  )
}

/** Présentation « Liste » (29:21908) : cartes verre. Récap et « Pourquoi » retirés le 10 déc. (gardés en composants Figma).
 *  La liste défile entre le titre et les boutons (cas max 7 chevaux, Figma 238:48819 / 238:49206) :
 *  fondu en bas tant qu'il reste des chevaux à voir, il disparaît en fin de liste. */
type Anim = { sortie: number; lien: number; v: number }
const BAS_LISTE = 746   // bas de la zone qui défile (au-dessus des boutons)
const HAUT_LISTE = 85   // la liste remonte jusque sous le bandeau légal : les cartes passent sous le titre et le timer
const ZONE_FLOU = 127   // hauteur du flou progressif sous le bandeau (jusqu'au-dessus des cartes au repos)
/** Flou progressif façon Apple Music : couches de backdrop-filter de plus en plus fortes vers le haut,
 *  chacune masquée en dégradé, + léger voile de la couleur du fond. Apparaît avec le défilement. */
function FlouHaut({ force }: { force: number }) {
  if (useDA() === 'noir-or') return <EnTetePattern force={force} />
  const couches = [[4, 100], [8, 94], [16, 87], [28, 80], [40, 72]] // [blur px, % de la zone couverte] : fort sous tout l'en-tête, transition juste au-dessus des cartes
  return (
    <div className="pointer-events-none absolute left-0 z-[5] w-[393px]" style={{ top: HAUT_LISTE, height: ZONE_FLOU, opacity: force }}>
      {couches.map(([px, pc]) => {
        const m = `linear-gradient(180deg, #000 0, #000 ${pc - 12}%, transparent ${pc}%)`
        return <div key={px} className="absolute inset-0" style={{ backdropFilter: `blur(${px}px)`, WebkitBackdropFilter: `blur(${px}px)`, maskImage: m, WebkitMaskImage: m }} />
      })}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(97,86,210,.85), rgba(97,86,210,.7) 60%, rgba(97,86,210,0))' }} />
    </div>
  )
}
/** v4 « noir nuit & or » — « En-tête · fond pattern (fondu bas) » (Figma 367:20607) : au défilement, les cartes
 *  passent sous une copie du fond lui-même (pattern or visible, même cadrage que l'écran), opaque jusqu'à 80 %
 *  de sa hauteur puis fondue vers le bas. Un léger flou en dessous adoucit la transition. */
const ZONE_PATTERN = 140
function EnTetePattern({ force }: { force: number }) {
  const m = 'linear-gradient(180deg, #000 0, #000 80%, transparent 100%)'
  return (
    <div className="pointer-events-none absolute left-0 z-[5] w-[393px]" style={{ top: HAUT_LISTE, height: ZONE_PATTERN, opacity: force }}>
      <div className="absolute inset-0" style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', maskImage: m, WebkitMaskImage: m }} />
      <div className="absolute inset-0" style={{ background: `#050512 url(/figma/fond-v4/fond-noir-or@2x.jpg) 0 ${-HAUT_LISTE}px / 393px 852px no-repeat`, maskImage: m, WebkitMaskImage: m }} />
    </div>
  )
}
function Liste({ chevaux, haute, sortie, v, npNum = null }: { chevaux: Partant[]; haute: boolean; combis: number; rapport: string; chrono: string; npNum?: number | null } & Anim) {
  const gap = haute ? 8 : 6
  const ref = useRef<HTMLDivElement>(null)
  // haut : flou progressif sous l'en-tête (Apple Music) ; bas : fondu progressif au-dessus des boutons
  const [etat, setEtat] = useState({ haut: 0, bas: 0 })
  const maj = () => { const el = ref.current; if (el) setEtat({ haut: Math.min(1, el.scrollTop / 32), bas: Math.min(104, el.scrollHeight - el.scrollTop - el.clientHeight) }) }
  useEffect(() => { ref.current?.scrollTo({ top: 0 }); maj() }, [chevaux.length, v])
  // v4-7 : à l'annonce d'un non-partant, sa carte est amenée en 3e position visible, au-dessus de la bottom sheet (Figma 389:21817)
  useEffect(() => {
    const k = chevaux.findIndex(p => p.num === npNum)
    if (k > 2) ref.current?.scrollTo({ top: (k - 2) * (H_CARTE(haute) + gap), behavior: new URLSearchParams(location.search).has('capture') ? 'instant' : 'smooth' })
  }, [npNum])
  const b = etat.bas
  // les cartes s'estompent aussi sous l'en-tête (lisibilité garantie du titre et du timer, même si le flou est mal rendu)
  const masque = `linear-gradient(180deg, rgba(0,0,0,.08) 0, rgba(0,0,0,.08) 64px, rgba(0,0,0,.45) 104px, #000 ${TOP - HAUT_LISTE}px, #000 calc(100% - ${b}px), rgba(0,0,0,.78) calc(100% - ${b * .8}px), rgba(0,0,0,.4) calc(100% - ${b * .55}px), rgba(0,0,0,.12) calc(100% - ${b * .3}px), rgba(0,0,0,0) calc(100% - ${b * .15}px))`
  return <>
    <div ref={ref} onScroll={maj} className="no-scrollbar absolute left-0 w-[393px] overflow-y-auto overscroll-contain"
      style={{ top: HAUT_LISTE, height: BAS_LISTE - HAUT_LISTE, WebkitMaskImage: masque, maskImage: masque }}>
      <div className="flex flex-col items-start px-[16px]" style={{ gap, opacity: sortie, paddingTop: TOP - HAUT_LISTE, paddingBottom: npNum ? 200 : 24 /* v4-7 : place pour amener le non-partant au-dessus de la sheet */ }}>
        {chevaux.map((p, i) => <Carte key={v + '-' + p.num} p={p} haute={haute} i={i} np={p.num === npNum} />)}
      </div>
    </div>
    <FlouHaut force={etat.haut} />
  </>
}

/** Tuile verre (47:22534) : n° dans le coin, casaque sur halo, nom, jockey, entraîneur, musique, cote pleine largeur.
 *  Version compacte (3 colonnes, au-delà de 4 chevaux) : sans entraîneur ni musique. */
function Tuile({ p, haute, i, w }: { p: Partant; haute: boolean; i: number; w: number }) {
  const { base, pas } = useContext(Entree)
  return (
    <div className="lc-in lc-verre relative flex shrink-0 flex-col items-center gap-[8px] rounded-[16px] p-[12px]" style={{ width: w, height: haute ? 214 : 168, ...entree(i, base - .15, pas + .01) }}>
      <div className="lc-verre lc-verre-fin absolute left-0 top-0 flex h-[38px] w-[40px] items-center justify-center rounded-br-[14.5px] rounded-tl-[16px]">
        <img alt={String(p.num)} src={`${R}num-${p.num}.png`} className="block h-[38px] w-[40px] max-w-none" />
      </div>
      <div className="relative mt-px h-[48px] w-full shrink-0">
        <div className="absolute left-1/2 top-0 size-[48px] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,.3), rgba(255,255,255,0))' }} />
        <img alt="" src={casaque(p)} className="absolute left-1/2 top-[4px] block h-[41px] w-[36px] max-w-none -translate-x-1/2" />
      </div>
      <div className="flex w-full flex-col items-center gap-[4px]">
        <p className={`${betclic} w-full truncate text-center leading-[20px] text-white`} style={{ fontSize: haute ? 17 : 15 }}>{p.nom}</p>
        <div className={`${sf} flex h-[14px] items-center justify-center gap-[4px] whitespace-nowrap text-[12px] leading-[14px]`}>
          <img alt="" src={R + 'jockey.png'} className="block size-[12px] max-w-none" />
          <span className="font-bold text-white">{p.jockey}</span>
        </div>
        {haute && <p className={`${sf} flex items-center gap-[4px] text-[12px] font-medium leading-[14px] text-white/80`}><img alt="Entraîneur" src="/figma/fond-v4/jumelles.svg" className="block size-[12px] max-w-none" />{p.entr}</p>}
      </div>
      {haute && <div className="flex gap-[3px]">{p.musique.map((m, j) => <Tag key={j} v={m} />)}</div>}
      <div className="lc-in mt-auto flex h-[40px] w-full shrink-0 flex-col items-center justify-center rounded-[8px] border border-solid border-[rgba(117,132,158,0.1)] bg-[#ffcc00] shadow-[0px_1px_2px_0px_rgba(5,5,18,0.1)]" style={{ animationDelay: 'calc(var(--d, 0s) + .18s)' }}>
        <p className={`${sf} text-[10px] font-medium leading-[12px] text-[#050512]`}>Cote</p>
        <p className={`${sf} text-[18px] font-black italic leading-[20px] text-[#050512]`}>{cote(p.cote)}</p>
      </div>
    </div>
  )
}

/** Présentation « Tuiles 2×2 » (47:22534) ; 3 colonnes au-delà de 4 chevaux. */
function Tuiles({ chevaux, haute, sortie, v }: { chevaux: Partant[]; haute: boolean; combis: number; rapport: string; chrono: string } & Anim) {
  const cols = haute ? 2 : 3, gx = haute ? 9 : 8, gy = haute ? 9 : 8
  const w = (361 - gx * (cols - 1)) / cols
  const rangs = Math.ceil(chevaux.length / cols)
  return <>
    <div className="absolute left-[16px] flex w-[361px] flex-wrap justify-center" style={{ top: TOP, columnGap: gx, rowGap: gy, opacity: sortie }}>
      {chevaux.map((p, i) => <Tuile key={v + '-' + p.num} p={p} haute={haute} i={i} w={w} />)}
    </div>
  </>
}
