---
slug: quantifiers-and-cases
title: Proving "all", "some" and "either"
objectives:
- Prove a "for all" statement with an arbitrary element
- Split a proof into cases that cover everything
concepts:
- quantifier-proofs
- proof-by-cases
exercises:
- key: quantifier-proofs-recall-1
  concept: quantifier-proofs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you start a proof of "for all x, P(x)"?
  options:
  - text: Let x be arbitrary
    correct: true
  - text: Choose a convenient value for x
    note: That proves the claim only for that value.
  - text: Check several values of x
    note: However many you check, more remain.
  reference_answer: If nothing special was assumed about x, the argument covers every x.
  difficulty: 1
- key: quantifier-proofs-recall-2
  concept: quantifier-proofs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is enough to prove "there exists x with P(x)"?
  options:
  - text: One value, with a check that P holds for it
    correct: true
  - text: An argument about an arbitrary x
    note: That proves "for all", which you do not need.
  - text: A proof that P cannot fail for every x, in all cases
    note: This would be more work than necessary. One example does it.
  reference_answer: Existence needs just one witness.
  difficulty: 1
- key: quantifier-proofs-apply-1
  concept: quantifier-proofs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You prove "for every x there is a y with y = 2x". How do you choose y?
  options:
  - text: After x, as twice that x
    correct: true
  - text: Before x, as one fixed number
    note: Then the same y would have to work for every x.
  - text: As an arbitrary number
    note: An arbitrary y will usually not equal 2x.
  reference_answer: The order "for every x there is a y" lets y depend on x.
  difficulty: 2
- key: proof-by-cases-recall-1
  concept: proof-by-cases
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must the cases in a proof by cases do?
  options:
  - text: Cover every possibility
    correct: true
  - text: Never overlap with each other
    note: Overlapping is harmless. A gap is not.
  - text: Be only two in number
    note: You may use as many as you need.
  reference_answer: If one possibility is missing, the proof does not cover it.
  difficulty: 1
- key: proof-by-cases-recall-2
  concept: proof-by-cases
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You know "P or Q" and want to prove R. What do you have to do?
  options:
  - text: Prove R from P, and prove R from Q
    correct: true
  - text: Prove R from whichever of the two is easier
    note: The other one might be the true one.
  - text: Prove both P and Q first
    note: You know only that at least one holds.
  reference_answer: You do not know which one holds, so both roads must lead to R.
  difficulty: 1
- key: proof-by-cases-apply-1
  concept: proof-by-cases
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which split into cases works for a claim about every integer n?
  options:
  - text: n = 3k, or n = 3k + 1, or n = 3k + 2
    correct: true
  - text: n is prime, or n is even
    note: Where is 9? It is neither.
  - text: n is positive, or n is negative
    note: Zero is missing.
  reference_answer: Every integer leaves the remainder 0, 1 or 2 when it is divided by 3.
  difficulty: 2
- key: quantifier-proofs-connect-1
  concept: quantifier-proofs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You prove "for every integer n, n² + n is even" by cases. In what order do the steps come?
  options:
  - text: Let n be arbitrary, then split into even and odd
    correct: true
  - text: Split into even and odd numbers, then choose an example of each
    note: Two examples do not cover all the even and odd numbers.
  - text: Choose n = 1 and n = 2, since they are odd and even
    note: These are examples, not arbitrary elements.
  reference_answer: The goal starts with "for every", so take an arbitrary n. The cases then cover whatever it may
    be.
  difficulty: 3
- key: quantifier-proofs-do-1
  concept: quantifier-proofs
  kind: check
  dimension: application
  format: sort
  prompt: How would you prove each claim?
  groups:
    Let x be arbitrary:
    - Every multiple of 4 is even
    - The square of any real number is at least 0
    Give one example:
    - Some prime number is even
    - There is a number equal to its own square
  reference_answer: For "all", argue about a mystery element. For "some", show one that works.
  difficulty: 2
