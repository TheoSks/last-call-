import FondXP from '../components/FondXP'
import StatusLegal from '../components/StatusLegal'
import { INK } from '../components/chrono'
import { betInfo, type Pari } from '../pari'
import { nbCombinaisons, rapport, type Partant } from '../partants'
import { eur, gains } from './Mise'

/** « PARI VALIDÉ ! » plein écran — Figma flow 7 · 199:40028 (logique Goal Booster 189:48080 adaptée au turf).
 *  Juste après « Valider » dans Choisis ta mise : grand titre, casque de jockey en sticker, gains possibles,
 *  rappel du pari, puis « Retour à la course » / « Voir dans Mes paris ». */
const C = '/figma/config/'
const betclic = "font-['Betclic'] font-extrabold italic"
const sf = 'font-[family-name:var(--font\\/family\\/bodytext)]'
const contour = (px: number, ombre: number) => ({ color: '#fff', WebkitTextStroke: `${px * 2}px ${INK}`, paintOrder: 'stroke fill', textShadow: `0 ${ombre}px 0 ${INK}` } as const)

export default function ValideXP({ pari, chevaux, mise, onClose, onMesParis }: {
  pari: Pari; chevaux: Partant[]; mise: number; onClose: () => void; onMesParis: () => void
}) {
  const t = betInfo(pari.type)
  const total = Math.round(mise * nbCombinaisons(pari.type, chevaux.length) * 100) / 100
  const nums = chevaux.map(c => c.num).join(' · ')
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062519]" data-node-id="199:40028">
      <FondXP />

      <button type="button" onClick={onClose} aria-label="Fermer"
        className="absolute left-[16px] top-[89px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)] active:bg-[rgba(255,255,255,0.22)]">
        <img alt="" src={C + 'd00aeb26dd525989ab5a6afffa3c07c96ddea90f.svg'} className="block size-[20px] max-w-none" />
      </button>
      <img alt="Last Call" src={C + '3c94f561fbb7725219b5e9915ce59583e8c73b29.svg'} className="absolute left-[152.5px] top-[84px] h-[49.1px] w-[88px] max-w-none" />
      <button type="button" aria-label="Comment jouer"
        className="absolute left-[341px] top-[89px] z-10 flex size-[36px] cursor-pointer items-center justify-center overflow-clip rounded-[18px] bg-[rgba(255,255,255,0.12)]">
        <p className={`${sf} whitespace-nowrap text-[17px] font-bold leading-[normal] text-white`}>?</p>
      </button>

      {/* titre puis casque en sticker par-dessus (comme le Figma) */}
      <p className={`${betclic} lc-letsgo absolute left-0 top-[268px] w-[393px] text-center text-[90px] leading-[88px]`} style={contour(5, 6)}>
        PARI<br />VALIDÉ !
      </p>
      <img alt="" src="/figma/valide/riding-cap.png" className="lc-confirm absolute left-[77px] top-[306px] block size-[240px] max-w-none" style={{ animationDelay: '.18s' }} />

      <div className="lc-in absolute left-0 top-[556px] flex w-[393px] flex-col items-center" style={{ animationDelay: '.4s' }}>
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[19px] text-white`}>Gains possibles</p>
        <p className={`${betclic} mt-[2px] whitespace-nowrap text-[40px] leading-[46px]`} style={contour(2.5, 3)}>{gains(rapport(pari.type, chevaux), mise)}</p>
        <p className={`${sf} mt-[10px] whitespace-nowrap text-[13px] font-medium leading-[16px] text-white/85`}>{t.label} · N° {nums} · {eur(total)} misés</p>
      </div>

      <button type="button" onClick={onClose}
        className="absolute left-[16px] top-[702px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center rounded-[8px] bg-white transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-95">
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-[#050512]`}>Retour à la course</p>
      </button>
      <button type="button" onClick={onMesParis}
        className="absolute left-[16px] top-[754px] flex h-[44px] w-[361px] cursor-pointer items-center justify-center rounded-[8px] bg-[#e81e2b] transition-[transform,filter] duration-150 active:scale-[0.98] active:brightness-90">
        <p className={`${sf} whitespace-nowrap text-[16px] font-bold leading-[20px] text-white`}>Voir dans Mes paris</p>
      </button>

      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      <StatusLegal />
    </div>
  )
}
