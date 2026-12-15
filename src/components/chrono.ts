import { useEffect, useState } from 'react'

/** Compte à rebours du départ, partagé par tous les écrans : 1:58 à l'ouverture de la démo
 *  (comme sur le board Figma), puis décompte réel à la seconde, bloqué à 0:00. */
const START = 118
const t0 = Date.now()

/** Secondes restantes avant le départ (rafraîchi chaque seconde). */
export function useSecondes(): number {
  const [, tick] = useState(0)
  useEffect(() => { const i = setInterval(() => tick(x => x + 1), 1000); return () => clearInterval(i) }, [])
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
