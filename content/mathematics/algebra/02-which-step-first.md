---
slug: which-step-first
title: Which step first?
objectives:
- Add, subtract, multiply and divide with negative numbers
- Work out a calculation with several steps in the agreed order
concepts:
- signed-arithmetic
- order-of-operations
exercises:
- key: signed-arithmetic-recall-1
  concept: signed-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the rule, and use it.
  typed: true
  accept:
  - - Adding
    - add
    - to add
    - plus
  - - '+8'
  text: Subtracting a negative number is the same as {{adding}} its opposite. So $5 - (-3)$ is {{8}}.
  decoys:
  - dividing
  - '2'
  replies:
  - piece: dividing
    note: Think of a cancelled debt. Your money grows by a fixed amount.
  - piece: '2'
    note: That is $5 - 3$. Here a *negative* 3 is taken away.
  reference_answer: The opposite of $-3$ is 3, so $5 - (-3) = 5 + 3 = 8$.
  difficulty: 1
- key: signed-arithmetic-recall-2
  concept: signed-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Mind the signs.
  typed: true
  accept:
  - - '+12'
  - - minus 12
    - minus twelve
    - negative 12
    - negative twelve
    - (-12)
  text: $(-6) \cdot (-2)$ is {{12}}, and $(-6) \cdot 2$ is {{-12}}.
  decoys:
  - '-8'
  - '-4'
  replies:
  - piece: '-8'
    note: That is $-6$ plus $-2$. Here the numbers are multiplied.
  - piece: '-4'
    note: That is $-6$ plus 2. Here the numbers are multiplied.
  reference_answer: Same signs give plus, and different signs give minus.
  difficulty: 1
- key: signed-arithmetic-apply-1
  concept: signed-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a game you have $-8$ points. A penalty of $-5$ points is cancelled. After that you lose 2 points. How
    many points do you have now?
  answer: -5
  tolerance: 0
  unit: points
  reference_answer: $-8 - (-5) - 2 = -8 + 5 - 2 = -3 - 2 = -5$. The cancelled penalty helps you.
  difficulty: 2
- key: order-of-operations-recall-1
  concept: order-of-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the order of operations.
  typed: true
  accept:
  - - Powers
    - power
    - exponents
    - Exponents
    - exponent
  - - Subtraction
    - subtracting
    - minus
  text: Brackets come first, then {{powers}}, then multiplication and division. Last come addition and {{subtraction}}.
  decoys:
  - sums
  - doubling
  replies:
  - piece: sums
    note: A sum is an addition, and that comes last.
  - piece: doubling
    note: Doubling is a multiplication. It stands in the third step.
  reference_answer: Brackets, powers, multiplication and division, addition and subtraction.
  difficulty: 1
- key: order-of-operations-recall-2
  concept: order-of-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is $2 + 5 \cdot 3$?
  answer: 17
  tolerance: 0
  reference_answer: 'Multiplication comes before addition: $2 + 15 = 17$. You get 21 only with brackets: $(2 + 5)
    \cdot 3$.'
  difficulty: 1
- key: order-of-operations-apply-1
  concept: order-of-operations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is $50 - 3 \cdot (6 - 2)^2$?
  answer: 2
  tolerance: 0
  reference_answer: 'Bracket: $6 - 2 = 4$. Power: $4^2 = 16$. Multiplication: $3 \cdot 16 = 48$. Last the subtraction:
    $50 - 48 = 2$.'
  difficulty: 2
- key: order-of-operations-connect-1
  concept: order-of-operations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: What is $-5 - 2 \cdot (3 - 7)$?
  answer: 3
  tolerance: 0
  reference_answer: 'The order says: bracket first, $3 - 7 = -4$. Then $2 \cdot (-4) = -8$. The signs say: $-5 -
    (-8) = -5 + 8 = 3$.'
  difficulty: 3
- key: signed-arithmetic-do-1
  concept: signed-arithmetic
  kind: check
  dimension: application
  format: blanks
  prompt: You stand at $-7$ on the number line.
  text: Taking away $-3$ moves you 3 steps to the {{right}}, to {{$-4$}}. Taking away $3$ would have moved you to
    {{$-10$}}.
  decoys:
  - left
  - $4$
  - $10$
  replies:
  - piece: left
    note: Subtracting a negative number turns the direction round. It is like cancelling a debt.
  - piece: $4$
    note: Three steps to the right from $-7$ do not reach zero yet.
  - piece: $10$
    note: From $-7$ you go further down, so the result stays below zero.
  reference_answer: $-7 - (-3) = -7 + 3 = -4$, but $-7 - 3 = -10$.
  difficulty: 2
