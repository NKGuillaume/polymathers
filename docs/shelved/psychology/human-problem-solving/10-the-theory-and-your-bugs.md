---
slug: the-theory-and-your-bugs
title: The theory today, and your own bugs
objectives:
- Say what the theory explains and what it leaves open
- Use the whole toolbox on a bug
concepts:
- theory-scope
- debugging-as-search
exercises:
- key: theory-scope-recall-1
  concept: theory-scope
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which claim of the theory has held up best?
  options:
  - text: People search selectively, with a small memory
    correct: true
  - text: One general method explains expert skill
    note: Experts depend above all on knowledge of their field.
  - text: Every problem comes with a ready-made space
    note: Building the space is work, and the theory says little about it.
  reference_answer: Reviews still call this its lasting contribution.
  difficulty: 1
- key: theory-scope-recall-2
  concept: theory-scope
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do insight problems differ in what people feel?
  options:
  - text: They hardly notice any progress
    correct: true
  - text: They feel closer with every step
    note: That was the case with algebra problems.
  - text: They are sure from the beginning
    note: The feeling stayed low until just before the end.
  reference_answer: This does not fit well with the picture of a steady climb.
  difficulty: 1
- key: theory-scope-apply-1
  concept: theory-scope
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: AlphaGo's networks suggest a few good moves in each position. Which idea of this pathway is that closest
    to?
  options:
  - text: Recognition that guides a search
    correct: true
  - text: Trying out all the paths
    note: The networks are there to avoid this.
  - text: Asking people to think aloud
    note: No record of anybody's thoughts is involved.
  reference_answer: Like the patterns of a chess master, it decides where to look.
  difficulty: 2
- key: debugging-as-search-recall-1
  concept: debugging-as-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the "state" when you look for a bug?
  options:
  - text: What you know about it so far
    correct: true
  - text: The version number of the program
    note: This is at most one fact among others.
  - text: The test that you run next
    note: That is an operator. It leads to a new state.
  reference_answer: Each test changes what you know.
  difficulty: 1
- key: debugging-as-search-recall-2
  concept: debugging-as-search
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: One of 1,024 changes broke the program, and each test halves the number of suspects. How many tests do
    you need?
  answer: 10
  tolerance: 0
  unit: tests
  reference_answer: 1,024 becomes 512, 256, 128, 64, 32, 16, 8, 4, 2, 1.
  difficulty: 1
- key: debugging-as-search-apply-1
  concept: debugging-as-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You have changed the same function for an hour, and the bug remains. What does this pathway suggest?
  options:
  - text: Check whether the cause is somewhere else
    correct: true
  - text: Continue, as one more change may do it
    note: This searches the same small part again.
  - text: Change several functions at once
    note: Then you do not know which change did what.
  reference_answer: Perhaps your problem space does not contain the true cause.
  difficulty: 2
- key: debugging-as-search-connect-1
  concept: debugging-as-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why do experienced developers often need fewer tests than a beginner who halves perfectly?
  options:
  - text: They start at a place that looks familiar
    correct: true
  - text: They have a larger short-term memory
    note: Experts have better chunks, not a bigger store.
  - text: They do not need to define the problem
    note: They do it as well, often quickly and silently.
  reference_answer: Halving assumes that all places are equally likely. Knowledge says that they are not.
  difficulty: 3
- key: theory-scope-do-1
  concept: theory-scope
  kind: check
  dimension: application
  format: sort
  prompt: A researcher watches single people as they solve short puzzles with clear rules. Which questions can such
    a study answer?
  groups:
    It can answer:
    - What do they do after a mistake?
    - Do two people take the same route?
    It cannot answer:
    - How does a team agree on a goal?
    - What do ten years of practice change?
  reference_answer: A theory built on such studies is strong on single solvers and short puzzles. For the rest,
    you need other evidence.
  difficulty: 2
- key: theory-scope-do-2
  concept: theory-scope
  kind: check
  dimension: application
  format: sort
  prompt: Which part of the theory has lasted, and which was found to be incomplete?
  groups:
    Has lasted:
    - People search selectively
    - Short-term memory is small
    Was incomplete:
    - Where the problem space comes from
    - How insight suddenly appears
  reference_answer: The core has held. The open ends became new fields of research.
  difficulty: 2
