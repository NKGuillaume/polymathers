---
slug: squares-and-curves
title: Squares and curves
objectives:
- Solve a quadratic equation by factoring or by the formula
- Find the turning point of a parabola, and use it
concepts:
- quadratic-equations
- parabolas
exercises:
- key: quadratic-equations-recall-1
  concept: quadratic-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can you read off the solutions of $(x - 4)(x + 1) = 0$?
  options:
  - text: A product is zero only if a factor is zero
    correct: true
  - text: Both of the factors have to be zero at once
    note: 'That cannot be: $x$ would be 4 and $-1$ together.'
  - text: The numbers 4 and $-1$ add up to 3
    note: That is true, but not the reason.
  reference_answer: So $x = 4$ or $x = -1$.
  difficulty: 1
- key: quadratic-equations-recall-2
  concept: quadratic-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How many real solutions are there if $b^2 - 4ac$ is negative?
  options:
  - text: None
    correct: true
  - text: One
    note: That is the case when it is zero.
  - text: Two negative ones
    note: The root of a negative number is not a real number.
  reference_answer: The square root of a negative number is not real.
  difficulty: 1
- key: quadratic-equations-apply-1
  concept: quadratic-equations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A rectangle is 3 metres longer than it is wide, and its area is 40 square metres. How wide is it, in metres?
  answer: 5
  tolerance: 0
  reference_answer: $w(w + 3) = 40$, so $(w + 8)(w - 5) = 0$. A width cannot be $-8$, so it is 5.
  difficulty: 2
- key: parabolas-recall-1
  concept: parabolas
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A parabola has zeros at $x = 2$ and $x = 8$. Where is its turning point?
  options:
  - text: At $x = 5$
    correct: true
  - text: At $x = 6$
    note: That is the distance between the zeros.
  - text: At $x = 10$
    note: That is the sum. Take half of it.
  reference_answer: 'By symmetry it is halfway: $\frac{2 + 8}{2} = 5$.'
  difficulty: 1
- key: parabolas-recall-2
  concept: parabolas
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a negative $a$ mean in $y = ax^2 + bx + c$?
  options:
  - text: The curve opens downwards
    correct: true
  - text: The curve lies below the axis
    note: It may well rise above the axis, as a thrown ball does.
  - text: There are no zeros
    note: That depends on the discriminant.
  reference_answer: Then the vertex is the highest point.
  difficulty: 1
- key: parabolas-apply-1
  concept: parabolas
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A price of $x$ brings an income of $x(60 - x)$. Which price brings the most?
  answer: 30
  tolerance: 0
  reference_answer: The zeros are 0 and 60, and the curve opens downwards. So the top is at 30.
  difficulty: 2
- key: parabolas-connect-1
  concept: parabolas
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The curve $y = x^2 - 6x + 10$ has its lowest point at $(3, 1)$. What follows for $x^2 - 6x + 10 = 0$?
  options:
  - text: It has no real solution
    correct: true
  - text: Its solution is $x = 3$
    note: At $x = 3$ the value is 1, and not 0.
  - text: Its solutions are 3 and 1
    note: These are the coordinates of the vertex.
  reference_answer: The curve never gets lower than 1, so it never reaches 0.
  difficulty: 3
- key: quadratic-equations-do-1
  concept: quadratic-equations
  kind: check
  dimension: application
  format: order
  prompt: Put the solution in order.
  items:
  - $x^2 = 3x + 10$
  - $x^2 - 3x - 10 = 0$
  - $(x - 5)(x + 2) = 0$
  - $x = 5$ or $x = -2$
  reference_answer: One side has to be zero before you factor.
  difficulty: 2
- key: quadratic-equations-do-2
  concept: quadratic-equations
  kind: check
  dimension: application
  format: sort
  prompt: Look at the discriminant $b^2 - 4ac$. How many real solutions are there?
  groups:
    Two:
    - $x^2 - 4x + 3 = 0$
    One:
    - $x^2 - 4x + 4 = 0$
    None:
    - $x^2 - 4x + 5 = 0$
  reference_answer: The discriminants are 4, 0 and $-4$.
  difficulty: 2
