---
slug: arrows-and-mixtures
title: Arrows and mixtures
objectives:
- Add, subtract and scale vectors
- Say which places a few vectors can reach together
concepts:
- vector-arithmetic
- vector-span
exercises:
- key: vector-arithmetic-recall-1
  concept: vector-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $(2, 5) + (4, -1)$?
  options:
  - text: $(6, 4)$
    correct: true
  - text: $(6, 6)$
    note: The second number is $5 + (-1) = 4$. The minus sign was lost.
  - text: $(8, -5)$
    note: This multiplies the matching numbers. Adding is asked for.
  reference_answer: $2 + 4 = 6$ and $5 - 1 = 4$.
  difficulty: 1
- key: vector-arithmetic-recall-2
  concept: vector-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does multiplying by $-2$ do to an arrow?
  options:
  - text: It turns it round and doubles its length
    correct: true
  - text: It makes the arrow shorter by two units
    note: That would be a subtraction. A scalar stretches or shrinks by a factor.
  - text: It turns it round and halves its length
    note: The size of the factor is 2, so the arrow gets longer.
  reference_answer: The minus sign turns the arrow round, and the 2 makes it twice as long.
  difficulty: 1
- key: vector-arithmetic-apply-1
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A drone flies the vector $(4, -1)$ three times and then $(-5, 6)$ once. What is the **second** number
    of its place, seen from the start?
  answer: 3
  tolerance: 0
  reference_answer: $3(4, -1) = (12, -3)$, and $(12, -3) + (-5, 6) = (7, 3)$.
  difficulty: 2
- key: vector-span-recall-1
  concept: vector-span
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the span of the single vector $(1, 3)$?
  options:
  - text: The line through the origin and $(1, 3)$
    correct: true
  - text: Only the arrow from the origin to $(1, 3)$
    note: All multiples belong to it, also long and negative ones.
  - text: The whole plane, as it has two numbers
    note: Two numbers say where the arrow lives, not how much it reaches.
  reference_answer: All multiples $a(1, 3)$ together form a line through the origin.
  difficulty: 1
- key: vector-span-recall-2
  concept: vector-span
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which pair of vectors spans only a line?
  options:
  - text: $(2, -1)$ and $(-6, 3)$
    correct: true
  - text: $(1, 0)$ and $(0, 1)$
    note: These two reach every place in the plane.
  - text: $(2, 1)$ and $(1, 2)$
    note: Neither is a multiple of the other, so they span the plane.
  reference_answer: $(-6, 3) = -3(2, -1)$. The second vector brings no new direction.
  difficulty: 1
- key: vector-span-apply-1
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You want $a(3, 1) + b(1, 2) = (9, 8)$. What is $a$?
  answer: 2
  tolerance: 0
  reference_answer: '$3a + b = 9$ and $a + 2b = 8$ give $a = 2$ and $b = 3$. Check: $(6, 2) + (3, 6) = (9, 8)$.'
  difficulty: 2
- key: vector-span-connect-1
  concept: vector-span
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A boat may move by any multiple of $(2, 4)$ and any multiple of $(-1, -2)$. Which place can it reach from
    the origin?
  options:
  - text: $(5, 10)$
    correct: true
  - text: $(10, 5)$
    note: The numbers have changed places. The second must be twice the first.
  - text: $(3, 7)$
    note: Both vectors have the form $(t, 2t)$, and so has every sum of them. This place has not.
  reference_answer: Both vectors lie on one line. All places on it have a second number that is twice the first.
  difficulty: 3
- key: vector-arithmetic-do-1
  concept: vector-arithmetic
  kind: check
  dimension: application
  format: blanks
  prompt: Take $v = (5, -2)$ and $w = (-1, 4)$.
  text: $v + w$ is ({{4}}, {{2}}). Twice $v$ is ({{10}}, $-4$). And $v - w$ is ({{6}}, {{$-6$}}).
  decoys:
  - '8'
  - $-3$
  reference_answer: 'Work place by place: $5 - (-1) = 6$ and $-2 - 4 = -6$.'
  difficulty: 2
- key: vector-arithmetic-do-2
  concept: vector-arithmetic
  kind: check
  dimension: application
  format: sort
  prompt: Compare each arrow with $(2, -1)$.
  groups:
    Same direction:
    - $(4, -2)$
    - $(6, -3)$
    Opposite direction:
    - $(-2, 1)$
    - $(-8, 4)$
    On another line:
    - $(2, 1)$
    - $(-1, 2)$
  reference_answer: A positive multiple points the same way, and a negative multiple the opposite way.
  difficulty: 2
