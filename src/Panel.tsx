import type { ReactNode } from 'react'
import { departForce, forcerDepart, relancerChrono, useSecondes } from './components/chrono'
import { betInfo, type Pari } from './pari'
import { parcours, RECOMMANDE, type Options, type StepId } from './state'

/** Panneau de contrôle de la démo.
 *  Ordre : 1) où on en est dans le parcours · 2) les variantes à comparer (chacune dit sur quel écran elle se voit
 *  et y emmène quand on la change) · 3) le scénario de test · 4) ce qui est déjà décidé. */
const INK = '#2a0a6b'
const SF = '"SF Pro Text",-apple-system,sans-serif'
const BLEU = '#a9c2ff'

/** Où se trouve chaque écran dans l'app Betclic : zone (étiquette de la liste) + chemin complet (écran en cours). */
const ZONES = {
  Turf: '#6fe3a1',
  'Last Call': '#c79bff',
  Panier: '#ffd37a',
  'Mes paris': '#7fd4ff',
} as const
type Zone = keyof typeof ZONES
function lieu(id: StepId, o: Options): { zone: Zone; chemin: string[] } {
  const course = ['Turf', 'Course R1C4 · Prix Allez France']
  switch (id) {
    case 'home': return { zone: 'Turf', chemin: ['Turf', 'Accueil Turf'] }
    case 'course': return { zone: 'Turf', chemin: [...course, o.entree === 'E1' ? 'carte Last Call dans le carrousel' : 'type de pari « Last Call »'] }
    case 'config': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'choix du pari'] }
    case 'tirage': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'tirage'] }
    case 'revelation': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'sélection'] }
    case 'relance': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'sélection', 'Rejouer'] }
    case 'mise': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'choisis ta mise'] }
    case 'panier': return { zone: 'Panier', chemin: ['Panier', 'sélection Last Call'] }
    case 'valide': return { zone: 'Last Call', chemin: [...course, 'Last Call', 'après « Valider »', 'confirmation du pari'] }
    case 'valide-panier': return { zone: 'Panier', chemin: ['Panier', 'après « Parier »', 'confirmation du pari'] }
    case 'mesparis': return { zone: 'Mes paris', chemin: ['Mes paris', 'En cours'] }
    case 'live': return { zone: 'Turf', chemin: [...course, 'en live', 'après « Voir la course en live »'] }
  }
}
function Zone({ z, petit }: { z: Zone; petit?: boolean }) {
  return <span style={{ flex: 'none', padding: petit ? '2px 6px' : '3px 7px', borderRadius: 5, background: ZONES[z] + '22', color: ZONES[z], font: `600 ${petit ? 10 : 10.5}px/1.2 ${SF}`, whiteSpace: 'nowrap' }}>{z}</span>
}

function Seg<T extends string | number>({ value, items, onChange, cols = 1 }: { value: T; items: { v: T; label: string; desc?: string; tag?: string; reco?: boolean }[]; onChange: (v: T) => void; cols?: number }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap: 6 }}>
      {items.map(it => {
        const on = it.v === value
        return (
          <button key={String(it.v)} onClick={() => onChange(it.v)}
            style={{
              position: 'relative', textAlign: 'left', padding: '8px 10px', borderRadius: 10, cursor: 'pointer',
              border: `1px solid ${on ? '#8fb2ff' : 'rgba(255,255,255,.12)'}`,
              background: on ? 'linear-gradient(135deg,#5C9CFF,#7B3CFF)' : 'rgba(255,255,255,.04)',
              color: '#fff', font: `500 13px/1.25 ${SF}`, boxShadow: on ? `0 2px 0 ${INK}` : 'none',
            }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 12, height: 12, flex: 'none', borderRadius: 6, border: `1.5px solid ${on ? '#fff' : 'rgba(255,255,255,.35)'}`, display: 'grid', placeItems: 'center' }}>
                {on && <span style={{ width: 6, height: 6, borderRadius: 3, background: '#fff' }} />}
              </span>
              {it.label}
            </span>
            {it.desc && <span style={{ display: 'block', font: `400 11.5px/1.35 ${SF}`, color: on ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.55)', marginTop: 3, paddingLeft: 18 }}>{it.desc}</span>}
            {it.tag && <span style={{ position: 'absolute', top: 9, right: 9, font: `600 10px/1 ${SF}`, color: on ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.35)' }}>{it.tag}</span>}
            {it.reco && <span style={{ display: 'block', font: `600 10px/1.4 ${SF}`, color: on ? '#e3ecff' : BLEU, marginTop: 2, paddingLeft: 18 }}>★ Recommandé</span>}
          </button>
        )
      })}
    </div>
  )
}

/** Titre de bloc (« PARCOURS », « VARIANTES »…). */
function Bloc({ titre, children, tour }: { titre: string; children: ReactNode; tour?: string }) {
  return (
    <section data-tour={tour} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 12, minWidth: 0 }}>
      <div style={{ font: `700 11px/1 ${SF}`, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,.45)', paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,.08)' }}>{titre}</div>
      {children}
    </section>
  )
}

