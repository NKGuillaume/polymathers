---
slug: as-the-crow-flies
title: As the crow flies
objectives:
- Find the distance between two points from their coordinates
- Tell from the slopes whether two lines are parallel, perpendicular or neither
concepts:
- distance-in-the-plane
- parallel-and-perpendicular-lines
exercises:
- key: distance-in-the-plane-recall-1
  concept: distance-in-the-plane
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the rule for the distance between two points.
  typed: true
  text: Square the difference across and the difference up. Then {{add}} the squares, and take the square {{root}}
    of the result.
  decoys:
  - multiply
  - half
  accept:
  - - Add
  - - Root
  replies:
  - piece: multiply
    note: The product of the two squares has no meaning here. Pythagoras adds them.
  - piece: half
    note: Half of the sum is not the side. You look for the number whose square is the sum.
  reference_answer: This is the rule of Pythagoras, solved for the long side.
  difficulty: 1
- key: distance-in-the-plane-recall-2
  concept: distance-in-the-plane
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: One point lies 3 to the right of another and 4 above it.
  typed: true
  text: The straight distance between them is {{5}}.
  decoys:
  - '7'
  - '25'
  replies:
  - piece: '7'
    note: That is $3 + 4$, the way along the blocks.
  - piece: '25'
    note: That is $3^2 + 4^2$, the square of the distance. The root is still missing.
  reference_answer: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
  difficulty: 1
- key: distance-in-the-plane-apply-1
  concept: distance-in-the-plane
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How far is it from $(1, 1)$ to $(4, 3)$? Round to two decimals.
  answer: 3.61
  tolerance: 0.006
  reference_answer: '3 across and 2 up: $\sqrt{9 + 4} = \sqrt{13} \approx 3.61$.'
  difficulty: 2
- key: parallel-and-perpendicular-lines-recall-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A line has slope $\frac{2}{3}$. Write each answer as a whole number or as a fraction such as 5/7.
  typed: true
  text: A parallel line has slope {{2/3}}. A perpendicular line has slope {{-3/2}}.
  decoys:
  - 3/2
  - -2/3
  accept:
  - []
  - - '-1.5'
    - -1 1/2
    - minus 3/2
  replies:
  - piece: 3/2
    note: Upside down is right, but the sign has to change too.
  - piece: -2/3
    note: The sign has changed, but the fraction has to be turned upside down too.
  reference_answer: 'Parallel: the same slope. Perpendicular: turn the fraction upside down and change the sign.'
  difficulty: 1
- key: parallel-and-perpendicular-lines-recall-2
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Two lines cross at a right angle. Neither of them is upright.
  typed: true
  text: The product of their slopes is {{-1}}.
  decoys:
  - '0'
  - '1'
  accept:
  - - minus 1
    - minus one
    - negative one
    - negative 1
  replies:
  - piece: '0'
    note: The product is 0 only if one of the lines is level. Its partner would then be upright.
  - piece: '1'
    note: Slopes such as 2 and $\frac{1}{2}$ have the product 1. Both lines climb, so they do not cross at a right
      angle.
  reference_answer: For example $2 \cdot \left(-\frac{1}{2}\right) = -1$.
  difficulty: 1
- key: parallel-and-perpendicular-lines-apply-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A line passes through $(2, 1)$ and is perpendicular to $y = \frac{1}{3}x + 2$. At which $y$ does it cross
    the $y$ axis?
  answer: 7
  tolerance: 0
  reference_answer: The new slope is $-3$. The point gives $1 = -3 \cdot 2 + b$, so $b = 7$ and the line is $y =
    -3x + 7$.
  difficulty: 2
- key: parallel-and-perpendicular-lines-connect-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: You stand at $(7, 0)$ and take the shortest way to the straight street $y = x + 1$, which meets it at
    a right angle. How long is your way? Round to one decimal.
  answer: 5.66
  tolerance: 0.05
  reference_answer: The way has slope $-1$ and passes through $(7, 0)$, so it is $y = -x + 7$. It meets the street
    where $x + 1 = -x + 7$, at $(3, 4)$. The distance is $\sqrt{4^2 + 4^2} = \sqrt{32} \approx 5.7$.
  difficulty: 3
