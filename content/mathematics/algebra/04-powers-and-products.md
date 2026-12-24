---
slug: powers-and-products
title: Powers and products
objectives:
- Explain the rules of exponents by counting factors
- Factor simple quadratic expressions
concepts:
- exponent-rules
- factoring
exercises:
- key: exponent-rules-recall-1
  concept: exponent-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $x^3 \cdot x^5$?
  options:
  - text: $x^8$
    correct: true
  - text: $x^{15}$
    note: Multiplying exponents belongs to $(x^3)^5$.
  - text: $2x^8$
    note: There is nothing to add here. Three factors and five factors make eight.
  reference_answer: 'Count the factors: 3 and 5 make 8.'
  difficulty: 1
- key: exponent-rules-recall-2
  concept: exponent-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $5^{-2}$?
  options:
  - text: $\frac{1}{25}$
    correct: true
  - text: $-25$
    note: The minus sign is in the exponent. It means "one divided by".
  - text: $-10$
    note: The exponent does not multiply the base.
  reference_answer: $5^{-2} = \frac{1}{5^2}$.
  difficulty: 1
- key: exponent-rules-apply-1
  concept: exponent-rules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A file of $2^{30}$ bytes is cut into blocks of $2^{12}$ bytes. How many blocks are there?
  options:
  - text: $2^{18}$
    correct: true
  - text: $2^{42}$
    note: This multiplies. Dividing means subtracting the exponents.
  - text: $2^{2.5}$
    note: This divides the exponents. That is not one of the rules.
  reference_answer: $30 - 12 = 18$, so $2^{18}$ blocks, or 262,144.
  difficulty: 2
- key: factoring-recall-1
  concept: factoring
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $x^2 - 16$ in factors?
  options:
  - text: $(x + 4)(x - 4)$
    correct: true
  - text: $(x - 4)^2$
    note: This gives $x^2 - 8x + 16$.
  - text: $(x - 8)(x + 2)$
    note: The product is right, but this gives a middle term of $-6x$.
  reference_answer: It is a difference of two squares.
  difficulty: 1
- key: factoring-recall-2
  concept: factoring
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which two numbers do you need to factor $x^2 + 8x + 12$?
  options:
  - text: 2 and 6
    correct: true
  - text: 3 and 4
    note: They multiply to 12, but add to 7.
  - text: 4 and 4
    note: They add to 8, but multiply to 16.
  reference_answer: Sum 8, product 12.
  difficulty: 1
- key: factoring-apply-1
  concept: factoring
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: What is $x^2 + 3x - 10$ in factors?
  options:
  - text: $(x + 5)(x - 2)$
    correct: true
  - text: $(x - 5)(x + 2)$
    note: The numbers would add to $-3$.
  - text: $(x + 5)(x + 2)$
    note: The product would be $+10$.
  reference_answer: $5 + (-2) = 3$, and $5 \times (-2) = -10$.
  difficulty: 2
- key: factoring-connect-1
  concept: factoring
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: What is $x^5 + x^3$ in factors?
  options:
  - text: $x^3(x^2 + 1)$
    correct: true
  - text: $x^8$
    note: The exponents are added only when powers are multiplied.
  - text: $x^3(x^2)$
    note: If you take $x^3$ out of $x^3$, a 1 is left behind.
  reference_answer: $x^5 = x^3 \cdot x^2$ and $x^3 = x^3 \cdot 1$.
  difficulty: 3
- key: exponent-rules-do-1
  concept: exponent-rules
  kind: check
  dimension: application
  format: sort
  prompt: Sort by value.
  groups:
    Equal to $x^6$:
    - $x^2 \cdot x^4$
    - $(x^2)^3$
    - $x^8 \div x^2$
    Not equal to $x^6$:
    - $x^3 + x^3$
    - $x^2 \cdot x^3$
  reference_answer: $x^3 + x^3$ is $2x^3$. For sums there is no rule for the exponents.
  difficulty: 2
