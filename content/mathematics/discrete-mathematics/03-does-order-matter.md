---
slug: does-order-matter
title: Does the order matter?
objectives:
- Count arrangements, in which the order matters
- Turn arrangements into selections by dividing
concepts:
- arrangements
- selections
exercises:
- key: arrangements-recall-1
  concept: arrangements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does $5!$ mean?
  options:
  - text: $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1$
    correct: true
  - text: $5 \cdot 5 \cdot 5 \cdot 5 \cdot 5$
    note: This is $5^5$. It counts five places when things may repeat.
  - text: $5 + 4 + 3 + 2 + 1$
    note: The numbers are multiplied, since they are options in steps.
  reference_answer: $5! = 120$. It is the number of orders of five different things.
  difficulty: 1
- key: arrangements-recall-2
  concept: arrangements
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: In how many orders can 3 songs be played, each once?
  answer: 6
  tolerance: 0
  unit: orders
  reference_answer: $3 \cdot 2 \cdot 1 = 6$.
  difficulty: 1
- key: arrangements-apply-1
  concept: arrangements
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A club has 12 members. It elects a president, then a vice president and then a treasurer, three different
    people. How many results are possible?
  answer: 1320
  tolerance: 0
  reference_answer: 'The three offices are different, so the order matters: $12 \cdot 11 \cdot 10 = 1{,}320$.'
  difficulty: 2
- key: arrangements-apply-2
  concept: arrangements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: How many codes of 4 digits have no digit twice?
  options:
  - text: 5,040
    correct: true
  - text: 10,000
    note: This counts all codes, also 7,717 with its three sevens.
  - text: '24'
    note: This is $4!$, the number of orders of 4 digits that are already chosen.
  reference_answer: $10 \cdot 9 \cdot 8 \cdot 7 = 5{,}040$. A code may begin with 0.
  difficulty: 2
- key: selections-recall-1
  concept: selections
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What tells you that you are counting selections and not arrangements?
  options:
  - text: Swapping two of the chosen things gives the same result
    correct: true
  - text: Fewer things are chosen than there are
    note: This is also true for the medals in a race, where the order matters.
  - text: No thing may be chosen more than once in one result
    note: That holds for both kinds.
  reference_answer: Take one result, swap two parts and ask whether it is a new result.
  difficulty: 1
- key: selections-recall-2
  concept: selections
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: You count the arrangements of 3 out of 10 people. How many times is each group of three counted?
  answer: 6
  tolerance: 0
  unit: times
  reference_answer: 'Once for each order of its members: $3 \cdot 2 \cdot 1 = 6$.'
  difficulty: 1
- key: selections-apply-1
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A teacher picks 2 of 20 students to carry a table. How many pairs are possible?
  answer: 190
  tolerance: 0
  unit: pairs
  reference_answer: $\frac{20 \cdot 19}{2} = 190$. Ana and Ben are the same pair as Ben and Ana.
  difficulty: 2
- key: selections-apply-2
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pizza has exactly 3 different toppings out of 8. How many such pizzas are there?
  answer: 56
  tolerance: 0
  unit: pizzas
  reference_answer: $\frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = \frac{336}{6} = 56$.
  difficulty: 2
- key: selections-connect-1
  concept: selections
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a selection of 3, you divide by 6. Which rule gives you this 6?
  options:
  - text: 'The product rule: 3 options, then 2, then 1'
    correct: true
  - text: 'The sum rule: 3 + 2 + 1 cases'
    note: It also gives 6, but only by chance. For groups of 4 there are 24 orders, and 4 + 3 + 2 + 1 is 10.
  - text: 'The rule for subsets: 2 for each member'
    note: $2 \cdot 3$ is 6 too, but only by chance. For groups of 4 there are 24 orders and not 8.
  reference_answer: 'Putting 3 people in order is a choice in steps. Test an explanation with a second number: several
    rules may give 6, but only one gives 24 for groups of 4.'
  difficulty: 3
- key: selections-apply-3
  concept: selections
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team of 5 picks two people to carry the bags. How many different pairs are possible?
  options:
  - text: '10'
    correct: true
  - text: 1 out of 10
    note: That is the *chance* of guessing the pair. You need the *count*, the number of possible pairs.
  - text: '20'
    note: This counts every pair twice, once in each order. For the bags the order does not matter.
  reference_answer: '$5 \cdot 4 = 20$ ordered pairs, and each pair was counted twice: $20 \div 2 = 10$. The count
    comes first, and a chance is built on it: 1 out of 10.'
  difficulty: 2
