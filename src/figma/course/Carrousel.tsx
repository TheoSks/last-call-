import type { ReactNode } from 'react'
import { CARTES, estMasquee, type CarteId } from '../../state'
import { CarteCarrouselLC } from '../../components/LastCallEntrees'
import { CarteBoost, CarteCagnotte, CarteParisLive, CarteSkeleton, CarteSmartTipster, CarteTesParis, CarteTopJockey } from '../../components/CartesCarrousel'

/** Carrousel race page — Figma 1439:90403 (393×152, frame « 2 · Race page classique · avant le départ »).
 *  Cartes 146×148 (x = 12 + 154·i, y = 4). Défilement horizontal bord à bord. Last Call reste toujours en premier,
 *  puis toutes les cartes de la maquette « Live betting » 6002:87298, dans son ordre, avec les 3 Smart Tipster du PRD (démonstration : le PRD MDP-4833
 *  n'en affiche que quelques-unes à la fois). `skeleton` : chargement forcé depuis le panneau, 3 cartes grises (PRD).
 *  `masquees` : cartes retirées depuis le panneau. Sans aucune carte, le carrousel ne prend plus de place. */
export default function Carrousel({ lastCall, skeleton, masquees = '' }: { lastCall?: () => void; skeleton?: boolean; masquees?: string }) {
  const cartes: Record<CarteId, ReactNode> = {
    lastcall: lastCall && <CarteCarrouselLC key="lastcall" onOpen={lastCall} />,
    live: <CarteParisLive key="live" />, boost: <CarteBoost key="boost" />, 
    leader: <CarteSmartTipster key="leader" tag="leader" />, challenger: <CarteSmartTipster key="challenger" tag="challenger" />, outsider: <CarteSmartTipster key="outsider" tag="outsider" />,
    'jockey-rouge': <CarteTopJockey key="rouge" v="rouge" />, 'jockey-bleu': <CarteTopJockey key="bleu" v="bleu" />, 'jockey-gris': <CarteTopJockey key="gris" v="gris" />,
    tirelire: <CarteCagnotte key="tirelire" v="tirelire" />, report: <CarteCagnotte key="report" v="report" />, tesparis: <CarteTesParis key="tesparis" />,
  }
  const visibles = CARTES.filter(([id]) => cartes[id] && !estMasquee(masquees, id)).map(([id]) => cartes[id])
  if (!skeleton && !visibles.length) return null
  return (
    <div className="relative z-[1] h-[152px] w-[393px]">
    <div aria-busy={skeleton || undefined} className="no-scrollbar relative -mb-[10px] h-[162px] w-[393px] overflow-x-auto overflow-y-hidden snap-x snap-mandatory" data-node-id="1439:90403" data-name="Carrousel race page">
      <div className="flex w-max gap-[8px] px-[12px] pt-[4px]">
        {skeleton ? [0, 1, 2].map(i => <CarteSkeleton key={i} />) : visibles}
      </div>
    </div>
    </div>
  )
}
