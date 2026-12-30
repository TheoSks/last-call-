// Figma « now » (Maintenant) — node I1344:150986;1:13705 (369×148)
import type { KeyboardEvent } from 'react'
const A = '/figma/home/now'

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

function FlagCl() {
  return (
    <div className="relative shrink-0 size-[16px]" data-node-id="521:52770">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-cl.svg`} />
      <div className="absolute inset-[17.39%_56.52%_56.53%_16.05%]" data-node-id="521:52775" data-name="Shape">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-cl-star.svg`} />
      </div>
      <div className="absolute inset-0 mix-blend-overlay" data-node-id="521:52777" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-overlay.svg`} />
      </div>
      <div className="absolute inset-0 mix-blend-soft-light" data-node-id="521:52778" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-soft-light.svg`} />
      </div>
    </div>
  )
}

/** Ligne hippodrome : drapeau + nom (Scoreboard / Match info > league) */
function League({ flag, venue, color }: { flag: 'fr' | 'cl'; venue: string; color: string }) {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[2px] relative" data-name="league">
      <div className="content-stretch flex items-start relative shrink-0" data-name="Match info / Icon competition">
        {flag === 'cl' ? <FlagCl /> : <FlagFr />}
      </div>
      <div
        className={`[word-break:break-word] flex flex-[1_0_0] flex-col ${FF} ${MED} h-[16px] justify-center leading-[0] min-w-px overflow-hidden relative ${color} text-[12px] text-ellipsis whitespace-nowrap`}
        style={NUM}
      >
        <p className="leading-[16px] overflow-hidden text-[12px] text-ellipsis">{venue}</p>
      </div>
    </div>
  )
}

/** Tag code course (R1C6) + nom de la course */
function Course({ code, name, nameColor }: { code: string; name: string; nameColor: string }) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="course">
      <div className="bg-[#555b69] content-stretch flex gap-[2px] items-center min-h-[24px] px-[4px] py-[2px] relative rounded-[4px] shrink-0" data-name="Tag">
        <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[20px] min-w-[14px] relative shrink-0 text-white text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} style={NUM}>
          {code}
        </p>
      </div>
      <div
        className={`[word-break:break-word] flex flex-[1_0_0] flex-col ${FF} ${BOLD} h-[20px] justify-center leading-[0] min-w-px overflow-hidden relative ${nameColor} text-[16px] tracking-[0.3px] text-ellipsis whitespace-nowrap`}
        style={NUM}
      >
        <p className="leading-[20px] overflow-hidden text-[16px] tracking-[0.3px] text-ellipsis">{name}</p>
      </div>
    </div>
  )
}

function Infos({ icon, text, color }: { icon: string; text: string; color: string }) {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative rounded-[8px] shrink-0" data-name="infos">
      <div className="relative shrink-0 size-[20px]" data-name="race_harness">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
      </div>
      <div className="content-stretch flex items-center relative shrink-0">
        <div className={`[word-break:break-word] flex flex-col ${FF} ${MED} justify-center leading-[0] relative shrink-0 ${color} text-[12px] text-center whitespace-nowrap`} style={NUM}>
          <p className="leading-[16px]">{text}</p>
        </div>
      </div>
    </div>
  )
}

/** Carte live sombre (race_cards_live) — masquée depuis v4-16 (Figma 452:79602 caché), gardée pour revenir en arrière */
function LiveCard({ onOpenRace }: { onOpenRace?: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpenRace}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpenRace?.()
        }
      }}
      className="bg-[#161a2e] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[320px] cursor-pointer select-none outline-none transition-transform duration-100 active:scale-[0.98]"
      data-node-id="I1344:150986;1:13710"
      data-name="race_cards_live"
    >
      <div className="content-stretch flex gap-[8px] items-center justify-center pt-[12px] px-[12px] relative shrink-0 w-full" data-name="Scoreboard / Match info">
        <League flag="fr" venue="Deauville" color="text-[rgba(255,255,255,0.7)]" />
        <div className="content-stretch flex gap-[4px] h-[20px] items-center justify-end relative shrink-0" data-name="Match info / Right">
          <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Match info / Right / Live timer - formatted">
            <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[16px] relative shrink-0 text-[#ff4d59] text-[12px] text-center whitespace-nowrap`} style={NUM}>
              Live
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[12px] relative shrink-0 w-full" data-name="content">
        <Course code="R1C6" name="Prix de l’Auberge Moisy" nameColor="text-white" />
        <Infos icon={`${A}/race-harness-live.svg`} text="Trot • 2400m • 9 partants" color="text-[#6a7488]" />
      </div>
    </div>
  )
}

