---
slug: straight-lines
title: Straight lines
objectives:
- Read slope and intercept from a situation, a graph or an equation
- Solve two equations with two unknowns
concepts:
- slope-and-intercept
- simultaneous-equations
exercises:
- key: slope-and-intercept-recall-1
  concept: slope-and-intercept
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does $b$ mean in $y = mx + b$?
  options:
  - text: The value of $y$ when $x$ is 0
    correct: true
  - text: The value of $x$ when $y$ is 0
    note: There the line crosses the other axis.
  - text: How steep the line is
    note: That is $m$, the slope.
  reference_answer: Put in $x = 0$, and only $b$ is left.
  difficulty: 1
- key: slope-and-intercept-recall-2
  concept: slope-and-intercept
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A line has slope $-2$. What happens to $y$ when $x$ grows by 1?
  options:
  - text: It falls by 2
    correct: true
  - text: It is multiplied by $-2$
    note: The slope says how much is added, not multiplied.
  - text: It falls to $-2$
    note: The slope is the change, and not the value.
  reference_answer: Slope is the change in $y$ for each step in $x$.
  difficulty: 1
- key: slope-and-intercept-apply-1
  concept: slope-and-intercept
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the slope of the line through $(2, 3)$ and $(6, 11)$?
  answer: 2
  tolerance: 0
  reference_answer: $y$ grows by 8 while $x$ grows by 4, and $\frac{8}{4} = 2$.
  difficulty: 2
- key: simultaneous-equations-recall-1
  concept: simultaneous-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the solution of two linear equations on a graph?
  options:
  - text: The point where the lines meet
    correct: true
  - text: The point where a line meets the axis
    note: That is an intercept of one line only.
  - text: The slope that both lines share
    note: Lines with the same slope never cross, or are the same.
  reference_answer: Only this point lies on both lines.
  difficulty: 1
- key: simultaneous-equations-recall-2
  concept: simultaneous-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Elimination ends with $0 = 5$. What does this mean?
  options:
  - text: There is no solution
    correct: true
  - text: The solution is 5
    note: 5 is not the value of any letter. The statement is false.
  - text: Every pair of numbers is a solution
    note: That would be the case with $0 = 0$.
  reference_answer: The lines are parallel. No point lies on both.
  difficulty: 1
- key: simultaneous-equations-apply-1
  concept: simultaneous-equations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: $x + y = 12$ and $x - y = 4$. What is $x$?
  answer: 8
  tolerance: 0
  reference_answer: 'Add the equations: $2x = 16$, so $x = 8$. Then $y = 4$.'
  difficulty: 2
- key: simultaneous-equations-connect-1
  concept: simultaneous-equations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Taxi A costs $5 + 2k$ for $k$ kilometres, and taxi B costs $2 + 3k$. When is A the cheaper one?
  options:
  - text: For trips longer than 3 kilometres
    correct: true
  - text: For trips shorter than 3 kilometres
    note: A starts higher. For short trips B is cheaper.
  - text: Always, since its slope is smaller
    note: It also starts higher, and has to catch up first.
  reference_answer: They meet at $5 + 2k = 2 + 3k$, so $k = 3$. After that, the smaller slope wins.
  difficulty: 3
- key: slope-and-intercept-do-1
  concept: slope-and-intercept
  kind: check
  dimension: application
  format: blanks
  prompt: A candle is 20 cm long, and burns down 3 cm each hour.
  text: 'Length after $x$ hours: {{20}} minus {{$3x$}}. The slope is {{$-3$}}.'
  decoys:
  - '3'
  - '17'
  - $20x$
  reference_answer: The candle gets shorter, so the slope is negative.
  difficulty: 2
- key: slope-and-intercept-do-2
  concept: slope-and-intercept
  kind: check
  dimension: application
  format: sort
  prompt: What does each line do from left to right?
  groups:
    Climbs:
    - $y = 2x - 5$
    - $y = 0.1x$
    Falls:
    - $y = -x + 9$
    - $y = 4 - 3x$
    Stays level:
    - $y = 6$
  reference_answer: Look only at the sign of the number in front of $x$.
  difficulty: 2
