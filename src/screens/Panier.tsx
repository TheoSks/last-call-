import Header from '../figma/course/Header'
import { LogoLC, useDA } from '../components/FondXP'
import { betInfo, type BetType, type Pari } from '../pari'
import { nbCombinaisons } from '../partants'
import { useCourse } from '../courses'

/** Panier (A) · pari Last Call · saisie de la mise — Figma 80:28462 (DS Turf / Betslip).
 *  La mise de base (compteur) est multipliée par le nombre de combinaisons. */
const K = '/figma/panier/'
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
export const eur = (x: number) => x.toFixed(2).replace('.', ',') + ' €'

/** Tag Last Call du panier — Figma 233:48710, construit comme dans Figma :
 *  fond étoilé (remplissage image du frame, export 4×) + logo vectoriel « LC / Logo Last Call » (34×19 en 9 ; 0,5),
 *  coins 6, contour intérieur 0,5 px en dégradé #C3D7FF → #A5C2FF, ombre 0 1 0 #A6C2FE. */
export function TagLC({ className = '' }: { className?: string }) {
  if (useDA() === 'noir-or') return <TagLCOr className={className} />
  return (
    <div role="img" aria-label="Last Call" className={`box-border h-[20px] w-[52px] shrink-0 rounded-[6px] p-[.5px] ${className}`}
      style={{ background: 'linear-gradient(90deg, #c3d7ff, #a5c2ff)', boxShadow: '0 1px 0 #a6c2fe' }}>
      <div className="relative size-full overflow-hidden rounded-[5.5px] bg-cover bg-center" style={{ backgroundImage: "url('/figma/panier/tag-lc-fond.png')" }}>
        <LogoLC petit alt="" className="absolute block max-w-none" style={{ left: 8.5, top: 0.01, width: 34, height: 18.98 }} />
      </div>
    </div>
  )
}

/** v4 « noir nuit & or » — Tag Last Call (Figma 359:73972 panier, 359:74111 Mes paris) : fond noir #1E1709 → #07060A,
 *  contour intérieur 0,5 px or #FFE272 → #D8B739 → #8A6418, coins 6, ombre 0 1 0 #D8B739 à 50 %, logo or 34×19 en 9 ; 0,5. */
function TagLCOr({ className = '' }: { className?: string }) {
  return (
    <div role="img" aria-label="Last Call" className={`box-border h-[20px] w-[52px] shrink-0 rounded-[6px] p-[.5px] ${className}`}
      style={{ background: 'linear-gradient(180deg, #ffe272, #d8b739 50%, #8a6418)', boxShadow: '0 1px 0 rgba(216,183,57,.5)' }}>
      <div className="relative size-full overflow-hidden rounded-[5.5px]" style={{ background: 'linear-gradient(180deg, #1e1709, #07060a)' }}>
        <LogoLC petit alt="" className="absolute block max-w-none" style={{ left: 8.5, top: 0.01, width: 34, height: 18.98 }} />
      </div>
    </div>
  )
}

/** Nom de marché DS (« Market name ») : couleur + fer à cheval par type de pari (exports Figma, Turf / Betslip). */
export const MARCHE: Record<BetType, { c: string; icon: string }> = {
  duo: { c: '#e38110', icon: 'm-duo' }, duop: { c: '#e38110', icon: 'm-duo' }, duoo: { c: '#e38110', icon: 'm-duoo' },
  duo4: { c: '#34ae7d', icon: 'm-duo4' }, ter: { c: '#e81e2b', icon: 'm-ter' }, tero: { c: '#e81e2b', icon: 'm-tero' },
  qua: { c: '#ff0195', icon: 'm-qua' }, quao: { c: '#ff0195', icon: 'm-quao' },
  qui: { c: '#b54cff', icon: 'm-qui' }, quio: { c: '#b54cff', icon: 'm-quio' },
}

/** Carte DS « Betting cards / Type=Multi » : comme un pari Turf classique, les n° des chevaux en tags,
 *  puis « 6x » (combinaisons) devant la mise de base, et la mise totale. */
