---
slug: goals-inside-goals
title: Goals inside goals
objectives:
- Turn a blocked step into a subgoal
- Explain what was general in the General Problem Solver, and what it lacked
concepts:
- subgoals
- general-problem-solver
exercises:
- key: subgoals-recall-1
  concept: subgoals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a subgoal arise?
  options:
  - text: When a useful step cannot be taken yet
    correct: true
  - text: When the main goal turns out to be wrong
    note: Then you need a new main goal, not a subgoal.
  - text: When there are too many possible steps
    note: That calls for a choice, not for a smaller goal.
  reference_answer: Making the step possible becomes the next goal.
  difficulty: 1
- key: subgoals-recall-2
  concept: subgoals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of several nested goals is finished first?
  options:
  - text: The one that was opened last
    correct: true
  - text: The main goal, because it matters most
    note: It has to wait for all the others.
  - text: The one that is easiest
    note: The order follows from what depends on what.
  reference_answer: You go back up in the opposite order.
  difficulty: 1
- key: subgoals-apply-1
  concept: subgoals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tower of $n$ discs needs $2^n - 1$ moves. How many moves does a tower of 5 discs need?
  answer: 31
  tolerance: 0
  unit: moves
  reference_answer: 'Each further disc means: move the smaller tower twice, plus one move. 1, 3, 7, 15, 31.'
  difficulty: 2
- key: general-problem-solver-recall-1
  concept: general-problem-solver
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What was general in the General Problem Solver?
  options:
  - text: The method
    correct: true
  - text: The knowledge about each task
    note: This had to be supplied for each kind of task.
  - text: The kind of computer it ran on
    note: The name is about problems, not machines.
  reference_answer: One way of searching, with a new table for each kind of task.
  difficulty: 1
- key: general-problem-solver-recall-2
  concept: general-problem-solver
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What did people have to give GPS for a new kind of task?
  options:
  - text: Its objects and operators
    correct: true
  - text: A list of all the solutions
    note: Then there would be nothing left to solve.
  - text: A new search method
    note: The method stayed the same. That was the point.
  reference_answer: It also got a table that links differences to operators.
  difficulty: 1
- key: general-problem-solver-apply-1
  concept: general-problem-solver
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: How does an experienced electrician probably find an ordinary fault?
  options:
  - text: By recognising the signs and going straight to it
    correct: true
  - text: By listing each difference from a working house
    note: This general method would be slow. Experts know typical faults.
  - text: By testing all the wires in alphabetical order
    note: Nobody with experience searches like this.
  reference_answer: In a familiar field, knowledge replaces much of the search.
  difficulty: 2
- key: general-problem-solver-connect-1
  concept: general-problem-solver
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why did GPS need subgoals as well as differences?
  options:
  - text: Often the fitting operator cannot be used yet
    correct: true
  - text: Without them it could not compare two states
    note: Comparing works without subgoals.
  - text: Subgoals save it from having to know operators
    note: It still needs the operators, one for each difference.
  reference_answer: The difference names the tool. The subgoal makes the tool usable.
  difficulty: 3
- key: subgoals-do-1
  concept: subgoals
  kind: check
  dimension: application
  format: order
  prompt: You have an online interview, and your laptop is empty. Put the thoughts in order, from the goal to the
    thing that you do first.
  items:
  - The laptop must run for the interview
  - So I need the charger, which is at the office
  - To get to the office, I need my bike
  - The bike has a flat tyre, so I must find the pump
  reference_answer: Each step that is blocked creates a smaller goal. You do the last one first.
  difficulty: 2
- key: subgoals-do-2
  concept: subgoals
  kind: check
  dimension: application
  format: blanks
  prompt: Three discs lie on peg A, the largest at the bottom. They must go to peg C, one at a time, and never a
    larger one on a smaller one.
  text: First bring the two smaller discs to peg {{B}}. Now the {{largest}} disc can move to its place. At the end,
    bring the two smaller discs to peg {{C}}.
  decoys:
  - A
  - smallest
  reference_answer: '"Get the two small ones out of the way" is a subgoal. Without it, the largest disc cannot move.'
  difficulty: 2