/** Sous-titre qui sépare les cas à tester des choix de parcours. */
function SousTitre({ children }: { children: ReactNode }) {
  return <div style={{ font: `600 12px/1.3 ${SF}`, color: BLEU, marginBottom: -2 }}>{children}</div>
}

/** Une question : titre, aide, options. */
function Question({ titre, aide, children, inactif }: { titre: string; aide?: string; children: ReactNode; inactif?: string }) {
  return (
    <div style={{ display: 'grid', gap: 7 }}>
      <div style={{ font: `700 13px/1.3 ${SF}`, color: '#fff' }}>{titre}</div>
      {aide && <div style={{ font: `400 11.5px/1.35 ${SF}`, color: 'rgba(255,255,255,.5)', marginTop: -3 }}>{aide}</div>}
      <div style={{ opacity: inactif ? 0.35 : 1, pointerEvents: inactif ? 'none' : undefined }}>{children}</div>
      {inactif && <div style={{ font: `400 11.5px/1.35 ${SF}`, color: '#ffd37a' }}>{inactif}</div>}
    </div>
  )
}

/** Nombre de variantes réglables sur chaque écran (pastille dans la liste du parcours), sans la direction artistique. */
const NB_OPTIONS: Partial<Record<StepId, number>> = { course: 1, config: 5, revelation: 6, relance: 6, mise: 2, panier: 1, valide: 1, 'valide-panier': 1 }
/** Écrans plein écran Last Call (ceux qui changent avec la direction artistique). */
const XP: StepId[] = ['config', 'tirage', 'revelation', 'relance', 'mise', 'valide']

