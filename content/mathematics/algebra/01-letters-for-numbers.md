---
slug: letters-for-numbers
title: Letters for numbers
objectives:
- Turn a situation into an expression, and work out its value
- Remove brackets without losing a sign
concepts:
- algebraic-expressions
- distributive-law
exercises:
- key: algebraic-expressions-recall-1
  concept: algebraic-expressions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $4 + 3x$ when $x = 5$?
  options:
  - text: '19'
    correct: true
  - text: '35'
    note: This adds 4 and 3 first. Multiplication comes before addition.
  - text: '12'
    note: This adds all three numbers. $3x$ means 3 times $x$.
  reference_answer: $3 \times 5 = 15$, and $4 + 15 = 19$.
  difficulty: 1
- key: algebraic-expressions-recall-2
  concept: algebraic-expressions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these can be written as a single term?
  options:
  - text: $6a + 2a$
    correct: true
  - text: $6a + 2$
    note: One term has an $a$ and the other does not.
  - text: $6a + 2b$
    note: $a$ and $b$ may stand for different numbers.
  reference_answer: 'Like terms join: $6a + 2a = 8a$.'
  difficulty: 1
- key: algebraic-expressions-recall-3
  concept: algebraic-expressions
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A taxi ride of $k$ kilometres costs $3 + 2k$ euros. Type the missing number.
  typed: true
  text: For 6 kilometres the ride costs {{15}} euros.
  decoys:
  - '30'
  - '11'
  reference_answer: $2k$ means 2 times $k$, so $3 + 2 \times 6 = 15$.
  difficulty: 1
- key: algebraic-expressions-apply-1
  concept: algebraic-expressions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A gym charges 20 to join, and 15 a month. Which expression gives the cost of $m$ months?
  options:
  - text: $20 + 15m$
    correct: true
  - text: $35m$
    note: This charges the joining fee every month.
  - text: $20m + 15$
    note: The two numbers have changed places. The 15 is what repeats.
  reference_answer: 'Paid once: 20. Paid each month: 15.'
  difficulty: 2
- key: distributive-law-recall-1
  concept: distributive-law
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $4(x + 3)$ without the brackets?
  options:
  - text: $4x + 12$
    correct: true
  - text: $4x + 3$
    note: The 4 has to multiply the 3 as well.
  - text: $x + 12$
    note: The 4 has to multiply the $x$ as well.
  reference_answer: Each term in the bracket is multiplied by 4.
  difficulty: 1
- key: distributive-law-recall-2
  concept: distributive-law
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $8 - (x - 3)$?
  options:
  - text: $11 - x$
    correct: true
  - text: $5 - x$
    note: The minus sign changes $-3$ into $+3$.
  - text: $8 - x - 3$
    note: Only the first sign was changed. Both have to change.
  reference_answer: $8 - x + 3 = 11 - x$.
  difficulty: 1
- key: distributive-law-recall-3
  concept: distributive-law
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Remove the brackets and join the numbers. Type the missing number.
  typed: true
  text: $8 - (x - 3)$ is the same as {{11}} minus $x$.
  decoys:
  - '5'
  - '8'
  reference_answer: Both signs in the bracket change, so $8 - x + 3 = 11 - x$.
  difficulty: 1
- key: distributive-law-apply-1
  concept: distributive-law
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A square garden has sides of $x + 3$ metres. What is its area in square metres?
  options:
  - text: $x^2 + 6x + 9$
    correct: true
  - text: $x^2 + 9$
    note: The two strips of $3x$ at the sides are missing.
  - text: $2x + 6$
    note: This adds two sides. Area multiplies them.
  reference_answer: $(x + 3)(x + 3) = x^2 + 3x + 3x + 9$.
  difficulty: 2
- key: distributive-law-connect-1
  concept: distributive-law
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop sells $n$ boxes. Each holds 6 eggs, and 2 eggs per box break. Which two expressions both give the
    number of whole eggs?
  options:
  - text: $n(6 - 2)$ and $6n - 2n$
    correct: true
  - text: $n(6 - 2)$ and $6n - 2$
    note: In the second, only 2 eggs break in all.
  - text: $6n - 2$ and $4n$
    note: The first takes off 2 eggs once and not for each box.
  reference_answer: The distributive law turns one into the other, and both equal $4n$.
  difficulty: 3
