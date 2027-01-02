---
slug: switches-with-a-value
title: Switches with a value
objectives:
- Say how many cases a number of bits can name
- Read a small binary number and write one
- Tell a pattern that is a name from a pattern that is a number
concepts:
- codes-from-bits
- binary-place-value
exercises:
- key: codes-from-bits-do-1
  concept: codes-from-bits
  kind: check
  dimension: comprehension
  format: choice
  prompt: A second hut has three shutters. Each one is open or closed. How many different messages can this hut show?
  options:
  - text: '5'
    note: One more than four would count only one new picture. But the third shutter can be open together with each
      of the old pictures.
  - text: '6'
    note: This is 3 shutters times 2 states. But the shutters are seen together, so the states combine.
  - text: '8'
    correct: true
  reference_answer: The first two shutters show 4 pictures. Each of them can come with the third shutter closed or
    open, and that makes 4 + 4 = 8.
  difficulty: 1
- key: codes-from-bits-do-2
  concept: codes-from-bits
  kind: check
  dimension: application
  format: blanks
  prompt: A machine sells 5 kinds of ticket. Each kind gets its own pattern of bits, and all the patterns have the
    same length.
  text: 'The machine uses 3 bits, which have {{8}} patterns.


    After each kind of ticket has one, {{3}} patterns are left without a meaning.


    With one bit less, there would be only {{4}} patterns, which is too few.'
  decoys:
  - '6'
  - '5'
  - '2'
  replies:
  - piece: '6'
    gap: 1
    note: '6 is 3 times 2. But each new bit doubles the number of patterns: 2, then 4, and so on.'
  - piece: '5'
    gap: 2
    note: 5 patterns are in use. How many are not?
  - piece: '2'
    gap: 3
    note: 2 patterns is what a single bit has. Here, 2 bits are left.
  reference_answer: Find the smallest number of bits with at least as many patterns as there are cases. The patterns
    that are left over have no meaning.
  difficulty: 2
- key: codes-from-bits-do-3
  concept: codes-from-bits
  kind: check
  dimension: application
  format: sort
  prompt: Each set of cases gets patterns of bits, all of the same length. Sort the sets by the smallest number of
    bits that is enough.
  groups:
    1 bit:
    - 'A door: locked or not'
    2 bits:
    - 'A match: win, draw or loss'
    - The four seasons
    3 bits:
    - The days of the week
    - The six sides of a dice
  replies:
  - piece: 'A door: locked or not'
    note: One bit has two patterns. Is that enough for these cases?
  - piece: 'A match: win, draw or loss'
    note: There are three cases. One bit has 2 patterns, and two bits have 4.
  - piece: The four seasons
    note: Four cases. Two bits have exactly four patterns.
  - piece: The days of the week
    note: Seven cases are more than the 4 patterns of two bits.
  - piece: The six sides of a dice
    note: Six cases. Two bits have 4 patterns, and three bits have 8.
  reference_answer: Three cases need as many bits as four cases, and one pattern stays unused.
  difficulty: 2
- key: binary-place-value-do-1
  concept: binary-place-value
  kind: check
  dimension: comprehension
  format: choice
  prompt: The next night is milder. Only the switches 8 and 2 are on. How many kilowatts does the heater give?
  options:
  - text: '2'
    note: Two switches are on, but each of them adds the power of its own plate.
  - text: '10'
    correct: true
  - text: '82'
    note: The 8 and the 2 are the power of two plates. Add them up.
  reference_answer: 8 + 2 = 10. The switches 4 and 1 are off and add nothing.
  difficulty: 1
- key: binary-place-value-do-2
  concept: binary-place-value
  kind: check
  dimension: application
  format: blanks
  prompt: Write 21 as a binary number. The places are 16, 8, 4, 2 and 1. Go from the largest place to the smallest.
  text: '16 fits into 21, and {{5}} is left.


    8 is too much for that. The next place that fits is {{4}}.


    Now 1 is left, and it fills the last place.


    So 21 is written {{10101}}.'
  decoys:
  - '37'
  - '2'
  - '111'
  replies:
  - piece: '37'
    gap: 1
    note: 37 is 21 + 16. A place that is used is taken away from the number.
  - piece: '2'
    gap: 2
    note: 2 fits too, but going down from 8, another place comes first.
  - piece: '111'
    gap: 3
    note: This has the three ones, but the places in between are missing. 111 is 4 + 2 + 1 = 7.
  reference_answer: 21 = 16 + 4 + 1. The places 8 and 2 are not used and get a 0.
  difficulty: 2
