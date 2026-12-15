import { useEffect, useRef, useState } from 'react'
import Phone from './Phone'
import Panel from './Panel'
import Onboarding from './Onboarding'
import Todo from './screens/Todo'
import Home from './screens/Home'
import Course from './screens/Course'
import Config from './screens/Config'
import Tirage from './screens/Tirage'
import Revelation from './screens/Revelation'
import Panier from './screens/Panier'
import ValideXP from './screens/ValideXP'
import Mise from './screens/Mise'
import Valide from './screens/Valide'
import MesParis from './screens/MesParis'
import { selection } from './partants'
import { usePari, betInfo } from './pari'
import { parcours, useOptions, type StepId } from './state'
import { DAContext } from './components/FondXP'

/** Démo des itérations : téléphone au centre, panneau de contrôle à droite.
 *  `?capture` rend l'écran seul en 393×852 (comparaisons Figma | build). */
export default function App() {
  const [o, set, setAll] = useOptions()
  const [pari, setPari] = usePari()
  const [tirage, setTirage] = useState(0)   // n° du tirage (0 = 1er, +1 à chaque relance)
  const [mise, setMise] = useState(1)
  // présentation du panneau : à la première visite, puis via « ? Présentation »
  // règle : elle ne s'ouvre seule qu'une fois. Dès qu'elle s'affiche, elle est notée « vue » (même si on recharge
  // ou ferme l'onglet en cours de route) ; ensuite elle ne revient que par le bouton « ? Présentation ».
  const [tour, setTour] = useState(() => !localStorage.getItem('lc-demo-tour'))
  useEffect(() => { if (tour) localStorage.setItem('lc-demo-tour', '1') }, [tour])
  const finTour = () => setTour(false)
  const [intro, setIntro] = useState(false) // révélation qui enchaîne directement sur le tirage       // mise de base du panier (× combinaisons)
  const [step, setStep] = useState<StepId>(() => { const h = location.hash.slice(2) as StepId; return ['home','course','config','tirage','revelation','relance','mise','panier','valide','valide-panier','mesparis'].includes(h) ? h : 'home' })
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

  const screen =
    step === 'home' ? <Home onOpenRace={() => setStep('course')} /> :
    step === 'course' ? <Course key={o.entree} entree={o.entree} onBack={() => setStep('home')} onOpenLC={() => setStep('config')} /> :
    step === 'config' ? <Config key={o.config} variante={o.config} bouton={o.bouton} pari={pari} setPari={setPari} onClose={() => setStep('course')} onLaunch={() => setStep('tirage')} /> :
    step === 'tirage' ? <Tirage nChevaux={nChevaux} onDone={() => { setTirage(0); setIntro(true); setStep('revelation') }} /> :
    (step === 'revelation' || step === 'relance') ? <Revelation key={o.formatA} format={o.formatA} pari={pari} nChevaux={nChevaux} tirage={tirage} setTirage={setTirage} relance={step === 'relance'} intro={intro} onClose={() => setStep('course')} onRelance={() => { setIntro(false); setStep('relance') }} onRelanceFin={() => setStep('revelation')} cta={o.prise === 'B' ? 'Ajouter au panier' : 'Choisir ma mise'} onAjouter={() => setStep(o.prise === 'B' ? 'panier' : 'mise')} /> :
    step === 'mise' ? <Mise pari={pari} chevaux={selection(nChevaux, tirage)} mise={mise} setMise={setMise} onClose={() => setStep('course')} onValider={() => setStep('valide')} /> :
    step === 'panier' ? <Panier pari={pari} nums={selection(nChevaux, tirage).map(p => p.num)} mise={mise} setMise={setMise} onBack={() => setStep('revelation')} onParier={() => setStep('valide-panier')} /> :
    step === 'valide' ? <ValideXP pari={pari} chevaux={selection(nChevaux, tirage)} mise={mise} onClose={() => setStep('course')} onMesParis={() => setStep('mesparis')} /> :
    step === 'valide-panier' ? <Valide pari={pari} chevaux={selection(nChevaux, tirage)} mise={mise} entree={o.entree} onClose={() => setStep('course')} onMesParis={() => setStep('mesparis')} /> :
    step === 'mesparis' ? <MesParis pari={pari} nums={selection(nChevaux, tirage).map(p => p.num)} mise={mise} onClose={() => setStep('home')} /> :
    <Todo step={step} o={o} next={next} />
  if (new URLSearchParams(location.search).has('capture'))
    return <DAContext.Provider value={o.da}><div className="lc-capture" style={{ width: 393, height: 852, position: 'relative', overflow: 'hidden' }}>{screen}</div></DAContext.Provider>

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 56, padding: 24, boxSizing: 'border-box', background: 'radial-gradient(1200px 800px at 50% 45%, #1d1640, #0f0d17)' }}>
      {/* téléphone et panneau groupés au centre, côte à côte, même hauteur */}
      <main data-tour="phone" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
        <Phone><DAContext.Provider value={o.da}>{screen}</DAContext.Provider></Phone>
      </main>
      <Panel kPari={betInfo(pari.type).n} labelPari={betInfo(pari.type).label} o={o} set={set} setAll={setAll} step={step} goStep={setStep} onAide={() => setTour(true)} />
      {tour && <Onboarding step={step} goStep={setStep} onFin={finTour} />}
    </div>
  )
}
