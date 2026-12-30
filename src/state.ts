import { useEffect, useState } from 'react'

/** Les itérations du board Figma « Last-Call » (section v2), pilotées par le panneau de contrôle. */
export type Options = {
  entree: 'E1' | 'E2'                       // point d'entrée : carte carrousel / type de pari
  config: 'A' | 'B'                         // A : type de pari seul · B : type + nombre de chevaux
  chevaux: 4 | 6 | 7                        // cas de test : 4 chevaux, 6, cas max 7 (la liste défile)
  cta: 'A'                                  // le joueur mise dans le panier (l'option « tout de suite » est retirée)
  formatA: 'h2' | 'C3' | 'lignes' | 'tuiles' | 'ticket'  // 29 déc. : ticket H2 (retenu le 28 déc.) ; les autres restent dans le code, hors panneau
  bouton: 'decouvrir' | 'parti'             // libellé du bouton de l'écran Choix du pari
  prise: 'A' | 'B'                          // prise de pari : A = mise dans l'XP · B = panier (flow Figma d'origine)
  da: 'noir-or' | 'smart-tipster'           // direction artistique des écrans plein écran (v4 noir nuit & or · DA d'origine)
  maxChevaux: 'plus2' | 'sept'              // Choix du pari v4 : jusqu'à 2 chevaux de plus que le pari (« 4 max » en Duo) ou jusqu'à 7 (« 7 max »)
  timer: 'chrono' | 'imminent'              // Choix du pari v4 : timer DS « Départ dans 01:58 » ou « Départ imminent »
  noms?: 'normaux' | 'longs'                // cas de test (30 déc.) : nom d'entraîneur long (fictif) sur le 2e cheval
  cotes?: 'normales' | 'longues'            // cas de test (30 déc., Figma Last-Call-flow) : cotes à 3 chiffres (999, 120) calées à droite
}

export const RECOMMANDE: Options = { entree: 'E1', config: 'B', chevaux: 4, cta: 'A', formatA: 'h2', bouton: 'decouvrir', prise: 'B', da: 'noir-or', maxChevaux: 'plus2', timer: 'chrono', cotes: 'normales', noms: 'normaux' }

export type StepId = 'home' | 'course' | 'config' | 'tirage' | 'revelation' | 'relance' | 'mise' | 'panier' | 'valide' | 'valide-panier' | 'mesparis' | 'live'

/** Parcours selon les options : prise de pari A (mise dans l'XP) ou B (panier). */
export function parcours(o: Options): { id: StepId; label: string }[] {
  return [
    { id: 'home', label: 'Accueil Turf' },
    { id: 'course', label: 'Page de la course' },
    { id: 'config', label: 'Choix du pari' },
    { id: 'tirage', label: 'Tirage de la sélection (1,4 s)' },
    { id: 'revelation', label: 'Découverte de la sélection' },
    { id: 'relance', label: 'Rejouer une autre sélection' },
    ...(o.prise === 'B' ? [
      { id: 'panier' as StepId, label: 'Panier' },
      { id: 'valide-panier' as StepId, label: 'Pari validé' },
    ] : [
      { id: 'mise' as StepId, label: 'Choisis ta mise' },
      { id: 'valide' as StepId, label: 'Pari validé' },
    ]),
    { id: 'mesparis', label: 'Mes paris' },
    { id: 'live', label: 'Course en live (après le départ)' },
  ]
}

const KEY = 'lc-demo-options-v5' // clé changée le 29 déc. : ticket H2 et prise de pari B (panier, flow Figma 359:73419) par défaut pour tout le monde
export function useOptions(): [Options, (p: Partial<Options>) => void, (o: Options) => void] {
  const [o, setO] = useState<Options>(() => {
    // les paramètres d'URL (ex. ?entree=E1&formatA=C3) priment : liens directs et captures
    const q = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => k in RECOMMANDE).map(([k, v]) => [k, k === 'chevaux' ? Number(v) : v]))
    let saved = {}
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}') } catch { /* rien */ }
    const o = { ...RECOMMANDE, ...saved, ...q } as Options
    // on ne garde que les options actuelles (anciennes sauvegardes : cta « tout de suite », formatB…)
    return { ...(Object.fromEntries(Object.keys(RECOMMANDE).map(k => [k, o[k as keyof Options]])) as Options), cta: 'A', formatA: 'h2', maxChevaux: o.maxChevaux === 'sept' ? 'sept' : 'plus2' }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(o)) }, [o])
  return [o, (p) => setO(x => ({ ...x, ...p })), setO]
}
