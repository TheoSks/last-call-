// Figma « jockeys_cards » (I1344:150986;1:13695) — Home P1, bloc « Top des Jockeys du jour »
const A = "/figma/home/jockeys";

type JockeyType = "Plat" | "Trot" | "Obstacles";

type Variant = {
  ids: { bg: string; pattern: string; bgInner: string; mask: string; jockey: string; icon: string; infos: string; grad: string; name: string; first: string; last: string; races: string; tag: string; tagPad: string; tagLabel: string; count: string };
  border: string;
  pattern: string;
  bgFrom: string;
  bgTo: string;
  photo?: { src: string; className: string };
  jockey: { src: string; cover?: boolean; className?: string; name: string };
  icon: { src: string; name: string };
  infoGradient: string;
};

const VARIANTS: Record<JockeyType, Variant> = {
  Plat: {
    ids: { bg: "1222:115402", pattern: "I1222:115402;2327:13300", bgInner: "I1222:115402;2327:13320", mask: "I1222:115402;2327:13324", jockey: "1222:115403", icon: "1222:115404", infos: "1222:115405", grad: "1222:115406", name: "1222:115407", first: "1222:115408", last: "1222:115409", races: "1222:115410", tag: "1222:115411", tagPad: "I1222:115411;58487:55783", tagLabel: "I1222:115411;19794:23520", count: "1222:115412" },
    border: "linear-gradient(123.21048364163516deg, rgb(232, 30, 43) 20%, rgb(255, 114, 123) 75.5%)",
    pattern: `${A}/pattern-plat.svg`,
    bgFrom: "from-[#b51721]",
    bgTo: "to-[#3e0505]",
    photo: { src: `${A}/background-plat.png`, className: "absolute h-full left-[-38.36%] max-w-none top-0 w-[222.61%]" },
    jockey: { src: `${A}/cards-jockey-plat.png`, className: "absolute h-[174.89%] left-[-34.37%] max-w-none top-[-7.17%] w-[175.02%]", name: "Cards / Jockey / Plat" },
    icon: { src: `${A}/race-sprint.svg`, name: "race_sprint" },
    infoGradient: "from-[rgba(62,5,5,0)] to-[#3e0505] via-[rgba(62,5,5,0.59)]",
  },
  Trot: {
    ids: { bg: "1222:115413", pattern: "I1222:115413;2329:23500", bgInner: "I1222:115413;2329:23530", mask: "I1222:115413;2329:23534", jockey: "1222:115414", icon: "1222:115415", infos: "1222:115416", grad: "1222:115417", name: "1222:115418", first: "1222:115419", last: "1222:115420", races: "1222:115421", tag: "1222:115422", tagPad: "I1222:115422;58487:55783", tagLabel: "I1222:115422;19794:23520", count: "1222:115423" },
    border: "linear-gradient(123.21048364163516deg, rgb(24, 109, 221) 20%, rgb(92, 156, 255) 75.5%)",
    pattern: `${A}/pattern-trot.svg`,
    bgFrom: "from-[#1d53a7]",
    bgTo: "to-[#031f48]",
    jockey: { src: `${A}/cards-jockey-trot.png`, cover: true, name: "Cards / Jockey / Trot" },
    icon: { src: `${A}/race-harness.svg`, name: "race_harness" },
    infoGradient: "from-[rgba(3,31,72,0)] to-[#031f48] via-[rgba(3,31,72,0.59)]",
  },
  Obstacles: {
    ids: { bg: "1222:115424", pattern: "I1222:115424;2327:23424", bgInner: "I1222:115424;2329:23456", mask: "I1222:115424;2329:23460", jockey: "1222:115425", icon: "1222:115426", infos: "1222:115427", grad: "1222:115428", name: "1222:115429", first: "1222:115430", last: "1222:115431", races: "1222:115432", tag: "1222:115433", tagPad: "I1222:115433;58487:55783", tagLabel: "I1222:115433;19794:23520", count: "1222:115434" },
    border: "linear-gradient(123.21048364163516deg, rgb(69, 73, 97) 20%, rgb(22, 26, 46) 75.5%)",
    pattern: `${A}/pattern-obstacles.svg`,
    bgFrom: "from-[#24273d]",
    bgTo: "to-[#161927]",
    jockey: { src: `${A}/cards-jockey-obstacle.png`, className: "absolute h-[161.27%] left-[-29.14%] max-w-none top-[-5.57%] w-[161.39%]", name: "Cards / Jockey / Obstacle" },
    icon: { src: `${A}/race-obstacles.svg`, name: "race_obstacles" },
    infoGradient: "from-[rgba(22,25,39,0)] to-[#161927] via-[rgba(22,25,39,0.59)]",
  },
};

