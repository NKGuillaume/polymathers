# Hash tables — where does the card go?

Pathway: Data Structures & Algorithms
Idea: the slot is the remainder.
Skill: computational thinking.

## Beats

1. Problem. A pile of cards. Searching is slow. Figure: messy pile, then a row of slots.
2. Why not the number. Card 29 cannot land on a row that only goes to 7. Figure: 29 past the end of the row.
3. The rule. Divide by the number of slots. What is left over is always a valid slot. Figure: 29 ÷ 8 = 3 groups + 5 left, arrow into slot 5. One line: the slot is the remainder.
4. Why it helps. Later you want 29 again. Same remainder, go straight to slot 5. Figure: lookup, no search.
5. Check. New size or new key. Learner picks the slot. Confidence recorded, not scored. First try only.
6. Miss. Different case of the same idea. Same one-line rule. Not a new explanation.
7. Recap. The remainder figure alone.

## Cases

- 29 slots 8 → 5
- 36 slots 5 → 1
- 340 slots 10 → 0
- 29 slots 16 → 13

Words stay to one line. The figure teaches.