- key: binary-place-value-do-3
  concept: binary-place-value
  kind: check
  dimension: application
  format: fix
  prompt: Somebody has written down how to turn a number into binary. For the number 9, the steps give 11, but 11
    in binary is 3. Find the wrong step and repair it.
  lines:
  - Start with the largest place that fits into the number.
  - Write 1 for it, and take it away from the number.
  - Go on to the next smaller place.
  - If it does not fit into the rest, write nothing.
  - If it fits, write 1 and take it away.
  - Repeat until you have done the place 1.
  fix: If it does not fit into the rest, write 0.
  decoys:
  - If it does not fit into the rest, write 1.
  - If it does not fit into the rest, stop.
  replies:
  - piece: If it does not fit into the rest, write 1.
    note: Then 9 becomes 1111, which is 15.
  - piece: If it does not fit into the rest, stop.
    note: For 9, the place 4 does not fit after the 8. You would stop there and write only 1.
  reference_answer: 9 is 8 + 1. The places 4 and 2 are not used, but each needs a 0. So 9 is 1001.
  difficulty: 3
  wrong: 3
- key: codes-from-bits-recall-1
  concept: codes-from-bits
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Something with exactly two states, such as a switch, can store one {{bit}}. A group of eight of them is called
    a {{byte}}.
  typed: true
  accept:
  - - Bit
    - binary digit
  - - Byte
    - octet
  reference_answer: A bit is a choice between two values. Eight bits make a byte.
  difficulty: 1
- key: codes-from-bits-apply-1
  concept: codes-from-bits
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A festival gives each visitor a wristband with a pattern of 7 bits. No two visitors may have the same pattern.
    How many visitors can come at most?
  answer: 128
  reference_answer: 'Seven twos multiplied together: 2 x 2 x 2 x 2 x 2 x 2 x 2 = 128.'
  difficulty: 2
  tolerance: 0
- key: codes-from-bits-apply-2
  concept: codes-from-bits
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A parcel firm marks each of its 20 depots with a pattern of bits, all of the same length. Next year it will
    have 30 depots. What is the shortest length that is enough for both years?
  options:
  - text: 4 bits
    note: 4 bits have 16 patterns. That is already too few for the 20 depots of today.
  - text: 5 bits
    correct: true
  - text: 6 bits
    note: 6 bits have 64 patterns. That is enough, but a shorter length would do.
  - text: 30 bits
    note: One bit for each depot would work. But 30 bits have more than a billion patterns, and only 30 are needed.
  reference_answer: 5 bits have 32 patterns, enough for 20 and for 30. If you plan for growth now, you do not have
    to print new marks next year.
  difficulty: 2
- key: codes-from-bits-distinguish-1
  concept: codes-from-bits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two machines hold the bits 110. In a greenhouse, the three bits say which of three windows are open, from
    left to right. In a lift, the three bits are a binary number and give the floor. For which machine is it true
    that 110 is twice as much as 011?
  options:
  - text: Only for the lift
    correct: true
  - text: Only for the greenhouse
    note: 110 means that the two left windows are open, and 011 the two right ones. Two open windows are not twice
      two open windows.
  - text: For both, since the bits are the same
    note: The bits are the same, but in the greenhouse they are not a number.
  reference_answer: In the lift, 110 is floor 6 and 011 is floor 3. In the greenhouse, a pattern is a list of answers,
    one for each window. The code decides what a pattern means.
  difficulty: 3
- key: codes-from-bits-transfer-1
  concept: codes-from-bits
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'Living cells store instructions in DNA, a long text with only four letters: A, C, G and T. The cell reads
    the text in words of three letters, such as CAT or GGA. How many different words of three letters are possible?'
  answer: 64
  reference_answer: 'The same doubling, with four in place of two: 4 choices for the first letter, 4 for the second
    and 4 for the third. 4 x 4 x 4 = 64. Each new letter multiplies the number of words by the number of signs.'
  difficulty: 4
  tolerance: 0
- key: weights-on-a-scale
  concept: binary-place-value
  kind: check
  dimension: comprehension
  format: choice
  prompt: A box holds four weights of 8, 4, 2 and 1 grams. A note says which of them lie on the scale, in this order,
    with 1 for "on the scale" and 0 for "in the box". Today it says 1110. How many grams lie on the scale?
  options:
  - text: '3'
    note: Three weights are on the scale, but each of them adds its own grams.
  - text: '14'
    correct: true
  - text: '1110'
    note: Each sign only says whether its weight is there. Add up the weights that are.
  reference_answer: 8 + 4 + 2 = 14. The weight of 1 gram is in the box and adds nothing.
  difficulty: 1
  case_of: binary-place-value-do-1
