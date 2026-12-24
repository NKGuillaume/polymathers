---
slug: tidy-the-equations
title: Tidy the equations
objectives:
- Solve a system by row reduction
- Read from the rows whether there is no solution, one, or infinitely many
concepts:
- row-reduction
- solution-sets
exercises:
- key: row-reduction-recall-1
  concept: row-reduction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which step may **change** the solutions of a system?
  options:
  - text: Multiply a row by 0
    correct: true
  - text: Swap two of the rows
    note: The same equations in another order have the same solutions.
  - text: Add 5 times one row to another
    note: This can be undone by subtracting it again, so nothing is lost.
  reference_answer: Multiplying by 0 wipes out an equation. This cannot be undone.
  difficulty: 1
- key: row-reduction-recall-2
  concept: row-reduction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The rows are $(1, 3 \mid 7)$ and $(2, 8 \mid 20)$. Take twice the first row from the second. What is the
    new second row?
  options:
  - text: $(0, 2 \mid 6)$
    correct: true
  - text: $(0, 2 \mid 20)$
    note: 'The right-hand side has to change as well: $20 - 14 = 6$.'
  - text: $(1, 5 \mid 13)$
    note: This takes the first row away only once.
  reference_answer: $2 - 2 = 0$, $8 - 6 = 2$ and $20 - 14 = 6$.
  difficulty: 1
- key: row-reduction-apply-1
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Row reduction gives $(1, 1, 1 \mid 9)$, $(0, 1, 2 \mid 8)$ and $(0, 0, 1 \mid 3)$ for the unknowns $x,
    y, z$. What is $x$?
  answer: 4
  tolerance: 0
  reference_answer: 'From the bottom up: $z = 3$, then $y = 8 - 6 = 2$, then $x = 9 - 2 - 3 = 4$.'
  difficulty: 2
- key: solution-sets-recall-1
  concept: solution-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: After row reduction one row is $(0, 0, 0 \mid 4)$. What follows?
  options:
  - text: There is no solution
    correct: true
  - text: There are four solutions
    note: The 4 is a right-hand side and does not count anything.
  - text: One unknown can be chosen
    note: That needs a system without a contradiction. This row says $0 = 4$.
  reference_answer: The row says $0 = 4$. No numbers can make this true.
  difficulty: 1
- key: solution-sets-recall-2
  concept: solution-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which number of solutions is **impossible** for a system of linear equations with real numbers?
  options:
  - text: Exactly two
    correct: true
  - text: None at all
    note: Two parallel lines have no point in common.
  - text: Infinitely many
    note: This happens if a free unknown is left.
  reference_answer: With two solutions, the whole line through them consists of solutions.
  difficulty: 1
- key: solution-sets-apply-1
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: For which $k$ does the system $x + 3y = 4$, $2x + 6y = k$ have any solution at all?
  answer: 8
  tolerance: 0
  reference_answer: 'Take twice the first from the second: $0 = k - 8$. Only $k = 8$ avoids a contradiction, and
    then there are infinitely many solutions.'
  difficulty: 2
- key: solution-sets-connect-1
  concept: solution-sets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Reduce this system: $x + y = 3$, $x + 2y = 5$, $2x + 3y = 9$. How many solutions does it have?'
  options:
  - text: None, as one row becomes $0 = 1$
    correct: true
  - text: One, namely $x = 1$ and $y = 2$
    note: These numbers fit the first two equations, but $2 + 6 = 8$, not 9.
  - text: Infinitely many, as one row becomes $0 = 0$
    note: The left side of that row is 0, but the right side is $9 - 3 - 5 = 1$.
  reference_answer: The first two rows added give $2x + 3y = 8$. The third says 9, so a row $0 = 1$ is left.
  difficulty: 3
- key: row-reduction-do-1
  concept: row-reduction
  kind: check
  dimension: application
  format: blanks
  prompt: Solve $x + 2y = 7$ and $3x + 4y = 17$ by row reduction.
  text: Take 3 times the first row from the second. The new second row starts with 0, then comes {{$-2$}}, and on
    the right side stands {{$-4$}}. So $y$ = {{2}}, and from the first row $x$ = {{3}}.
  decoys:
  - '10'
  - '4'
  reference_answer: $4 - 6 = -2$ and $17 - 21 = -4$. Then $x = 7 - 4 = 3$.
  difficulty: 2
- key: row-reduction-do-2
  concept: row-reduction
  kind: check
  dimension: application
  format: order
  prompt: The system $2x + 4y = 10$, $x + 3y = 7$ is reduced step by step. Begin with the table as given, and end
    with the solution.
  items:
  - $\left(\begin{array}{cc|c}2&4&10\\1&3&7\end{array}\right)$
  - $\left(\begin{array}{cc|c}1&3&7\\2&4&10\end{array}\right)$
  - $\left(\begin{array}{cc|c}1&3&7\\0&-2&-4\end{array}\right)$
  - $\left(\begin{array}{cc|c}1&3&7\\0&1&2\end{array}\right)$
  - $\left(\begin{array}{cc|c}1&0&1\\0&1&2\end{array}\right)$
  reference_answer: Swap the rows, clear the 2, divide by $-2$, and clear the 3. So $x = 1$ and $y = 2$.
  difficulty: 2
