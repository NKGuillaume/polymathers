---
slug: see-it-another-way
title: See it another way
objectives:
- Find another representation when the search does not end
- Turn a vague problem into parts that can be solved
concepts:
- problem-representation
- ill-defined-problems
exercises:
- key: problem-representation-recall-1
  concept: problem-representation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What changes when you change the representation?
  options:
  - text: The space you search
    correct: true
  - text: The rules of the task
    note: They stay the same. Only your description is new.
  - text: The right answer
    note: It stays the same, but may be easier to find.
  reference_answer: Same task, other states and operators.
  difficulty: 1
- key: problem-representation-recall-2
  concept: problem-representation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A knockout tournament has 250 players, and each match has one loser. How many matches are there?
  answer: 249
  tolerance: 0
  unit: matches
  reference_answer: Everybody but the winner loses exactly once.
  difficulty: 1
- key: problem-representation-apply-1
  concept: problem-representation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You must find out whether two long texts contain exactly the same letters, in any order. Which representation
    helps most?
  options:
  - text: A count of each letter for both texts
    correct: true
  - text: Both texts in a larger font
    note: You see the same thing, only larger.
  - text: A list of all possible orders of the first text
    note: That space is gigantic.
  reference_answer: Order does not matter, so choose a description that leaves the order out.
  difficulty: 2
- key: ill-defined-problems-recall-1
  concept: ill-defined-problems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question does a well-defined problem always let you answer?
  options:
  - text: '"Is this a solution?"'
    correct: true
  - text: '"Is this problem important?"'
    note: A well-defined problem may be quite unimportant.
  - text: '"Is there exactly one solution?"'
    note: There may be several, or none. You can only recognise one when you see it.
  reference_answer: There is a clear test for the goal.
  difficulty: 1
- key: ill-defined-problems-recall-2
  concept: ill-defined-problems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the first work on an ill-defined problem?
  options:
  - text: To make the goal and the conditions clearer
    correct: true
  - text: To try out as many solutions as possible
    note: Without a test you cannot tell which one is good.
  - text: To wait until somebody defines it
    note: Often nobody will. Defining is part of the work.
  reference_answer: Clear parts can then be solved one by one.
  difficulty: 1
- key: ill-defined-problems-apply-1
  concept: ill-defined-problems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which goal makes the task "write a better error message" the clearest?
  options:
  - text: '"Eight of ten testers can fix the error without help."'
    correct: true
  - text: '"The message is as good as possible."'
    note: Nobody can tell when this is reached.
  - text: '"The message is longer than the old one."'
    note: You can check it, but longer is not better.
  reference_answer: It can be tested, and it measures what matters to users.
  difficulty: 2
- key: ill-defined-problems-connect-1
  concept: ill-defined-problems
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A client wants "a modern website". How do the two ideas of this lesson help?
  options:
  - text: Choose conditions you can test, and be ready to change your view
    correct: true
  - text: Colour the squares and count them
    note: That was the right view for the dominoes, not a general trick.
  - text: Treat it like chess, with fixed rules from the start
    note: Here the rules are what is missing.
  reference_answer: The first definition is a representation of the task, and it may turn out to be a poor one.
  difficulty: 3
- key: problem-representation-do-1
  concept: problem-representation
  kind: check
  dimension: application
  format: blanks
  prompt: A knockout tournament has 37 players. The loser of each match goes home, and there are no draws. How many
    matches are played? Count the losers.
  text: At the end, {{36}} players have lost. Each match has {{one}} loser. So the number of matches is {{the same
    as}} the number of losers.
  decoys:
  - '37'
  - two
  - half
  reference_answer: You need no plan of the rounds. Looking at the losers makes the answer plain.
  difficulty: 2
- key: problem-representation-do-2
  concept: problem-representation
  kind: check
  dimension: application
  format: sort
  prompt: A board of 4 by 4 squares is coloured like a chessboard. Two opposite corners are cut off. They have the
    same colour. A domino covers two neighbouring squares. True or false?
  groups:
    'True':
    - Each domino covers one square of each colour
    - Of one colour 6 squares are left, of the other 8
    'False':
    - 7 dominoes can cover the 14 squares that are left
  reference_answer: Seven dominoes would need 7 squares of each colour. Colouring the board shows what trying would
    not.
  difficulty: 2
