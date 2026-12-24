---
slug: no-spare-arrows
title: No spare arrows
objectives:
- Test whether vectors are independent
- Find a basis, the dimension, and the coordinates of a vector
concepts:
- linear-independence
- basis-and-dimension
exercises:
- key: linear-independence-recall-1
  concept: linear-independence
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which two vectors are **dependent**?
  options:
  - text: $(1, 2)$ and $(3, 6)$
    correct: true
  - text: $(1, 2)$ and $(2, 1)$
    note: Neither is a multiple of the other.
  - text: $(1, 0)$ and $(0, 5)$
    note: They stand at a right angle, so neither can be built from the other.
  reference_answer: $(3, 6) = 3(1, 2)$.
  difficulty: 1
- key: linear-independence-recall-2
  concept: linear-independence
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When are three vectors independent?
  options:
  - text: If only the numbers 0, 0, 0 combine them to zero
    correct: true
  - text: If no two of them are multiples of each other
    note: This is not enough. The third may be the sum of the first two.
  - text: If each of them is at a right angle to the others
    note: 'Right angles are not needed: $(1, 0)$ and $(1, 1)$ are independent too.'
  reference_answer: Any other way to reach zero would let you write one vector by means of the others.
  difficulty: 1
- key: linear-independence-apply-1
  concept: linear-independence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: For which $k$ are $(2, 3)$ and $(6, k)$ **dependent**?
  answer: 9
  tolerance: 0
  reference_answer: $6 = 3 \cdot 2$, so $k = 3 \cdot 3 = 9$.
  difficulty: 2
- key: basis-and-dimension-recall-1
  concept: basis-and-dimension
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which set is a basis of the plane?
  options:
  - text: $(1, 1)$ and $(1, 2)$
    correct: true
  - text: $(1, 1)$ alone
    note: One vector reaches only a line.
  - text: $(1, 0)$, $(0, 1)$ and $(1, 1)$
    note: The third is the sum of the first two, so one is spare.
  reference_answer: Two vectors that are not multiples of each other are just enough for the plane.
  difficulty: 1
- key: basis-and-dimension-recall-2
  concept: basis-and-dimension
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the dimension of a plane through the origin in three-dimensional space?
  options:
  - text: 2, as two independent vectors span it
    correct: true
  - text: 3, as each of its vectors has three numbers
    note: The numbers per vector belong to the surrounding space. Count the basis vectors.
  - text: Infinite, as it contains endless vectors
    note: Even a line has endless vectors. The dimension counts how many you need to build them.
  reference_answer: Two directions are enough to reach everything in the plane.
  difficulty: 1
- key: basis-and-dimension-apply-1
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The vectors $(2, 1)$ and $(1, 1)$ are a basis of the plane. What is the **first** coordinate of $(7, 4)$
    in this basis?
  answer: 3
  tolerance: 0
  reference_answer: '$2a + b = 7$ and $a + b = 4$, so $a = 3$ and $b = 1$. Check: $(6, 3) + (1, 1) = (7, 4)$.'
  difficulty: 2
- key: basis-and-dimension-connect-1
  concept: basis-and-dimension
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: What is the dimension of the span of $(1, 0, 1)$, $(0, 1, 1)$, $(1, 1, 2)$ and $(0, 0, 3)$?
  answer: 3
  tolerance: 0
  reference_answer: $(1, 1, 2)$ is the sum of the first two, so it is spare. The other three are independent, so
    the dimension is 3.
  difficulty: 3
- key: linear-independence-do-1
  concept: linear-independence
  kind: check
  dimension: application
  format: sort
  prompt: Are these vectors independent?
  groups:
    Independent:
    - $(1, 3)$ and $(3, 1)$
    - $(2, 0)$ and $(1, 1)$
    Dependent:
    - $(2, -4)$ and $(-1, 2)$
    - $(1, 0)$, $(0, 1)$ and $(1, 1)$
    - $(0, 0)$ and $(5, 2)$
  reference_answer: Three vectors in the plane are always dependent, and so is any group with the zero vector.
  difficulty: 2
- key: linear-independence-do-2
  concept: linear-independence
  kind: check
  dimension: application
  format: blanks
  prompt: Can $(5, 4)$ be built from $(1, 2)$ and $(2, 1)$?
  text: Take {{1}} times $(1, 2)$ and add {{2}} times $(2, 1)$. This gives $(5, 4)$. So the three vectors together
    are {{dependent}}.
  decoys:
  - '3'
  - '4'
  - independent
  reference_answer: $a + 2b = 5$ and $2a + b = 4$ give $a = 1$ and $b = 2$. The vector $(5, 4)$ is spare.
  difficulty: 2