- key: write-twenty-six
  concept: binary-place-value
  kind: check
  dimension: application
  format: blanks
  prompt: Write 26 as a binary number. The places are 16, 8, 4, 2 and 1. Go from the largest place to the smallest.
  text: '16 fits into 26, and {{10}} is left.


    The next place that fits is {{8}}.


    Now 2 is left. The place 4 is too much for that, and the place 2 takes all of it.


    So 26 is written {{11010}}.'
  decoys:
  - '42'
  - '4'
  - '1101'
  replies:
  - piece: '42'
    gap: 1
    note: 42 is 26 + 16. A place that is used is taken away from the number.
  - piece: '4'
    gap: 2
    note: 4 fits too, but going down from 16, another place comes first.
  - piece: '1101'
    gap: 3
    note: The place 1 is missing at the end. 1101 is 8 + 4 + 1 = 13.
  reference_answer: 26 = 16 + 8 + 2. The places 4 and 1 are not used and get a 0.
  difficulty: 2
  case_of: binary-place-value-do-2
- key: binary-place-value-recall-1
  concept: binary-place-value
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What decides how much a 1 in a binary number is worth?
  options:
  - text: How many ones stand before it
    note: In 1101, the last 1 has two ones before it, and it is worth 1.
  - text: Its place in the number
    correct: true
  - text: How long the number is
    note: In 1 and in 1001, the last 1 is worth the same.
  reference_answer: From right to left, the places are worth 1, 2, 4, 8 and so on. A 1 adds the value of its place.
  difficulty: 1
- key: binary-place-value-apply-1
  concept: binary-place-value
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Type the two numbers. From right to left, the places of a binary number are worth 1, 2, 4, 8 and 16.
  text: The binary number 10011 is {{19}} in decimal. The decimal number 11 is {{1011}} in binary.
  typed: true
  accept:
  - - nineteen
  - - '01011'
    - '00001011'
  reference_answer: 10011 is 16 + 2 + 1 = 19. And 11 is 8 + 2 + 1, so the places are 1, 0, 1 and 1.
  difficulty: 2
- key: binary-place-value-apply-2
  concept: binary-place-value
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: 'A small bus has 16 seats. A colleague wants to store the number of taken seats, from 0 to 16, in 4 bits.
    The reason given: "Four bits have 16 patterns, so 16 fits." What do you answer?'
  options:
  - text: It fits, since 1111 is 16.
    note: 1111 is 8 + 4 + 2 + 1. Add it up.
  - text: Four bits only go up to 8.
    note: 8 is the value of the largest place. The other places add to it.
  - text: A full bus does not fit.
    correct: true
  - text: Zero does not fit.
    note: 0000 is a pattern like the others, and it means zero.
  reference_answer: 4 bits have 16 patterns, and they stand for 0 to 15. From 0 to 16 there are 17 numbers, so a fifth
    bit is needed.
  difficulty: 3
- key: binary-place-value-distinguish-1
  concept: binary-place-value
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A display shows the digits 101. Nothing tells you what kind of number it is. What can you say about its
    value?
  options:
  - text: It is 5, since there are only zeros and ones.
    note: A decimal number can also consist of zeros and ones. A staircase may have 101 steps.
  - text: It is 101, since that is what it says.
    note: That is only true if the digits are decimal. In binary, 101 is 4 + 1.
  - text: It is 5 in binary, and 101 in decimal.
    correct: true
  reference_answer: The same digits have two values, because the places are worth different amounts. You need to know
    which system is used.
  difficulty: 2
- key: binary-place-value-transfer-1
  concept: binary-place-value
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A stopwatch shows 2:05:10, that is hours, minutes and seconds. Each place is worth 60 times the place to
    its right. How many seconds is that?
  answer: 7510
  reference_answer: 'Add up the places, as in binary: 2 x 3600 + 5 x 60 + 10 = 7200 + 300 + 10 = 7510. Only the factor
    is different, 60 in place of 2.'
  difficulty: 3
  tolerance: 0
- key: binary-place-value-transfer-2
  concept: binary-place-value
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: In binary, the same sign is worth more or less depending on its place. Sort these systems.
  groups:
    The place changes the value:
    - The digits of a kilometre counter
    - Hours, minutes and seconds on a clock
    The place does not matter:
    - Tally marks on a wall
    - Coins in a purse
  replies:
  - piece: The digits of a kilometre counter
    note: A 3 at the left end stands for thousands of kilometres, and at the right end for three.
  - piece: Hours, minutes and seconds on a clock
    note: A 5 in the first place is five hours. What is it in the last place?
  - piece: Tally marks on a wall
    note: Each stroke counts one, wherever it stands.
  - piece: Coins in a purse
    note: If you shake the purse, the coins change places. Does the sum change?
  reference_answer: Ask what happens if two signs change places. If the value changes, the system uses places.
  difficulty: 3
