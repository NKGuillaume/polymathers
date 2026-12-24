---
slug: quantified-statements
title: Every and some
objectives:
- Read and write statements with "for all" and "there exists"
- Negate a statement with quantifiers
concepts:
- quantifiers
- negating-quantifiers
exercises:
- key: quantifiers-recall-1
  concept: quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "there exists x with P(x)" claim?
  options:
  - text: P holds for at least one x
    correct: true
  - text: P holds for exactly one x
    note: '"Exists" does not limit the number. Exactly one is a stronger claim.'
  - text: P holds for most values of x
    note: One single case is enough.
  reference_answer: One case makes it true. More cases are allowed.
  difficulty: 1
- key: quantifiers-recall-2
  concept: quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which one says that a single key opens every door?
  options:
  - text: There is a key that opens every door there is
    correct: true
  - text: For every door, there is a key that opens it
    note: Here each door may need its own key.
  - text: For every key, there is a door that it opens
    note: This is about keys that open something, not about one master key.
  reference_answer: The key is chosen first, so the same key must work for all the doors.
  difficulty: 1
- key: quantifiers-apply-1
  concept: quantifiers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In the integers, which statement is true?
  options:
  - text: For every x there is a y with x + y = 0
    correct: true
  - text: There is a y such that for every x, x + y = 0
    note: One y would have to work for all x. But y = -1 works only for x = 1.
  - text: For every x and every y, x + y = 0
    note: Take x = 1 and y = 1.
  reference_answer: Given x, choose y = -x. The choice depends on x, and that order allows it.
  difficulty: 2
- key: negating-quantifiers-recall-1
  concept: negating-quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the negation of "every swan is white"?
  options:
  - text: Some swan is not white
    correct: true
  - text: No swan is white
    note: This is too strong. One swan of another colour is enough.
  - text: Some swan is white
    note: This does not deny the claim at all.
  reference_answer: '"Not all" means that at least one fails.'
  difficulty: 1
- key: negating-quantifiers-recall-2
  concept: negating-quantifiers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you need to disprove "for all x, P(x)"?
  options:
  - text: One x for which P fails
    correct: true
  - text: A proof that P fails for every x
    note: That would show much more than you need.
  - text: Many values of x for which P holds
    note: Cases where it holds never disprove it.
  reference_answer: One counterexample is enough.
  difficulty: 1
- key: negating-quantifiers-apply-1
  concept: negating-quantifiers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: What is the negation of "for every lock there is a key that opens it"?
  options:
  - text: There is a lock that no key opens
    correct: true
  - text: For every lock there is a key that does not open it
    note: Such a lock may still have another key that does open it.
  - text: There is a key that opens no lock
    note: The claim was about locks, not about keys.
  reference_answer: The "not" turns "every lock" into "some lock", and "there is a key" into "no key" (every key
    fails).
  difficulty: 2
- key: negating-quantifiers-connect-1
  concept: negating-quantifiers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"If n is prime, then n is odd" is claimed for every integer n. What does a counterexample look like?'
  options:
  - text: An n that is prime and not odd
    correct: true
  - text: An n that is odd and not prime
    note: Here the condition fails, so the claim is not tested. Try n = 9.
  - text: An n that is neither prime nor odd
    note: The condition fails again, so the claim still stands.
  reference_answer: Negating "for all" gives "there exists", and negating "if P then Q" gives "P and not Q". Here
    n = 2 does it.
  difficulty: 3
- key: quantifiers-do-1
  concept: quantifiers
  kind: check
  dimension: application
  format: sort
  prompt: Match each sentence to its form.
  groups:
    For all:
    - Every triangle has three sides
    - No prime above 2 is even
    There exists:
    - Some number is its own square
    - At least one door is open
  reference_answer: '"No x is P" speaks about every x: each one is not P.'
  difficulty: 2
- key: quantifiers-do-2
  concept: quantifiers
  kind: check
  dimension: application
  format: blanks
  prompt: Fill in the quantifiers for the integers, so that the statement is true.
  text: '{{For every}} x {{there is}} a y with y > x. The other order would be {{false}}.'
  decoys:
  - For no
  - also true
  reference_answer: For each x, take y = x + 1. But no single y is larger than all integers.
  difficulty: 2
- key: quantifiers-solve-3
  concept: quantifiers
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put these claims about a class in order, from the weakest to the strongest.
  items:
  - At least one student passed
  - At least two students passed
  - Every one of the 30 students passed
  reference_answer: Each claim implies the ones before it.
  difficulty: 2
- key: negating-quantifiers-do-1
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: sort
  prompt: What is the correct denial of each claim?
  groups:
    Denies "all dogs bark":
    - Some dog does not bark
    Denies "some dog barks":
    - No dog barks
  reference_answer: '"Not all" gives "some do not". "Not some" gives "none".'
  difficulty: 2
- key: negating-quantifiers-do-2
  concept: negating-quantifiers
  kind: check
  dimension: application
  format: order
  prompt: Move the "not" inwards through "not (for all x there is a y with x < y)".
  items:
  - Not (for all x there is a y with x < y)
  - There is an x such that not (there is a y with x < y)
  - There is an x such that for all y, not (x < y)
  - There is an x such that for all y, x is at least y
  reference_answer: At each quantifier, "all" and "there is" swap, and the "not" moves on.
  difficulty: 2
- key: negating-quantifiers-solve-3
  concept: negating-quantifiers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line and fix it.
  lines:
  - 'Claim: every prime number is odd.'
  - To disprove it, show that no prime number is odd.
  - The number 2 does this.
  wrong: 1
  fix: To disprove it, show one prime number that is not odd.
  decoys:
  - To disprove it, show one odd number that is not prime.
  - To disprove it, show one prime number that is odd.
  reference_answer: One counterexample is enough. It has to be prime and not odd.
  difficulty: 2
