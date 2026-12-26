---
slug: back-to-the-side
title: Back to the side
objectives:
- Read and simplify square roots, and know which rules hold for them
- Add, subtract and multiply polynomials
concepts:
- radicals
- polynomial-operations
exercises:
- key: radicals-recall-1
  concept: radicals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the definition, and use it.
  typed: true
  accept:
  - - Square
    - second power
    - 2nd power
  - - '+9'
  text: The square root of $a$ is the number, never negative, whose {{square}} is $a$. So $\sqrt{81}$ is {{9}}.
  decoys:
  - double
  - '40.5'
  replies:
  - piece: double
    note: Half of 81 is $40.5$. But $40.5$ times itself is far more than 81.
  - piece: '40.5'
    note: That is half of 81. Which number times *itself* is 81?
  reference_answer: $9 \cdot 9 = 81$. The number $-9$ also has the square 81, but the root sign means the one that
    is not negative.
  difficulty: 1
- key: radicals-recall-2
  concept: radicals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Simplify $\sqrt{12}$. Take out the largest square number.
  typed: true
  text: $\sqrt{12} = \sqrt{4} \cdot \sqrt{3}$, and that is {{2}} times the square root of {{3}}.
  decoys:
  - '4'
  - '6'
  replies:
  - piece: '4'
    note: The 4 is still under a root. What is $\sqrt{4}$?
  - piece: '6'
    note: Half of 12 is 6, but a root does not halve.
  reference_answer: $\sqrt{4} = 2$, so $\sqrt{12} = 2\sqrt{3}$.
  difficulty: 1
- key: radicals-apply-1
  concept: radicals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A square field has an area of 200 square metres. How long is one side? Round to two decimals.
  answer: 14.14
  tolerance: 0.0051
  unit: metres
  reference_answer: The side is $\sqrt{200} = \sqrt{100 \cdot 2} = 10\sqrt{2} \approx 14.14$ metres.
  difficulty: 2
- key: polynomial-operations-recall-1
  concept: polynomial-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which terms may be joined?
  typed: true
  accept:
  - - Power
    - exponent
    - exponents
    - powers
    - degree
  - []
  text: You may join only terms with the same {{power}} of $x$. So $3x^2 + 2x + 4x^2$ is {{7}} $x^2$ plus $2x$.
  decoys:
  - coefficient
  - '9'
  replies:
  - piece: coefficient
    note: 'The coefficient is the number in front. It may differ: 3 and 4 are added.'
  - piece: '9'
    note: That adds the 2 as well. But $2x$ has another power than $x^2$.
  reference_answer: $3x^2$ and $4x^2$ make $7x^2$. The term $2x$ stays alone.
  difficulty: 1
- key: polynomial-operations-recall-2
  concept: polynomial-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Multiply $2x^2$ by $5x^3$.
  typed: true
  text: The result is {{10}} times $x$ to the power {{5}}.
  decoys:
  - '7'
  - '6'
  replies:
  - piece: '7'
    note: That is 2 plus 5. The numbers in front are multiplied.
  - piece: '6'
    note: 'That is 2 times 3. Count the factors $x$: two and three more.'
  reference_answer: $2 \cdot 5 = 10$, and $x^2 \cdot x^3 = x^{2+3} = x^5$.
  difficulty: 1
- key: polynomial-operations-apply-1
  concept: polynomial-operations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Simplify $(2x^2 + 3x + 5) - (x^2 - 4x + 2)$. Which number stands in front of $x$ in the result?
  answer: 7
  tolerance: 0
  reference_answer: 'Every sign in the second bracket changes: $3x - (-4x) = 3x + 4x = 7x$. The whole result is
    $x^2 + 7x + 3$.'
  difficulty: 2
- key: polynomial-operations-connect-1
  concept: polynomial-operations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: 'Multiply out like two polynomials, and simplify: $(\sqrt{7} + 2)(\sqrt{7} - 2)$. Which whole number is
    it?'
  answer: 3
  tolerance: 0
  reference_answer: 'Each term meets each term: $\sqrt{7} \cdot \sqrt{7} - 2\sqrt{7} + 2\sqrt{7} - 4$. The two middle
    terms cancel, and $7 - 4 = 3$.'
  difficulty: 3
- key: radicals-do-1
  concept: radicals
  kind: check
  dimension: application
  format: blanks
  prompt: Simplify $\sqrt{45}$.
  text: The largest square number that divides 45 is {{9}}, since $45 = 9 \cdot 5$. So $\sqrt{45}$ is {{3}} times
    $\sqrt{5}$.
  decoys:
  - '25'
  - '15'
  replies:
  - piece: '25'
    note: 25 is a square number, but it does not divide 45.
  - piece: '15'
    note: $45 = 3 \cdot 15$, but 15 is not a square number.
  reference_answer: $\sqrt{45} = \sqrt{9} \cdot \sqrt{5} = 3\sqrt{5} \approx 6.71$.
  difficulty: 2
