---
slug: basic-proofs
title: Your first proof strategies
objectives:
- Prove a conditional directly or by its contrapositive
- Use proof by contradiction
concepts:
- direct-proof
- proof-by-contradiction
exercises:
- key: direct-proof-recall-1
  concept: direct-proof
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a direct proof of "if P then Q" begin?
  options:
  - text: Assume that P is true
    correct: true
  - text: Assume that Q is true
    note: Q is what you must show. Assuming it proves nothing.
  - text: Show that P is true
    note: You need not show P. The claim is only about what follows if it holds.
  reference_answer: P becomes a given and Q becomes the goal.
  difficulty: 1
- key: direct-proof-recall-2
  concept: direct-proof
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you assume in a proof by the contrapositive of "if P then Q"?
  options:
  - text: Q is false
    correct: true
  - text: P is false
    note: That is where the proof should end, not begin.
  - text: Both P and Q are false
    note: You assume only one of them and derive the other.
  reference_answer: The contrapositive is "if not Q then not P", so you assume not Q.
  difficulty: 1
- key: direct-proof-apply-1
  concept: direct-proof
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: To prove "if 3n + 2 is odd, then n is odd", which start leads straight to the end?
  options:
  - text: Assume n is even, so n = 2k
    correct: true
  - text: Assume n is odd, so n = 2k + 1
    note: That is the conclusion. You may not assume it.
  - text: Assume 3n + 2 is even
    note: This is the opposite of the condition, and says nothing about the claim.
  reference_answer: 'By the contrapositive: 3(2k) + 2 = 2(3k + 1) is even.'
  difficulty: 2
- key: proof-by-contradiction-recall-1
  concept: proof-by-contradiction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the first step of a proof of P by contradiction?
  options:
  - text: Suppose that P is false
    correct: true
  - text: Suppose that P is true
    note: Then P would be assumed, not proved.
  - text: Look for an example where P holds
    note: An example does not prove a general claim.
  reference_answer: You suppose the opposite and show that it cannot be.
  difficulty: 1
- key: proof-by-contradiction-recall-2
  concept: proof-by-contradiction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What ends a proof by contradiction?
  options:
  - text: A statement and its opposite both follow
    correct: true
  - text: The goal has been reached from the givens
    note: That is how a direct proof ends.
  - text: One example has been checked
    note: Checking an example does not give a contradiction.
  reference_answer: Two opposite statements cannot both be true, so the assumption was false.
  difficulty: 1
- key: proof-by-contradiction-apply-1
  concept: proof-by-contradiction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: To show that there is no largest integer, what should you suppose?
  options:
  - text: That some integer N is the largest
    correct: true
  - text: That no integer is the largest
    note: This is what you want to prove.
  - text: That every integer is the largest
    note: This is not the negation of the claim.
  reference_answer: Suppose N is the largest. But N + 1 is larger. Contradiction.
  difficulty: 2
- key: direct-proof-connect-1
  concept: direct-proof
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A proof supposes P and not Q, never uses P until the last line, and there reaches "not P". What is the
    simplest way to write it?
  options:
  - text: As a proof by the contrapositive
    correct: true
  - text: As a direct proof that starts from P
    note: P was never used, so it cannot carry a direct proof.
  - text: As two separate proofs by cases
    note: There is only one line of reasoning here.
  reference_answer: It really shows "if not Q then not P". The contradiction only adds a detour.
  difficulty: 3
- key: direct-proof-do-1
  concept: direct-proof
  kind: check
  dimension: application
  format: order
  prompt: 'Prove: if n is even, then n² is even. Put the steps in order.'
  items:
  - Assume that n is even
  - Then n = 2k for some integer k
  - So n² = 4k² = 2(2k²)
  - Therefore n² is even
  reference_answer: Assume the condition, unpack its definition, calculate, and pack the result into the definition
    again.
  difficulty: 2
- key: direct-proof-do-2
  concept: direct-proof
  kind: check
  dimension: application
  format: sort
  prompt: You want to prove "if P then Q". What may you use, and what must you reach?
  groups:
    Direct proof:
    - Assume P, reach Q
    Contrapositive:
    - Assume not Q, reach not P
    Not a valid proof:
    - Assume Q, reach P
  reference_answer: The last one proves the converse, which is a different claim.
  difficulty: 2
- key: direct-proof-solve-3
  concept: direct-proof
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'Prove: if n is odd, then n² is odd. Find the wrong line and fix it.'
  lines:
  - Assume that n is odd, so n = 2k + 1
  - Then n² = 4k² + 1
  - This is 2 times an integer, plus 1
  - Therefore n² is odd
  wrong: 1
  fix: Then n² = 4k² + 4k + 1
  decoys:
  - Then n² = 2k² + 1
  - Then n² = 4k² + 2k + 1
  reference_answer: (2k + 1)² has a middle term, 4k. The conclusion was true, but the step was not.
  difficulty: 3
