---
slug: variables-and-expressions
title: Names, values and expressions
objectives:
- Trace assignments line by line and give each variable's final value
- Predict the type and value of an expression
concepts:
- assignment
- types-and-expressions
exercises:
- key: assignment-explain
  concept: assignment
  kind: check
  dimension: comprehension
  prompt: In your own words, explain why `count = count + 1` is a sensible line of code even though no number equals
    itself plus one.
  rubric:
  - criterion: Order
    weight: 0.5
    description: Says the right side is worked out first, using the old value
  - criterion: Rebinding
    weight: 0.5
    description: Says the name is then given the new value, or that = means assign rather than equals
  reference_answer: The = sign is an instruction, not a claim of equality. Python first evaluates the right side
    using the current value of count, then binds the name count to the result, so count ends up one larger.
  difficulty: 2
- key: assignment-recall-1
  concept: assignment
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `=` do in the line `x = 7`?
  options:
  - text: Makes the name `x` refer to 7
    correct: true
  - text: Checks whether `x` equals 7
    note: Checking is `==`. A single `=` gives a name a value.
  - text: States that `x` is 7 for good
    note: The name can be given another value on any later line.
  reference_answer: Assignment binds a name to a value. It is an action that happens when the line runs.
  difficulty: 1
- key: assignment-recall-2
  concept: assignment
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When Python runs `y = a + b`, what happens first?
  options:
  - text: '`a + b` is worked out'
    correct: true
  - text: '`y` is set to 0'
    note: Nothing sets `y` early. It gets its value only after the right side is known.
  - text: '`y` is linked to `a` and `b`'
    note: No link is made. `y` gets one value and does not follow later changes.
  reference_answer: The right side is evaluated to a value first, and only then is the name bound.
  difficulty: 1
- key: assignment-apply-1
  concept: assignment
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    price = 20
    total = price * 2
    price = 50
    print(total)
    ```
  options:
  - text: '40'
    correct: true
  - text: '100'
    note: '`total` does not recalculate when `price` changes. It kept the value it was given.'
  - text: '50'
    note: '`price` is 50. `total` was assigned separately, before that line.'
  reference_answer: '`total` was bound to 40 when its line ran. Changing `price` afterwards has no effect on it.'
  difficulty: 2
- key: assignment-apply-2
  concept: assignment
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    a = 3
    b = a
    a = a + 4
    b = b + a
    print(b)
    ```
  answer: 10
  tolerance: 0
  reference_answer: '`b` starts as 3. `a` becomes 7. Then `b` becomes 3 + 7 = 10.'
  difficulty: 3
- key: types-and-expressions-explain
  concept: types-and-expressions
  kind: check
  dimension: comprehension
  prompt: A program asks for two numbers, the user types 2 and 3, and it prints 23. Explain what went wrong and
    how to fix it.
  rubric:
  - criterion: Cause
    weight: 0.6
    description: Says the inputs are text and that + joins text end to end
  - criterion: Fix
    weight: 0.4
    description: Says to convert the inputs to numbers before adding
  reference_answer: The typed values are strings, and + joins strings, so "2" + "3" gives "23". Convert each input
    to a number first, for example with int(), and then + adds them to give 5.
  difficulty: 2
- key: types-and-expressions-recall-1
  concept: types-and-expressions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which expression gives a piece of text rather than a number?
  options:
  - text: '`"4" + "2"`'
    correct: true
  - text: '`4 + 2`'
    note: With no quotes these are numbers, and the result is the number 6.
  - text: '`int("42")`'
    note: '`int` turns text into a number, so the result is the number 42.'
  reference_answer: Quotes make a string. Joining two strings gives another string, here "42".
  difficulty: 1
- key: types-and-expressions-recall-2
  concept: types-and-expressions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `%` give in Python when used between two whole numbers?
  options:
  - text: The remainder
    correct: true
  - text: A percentage
    note: It looks like a percent sign, but between numbers it is the remainder after division.
  - text: The result rounded down
    note: Rounding down is `//`. The `%` operator gives what is left over.
  reference_answer: '`7 % 2` is 1, because 2 goes into 7 three times with 1 left over.'
  difficulty: 1