- key: theory-scope-solve-3
  concept: theory-scope
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: AlphaGo beat strong human players at the game of Go. Complete how it searched.
  text: One network suggests {{promising moves}}. Another {{judges positions}}. With both, the {{search}} can leave
    out most of the possibilities.
  decoys:
  - all the legal moves
  - colours the board
  - screen
  reference_answer: Patterns that are learned guide a search. This is a close relative of the picture of the chess
    master.
  difficulty: 2
- key: debugging-as-search-do-1
  concept: debugging-as-search
  kind: check
  dimension: application
  format: blanks
  prompt: 8 changes were made to a program, one after the other. One of them broke it. You test it with only the
    first 4 changes, and it works.
  text: So the fault is in one of the changes {{5 to 8}}. To split these into two halves, test the program next
    with the first {{6}} changes.
  decoys:
  - 1 to 4
  - '3'
  - '8'
  reference_answer: Each test halves the number of suspects. You need three tests in all, and not eight.
  difficulty: 2
- key: debugging-as-search-do-2
  concept: debugging-as-search
  kind: check
  dimension: application
  format: sort
  prompt: You are looking for a bug. Which is which?
  groups:
    State:
    - The input is right, but the total is wrong
    Operator:
    - Print the value after the loop
    - Run it again without the last change
    Goal:
    - All the tests pass, and I know why
  reference_answer: A bug is a problem space. Each test leads to a new state of knowledge.
  difficulty: 2
- key: debugging-as-search-solve-3
  concept: debugging-as-search
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: With `low` changes the program works, with `high` changes it fails. The function finds the first bad change.
    Fill the gaps so that it prints 7.
  code: true
  text: |-
    def first_bad(low, high, works):
        if high - low == 1:
            return {{high}}
        middle = (low + high) // 2
        if works(middle):
            return first_bad({{middle}}, high, works)
        return first_bad({{low}}, middle, works)
    print(first_bad(0, 8, lambda k: k < 7))
  decoys:
  - works
  - None
  reference_answer: If the middle works, the fault comes later. If not, it is there or earlier. When the two are
    neighbours, the later one is the bad one.
  difficulty: 3
- key: theory-scope-distinguish-1
  concept: theory-scope
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which findings are evidence about how people think, and which only show what machines can do?
  groups:
    About people:
    - Solvers' records show a selective search
    - Felt closeness jumps late on insight tasks
    About machines only:
    - Deep Blue won by searching massively
    - A tree of tries raised a model's score
  replies:
  - piece: Solvers' records show a selective search
    note: This is taken from what people did.
  - piece: Felt closeness jumps late on insight tasks
    note: People rated their own progress.
  - piece: Deep Blue won by searching massively
    note: No person searches like this.
  - piece: A tree of tries raised a model's score
    note: It is a result about a language model.
  reference_answer: A machine that wins by other means corrects a forecast about machines. It says nothing about
    how people search.
  difficulty: 3
- key: theory-scope-transfer-1
  concept: theory-scope
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'While solving, two people rate every 30 seconds how close they feel, from 1 to 7. On task A: 2, 3, 4,
    5, 6, solved. On task B: 2, 2, 2, 2, 7, solved. What fits the research?'
  options:
  - text: Task B behaves like an insight problem
    correct: true
  - text: Task A behaves like an insight problem
    note: A steady rise is what algebra problems showed.
  - text: Task B was not solved by any search
    note: A search among representations can feel sudden from the inside.
  reference_answer: With insight problems the felt closeness stays low and then jumps. With step by step problems
    it rises bit by bit.
  difficulty: 3
- key: debugging-as-search-distinguish-1
  concept: debugging-as-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team's notes on a bug. Find the step that only hides the symptom, and fix it.
  lines:
  - The export fails for one customer.
  - Make it happen again with their file.
  - Delete the line that reports the error.
  - Test a fix, and note why it works.
  wrong: 2
  fix: Compare their file with one that works.
  decoys:
  - Change lines at random until it is quiet.
  - Hide the error from this one customer.
  replies:
  - piece: Change lines at random until it is quiet.
    note: A quiet program can still be wrong. This is climbing with a poor measure.
  - piece: Hide the error from this one customer.
    note: The export still fails. Only the message is gone.
  reference_answer: The goal is that the tests pass and you know why. Silencing a message changes the measure, not
    the cause.
  difficulty: 3
- key: debugging-as-search-transfer-1
  concept: debugging-as-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A game has 100 mods, and exactly one of them causes a crash. Each test run can use any set of mods, and
    the crash shows reliably. What is the fewest number of runs that always finds the culprit?
  answer: 7
  tolerance: 0
  unit: runs
  reference_answer: 'Each run halves the suspects: 100, 50, 25, 13, 7, 4, 2, 1. That is 7 runs, since 2 to the power
    6 is only 64.'
  difficulty: 3
