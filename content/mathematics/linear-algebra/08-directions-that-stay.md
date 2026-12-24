---
slug: directions-that-stay
title: Directions that stay
objectives:
- Find the eigenvectors and eigenvalues of a small matrix
- Predict what a repeated step does in the long run
concepts:
- eigenvectors-and-eigenvalues
- repeated-matrix-steps
exercises:
- key: eigenvectors-and-eigenvalues-recall-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A matrix sends $(2, 1)$ to $(6, 3)$. What is the eigenvalue for this eigenvector?
  answer: 3
  tolerance: 0
  reference_answer: $(6, 3) = 3(2, 1)$.
  difficulty: 1
- key: eigenvectors-and-eigenvalues-recall-2
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which vector is an eigenvector of $\begin{pmatrix}3&1\\0&2\end{pmatrix}$?
  options:
  - text: $(1, 0)$
    correct: true
  - text: $(0, 1)$
    note: It is sent to $(1, 2)$, which points in another direction.
  - text: $(1, 1)$
    note: It is sent to $(4, 2)$, which is not a multiple of $(1, 1)$.
  reference_answer: $(1, 0)$ is sent to $(3, 0) = 3(1, 0)$.
  difficulty: 1
- key: eigenvectors-and-eigenvalues-apply-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the **larger** eigenvalue of $\begin{pmatrix}4&1\\2&3\end{pmatrix}$?
  answer: 5
  tolerance: 0
  reference_answer: The sum is $4 + 3 = 7$ and the product is $12 - 2 = 10$. So the eigenvalues are 5 and 2.
  difficulty: 2
- key: repeated-matrix-steps-recall-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: $v$ is an eigenvector of $A$ with eigenvalue 2. What is $A^5 v$?
  options:
  - text: $32v$
    correct: true
  - text: $10v$
    note: Each step multiplies by 2. Factors are multiplied and not added.
  - text: $2v$
    note: This is the result of a single step.
  reference_answer: Five steps multiply by $2^5 = 32$.
  difficulty: 1
- key: repeated-matrix-steps-recall-2
  concept: repeated-matrix-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You repeat a step many times. Which part of the start usually wins in the end?
  options:
  - text: The part whose eigenvalue is largest in size
    correct: true
  - text: The part that was the longest at the start
    note: A small part with a larger factor overtakes it sooner or later.
  - text: The part whose eigenvalue is closest to zero
    note: This part fades the fastest.
  reference_answer: After $k$ steps each part carries the factor $\lambda^k$.
  difficulty: 1
- key: repeated-matrix-steps-apply-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 80 customers use shop A or shop B. Each month 30% of those at A change to B, and 10% of those at B change
    to A. How many are at A in the long run?
  answer: 20
  tolerance: 0
  reference_answer: 'In the end as many leave as arrive: 30% of A equals 10% of B, so B is three times A. That makes
    20 and 60, and 6 change each way.'
  difficulty: 2
- key: repeated-matrix-steps-connect-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: $A$ has the eigenvector $(1, 1)$ with eigenvalue 3, and $(1, -1)$ with eigenvalue 1. What is the **first**
    number of $A^3(2, 0)$?
  answer: 28
  tolerance: 0
  reference_answer: '$(2, 0) = (1, 1) + (1, -1)$. After three steps: $27(1, 1) + 1(1, -1) = (28, 26)$.'
  difficulty: 3
- key: eigenvectors-and-eigenvalues-do-1
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  format: sort
  prompt: What is each vector for the matrix $\begin{pmatrix}3&1\\1&3\end{pmatrix}$?
  groups:
    Eigenvector with eigenvalue 4:
    - $(1, 1)$
    - $(-2, -2)$
    Eigenvector with eigenvalue 2:
    - $(1, -1)$
    - $(3, -3)$
    No eigenvector:
    - $(1, 0)$
    - $(1, 2)$
  reference_answer: $(1, 0)$ is sent to $(3, 1)$, and $(1, 2)$ to $(5, 7)$. Both have tilted.
  difficulty: 2
- key: eigenvectors-and-eigenvalues-do-2
  concept: eigenvectors-and-eigenvalues
  kind: check
  dimension: application
  format: blanks
  prompt: Find the eigenvalues of the matrix with rows $(5, 2)$ and $(1, 4)$.
  text: Their sum is {{9}}, and their product is the determinant, {{18}}. So the smaller eigenvalue is {{3}}, and
    the larger one is {{6}}.
  decoys:
  - '22'
  - '2'
  reference_answer: $5 + 4 = 9$ and $5 \cdot 4 - 2 \cdot 1 = 18$. The numbers 3 and 6 fit both.
  difficulty: 2
