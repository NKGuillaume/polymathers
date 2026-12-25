---
slug: decisions-and-loops
title: Decisions and repetition
objectives:
- Say which branch of a chain runs, and why order matters
- Trace a loop and count how many times it runs
concepts:
- conditionals
- loops
exercises:
- key: conditionals-recall-1
  concept: conditionals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In an `if`, `elif`, `else` chain, how many branches run?
  options:
  - text: Exactly one
    correct: true
  - text: Every branch whose condition is true
    note: That describes separate `if` statements. A chain stops at the first match.
  - text: One or none
    note: That is right for a chain with no `else`. Here the `else` catches whatever is left.
  reference_answer: Conditions are tested in order, the first true branch runs, and `else` covers the rest.
  difficulty: 1
- key: conditionals-recall-2
  concept: conditionals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is `a and b` true?
  options:
  - text: When both are true
    correct: true
  - text: When at least one is true
    note: That is `or`.
  - text: When exactly one is true
    note: That is "exclusive or", which `and` is not.
  reference_answer: '`and` needs both sides to be true.'
  difficulty: 1
- key: conditionals-apply-1
  concept: conditionals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    t = 35
    if t > 20:
        print("warm")
    elif t > 30:
        print("hot")
    else:
        print("cold")
    ```
  options:
  - text: warm
    correct: true
  - text: hot
    note: 35 is above 30, but the first condition was already true, so the chain stopped there.
  - text: warm then hot
    note: Only one branch of a chain can run.
  reference_answer: '`t > 20` is tested first and is true, so "warm" prints and the rest is skipped.'
  difficulty: 2
- key: conditionals-apply-2
  concept: conditionals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    x = 12
    n = 0
    if x > 10:
        n = n + 1
    if x > 5:
        n = n + 10
    elif x > 11:
        n = n + 100
    print(n)
    ```
  answer: 11
  tolerance: 0
  reference_answer: The two `if` statements are separate. The first adds 1. The second is true and adds 10, so its
    `elif` is skipped. The total is 11.
  difficulty: 3
- key: loops-recall-1
  concept: loops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which numbers does `range(4)` produce?
  options:
  - text: 0, 1, 2, 3
    correct: true
  - text: 1, 2, 3, 4
    note: '`range` starts at 0 unless you say otherwise.'
  - text: 0, 1, 2, 3, 4
    note: It stops before the number you give.
  reference_answer: '`range(4)` gives four numbers, starting at 0 and stopping before 4.'
  difficulty: 1
- key: loops-recall-2
  concept: loops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must happen inside a `while` loop for it to end?
  options:
  - text: Something must make its condition false
    correct: true
  - text: A counter must reach zero
    note: A counter is one way, but any change that makes the condition false will do.
  - text: The program must reach `else`
    note: A `while` loop needs no `else`. It ends when its condition is false.
  reference_answer: The condition is checked before each pass, so the body has to change something it depends on.
  difficulty: 1
