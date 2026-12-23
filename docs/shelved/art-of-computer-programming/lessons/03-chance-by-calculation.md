---
slug: chance-by-calculation
title: Chance made by calculation
objectives:
- Compute pseudo-random numbers by hand, and spot bad constants
- Tell a fair shuffle from an unfair one by counting
concepts:
- linear-congruential-generators
- unbiased-shuffling
exercises:
- key: linear-congruential-generators-recall-1
  concept: linear-congruential-generators
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens if you start such a generator twice with the same seed?
  options:
  - text: You get the same numbers again
    correct: true
  - text: You get new numbers, since it is random
    note: There is no chance in the rule. It is a calculation.
  - text: You get the same numbers in another order
    note: Each number decides the next, so the order is fixed as well.
  reference_answer: This is why simulations write down their seed.
  difficulty: 1
- key: linear-congruential-generators-recall-2
  concept: linear-congruential-generators
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: The rule is $x \to (5x + 3) \bmod 16$. Which number follows 10?
  answer: 5
  tolerance: 0
  reference_answer: $5 \cdot 10 + 3 = 53$, and $53 - 48 = 5$.
  difficulty: 1
- key: linear-congruential-generators-apply-1
  concept: linear-congruential-generators
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this program print?
    ```python
    x = 1
    for _ in range(4):
        x = (4 * x + 3) % 16
    print(x)
    ```
  options:
  - text: '15'
    correct: true
  - text: '7'
    note: This is the value after the first round.
  - text: '3'
    note: 15 does not lead to 3, but to 63, and $63 \bmod 16$ is 15 again.
  reference_answer: 1, 7, 15, 15, 15. The multiplier 4 is a bad choice, because the generator gets stuck.
  difficulty: 2
- key: unbiased-shuffling-recall-1
  concept: unbiased-shuffling
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a shuffle fair?
  options:
  - text: If every order has the same chance
    correct: true
  - text: If no card stays in its old place
    note: Fair shuffles often leave a card where it was. A rule against this makes some orders impossible.
  - text: If each card is swapped at least once
    note: Swapping much does not help if some orders come up more often.
  reference_answer: Fairness is about the chances of all the orders.
  difficulty: 1
- key: unbiased-shuffling-recall-2
  concept: unbiased-shuffling
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: In how many orders can you put 5 different cards?
  answer: 120
  tolerance: 0
  unit: orders
  reference_answer: $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$.
  difficulty: 1
- key: unbiased-shuffling-apply-1
  concept: unbiased-shuffling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A programmer swaps each of 4 places with any of the 4 places, chosen at random. How can you see without
    a test that this is unfair?
  options:
  - text: 256 paths cannot be shared equally by 24 orders
    correct: true
  - text: 4 swaps are too few to mix up 4 cards properly
    note: The fair recipe needs only 3 swaps for 4 cards.
  - text: A place might be swapped with itself, which is wrong
    note: This is allowed, and in the fair recipe it is even needed.
  reference_answer: $4^4 = 256$, and 256 divided by 24 leaves a remainder of 16.
  difficulty: 2
- key: unbiased-shuffling-connect-1
  concept: unbiased-shuffling
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A game uses the Fisher-Yates shuffle for 52 cards. Its generator has a period of only 65,536, and each
    number decides the next. What is the problem?
  options:
  - text: At most 65,536 different decks can come up
    correct: true
  - text: None, because the shuffle has been proved fair
    note: The proof assumes that all the choices are independent and equally likely.
  - text: Fisher-Yates works only for up to 16 cards
    note: The method works for any number of cards. The weak part is the generator.
  reference_answer: Every start value leads to one fixed deck. A fair method cannot mend a poor source.
  difficulty: 3
