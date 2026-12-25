---
slug: a-place-for-nothing
title: A place for "not found"
objectives:
- Design a value that leaves no room for nonsense
- Handle both answers of a lookup, the result and "not found"
- Tell "nothing there" from zero, from empty and from no answer
concepts:
- valid-values
- optional-results
exercises:
- key: valid-values-do-1
  concept: valid-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: The form also asks how many shirts a member wants. Each member may order 1, 2 or 3. Which version leaves
    no room for a wrong answer?
  options:
  - text: An empty line with the note "at most 3"
    note: People can still write "a few" or 10 on the line.
  - text: 'Three boxes: 1, 2 and 3'
    correct: true
  - text: Boxes for all numbers up to 10
    note: Somebody could tick 7, and that is not allowed.
  reference_answer: There is one box for each allowed answer and none for any other. A note only asks people to be
    careful.
  difficulty: 1
- key: valid-values-do-2
  concept: valid-values
  kind: check
  dimension: application
  format: blanks
  prompt: An app stores a street lamp as two yes-or-no values, `lit` and `broken`. A real lamp is lit, dark or broken.
    A broken lamp gives no light.
  text: 'Two yes-or-no values have {{4}} patterns.


    A real lamp has only {{3}} states.


    The pattern that makes no sense is {{lit and broken}}.'
  decoys:
  - '2'
  - not lit and not broken
  replies:
  - piece: '2'
    gap: 1
    note: Each of the two values can be yes or no, and they combine.
  - piece: '2'
    gap: 2
    note: Count the states in the question again.
  - piece: not lit and not broken
    gap: 3
    note: This is a normal lamp in the daytime.
  reference_answer: One type with the three values LIT, DARK and BROKEN has no place for a lamp that is lit and broken.
  difficulty: 2
- key: valid-values-do-3
  concept: valid-values
  kind: check
  dimension: application
  format: sort
  prompt: Which of these leave room for a value that makes no sense?
  groups:
    No room for nonsense:
    - A weekday, chosen from seven names
    - A coin toss, stored as HEADS or TAILS
    Room for nonsense:
    - A weekday, stored as a whole number
    - A month, typed in as text
    - The age of a person, stored as any whole number
  replies:
  - piece: A weekday, chosen from seven names
    note: Each of the seven names is a real weekday.
  - piece: A coin toss, stored as HEADS or TAILS
    note: Two values, and both can happen.
  - piece: A weekday, stored as a whole number
    note: What would weekday 12 be?
  - piece: A month, typed in as text
    note: Somebody can type "Januray" or "next month".
  - piece: The age of a person, stored as any whole number
    note: Whole numbers can be negative, such as -5.
  reference_answer: 'Ask for each type: can I write down a value that does not exist in the real world? If so, the
    program has to check for it again and again.'
  difficulty: 2
- key: optional-results-do-1
  concept: optional-results
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The office has 40 shelves. A new clerk has a trick: if nothing is found, the slip says "shelf 99". What
    is the trouble with that?'
  options:
  - text: There is none, since shelf 99 does not exist
    note: The clerk knows this. Does the visitor who reads the slip know it?
  - text: The clerk should write "shelf 0" for this
    note: That is the same trick with another number.
  - text: A visitor may go and look for shelf 99
    correct: true
  reference_answer: A number that secretly means "nothing" looks like a real answer. It only works as long as everybody
    knows the secret.
  difficulty: 1
