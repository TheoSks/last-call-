import { INK, useChrono } from './chrono'

/** Timer « Départ dans » (Figma « LC / Timer départ », Style=Simple · capsule verre 246:50058) :
 *  chrono illustré du DS (Assets Permanent) qui déborde à gauche d'une capsule verre, texte DA Last Call.
 *  Remplace la pastille « ✦ SÉLECTION IA ». Boîte 199 × 44, centrée en haut d'écran (top 97). */
// contour encre à l'extérieur + ombre dure encre sous le texte ET le contour (drop-shadow, comme l'effet Figma ; text-shadow passerait sous le contour)
const contour = (px: number) => ({ WebkitTextStroke: `${px * 2}px ${INK}`, paintOrder: 'stroke fill' as const, filter: `drop-shadow(0 ${px}px 0 ${INK})`, color: '#fff' })

export default function TimerDepart({ top = 97 }: { top?: number }) {
  const chrono = useChrono()
  return (
    <div className="absolute left-1/2 z-10 h-[44px] -translate-x-1/2" style={{ top }}>
      <div className="lc-verre relative ml-[16px] mt-[5px] flex h-[34px] items-center rounded-[17px] pl-[26px] pr-[16px]">
        <p className="whitespace-nowrap font-['Betclic'] text-[15px] font-medium italic leading-none" style={contour(1.5)}>Départ dans</p>
        <p className="ml-[6px] min-w-[40px] whitespace-nowrap font-['Betclic'] text-[20px] font-extrabold italic leading-none tabular-nums" style={contour(2)}>{chrono}</p>
      </div>
      <img alt="" src="/figma/timer/chrono.png" className="absolute left-0 top-0 block size-[42px] max-w-none" />
    </div>
  )
}
