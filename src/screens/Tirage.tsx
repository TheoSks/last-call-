import { useEffect, useRef, useState } from 'react'
import FondXP, { LogoLC, useDA, type DA } from '../components/FondXP'
import Hippodrome, { ARRIVEE } from '../components/Hippodrome'
import StatusLegal from '../components/StatusLegal'
import { titleStyle } from '../components/chrono'

/** Tirage · hippodrome (30 déc., remplace la boule de cristal) — écrans 4a → 4d de Figma Last-Call-flow (2:21064 → 2:21073) :
 *  0 → 0,2 s apparition · 0,2 → 1,1 s la course · 1,1 → 1,4 s « C'est prêt ! », les résultats sortent du voile.
 *  Le temps t est réel, en secondes ; `?t=0.8` fige l'écran à cet instant (captures). */
const DUREE = 1.4

/** Voile clair de fin de tirage, repris tel quel au début de la révélation (raccord invisible). */
export const VOILE = 'radial-gradient(circle at 196px 480px, #ffffff 0%, rgba(240,234,255,.96) 35%, rgba(214,200,255,.9) 70%, rgba(190,170,255,.85) 100%)'
/** DA v4 « noir nuit & or » : le voile violet passe en or chaud. */
const OR: [string, string][] = [['240,234,255', '255,246,224'], ['214,200,255', '255,228,170'], ['190,170,255', '240,200,110']]
export const teinte = (css: string, da: DA) => da === 'noir-or' ? OR.reduce((c, [v, o]) => c.split(v).join(o), css) : css

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const doux = (x: number) => x * x * (3 - 2 * x)

export default function Tirage({ nChevaux, onDone }: { nChevaux: number; onDone: () => void }) {
  const fige = new URLSearchParams(location.search).get('t')
  const [t, setT] = useState(fige ? Number(fige) : 0)
  const [pret, setPret] = useState(false)
  const da = useDA()
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches
  // la police des lices est chargée avant de lancer le chrono
  useEffect(() => { let la = true; document.fonts.load('700 7px "JetBrains Mono"').catch(() => {}).then(() => { if (la) setPret(true) }); return () => { la = false } }, [])
  const done = useRef(false)
  useEffect(() => {
    if (fige || !pret) return
    const t0 = performance.now()
    let raf = 0
    const tick = () => {
      const s = (performance.now() - t0) / 1000
      setT(Math.min(s, DUREE))
      if (s >= DUREE) { if (!done.current) { done.current = true; onDone() } return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pret])

  const fini = t >= ARRIVEE
  const voile = .9 * doux(clamp((t - 1.18) / (DUREE - 1.18)))

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#050512]" data-node-id="2:21064">
      <FondXP />
      {pret && <Hippodrome t={t} coureurs={nChevaux} calme={calme} />}
      <LogoLC className="absolute left-[132px] top-[137px] h-[72.6px] w-[130px] max-w-none" />
      <p role="status" className="absolute left-0 top-[769px] w-[393px] text-center font-['Betclic'] text-[22px] font-extrabold italic leading-[24px]"
        style={{ ...titleStyle(2), ...(fini && !calme && { transform: `scale(${1 + .08 * Math.sin(Math.PI * clamp((t - ARRIVEE) / .2))})` }) }}>
        {fini ? 'C’est prêt !' : 'Sélection en cours…'}
      </p>
      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      {voile > 0 && <div className="pointer-events-none absolute inset-0" style={{ opacity: voile, background: teinte(VOILE, da) }} />}
      <StatusLegal />
    </div>
  )
}