- key: exponent-rules-do-2
  concept: exponent-rules
  kind: check
  dimension: application
  format: blanks
  prompt: Fill in the exponents.
  text: $a^5 \cdot a^2 = a$ to the power {{7}}. $(a^5)^2 = a$ to the power {{10}}. $a^5 \div a^2 = a$ to the power
    {{3}}.
  decoys:
  - '25'
  - '2.5'
  reference_answer: 'Multiply: add. Power of a power: multiply. Divide: subtract.'
  difficulty: 2
- key: exponent-rules-solve-3
  concept: exponent-rules
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line and fix it.
  lines:
  - $3^0 = 1$
  - $3^{-1} = \frac{1}{3}$
  - $3^{-2} = -9$
  - $3^1 = 3$
  wrong: 2
  fix: $3^{-2} = \frac{1}{9}$
  decoys:
  - $3^{-2} = -6$
  - $3^{-2} = \frac{1}{6}$
  reference_answer: Each step down divides by 3. The values get smaller, but never negative.
  difficulty: 2
- key: factoring-do-1
  concept: factoring
  kind: check
  dimension: application
  format: blanks
  prompt: Factor $x^2 - 7x + 12$.
  text: Find two numbers with sum {{$-7$}} and product {{12}}. These are {{$-3$}} and $-4$, which gives $(x - 3)(x
    - 4)$.
  decoys:
  - '7'
  - $-12$
  - '3'
  reference_answer: The product is positive and the sum negative, so both numbers are negative.
  difficulty: 2
- key: factoring-do-2
  concept: factoring
  kind: check
  dimension: application
  format: sort
  prompt: Which method fits first?
  groups:
    Common factor:
    - $4x^2 + 8x$
    - $5x - 15$
    Difference of squares:
    - $x^2 - 25$
    - $9x^2 - 1$
    Sum and product:
    - $x^2 + 5x + 6$
  reference_answer: Look for a common factor first. It makes everything else easier.
  difficulty: 2
- key: factoring-solve-3
  concept: factoring
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Factor $2x^2 + 10x + 12$. Find the wrong line and fix it.
  lines:
  - 'Take out the 2: $2(x^2 + 5x + 6)$'
  - Two numbers with sum 5 and product 6
  - $2(x + 1)(x + 6)$
  wrong: 2
  fix: $2(x + 2)(x + 3)$
  decoys:
  - $2(x + 1)(x + 5)$
  - $(x + 2)(x + 3)$
  reference_answer: 1 and 6 have the product 6, but the sum 7. And the 2 has to stay.
  difficulty: 2
- key: exponent-rules-distinguish-1
  concept: exponent-rules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these are equal to $2^{10}$?
  groups:
    Equal:
    - $2^5 \cdot 2^5$
    - $4^5$
    - $2^9 + 2^9$
    Not equal:
    - $2^5 + 2^5$
    - $2^2 \cdot 2^5$
  reference_answer: $4^5 = (2^2)^5 = 2^{10}$. And $2^9 + 2^9$ is *two* times $2^9$, which is one factor 2 more.
    In the same way $2^5 + 2^5 = 2^6$.
  difficulty: 3
- key: exponent-rules-transfer-1
  concept: exponent-rules
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A picture has $2^{11}$ rows of $2^{10}$ points. Each point takes $2^2$ bytes. How many bytes is that,
    written as a power of 2? Give the exponent.
  answer: 23
  tolerance: 0
  reference_answer: 'Rows times points times bytes is a product, so the exponents add up: $11 + 10 + 2 = 23$. That
    is 8 megabytes, since $2^{20}$ bytes are one megabyte and $2^3 = 8$.'
  difficulty: 3
- key: factoring-distinguish-1
  concept: factoring
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Are these fully factored, if only whole numbers are allowed?
  groups:
    Finished:
    - $2(x + 3)(x - 3)$
    - $x(x^2 + 1)$
    Can go further:
    - $(2x + 6)(x - 1)$
    - $x(x^2 - 4)$
  reference_answer: $2x + 6$ still has the common factor 2, and $x^2 - 4$ is a difference of squares. $x^2 + 1$
    is never zero, so it has no such factors.
  difficulty: 3
