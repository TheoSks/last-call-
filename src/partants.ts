import { betInfo, combinaisons, type BetType } from './pari'

/** Chevaux de la sélection IA — données du board Figma (Révélation A 57:23398 et 67:23685). */
export type Partant = { num: number; nom: string; jockey: string; entr: string; cote: number; musique: string[] }

export const PARTANTS: Partant[] = [
  // v4 (15 déc.) : « Nom X. » pour le jockey et l'entraîneur (Figma 359:73606 / 367:20607)
  { num: 1, nom: 'Cankoura', jockey: 'Barzalona M.', entr: 'Fabre A.', cote: 3, musique: ['1p', '2p', '1p', '3p', '5p'] },
  { num: 2, nom: 'Apollon', jockey: 'Demuro C.', entr: 'Graffard F.', cote: 13, musique: ['1p', '2p', '1p', '3p', '5p'] },
  { num: 4, nom: 'Tajlina', jockey: 'Lecœuvre C.', entr: 'Rouget J.', cote: 6, musique: ['1p', '1p', '2p', '4p', '1p'] },
  { num: 7, nom: 'Sunly', jockey: 'Guyon M.', entr: 'Head F.', cote: 8.5, musique: ['2p', '3p', '2p', '3p', '4p'] },
  { num: 9, nom: "Mirage d'Or", jockey: 'Soumillon C.', entr: 'Ferland C.', cote: 11, musique: ['6p', '1p', '7p', '3p', '9p'] },
  { num: 11, nom: 'Tenessee John', jockey: 'Mendizabal I.', entr: 'Pantall H.', cote: 21, musique: ['6p', '1p', '7p', '3p', '9p'] },
  // 7e cheval (cas max Quinté · 7 chevaux) : partant de la page course R1C4 (Figma 180:39915). Musique provisoire (la fiche est au trot).
  { num: 3, nom: 'Super Zoom', jockey: 'Abrivard A.', entr: 'Duvaldestin T.', cote: 20, musique: ['2p', '1p', '5p', '3p', '1p'] },
]

/** Ordres de préférence de l'IA, un par tirage : chaque relance passe au suivant.
 *  1er tirage à 4 chevaux = n° 1, 4, 7, 9 (57:23398) · relance = n° 2, 4, 9, 11 (81:25859).
 *  Seuls 7 chevaux existent : à 7 chevaux, la relance remontre les mêmes. */
const ORDRES = [[1, 4, 7, 9, 2, 11, 3], [2, 4, 9, 11, 1, 7, 3], [1, 7, 11, 2, 4, 9, 3], [4, 7, 2, 11, 9, 1, 3]]

/** Les n chevaux choisis par l'IA au tirage v (0 = premier tirage), dans l'ordre des numéros.
 *  `exclus` : chevaux retirés (non-partants, v4-7). Seuls 7 chevaux existent : au cas max, un retrait laisse 6 chevaux. */
export function selection(n: number, v = 0, exclus: number[] = []): Partant[] {
  const ordre = ORDRES[v % ORDRES.length].filter(x => !exclus.includes(x)).slice(0, Math.max(2, Math.min(7, n)))
  return PARTANTS.filter(p => ordre.includes(p.num)).sort((a, b) => a.num - b.num)
}

/** v4-15 (Figma 359:73606) : le favori de la course = la plus petite cote Gagnant de la page course (R1C4).
 *  Cankoura N°1 à 3,0 ; sa cote s'affiche en dégradé rouge-orange quand il est dans la sélection. */
export const FAVORI = 1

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
