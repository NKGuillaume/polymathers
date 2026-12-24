---
slug: induction
title: Falling dominoes
objectives:
- Write a proof by induction with a clear base case and induction step
- Decide when strong induction is needed
concepts:
- mathematical-induction
- strong-induction
exercises:
- key: mathematical-induction-recall-1
  concept: mathematical-induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two parts of a proof by induction?
  options:
  - text: The first case, and the step from n to n + 1
    correct: true
  - text: The first case, and the case n = 100
    note: No single later case covers all the others.
  - text: The step from n to n + 1, and the last case
    note: There is no last case.
  reference_answer: One push, and a rule that carries it on.
  difficulty: 1
- key: mathematical-induction-recall-2
  concept: mathematical-induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you assume in the induction step?
  options:
  - text: The claim holds for one n
    correct: true
  - text: The claim holds for every n at once
    note: That is what you want to prove.
  - text: The claim holds for n + 1
    note: That is the goal of the step.
  reference_answer: You assume one case and prove the next one.
  difficulty: 1
- key: mathematical-induction-apply-1
  concept: mathematical-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In proving that 2ⁿ > n for all n ≥ 0, you have 2ⁿ > n. What must you show next?
  options:
  - text: 2ⁿ⁺¹ > n + 1
    correct: true
  - text: 2ⁿ > n + 1
    note: Both sides must move to n + 1, the power as well.
  - text: 2ⁿ⁺¹ > n
    note: The right side must also become n + 1.
  reference_answer: Replace every n in the claim by n + 1.
  difficulty: 2
- key: strong-induction-recall-1
  concept: strong-induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What may you assume in strong induction when proving P(n)?
  options:
  - text: P(k) for every k below n
    correct: true
  - text: P(n - 1), and nothing else
    note: That is ordinary induction.
  - text: P(k) for every k above n
    note: You build upwards, so larger cases are not known yet.
  reference_answer: All the smaller cases are available, not only the last one.
  difficulty: 1
- key: strong-induction-recall-2
  concept: strong-induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is strong induction the natural choice?
  options:
  - text: When case n rests on much smaller cases
    correct: true
  - text: When the claim is about real numbers
    note: Induction works on whole numbers and similar structures.
  - text: When there is no base case to be proved
    note: The smallest case still has to hold.
  reference_answer: If n breaks into parts of unknown size, you need to know about all sizes.
  difficulty: 1
- key: strong-induction-apply-1
  concept: strong-induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Every amount of 8 cents or more can be paid with 3 and 5 cent coins. To pay n, you use a payment for n
    - 3. Which cases must be checked by hand?
  options:
  - text: 8, 9 and 10
    correct: true
  - text: Only 8
    note: Then 9 would rest on 6, and 10 on 7, which are too small.
  - text: 3 and 5
    note: The claim starts at 8.
  reference_answer: 'The step goes back by 3, so three starting cases are needed: 5+3, 3+3+3 and 5+5.'
  difficulty: 2
- key: mathematical-induction-connect-1
  concept: mathematical-induction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Someone "proves" that all numbers are equal to the next: "Assume n = n + 1. Add 1 to both sides: n +
    1 = n + 2. Done." What is wrong?'
  options:
  - text: There is no true first case
    correct: true
  - text: The induction step has a mistake in its algebra
    note: The step is correct. Adding 1 to both sides is fine.
  - text: Induction may not be used for equations
    note: It works for any statement about natural numbers.
  reference_answer: 'The rule that carries the claim on is fine, but nothing ever starts it: 0 = 1 is false.'
  difficulty: 3
- key: mathematical-induction-do-1
  concept: mathematical-induction
  kind: check
  dimension: application
  format: order
  prompt: Prove 1 + 3 + 5 + ... + (2n - 1) = n² by induction.
  items:
  - 'Base case: for n = 1, the sum is 1, and 1² = 1'
  - Assume that the sum up to 2n - 1 is n²
  - Add the next odd number, 2n + 1, to both sides
  - The right side is n² + 2n + 1 = (n + 1)²
  - So the claim holds for n + 1, and therefore for every n
  reference_answer: Check the first, assume one, prove the next.
  difficulty: 2
- key: mathematical-induction-do-2
  concept: mathematical-induction
  kind: check
  dimension: application
  format: blanks
  prompt: Name the parts.
  text: Proving P(0) is the {{base case}}. Assuming P(n) is the {{induction hypothesis}}. Proving P(n + 1) from
    it is the {{induction step}}.
  decoys:
  - counterexample
  - contrapositive
  reference_answer: 'The step proves a conditional: if P(n), then P(n + 1).'
  difficulty: 2
