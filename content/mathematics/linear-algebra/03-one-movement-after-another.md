---
slug: one-movement-after-another
title: One movement after another
objectives:
- Multiply two matrices, and say which acts first
- Use the determinant to find how areas change
concepts:
- matrix-multiplication
- matrix-determinant
exercises:
- key: matrix-multiplication-recall-1
  concept: matrix-multiplication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In $ABv$, what happens to the vector $v$?
  options:
  - text: $B$ acts first, and then $A$
    correct: true
  - text: $A$ acts first, and then $B$
    note: The matrix next to the vector acts first, and that is $B$.
  - text: Both orders give the same
    note: In general $AB$ and $BA$ are different.
  reference_answer: $ABv = A(Bv)$. Read from right to left.
  difficulty: 1
- key: matrix-multiplication-recall-2
  concept: matrix-multiplication
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is the number in the **top left** corner of $\begin{pmatrix}1&2\\3&4\end{pmatrix} \begin{pmatrix}5&0\\1&2\end{pmatrix}$?
  answer: 7
  tolerance: 0
  reference_answer: 'First row dot first column: $1 \cdot 5 + 2 \cdot 1 = 7$.'
  difficulty: 1
- key: matrix-multiplication-apply-1
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: $A$ doubles the first number of a vector. $B$ swaps the two numbers. What is $AB$ times $(3, 5)$?
  options:
  - text: $(10, 3)$
    correct: true
  - text: $(5, 6)$
    note: This does $A$ first and then $B$. In $AB$ the right one comes first.
  - text: $(10, 6)$
    note: $A$ doubles only the first number, not both.
  reference_answer: 'First $B$: $(5, 3)$. Then $A$: $(10, 3)$.'
  difficulty: 2
- key: matrix-determinant-recall-1
  concept: matrix-determinant
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is the determinant of $\begin{pmatrix}4&1\\2&3\end{pmatrix}$?
  answer: 10
  tolerance: 0
  reference_answer: $4 \cdot 3 - 1 \cdot 2 = 10$.
  difficulty: 1
- key: matrix-determinant-recall-2
  concept: matrix-determinant
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A matrix has the determinant $-5$. What does it do to the plane?
  options:
  - text: Areas grow 5 times, and the plane is flipped
    correct: true
  - text: Areas shrink to a fifth, and the plane is flipped
    note: The factor is 5, not $\frac{1}{5}$. The minus sign only means the flip.
  - text: Areas lose 5 units each, whatever their size
    note: The determinant is a factor and is not subtracted.
  reference_answer: The size gives the factor, and the sign shows the flip.
  difficulty: 1
- key: matrix-determinant-apply-1
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A triangle has the area 4. What is its area after the matrix $\begin{pmatrix}1&3\\2&1\end{pmatrix}$?
  answer: 20
  tolerance: 0
  reference_answer: The determinant is $1 - 6 = -5$. Areas grow 5 times, and $5 \cdot 4 = 20$. The minus sign only
    means a flip.
  difficulty: 2
- key: matrix-determinant-connect-1
  concept: matrix-determinant
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: $\det A = 3$, and $B = \begin{pmatrix}1&4\\1&2\end{pmatrix}$. A shape with area 5 is moved first by $B$
    and then by $A$. What is its area now?
  answer: 30
  tolerance: 0
  reference_answer: $\det B = 2 - 4 = -2$, so $\det(AB) = 3 \cdot (-2) = -6$. The area is $6 \cdot 5 = 30$.
  difficulty: 3
- key: matrix-multiplication-do-1
  concept: matrix-multiplication
  kind: check
  dimension: application
  format: blanks
  prompt: Work out $AB$ for $A = \begin{pmatrix}1&2\\0&3\end{pmatrix}$ and $B = \begin{pmatrix}4&1\\5&2\end{pmatrix}$,
    one column at a time.
  text: The first column of the product is $A$ times $(4, 5)$, which is ({{14}}, {{15}}). The second column is $A$
    times $(1, 2)$, which is ({{5}}, {{6}}).
  decoys:
  - '13'
  - '8'
  reference_answer: $1 \cdot 4 + 2 \cdot 5 = 14$ and $3 \cdot 5 = 15$. Then $1 + 4 = 5$ and $3 \cdot 2 = 6$.
  difficulty: 2
- key: matrix-multiplication-do-2
  concept: matrix-multiplication
  kind: check
  dimension: application
  format: order
  prompt: $A$ doubles the first number of a vector, $B$ swaps the two numbers, and $C$ triples the second number.
    Follow $ABCv$ for $v = (1, 2)$, from start to end.
  items:
  - $(1, 2)$
  - $(1, 6)$
  - $(6, 1)$
  - $(12, 1)$
  reference_answer: 'The matrix next to the vector acts first: $C$, then $B$, then $A$.'
  difficulty: 2
