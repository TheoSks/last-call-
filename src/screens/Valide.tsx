import Course from './Course'
import { betInfo, type Pari } from '../pari'
import { nbCombinaisons, type Partant } from '../partants'
import { eur } from './Panier'
import { useDA } from '../components/FondXP'

/** Pari validé (A) · sheet P7 — Figma 74:25145 : la page course en fond, voile sombre, sheet blanche.
 *  Illustration de confirmation, montant misé, bandeau « Lets go ! » Last Call, récap Mise / Combinaisons / Chevaux. */
const K = '/figma/panier/'
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'

export default function Valide({ pari, chevaux, mise, entree, onClose, onMesParis }: {
  pari: Pari; chevaux: Partant[]; mise: number; entree: 'E1' | 'E2'; onClose: () => void; onMesParis: () => void
}) {
  const t = betInfo(pari.type)
  const da = useDA()
  const total = mise * nbCombinaisons(pari.type, chevaux.length)
  const nums = chevaux.map(c => c.num).join(' · ')
  return (
    <div className="absolute inset-0 overflow-hidden" data-node-id="74:25145">
      <div className="pointer-events-none absolute inset-0 isolate"><Course entree={entree} onBack={() => {}} onOpenLC={() => {}} /></div>
      <div className="lc-voile absolute inset-0 bg-[rgba(8,8,20,0.6)]" onClick={onClose} />

      <div className={`${sf} lc-sheet absolute left-0 top-[249px] h-[603px] w-[393px] overflow-hidden rounded-t-[24px] bg-white`}>
        <img alt="" src="/figma/course/header/texture-background.svg" className="pointer-events-none absolute -top-[8px] left-0 h-[103px] w-[538px] max-w-none rotate-180 opacity-60" />
        <div className="absolute left-[179px] top-[16px] h-[4px] w-[35px] rounded-[2px] bg-[#eff0f1]" />
        <button type="button" onClick={onClose} aria-label="Fermer"
          className="absolute left-[341px] top-[16px] flex size-[36px] cursor-pointer items-center justify-center rounded-[24px] border-[0.5px] border-solid border-[#d9d9d9] bg-white/40 shadow-[inset_0_0_4px_rgba(255,255,255,0.15)] backdrop-blur-[25px]">
          <svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15" stroke="#050512" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>

        {/* illustration 74:25191 avec ses étoiles qui débordent du cadre 80×80 (export sans recadrage, 4×) */}
        <img alt="" src={K + 'confirmation.png'} className="lc-confirm absolute left-[142.5px] top-[54px] block h-[84px] w-[107.5px] max-w-none" />

        <p className="absolute left-[16px] top-[212px] w-[361px] text-center text-[16px] font-medium leading-[20px] text-[#555b69]">{t.label} · misés</p>
        <p className="absolute left-[16px] top-[240px] w-[361px] text-center font-['Betclic_Condensed'] text-[46px] font-bold italic leading-[50px] text-[#050512]">{eur(total)}</p>
        {/* v4 : bandeau noir et or (export 3× de Figma 359:74043 : scène, contour métal, fer à cheval or) */}
        <img alt="Last Call · Lets go !" src={da === 'noir-or' ? '/figma/fond-v4/letsgo-or.png' : K + 'letsgo.png'} className="lc-letsgo absolute left-[36px] top-[298px] block h-[54px] w-[321px] max-w-none" />

        <div className="absolute left-[16px] top-[372px] h-px w-[361px] bg-[#eff0f1]" />
        <div className="absolute left-[16px] top-[384px] grid w-[361px] grid-cols-3 text-center text-[16px] leading-[20px]">
          <div><p className="font-medium text-[#555b69]">Mise</p><p className="mt-[8px] font-bold text-[#050512]">{eur(total).replace(',00', '')}</p></div>
          <div><p className="font-medium text-[#555b69]">Combinaisons</p><p className="mt-[8px] font-bold text-[#050512]">{nbCombinaisons(pari.type, chevaux.length)}</p></div>
          <div><p className="font-medium text-[#555b69]">Chevaux</p><p className={`mt-[4px] whitespace-nowrap font-bold text-[#050512] ${chevaux.length >= 7 ? 'text-[12px]' : chevaux.length > 4 ? 'text-[14px]' : ''}`}>{nums}</p></div>
        </div>
        <div className="absolute left-[16px] top-[448px] h-px w-[361px] bg-[#eff0f1]" />

        <button type="button" className="absolute left-[16px] top-[468px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center gap-[4px] rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
          <img alt="" src={K + 'partager.png'} className="block size-[20px] max-w-none" />
          <p className="whitespace-nowrap text-[16px] font-bold leading-[20px] text-white">Partager</p>
        </button>
        <button type="button" onClick={onMesParis} className="absolute left-[16px] top-[520px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center rounded-[8px]">
          <p className="whitespace-nowrap text-[16px] font-bold leading-[20px] text-[#d2161e]">Voir dans Mes paris</p>
        </button>
        <div className="absolute left-0 top-[569px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
          <div className="h-[12px] w-[354px]" />
          <div className="h-[5px] w-[134px] rounded-[8px] bg-black" />
        </div>
      </div>
    </div>
  )
}
