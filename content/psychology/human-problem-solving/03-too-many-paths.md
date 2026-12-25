---
slug: too-many-paths
title: Too many paths
objectives:
- Work out how quickly the number of paths grows
- Use what you know to search only a small part
concepts:
- search-explosion
- selective-search
exercises:
- key: search-explosion-recall-1
  concept: search-explosion
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to the number of paths with each additional step?
  options:
  - text: It is multiplied
    correct: true
  - text: It grows by one
    note: That would need a step that goes with only one of the old paths. It goes with every one of them.
  - text: It stays the same
    note: It would, if there were only one choice at each step.
  reference_answer: This is why the numbers get out of hand after a few steps.
  difficulty: 1
- key: search-explosion-recall-2
  concept: search-explosion
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Four choices at each step, and five steps. How many paths are there?
  answer: 1024
  tolerance: 0
  reference_answer: 4 × 4 × 4 × 4 × 4.
  difficulty: 1
- key: search-explosion-apply-1
  concept: search-explosion
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A puzzle has 10 steps with 4 choices each. Which change helps most?
  options:
  - text: A rule that excludes 2 choices at each step
    correct: true
  - text: A computer that is 100 times faster
    note: About a million paths become the work of 10,000. The rule leaves only 1,024.
  - text: Somebody who tells you the first step
    note: This leaves 262,144 paths. The rule leaves only 1,024.
  reference_answer: Fewer choices at *each* step changes the number that is multiplied.
  difficulty: 2
- key: selective-search-recall-1
  concept: selective-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a heuristic useful?
  options:
  - text: It tells you what you can ignore
    correct: true
  - text: It guarantees the best answer
    note: It gives no guarantee. That is the price of leaving things out.
  - text: It looks at every case, but faster
    note: It does not look at every case. It saves time because it looks at few.
  reference_answer: Most of the space is never visited.
  difficulty: 1
- key: selective-search-recall-2
  concept: selective-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does no heuristic help?
  options:
  - text: When no state gives a clue about others
    correct: true
  - text: When the space is very large
    note: Large spaces are just where heuristics are needed.
  - text: When you know a lot about the task
    note: Knowledge is what heuristics are made of.
  reference_answer: A perfect lock gives no hint that you are close.
  difficulty: 1
- key: selective-search-apply-1
  concept: selective-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A selective search has found no solution. What do you know for certain?
  options:
  - text: That the places you looked at do not contain one
    correct: true
  - text: That there is no solution
    note: Only an exhaustive search could tell you that.
  - text: That your heuristic is wrong
    note: It may be a good rule that failed this once.
  reference_answer: You left something out on purpose, and the solution may be there.
  difficulty: 2
- key: selective-search-connect-1
  concept: selective-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program must check a setting that takes one of 256 values. A mistake would be dangerous. Selective or
    exhaustive?
  options:
  - text: Exhaustive, as the space is small
    correct: true
  - text: Selective, as people always search in that way
    note: People do so when they must. Here it is not needed.
  - text: Neither, as 256 cases are far too many
    note: For a program this is the work of a moment.
  reference_answer: Leave things out only when you cannot afford to look at them all.
  difficulty: 3
- key: search-explosion-do-1
  concept: search-explosion
  kind: check
  dimension: application
  format: choice
  prompt: A bicycle lock has 3 dials, each with the digits 0 to 9. That makes 1,000 codes. You add one more dial.
    How many codes are there now?
  options:
  - text: 10,000
    correct: true
  - text: 1,001
    note: That adds one code. The new dial has ten digits, and each goes with every old code.
  - text: 1,010
    note: That adds ten codes, one for each new digit. But a new digit goes with all 1,000 old codes, not with just
      one.
  - text: 2,000
    note: That would be right if the new dial had only two digits. It has ten, so you get the old 1,000 codes ten
      times.
  reference_answer: 'Each of the 1,000 old codes can be followed by any of ten digits: 1,000 × 10 = 10,000.'
  difficulty: 2
