import { useEffect, useRef } from 'react'
import { cote } from '../partants'
import { COURSES, partant, useCourse, type Course } from '../courses'

/** LC / Hippodrome · chargement (Figma 665:62434, écran 4a de Last-Call-flow 2:21064) — remplace la boule de cristal (30 déc.).
 *  Même scène 3D que le Figma (perspective 820, piste inclinée à 62°, lices à 7,4 / 14,8 / 22,2 px, poteaux), projetée
 *  à la main dans un seul canvas pour pouvoir l'animer. Le Figma est fixe : le mouvement est une proposition de code.
 *  `t` = temps réel en secondes ; ARRIVEE = les coureurs passent la ligne. */
export const ARRIVEE = 1.1

const CX = 140.6, HAUT = 118.4, BAS = 488.4, DROITE = BAS - HAUT // axe de la piste et centres des deux virages
const R_INT = 68.08, R_EXT = 111
const DX = 2, DY = 121                                           // place du composant dans l'écran 393×852
const OR = '#c9a45c', OR_CLAIR = '#f1dfae'

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const doux = (x: number) => x * x * (3 - 2 * x)

/** Point et direction à la distance `s` sur l'ovale de rayon `r` (départ en haut à gauche, on descend la ligne droite). */
const tour = (r: number) => 2 * DROITE + 2 * Math.PI * r
function ovale(r: number, s: number): [number, number, number, number] {
  const L = tour(r), arc = Math.PI * r
  let d = ((s % L) + L) % L
  if (d < DROITE) return [CX - r, HAUT + d, 0, 1]
  d -= DROITE
  if (d < arc) { const a = d / r; return [CX - r * Math.cos(a), BAS + r * Math.sin(a), Math.sin(a), Math.cos(a)] }
  d -= arc
  if (d < DROITE) return [CX + r, BAS - d, 0, -1]
  const a = (d - DROITE) / r
  return [CX + r * Math.cos(a), HAUT - r * Math.sin(a), -Math.sin(a), -Math.cos(a)]
}

type Camera = { cos: number; sin: number; zoom: number }
/** Projection CSS du Figma : rotateX autour du centre du plan, perspective 820 vue depuis (195, 67). */
function projeter(c: Camera, x: number, y: number, z: number): [number, number, number] {
  const v = y - 303.4
  const k = 820 / (820 - (v * c.sin + z * c.cos)) * c.zoom
  return [DX + 195 + (54.4 + x - 195) * k, DY + 67 + (340 + v * c.cos - z * c.sin - 67) * k, k]
}

/** Données de la course ouverte, écrites le long des lices. Une boucle = un tour exact, donc sans raccord visible. */
const fiches = (c: Course) => c.choix.map(n => partant(c, n)).map(p => `{"course":"${c.code}","num":${p.num},"cheval":"${p.nom.toUpperCase()}","cote":${cote(p.cote).replace(',', '.')},"musique":"${p.musique.slice(0, 3).join('')}"} `)
const lices = (c: Course) => { const FICHES = fiches(c); return [
  { r: R_INT, z: 7.4, fs: 6.66, o: .55, c: OR, d: 0 }, { r: R_INT, z: 14.8, fs: 6.66, o: .8, c: OR, d: 2 }, { r: R_INT, z: 22.2, fs: 7.4, o: 1, c: OR_CLAIR, d: 4 },
  { r: R_EXT, z: 7.4, fs: 6.66, o: .55, c: OR, d: 1 }, { r: R_EXT, z: 14.8, fs: 6.66, o: .8, c: OR, d: 3 }, { r: R_EXT, z: 22.2, fs: 7.4, o: 1, c: OR_CLAIR, d: 5 },
].map(l => {
  const n = Math.round(tour(l.r) / (l.fs * .6))
  let s = ''
  for (let i = l.d; s.length < n; i++) s += FICHES[i % FICHES.length]
  return { ...l, txt: s.slice(0, n), pas: tour(l.r) / n }
}) }
const LICES = Object.fromEntries(COURSES.map(c => [c.id, lices(c)]))
/** Planche de lettres pré-dessinées (3 teintes) : recoller une image est bien plus rapide que redessiner 1 700 lettres
 *  déformées à chaque image. Une case = 20×32 px pour un corps de 24 px, ligne de base à 24. */
