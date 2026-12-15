import { useEffect, useState } from 'react'

/** Compte à rebours du départ, partagé par tous les écrans : 1:58 à l'ouverture de la démo
 *  (comme sur le board Figma), puis décompte réel à la seconde, bloqué à 0:00. */
const START = 118
let t0 = Date.now()
// v4-8a : le panneau peut forcer le départ (chrono à 0) ou relancer le décompte ; `?parti` part d'office (captures).
// La pop-in « Les chevaux sont partis ! » ne s'ouvre que sur ce départ forcé, jamais quand le chrono arrive à 0 tout seul.
let force = new URLSearchParams(location.search).has('parti')
if (force) t0 -= START * 1000
export const departForce = () => force
const abonnes = new Set<() => void>()
const prevenir = () => abonnes.forEach(f => f())
export const forcerDepart = () => { t0 = Date.now() - START * 1000; force = true; prevenir() }
export const relancerChrono = () => { t0 = Date.now(); force = false; prevenir() }

/** Secondes restantes avant le départ (rafraîchi chaque seconde). */
export function useSecondes(): number {
  const [, tick] = useState(0)
  useEffect(() => {
    const f = () => tick(x => x + 1)
    const i = setInterval(f, 1000); abonnes.add(f)
    return () => { clearInterval(i); abonnes.delete(f) }
  }, [])
  return Math.max(0, START - Math.floor((Date.now() - t0) / 1000))
}

export function useChrono(): string {
  const left = useSecondes()
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
}

/** Titres de la DA Last Call : blanc, contour encre à l'extérieur, ombre dure encre de 2 px.
 *  Encre = variable CSS posée par DAProvider (violet #2a0a6b d'origine, brun or #2B1A03 en v4). */
export const INK = 'var(--lc-ink, #2a0a6b)'
export const titleStyle = (stroke: number) => ({
  color: '#fff', WebkitTextStroke: `${stroke * 2}px ${INK}`, paintOrder: 'stroke fill' as const, textShadow: `0 2px 0 ${INK}`,
})
