// Shared control classes (DESIGN.md Buttons and Inputs). Compose: `${BUTTON} ${PRIMARY}`.
export const INPUT = "w-full rounded-ui border-[1.5px] border-field bg-surface p-3 text-ui";
// aria-disabled, not disabled: the button keeps keyboard focus (handlers check the condition themselves)
export const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-ui border-[1.5px] px-4 text-small font-semibold transition-transform duration-(--duration) ease-out active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:opacity-45";
export const PRIMARY = "border-accent-edge bg-accent text-on-accent";
export const GHOST = "border-field hover:bg-surface-2";