- key: radicals-do-2
  concept: radicals
  kind: check
  dimension: application
  format: order
  prompt: 'Put the numbers in order, smallest first. No calculator is needed: compare the squares.'
  items:
  - $\sqrt{8}$
  - $3$
  - $\sqrt{10}$
  - $2\sqrt{3}$
  - $4$
  replies:
  - piece: $3$
    before: $\sqrt{8}$
    note: $3 = \sqrt{9}$, and 9 is more than 8.
  - piece: $\sqrt{10}$
    before: $3$
    note: $3 = \sqrt{9}$, and 9 is less than 10.
  - piece: $2\sqrt{3}$
    before: $\sqrt{10}$
    note: $2\sqrt{3} = \sqrt{4 \cdot 3} = \sqrt{12}$, and that is more than $\sqrt{10}$.
  - piece: $4$
    before: $2\sqrt{3}$
    note: $4 = \sqrt{16}$, and $2\sqrt{3} = \sqrt{12}$.
  reference_answer: The squares are 8, 9, 10, 12 and 16.
  difficulty: 2
- key: radicals-solve-3
  concept: radicals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One of these lines is wrong. Find it and fix it.
  wrong: 1
  fix: $\sqrt{36 + 64} = \sqrt{100} = 10$
  lines:
  - $\sqrt{4 \cdot 25} = 2 \cdot 5 = 10$
  - $\sqrt{36 + 64} = 6 + 8 = 14$
  - $3\sqrt{2} + 4\sqrt{2} = 7\sqrt{2}$
  - $\sqrt{18} = 3\sqrt{2}$
  decoys:
  - $\sqrt{36 + 64} = 6 \cdot 8 = 48$
  - $\sqrt{36 + 64} = 100$
  replies:
  - piece: $\sqrt{36 + 64} = 6 \cdot 8 = 48$
    note: That would be right for $\sqrt{36 \cdot 64}$. Here there is a plus.
  - piece: $\sqrt{36 + 64} = 100$
    note: 100 is the number under the root. The root still has to be taken.
  reference_answer: A root may be split over a product, but not over a sum. Add first, then take the root.
  difficulty: 2
- key: polynomial-operations-do-1
  concept: polynomial-operations
  kind: check
  dimension: application
  format: blanks
  prompt: Add $(4x^2 + x - 3) + (2x^2 - 6x + 8)$.
  text: The terms with $x^2$ make {{$6x^2$}}. The terms with $x$ make {{$-5x$}}. The numbers make {{$5$}}.
  decoys:
  - $7x$
  - $11$
  - $6x^4$
  replies:
  - piece: $7x$
    note: In the second bracket stands $-6x$. So it is $x - 6x$.
  - piece: $11$
    note: 'The 3 has a minus sign: $-3 + 8$.'
  - piece: $6x^4$
    note: Adding does not change the power. 4 squares and 2 squares are 6 squares.
  reference_answer: 'The result is $6x^2 - 5x + 5$. Test with $x = 1$: $2 + 4 = 6$, and $6 - 5 + 5 = 6$.'
  difficulty: 2
- key: polynomial-operations-do-2
  concept: polynomial-operations
  kind: check
  dimension: application
  format: fix
  prompt: Somebody works out $(5x^2 + 2x - 1) - (3x^2 - 4x + 6)$. Find the wrong line and fix it.
  wrong: 1
  fix: $= 5x^2 + 2x - 1 - 3x^2 + 4x - 6$
  lines:
  - $(5x^2 + 2x - 1) - (3x^2 - 4x + 6)$
  - $= 5x^2 + 2x - 1 - 3x^2 - 4x + 6$
  - Then join the terms with the same power.
  decoys:
  - $= 5x^2 + 2x - 1 - 3x^2 + 4x + 6$
  - $= 5x^2 + 2x - 1 + 3x^2 - 4x + 6$
  replies:
  - piece: $= 5x^2 + 2x - 1 - 3x^2 + 4x + 6$
    note: The first two signs are right now. The 6 is taken away as well.
  - piece: $= 5x^2 + 2x - 1 + 3x^2 - 4x + 6$
    note: That adds the second bracket. It has to be subtracted.
  reference_answer: The minus sign belongs to the whole bracket. The result is $2x^2 + 6x - 7$.
  difficulty: 2
