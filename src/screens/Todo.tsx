import { parcours, type Options, type StepId } from '../state'

/** Écran pas encore recodé : il sera remplacé, étape par étape, par l'écran ISO Figma. */
export default function Todo({ step, o, next }: { step: StepId; o: Options; next?: () => void }) {
  const s = parcours(o).find(x => x.id === step)
  return (
    <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#5C9CFF,#7B3CFF)', display: 'grid', placeItems: 'center', padding: 32, boxSizing: 'border-box' }}>
      <div style={{ textAlign: 'center', display: 'grid', gap: 12 }}>
        <div style={{ font: '800 italic 28px/1.1 Betclic', color: '#fff', WebkitTextStroke: '1px #2a0a6b', textShadow: '0 2px 0 #2a0a6b' }}>{s?.label}</div>
        <div style={{ font: '400 14px/1.4 "SF Pro Text",-apple-system,sans-serif', color: 'rgba(255,255,255,.8)' }}>Écran à recoder (ISO Figma).</div>
        {next && <button onClick={next} style={{ justifySelf: 'center', marginTop: 8, padding: '10px 18px', borderRadius: 20, border: 'none', background: '#fff', color: '#2a0a6b', font: '700 14px/1 "SF Pro Text",-apple-system,sans-serif', cursor: 'pointer' }}>Étape suivante</button>}
      </div>
    </div>
  )
}