- key: subgoals-solve-3
  concept: subgoals
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'The function counts the moves for a tower of discs: the smaller tower moves, then one disc, then the
    smaller tower again. Fill the gaps so that it prints 7 for three discs.'
  code: true
  text: |-
    def moves(n):
        if n == {{0}}:
            return 0
        return moves({{n - 1}}) + {{1}} + moves(n - 1)
    print(moves(3))
  decoys:
  - '2'
  - n + 1
  reference_answer: Moving the smaller tower is the subgoal. It comes twice, once before and once after the large
    disc.
  difficulty: 3
- key: general-problem-solver-do-1
  concept: general-problem-solver
  kind: check
  dimension: application
  format: sort
  prompt: Which advice helps with almost any problem, and which only in one field?
  groups:
    Almost any problem:
    - Ask what is still missing
    - If you are stuck, go back a step
    Only in one field:
    - Bishops move along diagonals
    - Bread dough needs yeast in order to rise
  reference_answer: The first kind is general, but does not take you far. The second kind takes you far, but only
    in its place.
  difficulty: 2
- key: general-problem-solver-do-2
  concept: general-problem-solver
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea behind GPS, the General Problem Solver.
  text: GPS had one general {{method}}. For each new kind of task, people supplied the {{objects and operators}}.
    It worked for puzzles with clear rules, but not for {{everyday life}}.
  decoys:
  - satellites
  - simple logic proofs
  reference_answer: Keeping method and knowledge apart was the new idea. Too little knowledge was the weak point.
  difficulty: 2
- key: general-problem-solver-solve-3
  concept: general-problem-solver
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A tiny planner. Fill the gaps so that it prints `['kettle on', 'hot water', 'tea']`.
  code: true
  text: |-
    needs = {"tea": "hot water", "hot water": "kettle on", "kettle on": "power"}
    def plan(goal, have):
        if {{goal in have}}:
            return []
        return plan({{needs[goal]}}, have) + {{[goal]}}
    print(plan("tea", ["power"]))
  decoys:
  - goal
  - '[have]'
  reference_answer: If you have it, there is nothing to do. If not, first plan what it needs, then add the goal
    itself.
  difficulty: 3
- key: subgoals-distinguish-1
  concept: subgoals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Your goal is to cook a curry tonight. Name what each thought does.
  text: |-
    No rice at home, so: get rice.
    This is {{a subgoal}}.

    Too tired, so: order a pizza instead.
    This is {{a new main goal}}.

    Knife and onion are ready, so: chop.
    This is {{a step you can take now}}.
  decoys:
  - the end of all goals
  - a dead end
  replies:
  - piece: the end of all goals
    note: There is still something to reach in every case.
  - piece: a dead end
    note: None of the three leads nowhere.
  reference_answer: A subgoal serves the old goal. Giving up the old goal for another is not a subgoal.
  difficulty: 3
- key: subgoals-transfer-1
  concept: subgoals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A work log. Find the step that risks losing sight of the main goal, and fix it.
  lines:
  - 'Main goal: send the invoice to a client.'
  - Their address is missing, so find it.
  - While there, sort out all other addresses.
  - Go back and send the invoice.
  wrong: 2
  fix: With the address found, stop looking.
  decoys:
  - While there, sort out only old addresses.
  - Drop the invoice until all lists are tidy.
  replies:
  - piece: While there, sort out only old addresses.
    note: It is still a new job that the invoice does not need.
  - piece: Drop the invoice until all lists are tidy.
    note: This gives up the main goal for a side job.
  reference_answer: Close a subgoal before you open a neighbour of it, or the main goal can slip away.
  difficulty: 3
- key: general-problem-solver-distinguish-1
  concept: general-problem-solver
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: GPS is set to work on the Tower of Hanoi. Which things are part of its general method, and which did people
    supply for this task?
  groups:
    General method:
    - Compare the present state with the goal
    - Make a blocked operator the next goal
    Supplied for the task:
    - The three pegs and the discs
    - Which move helps with which difference
  replies:
  - piece: Compare the present state with the goal
    note: This is done for any task.
  - piece: Make a blocked operator the next goal
    note: Setting up subgoals does not depend on discs or pegs.
  - piece: The three pegs and the discs
    note: These are the objects of this puzzle.
  - piece: Which move helps with which difference
    note: The table is written for each kind of task.
  reference_answer: The method stays the same from task to task. Objects, operators and the table of differences
    are supplied anew.
  difficulty: 3