- key: eigenvectors-and-eigenvalues-solve-3
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Is $(2, 1)$ an eigenvector of $\begin{pmatrix}1&2\\1&0\end{pmatrix}$? One line is wrong. Fix it.
  lines:
  - 'First number: $1 \cdot 2 + 2 \cdot 1 = 4$'
  - 'Second number: $1 \cdot 2 + 0 \cdot 1 = 2$'
  - $(4, 2)$ is not $(2, 1)$, so it is no eigenvector.
  wrong: 2
  fix: $(4, 2) = 2(2, 1)$, so it is an eigenvector with eigenvalue 2.
  decoys:
  - $(4, 2) = 2(2, 1)$, so it is an eigenvector with eigenvalue 4.
  - $(4, 2)$ is longer than $(2, 1)$, so it is no eigenvector.
  reference_answer: An eigenvector may get longer or shorter. It only has to stay on its line.
  difficulty: 2
- key: repeated-matrix-steps-do-1
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  format: sort
  prompt: An eigenvector $v$ has this eigenvalue. What happens to $A^k v$ as $k$ grows?
  groups:
    It fades to zero:
    - $\frac{1}{2}$
    - $-0.3$
    It keeps its length:
    - $1$
    - $-1$
    It grows without limit:
    - $2$
    - $-3$
  reference_answer: Only the size of the eigenvalue counts. A minus sign makes the arrow flip at every step.
  difficulty: 2
- key: repeated-matrix-steps-do-2
  concept: repeated-matrix-steps
  kind: check
  dimension: application
  format: blanks
  prompt: A model of a colony, in pairs. Next year's young are 2 times this year's adults. Next year's adults are
    this year's young plus this year's adults. Start with 4 young and 2 adults.
  text: After one year there are 4 young and {{6}} adults. After two years there are {{12}} young and {{10}} adults.
    After three years there are {{20}} young and {{22}} adults.
  decoys:
  - '8'
  - '24'
  reference_answer: The step has the eigenvalues 2 and $-1$. In the long run the colony doubles each year.
  difficulty: 2
- key: repeated-matrix-steps-solve-3
  concept: repeated-matrix-steps
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A matrix has the eigenvector $(1, 1)$ with eigenvalue 3, and $(1, -1)$ with eigenvalue 1. Work out $A^2$
    times $(4, 2)$. Put the lines in order.
  items:
  - $(4, 2)$
  - $3(1, 1) + (1, -1)$
  - $9(1, 1) + (1, -1)$
  - $27(1, 1) + (1, -1)$
  - $(28, 26)$
  reference_answer: Split into eigenvectors, multiply the first part by 3 twice, and add up again.
  difficulty: 2
- key: eigenvectors-and-eigenvalues-distinguish-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A mirror at the horizontal axis sends $(x, y)$ to $(x, -y)$. What is each vector for this movement?
  groups:
    Eigenvalue 1:
    - $(1, 0)$
    - $(-3, 0)$
    Eigenvalue $-1$:
    - $(0, 1)$
    - $(0, -2)$
    No eigenvector:
    - $(1, 1)$
    - $(2, -1)$
  reference_answer: Arrows on the mirror stay as they are. Arrows at a right angle to it are turned round, but they
    stay on their line. All others change their line.
  difficulty: 3
- key: eigenvectors-and-eigenvalues-transfer-1
  concept: eigenvectors-and-eigenvalues
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A globe is turned by 40 degrees. As a movement of space, this has an eigenvector with the eigenvalue 1.
    Where does it point?
  options:
  - text: From the centre to the equator
    note: These arrows turn by the full 40 degrees.
  - text: Along the axis of the globe
    correct: true
  - text: In the direction of the turn
    note: Points on the globe move that way, but such an arrow is turned as well.
  reference_answer: Eigenvalue 1 means that the arrow does not change at all. Only the arrows on the axis stay as
    they are. So an eigenvector finds the axis of any rotation in space, for example in a computer game.
  difficulty: 4
- key: repeated-matrix-steps-distinguish-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A matrix has two eigenvalues, and the start has a part along each eigenvector. What happens after many
    steps?
  groups:
    It settles down:
    - 1 and 0.3
    - 1 and $-0.5$
    It jumps back and forth for ever:
    - 1 and $-1$
    It grows without limit:
    - 1.2 and 0.5
  reference_answer: A part with $|\lambda| < 1$ fades, also with a minus sign. A part with $-1$ keeps its size and
    flips each time. One eigenvalue above 1 is enough for growth, since the other part does not matter in the end.
  difficulty: 4
- key: repeated-matrix-steps-transfer-1
  concept: repeated-matrix-steps
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A signal runs through 10 equal layers of a neural network. Along one eigenvector, each layer multiplies
    it by $\frac{1}{2}$. Only one part in how many is left at the end?
  answer: 1024
  tolerance: 0
  reference_answer: $\left(\frac{1}{2}\right)^{10} = \frac{1}{1024}$, about a thousandth. With the factor 2 it would
    become 1,024 times as large. Deep networks were hard to train for a long time because signals faded or exploded
    in this way.
  difficulty: 4
