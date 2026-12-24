---
slug: functions-in-proofs
title: Functions, up close
objectives:
- Prove that a function is one-to-one or onto, or find a counterexample
- Say when a function has an inverse
concepts:
- one-to-one-and-onto
- inverse-functions
exercises:
- key: one-to-one-and-onto-recall-1
  concept: one-to-one-and-onto
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "one-to-one" mean?
  options:
  - text: Different inputs always give different outputs
    correct: true
  - text: Every input has one output
    note: That is true of every function.
  - text: Every element of the target is an output
    note: That is "onto".
  reference_answer: No two inputs share an output.
  difficulty: 1
- key: one-to-one-and-onto-recall-2
  concept: one-to-one-and-onto
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you prove that f is onto B?
  options:
  - text: Take any b in B and find an a with f(a) = b
    correct: true
  - text: Take any a in A and work out f(a)
    note: This only shows that f gives values. It does not reach every b.
  - text: Suppose f(a) = f(b) and show that a = b
    note: That proves one-to-one.
  reference_answer: The goal starts with "for every b", so take an arbitrary b and give a suitable a.
  difficulty: 1
- key: one-to-one-and-onto-apply-1
  concept: one-to-one-and-onto
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Is f(x) = x² one-to-one and onto, as a function from the reals to the reals?
  options:
  - text: Neither of the two
    correct: true
  - text: One-to-one but not onto
    note: f(2) and f(-2) are both 4.
  - text: Onto but not one-to-one
    note: No real number has the square -1.
  reference_answer: 2 and -2 share an output, and negative numbers are never reached.
  difficulty: 2
- key: inverse-functions-recall-1
  concept: inverse-functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a function have an inverse?
  options:
  - text: When it is both one-to-one and onto
    correct: true
  - text: When it is one-to-one, even if not onto
    note: Then some elements of the target have nothing to go back to.
  - text: Whenever it is given by a formula
    note: x² has a formula, but on the reals it has no inverse.
  reference_answer: Going back must give exactly one answer for every element.
  difficulty: 1
- key: inverse-functions-recall-2
  concept: inverse-functions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is f⁻¹(f(a))?
  options:
  - text: It is a
    correct: true
  - text: It is f(a)
    note: Applying the inverse undoes f. It does not leave it in place.
  - text: It is 1 divided by a
    note: The small -1 stands for "inverse function", not for a power.
  reference_answer: The inverse undoes what f did.
  difficulty: 1
- key: inverse-functions-apply-1
  concept: inverse-functions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: f doubles a number and then adds 3. What does its inverse do?
  options:
  - text: Subtracts 3, then halves
    correct: true
  - text: Halves, then subtracts 3
    note: The last step has to be undone first.
  - text: Subtracts 3, then doubles
    note: Doubling is undone by halving.
  reference_answer: 'Undo the steps in reverse order: from 2x + 3, take away 3 and then divide by 2.'
  difficulty: 2
- key: one-to-one-and-onto-connect-1
  concept: one-to-one-and-onto
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A set of 5 people is matched to a set of 5 chairs by a function that is one-to-one. What follows?
  options:
  - text: It is onto, so it has an inverse
    correct: true
  - text: Nothing, since onto has to be checked separately
    note: For two finite sets of the same size, one gives the other.
  - text: Some chair is left empty
    note: Five people on five different chairs fill them all.
  reference_answer: With equal finite sizes, no sharing means no leftovers.
  difficulty: 3
- key: one-to-one-and-onto-do-1
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: sort
  prompt: Guests are given hotel rooms. What does each fact tell you?
  groups:
    Not one-to-one:
    - Two guests share room 4
    Not onto:
    - Room 9 is empty
    Both fail:
    - Two guests share a room, and another room is empty
  reference_answer: Sharing breaks one-to-one. An empty room breaks onto.
  difficulty: 2
- key: one-to-one-and-onto-do-2
  concept: one-to-one-and-onto
  kind: check
  dimension: application
  format: order
  prompt: Prove that f(x) = 5x - 2 is one-to-one on the reals.
  items:
  - Suppose that f(a) = f(b)
  - Then 5a - 2 = 5b - 2
  - Adding 2 gives 5a = 5b
  - Dividing by 5 gives a = b
  reference_answer: Assume equal outputs and show that the inputs were equal.
  difficulty: 2
- key: one-to-one-and-onto-solve-3
  concept: one-to-one-and-onto
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Prove that f(x) = 2x + 6 is onto the reals. Find the wrong line and fix it.
  lines:
  - Let b be an arbitrary real number
  - Choose a = 2b + 6
  - Then f(a) = 2a + 6 = b
  - So every b is an output
  wrong: 1
  fix: Choose a = (b - 6) / 2
  decoys:
  - Choose a = b / 2
  - Choose a = b - 6
  reference_answer: You need f(a) = b. Solve 2a + 6 = b for a.
  difficulty: 2
- key: inverse-functions-do-1
  concept: inverse-functions
  kind: check
  dimension: application
  format: order
  prompt: Find the inverse of f(x) = 4x + 8.
  items:
  - Write y = 4x + 8
  - 'Subtract 8: y - 8 = 4x'
  - 'Divide by 4: x = (y - 8) / 4'
  - So the inverse sends y to (y - 8) / 4
  reference_answer: Solving for x reads the function backwards.
  difficulty: 2
- key: inverse-functions-do-2
  concept: inverse-functions
  kind: check
  dimension: application
  format: blanks
  prompt: Put on socks, then shoes. Complete the rule for undoing.
  text: To undo two steps, undo the {{second}} one first. So the inverse of "f, then g" is "undo {{g}}, then undo
    {{f}}".
  decoys:
  - easier
  - both at once
  reference_answer: Shoes come off before socks.
  difficulty: 2