- key: vector-arithmetic-solve-3
  concept: vector-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Work out $3(2, -1) - (4, -5)$. Find the wrong line and fix it.
  lines:
  - 'The 3 multiplies both numbers: $(6, -3)$'
  - 'Now subtract place by place: $(6, -3) - (4, -5)$'
  - $= (2, -8)$
  wrong: 2
  fix: $= (2, 2)$
  decoys:
  - $= (10, -8)$
  - $= (2, -2)$
  reference_answer: $-3 - (-5) = -3 + 5 = 2$.
  difficulty: 2
- key: vector-span-do-1
  concept: vector-span
  kind: check
  dimension: application
  format: sort
  prompt: What do these vectors span?
  groups:
    Only the origin:
    - $(0, 0)$
    A line:
    - $(1, 2)$ and $(2, 4)$
    - $(3, 0)$ and $(-1, 0)$
    The whole plane:
    - $(1, 2)$ and $(2, 1)$
    - $(1, 0)$ and $(1, 1)$
  reference_answer: Two vectors span the plane, unless one is a multiple of the other.
  difficulty: 2
- key: vector-span-do-2
  concept: vector-span
  kind: check
  dimension: application
  format: order
  prompt: Is $(4, 7)$ in the span of $(1, 1)$ and $(1, 2)$? Put the steps in order.
  items:
  - Ask for numbers with $a(1, 1) + b(1, 2) = (4, 7)$
  - 'Write one equation for each place: $a + b = 4$ and $a + 2b = 7$'
  - 'Subtract the first equation from the second: $b = 3$'
  - 'Put this into the first equation: $a = 1$'
  - So $(4, 7)$ is in the span
  reference_answer: 'Check: $(1, 1) + 3(1, 2) = (4, 7)$.'
  difficulty: 2
- key: vector-span-solve-3
  concept: vector-span
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Reach $(8, 1)$ with $a$ times $(2, 1)$ plus $b$ times $(1, -1)$.
  text: 'The first places give $2a + b$ = {{8}}, and the second places give $a - b$ = {{1}}. Add the two equations:
    {{$3a$}} = 9. So $a$ = {{3}} and $b$ = {{2}}.'
  decoys:
  - $2a$
  - '7'
  reference_answer: 'Check: $3(2, 1) + 2(1, -1) = (6 + 2, 3 - 2) = (8, 1)$.'
  difficulty: 2
- key: vector-arithmetic-distinguish-1
  concept: vector-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Take the places $v = (2, 3)$ and $w = (6, 1)$.
  text: |-
    The walk from $v$ to $w$ is ({{4}}, {{$-2$}}).

    The walk back from $w$ to $v$ is ({{$-4$}}, {{2}}).
  decoys:
  - '8'
  - $-8$
  replies:
  - piece: '8'
    gap: 1
    note: '8 is the sum of 2 and 6. A walk is a difference: where you end minus where you begin.'
  - piece: '2'
    gap: 2
    note: You go from height 3 down to height 1.
  reference_answer: 'End minus beginning: $w - v = (4, -2)$ and $v - w = (-4, 2)$. The two walks are equally long
    and point in opposite directions.'
  difficulty: 3
- key: vector-arithmetic-transfer-1
  concept: vector-arithmetic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Language programs store words as vectors. In a small made-up example, "king" is $(7, 2)$, "man" is $(5,
    1)$ and "woman" is $(5, 6)$. What is the **second** number of king $-$ man $+$ woman?
  answer: 7
  tolerance: 0
  reference_answer: '$(7, 2) - (5, 1) + (5, 6) = (7, 7)$. The hope is to land near the word "queen": take away what
    is special about "man" and add what is special about "woman". Real word vectors have hundreds of numbers, and
    this works only sometimes.'
  difficulty: 3
- key: vector-span-distinguish-1
  concept: vector-span
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What do these vectors in space span?
  groups:
    A line:
    - $(1, 0, 2)$ and $(2, 0, 4)$
    A plane:
    - $(1, 0, 0)$ and $(0, 0, 1)$
    - $(1, 0, 0)$, $(0, 1, 0)$ and $(1, 1, 0)$
    The whole space:
    - $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$
  reference_answer: Count new directions, and not vectors. $(1, 1, 0)$ is the sum of the two before it and brings
    nothing new.
  difficulty: 3
