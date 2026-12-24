---
slug: counted-twice
title: Counted twice
objectives:
- Repair a count of groups that overlap
- Count what you do not want, when that is easier
concepts:
- overlapping-groups
- counting-the-opposite
exercises:
- key: overlapping-groups-recall-1
  concept: overlapping-groups
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do you subtract the overlap when you count two groups together?
  options:
  - text: Because it was counted twice
    correct: true
  - text: Because it belongs to neither group
    note: It belongs to both. That is what makes it an overlap.
  - text: Because only people in one group should count
    note: The people in both should still be counted, but only once.
  reference_answer: Everybody in the overlap is in both numbers. Taking the overlap off once leaves each of them
    counted once.
  difficulty: 1
- key: overlapping-groups-recall-2
  concept: overlapping-groups
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: 18 people speak French, 15 speak Spanish and 6 of them speak both. How many speak at least one of the
    two?
  answer: 27
  tolerance: 0
  unit: people
  reference_answer: $18 + 15 - 6 = 27$.
  difficulty: 1
- key: overlapping-groups-apply-1
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many whole numbers from 1 to 60 are divisible by 3 or by 4?
  answer: 30
  tolerance: 0
  reference_answer: 'By 3: 20. By 4: 15. By both, so by 12: 5. $20 + 15 - 5 = 30$.'
  difficulty: 2
- key: overlapping-groups-apply-2
  concept: overlapping-groups
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: All 40 guests drank tea or coffee. 28 drank tea and 22 drank coffee. How many drank both?
  answer: 10
  tolerance: 0
  unit: guests
  reference_answer: $28 + 22 = 50$, but there are only 40 guests. The 10 too many were counted twice.
  difficulty: 2
- key: counting-the-opposite-recall-1
  concept: counting-the-opposite
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the opposite of "at least one light is on"?
  options:
  - text: No light is on
    correct: true
  - text: Exactly one light is on
    note: One light is already "at least one".
  - text: At least one light is off
    note: 'Both can be true at once: one light on and another off.'
  reference_answer: '"At least one" fails only if there is none.'
  difficulty: 1
- key: counting-the-opposite-recall-2
  concept: counting-the-opposite
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A game has 1,000 possible boards. On 40 of them you have lost. On how many have you not lost?
  answer: 960
  tolerance: 0
  unit: boards
  reference_answer: $1{,}000 - 40 = 960$. Counting the 40 is easier than counting the 960.
  difficulty: 1
- key: counting-the-opposite-apply-1
  concept: counting-the-opposite
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A byte is a row of 8 bits, each 0 or 1. How many bytes contain at least one 1?
  answer: 255
  tolerance: 0
  unit: bytes
  reference_answer: There are $2^8 = 256$ bytes, and only 00000000 has no 1.
  difficulty: 2
- key: counting-the-opposite-apply-2
  concept: counting-the-opposite
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many codes of 3 digits contain at least one 7?
  answer: 271
  tolerance: 0
  unit: codes
  reference_answer: 'All codes: $10^3 = 1{,}000$. Codes without a 7: $9^3 = 729$. So $1{,}000 - 729 = 271$.'
  difficulty: 2
- key: counting-the-opposite-connect-1
  concept: counting-the-opposite
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: How many numbers from 1 to 100 are divisible by neither 2 nor 5?
  answer: 40
  tolerance: 0
  reference_answer: 'First the overlap: $50 + 20 - 10 = 60$ are divisible by 2 or by 5. Then the opposite: $100
    - 60 = 40$.'
  difficulty: 3
- key: overlapping-groups-do-1
  concept: overlapping-groups
  kind: check
  dimension: application
  format: blanks
  prompt: 45 people like tea, 35 like coffee, and 15 of them like both.
  text: |-
    If you add 45 and 35, the 15 are counted {{twice}}.
    At least one of the two: {{65}} people
    Tea but not coffee: {{30}} people
  decoys:
  - once
  - '80'
  - '50'
  - '95'
  reference_answer: $45 + 35 - 15 = 65$, and $45 - 15 = 30$.
  difficulty: 2