- key: optional-results-do-2
  concept: optional-results
  kind: check
  dimension: application
  format: blanks
  prompt: 'This function gets a phone list and a name. If the name is missing, it must say so. For example, `call({"Ana":
    "22"}, "Ana")` returns `"calling 22"`.'
  text: "def call(phones, name):\n    number = phones.get(name)\n    if {{number is None}}:\n        return \"not\
    \ in the list\"\n    return {{\"calling \" + number}}"
  decoys:
  - number == 0
  - '"calling " + name'
  replies:
  - piece: number == 0
    gap: 1
    note: 'A missing name gives None, and None is not 0. So `call({"Ana": "22"}, "Cleo")` goes on to the last line
      and stops with a `TypeError`.'
  - piece: '"calling " + name'
    gap: 2
    note: 'This is the name, not the number. `call({"Ana": "22"}, "Ana")` returns `"calling Ana"`.'
  code: true
  reference_answer: First ask which kind of answer came back. Only after that is it safe to use the number.
  difficulty: 2
- key: optional-results-do-3
  concept: optional-results
  kind: check
  dimension: application
  format: choice
  prompt: A weather app asks a sensor for the temperature. If the sensor is switched off, the function returns 0.
    What will happen?
  options:
  - text: The app shows 0 degrees, and people believe it.
    correct: true
  - text: The app stops with an error message.
    note: 0 is a number like any other. Nothing in the program looks wrong.
  - text: The app leaves the temperature empty.
    note: The app has received a number, so it shows this number.
  reference_answer: 0 degrees is a real temperature. A program cannot tell it from "no reading" if both are written
    as 0.
  difficulty: 3
- key: valid-values-recall-1
  concept: valid-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the type of a value tell you?
  options:
  - text: Which values are allowed
    correct: true
  - text: Which user entered the value
    note: A type says nothing about people. It is the same for all users.
  - text: Which value is the right one
    note: Several values can be allowed, and a type does not know which of them is true.
  reference_answer: A type is a list or a range of allowed values. A well-chosen type has no room for values that
    make no sense.
  difficulty: 1
- key: valid-values-apply-1
  concept: valid-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A program stores a door as three yes-or-no values: `open`, `closed` and `locked`. A real door is either
    open, or closed but not locked, or closed and locked. How many patterns of the three values describe no real door?'
  answer: 5
  reference_answer: Three yes-or-no values have 2 x 2 x 2 = 8 patterns. Three of them are real doors, so 8 - 3 = 5
    make no sense. An example is "open and locked".
  difficulty: 3
  tolerance: 0
- key: valid-values-apply-2
  concept: valid-values
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: An order has a field `paid`, yes or no, and a field `payment_date`, which may be empty. Sometimes the program
    finds an order that is not paid but has a payment date. Which design makes this impossible?
  options:
  - text: Add a third field, `checked`, yes or no
    note: A third field adds more patterns, and "not paid, with a date" is still among them.
  - text: 'One field: NOT PAID, or PAID with its date'
    correct: true
  - text: Write 1 January 1900 as the date if it is not paid
    note: Then "not paid, with a date" becomes the normal case. A list of the oldest payments would start with these
      orders.
  reference_answer: The date belongs to PAID only. If it is stored inside this value, no order can have a date without
    being paid.
  difficulty: 3
- key: valid-values-distinguish-1
  concept: valid-values
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A form has a field of the type Weekday, with seven allowed values. Ben wants an appointment on Tuesday but
    chooses Thursday by mistake. What does the type do?
  options:
  - text: It refuses the value.
    note: Thursday is one of the seven allowed values.
  - text: It asks Ben to confirm.
    note: A type does not ask. The form could do this, but that is another check.
  - text: It accepts the value.
    correct: true
  reference_answer: A type keeps out values that make no sense. It cannot know what Ben wanted. An allowed value and
    a true value are two different things.
  difficulty: 3
- key: valid-values-transfer-1
  concept: valid-values
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: In a hospital, the hoses for oxygen and for other gases end in the same connector. Once, a hose was put
    on the wrong outlet. Which measure works like a well-chosen type?
  options:
  - text: Give each gas a connector with its own shape
    correct: true
  - text: Put a large warning sign above each outlet
    note: A sign asks people to be careful. The wrong hose still fits.
  - text: Check all the hoses at the end of each day
    note: This finds the mistake, but only after hours with the wrong gas.
  reference_answer: If the wrong hose does not fit, the mistake cannot be made. The sign and the check are useful,
    but they leave room for it.
  difficulty: 4
- key: optional-results-recall-1
  concept: optional-results
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In Python, `phones` is a table from names to numbers. Type the two missing words.
  text: If a name is not in the table, `phones.get(name)` returns the special value {{None}}. The program must test
    for it {{before}} it uses the number.
  typed: true
  accept:
  - - none
    - NONE
  - - Before
  reference_answer: None means "nothing here". A program that uses it as a number or a text stops with an error or
    shows nonsense.
  difficulty: 1
- key: optional-results-apply-1
  concept: optional-results
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: fix
  prompt: 'The function makes the text for a price tag. Bags are free and cost 0. But `tag({"bag": 0}, "bag")` returns
    `"no price"`. Find the wrong line and repair it.'
  lines:
  - 'def tag(prices, item):'
  - '    price = prices.get(item)'
  - '    if not price:'
  - '        return "no price"'
  - '    return "price: " + str(price)'
  fix: '    if price is None:'
  decoys:
  - '    if price == 0:'
  - '    if item is None:'
  replies:
  - piece: '    if price == 0:'
    note: 'The free bag still has no price, and a missing item gets a strange tag: `tag({"tea": 3}, "cake")` returns
      `"price: None"`.'
  - piece: '    if item is None:'
    note: 'This asks about the name of the item, not about the result. `tag({"tea": 3}, "cake")` returns `"price:
      None"`.'
  code: true
  reference_answer: '`not price` is true for None and also for 0. Only `price is None` asks if the lookup has found
    nothing.'
  difficulty: 3
  wrong: 2
