import { useEffect, type ReactNode } from 'react'
import { departForce, forcerDepart, relancerChrono, useSecondes } from './components/chrono'
import { betInfo, type Pari } from './pari'
import { parcours, RECOMMANDE, type Options, type StepId } from './state'
import './panel.css'

/** Panneau de contrôle de la démo.
 *  En haut (fixe) : l'écran affiché et le Tutorial · au milieu : le parcours, puis les réglages de l'écran
 *  (cas à tester d'abord, choix de parcours ensuite, direction artistique repliée) · en bas (fixe) : retour au recommandé. */

/** Nom court de chaque écran dans la liste, et son chemin dans l'app Betclic. */
const COURT: Record<StepId, string> = { home: 'Accueil Turf', course: 'Page course', config: 'Choix du pari', tirage: 'Tirage', revelation: 'Sélection', relance: 'Rejouer', mise: 'Mise', panier: 'Panier', valide: 'Pari validé', 'valide-panier': 'Pari validé', mesparis: 'Mes paris', live: 'Course en live' }
function chemin(id: StepId): string {
  const course = 'Turf › Course R1C4', lc = course + ' › Last Call'
  switch (id) {
    case 'home': return 'Turf › Accueil'
    case 'course': return course + ' › Carte du carrousel'
    case 'config': return lc + ' › Choix du pari'
    case 'tirage': return lc + ' › Tirage'
    case 'revelation': return lc + ' › Sélection'
    case 'relance': return lc + ' › Sélection › Rejouer'
    case 'mise': return lc + ' › Mise'
    case 'valide': return lc + ' › Confirmation'
    case 'panier': return 'Panier › Sélection Last Call'
    case 'valide-panier': return 'Panier › Confirmation'
    case 'mesparis': return 'Mes paris › En cours'
    case 'live': return course + ' › En live'
  }
}

/** Un réglage sur une ligne : nom et précision à gauche, contrôle à droite. */
function Ligne({ nom, aide, children }: { nom: string; aide?: string; children: ReactNode }) {
  return <div className="pc-ligne"><div><b>{nom}</b>{aide && <small>{aide}</small>}</div>{children}</div>
}
/** Choix courts, côte à côte. */
function Seg<T extends string | number>({ nom, value, items, onChange, inactif }: { nom: string; value: T; items: [T, string][]; onChange: (v: T) => void; inactif?: boolean }) {
  return (
    <div className="pc-seg" role="group" aria-label={nom}>
      {items.map(([v, label]) => <button key={String(v)} disabled={inactif} aria-pressed={v === value} onClick={() => onChange(v)}>{label}</button>)}
    </div>
  )
}
/** Choix qui demandent une explication. */
function Cartes<T extends string>({ nom, value, items, onChange }: { nom: string; value: T; items: { v: T; label: string; desc: string; reco?: boolean }[]; onChange: (v: T) => void }) {
  return (
    <div className="pc-cartes" role="group" aria-label={nom}>
      {items.map(it => (
        <button key={it.v} className="pc-carte" aria-pressed={it.v === value} onClick={() => onChange(it.v)}>
          <i /><span><b>{it.label}</b>{it.reco && <em>Recommandé</em>}<small>{it.desc}</small></span>
        </button>
      ))}
    </div>
  )
}
function Groupe({ titre, children }: { titre: string; children: ReactNode }) {
  return <section className="pc-groupe"><h2>{titre}</h2><div className="pc-bloc">{children}</div></section>
}

/** Écrans qui ont des réglages (repère ◆ dans la liste). */
const REGLABLES: StepId[] = ['config', 'revelation', 'relance', 'mise', 'panier', 'valide', 'valide-panier']
/** Écrans plein écran Last Call (ceux qui changent avec la direction artistique). */
const XP: StepId[] = ['config', 'tirage', 'revelation', 'relance', 'mise', 'valide']

