---
slug: a-place-for-every-number
title: A place for every number
objectives:
- Bring the numbers 1 to n to their own places with swaps, also when one comes twice
- Use the signs in a list as marks, and clean up afterwards
concepts:
- swap-it-home
- sign-as-a-mark
exercises:
- key: swap-it-home-recall-1
  concept: swap-it-home
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The numbers 1 to n are to go to their own places in a Python list. At which place does the number 5 belong,
    and why?
  typed: true
  text: At place {{4}}, because places count from {{0}}.
  decoys:
  - '5'
  - '6'
  accept:
  - []
  - - zero
    - Zero
  reference_answer: The home of a number is always one less than the number.
  difficulty: 1
- key: swap-it-home-recall-2
  concept: swap-it-home
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why are a few swaps enough to put n numbers in their places?
  typed: true
  text: Each swap brings at least one number {{home}}, and it stays there. So n - {{1}} swaps are enough.
  decoys:
  - away
  - '2'
  accept:
  - - Home
    - to its place
    - to its own place
    - to its home
  - []
  reference_answer: When all others are home, the last one is home as well.
  difficulty: 1
- key: swap-it-home-apply-1
  concept: swap-it-home
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The tickets are 2, 1, 4, 3, 5. How many swaps does it take to bring each one home?
  answer: 2
  tolerance: 0
  unit: swaps
  reference_answer: Swap 2 and 1, then 4 and 3. Each of these swaps brings two tickets home. The 5 is there already.
  difficulty: 2
- key: sign-as-a-mark-recall-1
  concept: sign-as-a-mark
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The numbers in a list lie between 1 and n, and a minus is used as a mark. What does a minus at the place
    of the number 5 tell you?
  typed: true
  text: The number {{5}} has come {{before}}.
  decoys:
  - '4'
  - never
  accept:
  - []
  - - Before
    - already
    - earlier
  reference_answer: The mark is about the number that owns the place, and not about the value that stands there.
  difficulty: 1
- key: sign-as-a-mark-recall-2
  concept: sign-as-a-mark
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why does the code read each number with `abs`?
  typed: true
  text: The value may already carry a {{minus}}. `abs` takes it away, and you get the {{old}} number back.
  decoys:
  - zero
  - next
  accept:
  - - Minus
    - mark
    - minus sign
    - '-'
    - sign
  - - Old
    - original
    - first
    - real
    - right
  reference_answer: The size of the number is still there. Only its sign is used as a note.
  difficulty: 1
- key: sign-as-a-mark-apply-1
  concept: sign-as-a-mark
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The list is 3, 1, 5, 3, 2. For each number, a minus is put at its place, and it stays there if the number
    comes again. At the end, one value has no minus. Which number is missing in the list?
  answer: 4
  tolerance: 0
  reference_answer: The fourth value has no minus, because no 4 has come. Its place tells you which number is missing.
  difficulty: 2
- key: sign-as-a-mark-connect-1
  concept: sign-as-a-mark
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You look for a number that comes twice. The numbers lie between 1 and n. The caller needs the list in
    its old order afterwards, and there is no memory for a second list. What do you do?
  options:
  - text: Mark with signs, and take all signs off at the end
    correct: true
  - text: Swap each number home, and look for the one at a wrong place
    note: This finds the number, but the old order is lost.
  - text: Put each number into a set as you go
    note: The list stays as it is, but the set can grow as large as the list.
  reference_answer: Both tricks save memory. Only the signs can be taken back.
  difficulty: 3
