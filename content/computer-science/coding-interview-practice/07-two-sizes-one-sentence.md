---
slug: two-sizes-one-sentence
title: Two sizes, one sentence
objectives:
- Give each input its own letter, and say whether the steps add or multiply
- Count the rounds of an inner loop that gets shorter from step to step
concepts:
- two-input-sizes
- dependent-loops
exercises:
- key: two-input-sizes-recall-1
  concept: two-input-sizes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Two loops can stand one after the other, or one inside the other. What do you do with their steps?
  typed: true
  text: 'One after the other: you {{add}} them. One inside the other: you {{multiply}} them.'
  decoys:
  - subtract
  - compare
  accept:
  - - Add
    - sum
    - add up
    - sum up
    - plus
  - - Multiply
    - times
  reference_answer: Reading both lists once is g + m. Reading all meals for each guest is g x m.
  difficulty: 1
- key: two-input-sizes-recall-2
  concept: two-input-sizes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When does an input get its own letter in the cost?
  typed: true
  text: If it can {{grow}} by itself, it gets its own {{letter}}.
  decoys:
  - end
  - loop
  accept:
  - - Grow
    - change
    - vary
    - get larger
    - get longer
    - get bigger
  - - Letter
    - name
    - variable
    - symbol
  reference_answer: Guests and meals are two lists, and one can be long while the other is short.
  difficulty: 1
- key: two-input-sizes-apply-1
  concept: two-input-sizes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: There are 200 guests and 50 meals. The code puts the 50 names from the meals into a set, one step for
    each. Then it looks up each guest, one step for each. How many steps are that?
  answer: 250
  tolerance: 0
  unit: steps
  reference_answer: 'One loop after the other, so add: 50 + 200 = 250. One inside the other would be 10,000.'
  difficulty: 2
- key: dependent-loops-recall-1
  concept: dependent-loops
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The inner loop does a different number of rounds each time. How do you get the total?
  typed: true
  text: Count the rounds for each step of the {{outer}} loop, and {{add}} them.
  decoys:
  - last
  - multiply
  accept:
  - - Outer
    - first
    - other
  - - Add
    - sum
    - add up
    - sum up
  reference_answer: Multiplying works only if the inner loop makes the same number of rounds each time.
  difficulty: 1
- key: dependent-loops-recall-2
  concept: dependent-loops
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Ten people each shake hands once with everybody else. The inner loop makes 9 rounds, then 8, and so on.
  typed: true
  text: The last time it makes {{0}} rounds. The total is a little less than {{half}} of 10 x 10.
  decoys:
  - '1'
  - all
  accept:
  - - none
    - 'no'
  - - Half
    - one half
    - 1/2
    - a half
  reference_answer: The last person has met everybody. 9 + 8 + 7 and so on down to 0 is 45, and half of 100 is 50.
  difficulty: 1
- key: dependent-loops-apply-1
  concept: dependent-loops
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You walk over 32 names and keep half of them. Then you walk over those 16 and keep half, and so on, until
    one name is left. You read that name too. How many names do you read in all?
  answer: 63
  tolerance: 0
  unit: names
  reference_answer: 32 + 16 + 8 + 4 + 2 + 1 = 63, which is less than 2 x 32.
  difficulty: 2
- key: dependent-loops-connect-1
  concept: dependent-loops
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Each of g guests shakes hands once with every other guest. After that, each guest greets each of w waiters.
    How many greetings are that in all?
  options:
  - text: g(g - 1)/2 + g x w
    correct: true
  - text: g(g - 1)/2 x g x w
    note: The second job comes after the first. Steps in a row add.
  - text: g x g + g x w
    note: Guests do not greet themselves, and each pair of guests meets only once.
  reference_answer: Among the guests the loop gets shorter. For the waiters it is full, and it has its own letter.
    One job follows the other, so add.
  difficulty: 3
- key: two-input-sizes-do-1
  concept: two-input-sizes
  kind: check
  dimension: application
  format: sort
  prompt: There are g guests and m meals. Do the steps add or multiply?
  groups:
    Add:
    - Read all guests, then read all meals
    - Put the meals in a set, then look up each guest
    - Print the guests, then print the meals
    Multiply:
    - For each guest, read all meals
    - Try each guest with each meal
  replies:
  - piece: Read all guests, then read all meals
    note: The second list is read once, however many guests there are.
  - piece: Put the meals in a set, then look up each guest
    note: A look into a set takes one step. The meals are read only once.
  - piece: Print the guests, then print the meals
    note: One job is finished before the other begins.
  - piece: For each guest, read all meals
    note: The meals are read again for the next guest.
  - piece: Try each guest with each meal
    note: One more guest means m more tries.
  reference_answer: Ask how often the second list is read. Once means add. Once for each guest means multiply.
  difficulty: 2
