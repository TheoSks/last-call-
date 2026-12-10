import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import FondXP from '../components/FondXP'
import StatusLegal from '../components/StatusLegal'
import { INK, titleStyle } from '../components/chrono'
import { betInfo, type Pari } from '../pari'
import { nbCombinaisons, rapport, type Partant } from '../partants'

/** « Choisis ta mise » — propal 3 du board Figma (198:40238), logique Goal Booster adaptée au turf :
 *  la mise se choisit par combinaison (montant en grand qu'on fait glisser + 4 montants rapides),
 *  la mise totale et les gains possibles (fourchette du rapport probable × mise) suivent.
 *  « Autre » (5e élément, contour pointillé) ouvre le clavier du DS sans la ligne de montants (Figma 6b · 199:39979) :
 *  l'écran remonte, le montant tapé remplace le carrousel, un montant rapide referme le clavier.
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
function Num({ n, nb }: { n: number; nb: number }) {
  const k = nb >= 7 ? .68 : nb > 4 ? .8 : 1 // 5-6 chevaux : tuiles réduites ; 7 (cas max) : encore un cran
  return (
    <div className="lc-verre lc-verre-fin relative flex shrink-0 items-center justify-center overflow-hidden"
      style={{ width: 32 * k, height: 31 * k, borderRadius: `${12.8 * k}px 0 ${11.6 * k}px 0` }}>
      <img alt={String(n)} src={`${R}num-${n}.png`} className="block max-w-none" style={{ width: 30 * k, height: 28.5 * k }} />
    </div>
  )
}

/** Clavier custom du DS (62:23862) sans la ligne « stakes » : 3 × 4 touches 130×44, fond #eff0f1, SF Pro Display Bold 22. */
const ENCRE = '#050512'
const EFFACER = 'M9.998 16.854C7.771 16.645 5.498 14.989 3.814 13.558L3.675 13.44C2.354 12.319 1 11.17 1 10S2.354 7.682 3.675 6.56L3.814 6.442C5.498 5.011 7.771 3.355 9.998 3.146 10.903 3.061 11.823 3 12.757 3 13.453 3 14.059 3.034 14.624 3.086 16.851 3.293 18.654 5.122 18.857 7.288 18.941 8.177 19 9.082 19 10S18.941 11.823 18.857 12.712C18.654 14.878 16.851 16.707 14.624 16.914 14.059 16.966 13.453 17 12.757 17 11.823 17 10.903 16.939 9.998 16.854ZM8.431 6.725C8.74 6.425 9.24 6.425 9.549 6.725L11.8 8.913 14.051 6.725C14.36 6.425 14.86 6.425 15.169 6.725 15.477 7.025 15.477 7.512 15.169 7.812L12.918 10 15.169 12.188C15.477 12.489 15.477 12.975 15.169 13.275 14.86 13.575 14.36 13.575 14.051 13.275L11.8 11.087 9.549 13.275C9.24 13.575 8.74 13.575 8.431 13.275 8.123 12.975 8.123 12.489 8.431 12.188L10.682 10 8.431 7.812C8.123 7.512 8.123 7.025 8.431 6.725Z'
function Clavier({ ouvert, onTouche }: { ouvert: boolean; onTouche: (k: string) => void }) {
  const lignes = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], [',', '0', '⌫']]
  return (
    <div className="absolute left-0 top-[639px] z-20 h-[213px] w-[393px] bg-[#eff0f1] transition-transform duration-[320ms] ease-[cubic-bezier(.32,.72,0,1)]"
      style={{ transform: ouvert ? 'none' : 'translateY(100%)' }} aria-hidden={!ouvert}>
      {lignes.map((l, i) => l.map((k, j) => {
        const fond = i < 3 || k === '0'
        return (
          <button key={k} type="button" tabIndex={ouvert ? 0 : -1} onClick={() => onTouche(k)} aria-label={k === '⌫' ? 'Effacer' : k === ',' ? 'Virgule' : k}
            className={`absolute flex h-[44px] w-[130px] cursor-pointer items-center justify-center ${fond ? 'bg-white active:bg-[#d4d6db]' : 'active:bg-[#dcdee2]'}`}
            style={{ left: [1, 132, 262][j], top: i * 45 }}>
            {k === '⌫'
              ? <svg width="20" height="20" viewBox="0 0 20 20"><path d={EFFACER} fill={ENCRE} fillRule="evenodd" /></svg>
              : <span className="font-['SF_Pro_Display',-apple-system,system-ui,sans-serif] text-[22px] font-bold leading-[28px]" style={{ color: ENCRE }}>{k}</span>}
          </button>
        )
      }))}
      <div className="absolute left-[130px] top-[200px] h-[5px] w-[134px] rounded-[100px]" style={{ background: ENCRE }} />
    </div>
  )
}

