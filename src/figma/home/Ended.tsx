// Figma « ended » (Courses terminées) — node I1344:150986;1:13734 (369×144)
const A = '/figma/home/ended'

const FF = "font-[family-name:var(--font\\/family\\/bodytext)]"
const BOLD = 'font-[var(--font\\/weight\\/bold)]'
const MED = 'font-[var(--font\\/weight\\/medium)]'
const NUM = { fontFeatureSettings: '"lnum" 1, "tnum" 1' }

function FlagFr() {
  return (
    <div className="relative shrink-0 size-[16px]" data-node-id="515:54105">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-fr.svg`} />
      <div className="absolute inset-0 mix-blend-overlay" data-node-id="515:54113" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-overlay.svg`} />
      </div>
      <div className="absolute inset-0 mix-blend-soft-light" data-node-id="515:54114" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-soft-light.svg`} />
      </div>
    </div>
  )
}

function ResultTag({ n }: { n: number }) {
  return (
    <div className="bg-[#eff0f1] content-stretch flex items-center justify-center min-h-[20px] p-[2px] relative rounded-[4px] shrink-0 w-[20px]" data-name="Tag">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
        <p className={`[word-break:break-word] ${FF} ${MED} leading-[16px] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} style={NUM}>
          {n}
        </p>
      </div>
    </div>
  )
}

type Result = { id: string; venue: string; code: string; name: string; arrival: number[] }

const RESULTS: Result[] = [
  { id: 'I1344:150986;1:13739', venue: 'Deauville', code: 'R1C6', name: 'Prix du Pays de Bray', arrival: [1, 5, 8, 11, 4, 2, 7] },
  { id: 'I1344:150986;1:13740', venue: 'Kempton', code: 'R6C7', name: "Try Unibet's New Acca Boosts Handicap", arrival: [12, 10, 9, 11, 3, 7, 1] },
  { id: 'I1344:150986;1:13741', venue: 'Argentean', code: 'R3C8', name: 'Prix de la Montjoie', arrival: [3, 2, 5, 7, 9, 4] },
  { id: 'I1344:150986;1:13742', venue: 'Cagnes-Sur-Mer', code: 'R1C1', name: 'Prix de Milan', arrival: [7, 3, 8, 2, 4, 5, 6] },
  { id: 'I1344:150986;1:13743', venue: 'Argentean', code: 'R3C7', name: 'Prix de Bailleul', arrival: [5, 1, 4, 2, 7] },
]

/** Carte course terminée (Race) */
function ResultCard({ r }: { r: Result }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[320px]" data-node-id={r.id} data-name="Race">
      <div className="content-stretch flex gap-[8px] items-center justify-center pt-[12px] px-[12px] relative shrink-0 w-full" data-name="Scoreboard / Match info">
        <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[2px] relative" data-name="league">
          <div className="content-stretch flex items-start relative shrink-0" data-name="Match info / Icon competition">
            <FlagFr />
          </div>
          <div className={`[word-break:break-word] flex flex-[1_0_0] flex-col ${FF} ${MED} h-[16px] justify-center leading-[0] min-w-px overflow-hidden relative text-[#555b69] text-[12px] text-ellipsis whitespace-nowrap`} style={NUM}>
            <p className="leading-[16px] overflow-hidden text-[12px] text-ellipsis">{r.venue}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-name="Match info / Right">
          <div className="bg-[#018c54] content-stretch flex items-center min-h-[20px] p-[2px] relative rounded-[4px] shrink-0" data-name="Tag">
            <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
              <p className={`[word-break:break-word] ${FF} ${MED} leading-[16px] relative shrink-0 text-white text-[12px] text-center whitespace-nowrap`} style={NUM}>
                12h30 • Définitive
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[12px] relative shrink-0 w-full" data-name="content">
        <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="course">
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
            <div className="bg-[#eff0f1] content-stretch flex gap-[2px] items-center min-h-[24px] px-[4px] py-[2px] relative rounded-[4px] shrink-0" data-name="Tag">
              <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[20px] min-w-[14px] relative shrink-0 text-[#555b69] text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} style={NUM}>
                {r.code}
              </p>
            </div>
            <div className={`[word-break:break-word] flex flex-[1_0_0] flex-col ${FF} ${BOLD} h-[20px] justify-center leading-[0] min-w-px overflow-hidden relative text-[#555b69] text-[16px] tracking-[0.3px] text-ellipsis whitespace-nowrap`} style={NUM}>
              <p className="leading-[20px] overflow-hidden text-[16px] tracking-[0.3px] text-ellipsis">{r.name}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="infos">
          <div className="relative shrink-0 size-[20px]" data-name="arrival_final">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/arrival-final.svg`} />
          </div>
          <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="results">
            {r.arrival.map((n, i) => (
              <ResultTag key={i} n={n} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Ended() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative size-full" data-node-id="I1344:150986;1:13734" data-name="ended">
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I1344:150986;1:13735" data-name="title">
        <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[20px] relative shrink-0 text-[#050512] text-[16px] tracking-[0.3px] whitespace-nowrap`} data-node-id="I1344:150986;1:13736" style={NUM}>
          Courses terminées
        </p>
        <div className="content-stretch flex gap-[4px] items-center justify-center overflow-clip py-[8px] relative rounded-[8px] shrink-0 cursor-pointer" data-node-id="I1344:150986;1:13737" data-name="GhostPrimary">
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="text">
            <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[16px] relative shrink-0 text-[#d2161e] text-[12px] text-center whitespace-nowrap`} style={NUM}>
              Voir tout
            </p>
          </div>
        </div>
      </div>
      <div
        className="content-stretch flex gap-[12px] items-start relative shrink-0 overflow-x-auto no-scrollbar -mx-[12px] px-[12px] w-[393px]"
        data-node-id="I1344:150986;1:13738"
        data-name="cards"
      >
        {RESULTS.map((r) => (
          <ResultCard key={r.id} r={r} />
        ))}
      </div>
    </div>
  )
}
