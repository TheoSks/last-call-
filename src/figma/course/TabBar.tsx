import type React from 'react'
// Tab bar contextuelle page course P2 (glass) + home indicator iOS — Figma I1351:159796;1:14049
const A = '/figma/course/tabbar'
const imgTurfProbable = `${A}/turf-probable.svg`
const imgTurfBinoculars = `${A}/turf-binoculars.svg`
const imgMybets = `${A}/mybets.svg`

const P = 'I1351:159796;1:14049;45033:52885;'

const GLASS_STROKE: React.CSSProperties = {
  border: '1px solid transparent',
  background:
    'linear-gradient(105.4deg, rgba(255,255,255,0.4) 6.1%, rgba(255,255,255,0.8) 27.1%, rgba(255,255,255,0.4) 49%, rgba(255,255,255,0.7) 80.3%, rgba(255,255,255,0.4) 94.5%) border-box',
  WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)',
  WebkitMaskComposite: 'xor',
  maskComposite: 'exclude',
}

/** `onMesParis` : l'onglet « Mes paris » devient cliquable (une fois le pari validé). */
export default function TabBar({ onMesParis }: { onMesParis?: () => void }) {
  return (
    <div className="content-stretch flex flex-col items-center justify-end pt-[8px] relative size-full" data-node-id="I1351:159796;1:14049" data-name="tab-bar">
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] px-[8px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14049;45033:52884" data-name="Tab bar container">
        <div className="backdrop-blur-[12px] bg-[rgba(117,132,158,0.1)] col-2 content-stretch flex items-center justify-center justify-self-center min-w-[62px] relative rounded-[48px] row-1 self-start shrink-0" data-node-id="I1351:159796;1:14049;45033:52885" data-name="Navigation">
          {/* stroke glass-effect/stroke-strong : dégradé linéaire 1 px, intérieur */}
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[48px]" style={GLASS_STROKE} />
          <div className="content-stretch flex flex-col items-center justify-center p-[12px] relative shrink-0 size-[56px]" data-node-id={`${P}45730:62598`} data-name="first item">
            <div className="overflow-clip relative shrink-0 size-[32px]" data-node-id={`${P}45730:62598;44924:60335`} data-name="turf_probable">
              <div className="-translate-y-1/2 absolute h-[24.776px] left-[5%] right-[5%] top-1/2" data-node-id={`${P}45730:62598;44924:60335;16368:82`}>
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTurfProbable} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center p-[12px] relative shrink-0 size-[56px]" data-node-id={`${P}43082:10511`} data-name="second item">
            <div className="relative shrink-0 size-[32px]" data-node-id={`${P}43082:10511;44924:60335`} data-name="turf_binoculars">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTurfBinoculars} />
            </div>
          </div>
          <div {...(onMesParis ? { role: 'button', tabIndex: 0, 'aria-label': 'Mes paris', onClick: onMesParis, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter') onMesParis() } } : {})}
            className={`content-stretch flex flex-col items-center justify-center p-[12px] relative shrink-0 size-[56px] ${onMesParis ? 'cursor-pointer' : ''}`} data-node-id={`${P}43082:10512`} data-name="third item">
            <div className="relative shrink-0 size-[32px]" data-node-id={`${P}43082:10512;44924:60335`} data-name="mybets">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMybets} />
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-center pb-[8px] pt-[9px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14049;45033:52888" data-name="⁃Home indicator">
        <div className="h-[12px] relative shrink-0 w-[354px]" data-node-id="I1351:159796;1:14049;45033:52888;19794:13020" data-name="spacer" />
        <div className="bg-[#272a30] h-[5px] relative rounded-[8px] shrink-0 w-[134px]" data-node-id="I1351:159796;1:14049;45033:52888;19794:13021" data-name="iOS-line" />
      </div>
    </div>
  )
}
