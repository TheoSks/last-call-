import { useEffect, useRef, useState } from 'react'
import FondXP, { LogoLC, useDA, type DA } from '../components/FondXP'
import StatusLegal from '../components/StatusLegal'
import { titleStyle } from '../components/chrono'

/** Tirage IA · boule de cristal — storyboard Figma Last-Call, écrit sur 3,5 s et joué en 1,4 s (décision du 29 déc. : tirage complet en 1,3 à 1,5 s max) :
 *  103:26738 (0 → 0,4 s apparition) · 103:27001 (0,4 → 2 s analyse) · 103:27272 (2 → 3 s sélection)
 *  · 103:27548 (3 → 3,5 s éclat → révélation). Animation native pilotée par le temps t (secondes) :
 *  chaque image du storyboard est une image clé ; `?t=2.5` fige l'écran à cet instant (captures). */
/** Éclat = sommet du dernier rebond. Vitesse naturelle de l'animation Rive (rebond, pulse 1, pause) ;
 *  seul le dernier gonflement est un peu plus vif (×1,1) et la boule explose à son sommet. */
const B = 2.6
const DUREE = B + .9 // 3,5 s : éclat + retombée qui finit dans un voile clair (les résultats en sortent)
/** Le storyboard (3,5 s) est joué 2,5 fois plus vite pour tenir en 1,4 s : temps du storyboard = temps réel × VITESSE. */
const VITESSE = DUREE / 1.4
/** Temps de la séquence Rive → n° d'image (30 i/s d'origine) : rebond · pulse 1 · pause · pulse 2 jusqu'au
 *  sommet (image 80) · puis la boule dégonfle sous la lumière, à vitesse normale. */
const IMG: [number, number][] = [[0, 0], [.77, 23], [2, 60], [2.1, 63], [B, 80], [B + .6, 98]]
/** Position de la boule sur chaque image Rive, mesurée sur les images (centre x, y à l'écran, diamètre) :
 *  la lumière intérieure, la charge et l'éclat suivent la boule quand elle gonfle et monte. */
const BOULE: [number, number, number][] = [[196,401,208],[196,424,202],[196,369,212],[196,334,219],[196,316,224],[196,306,226],[196,307,224],[196,316,220],[196,332,215],[196,359,215],[196,398,208],[196,424,202],[196,422,205],[196,406,208],[196,386,210],[196,372,209],[196,372,211],[196,384,208],[196,401,205],[196,408,205],[196,405,207],[196,402,208],[196,402,208],[196,402,208],[196,408,196],[196,421,184],[196,428,178],[196,418,196],[196,370,238],[196,330,250],[196,294,251],[203,274,269],[207,271,299],[208,277,304],[209,291,303],[210,306,298],[209,316,292],[209,316,291],[208,312,292],[208,310,295],[209,321,312],[210,296,292],[209,294,292],[208,295,290],[209,303,286],[214,312,259],[200,333,243],[196,361,236],[196,380,236],[196,379,237],[196,366,238],[196,358,237],[196,356,236],[196,360,233],[196,366,231],[196,378,222],[196,394,211],[196,395,206],[196,396,208],[196,396,208],[196,396,208],[196,396,208],[196,396,208],[196,397,208],[196,400,202],[196,411,190],[196,424,181],[196,426,182],[196,396,220],[196,348,249],[196,312,251],[201,282,257],[206,276,290],[208,275,302],[208,288,305],[208,303,299],[210,317,294],[209,334,302],[209,322,292],[209,330,305],[209,316,296],[209,306,292],[209,304,292],[209,304,292],[209,307,290],[208,322,274],[212,330,254],[199,356,239],[196,382,236],[196,391,236],[196,382,238],[196,370,238],[196,365,236],[196,366,233],[196,372,232],[196,376,226],[196,395,217],[196,402,207],[196,401,206],[196,400,208],[196,400,208],[196,400,208],[196,400,208],[196,399,208],[196,399,208],[196,399,208],[196,398,208],[196,397,208],[196,397,208],[196,396,208]]
const IMAGES = 110
let cache: HTMLImageElement[] | null = null
/** Images de la boule (public/figma/tirage/cristal/000…109.webp), chargées une seule fois. */
function useCristal() {
  if (!cache) cache = Array.from({ length: IMAGES }, (_, i) => { const im = new Image(); im.src = `/figma/tirage/cristal/${String(i).padStart(3, '0')}.webp`; return im })
  return cache
}