---

## Fifty years later {#theory-scope}
<!-- locator: Idea 1 -->
<!-- concept: theory-scope -->
<!-- level: beginner -->

A lamp lights up part of a room. This theory is such a lamp.

It shows clearly how somebody works on a new problem with clear rules: step by step, with a small memory, looking only where it seems promising.

It shows less of the rest. How does a good idea suddenly appear? What do ten years of practice change? How does a team agree on what the problem is?

A theory with clear limits is worth more than one that claims to explain everything.

<!-- level: intermediate -->

**What has lasted**: people do not try everything. They search selectively, within the limits of a small memory, in their own version of the task.

**What was missing or changed**:

- The theory was tested closely on three tasks, all with clear rules, as the authors said themselves.
- It begins when the problem space is there. Where does the space come from?
- Experts rely more on knowledge than on general methods.
- With **insight** problems, people do not feel themselves getting warmer before the answer appears.

**In AI**, search is alive. AlphaGo joined a tree search with networks that suggest moves and judge positions. In 2023, "Tree of Thoughts" let a language model explore several lines and drop poor ones, with reference to Newell and Simon.

<!-- level: advanced -->

On insight, Metcalfe and Wiebe (1987) asked people again and again how close they felt. With algebra the feeling rose bit by bit. With insight problems it stayed low until just before the solution. Simon's side replied that a search among representations can feel sudden from the inside.

Embodied approaches object to the frame itself: much of our thinking happens with hands, tools and other people, not in an inner space.

In their Turing lecture the authors also doubted that brute force was a promising way to play chess. In 1997 the chess computer Deep Blue, which relied on massive search, beat the world champion. That is no evidence about people, but it corrects the forecast.

In the Tree of Thoughts study, success on one number puzzle rose from 4 to 74 per cent. The price was 5 to 100 times as much generated text, and there was little gain on tasks the model could already do.


## Your bug is a problem space {#debugging-as-search}
<!-- locator: Idea 2 -->
<!-- concept: debugging-as-search -->
<!-- level: beginner -->

"It worked on Monday. Now it does not." In between there were 8 changes.

You could read all 8. Or you test the program with only the first 4. Does it work? Then the fault is in the later 4. Two more tests, and you have it.

You just used this whole pathway. You had a state (what you know), an operator (a test), and a goal. And you did not look everywhere. You chose the test that rules out *most*.

<!-- level: intermediate -->

A bug as a problem space: the **state** is what you know, an **operator** is a test or a change, and the **goal** is that all the tests pass and you know why.

- **Define it**: which input gives which wrong output? Make it happen again.
- **Search selectively**: choose tests that exclude half. Among 1,024 changes, 10 tests find the one that broke the program. `git bisect` does this for you.
- **Work on differences**: what differs between the case that works and the case that fails?
- **Spare your memory**: write down each test and its result.
- **Stuck?** Change the representation. Draw the data, or explain the code aloud.

<!-- level: advanced -->

The traps are familiar as well. Changing lines at random until the message disappears is hill climbing with a poor measure. Fixing a second thing on the way opens a subgoal that you may never close. And if your space lacks the true cause ("it cannot be the library"), no search inside it will succeed.

Halving assumes that one change turned "works" into "fails", and that the test gives the same answer each time. An error that comes and goes needs many runs per test.

When you have found it, use one more minute. What did it look like, and what was the cause? This is a new if-then rule. Means-ends analysis solves the bug, but it teaches you little by itself, as Sweller warned. Experts are people who have collected such patterns for years.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Problems with Problem Solving](https://docs.lib.purdue.edu/jps/vol5/iss1/7/), Stellan Ohlsson (2012), free to read: what lasted and what did not.
- [Intuition in insight and noninsight problem solving](https://doi.org/10.3758/BF03197722), Metcalfe and Wiebe, Memory and Cognition (1987).
- [Embodied Cognition](https://plato.stanford.edu/entries/embodied-cognition/), Stanford Encyclopedia of Philosophy.
- [Tree of Thoughts](https://arxiv.org/abs/2305.10601), Yao and others (2023), and [AlphaGo](https://research.google/pubs/mastering-the-game-of-go-with-deep-neural-networks-and-tree-search/), Silver and others (2016).
- [git bisect](https://git-scm.com/docs/git-bisect), the documentation of the tool that halves the search.