- key: overlapping-groups-do-2
  concept: overlapping-groups
  kind: check
  dimension: application
  format: fix
  prompt: How many numbers from 1 to 30 are divisible by 2 or by 3? Find the wrong line and fix it.
  lines:
  - 'Divisible by 2: 15 numbers'
  - 'Divisible by 3: 10 numbers'
  - 'Divisible by both: 2 + 3 = 5, so every fifth number, 6 numbers'
  - Take the last count away from the sum of the first two
  wrong: 2
  fix: 'Divisible by both: every sixth number, 5 numbers'
  decoys:
  - 'Divisible by both: every third number, 10 numbers'
  - 'Divisible by both: no number'
  reference_answer: A number divisible by 2 and by 3 is divisible by 6. So the result is $15 + 10 - 5 = 20$.
  difficulty: 2
- key: counting-the-opposite-do-1
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: sort
  prompt: What is the opposite of each statement? Sort the statements by their opposite.
  groups:
    The opposite is "no digit":
    - It has at least one digit
    - It has one digit or more
    The opposite is "at least one digit":
    - It has no digit
    - It has only characters that are not digits
    The opposite is something else:
    - It has exactly one digit
  reference_answer: The opposite of "exactly one" is "none, or two or more".
  difficulty: 2
- key: counting-the-opposite-do-2
  concept: counting-the-opposite
  kind: check
  dimension: application
  format: order
  prompt: How many codes of 4 letters contain at least one vowel? 5 of the 26 letters are vowels. Put the steps
    in order.
  items:
  - 'Say the opposite: no letter is a vowel'
  - 'Count all codes: 26 · 26 · 26 · 26 = 456,976'
  - 'Count the codes without a vowel: 21 · 21 · 21 · 21 = 194,481'
  - 'Take the second count away from the first: 262,495'
  reference_answer: Say the opposite first, because it decides what you count.
  difficulty: 2
- key: overlapping-groups-distinguish-1
  concept: overlapping-groups
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 100 people were asked. 70 have a cat, 50 have a dog, and 30 have both.
  text: |-
    At least one of the two: {{90}} people

    Exactly one of the two: {{60}} people

    Neither: {{10}} people
  decoys:
  - '120'
  - '20'
  - '40'
  replies:
  - piece: '120'
    gap: 1
    note: The 30 people with both are in the 70 and in the 50.
  - piece: '90'
    gap: 2
    note: This still includes the 30 people who have both.
  - piece: '40'
    gap: 3
    note: First count the people with at least one of the two. Who is left of the 100?
  reference_answer: '$70 + 50 - 30 = 90$. Without those who have both: $90 - 30 = 60$. And $100 - 90 = 10$ have
    neither.'
  difficulty: 3
- key: overlapping-groups-transfer-1
  concept: overlapping-groups
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A website had 900 different visitors on Monday and 800 on Tuesday. What can you say about the number of
    different visitors on both days together?
  options:
  - text: It is 1,700
    note: Somebody who came on both days would then be counted twice.
  - text: It lies between 900 and 1,700
    correct: true
  - text: It lies between 100 and 1,700
    note: On Monday alone there were already 900.
  reference_answer: If everybody from Tuesday had also come on Monday, it would be 900. If nobody came twice, it
    would be 1,700. To know more, you need the overlap.
  difficulty: 4
- key: counting-the-opposite-distinguish-1
  concept: counting-the-opposite
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which way is shorter?
  groups:
    Count directly:
    - Codes of 5 digits that have only even digits
    - Results of 6 tosses with no head
    Count the opposite:
    - Codes of 5 digits with at least one 0
    - Results of 6 tosses with at least one head
    - Groups of 4 people in which at least one is a doctor
  reference_answer: '"At least one" covers many cases, and its opposite only one. "Only" and "no" are already a
    single case.'
  difficulty: 3
- key: counting-the-opposite-transfer-1
  concept: counting-the-opposite
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A password has 3 characters, each a small letter (26) or a digit (10). The rules ask for at least one
    letter and at least one digit. How many passwords are allowed?
  answer: 28080
  tolerance: 0
  unit: passwords
  reference_answer: 'All: $36^3 = 46{,}656$. Not allowed are only letters, $26^3 = 17{,}576$, and only digits, $10^3
    = 1{,}000$. These two do not overlap, so take off both: $28{,}080$.'
  difficulty: 4