type Star = [number, number, number, number] // x, y, taille, opacité (positions Figma)
const ETOILES: Star[][] = [
  [[70, 300, 14, .5], [300, 330, 12, .4]],
  [[56, 290, 18, .9], [316, 300, 22, 1], [40, 470, 12, .7], [330, 500, 14, .8], [96, 560, 10, .6], [290, 250, 10, .6]],
  [[48, 280, 22, 1], [320, 290, 26, 1], [30, 470, 16, .9], [340, 490, 18, 1], [88, 575, 12, .8], [296, 580, 14, .8], [150, 250, 10, .7], [250, 245, 12, .7]],
  [[20, 240, 28, 1], [340, 250, 30, 1], [10, 500, 20, 1], [355, 520, 22, 1], [70, 620, 16, 1], [310, 630, 18, 1], [140, 200, 14, 1], [250, 195, 16, 1]],
]
const DEBUTS = [0, .4, 1.9, B]

/* Révélation (2,7 → 3,5 s), même grammaire que l'explosion du tirage v1 : charge → éclat → retombée.
   Centre de la boule (Figma « Éclat » 17,221 360×360). */
const CX = 197, CY = 401
const RAYS: [number, number, number, number][] = [[469.5, -21.1, 469.5, 21.1], [304.1, 128.2, 295.8, 146.2], [373.3, 285.6, 346.1, 318], [150.5, 293.7, 132.6, 302.2], [102.4, 458.7, 60.7, 466.1], [-73.5, 321.7, -92.6, 316.7], [-216.5, 417.2, -253.1, 396], [-263.1, 199.2, -274.6, 183.1], [-434, 180.5, -448.4, 140.7], [-329.6, -16.5, -328, -36.2], [-448.4, -140.7, -434, -180.5], [-241.9, -224.5, -228, -238.6], [-253.1, -396, -216.5, -417.2], [-41, -327.4, -21.3, -329.3], [60.7, -466.1, 102.4, -458.7], [179.1, -277.2, 195.4, -265.9], [346.1, -318, 373.3, -285.6], [315.4, -97.2, 320.6, -78.1]]
const ASPIRE = Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2 + .3)            // grains de lumière aspirés
const GERBE: [number, number][] = [[-150, -120], [160, -95], [-175, 70], [140, 135], [-40, -190], [45, 185], [195, 10], [-200, -20]] // étincelles projetées
/** Voile clair de fin de tirage, repris tel quel au début de la révélation (raccord invisible). */
export const VOILE = `radial-gradient(circle at ${CX}px ${CY}px, #ffffff 0%, rgba(240,234,255,.96) 35%, rgba(214,200,255,.9) 70%, rgba(190,170,255,.85) 100%)`
/** DA v4 « noir nuit & or » : les lueurs violettes / bleues de l'éclat et du voile passent en or chaud
 *  (la boule de cristal elle-même ne change pas). */
const OR: [string, string][] = [
  ['235,225,255', '255,240,205'], ['230,220,255', '255,238,200'], ['240,234,255', '255,246,224'], ['220,205,255', '255,232,180'],
  ['214,200,255', '255,228,170'], ['200,170,255', '255,214,120'], ['190,170,255', '240,200,110'], ['180,140,255', '216,183,57'],
  ['149,0,255', '176,120,0'], ['92,156,255', '110,70,8'], ['227,237,255', '255,242,210'], ['143,179,255', '255,210,110'],
  ['#e6dcff', '#fff0c8'], ['#b48cff', '#d8b739'],
]
export const teinte = (css: string, da: DA) => da === 'noir-or' ? OR.reduce((c, [v, o]) => c.split(v).join(o), css) : css

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const easeOut = (x: number) => 1 - (1 - x) ** 3
const easeBack = (x: number) => { const c = 1.6; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2 }
const doux = (x: number) => x * x * (3 - 2 * x)          // ease-in-out (montées / descentes sans à-coup)
const LIN = (x: number) => x
/** Interpolation entre images clés [t, valeur]. */
function kf(t: number, k: [number, number][], ease = easeOut) {
  if (t <= k[0][0]) return k[0][1]
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
    const [t0, v0] = k[i - 1], [t1, v1] = k[i]
    return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0))
  }
  return k[k.length - 1][1]
}