- key: two-input-sizes-do-2
  concept: two-input-sizes
  kind: check
  dimension: application
  format: fix
  prompt: Sam says what the slow code costs. One line hides something. Find it and repair it.
  lines:
  - There are g guests and m meals.
  - For each guest, I read all meals.
  - So the cost is n squared.
  - For 1,000 guests and 3 meals, that is 3,000.
  wrong: 2
  fix: So the cost is g times m.
  decoys:
  - So the cost is g plus m.
  - So the cost is g squared.
  replies:
  - piece: So the cost is g plus m.
    note: That would be 1,003. But the meals are read again for each guest.
  - piece: So the cost is g squared.
    note: That compares guests with guests. The 3 meals do not even appear.
  reference_answer: Nobody has said what n is. With g and m, the other person can check the sentence.
  difficulty: 2
- key: two-input-sizes-do-3
  concept: two-input-sizes
  kind: check
  dimension: application
  format: blanks
  prompt: '`without_meal(["Ana", "Bo", "Cy"], ["Bo"])` returns `[''Ana'', ''Cy'']`. Complete the version with g
    + m steps.'
  code: true
  text: |-
    def without_meal(guests, meals):
        served = {{set(meals)}}
        missing = []
        for guest in guests:
            if guest {{not in}} served:
                missing.append(guest)
        return missing
  decoys:
  - set(guests)
  - in
  replies:
  - piece: set(guests)
    gap: 1
    note: Then each guest finds their own name. For `['Ana', 'Bo', 'Cy']` this returns `[]`.
  - piece: in
    gap: 2
    note: This collects the guests who do have a meal. For `['Ana', 'Bo', 'Cy']` it returns `['Bo']`.
  reference_answer: The set is built once, before the loop. A list would give the same result, but `not in` would
    read it again for each guest.
  difficulty: 2
- key: two-input-sizes-solve-4
  concept: two-input-sizes
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: There are 1,000 guests and 10 meals. Put the jobs in order, from the fewest steps to the most.
  items:
  - Read all meals
  - Read all guests
  - Read all guests, then all meals
  - Compare each guest with each meal
  - Compare each guest with each guest
  replies:
  - piece: Compare each guest with each meal
    before: Read all guests, then all meals
    note: Each guest with each meal is 1,000 x 10. One list after the other is 1,010.
  - piece: Compare each guest with each guest
    before: Compare each guest with each meal
    note: There are 1,000 guests but only 10 meals. Which one multiplies more?
  reference_answer: 10, 1,000, 1,010, 10,000 and 1,000,000. With one letter for both lists, you could not tell the
    last two apart.
  difficulty: 2
- key: two-input-sizes-solve-5
  concept: two-input-sizes
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: Some code compares each guest with every guest, to find equal names. How many letters does its cost need?
  options:
  - text: One, because both loops read the same list
    correct: true
  - text: Two, because there are two loops
    note: Letters belong to inputs, not to loops. Both loops grow with the guests.
  - text: None, because the guest list is known
    note: The list of today is known. The cost says what happens when the list grows.
  reference_answer: Count the inputs that can grow by themselves. Here it is only the number of guests.
  difficulty: 3
- key: two-input-sizes-solve-6
  concept: two-input-sizes
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A school has c classes, with s students in each. The office prints a card for each student, and then one
    list for each class. How many sheets are that?
  options:
  - text: c x s + c
    correct: true
  - text: c + s
    note: That is one card for each student of a single class, and one list for each class.
  - text: c x s x c
    note: The lists come after the cards. Jobs in a row add.
  reference_answer: Students stand inside classes, so multiply. The lists are a second job, so add.
  difficulty: 3
- key: dependent-loops-do-1
  concept: dependent-loops
  kind: check
  dimension: application
  format: numeric
  prompt: Six people meet. Everybody shakes hands with everybody else once. How many handshakes are that?
  answer: 15
  tolerance: 0
  unit: handshakes
  reference_answer: 5 + 4 + 3 + 2 + 1 + 0 = 15, or 6 x 5 / 2.
  difficulty: 2
