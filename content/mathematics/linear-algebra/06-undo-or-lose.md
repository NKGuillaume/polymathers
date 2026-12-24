---
slug: undo-or-lose
title: Undo it, or lose something
objectives:
- Find the inverse of a small matrix and use it
- Say what a matrix can produce, and what it loses
concepts:
- inverse-matrices
- rank-and-null-space
exercises:
- key: inverse-matrices-recall-1
  concept: inverse-matrices
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which matrix has **no** inverse?
  options:
  - text: $\begin{pmatrix}2&4\\1&2\end{pmatrix}$
    correct: true
  - text: $\begin{pmatrix}2&0\\0&3\end{pmatrix}$
    note: Its determinant is 6. Halve the first number and divide the second by 3 to undo it.
  - text: $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
    note: It swaps the two numbers. Swapping again undoes it.
  reference_answer: $2 \cdot 2 - 4 \cdot 1 = 0$. Everything lands on one line.
  difficulty: 1
- key: inverse-matrices-recall-2
  concept: inverse-matrices
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: $A = \begin{pmatrix}3&0\\0&1\end{pmatrix}$ triples the width. Which matrix is $A^{-1}$?
  options:
  - text: $\begin{pmatrix}\frac{1}{3}&0\\0&1\end{pmatrix}$
    correct: true
  - text: $\begin{pmatrix}-3&0\\0&1\end{pmatrix}$
    note: This triples and flips. Undoing a factor means dividing by it.
  - text: $\begin{pmatrix}1&0\\0&\frac{1}{3}\end{pmatrix}$
    note: This shrinks the height, but it was the width that grew.
  reference_answer: Dividing the width by 3 undoes the tripling.
  difficulty: 1
- key: inverse-matrices-apply-1
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The inverse of $A$ is $\begin{pmatrix}2&-1\\-3&2\end{pmatrix}$. Solve $Ax = (5, 8)$. What is the **first**
    number of $x$?
  answer: 2
  tolerance: 0
  reference_answer: $x = A^{-1}(5, 8) = (10 - 8, -15 + 16) = (2, 1)$.
  difficulty: 2
- key: rank-and-null-space-recall-1
  concept: rank-and-null-space
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A matrix has 3 rows, 5 columns and rank 3. What is the dimension of its null space?
  answer: 2
  tolerance: 0
  reference_answer: 'Rank plus the dimension of the null space is the number of *columns*: $3 + 2 = 5$.'
  difficulty: 1
- key: rank-and-null-space-recall-2
  concept: rank-and-null-space
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the **column space** of a matrix?
  options:
  - text: All vectors it can give as an output
    correct: true
  - text: All vectors that it sends to zero
    note: That is the null space, a set of inputs.
  - text: All vectors that are one of its columns
    note: The columns only span it. All their combinations belong to it.
  reference_answer: Every output is a combination of the columns, and each combination is an output.
  difficulty: 1
- key: rank-and-null-space-apply-1
  concept: rank-and-null-space
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which vector lies in the **null space** of $\begin{pmatrix}1&3\\2&6\end{pmatrix}$?
  options:
  - text: $(3, -1)$
    correct: true
  - text: $(1, 2)$
    note: This is a column, so it lies in the column space. The matrix sends it to $(7, 14)$.
  - text: $(1, 3)$
    note: This is the first row. The matrix sends it to $(10, 20)$.
  reference_answer: $1 \cdot 3 + 3 \cdot (-1) = 0$ and $2 \cdot 3 + 6 \cdot (-1) = 0$.
  difficulty: 2
- key: rank-and-null-space-connect-1
  concept: rank-and-null-space
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A $3 \times 3$ matrix sends $(1, -2, 1)$ to the zero vector. What must be true?
  options:
  - text: It has no inverse, and its rank is at most 2
    correct: true
  - text: It has no inverse, and its rank is exactly 1
    note: At least one direction is lost, but perhaps only one. Then the rank is 2.
  - text: It has an inverse, and its rank is exactly 3
    note: Zero is also sent to zero. Two inputs with the same output cannot be undone.
  reference_answer: The null space has dimension 1 or more, so the rank is at most $3 - 1 = 2$, and nothing can
    undo the loss.
  difficulty: 3
- key: inverse-matrices-do-1
  concept: inverse-matrices
  kind: check
  dimension: application
  format: sort
  prompt: Can this movement of the plane be undone?
  groups:
    'Yes':
    - Turn by 90 degrees
    - Double the width
    - Swap left and right
    'No':
    - Flatten everything onto one line
    - Send every arrow to $(0, 0)$
  reference_answer: If different points land on the same spot, nobody can send them back.
  difficulty: 2
