import { createContext, useContext } from 'react'

/** Les 4 courses ouvrables depuis « Maintenant » (30 déc.). Source unique : l'accueil, la page course, les cartes du carrousel,
 *  la sélection Last Call, le panier et Mes paris lisent tous ce fichier, donc les partants sont les mêmes partout.
 *  Prix Allez France : données des maquettes Figma. Les 3 autres courses : noms, cotes et statistiques fictifs (démonstration). */
export type Partant = {
  num: number; nom: string; jockey: string; entr: string; cote: number; musique: string[]
  casaque: string        // public/figma/casaques/<casaque>.png
  fiche: string          // sexe et âge
  gains: string
}
export type TagTipster = 'leader' | 'challenger' | 'outsider'
type Jockey = { num: number; classement: number; victoires: number; places: number }
export type Course = {
  id: string; code: string; nom: string; hippodrome: string; pays: 'fr' | 'cl'
  discipline: 'Plat' | 'Attelé'; distance: number; dotation: string; conditions: string
  heure: string; minutes: number   // heure de départ, et délai affiché sur l'accueil
  chrono: number                   // secondes restantes à l'ouverture de la course
  joueLe: string                   // date du pari dans Mes paris
  partants: Partant[]
  /** Les 7 chevaux que Last Call peut proposer, du plus au moins probable. */
  choix: [number, number, number, number, number, number, number]
  /** Smart Tipster (PRD MDP-4833) : 3 chevaux au plus, un par tag. Mêmes chevaux dans le carrousel et dans la liste des partants. */
  tipster: Record<TagTipster, number>
  jockeys: { rouge: Jockey; bleu: Jockey; gris: Jockey }   // cartes Top Jockey
}

/** Une ligne par partant : n°, nom, jockey, entraîneur, cote, musique, casaque, sexe et âge, gains. */
const p = (num: number, nom: string, jockey: string, entr: string, cote: number, musique: string, casaque: string, fiche: string, gains: string): Partant =>
  ({ num, nom, jockey, entr, cote, musique: musique.split(' '), casaque, fiche, gains })

