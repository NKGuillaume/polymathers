---
slug: two-signs-are-enough
title: Two signs are enough
objectives:
- Work out how many bits a code needs
- Read and write numbers in binary
concepts:
- codes-from-bits
- binary-place-value
exercises:
- key: codes-from-bits-recall-1
  concept: codes-from-bits
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many different patterns can you make with 4 bits?
  answer: 16
  tolerance: 0
  reference_answer: 'Each bit doubles the number: 2, 4, 8, 16.'
  difficulty: 1
- key: codes-from-bits-recall-2
  concept: codes-from-bits
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the pattern 101 mean?
  options:
  - text: Nothing, until a code is agreed
    correct: true
  - text: The number five, in every situation
    note: It is five if the code is binary numbers. Other codes give it other meanings.
  - text: On, off, on, for a row of three lamps
    note: It could mean this, but only if people have agreed on it.
  reference_answer: A pattern gets its meaning from the code.
  difficulty: 1
- key: codes-from-bits-apply-1
  concept: codes-from-bits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A library wants to label 100 shelves with patterns of equal length. What is the smallest number of bits
    that is enough?
  answer: 7
  tolerance: 0
  unit: bits
  reference_answer: 6 bits give 64 patterns, which is too few. 7 bits give 128.
  difficulty: 2
- key: binary-place-value-recall-1
  concept: binary-place-value
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: What is the binary number 10110 in decimal?
  answer: 22
  tolerance: 0
  reference_answer: $16 + 4 + 2 = 22$.
  difficulty: 1
- key: binary-place-value-recall-2
  concept: binary-place-value
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the largest number you can write with 5 bits?
  options:
  - text: '31'
    correct: true
  - text: '32'
    note: There are 32 patterns, but the first of them is 0.
  - text: '16'
    note: This is the value of the highest place alone. The other places add to it.
  reference_answer: $16 + 8 + 4 + 2 + 1 = 31$, which is $2^5 - 1$.
  difficulty: 1
- key: binary-place-value-apply-1
  concept: binary-place-value
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You write an extra 0 at the right end of a binary number, so that 101 becomes 1010. What happens to its
    value?
  options:
  - text: It is doubled
    correct: true
  - text: It is multiplied by ten
    note: That is what happens in decimal, where each place is worth ten times more.
  - text: It stays the same
    note: A 0 at the left end changes nothing. At the right end it moves all the others up.
  reference_answer: 'Each 1 moves to a place worth twice as much: 5 becomes 10.'
  difficulty: 2
- key: binary-place-value-connect-1
  concept: binary-place-value
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A sensor sends the pattern 0110. One table says that the four bits are a binary number. Another says that
    each bit is one door, and 1 means open. What does the message say?
  options:
  - text: Either 6 or two open doors
    correct: true
  - text: Certainly 6, as bits are always numbers
    note: Bits are numbers only if the code says so.
  - text: Certainly two open doors, as it starts with 0
    note: A binary number may start with 0 too, when the length is fixed.
  reference_answer: Binary numbers are one code among many. The receiver has to know which table is in use.
  difficulty: 3
- key: codes-from-bits-do-1
  concept: codes-from-bits
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the numbers.
  text: 1 bit gives 2 patterns, 3 bits give {{8}} patterns, and 6 bits give {{64}}. One more bit always {{doubles}}
    the number.
  decoys:
  - '6'
  - '12'
  - adds two to
  reference_answer: Every old pattern can now end in 0 or in 1.
  difficulty: 2
- key: codes-from-bits-do-2
  concept: codes-from-bits
  kind: check
  dimension: application
  format: sort
  prompt: You want patterns of equal length. How many bits do you need at least to tell these apart?
  groups:
    2 bits:
    - The four seasons
    - Three sizes of a shirt
    3 bits:
    - The seven days of the week
    - Eight directions of the wind
    4 bits:
    - The twelve months
    - The ten decimal digits
  reference_answer: 2 bits give 4 patterns, 3 bits give 8, and 4 bits give 16.
  difficulty: 2
- key: codes-from-bits-solve-3
  concept: codes-from-bits
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a code. Find the wrong line and fix it.
  lines:
  - There are 40 countries to tell apart.
  - Each country gets its own pattern, and all patterns have the same length.
  - We use 5 bits, which give enough patterns.
  - The sender and the receiver use the same table.
  wrong: 2
  fix: We use 6 bits, which give enough patterns.
  decoys:
  - We use 4 bits, which give enough patterns.
  - We use 3 bits, which give enough patterns.
  reference_answer: 5 bits give only 32 patterns. 6 bits give 64.
  difficulty: 2
- key: binary-place-value-do-1
  concept: binary-place-value
  kind: check
  dimension: application
  format: order
  prompt: These numbers are in binary. Order them from the smallest to the largest.
  items:
  - '111'
  - '1001'
  - '1100'
  - '10000'
  reference_answer: They are 7, 9, 12 and 16.
  difficulty: 2
