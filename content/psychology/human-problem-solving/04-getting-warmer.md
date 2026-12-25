---
slug: getting-warmer
title: Getting warmer
objectives:
- Explain when a step that looks good leads nowhere
- Choose a step by the difference that it removes
concepts:
- hill-climbing
- means-ends-analysis
exercises:
- key: hill-climbing-recall-1
  concept: hill-climbing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does hill climbing need?
  options:
  - text: A way to tell better from worse
    correct: true
  - text: A complete map of the space
    note: With a map, you could go straight to the best point.
  - text: A large memory for earlier states
    note: It remembers hardly anything. That is its strength and its weakness.
  reference_answer: One step ahead, and a sense of up and down.
  difficulty: 1
- key: hill-climbing-recall-2
  concept: hill-climbing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a local maximum?
  options:
  - text: The best point nearby
    correct: true
  - text: The best point of the whole space
    note: That is the global maximum. A local one may be far below it.
  - text: The place where the search began
    note: The search can start anywhere.
  reference_answer: From here every single step looks like a step back.
  difficulty: 1
- key: hill-climbing-apply-1
  concept: hill-climbing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What does this program print?

    ```python
    heights = [2, 5, 7, 4, 8, 12]
    i = 0
    while i + 1 < len(heights) and heights[i + 1] > heights[i]:
        i = i + 1
    print(heights[i])
    ```
  answer: 7
  tolerance: 0
  reference_answer: After the 7 comes a 4, so the climb ends. The 12 is never seen.
  difficulty: 2
- key: means-ends-analysis-recall-1
  concept: means-ends-analysis
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does means-ends analysis look for first?
  options:
  - text: The main difference from the goal
    correct: true
  - text: The step that is easiest to do
    note: An easy step may do nothing about the gap.
  - text: A list of all possible steps
    note: That would lead back to trying everything.
  reference_answer: The kind of difference then suggests the kind of step.
  difficulty: 1
- key: means-ends-analysis-recall-2
  concept: means-ends-analysis
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an operator need in order to be chosen in means-ends analysis?
  options:
  - text: It reduces the difference in question
    correct: true
  - text: It was used in the last step as well
    note: A new difference may need another tool.
  - text: It works for every kind of difference
    note: Hardly any does. Paint does not move a desk.
  reference_answer: Means and ends are matched.
  difficulty: 1
- key: means-ends-analysis-apply-1
  concept: means-ends-analysis
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want to solve $7x + 4 = 2x + 19$. Which step removes the difference "there is an $x$ on both sides"?
  options:
  - text: Subtract $2x$ from both sides
    correct: true
  - text: Subtract 4 from both sides
    note: This removes another difference, the 4 on the left.
  - text: Divide both sides by 7
    note: There would still be an $x$ on both sides.
  reference_answer: Then $5x + 4 = 19$, and the next difference is the 4.
  difficulty: 2
- key: means-ends-analysis-connect-1
  concept: means-ends-analysis
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: What does means-ends analysis tell you that hill climbing does not?
  options:
  - text: In what way you differ from the goal
    correct: true
  - text: That you have reached the best point
    note: Neither of the two can promise this.
  - text: How many steps are left
    note: Neither method knows this.
  reference_answer: One gives you a number, the other a kind of difference, which points to a tool.
  difficulty: 3
- key: hill-climbing-do-1
  concept: hill-climbing
  kind: check
  dimension: application
  format: sort
  prompt: 'You walk in thick fog and want to reach the highest point. Your rule: only take steps that lead up, and
    stop when there are none. What can happen?'
  groups:
    Can happen:
    - You stop on a small hill next to the mountain
    - You reach the highest point
    Cannot happen:
    - You cross a valley to reach a higher hill
    - You walk down for a while
  reference_answer: The rule never lets you go down, and so it can trap you on a small hill.
  difficulty: 2
- key: hill-climbing-do-2
  concept: hill-climbing
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the description.
  text: Hill climbing needs a measure of {{progress}}. It looks only at the {{next}} step. So it may stop at a point
    that is best only {{nearby}}.
  decoys:
  - happiness
  - last
  - everywhere
  reference_answer: Little to remember, but no view of the whole.
  difficulty: 2
