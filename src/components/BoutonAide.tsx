import { useEffect, useRef, useState } from 'react'

/** Bouton « ? » des écrans Last Call + modale « Comment ça marche ? » (v4-6, Figma 387:20755 / modale DS 387:20897).
 *  Texte provisoire, en attente du texte d'Alexis.
 *  En capture, `?aide` dans l'URL ouvre la modale d'office. */
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const betclic = "font-['Betclic'] font-extrabold italic"

const ETAPES = [
  'Choisis ton type de pari et le nombre de chevaux.',
  "Découvre ta sélection d'expert. Elle ne te plaît pas ? Relance une autre sélection.",
  'Choisis ta mise et valide ton pari avant le départ de la course.',
]

const CSS = `
@keyframes lc-voile-in { from { opacity: 0 } to { opacity: 1 } }
@keyframes lc-modale-in { from { opacity: 0; transform: translateY(-50%) scale(.94) } to { opacity: 1; transform: translateY(-50%) scale(1) } }
.lc-voile { animation: lc-voile-in .2s ease-out both }
.lc-modale { animation: lc-modale-in .24s cubic-bezier(.2,.9,.3,1.15) both }
@media (prefers-reduced-motion: reduce) { .lc-voile, .lc-modale { animation: none } }
`

export default function BoutonAide({ top = 89 }: { top?: number }) {
  const [ouvert, setOuvert] = useState(() => new URLSearchParams(location.search).has('aide'))
  const ok = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!ouvert) return
    ok.current?.focus({ preventScroll: true })
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') setOuvert(false) }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [ouvert])

  return (
    <>
      <button type="button" aria-label="Comment ça marche ?" aria-haspopup="dialog" onClick={() => setOuvert(true)}
        style={{ top }}
        className="absolute left-[341px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)]">
        <p className={`${sf} whitespace-nowrap text-[17px] font-bold leading-[normal] text-white`}>?</p>
      </button>

      {ouvert && (
        <div className="absolute left-0 top-0 z-50 h-[852px] w-[393px]">
          <style>{CSS}</style>
          <div className="lc-voile absolute inset-0 bg-[rgba(5,5,18,0.6)]" onClick={() => setOuvert(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="lc-aide-titre"
            className="lc-modale absolute left-[25px] top-1/2 flex w-[343px] flex-col rounded-[16px] bg-white p-[16px]"
            style={{ transform: 'translateY(-50%)' }}>
            <h2 id="lc-aide-titre" className={`${betclic} pb-[8px] text-center text-[22px] leading-[24px] text-[#050512]`}>Comment ça marche ?</h2>
            <div className={`${sf} text-[14px] font-medium leading-[20px] text-[#555b69]`}>
              {ETAPES.map((t, i) => <p key={i}>{i + 1}. {t}</p>)}
              <p className="mt-[20px]">Aucun pari n'est placé tant que tu ne l'as pas validé.</p>
            </div>
            <button ref={ok} type="button" onClick={() => setOuvert(false)}
              className={`${sf} mt-[20px] flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#d2161e] text-[16px] font-bold leading-[20px] text-white transition-transform duration-100 active:scale-[0.98]`}>
              J'ai compris
            </button>
          </div>
        </div>
      )}
    </>
  )
}