- key: slope-and-intercept-solve-3
  concept: slope-and-intercept
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the line through $(1, 4)$ and $(3, 10)$. Fix the wrong step.
  lines:
  - $y$ changes by 6, and $x$ changes by 2.
  - The slope is $\frac{2}{6} = \frac{1}{3}$.
  - Then put in the point $(1, 4)$ to find $b$.
  wrong: 1
  fix: The slope is $\frac{6}{2} = 3$.
  decoys:
  - The slope is $6 - 2 = 4$.
  - The slope is $6 \cdot 2 = 12$.
  reference_answer: Slope is the change in $y$ divided by the change in $x$. So $y = 3x + 1$.
  difficulty: 2
- key: simultaneous-equations-do-1
  concept: simultaneous-equations
  kind: check
  dimension: application
  format: order
  prompt: Solve by substitution. Put the steps in order.
  items:
  - Start with $y = x + 2$ and $x + y = 8$
  - 'Replace $y$ in the second: $x + (x + 2) = 8$'
  - 'Simplify: $2x = 6$'
  - So $x = 3$
  - 'Go back to the first: $y = 5$'
  reference_answer: Get rid of one letter, find the other, then go back.
  difficulty: 2
- key: simultaneous-equations-do-2
  concept: simultaneous-equations
  kind: check
  dimension: application
  format: sort
  prompt: How many solutions are there?
  groups:
    One:
    - $y = 2x$ and $y = x + 1$
    None:
    - $y = 2x$ and $y = 2x + 3$
    Infinitely many:
    - $y = 2x$ and $2y = 4x$
  reference_answer: Different slopes cross once. Equal slopes give parallel lines, or the same line.
  difficulty: 2
- key: simultaneous-equations-solve-3
  concept: simultaneous-equations
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 3 pens and 1 book cost 13. 1 pen and 1 book cost 7.
  text: The difference is {{2}} pens for {{6}}. So a pen costs {{3}}, and a book costs {{4}}.
  decoys:
  - '7'
  - '13'
  - '20'
  reference_answer: Subtract the second bill from the first, and the book disappears.
  difficulty: 2
- key: slope-and-intercept-distinguish-1
  concept: slope-and-intercept
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two batteries lose charge at a steady rate. A falls from 100% to 85% in 3 hours. B falls from 80% to 64%
    in 4 hours. Which is true?
  options:
  - text: B drains faster, as it lost more
    note: B lost 16 and A lost 15, but B had more time.
  - text: A drains faster
    correct: true
  - text: Both drain at the same rate
    note: Divide each loss by its own time.
  - text: B drains faster, as it started lower
    note: The start is the intercept. It says nothing about the rate.
  reference_answer: The slopes are $-15 / 3 = -5$ and $-16 / 4 = -4$ per cent per hour. A slope compares the change
    with the time it took.
  difficulty: 3
- key: slope-and-intercept-transfer-1
  concept: slope-and-intercept
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A model predicts the minutes until a meal arrives: $y = 4x + 12$, where $x$ is the distance in kilometres.'
  text: |-
    Each further kilometre adds {{4}} minutes.

    A meal that takes 40 minutes comes from {{7}} kilometres away.

    In another town the 12 minutes are the same, but a trip of 2 km takes 22 minutes. There the slope is {{5}}.
  decoys:
  - '10'
  - '11'
  - '12'
  replies:
  - piece: '10'
    gap: 2
    note: 40 ÷ 4 = 10 forgets the 12 minutes that are needed before the trip begins.
  - piece: '11'
    gap: 3
    note: 22 ÷ 2 = 11 spreads the 12 fixed minutes over the kilometres.
  reference_answer: 'Take off the fixed part first: $(40 - 12) / 4 = 7$ and $(22 - 12) / 2 = 5$. Fitting such a
    line to data is the simplest form of machine learning.'
  difficulty: 3
- key: simultaneous-equations-distinguish-1
  concept: simultaneous-equations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You already know that $x + y = 10$. What does each further equation bring?
  groups:
    Something new:
    - $x - y = 2$
    - $x + 2y = 14$
    Nothing new:
    - $2x + 2y = 20$
    - $y = 10 - x$
    A contradiction:
    - $3x + 3y = 31$
  reference_answer: Two equations are not always two facts. $2x + 2y = 20$ says the same as before, and $3x + 3y$
    would have to be 30.
  difficulty: 3
