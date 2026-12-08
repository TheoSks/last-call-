/** Boosts à venir — Figma I1344:150986;1:13685 (369×156).
 *  Cartes exportées de Figma en @3x (320×124 affichées), carrousel horizontal. */
const CARDS = ['boost-1-moneypot', 'boost-2', 'boost-3', 'boost-4', 'boost-5']

export default function Boosts() {
  return (
    <div className="flex flex-col gap-[12px] items-start relative size-full" data-node-id="I1344:150986;1:13685" data-name="boosts">
      <div className="flex h-[20px] items-center justify-between w-full" data-node-id="I1344:150986;1:13686">
        <p className="font-[family-name:var(--font\/family\/bodytext)] font-bold leading-[20px] text-[#050512] text-[16px] tracking-[0.3px] whitespace-nowrap">
          Boosts à venir (5)
        </p>
        <img src="/figma/home/boosts/help.png" alt="Aide" className="size-[20px]" />
      </div>
      <div className="no-scrollbar -mx-[12px] w-[393px] overflow-x-auto snap-x snap-mandatory" data-node-id="I1344:150986;1:13689">
        <div className="flex w-max gap-[12px] px-[12px]">
          {CARDS.map(c => (
            <img key={c} src={`/figma/home/boosts/${c}.png`} alt="" draggable={false}
              className="block h-[124px] w-[320px] shrink-0 snap-start scroll-ml-[12px]" />
          ))}
        </div>
      </div>
    </div>
  )
}
