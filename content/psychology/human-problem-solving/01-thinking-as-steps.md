---
slug: thinking-as-steps
title: Thinking as steps
objectives:
- Explain what it means to write a theory of thinking as a program
- Tell apart the memories that a problem solver uses
concepts:
- information-processing-view
- solver-memories
exercises:
- key: information-processing-view-recall-1
  concept: information-processing-view
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must a program do to be a good theory of how people think?
  options:
  - text: Go through steps like a person's
    correct: true
  - text: Find the answer faster than a person
    note: Speed says nothing about whether the steps are alike.
  - text: Never make a mistake
    note: People make mistakes, so a good theory should make similar ones.
  reference_answer: The route counts, and not only the result.
  difficulty: 1
- key: information-processing-view-recall-2
  concept: information-processing-view
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do the basic steps of an information processing theory work on?
  options:
  - text: Symbols, such as words and digits
    correct: true
  - text: Rewards and punishments
    note: These belong to theories of conditioning.
  - text: Electrical pulses in single cells
    note: That is the level of the brain. This theory is about a level above it.
  reference_answer: They are read, compared, stored and changed.
  difficulty: 1
- key: information-processing-view-apply-1
  concept: information-processing-view
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chess program examines millions of positions each second, and it wins. Why is it a poor theory of a
    human player?
  options:
  - text: No person searches in that way
    correct: true
  - text: It wins, and people sometimes lose
    note: Even a program that lost could be a poor theory. The steps decide.
  - text: It is written in a programming language
    note: So are the theories of Newell and Simon.
  reference_answer: The result may be better than ours, but the route is not ours.
  difficulty: 2
- key: solver-memories-recall-1
  concept: solver-memories
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which memory is large but slow to write to?
  options:
  - text: Long-term memory
    correct: true
  - text: Short-term memory
    note: It is quick, but holds only a few items.
  - text: External memory, such as paper
    note: Its size is no problem, but it is not in your head.
  reference_answer: Reading from it is quick. Storing something new takes seconds.
  difficulty: 1
- key: solver-memories-recall-2
  concept: solver-memories
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does paper do for a problem solver?
  options:
  - text: It spares short-term memory
    correct: true
  - text: It makes long-term memory larger
    note: Nothing in your head grows. The load moves out of it.
  - text: It lets you think of ten things at once
    note: You still take one step at a time.
  reference_answer: What is on the paper need not be kept in mind.
  difficulty: 1
- key: solver-memories-apply-1
  concept: solver-memories
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Suppose that storing one new symbol takes 10 seconds. How many minutes does it take to store 30 unrelated
    symbols?
  answer: 5
  tolerance: 0
  unit: minutes
  reference_answer: 30 times 10 seconds is 300 seconds. This is why you cannot simply memorise your way through
    a large search.
  difficulty: 2
- key: solver-memories-connect-1
  concept: solver-memories
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why does a theory of problem solving need to know the limits of memory?
  options:
  - text: They decide which methods a person can use
    correct: true
  - text: They show who is intelligent
    note: The theory uses the limits that people share.
  - text: They prove that people cannot solve hard problems
    note: People do. They need methods that fit the limits.
  reference_answer: A method that keeps a thousand positions in mind suits a computer, not a person.
  difficulty: 3
- key: information-processing-view-do-1
  concept: information-processing-view
  kind: check
  dimension: application
  format: sort
  prompt: Tom and Ana both work out 17 + 25. Which remarks show *how* somebody did it, and which show only the result?
  groups:
    Shows the steps:
    - 'Tom: "7 and 5 is 12, so I carry 1."'
    - 'Ana: "I take 20 + 25 and go back 3."'
    Shows only the result:
    - Both of them say 42
    - The teacher marks both as correct
  reference_answer: Equal answers can come from quite different thinking. The steps are what this theory is after.
  difficulty: 2
- key: information-processing-view-do-2
  concept: information-processing-view
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea.
  text: The theory describes thinking as {{symbols}} that are read, compared and changed. If the description is
    exact enough, it can run as a {{program}}. Then its {{steps}} can be compared with those of a person.
  decoys:
  - muscles
  - photograph
  reference_answer: A vague theory would not run at all.
  difficulty: 2
- key: information-processing-view-solve-3
  concept: information-processing-view
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Four statements about the approach of Newell and Simon. Find the one that is wrong, and fix it.
  lines:
  - Thinking can be described as steps that work on symbols.
  - A theory of thinking can be written as a program.
  - A program that gives right answers must think as we do.
  - What people say while they work helps to check the steps.
  wrong: 2
  fix: A program must also go through steps like ours.
  decoys:
  - A program must be faster than people to count as a theory.
  - A program must never make a mistake.
  reference_answer: Many programs give the same answers in different ways. Only the route shows whether one resembles
    us.
  difficulty: 2