- key: problem-representation-solve-3
  concept: problem-representation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You want to know which of 5,000 order numbers appear twice. Find the step that causes far too much work,
    and change the way the data are arranged.
  lines:
  - Load all the order numbers.
  - Compare each number with every other number.
  - Go through the list and note equal neighbours.
  - Print the noted numbers.
  wrong: 1
  fix: Sort them, so that equal numbers stand side by side.
  decoys:
  - Print them in larger type before you compare.
  - Compare each number only with the first one.
  reference_answer: Comparing all pairs means more than 12 million comparisons. In a sorted list, one pass is enough.
  difficulty: 2
- key: ill-defined-problems-do-1
  concept: ill-defined-problems
  kind: check
  dimension: application
  format: sort
  prompt: Can you tell for certain when you are done?
  groups:
    You can tell:
    - Solve 3x = 12
    - Find a way out of this maze
    It is open:
    - Design a good logo
    - Make the town nicer to live in
  reference_answer: In the second group, nobody has said what counts as a solution. You have to work that out first.
  difficulty: 2
- key: ill-defined-problems-do-2
  concept: ill-defined-problems
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the three parts of a well-defined problem.
  text: It says where you {{start}}, which steps are {{allowed}}, and how to {{recognise}} a solution.
  decoys:
  - sleep
  - expensive
  - hide
  reference_answer: If one of these is open, the problem is ill defined.
  difficulty: 2
- key: ill-defined-problems-solve-3
  concept: ill-defined-problems
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A client says: "The app is slow." The team writes down a clear problem. Find the line that is still vague,
    and fix it.'
  lines:
  - Today the start page opens in 6 seconds.
  - In future, the app should feel good.
  - We may change the code and the images, but not the server.
  - We measure on the same phone each time.
  wrong: 1
  fix: In future, the start page should open in under 2 seconds.
  decoys:
  - In future, the app should be as fast as possible.
  - In future, the team should work harder.
  reference_answer: Now there is a start, a set of allowed steps, and a test for the goal.
  difficulty: 2
- key: problem-representation-distinguish-1
  concept: problem-representation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A puzzle about who is related to whom will not come out. Which steps change the representation, and which
    only search harder in the same one?
  groups:
    New representation:
    - Draw the people as a family tree
    - Put the facts into a table
    Same one, searched harder:
    - Read the same sentences ten more times
    - Try more guesses, and try them faster
  replies:
  - piece: Draw the people as a family tree
    note: Lines now show what sentences hid.
  - piece: Put the facts into a table
    note: Empty cells show what is still unknown.
  - piece: Read the same sentences ten more times
    note: The description stays as it was.
  - piece: Try more guesses, and try them faster
    note: The guesses come from the same space.
  reference_answer: A new representation gives new states and operators. More of the same stays in the old space.
  difficulty: 3
- key: problem-representation-transfer-1
  concept: problem-representation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A chocolate bar has 6 by 4 squares. Each break cuts one piece into two along a line. How many breaks are
    needed to get all the single squares?
  answer: 23
  tolerance: 0
  unit: breaks
  reference_answer: 'Count pieces: each break adds exactly one. From 1 piece to 24 pieces takes 23 breaks, in any
    order.'
  difficulty: 3
- key: ill-defined-problems-distinguish-1
  concept: ill-defined-problems
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Somebody sorts problems into well defined and ill defined. Find the wrong line, and fix it.
  lines:
  - A huge jigsaw takes weeks to finish.
  - You can tell when every piece fits.
  - So it is ill defined, as it is so hard.
  - A fair rota is open until fair is said.
  wrong: 2
  fix: So it is well defined, although hard.
  decoys:
  - So it is ill defined, as it takes weeks.
  - So it is well defined, as it is easy.
  replies:
  - piece: So it is ill defined, as it takes weeks.
    note: Time does not leave the start, the steps or the goal open.
  - piece: So it is well defined, as it is easy.
    note: It takes weeks. The clear test makes it well defined, not ease.
  reference_answer: Hard is not the same as ill defined. With a clear start, clear steps and a clear test, a problem
    is well defined.
  difficulty: 3