- key: inverse-functions-solve-3
  concept: inverse-functions
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Does each rule have an inverse?
  groups:
    Has an inverse:
    - Each citizen to their own passport number, onto the numbers in use
    - x to x + 7 on the integers
    Has no inverse:
    - Each person to their birthday
    - x to x² on the integers
  reference_answer: People share birthdays, and 3 and -3 share a square. Then there is no single way back.
  difficulty: 2
- key: one-to-one-and-onto-distinguish-1
  concept: one-to-one-and-onto
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: These rules take a number from 0, 1, 2, 3, ... to another number in this list. What are they?
  groups:
    One-to-one, not onto:
    - n goes to 2n
    - n goes to n + 5
    Onto, not one-to-one:
    - n goes to half of n, rounded down
    Both:
    - 0 and 1 change places, the rest stay
  reference_answer: Doubling misses the odd numbers. Halving with rounding reaches everything, but 6 and 7 both
    go to 3.
  difficulty: 4
- key: one-to-one-and-onto-transfer-1
  concept: one-to-one-and-onto
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A hash function turns a file of any length into 256 bits, as a kind of fingerprint. Can two different
    files have the same fingerprint?
  options:
  - text: No, as long as the function is a good one
    note: A good one makes such pairs hard to find. It cannot remove them.
  - text: Yes, since there are more files than fingerprints
    correct: true
  - text: No, since nobody has ever found such a pair
    note: Not found is not the same as not there.
  reference_answer: A function into a smaller set cannot be one-to-one. There are only $2^{256}$ fingerprints, and
    endless files. In practice this number is so large that you will not meet such a pair by accident.
  difficulty: 3
- key: inverse-functions-distinguish-1
  concept: inverse-functions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Take $f(x) = x^2$ from all real numbers to the numbers from 0 up. Take $g(x) = x^2$ from the numbers from
    0 up to the numbers from 0 up. Which one has an inverse?
  options:
  - text: Both, since the formula is the same
    note: A function is more than its formula. Which inputs are allowed?
  - text: Neither, since a square hides the sign
    note: For $g$, there is no sign to hide.
  - text: Only $g$
    correct: true
  reference_answer: For $f$, both 3 and $-3$ go to 9, and there is no way back. For $g$, the inverse is the square
    root. Leaving out some inputs can make a function one-to-one.
  difficulty: 3
- key: inverse-functions-transfer-1
  concept: inverse-functions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Before sending a file, a program makes it smaller, then encrypts it, then cuts it into packets. What must
    the receiver do, in order?
  items:
  - Put the packets together again
  - Decrypt the result
  - Bring it back to its full size
  reference_answer: The inverse of several steps undoes the last one first, like shoes before socks. This works
    only because each step can be undone.
  difficulty: 3
---

## No sharing, no leftovers {#one-to-one-and-onto}
<!-- locator: Idea 1 -->
<!-- concept: one-to-one-and-onto -->
<!-- level: beginner -->

Guests arrive at a hotel and each one is given a room.

- **One-to-one**: no two guests share a room.
- **Onto**: no room is left empty.

These are separate questions. You can have no sharing but empty rooms, or full rooms with some sharing. If both hold, guests and rooms match up perfectly, and there must be as many of one as of the other.

<!-- level: intermediate -->

Let $f: A \to B$.

- $f$ is **one-to-one** if $f(a_1) = f(a_2)$ implies $a_1 = a_2$.
- $f$ is **onto** if for every $b$ in $B$ there is an $a$ in $A$ with $f(a) = b$.

To prove that $f(x) = 3x + 1$ on the real numbers is one-to-one: suppose $3a_1 + 1 = 3a_2 + 1$. Then $a_1 = a_2$.

To prove that it is onto: let $b$ be arbitrary. Choose $a = \frac{b - 1}{3}$. Then $f(a) = b$.

<!-- level: advanced -->

Whether a function is onto depends on the target set, not only on the rule. $f(x) = x^2$ is not onto as a function from the reals to the reals, but it is onto the set of non-negative reals.

For a *finite* set $A$, a function from $A$ to itself is one-to-one exactly when it is onto. For infinite sets this breaks: $f(n) = n + 1$ on the natural numbers is one-to-one but misses 0. Dedekind used just this property to define what "infinite" means.


## The way back {#inverse-functions}
<!-- locator: Idea 2 -->
<!-- concept: inverse-functions -->
<!-- level: beginner -->

Put on your socks, then your shoes. To undo it: shoes off first, then socks. An inverse undoes a function.

But some things cannot be undone. If two guests share room 5, and I ask "who is in room 5?", there is no single answer. If room 9 is empty, there is no answer at all.

So a function can be undone only when nothing is shared and nothing is left over.

<!-- level: intermediate -->

The **inverse** $f^{-1}: B \to A$ satisfies $f^{-1}(f(a)) = a$ and $f(f^{-1}(b)) = b$. It exists exactly when $f$ is both one-to-one and onto.

To find it, solve $y = f(x)$ for $x$. For $f(x) = 3x + 1$, we get $x = \frac{y - 1}{3}$, so $f^{-1}(y) = \frac{y - 1}{3}$.

For a composition, the order turns round: $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$. Shoes come off before socks.

<!-- level: advanced -->

One-sided inverses need less. If $f$ is one-to-one and $A$ is not empty, some $g$ has $g(f(a)) = a$ for all $a$. If $f$ is onto, some $g$ has $f(g(b)) = b$ for all $b$. This second claim, for all sets, is equivalent to the axiom of choice: for each $b$ you must pick one of possibly many inputs, with no rule for doing so.

If both a left inverse and a right inverse exist, they are equal, and $f$ is one-to-one and onto.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 5: Functions.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: see the chapter on functions.
