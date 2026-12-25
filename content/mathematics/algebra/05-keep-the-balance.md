---
slug: keep-the-balance
title: Keep the balance
objectives:
- Solve a linear equation, and check the solution
- Solve an inequality, and know when its sign turns
concepts:
- linear-equations
- inequalities
exercises:
- key: linear-equations-recall-1
  concept: linear-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the first good step for $3x + 7 = 19$?
  options:
  - text: Subtract 7 from both sides
    correct: true
  - text: Subtract 7 from the left side only
    note: Then the two sides are no longer equal.
  - text: Divide only the 19 by 3
    note: The whole of both sides would have to be divided.
  reference_answer: Then $3x = 12$, and $x = 4$.
  difficulty: 1
- key: linear-equations-recall-2
  concept: linear-equations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you check a solution?
  options:
  - text: Put it into the original equation
    correct: true
  - text: Solve the equation again the same way
    note: You would probably repeat the same mistake.
  - text: See whether it is a whole number
    note: Many equations have solutions such as $\frac{1}{2}$.
  reference_answer: If both sides come out equal, it is right.
  difficulty: 1
- key: linear-equations-apply-1
  concept: linear-equations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Solve $4(x - 1) = 2x + 10$. What is $x$?
  answer: 7
  tolerance: 0
  reference_answer: '$4x - 4 = 2x + 10$, so $2x = 14$ and $x = 7$. Check: $4 \cdot 6 = 24$, and $14 + 10 = 24$.'
  difficulty: 2
- key: inequalities-recall-1
  concept: inequalities
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does the sign of an inequality turn round?
  options:
  - text: When you multiply by a negative number
    correct: true
  - text: When you subtract a number
    note: Moving both numbers along the line keeps their order.
  - text: When you add a negative number
    note: Adding only shifts. The order stays the same.
  reference_answer: Multiplying by a negative number mirrors the number line.
  difficulty: 1
- key: inequalities-recall-2
  concept: inequalities
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which number is a solution of $x + 4 \ge 9$?
  options:
  - text: $5$
    correct: true
  - text: $4$
    note: $4 + 4 = 8$, which is less than 9.
  - text: $-5$
    note: $-5 + 4 = -1$, which is less than 9.
  reference_answer: $5 + 4 = 9$, and "at least 9" includes 9.
  difficulty: 1
- key: inequalities-apply-1
  concept: inequalities
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Solve $10 - 2x > 4$.
  options:
  - text: $x < 3$
    correct: true
  - text: $x > 3$
    note: 'Dividing by $-2$ turns the sign. Test $x = 4$: $2 > 4$ is false.'
  - text: $x < -3$
    note: $-6$ divided by $-2$ is $+3$.
  reference_answer: '$-2x > -6$, so $x < 3$. Test $x = 0$: $10 > 4$ is true.'
  difficulty: 2
- key: inequalities-connect-1
  concept: inequalities
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The solution of $3x - 2 = 10$ is $x = 4$. What does this tell you about $3x - 2 > 10$?
  options:
  - text: 4 is the border, and larger numbers solve it
    correct: true
  - text: 4 is the only solution of it as well
    note: At 4 both sides are equal, so "greater" is false.
  - text: It has no solution, since 4 is used up
    note: 'Try $x = 5$: $13 > 10$ is true.'
  reference_answer: The equation finds the border. The inequality asks which side of it is right.
  difficulty: 3
- key: linear-equations-do-1
  concept: linear-equations
  kind: check
  dimension: application
  format: order
  prompt: Put the solution in order.
  items:
  - $3(x + 2) = 21$
  - $3x + 6 = 21$
  - $3x = 15$
  - $x = 5$
  reference_answer: Brackets first, then the number, then the coefficient.
  difficulty: 2
- key: linear-equations-do-2
  concept: linear-equations
  kind: check
  dimension: application
  format: blanks
  prompt: Solve $7x - 5 = 4x + 10$.
  text: 'Subtract {{$4x$}} from both sides: $3x - 5 = 10$. Add {{5}} to both sides: $3x = 15$. Divide by {{3}}:
    $x = 5$.'
  decoys:
  - '7'
  - '10'
  - $7x$
  reference_answer: 'Check: $35 - 5 = 30$, and $20 + 10 = 30$.'
  difficulty: 2
