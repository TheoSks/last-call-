import type { ReactNode } from 'react'

/** Cartes du carrousel race page, construites en code — Figma « Live betting » 6002:87298 (cartes ×3) et composant
 *  « Turf / Carte carrousel race page » 3923:192887 (146×148 : badge hippodrome à cheval sur une carte de 146×124).
 *  Seuls le motif de fond (motif.svg, une forme blanche teintée par carte) et les icônes sont des visuels.
 *  Couches, du fond vers le dessus : fond → motif → 4 lueurs → contenu → liseré → reflet → badge. */
const A = '/figma/course/carrousel'

/** [couleur, position %] */
type Stops = [string, number][]
type Theme = {
  bord: Stops          // liseré de la carte et du badge, teinte du motif
  lueurs: [string, string] // grande lueur (150 px), petite lueur (70 px)
  halo: string         // halo de la carte (35 %)
  haloBadge: string    // halo du badge (50 %)
}

const css = (s: Stops) => s.map(([c, p]) => `${c} ${p}%`).join(', ')
/** Diagonale Figma [[.7 .7 -.2]] : les couleurs vont de 14,3 % à 85,7 % de la diagonale CSS. */
const diagonale = (s: Stops) => `linear-gradient(to bottom right, ${css(s.map(([c, p]) => [c, (p + 20) / 1.4]))})`
const reflet = (o: number) => `linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,${o}) 50%, rgba(255,255,255,0))`

/** Contour en dégradé, sans fond (l'intérieur est évidé par un masque). */
function Lisere({ bg, r, inset = 0 }: { bg: string; r: number; inset?: number }) {
  return (
    <span aria-hidden className="absolute block" style={{ inset, borderRadius: r, padding: 1.75, background: bg,
      WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor',
      mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)' }} />
  )
}

function Lueur({ taille, coin, couleur }: { taille: 150 | 70; coin: 'hg' | 'bd'; couleur: string }) {
  const [x, y] = taille === 150 ? [-67, -69] : [-27, -29]
  return (
    <span aria-hidden className="absolute block rounded-full" style={{ width: taille, height: taille, background: couleur,
      ...(coin === 'hg' ? { left: x, top: y } : { right: x, bottom: y }),
      opacity: taille === 150 ? .38 : .55, filter: `blur(${taille === 150 ? 22 : 11}px)`, mixBlendMode: 'screen' }} />
  )
}

/** Coque commune : tout sauf le contenu. `badge` = intérieur du badge (sa largeur suit le texte). */
function Coque({ theme, label, badge, badgeFond, badgeClass = 'px-[16px]', id, children }:
  { theme: Theme; label: string; badge: ReactNode; badgeFond?: ReactNode; badgeClass?: string; id: string; children: ReactNode }) {
  const bord = diagonale(theme.bord)
  return (
    <div role="img" aria-label={label} data-node-id={id} className="relative h-[148px] w-[146px] shrink-0 snap-start scroll-ml-[12px]">
      <div className="absolute inset-x-0 bottom-0 top-[24px] isolate overflow-hidden rounded-[12px] bg-[#161a2e]">
        {/* flou sur le parent : en CSS, un filtre posé sur l'élément masqué passe avant le masque */}
        <span aria-hidden className="absolute left-[-174px] top-[-233px] block h-[772px] w-[772px]" style={{ opacity: .42, filter: 'blur(.5px)' }}>
          <span className="absolute inset-0 block" style={{ background: `linear-gradient(90deg, ${css(theme.bord)})`, WebkitMask: `url(${A}/motif.svg)`, mask: `url(${A}/motif.svg)` }} />
        </span>
        <Lueur taille={150} coin="hg" couleur={theme.lueurs[0]} />
        <Lueur taille={70} coin="hg" couleur={theme.lueurs[1]} />
        <Lueur taille={150} coin="bd" couleur={theme.lueurs[0]} />
        <Lueur taille={70} coin="bd" couleur={theme.lueurs[1]} />
        <div className="absolute inset-[3px]">{children}</div>
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-0 top-[24px] block" style={{ filter: `drop-shadow(0 0 8px ${theme.halo})` }}>
        <Lisere bg={bord} r={12.875} inset={-.875} />
      </span>
      <span aria-hidden className="absolute inset-x-[16px] top-[27px] block h-px" style={{ background: reflet(.25) }} />
      <div className={`absolute left-1/2 top-[10px] flex h-[28px] -translate-x-1/2 items-start overflow-hidden pt-[8px] whitespace-nowrap rounded-[14px] text-white ${badgeClass}`}
        style={{ background: 'linear-gradient(180deg, #262c4d, #11152a)', boxShadow: `0 0 7px ${theme.haloBadge}, 0 2px 4px rgba(0,0,0,.35)`, font: 'italic 800 12px/16px Betclic' }}>
        {badgeFond}
        <span aria-hidden className="absolute inset-x-[12px] top-px block h-px" style={{ background: reflet(.35) }} />
        <Lisere bg={bord} r={12} />
        {badge}
      </div>
    </div>
  )
}

const LIVE: Theme = {
  bord: [['#ff8a65', 0], ['#e81e2b', 30], ['#ff4f9a', 60], ['#ffb199', 82], ['#e81e2b', 100]],
  lueurs: ['#e81e2b', '#ff6a4d'], halo: 'rgba(232,30,43,.35)', haloBadge: 'rgba(240,31,31,.5)',
}

/** 1 · Paris Live — Figma 6002:88563 (composant 3923:191296, État=Annoncé). */
export function CarteParisLive() {
  const ombre = { textShadow: '0 1px 1.5px rgba(0,0,0,.45)' }
  return (
    <Coque id="6002:88563" theme={LIVE} label="Paris Live : 55 s pour parier pendant la course" badgeClass="w-[106px] pl-[13px]"
      badge={<>
        <span className="relative">PARIS <span className="text-[#f00]">LIVE</span></span>
        <img src={`${A}/live.svg`} alt="" draggable={false} className="absolute left-[76.5px] top-[-2px] block max-w-none" />
      </>}
      badgeFond={<span aria-hidden className="absolute inset-0 block" style={{ background: 'linear-gradient(90deg, rgba(255,0,0,0) 48.1%, rgba(255,0,0,.3) 86.8%, rgba(255,0,0,.36))' }} />}>
      <div className="flex h-full flex-col gap-[8px] px-[6px] pt-[28px] text-center text-white">
        <div className="flex flex-col gap-[2px]" style={ombre}>
          <span className="block whitespace-nowrap" style={{ font: 'italic 800 14px/16px Betclic' }}>55 s pour parier</span>
          <span className="block whitespace-nowrap" style={{ font: 'italic 500 10.5px/13px Betclic' }}>pendant la course</span>
        </div>
        <span className="flex h-[33px] items-center justify-center rounded-[8px] bg-white text-black"
          style={{ font: '700 12px/16px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif' }}>En savoir plus</span>
      </div>
    </Coque>
  )
}