---

## Arrows that keep their line {#eigenvectors-and-eigenvalues}
<!-- locator: Idea 1 -->
<!-- concept: eigenvectors-and-eigenvalues -->
<!-- level: beginner -->

Make a photo twice as wide, and watch some arrows drawn on it.

- The arrow to the east, $(1, 0)$, becomes $(2, 0)$. Longer, but still pointing east.
- The arrow to the north, $(0, 1)$, does not change at all.
- The slanted arrow $(1, 1)$ becomes $(2, 1)$. It has *tilted*.

Most arrows tilt. A few special ones stay on their own line. They are called **eigenvectors**. The number that says how much such an arrow is stretched is its **eigenvalue**.

Here the eigenvalues are 2 for east and 1 for north. "Eigen" is German for "own".

<!-- level: intermediate -->

$v$ is an **eigenvector** of $A$ with **eigenvalue** $\lambda$ if

$$
Av = \lambda v, \quad v \ne 0
$$

Take $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. It sends $(1, 1)$ to $(3, 3)$, so $\lambda = 3$. It sends $(1, -1)$ to itself, so $\lambda = 1$.

To *find* them: $(A - \lambda I)v = 0$ must have a solution other than 0, so $\det(A - \lambda I) = 0$. For a $2 \times 2$ matrix this is

$$
\lambda^2 - (a + d)\lambda + (ad - bc) = 0
$$

Here: $\lambda^2 - 4\lambda + 3 = 0$, with the solutions 3 and 1. So the eigenvalues add up to $a + d$, and their product is the determinant.

<!-- level: advanced -->

Eigenvectors are never single: every multiple of one, except 0, is one too. Only the line counts.

A real matrix need not have real ones. A quarter turn tilts every arrow, and its equation $\lambda^2 + 1 = 0$ has only the complex solutions $i$ and $-i$. A slanting movement such as

$$
\begin{pmatrix}1&1\\0&1\end{pmatrix}
$$

has just one line of eigenvectors. But **symmetric** matrices, which equal their own transpose, are always well behaved: all their eigenvalues are real, and there is a basis of orthogonal eigenvectors. Many methods in statistics rest on this fact.

An eigenvalue 0 means that the matrix has no inverse.


## Again and again {#repeated-matrix-steps}
<!-- locator: Idea 2 -->
<!-- concept: repeated-matrix-steps -->
<!-- level: beginner -->

A town has 48 hire bikes and two stations, A and B. Every day, half of the bikes at A end up at B. A quarter of the bikes at B end up at A.

Put all 48 at A and wait:

- Start: 48 at A, 0 at B
- Day 1: 24 and 24
- Day 2: 18 and 30

Where does it end? At 16 and 32. There, 8 bikes go each way every day, so nothing changes. That is an eigenvector with eigenvalue 1!

And the distance from the end, at station A, is 32, then 8, then 2. Each day only a quarter of it is left.

<!-- level: intermediate -->

The step is a matrix, applied again and again:

$$
A = \begin{pmatrix}\frac{1}{2}&\frac{1}{4}\\\frac{1}{2}&\frac{3}{4}\end{pmatrix}
$$

Eigenvectors: $(16, 32)$ with $\lambda = 1$, and $(1, -1)$ with $\lambda = \frac{1}{4}$. Write the start as a mix of them: $(48, 0) = (16, 32) + 32(1, -1)$. After $k$ days:

$$
A^k \begin{pmatrix}48\\0\end{pmatrix} = \begin{pmatrix}16\\32\end{pmatrix} + 32 \left(\tfrac{1}{4}\right)^k \begin{pmatrix}1\\-1\end{pmatrix}
$$

Each part is just multiplied by its own $\lambda^k$. Parts with $|\lambda| < 1$ fade away, and the part with the largest $|\lambda|$ wins.

With the eigenvectors as columns of $P$ and the eigenvalues in a diagonal matrix $D$: $A = PDP^{-1}$ and $A^k = PD^kP^{-1}$. This is **diagonalisation**.

<!-- level: advanced -->

PageRank, the idea behind early Google search, works like the bikes. A surfer follows links at random and sometimes jumps to any page. The long-run share of visits is an eigenvector with eigenvalue 1, found by simply repeating the step. The jumps make sure that there is exactly one answer.

It can go wrong. If the matrix lacks enough eigenvectors for a basis, it cannot be diagonalised. If two eigenvalues tie in size, the process may never settle: swapping two numbers has the eigenvalues 1 and $-1$ and goes back and forth for ever. And real birth or travel rates change with time, so a model with one fixed matrix is only a first sketch.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Eigenvalues and Eigenvectors](https://textbooks.math.gatech.edu/ila/eigenvectors.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
- [Dynamical systems](https://understandinglinearalgebra.org/sec-dynamical.html) in Understanding Linear Algebra by David Austin.
