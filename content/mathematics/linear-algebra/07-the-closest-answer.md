---
slug: the-closest-answer
title: The closest answer
objectives:
- Project a vector onto a line
- Fit a line to points by least squares
concepts:
- orthogonal-projection
- least-squares-fit
exercises:
- key: orthogonal-projection-recall-1
  concept: orthogonal-projection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: $p$ is the projection of $b$ onto a line. What is true of the leftover $b - p$?
  options:
  - text: It is at a right angle to the line
    correct: true
  - text: It always runs parallel to the line
    note: The part along the line is $p$ itself.
  - text: It always has the same length as $p$
    note: For $b = (4, 3)$ and the road to the east, they are 3 and 4 long.
  reference_answer: If it were not at a right angle, another point of the line would be closer.
  difficulty: 1
- key: orthogonal-projection-recall-2
  concept: orthogonal-projection
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the projection of $(5, 7)$ onto the line through $(0, 1)$?
  options:
  - text: $(0, 7)$
    correct: true
  - text: $(5, 0)$
    note: This lies on the line to the east. The line here runs north.
  - text: $(0, 12)$
    note: The 5 is not added. It is the part that is lost.
  reference_answer: On the line to the north, the closest point has the same height, 7.
  difficulty: 1
- key: orthogonal-projection-apply-1
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Project $(5, 5)$ onto the line through $(3, 1)$. What is the **first** number of the result?
  answer: 6
  tolerance: 0
  reference_answer: $a \cdot b = 20$ and $a \cdot a = 10$, so the factor is 2 and $p = (6, 2)$. The leftover is
    $(-1, 3)$, and $3 \cdot (-1) + 1 \cdot 3 = 0$.
  difficulty: 2
- key: least-squares-fit-recall-1
  concept: least-squares-fit
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does least squares make as small as possible?
  options:
  - text: The sum of the squared misses
    correct: true
  - text: The number of points missed
    note: A best line may miss every single point.
  - text: The largest of all the misses
    note: This is another method. Least squares looks at all misses together.
  reference_answer: Every miss counts, and large misses count far more.
  difficulty: 1
- key: least-squares-fit-recall-2
  concept: least-squares-fit
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: The line $y = 1 + 2x$ is compared with the points $(0, 2)$, $(1, 3)$ and $(2, 7)$. What is the sum of
    the squared misses?
  answer: 5
  tolerance: 0
  reference_answer: The line gives 1, 3 and 5. The misses are 1, 0 and 2, so the sum is $1 + 0 + 4 = 5$.
  difficulty: 1
- key: least-squares-fit-apply-1
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Fit $y = dx$, a line through the origin, to the points $(1, 3)$, $(2, 5)$ and $(3, 5)$. What is the best
    $d$? (Project $(3, 5, 5)$ onto $(1, 2, 3)$.)
  answer: 2
  tolerance: 0
  reference_answer: $a \cdot b = 3 + 10 + 15 = 28$ and $a \cdot a = 14$, so $d = 2$.
  difficulty: 2
- key: least-squares-fit-connect-1
  concept: least-squares-fit
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: $Ax = b$ has no solution, and $\hat{x}$ is the least squares answer. What is $A\hat{x}$?
  options:
  - text: The projection of $b$ onto the column space of $A$
    correct: true
  - text: The projection of $b$ onto the null space of $A$
    note: Outputs of $A$ lie in the column space. The null space consists of inputs.
  - text: The vector $b$ itself, since the misses cancel out
    note: Then $\hat{x}$ would be a solution, and there is none.
  reference_answer: $A\hat{x}$ must be an output of $A$, and the closest one to $b$ is its projection.
  difficulty: 3
- key: orthogonal-projection-do-1
  concept: orthogonal-projection
  kind: check
  dimension: application
  format: blanks
  prompt: Project $b = (7, 4)$ onto the line through $a = (1, 2)$.
  text: $a \cdot b$ is {{15}} and $a \cdot a$ is {{5}}. So the factor is {{3}}, and the second number of the projection
    is {{6}}. What is left over is ({{4}}, {{$-2$}}).
  decoys:
  - '11'
  - '2'
  reference_answer: '$p = 3(1, 2) = (3, 6)$, and $(7, 4) - (3, 6) = (4, -2)$. Check: $4 - 4 = 0$.'
  difficulty: 2
- key: orthogonal-projection-do-2
  concept: orthogonal-projection
  kind: check
  dimension: application
  format: order
  prompt: How do you project $b$ onto the line through $a$? Put the steps in order.
  items:
  - Work out $a \cdot b$ and $a \cdot a$
  - Divide the first number by the second
  - Multiply $a$ by this factor to get $p$
  - Subtract $p$ from $b$ to get the leftover
  - Check that the leftover dotted with $a$ gives 0
  reference_answer: Each step needs the result of the one before.
  difficulty: 2
