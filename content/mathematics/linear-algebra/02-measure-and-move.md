---
slug: measure-and-move
title: Measure and move
objectives:
- Use the dot product to find lengths and right angles
- Work out where a matrix sends a vector
concepts:
- dot-product
- matrix-transformations
exercises:
- key: dot-product-recall-1
  concept: dot-product
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $(2, 3) \cdot (4, -1)$?
  answer: 5
  tolerance: 0
  reference_answer: $2 \cdot 4 + 3 \cdot (-1) = 8 - 3 = 5$.
  difficulty: 1
- key: dot-product-recall-2
  concept: dot-product
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The dot product of two arrows is negative. What do you know?
  options:
  - text: The angle between them is above 90 degrees
    correct: true
  - text: At least one of them has to point to the left
    note: $(1, 1)$ and $(1, -5)$ both point to the right, and their dot product is $-4$.
  - text: The angle between them is below 90 degrees
    note: Then the dot product would be positive.
  reference_answer: The sign of the dot product is the sign of $\cos\theta$, and this is negative above 90 degrees.
  difficulty: 1
- key: dot-product-apply-1
  concept: dot-product
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: For which number $k$ is $(6, k)$ orthogonal to $(2, -3)$?
  answer: 4
  tolerance: 0
  reference_answer: $12 - 3k = 0$, so $k = 4$.
  difficulty: 2
- key: matrix-transformations-recall-1
  concept: matrix-transformations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Where does the matrix $\begin{pmatrix}3&1\\0&2\end{pmatrix}$ send $(0, 1)$?
  options:
  - text: To $(1, 2)$
    correct: true
  - text: To $(3, 0)$
    note: This is the first column, where $(1, 0)$ goes.
  - text: To $(0, 2)$
    note: This is the second row. The landing places are the columns.
  reference_answer: The second column shows where $(0, 1)$ lands.
  difficulty: 1
- key: matrix-transformations-recall-2
  concept: matrix-transformations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which movement of the plane can **not** be done by a $2 \times 2$ matrix?
  options:
  - text: Shift everything 3 to the right
    correct: true
  - text: Turn everything by 90 degrees
    note: The columns are $(0, 1)$ and $(-1, 0)$ for a turn to the left.
  - text: Stretch everything to double width
    note: The columns are $(2, 0)$ and $(0, 1)$.
  reference_answer: A matrix always leaves the origin where it is. A shift moves it.
  difficulty: 1
- key: matrix-transformations-apply-1
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A matrix has the rows $(2, 1)$ and $(1, 4)$. What is the **first** number of the vector that it makes
    out of $(3, -1)$?
  answer: 5
  tolerance: 0
  reference_answer: $2 \cdot 3 + 1 \cdot (-1) = 5$. The whole result is $(5, -1)$.
  difficulty: 2
- key: matrix-transformations-connect-1
  concept: matrix-transformations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The rows of a matrix are $(1, 2)$ and $(3, -1)$. Which vector does it send to a place whose **first**
    number is 0?
  options:
  - text: $(2, -1)$
    correct: true
  - text: $(1, 2)$
    note: It is the first row itself, and its dot product with that row is 5.
  - text: $(1, 3)$
    note: It is orthogonal to the second row, so the *second* number becomes 0.
  reference_answer: 'The first number is the dot product with the first row: $1 \cdot 2 + 2 \cdot (-1) = 0$. So
    the vector must be orthogonal to that row.'
  difficulty: 3
- key: dot-product-do-1
  concept: dot-product
  kind: check
  dimension: application
  format: blanks
  prompt: Take $v = (3, 4)$ and $w = (2, 1)$.
  text: $v \cdot w$ is 6 plus {{4}}, which makes {{10}}. For the length of $v$, first find $v \cdot v$, which is
    {{25}}. So the length of $v$ is {{5}}.
  decoys:
  - '7'
  - '24'
  reference_answer: $3 \cdot 2 + 4 \cdot 1 = 10$, and $\sqrt{9 + 16} = 5$.
  difficulty: 2
- key: dot-product-do-2
  concept: dot-product
  kind: check
  dimension: application
  format: sort
  prompt: Which angle do these arrows make with $(2, 1)$?
  groups:
    Below 90 degrees:
    - $(1, 1)$
    - $(3, -1)$
    Exactly 90 degrees:
    - $(-1, 2)$
    - $(2, -4)$
    Above 90 degrees:
    - $(-2, 0)$
    - $(1, -5)$
  reference_answer: The dot products are 3 and 5, then 0 and 0, then $-4$ and $-3$.
  difficulty: 2
- key: dot-product-solve-3
  concept: dot-product
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the length of $(6, -8)$. One line is wrong. Fix it.
  lines:
  - 'Dot the vector with itself: $6 \cdot 6 + (-8) \cdot (-8)$'
  - $= 36 - 64 = -28$
  - The length is the square root of this number.
  wrong: 1
  fix: $= 36 + 64 = 100$
  decoys:
  - $= 6 - 8 = -2$
  - $= 12 + 16 = 28$
  reference_answer: $(-8) \cdot (-8) = 64$, so the length is 10. A vector dotted with itself is never negative.
  difficulty: 2