- key: signed-arithmetic-do-2
  concept: signed-arithmetic
  kind: check
  dimension: application
  format: sort
  prompt: Is the result above or below zero?
  groups:
    Above zero:
    - $(-4) \cdot (-5)$
    - $-3 + 8$
    - $-2 - (-6)$
    Below zero:
    - $-4 - 5$
    - $\frac{-12}{3}$
    - $2 - 9$
  replies:
  - piece: $(-4) \cdot (-5)$
    note: 'Same signs give plus: 20.'
  - piece: $-3 + 8$
    note: From $-3$ go 8 to the right. You pass zero and land on 5.
  - piece: $-2 - (-6)$
    note: This is $-2 + 6 = 4$.
  - piece: $-4 - 5$
    note: 'From $-4$ go 5 more to the left: $-9$. Nothing is multiplied here.'
  - piece: $\frac{-12}{3}$
    note: 'Different signs give minus: $-4$.'
  - piece: $2 - 9$
    note: This is $-7$. You take away more than you have.
  reference_answer: The sign rule is for multiplying and dividing. For adding and subtracting, think of steps on
    the number line.
  difficulty: 2
- key: signed-arithmetic-solve-3
  concept: signed-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Somebody works out $-6 - (-9) + (-4)$. Find the wrong line and fix it.
  wrong: 2
  fix: $= 3 - 4$
  lines:
  - $-6 - (-9) + (-4)$
  - $= -6 + 9 - 4$
  - $= -15 - 4$
  decoys:
  - $= -3 - 4$
  - $= 15 - 4$
  replies:
  - piece: $= -3 - 4$
    note: From $-6$ go 9 to the right. You pass zero, so the result is above it.
  - piece: $= 15 - 4$
    note: 15 is $6 + 9$, but the 6 is below zero.
  reference_answer: $-6 + 9 = 3$, and $3 - 4 = -1$.
  difficulty: 2
- key: order-of-operations-do-1
  concept: order-of-operations
  kind: check
  dimension: application
  format: blanks
  prompt: Fill in the missing values.
  text: $7 + 2 \cdot (9 - 4) = 7 + 2 \cdot$ {{5}} $= 7 +$ {{10}} $=$ {{17}}
  decoys:
  - '45'
  - '14'
  replies:
  - piece: '45'
    note: That is $(7 + 2) \cdot 5$. The multiplication comes before the addition.
  - piece: '14'
    note: That is $2 \cdot 9 - 4$. The bracket comes first.
  reference_answer: Bracket, multiplication, addition. Each step takes away one operation.
  difficulty: 2
- key: order-of-operations-do-2
  concept: order-of-operations
  kind: check
  dimension: application
  format: fix
  prompt: Find the wrong line and fix it.
  wrong: 1
  fix: $= 6 \cdot 2 - 1$
  lines:
  - $24 \div 4 \cdot 2 - 1$
  - $= 24 \div 8 - 1$
  - Then multiply, and subtract 1 at the end.
  decoys:
  - $= 24 \div 4 \cdot 1$
  - $= 20 \cdot 2 - 1$
  replies:
  - piece: $= 24 \div 4 \cdot 1$
    note: This subtracts first. The 1 is taken away at the very end.
  - piece: $= 20 \cdot 2 - 1$
    note: 20 is $24 - 4$. The sign $\div$ means division.
  reference_answer: 'Division and multiplication have the same rank, so go from left to right: $6 \cdot 2 - 1 =
    11$.'
  difficulty: 2
- key: order-of-operations-solve-3
  concept: order-of-operations
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Work out $18 - 2 \cdot (1 + 3) + 4$. Put the lines in order. One line is wrong and stays out.
  items:
  - $18 - 2 \cdot (1 + 3) + 4$
  - $= 18 - 2 \cdot 4 + 4$
  - $= 18 - 8 + 4$
  - $= 10 + 4$
  - $= 14$
  decoys:
  - $= 18 - 12$
  replies:
  - piece: $= 18 - 12$
    note: This adds $8 + 4$ first. Plus and minus have the same rank, so go from left to right.
  - piece: $= 18 - 8 + 4$
    before: $= 18 - 2 \cdot 4 + 4$
    note: The 8 is $2 \cdot 4$, so the 4 from the bracket has to be there first.
  - piece: $= 14$
    before: $= 10 + 4$
    note: The single number is the result. It comes last.
  reference_answer: Bracket, multiplication, then minus and plus from left to right.
  difficulty: 2
