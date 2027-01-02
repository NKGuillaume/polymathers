import "server-only";

type Probe = [question: string, answers: string[], correct: number, reason: string];
type Puzzle = {
  prompt: string;
  evidence: string;
  lines: string[];
  spoken?: string[];
  at: number;
  choices: string[];
  key: number;
  errors: string[];
  location: string[];
  hints: string[];
  reason: string;
  diagnostic: Probe;
  verify: Probe;
  contrast: Probe;
  contrastChoice: number;
  boundary?: Probe;
};

const linear: Puzzle = {
  prompt: "Differentiate 5x + 9x². A classmate wrote the two terms below.",
  evidence: "At x = 0 the slope is 5. Their answer gives 0.",
  lines: ["5x", "+18x"],
  spoken: ["five times x", "plus eighteen times x"],
  at: 0, choices: ["0", "5", "5x²"], key: 1,
  errors: ["Only a constant disappears. From zero to one, 5x rises by five.", "", "5x² gives slopes of 0 and 5 at zero and one. A straight line has the same slope everywhere."],
  location: ["", "Nine times two is eighteen, and the power drops to one. Compare the other term at zero and one."],
  hints: ["Which part of the original graph is a straight line?", "At x = 0, 1 and 2 the linear part has values 0, 5 and 10. Compare the rises.", "For 3x + 2x², each unit step adds three to 3x. Its derivative is 3, so the full answer is 3 + 4x."],
  reason: "Each unit step adds five to 5x. The derivative is 5 + 18x.",
  diagnostic: ["As x moves from 1 to 2, how much does 5x rise?", ["0", "5", "10"], 1, "It goes from 5 to 10, a rise of 5."],
  contrastChoice: 2,
  contrast: ["At x = 0, 1 and 2 the line has heights 0, 5 and 10. What are its two rises?", ["0 then 5", "5 then 5", "5 then 10"], 1, "Subtract neighboring heights. Both differences are five."],
  verify: ["At x = 2, what slope does the repaired expression predict?", ["36", "46", "41"], 2, "5 + 18 × 2 = 41. One matching point alone cannot prove a rule."],
};

const power: Puzzle = {
  prompt: "Differentiate 4x³ − 2x. Check this proposed derivative.",
  evidence: "At x = 2 the slope is 46. The proposed answer gives 94.",
  lines: ["12x³", "−2"], spoken: ["twelve times x cubed", "minus two"],
  at: 0, choices: ["12x²", "4x²", "12x"], key: 0,
  errors: ["", "At two this gives 14 overall. Multiply the coefficient by the original exponent too.", "At two this gives 22 overall. The power has dropped twice."],
  location: ["", "The slope of −2x is always −2. Compare the powers in the first term."],
  hints: ["Which term had a power above one?", "Multiply by the old power and lower that power once.", "For 2x³ the coefficient becomes 2 × 3 and the power becomes 3 − 1. That gives 6x²."],
  reason: "Multiply four by three and lower the power once. The result is 12x² − 2.",
  diagnostic: ["What power remains after differentiating x³ once?", ["1", "2", "3"], 1, "Subtract one from three to get two."],
  contrastChoice: 1,
  contrast: ["What coefficient comes from differentiating 4x³?", ["4", "12"], 1, "Multiply four by the original power of three."],
  verify: ["What is the slope at x = −1?", ["−14", "−2", "10"], 2, "Squaring −1 gives 1, so the slope is 12 − 2 = 10."],
};

const rate: Puzzle = {
  prompt: "A ticket counter shows 2t² + 3t + 7 tickets after t hours. Check the reported hourly rate.",
  evidence: "At hour two the rate is 11 tickets per hour. The report gives 18.",
  lines: ["4t", "+3", "+7"], spoken: ["four times t", "plus three", "plus seven"],
  at: 2, choices: ["+1", "+7t", "0"], key: 2,
  errors: ["Adding one predicts 12 per hour at hour two. Does the initial count rise every hour?", "At hour two this adds 14. The initial seven are fixed, independent of time.",""],
  location: ["The slope of 2t² at hour two is 8. The first term already gives 8.", "Three new tickets every hour add three to the rate at every time.", ""],
  hints: ["Which quantity was already present at opening?", "Compare the starting amount at two different times.", "A counter at 10 + 2t reads 10 then 12. Its rate is 2 because the initial ten cancel."],
  reason: "The seven tickets at opening contribute zero to the hourly change. The rate is 4t + 3.",
  diagnostic: ["Seven tickets are on file. No new tickets arrive in an hour. How many were added?", ["0", "7"], 0, "Both readings are seven. Their difference is zero."],
  contrastChoice: 1,
  contrast: ["How many of the original seven are newly issued during hour two?", ["0", "7", "14"], 0, "All seven were already counted at opening."],
  verify: ["What rate do you expect after three hours?", ["15 per hour", "22 per hour", "34 per hour"], 0, "4 × 3 + 3 = 15 tickets per hour."],
  boundary: ["When would removing the seven from the rate calculation lose information?", ["Seven tickets at opening", "Seven additional tickets every hour"], 1, "Seven per hour contributes a term 7t to the count and adds seven to the rate."],
};