- key: quadratic-equations-solve-3
  concept: quadratic-equations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the line where a solution gets lost, and fix it.
  lines:
  - $x^2 = 6x$
  - 'Divide by $x$: $x = 6$'
  - Read off all the solutions.
  wrong: 1
  fix: 'Bring to one side: $x(x - 6) = 0$'
  decoys:
  - 'Take the root: $x = \sqrt{6}$'
  - 'Divide by 6: $x = x^2$'
  reference_answer: $x$ might be zero, and then you may not divide by it. The solutions are 0 and 6.
  difficulty: 2
- key: parabolas-do-1
  concept: parabolas
  kind: check
  dimension: application
  format: blanks
  prompt: The curve $y = (x - 1)(x - 7)$.
  text: It has zeros at 1 and {{7}}. The turning point is at $x$ = {{4}}, where $y$ = {{$-9$}}.
  decoys:
  - '3'
  - '8'
  - '9'
  reference_answer: Halfway between 1 and 7 is 4, and $(4 - 1)(4 - 7) = -9$.
  difficulty: 2
- key: parabolas-do-2
  concept: parabolas
  kind: check
  dimension: application
  format: sort
  prompt: Does the curve have a highest or a lowest point?
  groups:
    Lowest point:
    - $y = x^2 - 8$
    - $y = 3(x - 1)^2$
    Highest point:
    - $y = 5 - x^2$
    - $y = -2x^2 + x$
  reference_answer: Look at the sign in front of $x^2$.
  difficulty: 2
- key: parabolas-solve-3
  concept: parabolas
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A fence of 40 metres encloses a rectangle. Find the largest area.
  items:
  - Call the sides $x$ and $20 - x$
  - The area is $x(20 - x)$
  - Its zeros are 0 and 20
  - So the top is at $x = 10$
  - The largest area is 100 square metres
  reference_answer: The best rectangle is a square.
  difficulty: 2
- key: quadratic-equations-distinguish-1
  concept: quadratic-equations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Compare $x^2 = 49$ with $x = \sqrt{49}$. How do they differ?
  options:
  - text: Not at all, since both say $x = 7$
    note: Put $-7$ into the first one.
  - text: The first has two solutions, the second one
    correct: true
  - text: Both have the solutions 7 and $-7$
    note: The sign $\sqrt{\ }$ stands for the root that is not negative.
  reference_answer: $\sqrt{49}$ is one number, 7. The equation asks for *every* number with the square 49. So from
    $x^2 = 49$ you must write $x = \pm\sqrt{49}$.
  difficulty: 3
- key: quadratic-equations-transfer-1
  concept: quadratic-equations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a small network, each computer is joined to every other one by its own cable. For $n$ computers this
    takes $\frac{n(n - 1)}{2}$ cables. 45 cables were used. How many computers are there?
  answer: 10
  tolerance: 0
  unit: computers
  reference_answer: $n(n - 1) = 90$, so $n^2 - n - 90 = 0$ and $(n - 10)(n + 9) = 0$. A number of computers cannot
    be $-9$. Twice as many computers would need more than four times the cables, which is why large networks use
    switches.
  difficulty: 4
- key: parabolas-distinguish-1
  concept: parabolas
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What does the graph have?
  groups:
    A lowest point:
    - $y = x^2 - 4x$
    - $y = (x - 1)^2 - 5$
    A highest point:
    - $y = 3x - x^2$
    - $y = -2(x + 1)^2$
    Neither:
    - $y = 2x + 7$
  reference_answer: Only the sign in front of $x^2$ counts, wherever it stands in the formula. The last one has
    no $x^2$, so it is a straight line.
  difficulty: 2