- key: orthogonal-projection-solve-3
  concept: orthogonal-projection
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Project $(2, 6)$ onto the line through $(1, 1)$. Find the wrong line and fix it.
  lines:
  - $a \cdot b = 8$ and $a \cdot a = 2$
  - The factor is $\frac{2}{8} = \frac{1}{4}$.
  - Multiply $(1, 1)$ by this factor.
  wrong: 1
  fix: The factor is $\frac{8}{2} = 4$.
  decoys:
  - The factor is $8 \cdot 2 = 16$.
  - The factor is $8 - 2 = 6$.
  reference_answer: $p = (4, 4)$, and the leftover $(-2, 2)$ is orthogonal to $(1, 1)$.
  difficulty: 2
- key: least-squares-fit-do-1
  concept: least-squares-fit
  kind: check
  dimension: application
  format: blanks
  prompt: You measure 3, 4 and 11. Find the best single number by least squares.
  text: The best number is {{6}}. The misses, measured value minus best number, are {{$-3$}}, {{$-2$}} and {{5}}
    in this order. The sum of their squares is {{38}}.
  decoys:
  - '4'
  - '0'
  - '18'
  reference_answer: The best single number is the mean, $18 \div 3 = 6$. The squares are $9 + 4 + 25 = 38$.
  difficulty: 2
- key: least-squares-fit-do-2
  concept: least-squares-fit
  kind: check
  dimension: application
  format: sort
  prompt: Is there a straight line through all three points, or only a best fit?
  groups:
    A line fits exactly:
    - $(0, 1), (1, 3), (2, 5)$
    - $(0, 4), (1, 4), (2, 4)$
    Only a best fit:
    - $(0, 0), (1, 1), (2, 3)$
    - $(0, 1), (1, 3), (2, 1)$
  reference_answer: The points lie on one line only if $y$ changes by the same amount in both steps.
  difficulty: 2
- key: least-squares-fit-solve-3
  concept: least-squares-fit
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Fit $y = c + dx$ to the points $(0, 2)$, $(1, 1)$, $(2, 6)$. Put the steps in order.
  items:
  - 'Add up over the points: $\sum x = 3$, $\sum x^2 = 5$, $\sum y = 9$, $\sum xy = 13$'
  - 'Write the normal equations: $3c + 3d = 9$ and $3c + 5d = 13$'
  - 'Subtract the first equation from the second: $2d = 4$, so $d = 2$'
  - 'Put this into the first equation: $c = 1$'
  - The best line is $y = 1 + 2x$
  reference_answer: The misses are $1, -2, 1$. They add up to 0.
  difficulty: 2
- key: orthogonal-projection-distinguish-1
  concept: orthogonal-projection
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: You project $(3, 4)$ onto the line through $(1, 0)$, and then onto the line through $(5, 0)$. How do the
    results compare?
  options:
  - text: The second is 5 times as long
    note: 'The length of $a$ cancels: it appears twice above and twice below the line of the fraction.'
  - text: They are the same
    correct: true
  - text: The second is a fifth as long
    note: 'Work it out: $\frac{15}{25}(5, 0)$.'
  reference_answer: Both are $(3, 0)$. The projection depends on the line, and $(1, 0)$ and $(5, 0)$ lie on the
    same one.
  difficulty: 3
- key: orthogonal-projection-transfer-1
  concept: orthogonal-projection
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A cyclist rides in the direction $(4, 3)$. The wind pushes with the force $(10, 5)$, in newtons. How many
    newtons push along the direction of the ride? (Take the dot product and divide it by the length of the direction.)
  answer: 11
  tolerance: 0.01
  unit: newtons
  reference_answer: $\frac{40 + 15}{5} = 11$. This is the length of the projection of the wind onto the road. The
    rest of the wind only pushes sideways. In physics, only the part along the motion does work.
  difficulty: 4
- key: least-squares-fit-distinguish-1
  concept: least-squares-fit
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Three of the points $(0, 0)$, $(1, 1)$, $(2, 2)$, $(3, 30)$ lie on $y = x$. The least squares line misses
    all four. Which line has the smaller sum of *squared* misses?
  options:
  - text: $y = x$, as it hits three points exactly
    note: Its one miss is 27, and $27^2 = 729$.
  - text: The least squares line
    correct: true
  - text: Both have the same sum
    note: The least squares line is defined as the one with the smallest sum.
  reference_answer: The least squares line is $y = -5.4 + 9.1x$, with a sum of about 219 in place of 729. It prefers
    several middling misses to a huge one. So one wild point can pull it away from all the others.
  difficulty: 4