- key: vector-span-transfer-1
  concept: vector-span
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A machine mixes paint from two tins. One portion of tin A holds $(2, 1)$ units of blue and yellow, and
    one portion of tin B holds $(1, 2)$. The amounts may be fractions, but not negative. Which mixture can it **not**
    make?
  options:
  - text: $(4, 5)$
    note: One portion of A and two of B give $(2 + 2, 1 + 4)$.
  - text: $(3, 3)$
    note: One portion of each does it.
  - text: $(5, 1)$
    correct: true
  reference_answer: $(5, 1) = 3(2, 1) - 1(1, 2)$ needs $-1$ portion of B. The vector lies in the span, but the machine
    cannot take paint out of a mixture. Check which numbers your problem allows.
  difficulty: 4
---

## A walk in numbers {#vector-arithmetic}
<!-- locator: Idea 1 -->
<!-- concept: vector-arithmetic -->
<!-- level: beginner -->

You walk 3 streets east and 2 streets north. Write it as $(3, 2)$. This is a **vector**: a list of numbers. You can draw it as an arrow.

Now you walk on: 1 east and 4 north, so $(1, 4)$.

Where are you in the end? Add the easts, and add the norths:

$(3, 2) + (1, 4) = (4, 6)$

Do the first walk twice? Double both numbers: $2(3, 2) = (6, 4)$. The arrow is twice as long and points the same way.

Do it backwards? That is $-1(3, 2) = (-3, -2)$: west and south.

<!-- level: intermediate -->

Vectors are added **place by place**, and a number (a **scalar**) multiplies *every* place:

- $(a, b) + (c, d) = (a + c, b + d)$
- $k(a, b) = (ka, kb)$

As arrows: put the start of the second at the tip of the first. The order does not matter, so $v + w = w + v$.

A scalar above 1 stretches the arrow, one between 0 and 1 shrinks it, and a negative one turns it round. The **zero vector** $(0, 0)$ is the arrow that goes nowhere.

The difference $w - v$ is the walk from the tip of $v$ to the tip of $w$. From $(1, 2)$ to $(5, 3)$ it is $(4, 1)$.

<!-- level: advanced -->

The arrow is only one picture. A vector can be a list of a thousand measurements, or even a function: functions can also be added and scaled. Mathematicians call anything a **vector space** if its adding and scaling obey a short list of rules, and then every result of linear algebra holds there too.

Two cautions. An arrow has a length and a direction, but no fixed place: the walk $(3, 2)$ is the same walk wherever you start. And adding only makes sense if matching places mean the same thing. $(\text{age}, \text{height})$ plus $(\text{height}, \text{age})$ can be computed, but it means nothing.


## What can you reach? {#vector-span}
<!-- locator: Idea 2 -->
<!-- concept: vector-span -->
<!-- level: beginner -->

A robot has two buttons. Button A moves it by $(2, 1)$. Button B moves it by $(1, 1)$.

Can it get to $(7, 5)$? Try A twice: $(4, 2)$. Then B three times: $(3, 3)$. Together: $(7, 5)$. Yes!

If you may also press halves and backwards, this robot can reach *every* place on the floor.

Now swap button B for one that moves by $(4, 2)$. That is just A twice. The robot is stuck on one line for ever. A second button only helps if it points in a new direction.

<!-- level: intermediate -->

A **linear combination** of $v$ and $w$ is $av + bw$ with any numbers $a$ and $b$. The **span** is the set of all of them.

- One vector that is not zero spans a line through the origin.
- Two vectors in the plane span the whole plane, unless one is a multiple of the other.
- In space, two such vectors span only a plane through the origin.

Is $(7, 5)$ in the span of $(2, 1)$ and $(1, 1)$? Each place gives one equation:

$$
2a + b = 7, \quad a + b = 5
$$

Subtract: $a = 2$, and so $b = 3$. If the equations had no solution, the vector would lie outside the span.

<!-- level: advanced -->

A span always contains the zero vector, since all the scalars may be 0. So a line that misses the origin is never a span. A set that contains zero and is closed under adding and scaling is called a **subspace**, and every span is one.

The numbers $a$ and $b$ may be negative or fractions. Real problems often forbid that. You cannot put $-2$ eggs into a cake. If only numbers $\ge 0$ are allowed, two arrows reach just the wedge between them, called a **cone**, and not the whole plane. Check which rules your problem has before you say "anything can be reached".


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Vectors and linear combinations](https://understandinglinearalgebra.org/sec-vectors-lin-combs.html) in Understanding Linear Algebra by David Austin, an open textbook.
- [Vector Equations and Spans](https://textbooks.math.gatech.edu/ila/spans.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff, an open textbook.
