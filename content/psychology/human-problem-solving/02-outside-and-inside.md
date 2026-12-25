---
slug: outside-and-inside
title: The task and your version of it
objectives:
- Separate what the task demands from what the solver adds
- Describe a puzzle by states, operators and a goal
concepts:
- task-environment
- problem-space
exercises:
- key: task-environment-recall-1
  concept: task-environment
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the task environment?
  options:
  - text: The task itself, with its rules and goal
    correct: true
  - text: The room in which somebody works
    note: The word "environment" misleads here. It means the structure of the task.
  - text: What the solver believes about the task
    note: That is the solver's own version, called the problem space.
  reference_answer: It is the same for everybody who is given the task.
  difficulty: 1
- key: task-environment-recall-2
  concept: task-environment
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Many people solve a puzzle in the same order. What does this mainly tell you about?
  options:
  - text: The puzzle
    correct: true
  - text: The intelligence of these people
    note: Bright and less bright solvers may all be led along one path.
  - text: Their mood on that day
    note: Moods differ. The order was the same.
  reference_answer: The puzzle allows some steps only after others, and people adapt to it.
  difficulty: 1
- key: task-environment-apply-1
  concept: task-environment
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Nine out of ten learners get stuck at step 4 of your tutorial. What should you examine first?
  options:
  - text: Step 4
    correct: true
  - text: The memory of the nine learners
    note: They are nine different people. What they share is the tutorial.
  - text: The one learner who got through
    note: Interesting, but what the nine share comes first.
  reference_answer: Behaviour that people share points to the task.
  difficulty: 2
- key: problem-space-recall-1
  concept: problem-space
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an operator do in a problem space?
  options:
  - text: It turns one state into another
    correct: true
  - text: It checks whether the goal is reached
    note: That is the test for the goal.
  - text: It is the person who solves the problem
    note: The word means an action here, not a person.
  reference_answer: Filling a jug, moving a piece and adding a column are operators.
  difficulty: 1
- key: problem-space-recall-2
  concept: problem-space
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Whose version of the task is the problem space?
  options:
  - text: The solver's
    correct: true
  - text: The one of an all-knowing observer
    note: That is the task environment.
  - text: The one that is printed on the page
    note: The text is only the raw material for it.
  reference_answer: Two people can have different spaces for one task.
  difficulty: 1
- key: problem-space-apply-1
  concept: problem-space
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Whole litres only: the large jug can hold 0 to 4 litres, the small one 0 to 3. How many pairs of contents
    can you write down?'
  answer: 20
  tolerance: 0
  reference_answer: 'Five times four. Not all of them can be reached from two empty jugs: only 14 can.'
  difficulty: 2
- key: problem-space-connect-1
  concept: problem-space
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Somebody says "this puzzle cannot be solved", but it can. What may have happened, in the terms of this
    lesson?
  options:
  - text: Their problem space lacks an operator
    correct: true
  - text: The task environment has changed
    note: The task is the same as before.
  - text: The puzzle has too many solutions
    note: Then it would be easier to solve, not impossible.
  reference_answer: The task allows a move that they have not thought of.
  difficulty: 3
- key: task-environment-do-1
  concept: task-environment
  kind: check
  dimension: application
  format: sort
  prompt: Fresh snow lies in a park, and people have left tracks. Which tracks tell you about the park, and which
    about one person?
  groups:
    About the park:
    - All the tracks bend round the pond
    - All the tracks meet at the only bridge
    About one person:
    - One track turns back to a dropped glove
    - One track runs in a circle, just for fun
  reference_answer: What everybody does is mostly due to the ground. What only one does is due to that person.
  difficulty: 2
- key: task-environment-do-2
  concept: task-environment
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the rule for watching people at work.
  text: If nearly everybody takes the same steps, look first at the {{task}}. If people differ on the same task,
    look at the {{people}}. This works because people {{adapt}} to what they face.
  decoys:
  - weather
  - sleep
  reference_answer: Behaviour shows the task and the person together. Comparing people separates the two.
  difficulty: 2
