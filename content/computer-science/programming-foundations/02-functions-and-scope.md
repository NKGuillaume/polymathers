---
slug: functions-and-scope
title: 'Functions: building your own tools'
objectives:
- Tell the difference between printing a value and returning it
- Say which names are visible at a given line
concepts:
- functions
- scope
exercises:
- key: functions-explain
  concept: functions
  kind: check
  dimension: comprehension
  prompt: Explain the difference between a function that prints its answer and one that returns it, and why it matters.
  rubric:
  - criterion: Difference
    weight: 0.5
    description: Says print displays, while return gives the value back to the caller
  - criterion: Consequence
    weight: 0.5
    description: Says a returned value can be used further and a printed one cannot
  reference_answer: Printing shows a value on the screen, but the call itself gives None. Returning hands the value
    back to the caller, so it can be stored, combined or tested. A function that only prints cannot be used inside
    a larger calculation.
  difficulty: 2
- key: functions-recall-1
  concept: functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a Python function give back if it has no `return`?
  options:
  - text: '`None`'
    correct: true
  - text: The last value it printed
    note: Printing shows a value but does not hand it back.
  - text: '`0`'
    note: Python has a separate value, `None`, for "nothing was returned".
  reference_answer: Without a `return`, the call evaluates to `None`.
  difficulty: 1
- key: functions-recall-2
  concept: functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens when Python reaches a `def` block?
  options:
  - text: The function is created, not run
    correct: true
  - text: The body runs once to check it
    note: Python checks the grammar, but the body runs only when the function is called.
  - text: The body runs with empty parameters
    note: Parameters have no values until a call supplies arguments.
  reference_answer: A definition creates the function. Its body runs each time the function is called.
  difficulty: 1
- key: functions-apply-1
  concept: functions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    def add_tax(price):
        print(price + 2)

    result = add_tax(10)
    print(result)
    ```
  options:
  - text: 12 then None
    correct: true
  - text: 12 then 12
    note: The function prints 12 but returns nothing, so `result` is `None`.
  - text: '12'
    note: The last line also prints. It prints what the call gave back.
  reference_answer: The call prints 12. It has no `return`, so `result` is `None`, and the last line prints that.
  difficulty: 2
- key: functions-apply-2
  concept: functions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    def f(n):
        if n > 5:
            return n - 5
        return n * 2

    print(f(8) + f(3))
    ```
  answer: 9
  tolerance: 0
  reference_answer: '`f(8)` returns 3 and stops there. `f(3)` skips the `if` and returns 6. The sum is 9.'
  difficulty: 3
- key: scope-explain
  concept: scope
  kind: check
  dimension: comprehension
  prompt: Explain why two different functions can each have a variable called `total` without interfering with each
    other.
  rubric:
  - criterion: Local names
    weight: 0.6
    description: Says each function or call has its own separate names
  - criterion: Lifetime
    weight: 0.4
    description: Says the names are not visible outside, or vanish when the call ends
  reference_answer: A name assigned inside a function is local to that call. Each call has its own set of names,
    created when it starts and discarded when it ends, so the two totals are separate variables that share a spelling.
  difficulty: 2
- key: scope-recall-1
  concept: scope
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A variable is created inside a function. When can it be used?
  options:
  - text: Only while that call is running
    correct: true
  - text: Anywhere after the function has been called
    note: The name is discarded when the call ends.
  - text: Anywhere in the same file
    note: Only names assigned outside functions are visible across a file.
  reference_answer: Local names exist for the length of one call.
  difficulty: 1
- key: scope-recall-2
  concept: scope
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the usual way to get a result out of a function?
  options:
  - text: Return it
    correct: true
  - text: Give it the same name as an outside variable
    note: That creates a separate local name and leaves the outside one alone.
  - text: Print it and read it back
    note: Printing sends text to the screen. The program cannot use it from there.
  reference_answer: '`return` hands the value to the caller, which can then store it under any name.'
  difficulty: 1
- key: scope-apply-1
  concept: scope
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    score = 5

    def bonus():
        score = 100

    bonus()
    print(score)
    ```
  options:
  - text: '5'
    correct: true
  - text: '100'
    note: The assignment inside `bonus` makes a new local `score`. The outer one is untouched.
  - text: None
    note: '`None` is what `bonus()` returns, but the last line prints `score`.'
  reference_answer: Assigning inside a function creates a local name, so the global `score` is still 5.
  difficulty: 2
- key: scope-apply-2
  concept: scope
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    n = 10

    def step(n):
        n = n + 1
        return n

    step(n)
    print(step(n) + n)
    ```
  answer: 21
  tolerance: 0
  reference_answer: Each call gets its own `n`, starting at 10, and returns 11. The outer `n` stays 10, and the
    first call's result is thrown away. So 11 + 10 = 21.
  difficulty: 3