- key: binary-place-value-do-2
  concept: binary-place-value
  kind: check
  dimension: application
  format: blanks
  prompt: Write 45 in binary. The places are worth 32, 16, 8, 4, 2 and 1.
  text: Take 32 away from 45, and {{13}} is left. 16 does not fit. Take 8 away, and {{5}} is left, which is 4 plus
    1. So 45 is {{101101}} in binary.
  decoys:
  - '110101'
  - '101011'
  - '3'
  reference_answer: $32 + 8 + 4 + 1 = 45$. The places 16 and 2 get a 0.
  difficulty: 2
- key: binary-place-value-solve-3
  concept: binary-place-value
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A table of binary numbers and their values. Find the wrong line and fix it.
  lines:
  - 0110 is 6
  - 1001 is 9
  - 1011 is 13
  - 1110 is 14
  wrong: 2
  fix: 1011 is 11
  decoys:
  - 1011 is 12
  - 1011 is 10
  reference_answer: $8 + 2 + 1 = 11$. The number 13 is 1101.
  difficulty: 2
---

## The lid of a coffee cup {#codes-from-bits}
<!-- locator: Idea 1 -->
<!-- concept: codes-from-bits -->
<!-- level: beginner -->

A paper cup has a lid with small bubbles. The barista presses the first bubble for "milk" and the second for "sugar".

Two bubbles, each pressed or not, give four messages: nothing, milk, sugar, or both.

Add a third bubble for "decaf". Each of the four patterns can now come with the third bubble up or down. That makes eight.

Each bubble answers one yes-or-no question. Such an answer is called a **bit**. It is the smallest piece of information.

The lid only helps if you know what each bubble means. That agreement is the **code**.

<!-- level: intermediate -->

A **bit** (short for binary digit) has one of two values, written 0 and 1.

Each further bit doubles the number of patterns, so $n$ bits give $2^n$ patterns. A group of 8 bits is a **byte**, with $2^8 = 256$ patterns.

To tell $N$ things apart with patterns of equal length, take the smallest $n$ with $2^n \ge N$. For the 26 letters, 4 bits are too few (16 patterns), and 5 bits are enough (32 patterns).

A **code** says which pattern stands for what. The pattern alone has no meaning. The same byte can be a number, a letter or the colour of a dot, depending on the code in use.

<!-- level: advanced -->

Patterns of equal length are simple to split up, but they can waste space. A **variable-length** code gives short patterns to common things. The reader then needs a way to see where each pattern ends. Morse code does this with pauses, so it is not truly a code of two signs: the gaps carry information too.

How much information is in a message is a deeper question. In 1948 Claude Shannon measured it by how surprising the message is. An answer that you could guess anyway carries less than one bit, although it may take a whole bit to store. In the same paper Shannon credits the word "bit" to John Tukey.


## Four weights on a scale {#binary-place-value}
<!-- locator: Idea 2 -->
<!-- concept: binary-place-value -->
<!-- level: beginner -->

You have a balance and four weights: 8, 4, 2 and 1 kilos. There is only one of each.

A bag weighs 13 kilos. Which weights do you need? 8 and 4 and 1.

Write 1 for each weight you use, and 0 for each one you leave out, from the largest to the smallest:

- 8: yes, 1
- 4: yes, 1
- 2: no, 0
- 1: yes, 1

So 13 is written **1101**. That is binary. With these four weights you can make every number from 0 to 15, and each in one way only.

<!-- level: intermediate -->

In decimal the places are worth 1, 10, 100. In **binary** they are worth 1, 2, 4, 8, 16 and so on, from right to left.

- To read binary, add the places that hold a 1: $10110_2 = 16 + 4 + 2 = 22$.
- To write binary, take away the largest place value that fits, and repeat with the rest.

With $n$ bits you can write the numbers from 0 to $2^n - 1$.

Long rows of bits are hard to read, so people group them in fours. Each group is one digit in **hexadecimal**, base 16: the digits 0 to 9, then A to F for 10 to 15. So 1010 1111 is written AF.

<!-- level: advanced -->

Nothing in arithmetic prefers ten. We most likely use it because of our fingers. Computers use two because two states are easy to keep apart: a slightly weak signal still counts clearly as "on". With ten voltage levels, a little noise would turn a 7 into an 8. It is an engineering choice and not a law. A computer called Setun, built in Moscow in the late 1950s, worked with three states.

Hexadecimal is only a way of writing. The machine holds the same bits whether we print 175, AF or 10101111. Real hardware also has a fixed number of places. How to store negative numbers, and what to do when a result does not fit, need further agreements.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapters 2, 3 and 9 to 12, on codes, binary codes, number systems and bytes.
- [Dive into Systems: number bases](https://diveintosystems.org/book/C4-Binary/bases.html), a free online textbook.
