import { createContext, useContext } from 'react'

/** Motif du fond XP : étoiles du board Smart Tipster ou fers à cheval (plus discret, moins « Ticketmania »). */
export type Motif = 'fers' | 'etoiles'
export const MotifFond = createContext<Motif>('fers')

/** LC / Fond XP (image Smart Tipster) — composant Figma 1187:205252 (393×852) :
 *  image Smart Tipster, voile haut, motif (étoiles ou fers à cheval, même opacité), vignette bas. Fond de tous les écrans plein écran Last Call. */
const A = '/figma/config/'
export default function FondXP({ stars = true }: { stars?: boolean }) {
  const motif = useContext(MotifFond)
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[852px] w-[393px] overflow-clip bg-[#062519]" data-name="LC / Fond XP (image Smart Tipster)">
      <img alt="" src={A + '7e1391ff4f9e599c9cbb390cdcf0af6fadfa8a77.png'} className="absolute inset-0 size-full max-w-none object-cover" />
      <div className="absolute left-0 top-0 h-[300px] w-[393px] bg-gradient-to-b from-[rgba(26,10,77,0.45)] to-[rgba(26,10,77,0)] opacity-60" />
      {stars && <img alt="" src={A + (motif === 'fers' ? 'motif-fers.svg' : '9ab41ff2d7f2215dcde7fba9651c68333dbaf85d.svg')} className="absolute inset-0 block size-full max-w-none" />}
      <div className="absolute left-0 top-[592px] h-[260px] w-[393px] bg-gradient-to-b from-[rgba(3,20,13,0)] to-[rgba(3,15,10,0.85)] opacity-50" />
    </div>
  )
}
