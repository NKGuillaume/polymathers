---
slug: recursion
title: 'Recursion: a function that calls itself'
objectives:
- Identify the base case and the smaller problem
- Trace a recursive call down and back up
concepts:
- base-case
- call-stack
exercises:
- key: base-case-recall-1
  concept: base-case
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a base case?
  options:
  - text: An input answered without a further call
    correct: true
  - text: The first call the program makes
    note: The first call is usually the largest problem. The base case is the smallest.
  - text: The line where the function calls itself
    note: That is the recursive case.
  reference_answer: The base case is where the recursion stops.
  difficulty: 1
- key: base-case-recall-2
  concept: base-case
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must be true of every recursive call for the function to finish?
  options:
  - text: It is closer to the base case
    correct: true
  - text: It has fewer parameters
    note: The number of parameters stays the same. Their values must get closer to the base case.
  - text: It returns a number
    note: A recursive function may return a text or a list just as well. That does not make it stop.
  reference_answer: Each call has to make progress, or the base case is never reached.
  difficulty: 1
- key: base-case-apply-1
  concept: base-case
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    def total(n):
        if n == 0:
            return 0
        return n + total(n - 1)

    print(total(4))
    ```
  answer: 10
  tolerance: 0
  reference_answer: 4 + 3 + 2 + 1 + 0 = 10.
  difficulty: 2
- key: base-case-apply-2
  concept: base-case
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    For which call does this function never reach its base case?

    ```python
    def countdown(n):
        if n == 0:
            return "done"
        return countdown(n - 2)
    ```
  options:
  - text: '`countdown(7)`'
    correct: true
  - text: '`countdown(8)`'
    note: 8, 6, 4, 2, 0 reaches the base case.
  - text: '`countdown(0)`'
    note: 0 is the base case, so it returns at once.
  reference_answer: From 7 the values are 5, 3, 1, -1 and so on, which skip 0. Testing `n <= 0` would fix it.
  difficulty: 3
- key: call-stack-recall-1
  concept: call-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which call on the stack finishes first?
  options:
  - text: The most recent one
    correct: true
  - text: The oldest one
    note: The oldest is waiting for all the others, so it finishes last.
  - text: The one with the least work
    note: Order depends on who is waiting for whom, not on the amount of work.
  reference_answer: A stack is last in, first out.
  difficulty: 1
- key: call-stack-recall-2
  concept: call-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does each frame on the call stack hold?
  options:
  - text: The local names of one call
    correct: true
  - text: The whole program's variables
    note: Global names are kept separately. A frame belongs to one call.
  - text: The final answers of finished calls
    note: A finished call's frame is removed. Its answer goes to the caller.
  reference_answer: Each call has its own frame, which is why the same name can have a different value in every
    recursive call.
  difficulty: 1
- key: call-stack-apply-1
  concept: call-stack
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    def show(n):
        if n == 0:
            return
        show(n - 1)
        print(n)

    show(3)
    ```
  options:
  - text: 1 then 2 then 3
    correct: true
  - text: 3 then 2 then 1
    note: That would be right if `print` came before the recursive call.
  - text: '3'
    note: Every waiting call resumes and prints its own `n`.
  reference_answer: Each call waits for the smaller one before printing, so the smallest prints first.
  difficulty: 2
- key: call-stack-apply-2
  concept: call-stack
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What is the greatest number of `f` calls waiting or running at the same moment, including the first?

    ```python
    def f(n):
        if n <= 1:
            return 1
        return f(n - 1) + f(n - 2)

    f(4)
    ```
  answer: 4
  tolerance: 0
  reference_answer: 'The deepest chain is f(4), f(3), f(2), f(1): four frames. Other calls happen, but only after
    earlier ones have finished and left the stack.'
  difficulty: 3