- key: signed-arithmetic-distinguish-1
  concept: signed-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line has two minus signs. Do they turn into a plus?
  groups:
    They make a plus:
    - $-(-6)$
    - $(-2) \cdot (-7)$
    - $4 - (-1)$
    They do not:
    - $-2 - 7$
    - $-5 + (-3)$
    - $-6 \cdot 1 - 4$
  replies:
  - piece: $-(-6)$
    note: The opposite of $-6$ is 6.
  - piece: $(-2) \cdot (-7)$
    note: 'Two negative numbers are multiplied: 14.'
  - piece: $4 - (-1)$
    note: 'A negative number is taken away: $4 + 1 = 5$.'
  - piece: $-2 - 7$
    note: 'Two steps to the left, one after the other: $-9$.'
  - piece: $-5 + (-3)$
    note: 'A debt is added to a debt: $-8$.'
  - piece: $-6 \cdot 1 - 4$
    note: '$-6$ and then 4 more to the left: $-10$. Only one negative number is multiplied.'
  reference_answer: The two signs make a plus when they meet in $-(-a)$, or when two negative numbers are multiplied
    or divided. Two losses in a row are still a loss.
  difficulty: 3
- key: signed-arithmetic-transfer-1
  concept: signed-arithmetic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A robot moves along a line. The command `move(n)` adds `n` to its position, and `undo(n)` subtracts `n`
    again. The robot starts at 0. It gets `move(-4)`, `move(6)`, `undo(-4)`. Where does it stand?
  answer: 6
  tolerance: 0
  reference_answer: $0 + (-4) + 6 - (-4) = -4 + 6 + 4 = 6$. Undoing $-4$ is a step of 4 to the right. Only the move
    of 6 is left.
  difficulty: 3
- key: order-of-operations-distinguish-1
  concept: order-of-operations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You leave out the brackets. Does the result change?
  groups:
    The result changes:
    - $(2 + 3) \cdot 4$
    - $(1 + 2)^2$
    - $10 - (4 - 1)$
    It stays the same:
    - $2 + (3 \cdot 4)$
    - $(10 - 4) - 1$
    - $(2 \cdot 5) + 1$
  replies:
  - piece: $(2 + 3) \cdot 4$
    note: With brackets 20, without them $2 + 12 = 14$.
  - piece: $(1 + 2)^2$
    note: With brackets 9, without them $1 + 4 = 5$.
  - piece: $10 - (4 - 1)$
    note: With brackets 7, without them $6 - 1 = 5$.
  - piece: $2 + (3 \cdot 4)$
    note: 'Multiplication comes first anyway: 14.'
  - piece: $(10 - 4) - 1$
    note: 'This is the order from left to right anyway: 5.'
  - piece: $(2 \cdot 5) + 1$
    note: 'Multiplication comes first anyway: 11.'
  reference_answer: Brackets matter only if they ask for something else than the usual order.
  difficulty: 3
- key: order-of-operations-transfer-1
  concept: order-of-operations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A program should show the average of two numbers. It works out `a + b / 2`. For `a = 4` and `b = 10` it
    shows 9, but the average is 7. Which line repairs it?
  options:
  - text: '`(a + b) / 2`'
    correct: true
  - text: '`a + (b / 2)`'
    note: The division came first anyway. These brackets change nothing, and it shows 9 again.
  - text: '`a / 2 + b`'
    note: 'Now only `a` is halved: $2 + 10 = 12$.'
  - text: '`(a + b / 2)`'
    note: Brackets around everything do not change the order inside. It shows 9 again.
  reference_answer: 'The sum has to be complete before it is halved: $(4 + 10) \div 2 = 7$.'
  difficulty: 3
---

## A debt is taken away {#signed-arithmetic}
<!-- locator: Idea 1 -->
<!-- concept: signed-arithmetic -->
<!-- level: beginner -->

