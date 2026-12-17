import FondXP, { useDA, LogoLC } from '../components/FondXP'
import BoutonAide from '../components/BoutonAide'
import { useEffect } from 'react'
import StatusLegal from '../components/StatusLegal'
import TimerDepart from '../components/TimerDepart'
import { BET_TYPES_GRILLE, betInfo, choixChevaux, combinaisons, maxChevaux, type BetType, type MaxChevaux, type Pari } from '../pari'

/** « Choix du pari » — Figma Last-Call : Config A 27:21692 (type de pari seul)
 *  et Config B 27:21893 (type de pari + nombre de chevaux). Haut d'écran repris du prototype v1.
 *  v4 (15 déc., Figma 359:73449 / variante 377:20593) : timer DS à la place de la pastille course, nouveau texte d'intro,
 *  « N max » à côté de « Nombre de chevaux », encart combinaisons sur une ligne. */
const A = '/figma/config/'
const INK = 'var(--lc-ink, #2a0a6b)'
const betclic = "font-['Betclic'] font-extrabold italic leading-[normal]"
const sfBold = 'font-[family-name:var(--font\\/family\\/bodytext)] font-bold leading-[normal]'
const sfMed = 'font-[family-name:var(--font\\/family\\/bodytext)] font-medium'
const glass = 'absolute left-[16px] w-[361px] backdrop-blur-[8px] bg-gradient-to-b from-[rgba(255,255,255,0.12)] to-[rgba(255,255,255,0.05)] border border-solid border-[rgba(255,255,255,0.18)] rounded-[20px] overflow-clip'
const titre = { color: '#fff', WebkitTextStroke: `4px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 2px 0 ${INK}` } as const

/** Couleurs des icônes de market du DS (race page, Figma 359:74438) : Duo orange, Duo 4 vert, Tertio rouge, Quatrio rose, Quinté violet. */
const COULEUR_MARKET: Record<BetType, string> = { duo: '#e38110', duop: '#e38110', duoo: '#e38110', duo4: '#34ae7d', ter: '#e81e2b', tero: '#e81e2b', qua: '#ff0195', quao: '#ff0195', qui: '#b54cff' }

function Tile({ k, selected, onPick }: { k: BetType; selected: boolean; onPick: () => void }) {
  const t = betInfo(k)
  const sizeA = t.a === 'DUO' ? 'text-[14px]' : 'text-[13px]'
  const da = useDA()
  // 17 déc. (DA noir & or) : l'icône prend la couleur de son market, comme sur la race page du DS
  const masque = (c: string) => <span className="block size-[22px]" style={{ background: c, WebkitMask: `url(${A + t.icon}.svg) center/contain no-repeat`, mask: `url(${A + t.icon}.svg) center/contain no-repeat` }} />
  const icon = da !== 'smart-tipster' ? masque(COULEUR_MARKET[k]) : selected
    ? k === 'duo' // DA d'origine : icône Duo sélectionnée exportée en violet, les autres prennent l'encre
      ? <img alt="" src={A + '44f161cc628d13bf3b021500441666cf321257cb.svg'} className="block size-[22px] max-w-none" />
      : masque(INK)
    : <img alt="" src={A + t.icon + '.svg'} className="block size-[22px] max-w-none" />
  return (
    <button type="button" onClick={onPick} aria-pressed={selected} aria-label={t.label}
      className={`relative flex h-[66px] w-[77px] shrink-0 cursor-pointer flex-col items-center justify-center gap-[3px] overflow-clip rounded-[12px] transition-[transform,background-color] duration-150 active:scale-[0.96] ${selected ? 'bg-white shadow-[0px_2px_6px_0px_rgba(26,11,61,0.25)]' : 'border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(0,0,0,0.3)]'}`}>
      {icon}
      <p className={`${betclic} ${sizeA} whitespace-nowrap ${selected ? 'text-[var(--lc-ink)]' : 'text-white'}`}>{t.a}</p>
      {t.b && <p className={`${sfBold} whitespace-nowrap text-[10px] ${selected ? 'text-[var(--lc-ink)]' : 'text-white'}`}>{t.b}</p>}
    </button>
  )
}