- key: inverse-matrices-do-2
  concept: inverse-matrices
  kind: check
  dimension: application
  format: blanks
  prompt: Find the inverse of the matrix with rows $(3, 2)$ and $(4, 3)$.
  text: The determinant is {{1}}. So the first row of the inverse is ({{3}}, {{$-2$}}), and the second row is ({{$-4$}},
    3).
  decoys:
  - '2'
  - '4'
  - '17'
  reference_answer: $3 \cdot 3 - 2 \cdot 4 = 1$. Swap the two 3s on the diagonal, and change the signs of 2 and
    4.
  difficulty: 2
- key: inverse-matrices-solve-3
  concept: inverse-matrices
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the inverse of $\begin{pmatrix}4&1\\2&1\end{pmatrix}$. One line is wrong. Fix it.
  lines:
  - The determinant is $4 \cdot 1 - 1 \cdot 2 = 2$.
  - Swap the 4 and the 1 on the diagonal.
  - Change the signs of the other two numbers.
  - Multiply every number by 2.
  wrong: 3
  fix: Divide every number by 2.
  decoys:
  - Subtract 2 from every number.
  - Divide only the diagonal by 2.
  reference_answer: 'Areas grew by the factor 2, so the inverse must shrink them again: divide by the determinant.'
  difficulty: 2
- key: rank-and-null-space-do-1
  concept: rank-and-null-space
  kind: check
  dimension: application
  format: sort
  prompt: What is the rank?
  groups:
    Rank 0:
    - $\begin{pmatrix}0&0\\0&0\end{pmatrix}$
    Rank 1:
    - $\begin{pmatrix}1&2\\2&4\end{pmatrix}$
    - $\begin{pmatrix}0&5\\0&0\end{pmatrix}$
    Rank 2:
    - $\begin{pmatrix}1&2\\2&1\end{pmatrix}$
    - $\begin{pmatrix}3&0\\0&1\end{pmatrix}$
  reference_answer: Count the independent columns.
  difficulty: 2
- key: rank-and-null-space-do-2
  concept: rank-and-null-space
  kind: check
  dimension: application
  format: blanks
  prompt: A matrix has the rows $(1, 0, 2)$ and $(0, 1, 3)$.
  text: It has {{3}} columns, and its rank is {{2}}. So its null space has dimension {{1}}. One vector in the null
    space is ({{$-2$}}, {{$-3$}}, 1).
  decoys:
  - '5'
  - '0'
  reference_answer: $1 \cdot (-2) + 2 \cdot 1 = 0$ and $1 \cdot (-3) + 3 \cdot 1 = 0$.
  difficulty: 2
- key: rank-and-null-space-solve-3
  concept: rank-and-null-space
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Is $(2, 5)$ in the column space of $\begin{pmatrix}1&2\\2&4\end{pmatrix}$? One line is wrong. Fix it.
  lines:
  - Both columns are multiples of $(1, 2)$.
  - So every output has the form $(t, 2t)$.
  - $(2, 5)$ has this form, so it is in the column space.
  wrong: 2
  fix: $(2, 5)$ does not have this form, so it is not in the column space.
  decoys:
  - $(2, 5)$ has two numbers, so it is in the column space.
  - $(2, 5)$ has this form with $t = 5$, so it is in the column space.
  reference_answer: For $t = 2$ the second number would have to be 4. A vector need not be a column to be in the
    column space, only a combination of them.
  difficulty: 2
- key: inverse-matrices-distinguish-1
  concept: inverse-matrices
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A picture is first turned by $T$ and then stretched by $S$. Together this is the matrix $ST$. Which matrix
    undoes it?
  options:
  - text: $S^{-1}T^{-1}$
    note: 'Read from the right: this undoes the turn first, but the stretch was the last step.'
  - text: $T^{-1}S^{-1}$
    correct: true
  - text: $TS$
    note: This does both steps again, in the other order.
  reference_answer: 'Undo the last step first. Read from the right, $T^{-1}S^{-1}$ first takes back the stretch
    and then the turn. Check: $T^{-1}S^{-1}ST = T^{-1}T = I$.'
  difficulty: 3
- key: inverse-matrices-transfer-1
  concept: inverse-matrices
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A simple secret code sends the pair $(x, y)$ as $(2x + y, x + y)$. You receive $(11, 7)$. What was $x$?
  answer: 4
  tolerance: 0
  reference_answer: The matrix with the rows $(2, 1)$ and $(1, 1)$ has determinant 1, and its inverse has the rows
    $(1, -1)$ and $(-1, 2)$. So $x = 11 - 7 = 4$ and $y = -11 + 14 = 3$. If the determinant were 0, two messages
    would look the same.
  difficulty: 3
- key: rank-and-null-space-distinguish-1
  concept: rank-and-null-space
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The matrix $\begin{pmatrix}1&1\\2&2\end{pmatrix}$ takes a vector and gives a vector. Where does each of
    these belong?
  groups:
    In the column space:
    - $(1, 2)$
    - $(3, 6)$
    In the null space:
    - $(1, -1)$
    - $(-2, 2)$
    In neither:
    - $(1, 1)$
    - $(2, 1)$
  reference_answer: 'Every output is a multiple of $(1, 2)$: that is the column space. An input is lost if its two
    numbers add up to 0: that is the null space. The first is about what comes out, the second about what goes in.'
  difficulty: 4