- key: optional-results-apply-2
  concept: optional-results
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A report shows an average delivery time of 3 days. Two parcels took 4 and 6 days. A third parcel is still
    on its way, and its time is stored as -1. What went wrong?
  options:
  - text: The third parcel arrived a day early.
    note: It has not arrived yet. The -1 is not a time.
  - text: The -1 was counted as a delivery time.
    correct: true
  - text: The program divided by the wrong number.
    note: (4 + 6 - 1) / 3 = 3. The division is right for the three numbers that it was given.
  reference_answer: The two real times have an average of 5 days. The -1 was meant as "no time yet", but the program
    added it up like any other number.
  difficulty: 3
- key: optional-results-distinguish-1
  concept: optional-results
  kind: end_check
  stage: distinguish
  setting: review
  dimension: analysis
  format: choice
  prompt: 'An app asks a server for Ben''s phone number. After 10 seconds, no answer has come. The app shows: "Ben
    has no phone number." What is wrong with this?'
  options:
  - text: Nothing, since the app has no number to show
    note: 'That is true, but the message says something else: that Ben has none.'
  - text: The app should show the number 0
    note: A 0 looks like an answer. No answer has come.
  - text: No answer is not the same as "not found"
    correct: true
  reference_answer: '"Not found" is an answer: somebody has looked. Here, nobody knows if Ben has a number. A better
    message is "Please try again later."'
  difficulty: 4
- key: optional-results-transfer-1
  concept: optional-results
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: 'On a hospital form, the line "Allergies: ______" is empty for one patient. A doctor cannot tell if the
    patient has no allergies or if nobody has asked. Which change to the form helps most?'
  options:
  - text: A longer line, so that there is room for details
    note: The line can still be left empty, and the doctor is as unsure as before.
  - text: 'A rule: leave the line empty if there are no allergies'
    note: Somebody who forgets to ask leaves the line empty too. It looks the same.
  - text: 'Two more boxes: "none" and "not asked yet"'
    correct: true
  reference_answer: An empty line has two meanings here, and one of them is dangerous. As with a search in a program,
    "nothing" needs a clear sign of its own.
  difficulty: 4
- key: optional-results-connect-1
  concept: optional-results
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A sensor sends the temperature as a binary number with 8 bits. All the patterns are needed for temperatures.
    Now the sensor must also be able to say "no reading".
  text: 'The 8 bits have {{256}} patterns, and none of them is free.


    So the message gets one more bit at the front: 1 means "a reading follows", and 0 means "no reading". The message
    now has {{9}} bits.


    If the first bit is 0, the program must {{ignore}} the other bits.'
  decoys:
  - '255'
  - '16'
  - add up
  replies:
  - piece: '255'
    gap: 1
    note: 255 is the largest number in 8 bits. The pattern for zero counts too.
  - piece: '16'
    gap: 2
    note: 16 bits would be twice as many. Only one bit is added.
  - piece: add up
    gap: 3
    note: Then a missing reading would be counted as a temperature.
  reference_answer: 'If every pattern has a meaning, "nothing" needs a place of its own. The extra bit is like the
    box "not found" on a slip: read it first.'
  difficulty: 4
