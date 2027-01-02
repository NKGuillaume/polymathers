---
slug: hcw-recursion-or-loop
title: Recursion or a loop
objectives:
- Work out how much stack a recursion needs
- Decide when a loop is the safer choice
concepts:
- hcw-recursion-loop
exercises:
- key: how-deep-does-it-get
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: steps
  code:
  - 'def sum(n):'
  - '    if n == 0:'
  - '        return 0'
  - '    return n + sum(n - 1)'
  solved:
  - How many calls are unfinished at the same moment? Each of them has a frame.
  - 'Calls side by side: one ends before the next begins. Calls inside each other: all of them wait.'
  - 'Smaller case: 3 levels deep, 100 bytes each: 300 bytes at the deepest point.'
  parts:
  - kind: number
    ask: You call `sum(3)`. How many frames are on the stack at the deepest point?
    right: 4
    slips:
    - t: 3
      note: Count `sum(0)` as well.
    - t: 1
      note: '`sum(3)` is still waiting for `sum(2)`.'
    reply: sum(3), sum(2), sum(1) and sum(0).
  - kind: number
    ask: You call `sum(999)`. How many bytes is that?
    right: 50000
    slips:
    - t: 50
      note: That’s one frame.
    - t: 49950
      note: Count the call with 0 as well.
    reply: 1,000 frames × 50.
  - kind: choice
    ask: You write it as a loop instead. How many frames does the loop need for 999 numbers?
    right:
    - One, used again each time
    wrong:
    - t: 1,000, one for each number
      note: A new frame needs a new call. A loop calls nobody.
    - t: None, since a loop isn’t a function
      note: The function that contains the loop has a frame.
    reply: The sum and the counter are simply overwritten.
  prompt: '`sum(n)` calls `sum(n - 1)` and then adds n. At 0 it stops. One frame takes 50 bytes.'
  reference_answer: 'Recursion: one frame for each level. Loop: one frame for all.'
  difficulty: 2
- key: how-deep-does-it-get-2
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: steps
  code:
  - 'def walk(k):'
  - '    if k > 1:'
  - '        walk(k - 1)'
  - '    print(k)'
  solved:
  - How many calls are unfinished at the same moment? Each of them has a frame.
  - 'Calls side by side: one ends before the next begins. Calls inside each other: all of them wait.'
  - 'Smaller case: 3 levels deep, 100 bytes each: 300 bytes at the deepest point.'
  parts:
  - kind: number
    ask: You call `walk(4)`. How many frames are on the stack at the deepest point?
    right: 4
    slips:
    - t: 5
      note: '`walk(1)` is the last one. It doesn’t call `walk(0)`.'
    - t: 1
      note: '`walk(4)` is still waiting for `walk(3)`.'
    reply: walk(4), walk(3), walk(2) and walk(1).
  - kind: number
    ask: You call `walk(500)`. How many bytes is that?
    right: 40000
    slips:
    - t: 80
      note: That’s one frame.
    reply: 500 frames × 80.
  - kind: choice
    ask: You write it as a loop instead. How many frames does the loop need for 500 numbers?
    right:
    - One, used again each time
    wrong:
    - t: 500, one for each number
      note: A new frame needs a new call. A loop calls nobody.
    - t: 250, since it’s half the work
      note: The number of rounds doesn’t matter.
    reply: The counter is simply overwritten.
  prompt: '`walk(k)` calls `walk(k - 1)` and then prints k. At 1 it stops. One frame takes 80 bytes.'
  reference_answer: 'Recursion: one frame for each level. Loop: one frame for all.'
  difficulty: 2
  case_of: how-deep-does-it-get
- key: deep-or-wide
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: sort
  groups:
    Gets through:
    - Folders in folders, 12 deep, 90,000 files
    - Halving a list of a million until 1 is left
    Stack overflow:
    - One call inside the other for each line of a 50,000-line file
    - Counting down from 20,000, one call each
  replies:
  - piece: Folders in folders, 12 deep, 90,000 files
    note: Many calls, but never more than about 12 at once.
  - piece: Halving a list of a million until 1 is left
    note: Halve a million 20 times, and you’re at 1.
  prompt: The stack has room for about 1,000 levels. Will a recursion get through?
  reference_answer: Only the depth counts. 90,000 calls are fine if they end before the next one begins.
  difficulty: 2
