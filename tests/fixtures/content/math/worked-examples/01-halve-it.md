---
slug: halve-it
title: Halve it
objectives:
  - Find a value in a sorted list
concepts: [halving, binary-search]
exercises:
  - key: a1
    concept: halving
    kind: check
    dimension: application
    format: choice
    prompt: You guess a number from 1 to 100 and hear "higher" or "lower". Which first guess is best?
    options:
      - { text: "50", correct: true }
      - { text: "1", note: "If it is wrong, 99 numbers are left. A guess in the middle leaves at most 50." }
      - { text: "My lucky number", note: "Luck helps once. The middle helps every time." }
    reference_answer: The middle leaves the fewest numbers, whatever you hear.
    difficulty: 1
  - key: a2
    concept: halving
    kind: check
    dimension: application
    format: sort
    prompt: Does the step halve what is left?
    groups: { Throws away half of what is left: ["Open a phone book in the middle"], Walks through the items in order: ["Read a list from the top"], Removes a single card each step: ["Take one card off a pile"] }
    replies:
      - { piece: "Take one card off a pile", note: "One card fewer is not half as many." }
    reference_answer: Only the middle cuts away half at once.
    difficulty: 1
  - key: b0
    concept: binary-search
    kind: check
    dimension: application
    format: blanks
    prompt: Follow the search for 7 in 1, 3, 5, 7, 9.
    text: "Look at the middle: {{5}}.\nToo small, so go {{right}}.\n\nWhat is left: 7 and 9."
    decoys: ["left"]
    reference_answer: 5 is below 7, so the left half cannot hold it.
    difficulty: 1
  - key: b1
    concept: binary-search
    kind: check
    dimension: application
    format: order
    code: true
    prompt: Build the search. It returns the place of the target, or -1.
    items:
      - "def search(nums, target):"
      - "    low, high = 0, len(nums) - 1"
      - "    while low <= high:"
      - "        mid = (low + high) // 2"
      - "        if nums[mid] == target: return mid"
      - "        if nums[mid] < target: low = mid + 1"
      - "        else: high = mid - 1"
    decoys:
      - "        if nums[mid] < target: low = mid"
      - "    while low < high:"
    replies:
      - { piece: "        if nums[mid] < target: low = mid", note: "With `low = mid` two neighbours never shrink to one, so the loop can run for ever." }
      - { piece: "    while low < high:", note: "This stops while one number is still unread." }
    reference_answer: Each round looks once and throws away half.
    difficulty: 3
  - key: r1
    concept: halving
    kind: end_check
    dimension: recall
    format: blanks
    typed: true
    code: true
    prompt: Halve the pile until one card is left.
    text: "while cards > {{1}}:\n    cards = cards {{//}} 2\nprint({{cards}})"
    decoys: ["/", "0"]
    replies:
      - { piece: "/", gap: 2, note: "One slash gives 2.5 for 5 cards. Two slashes give a whole number." }
    reference_answer: Whole number division drops the half card.
    difficulty: 1
  - key: r2
    concept: binary-search
    kind: end_check
    dimension: application
    format: blanks
    typed: true
    code: true
    prompt: Fill the two lines that move the borders.
    text: "if nums[mid] < target:\n    low = {{mid + 1}}\nelse:\n    high = {{mid - 1}}"
    accept: [["1 + mid"], []]
    decoys: ["mid"]
    replies:
      - { piece: "mid", gap: 1, note: "The middle was just read. Step past it, or the loop can run for ever." }
    reference_answer: The middle has been read, so neither half needs it.
    difficulty: 2
---

## Throw half away {#halving}
<!-- locator: Ch 2 §2.1 -->
<!-- concept: halving -->
<!-- level: beginner -->

Take a sorted [list of numbers](concept:sequence). Look in the middle. One half cannot hold your number, so you never read it.

<!-- level: intermediate -->

Take a sorted [list of numbers](concept:sequence). Look in the middle. One half cannot hold your number, so you never read it. That is [halving](concept:halving).

<!-- level: advanced -->

A sorted [sequence](concept:sequence) of n numbers is empty after about log n halvings.

## Search by halves {#search}
<!-- locator: Ch 2 §2.2 -->
<!-- concept: binary-search -->

<!-- level: beginner -->

Keep two borders, `low` and `high`. Read the middle, then move one border past it.

<!-- level: intermediate -->

Keep two borders, `low` and `high`. Read the middle, then move one border past it.

<!-- level: advanced -->

The target, if present, always lies between `low` and `high`.
