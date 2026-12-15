import { createContext, useContext, type ReactNode, type ImgHTMLAttributes } from 'react'

/** Direction artistique des écrans plein écran Last Call.
 *  « noir-or » : v4 (15 déc.), fond Casino Elite noir nuit + motif or · « smart-tipster » : DA d'origine (v1 → v3). */
export type DA = 'noir-or' | 'smart-tipster'
export const DAContext = createContext<DA>('noir-or')
export const useDA = () => useContext(DAContext)

/** Encre des titres et ombres dures, selon la DA : violet nuit (#2a0a6b, d'origine) ou brun or (#2B1A03, v4).
 *  Posée en variable CSS (--lc-ink, --lc-ink-rgb) sur l'écran : tous les contours et ombres la suivent. */
const ENCRE = { 'noir-or': ['#2B1A03', '43 26 3'], 'smart-tipster': ['#2a0a6b', '42 10 107'] } as const
export function DAProvider({ da, children }: { da: DA; children: ReactNode }) {
  const [ink, rgb] = ENCRE[da]
  return (
    <DAContext.Provider value={da}>
      <div style={{ display: 'contents', ['--lc-ink' as string]: ink, ['--lc-ink-rgb' as string]: rgb }}>{children}</div>
    </DAContext.Provider>
  )
}

/** Logo « LC / Logo Last Call » : tickets violets (d'origine) ou dégradé or #FFE272 → #D8B739 → #B08C00 (v4, Figma 359:73455). */
export const useLogo = (petit = false) => useDA() === 'noir-or'
  ? (petit ? '/figma/fond-v4/lc-logo-or-34.svg' : '/figma/fond-v4/lc-logo-or.svg')
  : (petit ? '/figma/mesparis/lc-logo.svg' : '/figma/config/3c94f561fbb7725219b5e9915ce59583e8c73b29.svg')
export function LogoLC({ petit, alt = 'Last Call', ...rest }: { petit?: boolean } & ImgHTMLAttributes<HTMLImageElement>) {
  return <img alt={alt} src={useLogo(petit)} {...rest} />
}

/** Fond de tous les écrans plein écran Last Call, selon la DA choisie dans le panneau. */
export default function FondXP({ stars = true }: { stars?: boolean }) {
  return useDA() === 'noir-or' ? <FondNoirOr /> : <FondSmartTipster stars={stars} />
}

/** v4 · « noir nuit & or » — export 2× du fond Figma de l'écran Choix du pari du flow B v4 (`359:73449`) :
 *  Casino · Background dark=Dark (texture T1 désaturée + teinte or, voile noir), motif or brillant
 *  (Union 1 à 100 %, Union 2 à 40 %, réglages du joueur), halos or haut et bas. */
export function FondNoirOr() {
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[852px] w-[393px] overflow-clip bg-[#050512]" data-name="Fond · Casino · Background dark=Dark (A2-T1)">
      <img alt="" src="/figma/fond-v4/fond-noir-or@2x.jpg" className="absolute inset-0 size-full max-w-none object-cover" />
    </div>
  )
}

/** LC / Fond XP (image Smart Tipster) — composant Figma 1187:205252 (393×852) :
 *  image Smart Tipster, voile haut, motif d'étoiles, vignette bas. DA d'origine, gardée pour comparer. */
const A = '/figma/config/'
export function FondSmartTipster({ stars = true }: { stars?: boolean }) {
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[852px] w-[393px] overflow-clip bg-[#062519]" data-name="LC / Fond XP (image Smart Tipster)">
      <img alt="" src={A + '7e1391ff4f9e599c9cbb390cdcf0af6fadfa8a77.png'} className="absolute inset-0 size-full max-w-none object-cover" />
      <div className="absolute left-0 top-0 h-[300px] w-[393px] bg-gradient-to-b from-[rgba(26,10,77,0.45)] to-[rgba(26,10,77,0)] opacity-60" />
      {stars && <img alt="" src={A + '9ab41ff2d7f2215dcde7fba9651c68333dbaf85d.svg'} className="absolute inset-0 block size-full max-w-none" />}
      <div className="absolute left-0 top-[592px] h-[260px] w-[393px] bg-gradient-to-b from-[rgba(3,20,13,0)] to-[rgba(3,15,10,0.85)] opacity-50" />
    </div>
  )
}