- key: hill-climbing-solve-3
  concept: hill-climbing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team improves a web page by small changes. Find the rule that leaves them stuck, and fix it.
  lines:
  - We change one thing at a time.
  - We keep the change if more visitors sign up.
  - If no small change helps, the page is the best possible.
  - From there, we go on with small changes.
  wrong: 2
  fix: If no small change helps, we try a very different page.
  decoys:
  - If no small change helps, we stop counting visitors.
  - If no small change helps, we repeat the last one.
  reference_answer: They may be on top of a small hill. A big jump gives them the chance to land on a higher one.
  difficulty: 2
- key: means-ends-analysis-do-1
  concept: means-ends-analysis
  kind: check
  dimension: application
  format: sort
  prompt: You bought a brown desk. It is still in the shop. You want it in your room, and green. Which step removes
    which difference?
  groups:
    It is in the wrong place:
    - Rent a van
    - Carry it up the stairs
    It has the wrong colour:
    - Buy green paint
    - Sand off the brown varnish
  reference_answer: Each difference has its own kind of remedy. Naming the difference tells you where to look for
    it.
  difficulty: 2
- key: means-ends-analysis-do-2
  concept: means-ends-analysis
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the three steps.
  text: Compare the present state with the {{goal}}. Name the most important {{difference}}. Choose an {{operator}}
    that reduces it. Then compare again.
  decoys:
  - weather
  - excuse
  reference_answer: The comparison comes back after each step, for the main difference may be another one now.
  difficulty: 2
- key: means-ends-analysis-solve-3
  concept: means-ends-analysis
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You are at kilometre 3 and want to reach kilometre 26. The program should always use the longest ride
    that still fits the gap, and print `train train walk walk walk`. Find the line to fix.
  code: true
  lines:
  - here, goal, plan = 3, 26, []
  - 'for name, size in [("train", 10), ("bus", 5), ("walk", 1)]:'
  - '    while goal - here >= 0:'
  - '        here = here + size'
  - '        plan.append(name)'
  - print(*plan)
  wrong: 2
  fix: '    while goal - here >= size:'
  decoys:
  - '    while goal - here > size:'
  - '    if goal - here >= size:'
  reference_answer: The gap is 23. Two trains leave 3, a bus would be too long, and three walks close the gap.
  difficulty: 3
- key: hill-climbing-distinguish-1
  concept: hill-climbing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which remarks show hill climbing, and which show means-ends analysis?
  groups:
    Hill climbing:
    - Keep the change only if the score rose
    - Of these tweaks, take the one that tastes best
    Means-ends analysis:
    - The gap is a missing visa, so how do I get one?
    - My file is too big, so what makes it smaller?
  replies:
  - piece: Keep the change only if the score rose
    note: It needs a number that goes up, nothing more.
  - piece: Of these tweaks, take the one that tastes best
    note: It compares the next steps and picks the best of them.
  - piece: The gap is a missing visa, so how do I get one?
    note: A named difference leads to a step, even if that step costs time.
  - piece: My file is too big, so what makes it smaller?
    note: The kind of difference points to the kind of tool.
  reference_answer: Hill climbing asks whether the score went up. Means-ends analysis asks what is different and
    which step removes that difference.
  difficulty: 3
- key: hill-climbing-transfer-1
  concept: hill-climbing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A sliding tile puzzle is unsolved. Your only rule: make a move if it puts more tiles in their right places.
    Every move possible now puts fewer tiles there. What happens?'
  options:
  - text: The rule stops, with the puzzle unsolved
    correct: true
  - text: The rule takes the move that loses least
    note: That move goes down, and this rule only goes up.
  - text: The rule shows that no solution exists
    note: A solution may lie beyond some moves that go down.
  reference_answer: 'This is a local maximum: better than all its neighbours, yet not the goal.'
  difficulty: 3
- key: means-ends-analysis-distinguish-1
  concept: means-ends-analysis
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A form accepts photos under 1 MB only. Yours is 4 MB. Find the step that is not chosen in the way of means-ends
    analysis, and fix it.
  lines:
  - The goal is a photo under 1 MB.
  - 'The difference is its size: 4 MB.'
  - Rotate it, as that step is the easiest.
  - Then compare with the goal again.
  wrong: 2
  fix: Shrink it, as that step reduces the size.
  decoys:
  - Rename it, as that step is just as quick.
  - Try each button and see which one helps.
  replies:
  - piece: Rename it, as that step is just as quick.
    note: A new name leaves the size the same.
  - piece: Try each button and see which one helps.
    note: That is trial and error. It does not start from the difference.
  reference_answer: The difference is size, so the operator must be one that reduces size. Ease has nothing to do
    with it.
  difficulty: 3