- key: deep-or-wide-2
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: sort
  groups:
    Gets through:
    - A family tree over 15 generations
    - Replies to replies, at most 40 deep
    Stack overflow:
    - A chain of 30,000 cells, one call each
    - A game that calls `playRound()` from inside `playRound()` all day
  replies:
  - piece: A family tree over 15 generations
    note: Thousands of people perhaps, but only 15 levels.
  - piece: A game that calls `playRound()` from inside `playRound()` all day
    note: No round ever ends. Each waits for the one it started.
  prompt: The stack has room for about 1,000 levels. Will a recursion get through?
  reference_answer: Ask how many calls are waiting for another one at the same moment.
  difficulty: 2
  case_of: deep-or-wide
- key: the-chain-that-is-too-long
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: steps
  code:
  - 'def add(c):'
  - '    if c is None:'
  - '        return 0'
  - '    return c.value + add(c.next)'
  solved:
  - Does anything wait? A call that still has work to do keeps its frame.
  - Keep what you need in variables, and overwrite them each round.
  - 'Smaller case: the chain 5, 7. total = 0, then 5, then 12.'
  parts:
  - kind: line
    ask: Tap the line that keeps every frame waiting.
    right: 4
    miss: Which line still has work to do after its call comes back?
    reply: The addition has to wait until the whole rest of the chain is done.
  - kind: order
    ask: Put the loop together.
    right:
    - total = 0
    - 'while cell:'
    - '    total += cell.value'
    - '    cell = cell.next'
    slips:
    - t: '    cell = cell.next'
      before: '    total += cell.value'
      note: Then the first cell is skipped, and at the end you read a cell that isn’t there.
    reply: One frame. `total` and `cell` are overwritten in each round.
  - kind: choice
    ask: A friend suggests raising Python’s limit to 100,000 instead. What’s the catch?
    right:
    - The next longer chain breaks it again
    wrong:
    - t: Python then adds more slowly
      note: The limit only says when to stop.
    - t: There is none, since a limit is just a number
      note: It protects something real. Each level still needs memory.
    reply: And if the real stack is full, the program crashes without an error you could catch.
  prompt: This adds up a chain of cells. With 500 cells it works. With 50,000 cells, Python stops with a RecursionError.
  reference_answer: A chain is as deep as it is long, so a loop fits better.
  difficulty: 2
- key: the-chain-that-is-too-long-2
  concept: hcw-recursion-loop
  kind: check
  dimension: application
  format: steps
  code:
  - 'def cars(c):'
  - '    if c is None:'
  - '        return 0'
  - '    return 1 + cars(c.next)'
  solved:
  - Does anything wait? A call that still has work to do keeps its frame.
  - Keep what you need in variables, and overwrite them each round.
  - 'Smaller case: the chain 5, 7. total = 0, then 5, then 12.'
  parts:
  - kind: line
    ask: Tap the line that keeps every frame waiting.
    right: 4
    miss: Which line still has work to do after its call comes back?
    reply: The 1 can only be added when the whole rest of the train is counted.
  - kind: order
    ask: Put the loop together.
    right:
    - count = 0
    - 'while car:'
    - '    count += 1'
    - '    car = car.next'
    slips:
    - t: 'while car:'
      before: count = 0
      note: Then `count` doesn’t exist yet when the loop wants to add 1.
    reply: One frame. `count` and `car` are overwritten in each round.
  - kind: choice
    ask: A friend suggests raising Python’s limit to 100,000 instead. What’s the catch?
    right:
    - The next longer train breaks it again
    wrong:
    - t: Python then counts more slowly
      note: The limit only says when to stop.
    - t: There is none, since a limit is just a number
      note: It protects something real. Each level still needs memory.
    reply: And if the real stack is full, the program crashes without an error you could catch.
  prompt: This counts the cars of a train. With 200 cars it works. With 20,000 cars, Python stops with a RecursionError.
  reference_answer: A chain is as deep as it is long, so a loop fits better.
  difficulty: 2
  case_of: the-chain-that-is-too-long
- key: rec-recall-1
  concept: hcw-recursion-loop
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Depth counts, and not the number of calls.
  difficulty: 1
  text: A call that waits for another one keeps its {{frame}} on the stack. So a recursion needs as much room as
    it is {{deep}}. A loop needs {{one}} frame.
  decoys:
  - number
  - wide
  - 'no'
- key: rec-recall-2
  concept: hcw-recursion-loop
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A function calls itself 25 levels deep, and each frame takes 100 bytes. How many bytes are in use at the
    deepest point?
  reference_answer: 25 × 100.
  difficulty: 1
  answer: 2500
  tolerance: 0
  unit: bytes