- key: solver-memories-do-1
  concept: solver-memories
  kind: check
  dimension: application
  format: sort
  prompt: 'You work out 47 × 3 in your head: 3 × 7 is 21, write 1, carry 2, and so on. What must you hold in mind
    just for a moment, and what have you known for years?'
  groups:
    Just for a moment:
    - The 2 that is carried
    - The 1 at the end of the answer
    Known for years:
    - 3 × 7 is 21
    - What the sign × means
  reference_answer: 'These are two memories: a tiny one for the moment, and a huge one for what you have learned.'
  difficulty: 2
- key: solver-memories-do-2
  concept: solver-memories
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the three memories.
  text: Short-term memory is quick, but holds only {{a few}} items. Long-term memory is huge, but storing something
    new takes {{seconds}}. Notes on {{paper}} take some of the load off both.
  decoys:
  - thousands of
  - many years
  reference_answer: Many clever methods are ways to live with the first of these limits.
  difficulty: 2
- key: solver-memories-solve-3
  concept: solver-memories
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Somebody solves a number puzzle with a pencil. Where is each thing kept?
  groups:
    Short-term memory:
    - The step they are thinking about right now
    Long-term memory:
    - The rules of adding, learned at school
    Outside the head:
    - The digits they have already written down
  reference_answer: What is on the paper is safe, so the mind is free for the next step.
  difficulty: 2
---

## How did you get there? {#information-processing-view}
<!-- locator: Idea 1 -->
<!-- concept: information-processing-view -->
<!-- level: beginner -->

Two friends both say that 17 + 25 is 42. One added the tens and then the ones. The other took 20 + 25 and then went back 3.

The answer is the same. The *thinking* was not.

Newell and Simon wanted to know about the thinking: which steps, in which order? They described it like a recipe for handling **symbols**, such as words and digits. Read one, compare two, change one, go on.

If the recipe is exact enough, a computer can follow it. Then you can watch what it does and compare it with a person.

<!-- level: intermediate -->

In the 1950s, Allen Newell, Cliff Shaw and Herbert Simon wrote a program that found proofs in logic. Their claim was not that people are machines. It was that a **program can be a theory of thinking**.

An **information processing** theory has two parts:

- **symbols**: words, digits, marks on a board
- **steps**: reading, comparing, storing and changing them

Such a theory cannot be vague, because vague instructions do not run. It must also pass a harder test than "right answer". The program has to go through steps *like those of a person*: the same order, the same dead ends.

Their book of 1972 applies this to three tasks: puzzles with letters and digits, proofs in logic, and chess.

<!-- level: advanced -->

There are two levels of success. If a program solves the problem at all, it shows that its steps are **sufficient**: nothing more mysterious is needed. This says little about people, for many different programs give the same answers. The second level compares the *route*, and this needs detailed records of human solvers.

The approach broke with behaviourism, which avoided claims about hidden mental steps. The authors replied that a hidden step is harmless if it is spelled out so exactly that a program can carry it out.

Whether the mind *is* a processor of symbols, or is only described well in this way, is still argued about. Neural networks compute without explicit symbols, and some researchers start from the body and its surroundings instead.


## A small desk, a large library, and paper {#solver-memories}
<!-- locator: Idea 2 -->
<!-- concept: solver-memories -->
<!-- level: beginner -->

Work out 47 times 3 in your head. You get 21, write 1, carry 2. You must hold on to that 2 for a few seconds.

You use two memories here. A **short-term** one for the 2, which is tiny. And a **long-term** one for the tables you learned years ago, which is huge.

With paper there is a third. What you write down does not need to stay in your head.

Many clever methods are ways to live with a very small short-term memory.

<!-- level: intermediate -->

The theory sees a problem solver as a system with a few fixed limits:

- It takes deliberate steps **one at a time**.
- **Short-term memory** is quick but holds only a few items.
- **Long-term memory** has no known limit and is quick to read, but slow to write. The authors estimated 5 to 10 seconds for each new item.
- **External memory**, such as paper or a chessboard, relieves the other two.

These limits explain much of what people do. A computer can list a thousand open possibilities. A person loses track after a handful, and so has to search in another way.

<!-- level: advanced -->

The numbers have changed since. The authors worked with about seven items in short-term memory. Later work suggests about four chunks for most adults (see the lesson on memory in *Mind and Behaviour*). The main point, that the store is tiny, has stood.

"One at a time" is about deliberate steps. The authors accepted that the first stages of seeing and hearing run in parallel. How far this goes, and whether attention is one narrow gate, was studied for decades afterwards.

They also argued that these few limits are nearly all that a hard puzzle reveals about our inner make-up. The rest of what we see is the shape of the puzzle.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Elements of a Theory of Human Problem Solving](https://doi.org/10.1037/h0048495), Newell, Shaw and Simon, Psychological Review (1958): the paper that began this line of research.
- [Human problem solving: The state of the theory in 1970](https://doi.org/10.1037/h0030806), Simon and Newell, American Psychologist (1971): the authors' own short account of the book.
