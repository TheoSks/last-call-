import { COULEUR_MARKET, betInfo, type BetType } from '../pari'

/** Fer à cheval du pari (DS bet_duo, bet_quinte…), dans la couleur de son marché.
 *  À côté d'un texte, règle du DS : icône carrée de la hauteur de la ligne (20 px pour 16/20, 28 px pour un titre 22/28). */
export default function IconePari({ k, couleur = COULEUR_MARKET[k], taille = 22 }: { k: BetType; couleur?: string; taille?: number }) {
  const m = `url(/figma/config/${betInfo(k).icon}.svg) center/contain no-repeat`
  return <span aria-hidden className="block shrink-0" style={{ width: taille, height: taille, background: couleur, WebkitMask: m, mask: m }} />
}