- key: search-explosion-do-2
  concept: search-explosion
  kind: check
  dimension: application
  format: blanks
  prompt: You change the PIN of your phone from 4 digits to 6. Suppose the phone never locks a thief out, and they
    try ten PINs a minute. Finish the table.
  text: |-
    How many PINs?
    4 digits:  10,000
    5 digits: 100,000
    6 digits: {{1,000,000}}

    How long to try them all?
    4 digits: about 17 hours
    5 digits: about 7 days
    6 digits: about {{69 days}}
  decoys:
  - 110,000
  - 200,000
  - 14 days
  replies:
  - piece: 110,000
    note: That adds 10,000 PINs. But the sixth digit can be any of ten, and each goes with all 100,000 PINs of 5
      digits.
  - piece: 200,000
    note: That doubles the PINs, as if the sixth digit could only be 0 or 1. It can be any of ten.
  - piece: 14 days
    note: That doubles the time. One more digit means ten times as many PINs, so it takes ten times as long.
  reference_answer: Each digit multiplies both the PINs and the time by ten. Two more digits make it a hundred times
    as long.
  difficulty: 2
- key: search-explosion-do-3
  concept: search-explosion
  kind: check
  dimension: application
  format: sort
  prompt: You must look at every case. Does one more of it *add* some cases, or *multiply* them?
  groups:
    Adds:
    - One more page in a book you read
    - One more name on a list you check
    Multiplies:
    - One more course, with 4 dishes to choose from, when you compare whole menus
    - One more move ahead, when you go through every line of a chess game
  replies:
  - piece: One more page in a book you read
    note: You read the new page once. The other pages do not have to be read again for it.
  - piece: One more name on a list you check
    note: That is one more check. The new name is not combined with the others.
  - piece: One more course, with 4 dishes to choose from, when you compare whole menus
    note: Every old menu can now end in 4 ways. So there are 4 times as many menus, not 4 more.
  - piece: One more move ahead, when you go through every line of a chess game
    note: Each line so far splits into one new line for every possible reply.
  reference_answer: Ask whether the new part can be combined with all the old cases. If it can, the number multiplies.
  difficulty: 2
- key: search-explosion-solve-3
  concept: search-explosion
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each step offers 3 choices, and there are 5 steps. The program should print 243, the number of paths.
    Find the line to fix.
  code: true
  lines:
  - choices = 3
  - paths = 1
  - 'for step in range(5):'
  - '    paths = paths + choices'
  - print(paths)
  wrong: 3
  fix: '    paths = paths * choices'
  decoys:
  - '    paths = choices'
  - '    paths = choices * 5'
  replies:
  - piece: '    paths = choices'
    note: This forgets the paths so far. It sets the number to 3 at every step and prints 3.
  - piece: '    paths = choices * 5'
    note: This prints 15, which is 3 choices for 5 separate steps. But the choices of each step combine with those
      of all the others.
  reference_answer: 'Every path splits into three at each step: 3, 9, 27, 81, 243.'
  difficulty: 2
- key: selective-search-do-1
  concept: selective-search
  kind: check
  dimension: application
  format: choice
  prompt: Your keys could be in 100 places at home. Nine times out of ten they are in one of 5 usual places. Which
    plan always finds them, with the fewest looks on average?
  options:
  - text: First the 5 usual places, then all the others
    correct: true
  - text: All 100 places, one room after the other
    note: This always finds them, but it ignores what you know. It takes about 50 looks on average. Starting with
      the usual places takes about 8.
  - text: Only the 5 usual places
    note: Few looks, but one time in ten the keys are somewhere else. Then this plan never finds them.
  - text: Places at random, so that none is favoured
    note: You want to favour some. Five places hold the keys nine times out of ten, and a random order wastes that
      clue.
  reference_answer: 'Most days you are done after a few looks. A guide like "try the usual places first" is called
    a **heuristic**: it usually helps, but it promises nothing.'
  difficulty: 2
- key: selective-search-do-2
  concept: selective-search
  kind: check
  dimension: application
  format: blanks
  prompt: On 10 mornings you look for your keys. There are 100 places, and you start with the 5 usual ones. The
    looks are averages. Finish the sum.
  text: |-
    9 mornings: a usual place
      9 × 3 looks = 27

    1 morning: somewhere else
      5 + 48 looks = 53

    All 10 mornings: {{80}} looks
    Per morning: {{8}} looks
  decoys:
  - '56'
  - '28'
  replies:
  - piece: '56'
    note: That is 3 + 53, so it counts one good morning. There are nine of them, with 27 looks together.
  - piece: '28'
    note: That is halfway between 3 and 53. But good mornings come nine times as often as the bad one, so they count
      for more.
  - piece: '80'
    gap: 2
    note: 80 is the total for all ten mornings. Share it out among them.
  reference_answer: Opening place after place without a clue is an **exhaustive** search. It takes about 50 looks
    a morning. The clue wins, even though it fails on one morning in ten.
  difficulty: 2