- key: base-case-connect-1
  concept: base-case
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    def count(items):
        if items == []:
            return 0
        first = items[0]
        rest = count(items[1:])
        if first > 10:
            return rest + 1
        return rest

    print(count([4, 12, 30, 9, 11]))
    ```
  answer: 3
  tolerance: 0
  reference_answer: 'The base case is the empty list. Each call handles one item and trusts the call on the rest.
    It counts the items over 10: 12, 30 and 11.'
  difficulty: 3
- key: base-case-do-1
  concept: base-case
  kind: check
  dimension: application
  format: choice
  prompt: You are in a long queue and cannot see the front. You ask the person ahead, "What number are you?" They
    do not know, so they ask the person ahead of them, and so on. Who answers first?
  options:
  - text: The person at the front
    correct: true
  - text: The person just ahead of you
    note: They hear the question first, but they cannot answer yet. They have to wait for the person ahead of them.
  - text: You, by counting the heads
    note: You cannot see the front, so you cannot count. All you can do is ask and wait.
  - text: Nobody, the question goes on for ever
    note: It would, if everybody had to ask somebody else. The person at the front sees nobody ahead, and knows
      the answer without asking.
  reference_answer: 'The person at the front needs nobody else to answer: "I am number 1". In code this is the **base
    case**. The others then add one each, back along the queue.'
  difficulty: 2
- key: base-case-do-2
  concept: base-case
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Fold a sheet of paper, and each fold doubles the layers.

    ```python
    def layers(folds):
        if folds == 0:
            return 1
        return 2 * layers(folds - 1)
    ```

    You call `layers(3)`. The calls have gone down to 0. Finish the way back.
  code: true
  text: |-
    layers(0) = 1
    layers(1) = 2 * layers(0) = 2
    layers(2) = 2 * layers(1) = {{4}}
    layers(3) = 2 * layers(2) = {{8}}
  decoys:
  - '3'
  - '6'
  replies:
  - piece: '3'
    gap: 1
    note: That adds 1 to the answer below. The last line of the function doubles it.
  - piece: '6'
    gap: 2
    note: That uses a number from the brackets, 2 × 3, or adds 2. Double the answer that `layers(2)` gives back.
  - piece: '8'
    gap: 1
    note: 8 comes one step later. `layers(2)` doubles the answer of `layers(1)`, which is 2.
  reference_answer: 'Each call doubles the answer that comes back to it: 1, 2, 4, 8. The number in the brackets
    only says which question was asked.'
  difficulty: 2
- key: base-case-do-3
  concept: base-case
  kind: check
  dimension: application
  format: fix
  prompt: This function should count the letters of a word without `len`. `word[1:]` is the word without its first
    letter. But `letters("cat")` gives 4. Find the line to fix.
  code: true
  lines:
  - 'def letters(word):'
  - '    if word == "":'
  - '        return 1'
  - '    return 1 + letters(word[1:])'
  wrong: 2
  fix: '        return 0'
  decoys:
  - '        return 3'
  - '        return letters("")'
  replies:
  - piece: '        return 3'
    note: That is the answer for "cat", not for the empty word. Each of the three calls would add 1 to it and give
      6.
  - piece: '        return letters("")'
    note: Now the empty word asks about the empty word again. A base case has to answer without another call.
  reference_answer: 'The base case must be true by itself. In the queue the smallest answer was 1, but an empty
    word has 0 letters. Then each call adds 1: 0, 1, 2, 3.'
  difficulty: 2
- key: base-case-solve-3
  concept: base-case
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Fill the gaps so that `factorial(4)` gives 24.
  code: true
  typed: true
  text: |-
    def factorial(n):
        if n == {{1}}:
            return 1
        return n * factorial({{n - 1}})
  decoys:
  - n
  - n + 1
  - '24'
  accept:
  - - '0'
  - - -1 + n
  replies:
  - piece: n
    gap: 1
    note: '`n == n` is always true, so every call would return 1 at once.'
  - piece: n
    gap: 2
    note: That asks the same question again. The call must be for a smaller number.
  - piece: n + 1
    gap: 2
    note: That moves away from the base case, so the calls never stop.
  - piece: n + 1
    gap: 1
    note: '`n` is never equal to `n + 1`, so the calls never stop.'
  - piece: '24'
    gap: 1
    note: 24 is the answer you want in the end. This gap needs the input at which the calls stop.
  reference_answer: The base case answers directly at 1. Every other call multiplies `n` by the answer for a smaller
    number. Stopping at 0 works as well, because it only adds a step that multiplies by 1.
  difficulty: 2
- key: base-case-solve-4
  concept: base-case
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: '`digit_sum(472)` should give 13, because 4 + 7 + 2 = 13. `n % 10` is the last digit of `n`. Fill the
    gaps.'
  code: true
  typed: true
  text: |-
    def digit_sum(n):
        if n == {{0}}:
            return 0
        return n % 10 + digit_sum({{n // 10}})
  decoys:
  - n - 1
  - n % 10
  - '10'
  accept:
  - []
  - - int(n / 10)
    - (n - n % 10) // 10
  replies:
  - piece: n - 1
    gap: 2
    note: That goes from 472 to 471, so it adds the last digits of all the numbers on the way. Drop a whole digit
      instead.
  - piece: n % 10
    gap: 2
    note: That keeps only the last digit, 2, and then asks about 2 for ever. You need the number without its last
      digit.
  - piece: '10'
    gap: 1
    note: The calls go 472, 47, 4, 0 and never meet 10. Stop when no digits are left.
  reference_answer: 'Smaller does not always mean one less. `n // 10` drops the last digit: 472, 47, 4, 0. At 0
    no digits are left.'
  difficulty: 3