- key: linear-independence-solve-3
  concept: linear-independence
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Test $(1, 1, 0)$, $(0, 1, 1)$ and $(1, 2, 1)$. One line is wrong. Fix it.
  lines:
  - No two of them are multiples of each other.
  - The first two added give $(1, 2, 1)$.
  - So the three vectors are independent.
  wrong: 2
  fix: So the three vectors are dependent.
  decoys:
  - So the three vectors span the whole space.
  - So the first two vectors are dependent.
  reference_answer: The third is the sum of the first two. Looking at pairs is not enough.
  difficulty: 2
- key: basis-and-dimension-do-1
  concept: basis-and-dimension
  kind: check
  dimension: application
  format: sort
  prompt: What is each set for the plane?
  groups:
    A basis:
    - $(1, 0)$ and $(1, 1)$
    - $(2, 1)$ and $(1, 3)$
    It does not reach the whole plane:
    - $(1, 2)$ and $(2, 4)$
    - $(3, 3)$ alone
    It reaches the plane, but has a spare:
    - $(1, 0)$, $(0, 1)$ and $(2, 2)$
    - $(1, 1)$, $(1, 2)$ and $(1, 3)$
  reference_answer: A basis reaches everything and has nothing spare. In the plane this takes exactly two vectors.
  difficulty: 2
- key: basis-and-dimension-do-2
  concept: basis-and-dimension
  kind: check
  dimension: application
  format: blanks
  prompt: Find the coordinates of $(8, 2)$ in the basis $(1, 1)$, $(1, -1)$.
  text: We need $a + b = 8$ and $a - b = 2$. Adding them gives $2a$ = {{10}}. So $a$ = {{5}} and $b$ = {{3}}.
  decoys:
  - '6'
  - '4'
  reference_answer: 'Check: $5(1, 1) + 3(1, -1) = (8, 2)$.'
  difficulty: 2
- key: basis-and-dimension-solve-3
  concept: basis-and-dimension
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Go through $(1, 0, 1)$, $(2, 0, 2)$, $(0, 1, 0)$ from left to right to find a basis of their span. Put
    the steps in order.
  items:
  - Keep $(1, 0, 1)$ as the first basis vector
  - Drop $(2, 0, 2)$, as it is twice the vector you kept
  - Keep $(0, 1, 0)$, as it is no multiple of the vector you kept
  - 'Count the vectors you kept: the dimension is 2'
  reference_answer: Keep a vector only if the kept ones cannot build it.
  difficulty: 2
- key: linear-independence-distinguish-1
  concept: linear-independence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Are these three vectors in space independent?
  groups:
    Independent:
    - $(1, 0, 0)$, $(1, 1, 0)$, $(1, 1, 1)$
    - $(2, 0, 0)$, $(0, 3, 0)$, $(0, 0, 5)$
    Dependent:
    - $(1, 0, 0)$, $(0, 1, 0)$, $(1, 1, 0)$
    - $(1, 2, 3)$, $(2, 4, 6)$, $(0, 0, 1)$
  reference_answer: In the first set, each vector uses a place that the ones before it leave empty. In the third,
    the last is the sum of the others. In the fourth, the second is twice the first.
  difficulty: 3
- key: linear-independence-transfer-1
  concept: linear-independence
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A shop''s table has five columns: net price, tax, total price, weight in grams and weight in kilograms.
    The total is always net price plus tax. What is the smallest number of columns from which you can rebuild the
    whole table?'
  answer: 3
  tolerance: 0
  unit: columns
  reference_answer: The total depends on two others, and kilograms are grams divided by 1,000. So two columns are
    spare, for example the total and the kilograms. Spare columns waste space, can contradict each other and confuse
    some statistical methods.
  difficulty: 3
- key: basis-and-dimension-distinguish-1
  concept: basis-and-dimension
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What is the dimension of each set?
  groups:
    '1':
    - All multiples of $(1, 2, 3)$
    '2':
    - All $(x, y, 0)$
    - All $(x, y, z)$ with $x + y + z = 0$
    '3':
    - All $(x, y, z)$
  reference_answer: Count what you may choose freely. In the third set, you may choose $x$ and $y$, and then $z
    = -x - y$ is fixed. Each vector has three numbers, but this is not the dimension.
  difficulty: 3