- key: linear-equations-solve-3
  concept: linear-equations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the first wrong line and fix it.
  lines:
  - $2x + 9 = 5x - 3$
  - $9 = 7x - 3$
  - So 3 is added to both sides, and then both are divided.
  wrong: 1
  fix: $9 = 3x - 3$
  decoys:
  - $9 = 3x + 3$
  - $11 = 5x - 3$
  reference_answer: Subtracting $2x$ from $5x$ leaves $3x$. Then $12 = 3x$ and $x = 4$.
  difficulty: 2
- key: inequalities-do-1
  concept: inequalities
  kind: check
  dimension: application
  format: sort
  prompt: Does this step turn the sign round?
  groups:
    The sign turns:
    - Multiply both sides by $-1$
    - Divide both sides by $-4$
    The sign stays:
    - Subtract 7 from both sides
    - Divide both sides by 4
  reference_answer: Only multiplying or dividing by a negative number turns it.
  difficulty: 2
- key: inequalities-do-2
  concept: inequalities
  kind: check
  dimension: application
  format: blanks
  prompt: Match the words to the signs.
  text: '"$a$ is at least 18" means $a$ {{$\ge$}} 18, while "$n$ is fewer than 10" means $n$ {{$<$}} 10, and "$m$
    is at most 5" means that $m$ and the number 5 are joined by {{$\le$}}.'
  decoys:
  - $>$
  - $=$
  reference_answer: '"At least" and "at most" include the number itself.'
  difficulty: 2
- key: inequalities-solve-3
  concept: inequalities
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line and fix it.
  lines:
  - $7 - 2x \ge 1$
  - $-2x \ge -6$
  - $x \ge 3$
  wrong: 2
  fix: $x \le 3$
  decoys:
  - $x \ge -3$
  - $x \le -3$
  reference_answer: 'Dividing by $-2$ turns the sign. Test $x = 0$: $7 \ge 1$ is true, so 0 must be a solution.'
  difficulty: 2
- key: linear-equations-distinguish-1
  concept: linear-equations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In each equation, bring the terms with $x$ together. How many solutions are there?
  groups:
    Exactly one:
    - $3x + 1 = x + 9$
    - $5x = 2x$
    None:
    - $2(x + 3) = 2x + 5$
    Every number:
    - $4x - 8 = 4(x - 2)$
  reference_answer: 'If the $x$ stays, there is one solution. For $5x = 2x$ it is 0, which is a number like any
    other. If the $x$ disappears, look at what is left: $6 = 5$ is false, and $-8 = -8$ is true.'
  difficulty: 3
- key: linear-equations-transfer-1
  concept: linear-equations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A temperature of $C$ degrees Celsius is $1.8C + 32$ degrees Fahrenheit. At one temperature, both thermometers
    show the same number. Which number?
  answer: -40
  tolerance: 0
  reference_answer: '"The same number" is an equation: $C = 1.8C + 32$. So $-0.8C = 32$ and $C = -40$. Turning a
    sentence into an equation is the step that the rules cannot do for you.'
  difficulty: 3
- key: inequalities-distinguish-1
  concept: inequalities
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: You know that $x < 5$, and nothing else about $x$. Which conclusion may be **wrong**?
  options:
  - text: $x - 7 < -2$
    note: Subtracting 7 from both sides is always safe.
  - text: $-2x > -10$
    note: Multiplying by a negative number turns the sign, and here it has been turned.
  - text: $x^2 < 25$
    correct: true
  - text: $3x < 15$
    note: 3 is positive, so the sign stays.
  reference_answer: Take $x = -10$. It is less than 5, but its square is 100. Squaring keeps the order only for
    numbers that are not negative.
  difficulty: 3
