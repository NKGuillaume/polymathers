---
slug: the-right-kind-of-number
title: The right kind of number
objectives:
- 'Say which family of numbers a job needs: natural, integer or rational'
- Tell a decimal that repeats from one that never does
concepts:
- number-families
- irrational-numbers
exercises:
- key: number-families-recall-1
  concept: number-families
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the definition.
  typed: true
  accept:
  - - Integers
    - integer
    - whole numbers
    - Whole numbers
  - []
  text: A rational number can be written as a fraction of two {{integers}}. The bottom number may not be {{0}}.
  decoys:
  - decimals
  - '1'
  replies:
  - piece: decimals
    note: A fraction of two decimals can be anything. The top and the bottom have to be integers.
  - piece: '1'
    note: The bottom may be 1. That is how an integer becomes a fraction.
  reference_answer: 'Rational comes from ratio: one integer divided by another, but never by 0.'
  difficulty: 1
- key: number-families-recall-2
  concept: number-families
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Name the smallest family that holds each number.
  typed: true
  accept:
  - - Integer
    - integers
    - whole number
  - - Rational
  text: $-7$ is not a natural number, but it is an {{integer}}. $\frac{2}{5}$ is not an integer, but it is a {{rational}}
    number.
  decoys:
  - natural
  - decimal
  replies:
  - piece: natural
    note: Natural numbers are 0, 1, 2 and so on. They do not go below zero.
  - piece: decimal
    note: That is a way to write a number, and not one of the families.
  reference_answer: Integers go below zero, and rational numbers add the fractions.
  difficulty: 1
- key: number-families-apply-1
  concept: number-families
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lift stops at every floor from $-2$ to 8. Floor 0 is one of them. At how many floors does it stop?
  answer: 11
  tolerance: 0
  unit: floors
  reference_answer: 'Two floors below zero, floor 0, and eight above: $2 + 1 + 8 = 11$. The 0 is easily forgotten.'
  difficulty: 2
- key: irrational-numbers-recall-1
  concept: irrational-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is true of the digits of an irrational number?
  options:
  - text: They never end, and no block repeats for ever
    correct: true
  - text: They never end, but one block repeats for ever
    note: That is a rational number, such as $\frac{1}{3} = 0.333\dots$
  - text: They end, but only after very many digits
    note: 'A decimal that ends is a fraction: $1.41 = \frac{141}{100}$.'
  reference_answer: Endless is not enough. $0.333\dots$ is endless too, and it is $\frac{1}{3}$.
  difficulty: 1
- key: irrational-numbers-recall-2
  concept: irrational-numbers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the two facts.
  typed: true
  accept:
  - - Repeats
    - repeat
    - recurs
    - repeats itself
    - repeats for ever
    - repeats forever
    - is repeating
  - - Real
  text: The decimal of a rational number either ends or {{repeats}}. Rational and irrational numbers together are
    the {{real}} numbers.
  decoys:
  - stops
  - natural
  replies:
  - piece: stops
    note: Stopping is the same as ending. What does $0.333\dots$ do?
  - piece: natural
    note: The natural numbers are only 0, 1, 2 and so on.
  reference_answer: $\frac{1}{4} = 0.25$ ends, and $\frac{1}{3} = 0.333\dots$ repeats. The real numbers fill the
    whole number line.
  difficulty: 1
- key: irrational-numbers-apply-1
  concept: irrational-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: $\frac{3}{11} = 0.272727\dots$ Which digit stands in place 20 after the point?
  answer: 7
  tolerance: 0
  reference_answer: The block 27 repeats. The 2 stands in places 1, 3, 5 and so on, and the 7 in places 2, 4, 6
    and so on. Place 20 is even, so it is a 7.
  difficulty: 2
- key: irrational-numbers-connect-1
  concept: irrational-numbers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: Work out each number if you can. Then put it where it belongs.
  groups:
    Integer:
    - $\sqrt{49}$
    - $-\frac{8}{2}$
    Rational, but no integer:
    - $0.666\dots$
    - $-1.5$
    Irrational:
    - $\sqrt{7}$
    - $\pi$
  replies:
  - piece: $\sqrt{49}$
    note: $7^2 = 49$, so this is just 7.
  - piece: $-\frac{8}{2}$
    note: This is $-4$. The fraction line does not decide, the value does.
  - piece: $0.666\dots$
    note: 'It repeats: this is $\frac{2}{3}$.'
  - piece: $-1.5$
    note: This is $-\frac{3}{2}$, a fraction between two integers.
  - piece: $\sqrt{7}$
    note: $2^2 = 4$ and $3^2 = 9$, so it is not whole. Then the root is irrational.
  - piece: $\pi$
    note: Its digits $3.14159\dots$ never repeat.
  reference_answer: 'First ask for the value. Then ask: is it whole? If not, does its decimal end or repeat?'
  difficulty: 3
