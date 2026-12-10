// Header « Mes paris » (status + bandeau ANJ, fermer, soldes, avatar) + filtres — Figma I1187:204955;1:13764
const A = '/figma/mesparis'
import { Freerace } from "../course/Header" // même solde « Freerace » que sur les autres écrans
const imgModeLight = `${A}/balance.svg`
const imgModeLight1 = `${A}/freebet.svg`
const imgModeLight2 = `${A}/token.svg`
const imgBackground = `${A}/avatar-background.svg`
const imgAvatarBust = `${A}/avatar-bust-mask.svg`
const imgAvatarBust1 = `${A}/avatar-bust.png`
const imgIsActiveTrueThemeLight = `${A}/mission.svg`
const imgImage1 = `${A}/gouvernement.png`
const imgTextureBackground = `${A}/texture-background.svg`
const imgCellularConnection = `${A}/cellular-connection.svg`
const imgWifi = `${A}/wifi.svg`
const imgBattery = `${A}/battery.svg`
const imgClose1 = `${A}/close.svg`
const imgSize32X32BackgroundBrandMuted = imgBackground

type BalanceProps = {
  className?: string;
  mode?: "Light";
};

function Balance({ className, mode = "Light" }: BalanceProps) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="484:872">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgModeLight} />
    </div>
  );
}
type Balance1Props = {
  className?: string;
  balanceAmount?: string;
  loading?: boolean;
  version?: "default";
};

function Balance1({ className, balanceAmount = "120 €", loading = false, version = "default" }: Balance1Props) {
  return (
    <div className={className || "bg-[#d2161e] border border-[rgba(5,5,18,0.1)] border-solid content-stretch drop-shadow-[0px_1px_1px_var(--shadow\\/dropshadow,rgba(5,5,18,0.1))] flex gap-[var(--space\\/50,2px)] items-center justify-end pl-[var(--space\\/50,2px)] pr-[var(--space\\/100,4px)] py-[var(--space\\/50,2px)] relative rounded-[var(--radius\\/400,16px)]"} data-node-id="484:896">
      <Balance className="relative shrink-0 size-[20px]" />
      <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/large,20px)] relative shrink-0 text-[color:white] text-[length:var(--font\/size\/xsmall,14px)] text-right whitespace-nowrap" data-node-id="484:898" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
        {balanceAmount}
      </p>
    </div>
  );
}
type FreebetProps = {
  className?: string;
  mode?: "Light";
};

function Freebet({ className, mode = "Light" }: FreebetProps) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="221:16610">
      <div className="absolute inset-[-5%_-10%_-15%_-10%]">
        <img alt="" className="block max-w-none size-full" src={imgModeLight1} />
      </div>
    </div>
  );
}
type TokenProps = {
  className?: string;
  mode?: "Light";
};

function Token({ className, mode = "Light" }: TokenProps) {
  return (
    <div className={className || "relative size-[20px]"} data-node-id="221:16617">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgModeLight2} />
    </div>
  );
}
type AvatarFaceProps = {
  className?: string;
  background?: "brand" | "brand-muted";
  showBackground?: boolean;
  size?: "32x32";
};

function AvatarFace({ className, background = "brand-muted", showBackground = true, size = "32x32" }: AvatarFaceProps) {
  const is32X32AndBrand = size === "32x32" && background === "brand";
  const is32X32AndBrandMuted = size === "32x32" && background === "brand-muted";
  return (
    <div className={className || `relative size-[32px] ${is32X32AndBrandMuted ? "" : "overflow-clip"}`} id={is32X32AndBrandMuted ? "node-484_824" : "node-484_814"}>
      {is32X32AndBrand && showBackground && (
        <div className="absolute inset-[5.88%_2.94%_0_2.94%]" data-node-id="484:815" data-name="background">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackground} />
        </div>
      )}
      {is32X32AndBrand && (
        <div className="absolute contents inset-[-2.94%_2.94%_0_2.94%]" data-node-id="484:816" data-name="Mask group">
          <div className="-translate-x-1/2 absolute aspect-[2048/2048] bottom-[-115.63%] left-1/2 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[19.941px_0.059px] mask-size-[30.118px_32.941px] top-[-3.12%]" data-node-id="484:818" style={{ maskImage: `url("${imgAvatarBust}")` }} data-name="Avatar-bust">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAvatarBust1} />
          </div>
        </div>
      )}
      {is32X32AndBrandMuted && <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSize32X32BackgroundBrandMuted} />}
    </div>
  );
}
type MissionProps = {
  className?: string;
  isActive?: boolean;
  theme?: "Light";
};

function Mission({ className, isActive = true, theme = "Light" }: MissionProps) {
  return (
    <div className={className || "h-[20px] relative w-[19px]"} data-node-id="364:69406">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIsActiveTrueThemeLight} />
    </div>
  );
}

