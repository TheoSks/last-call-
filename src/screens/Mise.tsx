import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import FondXP from '../components/FondXP'
import StatusLegal from '../components/StatusLegal'
import { INK, titleStyle } from '../components/chrono'
import { betInfo, type Pari } from '../pari'
import { nbCombinaisons, rapport, type Partant } from '../partants'

/** « Choisis ta mise » — propal 3 du board Figma (198:40238), logique Goal Booster adaptée au turf :
 *  la mise se choisit par combinaison (montant en grand qu'on fait glisser + 4 montants rapides),
 *  la mise totale et les gains possibles (fourchette du rapport probable × mise) suivent.
 *  « Autre » (5e élément, contour pointillé) ouvrira le clavier — étape suivante.
 *  Montants 1 / 2 / 3 / 10 € : valeurs provisoires, à caler sur les mises habituelles des joueurs turf. */
const C = '/figma/config/'
const R = '/figma/revelation/'
const betclic = "font-['Betclic'] font-extrabold italic leading-[normal]"
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'

export const RAPIDES = [1, 2, 3, 10]
/** Paliers du montant glissé (le montant actif est au centre, le suivant dépasse à droite). */
const PALIERS = [1, 2, 3, 5, 10, 20, 50, 100]
const ECART = 44 // espace constant entre les bords de deux montants (évite qu'ils se collent quand ils grandissent)
const POLICE = "italic 800 104px Betclic"
let ctx: CanvasRenderingContext2D | null = null
/** Largeur réelle du montant (contour 8 px compris) — mesurée dans la police Betclic. */
function largeur(txt: string) {
  ctx ??= document.createElement('canvas').getContext('2d')
  if (!ctx) return txt.length * 60
  ctx.font = POLICE
  return ctx.measureText(txt).width + 16
}

/** Montant en euros, séparateur de milliers « 10 500 € ». */
export const eur = (x: number) =>
  x.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 }).replace(/\u202f|\u00a0/g, ' ') + ' €'
/** Gains possibles = fourchette du rapport probable (pour 1 €) × mise par combinaison. */
export function gains(r: string, mise: number) {
  const n = (s: string) => Number(s.replace(/\s/g, '').replace(',', '.'))
  const m = r.match(/([\d\s,]+)\s*à\s*([\d\s,]+)/)
  if (!m) { const one = r.match(/([\d\s,]+)/); return one ? eur(Math.round(n(one[1]) * mise * 100) / 100) : r }
  const a = Math.round(n(m[1]) * mise * 100) / 100, b = Math.round(n(m[2]) * mise * 100) / 100
  return `${eur(a).replace(' €', '')} à ${eur(b)}`
}

const grand = (taille: number): CSSProperties => ({ color: '#fff', WebkitTextStroke: `${taille * 2}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${taille + 1}px 0 ${INK}` })

/** Tuile n° du rappel — ISO Figma 199:39947 : verre 32×31, blanc 20 %, contour dégradé, coins 12,8 / 0 / 11,6 / 0,
 *  chiffre Betclic Condensed 20 px blanc, contour encre 0,7 px, ombre portée violette — centré dans la tuile. */
function Num({ n, petit }: { n: number; petit: boolean }) {
  const k = petit ? .8 : 1 // 5-6 chevaux : tuiles un peu réduites pour laisser la place au libellé
  return (
    <div className="lc-verre lc-verre-fin relative flex shrink-0 items-center justify-center overflow-hidden"
      style={{ width: 32 * k, height: 31 * k, borderRadius: `${12.8 * k}px 0 ${11.6 * k}px 0` }}>
      <img alt={String(n)} src={`${R}num-${n}.png`} className="block max-w-none" style={{ width: 30 * k, height: 28.5 * k }} />
    </div>
  )
}