- key: number-families-do-1
  concept: number-families
  kind: check
  dimension: application
  format: sort
  prompt: Put each number into the smallest family that holds it.
  groups:
    Natural number:
    - $12$
    - $\frac{10}{2}$
    Integer:
    - $-4$
    - $-\frac{6}{3}$
    Rational number:
    - $0.75$
    - $-\frac{1}{2}$
  replies:
  - piece: $12$
    note: You can count to 12.
  - piece: $\frac{10}{2}$
    note: This is 5, and 5 is a natural number.
  - piece: $-4$
    note: It lies below zero, and it is whole.
  - piece: $-\frac{6}{3}$
    note: 'This is $-2$: whole, but below zero.'
  - piece: $0.75$
    note: This is $\frac{3}{4}$, which is not whole.
  - piece: $-\frac{1}{2}$
    note: It lies between $-1$ and 0, so it is not whole.
  reference_answer: 'Work out the value first. Then ask: is it whole? Is it below zero?'
  difficulty: 2
- key: number-families-do-2
  concept: number-families
  kind: check
  dimension: application
  format: order
  prompt: Put the numbers in order, smallest first.
  items:
  - $-3$
  - $-2.5$
  - $-\frac{1}{2}$
  - $\frac{1}{3}$
  - $0.4$
  - $2$
  replies:
  - piece: $-2.5$
    before: $-3$
    note: On the number line $-3$ lies further to the left, so it is smaller.
  - piece: $-\frac{1}{2}$
    before: $-2.5$
    note: 'Below zero the order looks turned round: $-2.5$ is smaller than $-0.5$.'
  - piece: $0.4$
    before: $\frac{1}{3}$
    note: $\frac{1}{3} = 0.333\dots$, and that is less than $0.4$.
  reference_answer: As decimals they are $-3$, $-2.5$, $-0.5$, $0.333\dots$, $0.4$ and $2$.
  difficulty: 2
- key: number-families-solve-3
  concept: number-families
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One of these lines is wrong. Find it and fix it.
  wrong: 2
  fix: $2.5 = \frac{5}{2}$, so it is rational.
  lines:
  - $\frac{12}{4}$ is 3, so it is a natural number.
  - $-5 = \frac{-5}{1}$, so $-5$ is rational.
  - $2.5$ has a point, so it is not rational.
  - $0 = \frac{0}{1}$, so 0 is rational.
  decoys:
  - $2.5 = \frac{2}{5}$, so it is rational.
  - $2.5$ is close to 3, so it is an integer.
  replies:
  - piece: $2.5 = \frac{2}{5}$, so it is rational.
    note: It is rational, but $\frac{2}{5}$ is $0.4$.
  - piece: $2.5$ is close to 3, so it is an integer.
    note: Close is not equal. Rounding gives another number.
  reference_answer: A decimal that ends can always be written as a fraction of two integers.
  difficulty: 2
- key: irrational-numbers-do-1
  concept: irrational-numbers
  kind: check
  dimension: application
  format: sort
  prompt: Rational or irrational?
  groups:
    Rational:
    - $\sqrt{16}$
    - $0.121212\dots$
    - $1.41$
    Irrational:
    - $\sqrt{2}$
    - $\sqrt{10}$
    - $\pi$
  replies:
  - piece: $\sqrt{16}$
    note: This is 4, because $4^2 = 16$.
  - piece: $0.121212\dots$
    note: 'The block 12 repeats, so it is a fraction: $\frac{4}{33}$.'
  - piece: $1.41$
    note: It ends, so it is $\frac{141}{100}$. It is close to $\sqrt{2}$, but not equal to it.
  - piece: $\sqrt{2}$
    note: No fraction has the square 2.
  - piece: $\sqrt{10}$
    note: It lies between 3 and 4, so it is not whole. Then the root is irrational.
  - piece: $\pi$
    note: Its digits $3.14159\dots$ never repeat.
  reference_answer: A decimal that ends or repeats is rational. The root of a whole number is whole or irrational.
  difficulty: 2