- key: ill-defined-problems-transfer-1
  concept: ill-defined-problems
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A team defined "fast shop" as: pages open in under 2 seconds. They reached this, yet buyers still complain
    that ordering takes too long. What is the best next step?'
  options:
  - text: Rework the goal to cover the whole order
    correct: true
  - text: Close the task, since the goal was met
    note: The goal was only a stand-in for what buyers need.
  - text: Push page loading under 1 second
    note: This tightens a measure that has already missed the trouble.
  reference_answer: A definition is a guess too. If the conditions are met and the result is still bad, step back
    and change them.
  difficulty: 3
---

## The same problem in other clothes {#problem-representation}
<!-- locator: Idea 1 -->
<!-- concept: problem-representation -->
<!-- level: beginner -->

A knockout tournament has 37 players. How many matches are played?

You can draw the whole plan: 18 matches, one player waits, then 9 more... It works, but it takes a while.

Or look at the *losers*. Each match has exactly one. In the end, everybody but the winner has lost once. So: 36 matches.

Nothing about the task has changed. Only what you look at. Sometimes the best step is not a step at all, but another way of seeing.

<!-- level: intermediate -->

A **representation** is the way you describe a problem to yourself. Another one gives you another space, and the search in it may be much shorter.

A 4 by 4 board loses two opposite corners. Can 7 dominoes, each covering two neighbouring squares, cover the other 14? You can try for a long time.

Now colour the squares like a chessboard. The two corners have the *same* colour. So 6 squares of one colour are left, and 8 of the other. Each domino covers one of each. It is impossible, and no search was needed.

If you are stuck, ask: what stays the same? What could I count, draw or sort instead?

<!-- level: advanced -->

The clothes of a problem matter as well. Kotovsky, Hayes and Simon (1985) gave people problems with exactly the same structure as the Tower of Hanoi, told as different stories. The hardest version took up to 16 times as long as the easiest one. If the rules are hard to keep in mind, little room is left for planning.

Where does a new view come from? Kaplan and Simon (1990) studied the domino puzzle with a full-sized board and described **insight** as a search too, among possible representations. In their account, much depends on what draws your attention to the colours, or to something that never changes.

In 1971 the authors admitted that they had only fragments of an answer here. It is still one of the weaker points of the theory.


## When nobody says what "done" means {#ill-defined-problems}
<!-- locator: Idea 2 -->
<!-- concept: ill-defined-problems -->
<!-- level: beginner -->

"Solve 3x = 12." You know when you are done.

"Design a good logo." When are you done? What are you allowed to do? Is this one *better* than the last?

The first problem is **well defined**, the second **ill defined**. Most problems in life are of the second kind.

You can still work on them. Decide one thing first: "It must be readable at the size of a coin." Now a small piece of the problem is clear.

<!-- level: intermediate -->

A **well-defined** problem states

- where you start
- which steps are allowed
- how to recognise a solution

In an **ill-defined** one, at least one of these is open.

In 1973 Simon argued that there is no sharp line between them. Even chess is well defined only in principle, since nobody can check all the lines to the end. And an ill-defined task gets clearer on the way: you add conditions, you split off parts, and each part can be solved like a puzzle.

So the first work on a vague task is not to solve it but to **define** it. "Make the app faster" becomes "the start page opens in under two seconds".

<!-- level: advanced -->

Not everybody agrees that the difference is only one of degree. Vinod Goel (1992) compared people who worked on a letter puzzle with people who designed something. The designers decided for themselves when they were done, for no answer was simply right or wrong. And they seldom gave up a partial solution to start again.

There is also a danger in defining. What can be measured pushes aside what cannot. "Opens in two seconds" is easy to check, but the user may be annoyed by something else entirely.

So treat your definition as a guess, too. If a solution meets all the conditions and is still bad, the conditions were wrong. Then the definition is the step to take back.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The structure of ill structured problems](https://doi.org/10.1016/0004-3702(73)90011-8), Herbert Simon, Artificial Intelligence (1973).
- [In search of insight](https://doi.org/10.1016/0010-0285(90)90008-R), Kaplan and Simon, Cognitive Psychology (1990).
- [Processing Constraints and Problem Difficulty](https://escholarship.org/uc/item/8kv198d5), Kotovsky and Kushmerick (1991), free to read, on variants of the Tower of Hanoi.