export default function Tirage({ nChevaux, onDone }: { nChevaux: number; onDone: () => void }) {
  const fige = new URLSearchParams(location.search).get('t')
  const [t, setT] = useState(fige ? Number(fige) : 0)
  const da = useDA()
  const T = (css: string) => teinte(css, da)
  const canvas = useRef<HTMLCanvasElement>(null)
  const images = useCristal()
  const [pret, setPret] = useState(false)
  useEffect(() => { Promise.all(images.map(i => i.decode().catch(() => {}))).then(() => setPret(true)) }, [images])
  // image Rive à afficher (30 i/s)
  useEffect(() => {
    const c = canvas.current?.getContext('2d'); if (!c) return
    const im = images[Math.min(IMAGES - 1, Math.round(kf(t, IMG, LIN)))]
    if (im.complete && im.naturalWidth) { c.clearRect(0, 0, 786, 1080); c.drawImage(im, 0, 0) }
  }, [t, pret])
  const done = useRef(false)
  useEffect(() => {
    if (fige || !pret) return
    const t0 = performance.now()
    let raf = 0
    const tick = () => {
      const s = (performance.now() - t0) / 1000 * VITESSE
      setT(s)
      if (s >= DUREE) { if (!done.current) { done.current = true; onDone() } return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [pret])

  const u = t + 3 - B // horloge « éclat à 3 s » des images clés ci-dessous
  // la boule à cet instant (centre, diamètre) : les effets lumineux s'y accrochent
  const [bx, by, bd] = BOULE[Math.min(IMAGES - 1, Math.round(kf(t, IMG, LIN)))]
  const k = bd / 208
  const centre = (w: number, h: number) => ({ left: bx - w / 2, top: by - h / 2, width: w, height: h })
  const phase = t < .4 ? 0 : t < 1.9 ? 1 : t < B ? 2 : 3
  // v4-11 (Figma 4a → 4d) : un seul texte pendant tout le tirage, puis « C’est prêt ! » à l’éclat
  const texte = phase < 3 ? 'Sélection en cours…' : 'C’est prêt !'

  // boule : apparition du storyboard Figma (151 → 226 px) ; le mouvement de la boule est celui de Rive
  const apparition = clamp(t / .4)
  const echelle = .668 + (1 - .668) * easeOut(apparition)
  // charge (2,4 → 3 s) : des grains de lumière glissent vers la boule, qui se resserre et s'illumine de l'intérieur
  // charge pendant le dernier rebond (la boule se resserre déjà dans l'animation Rive : pas de contraction ajoutée)
  const charge = clamp((u - 2.6) / .4)
  const coup = u < 3 ? 1 : kf(u, [[3, 1], [3.14, 1.06], [3.5, 1]], doux)
  const coeur = kf(u, [[2.98, 0], [3.08, .8], [3.9, .25]], doux) // seulement à l'éclat : pas de lueur sur la boule avant
  // éclat (t = 3 s) puis retombée jusqu'à 3,9 s — tout passe par des fondus, rien ne s'allume ou s'éteint d'un coup
  const flash = kf(u, [[2.96, 0], [3.04, .5], [3.4, 0]], doux)
  const onde1 = { o: kf(u, [[2.99, 0], [3.04, .85], [3.75, 0]], doux), s: kf(u, [[3, .5], [3.75, 3.2]]) }
  const onde2 = { o: kf(u, [[3.1, 0], [3.16, .45], [3.85, 0]], doux), s: kf(u, [[3.1, .5], [3.85, 2.6]]) }
  const rayons = { o: kf(u, [[3, 0], [3.16, .8], [3.55, .55], [3.9, 0]], doux), s: kf(u, [[3, .4], [3.45, 1.05], [3.9, 1.18]]), r: kf(u, [[3, 0], [3.9, 22]], LIN) }
  const bloom = { o: kf(u, [[3, 0], [3.2, .7], [3.9, .3]], doux), s: kf(u, [[3, .55], [3.6, 1.1], [3.9, 1.18]]) }
  const lumiere = { o: kf(u, [[2.96, 0], [3.1, .85], [3.5, .4], [3.9, .15]], doux), s: kf(u, [[2.96, .45], [3.4, 1.2], [3.9, 1.32]]) }
  const trait = { o: kf(u, [[3, 0], [3.08, .8], [3.6, 0]], doux), sx: kf(u, [[3, .2], [3.35, 1.1], [3.6, 1.25]]) }
  const eclat = kf(u, [[2.95, 0], [3.35, 1]], doux)
  // fin : un voile clair monte doucement ; l'écran des résultats démarre sous ce même voile puis le dissipe
  const voile = kf(u, [[3.5, 0], [3.9, .9]], doux)

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#062519]" data-node-id="103:26738">
      <FondXP />


      {/* boule de cristal : séquence « tirage » de la state machine Rive (rebond → pulsation → pause → pulsation,
          + flottaison et scintillements de l'Idle), rendue image par image et rejouée ici (pas de lecteur Rive) */}
      <canvas ref={canvas} width={786} height={1080} className="absolute left-0 top-[27.5px] h-[540px] w-[393px]"
        style={{ opacity: .7 + .3 * apparition, transform: `scale(${echelle * coup})`, transformOrigin: '196px 392px', willChange: 'transform' }} />
      {/* lumière intérieure : la boule s'illumine sans perdre ses couleurs */}
      {coeur > 0 && <div className="pointer-events-none absolute rounded-full" style={{ ...centre(230 * k, 230 * k), opacity: coeur, transform: `scale(${coup})`, background: T('radial-gradient(closest-side, rgba(255,255,255,.95) 0%, rgba(235,225,255,.55) 45%, rgba(200,170,255,0) 100%)'), mixBlendMode: 'screen' }} />}

      {/* charge : grains de lumière aspirés vers le cœur de la boule */}
      {charge > 0 && charge < 1 && ASPIRE.map((a, i) => {
        const q = clamp((charge - (i % 4) * .08) / .72)
        if (q <= 0 || q >= 1) return null
        const r = bd / 2 + 14 + 160 * (1 - doux(q))   // glissent jusqu'au bord de la boule et s'y fondent
        const ang = a + q * .5                         // léger tourbillon
        return <div key={i} className="pointer-events-none absolute rounded-full"
          style={{ ...centre(10, 10), transform: `translate(${Math.cos(ang) * r}px, ${Math.sin(ang) * r}px) scale(${1.2 - .5 * q})`, opacity: Math.sin(Math.PI * q) * .9, background: T('radial-gradient(closest-side, #fff 30%, rgba(200,170,255,.7) 60%, rgba(180,140,255,0))'), willChange: 'transform, opacity' }} />
      })}

      {/* le logo reste au-dessus de la boule quand elle pulse */}
      <LogoLC className="absolute left-[132px] top-[100px] h-[72.6px] w-[130px] max-w-none" />

      {/* éclat (t = 3 s) : bloom (violet, or en v4), rayons qui tournent, lumière, trait horizontal, ondes, étincelles, flash */}
      {u > 2.98 && <>
        <div className="pointer-events-none absolute rounded-full" style={{ ...centre(900, 900), opacity: bloom.o, transform: `scale(${bloom.s})`, background: T('radial-gradient(closest-side, rgba(180,140,255,.8) 0%, rgba(149,0,255,.55) 35%, rgba(92,156,255,.3) 65%, rgba(92,156,255,0) 100%)') }} />
        <div className="pointer-events-none absolute" style={{ ...centre(960, 960), opacity: rayons.o, transform: `scale(${rayons.s}) rotate(${rayons.r}deg)`, willChange: 'transform, opacity' }}>
          <svg viewBox="-480 -480 960 960" className="size-full" style={{ filter: 'blur(3px)' }}>
            <defs><radialGradient id="lcRayC" cx="0" cy="0" r="470" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor={T('#e6dcff')} stopOpacity=".7" /><stop offset="1" stopColor={T('#b48cff')} stopOpacity="0" /></radialGradient></defs>
            {RAYS.map(([a, b, c, d], i) => <polygon key={i} points={`0,0 ${a},${b} ${c},${d}`} fill="url(#lcRayC)" />)}
          </svg>
        </div>
        <div className="pointer-events-none absolute rounded-full" style={{ ...centre(420 * k, 420 * k), opacity: lumiere.o, transform: `scale(${lumiere.s})`, background: T('radial-gradient(closest-side, #fff 0%, rgba(230,220,255,.8) 35%, rgba(180,140,255,0) 100%)') }} />
        <div className="pointer-events-none absolute rounded-full" style={{ ...centre(700, 8), opacity: trait.o * .7, transform: `scaleX(${trait.sx})`, background: T('radial-gradient(closest-side, #fff, rgba(255,255,255,0))') }} />
        <div className="pointer-events-none absolute rounded-full" style={{ ...centre(760, 80), opacity: trait.o * .8, transform: `scaleX(${trait.sx})`, background: T('radial-gradient(closest-side, rgba(200,170,255,.5), rgba(180,140,255,0))') }} />
        {[onde2, onde1].map((o, i) => (
          <div key={i} className="pointer-events-none absolute rounded-full" style={{ ...centre(200 * k, 200 * k), opacity: o.o, transform: `scale(${o.s})`, background: T('radial-gradient(closest-side, rgba(255,255,255,0) 80%, rgba(220,205,255,.55) 90%, #fff 95%, rgba(200,170,255,.5) 97.5%, rgba(180,140,255,0) 100%)'), willChange: 'transform, opacity' }} />
        ))}
        {GERBE.map(([x, y], i) => {
          const k = clamp((u - 3.02 - i * .03) / .75)
          if (k <= 0 || k >= 1) return null
          const d = easeOut(k)
          return <div key={i} className="pointer-events-none absolute" style={{ ...centre(26, 26), opacity: Math.min(1, k * 8) * (1 - doux(k)), transform: `translate(${x * d}px, ${y * d}px) scale(${1 - .5 * k}) rotate(${k * 90}deg)`, willChange: 'transform, opacity' }}>
            <svg viewBox="-13 -13 26 26" className="size-full"><polygon points="0,-13 2,-2 13,0 2,2 0,13 -2,2 -13,0 -2,-2" fill={T('#e6dcff')} /></svg>
          </div>
        })}
      </>}

      {/* éclat final (Figma 103:27548) */}
      <div className="absolute rounded-full"
        style={{ ...centre(360 * k, 360 * k), opacity: eclat, transform: `scale(${.6 + .4 * eclat})`, background: T('radial-gradient(closest-side, #fff 0%, rgba(227,237,255,.8) 35%, rgba(143,179,255,0) 100%)') }} />

      {/* étoiles scintillantes (positions de chaque image du storyboard) */}
      {ETOILES.map((set, p) => {
        const entree = clamp((t - DEBUTS[p]) / .3)
        const sortie = p < 3 ? 1 - clamp((t - DEBUTS[p + 1]) / .25) : 1
        if (entree <= 0 || sortie <= 0) return null
        return set.map(([x, y, s, o], i) => {
          const pop = easeBack(clamp((t - DEBUTS[p] - i * .04) / .3))
          const scint = .75 + .25 * Math.sin(t * 5 + i * 1.7)
          const box = s * 38 / 22 // l'export inclut la lueur de l'étoile
          return <img key={p + '-' + i} alt="" src={da === 'noir-or' ? '/figma/tirage/etoile-or.png' : '/figma/tirage/etoile.png'} className="absolute block max-w-none"
            style={{ left: x + s / 2 - box / 2, top: y + s / 2 - box / 2, width: box, height: box, opacity: o * scint * sortie * clamp(pop), transform: `scale(${pop}) rotate(${t * 20 + i * 30}deg)` }} />
        })
      })}

      {flash > 0 && <div className="pointer-events-none absolute inset-0" style={{ opacity: flash, background: T(`radial-gradient(circle at ${bx}px ${by}px, #fff 0%, rgba(255,255,255,.75) 25%, rgba(235,225,255,.25) 55%, rgba(235,225,255,0) 80%)`) }} />}

      <p key={phase < 3 ? 'cours' : 'pret'} className={`${phase < 3 ? 'lc-pop ' : ''}absolute left-0 top-[720px] w-[393px] text-center font-['Betclic'] text-[22px] font-extrabold italic leading-[26px]`}
        style={{ ...titleStyle(2), ...(phase === 3 && { transform: `scale(${kf(u, [[3, .7], [3.18, 1.08], [3.42, 1]], doux)})`, opacity: doux(clamp((u - 3) / .16)) }) }}>
        {texte}
      </p>

      <div className="absolute left-0 top-[818px] flex w-[393px] flex-col items-center pb-[8px] pt-[9px]">
        <div className="h-[12px] w-[354px]" />
        <div className="h-[5px] w-[134px] rounded-[8px] bg-white" />
      </div>
      {voile > 0 && <div className="pointer-events-none absolute inset-0" style={{ opacity: voile, background: T(VOILE) }} />}
      <StatusLegal />
    </div>
  )
}