- key: distance-in-the-plane-do-1
  concept: distance-in-the-plane
  kind: check
  dimension: application
  format: blanks
  prompt: Find the distance from $(2, 1)$ to $(5, 5)$.
  text: Across it is {{3}}, and up it is {{4}}. The squares are 9 and 16, together {{25}}. So the distance is {{5}}.
  decoys:
  - '7'
  - '12.5'
  replies:
  - piece: '7'
    note: $3 + 4 = 7$ is the way along the blocks. The straight way is shorter.
  - piece: '12.5'
    note: Half of 25 is not the root of 25. Look for the number whose square is 25.
  reference_answer: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
  difficulty: 2
- key: distance-in-the-plane-do-2
  concept: distance-in-the-plane
  kind: check
  dimension: application
  format: order
  prompt: Put the points in order of their distance from $(0, 0)$, nearest first.
  items:
  - $(1, -4)$
  - $(3, 4)$
  - $(6, 0)$
  - $(-5, 5)$
  - $(0, -8)$
  replies:
  - piece: $(-5, 5)$
    before: $(6, 0)$
    note: 'The minus sign does not make it nearer: $25 + 25 = 50$, and that is more than 36.'
  - piece: $(0, -8)$
    before: $(-5, 5)$
    note: $0 + 64 = 64$ is more than $25 + 25 = 50$.
  - piece: $(6, 0)$
    before: $(3, 4)$
    note: $(3, 4)$ is only 5 away, since $9 + 16 = 25$. $(6, 0)$ is 6 away.
  - piece: $(3, 4)$
    before: $(1, -4)$
    note: 'Compare the squares: $1 + 16 = 17$ and $9 + 16 = 25$.'
  reference_answer: The squared distances are 17, 25, 36, 50 and 64. The order of the squares is the order of the
    distances.
  difficulty: 2
- key: distance-in-the-plane-solve-3
  concept: distance-in-the-plane
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Somebody wants the distance from $(2, 3)$ to $(-4, 11)$. Find the wrong line and fix it.
  lines:
  - 'Across: $-4 - 2 = -6$'
  - 'Up: $11 - 3 = 8$'
  - 'Squares: $(-6)^2 = 36$ and $8^2 = 64$'
  - 'Distance: $6 + 8 = 14$'
  wrong: 3
  fix: 'Distance: $\surd(36 + 64) = 10$'
  decoys:
  - 'Distance: $36 + 64 = 100$'
  - 'Distance: $\surd(64 - 36) \approx 5.3$'
  replies:
  - piece: 'Distance: $36 + 64 = 100$'
    note: This is the square of the distance. The root is missing.
  - piece: 'Distance: $\surd(64 - 36) \approx 5.3$'
    note: The squares are added. The long side cannot be shorter than 8.
  reference_answer: Add the squares, then take the root. $6 + 8 = 14$ is the way along the blocks.
  difficulty: 2
- key: parallel-and-perpendicular-lines-do-1
  concept: parallel-and-perpendicular-lines
  kind: check
  dimension: application
  format: blanks
  prompt: Find the line through $(3, 4)$ that is parallel to $y = 3x + 1$.
  text: Parallel lines share their slope, so the new slope is {{$3$}}. The point gives $4 = 3 \cdot 3 + b$, so $b
    =$ {{$-5$}}. A perpendicular line would have the slope {{$-\frac{1}{3}$}}.
  decoys:
  - $1$
  - $\frac{1}{3}$
  - $-3$
  replies:
  - piece: $1$
    note: That is the intercept of the old line. The new line has to pass through $(3, 4)$.
  - piece: $\frac{1}{3}$
    note: For a right angle the sign has to change as well.
  - piece: $-3$
    note: For a right angle the number has to be turned upside down as well.
  reference_answer: 'The line is $y = 3x - 5$. Check: $3 \cdot 3 - 5 = 4$.'
  difficulty: 2