- key: swap-it-home-do-1
  concept: swap-it-home
  kind: check
  dimension: application
  format: blanks
  prompt: The tickets 2, 4, 1, 3 hang at the places 0 to 3. Bring them home with swaps, and begin at place 0. Complete
    the notes.
  text: |-
    Ticket 2 belongs at place {{1}}. Swap it with the ticket there.
    Now place 0 holds ticket {{4}}.
    This one belongs at place {{3}}. Swap again, and go on like this.
  decoys:
  - '2'
  - '0'
  replies:
  - piece: '2'
    gap: 1
    note: This is the number on the ticket. Places count from 0.
  - piece: '2'
    gap: 2
    note: Ticket 2 has just gone home. Which ticket hung there before?
  - piece: '4'
    gap: 3
    note: This is the number on the ticket. Its place is one less.
  - piece: '1'
    gap: 2
    note: Ticket 1 hangs at place 2. You have swapped with place 1.
  reference_answer: After the two swaps, the list is 3, 2, 1, 4. One more swap brings 3 and 1 home.
  difficulty: 2
- key: swap-it-home-do-2
  concept: swap-it-home
  kind: check
  dimension: application
  format: order
  prompt: Each number from 1 to n comes once. `hang([2, 3, 4, 1])` returns `[1, 2, 3, 4]`. Put the lines in order.
    Two lines are left over.
  code: true
  items:
  - 'def hang(tickets):'
  - '    for i in range(len(tickets)):'
  - '        while tickets[i] != i + 1:'
  - '            home = tickets[i] - 1'
  - '            tickets[i], tickets[home] = tickets[home], tickets[i]'
  - '    return tickets'
  decoys:
  - '        if tickets[i] != i + 1:'
  - '            home = tickets[i]'
  replies:
  - piece: '        if tickets[i] != i + 1:'
    note: After one swap, a new ticket hangs here, and it may be wrong too. For `[2, 3, 4, 1]` this returns `[3,
      2, 1, 4]`.
  - piece: '            home = tickets[i]'
    note: Places count from 0, so this is one too far. For `[2, 3, 4, 1]` it stops with an `IndexError`.
  reference_answer: Stay at a place until its own ticket hangs there. Only then go on.
  difficulty: 2
- key: swap-it-home-do-3
  concept: swap-it-home
  kind: check
  dimension: application
  format: fix
  prompt: One number may come twice, so another one is missing. `missing([2, 1])` returns `[]`, and that is right.
    But for 2, 3, 1, 3 the code never ends. It should return 4. Find the line and repair it.
  code: true
  lines:
  - 'def missing(t):'
  - '    i = 0'
  - '    while i < len(t):'
  - '        home = t[i] - 1'
  - '        if home == i: i += 1'
  - '        else: t[i], t[home] = t[home], t[i]'
  - '    return [n + 1 for n in range(len(t)) if t[n] != n + 1]'
  wrong: 4
  fix: '        if t[home] == t[i]: i += 1'
  decoys:
  - '        if home != i: i += 1'
  - '        if t[home] >= t[i]: i += 1'
  replies:
  - piece: '        if home != i: i += 1'
    note: This goes on when the ticket is *not* at home. For `[2, 3, 1, 3]` it returns `[1, 2, 3, 4]`.
  - piece: '        if t[home] >= t[i]: i += 1'
    note: Larger is not the same as right. For `[2, 3, 1, 3]` it returns `[1, 2, 4]`.
  reference_answer: Two equal tickets change places for ever. Ask instead whether the right number already hangs
    at the home place.
  difficulty: 2
- key: swap-it-home-solve-4
  concept: swap-it-home
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 100 runners have the numbers 1 to 100. In the list, one number comes twice, and one is missing. The list
    also shows the order at the finish, and it is needed later. How do you find the missing number?
  options:
  - text: Put the numbers into a set, and see which one is not there
    correct: true
  - text: Swap each number home, and look for the place with a wrong number
    note: This finds it, but the order at the finish is gone.
  - text: Sort the list, and look for the gap
    note: Sorting in the list destroys the order too.
  reference_answer: 'The contract says: do not change the list. 100 numbers in a set cost very little.'
  difficulty: 2