- key: basis-and-dimension-transfer-1
  concept: basis-and-dimension
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program stores a small grey picture as a list of numbers, one for each point. The picture is 28 points
    wide and 28 points high, and any brightness is allowed. What is the dimension of the space of all such pictures?
  answer: 784
  tolerance: 0
  reference_answer: Each of the $28 \cdot 28 = 784$ points can be chosen freely. A single picture is one vector
    in this space. Pictures of handwritten digits fill only a tiny part of it, and this is what lets a program learn
    to recognise them.
  difficulty: 3
---

## An arrow that adds nothing new {#linear-independence}
<!-- locator: Idea 1 -->
<!-- concept: linear-independence -->
<!-- level: beginner -->

Three friends offer you directions to walk in. The first says east, $(1, 0)$. The second says north, $(0, 1)$. The third says $(2, 3)$.

Do you need the third friend? No. $(2, 3)$ is just 2 easts and 3 norths. You could go there already. The third arrow is **spare**.

If a group has a spare arrow, we call it **dependent**. If every arrow brings something new, the group is **independent**.

On a flat floor, two arrows can be independent. Three never are. At least one is always spare.

<!-- level: intermediate -->

Vectors $v_1, \dots, v_n$ are **independent** if

$$
c_1 v_1 + \dots + c_n v_n = 0
$$

is only possible with all $c_i = 0$. If there is another way, they are **dependent**, and at least one of them is a combination of the others.

**Test**: put the vectors into a matrix as columns and row-reduce. They are independent exactly when every column has a pivot.

For *two* vectors it is easy to see: they are dependent if one is a multiple of the other.

For three you have to look harder. $(1, 2, 0)$, $(0, 1, 1)$ and $(1, 3, 1)$ are dependent, because the third is the sum of the first two.

<!-- level: advanced -->

Independence belongs to the whole group and not to pairs. In the last example any two of the vectors are independent, but the three together are not.

"Dependent" also does not mean that *every* vector is spare. In $(1, 0), (2, 0), (0, 1)$ the last one cannot be built from the others. And any group with the zero vector is dependent, since $5 \cdot 0 = 0$ is a combination whose number is not 0.

With measured data the line gets blurred. Two columns such as height in centimetres and height in inches, both rounded, are independent on paper but nearly dependent. Then the numbers in a fitted model can jump wildly after a tiny change in the data.


## Just enough arrows {#basis-and-dimension}
<!-- locator: Idea 2 -->
<!-- concept: basis-and-dimension -->
<!-- level: beginner -->

How many numbers do you need to name a place on a table? Two: how far along, and how far up.

The arrows $(1, 0)$ and $(0, 1)$ do the job. But other pairs work too. Take $(1, 1)$ and $(1, -1)$. The place $(5, 1)$ is 3 of the first and 2 of the second. So in the new arrows its address is "3 and 2".

One arrow is too few: you stay on a line. Three are too many: one is spare. A set that is *just enough* is called a **basis**. The number of arrows in it is the **dimension**. A table top has dimension 2.

<!-- level: intermediate -->

A **basis** of a space is a set of vectors that

1. **spans** the space, so it reaches everything, and
2. is **independent**, so nothing is spare.

Then every vector can be written in *exactly one way* as a combination of the basis. The numbers are its **coordinates** in that basis.

All bases of a space have the same number of vectors. This number is the **dimension**. The plane has dimension 2, and space has 3. A plane through the origin in space has dimension 2, although its vectors have three numbers each.

To find coordinates, solve a system. For $(5, 1)$ in the basis $(1, 1), (1, -1)$: $a + b = 5$ and $a - b = 1$, so $a = 3$ and $b = 2$.

<!-- level: advanced -->

That all bases have the same size is a theorem and not a matter of course. The key step: independent vectors can never outnumber a set that spans the space.

Some spaces have no finite basis. For all polynomials you need $1, x, x^2, x^3, \dots$ without end, so the dimension is infinite.

A good basis makes a problem easy. Pictures in the JPEG format are stored in a basis of wave patterns, and many of the coordinates there are so small that they can be dropped. There is no "true" basis. The standard one is only the one in which we happened to write the numbers down.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Linear Independence](https://textbooks.math.gatech.edu/ila/linear-independence.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
- [Bases and coordinate systems](https://understandinglinearalgebra.org/sec-bases.html) in Understanding Linear Algebra by David Austin.