function search(upper: boolean, transfer = false): Puzzle {
  const low = "    if a[m] < t: lo = m";
  const high = "    else: hi = m";
  const lines = ["def find(a, t):", "  lo, hi = 0, len(a) - 1", "  while lo <= hi:", "    m = (lo + hi) // 2", "    if a[m] == t: return m", low + (upper ? " + 1" : ""), high + (upper ? "" : " - 1"), "  return -1"];
  if (transfer) {
    lines[2] = "  while lo < hi:";
    lines[5] = low + " + 1";
  }
  const prompt = transfer ? "Find a parcel ID in an ascending list of distinct IDs. Return its index or −1 if absent." : "Find t in an ascending list of distinct integers. Return its index or −1 if absent.";
  return {
    prompt: prompt + " Indices start at zero.",
    evidence: transfer ? "Looking for 42 in [11, 19, 31, 42] returns −1 instead of returning 3." : upper ? "Looking for 2 in [3, 7, 9] repeats [0, 0] instead of returning −1." : "Looking for 6 in [2, 6] repeats [0, 1] instead of returning 1.",
    lines, at: transfer ? 2 : upper ? 6 : 5,
    choices: transfer ? ["  while lo != hi:", "  while lo <= hi + 1:", "  while lo <= hi:"] : upper ? [high + " - 2", "    else: lo = m + 1", high + " - 1"] :
      [low + " + 2", low + " + 1", "    if a[m] < t: hi = m - 1"],
    key: transfer || upper ? 2 : 1,
    errors: transfer ? ["Unequal bounds still skip a single remaining parcel. Try [42].", "An empty list would enter the loop and read a missing parcel.", ""] : upper ? ["On [3, 7, 9] seeking 3, moving two left skips index 0.", "On [3, 7, 9] seeking 3, raising lo discards the smaller candidate.", ""] :
      ["On [2, 6] seeking 6, moving two right skips index 1.", "", "On [2, 6, 9] seeking 9, lowering hi discards 9."],
    location: [transfer ? "The function starts with all four parcels available. Which test ends the search?" : "The function has already started. Which update repeats a state?", "The initial bounds include both endpoints. Look at what changes after the comparison.", "A strict loop misses [6] seeking 6. Equal bounds still hold one candidate.", transfer ? "Both midpoints are inside the list. Why is there no third comparison?" : "The midpoint is inside the interval. Which update keeps it there?", "The values differ, so this return never runs.", transfer ? "After probing 31 the low update correctly keeps index 3. What stops the next comparison?" : "The probe is too high. The low branch never runs.", transfer ? "Neither 19 nor 31 is too high. That branch never runs." : "The probe is too low. The high branch never runs.", transfer ? "The return signals an exhausted search. Was index 3 actually checked?" : "The loop never reaches this return. Compare consecutive bounds."],
    hints: transfer ? ["How many parcels remain when the bounds meet?", "After probing 31, both bounds are 3. Did the search inspect parcel 42?", "With [8], both bounds start at zero. There is one item to inspect, so the loop must allow equality."] : ["Which index did the comparison just rule out?", upper ? "Before and after the last miss the bounds are [0, 0]. The probe is too high." : "Before and after probing 2 the bounds are [0, 1].", upper ? "Seeking 1 in [2], index 0 is too high. Set hi to −1 and stop." : "Seeking 3 in [1, 3], index 0 is too low. Set lo to 1 and find 3."],
    reason: transfer ? "Equal bounds still hold one parcel. An inclusive test checks it and stops only when lo exceeds hi." : upper ? "The probe is too high. Moving hi to m − 1 excludes it while keeping all smaller candidates." : "The probe is too low. Moving lo to m + 1 excludes it while keeping all larger candidates.",
    contrastChoice: upper || transfer ? 1 : 2,
    contrast: transfer ? ["Should an empty list with bounds [0, −1] enter the loop?", ["Yes", "No"], 1, "The lower bound is already past the upper bound."] : upper ? ["Which side of 7 can contain 3?", ["Left", "Right"], 0, "Three is smaller than seven."] : ["On [2, 6, 9], seeking 9 after probing 6, which index remains?", ["0", "2"], 1, "Only 9 is larger than 6."],
    diagnostic: transfer ? ["On [42], how many candidates remain at [0, 0]?", ["Zero", "One"], 1, "The only index is zero. It still needs a comparison."] : upper ? ["On [1, 4, 8], seeking 1 after probing 4, which index remains?", ["0", "1", "2"], 0, "Only the first value is smaller."] : ["On [1, 4], seeking 4 after probing 1, which index remains?", ["0", "1"], 1, "Only index 1 can still match."],
    verify: transfer ? ["What index holds ID 50 in [10, 20, 30, 40, 50]?", ["3", "4", "−1"], 1, "The bounds shrink to [4, 4]. That last candidate matches."] : upper ? ["What does find([3, 7, 9], 3) return?", ["0", "1", "−1"], 0, "The high miss at 7 leaves [0, 0]. The first value matches."] : ["What does find([2, 6], 3) return?", ["0", "1", "−1"], 2, "The low miss leaves [1, 1]. The high miss empties the interval, so return −1."],
    ...(transfer && { boundary: ["Which list makes discarding the left half unsafe when seeking 42 after probing 19?", ["[11, 19, 42]", "[42, 19, 31]"], 1, "The second list is unsorted. The target is left of the smaller probe."] as Probe }),
  };
}

export const bank = {
  expression: [linear, power, rate],
  algorithm: [search(false), search(true), search(false, true)],
};