- key: parallel-and-perpendicular-lines-do-2
  concept: parallel-and-perpendicular-lines
  kind: check
  dimension: application
  format: sort
  prompt: How does each line lie to $y = 2x + 1$?
  groups:
    Parallel:
    - $y = 2x - 4$
    - $2x - y = 7$
    Perpendicular:
    - $y = -\frac{1}{2}x + 3$
    - $y = 4 - 0.5x$
    Neither:
    - $y = -2x + 1$
    - $y = \frac{1}{2}x$
  replies:
  - piece: $y = 2x - 4$
    note: The slope is 2 again, and the intercept is another.
  - piece: $2x - y = 7$
    note: 'Solve for $y$: $y = 2x - 7$. The slope is 2.'
  - piece: $y = -\frac{1}{2}x + 3$
    note: $2 \cdot \left(-\frac{1}{2}\right) = -1$.
  - piece: $y = 4 - 0.5x$
    note: 'The slope is the number in front of $x$: $-0.5$. And $2 \cdot (-0.5) = -1$.'
  - piece: $y = -2x + 1$
    note: The product of the slopes is $-4$. Changing the sign alone does not make a right angle.
  - piece: $y = \frac{1}{2}x$
    note: The product of the slopes is $+1$, and not $-1$.
  reference_answer: Bring each line into the form $y = mx + b$, then compare the slopes with 2.
  difficulty: 2
- key: parallel-and-perpendicular-lines-solve-3
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: We look for the line through $(2, 5)$ perpendicular to $y = -\frac{2}{3}x + 1$. Find the wrong line and
    fix it.
  lines:
  - The given line has slope $-\frac{2}{3}$.
  - The new line has slope $\frac{2}{3}$.
  - The point $(2, 5)$ then gives the intercept.
  wrong: 1
  fix: The new line has slope $\frac{3}{2}$.
  decoys:
  - The new line has slope $-\frac{3}{2}$.
  - The new line has slope $-\frac{2}{3}$.
  replies:
  - piece: The new line has slope $-\frac{3}{2}$.
    note: Upside down is right. But the old slope is negative, so the new one is positive.
  - piece: The new line has slope $-\frac{2}{3}$.
    note: This would be a parallel line.
  reference_answer: $-\frac{2}{3} \cdot \frac{3}{2} = -1$. Then $5 = \frac{3}{2} \cdot 2 + b$ gives $b = 2$, so
    the line is $y = \frac{3}{2}x + 2$.
  difficulty: 2
- key: distance-in-the-plane-distinguish-1
  concept: distance-in-the-plane
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: From $(1, 2)$ to $(4, 6)$ it is 3 across and 4 up. What does each result tell you?
  groups:
    The slope:
    - $\frac{4}{3}$
    - Stays the same if 3 and 4 are both doubled
    The straight distance:
    - $5$
    - The root of $3^2 + 4^2$
    The way along the blocks:
    - $7$
    - $3 + 4$
  replies:
  - piece: $\frac{4}{3}$
    note: This is the rise divided by the run.
  - piece: Stays the same if 3 and 4 are both doubled
    note: $\frac{8}{6} = \frac{4}{3}$, while both kinds of length would double.
  - piece: $5$
    note: $\sqrt{9 + 16} = 5$ is the straight way.
  - piece: The root of $3^2 + 4^2$
    note: This is the rule of Pythagoras.
  - piece: $7$
    note: 'This is $3 + 4$: first across, then up.'
  - piece: $3 + 4$
    note: Across and then up is a way along the blocks.
  reference_answer: All three start from the same two differences. The slope divides them and says how steep. The
    distance adds their squares, takes the root and says how far. The way along the blocks just adds them.
  difficulty: 3
