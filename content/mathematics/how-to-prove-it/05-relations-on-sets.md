---
slug: relations-on-sets
title: Relations and sameness
objectives:
- Test a relation for being reflexive, symmetric and transitive
- Describe the classes of an equivalence relation
concepts:
- relations
- equivalence-relations
exercises:
- key: relations-recall-1
  concept: relations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean for a relation to be symmetric?
  options:
  - text: If x is related to y, then y is related to x
    correct: true
  - text: Every x is related to itself
    note: That is reflexive.
  - text: If x is related to y and y to z, then x is related to z
    note: That is transitive.
  reference_answer: Symmetric relations always work in both directions.
  difficulty: 1
- key: relations-recall-2
  concept: relations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which relation on people is transitive?
  options:
  - text: Is taller than
    correct: true
  - text: Is a friend of
    note: Your friend's friend may be a stranger to you.
  - text: Is a parent of
    note: A parent of your parent is your grandparent.
  reference_answer: If A is taller than B and B than C, then A is taller than C.
  difficulty: 1
- key: relations-apply-1
  concept: relations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: On the integers, let xRy mean "x and y differ by at most 1". Which property fails?
  options:
  - text: Transitive
    correct: true
  - text: Reflexive
    note: Every integer differs from itself by 0.
  - text: Symmetric
    note: The difference is the same in both directions.
  reference_answer: 1 is related to 2 and 2 to 3, but 1 and 3 differ by 2.
  difficulty: 2
- key: equivalence-relations-recall-1
  concept: equivalence-relations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which three properties make an equivalence relation?
  options:
  - text: Reflexive, symmetric and transitive
    correct: true
  - text: Reflexive, antisymmetric and transitive
    note: That describes a partial order, such as "less than or equal to".
  - text: One-to-one, onto and symmetric
    note: The first two belong to functions.
  reference_answer: All three are needed for "counts as the same".
  difficulty: 1
- key: equivalence-relations-recall-2
  concept: equivalence-relations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do two equivalence classes of the same relation relate to each other?
  options:
  - text: They are identical or have nothing in common
    correct: true
  - text: They always have the same number of elements
    note: Classes can have different sizes. Think of people sorted by town.
  - text: They may share some of their elements
    note: If they share one element, they are the same class.
  reference_answer: The classes split the set into separate parts.
  difficulty: 1
- key: equivalence-relations-apply-1
  concept: equivalence-relations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which numbers are in the same class as 7 under congruence mod 4?
  options:
  - text: 3 and 11
    correct: true
  - text: 14 and 28
    note: These are multiples of 7. They leave the remainders 2 and 0.
  - text: 4 and 8
    note: These leave the remainder 0. The number 7 leaves 3.
  reference_answer: 7, 3 and 11 all leave the remainder 3 when divided by 4.
  difficulty: 2
- key: equivalence-relations-connect-1
  concept: equivalence-relations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Is within 1 km of" is reflexive and symmetric. Why can it not sort houses into separate boxes?'
  options:
  - text: It is not transitive, so the boxes would overlap
    correct: true
  - text: It is not reflexive, so some houses would be left out
    note: Every house is within 1 km of itself.
  - text: It is symmetric, so each house would be in two boxes
    note: Being symmetric is needed, and causes no trouble.
  reference_answer: A near B and B near C does not make A near C. Boxes would overlap.
  difficulty: 3
- key: relations-do-1
  concept: relations
  kind: check
  dimension: application
  format: sort
  prompt: Which property does each sentence describe?
  groups:
    Reflexive:
    - Everybody is as old as themselves
    Symmetric:
    - If Ana is married to Ben, Ben is married to Ana
    Transitive:
    - If Ana is taller than Ben, and Ben than Cy, then Ana is taller than Cy
  reference_answer: Reflexive is about one element, symmetric about two, and transitive about three.
  difficulty: 2