- key: dependent-loops-do-2
  concept: dependent-loops
  kind: check
  dimension: application
  format: blanks
  prompt: The outer loop is `for i in range(5)`, and the inner loop is `for j in range(i + 1, 5)`. How many rounds
    does the inner loop make?
  text: |-
    For i = 0: {{4}} rounds
    For i = 1: {{3}} rounds
    For i = 4: {{0}} rounds
    In all: {{10}} rounds
  decoys:
  - '5'
  - '20'
  replies:
  - piece: '5'
    gap: 1
    note: '`j` starts at 1, so it takes the values 1, 2, 3 and 4.'
  - piece: '5'
    gap: 3
    note: '`range(5, 5)` is empty. Nobody is left to meet.'
  - piece: '20'
    gap: 4
    note: 5 x 4 counts every pair from both sides.
  reference_answer: 4 + 3 + 2 + 1 + 0 = 10. Look at the first round, the next one and the last one, then add.
  difficulty: 2
- key: dependent-loops-do-3
  concept: dependent-loops
  kind: check
  dimension: application
  format: order
  prompt: '`handshakes("abc")` returns `[''ab'', ''ac'', ''bc'']`: each pair once. Put the lines in order. Two lines
    are left over.'
  code: true
  items:
  - 'def handshakes(names):'
  - '    pairs, n = [], len(names)'
  - '    for i in range(n):'
  - '        for j in range(i + 1, n):'
  - '            pairs.append(names[i] + names[j])'
  - '    return pairs'
  decoys:
  - '        for j in range(i, n):'
  - '        for j in range(1, n):'
  replies:
  - piece: '        for j in range(i, n):'
    note: Here people also shake their own hand. For `'abc'` it returns `['aa', 'ab', 'ac', 'bb', 'bc', 'cc']`.
  - piece: '        for j in range(1, n):'
    note: This start does not move on with `i`. For `'abc'` it returns `['ab', 'ac', 'bb', 'bc', 'cb', 'cc']`.
  reference_answer: The inner loop starts one place after `i`. So it gets shorter each time, and no pair comes twice.
  difficulty: 2
- key: dependent-loops-solve-4
  concept: dependent-loops
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: The outer loop is `for i in range(n)`. How many rounds does each inner loop make?
  groups:
    n rounds each time:
    - '`for j in range(n)`'
    - '`for j in range(1, n + 1)`'
    It depends on i:
    - '`for j in range(i)`'
    - '`for j in range(i + 1, n)`'
    - '`for j in range(n - i)`'
    3 rounds each time:
    - '`for j in range(3)`'
    - '`for j in (1, 5, 10)`'
  replies:
  - piece: '`for j in range(n)`'
    note: It starts at 0 each time, whatever `i` is.
  - piece: '`for j in range(1, n + 1)`'
    note: The numbers go from 1 to n. That is n numbers.
  - piece: '`for j in range(i)`'
    note: '0 rounds, then 1, then 2: it gets longer.'
  - piece: '`for j in range(i + 1, n)`'
    note: The start moves on with `i`, so it gets shorter.
  - piece: '`for j in range(n - i)`'
    note: n rounds, then n - 1, and so on.
  - piece: '`for j in range(3)`'
    note: Neither `i` nor `n` appears in it.
  - piece: '`for j in (1, 5, 10)`'
    note: These are always the same three values.
  reference_answer: If `i` appears in the inner loop, add up the rounds. If not, multiply.
  difficulty: 2
- key: dependent-loops-solve-5
  concept: dependent-loops
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: The outer loop makes n rounds. The inner loop makes one round less each time, from n - 1 down to 0. What
    do you say about the cost?
  options:
  - text: About half of n squared, so still O(n²)
    correct: true
  - text: O(n), because the inner loop gets shorter and shorter
    note: On average it still makes about n/2 rounds, and it does so n times.
  - text: O(n log n), because half of the steps are gone
    note: The total is cut in half once. For log n, the inner loop itself would have to halve again and again.
  reference_answer: Half of the steps are saved, but twice the input still means about four times the work.
  difficulty: 3
- key: dependent-loops-solve-6
  concept: dependent-loops
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: You do 1 push-up on the first day, 2 on the second day, 3 on the third, and so on. How many push-ups have
    you done after 30 days?
  answer: 465
  tolerance: 0
  unit: push-ups
  reference_answer: 30 x 31 / 2 = 465, about half of 30 x 30. Here each day counts itself too, so it is 31 and not
    29.
  difficulty: 3