- key: proof-by-contradiction-do-1
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: order
  prompt: Prove that there is no largest integer. Put the steps in order.
  items:
  - Suppose that there is a largest integer, N
  - Then N + 1 is an integer too
  - And N + 1 is larger than N
  - This contradicts the choice of N
  - So there is no largest integer
  reference_answer: Suppose the opposite, follow it, hit something impossible, and conclude.
  difficulty: 2
- key: proof-by-contradiction-do-2
  concept: proof-by-contradiction
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the start of the proof that √2 is irrational.
  text: Suppose that √2 is {{rational}}. Write it as a/b in {{lowest terms}}. We will show that a and b are both
    {{even}}, which is impossible.
  decoys:
  - irrational
  - odd
  - decimals
  reference_answer: Two even numbers share the factor 2, so the fraction was not in lowest terms after all.
  difficulty: 2
- key: proof-by-contradiction-solve-3
  concept: proof-by-contradiction
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which first line starts a proof by contradiction of each claim?
  groups:
    Claim "no integer is both even and odd":
    - Suppose some integer is both even and odd
    Claim "every integer is even or odd":
    - Suppose some integer is neither even nor odd
  reference_answer: Suppose the exact negation of the claim. "No" turns into "some", and so does "every".
  difficulty: 2
---

## Let the goal tell you what to do {#direct-proof}
<!-- locator: Idea 1 -->
<!-- concept: direct-proof -->
<!-- level: beginner -->

A proof is a path from what you know to what you want. You do not have to be a genius to start. The shape of the goal tells you the first step.

To prove "if it is even, its square is even":

- **Assume** that the number is even. That is now a tool.
- **Aim** for "its square is even". That is the goal.

An even number is twice something: 2k. Its square is 4k², which is twice 2k². So it is even. Done.

Sometimes it is easier to come from the other side: assume the end is false, and show that the start must be false too.

<!-- level: intermediate -->

**To prove $P \to Q$ directly:** assume $P$, then prove $Q$.

**By the contrapositive:** assume $\neg Q$, then prove $\neg P$.

Suppose you must prove: if $n^2$ is even, then $n$ is even. Directly, you would have to take a square root of $2k$, which leads nowhere. Take the contrapositive. Assume $n$ is odd, so $n = 2k + 1$. Then $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, which is odd.

Keep two lists as you work: the **givens**, which you may use, and the **goal**.

<!-- level: advanced -->

Finding a proof and writing it are different jobs. In the search you work from both ends: change the goal into something simpler, and pull consequences out of the givens. In the written proof, every step runs forward from the givens.

A frequent mistake is to start from the goal and reach something true. That proves nothing, because a false statement can lead to a true one: from $1 = -1$, squaring gives $1 = 1$. Working backwards is safe only if every step can be reversed.


## Follow the lie until it breaks {#proof-by-contradiction}
<!-- locator: Idea 2 -->
<!-- concept: proof-by-contradiction -->
<!-- level: beginner -->

A detective says: "Suppose the cook did it. Then the cook was in the kitchen at nine. But at nine the cook was on a train. So the cook did not do it."

This is proof by contradiction. Suppose the opposite of what you believe. Follow it honestly. If it leads to something impossible, the thing you supposed was false.

It is most useful for showing that something is *not* so, or *cannot* be done, since the assumption gives you something to work with.

<!-- level: intermediate -->

**To prove $P$:** assume $\neg P$ and derive a contradiction, that is, some $R$ together with $\neg R$.

The classic example is that $\sqrt{2}$ is irrational. Suppose $\sqrt{2} = \frac{a}{b}$ in lowest terms. Then $a^2 = 2b^2$, so $a^2$ is even, and so $a$ is even: $a = 2c$. Then $4c^2 = 2b^2$, so $b^2 = 2c^2$, and $b$ is even too. But a fraction in lowest terms cannot have two even parts. Contradiction.

Always say what you suppose, and say clearly where the contradiction is.

<!-- level: advanced -->

Many proofs written by contradiction are contrapositive proofs in disguise: suppose $P$ and $\neg Q$, use only $\neg Q$, and reach $\neg P$. Such a proof is clearer without the extra assumption.

There is also a deeper distinction. Showing that $P$ leads to a contradiction proves $\neg P$, and everybody accepts that. Showing that $\neg P$ leads to one proves $P$ only if we accept that a statement is either true or false. Constructive mathematics does not take that step for granted, because such a proof of "there exists" may give no example.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 3: Proofs.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: a free textbook on the same skills.
