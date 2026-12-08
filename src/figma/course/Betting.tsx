// Figma « Betting » (P2 Page course) — node I1351:159796;1:14044 (369×1574)
// title (« Choisis tes chevaux » + Trier numéro) + list de 10 « Carte cheval » (DS), cotes « Betting main » sélectionnables.
import { useState } from 'react'

const A = '/figma/course/betting'
const FF = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const NUM = { fontFeatureSettings: '"lnum" 1, "tnum" 1' } as const
const ID = 'I1351:159796;1:14044'

type Perf = { t: string; ok: boolean }
const PERFS: Perf[] = [
  { t: '2a', ok: true }, { t: '1a', ok: true }, { t: 'Da', ok: false }, { t: '5a', ok: false },
  { t: '3a', ok: true }, { t: '1a', ok: true }, { t: '4a', ok: false },
]

type RunnerData = {
  id: string // suffixe du node Figma de la carte
  num: string
  name: string
  jockey: string
  win: string
  place: string
  width: number
  outsider?: boolean
}

const RUNNERS: RunnerData[] = [
  { id: '5575:15232', num: '1', name: 'Cankoura', jockey: 'Barzalona M.', win: '3,0', place: '2,4', width: 345 },
  { id: '5575:15331', num: '2', name: 'Indalimos', jockey: 'Pouchin A.', win: '10,5', place: '2,4', width: 349 },
  { id: '5575:15430', num: '3', name: 'Light The Ghost', jockey: 'Grandin Mar.', win: '30,7', place: '2,4', width: 349 },
  { id: '5575:15529', num: '4', name: 'Tajlina', jockey: 'Lecoeuvre C.', win: '6,0', place: '2,4', width: 346 },
  { id: '5575:15628', num: '5', name: 'Riyabovka', jockey: 'Pasquier S.', win: '23,0', place: '2,4', width: 349 },
  { id: '5575:15727', num: '7', name: 'Pegasus', jockey: 'Mary P.Ed', win: '999', place: '2,4', width: 349 },
  { id: '5575:15826', num: '7', name: 'Looping Griff', jockey: 'Mottier M.', win: '999', place: '2,4', width: 349 },
  { id: '5575:15925', num: '7', name: 'History De Beaugard', jockey: 'Roger Mlle Cl.', win: '999', place: '2,4', width: 360, outsider: true },
  { id: '5575:16035', num: '7', name: 'L’ami De Lancour', jockey: 'Vanacker N.', win: '999', place: '2,4', width: 360, outsider: true },
  { id: '5575:16145', num: '7', name: 'L’amiral Digeo', jockey: 'Collette A.', win: '999', place: '2,4', width: 349 },
]

/** DS « Betting main » (Postion=Center) — State Default / Selected */
function BettingMain({ label, value, selected, onClick }: { label: string; value: string; selected: boolean; onClick: () => void }) {
  const fg = selected ? 'text-[#ffcc00]' : 'text-[#050512]'
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[86px]" data-name="Betting main">
      <button
        type="button"
        onClick={onClick}
        className={`${selected ? 'bg-[#161a2e] border-[#ffcc00]' : 'bg-[#fc0] border-[rgba(117,132,158,0.1)]'} border border-solid cursor-pointer drop-shadow-[0px_1px_1px_rgba(5,5,18,0.1)] flex flex-col h-[40px] items-start p-0 relative rounded-[8px] shrink-0 w-full`}
        data-name="Button"
      >
        <div className={`content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px px-[8px] relative ${fg} text-center w-full whitespace-nowrap`} data-name="copy">
          <p className={`${FF} font-medium leading-[12px] overflow-hidden relative shrink-0 text-[10px] text-ellipsis w-full`} style={NUM}>
            {label}
          </p>
          <p className={`${FF} font-[800] italic leading-[20px] overflow-hidden relative shrink-0 text-[18px] tracking-[0.2px] text-ellipsis w-full`} style={NUM}>
            {value}
          </p>
        </div>
      </button>
    </div>
  )
}