- key: means-ends-analysis-transfer-1
  concept: means-ends-analysis
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A program should show a name as: Ada Lovelace. It shows: lovelace ada. Work through it by differences.'
  text: |-
    First difference: {{word order}}.
    Operator: swap the two words.

    Now it shows: ada lovelace
    Difference left: {{capital letters}}.
    Operator: {{capitalise each word}}.
  decoys:
  - spelling
  - swap the words again
  - add a space
  replies:
  - piece: spelling
    note: Every letter is already the right one.
  - piece: swap the words again
    note: That brings back the wrong order.
  - piece: add a space
    note: There is already a space between the words.
  reference_answer: Each difference is named, and each has its own operator. Then the states are compared again.
  difficulty: 3
---

## Uphill in the fog {#hill-climbing}
<!-- locator: Idea 1 -->
<!-- concept: hill-climbing -->
<!-- level: beginner -->

You stand on a hillside in thick fog. You want to reach the top. You see one step ahead, so you always step where it goes up.

After a while, every step goes down. You are at the top!

Or at *a* top. When the fog lifts, you see the real summit, across a small valley.

This method is called **hill climbing**. You need only one thing for it: a sense of getting warmer or colder.

<!-- level: intermediate -->

**Hill climbing**: look at the next possible steps, take the one that improves things most, and repeat. It needs a measure of progress and hardly any memory.

```python
heights = [1, 4, 6, 5, 3, 9, 8]
i = 0
while i + 1 < len(heights) and heights[i + 1] > heights[i]:
    i = i + 1
print(heights[i])
```

It prints 6. The 9 is only three places further, but the way there leads down.

The 6 is a **local maximum**: better than its neighbours, but not the best. Many problems demand a detour. To get a sofa round a corner, you may have to push it back first.

<!-- level: advanced -->

There are several ways out. Start again from other places and keep the best result. Accept a worse step now and then. Remember some earlier states and return to them. Each costs time or memory.

A second trap is the **plateau**, where no step changes the measure and you have no direction.

Training a neural network is a relative of this method, turned upside down: gradient descent takes small steps *down* a landscape of errors, with a slope for each parameter.

The measure itself needs care. "Fewer error messages" is a poor sign of progress in a program. One missing bracket can cause twenty messages, and a file that is deleted causes none.


## What exactly is missing? {#means-ends-analysis}
<!-- locator: Idea 2 -->
<!-- concept: means-ends-analysis -->
<!-- level: beginner -->

You want a desk in your room. It stands in a shop, and it is brown. You would like it green.

You could think: "How do I get closer?" Better: "What is *different*?"

- It is in the wrong place. For that there are vans.
- It has the wrong colour. For that there is paint.

Paint does not move a desk, and a van does not colour it. Each difference has its own kind of tool.

This is **means-ends analysis**: name the difference, then look for the means that removes it.

<!-- level: intermediate -->

**Means-ends analysis** repeats three steps:

1. Compare the present state with the goal, and find the most important **difference**.
2. Choose an **operator** that reduces this kind of difference.
3. Apply it, and compare again.

Take $5x + 2 = 3x + 10$. The goal has the form $x = $ a number.

- There is an $x$ on the right: subtract $3x$. Now $2x + 2 = 10$.
- There is a 2 on the left: subtract 2. Now $2x = 8$.
- There is a 2 before the $x$: divide by 2. Now $x = 4$.

No guessing was needed. Each difference pointed to its operator.

<!-- level: advanced -->

Hill climbing asks "how far am I?" and gets a number. Means-ends analysis asks "in what way am I wrong?" and gets a *kind* of difference. This links the gap with knowledge about tools. It also has an answer when the right operator cannot be used yet: it makes that a new goal, which is the topic of the next lesson.

It has a price for learners. John Sweller argued in 1988 that comparing with the goal all the time takes up so much attention that little is left to notice the pattern of the problem. You solve it, but do not learn from it. Studies with puzzles and mazes supported this. A goal such as "find out as much as you can" often taught more.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Computer Science as Empirical Inquiry: Symbols and Search](https://doi.org/10.1145/360018.360022), Newell and Simon (1976), with an equation as an example of means-ends analysis.
- [Cognitive Load During Problem Solving: Effects on Learning](https://doi.org/10.1207/s15516709cog1202_4), John Sweller, Cognitive Science (1988).