- key: linear-congruential-generators-do-1
  concept: linear-congruential-generators
  kind: check
  dimension: application
  format: blanks
  prompt: Follow the rule x = (5 * x + 3) % 16.
  code: true
  text: |-
    start      x = 1
    1st round  x = {{8}}
    2nd round  x = {{11}}
    3rd round  x = {{10}}
  decoys:
  - '43'
  - '5'
  - '2'
  reference_answer: 8, then 43 - 32 = 11, then 58 - 48 = 10.
  difficulty: 2
- key: linear-congruential-generators-do-2
  concept: linear-congruential-generators
  kind: check
  dimension: application
  format: sort
  prompt: The rule is $x \to (a \cdot x + c) \bmod 16$. Does it visit all 16 values before it repeats?
  groups:
    All 16:
    - $a = 5$, $c = 3$
    - $a = 13$, $c = 5$
    Fewer:
    - $a = 5$, $c = 2$
    - $a = 3$, $c = 3$
    - $a = 4$, $c = 3$
  reference_answer: 4 must divide $a - 1$, and $c$ must be odd. $a = 3$ and $a = 4$ fail the first test, $c = 2$
    the second.
  difficulty: 2
- key: linear-congruential-generators-solve-3
  concept: linear-congruential-generators
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each number should come from the one before, and lie between 0 and 15. Find the wrong line and fix it.
  code: true
  lines:
  - x = 7
  - 'for i in range(5):'
  - '    x = (5 * i + 3) % 16'
  - '    print(x)'
  wrong: 2
  fix: '    x = (5 * x + 3) % 16'
  decoys:
  - '    x = 5 * x + 3'
  - '    x = (5 * 7 + 3) % 16'
  reference_answer: With i in the formula, the seed 7 would play no part at all.
  difficulty: 3
- key: unbiased-shuffling-do-1
  concept: unbiased-shuffling
  kind: check
  dimension: application
  format: blanks
  prompt: Someone swaps each of 4 places with any of the 4 places, chosen at random.
  text: There are {{256}} equally likely paths, but {{24}} orders. If you share out the paths equally, {{16}} are
    left over.
  decoys:
  - '12'
  - '64'
  - '0'
  reference_answer: $4^4 = 256$ and $4! = 24$. The rest is $256 - 240 = 16$, so some orders come up more often.
  difficulty: 2
- key: unbiased-shuffling-do-2
  concept: unbiased-shuffling
  kind: check
  dimension: application
  format: sort
  prompt: Three cards. Is the shuffle fair?
  groups:
    Fair:
    - Draw them blindly from a bag, one at a time
    - Pick one of the 6 orders with a fair die
    Not fair:
    - Swap each place with any of the three
    - Swap two neighbours or leave them, once
  reference_answer: 27 paths cannot be shared by 6 orders, and a single swap of neighbours cannot reach them all.
  difficulty: 2
- key: unbiased-shuffling-solve-3
  concept: unbiased-shuffling
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This shuffle should give every order the same chance. Find the wrong line and fix it.
  code: true
  lines:
  - 'def shuffle(a):'
  - '    for i in range(len(a) - 1, 0, -1):'
  - '        j = random.randint(0, len(a) - 1)'
  - '        a[i], a[j] = a[j], a[i]'
  wrong: 2
  fix: '        j = random.randint(0, i)'
  decoys:
  - '        j = random.randint(0, i - 1)'
  - '        j = random.randint(1, i)'
  reference_answer: Place i chooses among the cards that have no final place yet, itself included.
  difficulty: 2
---

## A clock that seems to jump about {#linear-congruential-generators}
<!-- locator: Idea 1 -->
<!-- concept: linear-congruential-generators -->
<!-- level: beginner -->

Imagine a clock with 16 hours, from 0 to 15. The hand stands at 7.

The rule: multiply by 5, add 3, and go round the clock as often as needed.

- 7 gives 38. Twice round is 32, so the hand is at 6.
- 6 gives 33, so 1.
- 1 gives 8.
- 8 gives 43, so 11.

