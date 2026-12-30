/** Carrousel race page — Figma 1439:90403 (393×152, frame « 2 · Race page classique · avant le départ »).
 *  Cartes 146×148 (x = 12 + 154·i, y = 4). Défilement horizontal bord à bord. Last Call reste toujours en premier.
 *  Refonte en code carte par carte (30 déc., voir CartesCarrousel.tsx) : Paris Live est faite ; les autres sont encore
 *  des images Figma @3x (166×168, carte à 10,10 dans l'image). */
const CARDS = [
  { file: '2-boost', label: 'Mega boost : +20 % sur Duo gagnant' },
  { file: '3-smart-tipster', label: 'Smart Tipster : leader' },
  { file: '4-top-jockey', label: 'Top jockey : Guyon M.' },
  { file: '5-challenger', label: 'Top jockey : Soumillon C.' },
]

import { CarteCarrouselLC } from '../../components/LastCallEntrees'
import { CarteParisLive } from '../../components/CartesCarrousel'

export default function Carrousel({ lastCall }: { lastCall?: () => void }) {
  return (
    <div className="no-scrollbar relative -mb-[10px] h-[162px] w-[393px] overflow-x-auto overflow-y-hidden snap-x snap-mandatory" data-node-id="1439:90403" data-name="Carrousel race page">
      <div className="flex w-max gap-[8px] px-[12px] pt-[4px]">
        {lastCall && <CarteCarrouselLC onOpen={lastCall} />}
        <CarteParisLive />
        {CARDS.map(c => (
          <div key={c.file} role="img" aria-label={c.label} className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px]">
            <img src={`/figma/course/carrousel/${c.file}.png`} alt="" draggable={false}
              className="pointer-events-none absolute left-[-10px] top-[-10px] block h-[168px] w-[166px] max-w-none" />
          </div>
        ))}
      </div>
    </div>
  )
}
