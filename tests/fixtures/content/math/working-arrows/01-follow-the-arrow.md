---
slug: follow-the-arrow
title: Follow the arrow
objectives:
  - Read a list as an arrow
concepts: [arrow]
exercises:
  - key: land
    concept: arrow
    kind: check
    dimension: application
    format: steps
    prompt: Put the arrow where the list says.
    plane: { x: [-3, 6], y: [-2, 6], arrows: [{ at: [2, 1], tone: quiet }] }
    solved: ["Count across.", "Then count up."]
    parts:
      - kind: place
        ask: Where does [1, 3] point?
        right: [1, 3]
        start: [0, 0]
        t: walk
        reply: One across and three up.
        slips: [{ t: [3, 1], note: "Across comes first." }]
    reference_answer: One across and three up.
    difficulty: 1
  - key: mend
    concept: arrow
    kind: check
    dimension: analysis
    format: steps
    confidence: true
    prompt: The program should double the arrow.
    code: ["walk = [3, 1]", "twice = walk * 2", "print(twice)  # [3, 1, 3, 1]"]
    solved: ["Find the line.", "Mend it.", "Say why."]
    parts:
      - { kind: line, ask: "Which line is the mistake?", right: 2, miss: "That line is fine.", reply: Line 2 repeats the list. }
      - kind: fix
        ask: Fix it.
        text: "twice = {{np.array}}(walk) * 2"
        tiles: [{ t: list, note: "A list repeats." }]
        typed: ["twice = 2 * np.array(walk)"]
        slips: [{ t: "twice = walk + walk", note: "That joins two lists." }]
        reply: An array doubles each place.
      - { kind: choice, ask: "Why did it go wrong?", right: ["`*` repeats a list"], wrong: [{ t: "The numbers are too big", note: "Any numbers would do this." }], reply: A plain list is not a vector. }
    reference_answer: Turn the list into an array first.
    difficulty: 2
  - key: mend-a-sum
    case_of: mend
    concept: arrow
    kind: check
    dimension: analysis
    format: steps
    prompt: The program should add the two walks.
    code: ["one, two = [1, 2], [3, 4]", "both = one + two", "print(both)  # [1, 2, 3, 4]"]
    solved: ["Find the line.", "Mend it."]
    parts:
      - { kind: line, ask: "Which line glues the lists?", right: 2, miss: "That line is fine.", reply: Line 2 joins them. }
      - { kind: choice, ask: "What does it need?", right: ["Arrays"], wrong: [{ t: "A loop", note: "The plus still joins." }], reply: Arrays add place by place. }
    reference_answer: Turn a list into an array first.
    difficulty: 2
  - key: a1
    concept: arrow
    kind: end_check
    dimension: application
    format: numeric
    prompt: "How far across does [4, 2] go?"
    answer: 4
    tolerance: 0
    reference_answer: The first number is across, so 4.
    difficulty: 1
---

## Follow the arrow {#arrow}
<!-- locator: Idea 1 -->
<!-- concept: arrow -->
<!-- short -->

A list can be a walk.

<!-- figure: 1 -->

### Grab the tip
Move it and read the list.

<!-- figure: 2 -->

<!-- figure: 3 -->

<!-- task: land -->

<!-- task: mend -->

## Lists as walks {#full}
<!-- locator: Full text -->

The first number goes across. The second goes up.