- key: binary-place-value-connect-1
  concept: binary-place-value
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: 'A lamp receives messages of 8 bits. The first 2 bits name a colour program. The other 6 bits are a binary
    number for the brightness, with the places 32, 16, 8, 4, 2 and 1. This message arrives: 10 001100.'
  text: 'The first 2 bits can name {{4}} programs.


    The brightness in this message is {{12}}.


    The highest brightness that can be sent is {{63}}.'
  decoys:
  - '2'
  - '48'
  - '64'
  replies:
  - piece: '2'
    gap: 1
    note: Each of the two bits has two states, and the states combine.
  - piece: '48'
    gap: 2
    note: 48 is 32 + 16. In 001100, these two places hold a 0.
  - piece: '64'
    gap: 3
    note: 6 bits have 64 patterns, but one of them is needed for zero.
  reference_answer: One message uses both ideas. The first bits are names from a list, and the others are a number.
    The bits themselves do not show the difference.
  difficulty: 3
---

## Two shutters, four messages {#codes-from-bits}
<!-- locator: Idea 1 -->
<!-- concept: codes-from-bits -->
<!-- level: beginner -->

A mountain hut can be seen from the village below. It has two shutters. Each one is open or closed, and nothing in between.

The hut keeper and the village have agreed on a list:

- both closed: nobody is here
- only the left one open: there are free beds
- only the right one open: the hut is full
- both open: we need help

One shutter alone can say two things. Two shutters can say four.

A shutter works like a **bit**: something with exactly two states. We write the states as 0 and 1. The list is the **code**. A visitor who does not know the list sees only a shutter.

<!-- level: intermediate -->

Write 1 for an open shutter and 0 for a closed one. Two bits then have four patterns: 00, 01, 10 and 11.

A new bit doubles the number of patterns, because each old pattern can be followed by 0 or by 1.

| bits | patterns |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |

With *n* bits, there are $2^n$ patterns: *n* twos multiplied together.

You can also start from the other end. A washing machine has 6 programs, and each needs a pattern. 2 bits have only 4, which is too few. 3 bits have 8. So the machine needs 3 bits, and 2 patterns stay unused.

Eight bits together are called a **byte**.

<!-- level: advanced -->

**Unused patterns.** The washing machine with 6 programs leaves 110 and 111 without a meaning. If one of them arrives, something went wrong. A careful program reports it and does not guess.

**Equal length is a choice.** Morse code gives short signs to common letters. That saves time, but the reader has to know where one sign ends and the next begins.

**Where the picture breaks down:** a hut has two shutters, and you see both at once. A computer has billions of bits. A program has to know which bits belong together and which one comes first.

The idea returns in the pathway **Code**, where the same two states are used for letters, for logic and for memory.


## Four switches with a fixed value {#binary-place-value}
<!-- locator: Idea 2 -->
<!-- concept: binary-place-value -->
<!-- level: beginner -->

A greenhouse has a heater with four switches. Each switch turns on one heating plate. The plates have a fixed power: 8, 4, 2 and 1 kilowatts. A switch is on or off. You cannot turn a plate up a little.

A cold night needs 13 kilowatts. Start with the largest plate:

- 8 fits. 5 are left.
- 4 fits. 1 is left.
- 2 is too much.
- 1 fits. Nothing is left.

So the switches 8, 4 and 1 are on, and together they give 13.

Each switch is a bit. It adds a fixed value or nothing.

<!-- level: intermediate -->

Write the switches from the largest to the smallest, with 1 for on and 0 for off.

| place | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| bit | 1 | 1 | 0 | 1 |

So 13 in **binary** is 1101. To read it, add up the places that hold a 1: 8 + 4 + 1.

Our normal numbers work in the same way. 13 means one ten and three ones, and each place is worth *ten* times the place to its right. In binary, each place is worth *twice* the place to its right.

The 0 matters. It adds nothing, but it keeps the place. Without it, 1101 would become 111, and that is 7.

<!-- level: advanced -->

**More places.** After 8 comes 16, then 32. With 4 bits, the largest number is 15. With 8 bits, it is 255. With *n* bits, it is $2^n - 1$, because one of the patterns is needed for zero.

**One way only.** Each number has exactly one pattern. The reason is that all the smaller places together are 1 less than the next place: 4 + 2 + 1 = 7, and then comes 8.

**Where the picture breaks down:** a heater has no negative power and no half switch. For negative numbers and fractions, computers read the bits by other rules. And if a result needs a fifth switch, the machine may not have one.

The idea returns in the pathway **Computer Systems**, where numbers run out of bits.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [How Computers Work](/pathways/how-computers-work) goes on from here: it stores letters, builds gates and runs instructions, all from two states. [Computer Systems](/pathways/computer-systems) shows what happens when a number needs more bits than it has.

- [Number bases and unsigned integers](https://diveintosystems.org/book/C4-Binary/bases.html), from the free online textbook Dive into Systems.