- key: matrix-transformations-do-1
  concept: matrix-transformations
  kind: check
  dimension: application
  format: blanks
  prompt: A matrix sends $(1, 0)$ to $(4, 1)$, and $(0, 1)$ to $(-2, 3)$. Where does $(2, 5)$ go?
  text: 'Twice the first landing place is ({{8}}, 2). Five times the second is ({{$-10$}}, {{15}}). Added together:
    ({{$-2$}}, {{17}}).'
  decoys:
  - '18'
  - '13'
  reference_answer: $2(4, 1) + 5(-2, 3) = (8 - 10, 2 + 15) = (-2, 17)$.
  difficulty: 2
- key: matrix-transformations-do-2
  concept: matrix-transformations
  kind: check
  dimension: application
  format: sort
  prompt: What does each matrix do to the east arrow $(1, 0)$?
  groups:
    Leaves it as it is:
    - $\begin{pmatrix}1&2\\0&1\end{pmatrix}$
    - $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$
    Makes it longer:
    - $\begin{pmatrix}3&0\\0&1\end{pmatrix}$
    - $\begin{pmatrix}2&5\\0&1\end{pmatrix}$
    Turns it to the north:
    - $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$
    - $\begin{pmatrix}0&1\\1&0\end{pmatrix}$
  reference_answer: Look only at the first column. That is where $(1, 0)$ lands.
  difficulty: 2
- key: matrix-transformations-solve-3
  concept: matrix-transformations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Multiply $\begin{pmatrix}2&3\\1&-1\end{pmatrix}$ by the vector $(4, 2)$. Find the wrong line and fix it.
  lines:
  - 'First number: $2 \cdot 4 + 3 \cdot 2 = 14$'
  - 'Second number: $3 \cdot 4 + (-1) \cdot 2 = 10$'
  - The result is a vector with two numbers.
  wrong: 1
  fix: 'Second number: $1 \cdot 4 + (-1) \cdot 2 = 2$'
  decoys:
  - 'Second number: $1 \cdot 4 + 1 \cdot 2 = 6$'
  - 'Second number: $1 \cdot 2 + (-1) \cdot 4 = -2$'
  reference_answer: The second number is the second *row*, $(1, -1)$, dotted with the vector. The wrong line used
    the second column.
  difficulty: 2
- key: dot-product-distinguish-1
  concept: dot-product
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Take $v = (1, 1)$. Its dot product with $(10, 0)$ is 10, and with $(2, 2)$ it is 4. Which of the two points
    more nearly the same way as $v$?
  options:
  - text: $(10, 0)$, since its dot product is larger
    note: It is larger only because this arrow is long.
  - text: $(2, 2)$
    correct: true
  - text: Both the same, since both products are positive
    note: Positive says only that the angle is below 90 degrees.
  reference_answer: 'The dot product mixes length and direction. Divide by the lengths: $(2, 2)$ has the angle 0,
    and $(10, 0)$ has 45 degrees. Search programs that compare texts do this division for the same reason.'
  difficulty: 3
- key: dot-product-transfer-1
  concept: dot-product
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An artificial neuron multiplies each input by its weight, adds up the results and then adds a fixed number,
    the bias. The inputs are $(2, 0, 3)$, the weights are $(1, -4, 2)$ and the bias is $-5$. What comes out?
  answer: 3
  tolerance: 0
  reference_answer: 'It is a dot product plus the bias: $2 + 0 + 6 - 5 = 3$. The second input has a large weight,
    but it is 0 and adds nothing. A neural network does this billions of times.'
  difficulty: 3
- key: matrix-transformations-distinguish-1
  concept: matrix-transformations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these movements of the plane can be done by a matrix?
  groups:
    A matrix can do it:
    - Turn by 30 degrees about the origin
    - Mirror at the horizontal axis
    - Send every point to the origin
    No matrix can do it:
    - Move everything up by 2
    - Square both numbers of each point
  reference_answer: 'The matrix with only zeros sends everything to the origin. Moving up shifts the origin, and
    squaring bends straight lines: $(1, 1)$ stays, but $(2, 2)$ goes to $(4, 4)$ and $(1, 2)$ to $(1, 4)$.'
  difficulty: 3
- key: matrix-transformations-transfer-1
  concept: matrix-transformations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: One loaf of bread takes 500 g of flour and 10 g of salt. One pizza takes 300 g of flour and 5 g of salt.
    The matrix with the rows $(500, 300)$ and $(10, 5)$ turns an order into ingredients. What is the **second**
    number for the order $(4, 6)$?
  answer: 70
  tolerance: 0
  unit: grams
  reference_answer: $10 \cdot 4 + 5 \cdot 6 = 70$ grams of salt. Each column is the recipe for one product, and
    the result mixes the columns. Nothing here moves in a plane, but the calculation is the same.
  difficulty: 3