- key: arrangements-do-1
  concept: arrangements
  kind: check
  dimension: application
  format: blanks
  prompt: Five friends sit down in a row of five chairs.
  text: |-
    The first chair can go to {{5}} people.
    Then {{4}} are left for the second chair, and so on.
    In all there are {{120}} ways, which is written {{5!}}.
  decoys:
  - '25'
  - 3,125
  - '15'
  reference_answer: $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$. If each chair could go to any of the five, it would
    be $5^5 = 3{,}125$, but nobody can sit on two chairs.
  difficulty: 2
- key: arrangements-do-2
  concept: arrangements
  kind: check
  dimension: application
  format: sort
  prompt: In each case you fill 3 places. Does the number of options shrink from place to place?
  groups:
    It shrinks:
    - Gold, silver and bronze
    - Three books side by side on a shelf
    - Captain, goalkeeper and coach, three people
    It stays the same:
    - Three digits of a phone number
    - Three throws of a dice
    - Three letters of a password
  reference_answer: It shrinks when a thing is used up by being chosen. Digits, throws and letters can come again.
  difficulty: 2
- key: selections-do-1
  concept: selections
  kind: check
  dimension: application
  format: sort
  prompt: Does the order matter?
  groups:
    It matters:
    - A PIN code
    - The first three in a race
    - A route through three cities
    It does not matter:
    - Three toppings on a pizza
    - The hand you hold in a card game
    - Two people who shake hands
  reference_answer: Swap two parts. Is it something new? A PIN with two digits swapped does not open the phone,
    but a pizza stays the same pizza.
  difficulty: 2
- key: selections-do-2
  concept: selections
  kind: check
  dimension: application
  format: order
  prompt: How many groups of 2 can be formed from 7 people? Put the steps in order.
  items:
  - 'Count the ways to choose a first person and then a second: 7 · 6 = 42'
  - Notice that each pair was counted in both orders
  - 'Divide by the number of orders: 42 ÷ 2'
  - So there are 21 groups
  reference_answer: First count as if the order mattered. Then divide by the number of times that each group was
    counted.
  difficulty: 2
- key: arrangements-distinguish-1
  concept: arrangements
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which calculation fits?
  groups:
    $6 \cdot 5 \cdot 4$:
    - Three different prizes for three of 6 people
    - Three of 6 books, side by side on a shelf
    $6 \cdot 6 \cdot 6$:
    - Three throws of a dice
    - A code of three signs, each one of 6
    $3 \cdot 2 \cdot 1$:
    - The order in which 3 guests arrive
  reference_answer: First ask whether something can be used again. Then ask how many places there are to fill.
  difficulty: 3
- key: arrangements-transfer-1
  concept: arrangements
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A delivery van has 10 stops. A program tries every order in 4 seconds. About how long would it take for
    12 stops?
  options:
  - text: About 6 seconds
    note: Two more stops are not two more steps. Every old order can be extended in many ways.
  - text: About 16 seconds
    note: This doubles the time for each stop. How many places are there for the 11th stop, and for the 12th?
  - text: About 9 minutes
    correct: true
  reference_answer: '$12! = 12 \cdot 11 \cdot 10!$, so it takes 132 times as long: 528 seconds. With 15 stops it
    would be more than two weeks.'
  difficulty: 4
- key: selections-distinguish-1
  concept: selections
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What do you calculate?
  groups:
    $10 \cdot 10 \cdot 10$:
    - A PIN of 3 digits
    $10 \cdot 9 \cdot 8$:
    - First, second and third prize for 10 people
    - Three different roles for three of 10 actors
    $\frac{10 \cdot 9 \cdot 8}{6}$:
    - 3 of 10 people for a team
    - 3 of 10 toppings for a pizza
  reference_answer: Two questions decide. May something repeat? And does the order matter?
  difficulty: 3
- key: selections-transfer-1
  concept: selections
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program looks for copies among 1,000 files. It compares every file with every other one, each pair once.
    How many comparisons does it make?
  answer: 499500
  tolerance: 0
  unit: comparisons
  reference_answer: $\frac{1{,}000 \cdot 999}{2} = 499{,}500$. With twice as many files there are about four times
    as many pairs. This is why such programs first sort the files by size or by a fingerprint.
  difficulty: 4
---

## First, second, third {#arrangements}
<!-- locator: Idea 1 -->
<!-- concept: arrangements -->
<!-- level: beginner -->

Ten people run a race. In how many ways can gold, silver and bronze go to them?