- key: least-squares-fit-transfer-1
  concept: least-squares-fit
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A model predicts the values 3, 5 and 9. The true values are 4, 7 and 11. Many learning programs judge
    a model by the *mean* of the squared misses. What is it here?
  answer: 3
  tolerance: 0.001
  reference_answer: The misses are 1, 2 and 2, the squares are 1, 4 and 4, and $9 / 3 = 3$. Dividing by the number
    of values does not change which model is best, so training with this measure is least squares.
  difficulty: 3
---

## The shortest way to the road {#orthogonal-projection}
<!-- locator: Idea 1 -->
<!-- concept: orthogonal-projection -->
<!-- level: beginner -->

You stand in a field. A straight road runs past. What is the shortest way to it?

You walk so that you meet the road at a **right angle**. Any other way is longer. The point where you arrive is your **projection** onto the road.

If the road runs straight east and you stand at $(4, 3)$, it is easy: you arrive at $(4, 0)$. You keep the 4, and the 3 is what you had to walk.

For a slanted road you need a small sum. But the idea stays the same: the point on the road, plus a walk at a right angle, is where you stand.

<!-- level: intermediate -->

The projection of $b$ onto the line through $a$ is a multiple of $a$:

$$
p = \frac{a \cdot b}{a \cdot a} \, a
$$

Example: $a = (2, 1)$ and $b = (3, 4)$.

- $a \cdot b = 6 + 4 = 10$
- $a \cdot a = 4 + 1 = 5$
- $p = \frac{10}{5}(2, 1) = (4, 2)$

What is left over is $e = b - p = (-1, 2)$. It is orthogonal to the line: $a \cdot e = -2 + 2 = 0$. This is always a good check.

The formula comes from this very condition: we want the number $c$ for which $a \cdot (b - ca) = 0$.

<!-- level: advanced -->

Projecting is linear, so there is a matrix $P$ for it. Projecting a second time changes nothing: $P^2 = P$. And it has no inverse, unless it projects onto the whole space, since everything along the leftover direction is lost.

To project onto a plane, you may project onto two basis vectors and add the results, but *only* if these two are orthogonal. If they are not, the shared part is counted twice.

The idea reaches far beyond arrows. With a suitable dot product for functions, the parts of a sound at each pitch are projections onto waves. This is the heart of Fourier series.


## Miss by as little as you can {#least-squares-fit}
<!-- locator: Idea 2 -->
<!-- concept: least-squares-fit -->
<!-- level: beginner -->

You weigh the same bag on three scales. They say 4, 5 and 9 kilos. What is the best single guess?

Try 5. The misses are 1, 0 and 4. Square them and add: $1 + 0 + 16 = 17$.

Try 6. The misses are 2, 1 and 3. The squares add up to $4 + 1 + 9 = 14$. Better!

In fact nothing beats 6. It is the average.

With points on paper you do the same. No straight line goes through all of them. So take the line that makes the sum of the squared misses smallest. This is called **least squares**.

<!-- level: intermediate -->

If $Ax = b$ has no solution, look for the $\hat{x}$ that brings $A\hat{x}$ as close to $b$ as possible. Then $A\hat{x}$ is the projection of $b$ onto the column space, and the miss is orthogonal to all columns. This gives the **normal equations**:

$$
A^T A \hat{x} = A^T b
$$

Here $A^T$ is $A$ with its rows and columns swapped.

For a line $y = c + dx$ through $n$ points they are:

$$
nc + d\sum x = \sum y
$$

$$
c\sum x + d\sum x^2 = \sum xy
$$

Points $(0, 1), (1, 0), (2, 5)$: $3c + 3d = 6$ and $3c + 5d = 10$. So $d = 2$ and $c = 0$, and the line is $y = 2x$. The misses are $1, -2, 1$.

<!-- level: advanced -->

Why squares? They punish large misses, they lead to linear equations, and if the errors follow a normal distribution, the answer is also the most likely one. But one wild point can drag the whole line along. Adding up the plain sizes of the misses is more robust: for a single guess it gives the median and not the mean.

The misses are measured *up and down*, not at a right angle to the drawn line. The right angle is in another space, the one in which $b$ is a single vector with one number per point.

The answer is unique exactly when the columns of $A$ are independent. If all points have the same $x$, no single best line exists.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Orthogonal Projection](https://textbooks.math.gatech.edu/ila/projections.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
- [Orthogonal least squares](https://understandinglinearalgebra.org/sec-least-squares.html) in Understanding Linear Algebra by David Austin.