- key: task-environment-solve-3
  concept: task-environment
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report about a web form. Find the conclusion that does not follow, and fix it.
  lines:
  - The form asks for the month first, and then for the day.
  - Nine out of ten visitors type the day first.
  - So visitors are careless.
  - We will change the form and count again.
  wrong: 2
  fix: So the form misleads its visitors.
  decoys:
  - So visitors need a longer manual.
  - So the tenth visitor has cheated.
  reference_answer: Nine different people make one and the same mistake. What they share is the form.
  difficulty: 2
- key: problem-space-do-1
  concept: problem-space
  kind: check
  dimension: application
  format: order
  prompt: You have a 3 litre jug and a 4 litre jug, both empty and without marks, and a tap. You want exactly 2
    litres. Put the steps in order.
  items:
  - Fill the small jug at the tap
  - Pour all of it into the large jug
  - Fill the small jug at the tap a second time
  - Pour from the small jug until the large one is full
  - 'Read the result: 2 litres are left in the small jug'
  reference_answer: The large jug has room for only 1 more litre, so 2 of the 3 stay behind.
  difficulty: 2
- key: problem-space-do-2
  concept: problem-space
  kind: check
  dimension: application
  format: sort
  prompt: The puzzle with the jugs has three kinds of parts. Which is which?
  groups:
    State:
    - The large jug holds 3 litres, the small one is empty
    Operator:
    - Fill the small jug
    - Pour from the large jug into the small one
    Goal:
    - One of the jugs holds exactly 2 litres
  reference_answer: A state is how things stand. An operator leads from one state to the next.
  difficulty: 2
- key: problem-space-solve-3
  concept: problem-space
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The program collects all the states it can reach, one step further each time. Fill the gaps so that it
    prints 4, the fewest steps to 2 litres.
  code: true
  text: |-
    def moves(a, b):
        p, q = min(a, 3 - b), min(b, 4 - a)
        return [(4, b), (a, 3), (0, b), (a, 0), (a - p, b + p), (a + q, b - q)]
    start = {{(0, 0)}}
    seen = {start}
    for step in range(1, 9):
        seen = seen | {t for s in seen for t in moves(*s)}
        if any({{2}} in s for s in seen):
            print({{step}})
            break
  decoys:
  - (3, 3)
  - '5'
  - seen
  reference_answer: Both jugs are empty at the start, and any state with a 2 in it is a goal.
  difficulty: 3
- key: task-environment-distinguish-1
  concept: task-environment
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Four friends solve a river crossing puzzle with a small boat. Which statements belong to the task itself,
    and which to one solver's version of it?
  groups:
    The task itself:
    - The boat holds two at most
    - Everyone must end on the far bank
    One solver's version:
    - Ben thinks that nobody may row back
    - Ana has not thought of rowing back alone
  replies:
  - piece: The boat holds two at most
    note: A rule that binds all four of them.
  - piece: Everyone must end on the far bank
    note: The goal as it was set, the same for everyone.
  - piece: Ben thinks that nobody may row back
    note: No rule says so. Ben has added it.
  - piece: Ana has not thought of rowing back alone
    note: The move is allowed, but it is missing from Ana's space.
  reference_answer: The task environment is the same for all four. The problem space is each solver's own version,
    gaps included.
  difficulty: 3
- key: task-environment-transfer-1
  concept: task-environment
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Two cashiers ring up goods. With a screen that shows every price, both work equally fast and in the same
    way. Where would differences between them most likely show?
  options:
  - text: When prices must be kept in their heads
    correct: true
  - text: When the screen shows prices more clearly
    note: That makes it even easier to adapt, so they look more alike.
  - text: When they are watched for twice as long
    note: More of the same task shows more of the same adapted behaviour.
  reference_answer: When the task is easy to adapt to, both look alike. Only a task that presses against a limit,
    such as memory, lets the inside show.
  difficulty: 3
- key: problem-space-distinguish-1
  concept: problem-space
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'The puzzle: with six matches, make four triangles whose sides are each one whole match. It can be solved only by building upwards, as
    a pyramid.'
  text: |-
    Ines tries flat shapes only, one careful
    shape after another. Their space
    {{lacks the solution}}.

    Omar knows that sticks may stand up, but
    builds the same shape again and again.
    Omar searches {{a good space badly}}.

    For Ines, the remedy is to {{change the representation}}.
  decoys:
  - try more flat shapes
  - has too many states
  replies:
  - piece: try more flat shapes
    note: No number of flat shapes gives four triangles from six matches.
  - piece: has too many states
    note: Flat work fails because the answer is not in it, however many states there are.
  reference_answer: Ines searches a space that does not hold the solution. Omar searches the right space, but badly.
  difficulty: 3