- key: mathematical-induction-solve-3
  concept: mathematical-induction
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Prove that 3 divides 4ⁿ - 1 for every n. Find the wrong line and fix it.
  lines:
  - 'For n = 0: 4⁰ - 1 = 0, and 3 divides 0'
  - Assume that 4ⁿ - 1 = 3k
  - Then 4ⁿ⁺¹ - 1 = 4(4ⁿ - 1)
  - This equals 3(4k + 1), so 3 divides it
  wrong: 2
  fix: Then 4ⁿ⁺¹ - 1 = 4(4ⁿ - 1) + 3
  decoys:
  - Then 4ⁿ⁺¹ - 1 = 4ⁿ - 1 + 4
  - Then 4ⁿ⁺¹ - 1 = 4(4ⁿ - 1) + 1
  reference_answer: 4(4ⁿ - 1) = 4ⁿ⁺¹ - 4, so 3 has to be added to reach 4ⁿ⁺¹ - 1.
  difficulty: 2
- key: strong-induction-do-1
  concept: strong-induction
  kind: check
  dimension: application
  format: sort
  prompt: Which kind of induction does each proof need?
  groups:
    Ordinary:
    - Case n + 1 adds one term to the sum of case n
    Strong:
    - Case n splits into two smaller cases of any size
    - Case n rests on case n - 1 and case n - 2
  reference_answer: If you need anything other than the case just before, assume all the smaller ones.
  difficulty: 2
- key: strong-induction-do-2
  concept: strong-induction
  kind: check
  dimension: application
  format: order
  prompt: Prove that every integer above 1 is a product of primes.
  items:
  - Let n > 1, and assume the claim for all smaller integers above 1
  - If n is prime, it is a product of one prime
  - If not, n = ab with a and b between 1 and n
  - By assumption, a and b are products of primes
  - So n = ab is a product of primes too
  reference_answer: The factors a and b may be far below n, so the assumption has to cover every smaller number.
  difficulty: 2
- key: strong-induction-solve-3
  concept: strong-induction
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A bar of chocolate has n squares. Prove that it always takes n - 1 breaks to separate them.
  text: A bar of 1 square needs {{0}} breaks. Break a bar of n into pieces of a and b squares. By assumption they
    need a - 1 and {{b - 1}} more breaks. With the first break, the total is {{a + b - 1}}, which is n - 1.
  decoys:
  - b
  - a + b
  - '1'
  reference_answer: 1 + (a - 1) + (b - 1) = a + b - 1 = n - 1. It never matters how you break it.
  difficulty: 2
- key: mathematical-induction-distinguish-1
  concept: mathematical-induction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The number $n^2 + n + 41$ is prime for $n = 0, 1, 2$ and so on up to $39$. Somebody has checked each of
    them. What does this tell you about $n = 40$?
  options:
  - text: It is prime too, by induction
    note: Induction needs a step that leads from one case to the next. Here there is none.
  - text: It is prime too, as 40 cases are a proof
    note: Many examples are still only examples.
  - text: Nothing
    correct: true
  reference_answer: For $n = 40$ we get $1600 + 40 + 41 = 1681 = 41 \cdot 41$, which is not prime. Forty dominoes
    were pushed over one by one, but nobody showed that they knock over the next.
  difficulty: 3
- key: mathematical-induction-transfer-1
  concept: mathematical-induction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A program starts with `total = 0`. In each turn of a loop it adds the next number of a list with $n$ numbers.
    Prove that `total` is right in the end.
  text: |-
    Before the loop, `total` is 0, the sum of no numbers. This is the {{base case}}.

    Suppose that after $k$ turns, `total` is the sum of the first $k$ numbers. This is the {{induction hypothesis}}.

    The next turn adds number {{$k + 1$}}, so the claim holds after $k + 1$ turns.

    The loop ends after $n$ turns. So `total` is the sum of {{all $n$ numbers}}.
  decoys:
  - counterexample
  - $k$
  - the first $k$ numbers
  replies:
  - piece: $k$
    gap: 3
    note: Number $k$ is already in the sum. Which one comes next?
  - piece: the first $k$ numbers
    gap: 4
    note: This was true along the way. How many turns have there been at the end?
  reference_answer: Programmers call such a claim a loop invariant. It is induction over the turns of the loop.
  difficulty: 4
