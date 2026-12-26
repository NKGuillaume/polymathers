---
slug: show-that-it-works
title: Show that it works
objectives:
- Trace code by hand and write down what really happens
- Choose a few small inputs that together run every line
concepts:
- tracing-what-is-written
- reaching-every-line
exercises:
- key: tracing-what-is-written-recall-1
  concept: tracing-what-is-written
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You trace your own code. What do you do with each line?
  typed: true
  text: Play the {{computer}}. Do what the line {{says}}, and not what you meant.
  decoys:
  - author
  - hides
  accept:
  - - Computer
    - machine
    - program
    - interpreter
  - - Says
    - really says
    - tells you
    - states
    - does
  reference_answer: The author knows what the line should do. The computer knows only what stands there.
  difficulty: 1
- key: tracing-what-is-written-recall-2
  concept: tracing-what-is-written
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '`first` is 5 and `score` is 8. Now `first = score` runs, and then `second = first`.'
  typed: true
  text: After both lines, `second` is {{8}}. The 5 is lost, because `first` was {{changed}} before it was copied.
  decoys:
  - '5'
  - sorted
  accept:
  - []
  - - Changed
    - overwritten
    - replaced
    - updated
    - set
    - reassigned
  reference_answer: Copy the old value first, then overwrite it.
  difficulty: 1
- key: tracing-what-is-written-apply-1
  concept: tracing-what-is-written
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    Trace this code with a table. What does it print?

    ```python
    a, b = 1, 1
    for i in range(3):
        a = a + b
        b = a + b
    print(b)
    ```
  answer: 21
  tolerance: 0
  reference_answer: After each round, a and b are 2 and 3, then 5 and 8, then 13 and 21. The second line already
    uses the new `a`.
  difficulty: 2
- key: reaching-every-line-recall-1
  concept: reaching-every-line
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You choose a few inputs for code with several conditions. What should they do together?
  typed: true
  text: They run every {{line}} at least once. Each condition gets one yes and one {{no}}.
  decoys:
  - loop
  - error
  accept:
  - - Line
    - statement
    - part
    - line of code
  - - 'No'
  reference_answer: An `if` without `else` has a "no" too. It is easy to forget.
  difficulty: 1
- key: reaching-every-line-recall-2
  concept: reaching-every-line
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Every line of your code has run, and each result was right. Is the code surely right?
  typed: true
  text: '{{No}}. A line can be right for one number and wrong at the {{limit}}.'
  decoys:
  - 'Yes'
  - start
  accept:
  - - 'no'
  - - Limit
    - edge
    - border
    - boundary
    - edge case
    - limits
  reference_answer: That is why you also go through your list of edge cases.
  difficulty: 1
- key: reaching-every-line-apply-1
  concept: reaching-every-line
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Some code says `if age < 6`, then `elif age < 18`, and then `else`. Each of the three has its own price.
    Which three ages reach every price?
  options:
  - text: 3, 10 and 40
    correct: true
  - text: 3, 5 and 10
    note: 3 and 5 take the same way. Nobody reaches the `else`.
  - text: 10, 20 and 40
    note: 20 and 40 take the same way. Nobody is younger than 6.
  reference_answer: One age for each way through the code. More ages in the same group reach nothing new.
  difficulty: 2
- key: reaching-every-line-connect-1
  concept: reaching-every-line
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Sam has repaired `top_two`: it keeps the highest score in `first` and the next one in `second`. There
    is time to trace one list. It should reach both `score > first` and `elif score > second` with a yes. Which
    list?'
  options:
  - text: 5, 8, 6
    correct: true
  - text: 5, 6, 8
    note: Each score is a new best one, so the code never gets to the `elif`.
  - text: '8'
    note: One score reaches only the first condition. The other line stays unseen.
  reference_answer: 5 and 8 are new best scores, and 6 goes to second place. First choose the list that reaches
    the lines, then trace what they do.
  difficulty: 3
- key: tracing-what-is-written-do-1
  concept: tracing-what-is-written
  kind: check
  dimension: application
  format: blanks
  prompt: Before these three lines, a is 3 and b is 8. Trace them one after the other.
  text: |-
    `a = a + b` makes a equal to {{11}}
    `b = a - b` makes b equal to {{3}}
    `a = a - b` makes a equal to {{8}}
  decoys:
  - '-5'
  - '0'
  replies:
  - piece: '-5'
    gap: 2
    note: This is 3 - 8, with the old value of a. But a has changed in the line above.
  - piece: '0'
    gap: 3
    note: This is 3 - 3, with the old value of a. What is a now?
  - piece: '11'
    gap: 3
    note: This is a before the line. The line takes b away from it.
  reference_answer: Each line uses the values as they are now. In the end, a and b have changed places.
  difficulty: 2