- key: factoring-transfer-1
  concept: factoring
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Many secret codes are safe because it is hard to find the two factors of a huge number. But careless choices
    help the attacker. Somebody notices that $8051 = 90^2 - 7^2$. What is the **larger** factor of 8051?
  answer: 97
  tolerance: 0
  reference_answer: $90^2 - 7^2 = (90 + 7)(90 - 7) = 97 \cdot 83$. If the two factors lie close together, a few
    tries are enough. This is why the primes in real keys must not be too close to each other.
  difficulty: 4
---

## Just count the factors {#exponent-rules}
<!-- locator: Idea 1 -->
<!-- concept: exponent-rules -->
<!-- level: beginner -->

$2^3$ means $2 \times 2 \times 2$. The small number *counts* the twos.

What is $2^3 \times 2^4$? Write it out: three twos, then four more twos. Seven twos. So $2^7$.

No rule to learn. Just count.

And $2^5 \div 2^2$? Five twos, and two of them cancel. Three are left: $2^3$.

<!-- level: intermediate -->

The rules, for $a \ne 0$:

- $a^m \cdot a^n = a^{m+n}$
- $\frac{a^m}{a^n} = a^{m-n}$
- $(a^m)^n = a^{mn}$
- $(ab)^n = a^n b^n$

Subtracting gives new meanings: $\frac{a^3}{a^3} = 1$, so $a^0 = 1$. And $\frac{a^2}{a^5} = \frac{1}{a^3}$, so $a^{-3} = \frac{1}{a^3}$.

A negative exponent does *not* make the number negative: $2^{-3} = \frac{1}{8}$.

<!-- level: advanced -->

Zero, negative and fractional exponents cannot be explained by counting factors. They are *defined* so that the rules go on working. As $(a^{1/2})^2$ should be $a^1$, we must set $a^{1/2} = \sqrt{a}$.

For fractional exponents the base has to be positive. Otherwise the rules lead to nonsense: $-1 = (-1)^1 = \left((-1)^2\right)^{1/2} = 1^{1/2} = 1$. And $0^0$ is a matter of agreement: in algebra and counting it is set to 1, while in the study of limits it is left undefined. There is no rule for sums: $a^m + a^n$ does not simplify.


## Reading it backwards {#factoring}
<!-- locator: Idea 2 -->
<!-- concept: factoring -->
<!-- level: beginner -->

You know that $3 \times 5 = 15$. **Factoring** goes the other way: which numbers multiply to give 15?

With letters it is the same. $3x + 12$: what is in both parts? A 3! So $3x + 12 = 3(x + 4)$.

And $x^2 + 7x + 10$? Look for two numbers that *add* to 7 and *multiply* to 10. That is 2 and 5.

So $x^2 + 7x + 10 = (x + 2)(x + 5)$. Multiply it out to check.

<!-- level: intermediate -->

Work in this order:

1. **Common factor**: $6x^2 + 9x = 3x(2x + 3)$.
2. **Difference of squares**: $x^2 - 9 = (x + 3)(x - 3)$.
3. **Sum and product**: for $x^2 + bx + c$, find two numbers with sum $b$ and product $c$.

Signs in step 3: if $c$ is positive, both numbers have the sign of $b$. If $c$ is negative, their signs differ. So $x^2 - 2x - 15 = (x - 5)(x + 3)$.

Why factor? A product tells you at a glance where it is zero.

<!-- level: advanced -->

Whether something factors depends on which numbers are allowed. $x^2 - 2$ has no factors with whole numbers, but with real ones it is $(x + \sqrt{2})(x - \sqrt{2})$. And $x^2 + 1$ needs complex numbers.

The fundamental theorem of algebra says that with complex numbers every polynomial splits into linear factors. Finding them is another matter: for degree 5 and above there is no general formula with roots, as Abel and Ruffini showed.

A useful piece of mental arithmetic comes from the difference of squares: $47 \times 53 = (50 - 3)(50 + 3) = 2500 - 9 = 2491$.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elementary Algebra](https://textbooks.aimath.org/textbooks/approved-textbooks/yoshiwara-ea/) by Katherine Yoshiwara, an open textbook.
- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
