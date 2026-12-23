export type MindStatus =
  | { linked: false }
  | { linked: true; today: string; studied_today: boolean; mind: number; subjects: { slug: string; name: string; level: number; fading: number }[]; missed: string[] };

export const rank = (level: number) => "EDCBAS"[Math.min(5, Math.floor(level / 5))];