- key: rec-apply-1
  concept: hcw-recursion-loop
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A stack has room for 1,000,000 bytes. One level of your recursion takes 200 bytes. How many levels fit?
  reference_answer: 1,000,000 ÷ 200.
  difficulty: 2
  answer: 5000
  tolerance: 0
  unit: levels
- key: rec-apply-2
  concept: hcw-recursion-loop
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should count down and stop. Instead it fills the stack. Find the wrong line and repair it.
  reference_answer: Each call has to come closer to the end.
  difficulty: 2
  code: true
  lines:
  - 'def down(n):'
  - '    if n == 0:'
  - '        return'
  - '    print(n)'
  - '    down(n)'
  wrong: 4
  fix: '    down(n - 1)'
  decoys:
  - '    down(n + 1)'
  - '    return down(n)'
  replies:
  - piece: '    down(n + 1)'
    note: It moves away from 0 and never gets there.
  - piece: '    return down(n)'
    note: Still the same n. It never changes.
- key: rec-distinguish-1
  concept: hcw-recursion-loop
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Program A calls `check()` 100,000 times in a loop. Program B has `check()` call itself, 100,000 levels
    deep. Both make the same number of calls. Which one fills the stack?
  reference_answer: A uses the same piece of stack 100,000 times. B stacks 100,000 frames on top of each other.
  difficulty: 3
  options:
  - text: Only B, whose calls all wait
    correct: true
  - text: Both, since they make as many calls
    note: In A, each call ends before the next one starts. What happens to its frame?
  - text: Only A, since a loop never ends
    note: It ends after 100,000 rounds.
- key: rec-transfer-1
  concept: hcw-recursion-loop
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You look up a word. Its entry says “see also” another word, so you leave a finger on the page and look
    that one up first. That one sends you further as well. When do you run out of fingers?
  reference_answer: Fingers are frames. Depth uses them up, and finishing a page frees one.
  difficulty: 3
  options:
  - text: When too many pages wait to be finished
    correct: true
  - text: When you’ve looked up too many words in all
    note: Pages you’re done with don’t need a finger.
  - text: When the words are too long
    note: The length of a word costs you no finger.
---

## Who is waiting? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-recursion-loop -->
<!-- short -->

<!-- figure: 1 -->

### Up and down
<!-- figure: 2 -->

### Nothing piles up
<!-- figure: 3 -->

<!-- task: how-deep-does-it-get -->

<!-- task: deep-or-wide -->

## Chains and trees {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-recursion-loop -->
<!-- short -->

### 90,000 files
<!-- figure: 4 -->

<!-- task: the-chain-that-is-too-long -->

### Tell a friend
Recursion is leaving a finger on the page while you look something else up. It works well, as long as you have enough fingers.

Next puzzle: when a call ends, its frame is gone. Where do you put something that has to **outlive** the call?

## What recursion costs {#full-1}
<!-- locator: Full text -->

A function that calls itself works like any other call: a new frame goes on the stack, with its own variables. The frame stays there until the call is finished.

```python
def sum(n):
    if n == 0:
        return 0
    return n + sum(n - 1)
```

`sum(3)` can add only when `sum(2)` has answered. So at the deepest point, four frames are waiting on top of each other. `sum(50000)` would need 50,001.

The stack has a fixed size, often 8 MB on Linux and 1 MB on Windows. Python stops earlier, at about 1,000 levels by default, with a `RecursionError`. In C, the program simply crashes.

A loop has a single frame, whatever the number of rounds.

## Which one to choose {#full-2}
<!-- locator: Full text -->

**Look at the depth.** Trees such as folders, comments or web pages are wide, but rarely deep. There, recursion is short and clear. A list or a chain is as deep as it is long, so take a loop.

**Beware of input from others.** Somebody can send you a file with 100,000 brackets inside each other. If your program goes one level deeper for each, a small file brings it down. Set a limit for the depth.

**If you need both,** keep your own list of things still to do, and work through it in a loop. That list lives on the heap, where there’s far more room.

Some languages reuse the frame if the call is the very last thing a function does. Python doesn’t, and most JavaScript engines don’t either.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [RecursionError](https://docs.python.org/3/library/exceptions.html#RecursionError) and the limit in the Python documentation.
- [Recursion](https://developer.mozilla.org/en-US/docs/Glossary/Recursion) on MDN, with short examples.