export default function Mise({ pari, chevaux, mise, setMise, onClose, onValider, onAutre }: {
  pari: Pari; chevaux: Partant[]; mise: number; setMise: (n: number) => void; onClose: () => void; onValider: () => void; onAutre?: () => void
}) {
  const t = betInfo(pari.type)
  const combis = nbCombinaisons(pari.type, chevaux.length)
  const total = Math.round(mise * combis * 100) / 100
  const r = rapport(pari.type, chevaux)
  const [freerace, setFreerace] = useState(false)

  // carrousel : les montants sont posés bout à bout selon leur largeur réelle + un écart constant
  const [police, setPolice] = useState(0) // re-mesure une fois la police Betclic chargée
  useEffect(() => { document.fonts?.load(POLICE).then(() => setPolice(1)) }, [])
  const larg = useMemo(() => PALIERS.map(v => largeur(eur(v))), [police])
  const centres = useMemo(() => larg.reduce<number[]>((c, w, j) => [...c, j ? c[j - 1] + larg[j - 1] / 2 + ECART + w / 2 : 0], []), [larg])
  const idx = Math.max(0, PALIERS.indexOf(mise))
  const [drag, setDrag] = useState<number | null>(null) // décalage en px pendant le glisser
  const x0 = useRef(0)
  const down = (e: PointerEvent) => { x0.current = e.clientX; setDrag(0); (e.target as Element).setPointerCapture?.(e.pointerId) }
  const move = (e: PointerEvent) => { if (drag !== null) setDrag(e.clientX - x0.current) }
  const up = () => {
    if (drag === null) return
    let j = idx
    if (Math.abs(drag) > 40) { // palier le plus proche du centre, au moins un cran dans le sens du geste
      const cible = centres[idx] - drag
      j = centres.reduce((b, c, i) => (Math.abs(c - cible) < Math.abs(centres[b] - cible) ? i : b), 0)
      if (j === idx) j = idx - Math.sign(drag)
      j = Math.min(PALIERS.length - 1, Math.max(0, j))
    }
    setDrag(null); if (PALIERS[j] !== mise) setMise(PALIERS[j])
  }
  const decal = 196.5 - centres[idx] + (drag ?? 0) // position de la bande

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062519]" data-node-id="198:40238">
      <FondXP />

      <button type="button" onClick={onClose} aria-label="Fermer"
        className="absolute left-[16px] top-[89px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)] active:bg-[rgba(255,255,255,0.22)]">
        <img alt="" src={C + 'd00aeb26dd525989ab5a6afffa3c07c96ddea90f.svg'} className="block size-[20px] max-w-none" />
      </button>
      <button type="button" aria-label="Comment jouer"
        className="absolute left-[341px] top-[89px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)]">
        <p className={`${sf} whitespace-nowrap text-[17px] font-bold leading-[normal] text-white`}>?</p>
      </button>

      {/* titre */}
      <p className={`${betclic} lc-in absolute left-0 top-[132px] w-[393px] text-center text-[26px] leading-[30px]`} style={titleStyle(2)}>
        Choisis ta mise<br />et valide ton pari
      </p>

      {/* rappel de la sélection IA */}
      <div className="lc-in absolute left-[16px] top-[216px] flex h-[57px] w-[361px] items-center gap-[6px] rounded-[14px] border border-solid border-[rgba(255,255,255,0.45)] bg-[rgba(255,255,255,0.16)] px-[12px]" style={{ animationDelay: '.06s' }}>
        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
          <p className={`${betclic} whitespace-nowrap text-[16px] leading-[20px] text-white`}>{t.label}</p>
          <p className={`${sf} whitespace-nowrap text-[12px] font-medium leading-[14px] text-white/80`}>Sélection IA · {combis} {combis > 1 ? 'combinaisons' : 'combinaison'}</p>
        </div>
        <div className="flex shrink-0" style={{ gap: chevaux.length > 4 ? 4 : 6 }}>{chevaux.map(p => <Num key={p.num} n={p.num} petit={chevaux.length > 4} />)}</div>
      </div>

      {/* montant en grand, à glisser */}
      <div className="absolute left-0 top-[300px] h-[130px] w-[393px] cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="slider" aria-label="Mise par combinaison" aria-valuetext={eur(mise)}>
        {PALIERS.map((v, j) => {
          const cx = centres[j] + decal
          if (Math.abs(cx - 196.5) > 600) return null
          const d = (cx - 196.5) / 230
          return (
            <p key={v} className={`${betclic} pointer-events-none absolute top-[4px] w-[400px] whitespace-nowrap text-center text-[104px] leading-[120px]`}
              style={{ left: cx - 200, opacity: 1 - Math.min(1, Math.abs(d)) * .65, transition: drag === null ? 'left 320ms cubic-bezier(.32,.72,0,1), opacity 320ms' : 'none', ...grand(4) }}>
              {eur(v)}
            </p>
          )
        })}
      </div>
      <p className={`${sf} absolute left-0 top-[432px] w-[393px] text-center text-[14px] font-bold leading-[17px] text-white/90`}>par combinaison</p>

      {/* 4 montants rapides + « Autre » */}
      <div className="absolute left-[16.5px] top-[468px] flex gap-[6px]">
        {RAPIDES.map(v => {
          const on = v === mise
          return (
            <button key={v} type="button" onClick={() => setMise(v)} aria-pressed={on}
              className={`flex h-[44px] w-[61px] cursor-pointer items-center justify-center rounded-[22px] transition-transform duration-150 active:scale-[0.95] ${on ? 'bg-white shadow-[0px_2px_6px_0px_rgba(26,11,61,0.25)]' : 'border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(0,0,0,0.3)]'}`}>
              <p className={`${betclic} whitespace-nowrap text-[17px]`} style={{ color: on ? '#000' : '#fff' }}>{eur(v)}</p>
            </button>
          )
        })}
        <button type="button" onClick={onAutre} aria-label="Autre montant"
          className="flex h-[44px] w-[92px] cursor-pointer items-center justify-center rounded-[22px] bg-[rgba(0,0,0,0.3)] transition-transform duration-150 active:scale-[0.95]"
          style={{ border: '1.5px dashed rgba(255,255,255,.7)' }}>
          <p className={`${betclic} whitespace-nowrap text-[17px] text-white`}>Autre</p>
        </button>
      </div>

      {/* mise totale · gains possibles */}
      <div className="absolute left-[26.5px] top-[532px] flex w-[340px]">
        {[['Mise totale', eur(total)], ['Gains possibles', gains(r, mise)]].map(([l, v]) => (
          <div key={l} className="flex w-[170px] flex-col items-center gap-[2px]">
            <p className={`${sf} whitespace-nowrap text-[13px] font-bold leading-[16px] text-white/85`}>{l}</p>
            <p key={v} className={`${betclic} lc-pop whitespace-nowrap text-[28px] leading-[32px]`} style={titleStyle(2)}>{v}</p>
          </div>
        ))}
      </div>

      {/* Freerace */}
      <div className="absolute left-[16px] top-[676px] flex h-[43px] w-[361px] items-center rounded-[12px] bg-[rgba(42,10,107,0.3)] pl-[8px] pr-[10px]">
        <img alt="" src="/figma/mise/freerace.png" className="block size-[24px] max-w-none" />
        <p className={`${sf} ml-[10px] flex-1 whitespace-nowrap text-[13px] font-medium leading-[16px] text-white`}>Jouer avec mon Freerace (10 €)</p>
        <button type="button" role="switch" aria-checked={freerace} onClick={() => setFreerace(f => !f)} aria-label="Jouer avec mon Freerace"
          className="relative h-[31px] w-[51px] cursor-pointer rounded-[16px] transition-colors duration-200" style={{ background: freerace ? '#34c759' : '#6a7488' }}>
          <span className="absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,.15)] transition-[left] duration-200" style={{ left: freerace ? 22 : 2 }} />
        </button>
      </div>

      <button type="button" onClick={onValider}
        className="absolute left-[16px] top-[754px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-white`} style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
          Valider · {eur(total)}
        </p>
      </button>

      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      <StatusLegal />
    </div>
  )
}
