import { infosCourse, useCourse, type Course } from '../../courses'
import { FlagCl } from '../home/Now'
// P2 · bloc « Race » (Racepage) — Figma I1351:159796;1:14036 (393×202)
const A = "/figma/course/race";
const imgFlag = `${A}/flag-fr.svg`;
const imgEllipse = `${A}/flag-ellipse-overlay.svg`;
const imgEllipse1 = `${A}/flag-ellipse-softlight.svg`;
const imgLine = `${A}/line.svg`;
const imgRaceHarness = `${A}/race-harness.svg`;
const imgInfoAlt = `${A}/info-alt.svg`;
const imgBetclicTv = `${A}/betclic-tv.svg`;

const body = "font-[family-name:var(--font\\/family\\/bodytext)]";
const nums = { fontFeatureSettings: '"lnum" 1, "tnum" 1' };

function FlagFrFrance({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="515:54105">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFlag} />
      <div className="absolute inset-0 mix-blend-overlay" data-node-id="515:54113" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
      </div>
      <div className="absolute inset-0 mix-blend-soft-light" data-node-id="515:54114" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
      </div>
    </div>
  );
}

const Drapeau = ({ c }: { c: Course }) => c.pays === 'cl' ? <FlagCl /> : <FlagFrFrance className="relative shrink-0 size-[16px]" />

function Separator({ id }: { id: string }) {
  return (
    <div className="h-0 relative shrink-0 w-full" data-node-id={id} data-name="separator">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="line">
        <div className="absolute inset-[-1px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine} />
        </div>
      </div>
    </div>
  );
}

