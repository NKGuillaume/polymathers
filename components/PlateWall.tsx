import { Plate } from "./Plate";

const WALL: [slug: string, subject: string][] = [
  ["programming-foundations", "computer-science"],
  ["understanding-the-derivative", "mathematics"],
  ["how-ai-works", "artificial-intelligence"],
  ["thinking-clearly", "philosophy"],
  ["motion-and-forces", "physics"],
  ["mind-and-behaviour", "psychology"],
  ["system-design", "software-engineering"],
  ["databases-and-sql", "computer-science"],
  ["how-the-web-works", "computer-science"],
  ["probability-and-statistics", "mathematics"],
  ["pragmatic-programmer", "software-engineering"],
  ["data-structures-and-algorithms", "computer-science"],
];

export const PlateWall = ({ className = "" }: { className?: string }) => (
  <div aria-hidden="true" className={`grid gap-2 md:gap-3 ${className}`}>
    {WALL.map(([slug, subject], i) => (
      <Plate key={slug} slug={slug} subject={subject} done={(i * 3 + 2) % 4} total={3} className="aspect-[4/3]" />
    ))}
  </div>
);

export const PlateArc = () => (
  <div aria-hidden="true" className="overflow-hidden bg-linear-to-b from-rail from-60% to-ground to-60% px-4 pt-4 pb-2 md:px-0 md:pt-8">
    <div className="mx-auto grid max-w-[1360px] grid-cols-4 max-md:[&>:nth-child(n+5)]:hidden items-start gap-2 md:-mx-6 md:grid-cols-7 md:gap-4 xl:mx-auto">
      {WALL.slice(0, 7).map(([slug, subject], i) => (
        <Plate key={slug} slug={slug} subject={subject} done={(i % 3) + 1} total={3} showNewStrip className="arc-plate aspect-[4/3] md:aspect-[4/5]" />
      ))}
    </div>
  </div>
);