/** Timer rouge (Match info / Right / Tactics live timer) — « 00:00 » par défaut, « 3 min » sur la carte Last Call */
function Timer({ label = '00:00' }: { label?: string }) {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="1190:2408">
      <div className="bg-[#e81e2b] content-stretch flex gap-[4px] items-center px-[4px] relative rounded-[4px] shrink-0" data-name="Timer">
        <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[20px] relative shrink-0 text-white text-[14px] tracking-[0.15px] text-center whitespace-nowrap`} style={NUM}>
          {label}
        </p>
      </div>
    </div>
  )
}

function NeutralTag({ label }: { label: string }) {
  return (
    <div className="bg-[#eff0f1] content-stretch flex items-center min-h-[20px] p-[2px] relative rounded-[4px] shrink-0" data-name="Tag">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
        <p className={`[word-break:break-word] ${FF} ${MED} leading-[16px] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} style={NUM}>
          {label}
        </p>
      </div>
    </div>
  )
}

type Race = { id: string; flag: 'fr' | 'cl'; venue: string; right: { timer: string } | { tag: string }; code: string; name: string; infos?: string; lastCall?: boolean }

const RACES: Race[] = [
  // v4-16 (Figma 452:84599) : 1re carte = course avec Last Call (logo + « 3 min »), elle ouvre la page course
  // 17 déc. : même course que tout le flow (R1C4 Prix Allez France, Saint-Cloud), infos de la page course
  { id: '452:84599', flag: 'fr', venue: 'Saint-Cloud', right: { timer: '3 min' }, code: 'R1C4', name: 'Prix Allez France', infos: 'Plat • 2100m • 9 partants', lastCall: true },
  { id: 'I1344:150986;1:13712', flag: 'fr', venue: 'Deauville', right: { timer: '00:00' }, code: 'R4C7', name: 'Prix De La Roque' },
  { id: 'I1344:150986;1:13713', flag: 'fr', venue: 'Cagnes-Sur-Mer', right: { tag: 'Player name' }, code: 'R4C3', name: 'Prix de Syracuse' },
  { id: 'I1344:150986;1:13714', flag: 'cl', venue: 'Santiago', right: { tag: '18h31' }, code: 'R4C2', name: 'Prix Imagina' },
]

/** Carte course blanche (Race) — cliquable quand onOpen est fourni (carte Last Call) */
function RaceCard({ race, onOpen }: { race: Race; onOpen?: () => void }) {
  const clic = onOpen ? {
    role: 'button', tabIndex: 0, onClick: onOpen,
    onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } },
  } : {}
  return (
    <div {...clic} className={`bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[320px]${onOpen ? ' cursor-pointer select-none outline-none transition-transform duration-100 active:scale-[0.98]' : ''}`} data-node-id={race.id} data-name="Race">
      <div className="content-stretch flex gap-[8px] items-center justify-center pt-[12px] px-[12px] relative shrink-0 w-full" data-name="Scoreboard / Match info">
        <League flag={race.flag} venue={race.venue} color="text-[#555b69]" />
        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-name="Match info / Right">
          {race.lastCall && <img alt="Last Call" src="/figma/fond-v4/lc-logo-2026.svg" className="block h-[20px] w-[33px] max-w-none shrink-0" />}
          {'timer' in race.right ? <Timer label={race.right.timer} /> : <NeutralTag label={race.right.tag} />}
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[12px] relative shrink-0 w-full" data-name="content">
        <Course code={race.code} name={race.name} nameColor="text-[#050512]" />
        <Infos icon={`${A}/race-harness.svg`} text={race.infos ?? 'Attelé • 2925m • 14 partants'} color="text-[#555b69]" />
      </div>
    </div>
  )
}

export default function Now({ onOpenRace }: { onOpenRace?: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full" data-node-id="I1344:150986;1:13705" data-name="now">
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I1344:150986;1:13706" data-name="title">
        <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[20px] relative shrink-0 text-[#050512] text-[16px] tracking-[0.3px] whitespace-nowrap`} data-node-id="I1344:150986;1:13707" style={NUM}>
          Maintenant
        </p>
        <div className="content-stretch flex gap-[4px] items-center justify-center overflow-clip py-[8px] relative rounded-[8px] shrink-0 cursor-pointer" data-node-id="I1344:150986;1:13708" data-name="GhostPrimary">
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="text">
            <p className={`[word-break:break-word] ${FF} ${BOLD} leading-[16px] relative shrink-0 text-[#d2161e] text-[12px] text-center whitespace-nowrap`} style={NUM}>
              Voir tout
            </p>
          </div>
        </div>
      </div>
      <div
        className="content-stretch flex gap-[12px] items-start relative shrink-0 overflow-x-auto no-scrollbar -mx-[12px] px-[12px] w-[393px]"
        data-node-id="I1344:150986;1:13709"
        data-name="cards"
      >
        {RACES.map((r) => (
          <RaceCard key={r.id} race={r} onOpen={r.lastCall ? onOpenRace : undefined} />
        ))}
      </div>
    </div>
  )
}
