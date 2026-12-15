import { useEffect, useRef } from 'react'
import type { Partant } from '../partants'

/** Bottom sheet DS « Non-partant » (v4-7, Figma 389:21817 / sheet 389:22205) : voile, feuille blanche arrondie 40 px
 *  avec la texture rouge du DS, icône statut « negative », titre, texte et bouton « Relancer ma sélection ».
 *  Texture et icône exportées du Figma (icône sans le reste d'animation Lottie). */
const N = '/figma/non-partant/'
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const betclic = "font-['Betclic'] font-extrabold italic"

const CSS = `
@keyframes lc-np-voile { from { opacity: 0 } to { opacity: 1 } }
@keyframes lc-np-sheet { from { transform: translateY(100%) } to { transform: translateY(0) } }
.lc-np-voile { animation: lc-np-voile .25s ease-out both }
.lc-np-sheet { animation: lc-np-sheet .36s cubic-bezier(.2,.85,.25,1) both }
@media (prefers-reduced-motion: reduce) { .lc-np-voile, .lc-np-sheet { animation: none } }
`

export default function SheetNonPartant({ cheval, onFermer, onRelancer }: { cheval: Partant; onFermer: () => void; onRelancer: () => void }) {
  const ok = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    ok.current?.focus({ preventScroll: true })
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') onFermer() }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [])

  return (
    <div className="absolute left-0 top-0 z-50 h-[852px] w-[393px] overflow-hidden">
      <style>{CSS}</style>
      <div className="lc-np-voile absolute inset-0 bg-[rgba(5,5,18,0.6)]" onClick={onFermer} />
      <div role="dialog" aria-modal="true" aria-labelledby="lc-np-titre"
        className="lc-np-sheet absolute bottom-0 left-0 flex w-[393px] flex-col overflow-hidden rounded-t-[40px] bg-white px-[16px] pt-[16px]">
        <img alt="" src={N + 'texture-sheet.png'} className="pointer-events-none absolute left-0 top-0 block h-[179px] w-[393px] max-w-none" />

        {/* poignée + fermer (IconButtonTertiary DS, 40 px) */}
        <div className="relative h-[44px] shrink-0">
          <div className="absolute left-1/2 top-0 h-[4px] w-[35px] -translate-x-1/2 rounded-[2px] bg-[#eff0f1]" />
          <button type="button" aria-label="Fermer" onClick={onFermer}
            className="absolute right-[4px] top-0 flex size-[40px] cursor-pointer items-center justify-center rounded-full border border-solid border-[rgba(255,255,255,0.1)] backdrop-blur-[12px] transition-transform duration-100 active:scale-[0.94]"
            style={{ background: 'linear-gradient(90deg, rgba(117,132,158,.18), rgba(117,132,158,.15) 50%, rgba(117,132,158,.06))' }}>
            <img alt="" src="/figma/mesparis/close.svg" className="block size-[24px] max-w-none" />
          </button>
        </div>

        <div className="relative -mt-[4px] flex flex-col items-center gap-[20px]">
          <img alt="" src={N + 'icon-negative.png'} className="block size-[60px] max-w-none" />
          <div className="flex w-full flex-col gap-[8px] text-center">
            <h2 id="lc-np-titre" className={`${betclic} text-[22px] leading-[24px] text-[#050512]`}>Un cheval ne prendra pas le départ</h2>
            <p className={`${sf} text-[16px] font-medium leading-[20px] text-[#555b69]`}>
              {cheval.nom} (N°{cheval.num}) est déclaré non-partant. Relance ta sélection pour le remplacer par un autre cheval.
            </p>
          </div>
          <button ref={ok} type="button" onClick={onRelancer}
            className={`${sf} flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] text-[16px] font-bold leading-[20px] text-white transition-[transform,filter] duration-100 active:scale-[0.98] active:brightness-90`}>
            Relancer ma sélection
          </button>
        </div>

        {/* home indicator (thème clair) */}
        <div className="flex h-[34px] shrink-0 items-end justify-center pb-[8px]">
          <div className="h-[5px] w-[134px] rounded-[8px] bg-[#272a30]" />
        </div>
      </div>
    </div>
  )
}