- key: types-and-expressions-apply-1
  concept: types-and-expressions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    print("3" * 2 + "1")
    ```
  options:
  - text: '331'
    correct: true
  - text: '7'
    note: That treats the text as numbers. `"3"` is a string, so `* 2` repeats it.
  - text: '61'
    note: Repeating the string "3" twice gives "33", not the number 6.
  reference_answer: '`"3" * 2` repeats the string to give "33". Adding "1" joins it on: "331".'
  difficulty: 2
- key: types-and-expressions-apply-2
  concept: types-and-expressions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    A film lasts 135 minutes. What number does this print?

    ```python
    minutes = 135
    print(minutes // 60 * 100 + minutes % 60)
    ```
  answer: 215
  tolerance: 0
  reference_answer: '`135 // 60` is 2 and `135 % 60` is 15. So 2 * 100 + 15 = 215, for 2 hours and 15 minutes.'
  difficulty: 3
- key: types-and-expressions-connect-1
  concept: types-and-expressions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: |-
    Mira wants the average of two typed-in marks. Which line has the bug?

    ```python
    a = input()          # line 1, types 6
    b = input()          # line 2, types 8
    total = a + b        # line 3
    print(int(total) / 2)  # line 4
    ```
  options:
  - text: Line 3 joins text, so `total` is `"68"`
    correct: true
  - text: Line 4 divides before it converts
    note: '`int(total)` runs first. By then `total` is already wrong.'
  - text: Line 1 loses its value when line 2 runs
    note: They are separate names. Assigning `b` does not touch `a`.
  reference_answer: '`input` returns strings, so `a + b` is "68" and the program prints 34.0. Convert to numbers
    on lines 1 and 2 before the sum on line 3.'
  difficulty: 3
---

## A name for a value {#assignment}
<!-- locator: Idea 1 -->
<!-- concept: assignment -->
<!-- level: beginner -->

Think of a variable as a sticky label. `score = 10` writes the label "score" and sticks it on the value 10.

Later, `score = 12` peels the label off and sticks it on 12. The label remembers only where it is now.

The `=` sign is an instruction, not a statement of fact. Read it as "becomes": score becomes 12.

```python
score = 10
score = score + 5
```

Python works out the right side first (10 + 5), then moves the label. Now `score` is 15.

<!-- level: intermediate -->

An assignment has two steps, always in this order:

1. Evaluate the expression on the right to get a value.
2. Bind the name on the left to that value.

That order is why `x = x + 1` makes sense in a program, though it is impossible as an equation in algebra.

It also means variables are not linked by formulas. After

```python
price = 20
total = price * 2
price = 50
```

`total` is still 40. It was given the value of `price * 2` at that moment. It does not remember the formula.

<!-- level: advanced -->

In Python a variable is a binding from a name to an object, not a box that holds data. `a = b` copies the binding, never the object. For numbers and strings this is hard to notice, because those objects cannot change. It matters as soon as objects can change, as lists can.

Because all of the right side is evaluated before any name is bound, Python can swap two values in one line:

```python
a, b = b, a
```

In a language that assigned one name at a time, this would lose a value, and you would need a temporary variable. Spreadsheets take the other approach: a cell stores the formula, so it updates when its inputs do. Programs in Python store results.


## The type decides what happens {#types-and-expressions}
<!-- locator: Idea 2 -->
<!-- concept: types-and-expressions -->
<!-- level: beginner -->

Values come in kinds, called types. `5` is a whole number. `"5"`, in quotes, is text that happens to look like a number.

The same symbol can mean different things for different types:

- `5 + 5` gives `10`, because numbers add.
- `"5" + "5"` gives `"55"`, because text is joined end to end.

If a program ever says 55 when you expected 10, look for a number that is really text. Anything a person types in arrives as text, so convert it first: `int("5")` gives the number 5.

<!-- level: intermediate -->

Every value has a type, and operators look at the type to decide what to do. Four types cover most early programs: `int` (whole numbers), `float` (numbers with a decimal point), `str` (text) and `bool` (`True` or `False`).

Rules worth knowing by heart:

- `/` always gives a float: `6 / 2` is `3.0`.
- `//` divides and rounds down: `7 // 2` is `3`. `%` gives the remainder: `7 % 2` is `1`.
- Comparisons such as `3 < 5` give a bool.
- `*` goes before `+`, as in arithmetic. Brackets go first.

Mixing types that make no sense together, as in `"5" + 5`, stops the program with a `TypeError`. That is helpful: the alternative is a wrong answer that nobody notices.

<!-- level: advanced -->

Python is dynamically typed: the value carries the type, not the name, so one name can refer to an `int` and later to a `str`. It is also strongly typed: it refuses `"5" + 5` rather than guessing. JavaScript makes the opposite choice and returns `"55"`.

Floats are stored in binary with limited precision, so many decimals are only approximate:

```python
0.1 + 0.2 == 0.3   # False
```

One tenth has no exact finite form in binary, just as one third has none in decimal. Compare floats with a tolerance (`math.isclose`), and never store money as a float.

Note also that `//` rounds towards negative infinity, so `-7 // 2` is `-4`, and `%` is defined to match: `-7 % 2` is `1`.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 1 and 2](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: a free, full introduction with exercises you can run.
- [Python tutorial: an informal introduction](https://docs.python.org/3/tutorial/introduction.html): numbers and text, from the official documentation.