- key: irrational-numbers-do-2
  concept: irrational-numbers
  kind: check
  dimension: application
  format: blanks
  prompt: What kind of number is $\sqrt{20}$?
  text: $4^2$ is {{16}} and $5^2$ is {{25}}, so $\sqrt{20}$ lies between 4 and 5. It is not whole, so it is {{irrational}}.
  decoys:
  - '8'
  - '10'
  - rational
  replies:
  - piece: '8'
    note: $4^2$ means 4 times 4, and not 4 times 2.
  - piece: '10'
    note: $5^2$ means 5 times 5, and not 5 times 2.
  - piece: rational
    note: The root of a whole number is whole or irrational. This one is not whole.
  reference_answer: $\sqrt{20} \approx 4.472$. The calculator shows only the start of it.
  difficulty: 2
- key: irrational-numbers-solve-3
  concept: irrational-numbers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong conclusion and fix it.
  wrong: 2
  fix: But they repeat, so $0.333\dots$ is rational.
  lines:
  - $\frac{1}{3} = 0.333\dots$
  - The digits never end.
  - So $0.333\dots$ is irrational.
  decoys:
  - So $0.333\dots$ is not a real number.
  - So $0.333\dots$ is the same as $0.33$.
  replies:
  - piece: So $0.333\dots$ is not a real number.
    note: It is a point on the number line, so it is real.
  - piece: So $0.333\dots$ is the same as $0.33$.
    note: $0.33$ is a little smaller. Cutting off changes the number.
  reference_answer: Irrational means endless **and** without a repeating block. $0.333\dots$ is the fraction $\frac{1}{3}$.
  difficulty: 2
- key: number-families-distinguish-1
  concept: number-families
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A program has to store these values. Are integers enough, or does it need fractions?
  groups:
    Integers are enough:
    - The number of unread messages
    - The floor of a lift in a house with two cellars
    - How many players more or fewer than yesterday
    Needs fractions:
    - The average number of goals in a match
    - The width of a door in metres
    - Half of an odd number
  replies:
  - piece: The number of unread messages
    note: You count messages, so it is a natural number, and those are integers.
  - piece: The floor of a lift in a house with two cellars
    note: The floors are whole numbers, some below zero.
  - piece: How many players more or fewer than yesterday
    note: The difference may be negative, but it is whole.
  - piece: The average number of goals in a match
    note: 7 goals in 4 matches make $1.75$ on average.
  - piece: The width of a door in metres
    note: A door may be $0.9$ metres wide.
  - piece: Half of an odd number
    note: Half of 7 is $3.5$. An odd number never halves to a whole one.
  reference_answer: Ask what the value can be, and not how large it is. Counts and differences of counts stay whole.
    Averages, measured lengths and shares do not.
  difficulty: 3
- key: number-families-transfer-1
  concept: number-families
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A program stores each date as the number of days since January 1, 2000. That day itself is 0. What is
    the smallest family of numbers that also works for dates before 2000?
  options:
  - text: The integers
    correct: true
  - text: The natural numbers
    note: December 31, 1999 is one day *before* day 0. It needs the number $-1$.
  - text: The rational numbers
    note: They would work, but no date needs a fraction of a day. A smaller family is enough.
  - text: The irrational numbers
    note: Days are counted, so the numbers are whole. No irrational number is whole.
  reference_answer: Days before the start get negative numbers, and all of them are whole.
  difficulty: 3
- key: irrational-numbers-distinguish-1
  concept: irrational-numbers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it exactly $\sqrt{2}$, or only close to it?
  groups:
    Exactly the square root of 2:
    - From corner to corner in a square with side 1
    - The positive number whose square is 2
    Only close to it:
    - $1.41421356$
    - $\frac{7}{5}$
    - What a calculator shows for $\sqrt{2}$
  replies:
  - piece: From corner to corner in a square with side 1
    note: This length is $\sqrt{2}$ itself, not a rounded value.
  - piece: The positive number whose square is 2
    note: This is what the sign $\sqrt{2}$ means.
  - piece: $1.41421356$
    note: It ends, so it is rational. Its square is not quite 2.
  - piece: $\frac{7}{5}$
    note: $\frac{7}{5} = 1.4$, and $1.4^2 = 1.96$.
  - piece: What a calculator shows for $\sqrt{2}$
    note: The display has only a few digits. The rest is cut off.
  reference_answer: No decimal that ends can be $\sqrt{2}$. The sign $\sqrt{2}$ is the exact name of the number.
  difficulty: 3
- key: irrational-numbers-transfer-1
  concept: irrational-numbers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A program tries one fraction after another: $\frac{1}{1}$, $\frac{3}{2}$, $\frac{7}{5}$, and so on through
    all fractions. It stops when the square of a fraction is **exactly** 2. It calculates without rounding. What
    happens?'
  options:
  - text: It never stops, though some fractions come very close
    correct: true
  - text: It stops after a very long time
    note: It would have to find a fraction that equals $\sqrt{2}$. There is none.
  - text: It stops at $\frac{141421356}{100000000}$
    note: That is $1.41421356$. Its square is close to 2, but not equal to it.
  - text: It stops at once, for $\frac{7}{5}$
    note: $\left(\frac{7}{5}\right)^2 = \frac{49}{25} = 1.96$.
  reference_answer: $\sqrt{2}$ is irrational, so no fraction has the square 2. More time does not help.
  difficulty: 3