- key: call-stack-do-1
  concept: call-stack
  kind: check
  dimension: application
  format: choice
  prompt: You are cooking when the phone rings, so you stop and talk. Then the doorbell rings, so you put the phone
    down and open the door. Each thing you finish takes you back to what it interrupted. What happens after the
    door?
  options:
  - text: You finish the call, then the cooking
    correct: true
  - text: You finish the cooking, then the call
    note: The door did not interrupt the cooking. It interrupted the call, so the call goes on first. The cooking
      has waited longest and is finished last.
  - text: You start the recipe again from step 1
    note: The cooking was paused, not cancelled. You go on from the step where you stopped, and only after the call.
  - text: Nothing, everything is done
    note: Only the door is done. The call and the cooking are both paused, each at its own place.
  reference_answer: The door interrupted the call, and the call interrupted the cooking. So the last thing you started
    is the first thing you finish. Function calls work like this too.
  difficulty: 2
- key: call-stack-do-2
  concept: call-stack
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    The pile shows all calls that have started and not finished, the last one on the right.

    ```python
    def fill():
        print("water in")

    def boil():
        fill()

    def tea():
        boil()

    tea()
    ```

    Finish the way back.
  code: true
  text: |-
    tea starts:  tea
    boil starts: tea, boil
    fill starts: tea, boil, fill
    fill ends:   {{tea, boil}}
    boil ends:   {{tea}}
  decoys:
  - boil, fill
  - boil
  replies:
  - piece: boil, fill
    note: That removes `tea`, the first to start. But `tea` still waits for `boil`. The one that ends is `fill`.
  - piece: boil
    note: '`tea` started first and is still waiting. It stays until everything it called has ended.'
  - piece: tea
    gap: 1
    note: Only `fill` has ended here. `boil` goes on after its call, so it is still on the pile.
  reference_answer: Each end removes only the call on the right. The call beside it goes on. Python calls each entry
    a **frame**. It holds the names of that one call and the place to go on.
  difficulty: 2
- key: call-stack-do-3
  concept: call-stack
  kind: check
  dimension: application
  format: order
  prompt: |-
    You put a gift into a box, and that box into a bigger one. What does this print, from the first line to the last? One piece is not needed.

    ```python
    def pack(n):
        if n == 0:
            print("gift")
            return
        print("open", n)
        pack(n - 1)
        print("close", n)

    pack(2)
    ```
  items:
  - open 2
  - open 1
  - gift
  - close 1
  - close 2
  decoys:
  - open 0
  replies:
  - piece: open 0
    note: '`pack(0)` is the base case. It prints "gift" and returns before it reaches the line with "open".'
  - piece: open 1
    before: open 2
    note: The first call is `pack(2)`. It prints its own line before it calls `pack(1)`.
  - piece: close 1
    before: gift
    note: '`pack(1)` has to wait for `pack(0)`, which prints "gift". Only then does it reach its last line.'
  - piece: close 2
    before: close 1
    note: '`pack(2)` waits for `pack(1)` to finish completely. So "close 1" is printed first, as with real boxes.'
  reference_answer: 'What stands before the inner call happens on the way in: 2, 1. What stands after it waits,
    and happens on the way out: 1, 2.'
  difficulty: 2
- key: call-stack-solve-3
  concept: call-stack
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: '`total(3)` calls `total(2)`, which calls `total(1)`, the base case. While `total(1)` is running, which
    calls are where?'
  groups:
    On the pile, waiting:
    - total(3)
    - total(2)
    On the pile, running:
    - total(1)
    Not on the pile:
    - total(0)
  replies:
  - piece: total(3)
    note: It started first, but it cannot add anything before `total(2)` answers. So it waits.
  - piece: total(2)
    note: It needs the answer of `total(1)`, so it waits on the pile.
  - piece: total(1)
    note: It is the base case and has just been called, so it is the one that runs.
  - piece: total(0)
    note: Here the base case is `total(1)`. It answers without another call, so `total(0)` never starts.
  reference_answer: Two calls wait for an answer and one runs. `total(0)` is never called, because the base case
    stops at 1.
  difficulty: 2
