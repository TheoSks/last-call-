import { INK, useChrono, useSecondes } from './chrono'

/** v3 (retours Alexis, 11 déc.) · Timer du DS, le même que sur la race page :
 *  « Timer » Version=DEF, Size=large — tag rouge #e81e2b (State=ongoing), orange #e38110 (State=warning),
 *  rayon 4, marges 4 × 2, texte SF Pro Text Bold 16/20 blanc, « Départ dans 01:42 ».
 *  Centré en haut de l'écran : top 107, hauteur 24 (Figma 294:57481 dans 238:48819).
 *  Passage en « warning » à 30 s du départ (seuil à confirmer : le board ne le précise pas). */
export const SEUIL_WARNING = 30

/** `imminent` : « Départ imminent » à la place du décompte (variante Figma 377:20593, même tag rouge). */
export default function TimerDepart({ top = 107, imminent = false }: { top?: number; imminent?: boolean }) {
  const s = useSecondes()
  const mm = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0')
  return (
    <div role="timer" aria-label={imminent ? 'Départ imminent' : `Départ dans ${Math.floor(s / 60)} min ${s % 60} s`}
      className="absolute left-1/2 z-10 flex h-[24px] -translate-x-1/2 items-center rounded-[4px] px-[4px] py-[2px] transition-colors duration-300"
      style={{ top, background: !imminent && s > 0 && s <= SEUIL_WARNING ? '#e38110' : '#e81e2b' /* à 0, rouge (Figma 359:74485) */ }} data-name="Timer (DS · race page)">
      <p className="m-0 whitespace-nowrap text-white tabular-nums" style={{ font: '700 16px/20px "SF Pro Text",-apple-system,BlinkMacSystemFont,sans-serif' }}>
        {imminent ? 'Départ imminent' : `Départ dans ${mm}:${ss}`}
      </p>
    </div>
  )
}

/** v2 · capsule verre Last Call (Figma « LC / Timer départ » 246:50058), remplacée le 11 déc. Gardée hors parcours. */
// contour encre à l'extérieur + ombre dure encre sous le texte ET le contour (drop-shadow, comme l'effet Figma ; text-shadow passerait sous le contour)
const contour = (px: number) => ({ WebkitTextStroke: `${px * 2}px ${INK}`, paintOrder: 'stroke fill' as const, filter: `drop-shadow(0 ${px}px 0 ${INK})`, color: '#fff' })

export function TimerDepartCapsule({ top = 97 }: { top?: number }) {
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
