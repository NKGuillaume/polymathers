---
slug: a-sum-in-code
title: A sum in code
objectives:
- Start where a problem leaves the fewest choices
- Handle a guess so that you can take it back
concepts:
- most-constrained-first
- progressive-deepening
exercises:
- key: most-constrained-first-recall-1
  concept: most-constrained-first
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which part of a problem should you work on first, by this rule?
  options:
  - text: The one with the fewest choices left
    correct: true
  - text: The one that comes first on the page
    note: Reading order has nothing to do with it.
  - text: The one with the most choices, to get it over with
    note: There you would have to guess the most.
  reference_answer: What is nearly certain costs no search, and it limits the rest.
  difficulty: 1
- key: most-constrained-first-recall-2
  concept: most-constrained-first
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does this rule also spare your memory?
  options:
  - text: Certain results need not be undone
    correct: true
  - text: It uses only small digits
    note: The size of the digits does not matter.
  - text: You can forget the rules of the puzzle
    note: You need them at each step.
  reference_answer: Only guesses have to be remembered as guesses.
  difficulty: 1
- key: most-constrained-first-apply-1
  concept: most-constrained-first
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In the sum SEE + SEE = BEAR, each letter stands for one digit. Which letter do you know at once?
  options:
  - text: B is 1
    correct: true
  - text: E is 0
    note: Then R would be 0 as well, and two letters may not share a digit.
  - text: R is 9
    note: R is the last digit of E + E, so it is even.
  reference_answer: Two three-digit numbers add up to less than 2,000. (The whole solution is 877 + 877 = 1754.)
  difficulty: 2
- key: progressive-deepening-recall-1
  concept: progressive-deepening
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you go back to when a guess leads to a contradiction?
  options:
  - text: To the guess, and undo what followed from it
    correct: true
  - text: To the very beginning of the problem
    note: Facts found before the guess are still true.
  - text: To the last thing you wrote, and keep the guess
    note: The guess is what has to go.
  reference_answer: What was certain before the guess stays.
  difficulty: 1
- key: progressive-deepening-recall-2
  concept: progressive-deepening
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens in progressive deepening?
  options:
  - text: One line is followed, then you return to the base
    correct: true
  - text: All moves are examined one step deep, then two
    note: That is breadth-first search. People do not have the memory for it.
  - text: Each line is followed to the end of the game
    note: The lines are short, a few moves ahead.
  reference_answer: The position in front of you serves as external memory.
  difficulty: 1
- key: progressive-deepening-apply-1
  concept: progressive-deepening
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In EGG + EGG = CAKE, a friend tries E = 8 and G = 4, and gets 844 + 844 = 1688. What is wrong?
  options:
  - text: K and E would both be 8
    correct: true
  - text: C has to be larger than 1
    note: The sum stays below 2,000, so C is 1.
  - text: The last digit should not be E
    note: It should be. CAKE ends in E.
  reference_answer: Different letters need different digits. So this branch is closed, and G = 9 is next.
  difficulty: 2
- key: progressive-deepening-connect-1
  concept: progressive-deepening
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why should you look for forced steps *before* you guess?
  options:
  - text: Each fact leaves fewer guesses to undo
    correct: true
  - text: Guesses are forbidden in such puzzles
    note: They are allowed, and sometimes necessary.
  - text: Forced steps are more fun
    note: Perhaps, but the reason is the smaller search.
  reference_answer: Facts shrink the space for good. A guess only for as long as it holds.
  difficulty: 3
- key: most-constrained-first-do-1
  concept: most-constrained-first
  kind: check
  dimension: application
  format: blanks
  prompt: 'In this sum, each letter stands for one digit: EGG + EGG = CAKE. What is C?'
  text: EGG is a number with three digits, so it is below 1,000. Two such numbers add up to less than {{2,000}}.
    So the first digit of CAKE, the C, must be {{1}}.
  decoys:
  - 1,000
  - '2'
  - '9'
  reference_answer: A certain digit without a single guess. That is the best place to begin.
  difficulty: 2