---

## Boxes to tick, not lines to fill {#valid-values}
<!-- locator: Idea 1 -->
<!-- concept: valid-values -->
<!-- level: beginner -->

A running club orders shirts for its members. The first form has an empty line: "Size: ______". The answers are "M", "medium", "not too small" and "42". Somebody has to phone six people.

The next year, the form has three boxes: S, M and L. Tick one. Now the club can use every answer as it is.

The new form does not find the mistakes. It leaves no room for them.

In a program, a **type** does this work. It says which values are allowed. The type "shirt size" has three values, and "not too small" is not one of them.

<!-- level: intermediate -->

A shop stores the state of each parcel: waiting, sent or delivered.

**First try:** two yes-or-no values.

| sent | delivered | meaning |
|---|---|---|
| no | no | waiting |
| yes | no | sent |
| yes | yes | delivered |
| no | yes | ? |

Two such values are two bits, and two bits have four patterns. But a parcel has only three states. The last row says "delivered, but never sent". One day, a mistake in the program will write it.

**Second try:** one value with its own type. The type lists WAITING, SENT and DELIVERED, and nothing else. The row that makes no sense cannot be written any more, so nobody has to test for it.

<!-- level: advanced -->

**When is a wrong value found?** In Scala or Java, a compiler checks the types before the program runs. In Python, a list of allowed values is an `Enum`. It is checked while the program runs: `State("lost")` stops with a ValueError.

**Check once, at the entrance.** A file or a web form can contain anything. Turn it into a strict type as it comes in. After that, the rest of the program can rely on it.

**Where the picture breaks down:** a type cannot see a wrong value that is allowed. Somebody ticks M and needs L. And if the state RETURNED is added, older programs do not know it.

The idea returns in the pathway **Databases and SQL**, where a table refuses a row that breaks its rules.


## A slip with two kinds of answer {#optional-results}
<!-- locator: Idea 2 -->
<!-- concept: optional-results -->
<!-- level: beginner -->

Somebody asks for a grey umbrella at a lost property office. The clerk goes to the back and returns with a slip. The slip has two boxes:

- found, on shelf ___
- not found

There is no third answer. If the umbrella is not there, the clerk does not bring a different one. The clerk does not write "shelf 0" either.

So before you walk to a shelf, you read which box is ticked.

A search in a program should answer in the same way: with a **result**, or with a clear **"not found"**.

<!-- level: intermediate -->

In Python, a phone list can be a table from names to numbers. `get` looks up a name:

```python
phones = {"Ana": "555 22", "Ben": "555 35"}
number = phones.get("Cleo")
if number is None:
    print("not in the list")
else:
    print("calling " + number)
```

For Ana, `get` returns the text `555 22`, and the program prints "calling 555 22".

Cleo is not in the list. Now `get` returns **None**, Python's value for "nothing here". The program asks `number is None`, and it prints "not in the list".

Without this question, the program would try to join "calling " and None. It would stop with a TypeError.

<!-- level: advanced -->

**A type for both answers.** In Scala, a lookup can return an `Option`: either `Some(number)` or `None`. The compiler does not accept it where a number is needed, so the second case is hard to forget.

**Zero and empty are values.** A price of 0 is a price. In Python, `if not price:` is true for 0 *and* for None. So ask `price is None`.

**Where the picture breaks down:** the clerk has looked at every shelf. A program often asks another computer. If that one does not answer, the result is not "not found". It is "I do not know", and that needs an answer of its own.

The idea returns in the pathway **Databases and SQL**, where NULL marks a value that is missing.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [Databases and SQL](/pathways/databases-and-sql) goes on from here with rules that a table enforces and with NULL for missing values. In [Designing Data-Intensive Applications](/pathways/data-intensive-applications), you meet values that old and new programs must both understand.

- [Enum guide](https://docs.python.org/3/howto/enum.html) in the Python documentation: types with a fixed list of values.
- [Functional error handling](https://docs.scala-lang.org/scala3/book/fp-functional-error-handling.html) in the Scala 3 book: `Option`, with `Some` and `None`.