Gold can go to any of the 10. Then silver can go to only 9, since nobody wins two medals. For bronze, 8 are left. So there are 10 × 9 × 8 = 720 ways.

Here the **order matters**. Ana first and Ben second is not the same as Ben first and Ana second.

If you put *all* of a group in order, you go on down to 1. Four books on a shelf can stand in 4 × 3 × 2 × 1 = 24 orders. This is written **4!** and read "four factorial".

In a race nobody comes in twice. In a password a letter may come twice, and then the number of options does not shrink.

<!-- level: intermediate -->

In an **arrangement** the order matters and nothing repeats. Each step has one option fewer than the one before.

- Medals for 10 runners: $10 \cdot 9 \cdot 8 = 720$.
- All of 4 books on a shelf: $4 \cdot 3 \cdot 2 \cdot 1 = 24$.

The second product is written $4!$, "four **factorial**". An arrangement of all the things is also called a **permutation**.

Loops make the rule visible. This prints 720 lines:

```python
for gold in range(10):
    for silver in range(10):
        for bronze in range(10):
            if gold != silver and gold != bronze and silver != bronze:
                print(gold, silver, bronze)
```

The `if` throws out everybody who would win two medals. Without it you get $10^3 = 1{,}000$ lines. That is the count for a code in which digits may repeat, so ask about repeats first.

<!-- level: advanced -->

For $k$ places and $n$ things the count is

$$n \cdot (n-1) \cdots (n-k+1) = \frac{n!}{(n-k)!}$$

The fraction is short to write but poor to calculate with. For $\frac{100!}{98!}$, just take $100 \cdot 99 = 9{,}900$.

So that the formula also works for $k = n$, we set $0! = 1$. This fits the meaning: there is exactly one way to arrange nothing.

Factorials grow faster than any exponential. $10!$ is about 3.6 million, and $20!$ about $2.4 \cdot 10^{18}$. A program that tries every order of 20 stops for a delivery van is hopeless. It also explains a fact about sorting. A list of $n$ items can come in $n!$ orders, and each comparison answers one yes or no question. So a sorting program that only compares needs at least $\log_2(n!)$ comparisons in the worst case.


## Just the group {#selections}
<!-- locator: Idea 2 -->
<!-- concept: selections -->
<!-- level: beginner -->

Ten people are there, and three of them share a taxi. How many groups of three are possible?

Start with the medals: 720 ways. But now it does not matter who is first. Ana, Ben and Cem are the same group as Cem, Ana and Ben.

How often did we count each group? Once for every order of its three people, and there are 3 × 2 × 1 = 6 orders. So divide: 720 ÷ 6 = 120 groups.

It is like counting the wheels in a car park and dividing by 4 to get the cars. That works because every car has the same number of wheels. In the same way, every group of three has 6 orders.

<!-- level: intermediate -->

In a **selection** the order does not matter. First count the arrangements. Then divide by the number of orders of one group.

Three of ten people: $\frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120$. This is written

$$\binom{10}{3} = 120$$

and read "10 choose 3".

In code, keep only one order of each group, the one that rises. This prints 120 lines:

```python
for a in range(10):
    for b in range(10):
        for c in range(10):
            if a < b < c:
                print(a, b, c)
```

To decide between the two, take one result and swap two of its parts. Is it a different result? Then the order matters. Dividing works only because every group has the same number of orders, here 6.

<!-- level: advanced -->

In general $\binom{n}{k} = \frac{n!}{k!\,(n-k)!}$. This number is also called a **binomial coefficient**.

$\binom{10}{3} = \binom{10}{7}$: whoever chooses the 3 who ride also chooses the 7 who stay. So calculate with the smaller number.

Dividing needs care when things repeat. Take the letters of ANNA. Their $4! = 24$ orders contain repeats, because swapping the two A's or the two N's changes nothing. Each word appears $2 \cdot 2 = 4$ times, so there are 6 words. But for "two scoops of ice cream from 10 flavours, repeats allowed" you cannot just take $\frac{10 \cdot 10}{2} = 50$. Lemon with mint was counted twice, but lemon with lemon only once. The right number is 45 pairs of different flavours plus 10 doubles, 55. Always check that each group was counted *equally* often.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Elise Lockwood and Adaline De Chenne, [Enriching Students' Combinatorial Reasoning through the Use of Loops and Conditional Statements in Python](https://par.nsf.gov/servlets/purl/10148794): the idea of comparing counts with short loops.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: chapter 3, Counting.
