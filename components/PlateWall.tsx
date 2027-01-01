import { Plate } from "./Plate";

const WALL: [slug: string, subject: string][] = [
  ["programming-foundations", "computer-science"],
  ["understanding-the-derivative", "mathematics"],
  ["how-ai-works", "artificial-intelligence"],
  ["thinking-clearly", "philosophy"],
  ["motion-and-forces", "physics"],
  ["tastes-as-arrows", "mathematics"],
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
