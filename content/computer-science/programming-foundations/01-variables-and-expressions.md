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
- key: assignment-do-1
  concept: assignment
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that `score` ends up as 15.
  code: true
  text: |-
    score = 10
    score = {{score}} + {{5}}
  decoys:
  - '10'
  - '15'
  reference_answer: The right side uses the old value, 10, and adds 5. Then the label `score` moves to 15.
  difficulty: 2
- key: assignment-do-2
  concept: assignment
  kind: check
  dimension: application
  format: order
  prompt: Python reaches the line `score = score + 5`. Put what happens in order.
  items:
  - Look up the value `score` has now
  - Add 5 to that value
  - Move the label `score` to the new value
  reference_answer: The right side is always worked out first. Only then does the name move.
  difficulty: 2
- key: assignment-solve-3
  concept: assignment
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should swap `a` and `b`, but both end up as 2. Find the wrong line and fix it.
  code: true
  lines:
  - a = 1
  - b = 2
  - temp = a
  - a = b
  - b = a
  wrong: 4
  fix: b = temp
  decoys:
  - b = b
  - temp = b
  reference_answer: After `a = b`, the old value of `a` survives only in `temp`. So `b` must take it from there.
  difficulty: 2
- key: types-and-expressions-do-1
  concept: types-and-expressions
  kind: check
  dimension: application
  format: sort
  prompt: What type does each expression give?
  code: true
  groups:
    Number:
    - 5 + 5
    - int("5")
    - 7 * 2
    Text:
    - '"5" + "5"'
    - '"7"'
    - '"a" * 3'
  reference_answer: Quotes make text, and `+` joins text. `int()` turns text into a number. Text times a number
    repeats the text.
  difficulty: 2
- key: types-and-expressions-do-2
  concept: types-and-expressions
  kind: check
  dimension: application
  format: fix
  prompt: A shop adds two prices that someone typed in. It prints 34 instead of 7. Find the line to fix.
  code: true
  lines:
  - first = "3"
  - second = "4"
  - total = first + second
  - print(total)
  wrong: 2
  fix: total = int(first) + int(second)
  decoys:
  - total = second + first
  - total = "first" + "second"
  reference_answer: Typed input is text, so `+` joined it. Converting both to numbers first makes `+` add.
  difficulty: 2
- key: types-and-expressions-solve-3
  concept: types-and-expressions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Fill the gaps so that this prints 12.
  code: true
  text: |-
    text = "10"
    number = {{int}}(text)
    print(number {{+}} 2)
  decoys:
  - str
  - '*'
  - print
  reference_answer: '`int` turns the text into the number 10, and `+` then adds 2.'
  difficulty: 2
- key: assignment-distinguish-1
  concept: assignment
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '`lives` already holds 3. Which lines give a name a new value, and which only ask a question and then
    drop the answer?'
  groups:
    Gives a name a value:
    - '`lives = 3`'
    - '`lives = lives - 1`'
    - '`over = lives == 0`'
    Only asks a question:
    - '`lives == 3`'
    - '`lives - 1 == 0`'
  replies:
  - piece: '`lives = 3`'
    note: A single `=` stores a value, even when the name already holds that value.
  - piece: '`lives = lives - 1`'
    note: The right side is worked out first, then `lives` is moved to the result.
  - piece: '`over = lives == 0`'
    note: The `==` asks a question, but the single `=` then stores the answer in `over`.
  - piece: '`lives == 3`'
    note: Two equals signs compare. `lives` is not changed and nothing is stored.
  - piece: '`lives - 1 == 0`'
    note: This works out a sum and compares it. `lives` is still 3 afterwards.
  reference_answer: Look for a single `=`. It stores something under the name on its left, even when the thing stored
    is the answer to a `==` question. A line with only `==` stores nothing.
  difficulty: 3
- key: assignment-transfer-1
  concept: assignment
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A rota program holds the drivers in `mon`, `tue` and `wed`. Each driver moves one day later, and the driver
    of `wed` goes to `mon`. Put the lines in order. Two pieces are not needed.
  code: true
  items:
  - spare = wed
  - wed = tue
  - tue = mon
  - mon = spare
  decoys:
  - mon = wed
  - wed = mon
  replies:
  - piece: mon = wed
    note: By the end `wed` holds the old Tuesday driver. The old Wednesday driver is the one kept in `spare`.
  - piece: wed = mon
    note: Wednesday must get the Tuesday driver. This hands it the Monday driver.
  - piece: wed = tue
    before: spare = wed
    note: This overwrites `wed` before anybody has saved its driver.
  - piece: tue = mon
    before: wed = tue
    note: This overwrites `tue` before `wed` has taken its driver.
  - piece: mon = spare
    before: tue = mon
    note: This overwrites `mon` before `tue` has taken its driver.
  reference_answer: Save the value that will be overwritten first. Then work backwards from that day, so that every
    value is read before its name is moved.
  difficulty: 3
- key: types-and-expressions-distinguish-1
  concept: types-and-expressions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What type is the value of each expression?
  groups:
    int:
    - '`9 // 3`'
    - '`9 % 3`'
    float:
    - '`9 / 3`'
    - '`9 + 0.0`'
    bool:
    - '`"9" == 9`'
    - '`9 // 3 > 2`'
  replies:
  - piece: '`9 // 3`'
    note: '`//` rounds down and keeps whole numbers whole, so this is the int 3.'
  - piece: '`9 % 3`'
    note: '`%` gives the remainder. Here it is the int 0, not a yes or no.'
  - piece: '`9 / 3`'
    note: '`/` gives a float even when the division comes out even: 3.0.'
  - piece: '`9 + 0.0`'
    note: 'One float in the sum makes the result a float: 9.0.'
  - piece: '`"9" == 9`'
    note: A comparison gives `True` or `False`. Here text is not equal to a number, so it is `False`, not an error.
  - piece: '`9 // 3 > 2`'
    note: The division is done first, and `>` then turns the result into `True` or `False`.
  reference_answer: The operator decides. `/` always gives a float, `//` and `%` between whole numbers give an int,
    and a comparison gives a bool.
  difficulty: 3
- key: types-and-expressions-transfer-1
  concept: types-and-expressions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A chess program numbers the squares 0 to 63, row by row, 8 to a row. Fill the gaps so that square 42
    gives `5 2`: row 5, column 2.'
  code: true
  text: |-
    square = 42
    row = square {{//}} 8
    column = square {{%}} 8
    print(row, column)
  decoys:
  - /
  - '*'
  - '-'
  replies:
  - piece: /
    note: '`/` keeps the fraction: 42 / 8 is 5.25, and there is no row 5.25.'
  - piece: '*'
    note: Multiplying makes the number much larger than the board.
  - piece: '-'
    note: 42 - 8 takes away one row only. It does not count the rows.
  reference_answer: '`//` counts how many full rows lie before the square. `%` gives what is left over inside its
    row.'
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
