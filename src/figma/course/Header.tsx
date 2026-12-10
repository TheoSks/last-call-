// Header page course P2 (status bar iOS + bandeau légal ANJ + retour / soldes) — Figma I1351:159796;1:14034
const A = '/figma/course/header'
const imgArrowBackward = `${A}/arrow-backward.svg`
const imgModeLight = `${A}/balance.svg`
const imgVector = `${A}/freerace-vector.svg`
const imgModeLight1 = `${A}/token.svg`
const imgAvatarBust1 = `${A}/avatar-bust.png`
const imgBackground = `${A}/avatar-background.svg`
const imgAvatarBust = `${A}/avatar-bust-mask.svg`
const imgIsActiveTrueThemeLight = `${A}/mission.svg`
const imgImage1 = `${A}/gouvernement.png`
const imgTextureBackground = `${A}/texture-background.svg`
const imgCellularConnection = `${A}/cellular-connection.svg`
const imgWifi = `${A}/wifi.svg`
const imgBattery = `${A}/battery.svg`

function Balance({ className }: { className?: string }) {
  return (
    <div className={className || 'relative size-[20px]'} data-node-id="1009:83777">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgModeLight} />
    </div>
  )
}

function Balance1({ className, balanceAmount = '120 €' }: { className?: string; balanceAmount?: string }) {
  return (
    <div className={className || 'bg-[#d2161e] border border-[rgba(5,5,18,0.1)] border-solid content-stretch drop-shadow-[0px_1px_1px_var(--shadow\\/dropshadow,rgba(5,5,18,0.1))] flex gap-[var(--space\\/50,2px)] items-center justify-end pl-[var(--space\\/50,2px)] pr-[var(--space\\/100,4px)] py-[var(--space\\/50,2px)] relative rounded-[var(--radius\\/400,16px)]'} data-node-id="1009:83799">
      <Balance className="relative shrink-0 size-[20px]" />
      <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/large,20px)] relative shrink-0 text-[color:white] text-[length:var(--font\/size\/xsmall,14px)] text-right whitespace-nowrap [word-spacing:-1.5px]" data-node-id="1009:83801" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
        {balanceAmount}
      </p>
    </div>
  )
}

export function Freerace({ className }: { className?: string }) {
  return (
    <div className={className || 'overflow-clip relative size-[20px]'} data-node-id="931:56378">
      <div className="absolute bg-[#922cce] border border-[rgba(5,5,18,0.1)] border-solid content-stretch drop-shadow-[0px_1px_1px_var(--shadow\/dropshadow,rgba(5,5,18,0.1))] flex inset-0 items-center justify-center p-[4px] rounded-[23px]" data-node-id="931:56379" data-name="Vector">
        <div className="h-[8.533px] relative shrink-0 w-[11.541px]" data-node-id="931:56380" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
        </div>
      </div>
    </div>
  )
}

function Token({ className }: { className?: string }) {
  return (
    <div className={className || 'relative size-[20px]'} data-node-id="1009:83764">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgModeLight1} />
    </div>
  )
}

function AvatarFace({ className, showBackground = true }: { className?: string; showBackground?: boolean }) {
  return (
    <div className={className || 'overflow-clip relative size-[32px]'} data-node-id="1348:81337">
      {showBackground && (
        <div className="absolute inset-[5.88%_2.94%_0_2.94%]" data-node-id="1348:81384" data-name="background">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackground} />
        </div>
      )}
      <div className="absolute contents inset-[-2.94%_2.94%_0_2.94%]" data-node-id="1348:81385" data-name="Mask group">
        <div className="-translate-x-1/2 absolute aspect-[2048/2048] bottom-[-115.63%] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.941px_0.059px] mask-size-[30.118px_32.941px] top-[-3.12%]" data-node-id="1348:81387" style={{ maskImage: `url("${imgAvatarBust}")` }} data-name="Avatar-bust">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatarBust1} />
        </div>
      </div>
    </div>
  )
}