- key: row-reduction-solve-3
  concept: row-reduction
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The rows are $(1, -2 \mid 1)$ and $(4, -5 \mid 10)$. Find the wrong line and fix it.
  lines:
  - The goal is a 0 below the first 1.
  - So take 4 times the first row from the second.
  - The new second row is $(0, -13 \mid 6)$.
  - Now read off $y$ from this row.
  wrong: 2
  fix: The new second row is $(0, 3 \mid 6)$.
  decoys:
  - The new second row is $(0, 3 \mid 10)$.
  - The new second row is $(0, -3 \mid 6)$.
  reference_answer: $-5 - 4 \cdot (-2) = -5 + 8 = 3$ and $10 - 4 = 6$. So $y = 2$ and $x = 5$.
  difficulty: 2
- key: solution-sets-do-1
  concept: solution-sets
  kind: check
  dimension: application
  format: sort
  prompt: How many solutions does each reduced system have?
  groups:
    None:
    - $\left(\begin{array}{cc|c}1&2&3\\0&0&1\end{array}\right)$
    Exactly one:
    - $\left(\begin{array}{cc|c}1&0&4\\0&1&2\end{array}\right)$
    - $\left(\begin{array}{cc|c}1&5&3\\0&2&6\end{array}\right)$
    Infinitely many:
    - $\left(\begin{array}{cc|c}1&2&3\\0&0&0\end{array}\right)$
  reference_answer: A row $0 = 1$ is a contradiction. A pivot in each column gives one solution. A column without
    a pivot leaves a free choice.
  difficulty: 2
- key: solution-sets-do-2
  concept: solution-sets
  kind: check
  dimension: application
  format: blanks
  prompt: A reduced system says $x + 3z = 4$ and $y - 2z = 1$. The unknown $z$ is free.
  text: Choose $z = 0$. Then $x$ = {{4}} and $y$ = {{1}}. Choose $z = 2$. Then $x$ = {{$-2$}} and $y$ = {{5}}.
  decoys:
  - '10'
  - $-3$
  reference_answer: $x = 4 - 3z$ and $y = 1 + 2z$. Each choice of $z$ gives another solution.
  difficulty: 2
- key: solution-sets-solve-3
  concept: solution-sets
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find all solutions of $x + 2y + z = 4$ and $2x + 4y + 3z = 11$. One line is wrong. Fix it.
  lines:
  - 'Take twice the first equation from the second: $z = 3$'
  - 'Put this into the first equation: $x + 2y = 1$'
  - So the only solution is $x = 1$, $y = 0$, $z = 3$.
  wrong: 2
  fix: So $y$ is free, with $x = 1 - 2y$ and $z = 3$.
  decoys:
  - So the system has no solution.
  - So $y$ is free, with $x = 1 + 2y$ and $z = 3$.
  reference_answer: One equation is left for two unknowns, so one of them can be chosen.
  difficulty: 2
- key: row-reduction-distinguish-1
  concept: row-reduction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does this step keep exactly the same solutions?
  groups:
    Yes, always:
    - Swap two rows
    - Take 3 times row 1 from row 2
    - Multiply a row by $-1$
    Not always:
    - Multiply a row by 0
    - Square every number in a row
  reference_answer: Each allowed step can be undone. Multiplying by 0 loses an equation. Squaring the numbers of
    $x + 2y = 3$ gives $x + 4y = 9$, which is another line.
  difficulty: 3
- key: row-reduction-transfer-1
  concept: row-reduction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'Natural gas burns: $a$ molecules of CH₄ and $b$ of O₂ become $c$ of CO₂ and $d$ of H₂O. Each kind of
    atom must be the same in number before and after. Take $a = 1$. What is $b$?'
  answer: 2
  tolerance: 0
  reference_answer: 'One equation for each kind of atom. Carbon: $c = 1$. Hydrogen: $4 = 2d$, so $d = 2$. Oxygen:
    $2b = 2c + d = 4$, so $b = 2$. Balancing a reaction means solving a linear system.'
  difficulty: 4
- key: solution-sets-distinguish-1
  concept: solution-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Take the system $x + 2y = 3$ and $2x + ky = c$. How many solutions are there?
  text: |-
    For $k = 4$ and $c = 6$, there are {{infinitely many}}.

    For $k = 4$ and $c = 7$, there is {{none}}.

    For $k = 5$ and any $c$, there is {{exactly one}}.
  decoys:
  - exactly two
  replies:
  - piece: exactly one
    gap: 1
    note: Take twice the first equation from the second. What is left?
  - piece: infinitely many
    gap: 2
    note: The left sides match, but do the right sides?
  - piece: none
    gap: 3
    note: 'Now $y$ keeps a pivot: $(5 - 4)y = c - 6$.'
  reference_answer: Twice the first row taken from the second leaves $(k - 4)y = c - 6$. The number in front of
    $y$ decides whether there is one answer. Only if it is 0 does the right side matter.
  difficulty: 4