- key: simultaneous-equations-transfer-1
  concept: simultaneous-equations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A computer works through short jobs and long jobs, one after another. 5 short and 2 long jobs took 34
    seconds. 3 short and 2 long jobs took 26 seconds. How many seconds does one **long** job take?
  answer: 7
  tolerance: 0
  unit: seconds
  reference_answer: The first run has 2 more short jobs and took 8 seconds more, so a short job takes 4. Then the
    2 long jobs take $34 - 20 = 14$. You never measured a job alone, and still know its time.
  difficulty: 3
---

## Where it starts, how fast it climbs {#slope-and-intercept}
<!-- locator: Idea 1 -->
<!-- concept: slope-and-intercept -->
<!-- level: beginner -->

A bath already holds 20 litres. The tap adds 8 litres each minute.

- After 0 minutes: 20
- After 1 minute: 28
- After 2 minutes: 36

Draw these points. They lie on a straight line.

Two numbers say it all: where it *starts* (20), and how much it *climbs* with each step (8).

$y = 8x + 20$

<!-- level: intermediate -->

A line has the form $y = mx + b$.

- $b$ is the **intercept**: the value of $y$ at $x = 0$.
- $m$ is the **slope**: the change in $y$ for each step of 1 in $x$.

From two points: $m = \frac{y_2 - y_1}{x_2 - x_1}$. For $(1, 5)$ and $(3, 11)$ the slope is $\frac{11 - 5}{3 - 1} = 3$. Then $5 = 3 \cdot 1 + b$ gives $b = 2$, so $y = 3x + 2$.

A positive slope climbs, a negative one falls, and slope 0 is level. Parallel lines have equal slopes.

<!-- level: advanced -->

A vertical line has no slope, since $x_2 - x_1 = 0$. It cannot be written as $y = mx + b$, but the form $ax + by = c$ includes it.

Slope carries units: litres per minute, euros per kilometre. Steepness on paper depends on the scale of the axes, which is a favourite way to make a change look dramatic or harmless.

Few things in the world are exactly linear, but many are so over a short range. This is the idea behind the derivative: look closely enough at a smooth curve and it looks like a line, and the slope of that line is the rate of change at the point.


## Where two lines meet {#simultaneous-equations}
<!-- locator: Idea 2 -->
<!-- concept: simultaneous-equations -->
<!-- level: beginner -->

Two coffees and one cake cost 11. One coffee and one cake cost 8. What does each cost?

Compare the two bills. The first has just one coffee more. It costs 3 more. So a coffee costs 3!

Then the cake costs $8 - 3 = 5$.

Check: two coffees and a cake are $3 + 3 + 5 = 11$. Right.

One bill would not have been enough. Two unknowns need two facts.

<!-- level: intermediate -->

**Elimination**: add or subtract the equations so that one letter goes.

$$2c + k = 11, \quad c + k = 8 \;\Rightarrow\; c = 3$$

**Substitution**: solve one equation for a letter, and put the result into the other. From $y = 2x + 1$ and $x + y = 10$ we get $x + (2x + 1) = 10$, so $x = 3$ and $y = 7$.

On a graph each equation is a line. The solution is the point where they **meet**, since only this point lies on both.

<!-- level: advanced -->

Three things can happen. The lines cross once: one solution. They are parallel: no solution, and the algebra ends in something false such as $0 = 5$. They are the same line: infinitely many, and the algebra ends in $0 = 0$.

With almost parallel lines, a tiny change in the numbers moves the crossing point a long way. Such a system is called *ill-conditioned*, and measured data make its solution unreliable, though the algebra is perfectly correct. For many equations in many unknowns, elimination turns into the method that linear algebra calls Gaussian elimination.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elementary Algebra](https://textbooks.aimath.org/textbooks/approved-textbooks/yoshiwara-ea/) by Katherine Yoshiwara, an open textbook.
- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
