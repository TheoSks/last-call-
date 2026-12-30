import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LogoLC } from './FondXP'
import IconePari from './IconePari'
import { type BetType } from '../pari'
import { cote, type Partant } from '../partants'
import { casaque, favori, useCourse } from '../courses'

/** Sélection · ticket H2 (retenu le 28 déc.) — Figma 760:24798 (flow mobile), template « Last Call / Sélection » 803:31391.
 *  Titre : icône du pari 22 px + « Duo gagnant » (30 déc., Figma Last-Call-flow 41:23945 ; typo/h1/bold, SF Pro Display Bold 22/28) + « 4 chevaux · 6 combinaisons »
 *  (typo/textlarge/bold 14, blanc 75 %), puis le ticket verre (r18) : course + logo, numéros joués en carrés blancs 40 px,
 *  filet, une ligne de 52 px par cheval (numéro 28 px, casaque, nom, jockey · entraîneur, cote) séparée par un filet.
 *  Le titre et le ticket défilent ensemble entre le bandeau légal et les boutons (cas max 7 chevaux, Figma 757:24732). */
const R = '/figma/revelation/'
const betclic = "font-['Betclic'] font-extrabold italic leading-[normal]"
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const DISPLAY = '"SF Pro Display", "SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif'
const NUM_INK = '#0B1026' // encre des numéros (Figma 0,043 · 0,063 · 0,149)

export const HAUT_ZONE = 85   // la zone défile sous le bandeau légal
export const BAS_ZONE = 746   // jusqu'au-dessus des boutons
const PAD_HAUT = 156 - HAUT_ZONE // titre à 156 au repos
export const TOP_TICKET = 239 // haut du ticket au repos
/** Hauteur du ticket : en-tête 116 + filet 5 + 53 par cheval + marge basse 16 (4 chevaux = 349, 7 = 508). */
export const hauteurTicket = (n: number) => 137 + 53 * n

/** v4-15 : cote favorite en dégradé rouge-orange (diamant Figma approché par une ellipse). */
const FAV: CSSProperties = { backgroundImage: 'radial-gradient(57px 48px at 52% 48%, rgba(255,34,0,.8) 8.7%, #ff7a4c 27.2%, rgba(255,34,0,.8) 43.1%, #ff2200 66.8%)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent', WebkitTextStroke: '.5px #b41700', paddingRight: 2, marginRight: -2 }

const entree = (i: number, base: number, pas: number) => ({ animationDelay: `${base + i * pas}s` } as CSSProperties)

function Ligne({ p, i, np, base, pas }: { p: Partant; i: number; np: boolean; base: number; pas: number }) {
  const fav = p.num === favori(useCourse())
  return <>
    <div className="lc-in flex h-[52px] items-center gap-[10px] pl-[32px] pr-[16px] py-[7px]" style={entree(i, base, pas)} aria-label={np ? `${p.nom}, non partant` : undefined}>
      <div className="flex size-[28px] shrink-0 items-center justify-center rounded-[8px] bg-white" style={np ? { opacity: .45 } : undefined}>
        <p className={`${betclic} text-[16px]`} style={{ color: NUM_INK }}>{p.num}</p>
      </div>
      <img alt="" src={casaque(p)} className="block h-[32px] w-[28px] shrink-0 max-w-none" style={np ? { opacity: .4 } : undefined} />
      <div className="flex min-w-0 flex-1 flex-col gap-[4px]" style={np ? { opacity: .5 } : undefined}>
        <p className={`${betclic} truncate text-[17px] leading-[20px] text-white`}>{p.nom}</p>
        {/* nom long (30 déc.) : le jockey reste entier, l'entraîneur prend la place restante et finit par « … » */}
        <div className={`${sf} flex h-[14px] min-w-0 items-center gap-[4px] whitespace-nowrap text-[12px] leading-[14px]`}>
          <img alt="" src={R + 'jockey.png'} className="block size-[12px] shrink-0 max-w-none" />
          <span className="shrink-0 font-bold text-white">{p.jockey}</span>
          <span className="shrink-0 font-medium text-white/60">·</span>
          <img alt="Entraîneur" src="/figma/fond-v4/jumelles.svg" className="block size-[12px] shrink-0 max-w-none" />
          <span className="min-w-0 truncate font-medium text-white/80">{np ? 'Non partant' : p.entr}</span>
        </div>
      </div>
      <p className={`${sf} shrink-0 text-right text-[18px] font-black italic leading-[20px] text-white`} style={np ? { opacity: .5 } : fav ? FAV : undefined}
        aria-label={fav && !np ? `${cote(p.cote)}, favori` : undefined}>{np ? '–' : cote(p.cote)}</p>
    </div>
    <div className="mx-[16px] h-px shrink-0 bg-white/10" />
  </>
}