- key: relations-do-2
  concept: relations
  kind: check
  dimension: application
  format: blanks
  prompt: Test "divides" on the positive integers.
  text: Every number divides itself, so it is {{reflexive}}. 2 divides 6, but 6 does not divide 2, so it is not
    {{symmetric}}. If a divides b and b divides c, then a divides c, so it is {{transitive}}.
  decoys:
  - onto
  - countable
  reference_answer: One counterexample was enough to rule out symmetric.
  difficulty: 2
- key: relations-solve-3
  concept: relations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Someone checks "is a sibling of", meaning a different person with the same parents. Find the wrong line
    and fix it.
  lines:
  - If A is a sibling of B, B is a sibling of A. So it is symmetric.
  - A is a sibling of A. So it is reflexive.
  - A is a sibling of B and B of A, but A is not a sibling of A. So it is not transitive.
  wrong: 1
  fix: Nobody is their own sibling. So it is not reflexive.
  decoys:
  - Some people have no sibling. So it is not symmetric.
  - A is a sibling of A. So it is transitive.
  reference_answer: The definition asks for a different person. The last line shows how transitive fails when A
    and C are the same person.
  difficulty: 2
- key: equivalence-relations-do-1
  concept: equivalence-relations
  kind: check
  dimension: application
  format: sort
  prompt: Put each number in its class under congruence mod 3.
  groups:
    Remainder 0:
    - '3'
    - '12'
    Remainder 1:
    - '1'
    - '10'
    Remainder 2:
    - '5'
    - '8'
  reference_answer: Every integer lands in exactly one of the three classes.
  difficulty: 2
- key: equivalence-relations-do-2
  concept: equivalence-relations
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the description.
  text: An equivalence relation cuts a set into {{classes}}. Every element is in {{exactly one}} of them. Two elements
    are in the same one when they are {{related}}.
  decoys:
  - functions
  - at least two
  - different
  reference_answer: This is why it captures the idea of "counts as the same".
  difficulty: 2
- key: equivalence-relations-solve-3
  concept: equivalence-relations
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which relations are equivalence relations?
  groups:
    'Yes':
    - Has the same birthday as
    - Has the same number of letters as
    'No':
    - Is at most as old as
    - Lives next door to
  reference_answer: '"At most as old as" is not symmetric. "Next door to" is not transitive.'
  difficulty: 2
- key: relations-distinguish-1
  concept: relations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which properties does each relation between people have?
  groups:
    Symmetric, not transitive:
    - Shares at least one hobby with
    Transitive, not symmetric:
    - Is a descendant of
    - Is older than
    Both:
    - Was born in the same year as
  reference_answer: A may share chess with B, and B may share running with C, while A and C have nothing in common.
  difficulty: 3
- key: relations-transfer-1
  concept: relations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: On one site you *follow* people, and they do not have to follow you back. On another, two people become
    *friends* when both agree. Which property do friends have that following does not?
  options:
  - text: 'Transitive: friends of friends are friends'
    note: Neither site makes this true.
  - text: 'Symmetric: it always goes both ways'
    correct: true
  - text: 'Reflexive: everyone is their own friend'
    note: Neither site makes this true.
  reference_answer: This decides how a program stores the data. Friendship is a line between two people, and following
    is an arrow. A program that mixes them up shows links that do not exist.
  difficulty: 3
- key: equivalence-relations-distinguish-1
  concept: equivalence-relations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Take all programs that turn a number into a number. Relation A: "give the same output for *every* input".
    Relation B: "give the same output for the input 5". What is true?'
  options:
  - text: Only A is an equivalence relation
    note: 'Test B: reflexive, symmetric and transitive all hold.'
  - text: Neither is, as the texts of the programs differ
    note: The point is what counts as the same, and the text does not matter here.
  - text: Both are, and B has the larger classes
    correct: true
  reference_answer: Programs that agree everywhere also agree at 5. So each class of A lies inside a class of B.
    The looser "the same" is, the larger the boxes are.
  difficulty: 4
