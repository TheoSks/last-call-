// Tab bar flottante (glass), onglet « Mes paris » actif — Figma I1187:204955;1:13780
const A = '/figma/mesparis'
const P = 'I1187:204955;1:13780;43162:6178;'
const TABS = [
  { name: 'turf_home', src: `${A}/turf-home.svg`, id: '43082:10499' },
  { name: 'turf_calendar', src: `${A}/turf-calendar.svg`, id: '43082:10500' },
  { name: 'turf_streaming', src: `${A}/turf-streaming.svg`, id: '43082:10501' },
  { name: 'mybets', src: `${A}/mybets.svg`, id: '43082:10502' },
]

export default function TabBar({ onHome }: { onHome: () => void }) {
  return (
    <div className="content-stretch flex flex-col h-[82px] items-center justify-end pt-[8px] relative size-full" data-node-id="I1187:204955;1:13780" data-name="tab-bar">
      <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-full" data-node-id="I1187:204955;1:13780;43162:6177" data-name="Tab bar container">
        <div className="backdrop-blur-[12px] bg-gradient-to-b border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex from-[rgba(117,132,158,0.05)] items-center justify-center min-w-[62px] relative rounded-[48px] shrink-0 to-[rgba(117,132,158,0.02)] via-1/2 via-[rgba(117,132,158,0.05)]" data-node-id="I1187:204955;1:13780;43162:6178" data-name="Navigation">
          {TABS.map(t => (
            <div key={t.name} onClick={t.name === 'turf_home' ? onHome : undefined} className={`content-stretch flex flex-col h-[56px] items-center justify-center p-[12px] relative shrink-0 ${t.name === 'turf_home' ? 'cursor-pointer' : ''}`} data-node-id={P + t.id} data-name="tab-bar-button">
              <div className="relative shrink-0 size-[32px]" data-node-id={`${P}${t.id};43162:8216`} data-name={t.name}>
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={t.src} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center pb-[8px] pt-[9px] relative shrink-0 w-full" data-node-id="I1187:204955;1:13780;43162:7634" data-name="⁃Home indicator">
        <div className="h-[12px] relative shrink-0 w-[354px]" data-name="spacer" />
        <div className="bg-[#272a30] h-[5px] relative rounded-[8px] shrink-0 w-[134px]" data-name="iOS-line" />
      </div>
    </div>
  )
}