- key: most-constrained-first-do-2
  concept: most-constrained-first
  kind: check
  dimension: application
  format: sort
  prompt: You are making a timetable for a school. What do you place first?
  groups:
    Place first:
    - The teacher who can come only on Monday at 9
    - The lesson that needs the only room with a piano
    Place later:
    - The teacher who is free all week
    - The lesson that fits into any room
  reference_answer: Whatever has only one place gets it first. The flexible ones fill the gaps.
  difficulty: 2
- key: most-constrained-first-solve-3
  concept: most-constrained-first
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Somebody works on EGG + EGG = CAKE, where each letter is one digit. Find the wrong step, and fix it.
  lines:
  - C is 1, as the sum is below 2,000.
  - E is at least 5, as the sum is at least 1,000.
  - E is odd, as it is the last digit of G + G.
  - So E is 6 or 8.
  wrong: 2
  fix: E is even, as it is the last digit of G + G.
  decoys:
  - E is 5, as it is the last digit of G + G.
  - E is 0, as it is the last digit of G + G.
  reference_answer: A number added to itself is always even. Together with "at least 5", only 6 and 8 are left.
  difficulty: 2
- key: progressive-deepening-do-1
  concept: progressive-deepening
  kind: check
  dimension: application
  format: sort
  prompt: In EGG + EGG = CAKE, each letter is one digit, and different letters are different digits. Which of these
    sums keep to the rules?
  groups:
    Keeps to the rules:
    - 688 + 688 = 1376
    Breaks a rule:
    - 633 + 633 = 1266
    - 844 + 844 = 1688
    - 899 + 899 = 1798
  reference_answer: In the others, K is the same digit as E or G. You have just tried branches, found dead ends
    and gone back.
  difficulty: 2
- key: progressive-deepening-do-2
  concept: progressive-deepening
  kind: check
  dimension: application
  format: order
  prompt: A chess player thinks about the next move, without touching a piece. Put the steps in a typical order.
  items:
  - Pick one move that looks promising
  - Follow it in the mind for a few moves
  - Judge the position at the end of this line
  - Return in the mind to the position on the board
  - Pick another move and follow that one
  reference_answer: The position on the board need not be remembered. That is why people return to it.
  difficulty: 2
- key: progressive-deepening-solve-3
  concept: progressive-deepening
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the rules for guessing.
  text: Mark a guess as {{tentative}}. If it leads to a contradiction, go back to {{the guess}}. Undo everything
    that came {{after}} it.
  decoys:
  - certain
  - the first line
  - before
  reference_answer: What you knew before the guess is still true. What rests on the guess has to go.
  difficulty: 2
- key: most-constrained-first-distinguish-1
  concept: most-constrained-first
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: You fill a programme with three talks, using the rule of this lesson. Which talk do you place first?
  options:
  - text: A short talk that fits one slot only
    correct: true
  - text: The main talk, which fits any of 6 slots
    note: Importance does not limit where it can go.
  - text: The longest talk, which fits 4 slots
    note: It takes much room, but it still has four places to go.
  reference_answer: What matters is how few choices are left, not how important or how long the talk is.
  difficulty: 3
- key: most-constrained-first-transfer-1
  concept: most-constrained-first
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Four volunteers each need one day of their own, Monday to Thursday. Place first whoever has the fewest
    possible days. Put them in the order in which you place them.
  items:
  - 'Ana: Monday only'
  - 'Ben: Monday or Tuesday'
  - 'Cy: Monday, Tuesday or Wednesday'
  - 'Di: any of the four days'
  reference_answer: Ana has one possible day, Ben two, Cy three and Di four. Each one placed leaves the next with
    a single day.
  difficulty: 3
- key: progressive-deepening-distinguish-1
  concept: progressive-deepening
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A description of progressive deepening in chess. Find the line that describes another way of searching,
    and fix it.
  lines:
  - Pick a promising move.
  - Follow it in the mind for a few moves.
  - Keep a list of all open positions in mind.
  - Try again, perhaps a little deeper.
  wrong: 2
  fix: Go back to the position on the board.
  decoys:
  - Follow every other move just as far.
  - Start again from the first move of the game.
  replies:
  - piece: Follow every other move just as far.
    note: That spreads the search wide, far beyond what memory holds.
  - piece: Start again from the first move of the game.
    note: The search starts from the position now on the board.
  reference_answer: A person follows one line and returns to the board. Keeping a list of open positions needs more
    memory than people have.
  difficulty: 3