- key: tracing-what-is-written-do-2
  concept: tracing-what-is-written
  kind: check
  dimension: application
  format: fix
  prompt: 'Here is a trace of `total = 0` and then `for x in [4, 1, 3]: total = x - total`. One row is wrong. Find
    it and repair it.'
  lines:
  - At the start, total is 0.
  - After 4, total is 4.
  - After 1, total is 3.
  - After 3, total is 6.
  wrong: 2
  fix: After 1, total is -3.
  decoys:
  - After 1, total is 5.
  - After 1, total is 1.
  replies:
  - piece: After 1, total is 5.
    note: That would be x + total. Read the line once more.
  - piece: After 1, total is 1.
    note: That is x alone. The old total is still taken away from it.
  reference_answer: The line says x - total, so 1 - 4 = -3. Then 3 - (-3) = 6. The wrong row shows total - x, as
    most people expect it.
  difficulty: 2
- key: tracing-what-is-written-do-3
  concept: tracing-what-is-written
  kind: check
  dimension: application
  format: choice
  prompt: Sam traces a line of the code aloud. Which sentence says what really stands there?
  options:
  - text: '"`i` is 3, so I look at `scores[3]`, and that is 2."'
    correct: true
  - text: '"Now the code takes the next score."'
    note: That is what the line should do. Which place does it really look at?
  - text: '"This line makes sure that the best score is kept."'
    note: This is the purpose of the line. A mistake in it would stay hidden.
  reference_answer: Names, values, result. If you can say the numbers, you have read the line.
  difficulty: 2
- key: tracing-what-is-written-solve-4
  concept: tracing-what-is-written
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Trace this: `n = 10` and `steps = 0`. Then `while n > 1`, two lines run: `n = n // 2` and `steps = steps
    + 1`. What is `steps` at the end?'
  answer: 3
  tolerance: 0
  reference_answer: n goes 10, 5, 2, 1. The loop runs for 10, for 5 and for 2. With n = 1 it stops.
  difficulty: 2
- key: tracing-what-is-written-solve-5
  concept: tracing-what-is-written
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Sam talks while tracing. What stands there, and what did Sam mean?
  groups:
    What stands there:
    - '`best` was 5, and now it is 8'
    - '`i` is 2, `i < 2` is false, so the loop ends'
    What Sam meant:
    - Here the loop goes over all scores
    - This keeps the two best ones
  replies:
  - piece: '`best` was 5, and now it is 8'
    note: Two values, before and after. Anybody can check them.
  - piece: '`i` is 2, `i < 2` is false, so the loop ends'
    note: The value decides, and not the hope.
  - piece: Here the loop goes over all scores
    note: Does it? Only the first and the last round can tell.
  - piece: This keeps the two best ones
    note: That is the aim. The trace must show if it is reached.
  reference_answer: A trace has values in it. A sentence without values is an intention.
  difficulty: 3
- key: tracing-what-is-written-solve-6
  concept: tracing-what-is-written
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You wrote instructions for building a shelf. You want to know if they work before you send them out. What
    do you do?
  options:
  - text: Build the shelf and do only what the text says
    correct: true
  - text: Read the text again and check if you agree with it
    note: You know what you meant, so your head fills in the missing step.
  - text: Ask a friend if the text looks clear
    note: A text can look clear and still leave out a screw.
  reference_answer: 'You play the machine: one step at a time, and nothing that is not written there.'
  difficulty: 3
- key: reaching-every-line-do-1
  concept: reaching-every-line
  kind: check
  dimension: application
  format: sort
  prompt: The code asks `if kilos <= 0`, then `if kilos <= 5`, else the parcel is heavy. Which line does each weight
    reach?
  groups:
    No price:
    - 0 kg
    - -2 kg
    The fixed price:
    - 3 kg
    - 5 kg
    The higher price:
    - 6 kg
    - 20 kg
  replies:
  - piece: 0 kg
    note: 0 <= 0 is true, so the first condition says yes.
  - piece: -2 kg
    note: This is below 0, so the first condition says yes.
  - piece: 3 kg
    note: Not 0 or less, but 5 or less.
  - piece: 5 kg
    note: '`<=` means "less or equal", so exactly 5 still belongs here.'
  - piece: 6 kg
    note: Both conditions say no.
  - piece: 20 kg
    note: Both conditions say no. It takes the same way as 6 kg.
  reference_answer: Three groups, so three weights are enough to reach every line. The other three reach nothing
    new.
  difficulty: 2