- key: loops-apply-1
  concept: loops
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    total = 0
    for n in range(1, 6):
        if n % 2 == 1:
            total = total + n
    print(total)
    ```
  answer: 9
  tolerance: 0
  reference_answer: 'The loop visits 1, 2, 3, 4, 5 and adds the odd ones: 1 + 3 + 5 = 9.'
  difficulty: 2
- key: loops-apply-2
  concept: loops
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    How many times does this loop's body run?

    ```python
    n = 20
    passes = 0
    while n > 1:
        n = n // 2
        passes = passes + 1
    print(passes)
    ```
  answer: 4
  tolerance: 0
  reference_answer: '`n` goes 20, 10, 5, 2, 1. That is four halvings before `n > 1` is false.'
  difficulty: 3
- key: loops-connect-1
  concept: loops
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: |-
    This should count the marks of at least 50, but it always prints 1 or 0. What is wrong?

    ```python
    def passes(marks):
        for m in marks:
            count = 0
            if m >= 50:
                count = count + 1
        return count
    ```
  options:
  - text: '`count = 0` is inside the loop'
    correct: true
  - text: '`return` is inside the loop'
    note: The `return` is level with `for`, so it runs after the loop has finished.
  - text: '`>=` should be `>`'
    note: A mark of 50 should count, so `>=` is right.
  reference_answer: The accumulator is reset on every pass, so only the last mark counts. Move `count = 0` above
    the loop.
  difficulty: 3
- key: conditionals-do-1
  concept: conditionals
  kind: check
  dimension: application
  format: order
  prompt: Build a grade checker. Each score must get the highest grade it has earned.
  code: true
  items:
  - 'if score >= 90:'
  - '    grade = "A"'
  - 'elif score >= 70:'
  - '    grade = "B"'
  - 'else:'
  - '    grade = "C"'
  reference_answer: Python takes the first true branch, so the hardest test has to come first. Otherwise 95 would
    stop at "B".
  difficulty: 2
- key: conditionals-do-2
  concept: conditionals
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that exactly one ticket is printed.
  code: true
  text: |-
    {{if}} age >= 18:
        print("Adult")
    {{else}}:
        print("Child")
  decoys:
  - while
  - for
  - elif
  reference_answer: '`else` catches everything the `if` let through, so one branch always runs and never both.'
  difficulty: 2
- key: conditionals-solve-3
  concept: conditionals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A score of 95 prints "Pass" instead of "Distinction". Find the line that has to change.
  code: true
  lines:
  - 'if score >= 50:'
  - '    print("Pass")'
  - 'elif score >= 90:'
  - '    print("Distinction")'
  wrong: 0
  fix: 'if 50 <= score < 90:'
  decoys:
  - 'if score <= 50:'
  - 'if score >= 95:'
  reference_answer: 95 is at least 50, so the first branch took it and the second was never asked. Limiting the
    first branch to scores below 90 lets 95 through.
  difficulty: 2
- key: loops-do-1
  concept: loops
  kind: check
  dimension: application
  format: sort
  prompt: Which kind of loop fits each job?
  groups:
    for:
    - Crack each egg in the box
    - Print every name in a list
    while:
    - Heat the soup until it is hot
    - Ask again until the password is right
  reference_answer: Use `for` when the items tell you when to stop. Use `while` when only a condition can.
  difficulty: 2
- key: loops-do-2
  concept: loops
  kind: check
  dimension: application
  format: fix
  prompt: This loop never ends. Find the line to fix.
  code: true
  lines:
  - count = 3
  - 'while count > 0:'
  - '    print(count)'
  - '    count = count + 1'
  wrong: 3
  fix: '    count = count - 1'
  decoys:
  - '    count = 3'
  - '    print(count - 1)'
  reference_answer: The loop stops when `count` reaches 0, so each turn has to bring it closer. Adding moves it
    away.
  difficulty: 2
- key: loops-solve-3
  concept: loops
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Fill the gaps so that this prints 12, the sum of the list.
  code: true
  text: |-
    total = {{0}}
    for n in [2, 4, 6]:
        total = {{total + n}}
    print(total)
  decoys:
  - n
  - '12'
  - total + 1
  reference_answer: 'Start from nothing, then add each item to the running total: 2, 6, 12.'
  difficulty: 2
- key: conditionals-distinguish-1
  concept: conditionals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which jobs need one `if`, `elif`, `else` chain, and which need separate `if` statements?
  groups:
    One chain:
    - Give a parcel exactly one size label
    - Pick one greeting for the hour of the day
    Separate ifs:
    - Add each extra that a buyer ticked
    - List every rule that a new password breaks
  replies:
  - piece: Give a parcel exactly one size label
    note: With separate `if` statements one parcel could get two labels.
  - piece: Pick one greeting for the hour of the day
    note: Only one greeting is wanted, so the first true test has to end the search.
  - piece: Add each extra that a buyer ticked
    note: A chain stops at the first true test, so a second extra would be left out.
  - piece: List every rule that a new password breaks
    note: A password can break several rules. A chain would report only the first.
  reference_answer: Ask whether two answers can apply at once. If only one may apply, use a chain. If each one is
    decided on its own, use separate `if` statements.
  difficulty: 3
- key: conditionals-transfer-1
  concept: conditionals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A greenhouse should leave its vents alone only when the temperature is above 15 and below 30. At 40 it
    must act. Find the wrong line and fix it.
  code: true
  lines:
  - temp = 40
  - 'if temp > 15 or temp < 30:'
  - '    print("leave")'
  - 'else:'
  - '    print("act")'
  wrong: 1
  fix: 'if temp > 15 and temp < 30:'
  decoys:
  - 'if temp > 15 or 30:'
  - 'if temp < 15 and temp > 30:'
  - 'if temp > 15 or temp <= 30:'
  replies:
  - piece: 'if temp > 15 or 30:'
    note: This reads as `(temp > 15) or (30)`, and 30 counts as true, so the test always passes.
  - piece: 'if temp < 15 and temp > 30:'
    note: No number is both below 15 and above 30, so the vents would act even at 20.
  - piece: 'if temp > 15 or temp <= 30:'
    note: Every number is above 15 or at most 30, so the test still always passes.
  reference_answer: Both limits have to hold at the same time, so they are joined with `and`. With `or`, every number
    passes at least one of the two tests.
  difficulty: 3
- key: loops-distinguish-1
  concept: loops
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Which job calls for a `while` loop and not a `for` loop?
  options:
  - text: Count the vowels in a typed word
    note: The word gives the letters to go through, so a `for` loop fits.
  - text: Add up the rainfall of 30 days
    note: The count of days is known before the loop starts.
  - text: Halve a number until it is below 1
    correct: true
  - text: Print the squares of 1 up to 10
    note: '`range(1, 11)` gives exactly these ten numbers.'
  reference_answer: A `for` loop fits when the things to go through, or their count, are known at the start. Halving
    until a limit is reached goes on for as long as the condition says.
  difficulty: 3
- key: loops-transfer-1
  concept: loops
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: |-
    A lab starts with 3 cells, and their number doubles every hour. What does this print?

    ```python
    cells = 3
    hours = 0
    while cells < 1000:
        cells = cells * 2
        hours = hours + 1
    print(hours)
    ```
  answer: 9
  tolerance: 0
  unit: hours
  reference_answer: The counts are 6, 12, 24, 48, 96, 192, 384, 768 and 1536. The test fails after the ninth pass.
  difficulty: 3
---

## Choosing what runs {#conditionals}
<!-- locator: Idea 1 -->
<!-- concept: conditionals -->
<!-- level: beginner -->

A program meets a fork in the road and asks a yes or no question.

```python
if age >= 18:
    print("Adult ticket")