- key: swap-it-home-solve-5
  concept: swap-it-home
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: In which lists can you swap each item to its own home place?
  groups:
    'Yes':
    - The numbers 1 to n, each of them once
    - The numbers 0 to n - 1, in any order
    'No':
    - Prices between 1 and 1,000,000
    - The names of n guests
  replies:
  - piece: The numbers 1 to n, each of them once
    note: The home of a number is the place one before it.
  - piece: The numbers 0 to n - 1, in any order
    note: Here the home is the number itself, without minus 1.
  - piece: Prices between 1 and 1,000,000
    note: A short list has no place for the price 900,000.
  - piece: The names of n guests
    note: A name does not say at which place it belongs.
  reference_answer: The item itself must name a place that exists. Otherwise you need a sort.
  difficulty: 3
- key: swap-it-home-solve-6
  concept: swap-it-home
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: The 12 volumes of a lexicon stand on a shelf in a wrong order. In one step, you swap two volumes. How
    many swaps are enough, however bad the order is?
  answer: 11
  tolerance: 0
  unit: swaps
  reference_answer: Each swap can bring one volume to its own place. When 11 are right, the last one is right as
    well.
  difficulty: 3
- key: sign-as-a-mark-do-1
  concept: sign-as-a-mark
  kind: check
  dimension: application
  format: blanks
  prompt: Mark with signs in the list 2, 4, 1, 4. Its places are 0 to 3, and each number marks the place one before
    it. Complete the notes.
  text: |-
    2 comes: at place 1, the 4 turns into {{-4}}.
    This -4 is read next. It stands for 4, so place {{3}} gets a minus.
    1 comes: at place 0, the 2 turns into {{-2}}.
    The last value is read. The place it marks has a minus, so {{4}} comes twice.
  decoys:
  - '-1'
  - '2'
  replies:
  - piece: '-1'
    gap: 3
    note: This puts the mark where the 1 *stands*. It belongs at the place of the number 1, at the very front.
  - piece: '4'
    gap: 2
    note: Places count from 0. The number 4 marks place 3.
  - piece: '2'
    gap: 4
    note: The last value was a 4. Which number does it stand for, without its sign?
  - piece: '3'
    gap: 4
    note: 3 is the place. Which number does this place belong to?
  reference_answer: The list ends as -2, -4, 1, -4. The third value has no minus, because no 3 has come.
  difficulty: 2
- key: sign-as-a-mark-do-2
  concept: sign-as-a-mark
  kind: check
  dimension: application
  format: fix
  prompt: The numbers lie between 1 and the length of the list. `twice([2, 3, 1, 3])` must return `3`, but it returns
    `1`. Find the line and repair it.
  code: true
  lines:
  - 'def twice(numbers):'
  - '    for number in numbers:'
  - '        place = number - 1'
  - '        if numbers[place] < 0:'
  - '            return abs(number)'
  - '        numbers[place] = -numbers[place]'
  - '    return None'
  wrong: 2
  fix: '        place = abs(number) - 1'
  decoys:
  - '        place = abs(number)'
  - '        place = -number - 1'
  replies:
  - piece: '        place = abs(number)'
    note: The number 4 has no place 4 in a list of four. For 2, 4, 1, 4 this stops with an `IndexError`.
  - piece: '        place = -number - 1'
    note: Most numbers have no minus, and then this counts from the end. For `[1, 2, 3]` it returns `2`.
  reference_answer: Once a value carries a mark, `number - 1` leads to a wrong place. Python counts it from the
    end, without any error.
  difficulty: 2
- key: sign-as-a-mark-do-3
  concept: sign-as-a-mark
  kind: check
  dimension: application
  format: choice
  prompt: Now the numbers go from 0 to n - 1. Ben marks with a minus, at the place with the same number. For 1,
    2, 0, 2 he does not find the repeat. Why?
  options:
  - text: At place 2 stands a 0, and it cannot carry a minus
    correct: true
  - text: The number 0 has no place in the list
    note: 'It has one: place 0, at the very front.'
  - text: The 2 comes too late, at the end of the list
    note: Each number is read, the last one as well. Look at the value that should carry the mark.
  reference_answer: -0 is the same as 0. So the mark for the number 2 gets lost.
  difficulty: 2
