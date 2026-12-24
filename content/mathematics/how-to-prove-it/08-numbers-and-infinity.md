---
slug: numbers-and-infinity
title: Primes and infinite sets
objectives:
- Prove simple facts about divisibility
- Explain why some infinite sets are larger than others
concepts:
- divisibility
- countable-sets
exercises:
- key: divisibility-recall-1
  concept: divisibility
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "a divides b" mean?
  options:
  - text: There is an integer k with b = ak
    correct: true
  - text: There is an integer k with a = bk
    note: 'This is the wrong way round: it says that b divides a.'
  - text: The fraction a/b is an integer
    note: It is b/a that must be an integer.
  reference_answer: b is a whole multiple of a.
  difficulty: 1
- key: divisibility-recall-2
  concept: divisibility
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does Euclid's proof show about any finite list of primes?
  options:
  - text: Some prime is missing from it
    correct: true
  - text: The product of the list plus 1 is prime
    note: 'Not always: 30031 = 59 × 509.'
  - text: The next prime is the product plus 1
    note: The missing prime can be much smaller than that.
  reference_answer: No finite list can hold them all.
  difficulty: 1
- key: divisibility-apply-1
  concept: divisibility
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You know that 7 divides both a and b. Which number must 7 also divide?
  options:
  - text: 3a - 2b
    correct: true
  - text: a + 1
    note: The remainder is then 1.
  - text: (a + b) / 7
    note: With a = 7 and b = 7 this is 2.
  reference_answer: Write a = 7j and b = 7k. Then 3a - 2b = 7(3j - 2k).
  difficulty: 2
- key: countable-sets-recall-1
  concept: countable-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When do two sets have the same size?
  options:
  - text: When there is a one-to-one and onto function between them
    correct: true
  - text: When neither of them is a part of the other
    note: The even numbers are a part of the integers and yet the same size.
  - text: When both of them are infinite
    note: The naturals and the reals are both infinite, and differ in size.
  reference_answer: Perfect pairing is what "same size" means, even for infinite sets.
  difficulty: 1
- key: countable-sets-recall-2
  concept: countable-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which set is not countable?
  options:
  - text: The real numbers between 0 and 1
    correct: true
  - text: The rational numbers
    note: They can be listed, for example by the size of the numerator and denominator.
  - text: The even integers
    note: 0, 2, -2, 4, -4 and so on is a list.
  reference_answer: Cantor's diagonal argument beats every list of the reals.
  difficulty: 1
- key: countable-sets-apply-1
  concept: countable-sets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A hotel with rooms 1, 2, 3 and so on for ever is full. How can one new guest get a room?
  options:
  - text: Move the guest in room n to room n + 1
    correct: true
  - text: Put the new guest after the last room
    note: There is no last room.
  - text: It cannot be done, since every room is full
    note: In an infinite hotel, everybody can shift by one.
  reference_answer: The map n to n + 1 is one-to-one, and leaves room 1 empty.
  difficulty: 2
- key: countable-sets-connect-1
  concept: countable-sets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which proof strategy does the diagonal argument use?
  options:
  - text: 'Contradiction: suppose a full list, then find what it misses'
    correct: true
  - text: 'Induction: add one more number to the list each time'
    note: Adding one at a time never deals with a list that is already infinite.
  - text: 'Cases: check rational and irrational numbers separately'
    note: The argument treats every number in the same way.
  reference_answer: It supposes that a complete list exists and builds a number that is not on it.
  difficulty: 3
- key: divisibility-do-1
  concept: divisibility
  kind: check
  dimension: application
  format: order
  prompt: 'Prove: if a divides b, and b divides c, then a divides c.'
  items:
  - Assume that a divides b, and b divides c
  - Then b = aj and c = bk for some integers j and k
  - So c = (aj)k = a(jk)
  - Since jk is an integer, a divides c
  reference_answer: Unpack both definitions with different letters, then put them together.
  difficulty: 2
