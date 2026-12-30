import { COURSES, type Course, type Partant } from './courses'
import { betInfo, combinaisons, type BetType } from './pari'

export type { Partant }

/** Ordres de préférence, un par tirage (rangs dans `course.choix`) : chaque relance passe au suivant.
 *  Prix Allez France : 1er tirage à 4 chevaux = n° 1, 4, 7, 9 (Figma 57:23398) · relance = n° 2, 4, 9, 11 (81:25859).
 *  7 chevaux possibles par course : à 7 chevaux, la relance remontre les mêmes. */
const ORDRES = [[0, 1, 2, 3, 4, 5, 6], [4, 1, 3, 5, 0, 2, 6], [0, 2, 5, 4, 1, 3, 6], [1, 2, 4, 5, 3, 0, 6]]

/** Les n chevaux choisis au tirage v (0 = premier tirage), dans l'ordre des numéros.
 *  `exclus` : chevaux retirés (non-partants, v4-7) ; au cas max, un retrait laisse 6 chevaux. */
export function selection(course: Course, n: number, v = 0, exclus: number[] = []): Partant[] {
  const ordre = ORDRES[v % ORDRES.length].map(k => course.choix[k]).filter(x => !exclus.includes(x)).slice(0, Math.max(2, Math.min(7, n)))
  return course.partants.filter(p => ordre.includes(p.num)).sort((a, b) => a.num - b.num)
}

export const cote = (c: number) => (Number.isInteger(c) && c < 10 ? c.toFixed(1) : String(c)).replace('.', ',')

/** Rapport probable pour 1 € : valeurs Figma pour le Duo gagnant (4, 6 chevaux et relance) ;
 *  sinon estimation simple à partir des cotes (démo uniquement). */
export function rapport(type: BetType, chevaux: Partant[]): string {
  const FIGMA: Record<string, string> = { '1,4,7,9': '9 à 41 €', '1,2,4,7,9,11': '9 à 118 €', '2,4,9,11': '30 à 118 €' }
  const k = chevaux.map(c => c.num).join()
  if (type === 'duo' && FIGMA[k] && COURSES[0].partants.some(p => p.nom === chevaux[0].nom)) return FIGMA[k]
  const t = betInfo(type)
  const cotes = chevaux.map(c => c.cote).sort((a, b) => a - b)
  const f = (xs: number[]) => xs.reduce((a, b) => a * b, 1) * (t.ordered ? 1 : .5 ** (t.n - 1))
  const min = Math.round(f(cotes.slice(0, t.n))), max = Math.round(f(cotes.slice(-t.n)))
  return min === max ? `${min} €` : `${min} à ${max} €`
}

export const nbCombinaisons = (type: BetType, n: number) => combinaisons(type, n)
