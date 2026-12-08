import { betInfo, combinaisons, type BetType } from './pari'

/** Chevaux de la sélection IA — données du board Figma (Révélation A 57:23398 et 67:23685). */
export type Partant = { num: number; nom: string; jockey: string; entr: string; cote: number; musique: string[] }

export const PARTANTS: Partant[] = [
  { num: 1, nom: 'Cankoura', jockey: 'Barzalona', entr: 'Fabre', cote: 3, musique: ['1p', '2p', '1p', '3p', '5p'] },
  { num: 2, nom: 'Apollon', jockey: 'Demuro', entr: 'Graffard', cote: 13, musique: ['1p', '2p', '1p', '3p', '5p'] },
  { num: 4, nom: 'Tajlina', jockey: 'Lecœuvre', entr: 'Rouget', cote: 6, musique: ['1p', '1p', '2p', '4p', '1p'] },
  { num: 7, nom: 'Sunly', jockey: 'Guyon', entr: 'Head', cote: 8.5, musique: ['2p', '3p', '2p', '3p', '4p'] },
  { num: 9, nom: "Mirage d'Or", jockey: 'Soumillon', entr: 'Ferland', cote: 11, musique: ['6p', '1p', '7p', '3p', '9p'] },
  { num: 11, nom: 'Tenessee John', jockey: 'Mendizabal', entr: 'Pantall', cote: 21, musique: ['6p', '1p', '7p', '3p', '9p'] },
]

/** Ordres de préférence de l'IA, un par tirage : chaque relance passe au suivant.
 *  1er tirage à 4 chevaux = n° 1, 4, 7, 9 (57:23398) · relance = n° 2, 4, 9, 11 (81:25859).
 *  Seuls les 6 chevaux du board existent : à 6 chevaux, la relance remontre les mêmes. */
const ORDRES = [[1, 4, 7, 9, 2, 11], [2, 4, 9, 11, 1, 7], [1, 7, 11, 2, 4, 9], [4, 7, 2, 11, 9, 1]]

/** Les n chevaux choisis par l'IA au tirage v (0 = premier tirage), dans l'ordre des numéros. */
export function selection(n: number, v = 0): Partant[] {
  const ordre = ORDRES[v % ORDRES.length].slice(0, Math.max(2, Math.min(6, n)))
  return PARTANTS.filter(p => ordre.includes(p.num))
}

export const cote = (c: number) => (Number.isInteger(c) && c < 10 ? c.toFixed(1) : String(c)).replace('.', ',')

/** Rapport probable pour 1 € : valeurs Figma pour le Duo gagnant (4, 6 chevaux et relance) ;
 *  sinon estimation simple à partir des cotes (démo uniquement). */
export function rapport(type: BetType, chevaux: Partant[]): string {
  const FIGMA: Record<string, string> = { '1,4,7,9': '9 à 41 €', '1,2,4,7,9,11': '9 à 118 €', '2,4,9,11': '30 à 118 €' }
  const k = chevaux.map(c => c.num).join()
  if (type === 'duo' && FIGMA[k]) return FIGMA[k]
  const t = betInfo(type)
  const cotes = chevaux.map(c => c.cote).sort((a, b) => a - b)
  const f = (xs: number[]) => xs.reduce((a, b) => a * b, 1) * (t.ordered ? 1 : .5 ** (t.n - 1))
  const min = Math.round(f(cotes.slice(0, t.n))), max = Math.round(f(cotes.slice(-t.n)))
  return min === max ? `${min} €` : `${min} à ${max} €`
}

export const nbCombinaisons = (type: BetType, n: number) => combinaisons(type, n)
