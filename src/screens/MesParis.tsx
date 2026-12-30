import { useState } from 'react'
import Header from '../figma/mesparis/Header'
import BetCard, { NumTag } from '../figma/mesparis/BetCard'
import TabBar from '../figma/mesparis/TabBar'
import { TagLC, eur, MARCHE } from './Panier'
import { betInfo, type Pari } from '../pari'
import { nbCombinaisons } from '../partants'
import type { Course } from '../courses'

/** Mes paris · pari Last Call v2 — Figma 74:26001 (instance « Turf / MyBets » + tag Last Call 80:28463).
 *  Repris du prototype v1 ; la 1re carte est le pari Last Call qui vient d'être joué (type, nombre de chevaux, mise). */
const FF = { fontFeatureSettings: '"lnum" 1, "tnum" 1' } as const
const body = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const AUTRE = { course: 'R2C2 • Cagnes-sur-Mer', race: 'Prix de la Gloriette', market: 'Duo placé', selection: [{ n: 1, name: 'Alpinista · Spirit Lake' }], stake: '6,15 €', reference: 'Réf 3a9d55e1c70b4f2286e1d4b9 - 04/12/26 12:05' }

/** Un pari Last Call joué, avec la course sur laquelle il a été pris. */
export type Joue = { course: Course; pari: Pari; nums: number[]; mise: number }

export default function MesParis({ joues, onClose }: { joues: Joue[]; onClose: () => void }) {
  const [tab, setTab] = useState(0)
  const [annules, setAnnules] = useState<string[]>([])
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #ffffff 11.538%, #eff0f1 63.942%)' }} data-node-id="74:26001">
      <div className="no-scrollbar absolute inset-0 overflow-y-auto overflow-x-hidden">
        <div className="relative flex w-[393px] flex-col items-start">
          <Header onClose={onClose} tab={tab} onTab={setTab} />
          <div className="relative flex w-full shrink-0 flex-col items-start gap-[12px] px-[12px] pb-[98px] pt-[16px]">
            {joues.filter(j => !annules.includes(j.course.id)).map(({ course: c, pari, nums, mise }) => { const combis = nbCombinaisons(pari.type, nums.length); return <div key={c.id} className="lc-in w-full">
              <BetCard nodeId="74:26002" course={`${c.code} • ${c.hippodrome}`} race={c.nom} time={`Aujourd’hui ${c.heure}`} market={betInfo(pari.type).label}
                marketColor={MARCHE[pari.type].c} marketIcon={'/figma/panier/' + MARCHE[pari.type].icon + '.png'}
                selection={[]} selectionNode={<div className="flex gap-[8px]">{nums.map(n => <NumTag key={n} n={n} />)}</div>}
                stake={eur(mise * combis).replace(' €', ' €')} combinations={combis} reference={`Réf 7c2e91a04b3f5d8e6a1c0f2${c.minutes + 4} - ${c.joueLe}`}
                tag={<TagLC className="absolute left-[305px] top-[12px]" />} onCancel={() => setAnnules(x => [...x, c.id])} />
            </div> })}
            <BetCard nodeId="74:26002" {...AUTRE} />
            <BetCard nodeId="74:26002" {...AUTRE} />
            <BetCard nodeId="74:26002" {...AUTRE} />
            <BetCard nodeId="74:26002" {...AUTRE} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 z-20 h-[82px] w-[393px]"><TabBar onHome={onClose} /></div>
    </div>
  )
}