- key: inequalities-transfer-1
  concept: inequalities
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A graphics card has 24 GB of memory. A neural network takes up 9 GB. Each picture that is processed at
    the same time takes 0.7 GB more. How many pictures fit at most?
  answer: 21
  tolerance: 0
  unit: pictures
  reference_answer: $9 + 0.7n \le 24$ gives $n \le 21.4$. Half a picture is of no use, so round down to 21. Rounding
    to the nearest number would be wrong here if the border were 21.9.
  difficulty: 3
---

## Do the same to both sides {#linear-equations}
<!-- locator: Idea 1 -->
<!-- concept: linear-equations -->
<!-- level: beginner -->

A pair of scales is level. On the left: two equal bags and 3 kilos. On the right: 11 kilos. How heavy is a bag?

Take 3 kilos off *both* sides. Still level: two bags weigh 8 kilos.

Halve both sides. Still level: one bag weighs 4 kilos.

In signs: $2x + 3 = 11$, then $2x = 8$, then $x = 4$.

That is the whole trick. Whatever you do to one side, do to the other.

<!-- level: intermediate -->

To solve a **linear equation**:

1. Remove brackets, and join like terms on each side.
2. Bring the terms with $x$ to one side, and the numbers to the other.
3. Divide by the coefficient of $x$.

$$5x - 4 = 2x + 11 \;\Rightarrow\; 3x - 4 = 11 \;\Rightarrow\; 3x = 15 \;\Rightarrow\; x = 5$$

**Check** in the first equation: $5 \cdot 5 - 4 = 21$, and $2 \cdot 5 + 11 = 21$.

Work backwards: what was done to $x$ last is undone first, like shoes and socks.

<!-- level: advanced -->

A step is safe if it can be reversed. Adding a number can always be undone, and so can multiplying by a number that is not zero. Two popular steps are not reversible. Multiplying by zero makes any equation true. Dividing by an expression that may be zero can *lose* solutions: from $x^2 = 3x$, dividing by $x$ gives $x = 3$ and drops $x = 0$.

A linear equation may also have no solution, such as $x + 1 = x + 2$, or be true for every number, such as $2(x + 1) = 2x + 2$. When the $x$ disappears, look at what is left: is it true or false?


## More than one answer {#inequalities}
<!-- locator: Idea 2 -->
<!-- concept: inequalities -->
<!-- level: beginner -->

A lift can carry 400 kilos. A machine weighs 100. How many boxes of 50 kilos may go with it?

$100 + 50b \le 400$, so $50b \le 300$, so $b \le 6$.

Not one answer, but many: 6 boxes, or 5, or none.

You solve it like an equation. There is just one trap. Look: $2 < 5$. Multiply both by $-1$: $-2$ and $-5$. Now $-2$ is the *larger* one! So the sign has to turn round.

<!-- level: intermediate -->

The signs: $<$ less than, $\le$ at most, $>$ greater than, $\ge$ at least.

You may add or subtract any number, and multiply or divide by a *positive* number. If you multiply or divide by a **negative** number, turn the sign:

$$-3x < 12 \;\Rightarrow\; x > -4$$

To check, test a number from the solution, such as $x = 0$: $0 < 12$ is true. And one from outside, such as $x = -5$: $15 < 12$ is false.

You can also avoid the trap: move the $x$ to the side where its coefficient is positive.

<!-- level: advanced -->

The sign turns because multiplying by a negative number mirrors the number line at zero, and a mirror swaps left and right. In general, applying a *decreasing* function to both sides turns an inequality, and an *increasing* one keeps it. Taking reciprocals of positive numbers is decreasing: from $2 < 5$ follows $\frac{1}{2} > \frac{1}{5}$.

Never multiply by an expression whose sign you do not know. From $\frac{6}{x} < 2$ it does not follow that $6 < 2x$, for if $x$ is negative the sign must turn. You have to treat the cases apart: the solutions are $x < 0$ or $x > 3$.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elementary Algebra](https://textbooks.aimath.org/textbooks/approved-textbooks/yoshiwara-ea/) by Katherine Yoshiwara, an open textbook.
- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