---

## Floors below zero {#number-families}
<!-- locator: Idea 1 -->
<!-- concept: number-families -->
<!-- level: beginner -->

A lift goes from floor $-2$ up to floor 8. To count people, the numbers 0, 1, 2, 3 and so on are enough. For the lift they are not: two of its floors lie below zero.

Now two friends share 5 pancakes. Each gets $2.5$. No whole number says that.

So the numbers grew with the jobs:

- **Natural numbers** count: 0, 1, 2, 3
- **Integers** also go below zero: $-2$, $-1$, 0, 1, 2
- **Rational numbers** also give shares: $2.5$ or $\frac{1}{2}$

<!-- level: intermediate -->

A **rational number** can be written as a fraction of two integers, where the bottom one is not 0.

So $2.5 = \frac{5}{2}$ is rational. So is $-2 = \frac{-2}{1}$. Every integer is also a rational number, and every natural number is also an integer.

Which is the smallest family that holds $\frac{-12}{4}$? Work it out first: it is $-3$. That lies below zero, so it is not a natural number. But it is an integer. Its value decides, and not the way it is written.

Think of a town in a region in a country. Whoever lives in the town also lives in the country. The picture stops here: a country has a border, but no family of numbers has a last number.

<!-- level: advanced -->

Integers have neighbours: after 3 comes 4. Rational numbers have none. Between $\frac{1}{3}$ and $\frac{1}{2}$ lies $\frac{5}{12}$, and between any two of them there is always another one.

Programs have families too. An `int` holds integers, and a `float` holds numbers with a point. Use `int` for counting. A `float` stores only fractions whose bottom number is a power of 2, so $\frac{1}{10}$ is stored as a close neighbour. That is why `0.1 + 0.2` shows `0.30000000000000004` in Python.

Some books start the natural numbers at 1. Ours start at 0, as most programmers count.


## The digits that never settle {#irrational-numbers}
<!-- locator: Idea 2 -->
<!-- concept: irrational-numbers -->
<!-- level: beginner -->

Three friends split a bill of 10 euros. Each pays $3.333\dots$ The digits never end, but you always know the next one: 3.

Now measure a square tile with sides of 1. From corner to corner it is $1.41421356\dots$ These digits never end either. But here no block of digits begins to repeat for ever.

This number is $\sqrt{2}$, the positive number whose square is 2. No fraction gives it exactly. Such a number is called **irrational**: it is not a ratio of two integers.

<!-- level: intermediate -->

An **irrational number** is a number on the number line that no fraction of two integers can give. Its decimal never ends and never repeats.

The decimal of a rational number always does one of the two: $\frac{1}{4} = 0.25$ ends, and $\frac{3}{11} = 0.272727\dots$ repeats.

Is $\sqrt{9}$ irrational? No, it is 3. And $\sqrt{10}$? Since $3^2 = 9$ and $4^2 = 16$, it lies between 3 and 4. The root of a whole number is either whole or irrational, so $\sqrt{10}$ is irrational. So is $\pi$.

A song that ends or repeats its chorus for ever is rational. An irrational song never finds a chorus. The picture stops here: listening never proves it, since a chorus could still come.

Rational and irrational numbers together are the **real numbers**.

<!-- level: advanced -->

Why must a fraction repeat? Divide 1 by 7. At each step the remainder is one of 0 to 6. After at most seven steps an old remainder comes back, and then the digits repeat: $\frac{1}{7} = 0.142857\,142857\dots$

That $\sqrt{2}$ is irrational takes a [proof by contradiction](concept:proof-by-contradiction).

A pattern alone is not enough. $0.101001000100001\dots$ has one, with one more zero each time. But no fixed block repeats, so it is irrational.

And $0.999\dots$ is exactly 1: three times $\frac{1}{3} = 0.333\dots$

A computer stores only finitely many digits, so every `float` is rational. In Python, `math.sqrt(2) ** 2` shows `2.0000000000000004`.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/section-set-notation-and-types-of-numbers.html), open resources for algebra from Portland Community College: see the section on types of numbers.
- [How to Prove It](/pathways/how-to-prove-it), our pathway on proofs: the lesson on basic proofs shows why no fraction has the square 2.