const TEINTES = [OR, OR_CLAIR, '#fff6dc'], CASE_L = 20, CASE_H = 32, CORPS = 24
const LETTRES = [...new Set(Object.values(LICES).flat().map(l => l.txt).join(''))].filter(c => c !== ' ')
const RANG = new Map(LETTRES.map((c, i) => [c, i]))
let planche: HTMLCanvasElement | null = null
function chargerPlanche() {
  if (planche) return planche
  planche = document.createElement('canvas'); planche.width = LETTRES.length * CASE_L; planche.height = 3 * CASE_H
  const g = planche.getContext('2d')!
  g.font = `700 ${CORPS}px "JetBrains Mono", ui-monospace, Menlo, monospace`; g.textAlign = 'center'
  TEINTES.forEach((c, j) => { g.fillStyle = c; LETTRES.forEach((l, i) => g.fillText(l, (i + .5) * CASE_L, j * CASE_H + 24)) })
  return planche
}
/** Poteaux : 46 à l'intérieur, 63 à l'extérieur, comme le Figma. */
const POTEAUX: [number, number][] = [[R_INT, 46], [R_EXT, 63]].flatMap(([r, n]) => Array.from({ length: n }, (_, i) => ovale(r, i * tour(r) / n).slice(0, 2) as [number, number]))

/** Avancée des coureurs en tours : départ lancé, accélération, puis tous sur la ligne (bas de la piste) à l'arrivée. */
const LIGNE = (r: number) => (DROITE + Math.PI * r / 2) / tour(r)
const course = (t: number, i: number) => {
  const x = clamp((t - .1) / (ARRIVEE - .1))
  return 1.35 * (x ** 1.5 - 1) + .035 * Math.sin(x * Math.PI * 2 + i * 1.9) * (1 - x) - .016 * ((i * 3) % 7) * (1 - x * .3)
}