export default function Panier({ pari, nums, mise, setMise, onBack, onParier }: {
  pari: Pari; nums: number[]; mise: number; setMise: (n: number) => void; onBack: () => void; onParier: () => void
}) {
  const course = useCourse()
  const nChevaux = nums.length
  const m = MARCHE[pari.type]
  const t = betInfo(pari.type)
  const combis = nbCombinaisons(pari.type, nChevaux)
  const total = mise * combis
  return (
    <div className="absolute inset-0 bg-[#eff0f1]" data-node-id="80:28462">
      <div className="absolute left-0 top-0 z-10 h-[137px] w-[393px]"><Header onBack={onBack} plus /></div>
      {/* titre du panier */}
      <div className={`${sf} absolute left-0 top-[137px] h-[36px] w-[393px] bg-white`}>
        <p className="absolute left-[12px] top-[8px] whitespace-nowrap text-[14px] leading-[20px]">
          <span className="font-bold text-[#050512]">Panier</span> <span className="font-medium text-[#6a7488]">(1 sélection)</span>
        </p>
        <button type="button" onClick={onBack} aria-label="Vider le panier" className="absolute left-[361px] top-[8px] flex size-[20px] cursor-pointer items-center justify-center">
          <img alt="" src={K + 'corbeille.svg'} className="block size-[15px] max-w-none" />
        </button>
      </div>

      {/* carte du pari */}
      <div className={`${sf} lc-in absolute left-[12px] top-[189px] h-[132px] w-[369px] rounded-[16px] border border-solid border-[#eff0f1] bg-white`}>
        <p className="absolute left-[11px] top-[11px] whitespace-nowrap text-[14px] font-bold leading-[20px] text-[#050512]">{course.code} • {course.nom} ({course.heure})</p>
        <TagLC className="absolute left-[268px] top-[11px]" />
        <button type="button" onClick={onBack} aria-label="Retirer" className="absolute left-[336px] top-[11px] flex size-[20px] cursor-pointer items-center justify-center">
          <img alt="" src={K + 'fermer-gris.png'} className="block size-[20px] max-w-none" />
        </button>
        <div className="absolute left-[11px] top-[39px] flex h-[20px] items-center whitespace-nowrap">
          <img alt="" src={K + m.icon + '.png'} className="block size-[20px] max-w-none" />
          <p className="ml-[4px] text-[16px] font-bold leading-[20px]" style={{ color: m.c }}>{t.label} :</p>
          <div className="ml-[8px] flex gap-[8px]">
            {nums.map(n => <span key={n} className="flex h-[20px] min-w-[20px] items-center justify-center rounded-[4px] bg-[#eff0f1] px-[4px] text-[14px] font-bold leading-[20px] text-[#555b69]">{n}</span>)}
          </div>
        </div>
        <div className="absolute left-0 top-[71px] h-px w-full bg-[#eff0f1]" />
        {/* combinaisons × mise de base */}
        <p className="absolute left-[11px] top-[91px] text-[14px] font-bold leading-[20px] text-[#050512]">{combis}x</p>
        <div className="absolute left-[41px] top-[79px] flex h-[44px] w-[220px] items-center rounded-[8px] bg-[rgba(117,132,158,0.1)] px-[8px]">
          <button type="button" aria-label="Moins" onClick={() => setMise(Math.max(1, mise - 1))} className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] active:bg-black/5">
            <img alt="" src={K + 'moins.png'} className="block size-[32px] max-w-none" />
          </button>
          <p className="ml-[16px] flex-1 text-[14px] font-medium leading-[20px] text-[#050512]">{mise}</p>
          <button type="button" aria-label="Plus" onClick={() => setMise(mise + 1)} className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] active:bg-black/5">
            <img alt="" src={K + 'plus.png'} className="block size-[32px] max-w-none" />
          </button>
        </div>
        <div className="absolute left-[281px] top-[79px] w-[75px] text-[14px] leading-[20px] text-[#050512]">
          <p className="font-medium">Mise totale</p>
          <p className="font-bold">{eur(total)}</p>
        </div>
      </div>

      {/* bas du panier */}
      <div className={`${sf} absolute left-0 top-[694px] h-[158px] w-[393px] bg-white text-[#050512]`}>
        <div className="absolute left-[12px] top-[12px] flex w-[369px] justify-between text-[14px] font-medium leading-[20px]"><p>Combinaisons</p><p>{combis}</p></div>
        <div className="absolute left-[12px] top-[36px] flex w-[369px] justify-between text-[16px] leading-[20px]"><p className="font-medium">Mise totale</p><p className="font-bold">{eur(total)}</p></div>
        <button type="button" onClick={onParier}
          className="absolute left-[12px] top-[68px] flex h-[44px] w-[369px] cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
          <p className="whitespace-nowrap text-[16px] font-bold leading-[20px] text-white">Parier · {eur(total)}</p>
        </button>
        <div className="absolute left-0 top-[124px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
          <div className="h-[12px] w-[354px]" />
          <div className="h-[5px] w-[134px] rounded-[8px] bg-black" />
        </div>
      </div>
    </div>
  )
}