export const COURSES: Course[] = [
  {
    id: 'allez-france', code: 'R1C4', nom: 'Prix Allez France', hippodrome: 'Saint-Cloud', pays: 'fr',
    discipline: 'Plat', distance: 2100, dotation: '40 000€', conditions: 'Course D • Départ en stalles', heure: '14h25', minutes: 3, chrono: 118, joueLe: '04/12/26 14:23',
    // sélection Last Call : maquettes validées (Figma 359:73606). N° 6 et 10 absents : 9 partants, comme sur la page course.
    partants: [
      p(1, 'Cankoura', 'Barzalona M.', 'Fabre A.', 3, '1p 2p 1p 3p 5p', 'vert', 'F6', '61 055 €'),
      p(2, 'Apollon', 'Demuro C.', 'Graffard F.', 13, '1p 2p 1p 3p 5p', 'bleu', 'M5', '48 210 €'),
      p(3, 'Super Zoom', 'Abrivard A.', 'Duvaldestin T.', 20, '2p 1p 5p 3p 1p', 'etoile', 'H7', '39 740 €'),
      p(4, 'Tajlina', 'Lecœuvre C.', 'Rouget J.', 6, '1p 1p 2p 4p 1p', 'lime', 'F4', '57 900 €'),
      p(5, 'Riyabovka', 'Pasquier S.', 'Robert J.', 23, '5p 4p 6p 2p 8p', 'orange', 'F5', '27 380 €'),
      p(7, 'Sunly', 'Guyon M.', 'Head F.', 8.5, '2p 3p 2p 3p 4p', 'etoile', 'F4', '52 615 €'),
      p(8, 'Looping Griff', 'Mottier M.', 'Robert J.', 31, '7p 8p 5p 4p 9p', 'soleil', 'H8', '22 140 €'),
      p(9, "Mirage d'Or", 'Soumillon C.', 'Ferland C.', 11, '6p 1p 7p 3p 9p', 'losange', 'H6', '44 325 €'),
      p(11, 'Tenessee John', 'Mendizabal I.', 'Pantall H.', 21, '6p 1p 7p 3p 9p', 'raye', 'M5', '33 870 €'),
    ],
    choix: [1, 4, 7, 9, 2, 11, 3], tipster: { leader: 1, challenger: 4, outsider: 11 },
    jockeys: { rouge: { num: 7, classement: 5, victoires: 2, places: 5 }, bleu: { num: 9, classement: 2, victoires: 3, places: 6 }, gris: { num: 2, classement: 8, victoires: 1, places: 4 } },
  },
  {
    id: 'la-roque', code: 'R4C7', nom: 'Prix De La Roque', hippodrome: 'Deauville', pays: 'fr',
    discipline: 'Plat', distance: 1600, dotation: '32 000€', conditions: 'Course E • Départ en stalles', heure: '14h26', minutes: 4, chrono: 178, joueLe: '04/12/26 14:24',
    partants: [
      p(1, 'Grand Large', 'Vanacker N.', 'Lemoine B.', 9.5, '3p 2p 4p 1p 6p', 'marine', 'H5', '41 260 €'),
      p(2, 'Belle Aurore', 'Pouchin A.', 'Vasseur D.', 2.8, '1p 1p 3p 2p 1p', 'mauve', 'F4', '68 940 €'),
      p(3, 'Cap Nord', 'Delmas R.', 'Lemoine B.', 14, '4p 5p 2p 7p 3p', 'losange', 'H6', '35 120 €'),
      p(4, 'Sable Fin', 'Collette A.', 'Hardouin E.', 18, '5p 3p 8p 2p 6p', 'soleil', 'F5', '29 480 €'),
      p(5, 'Rivage Doré', 'Grandval M.', 'Caron P.', 5.2, '2p 1p 2p 5p 1p', 'orange', 'M4', '58 300 €'),
      p(6, 'Baie Des Vents', 'Ferrand L.', 'Vasseur D.', 27, '8p 6p 4p 9p 5p', 'bleu', 'F6', '19 750 €'),
      p(7, 'Écume', 'Roger C.', 'Caron P.', 7.4, '2p 4p 1p 3p 2p', 'emeraude', 'F4', '46 815 €'),
      p(8, "Nuit d'Orage", 'Nolin P.', 'Hardouin E.', 22, '7p 2p 9p 6p 4p', 'raye', 'F5', '24 630 €'),
      p(9, 'Vent Debout', 'Mary P.', 'Texier G.', 35, '9p 7p 8p 5p 0p', 'etoile', 'H7', '15 990 €'),
      p(10, 'Marée Haute', 'Costa J.', 'Texier G.', 41, '0p 9p 6p 8p 7p', 'lime', 'F6', '12 480 €'),
    ],
    choix: [2, 5, 7, 1, 3, 8, 4], tipster: { leader: 2, challenger: 5, outsider: 8 },
    jockeys: { rouge: { num: 5, classement: 3, victoires: 4, places: 5 }, bleu: { num: 7, classement: 6, victoires: 2, places: 7 }, gris: { num: 1, classement: 9, victoires: 1, places: 5 } },
  },
  {
    id: 'syracuse', code: 'R4C3', nom: 'Prix de Syracuse', hippodrome: 'Cagnes-sur-Mer', pays: 'fr',
    discipline: 'Attelé', distance: 2925, dotation: '28 000€', conditions: 'Course D • Départ à l’autostart', heure: '14h27', minutes: 5, chrono: 238, joueLe: '04/12/26 14:25',
    partants: [
      p(1, 'Jazz Du Vivier', 'Rossi M.', 'Garcin L.', 12, '3a 5a 2a Da 4a', 'raye-bleu', 'H7', '84 510 €'),
      p(2, 'Kalinka Bleue', 'Lambert T.', 'Lambert T.', 16, '4a 2a 6a 3a 7a', 'bleu', 'F6', '71 230 €'),
      p(3, 'Joyau Rare', 'Garnier P.', 'Bellini S.', 4.1, '1a 2a 1a 4a 1a', 'rouge', 'M7', '118 600 €'),
      p(4, "Kiwi d'Azur", 'Moreau J.', 'Garcin L.', 6.8, '2a 1a 3a 2a 5a', 'lime', 'H6', '96 480 €'),
      p(5, 'Java Des Pins', 'Bellini S.', 'Bellini S.', 24, '6a Da 4a 5a 3a', 'vert', 'F7', '58 720 €'),
      p(6, 'Kador Vif', 'Faure D.', 'Perrin G.', 3.4, '1a 1a 2a 1a 3a', 'etoile', 'H6', '124 950 €'),
      p(7, 'Jupiter Royal', 'Chevalier E.', 'Roux N.', 9.1, '3a 4a 1a 6a 2a', 'soleil', 'H7', '89 340 €'),
      p(8, 'Kenza De Mai', 'Roux N.', 'Roux N.', 38, '8a 7a Da 9a 6a', 'mauve', 'F6', '41 870 €'),
      p(9, 'Jasmin Noir', 'Marchetti L.', 'Perrin G.', 19, '5a 3a 7a 2a Da', 'losange', 'H7', '66 150 €'),
      p(10, 'Kéops Du Lys', 'Perrin G.', 'Perrin G.', 45, '9a 8a 6a Da 7a', 'orange', 'H6', '37 520 €'),
      p(11, "Junon d'Estérel", 'Blanc V.', 'Dumas F.', 52, 'Da 9a 8a 7a 0a', 'etoile-mauve', 'F7', '33 280 €'),
      p(12, 'Karma Du Port', 'Olivier R.', 'Garcin L.', 61, '0a 8a Da 9a 8a', 'emeraude', 'F6', '28 910 €'),
      p(13, 'Jolly Sun', 'Simonet K.', 'Dumas F.', 74, '7a 0a 9a Da 9a', 'raye', 'M7', '25 440 €'),
      p(14, 'Kyrie Du Bois', 'Dumas F.', 'Dumas F.', 88, 'Da Da 0a 8a 0a', 'marine', 'F6', '21 060 €'),
    ],
    choix: [6, 3, 4, 7, 1, 9, 2], tipster: { leader: 6, challenger: 3, outsider: 9 },
    jockeys: { rouge: { num: 3, classement: 4, victoires: 3, places: 7 }, bleu: { num: 4, classement: 1, victoires: 5, places: 6 }, gris: { num: 7, classement: 7, victoires: 2, places: 4 } },
  },
  {
    id: 'imagina', code: 'R4C2', nom: 'Prix Imagina', hippodrome: 'Santiago', pays: 'cl',
    discipline: 'Plat', distance: 1800, dotation: '25 000€', conditions: 'Course F • Départ en stalles', heure: '14h28', minutes: 6, chrono: 298, joueLe: '04/12/26 14:26',
    partants: [
      p(1, 'Rey Del Valle', 'Rojas P.', 'Castro H.', 4.6, '2p 1p 4p 1p 2p', 'raye', 'M4', '38 420 €'),
      p(2, 'Luna Austral', 'Medina D.', 'Salinas V.', 15, '5p 3p 2p 6p 4p', 'marine', 'F4', '24 760 €'),
      p(3, 'Viento Sur', 'Vidal C.', 'Castro H.', 7.7, '3p 2p 5p 1p 3p', 'emeraude', 'H5', '31 950 €'),
      p(4, 'Don Aurelio', 'Araya F.', 'Bravo E.', 11, '4p 1p 6p 3p 5p', 'losange', 'H6', '28 340 €'),
      p(5, 'Cordillera', 'Soto M.', 'Salinas V.', 3.2, '1p 1p 2p 1p 4p', 'rouge', 'F4', '45 180 €'),
      p(6, 'Estrella Fugaz', 'Contreras J.', 'Bravo E.', 26, '7p 5p 8p 4p 6p', 'etoile', 'F5', '16 890 €'),
      p(7, 'Mapocho', 'Fuentes R.', 'Ibarra O.', 18, '6p 4p 3p 7p 2p', 'bleu', 'H5', '21 470 €'),
      p(8, 'Fuego Lento', 'Pizarro L.', 'Ibarra O.', 33, '8p 9p 5p 6p 7p', 'soleil', 'H7', '13 620 €'),
      p(9, 'La Serena', 'Tapia N.', 'Castro H.', 47, '9p 8p 7p 9p 8p', 'mauve', 'F5', '9 850 €'),
    ],
    choix: [5, 1, 3, 4, 2, 7, 6], tipster: { leader: 5, challenger: 1, outsider: 7 },
    jockeys: { rouge: { num: 1, classement: 2, victoires: 4, places: 6 }, bleu: { num: 3, classement: 5, victoires: 3, places: 4 }, gris: { num: 4, classement: 10, victoires: 1, places: 6 } },
  },
]

export const trouverCourse = (id?: string | null) => COURSES.find(c => c.id === id) ?? COURSES[0]
export const partant = (c: Course, num: number) => c.partants.find(x => x.num === num)!
export const tagTipster = (c: Course, num: number) => (Object.keys(c.tipster) as TagTipster[]).find(t => c.tipster[t] === num)
export const casaque = (x: Partant) => `/figma/casaques/${x.casaque}.png`
/** « Plat • 40 000€ • 2100m • 9 partants » (page course) ; sans la dotation sur l'accueil. */
export const infosCourse = (c: Course, dotation = true) => [c.discipline, ...(dotation ? [c.dotation] : []), `${c.distance}m`, `${c.partants.length} partants`].join(' • ')

/** Le favori : la plus petite cote Gagnant de la course. */
export const favori = (c: Course) => c.partants.reduce((a, b) => (b.cote < a.cote ? b : a)).num
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Course affichée, posée par App et lue par tous les écrans. */
export const CourseContext = createContext<Course>(COURSES[0])
export const useCourse = () => useContext(CourseContext)
