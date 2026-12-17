import { useEffect, useState } from 'react'

/** Le pari en cours de construction (type + nombre de chevaux), gardé dans le navigateur. */
export type BetType = 'duo' | 'duop' | 'duoo' | 'duo4' | 'ter' | 'tero' | 'qua' | 'quao' | 'qui'
export type BetInfo = { k: BetType; a: string; b: string; label: string; rule: string; place: string; icon: string; n: number; ordered: boolean }

// icônes : exports Figma (bet_duo, bet_duo_ordre…) dans public/figma/config/
export const BET_TYPES: BetInfo[] = [
  { k: 'duo', a: 'DUO', b: 'gagnant', label: 'Duo gagnant', rule: 'les 2 premiers, dans le désordre', place: "Ils doivent finir 1er et 2e, dans n'importe quel ordre.", icon: 'c1748eb3a62c78406eb59e6cc10f20b17e12738b', n: 2, ordered: false },
  { k: 'duop', a: 'DUO', b: 'placé', label: 'Duo placé', rule: '2 chevaux parmi les 3 premiers', place: 'Ils doivent finir tous les deux dans les 3 premiers.', icon: 'c1748eb3a62c78406eb59e6cc10f20b17e12738b', n: 2, ordered: false },
  { k: 'duoo', a: 'DUO', b: 'ordre', label: 'Duo ordre', rule: 'les 2 premiers, dans l’ordre', place: 'Ils doivent finir 1er et 2e, dans cet ordre.', icon: '60cddc140c29061d340e251a42c951abc8ce26f4', n: 2, ordered: true },
  { k: 'duo4', a: 'DUO', b: '4', label: 'Duo 4', rule: '2 chevaux parmi les 4 premiers', place: 'Ils doivent finir tous les deux dans les 4 premiers.', icon: '0ae55b18607744c514ea0039c45c6ea185ac730f', n: 2, ordered: false },
  { k: 'ter', a: 'TERTIO', b: '', label: 'Tertio', rule: 'les 3 premiers, dans le désordre', place: "Ils doivent finir dans les 3 premiers, dans n'importe quel ordre.", icon: 'd4c7f4eddb37cbc39ddfd73991f6cae0defb5f5d', n: 3, ordered: false },
  { k: 'tero', a: 'TERTIO', b: 'ordre', label: 'Tertio ordre', rule: 'les 3 premiers, dans l’ordre', place: 'Ils doivent finir 1er, 2e et 3e, dans cet ordre.', icon: '0bd5bfdffb4ea957d3267166cad2ffae772e685b', n: 3, ordered: true },
  { k: 'qua', a: 'QUATRIO', b: '', label: 'Quatrio', rule: 'les 4 premiers, dans le désordre', place: "Ils doivent finir dans les 4 premiers, dans n'importe quel ordre.", icon: '2b2de7e2a706ec0fc3763ebcaee6b58a7a5fdc1a', n: 4, ordered: false },
  { k: 'quao', a: 'QUATRIO', b: 'ordre', label: 'Quatrio ordre', rule: 'les 4 premiers, dans l’ordre', place: 'Ils doivent finir 1er, 2e, 3e et 4e, dans cet ordre.', icon: 'f4af7086b2a701a72c4940bfff9536768832d14b', n: 4, ordered: true },
  // Quinté : ancien cas max (7 chevaux) ; plus proposé depuis le 17 déc. (Last Call = Duo seulement)
  { k: 'qui', a: 'QUINTÉ', b: '', label: 'Quinté', rule: 'les 5 premiers, dans le désordre', place: "Ils doivent finir dans les 5 premiers, dans n'importe quel ordre.", icon: '2b2de7e2a706ec0fc3763ebcaee6b58a7a5fdc1a', n: 5, ordered: false },
]
/** Types de pari proposés dans l'écran Choix du pari : le Duo seulement (décision du 17 déc., garde-fou de la page Objectif :
 *  le modèle ne couvre que le Duo). Tertio, Quatrio et Quinté restent dans BET_TYPES mais ne sont plus proposés. */
export const BET_TYPES_GRILLE = BET_TYPES.filter(b => b.n === 2)
export const estDuo = (k: BetType) => betInfo(k).n === 2
export const betInfo = (k: BetType) => BET_TYPES.find(b => b.k === k)!

/** Nombre de combinaisons jouées avec n chevaux (désordre : groupes ; ordre : tous les ordres). */
export function combinaisons(k: BetType, n: number): number {
  const t = betInfo(k)
  let r = 1
  if (t.ordered) { for (let i = 0; i < t.n; i++) r *= n - i; return r }
  for (let i = 0; i < t.n; i++) r = (r * (n - i)) / (i + 1)
  return Math.round(r)
}

export type Pari = { type: BetType; n: number }
/** Nombre de chevaux possible : de k (chevaux du pari) à k + 2 — Duo 2 à 4 (« plus2 », Figma 359:73449),
 *  ou jusqu'à 7 — Duo 2 à 7 (« sept », 17 déc. : remplace « jusqu'à 6 » de la variante Figma 377:20593 ; 7 = le cas max). */
export type MaxChevaux = 'plus2' | 'sept'
export const maxChevaux = (k: BetType, mode: MaxChevaux = 'plus2') => mode === 'sept' ? Math.max(7, betInfo(k).n + 2) : betInfo(k).n + 2
export const choixChevaux = (k: BetType, mode: MaxChevaux = 'plus2') => { const n = betInfo(k).n; return Array.from({ length: maxChevaux(k, mode) - n + 1 }, (_, i) => n + i) }
// borne large (7 max) : l'écran Choix du pari ramène le nombre au maximum de l'option choisie
const borne = (k: BetType, n: number) => Math.min(maxChevaux(k, 'sept'), Math.max(betInfo(k).n, n))
const KEY = 'lc-demo-pari-v3' // clé changée le 11 déc. : par défaut, le nombre de chevaux du pari (Duo 2)
export function usePari(): [Pari, (p: Partial<Pari>) => void] {
  const [p, setP] = useState<Pari>(() => {
    // ?type=duo&n=6 dans l'URL prime (captures, liens directs)
    const q = new URLSearchParams(location.search), u: Partial<Pari> = {}
    if (q.get('type')) u.type = q.get('type') as BetType
    if (q.get('n')) u.n = Number(q.get('n'))
    let p: Pari
    try { p = { type: 'duo', n: 2, ...JSON.parse(localStorage.getItem(KEY) || '{}'), ...u } } catch { p = { type: 'duo', n: 2, ...u } }
    // anciennes sauvegardes ou liens (Tertio, Quatrio, Quinté) : on revient au Duo gagnant
    if (!BET_TYPES.some(b => b.k === p.type) || !estDuo(p.type)) p = { ...p, type: 'duo' }
    return { ...p, n: borne(p.type, p.n) }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(p)) }, [p])
  return [p, (x) => setP(old => {
    const next = { ...old, ...x }
    next.n = borne(next.type, next.n)
    return next
  })]
}
