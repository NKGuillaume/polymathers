// Shared control classes (DESIGN.md Buttons and Inputs). Compose: `${BUTTON} ${PRIMARY}`.
export const INPUT = "w-full rounded-ui border-[1.5px] border-field bg-surface p-3 text-ui";
// aria-disabled, not disabled: the button keeps keyboard focus (handlers check the condition themselves)
export const BUTTON =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-ui border-[1.5px] px-4 text-small font-semibold transition-transform duration-(--duration) ease-out select-none active:translate-y-px aria-disabled:cursor-not-allowed aria-disabled:opacity-45";
export const PRIMARY = "border-accent-edge bg-accent text-on-accent";
// the bottom bar of every lesson, question and practice screen: the way on is always in the same place, in thumb reach.
// It spans the column's side padding (px-4 md:px-6). On phones the primary button takes the width that is left.
export const BAR = "sticky bottom-0 z-5 -mx-4 mt-auto flex justify-end gap-3 border-t border-line bg-ground px-4 py-3 md:-mx-6 md:px-6";
export const ONWARD = "min-h-12 min-w-40 flex-1 sm:flex-none";
export const GHOST = "border-field hover:bg-surface-2";