- key: strong-induction-distinguish-1
  concept: strong-induction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Method A works out $2^n$ as $2 \cdot 2^{n-1}$. Method B, for even $n$, works out $2^n$ as the square of
    $2^{n/2}$, and takes one step like A if $n$ is odd. For which proof that the method is right do you need *strong*
    induction?
  options:
  - text: For A, since it takes more steps
    note: The number of steps does not matter. How far back does each step reach?
  - text: For B
    correct: true
  - text: For both, since both call themselves
    note: A rests only on the case just before.
  reference_answer: A goes back from $n$ to $n - 1$, and that is ordinary induction. B jumps from $n$ to $n / 2$,
    so you must know that all smaller cases are right.
  difficulty: 3
- key: strong-induction-transfer-1
  concept: strong-induction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Merge sort cuts a list in half, sorts each half in the same way, and merges the two. Prove that the result
    is always sorted.
  items:
  - A list with 0 or 1 numbers is sorted already
  - Take a longer list, and assume that the method sorts every shorter list
  - Both halves are shorter than the list
  - So by the assumption, both halves come out sorted
  - Merging two sorted halves gives a sorted list
  reference_answer: The halves are far smaller than the list, so knowing only about lists with one number less would
    not help. Programs that call themselves are proved right by strong induction.
  difficulty: 4
---

## One push and a rule {#mathematical-induction}
<!-- locator: Idea 1 -->
<!-- concept: mathematical-induction -->
<!-- level: beginner -->

A line of dominoes goes on for ever. How do you know that they will all fall?

You need just two facts:

1. The first one falls.
2. Whenever one falls, it knocks over the next.

Induction proves things about *all* whole numbers in this way. Show that the first case is true. Then show that whenever one case is true, so is the next.

You never prove that domino 500 falls on its own. You prove that nothing can stop it.

<!-- level: intermediate -->

To prove $\forall n\,P(n)$ over the natural numbers:

- **Base case:** prove $P(0)$ (or the first case you need).
- **Induction step:** let $n$ be arbitrary, assume $P(n)$, and prove $P(n + 1)$.

The assumption $P(n)$ is the **induction hypothesis**.

Example: $1 + 2 + \dots + n = \frac{n(n+1)}{2}$. For $n = 1$, both sides are 1. Assume it for $n$. Then $1 + \dots + n + (n + 1) = \frac{n(n+1)}{2} + (n + 1) = \frac{(n+1)(n+2)}{2}$, which is the formula for $n + 1$.

<!-- level: advanced -->

Assuming $P(n)$ is not circular. You assume it for one arbitrary $n$, to prove a conditional: $P(n) \to P(n+1)$.

Both parts are essential. "$n = n + 1$" has a perfect induction step (add 1 to both sides) but no base case. "All horses have the same colour" has a base case, for one horse, but the step fails from 1 to 2, because the two groups of horses do not overlap.

Induction is equivalent to the well-ordering principle: every non-empty set of natural numbers has a smallest element.


## Using everything so far {#strong-induction}
<!-- locator: Idea 2 -->
<!-- concept: strong-induction -->
<!-- level: beginner -->

Sometimes the domino just before is not the one you need.

You want to break a chocolate bar with 12 squares into single squares. You break it into a piece of 5 and a piece of 7. To go on, you need to know about 5 and about 7, not about 11.

Strong induction lets you use *all* the smaller cases. "Suppose that everything below n is fine. Then n is fine too."

<!-- level: intermediate -->

To prove $\forall n\,P(n)$ by strong induction: let $n$ be arbitrary, assume $P(k)$ for **every** $k < n$, and prove $P(n)$.

Example: every integer $n > 1$ is a product of primes. Assume that it holds for all smaller integers above 1. If $n$ is prime, we are done. If not, $n = ab$ with $1 < a, b < n$. By the assumption both $a$ and $b$ are products of primes, so $n$ is too.

Here $a$ and $b$ could be any smaller numbers. Knowing only about $n - 1$ would not help.

<!-- level: advanced -->

There seems to be no base case. It is hidden: for the smallest $n$ there is nothing below, so $P(n)$ has to be proved from nothing. In practice you often treat a few small cases separately.

Strong induction proves nothing that ordinary induction cannot: apply ordinary induction to "$P(k)$ holds for all $k \leq n$". It is only more convenient. The idea also extends beyond numbers. Structural induction on trees and formulas, used to reason about programs, assumes the claim for all the parts of an object.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 6: Mathematical induction.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: see the chapter on induction.