- key: quantifier-proofs-do-2
  concept: quantifier-proofs
  kind: check
  dimension: application
  format: order
  prompt: 'Prove: for every integer x there is an integer y with x + y = 10.'
  items:
  - Let x be an arbitrary integer
  - Choose y = 10 - x
  - Then x + y = x + (10 - x) = 10
  - So such a y exists for every x
  reference_answer: First x, then y. The choice of y may use x.
  difficulty: 2
- key: quantifier-proofs-solve-3
  concept: quantifier-proofs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Prove: every multiple of 6 is a multiple of 3. Find the wrong line and fix it.'
  lines:
  - Let n = 12
  - Then n = 6k for some integer k
  - So n = 3(2k)
  - Therefore n is a multiple of 3
  wrong: 0
  fix: Let n be an arbitrary multiple of 6
  decoys:
  - Let n be a multiple of 3
  - Let n = 12 or n = 18
  reference_answer: A proof about 12 covers only 12. The rest of the proof already works for any multiple of 6.
  difficulty: 2
- key: proof-by-cases-do-1
  concept: proof-by-cases
  kind: check
  dimension: application
  format: sort
  prompt: Do these cases cover every integer?
  groups:
    Cover everything:
    - Even, or odd
    - Below 5, or at least 5
    Leave a gap:
    - Positive, or negative
    - Prime, or even
  reference_answer: Zero is neither positive nor negative. The number 9 is neither prime nor even.
  difficulty: 2
- key: proof-by-cases-do-2
  concept: proof-by-cases
  kind: check
  dimension: application
  format: order
  prompt: Prove that n² + n is always even.
  items:
  - Let n be an arbitrary integer, so n is even or odd
  - 'Case 1: n is even, so n² and n are both even, and so is the sum'
  - 'Case 2: n is odd, so n² and n are both odd, and the sum is even'
  - The sum is even in both cases, so it is always even
  reference_answer: The cases cover every integer, and both reach the goal.
  difficulty: 2
- key: proof-by-cases-solve-3
  concept: proof-by-cases
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You know that x < 0 or x > 2, and must show that x² > 2x.
  text: 'Case 1: x < 0. Then x² is {{positive}} and 2x is {{negative}}, so x² > 2x. Case 2: x > 2. Multiply both
    sides by x. This keeps the {{direction}} of the sign, since x is above 0, and gives x² > 2x.'
  decoys:
  - zero
  - size
  reference_answer: In each case the goal is reached in its own way.
  difficulty: 2
- key: quantifier-proofs-distinguish-1
  concept: quantifier-proofs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What do you need to settle each claim about a program?
  groups:
    An argument about every case:
    - It never gives back a negative number
    - No input makes it run for ever
    One example is enough:
    - Some input makes it crash
    - It does not always give the right answer
  reference_answer: The first two say "for all inputs". The last two say "there is an input", and one such input
    settles them. This is why a test can show that a program has a mistake, but hardly ever that it has none.
  difficulty: 3
- key: quantifier-proofs-transfer-1
  concept: quantifier-proofs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'In a game you move second. Somebody claims: "For every first move there is a reply that wins." You want
    to prove it. What must you give?'
  options:
  - text: One reply that you fix before the game
    note: That would be the stronger claim "there is a reply that wins against every move".
  - text: A reply to the strongest first move
    note: The claim is about every move, also the odd ones.
  - text: A winning reply to each possible first move
    correct: true
  reference_answer: Let the first move be arbitrary, and choose the reply after it. The reply may depend on the
    move. Programs that play games search in just this way.
  difficulty: 3
- key: proof-by-cases-distinguish-1
  concept: proof-by-cases
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which splits of the real numbers may be used for a proof by cases?
  groups:
    Complete, without overlap:
    - x < 0, x = 0, x > 0
    Complete, with overlap:
    - x ≤ 0, x ≥ 0
    - x < 5, x > 2
    Not complete:
    - x < 1, x > 1
  reference_answer: 'Overlap is harmless, since a number is just treated twice. A gap is fatal: the last split forgets
    x = 1.'
  difficulty: 3