type JockeyCardProps = {
  nodeId: string;
  type?: JockeyType;
  firstName: string;
  lastName: string;
  reunion: string;
  races: string;
};

function JockeyCard({ nodeId, type = "Plat", firstName, lastName, reunion, races }: JockeyCardProps) {
  const v = VARIANTS[type];
  return (
    <div className="content-stretch flex h-[200px] items-end justify-center overflow-clip relative rounded-[var(--radius\/400,16px)] shrink-0 w-[130px]" data-node-id={nodeId} data-name="Jockeys">
      <div className="-translate-x-1/2 absolute aspect-[130/200] bottom-0 content-stretch flex items-center left-1/2 overflow-clip p-[var(--space\/100,4px)] rounded-[var(--radius\/400,16px)] top-0" data-node-id={v.ids.bg} style={{ backgroundImage: v.border }} data-name={`Cards / Background / ${type}`}>
        <div className="absolute h-[302.317px] left-[-68px] top-[-12px] w-[248.988px]" data-node-id={v.ids.pattern} data-name="pattern">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={v.pattern} />
        </div>
        <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative rounded-[12px]" data-node-id={v.ids.bgInner} data-name="bg">
          <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[122px_192px]" data-node-id={v.ids.mask} style={{ maskImage: `url("${A}/background-mask.svg")` }} data-name="background">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <div className={`absolute bg-gradient-to-b ${v.bgFrom} from-[12%] inset-0 ${v.bgTo}`} />
              {v.photo && (
                <div className="absolute inset-0 mix-blend-plus-lighter opacity-50 overflow-hidden">
                  <img alt="" className={v.photo.className} src={v.photo.src} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute aspect-[122/158] bottom-[24px] left-[4px] right-[4px]" data-node-id={v.ids.jockey} data-name={v.jockey.name}>
        {v.jockey.cover ? (
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={v.jockey.src} />
        ) : (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className={v.jockey.className} src={v.jockey.src} />
          </div>
        )}
      </div>
      <div className="absolute right-[8px] size-[24px] top-[8px]" data-node-id={v.ids.icon} data-name={v.icon.name}>
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={v.icon.src} />
      </div>
      <div className="aspect-[130/102] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/200,8px)] items-center justify-end min-w-px overflow-clip pb-[var(--space\/300,12px)] pt-[var(--space\/400,16px)] px-[var(--space\/200,8px)] relative" data-node-id={v.ids.infos} data-name="informations">
        <div className={`absolute aspect-[130/102] bg-gradient-to-b bottom-0 left-0 right-0 to-[64%] via-[22%] ${v.infoGradient}`} data-node-id={v.ids.grad} data-name={`Cards / Gradient / ${type}`} />
        <div className="[word-break:break-word] content-stretch flex flex-col items-center relative shrink-0 text-white text-center w-full whitespace-nowrap" data-node-id={v.ids.name} data-name="jockey-name">
          <p className="font-['Betclic'] font-medium italic leading-[var(--font\/line-height\/small,16px)] overflow-hidden relative shrink-0 text-[14px] text-ellipsis w-full" data-node-id={v.ids.first}>
            {firstName}
          </p>
          <p className="font-['Betclic'] font-extrabold italic leading-[var(--font\/line-height\/medium,18px)] overflow-hidden relative shrink-0 text-[16px] text-ellipsis w-full" data-node-id={v.ids.last}>
            {lastName}
          </p>
        </div>
        <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex gap-[var(--space\/100,4px)] items-center p-[var(--space\/200,8px)] relative rounded-[var(--radius\/200,8px)] shrink-0" data-node-id={v.ids.races} data-name="races-informations">
          <div className="bg-[var(--color\/background\/score,#555b69)] content-stretch flex gap-[var(--space\/0,0px)] items-center min-h-[20px] p-[var(--space\/50,2px)] relative rounded-[var(--radius\/100,4px)] shrink-0" data-node-id={v.ids.tag} data-name="Tag">
            <div className="content-stretch flex items-center justify-center overflow-clip px-[var(--space\/50,2px)] relative shrink-0" data-node-id={v.ids.tagPad} data-name="Label-padding">
              <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/medium)] leading-[var(--font\/line-height\/small,16px)] relative shrink-0 text-white text-[length:var(--font\/size\/xxsmall,12px)] text-center whitespace-nowrap" data-node-id={v.ids.tagLabel} style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
                {reunion}
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/small,16px)] relative shrink-0 text-white text-[length:var(--font\/size\/xxsmall,12px)] text-center whitespace-nowrap" data-node-id={v.ids.count} style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
            {races}
          </p>
        </div>
      </div>
    </div>
  );
}