function Mission({ className }: { className?: string }) {
  return (
    <div className={className || 'h-[20px] relative w-[19px]'} data-node-id="1009:83452">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIsActiveTrueThemeLight} />
    </div>
  )
}

/** `plus` : en-tête du panier (Figma 80:28462) — bouton « ••• » à la place de la mission et de l'avatar. */
export default function Header({ onBack, plus = false }: { onBack?: () => void; plus?: boolean }) {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-node-id="I1351:159796;1:14034" data-name="Header">
      <style>{`@font-face{font-family:'Roboto Legal';src:url('/figma/home/header/roboto-bold-latin.woff2') format('woff2');font-weight:700;}`}</style>
      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1351:159796;1:14034;51552:15594" data-name="header">
        <div className="absolute bottom-0 flex h-[103px] items-center justify-center left-0 w-[393px]" data-node-id="I1351:159796;1:14034;51552:15595">
          <div className="flex-none rotate-180">
            <div className="h-[103px] relative w-[393px]" data-name="texture / background">
              <div className="absolute inset-[-7.76%_-36.83%_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgTextureBackground} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start pb-[var(--space\/200,8px)] relative shrink-0 w-[393px]" data-node-id="I1351:159796;1:14034;51552:15596" data-name="Status bar + Legal banner">
          <div className="bg-[#fddf48] content-stretch flex flex-col h-[85px] items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="I1351:159796;1:14034;51552:15596;44698:106106" data-name="Status + legal">
            <div className="content-stretch flex gap-[6px] h-[59px] items-center justify-center mb-[-11px] px-[16px] py-[11px] relative shrink-0 w-[393px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339" data-name="status-bar">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px pt-[2px] relative" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21944" data-name="Time">
                <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-semibold leading-[22px] relative shrink-0 text-[17px] text-black text-center whitespace-nowrap" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21945">
                  09:41
                </p>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-[125px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;43010:10930" data-name="Spacer">
                <div className="bg-black h-[37px] relative rounded-[100px] shrink-0 w-[125px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;43010:11310" data-name="Dynamic Island" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[7px] h-[22px] items-center justify-center min-w-px pt-px relative" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21947" data-name="Levels">
                <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21948" data-name="Cellular Connection">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
                </div>
                <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21949" data-name="Wifi">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
                </div>
                <div className="h-[13px] relative shrink-0 w-[27.328px]" data-node-id="I1351:159796;1:14034;51552:15596;43731:18339;40964:21950" data-name="Battery">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-px items-center pb-px px-[2px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14034;51552:15596;47449:5983" data-name="Legal Banner">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Roboto_Legal',Roboto,Arial,sans-serif] font-bold items-start justify-center leading-[0] min-w-px not-italic relative text-black uppercase" data-node-id="I1351:159796;1:14034;51552:15596;47449:5984" data-name="content">
                <div className="flex flex-col justify-center relative shrink-0 text-[7.5px] tracking-[-0.0375px] w-full" data-node-id="I1351:159796;1:14034;51552:15596;47449:5985">
                  <p className="leading-[normal]">{`LES JEUX D'ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D'ARGENT, CONFLITS FAMILIAUX, ADDICTION…`}</p>
                </div>
                <div className="flex flex-col justify-center relative shrink-0 text-[6.5px] tracking-[-0.0325px] w-full" data-node-id="I1351:159796;1:14034;51552:15596;47449:5986">
                  <p className="leading-none">nos conseils sur joueurs-info-service.fr (09 74 75 13 13 - appel non surtaxé)</p>
                </div>
              </div>
              <div className="h-[36px] relative shrink-0 w-[62px]" data-node-id="I1351:159796;1:14034;51552:15596;47449:5987" data-name="image 1">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[101.05%] left-0 max-w-none top-[-0.52%] w-full" src={imgImage1} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[98px] items-center justify-center overflow-clip px-[var(--space\/400,16px)] py-[6px] relative shrink-0 w-full" data-node-id="I1351:159796;1:14034;51552:15597" data-name="content">
          <div className="flex-[1_0_0] gap-x-[12px] gap-y-[12px] grid grid-cols-[80px_177px_80px] grid-rows-[repeat(1,fit-content(100%))] h-[32px] min-w-px relative" data-node-id="I1351:159796;1:14034;51552:15598" data-name="Content">
            <div className="col-3 content-stretch flex items-center justify-between justify-self-stretch max-w-[80px] min-w-[68px] relative row-1 self-center shrink-0" data-node-id="I1351:159796;1:14034;51552:15598;43050:6431" data-name="entries">
              {plus ? <div role="button" aria-label="Plus d'options" className="ml-auto flex size-[32px] items-center justify-center rounded-[40px] border border-solid border-white/10" style={{ background: 'linear-gradient(180deg,#f6f6f8,#e8e9ee)' }}>
                <svg width="16" height="4" viewBox="0 0 16 4"><circle cx="2" cy="2" r="1.8" fill="#050512" /><circle cx="8" cy="2" r="1.8" fill="#050512" /><circle cx="14" cy="2" r="1.8" fill="#050512" /></svg>
              </div> : <>
              <div className="relative shrink-0 size-[32px]" data-node-id="I1351:159796;1:14034;51552:15598;43934:4975" data-name="entry-one">
                <Mission className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[28px] top-1/2" />
              </div>
              <AvatarFace className="overflow-clip relative shrink-0 size-[32px]" />
              </>}
            </div>
            <div className="col-2 content-stretch flex flex-col h-[32px] items-center justify-center justify-self-stretch min-w-[172px] p-[var(--space\/100,4px)] relative row-1 self-center shrink-0" data-node-id="I1351:159796;1:14034;51552:15598;43806:5462" data-name="mid">
              <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full" data-node-id="I1351:159796;1:14034;51552:15598;43479:4193" data-name="balance">
                <div className="bg-[var(--background\/bonus,rgba(255,255,255,0.8))] content-stretch flex gap-[var(--space\/50,2px)] items-center pl-[var(--space\/50,2px)] pr-[var(--space\/100,4px)] py-[var(--space\/50,2px)] relative rounded-[var(--radius\/1000,40px)] shrink-0" data-node-id="I1351:159796;1:14034;51552:15598;54639:9596" data-name="bonus">
                  <Freerace className="overflow-clip relative shrink-0 size-[20px]" />
                  <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/large,20px)] text-[length:var(--font\/size\/xsmall,14px)] relative shrink-0 text-[color:#050512] text-right whitespace-nowrap [word-spacing:-1.5px]" data-node-id="I1351:159796;1:14034;51552:15598;54639:9598" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
                    10 €
                  </p>
                </div>
                <Balance1 className="bg-[#d2161e] border border-[rgba(5,5,18,0.1)] border-solid content-stretch drop-shadow-[0px_1px_1px_var(--shadow\/dropshadow,rgba(5,5,18,0.1))] flex gap-[var(--space\/50,2px)] items-center justify-end pl-[var(--space\/50,2px)] pr-[var(--space\/100,4px)] py-[var(--space\/50,2px)] relative rounded-[var(--radius\/400,16px)] shrink-0" />
              </div>
            </div>
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch cursor-pointer flex flex-col items-center justify-center left-[16px] p-[4px] rounded-[40px] size-[32px] top-[6px]" data-node-id="I1351:159796;1:14034;51552:15599" data-name="ghost-secondary-icon-only" role="button" aria-label="Retour" onClick={onBack}>
            <div className="relative shrink-0 size-[20px]" data-node-id="I1351:159796;1:14034;51552:15599;43189:22587" data-name="arrow_backward_default">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowBackward} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