const bouton = (actif: boolean) => ({ flex: 1, padding: '9px 10px', borderRadius: 10, border: '1px solid rgba(255,255,255,.16)', background: actif ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)', color: actif ? '#fff' : 'rgba(255,255,255,.4)', cursor: actif ? 'pointer' : 'default', font: `600 12.5px/1.2 ${SF}`, textAlign: 'left' as const })

export default function Panel({ o, set, setAll, step, goStep, onAide, pari, onChevaux, onReco, np, onNonPartant }: { pari: Pari; onChevaux: (n: number) => void; onReco: () => void; o: Options; set: (p: Partial<Options>) => void; setAll: (o: Options) => void; step: StepId; goStep: (s: StepId) => void; onAide: () => void; np: { sheet: boolean } | null; onNonPartant: () => void }) {
  const steps = parcours(o)
  useSecondes() // abonnement au chrono : le panneau suit le départ forcé
  const i = steps.findIndex(s => s.id === step)
  const ecarts = (['entree', 'config', 'bouton', 'prise', 'maxChevaux', 'timer', 'cotes', 'noms', 'da'] as const).filter(k => o[k] !== RECOMMANDE[k]).length
  const nav = (d: number) => { const s = steps[i + d]; if (s) goStep(s.id) }
  const fleche = (d: number, txt: string) => (
    <button onClick={() => nav(d)} disabled={!steps[i + d]} style={{ width: 34, height: 34, flex: 'none', borderRadius: 10, border: '1px solid rgba(255,255,255,.14)', background: 'rgba(255,255,255,.06)', color: '#fff', cursor: steps[i + d] ? 'pointer' : 'default', opacity: steps[i + d] ? 1 : .3, font: `600 15px/1 ${SF}` }}>{txt}</button>
  )

  // prise de pari : se règle depuis la révélation et sur tous les écrans du flow de mise
  const prise = (
    <Question titre="Prise de pari" aide="Ce qui se passe après la sélection.">
      <Seg value={o.prise} onChange={v => set({ prise: v })} items={[
        { v: 'A', tag: 'A', label: 'Mise dans Last Call', desc: '« Choisir ma mise » → montant, gains → PARI VALIDÉ ! plein écran.' },
        { v: 'B', tag: 'B', label: 'Panier Betclic', desc: '« Ajouter la sélection » → panier → pari validé (modale) → Mes paris.', reco: true }]} />
    </Question>
  )

  // direction artistique : choix secondaire, repliée tout en bas du panneau (demande du 30 déc.)
  const da = (
    <details style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 12 }}>
      <summary style={{ cursor: 'pointer', font: `500 12px/1.4 ${SF}`, color: 'rgba(255,255,255,.55)' }}>
        Direction artistique : {o.da === 'noir-or' ? 'Noir nuit & or' : 'Smart Tipster'}
      </summary>
      <div style={{ marginTop: 10 }}>
        <Seg value={o.da} onChange={v => set({ da: v })} items={[
          { v: 'noir-or', tag: 'v4', label: 'Noir nuit & or', desc: 'Fond noir, texture et motif or.', reco: true },
          { v: 'smart-tipster', tag: 'v3', label: 'Smart Tipster (d\'origine)', desc: 'Fond violet et bleu des premières versions.' }]} />
      </div>
    </details>
  )

  // v4-8a : départ de la course (chrono à 0) → pop-in « Les chevaux sont partis ! »
  const depart = (
    <Question titre="Départ de la course" aide="Met le chrono à 0 et ouvre la pop-in « Les chevaux sont partis ! ». Elle ne s'ouvre jamais seule quand le chrono arrive à 0.">
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={forcerDepart} disabled={departForce()} style={bouton(!departForce())}>Faire partir les chevaux</button>
        <button onClick={relancerChrono} style={bouton(true)}>Chrono à 1:58</button>
      </div>
    </Question>
  )

  // les options de l'écran affiché, et uniquement celles-là
  const optionsEcran =
    step === 'course' ? (
      <Question titre="Où le joueur trouve Last Call">
        <Seg value={o.entree} onChange={v => set({ entree: v })} items={[
          { v: 'E1', tag: 'E1', label: 'Une carte dans le carrousel', desc: 'En haut de la page course, avec les autres offres.', reco: true },
          { v: 'E2', tag: 'E2', label: 'Un type de pari', desc: 'En premier dans « Choisis ton pari ».' }]} />
      </Question>
    ) : step === 'config' ? (<>
      <Question titre="Ce que le joueur choisit">
        <Seg value={o.config} onChange={v => set({ config: v })} items={[
          { v: 'A', tag: 'A', label: 'Le type de pari', desc: 'Last Call prend le nombre de chevaux du pari (2 en Duo).' },
          { v: 'B', tag: 'B', label: 'Le type de pari + le nombre de chevaux', desc: 'Jusqu\'à 2 chevaux de plus que le pari (Duo : 2 à 4). Plus de chevaux = plus de combinaisons.', reco: true }]} />
      </Question>
      <Question titre="Texte du bouton">
        <Seg cols={2} value={o.bouton} onChange={v => set({ bouton: v })} items={[
          { v: 'decouvrir', label: 'Découvrir ma sélection', reco: true }, { v: 'parti', label: 'C\'est parti' }]} />
      </Question>
      <Question titre="Nombre de chevaux maximum" inactif={o.config === 'A' ? 'Avec « Le type de pari », le nombre est imposé par le pari.' : undefined}>
        <Seg cols={2} value={o.maxChevaux} onChange={v => set({ maxChevaux: v })} items={[
          { v: 'plus2', label: 'Pari + 2', desc: 'Duo : 2 à 4 (« 4 max »).', reco: true },
          { v: 'sept', label: 'Jusqu\'à 7', desc: 'Duo : 2 à 7 (« 7 max »).' }]} />
      </Question>
      <Question titre="En haut de l'écran">
        <Seg cols={2} value={o.timer} onChange={v => set({ timer: v })} items={[
          { v: 'chrono', label: 'Départ dans 01:58', desc: 'Décompte du DS.', reco: true },
          { v: 'imminent', label: 'Départ imminent', desc: 'Sans chiffres.' }]} />
      </Question>
    </>) : (step === 'revelation' || step === 'relance') ? (<>
      <SousTitre>Cas de sélection à tester</SousTitre>
      <Question titre="Nombre de chevaux" aide={`En ce moment : ${betInfo(pari.type).label}, ${o.config === 'A' ? betInfo(pari.type).n : pari.n} chevaux. À 7, la liste défile.`}
        inactif={o.config === 'A' ? 'Avec « Le type de pari » (écran Choix du pari), le nombre est imposé par le pari.' : undefined}>
        <Seg cols={4} value={pari.n} onChange={onChevaux} items={[
          { v: 2, label: '2', desc: 'Cas min' }, { v: 4, label: '4', desc: 'Normal' }, { v: 6, label: '6', desc: 'Chargé' }, { v: 7, label: '7', desc: 'Cas max' }]} />
      </Question>
      <Question titre="Non-partant" aide="Un cheval de la sélection est déclaré non-partant : ligne grisée dans le ticket et modale « Rejouer la sélection ». Rejouer le remplace.">
        <button onClick={onNonPartant} disabled={step === 'relance' || !!np?.sheet}
          style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,.16)', background: step === 'relance' || np?.sheet ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.1)', color: step === 'relance' || np?.sheet ? 'rgba(255,255,255,.4)' : '#fff', cursor: step === 'relance' || np?.sheet ? 'default' : 'pointer', font: `600 12.5px/1.2 ${SF}`, textAlign: 'left' }}>
          {np?.sheet ? 'Non-partant annoncé' : 'Déclarer un non-partant'}
        </button>
      </Question>
      {depart}
      <Question titre="Cotes" aide="Cas max des cotes : des cotes à 3 chiffres restent calées à droite du ticket.">
        <Seg cols={2} value={o.cotes ?? 'normales'} onChange={v => set({ cotes: v })} items={[
          { v: 'normales', label: 'Cotes de la course', desc: 'R1C4 Saint-Cloud.', reco: true },
          { v: 'longues', label: 'Cotes longues', desc: 'Cas max : 999 et 120.' }]} />
      </Question>
      <Question titre="Nom d'entraîneur" aide="Nom long et fictif sur le 2e cheval : le jockey reste entier, l'entraîneur est coupé avec « … », la cote ne bouge pas.">
        <Seg cols={2} value={o.noms ?? 'normaux'} onChange={v => set({ noms: v })} items={[
          { v: 'normaux', label: 'Noms de la course', reco: true },
          { v: 'longs', label: 'Nom long', desc: 'Delacroix-Montmorency J.-B.' }]} />
      </Question>
      <SousTitre>Choix de parcours</SousTitre>
      {prise}
    </>) : (step === 'mise' || step === 'valide' || step === 'panier' || step === 'valide-panier') ? (<>
      {prise}
      {step === 'mise' && <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', font: `400 12.5px/1.4 ${SF}`, color: 'rgba(255,255,255,.75)' }}>
        <span style={{ color: '#6fe3a1', fontWeight: 700 }}>✓</span>
        <span>Le joueur mise <b style={{ color: '#fff', fontWeight: 600 }}>dans Last Call</b>, sans panier : montant par combinaison (glisser ou 4 montants rapides), mise totale et gains possibles suivent. Montants 1 / 2 / 3 / 10 € provisoires.</span>
      </div>}
    </>) : (
      <div style={{ font: `400 12.5px/1.45 ${SF}`, color: 'rgba(255,255,255,.55)' }}>
        Pas de variante sur cet écran. Les écrans marqués <span style={{ color: BLEU, fontWeight: 600 }}>◆</span> dans le parcours en ont.
      </div>
    )

  const options = <>{optionsEcran}{['config', 'mise'].includes(step) && depart}{XP.includes(step) && da}</>

  return (
    <aside style={{
      width: 360, flex: 'none', height: 'min(852px, calc(100vh - 48px))', overflowY: 'auto', boxSizing: 'border-box', padding: '24px 22px 32px',
      background: 'rgba(20,16,38,.92)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 28, boxShadow: '0 30px 80px rgba(0,0,0,.45)', display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 26, alignContent: 'start',
    }} className="no-scrollbar">
      <header style={{ display: 'grid', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ font: '800 italic 24px/1 Betclic', color: '#fff', textShadow: `0 2px 0 ${INK}`, WebkitTextStroke: `1px ${INK}` }}>Last Call · démo</div>
          <button onClick={onAide} title="Revoir la présentation du panneau" style={{ flex: 'none', height: 26, padding: '0 10px', borderRadius: 13, border: '1px solid rgba(255,255,255,.16)', background: 'rgba(255,255,255,.06)', color: BLEU, cursor: 'pointer', font: `600 11.5px/1 ${SF}` }}>? Présentation</button>
        </div>
        <div style={{ font: `400 12.5px/1.4 ${SF}`, color: 'rgba(255,255,255,.6)' }}>Le téléphone se joue comme l'app. Ici, tu changes d'écran et tu règles les options de l'écran affiché.</div>
      </header>

      {/* 1 · Parcours */}
      <Bloc titre="Parcours">
        <div data-tour="nav" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {fleche(-1, '←')}
          <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
            <div style={{ font: `600 10.5px/1.2 ${SF}`, color: BLEU }}>Écran {i + 1} sur {steps.length}</div>
            <div style={{ font: `700 14px/1.3 ${SF}`, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{steps[i]?.label}</div>
          </div>
          {fleche(1, '→')}
        </div>
        {i >= 0 && (() => { const l = lieu(step, o); return (
          <div data-tour="lieu" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 6, padding: '9px 10px', borderRadius: 10, background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ font: `600 10.5px/1.2 ${SF}`, color: 'rgba(255,255,255,.5)' }}>Dans l'app</span>
              <Zone z={l.zone} />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', rowGap: 2, font: `500 12px/1.45 ${SF}`, color: 'rgba(255,255,255,.85)' }}>
              {l.chemin.map((c, k) => <span key={k}>{k > 0 && <span style={{ color: 'rgba(255,255,255,.35)', margin: '0 5px' }}>›</span>}<span style={{ whiteSpace: 'nowrap', ...(k === l.chemin.length - 1 ? { color: '#fff', fontWeight: 600 } : {}) }}>{c}</span></span>)}
            </div>
          </div>) })()}
        <ol data-tour="liste" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 2 }}>
          {steps.map((s, k) => {
            const on = s.id === step, fait = k < i, nb = NB_OPTIONS[s.id]
            return (
              <li key={s.id}>
                <button onClick={() => goStep(s.id)} style={{
                  width: '100%', display: 'flex', gap: 10, alignItems: 'center', padding: '6px 8px', borderRadius: 8, cursor: 'pointer', textAlign: 'left',
                  border: 'none', background: on ? 'rgba(143,178,255,.18)' : 'transparent', color: on ? '#fff' : fait ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.8)',
                  font: `${on ? 600 : 400} 12.5px/1.3 ${SF}`,
                }}>
                  <span style={{ width: 18, height: 18, flex: 'none', borderRadius: 9, display: 'grid', placeItems: 'center', background: on ? '#8fb2ff' : 'rgba(255,255,255,.1)', color: on ? INK : '#fff', font: `700 10px/1 ${SF}` }}>{k + 1}</span>
                  <span style={{ flex: 1 }}>{s.label}</span>
                  {nb && <span title={`${nb} option${nb > 1 ? 's' : ''} sur cet écran`} style={{ flex: 'none', color: BLEU, font: `600 10px/1 ${SF}` }}>◆ {nb}</span>}
                  <Zone z={lieu(s.id, o).zone} petit />
                </button>
              </li>
            )
          })}
        </ol>
      </Bloc>

      {/* 2 · Options de l'écran affiché */}
      <Bloc tour="options" titre={`Options · ${steps[i]?.label ?? ''}`}>
        {options}
      </Bloc>

      <button data-tour="reco" onClick={() => { setAll(RECOMMANDE); onReco(); goStep('home') }} disabled={ecarts === 0}
        style={{ padding: '10px 12px', borderRadius: 10, border: 'none', cursor: ecarts ? 'pointer' : 'default', background: ecarts ? '#fff' : 'rgba(255,255,255,.06)', color: ecarts ? INK : BLEU, font: `700 12.5px/1.2 ${SF}` }}>
        {ecarts ? `★ Revenir au parcours recommandé (${ecarts} option${ecarts > 1 ? 's' : ''} différente${ecarts > 1 ? 's' : ''})` : '★ Tu vois le parcours recommandé'}
      </button>
    </aside>
  )
}