export default function Panel({ o, set, setAll, step, goStep, onAide, pari, onChevaux, onReco, np, onNonPartant }: { pari: Pari; onChevaux: (n: number) => void; onReco: () => void; o: Options; set: (p: Partial<Options>) => void; setAll: (o: Options) => void; step: StepId; goStep: (s: StepId) => void; onAide: () => void; np: { sheet: boolean } | null; onNonPartant: () => void }) {
  const steps = parcours(o)
  useSecondes() // abonnement au chrono : le panneau suit le départ forcé
  const i = steps.findIndex(s => s.id === step)
  const ecarts = (['config', 'bouton', 'prise', 'maxChevaux', 'timer', 'cotes', 'noms', 'da'] as const).filter(k => o[k] !== RECOMMANDE[k]).length
  // flèches ← → du clavier : écran précédent / suivant (sauf pendant le tutorial ou sur un champ, un curseur)
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!d || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.lc-tour-bulle') || (e.target as HTMLElement).closest?.('input, textarea, [role=slider]')) return
      const s = steps[i + d]; if (s) goStep(s.id)
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  const fleche = (d: number, txt: string, nom: string) => (
    <button className="pc-fleche" aria-label={nom} disabled={!steps[i + d]} onClick={() => goStep(steps[i + d].id)}>{txt}</button>
  )
  const impose = o.config === 'A' // nombre de chevaux imposé par le pari

  const prise = (
    <Groupe titre="Prise de pari">
      <Cartes nom="Prise de pari" value={o.prise} onChange={v => set({ prise: v })} items={[
        { v: 'B', label: 'Panier Betclic', desc: 'Sélection → panier → pari validé', reco: true },
        { v: 'A', label: 'Mise dans Last Call', desc: 'Sélection → mise et gains → pari validé' }]} />
    </Groupe>
  )
  // v4-8a : départ de la course (chrono à 0) → pop-in « Les chevaux sont partis ! », jamais ouverte toute seule
  const depart = (
    <Ligne nom="Départ de la course" aide="Ouvre la modale de départ">
      <div className="pc-actions">
        <button className="pc-action" onClick={relancerChrono} aria-label="Remettre le chrono à 1:58">1:58</button>
        <button className="pc-action" onClick={forcerDepart} disabled={departForce()}>Lancer</button>
      </div>
    </Ligne>
  )

  // les réglages de l'écran affiché, et uniquement ceux-là
  const options =
    step === 'config' ? (<>
      <Groupe titre="Ce que le joueur choisit">
        <Cartes nom="Ce que le joueur choisit" value={o.config} onChange={v => set({ config: v })} items={[
          { v: 'B', label: 'Pari et nombre de chevaux', desc: 'Plus de chevaux = plus de combinaisons', reco: true },
          { v: 'A', label: 'Pari seulement', desc: 'Le nombre de chevaux est celui du pari' }]} />
      </Groupe>
      <Groupe titre="Réglages">
        <Ligne nom="Chevaux maximum" aide={impose ? 'Imposé par le pari' : 'En Duo : 4 ou 7'}>
          <Seg nom="Chevaux maximum" inactif={impose} value={o.maxChevaux} onChange={v => set({ maxChevaux: v })} items={[['plus2', 'Pari + 2'], ['sept', '7']]} />
        </Ligne>
        <Ligne nom="Chrono">
          <Seg nom="Chrono" value={o.timer} onChange={v => set({ timer: v })} items={[['chrono', 'Décompte'], ['imminent', 'Imminent']]} />
        </Ligne>
        <Ligne nom="Bouton">
          <Seg nom="Bouton" value={o.bouton} onChange={v => set({ bouton: v })} items={[['decouvrir', 'Découvrir'], ['parti', 'C\'est parti']]} />
        </Ligne>
        {depart}
      </Groupe>
    </>) : (step === 'revelation' || step === 'relance') ? (<>
      <Groupe titre="Cas à tester">
        <Ligne nom="Nombre de chevaux" aide={impose ? 'Imposé par le pari' : `${betInfo(pari.type).label}, de 2 à 7`}>
          <Seg nom="Nombre de chevaux" inactif={impose} value={impose ? betInfo(pari.type).n : pari.n} onChange={onChevaux} items={[[2, '2'], [4, '4'], [6, '6'], [7, '7']]} />
        </Ligne>
        <Ligne nom="Non-partant" aide="Un cheval est retiré">
          <button className="pc-action" onClick={onNonPartant} disabled={step === 'relance' || !!np?.sheet}>{np?.sheet ? 'Déclaré' : 'Déclarer'}</button>
        </Ligne>
        {depart}
        <Ligne nom="Cotes" aide="Longues : 999 et 120">
          <Seg nom="Cotes" value={o.cotes ?? 'normales'} onChange={v => set({ cotes: v })} items={[['normales', 'Normales'], ['longues', 'Longues']]} />
        </Ligne>
        <Ligne nom="Nom d'entraîneur" aide="Long : coupé avec « … »">
          <Seg nom="Nom d'entraîneur" value={o.noms ?? 'normaux'} onChange={v => set({ noms: v })} items={[['normaux', 'Normal'], ['longs', 'Long']]} />
        </Ligne>
      </Groupe>
      {prise}
    </>) : (step === 'mise' || step === 'valide' || step === 'panier' || step === 'valide-panier') ? (<>
      {step === 'mise' && <Groupe titre="Cas à tester">{depart}</Groupe>}
      {prise}
    </>) : <p className="pc-vide">Rien à régler sur cet écran.</p>

  return (
    <aside className="pc" aria-label="Panneau de contrôle">
      <header className="pc-haut">
        <div className="pc-tete">
          <h1>Last Call · démo</h1>
          <button className="pc-tuto" onClick={onAide}>Tutorial</button>
        </div>
        <div className="pc-nav" data-tour="nav">
          {fleche(-1, '←', 'Écran précédent')}
          <div><strong>{steps[i]?.label}</strong><small>{chemin(step)}</small></div>
          {fleche(1, '→', 'Écran suivant')}
        </div>
      </header>

      <div className="pc-corps">
        <ol className="pc-liste" data-tour="liste" style={{ gridTemplateRows: `repeat(${Math.ceil(steps.length / 2)}, auto)` }}>
          {steps.map((s, k) => (
            <li key={s.id}><button onClick={() => goStep(s.id)} aria-current={s.id === step ? 'step' : undefined}><span>{k + 1}</span>{COURT[s.id]}{REGLABLES.includes(s.id) && <em title="Réglages sur cet écran">◆</em>}</button></li>
          ))}
        </ol>
        <div className="pc-options" data-tour="options">{options}</div>
        {XP.includes(step) && (
          <details className="pc-da">
            <summary><span>Direction artistique</span><span>{o.da === 'noir-or' ? 'Noir nuit & or' : 'Smart Tipster'} ▾</span></summary>
            <Cartes nom="Direction artistique" value={o.da} onChange={v => set({ da: v })} items={[
              { v: 'noir-or', label: 'Noir nuit & or', desc: 'Fond noir, texture et motif or', reco: true },
              { v: 'smart-tipster', label: 'Smart Tipster', desc: 'Violet et bleu des premières versions' }]} />
          </details>
        )}
      </div>

      <footer className="pc-bas">
        <button className="pc-reco" data-tour="reco" disabled={ecarts === 0} onClick={() => { setAll(RECOMMANDE); onReco(); goStep('home') }}>
          {ecarts ? `Revenir au parcours recommandé (${ecarts})` : 'Parcours recommandé affiché'}
        </button>
      </footer>
    </aside>
  )
}