- key: problem-space-transfer-1
  concept: problem-space
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A counter shows 2. One button doubles it. The other button subtracts 3. The goal is to show 23. What is
    the fewest number of presses?
  answer: 6
  tolerance: 0
  unit: presses
  reference_answer: '2 → 4 → 8 → 16 → 13 → 26 → 23: six presses. The states are the numbers, and the buttons are
    the operators.'
  difficulty: 3
---

## Look at the ground first {#task-environment}
<!-- locator: Idea 1 -->
<!-- concept: task-environment -->
<!-- level: beginner -->

Snow lies in a park. In the evening you see the tracks of a hundred people. They all bend at the same spot.

Are a hundred people alike? Perhaps. But look at the spot: there is a pond.

The bend tells you about the *park*. One lonely track that wanders off to a bench tells you about a *person*.

It is the same with problems. If everybody gets stuck in the same place, look at the problem first.

<!-- level: intermediate -->

The **task environment** is the task as it really is: its rules, the possible moves and the goal. Think of it as described by somebody who can see everything.

People adapt to the task. So much of their behaviour is a picture of the task and not of themselves.

One of the authors' puzzles was the sum DONALD + GERALD = ROBERT, in which each letter stands for a digit. People found the digits in roughly the same order. They had not agreed on it. The sum allows some digits to be found only after others.

What is left over, the *differences* between people on one task, tells you about the people.

<!-- level: advanced -->

This has a surprising result: the better people adapt, the less you learn about them. Someone who walks round the pond shows that they can see a pond. Only when a task presses against a limit, for instance the size of short-term memory, does the inside show through.

It is also a warning for research and for design. If you test one task, you may take a feature of that task for a law of the mind.

Critics from ecological and embodied psychology go further. For them, person and surroundings form one system, and a task cannot be described apart from the one who acts in it. Newell and Simon keep the two apart, so that each can be studied by itself.


## A map made while walking {#problem-space}
<!-- locator: Idea 2 -->
<!-- concept: problem-space -->
<!-- level: beginner -->

You have a 4 litre jug and a 3 litre jug, without marks. You want exactly 2 litres.

At each moment you are somewhere: "3 in the large one, none in the small one". That is a **state**.

From there you can do certain things: fill, empty, pour over. Those are **operators**. Each leads to a new state.

You start with two empty jugs. The **goal** is any state with 2 litres in one jug.

States, operators, start, goal: this is a **problem space**. Solving means finding a way through.

<!-- level: intermediate -->

A **problem space** is the solver's own version of a task. It has

- **states**: what the solver knows, or how things stand, at one moment
- **operators**: steps that turn one state into another
- a **starting state** and a **goal**

With the two jugs there are 20 pairs of whole litres, from (0, 0) to (4, 3), and only 14 can be reached. The shortest way to 2 litres takes four steps.

Task environment and problem space are not the same. If you overlook that you may pour from one jug into the other, this operator is missing in *your* space. The task has a solution, but your version has none.

<!-- level: advanced -->

In a puzzle with jugs, a state is a state of the world. In the theory it is, more exactly, a **state of knowledge**: "E is even, and I have not looked at the second column yet". Two people in front of the same half-finished sum can be in different states.

Nobody has the whole space in their head. It is made as you go: you apply an operator, and a new state appears. The space is what *could* be reached.

This is why the theory explains a mistake in two ways. A solver may search a good space badly. Or they may search well in a space that lacks the solution. The remedy is different, and the second case leads to changing the representation, later in this pathway.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Human problem solving: The state of the theory in 1970](https://doi.org/10.1037/h0030806), Simon and Newell (1971), on task environments and problem spaces.
- [Problems as search](https://aima.cs.berkeley.edu/), the site of the textbook Artificial Intelligence: A Modern Approach, for the same idea in computer science.