- key: proof-by-cases-transfer-1
  concept: proof-by-cases
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A program finds the ticket price from the age, a whole number. Every visitor must get exactly one price.
    One line leaves a gap. Find it and fix it.
  lines:
  - 'Under 6: free'
  - 'From 6 to 17: half price'
  - 'Over 18: full price'
  wrong: 2
  fix: '18 or over: full price'
  decoys:
  - '17 or over: full price'
  - 'Over 19: full price'
  replies:
  - piece: '17 or over: full price'
    note: Then a visitor of 17 gets two prices.
  - piece: 'Over 19: full price'
    note: Now both 18 and 19 are left out.
  reference_answer: Somebody who is exactly 18 fits none of the lines. Cases must cover everything, in a program
    as in a proof. Mistakes at the border are among the most common in programming.
  difficulty: 3
---

## Pick one, but pick it blindly {#quantifier-proofs}
<!-- locator: Idea 1 -->
<!-- concept: quantifier-proofs -->
<!-- level: beginner -->

How could you check something about *every* number? There is no end to them.

The trick: let somebody else choose. "Give me any even number you like. I will not look." If your argument works without knowing which one it is, it works for all.

To prove that *some* thing exists, the job is different. Just show one.

So: for "all", take a mystery element. For "some", bring an example.

<!-- level: intermediate -->

**To prove $\forall x\,P(x)$:** let $x$ be arbitrary, and prove $P(x)$. You may use only what is true of every element.

**To prove $\exists x\,P(x)$:** find a value and check that it works. How you found it need not appear in the proof.

For $\forall x\,\exists y\,(y > x)$ over the integers: let $x$ be arbitrary. Choose $y = x + 1$. Then $y > x$. Note that $y$ was chosen *after* $x$, so it may depend on $x$.

<!-- level: advanced -->

Givens work the other way round. From a given $\forall x\,P(x)$ you may plug in any value you like. From a given $\exists x\,P(x)$ you may only give a name to some element, say $x_0$, about which you know nothing except $P(x_0)$. Using the same name for two different existence claims is a classic error.

To prove that exactly one $x$ has $P$, there are two parts: existence, and uniqueness. For uniqueness, assume that $y$ and $z$ both have the property and show that $y = z$.


## Cover every door {#proof-by-cases}
<!-- locator: Idea 2 -->
<!-- concept: proof-by-cases -->
<!-- level: beginner -->

You want to show that you will be home by eight. "If I catch the bus, I arrive at 7:30. If I miss it, I walk, and arrive at 7:50. Either way, I am home by eight."

That is proof by cases. You do not know which one will happen, but you know that one of them must. In each, you reach the same end.

Two things to check. Do the cases cover *everything*? And did you finish *every* case?

<!-- level: intermediate -->

If a given has the form $P \lor Q$, do two proofs: one assuming $P$, one assuming $Q$. Both must reach the goal.

You can also make your own cases, as long as they cover every possibility. Any integer is even or odd. Any real number is negative, zero or positive.

To show that $n^2 + n$ is even: if $n$ is even, both terms are even. If $n$ is odd, both terms are odd, and the sum of two odd numbers is even.

**To prove a goal of the form $P \lor Q$:** assume that $P$ is false, and prove $Q$.

<!-- level: advanced -->

Cases may overlap. That costs nothing. Leaving a gap is fatal. When two cases differ only by swapping names, mathematicians write "without loss of generality" and do just one. That is honest only if the situation really is symmetric in those names.

Case analysis can be pushed very far. The four colour theorem was proved in 1976 by reducing it to well over a thousand cases checked by computer. It was later checked in full by a proof assistant.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 3: Proofs.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack.
