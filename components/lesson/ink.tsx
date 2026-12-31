type P = readonly [number, number];

export const W = 320;
export const SVG = "block h-auto w-full overflow-visible text-text";
export const wide = (s: string, per = 7.3) => Math.max(...s.split("|").map((l) => l.length)) * per;

export function Label({ x, y, s, anchor = "middle", bold, quiet, on, halo = true }: { x: number; y: number; s: string; anchor?: "start" | "middle" | "end"; bold?: boolean; quiet?: boolean; on?: boolean; halo?: boolean }) {
  const lines = s.split("|");
  return (
    <text x={x} textAnchor={anchor} fontSize="14" fontWeight={bold ? 600 : 400} fill={on ? "var(--on-accent)" : quiet ? "var(--text-2)" : "var(--text)"} {...(halo && { stroke: "var(--ground)", strokeWidth: 5, strokeLinejoin: "round", paintOrder: "stroke" })}>
      {lines.map((l, i) => <tspan key={i} x={x} y={y + 5 + (i - (lines.length - 1) / 2) * 17}>{l}</tspan>)}
    </text>
  );
}

export function Head({ from, to, color = "var(--text)" }: { from: P; to: P; color?: string }) {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (d: number): string => `${to[0] - 8 * Math.cos(a + d)} ${to[1] - 8 * Math.sin(a + d)}`;
  return <path d={`M${wing(0.5)}L${to[0]} ${to[1]}L${wing(-0.5)}`} fill="none" stroke={color} strokeWidth="1.5" />;
}
