import { useEffect, useLayoutEffect, useState } from 'react'
import type { StepId } from './state'

/** Mini présentation du panneau de contrôle (première visite, ou bouton « ? Présentation »).
 *  Chaque étape met en lumière une zone (attribut data-tour) et l'explique dans une bulle. */
const SF = '"SF Pro Text",-apple-system,sans-serif'
const INK = '#2a0a6b'
const ETAPES: { cible: string; titre: string; texte: string; ecran?: StepId }[] = [
  { cible: 'phone', ecran: 'home', titre: 'Le prototype se joue comme l’app', texte: 'Clique dans le téléphone comme sur ton mobile : chaque bouton mène à l’écran suivant du parcours Last Call.' },
  { cible: 'nav', titre: 'Change d’écran', texte: 'Les flèches ← → passent à l’écran précédent ou suivant, sans avoir à cliquer dans le téléphone.' },
  { cible: 'liste', titre: 'Tout le parcours d’un coup d’œil', texte: 'Clique sur un écran pour y aller directement. Le ◆ signale les écrans qui ont des variantes, l’étiquette de couleur la zone de l’app.' },
  { cible: 'lieu', titre: 'Où on est dans l’app', texte: 'Le chemin indique où se trouve l’écran affiché dans l’app Betclic.' },
  { cible: 'options', ecran: 'revelation', titre: 'Les variantes de cet écran', texte: 'Ici apparaissent uniquement les options de l’écran affiché. Change-les et compare directement dans le téléphone.' },
  { cible: 'reco', titre: 'Revenir au recommandé', texte: 'Un clic remet toutes les options recommandées et repart de l’accueil. Tu peux revoir cette présentation avec « ? Présentation ».' },
]
type Rect = { x: number; y: number; w: number; h: number }

export default function Onboarding({ step, goStep, onFin }: { step: StepId; goStep: (s: StepId) => void; onFin: () => void }) {
  const [i, setI] = useState(0)
  const [depart] = useState(step)               // l'écran où on était : on y revient à la fin
  const [r, setR] = useState<Rect | null>(null)
  const e = ETAPES[i]
  useEffect(() => { if (e.ecran) goStep(e.ecran) }, [i])
  // position de la zone mise en lumière (suivie au redimensionnement et quand le panneau change)
  useLayoutEffect(() => {
    let raf = 0
    const mesure = () => {
      const el = document.querySelector(`[data-tour="${e.cible}"]`)
      if (el) {
        el.scrollIntoView({ block: 'nearest' })
        const b = el.getBoundingClientRect(), m = e.cible === 'phone' ? 12 : 6
        setR(p => (p && p.x === b.left - m && p.y === b.top - m && p.w === b.width + 2 * m && p.h === b.height + 2 * m) ? p : { x: b.left - m, y: b.top - m, w: b.width + 2 * m, h: b.height + 2 * m })
      }
      raf = requestAnimationFrame(mesure)
    }
    mesure()
    return () => cancelAnimationFrame(raf)
  }, [i])
  const fin = () => { goStep(depart); onFin() }
  useEffect(() => {
    const k = (ev: KeyboardEvent) => { if (ev.key === 'Escape') fin(); if (ev.key === 'ArrowRight' || ev.key === 'Enter') suivant(); if (ev.key === 'ArrowLeft') setI(x => Math.max(0, x - 1)) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  const suivant = () => (i < ETAPES.length - 1 ? setI(i + 1) : fin())
  if (!r) return null

  // bulle : à gauche de la zone (panneau à droite) ; à droite pour le téléphone
  const BW = 300
  const aGauche = e.cible !== 'phone'
  const bx = aGauche ? r.x - BW - 18 : r.x + r.w + 18
  const by = Math.min(Math.max(16, r.y + r.h / 2 - 90), innerHeight - 200)
  const ecran = ETAPES.length

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000 }}>
      {/* voile + découpe sur la zone (clics bloqués pendant la présentation) */}
      <div onClick={suivant} style={{ position: 'absolute', inset: 0 }} />
      <div className="lc-tour-trou" style={{ position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: e.cible === 'phone' ? 52 : 14, boxShadow: '0 0 0 9999px rgba(8,6,20,.72), 0 0 0 2px #8fb2ff, 0 0 24px 4px rgba(143,178,255,.45)', pointerEvents: 'none', transition: 'all .35s cubic-bezier(.3,.7,.3,1)' }} />
      <div key={i} className="lc-tour-bulle" style={{ position: 'absolute', left: bx, top: by, width: BW, boxSizing: 'border-box', padding: '16px 16px 14px', borderRadius: 16, background: '#fff', color: '#050512', boxShadow: '0 20px 50px rgba(0,0,0,.45)', display: 'grid', gap: 8, transition: 'top .35s, left .35s' }}>
        <div style={{ font: `600 11px/1 ${SF}`, color: '#7b3cff', letterSpacing: '.04em' }}>{i + 1} / {ecran}</div>
        <div style={{ font: `800 italic 19px/1.15 Betclic`, color: INK }}>{e.titre}</div>
        <div style={{ font: `400 13.5px/1.45 ${SF}`, color: '#3b3b4f' }}>{e.texte}</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {ETAPES.map((_, k) => <span key={k} onClick={() => setI(k)} style={{ width: k === i ? 16 : 6, height: 6, borderRadius: 3, cursor: 'pointer', background: k === i ? 'linear-gradient(90deg,#5C9CFF,#9500FF)' : '#d9d9e3', transition: 'width .25s' }} />)}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {i < ecran - 1 && <button onClick={fin} style={{ border: 'none', background: 'transparent', color: '#6b6b80', cursor: 'pointer', font: `600 13px/1 ${SF}`, padding: '9px 8px' }}>Passer</button>}
            <button onClick={suivant} style={{ border: 'none', borderRadius: 10, cursor: 'pointer', padding: '9px 14px', color: '#fff', font: `700 13px/1 ${SF}`, background: 'linear-gradient(135deg,#5C9CFF,#7B3CFF)', boxShadow: `0 2px 0 ${INK}` }}>{i < ecran - 1 ? 'Suivant' : 'C’est parti'}</button>
          </div>
        </div>
        {/* petite flèche vers la zone */}
        <span style={{ position: 'absolute', top: Math.min(Math.max(20, r.y + r.h / 2 - by - 7), 150), [aGauche ? 'right' : 'left']: -7, width: 14, height: 14, background: '#fff', transform: 'rotate(45deg)' }} />
      </div>
    </div>
  )
}