- key: algebraic-expressions-do-1
  concept: algebraic-expressions
  kind: check
  dimension: application
  format: sort
  prompt: Which terms belong together?
  groups:
    Terms with $x$:
    - $5x$
    - $-2x$
    - $x$
    Terms with $x^2$:
    - $3x^2$
    - $-x^2$
    Plain numbers:
    - $7$
    - $-4$
  reference_answer: Only terms from the same group can be added into one.
  difficulty: 2
- key: algebraic-expressions-do-2
  concept: algebraic-expressions
  kind: check
  dimension: application
  format: blanks
  prompt: A plumber asks 40 to come, and 25 for each hour. Complete the cost of $h$ hours.
  text: The cost is {{40}} plus {{25}} times {{$h$}}
  decoys:
  - '65'
  - '15'
  reference_answer: The 40 is paid once. The 25 is paid for every hour.
  difficulty: 2
- key: algebraic-expressions-solve-3
  concept: algebraic-expressions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Work out $10 - 2x$ for $x = 3$. Find the wrong line and fix it.
  lines:
  - $10 - 2 \cdot 3$
  - $= 8 \cdot 3$
  - The value is found by finishing this last step.
  wrong: 1
  fix: $= 10 - 6$
  decoys:
  - $= 10 - 5$
  - $= 10 - 23$
  reference_answer: Multiply before you subtract. The value is 4.
  difficulty: 2
- key: distributive-law-do-1
  concept: distributive-law
  kind: check
  dimension: application
  format: blanks
  prompt: 'Remove the brackets: $5(x - 2) + 3$'
  text: 'First {{$5x$}} minus {{10}}, plus 3. Then join the numbers: {{$5x - 7$}}'
  decoys:
  - $5x - 2$
  - $5x - 13$
  - $x$
  reference_answer: The 5 multiplies both terms, and $-10 + 3 = -7$.
  difficulty: 2
- key: distributive-law-do-2
  concept: distributive-law
  kind: check
  dimension: application
  format: sort
  prompt: Does the rule hold for all numbers?
  groups:
    Always true:
    - $3(a + b) = 3a + 3b$
    - $-(a - b) = -a + b$
    Not always true:
    - $(a + b)^2 = a^2 + b^2$
    - $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$
  reference_answer: 'Test the last two with $a = 9$ and $b = 16$: both of them fail.'
  difficulty: 2
- key: distributive-law-solve-3
  concept: distributive-law
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Simplify $12 - 3(x - 2)$. Find the wrong line and fix it.
  lines:
  - The bracket is multiplied by $-3$.
  - $12 - 3x - 6$
  - Now join the two numbers.
  wrong: 1
  fix: $12 - 3x + 6$
  decoys:
  - $9(x - 2)$
  - $12 - 3x - 2$
  reference_answer: $-3$ times $-2$ is $+6$, so the result is $18 - 3x$.
  difficulty: 2
- key: algebraic-expressions-distinguish-1
  concept: algebraic-expressions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Some of these can only be evaluated or rewritten. In others, you can look for the number behind the letter.
    Sort them.
  groups:
    An expression:
    - $3 + 2k$
    - $5x + 2x - 4$
    An equation:
    - $3 + 2k = 13$
    - $5x = 2x + 9$
  reference_answer: Look for the equals sign. An expression names a number that depends on the letter. An equation
    makes a claim, and you can ask when it is true.
  difficulty: 2
- key: algebraic-expressions-transfer-1
  concept: algebraic-expressions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Two programs handle a list of $n$ names. Program A needs 10 steps to get ready and then 4 steps for each
    name. Program B starts at once and needs 6 steps for each name. How many steps does A save when the list has
    50 names?
  answer: 90
  tolerance: 0
  unit: steps
  reference_answer: A needs $10 + 4n = 210$ steps, and B needs $6n = 300$. The same letter describes both programs
    for every length of list. For short lists, B is the better one.
  difficulty: 3
- key: distributive-law-distinguish-1
  concept: distributive-law
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Something is done to a sum. May you do it to each part and then add up? Sort the rules for positive numbers.
  groups:
    Yes, always:
    - $5(a + b) = 5a + 5b$
    - $\frac{a + b}{5} = \frac{a}{5} + \frac{b}{5}$
    No, not in general:
    - $\frac{5}{a + b} = \frac{5}{a} + \frac{5}{b}$
    - $(a + b)^5 = a^5 + b^5$
  reference_answer: 'Multiplying and dividing a sum by a number go to each part. Dividing *by* a sum and taking
    powers do not. Test with $a = b = 1$: $\frac{5}{2}$ is not 10, and $2^5$ is not 2.'
  difficulty: 3
