import type { ReactNode } from 'react'

// Carte de pari « Simple » (Mes paris) — Figma I1187:204955;1:13774 (et 1:13775…1:13778)
const A = '/figma/mesparis'
const imgLine = `${A}/line.svg`
const imgMarkets = `${A}/markets-bet.svg`
const FF = { fontFeatureSettings: '"lnum" 1, "tnum" 1' } as const
const body = 'font-[family-name:var(--font\\/family\\/bodytext)]'

function Separator() {
  return (
    <div className="h-0 relative shrink-0 w-full" data-name="separator">
      <div className="absolute bottom-full left-0 right-0 top-0" data-name="line">
        <div className="absolute inset-[-1px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine} />
        </div>
      </div>
    </div>
  )
}

export function NumTag({ n }: { n: number }) {
  return (
    <div className="bg-[#eff0f1] content-stretch flex items-center justify-center min-h-[20px] px-[2px] relative rounded-[4px] shrink-0 min-w-[20px]" data-name="Tag">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[2px] relative shrink-0" data-name="Label-padding">
        <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/bold)] leading-[20px] min-w-[12px] relative shrink-0 text-[#555b69] text-[14px] tracking-[0.15px] text-center whitespace-nowrap`} style={FF}>
          {n}
        </p>
      </div>
    </div>
  )
}

export type BetCardProps = {
  onCancel?: () => void
  nodeId: string
  course: string
  race: string
  time?: string
  market: string
  /** Groupes (numéro, nom(s)) affichés après le nom du marché. */
  selection: { n: number; name: string }[]
  stake: string
  combinations?: number
  tag?: ReactNode
  /** Remplace la liste de chevaux (ex. pari Last Call : « [4] chevaux · Sélection IA »). */
  selectionNode?: ReactNode
  /** nom de marché DS par type de pari (couleur + fer à cheval) ; défaut : Duo placé bleu */
  marketColor?: string
  marketIcon?: string
  reference?: string
}

export default function BetCard({ nodeId, course, race, time = 'Aujourd’hui 13h10', market, selection, stake, combinations = 1, tag, onCancel, selectionNode, marketColor, marketIcon, reference = 'Réf 61f11bd65e2e7e2f89794bb7 - 26/04/22 10:15' }: BetCardProps) {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative rounded-[16px] shrink-0 w-full" data-node-id={nodeId} data-name="Simple">
      <div className="content-stretch flex gap-[8px] items-center p-[12px] relative shrink-0 w-full" data-name="title">
        <div className={`[word-break:break-word] flex flex-[1_0_0] flex-col ${body} font-[var(--font\\/weight\\/medium)] justify-center leading-[0] min-w-px relative text-[#555b69] text-[14px] tracking-[0.15px]`} style={FF}>
          <p className="leading-[20px]">{course}</p>
        </div>
      </div>
      {tag}
      <Separator />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[12px] relative shrink-0 w-full" data-name="List bet turf">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="players">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="match_text">
            <div className={`[word-break:break-word] flex flex-col ${body} font-[var(--font\\/weight\\/bold)] justify-center leading-[0] relative shrink-0 text-[#050512] text-[16px] tracking-[0.3px] w-full`} style={FF}>
              <p className="leading-[20px]">{race}</p>
            </div>
          </div>
          <div className={`[word-break:break-word] flex flex-col ${body} font-[var(--font\\/weight\\/medium)] justify-center leading-[0] relative shrink-0 text-[#555b69] text-[12px] text-right whitespace-nowrap`} style={FF}>
            <p className="leading-[16px]">{time}</p>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="selection">
          <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-start min-w-px relative" data-name="selection_label">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Market name">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Markets">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={marketIcon ?? imgMarkets} />
              </div>
              <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-[#00c2ff] text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} style={{ ...FF, ...(marketColor ? { color: marketColor } : {}) }}>
                {market} :
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-w-px overflow-clip relative" data-name="Selection">
              {selectionNode ?? selection.map((h, i) => (
                <div key={i} className="contents">
                  <NumTag n={h.n} />
                  <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/medium)] leading-[20px] overflow-hidden relative shrink-0 text-[14px] tracking-[0.3px] text-[#050512] text-ellipsis whitespace-nowrap`} style={FF}>
                    {h.name}{i < selection.length - 1 ? ' ·' : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Separator />
      <div className="content-stretch flex flex-col gap-[12px] items-start p-[12px] relative shrink-0 w-full" data-name="money">
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="money_content">
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="stake">
            <p className={`[word-break:break-word] flex-[1_0_0] ${body} font-[var(--font\\/weight\\/medium)] leading-[20px] min-w-px relative text-[#050512] text-[14px] tracking-[0.15px]`} style={FF}>
              Combinaisons
            </p>
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
              <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/medium)] leading-[20px] relative shrink-0 text-[#050512] text-[14px] tracking-[0.15px] text-right whitespace-nowrap`} style={FF}>
                {combinations}
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="winnings">
            <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="left">
              <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/medium)] leading-[20px] relative shrink-0 text-[#050512] text-[16px] tracking-[0.3px] whitespace-nowrap`} style={FF}>
                Mise totale
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-end min-w-px relative" data-name="number">
              <p className="[word-break:break-word] font-['Betclic_Condensed'] font-bold italic leading-[24px] relative shrink-0 text-[#050512] text-[22px] text-right whitespace-nowrap">
                {stake}
              </p>
            </div>
          </div>
        </div>
        <div role="button" tabIndex={0} onClick={onCancel} className="bg-[rgba(5,5,18,0.1)] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[8px] shrink-0 w-full cursor-pointer active:bg-[rgba(5,5,18,0.16)]" data-name="ButtonTertiary">
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="text">
            <p className={`[word-break:break-word] ${body} font-[var(--font\\/weight\\/bold)] leading-[20px] relative shrink-0 text-black text-[16px] tracking-[0.3px] text-center whitespace-nowrap`} style={FF}>
              Annuler ce pari
            </p>
          </div>
        </div>
      </div>
      <Separator />
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[12px] py-[8px] relative rounded-bl-[16px] rounded-br-[16px] shrink-0 w-full" data-name="footer">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[327px]" data-name="ref">
          <p className={`[word-break:break-word] flex-[1_0_0] ${body} font-[var(--font\\/weight\\/medium)] leading-[16px] min-w-px relative text-[#6a7488] text-[12px]`} style={FF}>
            {reference}
          </p>
        </div>
      </div>
    </div>
  )
}
