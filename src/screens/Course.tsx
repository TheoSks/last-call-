import { useEffect, useRef, useState } from 'react'
import Header from '../figma/course/Header'
import Race from '../figma/course/Race'
import MarketsSelection from '../figma/course/MarketsSelection'
import Betting from '../figma/course/Betting'
import Carrousel from '../figma/course/Carrousel'
import TabBar from '../figma/course/TabBar'
import { EncartLC } from '../components/LastCallEntrees'

/** Page course (template Racepage) — reprise du prototype v1 (Figma 1351:161005), sticker flottant retiré.
 *  Point d'entrée Last Call selon le panneau :
 *  - E1 (Figma 21:18794) : carte « LC / Carte carrousel Last Call » en tête du carrousel ;
 *  - E2 (Figma 21:21423) : chip « Last Call » en tête de « Choisis ton pari ». Au tap, l'encart Last Call
 *    s'ouvre sous les types de pari et la page défile de 96 px pour qu'il passe au-dessus de la tab bar
 *    (même position que sur la frame Figma). En E2, la page s'ouvre directement avec l'encart déplié. */
export default function Course({ entree, onBack, onOpenLC, onMesParis, skeleton }: { skeleton?: boolean; entree: 'E1' | 'E2'; onBack: () => void; onOpenLC: () => void; onMesParis?: () => void }) {
  const [lcOn, setLcOn] = useState(entree === 'E2') // E2 : l'encart Last Call est déjà ouvert à l'arrivée
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => { if (entree === 'E2') scroller.current?.scrollTo({ top: 96 }) }, [entree])
  const toggle = (on: boolean) => {
    setLcOn(on)
    if (on) requestAnimationFrame(() => scroller.current?.scrollTo({ top: Math.max(scroller.current.scrollTop, 96), behavior: 'smooth' }))
  }
  return (
    <div className="absolute inset-0 bg-[#eff0f1]">
      <div ref={scroller} className="no-scrollbar absolute inset-0 overflow-y-auto overflow-x-hidden">
        <div style={{ paddingTop: 137 }}>
          <div className="h-[202px] w-[393px]"><Race /></div>
          <div className="relative z-[1] h-[152px] w-[393px]"><Carrousel lastCall={entree === 'E1' ? onOpenLC : undefined} skeleton={skeleton} /></div>
          <div className="flex flex-col gap-[12px] px-[12px] pt-[16px] pb-[82px]">
            <div className="h-[96px] w-[369px] shrink-0">
              <MarketsSelection key={entree} lastCall={entree === 'E2' ? { active: lcOn, onToggle: toggle } : undefined} />
            </div>
            {entree === 'E2' && lcOn && <EncartLC onPlay={onOpenLC} />}
            <div className="h-[1574px] w-[369px] shrink-0"><Betting /></div>
          </div>
        </div>
      </div>
      <div className="absolute left-0 top-0 z-20 h-[137px] w-[393px]"><Header onBack={onBack} /></div>
      <div className="absolute left-0 top-[770px] z-20 h-[82px] w-[393px]"><TabBar onMesParis={onMesParis} /></div>
    </div>
  )
}