- key: sign-as-a-mark-solve-4
  concept: sign-as-a-mark
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: '`not_there([2, 3, 1, 3])` returns `[4]`, the numbers between 1 and n that do not come. Put the lines
    in order. Two lines are left over.'
  code: true
  items:
  - 'def not_there(numbers):'
  - '    for number in numbers:'
  - '        place = abs(number) - 1'
  - '        numbers[place] = -abs(numbers[place])'
  - '    return [i + 1 for i, x in enumerate(numbers) if x > 0]'
  decoys:
  - '        numbers[place] = -numbers[place]'
  - '    return [i for i, x in enumerate(numbers) if x > 0]'
  replies:
  - piece: '        numbers[place] = -numbers[place]'
    note: If a number comes twice, the second time takes the mark off again. For `[2, 3, 1, 3]` this returns `[3,
      4]`.
  - piece: '    return [i for i, x in enumerate(numbers) if x > 0]'
    note: These are places. The number is one more. For `[2, 3, 1, 3]` this returns `[3]`.
  reference_answer: A value without a minus stands at the place of a number that never came.
  difficulty: 2
- key: sign-as-a-mark-solve-5
  concept: sign-as-a-mark
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: The question is which numbers have come. Do you mark with signs, or use a set?
  groups:
    Signs in the list:
    - Numbers from 1 to n, and hardly any free memory
    - You may change the list, if you repair it
    A set:
    - Some numbers are below 0 from the start
    - Other code reads the list at the same time
  replies:
  - piece: Numbers from 1 to n, and hardly any free memory
    note: Each number has a place, and the list holds the marks itself.
  - piece: You may change the list, if you repair it
    note: '`abs` takes all marks off at the end.'
  - piece: Some numbers are below 0 from the start
    note: Then a minus could be a mark or a real value.
  - piece: Other code reads the list at the same time
    note: It would see your marks and take them for real values.
  reference_answer: The signs save memory, but they borrow the list. Ask if you may.
  difficulty: 3
- key: sign-as-a-mark-solve-6
  concept: sign-as-a-mark
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You check 30 numbered lockers in a mixed order. You have no paper with you. How do you know at the end
    which ones you have not checked?
  options:
  - text: Turn the name plate of each checked locker round
    correct: true
  - text: Count the lockers that you have checked
    note: 29 tells you that one is missing, but not which one.
  - text: Remember which locker you checked last, and go on from there
    note: In a mixed order, it says nothing about the others.
  reference_answer: The lockers hold the marks themselves. Turn the plates back when you are done.
  difficulty: 3
---

## Each ticket to its own hook {#swap-it-home}
<!-- locator: Idea 1 -->
<!-- concept: swap-it-home -->
<!-- level: beginner -->

Four hooks in a cloakroom have the numbers 1 to 4. The coats there have the tickets 3, 1, 4, 2. Sam wants each coat on its own hook, but no hook is free.

Sam looks at the first hook. Ticket 3 belongs on hook 3, so Sam **swaps** the two coats: 4, 1, 3, 2. Now ticket 4 hangs first. Swap it home: 2, 1, 3, 4. Then ticket 2: 1, 2, 3, 4. Done!

Each swap brings at least one ticket **home**, and it stays there. So 4 tickets need at most 3 swaps.

In a Python list, places count from 0. So ticket 3 belongs at place 2, always **one less**.

This works only if the numbers are exactly the hook numbers. And it changes the list, so ask first if you may.

<!-- level: intermediate -->

The tickets 3, 1, 4, 2 hang on four hooks. Bring each to its own place, without a second list:

```python
def hang(hooks):
    i = 0
    while i < len(hooks):
        home = hooks[i] - 1
        there = hooks[home]
        if there == hooks[i]:
            i += 1
        else:
            hooks[home] = hooks[i]
            hooks[i] = there
    return hooks
```