- key: base-case-distinguish-1
  concept: base-case
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line comes from a recursive function. Is it a base case or a recursive case?
  code: true
  groups:
    Base case:
    - 'if n == 0: return 0'
    - 'if word == "": return 0'
    - 'if n > 100: return "big"'
    Recursive case:
    - return n + total(n - 1)
    - 'if n % 2 == 0: return halve(n // 2)'
  replies:
  - piece: 'if n == 0: return 0'
    note: This answers at once, with no further call.
  - piece: 'if word == "": return 0'
    note: The empty word is answered directly, so the calls stop here.
  - piece: 'if n > 100: return "big"'
    note: A base case need not test for 0. This one returns without calling again.
  - piece: return n + total(n - 1)
    note: It cannot answer before `total` has been called again.
  - piece: 'if n % 2 == 0: return halve(n // 2)'
    note: It starts with `if`, but it calls `halve` again, so it is not where the calls stop.
  reference_answer: Look for a call to the function itself. A line that answers without one is a base case, whatever
    its test looks like.
  difficulty: 3
- key: base-case-transfer-1
  concept: base-case
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: This writes a whole number in binary. Fill the gaps so that `bits(13)` gives `1101`.
  code: true
  text: |-
    def bits(n):
        if n < {{2}}:
            return str(n)
        return bits({{n // 2}}) + str({{n % 2}})

    print(bits(13))
  decoys:
  - '1'
  - n - 1
  - n
  replies:
  - piece: '1'
    note: With `n < 1` the number 1 asks about 0 as well, and an extra 0 appears at the front.
  - piece: n - 1
    note: Counting down by one does not move to the next binary digit. Halving does.
  - piece: n
    note: A call on `n` itself never comes closer to the base case. A digit must also be 0 or 1.
  reference_answer: A number below 2 is its own binary digit. Any other number is the digits of `n // 2` followed
    by the remainder `n % 2`.
  difficulty: 3
- key: call-stack-distinguish-1
  concept: call-stack
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: |-
    Here `walk(3)` is called.

    ```python
    def walk(n):
        if n == 0:
            return
        walk(n - 1)
        walk(n - 1)
    ```

    Complete the two counts, including the first call.
  text: |-
    Calls made in total: {{15}}
    Most calls on the stack at once: {{4}}
  decoys:
  - '3'
  - '8'
  - '7'
  replies:
  - piece: '3'
    note: Count the calls for 3, 2, 1 and also the call for 0, which is on the stack as well.
  - piece: '8'
    note: These are only the calls with `n == 0`. The calls above them count too.
  - piece: '7'
    note: This leaves out the eight calls with `n == 0`. They are calls, even though they return at once.
  reference_answer: 'All calls made over time is one count. The calls unfinished at one moment are only one chain:
    3, 2, 1, 0. The first branch has left the stack before the second starts.'
  difficulty: 3
- key: call-stack-transfer-1
  concept: call-stack
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: |-
    This program crashes, and Python prints a traceback: the calls that were unfinished at that moment, oldest first.

    ```python
    def header():
        print("Totals")

    def price(text):
        return int(text)

    def total(rows):
        return price(rows[0]) + price(rows[1])

    def report():
        header()
        print(total(["4", "five"]))

    report()
    ```

    Put the names in the order of the traceback. Two names are not on it.
  items:
  - the main program
  - '`report`'
  - '`total`'
  - '`price`'
  decoys:
  - '`header`'
  - '`print`'
  replies:
  - piece: '`header`'
    note: '`header` returned before `total` was called, so its frame had already left the stack.'
  - piece: '`print`'
    note: The crash happens while the argument of `print` is being worked out. `print` has not been called yet.
  - piece: '`price`'
    before: '`total`'
    note: The oldest call comes first. `price` is the newest, since `total` called it.
  - piece: '`total`'
    before: '`report`'
    note: '`report` called `total`, so `report` is older.'
  reference_answer: A traceback is a picture of the call stack at the moment of the crash. Calls that had already
    returned are no longer on it.
  difficulty: 3
---

## Smaller, smaller, stop {#base-case}
<!-- locator: Idea 1 -->
<!-- concept: base-case -->
<!-- level: beginner -->

The person at the front sees nobody ahead and says "1". The next one adds one and says "2". So the answers come back along the queue to you.

Everybody was asked the same question, but each time with fewer people ahead. A function can do this too. It calls itself with a smaller number:

```python
def number(ahead):
    if ahead == 0:
        return 1
    return 1 + number(ahead - 1)
```

The `if` is the **base case**: with nobody ahead, the answer is 1. Without it, the question would go on for ever.

The picture stops here: a queue has many people, but there is only one function. It is called again and again, each time with its own number. Step through the calls.

<!-- level: intermediate -->

The person at the front sees nobody ahead and says "1". The next one adds one and says "2". Each person adds one and passes the answer back, until it reaches you.

Now as a [function](concept:functions). `ahead` is the number of people in front of you. The last line asks the same question for one person fewer, and adds one:

```python
def number(ahead):
    if ahead == 0:
        return 1
    return 1 + number(ahead - 1)
```

The `if` is the **base case**: an input answered without another call. The last line is the **recursive case**: the function calls itself on a smaller input.

To write one, pretend that the function already works for the person ahead. Ask only how you get your answer from theirs. Then check that every call comes closer to the base case. If it never gets there, Python stops with a `RecursionError`.

The picture has a limit. A queue has many people, but here one function is called many times, and each call has its own `ahead`. Step through `number(3)`.

<!-- level: advanced -->

Pretending that the function already works is [mathematical induction](concept:mathematical-induction). The base case proves the claim for the smallest input. The recursive case proves that if it holds for `n - 1`, it holds for `n`. Together they cover every whole number from the base case up.

Recursion suits data that contains smaller copies of itself: folders inside folders, nested comments, expressions in brackets. A loop would need its own list of work to do.

It can also be disastrous. The obvious Fibonacci function,

```python
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

solves the same small problems again and again, and the number of calls grows exponentially. Storing each answer the first time makes the work proportional to `n`. This is **memoisation**, a form of [dynamic programming](concept:dynamic-programming).


## Unfinished business {#call-stack}
<!-- locator: Idea 2 -->
<!-- concept: call-stack -->
<!-- level: beginner -->

The door interrupted the phone call, and the phone call interrupted the cooking. So they finish the other way round: door, phone, cooking.

Functions do the same. If `f` calls `g`, then `f` stops in the middle and waits until `g` is done. Think of a pile of plates. Each call puts a plate on top, and only the top plate can come off.

A function that calls itself makes a pile of its own calls. Each one is paused at the inner `visit`:

```python
def visit(n):
    print("in", n)
    if n > 1:
        visit(n - 1)
    print("out", n)
```

"in" is printed on the way down. "out" has to wait, and is printed on the way back up.

The picture stops here: you could decide to look after the cooking first. Python never decides. The call on top always goes on, and all the others wait. Step through `visit(3)` and watch the pile grow and shrink.

<!-- level: intermediate -->

The door interrupted the phone call, and the phone call interrupted the cooking. So they finish the other way round: door, phone, cooking. The last to start is the first to finish.

When `f` calls `g`, `f` pauses until `g` is done. Python keeps the paused calls on a pile, the **call stack**. Each entry is a **frame**. It holds the [local names](concept:scope) of that one call, and the place where it goes on.

In recursion, the waiting calls all belong to the same function. Each one is paused at the inner `visit`:

```python
def visit(n):
    print("in", n)
    if n > 1:
        visit(n - 1)
    print("out", n)
```

What stands before the inner call is printed on the way down. What stands after it has to wait, and is printed on the way back up.

The picture stops here: you could look after the cooking first. Python never chooses, only the call on top runs. And its pile is limited. At about 1,000 waiting calls you get a `RecursionError`. Step through `visit(3)`.

<!-- level: advanced -->

Every waiting frame uses memory, so recursion to depth `n` needs space in proportion to `n`, even when a loop would need almost none. Python limits the depth to about 1,000 by default.

When the recursive call is the very last action (a **tail call**), the waiting frame has nothing left to do. Some languages, such as Scheme, reuse it, which makes tail recursion as cheap as a loop. Python deliberately does not, partly to keep tracebacks complete.

Any recursion can be rewritten as a loop with your own [stack](concept:stacks). Depth-first search is often written that way. Swap the stack for a queue and you get [breadth-first search](concept:breadth-first-search): the order in which you take up waiting work is the whole difference.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 5 and 6](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: recursion, stack diagrams and the "leap of faith".
- [Structure and Interpretation of Computer Programs](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/index.html) by Abelson and Sussman, section 1.2: the classic account of recursive processes.
