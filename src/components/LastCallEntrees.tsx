import { titleStyle, INK, useChrono } from './chrono'

const A = '/figma/course/lastcall'

/** E1 · « LC / Carte carrousel Last Call » — Figma 21:18755 (146×148).
 *  Visuel exporté @3x avec ses effets (image 166×168, carte à 10,10) ; chrono et promesse en texte réel. */
export function CarteCarrouselLC({ onOpen }: { onOpen: () => void }) {
  const chrono = useChrono()
  return (
    <button type="button" onClick={onOpen} aria-label={`Last Call : départ dans ${chrono}, l'IA choisit tes chevaux. Jouer`}
      className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px] cursor-pointer border-0 bg-transparent p-0 text-left" data-node-id="21:18755">
      <img src={`${A}/carte-lc.png`} alt="" draggable={false} className="pointer-events-none absolute left-[-10px] top-[-10px] block h-[168px] w-[166px] max-w-none" />
      <div className="absolute left-[8px] top-[55px] flex w-[130px] flex-col items-center" data-name="Textes">
        <p className="m-0 whitespace-nowrap" style={{ font: '800 italic 15px/18px Betclic', ...titleStyle(0.75) }}>Départ dans {chrono}</p>
        <p className="m-0 mt-[1px] whitespace-nowrap text-white" style={{ font: '500 italic 10.5px/13px Betclic' }}>L'IA choisit tes chevaux</p>
      </div>
    </button>
  )
}

/** E2 · chip « Last Call » en tête de « Choisis ton pari » — Figma 21:23845 (99×40, état actif). */
export function ChipLC({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-label="Last Call"
      className="relative h-[40px] w-[99px] shrink-0 cursor-pointer border-0 bg-transparent p-0" data-node-id="21:23845">
      <img src={`${A}/chip-lc.png`} alt="" draggable={false} className="pointer-events-none absolute left-[-8px] top-[-8px] block h-[56px] w-[115px] max-w-none" />
    </button>
  )
}

/** E2 · « Encart Last Call » — Figma 21:23875 (369×217) : promesse, chrono, réassurance, JOUER.
 *  Visuel exporté @3x (image 417×269, encart à 24,24) ; chrono de la pastille en texte réel. */
export function EncartLC({ onPlay }: { onPlay: () => void }) {
  const chrono = useChrono()
  return (
    <div className="relative h-[217px] w-[369px] shrink-0" data-node-id="21:23875" data-name="Encart Last Call"
      style={{ animation: 'lc-encart-in 320ms cubic-bezier(.32,.72,0,1) both' }}>
      <img src={`${A}/encart-lc.png`} alt="Last Call : tu choisis ton pari, l'IA choisit les chevaux. Aucun pari avant d'avoir vu tes chevaux. Pas convaincu ? Relance une autre sélection."
        draggable={false} className="pointer-events-none absolute left-[-24px] top-[-24px] block h-[269px] w-[417px] max-w-none" />
      <p className="absolute left-[129.5px] top-[66.5px] m-0 w-[161px] text-center whitespace-nowrap" style={{ font: '800 italic 12px/14px Betclic', color: INK }}>
        R1C4 · Départ dans {chrono}
      </p>
      <button type="button" onClick={onPlay} aria-label="Jouer" className="absolute left-[18px] top-[158px] h-[40px] w-[334px] cursor-pointer rounded-[20px] border-0 bg-transparent p-0" />
      <style>{`@keyframes lc-encart-in { from { opacity: 0; transform: translateY(-8px) scale(.98); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  )
}