---

## Take off the overlap {#overlapping-groups}
<!-- locator: Idea 1 -->
<!-- concept: overlapping-groups -->
<!-- level: beginner -->

In a class, 50 people use a phone to study, and 30 use a laptop. How many people is that?

You might say 80. But 20 of them use both. They are in the first number *and* in the second, so they were counted twice. Take them off once: 50 + 30 − 20 = 60 people.

It is like laying two carpets that overlap. The floor that is covered is the area of both carpets, minus the piece where they lie double.

Why take the 20 off only once? Because they should still be counted, just not twice.

If the groups do not overlap, you take off 0, and it is the sum rule again.

<!-- level: intermediate -->

For two sets that overlap,

$$|A \cup B| = |A| + |B| - |A \cap B|$$

This is called **inclusion-exclusion**: count both, then take off the overlap once.

50 use a phone, 30 a laptop and 20 both: $50 + 30 - 20 = 60$ people.

How many numbers from 1 to 100 are divisible by 2 or by 5?

- by 2: $50$
- by 5: $20$
- by both, so by 10: $10$

That gives $50 + 20 - 10 = 60$.

The formula answers "at least one". If you want "exactly one", take the overlap off twice, because those people should not be counted at all: $50 + 30 - 2 \cdot 20 = 40$. Step through the parts.

<!-- level: advanced -->

With three sets, taking off the three overlaps goes too far. Whoever is in all three was counted 3 times and taken off 3 times, so is now missing. Add them back once:

$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$

With more sets it goes on in turns: plus, minus, plus, minus.

If you do not know the overlap, you still know limits. With 50 and 30 people, the union has at least 50 members (all laptop users also use a phone) and at most 80 (nobody uses both).

Large websites want to know how many *different* people visited over a week. The daily numbers cannot simply be added, because many come back. Storing every visitor would need much memory, so many systems use a method called HyperLogLog, which estimates the size of a union from small summaries.


## Count what you do not want {#counting-the-opposite}
<!-- locator: Idea 2 -->
<!-- concept: counting-the-opposite -->
<!-- level: beginner -->

You toss a coin 3 times. How many results have **at least one** head?

You could count the results with one head, with two and with three. But there is a shorter way. What is the opposite of "at least one head"? No head at all: tails, tails, tails. That is just one result.

In all there are 2 × 2 × 2 = 8 results. Take off the one you do not want: 8 − 1 = 7.

It is like asking who came to school today. If nearly everybody is there, you count the empty chairs.

Watch out for the opposite. The opposite of "at least one" is "none", and not "exactly one".

<!-- level: intermediate -->

The results you want and the results you do not want are two separate cases. Together they are everything. So

$$\text{wanted} = \text{all} - \text{unwanted}$$

Three tosses with at least one head: $2^3 - 1 = 7$.

A larger one: how many passwords of 4 characters, from 26 letters and 10 digits, contain **at least one digit**? Counted directly, that means one digit, two, three or four, and in different places. The opposite is simple: no digit, so only letters.

$$36^4 - 26^4 = 1{,}679{,}616 - 456{,}976 = 1{,}222{,}640$$

"At least one" is a sign that this may help. The difficult part is saying the opposite correctly. It has to hold *everything* else, and nothing more: the opposite of "at least one digit" is "no digit".

<!-- level: advanced -->

In sets, the unwanted results form the **complement** of $A$ in the universe $U$, and $|A| = |U| - |U \setminus A|$. Saying the opposite is the work that you know from [negating a statement](concept:negating-quantifiers): the opposite of "some character is a digit" is "every character is not a digit".

A common mistake is to build "at least one digit" directly. Choose a place for the digit (4 ways), a digit (10), and fill the other places freely ($36^3$). That gives 1,866,240, which is even more than all passwords. A password like 7a3b was counted twice, once for the 7 and once for the 3.

Often both ideas of this lesson work together. "At least one digit *and* at least one capital" has the opposite "no digit *or* no capital". These two groups overlap, so you need inclusion-exclusion for the part that you take off.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on counting.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: chapter 3, Counting.
