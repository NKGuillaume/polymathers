const SOLID = { fill: "currentColor", stroke: "none" };
const Cell = ({ x, y, s = 12, on = true }: { x: number; y: number; s?: number; on?: boolean }) => (on ? <rect x={x} y={y} width={s} height={s} {...SOLID} /> : <rect x={x + 1.5} y={y + 1.5} width={s - 3} height={s - 3} />);
const Bars = ({ of }: { of: [x: number, y: number, w: number, h: number][] }) => <path d={of.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join("")} {...SOLID} />;
const Dots = ({ at, r }: { at: [number, number][]; r: number }) => at.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} {...SOLID} />);

const DRAWN: Record<string, React.ReactNode> = {
  "programming-foundations": <><Bars of={[[24, 20, 56, 9], [40, 38, 56, 9], [56, 56, 40, 9], [56, 74, 48, 9], [24, 92, 72, 9]]} /><path d="M112 78h16V42h-20M116 34l-9 8 9 8" /></>,
  "data-structures-and-algorithms": <><path d="M80 24 44 60M80 24l36 36M44 60 26 96M44 60l18 36M116 60 98 96" /><Cell x={71} y={15} s={18} /><Cell x={35} y={51} s={18} /><Cell x={107} y={51} s={18} /><Cell x={17} y={87} s={18} /><Cell x={53} y={87} s={18} /><Cell x={89} y={87} s={18} /></>,
  "code-hidden-language": ["01000011", "01001111", "01000100", "01000101"].flatMap((row, y) => [...row].map((b, x) => <Cell key={`${x}${y}`} x={18 + x * 16} y={30 + y * 16} on={b === "1"} />)),
  "databases-and-sql": <><path d="M17.5 25.5h48v48h-48zM17.5 41.5h48M17.5 57.5h48M33.5 25.5v48M94.5 45.5h48v48h-48zM94.5 61.5h48M94.5 77.5h48M110.5 45.5v48M65 49h14v20h16" /><Cell x={17} y={41} s={17} /><Cell x={94} y={61} s={17} /></>,
  "how-the-web-works": <><path d="M17.5 33.5h32v52h-32zM110.5 25.5h32v68h-32zM110 48h32M110 70h32M58 50h40M90 42l9 8-9 8M102 72H62M70 64l-9 8 9 8" /><Bars of={[[17, 33, 33, 10]]} /></>,
  "computer-systems": <><Bars of={[[68, 18, 24, 16], [54, 38, 52, 16]]} /><path d="M39.5 59.5h81v15h-81zM21.5 79.5h117v23h-117z" /></>,
  "hello-world-algorithms": <>{[0, 1, 2, 3].flatMap((y) => [0, 1, 2, 3, 4, 5].map((x) => <circle key={`${x}${y}`} cx={30 + x * 20} cy={30 + y * 20} r={x > 2 && x < 5 && y > 0 && y < 3 ? 6 : 4.5} {...(x > 2 && x < 5 && y > 0 && y < 3 ? SOLID : {})} />))}<path d="M77.5 37.5h45v45h-45z" /></>,
  algebra: <><path d="M20 62h120M80 62l-16 40h32z" /><Cell x={28} y={42} s={18} /><Cell x={50} y={42} s={18} /><Cell x={96} y={42} s={18} /><Cell x={118} y={42} s={18} /><Cell x={39} y={22} s={18} on={false} /><Cell x={107} y={22} s={18} on={false} /></>,
  "how-to-prove-it": [[22, 50], [44, 44], [66, 36], [88, 24], [110, 9], [132, 0]].map(([x, a]) => <rect key={x} x={x - 5} y={46} width={10} height={50} transform={`rotate(${a} ${x + 5} 96)`} {...SOLID} />),
  "linear-algebra": <><path d="M24 100h72M24 76h72M24 52h72M24 28h72M24 100V28M48 100V28M72 100V28M96 100V28" opacity=".4" /><path d="M24 100 48 28h96l-24 72zM36 64h96M56 100l24-72M88 100l24-72" /><path d="M24 100 107 34M94 35l14-2-4 13" strokeWidth="5" /></>,
  "probability-and-statistics": [1, 2, 4, 6, 7, 6, 4, 2, 1].flatMap((n, x) => Array.from({ length: n }, (_, y) => <Cell key={`${x}-${y}`} x={18 + x * 14} y={90 - y * 12} s={10} />)),
  "understanding-the-derivative": <><path d="M20 96Q90 96 140 16" strokeWidth="5" /><path d="M28 114 145 36" /><circle cx="85" cy="76" r="9" {...SOLID} /></>,
  "motion-and-forces": <><path d="M16 102h128M22 24C40 28 52 66 56 94M56 94C62 40 88 40 96 94M96 94c5-32 23-32 28 0" strokeDasharray="4 7" /><Dots r={8} at={[[22, 24], [56, 92], [77, 53], [96, 92], [110, 70], [125, 92]]} /></>,
  "thinking-clearly": <><Bars of={[[24, 22, 104, 11], [24, 42, 80, 11], [66, 84, 70, 11]]} /><path d="M24 67h112" /><Dots r={5} at={[[39, 80], [29, 97], [49, 97]]} /></>,
  meditations: <><circle cx="80" cy="60" r="46" /><circle cx="80" cy="60" r="31" /><circle cx="80" cy="60" r="17" /><Dots r={6} at={[[80, 60]]} /></>,
  "the-republic": <><Dots r={9} at={[[26, 72]]} /><path d="M26 72 132 20M26 72l106 32M140 14v96" /><Bars of={[[62, 54, 10, 29], [116, 28, 24, 71]]} /></>,
  "mind-and-behaviour": <><path d="M44 58 22 34M44 58 16 56M44 58 24 84M22 34 12 32M22 34l2-14M24 84l-12 4M24 84l4 14M44 58h74M118 58l14-18M118 58h22M118 58l14 18" /><Dots r={13} at={[[46, 58]]} /><Dots r={5} at={[[134, 38], [142, 58], [134, 78]]} /></>,
  "human-problem-solving": <><path d="M16 98h128M42 34v64M80 34v64M118 34v64" /><Bars of={[[22, 85, 40, 12], [28, 71, 28, 12], [72, 85, 16, 12]]} /></>,
  "how-ai-works": <><path d={[36, 60, 84].flatMap((a) => [24, 48, 72, 96].map((b) => `M30 ${a} 80 ${b}`)).concat([24, 48, 72, 96].flatMap((b) => [48, 72].map((c) => `M80 ${b} 130 ${c}`))).join("")} strokeWidth="1.5" /><Dots r={8} at={[[30, 36], [30, 60], [30, 84], [80, 24], [80, 48], [80, 72], [80, 96], [130, 48], [130, 72]]} /></>,
  "ai-engineering": <><Bars of={[[14, 38, 24, 7], [14, 52, 18, 7], [14, 66, 24, 7], [14, 80, 14, 7]]} /><path d="M50.5 25.5h60v68h-60zM112 60h28M131 51l10 9-10 9" />{[0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => <Cell key={`${x}${y}`} x={59 + x * 16} y={36 + y * 17} s={11} on={(x + y) % 2 === 0} />))}</>,
  "data-intensive-applications": <>{[[80, 16, 1], [36, 70, 0], [124, 70, 0]].map(([x, y, on]) => <path key={x} d={`M${x - 18} ${y}v28c0 9 36 9 36 0V${y}c0-9-36-9-36 0c0 9 36 9 36 0`} fill={on ? "currentColor" : "none"} />)}<path d="M62 42 42 58M98 42l20 16" strokeDasharray="5 5" /></>,
  "philosophy-of-software-design": <><path d="M25.5 25.5h38v76h-38zM81.5 25.5h56v22h-56z" /><Bars of={[[24, 20, 41, 9], [80, 20, 59, 9]]} /></>,
  "pragmatic-programmer": <><path d="M41.5 17.5h78v86h-78zM80.5 17v87M41 60.5h79M100 82l-8-22M100 82l20-8M100 82l-19 6M100 82l8 22" /><path d="M43 19h36v40H43z" {...SOLID} /></>,
  "system-design": <><path d="M80 30v14M36 60V46h88v14M80 44v16M36 76v14h88V76M80 76v26" /><Cell x={71} y={12} s={18} /><Cell x={27} y={58} s={18} on={false} /><Cell x={71} y={58} s={18} on={false} /><Cell x={115} y={58} s={18} on={false} /><Bars of={[[56, 98, 48, 12]]} /></>,
  "cracking-the-coding-interview": <><path d="M52 26 20 60l32 34M108 26l32 34-32 34" strokeWidth="6" /><circle cx="80" cy="50" r="13" {...SOLID} /><path d="M75 56h10l6 34H69z" {...SOLID} /></>,
  "behavioral-interview-preparation": <><path d="M20.5 20.5h76v46h-44l-16 15v-15h-16z" /><Bars of={[[34, 34, 48, 6], [34, 48, 32, 6]]} /><path d="M108 46h32v40h-14v14l-15-14H70V74h38z" {...SOLID} /></>,
  "system-design-interview": <><path d="M17.5 21.5h84v64h-84zM36 54h46M44 85 34 106M76 85l10 21" /><Cell x={26} y={45} s={18} /><Cell x={74} y={45} s={18} on={false} /><circle cx="122" cy="82" r="20" /><path d="M122 70v12l9 6" /></>,
};
DRAWN.review = <><path d="M20 20v82h122" /><path d="M22 28C28 62 38 76 52 82V28C64 56 80 64 98 66V28C110 40 126 44 142 46" strokeWidth="5" /><Dots r={7} at={[[52, 28], [98, 28]]} /></>;
const RISING_BARS = <Bars of={[[24, 84, 20, 16], [48, 68, 20, 32], [72, 52, 20, 48], [96, 36, 20, 64], [120, 20, 20, 80]]} />;

export function Plate({ slug, subject, done = 0, total = 1, showNewStrip = false, className = "" }: { slug: string; subject?: string; done?: number; total?: number; showNewStrip?: boolean; className?: string }) {
  const art = (
    <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="3" className="absolute inset-0 m-auto size-full">
      {DRAWN[slug] ?? RISING_BARS}
    </svg>
  );
  return (
    <span aria-hidden="true" className={`plate relative block overflow-hidden rounded-ui ${className}`} style={{ "--subject": `var(--subject-${subject}, var(--good))` } as React.CSSProperties}>
      {art}
      {done > 0 && (
        <span className={`plate-ink absolute inset-0 ${showNewStrip ? "animate-ink" : ""}`} style={{ "--left": `${100 - (100 * done) / total}%`, "--was": `${100 - (100 * (done - 1)) / total}%` } as React.CSSProperties}>
          {art}
        </span>
      )}
    </span>
  );
}