export default function Race() {
  const c = useCourse()
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-node-id="I1351:159796;1:14036" data-name="Race">
      <div className="content-stretch flex gap-[8px] h-[44px] items-center justify-center px-[12px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;4613:59363" data-name="Scoreboard / Match info">
        <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[2px] relative" data-node-id="I1351:159796;1:14036;4613:59363;9543:7126" data-name="league">
          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1351:159796;1:14036;4613:59363;9543:7127" data-name="Match info / Icon competition">
            <Drapeau c={c} />
          </div>
          <div className={`flex flex-[1_0_0] flex-col ${body} font-[var(--font\\/weight\\/medium)] h-[16px] justify-center leading-[0] min-w-px overflow-hidden relative text-[#050512] text-[12px] text-ellipsis whitespace-nowrap`} data-node-id="I1351:159796;1:14036;4613:59363;9543:7128" style={nums}>
            <p className="leading-[16px] overflow-hidden text-[12px] text-ellipsis">{c.hippodrome}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-node-id="I1351:159796;1:14036;4613:59363;9543:7129" data-name="Match info / Right">
          <div className="bg-[#eff0f1] content-stretch flex gap-[2px] items-center min-h-[20px] px-[4px] py-[2px] relative rounded-[4px] shrink-0" data-node-id="I1351:159796;1:14036;4613:59363;9543:7129;9543:7201" data-name="Tag">
            <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
              <p className={`${body} font-[var(--font\\/weight\\/medium)] leading-[16px] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} data-node-id="I1351:159796;1:14036;4613:59363;9543:7129;9543:7201;19794:23502" style={nums}>
                {c.heure}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Separator id="I1351:159796;1:14036;3050:23113" />
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center py-[12px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;2225:5883" data-name="Scoreboard turf">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;2225:5883;3005:22833" data-name="name_race">
          <div className="bg-[#555b69] content-stretch flex gap-[2px] items-center min-h-[24px] px-[4px] py-[2px] relative rounded-[4px] shrink-0" data-node-id="I1351:159796;1:14036;2225:5883;3005:22834" data-name="Tag">
            <p className={`${body} font-[var(--font\\/weight\\/bold)] leading-[20px] min-w-[14px] relative shrink-0 text-white text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} data-node-id="I1351:159796;1:14036;2225:5883;3005:22834;19794:23652" style={nums}>
              {c.code}
            </p>
          </div>
          <div className={`flex flex-col ${body} font-[var(--font\\/weight\\/bold)] justify-center leading-[0] relative shrink-0 text-[#050512] text-[16px] tracking-[0.3px] whitespace-nowrap`} data-node-id="I1351:159796;1:14036;2225:5883;3005:22835" style={nums}>
            <p className="leading-[20px]">{c.nom}</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0" data-node-id="I1351:159796;1:14036;2225:5883;3005:22836" data-name="sublines">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;2225:5883;3005:22837" data-name="line-1">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1351:159796;1:14036;2225:5883;3005:22838" data-name="race_harness">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRaceHarness} />
            </div>
            <div className={`flex flex-col ${body} font-[var(--font\\/weight\\/medium)] justify-center leading-[0] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} data-node-id="I1351:159796;1:14036;2225:5883;3005:22839" style={nums}>
              <p className="leading-[16px]">{infosCourse(c)}</p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;2225:5883;3005:22840" data-name="line-2">
            <div className={`flex flex-col ${body} font-[var(--font\\/weight\\/medium)] justify-center leading-[0] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} data-node-id="I1351:159796;1:14036;2225:5883;3005:22841" style={nums}>
              <p className="leading-[16px]">{c.conditions}</p>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[4px] shrink-0 size-[20px]" data-node-id="I1351:159796;1:14036;2225:5883;3005:22842" data-name="IconButtonGhostSecondary">
              <div className="relative shrink-0 size-[16px]" data-node-id="I1351:159796;1:14036;2225:5883;3005:22842;19792:7218" data-name="info_alt">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInfoAlt} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Separator id="I1351:159796;1:14036;2225:5884" />
      <div className="content-stretch flex flex-col h-[60px] items-center relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;4612:59256" data-name="Scoreboard / Match page / Buttons">
        <Separator id="I1351:159796;1:14036;4612:59256;13866:6775" />
        <div className="content-stretch flex gap-[4px] items-start justify-center overflow-clip px-[12px] py-[4px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14036;4612:59256;13866:6740" data-name="buttons">
          <button type="button" className="cursor-pointer content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[8px] shrink-0" data-node-id="I1351:159796;1:14036;4612:59256;9543:7307" data-name="GhostPrimary">
            <div className="relative shrink-0 size-[20px]" data-node-id="I1351:159796;1:14036;4612:59256;9543:7307;19792:2460" data-name="betclic_tv">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBetclicTv} />
            </div>
            <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="text">
              <p className={`${body} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-[#d2161e] text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} data-node-id="I1351:159796;1:14036;4612:59256;9543:7307;19792:2462" style={nums}>
                Betclic TV
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

/** v4-8b · bloc « Race » State=Live (Figma 294:57723, flow v3 « 10 · Race page live ») : fond #161A2E, séparateurs #2D3143,
 *  textes blancs (70 % pour les sous-lignes), « 71’ • MT2 » + TV live en rouge, bouton « Betclic TV » vertical blanc.
 *  Données de course gardées identiques à la page avant départ (le Figma live garde les valeurs par défaut du DS).
 *  Icônes TV live et race_sprint exportées du Figma ; info et TV blanches = icônes de la page avant départ en blanc. */
const masque = (src: string, couleur: string, taille: number) => (
  <span aria-hidden className="block shrink-0" style={{ width: taille, height: taille, background: couleur, WebkitMask: `url(${src}) center/contain no-repeat`, mask: `url(${src}) center/contain no-repeat` }} />
)
const SepLive = () => <div className="h-px w-full shrink-0 bg-[#2d3143]" />

export function RaceLive({ chrono = '71’ • MT2' }: { chrono?: string }) {
  const c = useCourse()
  return (
    <div className="flex size-full flex-col items-center bg-[#161a2e]" data-node-id="294:57723" data-name="Race · Live">
      <div className="flex h-[44px] w-full shrink-0 items-center gap-[8px] px-[12px]">
        <div className="flex min-w-px flex-1 items-center gap-[4px] py-[2px]">
          <Drapeau c={c} />
          <p className={`${body} truncate text-[12px] font-medium leading-[16px] text-white/70`} style={nums}>{c.hippodrome}</p>
        </div>
        <div className="flex shrink-0 items-center gap-[4px]">
          <p className={`${body} whitespace-nowrap text-[12px] font-bold leading-[16px] text-[#ff4d59]`} style={nums}>{chrono}</p>
          <img alt="" src="/figma/course/live/tv-live.png" className="block size-[20px] max-w-none" />
        </div>
      </div>
      <SepLive />
      <div className="flex h-[98px] w-full shrink-0 flex-col items-center justify-center gap-[8px] py-[12px]">
        <div className="flex items-center justify-center gap-[8px]">
          <div className="flex min-h-[24px] items-center rounded-[4px] bg-[#555b69] px-[4px] py-[2px]">
            <p className={`${body} text-[16px] font-bold leading-[20px] tracking-[0.3px] text-white`} style={nums}>{c.code}</p>
          </div>
          <p className={`${body} whitespace-nowrap text-[16px] font-bold leading-[20px] tracking-[0.3px] text-white`} style={nums}>{c.nom}</p>
        </div>
        <div className="flex flex-col items-center gap-[2px]">
          <div className="flex items-center gap-[4px]">
            {c.discipline === 'Attelé' ? masque(imgRaceHarness, 'rgba(255,255,255,.7)', 20)
              : <img alt="" src="/figma/course/live/race-sprint.png" className="block size-[20px] max-w-none" />}
            <p className={`${body} whitespace-nowrap text-[12px] font-medium leading-[16px] text-white/70`} style={nums}>{infosCourse(c)}</p>
          </div>
          <div className="flex items-center gap-[4px]">
            <p className={`${body} whitespace-nowrap text-[12px] font-bold leading-[16px] text-white/70`} style={nums}>{c.conditions}</p>
            <span className="flex size-[20px] items-center justify-center">{masque(imgInfoAlt, '#fff', 16)}</span>
          </div>
        </div>
      </div>
      <SepLive />
      <div className="flex h-[60px] w-full shrink-0 items-start justify-center px-[12px] py-[4px]">
        <button type="button" className="flex cursor-pointer flex-col items-center gap-[4px] rounded-[8px] px-[16px] py-[8px] active:bg-white/10">
          {masque(imgBetclicTv, '#fff', 16)}
          <p className={`${body} whitespace-nowrap text-[12px] font-bold leading-[16px] text-white`} style={nums}>Betclic TV</p>
        </button>
      </div>
    </div>
  )
}
