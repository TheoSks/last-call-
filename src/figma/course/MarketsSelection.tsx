// Figma « Markets selection » — node I1351:159796;1:14042 (369×96), écran P2
import { useState } from 'react'
import { ChipLC } from '../../components/LastCallEntrees'

const A = '/figma/course/markets'
const FF = "font-[family-name:var(--font\\/family\\/bodytext)]"
const BOLD = 'font-[var(--font\\/weight\\/bold)]'
const MED = 'font-[var(--font\\/weight\\/medium)]'
const NUM = { fontFeatureSettings: '"lnum" 1, "tnum" 1' }
const BASE = 'I1351:159796;1:14042;4840:68282;3005:'

type Market = { id: number; label: string; icon: string; iconOn?: string; iconName: string }

const MARKETS: Market[] = [
  { id: 23139, label: 'Solo', icon: 'bet_solo', iconOn: 'bet_solo_on', iconName: 'bet_solo' },
  { id: 23140, label: 'Solo 2ème', icon: 'bet_solo', iconOn: 'bet_solo_on', iconName: 'bet_solo' },
  { id: 23141, label: 'Solo 4ème', icon: 'bet_solo_4', iconOn: 'bet_solo_on', iconName: 'bet_solo' },
  { id: 23142, label: 'Duo', icon: 'bet_duo', iconName: 'bet_duo' },
  { id: 23143, label: 'Duo ordre', icon: 'bet_duo_ordre', iconName: 'bet_duo_ordre' },
  { id: 23144, label: 'Duo 4', icon: 'bet_duo_4', iconName: 'bet_duo_4' },
  { id: 23145, label: 'Tertio', icon: 'bet_tertio', iconName: 'bet_tertio' },
  { id: 23146, label: 'Tertio ordre', icon: 'bet_tertio_ordre', iconName: 'bet_tertio_ordre' },
  { id: 23147, label: 'Quatrio', icon: 'bet_quatrio', iconName: 'bet_quatrio' },
  { id: 23148, label: 'Quatrio ordre', icon: 'bet_quatrio_ordre', iconName: 'bet_quatrio_ordre' },
  { id: 23149, label: 'Quinté', icon: 'bet_quinte', iconName: 'bet_quinte' },
  { id: 23150, label: 'Quinté ordre', icon: 'bet_quinte_ordre', iconName: 'bet_quinte_ordre' },
]

function Chip({ m, on, onClick }: { m: Market; on: boolean; onClick: () => void }) {
  const cls = on
    ? 'bg-[#161a2e]'
    : 'bg-[rgba(255,255,255,0.8)]'
  const icon = on && m.iconOn ? m.iconOn : m.icon
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`${cls} flex gap-[4px] h-[40px] items-center p-[8px] relative rounded-[20px] shrink-0 cursor-pointer outline-none`}
      data-node-id={`${BASE}${m.id}`}
      data-name="default"
    >
      <div className="relative shrink-0 size-[20px]" data-name={m.iconName}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${icon}.svg`} />
      </div>
      {!on && (
        <span aria-hidden className="absolute border border-[rgba(5,5,18,0.1)] border-solid inset-0 pointer-events-none rounded-[20px]" />
      )}
      <p
        className={`${FF} ${MED} leading-[20px] overflow-hidden relative shrink-0 text-[14px] tracking-[0.24px] text-center text-ellipsis whitespace-nowrap ${on ? 'text-white' : 'text-[#050512]'}`}
        style={NUM}
      >
        {m.label}
      </p>
    </button>
  )
}

/** `lastCall` (E2) : chip Last Call en tête ; quand il est actif, aucun autre type n'est sélectionné. */
export default function MarketsSelection({ lastCall }: { lastCall?: { active: boolean; onToggle: (on: boolean) => void } }) {
  const [selected, setSelected] = useState(MARKETS[0].id)
  return (
    <div className="bg-white flex flex-col gap-[12px] items-start py-[12px] relative rounded-[16px] size-full" data-node-id="I1351:159796;1:14042" data-name="Markets selection">
      <div className="flex gap-[8px] items-center px-[12px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14042;2225:5021" data-name="title">
        <div className="flex flex-[1_0_0] gap-[4px] items-center min-w-px relative" data-node-id="I1351:159796;1:14042;2225:5022" data-name="copy">
          <div className="relative shrink-0 size-[16px]" data-node-id="I1351:159796;1:14042;2225:5023" data-name="info_alt">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/info_alt.svg`} />
          </div>
          <p className={`flex-[1_0_0] ${FF} ${BOLD} leading-[20px] min-w-px relative text-[#050512] text-[16px] tracking-[0.3px]`} data-node-id="I1351:159796;1:14042;2225:5024" style={NUM}>
            Choisis ton pari
          </p>
        </div>
      </div>
      <div className="h-[40px] overflow-x-auto overflow-y-clip no-scrollbar relative shrink-0 w-[351px]" data-node-id="I1351:159796;1:14042;4840:68282" data-name="Markets list container">
        <div className="flex w-max gap-[8px] items-start px-[12px]" data-node-id="I1351:159796;1:14042;4840:68282;3005:23138" data-name="markets-list">
          {lastCall && <ChipLC onClick={() => lastCall.onToggle(!lastCall.active)} />}
          {MARKETS.map((m) => (
            <Chip key={m.id} m={m} on={!lastCall?.active && m.id === selected} onClick={() => { setSelected(m.id); lastCall?.onToggle(false) }} />
          ))}
        </div>
      </div>
    </div>
  )
}