- key: parabolas-transfer-1
  concept: parabolas
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A small model has one setting $w$. Its error is $E = (w - 6)^2 + 2$. Training means looking for the $w$
    with the smallest error.
  text: |-
    The best setting is $w =$ {{6}}, and the error there is {{2}}.

    Now $w$ is 9, and the error is {{11}}. To improve, $w$ should be {{lowered}}.
  decoys:
  - '0'
  - '5'
  - raised
  replies:
  - piece: '0'
    gap: 2
    note: The square can become 0, but the 2 is always added.
  - piece: '5'
    gap: 3
    note: $9 - 6 = 3$. The 3 is squared before the 2 is added.
  - piece: raised
    gap: 4
    note: 9 lies to the right of the lowest point, and there the curve climbs to the right.
  reference_answer: 'Read off the vertex: $(6, 2)$. A square is never negative, so no setting gets below 2. Real
    models have millions of settings, but the picture of walking down a valley is the same.'
  difficulty: 3
---

## Two answers {#quadratic-equations}
<!-- locator: Idea 1 -->
<!-- concept: quadratic-equations -->
<!-- level: beginner -->

Which number times itself gives 9? You say 3. But $-3$ works as well! Squares hide the sign, so there are often *two* answers.

Now $x^2 - 5x + 6 = 0$. Factor it: $(x - 2)(x - 3) = 0$.

A product is zero only if one of its parts is zero. So $x - 2 = 0$ or $x - 3 = 0$.

The answers are 2 and 3. Try them.

<!-- level: intermediate -->

First bring everything to one side: $ax^2 + bx + c = 0$. Then factor it, or use the **quadratic formula**:

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$

The part under the root, $b^2 - 4ac$, is the **discriminant**:

- positive: two solutions
- zero: one solution
- negative: no real solution

For $2x^2 + 3x - 2 = 0$ it is $9 + 16 = 25$, so $x = \frac{-3 \pm 5}{4}$, which is $\frac{1}{2}$ or $-2$.

<!-- level: advanced -->

The formula comes from **completing the square**. For $x^2 + 6x = 7$, add 9 to both sides: $(x + 3)^2 = 16$, so $x + 3 = \pm 4$. Al-Khwarizmi explained this in the 9th century with an actual square of land and strips along its sides. The word "algebra" comes from the title of his book.

With computers, the formula has a weak spot. If $b^2$ is much larger than $4ac$, then $-b + \sqrt{\dots}$ subtracts two nearly equal numbers, and digits are lost. The remedy is to compute the other root first, and to get this one from the product of the roots, which is $\frac{c}{a}$.


## The path of a ball {#parabolas}
<!-- locator: Idea 2 -->
<!-- concept: parabolas -->
<!-- level: beginner -->

Throw a ball. It climbs, slows down, stops for an instant at the top, and comes back down. The path is a **parabola**.

It is the same on both sides, like a mirror. So if the ball leaves the ground at 0 metres and lands at 10 metres, the top must be in the middle: at 5.

That is the most useful trick with parabolas. Find the two zeros. The turning point is halfway between them.

<!-- level: intermediate -->

The graph of $y = ax^2 + bx + c$ opens upwards if $a > 0$ and downwards if $a < 0$. The turning point is the **vertex**, at

$$x = -\frac{b}{2a}$$

In the form $y = a(x - h)^2 + k$, the vertex $(h, k)$ can be read off: $y = (x - 3)^2 + 2$ has its lowest point at $(3, 2)$, for a square is never negative.

The zeros of the function are the solutions of the quadratic equation. No real solutions means that the curve never touches the $x$ axis.

<!-- level: advanced -->

Many problems of "the best value" are quadratic. A fence of 40 metres is to enclose a rectangle with sides $x$ and $20 - x$. The area $x(20 - x)$ has zeros at 0 and 20, so its maximum lies at 10: a square.

A real ball follows a parabola only if air resistance is ignored. And over very long distances the path is really a piece of an ellipse, since gravity points to the centre of the Earth. A parabola also has a focus: all rays that arrive parallel to its axis are reflected to a single point, which is why dishes and headlamps have this shape.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elementary Algebra](https://textbooks.aimath.org/textbooks/approved-textbooks/yoshiwara-ea/) by Katherine Yoshiwara, an open textbook.
- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
