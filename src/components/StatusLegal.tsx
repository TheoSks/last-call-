/** Barre de statut iOS + bandeau légal ANJ (393×85) — instance « Status bar + Legal banner » des écrans XP. */
const A = '/figma/config/'
export default function StatusLegal() {
  return (
    <div className="absolute left-0 top-0 z-40 w-[393px]" data-name="Status bar + Legal banner">
      <style>{`@font-face{font-family:'Roboto Legal';src:url('/figma/home/header/roboto-bold-latin.woff2') format('woff2');font-weight:700;}`}</style>
      <div className="flex h-[85px] w-full flex-col items-start justify-between overflow-clip bg-[#fddf48]">
        <div className="mb-[-11px] flex h-[59px] w-[393px] items-center justify-center gap-[6px] px-[16px] py-[11px]">
          <div className="flex min-w-px flex-[1_0_0] items-center justify-center pt-[2px]">
            <p className="whitespace-nowrap text-center font-[family-name:var(--font\/family\/bodytext)] text-[17px] font-semibold leading-[22px] text-black">09:41</p>
          </div>
          <div className="h-[37px] w-[125px] shrink-0 rounded-[100px] bg-black" />
          <div className="flex h-[22px] min-w-px flex-[1_0_0] items-center justify-center gap-[7px] pt-px">
            <img alt="" src={A + 'c30ef4522e15fd30f2ba94413c47b415675856b3.svg'} className="h-[12.226px] w-[19.2px]" />
            <img alt="" src={A + '1df8b1e09dd8cd881a56e41bbc248491176e435f.svg'} className="h-[12.328px] w-[17.142px]" />
            <img alt="" src={A + '18dc80a904c2b8731471f0a42ebf44a1b4e821dd.svg'} className="h-[13px] w-[27.328px]" />
          </div>
        </div>
        <div className="flex w-full items-center gap-px px-[2px] pb-px">
          <div className="flex min-w-px flex-[1_0_0] flex-col items-start justify-center font-['Roboto_Legal','Roboto',Arial,sans-serif] font-bold uppercase leading-[0] text-black">
            <div className="w-full text-[7.5px] tracking-[-0.0375px]"><p className="leading-[normal]">{"LES JEUX D'ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D'ARGENT, CONFLITS FAMILIAUX, ADDICTION…"}</p></div>
            <div className="w-full text-[6.5px] tracking-[-0.0325px]"><p className="leading-none">nos conseils sur joueurs-info-service.fr (09 74 75 13 13 - appel non surtaxé)</p></div>
          </div>
          <div className="relative h-[36px] w-[62px] shrink-0 overflow-hidden">
            <img alt="Gouvernement" src={A + '42ea1fb1d7d3303cb0b5b1af8b9e001e1c188454.png'} className="absolute left-0 top-[-0.52%] h-[101.05%] w-full max-w-none" />
          </div>
        </div>
      </div>
    </div>
  )
}
