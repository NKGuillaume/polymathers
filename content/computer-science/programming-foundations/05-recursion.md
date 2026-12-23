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
    note: A recursive function may return any type.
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
  format: order
  prompt: You ask "what number am I in the queue?" and pass the question forward. Put the steps in order.
  items:
  - You ask the person in front of you
  - The question reaches the first person
  - The first person answers "1"
  - Each person adds one and passes it back
  - You get your number
  reference_answer: Questions travel forward until somebody can answer without asking. Then the answers come back.
  difficulty: 2
- key: base-case-do-2
  concept: base-case
  kind: check
  dimension: application
  format: fix
  prompt: This never stops calling itself. Find the line to fix.
  code: true
  lines:
  - 'def countdown(n):'
  - '    if n == 0:'
  - '        return "Go"'
  - '    return countdown(n)'
  wrong: 3
  fix: '    return countdown(n - 1)'
  decoys:
  - '    return countdown(n + 1)'
  - '    return n'
  reference_answer: Each call must move closer to the base case. `countdown(n)` asks the same question for ever.
  difficulty: 2
- key: base-case-solve-3
  concept: base-case
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Fill the gaps so that `factorial(4)` gives 24.
  code: true
  text: |-
    def factorial(n):
        if n == {{1}}:
            return 1
        return n * factorial({{n - 1}})
  decoys:
  - n
  - n + 1
  - '24'
  reference_answer: The base case answers directly at 1. Every other call multiplies `n` by the answer for a smaller
    number.
  difficulty: 2
- key: call-stack-do-1
  concept: call-stack
  kind: check
  dimension: application
  format: order
  prompt: '`f` calls `g`, and `g` calls `h`. Put the events in order.'
  items:
  - '`f` starts'
  - '`g` starts, and `f` waits'
  - '`h` starts, and `g` waits'
  - '`h` finishes'
  - '`g` finishes'
  - '`f` finishes'
  reference_answer: The last one to start is the first to finish, like plates on a pile.
  difficulty: 2
- key: call-stack-do-2
  concept: call-stack
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the picture of the pile of plates.
  text: Each call puts a plate on the {{top}}. When a call ends, its plate {{comes off}}. The function underneath
    has been {{waiting}}.
  decoys:
  - bottom
  - stays on
  - finished
  reference_answer: Only the top call is running. The ones below wait for it.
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
  reference_answer: Two calls wait for an answer and one runs. `total(0)` is never called, because the base case
    stops at 1.
  difficulty: 2
---

## Smaller, smaller, stop {#base-case}
<!-- locator: Idea 1 -->
<!-- concept: base-case -->
<!-- level: beginner -->

You are in a queue and want to know your place. You ask the person in front, "What number are you?" They ask the person in front of them, and so on.

The first person can see nobody ahead and says "1". The answers come back along the queue, each person adding one.

Recursion works the same way. Everyone asks a smaller version of the same question. The person at the front, who can answer without asking, is the **base case**. Without them the question would go on for ever.

<!-- level: intermediate -->

A recursive function has two parts:

- **Base case**: an input so simple that it is answered directly.
- **Recursive case**: the function calls itself on a smaller input and uses the result.

```python
def factorial(n):
    if n == 0:
        return 1                    # base case
    return n * factorial(n - 1)     # smaller problem
```

To write one, assume that the function already works for smaller inputs. Then ask only how to use that answer to solve this one. Finally, check that every call moves towards the base case.

If the base case is missing or never reached, Python stops with a `RecursionError`.

<!-- level: advanced -->

The "leap of faith" is mathematical induction. The base case proves the claim for the smallest input. The recursive case proves that if it holds for `n - 1`, it holds for `n`. Together they cover every input.

Recursion suits data that contains smaller copies of itself: folders inside folders, nested comments, expressions in brackets. There a loop would need its own list of work still to do.

It can also be disastrous. The obvious Fibonacci function,

```python
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

solves the same small problems again and again, and the number of calls grows exponentially. Storing each answer the first time (**memoisation**) makes the work proportional to `n`.


## Unfinished business {#call-stack}
<!-- locator: Idea 2 -->
<!-- concept: call-stack -->
<!-- level: beginner -->

Picture a pile of plates. Each time a function is called, a plate goes on top. When it finishes, its plate comes off. You can only remove the top one.

If `f` calls `g`, then `f` must wait. Its plate stays in the pile until `g` is done.

In recursion the plates are all the same function with different numbers written on them. The pile grows until the base case, then shrinks as each waiting call gets its answer.

<!-- level: intermediate -->

Python keeps a **stack** of calls in progress. Each entry, called a **frame**, holds that call's own local names and the place to go back to.

For `factorial(3)`:

1. `factorial(3)` waits for `factorial(2)`
2. `factorial(2)` waits for `factorial(1)`
3. `factorial(1)` waits for `factorial(0)`, which returns 1
4. The answers come back: 1, then 1, then 2, then 6

Code before the recursive call runs on the way down. Code after it runs on the way back up, in reverse order. That single fact explains most surprising output.

An error message's traceback is a picture of this stack.

<!-- level: advanced -->

Every waiting frame uses memory, so recursion to depth `n` needs space in proportion to `n`, even when a loop would need almost none. Python limits the depth to about 1000 by default.

When the recursive call is the very last action (a **tail call**), the waiting frame has nothing left to do. Some languages, such as Scheme, reuse it, which makes tail recursion as cheap as a loop. Python deliberately does not, partly to keep tracebacks complete.

Any recursion can be rewritten as a loop with your own stack. Depth-first search is often written that way. Swap the stack for a queue and you get breadth-first search: the order in which you take up waiting work is the whole difference.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 5 and 6](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: recursion, stack diagrams and the "leap of faith".
- [Structure and Interpretation of Computer Programs](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/index.html) by Abelson and Sussman, section 1.2: the classic account of recursive processes.