- key: progressive-deepening-transfer-1
  concept: progressive-deepening
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a sudoku, 6 digits that you wrote are certain. You then guess a 7th digit, and 5 more follow from the
    guess. Now you meet a contradiction. How many of the digits that you wrote stay?
  answer: 6
  tolerance: 0
  unit: digits
  reference_answer: Only the 6 certain digits stay. The guess and the 5 digits that rest on it have to go.
  difficulty: 3
---

## Begin where you have no choice {#most-constrained-first}
<!-- locator: Idea 1 -->
<!-- concept: most-constrained-first -->
<!-- level: beginner -->

Here is a sum in code: EGG + EGG = CAKE. Each letter is a digit. The same letter is always the same digit, and different letters are different digits.

Where to begin? With C! Two numbers below 1,000 add up to less than 2,000. So CAKE begins with a **1**. No guess, just a fact.

Next: a sum of 1,000 or more needs an E of at least 5. And E is also the last digit of G + G, so it is even. That leaves 6 and 8.

Begin where there is the least choice.

<!-- level: intermediate -->

Such puzzles are called **cryptarithms**. Five letters can take ten digits in 10 × 9 × 8 × 7 × 6 = 30,240 ways. The facts about C and E cut this down to a few.

The rule is: **work on the most constrained part first**. In the authors' puzzle, DONALD + GERALD = ROBERT with D = 5, the last column is D + D = T. So T is 0, and 1 is carried. This makes another column solvable, and so on. Most of the digits follow without a guess.

Two gains at once: there is less to search, and less to remember. A digit that is certain can be written down and never needs to be undone.

<!-- level: advanced -->

The same rule guides programs for timetables and sudokus: choose the variable with the fewest values left. If a branch must fail, it then fails early, which cuts off more of the tree.

For the theory, the interesting point is the *order*. A solver with a small memory who works through certain facts must fill in the letters in nearly the order that the columns dictate. That is what people did. So the order is evidence about the task *and* about the limits of the solver.

This holds for this puzzle, not for all. In other sums you must make a guess early on. The authors studied one puzzle closely, where most of the way can be deduced.


## Try, follow, return {#progressive-deepening}
<!-- locator: Idea 2 -->
<!-- concept: progressive-deepening -->
<!-- level: beginner -->

In EGG + EGG = CAKE, E is 6 or 8. Now you have to *try*.

Take E = 6. Then G is 3 or 8. With 3 you get 633 + 633 = 1266. But then K is 6 as well. Not allowed. Back!

With 8: 688 + 688 = **1376**. All the digits are different. Solved.

Notice the "back!". You did not return to zero. You went back to the last guess, and tried its other side.

<!-- level: intermediate -->

When facts run out, you make a **tentative** step: suppose that it is so, and see what follows. If you meet a contradiction, everything that rested on this guess has to go.

Adriaan de Groot saw a typical form of this in chess players. They took one move and followed it a few moves deep, almost without side branches. Then they returned to the position on the board and began again, sometimes with the same move, now a little deeper. He called this **progressive deepening**.

A program can search better by keeping a list of promising positions and jumping between them. A person cannot hold such a list. The board in front of you need not be remembered.

<!-- level: advanced -->

So the way people search is evidence for their limits. Short-term memory is too small for many open positions, and storing them in long-term memory would take too long. Returning to the base costs nothing, because it is right there.

If you write positions down, other ways of searching become possible. This is why paper changes not only the speed of thinking, but also its shape.

De Groot found few differences in search between the best players and somewhat weaker ones. Later studies agree in part. Stronger players tend to look somewhat deeper on average, and faster, but the difference is modest compared with how differently they *play*. Something besides search must explain it. The lesson after next takes this up.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Human problem solving: The state of the theory in 1970](https://doi.org/10.1037/h0030806), Simon and Newell (1971), on DONALD + GERALD = ROBERT and on search in chess.
- [Verbal arithmetic](https://en.wikipedia.org/wiki/Verbal_arithmetic), Wikipedia, on the history of these puzzles.