---

## Two lists, two letters {#two-input-sizes}
<!-- locator: Idea 1 -->
<!-- concept: two-input-sizes -->
<!-- level: beginner -->

A party has 1,000 guests, and 1,000 meals are ready. Each meal carries a name. Sam wants to know which guests have no meal.

Ben takes the first guest and reads the names on all meals. Then the next guest, and all meals again. That is 1,000 x 1,000: a million looks.

Sam reads all meals once and notes the names. Then Sam looks up each guest. That is 1,000 + 1,000: 2,000 looks.

One job **after** the other: add. One job **inside** the other: multiply.

Sweeping rooms and then washing cups adds up. Showing every cup to every guest multiplies.

The two lists can have different lengths, so call them g and m, not both n.

<!-- level: intermediate -->

A party has a list of guests, and a list with a name for each meal. The code finds the guests without a meal:

```python
def without_meal(guests, meals):
    missing = []
    for guest in guests:
        if guest not in meals:
            missing.append(guest)
    return missing
```

If `meals` is a list, `not in` reads through it: a hidden loop inside the loop. With g guests and m meals, that is up to **g x m** looks. For 1,000 and 1,000 it is a million.

With `served = set(meals)` before the loop, you read the meals once and then look up each guest: **g + m**, or 2,000.

Give **each input that can grow by itself its own letter**. Steps in a row add, steps inside each other multiply.

Sweeping rooms and washing cups adds up too. But people get tired and slow down. A loop does not.

<!-- level: advanced -->

What goes wrong if you say "n squared" for both lists? With 1,000 guests and 3 meals, g x m is only 3,000. "n squared" says a million, or 9, depending on which list you mean. Nobody can check it.

If m is much larger than g, then g + m is close to m. But drop g only if somebody told you so.

Not every number needs a letter. The seven days of a week never grow. And one list that is read by two loops needs one letter, because both loops grow together.

Say it as one sentence: "g plus m steps, because I read each list once."


## A loop that gets shorter {#dependent-loops}
<!-- locator: Idea 2 -->
<!-- concept: dependent-loops -->
<!-- level: beginner -->

Ten people meet, and everybody shakes hands with everybody once.

The first person shakes 9 hands. The second has already met the first, so 8 are left. Then 7, and so on. The last person has met everybody: 0.

So do not multiply 10 by 10. **Add up** the rounds: 9 + 8 + 7 and so on, down to 0. That is 45, a little less than half of 100.

Many programs do this. The outer loop takes a person, and the inner loop goes through the people further down the list. Each time, the inner loop gets shorter.

But people can shake hands all at the same time. A loop does it one by one.

<!-- level: intermediate -->

Everybody shakes hands once:

```python
for i in range(n):
    for j in range(i + 1, n):
        shake(i, j)
```

For n = 10, the inner loop makes 9 rounds, then 8, and at last 0. That adds up to 45, not 100. In general: n(n - 1)/2.

If the rounds of an inner loop **depend on the outer one**, count them for each outer step and add them up.

Half as many steps is still O(n²): 20 people need 190 handshakes, about four times as many as 10.

A loop that halves is different: 64 rounds, then 32, 16 and so on down to 1 make 127, less than 2 x 64.

People shake hands at the same time. A loop does it one by one.

<!-- level: advanced -->

Two loops inside each other do not always mean n squared. Read what moves:

- **One less each time:** about half of n squared.
- **Half each time:** less than 2n in all.
- **Always 3 rounds:** 3n.
- **Goes on where it stopped:** if `j` is never set back, it makes at most n steps in all. "The backpack rule" in Code Patterns shows this one.

The formula is quick to rebuild: there are n(n - 1) ordered pairs, and each handshake was counted from both sides.

In a round, name the first and the last number, then the total: "Nine, then eight, down to zero. That is n times n minus 1, over 2, so it grows like n squared."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Triangular number](https://en.wikipedia.org/wiki/Triangular_number), on Wikipedia: the sum 1 + 2 + 3 and so on as a picture, with the handshakes.
- [Nested loop join](https://en.wikipedia.org/wiki/Nested_loop_join), on Wikipedia: how a database compares two tables, with a cost in two sizes.
- The lesson "Searching, and how work grows" in [Programming Foundations](/pathways/programming-foundations) explains Big O. "Adding up a long list" in [Discrete Mathematics](/pathways/discrete-mathematics) shows where the formula for the sum comes from.