- key: selective-search-do-3
  concept: selective-search
  kind: check
  dimension: application
  format: sort
  prompt: Does the search use the clue in the story, or ignore it?
  groups:
    Uses the clue:
    - Only your laptop is offline, so you check the laptop first
    - A crossword word starts with Q, so you try words with QU
    Ignores the clue:
    - One lamp is out, and you check the wires of the whole house
    - A friend calls from a noisy station, and you ring every café in town
  replies:
  - piece: Only your laptop is offline, so you check the laptop first
    note: The clue is "only". The other devices work, so the fault is probably not in the network.
  - piece: A crossword word starts with Q, so you try words with QU
    note: The first letter is the clue. It rules out nearly all words at once.
  - piece: One lamp is out, and you check the wires of the whole house
    note: The other lamps work. That points to this lamp or its bulb, not to the whole house.
  - piece: A friend calls from a noisy station, and you ring every café in town
    note: The noise tells you where your friend is. The cafés are places the clue rules out.
  reference_answer: A clue in one place tells you something about others. Selective search looks where the clue
    points, and leaves out the rest.
  difficulty: 2
- key: selective-search-solve-3
  concept: selective-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: An error appeared today in a program with 200 files. Find the poor step in this plan, and fix it.
  lines:
  - Note when the error appeared for the first time.
  - 'List the files that were changed today: there are four.'
  - Read all 200 files, starting with the letter A.
  - If nothing is found there, search more widely.
  wrong: 2
  fix: Read the four changed files first.
  decoys:
  - Read the longest of the 200 files first.
  - Pick files at random until one looks wrong.
  replies:
  - piece: Read the longest of the 200 files first.
    note: 'Length tells you nothing about today. The date does: only four files were changed.'
  - piece: Pick files at random until one looks wrong.
    note: This ignores the list you have just made. The four changed files are the likely places.
  reference_answer: The date is a clue. It shrinks the space from 200 files to 4, and the last step covers the case
    that the clue misleads.
  difficulty: 2
- key: search-explosion-distinguish-1
  concept: search-explosion
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Somebody compares two tasks. Find the claim that does not follow, and fix it.
  lines:
  - 'Task A: 10,000 lockers, numbered in order.'
  - You must open number 7,215.
  - 'Task B: 200 keys that all look alike.'
  - A is harder to search, as it is bigger.
  wrong: 3
  fix: B leaves more search, as it has no clue.
  decoys:
  - A is harder, as its numbers are longer.
  - Both are easy, as both can be counted.
  replies:
  - piece: A is harder, as its numbers are longer.
    note: The numbers in order lead you straight to the locker.
  - piece: Both are easy, as both can be counted.
    note: B still means trying key after key.
  reference_answer: Size is not the same as difficulty. What counts is the search that is left after you have used
    what you know.
  difficulty: 3
- key: search-explosion-transfer-1
  concept: search-explosion
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A form has 8 yes or no questions, then 2 questions with 4 answers each. Every question gets one answer.
    In how many different ways can the form be filled in?
  answer: 4096
  tolerance: 0
  reference_answer: 'Each question multiplies: 2 to the power 8 is 256, and 256 × 4 × 4 = 4,096.'
  difficulty: 3
- key: selective-search-distinguish-1
  concept: selective-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: An old email with a ticket is somewhere in your mailbox, and you must find it. Find the step that could
    lose it for good, and fix it.
  lines:
  - Think of who sent the ticket.
  - Search the mail from that sender.
  - If it is not there, give up.
  - Once found, save the ticket.
  wrong: 2
  fix: If it is not there, search all other mail.
  decoys:
  - If it is not there, search that sender again.
  - If it is not there, search only this week.
  replies:
  - piece: If it is not there, search that sender again.
    note: The same small part gives the same result.
  - piece: If it is not there, search only this week.
    note: That is another narrow guess. An old email is likely to be missed.
  reference_answer: A heuristic may miss. Starting with the likely place and then searching the rest keeps the speed
    and stays sure to find it.
  difficulty: 3
- key: selective-search-transfer-1
  concept: selective-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You forgot a 3 digit code, from 000 to 999. You are sure that it reads the same from both ends, like 272.
    At most how many codes must you try?
  answer: 100
  tolerance: 0
  unit: codes
  reference_answer: 'The first and the middle digit are free, and the third copies the first: 10 × 10 = 100 instead
    of 1,000.'
  difficulty: 3