else:
    print("Child ticket")
```

If the answer is yes, it takes the first road. If not, the `else` road. It never takes both.

With more roads, use `elif` ("else, if"). Python asks the questions from top to bottom and takes the first yes. It does not look at the rest, even if they are also true.

<!-- level: intermediate -->

A condition is any expression that gives `True` or `False`. In a chain, conditions are tested in order, and only the first true branch runs:

```python
if mark >= 50:
    grade = "pass"
elif mark >= 80:
    grade = "distinction"
```

This has a bug: a mark of 90 satisfies the first test, so nobody ever gets a distinction. Put the narrowest condition first.

Separate `if` statements behave differently. Each is tested on its own, so several can run.

Combine conditions with `and` (both), `or` (at least one) and `not`. Write each comparison in full: `x == 1 or x == 2`.

<!-- level: advanced -->

`x == 1 or 2` is a classic trap. It reads as `(x == 1) or (2)`, and any non-zero number counts as true, so the condition is always true.

`and` and `or` also **short-circuit**: Python stops as soon as the answer is settled. That makes this safe even for an empty list:

```python
if items and items[0] > 10:
```

If `items` is empty, the second part is never evaluated.

To negate a compound condition, use De Morgan's laws: `not (a and b)` equals `(not a) or (not b)`. When conditions nest deeply, return early from the unusual cases, so that the main path stays flat and readable.


## Doing it again {#loops}
<!-- locator: Idea 2 -->
<!-- concept: loops -->
<!-- level: beginner -->

A loop is a repeated instruction. "For each egg in the box, crack it" is a `for` loop: you know when it ends, because the box runs out.

"While the soup is cold, keep heating" is a `while` loop. You do not know how many times, only when to stop.

```python
for n in [2, 4, 6]:
    print(n)
```

This runs three times. `n` is 2, then 4, then 6.

With a `while` loop, something inside must move you towards the end. If the soup never warms, you never stop.

<!-- level: intermediate -->

Use `for` when you have a collection or a count, and `while` when you are waiting for a condition.

`range(5)` gives 0, 1, 2, 3, 4: five numbers, starting at 0 and stopping before 5. `range(2, 5)` gives 2, 3, 4.

The most useful pattern is the **accumulator**. Start with a neutral value and update it on each pass:

```python
total = 0
for n in range(1, 5):
    total = total + n
print(total)      # 1 + 2 + 3 + 4 = 10
```

When a loop puzzles you, make a table with one row per pass and one column per variable. It is slow, and it always works.

Being one pass out is the commonest mistake. Check the first and last values.

<!-- level: advanced -->

To be sure that a loop is right, find an **invariant**: a statement that is true before the loop and stays true after each pass. For the sum above it is "`total` is the sum of all the numbers seen so far". When the loop ends, every number has been seen, so `total` is the full sum. That is a proof, not a test.

To show that a `while` loop ends, find a whole number that shrinks on every pass and cannot go below zero. For many loops it is the distance left to go. For some simple loops nobody knows whether one exists: the Collatz loop (halve if even, otherwise triple and add one) has ended for every start ever tried, without a proof that it always will.

Never add or remove items from a list while looping over it. The positions shift, and items are skipped.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 5 and 7](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: conditionals and iteration.
- [Python tutorial: more control flow tools](https://docs.python.org/3/tutorial/controlflow.html): `if`, `for` and `range`.