Your account stands at $-30$ euros. You owe the bank 30. Then 50 euros come in: $-30 + 50 = 20$.

Another account stands at $-50$ euros. A fee of 10 was charged by mistake, and the bank cancels it. A debt of 10 is *taken away*:

$$-50 - (-10) = -40$$

You are better off by 10. So taking away $-10$ is the same as adding 10.

On a number line, adding 10 is a step to the right. Adding $-10$ is a step to the left. Subtracting turns the direction round.

<!-- level: intermediate -->

**Subtracting** a number is the same as adding its opposite. The opposite of 8 is $-8$, and the opposite of $-10$ is 10.

- $3 - 8 = 3 + (-8) = -5$
- $-50 - (-10) = -50 + 10 = -40$

To **multiply or divide**, look at the two signs. Same signs give plus, different signs give minus:

- $(-3) \cdot 4 = -12$
- $(-3) \cdot (-4) = 12$
- $\frac{-12}{4} = -3$

Now all together: $-2 - (-7) + (-4) = -2 + 7 - 4 = 1$.

Beware of "two minus signs make plus". It does not hold for $-3 - 4$, which is $-7$.

Money and debt explain adding and subtracting. The picture stops at $(-3) \cdot (-4)$: nobody can multiply two debts.

<!-- level: advanced -->

Why is minus times minus plus? Follow the pattern: $(-3) \cdot 2 = -6$, then $(-3) \cdot 1 = -3$, then $(-3) \cdot 0 = 0$. Each step adds 3. So $(-3) \cdot (-1)$ has to be 3.

The **absolute value** $|a|$ is the distance of $a$ from zero, so $|-7| = 7$. The distance between two numbers is $|a - b|$, in code `abs(a - b)`. The order does not matter.

Whole-number division below zero differs between languages. $\frac{-7}{2}$ is $-3.5$. Python's `-7 // 2` rounds down and gives `-4`. Java's `-7 / 2` cuts off the decimals and gives `-3`.

Nothing can be divided by 0: no number times 0 gives 5.


## 14 or 20? {#order-of-operations}
<!-- locator: Idea 2 -->
<!-- concept: order-of-operations -->
<!-- level: beginner -->

You buy 3 coffees at 4 euros each and leave a tip of 2 euros. Type $2 + 3 \cdot 4$ into a phone, and it shows 14. That is right: 12 for the coffees and 2 for the tip.

A simple calculator that works key by key shows 20. It adds first, $2 + 3 = 5$, and then takes 5 times 4.

Neither made a mistake in a single step. They only took the steps in a different order. So that everybody reads the same thing, people have agreed on one order: multiplication comes before addition.

<!-- level: intermediate -->

The **order of operations** is the agreement about which part of a calculation comes first:

1. Brackets, the inner ones first
2. Powers
3. Multiplication and division, from left to right
4. Addition and subtraction, from left to right

$$20 - 2 \cdot (5 - 2)^2 = 20 - 2 \cdot 3^2$$

$$= 20 - 2 \cdot 9 = 20 - 18 = 2$$

"From left to right" matters: $10 - 4 + 3$ is $6 + 3 = 9$, and not $10 - 7$. In the same way $24 \div 4 \cdot 2 = 6 \cdot 2 = 12$.

It is like socks and shoes: a fixed order gives the result you want. The picture stops here: feet decide about socks, but this order is only an agreement. To change it, write brackets: $(2 + 3) \cdot 4 = 20$.

<!-- level: advanced -->

The agreement has a trap: $-3^2$ is $-9$, for the power comes before the minus sign. $(-3)^2$ is 9. Python agrees and shows `-9` for `-3 ** 2`. Some spreadsheets show 9 for `=-3^2`. With brackets there is no doubt.

A fraction line works like brackets around the top and around the bottom. $\frac{6 + 4}{2}$ is 5. In code you have to write `(6 + 4) / 2`, because `6 + 4 / 2` is 8.

A program turns each calculation into a tree before it works anything out. What lies deepest is worked out first. Brackets change the tree, and then they are gone.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/section-arithmetic-with-negative-numbers.html), open resources for algebra from Portland Community College: see the section on arithmetic with negative numbers.
- [ORCCA, order of operations](https://spot.pcc.edu/math/orcca/ed2/html/section-order-of-operations.html): more on brackets, powers and fraction lines.