- key: polynomial-operations-solve-3
  concept: polynomial-operations
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Multiply $(x + 3)(x^2 - 2x + 5)$. Put the lines in order.
  items:
  - $(x + 3)(x^2 - 2x + 5)$
  - $= x(x^2 - 2x + 5) + 3(x^2 - 2x + 5)$
  - $= x^3 - 2x^2 + 5x + 3x^2 - 6x + 15$
  - $= x^3 + x^2 - x + 15$
  replies:
  - piece: $= x^3 - 2x^2 + 5x + 3x^2 - 6x + 15$
    before: $= x(x^2 - 2x + 5) + 3(x^2 - 2x + 5)$
    note: These six terms come from the two brackets, so the brackets stand before them.
  - piece: $= x^3 + x^2 - x + 15$
    before: $= x^3 - 2x^2 + 5x + 3x^2 - 6x + 15$
    note: This is the tidy result. It comes last.
  reference_answer: Share out the first bracket, multiply each part, then join the terms with the same power.
  difficulty: 2
- key: radicals-distinguish-1
  concept: radicals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the rule hold for all positive numbers $a$ and $b$?
  groups:
    Always:
    - $\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}$
    - $\sqrt{4a} = 2\sqrt{a}$
    - $\sqrt{a^2} = a$
    Not always:
    - $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$
    - $\sqrt{4a} = 4\sqrt{a}$
    - $\sqrt{a} \cdot \sqrt{a} = a^2$
  replies:
  - piece: $\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}$
    note: A root may be split over a product.
  - piece: $\sqrt{4a} = 2\sqrt{a}$
    note: $\sqrt{4} = 2$ comes out of the product.
  - piece: $\sqrt{a^2} = a$
    note: For positive $a$ the root undoes the square.
  - piece: $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$
    note: 'Try $a = 9$ and $b = 16$: 5 on the left, 7 on the right.'
  - piece: $\sqrt{4a} = 4\sqrt{a}$
    note: 'Try $a = 1$: 2 on the left, 4 on the right.'
  - piece: $\sqrt{a} \cdot \sqrt{a} = a^2$
    note: 'Try $a = 9$: $3 \cdot 3 = 9$, and not 81.'
  reference_answer: A root and a product get along, a root and a sum do not. If in doubt, try two square numbers.
  difficulty: 3
- key: radicals-transfer-1
  concept: radicals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A square garden is made larger. It stays a square, and its area doubles. By which number is its side multiplied?
    Round to two decimals.
  answer: 1.41
  tolerance: 0.0051
  reference_answer: If the area is $2a$, the side is $\sqrt{2a} = \sqrt{2} \cdot \sqrt{a}$. So each side becomes
    $\sqrt{2} \approx 1.41$ times as long, and not twice as long. Twice the side would give 4 times the area.
  difficulty: 3
- key: polynomial-operations-distinguish-1
  concept: polynomial-operations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these are polynomials in $x$?
  groups:
    Polynomial:
    - $x^3 - 4$
    - $\frac{1}{2}x^2 + x$
    - $\sqrt{3} \cdot x$
    Not a polynomial:
    - $\frac{1}{x} + 2$
    - $\sqrt{x} + 1$
    - $2^x$
  replies:
  - piece: $x^3 - 4$
    note: Two terms with whole-number powers of $x$. The $x^2$ may be missing.
  - piece: $\frac{1}{2}x^2 + x$
    note: The coefficients may be fractions. The powers are whole numbers.
  - piece: $\sqrt{3} \cdot x$
    note: The root stands over the 3, and not over the $x$. So it is only a coefficient.
  - piece: $\frac{1}{x} + 2$
    note: Here $x$ stands at the bottom of a fraction.
  - piece: $\sqrt{x} + 1$
    note: Here $x$ stands under a root.
  - piece: $2^x$
    note: Here $x$ is the exponent. A polynomial has $x$ below and a fixed number above.
  reference_answer: 'Look only at what happens to $x$: it may be multiplied by itself and by numbers. The coefficients
    may be any numbers.'
  difficulty: 3
- key: polynomial-operations-transfer-1
  concept: polynomial-operations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A photo is $x$ cm wide and $x + 2$ cm high. A border of 1 cm runs all around it. The area of the border
    alone is a polynomial of the form $\square\, x + 8$. Which number belongs in the square?
  answer: 4
  tolerance: 0
  reference_answer: 'Photo and border together are $x + 2$ wide and $x + 4$ high: $(x + 2)(x + 4) = x^2 + 6x + 8$.
    Take away the photo, $x(x + 2) = x^2 + 2x$. The border is $4x + 8$.'
  difficulty: 3
