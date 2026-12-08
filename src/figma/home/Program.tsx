import type { ReactNode } from 'react'

/** Programme du jour — Figma I1344:150986;1:13715 « program » (369×580). */
const A = '/figma/home/program'
const BODY = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const TNUM = { fontFeatureSettings: '"lnum" 1, "tnum" 1' }

type Flag = 'fr' | 'en' | 'cl'
type Tone = 'dark' | 'light'

function FlagIcon({ flag }: { flag: Flag }) {
  const [ov, sl] =
    flag === 'fr'
      ? ['flag-ellipse-overlay.svg', 'flag-ellipse-softlight.svg']
      : ['flag-ellipse-overlay-2.svg', 'flag-ellipse-softlight-2.svg']
  return (
    <div className="relative shrink-0 size-[16px]" data-name={`flag_${flag}`}>
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-${flag}.svg`} />
      {flag === 'cl' && (
        <div className="absolute inset-[17.39%_56.52%_56.53%_16.05%]" data-name="Shape">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/flag-cl-star.svg`} />
        </div>
      )}
      <div className="absolute inset-0 mix-blend-overlay" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${ov}`} />
      </div>
      <div className="absolute inset-0 mix-blend-soft-light" data-name="Ellipse">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${sl}`} />
      </div>
    </div>
  )
}

/** Tag small (12 px medium) — « Annulée », « 11h50 • Terminée », « 18h31 ». */
function SmallTag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <div
      className={`${tone === 'dark' ? 'bg-[#555b69]' : 'bg-[#eff0f1]'} content-stretch flex items-center min-h-[20px] p-[2px] relative rounded-[4px] shrink-0`}
      data-name="Tag"
    >
      <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
        <p
          className={`${BODY} font-[var(--font\\/weight\\/medium)] leading-[16px] relative shrink-0 ${tone === 'dark' ? 'text-white' : 'text-[#555b69]'} text-[12px] text-center whitespace-nowrap`}
          style={TNUM}
        >
          {children}
        </p>
      </div>
    </div>
  )
}

function StateLabel({ children }: { children: ReactNode }) {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className={`${BODY} font-[var(--font\\/weight\\/medium)] leading-[16px] relative shrink-0 text-[#050512] text-[12px] text-center whitespace-nowrap`} style={TNUM}>
        {children}
      </p>
    </div>
  )
}

type State =
  | { kind: 'timer'; race: string; time: string; color: string }
  | { kind: 'tag'; tone: Tone; text: string }
  | { kind: 'labelTag'; race: string; text: string }

type ReunionProps = {
  id: string
  flag: Flag
  market?: 'quinte_ordre' | 'quinte'
  num: string
  numTone: Tone
  venue: string
  venueColor: string
  icons: string[]
  courses: string
  state: State
}