- key: general-problem-solver-transfer-1
  concept: general-problem-solver
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: |-
    The small planner gets a new table. What number does it print?

    ```python
    needs = {"sent": "signed",
             "signed": "printed",
             "printed": "ink",
             "ink": "order"}

    def plan(goal, have):
        if goal in have:
            return []
        first = plan(needs[goal], have)
        return first + [goal]

    print(len(plan("sent", ["ink"])))
    ```
  answer: 3
  tolerance: 0
  reference_answer: The plan is printed, signed, sent. Ink is already there, so nothing is planned for it. The same
    function handles a new task.
  difficulty: 3
---

## Before that, I need... {#subgoals}
<!-- locator: Idea 1 -->
<!-- concept: subgoals -->
<!-- level: beginner -->

You have an online interview, and your laptop is empty. So you need the charger. It is at the office. So you need your bike. It has a flat tyre. So you need the pump.

You stand in the cellar pumping up a tyre, because of an interview.

Each "so I need" made a new, smaller goal: a **subgoal**. You finish the last one first, then the one before, all the way back.

The danger: with the pump in your hand, you may forget what it was all for.

<!-- level: intermediate -->

If an operator cannot be applied yet, do not drop it. Make "get it ready" your next goal. This is a **subgoal**.

The Tower of Hanoi is a pure example. A stack of discs has to go from peg A to peg C, one disc at a time, and never a larger one on a smaller one. To move the largest disc, all the others must be out of the way, on peg B. That is a subgoal. For it, the next largest must move, and so on.

```python
def move(n, a, b, c):
    if n > 0:
        move(n - 1, a, c, b)
        print(a, "to", c)
        move(n - 1, b, a, c)

move(2, "A", "B", "C")
```

It prints `A to B`, `A to C` and `B to C`.

<!-- level: advanced -->

The open goals form a **stack**: last in, first out. A program keeps a stack of any depth without effort. For a person, each open goal takes space in short-term memory, together with the place where to go on.

So the number of open goals is one reason why a problem is hard. In 1991, Kotovsky and Kushmerick modelled people on variants of the Tower of Hanoi, with a very tight working memory. The model reproduced which versions were harder, and even pauses within the solution.

Practical advice follows. Write down the main goal before you go down. Close a subgoal before you open a neighbour. When you come back up, ask whether the main goal still needs what you have just made.


## One method for everything? {#general-problem-solver}
<!-- locator: Idea 2 -->
<!-- concept: general-problem-solver -->
<!-- level: beginner -->

Some knowledge works everywhere: "What is missing? What could fix it?" Some works only in one place: "Bishops move along diagonals."

In 1957 Newell, Shaw and Simon began a program that kept the two apart. It had *one* method, the general one. The special knowledge was handed to it for each task.

They called it the **General Problem Solver**, or GPS. It has nothing to do with satellites.

It solved puzzles and proofs. It did not solve everyday life.

<!-- level: intermediate -->

**GPS** used means-ends analysis and subgoals. For a new kind of task, people gave it the objects, the operators, and a table that says which operator helps with which difference. The method stayed the same.

A tiny version, where every goal has one thing that it needs first:

```python
needs = {"tea": "hot water", "hot water": "kettle on"}

def plan(goal, have):
    if goal in have:
        return []
    return plan(needs[goal], have) + [goal]

print(plan("tea", ["kettle on"]))
```

It prints `['hot water', 'tea']`. Change the table, and the same function plans something else.

GPS worked on tasks with clear rules. In larger ones it drowned in possibilities.

<!-- level: advanced -->

General methods are **weak** methods: they apply everywhere, because they assume almost nothing, and for the same reason they do not get far on hard problems. Strong methods need knowledge of the field.

The authors changed their own view. By 1971 they wrote that finding and reducing differences was one special case of something wider: drawing information from the problem to guide search.

Research on experts pointed the same way. In physics problems, novices tended to work backwards from the unknown, much like GPS. Experts worked forwards from what was given, since they recognised the type of problem. For everyday problems in their own field, experts seem to need little means-ends analysis.

The separation of method and knowledge lived on, in planning programs such as STRIPS and in Soar, a model of the mind that Newell worked on later.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Report on a General Problem-Solving Program](https://purl.stanford.edu/cq467bm9495), Newell, Shaw and Simon (1958), in the Stanford archive.
- [Expert and Novice Performance in Solving Physics Problems](https://doi.org/10.1126/science.208.4450.1335), Larkin, McDermott, D. Simon and H. Simon, Science (1980).