- key: equivalence-relations-transfer-1
  concept: equivalence-relations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program stores numbers in 8 drawers. The number $n$ goes into the drawer given by its remainder when
    divided by 8. It has stored 3, 11, 14, 19, 22 and 24. Now it looks for 27. How many stored numbers lie in the
    drawer it has to open?
  answer: 3
  tolerance: 0
  unit: numbers
  reference_answer: '27 leaves the remainder 3, and so do 3, 11 and 19. The drawers are the classes of congruence
    mod 8. This is the idea behind a hash table: look into one class and skip the rest.'
  difficulty: 3
---

## Who is connected to whom {#relations}
<!-- locator: Idea 1 -->
<!-- concept: relations -->
<!-- level: beginner -->

"Is a brother or sister of", "is older than", "lives in the same town as". Each of these takes two people and gives yes or no. That is a relation.

Three questions tell you a lot about a relation:

- Is everyone related to **themselves**? (reflexive)
- If A is related to B, is B related to A? (symmetric)
- If A is related to B and B to C, is A related to C? (transitive)

"Older than" passes only the third. "Lives in the same town as" passes all three.

<!-- level: intermediate -->

A **relation** $R$ on a set $A$ is a set of ordered pairs from $A$. We write $xRy$ when $(x, y)$ is one of them.

- **Reflexive:** $\forall x\,(xRx)$
- **Symmetric:** $\forall x\,\forall y\,(xRy \to yRx)$
- **Transitive:** $\forall x\,\forall y\,\forall z\,((xRy \land yRz) \to xRz)$

Each is a "for all" statement, so one counterexample is enough to break it. For example, $\leq$ is reflexive and transitive but not symmetric: $1 \leq 2$, but not $2 \leq 1$.

<!-- level: advanced -->

A relation that is reflexive, transitive and **antisymmetric** (if $xRy$ and $yRx$ then $x = y$) is a **partial order**. Examples are $\leq$ on numbers and $\subseteq$ on sets. In a partial order two elements may be impossible to compare: neither $\{1\} \subseteq \{2\}$ nor the reverse.

It is easy to believe that symmetric and transitive together give reflexive: from $xRy$ get $yRx$, and so $xRx$. The gap is that $x$ may not be related to anything. The empty relation on a non-empty set is symmetric and transitive but not reflexive.


## When different things count as the same {#equivalence-relations}
<!-- locator: Idea 2 -->
<!-- concept: equivalence-relations -->
<!-- level: beginner -->

Is a five euro note the same as five one euro coins? For buying bread, yes. They are different objects, but they count as the same *for this purpose*.

An equivalence relation is a careful way to say "counts as the same". It has to be reflexive, symmetric and transitive.

The reward: it sorts everything into boxes. All the things in one box count as the same. Nothing is left out, and nothing is in two boxes. Clock time does this to hours: 3:00 and 15:00 share a box.

<!-- level: intermediate -->

An **equivalence relation** is reflexive, symmetric and transitive. The **equivalence class** of $x$ is $[x] = \{y : yRx\}$.

The classes form a **partition**: none is empty, together they cover the set, and two classes are either identical or have nothing in common.

Example: call integers $a$ and $b$ **congruent mod 5**, written $a \equiv b \pmod 5$, if 5 divides $a - b$. There are five classes, one for each remainder 0, 1, 2, 3 and 4.

<!-- level: advanced -->

It works in both directions: every partition comes from exactly one equivalence relation, "is in the same part as". So the two ideas are the same idea in two forms.

Much of mathematics is built this way. The rational numbers are classes of pairs $(a, b)$ of integers with $b \neq 0$, where $(a, b) \sim (c, d)$ if $ad = bc$. To define an operation on classes, you must check that the result does not depend on which member you picked. This is called being **well defined**. On fractions, "add the numerators and the denominators" fails that check.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 4: Relations.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: see the chapter on relations.