const CARDS: JockeyCardProps[] = [
  { nodeId: "I1344:150986;1:13699", type: "Plat", firstName: "Maxime", lastName: "Guyon", reunion: "R1", races: "8 courses" },
  { nodeId: "I1344:150986;1:13700", type: "Trot", firstName: "François", lastName: "Lagadeuc", reunion: "R3", races: "5 courses" },
  { nodeId: "I1344:150986;1:13701", type: "Obstacles", firstName: "James", lastName: "Reveley", reunion: "R6", races: "6 courses" },
  { nodeId: "I1344:150986;1:13702", type: "Trot", firstName: "François", lastName: "Lagadeuc", reunion: "R3", races: "5 courses" },
  { nodeId: "I1344:150986;1:13703", type: "Obstacles", firstName: "James", lastName: "Reveley", reunion: "R6", races: "6 courses" },
  { nodeId: "I1344:150986;1:13704", type: "Plat", firstName: "Maxime", lastName: "Guyon", reunion: "R1", races: "8 courses" },
];

export default function Jockeys() {
  return (
    <div className="content-stretch flex flex-col gap-[var(--space\/300,12px)] items-start relative size-full" data-node-id="I1344:150986;1:13695" data-name="jockeys_cards">
      <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="I1344:150986;1:13696" data-name="title">
        <p className="[word-break:break-word] font-[family-name:var(--font\/family\/bodytext)] font-[var(--font\/weight\/bold)] leading-[var(--font\/line-height\/large,20px)] relative shrink-0 text-[#050512] text-[length:var(--font\/size\/small,16px)] tracking-[0.32px] whitespace-nowrap" data-node-id="I1344:150986;1:13697" style={{ fontFeatureSettings: '"lnum" 1, "tnum" 1' }}>
          Top des Jockeys du jour
        </p>
      </div>
      {/* Carrousel horizontal : déborde jusqu'aux bords du téléphone (x=0 → 393) */}
      <div className="-mx-[12px] px-[12px] w-[393px] h-[200px] shrink-0 overflow-x-auto overflow-y-hidden no-scrollbar relative" data-node-id="I1344:150986;1:13698" data-name="cards">
        <div className="content-stretch flex gap-[var(--space\/300,12px)] h-[200px] items-start relative w-max">
          {CARDS.map((c) => (
            <JockeyCard key={c.nodeId} {...c} />
          ))}
        </div>
      </div>
    </div>
  );
}
