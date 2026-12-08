// Tab bar flottante (glass) + home indicator iOS — Figma I1344:150986;1:13746
const A = '/figma/home/tabbar'
const imgTurfHome = `${A}/turf-home.svg`
const imgTurfCalendar = `${A}/turf-calendar.svg`
const imgTurfStreaming = `${A}/turf-streaming.svg`
const imgMybets = `${A}/mybets.svg`

function TabButton({ nodeId, iconNodeId, name, src }: { nodeId: string; iconNodeId: string; name: string; src: string }) {
  return (
    <div className="content-stretch flex flex-col h-[56px] items-center justify-center p-[var(--space\/300,12px)] relative shrink-0" data-node-id={nodeId} data-name="tab-bar-button">
      <div className="relative shrink-0 size-[32px]" data-node-id={iconNodeId} data-name={name}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={src} />
      </div>
    </div>
  )
}

const P = 'I1344:150986;1:13746;43162:6178;'

export default function TabBar() {
  return (
    <div className="content-stretch flex flex-col items-center justify-end pt-[var(--space\/200,8px)] relative size-full" data-node-id="I1344:150986;1:13746" data-name="tab-bar">
      <div className="content-stretch flex items-center justify-between px-[var(--space\/200,8px)] relative shrink-0 w-full" data-node-id="I1344:150986;1:13746;43162:6177" data-name="Tab bar container">
        <div className="backdrop-blur-[12px] bg-gradient-to-b border border-[rgba(255,255,255,0.1)] border-solid content-stretch flex from-[rgba(117,132,158,0.05)] items-center justify-center min-w-[62px] relative rounded-[48px] shrink-0 to-[rgba(117,132,158,0.02)] via-1/2 via-[rgba(117,132,158,0.05)]" data-node-id="I1344:150986;1:13746;43162:6178" data-name="Navigation">
          <TabButton nodeId={`${P}43082:10499`} iconNodeId={`${P}43082:10499;43162:8216`} name="turf_home" src={imgTurfHome} />
          <TabButton nodeId={`${P}43082:10500`} iconNodeId={`${P}43082:10500;43162:8216`} name="turf_calendar" src={imgTurfCalendar} />
          <TabButton nodeId={`${P}43082:10501`} iconNodeId={`${P}43082:10501;43162:8216`} name="turf_streaming" src={imgTurfStreaming} />
          <TabButton nodeId={`${P}43082:10502`} iconNodeId={`${P}43082:10502;43162:8216`} name="mybets" src={imgMybets} />
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center pb-[8px] pt-[9px] relative shrink-0 w-full" data-node-id="I1344:150986;1:13746;43162:7634" data-name="⁃Home indicator">
        <div className="h-[12px] relative shrink-0 w-[354px]" data-node-id="I1344:150986;1:13746;43162:7634;19794:13020" data-name="spacer" />
        <div className="bg-[#272a30] h-[5px] relative rounded-[8px] shrink-0 w-[134px]" data-node-id="I1344:150986;1:13746;43162:7634;19794:13021" data-name="iOS-line" />
      </div>
    </div>
  )
}