- key: quantifiers-distinguish-1
  concept: quantifiers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Are these claims about integers true?
  groups:
    'True':
    - For every x there is a y with y < x
    - There is a y such that xy = 0 for every x
    'False':
    - There is a y such that y < x for every x
    - For every x there is a y with xy = 1
  reference_answer: Read from left to right. In the first, y may be x - 1. In the second, y = 0 works for all x
    at once. No integer lies below all others, and 2y = 1 has no whole solution.
  difficulty: 3
- key: quantifiers-transfer-1
  concept: quantifiers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A: for every file there is a server that holds a copy. B: there is a server that holds a copy of every
    file. After a fire, a single server is left, and you want to restore everything. Which promise is needed about
    that server?'
  options:
  - text: A, since every file is somewhere
    note: The copies may lie on different servers, and those are gone.
  - text: The one in B
    correct: true
  - text: Either one, as they say the same
    note: In A, the server may depend on the file.
  reference_answer: B chooses the server first, and then it must work for all files. A chooses the file first. The
    order of the quantifiers decides whether your data survive.
  difficulty: 3
- key: negating-quantifiers-distinguish-1
  concept: negating-quantifiers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'There are several tests and several computers. Claim: "Every test passes on at least one computer." Which
    findings disprove it?'
  groups:
    Disproves it:
    - One test fails on all computers
    Does not disprove it:
    - One test fails on one computer
    - One computer fails all the tests
  reference_answer: 'The negation is: there is a test that fails on every computer. In the last case, all the tests
    may still pass on another computer.'
  difficulty: 3
- key: negating-quantifiers-transfer-1
  concept: negating-quantifiers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: In Python, `all(x > 0 for x in xs)` is true if every number in the list `xs` is above 0. It gives `False`.
    What do you know?
  options:
  - text: No number in the list is above 0
    note: One bad number is enough to spoil "all".
  - text: The list is empty
    note: For an empty list, nothing breaks the rule, so `all` gives `True`.
  - text: Some number in the list is 0 or less
    correct: true
  reference_answer: '"Not all are above 0" means "at least one is not above 0". A list such as 5, -1, 8 gives `False`.'
  difficulty: 3
---

## The order of the words matters {#quantifiers}
<!-- locator: Idea 1 -->
<!-- concept: quantifiers -->
<!-- level: beginner -->

Two sentences:

1. Everybody loves somebody.
2. There is somebody whom everybody loves.

They sound alike. In the first, each person may love a different one. In the second, one single person is loved by all.

Mathematics is strict about this. "For all" speaks of every case. "There exists" says that at least one case can be found. Changing their order usually changes the meaning.

<!-- level: intermediate -->

We write $\forall x$ for "for all $x$" and $\exists x$ for "there exists $x$". What $x$ ranges over is called the **universe**. Always make it clear: $\exists x\,(x^2 = 2)$ is true for real numbers and false for integers.

With two quantifiers, read from left to right. A later choice may depend on the earlier ones.

- $\forall x\,\exists y\,(y > x)$: every number has a larger one. True for integers.
- $\exists y\,\forall x\,(y > x)$: one number is larger than all. False.

<!-- level: advanced -->

Swapping two quantifiers of the *same* kind changes nothing. Swapping $\forall x\,\exists y$ to $\exists y\,\forall x$ makes a stronger claim: a single $y$ must now work for all $x$. The stronger form always implies the weaker one, never the reverse in general.

Analysis is full of this distinction. A function is continuous on a set if for each $\varepsilon$ and each point there is a suitable $\delta$. It is *uniformly* continuous if one $\delta$ serves all points at once. The two definitions have the same parts in a different order.


## How to say no to "all" {#negating-quantifiers}
<!-- locator: Idea 2 -->
<!-- concept: negating-quantifiers -->
<!-- level: beginner -->

A friend claims: "All my friends live in Paris." To prove them wrong, you do not need to show that *none* do. One friend in Rome is enough.

So "not all" means "at least one is not".

The other way round: "Some student cheated." To deny it, you must clear everybody: "Every student did *not* cheat."

When a "not" passes a quantifier, "all" becomes "some" and "some" becomes "all".

<!-- level: intermediate -->

The two laws:

- $\neg\forall x\,P(x)$ is equivalent to $\exists x\,\neg P(x)$
- $\neg\exists x\,P(x)$ is equivalent to $\forall x\,\neg P(x)$

For longer statements, move the "not" inwards one step at a time. The negation of $\forall x\,\exists y\,(x < y)$ becomes $\exists x\,\neg\exists y\,(x < y)$, then $\exists x\,\forall y\,\neg(x < y)$, and finally $\exists x\,\forall y\,(x \geq y)$.

A single $x$ with $\neg P(x)$ is called a **counterexample** to $\forall x\,P(x)$.

<!-- level: advanced -->

These are De Morgan's laws again. Over a finite universe, $\forall x\,P(x)$ is a long "and", and $\exists x\,P(x)$ is a long "or".

Restricted quantifiers need care. "Every prime above 2 is odd" is $\forall x\,(x \text{ is a prime above } 2 \to x \text{ is odd})$. Its negation uses "and": there is an $x$ that is a prime above 2 *and* is not odd. A claim about every element of an empty set is true, since no counterexample can exist.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 2: Quantificational logic.
- [Open Logic Project](https://openlogicproject.org/): see the part on first-order logic.