Places count from 0, so ticket 3 belongs at place 2. Swap it with whatever hangs there: 4, 1, 3, 2. Then look at the **same** place again, because a new ticket hangs there now. Go on only if the right number is already at the home place.

**If the numbers are also the names of the places, swap each one home.** Each swap brings at least one ticket home for good. So n tickets need at most n - 1 swaps.

It is a cloakroom with numbered hooks. It works only if the numbers fit the hooks, and it changes the list.

<!-- level: advanced -->

A loop inside a loop, or a loop that does not always move on: is this still O(n)? Count the swaps. Each brings one ticket home for good, so there are fewer than n. Each other round moves `i` on. So there are fewer than 2n rounds, and no extra memory that grows.

**Why not just sort?** Sorting takes about n log n steps and works for all numbers. This takes n steps, because the numbers promise more: each one *is* a place.

**One comes twice.** For 2, 3, 1, 3 the result is 1, 2, 3, 3. The place with the wrong ticket shows that 4 is missing.

**A trap in Python:** `t[i], t[t[i] - 1] = t[t[i] - 1], t[i]` looks right. But `t[i]` changes first, and then it is used to find the second place. Store `home` before you swap.


## The list is its own notebook {#sign-as-a-mark}
<!-- locator: Idea 2 -->
<!-- concept: sign-as-a-mark -->
<!-- level: beginner -->

Four numbers, each between 1 and 4: 2, 3, 1, 3. Does one come twice? A set would tell, but there is no memory for one.

So Sam uses the **signs** in the list as marks. For each number, Sam goes to its place and puts a **minus** there. In words: "This number has come."

- 2 comes: the second value gets a minus: 2, -3, 1, 3.
- 3 comes: the third value gets one: 2, -3, -1, 3.
- 1 comes: the first value gets one: -2, -3, -1, 3.
- 3 comes again. Its place already has a minus. So 3 came **before**!

A value may already carry a minus when Sam reads it. `abs` takes it off and gives the **old** number.

It is like a chair that you turn round to show that it is taken. Somebody must turn it back afterwards.

<!-- level: intermediate -->

The numbers 2, 3, 1, 3 all lie between 1 and 4. Does one come twice? No extra memory for a set is allowed.

```python
def comes_twice(numbers):
    for number in numbers:
        place = abs(number) - 1
        if numbers[place] < 0:
            return abs(number)
        numbers[place] *= -1
    return None
```

**Each number names a place, and a minus at this place means "this number has come".** The list goes from 2, 3, 1, 3 to 2, -3, 1, 3, then 2, -3, -1, 3, then -2, -3, -1, 3. The last 3 finds a minus at its place, so 3 came before.

`abs` is needed because a value may already carry a mark for another number. Without its minus, it is the old value.

It is like chairs that you turn round to show that they are taken. Somebody must turn them back afterwards.

<!-- level: advanced -->

**Clean up.** The code above returns in the middle and leaves the list full of minus signs. If the caller needs it, set each value back with `abs` before you return.

**What the trick needs:**

- All numbers lie between 1 and n, so that each one names a place.
- No value is 0, because 0 cannot carry a minus. If the numbers go from 0 to n - 1, mark in another way.
- You may change the list, and nobody else reads it at the same time.

**Compare:** a set takes one look for each number too, but up to n places of memory. Swapping home needs no memory either, but it loses the order. Signs keep the order.

In a round, ask first: "May I change the input?" If not, use a set and say what it costs.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Cycle sort](https://en.wikipedia.org/wiki/Cycle_sort), on Wikipedia: a way to sort that brings items straight to their places.
- [In-place algorithm](https://en.wikipedia.org/wiki/In-place_algorithm), on Wikipedia: code that works inside its input and needs hardly any extra memory.
- The lessons "On the guest list" and "Inspect and keep" in [Code Patterns](/pathways/code-patterns): finding repeats with a set, and changing a list while you read it.