function PerfTag({ t, ok }: Perf) {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Performances tags">
      <div className={`${ok ? 'bg-[#e6f5ef]' : 'bg-[#eff0f1]'} content-stretch flex gap-[2px] items-center justify-center min-h-[20px] px-[4px] py-[2px] relative rounded-[4px] shrink-0 w-[22px]`} data-name="Tag">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
          <p className={`${FF} font-medium leading-[16px] relative shrink-0 ${ok ? 'text-[#018c54]' : 'text-[#555b69]'} text-[12px] text-center whitespace-nowrap`} style={NUM}>
            {t}
          </p>
        </div>
      </div>
    </div>
  )
}

const OUTSIDER_BG =
  'linear-gradient(232.94947215871068deg, rgba(149, 0, 255, 0.4) 18.084%, rgba(255, 255, 255, 0) 56.993%), linear-gradient(90deg, #fff 0%, #fff 100%)'
// Contour « GRADIENT_ANGULAR » Figma échantillonné tous les 2,5° via la gradientTransform Figma
const OUTSIDER_STROKE =
  'conic-gradient(at 54.93% 31.62%, rgba(209,145,255,0.43) 0deg, rgba(208,143,255,0.44) 2.5deg, rgba(207,141,255,0.45) 5deg, rgba(206,139,255,0.45) 7.5deg, rgba(206,137,255,0.46) 10deg, rgba(205,135,255,0.47) 12.5deg, rgba(204,133,255,0.48) 15deg, rgba(203,131,255,0.48) 17.5deg, rgba(202,129,255,0.49) 20deg, rgba(202,127,255,0.50) 22.5deg, rgba(201,125,255,0.51) 25deg, rgba(200,123,255,0.52) 27.5deg, rgba(199,120,255,0.53) 30deg, rgba(198,118,255,0.54) 32.5deg, rgba(197,115,255,0.55) 35deg, rgba(195,112,255,0.56) 37.5deg, rgba(194,109,255,0.57) 40deg, rgba(193,106,255,0.58) 42.5deg, rgba(192,103,255,0.59) 45deg, rgba(190,99,255,0.61) 47.5deg, rgba(188,96,255,0.62) 50deg, rgba(187,91,255,0.64) 52.5deg, rgba(185,87,255,0.66) 55deg, rgba(183,82,255,0.68) 57.5deg, rgba(180,76,255,0.70) 60deg, rgba(178,70,255,0.72) 62.5deg, rgba(175,63,255,0.75) 65deg, rgba(172,56,255,0.78) 67.5deg, rgba(168,47,255,0.81) 70deg, rgba(164,37,255,0.85) 72.5deg, rgba(160,27,255,0.89) 75deg, rgba(155,15,255,0.94) 77.5deg, rgba(149,2,255,0.99) 80deg, rgba(146,7,255,1.00) 82.5deg, rgba(142,17,255,1.00) 85deg, rgba(138,27,255,1.00) 87.5deg, rgba(135,37,255,1.00) 90deg, rgba(131,47,255,1.00) 92.5deg, rgba(128,57,255,1.00) 95deg, rgba(124,66,255,1.00) 97.5deg, rgba(121,74,255,1.00) 100deg, rgba(119,81,255,1.00) 102.5deg, rgba(116,88,255,1.00) 105deg, rgba(114,94,255,1.00) 107.5deg, rgba(112,99,255,1.00) 110deg, rgba(110,104,255,1.00) 112.5deg, rgba(109,108,255,1.00) 115deg, rgba(107,112,255,1.00) 117.5deg, rgba(106,115,255,1.00) 120deg, rgba(105,119,255,1.00) 122.5deg, rgba(104,121,255,1.00) 125deg, rgba(103,124,255,1.00) 127.5deg, rgba(102,127,255,1.00) 130deg, rgba(101,129,255,1.00) 132.5deg, rgba(101,131,255,1.00) 135deg, rgba(100,133,255,1.00) 137.5deg, rgba(99,135,255,1.00) 140deg, rgba(98,136,255,1.00) 142.5deg, rgba(98,138,255,1.00) 145deg, rgba(97,140,255,1.00) 147.5deg, rgba(97,141,255,1.00) 150deg, rgba(96,143,255,1.00) 152.5deg, rgba(96,144,255,1.00) 155deg, rgba(95,145,255,1.00) 157.5deg, rgba(95,147,255,1.00) 160deg, rgba(94,148,255,1.00) 162.5deg, rgba(94,149,255,1.00) 165deg, rgba(93,150,255,1.00) 167.5deg, rgba(93,152,255,1.00) 170deg, rgba(93,153,255,1.00) 172.5deg, rgba(92,154,255,1.00) 175deg, rgba(92,155,255,1.00) 177.5deg, rgba(94,157,255,0.99) 180deg, rgba(97,159,255,0.97) 182.5deg, rgba(100,161,255,0.95) 185deg, rgba(104,163,255,0.92) 187.5deg, rgba(107,165,255,0.90) 190deg, rgba(111,167,255,0.88) 192.5deg, rgba(114,169,255,0.86) 195deg, rgba(118,171,255,0.84) 197.5deg, rgba(122,174,255,0.82) 200deg, rgba(125,176,255,0.79) 202.5deg, rgba(129,178,255,0.77) 205deg, rgba(133,181,255,0.74) 207.5deg, rgba(138,184,255,0.72) 210deg, rgba(142,186,255,0.69) 212.5deg, rgba(147,189,255,0.66) 215deg, rgba(152,192,255,0.63) 217.5deg, rgba(157,195,255,0.60) 220deg, rgba(163,199,255,0.56) 222.5deg, rgba(169,203,255,0.53) 225deg, rgba(175,206,255,0.49) 227.5deg, rgba(182,211,255,0.44) 230deg, rgba(190,215,255,0.40) 232.5deg, rgba(198,220,255,0.34) 235deg, rgba(207,226,255,0.29) 237.5deg, rgba(217,232,255,0.23) 240deg, rgba(229,239,255,0.16) 242.5deg, rgba(241,246,255,0.08) 245deg, rgba(255,255,255,0.00) 247.5deg, rgba(255,255,255,0.00) 250deg, rgba(255,255,255,0.00) 252.5deg, rgba(255,255,255,0.00) 255deg, rgba(255,255,255,0.00) 257.5deg, rgba(255,255,255,0.00) 260deg, rgba(255,255,255,0.00) 262.5deg, rgba(255,255,255,0.00) 265deg, rgba(255,255,255,0.00) 267.5deg, rgba(255,255,255,0.00) 270deg, rgba(255,255,255,0.00) 272.5deg, rgba(255,255,255,0.00) 275deg, rgba(255,255,255,0.00) 277.5deg, rgba(255,255,255,0.00) 280deg, rgba(255,255,255,0.00) 282.5deg, rgba(253,251,255,0.01) 285deg, rgba(249,242,255,0.05) 287.5deg, rgba(246,234,255,0.08) 290deg, rgba(243,226,255,0.11) 292.5deg, rgba(240,220,255,0.14) 295deg, rgba(238,214,255,0.16) 297.5deg, rgba(235,208,255,0.18) 300deg, rgba(233,203,255,0.20) 302.5deg, rgba(231,199,255,0.22) 305deg, rgba(230,195,255,0.23) 307.5deg, rgba(228,191,255,0.25) 310deg, rgba(227,188,255,0.26) 312.5deg, rgba(225,184,255,0.28) 315deg, rgba(224,181,255,0.29) 317.5deg, rgba(223,178,255,0.30) 320deg, rgba(222,176,255,0.31) 322.5deg, rgba(221,173,255,0.32) 325deg, rgba(220,171,255,0.33) 327.5deg, rgba(219,168,255,0.34) 330deg, rgba(218,166,255,0.35) 332.5deg, rgba(217,164,255,0.36) 335deg, rgba(216,162,255,0.36) 337.5deg, rgba(215,160,255,0.37) 340deg, rgba(214,158,255,0.38) 342.5deg, rgba(213,156,255,0.39) 345deg, rgba(213,154,255,0.39) 347.5deg, rgba(212,152,255,0.40) 350deg, rgba(211,150,255,0.41) 352.5deg, rgba(210,148,255,0.42) 355deg, rgba(210,146,255,0.42) 357.5deg, rgba(209,145,255,0.43) 360deg)'

