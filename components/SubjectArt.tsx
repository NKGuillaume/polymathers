const paper = "#fffdf3";
const pink = "#ffa3b6";
const gold = "#ffda79";

const art = {
  mathematics: (
    <>
      <path d="M84 101h147M105 112V15" opacity=".58" strokeWidth="2" />
      <path d="M110 96L200 96 200 33Z" fill={pink} fillOpacity=".26" strokeDasharray="4 6" strokeWidth="2" />
      <path d="M110 96L200 33M181 33h19l-6 19" strokeWidth="6" />
      <path d="M135 96A25 25 0 0 0 130.48 81.66" stroke={gold} />
      <circle cx="110" cy="96" r="6" fill={gold} stroke="none" />
      <circle cx="200" cy="33" r="12" stroke={pink} strokeWidth="2" />
    </>
  ),
  physics: (
    <>
      <circle cx="160" cy="64" r="12" fill={gold} stroke="none" />
      {[-55, 0, 55].map((angle, index) => (
        <g key={angle} transform={`rotate(${angle} 160 64)`}>
          <ellipse cx="160" cy="64" rx="61" ry="23" strokeWidth="2.5" />
          <circle cx={index === 1 ? 99 : 221} cy="64" r="7" fill={pink} stroke="none" />
        </g>
      ))}
    </>
  ),
  "computer-science": (
    <>
      <rect x="99" y="22" width="132" height="88" rx="10" fill="#002e42" stroke="none" />
      <rect x="93" y="16" width="132" height="88" rx="10" fill="#10475d" strokeWidth="3" />
      <path d="M94 37H224" strokeWidth="2" />
      {[pink, gold, paper].map((color, index) => <circle key={color} cx={105 + index * 11} cy="27" r="3" fill={color} stroke="none" />)}
      <path d="M139 55l-17 15 17 15M179 55l17 15-17 15" strokeWidth="6" />
      <path d="M166 51l-14 38" stroke={gold} strokeWidth="5" />
    </>
  ),
  "software-engineering": (
    <>
      {[0, 1, 2].map((layer) => (
        <g key={layer} transform={`translate(0 ${-23 * layer})`} stroke="#403d0d" strokeWidth="2.5">
          <path d="M100 81l60-25 60 25v9l-60 25-60-25z" fill="#39370b" />
          <path d="M100 81l60-25 60 25-60 25z" fill={[pink, gold, paper][layer]} />
        </g>
      ))}
      <path d="M144 35l16-7 16 7-16 7Z" fill="#666200" stroke="none" />
    </>
  ),
  "artificial-intelligence": (
    <>
      {[34,64,94].map((left) => [22,50,78,106].map((middle) => (
        <path key={`${left}-${middle}`} d={`M98 ${left}L156 ${middle}L220 64`} opacity=".46" strokeWidth="1.5" />
      )))}
      <path d="M98 94L156 50L220 64L156 106" stroke={gold} strokeWidth="3" />
      {[34,64,94].map((y) => <circle key={y} cx="98" cy={y} r="8" fill={paper} stroke="none" />)}
      {[22,50,78,106].map((y) => <circle key={y} cx="156" cy={y} r="8" fill={pink} stroke="none" />)}
      <path d="M220 38Q223 61 246 64Q223 67 220 90Q217 67 194 64Q217 61 220 38" fill={gold} stroke="none" />
    </>
  ),
  philosophy: (
    <>
      <path d="M108 99h104M117 89h86M122 50v31m19-31v31m19-31v31m19-31v31m19-31v31" strokeWidth="7" />
      <path d="M100 39L160 12L220 39Z" fill={pink} stroke={pink} />
      <circle cx="160" cy="29" r="6" fill="#5f2a96" stroke="none" />
      <path d="M98 109h124" stroke={gold} strokeWidth="5" />
    </>
  ),
};

export type SubjectSlug = keyof typeof art;

export function SubjectArt({ subject, compact = false }: { subject: SubjectSlug; compact?: boolean }) {
  return (
    <span aria-hidden="true" className={`relative block overflow-hidden ${compact ? "rounded-[clamp(6px,1.3vw,18px)] ring-1 ring-white/25 shadow-lg" : "rounded-[14px]"}`} style={{ backgroundColor: `var(--subject-${subject})`, colorScheme: "light" }}>
      <svg viewBox={compact ? "64 -16 192 160" : "0 0 320 128"} fill="none" stroke={paper} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="block w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105">
        <g strokeWidth="1" opacity=".11">
          {Array.from({ length: 19 }, (_, i) => <path key={i} d={`M${16 * (i + 1)} -16v160`} />)}
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${16 * i}h320`} />)}
        </g>
        <path d={compact ? "M82 10h10m-5-5v10M229 117h10m-5-5v10" : "M42 34h12m-6-6v12M267 94h10m-5-5v10"} strokeWidth="2" opacity=".75" />
        <circle cx={compact ? 87 : 68} cy={compact ? 113 : 88} r="3" fill={gold} stroke="none" />
        <circle cx={compact ? 235 : 256} cy={compact ? 11 : 30} r="3" fill={pink} stroke="none" />
        {art[subject]}
      </svg>
    </span>
  );
}

export function SubjectArc({ subjects }: { subjects: SubjectSlug[] }) {
  return (
    <div aria-hidden="true" className="overflow-hidden bg-linear-to-b from-rail from-60% to-ground to-60% px-3 pt-3 pb-5 md:px-8">
      <div className="mx-auto grid max-w-[1200px] grid-cols-6 items-start gap-[clamp(6px,1.5vw,20px)]">
        {subjects.map((subject) => (
          <div className="arc-plate" key={subject}>
            <SubjectArt subject={subject} compact />
          </div>
        ))}
      </div>
    </div>
  );
}

export const subjectSlugs = Object.keys(art) as SubjectSlug[];

export function hasSubjectArt(subject?: string): subject is SubjectSlug {
  return !!subject && Object.hasOwn(art, subject);
}

export function SubjectGlyph({ subject }: { subject: SubjectSlug }) {
  return (
    <svg aria-hidden="true" width="192" height="192" viewBox="64 -32 192 192" fill="none" stroke={paper} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="block size-full">
      {art[subject]}
    </svg>
  );
}

export function SubjectBadge({ subject }: { subject?: string }) {
  if (!hasSubjectArt(subject)) return null;
  return (
    <span aria-hidden="true" className="inline-block size-7 shrink-0 rounded-[7px]" style={{ backgroundColor: `var(--subject-${subject})`, colorScheme: "light" }}>
      <SubjectGlyph subject={subject} />
    </span>
  );
}