- key: reaching-every-line-do-2
  concept: reaching-every-line
  kind: check
  dimension: application
  format: choice
  prompt: The code asks `if hour < 12`, and later, on its own, `if late`. Which two inputs give each condition one
    yes and one no?
  options:
  - text: Hour 9 and late, hour 15 and not late
    correct: true
  - text: Hour 9 and late, hour 10 and late
    note: Both conditions say yes twice. No "no" has been tried.
  - text: Hour 9 and late, hour 9 and not late
    note: '`late` had both answers, but `hour < 12` was always true.'
  reference_answer: Change both facts at once, and two inputs are enough.
  difficulty: 2
- key: reaching-every-line-do-3
  concept: reaching-every-line
  kind: check
  dimension: application
  format: fix
  prompt: 3 kg without a card gives the right price, so the mistake was not seen. But `price(8, True)` must return
    `6`, and it returns `1`. Find the line and repair it.
  code: true
  lines:
  - 'def price(kilos, member):'
  - '    cost = 4'
  - '    if kilos > 5:'
  - '        cost = 4 + (kilos - 5)'
  - '    if member:'
  - '        cost = 1'
  - '    return cost'
  wrong: 5
  fix: '        cost = cost - 1'
  decoys:
  - '        cost = 4 - 1'
  - '        return cost'
  replies:
  - piece: '        cost = 4 - 1'
    note: This forgets the extra kilos. For `8` kg with a card it returns `3`.
  - piece: '        return cost'
    note: Now members pay the full price. For `8` kg with a card it returns `7`.
  reference_answer: No member was ever tried, so this line had never run. The first input that reached it showed
    the mistake.
  difficulty: 2
- key: reaching-every-line-solve-4
  concept: reaching-every-line
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Up to 5 kg the price is fixed, above that it is higher, and members pay 1 euro less. For 0 kg there is
    no price. Choose three inputs that reach every line.
  text: |-
    No price: {{0 kg, no member}}
    The fixed price, with 1 euro less: {{3 kg, member}}
    The higher price, with nothing taken off: {{8 kg, no member}}
  decoys:
  - 3 kg, no member
  - 8 kg, member
  replies:
  - piece: 3 kg, no member
    gap: 2
    note: The price is right, but nothing is taken off.
  - piece: 8 kg, member
    gap: 3
    note: The price is right, but 1 euro is taken off here.
  - piece: 8 kg, member
    gap: 2
    note: Nothing over 5 kg gets the fixed price.
  - piece: 3 kg, no member
    gap: 3
    note: 3 kg is not above 5 kg.
  reference_answer: Three inputs, and `if member` has had one yes and one no.
  difficulty: 2
- key: reaching-every-line-solve-5
  concept: reaching-every-line
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Every line of the parcel code has run, with 0, 3 and 8 kg. Up to 5 kg the price should be fixed. By mistake,
    the code says `kilos < 5`. Which weight shows it?
  options:
  - text: 5 kg
    correct: true
  - text: 4 kg
    note: 4 < 5 and 4 <= 5 are both true. Right and wrong code agree.
  - text: 6 kg
    note: 6 < 5 and 6 <= 5 are both false. Right and wrong code agree.
  reference_answer: Reaching each line was not enough. The edge case, exactly at the limit, tells the two apart.
  difficulty: 3
- key: reaching-every-line-solve-6
  concept: reaching-every-line
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A ticket machine takes coins or cards, and it prints a receipt or not. You want to see each of these four
    things happen at least once. What is the smallest number of tickets you have to buy?
  answer: 2
  tolerance: 0
  unit: tickets
  reference_answer: Pay with coins and take a receipt, then pay with a card and take none. All four combinations
    would need 4 tickets.
  difficulty: 3
---

## Read what stands there {#tracing-what-is-written}
<!-- locator: Idea 1 -->
<!-- concept: tracing-what-is-written -->
<!-- level: beginner -->