const CHIPS = [
  { label: 'En cours', w: '', id: 'I1187:204955;1:13768' },
  { label: 'Terminés', w: 'w-[78px]', id: 'I1187:204955;1:13769' },
  { label: 'Gagnés', w: 'w-[68px]', id: 'I1187:204955;1:13770' },
]

export default function Header({ onClose, tab, onTab }: { onClose: () => void; tab: number; onTab: (i: number) => void }) {
  return (
    <div className="content-stretch flex flex-col items-start shrink-0 sticky top-0 z-10 w-full" data-node-id="I1187:204955;1:13764" data-name="header + nav">
      <style>{`@font-face{font-family:'Roboto Legal';src:url('/figma/home/header/roboto-bold-latin.woff2') format('woff2');font-weight:700;}`}</style>
        <div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0 w-[393px]" data-node-id="I1187:204955;1:13765" data-name="Header">
          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1187:204955;1:13765;51552:15594" data-name="header">
            <div className="absolute bottom-0 flex h-[103px] items-center justify-center left-0 w-[393px]" data-node-id="I1187:204955;1:13765;51552:15595">
              <div className="flex-none rotate-180">
                <div className="h-[103px] relative w-[393px]" data-name="texture / background">
                  <div className="absolute inset-[-7.76%_-36.83%_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgTextureBackground} />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start pb-[var(--space\/200,8px)] relative shrink-0 w-[393px]" data-node-id="I1187:204955;1:13765;51552:15596" data-name="Status bar + Legal banner">
              <div className="bg-[#fddf48] content-stretch flex flex-col h-[85px] items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="I1187:204955;1:13765;51552:15596;44698:106106" data-name="Status + legal">
                <div className="content-stretch flex gap-[6px] h-[59px] items-center justify-center mb-[-11px] px-[16px] py-[11px] relative shrink-0 w-[393px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339" data-name="status-bar">
                  <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px pt-[2px] relative" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21944" data-name="Time">
                    <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-semibold leading-[22px] relative shrink-0 text-[17px] text-black text-center whitespace-nowrap" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21945">
                      09:41
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col items-start relative shrink-0 w-[125px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;43010:10930" data-name="Spacer">
                    <div className="bg-black h-[37px] relative rounded-[100px] shrink-0 w-[125px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;43010:11310" data-name="Dynamic Island" />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[7px] h-[22px] items-center justify-center min-w-px pt-px relative" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21947" data-name="Levels">
                    <div className="h-[12.226px] relative shrink-0 w-[19.2px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21948" data-name="Cellular Connection">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
                    </div>
                    <div className="h-[12.328px] relative shrink-0 w-[17.142px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21949" data-name="Wifi">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
                    </div>
                    <div className="h-[13px] relative shrink-0 w-[27.328px]" data-node-id="I1187:204955;1:13765;51552:15596;43731:18339;40964:21950" data-name="Battery">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-px items-center pb-px px-[2px] relative shrink-0 w-full" data-node-id="I1187:204955;1:13765;51552:15596;47449:5983" data-name="Legal Banner">
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Roboto_Legal',Roboto,Arial,sans-serif] font-bold not-italic items-start justify-center leading-[0] min-w-px relative text-black uppercase" data-node-id="I1187:204955;1:13765;51552:15596;47449:5984" data-name="content">
                    <div className="flex flex-col justify-center relative shrink-0 text-[7.5px] tracking-[-0.0375px] w-full" data-node-id="I1187:204955;1:13765;51552:15596;47449:5985">
                      <p className="leading-[normal]">{`LES JEUX D'ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D'ARGENT, CONFLITS FAMILIAUX, ADDICTION…`}</p>
                    </div>
                    <div className="flex flex-col justify-center relative shrink-0 text-[6.5px] tracking-[-0.0325px] w-full" data-node-id="I1187:204955;1:13765;51552:15596;47449:5986">
                      <p className="leading-none">nos conseils sur joueurs-info-service.fr (09 74 75 13 13 - appel non surtaxé)</p>
                    </div>
                  </div>
                  <div className="h-[36px] relative shrink-0 w-[62px]" data-node-id="I1187:204955;1:13765;51552:15596;47449:5987" data-name="image 1">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[101.05%] left-0 max-w-none top-[-0.52%] w-full" src={imgImage1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[98px] items-center justify-center overflow-clip px-[var(--space\/400,16px)] py-[6px] relative shrink-0 w-full" data-node-id="I1187:204955;1:13765;51552:15597" data-name="content">
              <div className="flex-[1_0_0] gap-x-[12px] gap-y-[12px] grid grid-cols-[minmax(0,0.50fr)_minmax(0,1fr)_minmax(0,0.50fr)] grid-rows-[repeat(1,fit-content(100%))] h-[32px] min-w-px relative" data-node-id="I1187:204955;1:13765;51552:15598" data-name="Content">
                <div className="col-3 content-stretch flex items-center justify-between justify-self-stretch max-w-[80px] min-w-[68px] relative row-1 self-center shrink-0" data-node-id="I1187:204955;1:13765;51552:15598;43050:6431" data-name="entries">
                  <div className="relative shrink-0 size-[32px]" data-node-id="I1187:204955;1:13765;51552:15598;43934:4975" data-name="entry-one">
                    <Mission className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[28px] top-1/2" />
                  </div>
                  <AvatarFace background="brand" className="overflow-clip relative shrink-0 size-[32px]" />
                </div>
                <div className="col-2 content-stretch flex flex-col h-[32px] items-center justify-center justify-self-stretch min-w-[172px] p-[var(--space\/100,4px)] relative row-1 self-center shrink-0" data-node-id="I1187:204955;1:13765;51552:15598;43806:5462" data-name="mid">
                  <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full" data-node-id="I1187:204955;1:13765;51552:15598;43479:4193" data-name="balance">
                    <div className="bg-[var(--background\/bonus,rgba(255,255,255,0.8))] content-stretch flex gap-[var(--space\/50,2px)] items-center pl-[var(--space\/50,2px)] pr-[var(--space\/100,4px)] py-[var(--space\/50,2px)] relative rounded-[var(--radius\/1000,40px)] shrink-0" data-node-id="I1187:204955;1:13765;51552:15598;54639:9596" data-name="bonus">
                      <Freerace className="overflow-clip relative shrink-0 size-[20px]" />
                      <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/large,20px)] relative shrink-0 text-[color:#050512] text-[length:var(--font\/size\/xsmall,14px)] text-right whitespace-nowrap" data-node-id="I1187:204955;1:13765;51552:15598;54639:9598" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
                        10 €
                      </p>
                    </div>
                    <Balance1 className="bg-[#d2161e] border border-[rgba(5,5,18,0.1)] border-solid content-stretch drop-shadow-[0px_1px_1px_var(--shadow\/dropshadow,rgba(5,5,18,0.1))] flex gap-[var(--space\/50,2px)] items-center justify-end pl-[var(--space\/50,2px)] pr-[var(--space\/100,4px)] py-[var(--space\/50,2px)] relative rounded-[var(--radius\/400,16px)] shrink-0" />
                  </div>
                </div>
              </div>
              <div onClick={onClose} role="button" aria-label="Fermer" className="cursor-pointer absolute bg-[var(--color\/button\/ghost-secondary,rgba(255,255,255,0.1))] content-stretch flex flex-col items-center justify-center left-[16px] p-[var(--size\/space\/space-100,4px)] rounded-bl-[40px] rounded-br-[40px] rounded-tl-[40px] rounded-tr-[var(--size\/radius\/radius-200,40px)] size-[32px] top-[6px]" data-node-id="I1187:204955;1:13765;51552:15599" data-name="ghost-secondary-icon-only">
                <div className="relative shrink-0 size-[20px]" data-node-id="I1187:204955;1:13765;51552:15599;43189:22587" data-name="close">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose1} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--space\/200,8px)] h-[64px] items-start justify-center p-[var(--space\/300,12px)] relative shrink-0 w-full" data-node-id="I1187:204955;1:13766" data-name="filters_frame">
          <div className="content-stretch flex gap-[8px] items-start pr-[12px] relative shrink-0 w-full" data-node-id="I1187:204955;1:13767" data-name="filters">
            {CHIPS.map((c, i) => i === tab ? (
              <button key={c.label} type="button" onClick={() => onTab(i)} className={`cursor-pointer backdrop-blur-[12px] bg-[#161a2e] border border-[rgba(255,255,255,0.4)] border-solid content-stretch drop-shadow-[0px_1px_1px_rgba(5,5,18,0.1)] flex gap-[4px] h-[40px] items-center justify-center p-[8px] relative rounded-[20px] shrink-0 ${c.w}`} data-node-id={c.id} data-name="default">
                <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/medium)] leading-[20px] overflow-hidden relative shrink-0 text-[14px] text-white text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
                  {c.label}
                </p>
              </button>
            ) : (
              <button key={c.label} type="button" onClick={() => onTab(i)} className={`cursor-pointer backdrop-blur-[12px] bg-[rgba(255,255,255,0.8)] border border-[rgba(255,255,255,0.4)] border-solid content-stretch flex gap-[4px] h-[40px] items-center justify-center min-w-[56px] p-[8px] relative rounded-[20px] shadow-[0px_1px_2px_0px_rgba(5,5,18,0.1)] shrink-0 ${c.w}`} data-node-id={c.id} data-name="default">
                <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/medium)] leading-[20px] overflow-hidden relative shrink-0 text-[14px] text-[#050512] text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
                  {c.label}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
  )
}