- key: matrix-multiplication-solve-3
  concept: matrix-multiplication
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Multiply $\begin{pmatrix}2&1\\1&3\end{pmatrix} \begin{pmatrix}1&4\\2&0\end{pmatrix}$. Find the wrong line
    and fix it.
  lines:
  - 'Top left: $2 \cdot 1 + 1 \cdot 2 = 4$'
  - 'Top right: $2 \cdot 4 + 1 \cdot 0 = 8$'
  - 'Bottom left: $1 \cdot 1 + 3 \cdot 4 = 13$'
  - 'Bottom right: $1 \cdot 4 + 3 \cdot 0 = 4$'
  wrong: 2
  fix: 'Bottom left: $1 \cdot 1 + 3 \cdot 2 = 7$'
  decoys:
  - 'Bottom left: $2 \cdot 1 + 1 \cdot 4 = 6$'
  - 'Bottom left: $1 \cdot 2 + 3 \cdot 1 = 5$'
  reference_answer: 'Second row of the first matrix, first *column* of the second: $(1, 3) \cdot (1, 2) = 7$.'
  difficulty: 2
- key: matrix-determinant-do-1
  concept: matrix-determinant
  kind: check
  dimension: application
  format: blanks
  prompt: A matrix has the rows $(5, 2)$ and $(1, 3)$.
  text: The determinant is {{15}} minus 2, which makes {{13}}. So a patch with area 2 becomes a patch with area
    {{26}}. If you swap the two columns, the determinant becomes {{$-13$}}.
  decoys:
  - '17'
  - '11'
  reference_answer: $5 \cdot 3 - 2 \cdot 1 = 13$, and $13 \cdot 2 = 26$. Swapping the columns flips the plane, so
    the sign changes.
  difficulty: 2
- key: matrix-determinant-do-2
  concept: matrix-determinant
  kind: check
  dimension: application
  format: sort
  prompt: What sign does the determinant have?
  groups:
    Positive:
    - $\begin{pmatrix}2&1\\1&1\end{pmatrix}$
    - $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$
    Zero:
    - $\begin{pmatrix}2&4\\1&2\end{pmatrix}$
    - $\begin{pmatrix}3&0\\5&0\end{pmatrix}$
    Negative:
    - $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
    - $\begin{pmatrix}1&2\\3&4\end{pmatrix}$
  reference_answer: The values of $ad - bc$ are 1 and 1, then 0 and 0, then $-1$ and $-2$.
  difficulty: 2
- key: matrix-determinant-solve-3
  concept: matrix-determinant
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the determinant of $\begin{pmatrix}2&-3\\4&1\end{pmatrix}$. One line is wrong. Fix it.
  lines:
  - $ad = 2 \cdot 1 = 2$
  - $bc = -3 \cdot 4 = -12$
  - $ad - bc = 2 - 12 = -10$
  - The size of this number is the factor for areas.
  wrong: 2
  fix: $ad - bc = 2 - (-12) = 14$
  decoys:
  - $ad - bc = -12 - 2 = -14$
  - $ad - bc = 2 \cdot (-12) = -24$
  reference_answer: Taking away $-12$ is the same as adding 12.
  difficulty: 2
- key: matrix-multiplication-distinguish-1
  concept: matrix-multiplication
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: $A$ has 2 rows and 3 columns. $B$ has 3 rows and 2 columns. What can you say about $AB$ and $BA$?
  options:
  - text: Both are $2 \times 2$
    note: For $BA$, the outer numbers are 3 and 3.
  - text: Only $AB$ exists, and it is $2 \times 2$
    note: For $BA$, the inner numbers are 2 and 2, so it fits too.
  - text: $AB$ is $2 \times 2$, and $BA$ is $3 \times 3$
    correct: true
  reference_answer: The inner numbers must match, and the outer ones give the size. Here the two products do not
    even have the same shape, so they cannot be equal.
  difficulty: 3
- key: matrix-multiplication-transfer-1
  concept: matrix-multiplication
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A matrix has a 1 in row $i$ and column $j$ if there is a flight from city $i$ to city $j$. Its rows are
    $(0, 1, 1, 0)$, $(0, 0, 0, 1)$, $(0, 0, 0, 1)$ and $(0, 0, 0, 0)$. What stands in row 1 and column 4 of the
    matrix times itself?
  answer: 2
  tolerance: 0
  reference_answer: 'Row 1 is $(0, 1, 1, 0)$ and column 4 is $(0, 1, 1, 0)$, so the dot product is 2. It counts
    the trips with two flights from city 1 to city 4: over city 2, and over city 3. Matrices can answer questions
    about networks.'
  difficulty: 4
- key: matrix-determinant-distinguish-1
  concept: matrix-determinant
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What does each matrix do to areas?
  groups:
    They grow:
    - $\begin{pmatrix}3&1\\1&1\end{pmatrix}$
    They stay the same size:
    - $\begin{pmatrix}1&5\\0&1\end{pmatrix}$
    - $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
    They shrink:
    - $\begin{pmatrix}2&1\\3&2\end{pmatrix} \begin{pmatrix}\frac{1}{2}&0\\0&1\end{pmatrix}$
  reference_answer: The determinants are 2, then 1 and $-1$, then $1 \cdot \frac{1}{2}$. Large numbers in a matrix
    do not mean that areas grow. The minus sign only says that the plane is flipped.
  difficulty: 3