- key: functions-connect-1
  concept: functions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: |-
    This should print 30, but prints 10. What is the smallest correct fix?

    ```python
    total = 10

    def add(amount):
        total = 10 + amount

    add(20)
    print(total)
    ```
  options:
  - text: Return the sum and store it
    correct: true
  - text: Rename the parameter to `total`
    note: The parameter would still be local, so the outer `total` would not change.
  - text: Call `add(20)` twice
    note: Every call changes only its own local name.
  reference_answer: The assignment inside `add` makes a local `total` that vanishes. Returning the value and assigning
    it outside passes the result through the proper door.
  difficulty: 3
---

## Give it something, get something back {#functions}
<!-- locator: Idea 1 -->
<!-- concept: functions -->
<!-- level: beginner -->

A function is like a vending machine. You put something in, it does its work out of sight, and something comes out.

```python
def double(n):
    return n * 2
```

`def` builds the machine. It does nothing yet. Writing `double(4)` uses it: 4 goes in, 8 comes out.

`return` is the slot where the result comes out. Printing is different: it only shows something on the screen. A machine that shows you a picture of a drink has not given you a drink.

<!-- level: intermediate -->

A **definition** describes steps. A **call** runs them. On a call, each argument is bound to its parameter, the body runs, and the call itself becomes the returned value:

```python
def area(width, height):
    return width * height

total = area(3, 4) + area(2, 5)   # 12 + 10
```

Two facts explain most beginner bugs:

- `return` ends the function at once. Lines after it do not run.
- A function with no `return` gives back `None`. If it only prints, you cannot use its result in a calculation.

Functions are worth the effort because you can test one on its own, name an idea, and fix a mistake in one place.

<!-- level: advanced -->

A function that depends only on its arguments, and changes nothing outside itself, is called **pure**. Pure functions are easy to test and safe to reuse, because the same input always gives the same output. Printing, writing a file or changing a list you were given are **side effects**. Real programs need them, but keeping them at the edges, with pure functions in the middle, makes the whole easier to reason about.

A function's name, parameters and promise make up its **interface**; the body is its **implementation**. Callers should rely only on the interface, so that you can rewrite the body without breaking them. Most of software design is choosing interfaces that hide the right details.

In Python functions are values too: `sorted(words, key=len)` passes the function `len` itself, without calling it.


## What happens in a function stays there {#scope}
<!-- locator: Idea 2 -->
<!-- concept: scope -->
<!-- level: beginner -->

Each time a function runs, it gets its own scrap of paper. Names it creates are written on that paper. When it finishes, the paper is thrown away.

```python
def make_tea():
    sugar = 2

make_tea()
print(sugar)   # error: there is no "sugar" out here
```

So two functions can both use the name `total` without a clash. They are writing on different paper. To get something off the paper, `return` it.

<!-- level: intermediate -->

A name assigned anywhere in a function's body is **local** to that call. It is created when the call starts and gone when the call ends. Names assigned outside any function are **global**.

- A function can read a global name.
- Assigning to that name inside the function makes a new local name instead. The global is untouched.

```python
x = 1
def change():
    x = 99      # a new, local x
change()
print(x)        # 1
```

This protects you: a function cannot upset your variables by accident. Pass values in as arguments and get results out with `return`.

<!-- level: advanced -->

Python looks a name up in four places in order: Local, Enclosing function, Global, Built-in (LEGB). Whether a name is local is decided when the function is compiled, from whether the body assigns to it anywhere. That explains a puzzling error:

```python
count = 0
def tick():
    count = count + 1   # UnboundLocalError
```

Because the body assigns `count`, it is local throughout, so the right side reads a local that has no value yet. `global count` would fix the error, but returning a new value is usually the better design.

Scope concerns names, not objects. If a function receives a list and appends to it, the caller sees the change, since both names refer to one list. Scope would not protect you there.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 3 and 6](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: functions and return values.
- [Python tutorial: defining functions](https://docs.python.org/3/tutorial/controlflow.html#defining-functions): the official reference.