- key: divisibility-do-2
  concept: divisibility
  kind: check
  dimension: application
  format: sort
  prompt: Which are prime?
  groups:
    Prime:
    - '2'
    - '13'
    - '29'
    Not prime:
    - '1'
    - '21'
    - '51'
  reference_answer: 21 = 3 × 7, and 51 = 3 × 17. The number 1 is left out by definition, so that factorisations
    are unique.
  difficulty: 2
- key: divisibility-solve-3
  concept: divisibility
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Euclid's proof that the primes never run out. Find the wrong line and fix it.
  lines:
  - Suppose p, q and r are all the primes
  - Let N = pqr + 1
  - N must itself be a prime
  - p, q and r each leave the remainder 1, so none of them divides N
  - So a prime is missing from the list
  wrong: 2
  fix: Some prime divides N
  decoys:
  - N must be larger than every prime
  - None of the primes divides pqr
  reference_answer: N may be prime or not. Either way it has a prime divisor, and that one is not in the list.
  difficulty: 2
- key: countable-sets-do-1
  concept: countable-sets
  kind: check
  dimension: application
  format: sort
  prompt: Can the elements be put in a list, one after another?
  groups:
    Countable:
    - The integers
    - The fractions
    - The even numbers
    Uncountable:
    - The real numbers
    - All sets of natural numbers
  reference_answer: A list reaches each element after finitely many steps. For the reals, every list misses some.
  difficulty: 2
- key: countable-sets-do-2
  concept: countable-sets
  kind: check
  dimension: application
  format: order
  prompt: Put Cantor's diagonal argument in order.
  items:
  - Suppose that some list holds every real number between 0 and 1
  - Build a new number, digit by digit
  - Make digit n different from digit n of the nth number in the list
  - The new number differs from every number in the list
  - So the list was not complete
  reference_answer: Whatever the list is, the new number is not on it.
  difficulty: 2
- key: countable-sets-solve-3
  concept: countable-sets
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Match the natural numbers 0, 1, 2, 3, 4 with the integers 0, 1, -1, 2, -2.
  text: The number 3 goes to {{2}}, and 4 goes to {{-2}}. The next number, 5, goes to {{3}}. Every integer appears
    {{exactly once}}, so the integers are countable.
  decoys:
  - '5'
  - '-3'
  - twice
  reference_answer: Odd positions give the positive integers, and even positions give the others.
  difficulty: 2
- key: divisibility-distinguish-1
  concept: divisibility
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You know that 6 divides $n$. What follows?
  groups:
    Must be true:
    - 3 divides $n$
    - 6 divides $5n$
    - 12 divides $2n$
    May be false:
    - 12 divides $n$
    - 4 divides $n$
  reference_answer: Write $n = 6k$. Then $n = 3(2k)$, $5n = 6(5k)$ and $2n = 12k$. But $n = 6$ is not divisible
    by 4 or by 12.
  difficulty: 3
- key: divisibility-transfer-1
  concept: divisibility
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A computer makes a backup every 12 hours and looks for updates every 18 hours. Both have just started
    at the same moment. After how many hours do they start together again?
  answer: 36
  tolerance: 0
  unit: hours
  reference_answer: The number must be divisible by 12 and by 18. As $12 = 2^2 \cdot 3$ and $18 = 2 \cdot 3^2$,
    it needs $2^2 \cdot 3^2 = 36$. Multiplying 12 by 18 also gives such a moment, but not the first one.
  difficulty: 3
- key: countable-sets-distinguish-1
  concept: countable-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these infinite sets can be put in a list?
  groups:
    Countable:
    - All texts of finite length
    - All pairs of whole numbers
    Uncountable:
    - All endless rows of 0 and 1
    - All points on a line
  reference_answer: 'List the texts by length, and within one length by the alphabet. For the endless rows, Cantor''s
    trick works: change the $n$th sign of the $n$th row.'
  difficulty: 4