- key: matrix-determinant-transfer-1
  concept: matrix-determinant
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A garden of 5,000 square metres is drawn on paper at the scale 1 to 50, so each length becomes a fiftieth.
    How many square metres does the drawing cover?
  answer: 2
  tolerance: 0.001
  unit: square metres
  reference_answer: The matrix is $\frac{1}{50}$ in both directions, so its determinant is $\frac{1}{2500}$, and
    $5000 / 2500 = 2$. Dividing by 50 only once would be right for a length, but not for an area.
  difficulty: 3
---

## Two steps in one table {#matrix-multiplication}
<!-- locator: Idea 1 -->
<!-- concept: matrix-multiplication -->
<!-- level: beginner -->

You edit a photo. First turn it a quarter to the left, then make it twice as wide. Could one button do both?

Yes. Just follow the east arrow $(1, 0)$. The turn makes it point north: $(0, 1)$. Then the stretch makes things wider, and a north arrow stays as it is: $(0, 1)$.

Now the other order. First the stretch: $(2, 0)$. Then the turn: $(0, 2)$.

A different result! So the order matters, like socks and shoes.

**Multiplying** two matrices means finding the one matrix that does both steps.

<!-- level: intermediate -->

$AB$ means: **first $B$, then $A$**. Read it from the right, since $ABv = A(Bv)$.

So each column of $AB$ is $A$ times that column of $B$. For a stretch $S$ and a quarter turn $R$:

$$
S = \begin{pmatrix}2&0\\0&1\end{pmatrix}, \quad R = \begin{pmatrix}0&-1\\1&0\end{pmatrix}
$$

$$
SR = \begin{pmatrix}0&-2\\1&0\end{pmatrix}, \quad RS = \begin{pmatrix}0&-1\\2&0\end{pmatrix}
$$

In short: the number in row $i$ and column $j$ of $AB$ is **row $i$ of $A$ dot column $j$ of $B$**.

The sizes must fit. An $m \times n$ matrix times an $n \times p$ matrix is an $m \times p$ matrix. The inner numbers have to match.

<!-- level: advanced -->

Some rules of numbers survive: $(AB)C = A(BC)$, and $A(B + C) = AB + AC$. Others do not. In general $AB \ne BA$, though some pairs do commute, such as two turns of the plane about the origin. And $AB = 0$ is possible when neither factor is zero:

$$
\begin{pmatrix}1&0\\0&0\end{pmatrix} \begin{pmatrix}0&0\\0&1\end{pmatrix} = \begin{pmatrix}0&0\\0&0\end{pmatrix}
$$

For two $n \times n$ matrices, the row-by-column method needs $n^3$ multiplications. In 1969 Volker Strassen showed that fewer are enough. How few are needed for very large $n$ is still an open question.


## How much does the area grow? {#matrix-determinant}
<!-- locator: Idea 2 -->
<!-- concept: matrix-determinant -->
<!-- level: beginner -->

Think of the rubber sheet again. One small square tile has area 1. You pull the sheet. The tile becomes a slanted tile. How big is it now?

Say the east step lands on $(3, 0)$, and the north step on $(1, 2)$. The slanted tile has a base of 3 and a height of 2, so its area is 6.

*Every* shape on the sheet grows by the same factor 6: a tile, a circle, a drawing of a cat.

This factor is the **determinant**. If both arrows land on one line, the tile is squashed flat. Then the determinant is 0.

<!-- level: intermediate -->

For a $2 \times 2$ matrix:

$$
\det \begin{pmatrix}a&b\\c&d\end{pmatrix} = ad - bc
$$

With columns $(3, 0)$ and $(1, 2)$: $3 \cdot 2 - 1 \cdot 0 = 6$.

- **Size**: the factor for areas (for volumes, if the matrix is $3 \times 3$).
- **Minus sign**: the plane is flipped over, like a page seen from behind.
- **Zero**: the plane is squashed onto a line or a point.

One step after another multiplies the factors:

$$
\det(AB) = \det A \cdot \det B
$$

<!-- level: advanced -->

The determinant is easy to misread as "how big the matrix is". Multiply a $2 \times 2$ matrix by 10, and its determinant grows 100 times, since both sides of the tile grow. And in general $\det(A + B) \ne \det A + \det B$.

A *tiny* determinant is no sign of trouble by itself. The matrix that shrinks the plane to a hundredth in both directions has the determinant $0.0001$, and it is perfectly easy to undo. What matters is whether some directions are squashed far more than others.

For large matrices nobody uses the long formula with its $n!$ products. Computers use row reduction and multiply the pivots.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Matrix Multiplication](https://textbooks.math.gatech.edu/ila/matrix-multiplication.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
- [Determinants and Volumes](https://textbooks.math.gatech.edu/ila/determinants-volumes.html) in the same book.
