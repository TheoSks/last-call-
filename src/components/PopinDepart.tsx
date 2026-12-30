import { useCourse } from '../courses'
import { useEffect, useRef } from 'react'

/** Pop-in « Les chevaux sont partis ! » (v4-8a, Figma 359:74485 / Bottom Sheet 359:74580) : s'ouvre dans l'XP
 *  quand le chrono arrive à 0. Modale centrée (29 déc., ex-bottom sheet DS rayon 24), texture rouge du DS, illustration « turf » du DS (80 px),
 *  « Voir la course en live » (Primary) et « Fermer » (Ghost). Texture et illustration exportées du Figma. */
const D = '/figma/depart/'
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const betclic = "font-['Betclic'] font-extrabold italic"

const CSS = `
@keyframes lc-dep-voile { from { opacity: 0 } to { opacity: 1 } }
@keyframes lc-dep-sheet { from { opacity: 0; transform: scale(.94) } to { opacity: 1; transform: scale(1) } }
.lc-dep-voile { animation: lc-dep-voile .25s ease-out both }
.lc-dep-sheet { animation: lc-dep-sheet .28s cubic-bezier(.2,.9,.25,1) both }
@media (prefers-reduced-motion: reduce) { .lc-dep-voile, .lc-dep-sheet { animation: none } }
`

export default function PopinDepart({ onLive, onFermer }: { onLive: () => void; onFermer: () => void }) {
  const course = useCourse().nom
  const live = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    live.current?.focus({ preventScroll: true })
    navigator.vibrate?.(20)
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') onFermer() }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [])

  return (
    <div className="absolute left-0 top-0 z-50 flex h-[852px] w-[393px] items-center justify-center overflow-hidden">
      <style>{CSS}</style>
      <div className="lc-dep-voile absolute inset-0 bg-[rgba(8,8,20,0.6)]" />
      <div role="alertdialog" aria-modal="true" aria-labelledby="lc-dep-titre" aria-describedby="lc-dep-texte"
        className="lc-dep-sheet relative flex w-[361px] flex-col overflow-hidden rounded-[24px] bg-white px-[16px] pb-[24px] pt-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <img alt="" src={D + 'texture-sheet.png'} className="pointer-events-none absolute left-0 top-0 block h-[147px] w-[393px] max-w-none" />

        {/* fermer (Back Button DS, 36 px, blanc 40 %) */}
        <div className="relative h-[40px] shrink-0">
          <button type="button" aria-label="Fermer" onClick={onFermer}
            className="absolute right-0 top-0 flex size-[36px] cursor-pointer items-center justify-center rounded-[24px] border-[0.5px] border-solid border-[#d9d9d9] bg-[rgba(255,255,255,0.4)] backdrop-blur-[25px] transition-transform duration-100 active:scale-[0.94]"
            style={{ boxShadow: 'inset 4px 2px 4px rgba(255,255,255,.15), inset -4px -4px 4px rgba(255,255,255,.15)' }}>
            <img alt="" src="/figma/mesparis/close.svg" className="block size-[20px] max-w-none" />
          </button>
        </div>

        <div className="relative flex flex-col items-center gap-[20px]">
          <img alt="" src={D + 'turf.png'} className="block size-[80px] max-w-none" />
          <div className="flex w-full flex-col gap-[8px] text-center">
            <h2 id="lc-dep-titre" className={`${betclic} text-[22px] leading-[24px] text-[#050512]`}>Les chevaux sont partis !</h2>
            <p id="lc-dep-texte" className={`${sf} text-[16px] font-medium leading-[20px] text-[#555b69]`}>
              Les paris sont fermés sur le {course}.<br />Suis la course en direct.
            </p>
          </div>
          <div className="flex w-full flex-col gap-[8px]">
            <button ref={live} type="button" onClick={onLive}
              className={`${sf} flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] text-[16px] font-bold leading-[20px] text-white transition-[transform,filter] duration-100 active:scale-[0.98] active:brightness-90`}>
              Voir la course en live
            </button>
            <button type="button" onClick={onFermer}
              className={`${sf} flex h-[44px] w-full cursor-pointer items-center justify-center rounded-[8px] text-[16px] font-bold leading-[20px] text-[#d2161e] transition-[transform,background-color] duration-100 active:scale-[0.98] active:bg-[rgba(210,22,30,0.06)]`}>
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