function Reunion({ id, flag, market, num, numTone, venue, venueColor, icons, courses, state }: ReunionProps) {
  return (
    <div
      className="bg-white content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-w-px overflow-clip p-[12px] relative rounded-[16px]"
      data-node-id={id}
      data-name="Reunion"
    >
      <div className="content-stretch flex h-[20px] items-center justify-between relative shrink-0 w-full" data-name="header">
        <FlagIcon flag={flag} />
        {market ? (
          <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="quinté + boost">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Markets">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${market === 'quinte_ordre' ? 'markets-r1.svg' : 'markets.svg'}`} />
            </div>
          </div>
        ) : (
          <div className="relative shrink-0 size-[20px]" data-name="quinté + boost" />
        )}
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-full" data-name="content">
        <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0" data-name="course">
          <div
            className={`${numTone === 'dark' ? 'bg-[#555b69]' : 'bg-[#eff0f1]'} content-stretch flex gap-[2px] items-center min-h-[24px] px-[4px] py-[2px] relative rounded-[4px] shrink-0`}
            data-name="Tag"
          >
            <p
              className={`${BODY} font-[var(--font\\/weight\\/bold)] leading-[20px] min-w-[14px] relative shrink-0 ${numTone === 'dark' ? 'text-white' : 'text-[#555b69]'} text-[16px] text-center whitespace-nowrap`}
              style={TNUM}
            >
              {num}
            </p>
          </div>
          <p
            className={`${BODY} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-[16px] text-center w-[146px]`}
            style={{ ...TNUM, color: venueColor }}
          >
            {venue}
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative rounded-[8px] shrink-0" data-name="infos">
          <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="reunions_information">
            <div className="content-stretch flex items-start relative shrink-0" data-name="icons">
              {icons.map((ic, i) => (
                <div key={i} className="relative shrink-0 size-[20px]" data-name={ic}>
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${ic}.svg`} />
                </div>
              ))}
            </div>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="text">
              <div className="relative shrink-0 size-[3px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/dot.svg`} />
              </div>
              <p className={`${BODY} font-[var(--font\\/weight\\/medium)] leading-[16px] relative shrink-0 text-[#555b69] text-[12px] text-center whitespace-nowrap`} style={TNUM}>
                {courses}
              </p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-[146px]" data-name="separator">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={`${A}/separator.svg`} />
            </div>
          </div>
          {state.kind === 'tag' ? (
            <SmallTag tone={state.tone}>{state.text}</SmallTag>
          ) : (
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="state">
              <StateLabel>{state.race}</StateLabel>
              {state.kind === 'timer' ? (
                <div className="content-stretch flex items-center px-[4px] relative rounded-[4px] shrink-0" style={{ background: state.color }} data-name="Timer">
                  <p className={`${BODY} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-white text-[14px] text-center whitespace-nowrap`} style={TNUM}>
                    {state.time}
                  </p>
                </div>
              ) : (
                <SmallTag tone="light">{state.text}</SmallTag>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const PRIMARY = '#050512'
const SECONDARY = '#555b69'
const TERTIARY = '#6a7488'

const ROWS: ReunionProps[][] = [
  [
    { id: 'I1344:150986;1:13726', flag: 'fr', market: 'quinte_ordre', num: 'R1', numTone: 'dark', venue: 'Deauville', venueColor: PRIMARY, icons: ['race-sprint'], courses: '8 courses', state: { kind: 'timer', race: 'C7 :', time: '29:13', color: '#e38110' } },
    { id: 'I1344:150986;1:13727', flag: 'en', num: 'R2', numTone: 'dark', venue: 'Bjerke', venueColor: TERTIARY, icons: ['race-harness'], courses: '6 courses', state: { kind: 'tag', tone: 'dark', text: 'Annulée' } },
  ],
  [
    { id: 'I1344:150986;1:13729', flag: 'fr', market: 'quinte', num: 'R3', numTone: 'light', venue: 'Argentan', venueColor: SECONDARY, icons: ['race-harness', 'race-mounted'], courses: '8 courses', state: { kind: 'tag', tone: 'light', text: '11h50 • Terminée' } },
    { id: 'I1344:150986;1:13730', flag: 'fr', market: 'quinte', num: 'R4', numTone: 'dark', venue: 'Cagnes-Sur-Mer', venueColor: PRIMARY, icons: ['race-harness', 'race-mounted'], courses: '8 courses', state: { kind: 'timer', race: 'C2 :', time: '15:03', color: '#e81e2b' } },
  ],
  [
    { id: 'I1344:150986;1:13732', flag: 'cl', num: 'R5', numTone: 'dark', venue: 'Santiago', venueColor: PRIMARY, icons: ['race-sprint'], courses: '8 courses', state: { kind: 'labelTag', race: 'C1 :', text: '18h31' } },
    { id: 'I1344:150986;1:13733', flag: 'fr', num: 'R6', numTone: 'light', venue: 'Kempton', venueColor: SECONDARY, icons: ['race-obstacles'], courses: '7 courses', state: { kind: 'tag', tone: 'light', text: '12h00 • Terminée' } },
  ],
]

export default function Program() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full" data-node-id="I1344:150986;1:13715" data-name="program">
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="I1344:150986;1:13716" data-name="title">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="left">
          <button type="button" className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[8px] shrink-0 size-[32px]" data-name="IconButtonGhostPrimary">
            <div className="relative shrink-0 size-[20px]" data-name="calendar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/calendar.svg`} />
            </div>
          </button>
          <p className={`${BODY} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-[#050512] text-[16px] whitespace-nowrap`} style={TNUM}>
            Programme du 26 décembre
          </p>
        </div>
        <div className="content-stretch flex items-start relative shrink-0" data-name="right">
          {['arrow-backward', 'arrow-forward'].map((ic) => (
            <button key={ic} type="button" className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[8px] shrink-0 size-[32px]" data-name="IconButtonGhostPrimary">
              <div className="relative shrink-0 size-[20px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/${ic}.svg`} />
              </div>
            </button>
          ))}
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="I1344:150986;1:13724" data-name="reunions">
        {ROWS.map((row, i) => (
          <div key={i} className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name={`l${i + 1}`}>
            {row.map((r) => (
              <Reunion key={r.id} {...r} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