- key: solution-sets-transfer-1
  concept: solution-sets
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A model has 1,000 numbers that can be set freely. It must fulfil 100 linear conditions, and at least one
    setting fulfils them all. What can you say about the perfect settings?
  options:
  - text: There is exactly one
    note: At most 100 unknowns can have a pivot. What about the others?
  - text: There are infinitely many
    correct: true
  - text: There are 900
    note: 900 is the smallest number of free unknowns. Each of them may take any value.
  reference_answer: 'With 100 rows there are at most 100 pivots, so at least 900 unknowns are free. Large AI models
    are in a similar position: many settings fit the examples, and which one training finds matters for new data.'
  difficulty: 4
---

## Only the numbers matter {#row-reduction}
<!-- locator: Idea 1 -->
<!-- concept: row-reduction -->
<!-- level: beginner -->

Two bills from a café. 1 tea and 2 cakes cost 8. 3 teas and 5 cakes cost 21.

Leave out the words and keep the numbers. Each bill is a row:

$$
\left(\begin{array}{cc|c}1&2&8\\3&5&21\end{array}\right)
$$

Now get rid of the 3. Three times the first bill is 3 teas and 6 cakes for 24. Take it from the second row. What is left is $(0, -1 \mid -3)$.

So minus one cake costs minus 3. A cake costs 3! Then the first bill says $\text{tea} + 6 = 8$. A tea costs 2.

<!-- level: intermediate -->

The table with the right-hand sides is the **augmented matrix**. Three steps are allowed:

1. Swap two rows.
2. Multiply a row by a number that is not 0.
3. Add a multiple of one row to another.

Work from left to right. Make a **pivot**, the first number of a row that is not 0, and use it to clear the numbers below it:

$$
\left(\begin{array}{cc|c}1&2&8\\3&5&21\end{array}\right) \to \left(\begin{array}{cc|c}1&2&8\\0&-1&-3\end{array}\right)
$$

This staircase is an **echelon form**. Make every pivot 1 and clear above it too, and you get the **reduced** form:

$$
\left(\begin{array}{cc|c}1&0&2\\0&1&3\end{array}\right)
$$

Now read off: $x = 2$ and $y = 3$.

<!-- level: advanced -->

Each of the three steps can be undone, so no solution is lost and none is added. That is the whole proof that the method works. The staircase you reach depends on your steps, but the *reduced* form does not: every matrix has exactly one.

The method is often named after Gauss, but it is much older. The Chinese *Nine Chapters on the Mathematical Art*, about two thousand years old, solves systems in this way with counting rods.

Computers round numbers, and a tiny pivot can blow up the rounding errors. So programs first swap up the row with the largest possible pivot. This is called **partial pivoting**.


## None, one, or endless {#solution-sets}
<!-- locator: Idea 2 -->
<!-- concept: solution-sets -->
<!-- level: beginner -->

You row-reduce a system and look at the last row. It tells you a story.

- $(0, 1 \mid 3)$ says $y = 3$. Good: a clear answer.
- $(0, 0 \mid 5)$ says $0 = 5$. Impossible! The clues contradict each other. There is **no solution**.
- $(0, 0 \mid 0)$ says $0 = 0$. True, but it tells you nothing. One clue only repeated the others.

If you have two unknowns and only one real clue, such as $x + y = 10$, there are **endless** answers: 1 and 9, 2 and 8, 2.5 and 7.5.

No other case exists. It is never exactly two.

<!-- level: intermediate -->

Reduce the rows, then ask in this order:

1. Is there a row $(0, \dots, 0 \mid c)$ with $c \ne 0$? Then there is **no solution**.
2. If not: does every unknown have a pivot in its column? Then there is **exactly one**.
3. If some unknown has no pivot, it is **free**. You may choose it, and there are **infinitely many**.

Example with $z$ free:

$$
\left(\begin{array}{ccc|c}1&0&2&5\\0&1&-1&1\end{array}\right)
$$

So $x = 5 - 2z$ and $y = 1 + z$. As vectors:

$$
(x, y, z) = (5, 1, 0) + z(-2, 1, 1)
$$

This is a line in space: one point plus all multiples of one direction.

<!-- level: advanced -->

Why never exactly two? If $p$ and $q$ are different solutions, then so is $p + t(q - p)$ for every number $t$, because the system is linear. Two points on the solution set bring the whole line through them.

Every solution set that is not empty has the form "one solution plus all solutions of the same system with zeros on the right". So all systems with the same left side have solution sets of the same shape, only shifted, or empty.

Counting equations is not enough. Fewer equations than unknowns can never give exactly one solution, but may give none. More equations than unknowns *usually* give none, yet may still give one, or infinitely many.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Row Reduction](https://textbooks.math.gatech.edu/ila/row-reduction.html) in Interactive Linear Algebra by Dan Margalit and Joseph Rabinoff.
- [Finding solutions to linear systems](https://understandinglinearalgebra.org/sec-finding-solutions.html) in Understanding Linear Algebra by David Austin.