- key: distributive-law-transfer-1
  concept: distributive-law
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A program multiplies each of 1,000 prices by 1.2 for tax, and then adds up the results. A colleague adds
    up the prices first and multiplies only the sum by 1.2. Leave rounding aside. What changes?
  options:
  - text: The total gets too small, since only one number is taxed
    note: The sum holds all the prices, so the factor reaches each of them.
  - text: Only the amount of work
    correct: true
  - text: The total is the same only if all prices are equal
    note: 'The law holds for any numbers: $1.2a + 1.2b = 1.2(a + b)$.'
  reference_answer: The distributive law, read from right to left. One multiplication takes the place of 1,000.
    Programs are often made faster in this way.
  difficulty: 3
---

## A recipe with a gap {#algebraic-expressions}
<!-- locator: Idea 1 -->
<!-- concept: algebraic-expressions -->
<!-- level: beginner -->

A taxi costs 3 euros to get in, and 2 euros for each kilometre.

- 5 kilometres: $3 + 2 \times 5 = 13$
- 10 kilometres: $3 + 2 \times 10 = 23$

The recipe stays the same. Only the distance changes. So we give the distance a letter: $k$.

The cost is $3 + 2k$.

That is all a letter is: a gap where a number will go. And $2k$ is short for "2 times $k$".

<!-- level: intermediate -->

An **expression** such as $3 + 2k$ has **terms**, here $3$ and $2k$. The $2$ is the **coefficient** of $k$.

To **evaluate** it, put a number in place of the letter and follow the usual order: brackets, powers, multiplication and division, then addition and subtraction.

**Like terms** have the same letters with the same powers. Only these can be joined: $5x + 2x = 7x$, but $5x + 2$ stays as it is. Three kilometres and 2 euros do not add up to 5 of anything.

An expression has no equals sign. You cannot "solve" it. You can only evaluate or rewrite it.

<!-- level: advanced -->

Letters play several roles. In $3 + 2k$ the letter is a **variable** that may take any suitable value. In $3 + 2k = 13$ it is an **unknown** to be found. In $y = mx + b$ the letters $m$ and $b$ are **parameters**, fixed for one line but different from line to line.

A common trap is to treat a letter as an abbreviation for a thing. "There are six students for each professor" is often written as $6S = P$, reading $S$ as "students". But $S$ is a *number*, and the right equation is $S = 6P$. Testing with real numbers, say 1 professor and 6 students, finds the mistake at once.


## Everybody in the bracket gets some {#distributive-law}
<!-- locator: Idea 2 -->
<!-- concept: distributive-law -->
<!-- level: beginner -->

Three friends each buy a coffee for 2 and a cake for 4.

One way: each pays $2 + 4 = 6$, so together $3 \times 6 = 18$.

Another way: three coffees are 6, three cakes are 12, together 18.

Same result! So $3(2 + 4) = 3 \times 2 + 3 \times 4$.

With letters: $3(x + 4) = 3x + 12$. The 3 is for *everybody* in the bracket, and not just for the first one.

<!-- level: intermediate -->

The **distributive law**: $a(b + c) = ab + ac$.

A minus sign before a bracket is a factor of $-1$, so *every* sign inside changes:

$$5 - (x - 2) = 5 - x + 2 = 7 - x$$

For two brackets, each term of the first meets each term of the second:

$$(x + 2)(x + 5) = x^2 + 5x + 2x + 10 = x^2 + 7x + 10$$

In particular $(a + b)^2 = a^2 + 2ab + b^2$. The middle term is often forgotten.

<!-- level: advanced -->

This law is what ties addition and multiplication together. The rule "minus times minus is plus" can be derived from it. We want $-1 \times (1 + (-1)) = -1 \times 0 = 0$. Expanding gives $-1 + (-1)(-1) = 0$, and so $(-1)(-1)$ must be $1$.

Not everything distributes. Squaring does not: $(1 + 2)^2 = 9$, but $1^2 + 2^2 = 5$. Neither do roots, and neither does division *by* a sum: $\frac{12}{2 + 4} = 2$, while $\frac{12}{2} + \frac{12}{4} = 9$. If in doubt, test with small numbers. One failure is enough to show that a rule is wrong, though one success proves nothing.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elementary Algebra](https://textbooks.aimath.org/textbooks/approved-textbooks/yoshiwara-ea/) by Katherine Yoshiwara, an open textbook.
- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
