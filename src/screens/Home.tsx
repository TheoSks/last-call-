import Header from '../figma/home/Header'
import Boosts from '../figma/home/Boosts'
import Jockeys from '../figma/home/Jockeys'
import Now from '../figma/home/Now'
import Program from '../figma/home/Program'
import Ended from '../figma/home/Ended'
import TabBar from '../figma/home/TabBar'

/** Home turf — reprise telle quelle du prototype v1 (aucun changement de design).
 *  P1 · Home turf — Figma 1344:150986 (instance DS « Turf / Home »).
 *  Header fixe (137 px), contenu défilant (12 px de marge, 16 px entre blocs,
 *  82 px en bas), tab bar flottante en bas (y = 770). */
export default function Home({ onOpenRace }: { onOpenRace: (id: string) => void }) {
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #ffffff 11.54%, #eff0f1 63.94%)' }}>
      <div className="no-scrollbar absolute inset-0 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col gap-[16px] px-[12px] pb-[82px]" style={{ paddingTop: 153 }}>
          <div className="h-[156px] w-[369px] shrink-0"><Boosts /></div>
          <div className="h-[232px] w-[369px] shrink-0"><Jockeys /></div>
          <div className="h-[148px] w-[369px] shrink-0"><Now onOpenRace={onOpenRace} /></div>
          <div className="h-[580px] w-[369px] shrink-0"><Program /></div>
          <div className="h-[144px] w-[369px] shrink-0"><Ended /></div>
        </div>
      </div>
      {/* Fondu du header : le contenu passe sous la ligne logo/soldes en s'estompant (comme dans l'app). */}
      <div className="pointer-events-none absolute left-0 top-[85px] z-10 h-[80px] w-[393px]"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 45%, rgba(255,255,255,0) 100%)' }} />
      <div className="absolute left-0 top-0 z-20 h-[137px] w-[393px]"><Header /></div>
      <div className="absolute left-0 top-[770px] z-20 h-[82px] w-[393px]"><TabBar /></div>
    </div>
  )
}