/** Le ticket seul (verre, r18). `sortie` : opacité pendant la relance (0,35 au plus bas, Figma 5b). */
export function Ticket({ chevaux, v, sortie = 1, npNum = null, base = .25, pas = .07 }: { chevaux: Partant[]; v: number; sortie?: number; npNum?: number | null; base?: number; pas?: number }) {
  const course = useCourse()
  return (
    <div className="relative w-[361px] shrink-0 rounded-[18px] pb-[16px]"
      style={{ background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', boxShadow: 'inset 0 1.5px 2px rgba(255,255,255,.45), 0 4px 10px rgba(43,26,3,.3)' }}>
      {/* contour 1 px en dégradé blanc 85 % → 15 % */}
      <div className="pointer-events-none absolute inset-0 rounded-[18px] border border-solid border-transparent"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,.15)) border-box', WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
      <div className="relative flex flex-col" style={{ opacity: sortie }}>
        <div className="flex flex-col gap-[12px] p-[16px]">
          <div className="flex h-[32px] items-center justify-between">
            <p className={`${betclic} text-[16px] text-white`}>{course.code} · {course.hippodrome.toUpperCase()}</p>
            <LogoLC className="block h-[32px] w-[57.33px] max-w-none" />
          </div>
          <div className="flex h-[40px] items-center justify-center gap-[8px]">
            {chevaux.map((p, i) => (
              <div key={v + '-' + p.num} className="lc-in flex size-[40px] items-center justify-center rounded-[10px] bg-white" style={{ ...entree(i, base, pas), ...(p.num === npNum ? { opacity: .45 } : {}) }}>
                <p className={`${betclic} text-[22px]`} style={{ color: NUM_INK }}>{p.num}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="px-[16px] pb-[4px]"><div className="h-px bg-white/[.14]" /></div>
        {chevaux.map((p, i) => <Ligne key={v + '-' + p.num} p={p} i={i} np={p.num === npNum} base={base + .1} pas={pas} />)}
      </div>
    </div>
  )
}

/** Titre + ticket dans la zone qui défile, avec l'en-tête « fond pattern » au défilement et le fondu bas. */
export default function SelectionH2({ type, titre, sousTitre, chevaux, v, sortie, npNum, base, pas, enTete }: {
  type: BetType; titre: string; sousTitre: string; chevaux: Partant[]; v: number; sortie: number; npNum: number | null; base: number; pas: number
  /** en-tête qui apparaît au défilement (même que la Liste : fond pattern fondu) */
  enTete: (force: number) => JSX.Element
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [etat, setEtat] = useState({ haut: 0, bas: 0 })
  const maj = () => { const el = ref.current; if (el) setEtat({ haut: Math.min(1, el.scrollTop / 32), bas: Math.min(104, el.scrollHeight - el.scrollTop - el.clientHeight) }) }
  useEffect(() => { ref.current?.scrollTo({ top: 0 }); maj() }, [chevaux.length, v])
  // non-partant : au cas max, on descend pour montrer sa ligne sous la modale (Figma 765:27314, « cas max bas »)
  useEffect(() => {
    const k = chevaux.findIndex(p => p.num === npNum)
    if (k > 2) ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: new URLSearchParams(location.search).has('capture') ? 'instant' : 'smooth' })
  }, [npNum])
  const b = etat.bas
  const masque = `linear-gradient(180deg, #000 0, #000 calc(100% - ${b}px), rgba(0,0,0,.78) calc(100% - ${b * .8}px), rgba(0,0,0,.4) calc(100% - ${b * .55}px), rgba(0,0,0,.12) calc(100% - ${b * .3}px), rgba(0,0,0,0) calc(100% - ${b * .15}px))`
  return <>
    <div ref={ref} onScroll={maj} className="no-scrollbar absolute left-0 w-[393px] overflow-y-auto overscroll-contain"
      style={{ top: HAUT_ZONE, height: BAS_ZONE - HAUT_ZONE, WebkitMaskImage: masque, maskImage: masque }}>
      <div className="flex flex-col items-center gap-[30px]" style={{ paddingTop: PAD_HAUT, paddingBottom: 24 }}>
        <div className="flex flex-col items-center gap-[8px] text-center">
          <div className="flex h-[28px] items-center gap-[4px]">
            <IconePari k={type} taille={28} />
            <p className="m-0 text-[22px] font-bold leading-[28px] text-white" style={{ fontFamily: DISPLAY }}>{titre}</p>
          </div>
          <p className={`${sf} m-0 text-[14px] font-bold leading-[17px] text-white/75`}>{sousTitre}</p>
        </div>
        <Ticket chevaux={chevaux} v={v} sortie={sortie} npNum={npNum} base={base} pas={pas} />
      </div>
    </div>
    {enTete(etat.haut)}
  </>
}
