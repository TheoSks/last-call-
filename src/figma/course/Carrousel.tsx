import { CarteCarrouselLC } from '../../components/LastCallEntrees'
import { CarteBoost, CarteCagnotte, CarteParisLive, CarteSkeleton, CarteSmartTipster, CarteTesParis, CarteTopJockey } from '../../components/CartesCarrousel'

/** Carrousel race page — Figma 1439:90403 (393×152, frame « 2 · Race page classique · avant le départ »).
 *  Cartes 146×148 (x = 12 + 154·i, y = 4). Défilement horizontal bord à bord. Last Call reste toujours en premier,
 *  puis toutes les cartes de la maquette « Live betting » 6002:87298, dans son ordre (démonstration : le PRD MDP-4833
 *  n'en affiche que quelques-unes à la fois). `skeleton` : chargement forcé depuis le panneau, 3 cartes grises (PRD). */
export default function Carrousel({ lastCall, skeleton }: { lastCall?: () => void; skeleton?: boolean }) {
  return (
    <div aria-busy={skeleton || undefined} className="no-scrollbar relative -mb-[10px] h-[162px] w-[393px] overflow-x-auto overflow-y-hidden snap-x snap-mandatory" data-node-id="1439:90403" data-name="Carrousel race page">
      <div className="flex w-max gap-[8px] px-[12px] pt-[4px]">
        {skeleton ? [0, 1, 2].map(i => <CarteSkeleton key={i} />) : <>
          {lastCall && <CarteCarrouselLC onOpen={lastCall} />}
          <CarteParisLive />
          <CarteBoost />
          <CarteSmartTipster />
          <CarteTopJockey v="rouge" />
          <CarteTopJockey v="bleu" />
          <CarteTopJockey v="gris" />
          <CarteCagnotte v="tirelire" />
          <CarteCagnotte v="report" />
          <CarteTesParis />
        </>}
      </div>
    </div>
  )
}