- key: distance-in-the-plane-transfer-1
  concept: distance-in-the-plane
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: A phone mast stands at $(2, 3)$ on a map in kilometres. Its signal reaches 10 km in every direction. Which
    villages have a signal?
  groups:
    Signal:
    - Village at $(8, 10)$
    - Village at $(-5, 8)$
    - Village at $(2, 12)$
    No signal:
    - Village at $(10, 10)$
    - Village at $(12, 5)$
    - Village at $(-6, -4)$
  replies:
  - piece: Village at $(8, 10)$
    note: 'It is 6 across and 7 up: $36 + 49 = 85$, and that is less than 100.'
  - piece: Village at $(-5, 8)$
    note: 'It is 7 across and 5 up: $49 + 25 = 74$, and that is less than 100.'
  - piece: Village at $(2, 12)$
    note: It is 0 across and 9 up, so it is 9 km away.
  - piece: Village at $(10, 10)$
    note: 'It is 8 across and 7 up: $64 + 49 = 113$, and that is more than 100.'
  - piece: Village at $(12, 5)$
    note: 'It is 10 across and 2 up: $100 + 4 = 104$, just more than 100.'
  - piece: Village at $(-6, -4)$
    note: 'It is 8 across and 7 down: $64 + 49 = 113$, and that is more than 100.'
  reference_answer: A village has a signal if its distance from the mast is at most 10, so its squared distance
    is at most 100. The squared distances are 85, 74 and 81 for the first three, and 113, 104 and 113 for the others.
    The edge of the signal is a circle.
  difficulty: 3
- key: parallel-and-perpendicular-lines-distinguish-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two different lines have these slopes. How do they lie to each other?
  groups:
    They never meet:
    - $\frac{3}{4}$ and $0.75$
    They cross at a right angle:
    - $-2$ and $0.5$
    - $1$ and $-1$
    They cross at another angle:
    - $4$ and $-4$
    - $\frac{3}{5}$ and $\frac{5}{3}$
  replies:
  - piece: $\frac{3}{4}$ and $0.75$
    note: $\frac{3}{4} = 0.75$. Two different lines with the same slope are parallel.
  - piece: $-2$ and $0.5$
    note: $-2 \cdot 0.5 = -1$.
  - piece: $1$ and $-1$
    note: $1 \cdot (-1) = -1$. The number 1 stays 1 when you turn it upside down.
  - piece: $4$ and $-4$
    note: The product is $-16$. Only the sign has changed.
  - piece: $\frac{3}{5}$ and $\frac{5}{3}$
    note: The product is $+1$. The sign should have changed as well.
  reference_answer: Lines with different slopes always cross somewhere. Only a product of $-1$ makes it a right
    angle. Changing the sign alone, or turning the fraction alone, is not enough.
  difficulty: 3
- key: parallel-and-perpendicular-lines-transfer-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A carpenter enters the corners of a wooden triangle into a program: $A(0, 0)$, $B(6, 2)$ and $C(4, 8)$.
    One corner should be a right angle. Which one is it?'
  options:
  - text: Corner $A$
    note: The sides at $A$ have the slopes $\frac{1}{3}$ and $2$. Their product is $\frac{2}{3}$.
  - text: Corner $B$
    correct: true
  - text: Corner $C$
    note: The sides at $C$ have the slopes $2$ and $-3$. Their product is $-6$.
  - text: None of them
    note: Work out the slopes of all three sides. One pair has the product $-1$.
  reference_answer: The slope from $A$ to $B$ is $\frac{2}{6} = \frac{1}{3}$. From $B$ to $C$ it is $\frac{8 - 2}{4
    - 6} = -3$. The product is $-1$, so the right angle is at $B$, where these two sides meet.
  difficulty: 3
---

## Six across, eight up {#distance-in-the-plane}
<!-- locator: Idea 1 -->
<!-- concept: distance-in-the-plane -->
<!-- level: beginner -->

On a street map a cafe stands at $(1, 2)$ and a library at $(7, 10)$. One unit is one block.

On foot you follow the streets: 6 blocks across and 8 blocks up. That makes 14 blocks.