Sam wants the two highest scores. When a new best score comes, the old best should move to second place. Sam writes:

```python
first = score
second = first
```

Sam reads it aloud: "The old best moves to second place." It sounds right.

Now Sam plays the computer. `first` is 5, and the score is 8. Line 1: `first` is now 8. Line 2: `second` becomes `first`, and that is 8. The 5 is gone!

Sam had read what Sam *meant*. The table shows what *stands there*.

It is like reading your own letter aloud: suddenly you hear the missing word. But you can still read what you meant. So cover the lines below with your hand.

<!-- level: intermediate -->

Return the two highest scores. Sam's code:

```python
def top_two(scores):
    first = second = 0
    for score in scores:
        if score > first:
            first = score
            second = first
        elif score > second:
            second = score
    return first, second
```

To **trace** code is to play the computer: do what each line says, not what you meant, and write down every value that changes. For 5, 8, 6:

- **5:** `first` is 5, then `second` is 5 too
- **8:** `first` is 8, then `second` is 8
- **6:** nothing changes

The result is 8, 8, and not 8, 6. The old best was overwritten before it was copied. Swap the two lines, and it works.

Reading your own letter aloud helps in the same way. But you may still read what you meant, so cover the lines below.

<!-- level: advanced -->

How to trace in a round:

- Take a **short** input, three or four items, with different values.
- Give each variable a column, and each round a row. Never keep a value only in your head.
- Say what is there: "`score` is 8, `first` is 5, so yes." Do not say: "Here it finds the best."
- Work out the right answer **before** you start.

Python also has a line that does both steps at once: `first, second = score, first`. The right side is worked out completely before anything changes, so the old `first` is still there.

A trace shows one input. It proves nothing about the others. For that you need a sentence that stays true in each round, as in "Inspect and keep" in Code Patterns.


## Visit every line {#reaching-every-line}
<!-- locator: Idea 2 -->
<!-- concept: reaching-every-line -->
<!-- level: beginner -->

A parcel up to 5 kg costs 4 euros. Each kilo above that costs 1 euro more. Members pay 1 euro less. For 0 kg there is no price.

Sam tries 3 kg for a member: 3 euros. Right! But which lines have run? The line for heavy parcels has not. A mistake could sit there, and nobody would see it.

So Sam picks two more: 0 kg, and 8 kg without a card. Now every line has run at least once, and each condition has had one yes and one no.

Before you say that a house is empty, you walk through every room. But a visited room can still hide something. A line that has run can still be wrong at the limit, for exactly 5 kg.

<!-- level: intermediate -->

The price of a parcel:

```python
def price(kilos, member):
    if kilos <= 0:
        return None
    if kilos <= 5:
        cost = 4
    else:
        cost = 4 + (kilos - 5)
    if member:
        cost = cost - 1
    return cost
```

Three inputs are enough to reach every line:

- **0 kg:** returns `None`
- **3 kg, member:** 4 - 1 = 3
- **8 kg, no member:** 4 + 3 = 7

Choose **a few small inputs that together run every line, and give each condition one yes and one no**. `if member` has no `else`, so its "no" is easy to forget. Here, 8 kg covers it.

You also walk through every room before you say that a house is empty. But a visited room can still hide something. If somebody writes `< 5`, these three inputs do not show it. Only 5 kg does.

<!-- level: advanced -->

Reaching every line is weaker than it sounds:

- **Lines are not combinations.** After the first check, there are 2 x 2 = 4 ways through `price`. Our inputs take two of them. With ten conditions in a row there would be 1,024, so nobody tries them all.
- **What is missing cannot be reached.** If the task has a rule for holidays and you forgot it, no line is there to visit. Compare with the contract as well.

So use three lists together: a telling example, the edge cases, and one look at the lines that no input has reached yet.

In a round: "3 kg and 8 kg take both prices, one with a card and one without. Then 5 kg, because that is the limit."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Trace table](https://en.wikipedia.org/wiki/Trace_table), on Wikipedia: a table with one column for each variable.
- [Testing](https://web.mit.edu/6.031/www/sp22/classes/03-testing/), a reading from an MIT course on writing software: the part on coverage is about reaching every line and every branch.
- The lesson "Decisions and loops" in [Programming Foundations](/pathways/programming-foundations) shows a table with one row for each pass. "Inspect and keep" in [Code Patterns](/pathways/code-patterns) shows how to prove a loop.
