import { COULEUR_MARKET, betInfo, type BetType } from '../pari'

/** Fer à cheval du pari (DS bet_duo, bet_quinte…), 22 px, dans la couleur de son marché. */
export default function IconePari({ k, couleur = COULEUR_MARKET[k] }: { k: BetType; couleur?: string }) {
  const m = `url(/figma/config/${betInfo(k).icon}.svg) center/contain no-repeat`
  return <span aria-hidden className="block size-[22px] shrink-0" style={{ background: couleur, WebkitMask: m, mask: m }} />
}
