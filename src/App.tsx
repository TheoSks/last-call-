import { useEffect, useRef, useState } from 'react'
import Phone from './Phone'
import Panel from './Panel'
import Onboarding from './Onboarding'
import Todo from './screens/Todo'
import Home from './screens/Home'
import Course from './screens/Course'
import Config from './screens/Config'
import Tirage from './screens/Tirage'
import Revelation, { type NonPartant } from './screens/Revelation'
import Panier from './screens/Panier'
import ValideXP from './screens/ValideXP'
import Mise from './screens/Mise'
import Valide from './screens/Valide'
import MesParis from './screens/MesParis'
import CourseLive from './screens/CourseLive'
import { selection } from './partants'
import { usePari, betInfo } from './pari'
import { parcours, useOptions, type StepId } from './state'
import { DAProvider } from './components/FondXP'
import PopinDepart from './components/PopinDepart'
import { departForce, useSecondes } from './components/chrono'

/** Démo des itérations : téléphone au centre, panneau de contrôle à droite.
 *  `?capture` rend l'écran seul en 393×852 (comparaisons Figma | build). */
export default function App() {
  const [o, set, setAll] = useOptions()
  const [pari, setPari] = usePari()
  const [tirage, setTirage] = useState(0)   // n° du tirage (0 = 1er, +1 à chaque relance)
  const [mise, setMise] = useState(1)
  // v4-7 · non-partant (cas de test, bouton du panneau) : `?np=7` le déclare d'office en capture, `&npferme` sans la bottom sheet
  const [np, setNp] = useState<NonPartant | null>(() => { const q = new URLSearchParams(location.search); return q.has('np') ? { num: Number(q.get('np')) || 7, tirage: 0, sheet: !q.has('npferme') } : null })
  // présentation du panneau : à la première visite, puis via « ? Présentation »
  // règle : elle ne s'ouvre seule qu'une fois. Dès qu'elle s'affiche, elle est notée « vue » (même si on recharge
  // ou ferme l'onglet en cours de route) ; ensuite elle ne revient que par le bouton « ? Présentation ».
  const [tour, setTour] = useState(() => !localStorage.getItem('lc-demo-tour'))
  useEffect(() => { if (tour) localStorage.setItem('lc-demo-tour', '1') }, [tour])
  const finTour = () => setTour(false)
  const [intro, setIntro] = useState(false) // révélation qui enchaîne directement sur le tirage       // mise de base du panier (× combinaisons)
  const [step, setStep] = useState<StepId>(() => { const h = location.hash.slice(2) as StepId; return ['home','course','config','tirage','revelation','relance','mise','panier','valide','valide-panier','mesparis','live'].includes(h) ? h : 'home' })
  useEffect(() => { location.hash = '/' + step }, [step])
  useEffect(() => { if (step !== 'revelation') setIntro(false) }, [step])
  const steps = parcours(o)
  // nombre de chevaux montrés : celui du choix du pari (B : choisi par le joueur · A : imposé par le type)
  const nChevaux = o.config === 'B' ? pari.n : betInfo(pari.type).n
  // panneau « Nombre de chevaux » (4 / 6 / 7) → règle le pari B ; et inversement
  const premier = useRef(true)
  // cas de test : 7 chevaux = Quinté (cas max) ; 6 chevaux passe en Quatrio si le pari ne le permet pas (k + 2) ; 4 quitte le Quinté
  useEffect(() => {
    if (premier.current) { premier.current = false; return }
    const k = betInfo(pari.type).n
    const type = o.chevaux === 7 ? 'qui' : o.chevaux === 6 && k + 2 < 6 ? 'qua' : o.chevaux === 4 && pari.type === 'qui' ? 'duo' : pari.type
    setPari({ type, n: o.chevaux })
    if (o.config !== 'B') set({ config: 'B' })
  }, [o.chevaux])
  useEffect(() => { if ((pari.n === 4 || pari.n === 6 || pari.n === 7) && pari.n !== o.chevaux) set({ chevaux: pari.n as 4 | 6 | 7 }) }, [pari.n])
  // si l'étape courante disparaît du parcours (ex. panier en prise A), on revient à la révélation
  useEffect(() => { if (!steps.some(s => s.id === step)) setStep('revelation') }, [o])
  const i = steps.findIndex(s => s.id === step)
  const next = i >= 0 && i < steps.length - 1 ? () => setStep(steps[i + 1].id) : undefined
  // sélection en cours : le non-partant est retiré dès la relance qui suit son annonce
  const sel = () => selection(nChevaux, tirage, np && tirage > np.tirage ? [np.num] : [])
  // déclare un non-partant dans la sélection affichée : Sunly (N°7, Figma) s'il y est, sinon le 3e cheval
  const declarerNP = () => {
    const s = sel(), p = s.find(c => c.num === 7) ?? s[Math.min(2, s.length - 1)]
    setNp({ num: p.num, tirage, sheet: true }); setIntro(false); setStep('revelation')
  }
  const relancer = () => { setIntro(false); setStep('relance') }

  const screen =
    step === 'home' ? <Home onOpenRace={() => setStep('course')} /> :
    step === 'course' ? <Course key={o.entree} entree={o.entree} onBack={() => setStep('home')} onOpenLC={() => setStep('config')} /> :
    step === 'config' ? <Config key={o.config} variante={o.config} bouton={o.bouton} max={o.maxChevaux} timer={o.timer} pari={pari} setPari={setPari} onClose={() => setStep('course')} onLaunch={() => setStep('tirage')} /> :
    step === 'tirage' ? <Tirage nChevaux={nChevaux} onDone={() => { setTirage(0); setNp(null); setIntro(true); setStep('revelation') }} /> :
    (step === 'revelation' || step === 'relance') ? <Revelation key={o.formatA} format={o.formatA} pari={pari} nChevaux={nChevaux} tirage={tirage} setTirage={setTirage} relance={step === 'relance'} intro={intro} np={np} onFermerNP={() => setNp(x => x && { ...x, sheet: false })} onRelancerNP={() => { setNp(x => x && { ...x, sheet: false }); relancer() }} onClose={() => setStep('course')} onRelance={relancer} onRelanceFin={() => setStep('revelation')} cta={o.prise === 'B' ? 'Ajouter la sélection' : 'Choisir ma mise'} onAjouter={() => setStep(o.prise === 'B' ? 'panier' : 'mise')} /> :
    step === 'mise' ? <Mise pari={pari} chevaux={sel()} mise={mise} setMise={setMise} onClose={() => setStep('course')} onValider={() => setStep('valide')} /> :
    step === 'panier' ? <Panier pari={pari} nums={sel().map(p => p.num)} mise={mise} setMise={setMise} onBack={() => setStep('revelation')} onParier={() => setStep('valide-panier')} /> :
    step === 'valide' ? <ValideXP pari={pari} chevaux={sel()} mise={mise} onClose={() => setStep('course')} onMesParis={() => setStep('mesparis')} /> :
    step === 'valide-panier' ? <Valide pari={pari} chevaux={sel()} mise={mise} entree={o.entree} onClose={() => setStep('course')} onMesParis={() => setStep('mesparis')} /> :
    step === 'live' ? <CourseLive onBack={() => setStep('home')} /> :
    step === 'mesparis' ? <MesParis pari={pari} nums={sel().map(p => p.num)} mise={mise} onClose={() => setStep('home')} /> :
    <Todo step={step} o={o} next={next} />
  // v4-8a · « Les chevaux sont partis ! » : par-dessus l'XP, seulement sur départ forcé depuis le panneau (les deux boutons quittent l'XP)
  const ecran = <>{screen}<Depart step={step} onLive={() => setStep('live')} onFermer={() => setStep('course')} /></>
  if (new URLSearchParams(location.search).has('capture'))
    return <DAProvider da={o.da}><div className="lc-capture" style={{ width: 393, height: 852, position: 'relative', overflow: 'hidden' }}>{ecran}</div></DAProvider>

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 56, padding: 24, boxSizing: 'border-box', background: 'radial-gradient(1200px 800px at 50% 45%, #1d1640, #0f0d17)' }}>
      {/* téléphone et panneau groupés au centre, côte à côte, même hauteur */}
      <main data-tour="phone" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Phone><DAProvider da={o.da}>{ecran}</DAProvider></Phone>
      </main>
      <Panel kPari={betInfo(pari.type).n} labelPari={betInfo(pari.type).label} o={o} set={set} setAll={setAll} step={step} goStep={setStep} onAide={() => setTour(true)} np={np} onNonPartant={declarerNP} />
      {tour && <Onboarding step={step} goStep={setStep} onFin={finTour} />}
    </div>
  )
}

/** Écrans de l'XP où le départ ferme les paris (le tirage enchaîne seul sur la sélection). */
const XP_PARIS: StepId[] = ['config', 'revelation', 'relance', 'mise']
function Depart({ step, onLive, onFermer }: { step: StepId; onLive: () => void; onFermer: () => void }) {
  const s = useSecondes()
  return departForce() && s === 0 && XP_PARIS.includes(step) ? <PopinDepart onLive={onLive} onFermer={onFermer} /> : null
}