---

## A room of 50 square metres {#radicals}
<!-- locator: Idea 1 -->
<!-- concept: radicals -->
<!-- level: beginner -->

A square room has an area of 49 square metres. Its side is 7 metres, because $7 \cdot 7 = 49$. Going from the area back to the side is called taking the **square root**: $\sqrt{49} = 7$.

The next room has 50 square metres. Its side is a little more than 7 metres. A calculator shows $7.07$.

There is also an exact way to write it. Since $50 = 25 \cdot 2$, and $\sqrt{25} = 5$:

$$\sqrt{50} = 5\sqrt{2}$$

That means 5 times $\sqrt{2}$. And $5 \cdot 1.414 = 7.07$, as expected.

<!-- level: intermediate -->

The **square root** $\sqrt{a}$ is the number, never negative, whose square is $a$. For negative $a$ no real number does this.

The root of a **product** may be split: $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$. To simplify a root, look for the largest square number inside:

$$\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$$

The root of a **sum** may not be split. $\sqrt{9 + 16} = \sqrt{25} = 5$, but $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.

Equal roots are joined like terms: $5\sqrt{2} + 3\sqrt{2} = 8\sqrt{2}$.

Squaring and taking the root are like locking and unlocking a door. The picture stops here: $(-7)^2$ is 49 too, but $\sqrt{49}$ brings back only 7.

<!-- level: advanced -->

The **cube root** goes from the volume of a cube back to its side: $\sqrt[3]{8} = 2$, because $2^3 = 8$. It also works below zero: $\sqrt[3]{-8} = -2$. Roots are powers with fractions: $\sqrt{a} = a^{1/2}$ and $\sqrt[3]{a} = a^{1/3}$.

As the root forgets the sign, $\sqrt{x^2}$ is $|x|$, and not always $x$.

How can you find $\sqrt{50}$ by hand? Guess 7. Then $50 \div 7 \approx 7.143$. The guess was too small and this number is too large, so take the middle: about $7.071$. Repeat, and the digits become exact very fast. This method is called Newton's method, but it is far older than Newton.


## Fold a box {#polynomial-operations}
<!-- locator: Idea 2 -->
<!-- concept: polynomial-operations -->
<!-- level: beginner -->

Take a sheet of 10 by 8 cm. Cut a square with side $x$ out of each corner, and fold up the edges. You get an open box.

Its floor is $10 - 2x$ long and $8 - 2x$ wide, since each side loses two corners. Its height is $x$. So the volume is

$$x(10 - 2x)(8 - 2x)$$

For $x = 1$ this is $1 \cdot 8 \cdot 6 = 48$ cubic centimetres.

Multiply everything out, and it becomes $4x^3 - 36x^2 + 80x$. For $x = 1$ this gives $4 - 36 + 80 = 48$. It is the same box in another form.

<!-- level: intermediate -->

A **polynomial** is a sum of terms, each a number times a whole-number power of $x$. So $x$ stands under no root and at the bottom of no fraction. The number in front is the **coefficient**.

**Add**: join terms with the same power. $(3x^2 + 5x) + (x^2 - 7x) = 4x^2 - 2x$

**Subtract**: every sign in the second bracket changes. $(3x^2 + 5x) - (x^2 - 7x) = 2x^2 + 12x$

**Multiply**: each term by each term, then join.

$$(x + 2)(x^2 - 3x + 4)$$

$$= x^3 - 3x^2 + 4x + 2x^2 - 6x + 8$$

$$= x^3 - x^2 - 2x + 8$$

It is like adding 342 and 25: ones to ones, tens to tens. The picture stops here: with polynomials, nothing is carried over to the next column.

<!-- level: advanced -->

The highest power is the **degree**. When you multiply, the degrees add up: 1 and 2 give 3 above.

To test a result, put in a number. $x = 1$ is quick, as it only adds the coefficients. But it cannot see a wrong power, so try $x = 2$ as well. One failure proves a mistake. One success proves nothing.

The box needs $0 < x < 4$, or there is no floor left. The polynomial itself does not know this.

A program stores $4x^3 - 36x^2 + 80x$ as a list of coefficients. It may work it out as $((4x - 36)x + 80)x$. That takes only three multiplications with $x$, and it is called Horner's method.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/section-square-and-nth-root-properties.html), open resources for algebra from Portland Community College: see the section on roots.
- [ORCCA, multiplying polynomials](https://spot.pcc.edu/math/orcca/ed2/html/section-multiplying-polynomials.html): more worked products, with drawings.
