import Header from '../figma/course/Header'
import { RaceLive } from '../figma/course/Race'
import MarketsSelection from '../figma/course/MarketsSelection'
import Betting from '../figma/course/Betting'
import Carrousel from '../figma/course/Carrousel'
import TabBar from '../figma/course/TabBar'

/** v4-8b · Race page live (Figma flow v3 294:57720, « Voir la course en live » de la pop-in de départ) :
 *  même page course, bloc « Race » en State=Live et carrousel sans la carte Last Call (la course est partie).
 *  En-tête de navigation gardé (retour) : le Figma n'a que la barre d'état, il faut pouvoir sortir de la démo. */
export default function CourseLive({ onBack, skeleton }: { onBack: () => void; skeleton?: boolean }) {
  return (
    <div className="absolute inset-0 bg-[#eff0f1]" data-node-id="294:57720">
      <div className="no-scrollbar absolute inset-0 overflow-y-auto overflow-x-hidden">
        <div style={{ paddingTop: 137 }}>
          <div className="h-[202px] w-[393px]"><RaceLive /></div>
          <div className="relative z-[1] h-[152px] w-[393px]"><Carrousel skeleton={skeleton} /></div>
          <div className="flex flex-col gap-[12px] px-[12px] pt-[16px] pb-[82px]">
            <div className="h-[96px] w-[369px] shrink-0"><MarketsSelection /></div>
            <div className="h-[1574px] w-[369px] shrink-0"><Betting /></div>
          </div>
        </div>
      </div>
      <div className="absolute left-0 top-0 z-20 h-[137px] w-[393px]"><Header onBack={onBack} /></div>
      <div className="absolute left-0 top-[770px] z-20 h-[82px] w-[393px]"><TabBar /></div>
    </div>
  )
}