export default function Mise({ pari, chevaux, mise, setMise, onClose, onValider }: {
  pari: Pari; chevaux: Partant[]; mise: number; setMise: (n: number) => void; onClose: () => void; onValider: () => void
}) {
  const t = betInfo(pari.type)
  const combis = nbCombinaisons(pari.type, chevaux.length)
  const total = Math.round(mise * combis * 100) / 100
  const r = rapport(pari.type, chevaux)
  const [freerace, setFreerace] = useState(false)

  // « Autre » : saisie au clavier (virgule, 2 décimales max, 4 chiffres avant la virgule)
  const [clavier, setClavier] = useState(false)
  const [saisie, setSaisie] = useState('')
  const ouvrir = () => { setSaisie(String(mise).replace('.', ',')); setClavier(true) }
  const toucher = (k: string) => {
    let s = saisie
    if (k === '⌫') s = s.slice(0, -1)
    else if (k === ',') { if (!s.includes(',')) s = (s || '0') + ',' }
    else {
      const [ent, dec] = s.split(',')
      if (dec !== undefined ? dec.length < 2 : ent.length < 4) s = s === '0' ? k : s + k
    }
    setSaisie(s)
    setMise(Number((s || '0').replace(',', '.')))
  }
  const rapide = (v: number) => { setMise(v); setClavier(false) }
  // positions ISO Figma : écran 6 (198:40238) / écran 6b clavier ouvert (199:39979)
  const Y = clavier ? { montant: 286, par: 404, chips: 428, totaux: 482, cta: 583 } : { montant: 300, par: 432, chips: 468, totaux: 532, cta: 754 }
  const glisse = 'top 320ms cubic-bezier(.32,.72,0,1)'

  // carrousel : les montants sont posés bout à bout selon leur largeur réelle + un écart constant
  const [police, setPolice] = useState(0) // re-mesure une fois la police Betclic chargée
  useEffect(() => { document.fonts?.load(POLICE).then(() => setPolice(1)) }, [])
  // un montant tapé au clavier prend sa place parmi les paliers du carrousel
  const paliers = useMemo(() => [...new Set([...PALIERS, mise])].filter(v => v > 0).sort((a, b) => a - b), [mise])
  const larg = useMemo(() => paliers.map(v => largeur(eur(v))), [police, paliers])
  const centres = useMemo(() => larg.reduce<number[]>((c, w, j) => [...c, j ? c[j - 1] + larg[j - 1] / 2 + ECART + w / 2 : 0], []), [larg])
  const idx = Math.max(0, paliers.indexOf(mise))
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
      j = Math.min(paliers.length - 1, Math.max(0, j))
    }
    setDrag(null); if (paliers[j] !== mise) setMise(paliers[j])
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
          <p className={`${sf} whitespace-nowrap text-[12px] font-medium leading-[14px] text-white/80`}>{chevaux.length >= 7 ? '' : 'Sélection IA · '}{combis} {combis > 1 ? 'combinaisons' : 'combinaison'}</p>
        </div>
        <div className="flex shrink-0" style={{ gap: chevaux.length >= 7 ? 2 : chevaux.length > 4 ? 4 : 6 }}>{chevaux.map(p => <Num key={p.num} n={p.num} nb={chevaux.length} />)}</div>
      </div>

      {/* montant en grand, à glisser */}
      {clavier && (
        <div className="absolute left-0 flex h-[116px] w-[393px] select-none items-center justify-center" style={{ top: Y.montant }} aria-live="polite">
          <p className={`${betclic} whitespace-nowrap text-[92px] leading-[106px]`} style={grand(4)}>{(saisie || '0') + ' €'}</p>
          <span className="lc-curseur ml-[6px] h-[74px] w-[4px] rounded-[2px] bg-[#8fb3ff]" />
        </div>
      )}
      <div className="absolute left-0 h-[130px] w-[393px] cursor-grab touch-none select-none overflow-hidden active:cursor-grabbing"
        style={{ top: Y.montant, opacity: clavier ? 0 : 1, pointerEvents: clavier ? 'none' : undefined, transition: `${glisse}, opacity 200ms` }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="slider" aria-label="Mise par combinaison" aria-valuetext={eur(mise)}>
        {paliers.map((v, j) => {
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
      <p style={{ top: Y.par, transition: glisse }} className={`${sf} absolute left-0 w-[393px] text-center text-[14px] font-bold leading-[17px] text-white/90`}>par combinaison</p>

      {/* 4 montants rapides + « Autre » */}
      <div className="absolute left-[16.5px] flex gap-[6px]" style={{ top: Y.chips, transition: glisse }}>
        {RAPIDES.map(v => {
          const on = !clavier && v === mise
          return (
            <button key={v} type="button" onClick={() => rapide(v)} aria-pressed={on}
              className={`flex h-[44px] w-[61px] cursor-pointer items-center justify-center rounded-[22px] transition-transform duration-150 active:scale-[0.95] ${on ? 'bg-white shadow-[0px_2px_6px_0px_rgba(26,11,61,0.25)]' : 'border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(0,0,0,0.3)]'}`}>
              <p className={`${betclic} whitespace-nowrap text-[17px]`} style={{ color: on ? '#000' : '#fff' }}>{eur(v)}</p>
            </button>
          )
        })}
        <button type="button" onClick={clavier ? () => setClavier(false) : ouvrir} aria-label="Autre montant" aria-pressed={clavier}
          className={`flex h-[44px] w-[92px] cursor-pointer items-center justify-center rounded-[22px] transition-transform duration-150 active:scale-[0.95] ${clavier ? 'bg-white shadow-[0px_2px_6px_0px_rgba(26,11,61,0.25)]' : 'bg-[rgba(0,0,0,0.3)]'}`}
          style={clavier ? undefined : { border: '1.5px dashed rgba(255,255,255,.7)' }}>
          <p className={`${betclic} whitespace-nowrap text-[17px]`} style={{ color: clavier ? '#000' : '#fff' }}>Autre</p>
        </button>
      </div>

      {/* mise totale · gains possibles */}
      <div className="absolute left-[16.5px] flex w-[360px]" style={{ top: Y.totaux, paddingLeft: clavier ? 0 : 10, transition: `${glisse}, padding 320ms` }}>
        {[['Mise totale', eur(total)], ['Gains possibles', gains(r, mise)]].map(([l, v], i) => (
          <div key={l} className="flex flex-col items-center gap-[2px] transition-[width] duration-[320ms]" style={{ width: clavier ? [130, 230][i] : 170 }}>
            <p className={`${sf} whitespace-nowrap text-[13px] font-bold leading-[16px] text-white/85`}>{l}</p>
            <p key={v} className={`${betclic} ${clavier ? '' : 'lc-pop'} whitespace-nowrap transition-[font-size] duration-[320ms] ${clavier ? 'text-[22px] leading-[26px]' : 'text-[28px] leading-[32px]'}`} style={titleStyle(2)}>{v}</p>
          </div>
        ))}
      </div>

      {/* Freerace */}
      <div style={{ opacity: clavier ? 0 : 1, pointerEvents: clavier ? 'none' : undefined, transition: 'opacity 200ms' }} className="absolute left-[16px] top-[676px] flex h-[43px] w-[361px] items-center rounded-[12px] bg-[rgba(42,10,107,0.3)] pl-[8px] pr-[10px]">
        <img alt="" src="/figma/mise/freerace.png" className="block size-[24px] max-w-none" />
        <p className={`${sf} ml-[10px] flex-1 whitespace-nowrap text-[13px] font-medium leading-[16px] text-white`}>Jouer avec mon Freerace (10 €)</p>
        <button type="button" role="switch" aria-checked={freerace} onClick={() => setFreerace(f => !f)} aria-label="Jouer avec mon Freerace"
          className="relative h-[31px] w-[51px] cursor-pointer rounded-[16px] transition-colors duration-200" style={{ background: freerace ? '#34c759' : '#6a7488' }}>
          <span className="absolute top-[2px] size-[27px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,.15)] transition-[left] duration-200" style={{ left: freerace ? 22 : 2 }} />
        </button>
      </div>

      <button type="button" onClick={() => { if (mise > 0) { setClavier(false); onValider() } }} disabled={mise <= 0}
        style={{ top: Y.cta, transition: glisse, opacity: mise > 0 ? 1 : .5 }}
        className="absolute left-[16px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-white`} style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
          Valider · {eur(total)}
        </p>
      </button>

      <Clavier ouvert={clavier} onTouche={toucher} />
      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]" style={{ opacity: clavier ? 0 : 1 }}>
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      <StatusLegal />
    </div>
  )
}