---

## One more dial {#search-explosion}
<!-- locator: Idea 1 -->
<!-- concept: search-explosion -->
<!-- level: beginner -->

Take the 1,000 old codes. Put a 0 after each one. That makes 1,000 new codes. Do the same with a 1, and so on up to 9.

You get ten lists of 1,000 codes. That is 10,000. The new dial did not *add* ten codes. It *multiplied* all of them by ten.

This is why "just try everything" sounds good and fails. Each new step multiplies the work.

Your lock is a harsh case: it never tells you that you are close. Many real problems do give hints. Now step through the dials and watch the time.

<!-- level: intermediate -->

Put a 0 after each of the 1,000 old codes. That makes 1,000 new ones. Do the same with a 1, and so on up to 9: ten lists of 1,000.

A choice that goes with every earlier choice *multiplies*. With $b$ choices at each step and $d$ steps, there are $b^d$ paths. The lock has $10^4 = 10{,}000$. The same happens in every [problem space](concept:problem-space).

Take the puzzle DONALD + GERALD = ROBERT, where each letter stands for a digit. If you know that D is 5, there are still 362,880 ways to fill in the rest. At ten a minute that is 25 days without sleep. Yet many people solve it in ten minutes.

How? A lock never tells you that you are close, but most puzzles do. That is where the picture of the lock stops, and where the next idea starts. First, step through the dials.

<!-- level: advanced -->

For a person, "large" begins early. A space with a few thousand states might as well be endless.

But size is not the same as difficulty. The Tower of Hanoi with four discs has only 81 arrangements, and adults still find it a real problem. And a huge space can be easy, if some clue tells you at once where to look. What makes a problem hard is the amount of search that is left *after* you have used what you know.

Faster machines help less than one would think. With ten choices at each step, a computer that is ten times faster looks just one step further ahead in the same time. This is the kind of growth that [Big O](concept:big-o) describes. Step through the dials to see it.


## Where not to look {#selective-search}
<!-- locator: Idea 2 -->
<!-- concept: selective-search -->
<!-- level: beginner -->

Most days you find the keys after two or three looks. The other 95 places stay closed.

A guide like "try the usual places first" is called a **heuristic**. Its strength lies in all the places where you do *not* look.

It can fail, for the keys might be in the fridge. Only an **exhaustive** search, which opens every place, is sure to find them. But mostly the short search works.

The picture has a limit. You know your own habits, but in a new problem you must first find a clue. And the clue must be good. Step through to see how good.

<!-- level: intermediate -->

Most days you stop after two or three looks. The other 95 places stay closed. The time is saved in all the places where you do *not* look.

"Try the usual places first" is a **heuristic**: a guide that usually helps, without a guarantee. Searching like this is **selective search**. The authors made it the centre of their theory: people solve problems by looking at a small, promising part of the [problem space](concept:problem-space).

The price is certainty. If you stop after the usual places, you have not shown that the keys are gone. Only an **exhaustive** search, which opens every place, could show that.

The picture stops here: you know your habits, but in a new problem you must first find a clue in the task itself. A perfect lock has none. And some clues are poor. How good must yours be?

<!-- level: advanced -->

Here "heuristic" means a guide for *search*. In the lesson on [judgement](concept:heuristics) it means a shortcut for *estimating*, such as "what comes to mind easily must be common". The two are related: both save effort and both can mislead.

The authors' first program for logic shows the effect. For its harder proofs it looked at trees of about 50 branches. Trying everything would have meant numbers with hundreds of digits.

The price is that a solution may be missed. An exhaustive search that finds nothing proves that there is nothing. A selective one proves only that you have not found it.

So the choice depends on the task. If a mistake is costly and the space is small, try everything. Tests with all inputs from 0 to 255 are a good example. In most other cases, the question is not whether to leave things out, but which.

A clue can also be worth nothing, or do harm. Step through to find where it turns.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Human problem solving: The state of the theory in 1970](https://doi.org/10.1037/h0030806), Simon and Newell (1971), on the size of problem spaces.
- [Computer Science as Empirical Inquiry: Symbols and Search](https://doi.org/10.1145/360018.360022), Newell and Simon's Turing lecture (1976), on search and how to limit it.