- key: countable-sets-transfer-1
  concept: countable-sets
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'Each program is a text of finite length. Each set of whole numbers gives a yes or no question: is $n$
    in the set? What follows for the questions that programs can answer?'
  options:
  - text: Each question has a program, as both are infinite
    note: Two infinite sets need not have the same size.
  - text: There are more programs than questions
    note: It is the other way round. Which of the two can be put in a list?
  - text: Some questions are answered by no program
    correct: true
  reference_answer: The programs can be put in a list, and the sets of whole numbers cannot. So there are too few
    programs. You have just shown, without looking at any computer, that computers have limits.
  difficulty: 5
---

## Numbers taken apart {#divisibility}
<!-- locator: Idea 1 -->
<!-- concept: divisibility -->
<!-- level: beginner -->

12 is 3 times 4, so 3 divides 12 with nothing left over.

Keep taking a number apart and you reach pieces that cannot be split: the **primes**. 12 = 2 × 2 × 3. Whichever way you begin, you end with the same primes. They are like the atoms of numbers.

Do the primes ever run out? No. Euclid gave a short proof over two thousand years ago. Whatever list of primes you hand me, I can make a number that none of them divides.

<!-- level: intermediate -->

$a \mid b$ ("$a$ divides $b$") means that there is an integer $k$ with $b = ak$. To use it, give $k$ a name. To prove it, find $k$.

If $a \mid b$ and $a \mid c$, then $a \mid b + c$: write $b = aj$ and $c = ak$. Then $b + c = a(j + k)$.

**There are infinitely many primes.** Suppose $p_1, \dots, p_n$ were all of them. Let $N = p_1 p_2 \cdots p_n + 1$. Some prime divides $N$. But each $p_i$ leaves the remainder 1. So that prime was not in the list. Contradiction.

<!-- level: advanced -->

$N$ itself need not be prime: $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \cdot 509$. The proof says only that some prime outside the list divides it.

That factorisation into primes is *unique* is deeper than that it exists. The key is Euclid's lemma: if a prime $p$ divides $ab$, it divides $a$ or $b$. The lemma can fail in other number systems. Among numbers $a + b\sqrt{-5}$, we have $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$, two different factorisations.


## Some infinities are bigger {#countable-sets}
<!-- locator: Idea 2 -->
<!-- concept: countable-sets -->
<!-- level: beginner -->

How do you compare two crowds without counting? Pair them up. If each person in one crowd gets a partner in the other and nobody is left, the crowds are the same size.

Do this with infinite sets, and strange things happen. Pair 1 with 2, 2 with 4, 3 with 6, and so on. There are as many even numbers as whole numbers!

So are all infinities the same? No. The decimals between 0 and 1 cannot be put in a list. Whatever list you try, there is always one missing.

<!-- level: intermediate -->

Two sets have the same size if some function between them is one-to-one and onto. A set is **countable** if it is finite or has the same size as the natural numbers.

The integers are countable: 0, 1, -1, 2, -2, and so on. So are the rational numbers.

**The reals are not** (Cantor's diagonal argument). Suppose a list held all the decimals between 0 and 1. Build a new one: make its first digit different from the first digit of the first number, its second digit different from the second digit of the second, and so on. It differs from every number in the list. So the list was not complete.

<!-- level: advanced -->

A detail in the diagonal argument: some numbers have two decimal forms, such as 0.4999... and 0.5. Avoid the digits 0 and 9 when you build the new number, and the problem goes away.

Cantor's theorem goes further. No set $A$ can be mapped onto its set of subsets. Given $f$, look at $\{x \in A : x \notin f(x)\}$: it cannot be $f(a)$ for any $a$. So there is no largest infinity. Whether there is a size strictly between the naturals and the reals, the **continuum hypothesis**, can be neither proved nor disproved from the usual axioms.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapters 7 and 8: Number theory, and Infinite sets.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: see the chapters on divisibility and on cardinality.