function Badge({ n }: { n: number }) {
  return <div className="flex size-[22px] shrink-0 items-center justify-center rounded-[11px] bg-white"><p className={`${betclic} text-[13px] text-[var(--lc-ink)]`}>{n}</p></div>
}

const Grille = ({ type, set }: { type: BetType; set: (k: BetType) => void }) => (
  <div className="flex w-[331px] flex-wrap content-start items-start gap-[7px]">
    {BET_TYPES_GRILLE.map(b => <Tile key={b.k} k={b.k} selected={type === b.k} onPick={() => set(b.k)} />)}
  </div>
)

export default function Config({ variante, bouton = 'decouvrir', max = 'plus2', timer = 'chrono', pari, setPari, onClose, onLaunch }: {
  variante: 'A' | 'B'; bouton?: 'decouvrir' | 'parti'; max?: MaxChevaux; timer?: 'chrono' | 'imminent'; pari: Pari; setPari: (p: Partial<Pari>) => void; onClose: () => void; onLaunch: () => void
}) {
  const t = betInfo(pari.type)
  const nb = combinaisons(pari.type, pari.n)
  const nMax = maxChevaux(pari.type, max)
  // en repassant à « 4 max », un nombre choisi au-delà revient au maximum
  useEffect(() => { if (pari.n > nMax) setPari({ n: nMax }) }, [nMax])
  const choix = choixChevaux(pari.type, max)
  const da = useDA()
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062519]" data-node-id={variante === 'A' ? '27:21692' : '27:21893'}>
      <FondXP />
      {/* faisceaux lumineux de la DA Smart Tipster (masqués dans le Figma v4 noir nuit & or) */}
      {da === 'smart-tipster' && <>
        <div className="pointer-events-none absolute inset-[0_-11.2%_47.18%_39.95%]"><img alt="" src={A + 'a16d446a725f3407c9bc775a8f3a0fd78775f732.svg'} className="absolute inset-0 block size-full max-w-none" /></div>
        <div className="pointer-events-none absolute inset-[-0.82%_35.37%_48%_-6.62%] -scale-x-100"><img alt="" src={A + 'f9250e59cc390293dcd661cd09506a832a5aa669.svg'} className="absolute inset-0 block size-full max-w-none" /></div>
      </>}

      <button type="button" onClick={onClose} aria-label="Fermer"
        className="absolute left-[16px] top-[89px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)] active:bg-[rgba(255,255,255,0.22)]">
        <img alt="" src={A + 'd00aeb26dd525989ab5a6afffa3c07c96ddea90f.svg'} className="block size-[20px] max-w-none" />
      </button>
      <BoutonAide />

      <LogoLC className="absolute left-[108.5px] top-[124px] h-[98.233px] w-[176px] max-w-none" />

      {/* v4 : timer du DS (même composant que la race page) à la place de la pastille course — Figma 359:73462 (top 234) */}
      <TimerDepart top={234} imminent={timer === 'imminent'} />
      <div className={`absolute left-[196.5px] top-[266px] w-[362px] -translate-x-1/2 text-center text-[14px] text-white ${sfMed}`}>
        <p className="mb-0 leading-[19px]">Choisis ton pari, ta sélection d’expert arrive en 1 clic.</p>
        <p className="leading-[19px]">Modifiable jusqu’à ta validation</p>
      </div>

      {variante === 'A' ? (<>
        {/* 1 · Ton pari (sans numéro, sans règle) */}
        <div className={`${glass} top-[346px] flex h-[128px] flex-col gap-[12px] p-[14px]`}>
          <p className={`${betclic} whitespace-nowrap text-[17px] leading-[20px] text-white`}>TON PARI</p>
          {/* retour Alexis (11 déc.) : en changeant de type, le nombre de chevaux revient à celui du pari (Duo : 2) */}
          <Grille type={pari.type} set={k => setPari({ type: k, n: betInfo(k).n })} />
        </div>
        {/* Le nombre de chevaux découle du type */}
        <div className={`${glass} top-[490px] flex h-[180px] flex-col items-center gap-[12px] pt-[16px] pb-[18px]`}>
          <p key={pari.type} className={`${betclic} lc-pop whitespace-nowrap text-[20px] leading-[24px]`} style={titre}>{t.label.toUpperCase()} = {t.n} CHEVAUX</p>
          <div className="flex h-[60px] items-center gap-[10px]">
            {Array.from({ length: t.n }, (_, i) => (
              <img key={pari.type + i} alt="" src="/figma/config-demo/cheval-mystere.png" className="lc-pop block size-[60px] max-w-none" style={{ animationDelay: `${i * 50}ms` }} />
            ))}
          </div>
          <p className={`${sfMed} w-[327px] text-balance text-center text-[13px] leading-[18px] text-white`}>L'IA choisit {t.n} chevaux. {t.place}</p>
        </div>
      </>) : (<>
        {/* 1 · Ton pari — 17 déc. : Duo seulement, une ligne de 4 tuiles (bloc −73 px, les deux blocs recentrés) */}
        <div className={`${glass} top-[357px] flex h-[158px] flex-col gap-[12px] p-[14px]`}>
          <div className="flex items-center gap-[8px]"><Badge n={1} /><p className={`${betclic} whitespace-nowrap text-[17px] text-white`}>TON PARI</p></div>
          {/* retour Alexis (11 déc.) : en changeant de type, le nombre de chevaux revient à celui du pari (Duo : 2) */}
          <Grille type={pari.type} set={k => setPari({ type: k, n: betInfo(k).n })} />
          <div className="flex items-center gap-[6px] whitespace-nowrap text-white">
            <p className={`${sfBold} text-[13px]`}>ⓘ</p>
            <p className={`${sfMed} text-[12px] leading-[normal]`}>{t.label} : {t.rule}</p>
          </div>
        </div>
        {/* 2 · Nombre de chevaux */}
        <div className={`${glass} top-[528px] flex h-[159px] flex-col gap-[12px] p-[14px]`}>
          <div className="flex items-center gap-[8px]">
            <Badge n={2} />
            <p className={`${betclic} whitespace-nowrap text-[17px] text-white`}>NOMBRE DE CHEVAUX</p>
            <p className={`${sfBold} whitespace-nowrap text-[12px] text-[rgba(255,255,255,0.7)]`}>{nMax} max</p>
          </div>
          <div className="flex w-[331px] justify-between gap-[8px]">
            {choix.map(v => {
              const on = pari.n === v
              return (
                <button key={v} type="button" onClick={() => setPari({ n: v })} aria-pressed={on} aria-label={`${v} chevaux`}
                  className={`flex h-[44px] flex-1 cursor-pointer items-center justify-center rounded-[22px] transition-transform duration-150 active:scale-[0.95] ${on ? 'bg-white shadow-[0px_2px_6px_0px_rgba(26,11,61,0.25)]' : 'border border-solid border-[rgba(255,255,255,0.16)] bg-[rgba(0,0,0,0.3)]'}`}>
                  <p className={`${betclic} text-[17px] ${on ? 'text-black' : 'text-white'}`}>{v}</p>
                </button>
              )
            })}
          </div>
          <div className="flex w-[331px] flex-col items-center gap-[2px] rounded-[12px] bg-[rgba(0,0,0,0.3)] px-[12px] py-[10px] text-center text-white">
            {/* v4 : une seule ligne (la phrase d'explication est retirée dans Figma 359:73449) */}
            <p className={`${betclic} text-[16px] leading-[19px]`}>{pari.n} chevaux = {nb} {nb > 1 ? 'combinaisons' : 'combinaison'}</p>
          </div>
        </div>
      </>)}

      <button type="button" onClick={onLaunch}
        className="absolute left-[16px] top-[740px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center overflow-clip rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
        <p className="whitespace-nowrap text-center font-[family-name:var(--font\/family\/bodytext)] text-[16px] font-bold leading-[20px] text-white" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
          {bouton === 'parti' ? 'C\'est parti' : 'Découvrir ma sélection'}{variante === 'B' ? ` · ${pari.n} chevaux` : ''}
        </p>
      </button>

      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      <StatusLegal />
    </div>
  )
}