/** DS « Carte cheval » */
function Runner({ r, sel, toggle }: { r: RunnerData; sel: Record<string, boolean>; toggle: (k: string) => void }) {
  const kWin = `${r.id}-win`
  const kPlace = `${r.id}-place`
  return (
    <div
      className={`${r.outsider ? '' : 'bg-white'} content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shadow-[0px_2px_10px_0px_rgba(23,43,77,0.09)] shrink-0`}
      style={{ width: r.width, backgroundImage: r.outsider ? OUTSIDER_BG : undefined }}
      data-node-id={`${ID};${r.id}`}
      data-name="Carte cheval"
    >
      <div className="content-stretch flex gap-[12px] h-[112px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-name="Top">
        <div className={`content-stretch flex flex-col ${r.outsider ? 'h-[88px] justify-center' : ''} items-center overflow-clip pt-[34px] relative shrink-0`} data-name="Left">
          <div className="h-[56px] overflow-clip relative rounded-[10px] shrink-0 w-[46px]" data-name="Vignette casaque">
            <div className="absolute h-[45px] left-[4px] top-[5px] w-[37.931px]">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={`${A}/casaque.png`} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] h-[74px] items-start overflow-clip relative shrink-0" data-name="Infos">
          <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Jockey name">
            <p className={`${FF} font-bold leading-[20px] max-w-[138px] overflow-hidden relative shrink-0 text-[18px] text-[#050512] text-ellipsis tracking-[-0.4px] whitespace-nowrap`} style={NUM}>
              {r.name}
            </p>
            <div className="relative shrink-0 size-[20px]" data-name="horseshoe_none_front">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/horseshoe-none-front.svg`} />
            </div>
          </div>
          <div className="content-center flex flex-wrap gap-[2px] items-center relative shrink-0" data-name="perfs">
            {PERFS.map((p, i) => <PerfTag key={i} {...p} />)}
          </div>
          <p className={`${FF} font-medium leading-[16px] relative shrink-0 text-[#555b69] text-[12px] whitespace-nowrap`} style={NUM}>
            F6 · 2 700m · 61 055 €
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip relative shrink-0 w-[89px]" data-name="Cotes">
          <BettingMain label="Gagnant" value={r.win} selected={!!sel[kWin]} onClick={() => toggle(kWin)} />
          <BettingMain label="Placé" value={r.place} selected={!!sel[kPlace]} onClick={() => toggle(kPlace)} />
        </div>
      </div>
      <div className="bg-[#eff0f1] h-px relative shrink-0 w-full" data-name="divider" />
      <div className="content-stretch flex items-center justify-between overflow-clip px-[12px] py-[4px] relative shrink-0 w-full" data-name="Bottom">
        <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px py-[2px] relative" data-name="league">
          <div className="relative shrink-0 size-[12px]" data-name="jockey">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/jockey.svg`} />
          </div>
          <p className={`${FF} font-bold leading-[16px] overflow-hidden relative flex-[1_0_0] min-w-px text-[#050512] text-[12px] text-ellipsis whitespace-nowrap`} style={NUM}>
            {r.jockey}
          </p>
        </div>
        <div className="content-stretch flex gap-[4px] items-center justify-end overflow-clip relative shrink-0" data-name="tag trainer">
          <div className="content-stretch flex gap-[4px] h-[20px] items-center justify-end min-h-[20px] p-[4px] relative rounded-[4px] shrink-0" data-name="Tag">
            <div className="relative shrink-0 size-[12px]" data-name="pronostics">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/pronostics.svg`} />
            </div>
            <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-name="trainer">
              <p className={`${FF} font-medium leading-[16px] max-w-[86px] overflow-hidden relative shrink-0 text-[#050512] text-[12px] text-ellipsis text-right whitespace-nowrap`} style={NUM}>
                Robert J.
              </p>
              <div className="relative shrink-0 size-[16px]" data-name="trustful">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/trustful.svg`} />
              </div>
            </div>
          </div>
        </div>
      </div>
      {r.outsider && (
        <div className="absolute content-stretch flex items-center left-[76px] top-[86px]" data-name="Smart tipster tags">
          <div className="bg-gradient-to-r from-[#5c9cff] to-[#9500ff] content-stretch flex items-center min-h-[20px] pl-[16px] pr-[2px] relative rounded-[4px] shrink-0" data-name="Tag">
            <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
              <p className="font-['Betclic'] font-[800] italic leading-[16px] min-w-[12px] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap">
                OUTSIDER
              </p>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute left-[-15.5px] size-[32px] top-1/2" data-name="smart_tipster">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={`${A}/smart-tipster.svg`} />
          </div>
        </div>
      )}
      {/* Contour intérieur (stroke INSIDE Figma, hors layout) */}
      {r.outsider ? (
        <div
          className="absolute inset-0 pointer-events-none rounded-[16px]"
          style={{
            padding: 1,
            background: OUTSIDER_STROKE,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
      ) : (
        <div className="absolute border border-[#eff0f1] border-solid inset-0 pointer-events-none rounded-[16px]" />
      )}
      <div
        className={`absolute bg-[#050512] content-stretch flex h-[42px] items-center justify-center left-0 ${r.outsider ? 'top-[1px]' : 'top-0'} overflow-clip rounded-br-[16px] rounded-tl-[16px] w-[44px]`}
        data-name="Numéro card"
      >
        {/* Betclic Condensed Bold droit indisponible (fichier italique seul) : redressé par skew */}
        <div className="flex h-[24px] items-center justify-center overflow-hidden relative shrink-0 w-[14px] [transform:skewX(11deg)]">
          <p
            className="bg-clip-text font-['Betclic_Condensed'] font-bold leading-[32px] relative shrink-0 text-[28px] text-[transparent] text-center [text-shadow:0px_1px_0px_rgba(5,5,18,0.1)] uppercase whitespace-nowrap"
            style={{ backgroundImage: 'linear-gradient(0deg, rgba(5, 5, 18, 0.05) 50%, rgba(5, 5, 18, 0) 50.521%), linear-gradient(90deg, #fff 0%, #fff 100%)', WebkitBackgroundClip: 'text' }}
          >
            {r.num}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Betting() {
  const [sel, setSel] = useState<Record<string, boolean>>({})
  const toggle = (k: string) => setSel((s) => ({ ...s, [k]: !s[k] }))
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start relative rounded-[16px] size-full" data-node-id={ID} data-name="Betting">
      <div className="bg-white content-stretch flex h-[44px] items-center justify-between px-[12px] relative rounded-[16px] shrink-0 w-full" data-node-id={`${ID};5572:14517`} data-name="title">
        <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px relative" data-name="copy">
          <p className={`flex-[1_0_0] ${FF} font-bold leading-[20px] min-w-px relative text-[#050512] text-[16px] tracking-[0.3px]`} style={NUM}>
            Choisis tes chevaux
          </p>
        </div>
        <div className="content-stretch flex gap-[4px] items-center justify-end overflow-clip py-[12px] relative rounded-[8px] shrink-0" data-name="GhostPrimary">
          <p className={`${FF} font-bold leading-[20px] relative shrink-0 text-[#d2161e] text-[14px] text-center tracking-[0.15px] whitespace-nowrap`} style={NUM}>
            Trier numéro
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[12px] items-center px-[12px] relative shrink-0 w-full" data-node-id={`${ID};5572:14522`} data-name="list">
        {RUNNERS.map((r) => (
          <Runner key={r.id} r={r} sel={sel} toggle={toggle} />
        ))}
      </div>
    </div>
  )
}