7, 6, 1, 8, 11 ... It looks like chance, but it is pure arithmetic. Start at 7 again, and you get the same row again. That is useful: you can repeat an experiment exactly.

<!-- level: intermediate -->

A **linear congruential generator** uses the rule

$$x_{n+1} = (a \cdot x_n + c) \bmod m$$

The start value is the **seed**. There are only $m$ possible values, and each decides the next. So the row must repeat at some point. The length of the cycle is the **period**.

With $m = 16$ and $c = 3$:

- $a = 5$ visits all 16 values.
- $a = 3$ repeats after 8.
- $a = 4$ gets stuck: from 7 it goes to 15, and stays there.

For $c \ne 0$ the period is $m$ for every seed exactly if three things hold: $c$ and $m$ share no factor above 1, every prime factor of $m$ divides $a - 1$, and if 4 divides $m$, then 4 divides $a - 1$ too.

<!-- level: advanced -->

A long period is needed, but it is not enough. With $a = 1$ and $c = 1$ you visit all the values too: 0, 1, 2, 3 ...

A famous failure is RANDU, much used in the 1960s and 1970s, with $a = 65539$, $c = 0$ and $m = 2^{31}$. Any three numbers in a row are linked by $z = 6y - 9x$, apart from multiples of $m$. If you plot the triples as points in space, all of them lie on just 15 flat planes. Single numbers looked fine, and the flaw showed only in groups.

In a generator with an even $m$ and full period, odd and even numbers simply take turns: 7, 6, 1, 8, 11, 10. Python's `random` uses another method, the Mersenne Twister. It is good for simulations but not for passwords, since its output can be predicted. For secrets there is the module `secrets`.


## Every order gets the same chance {#unbiased-shuffling}
<!-- locator: Idea 2 -->
<!-- concept: unbiased-shuffling -->
<!-- level: beginner -->

Three cards: A, B, C. There are 6 possible orders. In a fair shuffle each of them has the same chance.

A tempting recipe: go through the three places, and swap each with *any* of the three. That is 3 choices, three times: 27 equally likely paths. But 27 paths cannot be shared equally among 6 orders! Some orders must come up more often.

A better recipe: choose the last card from all 3. Then choose the middle card from the 2 that remain. That is 3 times 2, so 6 paths, one for each order. Fair!

<!-- level: intermediate -->

The fair recipe is the **Fisher-Yates shuffle**:

```python
def shuffle(a):
    for i in range(len(a) - 1, 0, -1):
        j = random.randint(0, i)
        a[i], a[j] = a[j], a[i]
```

`randint(0, i)` includes both ends, so a card may stay where it is. For $n$ items the choices multiply to $n \cdot (n-1) \cdots 2 = n!$ paths, and each path leads to a different order.

The naive recipe has $n^n$ paths. For three cards, count where the 27 paths lead: three of the orders come up 5 times, and the other three 4 times. For $n > 2$ the number $n^n$ can never be divided by $n!$ without a remainder, so the naive recipe is always biased.

<!-- level: advanced -->

Ronald Fisher and Frank Yates published a version for pencil and paper in 1938. Richard Durstenfeld gave the version with swaps for computers in 1964.

Small changes break it. With `randint(0, i - 1)` a card can never stay in its place. For three cards only 2 of the 6 orders are then possible. There are uses for this (it gives one single cycle), but it is not a fair shuffle.

A perfect recipe still needs good random numbers. A deck of 52 cards has more than $2^{225}$ orders. If the generator starts from a seed of 32 bits, at most $2^{32}$ of them can ever appear. Sorting by a random key for each card is fair as long as no two keys are equal. Sorting with a comparison that answers at random is not fair in general.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [random](https://docs.python.org/3/library/random.html), the Python documentation on pseudo-random numbers.
- [Fisher-Yates shuffle](https://xlinux.nist.gov/dads/HTML/fisherYatesShuffle.html), in the Dictionary of Algorithms and Data Structures of NIST.