---

## Pulling the same way {#dot-product}
<!-- locator: Idea 1 -->
<!-- concept: dot-product -->
<!-- level: beginner -->

You buy 3 apples and 2 loaves. An apple costs 2, and a loaf costs 4. You pay $3 \cdot 2 + 2 \cdot 4 = 14$.

You multiplied matching numbers and added. That is the **dot product** of $(3, 2)$ and $(2, 4)$.

For arrows, it tells you whether they pull the same way:

- $(3, 1) \cdot (1, 2) = 3 + 2 = 5$. More than zero: roughly the same way.
- $(2, 1) \cdot (-1, 2) = -2 + 2 = 0$. Exactly zero: a perfect corner, like the corner of a page.
- $(2, 1) \cdot (-3, 1) = -6 + 1 = -5$. Less than zero: they pull against each other.

<!-- level: intermediate -->

$v \cdot w = v_1 w_1 + v_2 w_2$, and so on for longer vectors. The result is a *number*, not a vector.

**Length.** By Pythagoras, $|v| = \sqrt{v \cdot v}$. For $(3, 4)$ this is $\sqrt{9 + 16} = 5$.

**Angle.** For the angle $\theta$ between $v$ and $w$:

$$
v \cdot w = |v| \, |w| \cos\theta
$$

So the sign shows the kind of angle: positive below 90 degrees, negative above. If $v \cdot w = 0$, the vectors are **orthogonal**: they stand at a right angle.

Example: $(1, 0) \cdot (1, 1) = 1$, with lengths $1$ and $\sqrt{2}$. So $\cos\theta = \frac{1}{\sqrt{2}}$, and the angle is 45 degrees.

<!-- level: advanced -->

Dividing by both lengths leaves only $\cos\theta$, the **cosine similarity**. Search engines use it to compare texts that were turned into long vectors, because it ignores length and looks only at direction. Whether a high value means "similar in meaning" depends on how the vectors were made. The geometry does not promise it.

As $\cos\theta$ lies between $-1$ and $1$, we get the **Cauchy-Schwarz inequality** $|v \cdot w| \le |v| \, |w|$. In spaces with many dimensions, it is what makes the word "angle" meaningful at all. There, intuition can fail: two directions picked at random in 1,000 dimensions are almost always close to a right angle.


## Follow two arrows {#matrix-transformations}
<!-- locator: Idea 2 -->
<!-- concept: matrix-transformations -->
<!-- level: beginner -->

Draw a grid on a rubber sheet and pull it. Where does each point go?

You only have to follow two small arrows: one step east $(1, 0)$, and one step north $(0, 1)$.

Say the east step lands on $(2, 1)$, and the north step on $(0, 3)$. Where does $(3, 2)$ go? It was 3 easts and 2 norths. It still is, but with the new arrows:

$3(2, 1) + 2(0, 3) = (6, 9)$

Write the two landing places side by side, as columns:

$$
\begin{pmatrix}2&0\\1&3\end{pmatrix}
$$

This table is a **matrix**. It stores the whole movement.

<!-- level: intermediate -->

For a matrix $A$ with columns $a_1$ and $a_2$, and a vector $(x, y)$:

$$
A \begin{pmatrix}x\\y\end{pmatrix} = x\,a_1 + y\,a_2
$$

The **first column** is where $(1, 0)$ goes, and the **second column** is where $(0, 1)$ goes.

There is a second way to compute it. Each number of the result is a dot product: *row* times vector. With rows $(2, 0)$ and $(1, 3)$ and the vector $(3, 2)$: $6 + 0 = 6$ and $3 + 6 = 9$.

Such movements are **linear**: grid lines stay straight, parallel and evenly spaced, and the origin stays where it is. A quarter turn to the left sends east to north, and north to west:

$$
\begin{pmatrix}0&-1\\1&0\end{pmatrix}
$$

<!-- level: advanced -->

"Linear" means two things: $A(v + w) = Av + Aw$ and $A(kv) = k(Av)$. This is why two arrows are enough to know everything.

Shifting the whole plane by $(3, 0)$ is *not* linear, because the origin moves. Computer graphics gets round this with an extra coordinate that is always 1. Then a larger matrix can do the shift.

A matrix need not be square. With 2 rows and 3 columns it takes vectors with 3 numbers and gives vectors with 2, like a shadow of a solid thing on the ground. And the same movement gets a different matrix if you choose other basic arrows. The matrix is a description, and the movement is the thing itself.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The dot product](https://understandinglinearalgebra.org/sec-dot-product.html) in Understanding Linear Algebra by David Austin.
- [Matrix Transformations](https://textbooks.math.gatech.edu/ila/matrix-transformations.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, with pictures that you can move.
