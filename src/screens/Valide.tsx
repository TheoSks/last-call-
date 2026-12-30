import { useEffect, useRef } from 'react'
import Course from './Course'
import type { Pari } from '../pari'
import { nbCombinaisons, type Partant } from '../partants'
import { eur } from './Panier'

/** Pari validé · bottom sheet classique du design system (30 déc., remplace la modale centrée du 29 déc.)
 *  Figma « Mobile - Betslip flow » 23984:139452 (Sport / Modals, Bottom-sheet · Basic, 393×300) : la page course en fond,
 *  voile #050512 à 90 %, illustration, « Super, ton pari est validé ! », « Mise totale » et le montant.
 *  On ferme (croix, voile, Échap ou glissement vers le bas) pour revenir à la course ; « Mes paris » s'ouvre par la barre du bas. */
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'

export default function Valide({ pari, chevaux, mise, entree, masquees, onClose }: {
  pari: Pari; chevaux: Partant[]; mise: number; entree: 'E1' | 'E2'; masquees?: string; onClose: () => void
}) {
  const total = mise * nbCombinaisons(pari.type, chevaux.length)
  const sheet = useRef<HTMLDivElement>(null), croix = useRef<HTMLButtonElement>(null)
  const depart = useRef<number | null>(null)
  useEffect(() => {
    croix.current?.focus({ preventScroll: true })
    const echap = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [])
  // glisser vers le bas : la feuille suit le doigt, se ferme au-delà de 80 px, sinon revient en place
  const glisse = (dy: number, fluide: boolean) => { const el = sheet.current; if (el) { el.style.transition = fluide ? 'translate .2s ease-out' : 'none'; el.style.translate = `0 ${dy}px` } }
  const fin = (y: number) => { if (depart.current === null) return; const dy = y - depart.current; depart.current = null; if (dy > 80) onClose(); else glisse(0, true) }
  return (
    <div className="absolute inset-0 overflow-hidden" data-node-id="23984:139452">
      <div className="pointer-events-none absolute inset-0 isolate"><Course entree={entree} masquees={masquees} onBack={() => {}} onOpenLC={() => {}} /></div>
      <div className="lc-voile absolute inset-0 z-30 bg-[rgba(5,5,18,0.9)]" onClick={onClose} />

      <div ref={sheet} role="dialog" aria-modal="true" aria-labelledby="lc-valide-titre"
        onPointerDown={e => { if ((e.target as HTMLElement).closest('button')) return; depart.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={e => { if (depart.current !== null) glisse(Math.max(0, e.clientY - depart.current), false) }}
        onPointerUp={e => fin(e.clientY)} onPointerCancel={() => fin(depart.current ?? 0)}
        className={`${sf} lc-sheet absolute bottom-0 left-0 z-30 h-[300px] w-[393px] touch-none overflow-hidden rounded-t-[40px] bg-white`}>
        <img alt="" draggable={false} src="/figma/non-partant/texture-sheet.png" className="pointer-events-none absolute left-0 top-0 block h-[179px] w-[393px] max-w-none" />
        <div aria-hidden className="absolute left-[179px] top-[16px] h-[4px] w-[35px] rounded-[2px] bg-[#eff0f1]" />
        <button ref={croix} type="button" onClick={onClose} aria-label="Fermer"
          className="absolute left-[333px] top-[16px] flex size-[44px] cursor-pointer items-center justify-center rounded-full border border-solid border-white/10 outline-offset-2 backdrop-blur-[12px] transition-transform duration-100 active:scale-[0.94]"
          style={{ background: 'linear-gradient(90deg, rgba(117,132,158,.18), rgba(117,132,158,.15) 50%, rgba(117,132,158,.06))' }}>
          <img alt="" draggable={false} src="/figma/mesparis/close.svg" className="block size-[24px] max-w-none" />
        </button>

        {/* illustration DS my_bet_confirmation (cadre 80×80 à 156,5 / 56 ; ses étoiles débordent, export sans recadrage) */}
        <img alt="" draggable={false} src="/figma/panier/confirmation.png" className="lc-confirm pointer-events-none absolute left-[142.5px] top-[54px] block h-[84px] w-[107.5px] max-w-none" />

        <h2 id="lc-valide-titre" className="absolute left-[16px] top-[156px] m-0 w-[361px] text-center font-['Betclic'] text-[22px] font-extrabold italic leading-[24px] text-[#050512]">Super, ton pari est validé !</h2>
        <p className="absolute left-[16px] top-[188px] w-[361px] text-center text-[16px] font-medium leading-[20px] text-[#555b69]">Mise totale</p>
        <p className="absolute left-[16px] top-[216px] w-[361px] text-center font-['Betclic_Condensed'] text-[46px] font-bold italic leading-[50px] text-[#050512]">{eur(total)}</p>
        <div aria-hidden className="absolute bottom-[8px] left-[129.5px] h-[5px] w-[134px] rounded-[8px] bg-[#272a30]" />
      </div>
    </div>
  )
}