- key: rank-and-null-space-transfer-1
  concept: rank-and-null-space
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A table says how much 1,000 people like 500 films. It has rank 3, so it is a product of a $1000 \times
    3$ and a $3 \times 500$ matrix. How many numbers must be stored for these two?
  answer: 4500
  tolerance: 0
  unit: numbers
  reference_answer: $3000 + 1500 = 4500$ in place of 500,000. Each person and each film gets just 3 numbers. Real
    tables have low rank only roughly, but this idea stands behind many recommendations.
  difficulty: 4
---

## The undo button {#inverse-matrices}
<!-- locator: Idea 1 -->
<!-- concept: inverse-matrices -->
<!-- level: beginner -->

You turned a photo to the left. To undo it, turn it to the right. You made it twice as wide. To undo it, halve the width. These steps have an **undo button**.

Now squash the photo flat, until it is only a line. Can you get it back? No. Points that were far apart now lie on the same spot. Nobody can tell which was which.

For a matrix it is the same. The matrix that undoes $A$ is called the **inverse**, written $A^{-1}$. It exists if nothing was squashed flat. So look at the determinant: it must not be 0.

<!-- level: intermediate -->

$A^{-1}A = AA^{-1} = I$, where $I$ is the **identity** matrix that leaves everything as it is. For a $2 \times 2$ matrix with $ad - bc \ne 0$:

$$
\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix}d&-b\\-c&a\end{pmatrix}
$$

So: swap $a$ and $d$, change the signs of $b$ and $c$, and divide by the determinant. Example with determinant $6 - 5 = 1$:

$$
\begin{pmatrix}2&1\\5&3\end{pmatrix}^{-1} = \begin{pmatrix}3&-1\\-5&2\end{pmatrix}
$$

If $Ax = b$, then $x = A^{-1}b$. For $b = (4, 11)$ this gives $x = (12 - 11, -20 + 22) = (1, 2)$.

To undo two steps, undo the last one first: $(AB)^{-1} = B^{-1}A^{-1}$.

<!-- level: advanced -->

For a square matrix many statements say the same thing: it has an inverse, its determinant is not 0, its columns are independent, its columns span the space, and $Ax = 0$ has only the solution $x = 0$. If one is true, all are.

In practice you rarely compute an inverse. To solve one system, row reduction needs about a third of the work and is usually at least as accurate. Read $A^{-1}b$ as "the solution of $Ax = b$".

There is no division of matrices. "$\frac{B}{A}$" would not say whether you mean $A^{-1}B$ or $BA^{-1}$, and these are different in general.


## What gets through, what gets lost {#rank-and-null-space}
<!-- locator: Idea 2 -->
<!-- concept: rank-and-null-space -->
<!-- level: beginner -->

A machine takes two numbers $x$ and $y$. It gives back $x + y$, and twice that.

- Put in $(1, 0)$: out comes $(1, 2)$.
- Put in $(3, 1)$: out comes $(4, 8)$.
- Put in $(1, -1)$: out comes $(0, 0)$.

All outputs lie on *one line*. And one direction is invisible to the machine: walk along $(1, -1)$, and the output does not change at all.

So 2 directions go in. 1 gets through, and 1 is lost. Every matrix keeps such accounts: what gets through plus what is lost is what went in.

<!-- level: intermediate -->

For a matrix $A$ with $n$ columns:

- The **column space** is the set of all outputs $Ax$. It is the span of the columns.
- The **null space** is the set of all $x$ with $Ax = 0$.
- The **rank** is the dimension of the column space. It equals the number of pivots.

The **rank theorem**: rank plus the dimension of the null space is $n$. Example:

$$
A = \begin{pmatrix}1&2&1\\0&0&1\end{pmatrix}
$$

There are pivots in columns 1 and 3, so the rank is 2. The null space has dimension $3 - 2 = 1$. It is spanned by $(-2, 1, 0)$.

$Ax = b$ has a solution exactly when $b$ lies in the column space.

<!-- level: advanced -->

The null space also explains when solutions are unique: if $Ax = b$ has a solution, it is the only one exactly when the null space contains nothing but 0.

The span of the *rows* has the same dimension as the span of the columns, even if the matrix is $3 \times 1000$. So its rank is at most 3. This is a real theorem and not obvious at first sight.

In data, the exact rank is fragile, for a little noise makes almost any matrix full rank. The better question is how close the matrix is to one of *low* rank. If it is close, a large table can be stored as a product of two thin ones. Recommendation systems and data compression use this.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Invertibility](https://understandinglinearalgebra.org/sec-matrix-inverse.html) in Understanding Linear Algebra by David Austin.
- [The Rank Theorem](https://textbooks.math.gatech.edu/ila/rank-thm.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