A crow flies straight. Its way is the long side of a triangle with a right angle, and the short sides are 6 and 8. For such triangles there is an old rule, named after **Pythagoras**: the squares of the two short sides add up to the square of the long side.

$$6^2 + 8^2 = 36 + 64 = 100$$

The number with the square 100 is 10. So the crow flies 10 blocks.

<!-- level: intermediate -->

The **distance** between two points is the length of the straight line that joins them:

$$d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$

The root undoes the squares: $\sqrt{100} = 10$, because $10^2 = 100$.

From $(-1, 2)$ to $(4, 14)$ it is $4 - (-1) = 5$ across and $14 - 2 = 12$ up. So $d = \sqrt{25 + 144} = \sqrt{169} = 13$.

Add *before* you take the root. $5 + 12 = 17$ is the way along the blocks, and not the distance.

Walking the blocks and flying straight are two ways to measure one trip. The picture stops here: the Earth is round, so a long flight does not follow a straight line on a flat map.

<!-- level: advanced -->

A minus sign in a difference does no harm, since squares are never negative. So the distance from A to B equals the distance from B to A.

All points at distance $r$ from the point $(a, b)$ form a circle. The distance rule, squared, is its equation:

$$(x - a)^2 + (y - b)^2 = r^2$$

To see which of two points is nearer, compare the squared distances. The larger square belongs to the larger distance, and a program saves the work of the roots.

In space one more square is added. A box with sides 2, 3 and 6 has the diagonal $\sqrt{4 + 9 + 36} = 7$. The same rule goes on in any number of dimensions.


## Streets that cross squarely {#parallel-and-perpendicular-lines}
<!-- locator: Idea 2 -->
<!-- concept: parallel-and-perpendicular-lines -->
<!-- level: beginner -->

A street on the map goes 4 blocks across and 3 up, again and again. Its slope is $\frac{3}{4}$.

A second street runs beside it and never meets it. It also goes 4 across and 3 up, so it has the *same* slope. The two are **parallel**.

A third street crosses the first at a right angle. The two are **perpendicular**. To find its slope, turn the step by a quarter turn to the left. "4 to the right, 3 up" becomes "3 to the left, 4 up".

So its slope is $\frac{4}{-3} = -\frac{4}{3}$. The fraction is upside down, and the sign has changed.

<!-- level: intermediate -->

**Parallel** lines never meet, and **perpendicular** lines cross at a right angle. You can tell from the slopes $m_1$ and $m_2$:

- parallel: $m_1 = m_2$, with different intercepts
- perpendicular: $m_1 \cdot m_2 = -1$

Find the line through $(8, 1)$ perpendicular to $y = 2x + 3$. The new slope is $-\frac{1}{2}$, since $2 \cdot \left(-\frac{1}{2}\right) = -1$. The point gives $1 = -\frac{1}{2} \cdot 8 + b$, so $b = 5$ and $y = -\frac{1}{2}x + 5$.

Think of a railway. The two rails are parallel, and the beams below lie at right angles to them. The picture stops here: rails bend round corners, and lines never do.

<!-- level: advanced -->

Why $-1$? The step "$a$ across, $b$ up" has slope $\frac{b}{a}$. After a quarter turn it is "$-b$ across, $a$ up", with slope $-\frac{a}{b}$. Multiply the two, and everything cancels except $-1$.

The rule fails for one pair. A level line has slope 0, and an upright line has no slope at all, yet they are perpendicular. A test without slopes has no such gap: the steps $(a, b)$ and $(c, d)$ are perpendicular if $ac + bd = 0$. This sum is the [dot product](concept:dot-product).

On a screen, right angles look right only if both axes have the same scale. And the shortest way from a point to a line meets the line at a right angle.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College: see the part on linear equations and lines.
- [Precalculus: An Investigation of Functions](https://www.opentextbookstore.com/precalc/) by David Lippman and Melonie Rasmussen, an open textbook: see the chapters on linear functions and on the points of a circle.