export default function Hippodrome({ t, coureurs, calme = false }: { t: number; coureurs: number; calme?: boolean }) {
  const ouverte = useCourse()
  const ref = useRef<HTMLCanvasElement>(null)
  const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 1))

  useEffect(() => {
    const g = ref.current?.getContext('2d'); if (!g) return
    const pose = calme ? 1 : 1 - (1 - clamp(t / .35)) ** 3          // la caméra se pose
    const fin = calme ? 0 : doux(clamp((t - ARRIVEE) / .3))         // puis avance un peu à l'arrivée
    const angle = (54 + 8 * pose) * Math.PI / 180
    const cam: Camera = { cos: Math.cos(angle), sin: Math.sin(angle), zoom: .94 + .06 * pose + .05 * fin }
    const P = (x: number, y: number, z = 0) => projeter(cam, x, y, z)
    const allume = doux(clamp((t - ARRIVEE + .06) / .16)) * (calme ? .4 : 1) // les lices s'allument quand ils passent la ligne

    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, 393, 852)
    const tracer = (r: number) => { const L = tour(r); for (let i = 0; i <= 120; i++) { const [x, y] = ovale(r, i / 120 * L); const [a, b] = P(x, y); i ? g.lineTo(a, b) : g.moveTo(a, b) } g.closePath() }

    // sol : anneau de la piste, pelouse sombre, lignes de tonte
    g.beginPath(); tracer(133.2); tracer(45.9)
    g.fillStyle = 'rgba(74,58,24,.42)'; g.fill('evenodd')
    g.beginPath(); tracer(R_INT); g.fillStyle = '#0b0a08'; g.fill()
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1
    for (let i = 0; i < 21; i++) { const y = HAUT + i * 17.76; const a = P(79.5, y), b = P(201.7, y); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke() }
    if (allume > 0) {
      const [mx, my] = P(CX, 330)
      const lum = g.createRadialGradient(mx, my, 0, mx, my, 230)
      lum.addColorStop(0, `rgba(255,228,170,${.75 * allume})`); lum.addColorStop(1, 'rgba(201,164,92,0)')
      g.beginPath(); tracer(R_INT); g.fillStyle = lum; g.fill()
    }

    // coureurs : un trait de lumière par cheval, chacun dans son couloir
    const n = calme ? 0 : coureurs
    const presence = clamp((t - .1) / .15)
    const fin7 = Math.min(1, 2.6 / Math.max(1, n)) // plus il y a de chevaux, plus les traits sont fins : on doit pouvoir les compter
    const tetes = Array.from({ length: n }, (_, i) => {
      const r = n === 1 ? 89 : 75 + 29 * i / (n - 1)
      return { r, f: LIGNE(r) + course(t, i), v: clamp((course(t, i) - course(t - .05, i)) * 20 / 1.6) }
    })
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'butt' // bouts droits : pas de « perles » là où les morceaux se touchent
    for (const c of tetes) {
      const L = tour(c.r), trainee = 40 + 230 * c.v, N = 40
      let av = P(...(ovale(c.r, c.f * L).slice(0, 2) as [number, number]), 4)
      const tete = av
      for (let k = 1; k <= N; k++) {
        const [x, y] = ovale(c.r, c.f * L - trainee * k / N); const p = P(x, y, 4), q = 1 - k / N
        g.strokeStyle = `rgba(241,205,120,${.75 * q * q * presence})`; g.lineWidth = (.8 + 4.2 * q * fin7) * p[2]
        g.beginPath(); g.moveTo(av[0], av[1]); g.lineTo(p[0], p[1]); g.stroke(); av = p
      }
      const R = (4 + 11 * fin7) * tete[2], h = g.createRadialGradient(tete[0], tete[1], 0, tete[0], tete[1], R)
      h.addColorStop(0, `rgba(255,250,235,${presence})`); h.addColorStop(.22, `rgba(255,226,150,${.7 * presence})`); h.addColorStop(1, 'rgba(201,164,92,0)')
      g.fillStyle = h; g.beginPath(); g.arc(tete[0], tete[1], R, 0, 7); g.fill()
    }
    g.globalCompositeOperation = 'source-over'

    // poteaux dressés
    g.strokeStyle = 'rgba(201,164,92,.5)'
    for (const [x, y] of POTEAUX) { const a = P(x, y), b = P(x, y, 22.2); g.lineWidth = 1.5 * a[2]; g.lineCap = 'butt'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke() }

    // lices : le texte défile dans le sens de la course et s'éclaire au passage des coureurs
    const defile = calme ? 0 : 90 * t + 190 * clamp(t, 0, ARRIVEE) ** 2
    const lettres = chargerPlanche()
    for (const l of LICES[ouverte.id]) {
      const L = tour(l.r)
      const q = l.fs / CORPS, teinte = l.c === OR ? 0 : 1
      for (let i = 0; i < l.txt.length; i++) {
        const ch = l.txt[i]; if (ch === ' ') continue
        const s = (i + .5) * l.pas + defile
        const [x, y, tx, ty] = ovale(l.r, s)
        let e = allume
        for (const c of tetes) { let d = (s / L - c.f) % 1; if (d > .5) d -= 1; if (d < -.5) d += 1; e = Math.max(e, presence * Math.exp(-((d * L / 46) ** 2))) }
        const o = P(x, y, l.z), u = P(x + tx, y + ty, l.z), v = P(x - ty, y + tx, l.z)
        g.setTransform((u[0] - o[0]) * dpr, (u[1] - o[1]) * dpr, (v[0] - o[0]) * dpr, (v[1] - o[1]) * dpr, o[0] * dpr, o[1] * dpr)
        g.globalAlpha = .75 * l.o + (1 - .75 * l.o) * e
        g.drawImage(lettres, RANG.get(ch)! * CASE_L, (e > .55 ? 2 : e > .2 ? 1 : teinte) * CASE_H, CASE_L, CASE_H, -CASE_L / 2 * q, -24 * q, CASE_L * q, CASE_H * q)
      }
    }
    g.globalAlpha = 1
  }, [t, coureurs, calme, dpr, ouverte])

  return (
    <div className="pointer-events-none absolute inset-0" data-node-id="665:62434" aria-hidden style={{ opacity: clamp(t / .2) * .999 + .001 }}>
      {/* lueur 460×520, flou 90 */}
      <div className="absolute rounded-full bg-[#c9a45c]/[.22]" style={{ left: DX - 35, top: DY + 170, width: 460, height: 520, filter: 'blur(45px)' }} />
      <canvas ref={ref} width={393 * dpr} height={852 * dpr} className="absolute left-0 top-0 h-[852px] w-[393px]" />
    </div>
  )
}
