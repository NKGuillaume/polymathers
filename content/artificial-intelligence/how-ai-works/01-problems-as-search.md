---
slug: problems-as-search
title: Solving problems by searching
objectives:
- Describe a puzzle as states, moves and a goal
- Say what a good heuristic must do
concepts:
- state-space-search
- heuristic-search
exercises:
- key: state-space-search-recall-1
  concept: state-space-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does breadth-first search explore first?
  options:
  - text: The states fewest steps from the start
    correct: true
  - text: One path as deep as it goes
    note: That is depth-first search.
  - text: The states that look closest to the goal
    note: That needs an estimate of distance, which plain breadth-first search does not have.
  reference_answer: It spreads out evenly from the start, like a ripple.
  difficulty: 1
- key: state-space-search-recall-2
  concept: state-space-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a state, in a search problem?
  options:
  - text: One possible situation of the problem
    correct: true
  - text: One possible move
    note: A move is an action. It leads from one state to another.
  - text: The rule that says when to stop
    note: That is the goal test.
  reference_answer: In a sliding puzzle, each arrangement of the tiles is one state.
  difficulty: 1
- key: state-space-search-apply-1
  concept: state-space-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each position in a puzzle allows 3 moves. Roughly how many different move sequences of length 5 are there?
  answer: 243
  tolerance: 0
  unit: sequences
  reference_answer: 'There are 3 choices at each of 5 steps: $3^5 = 243$. At 20 steps it would be about 3.5 billion.'
  difficulty: 2
- key: state-space-search-apply-2
  concept: state-space-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You need a route with the fewest changes on a metro map, and memory is not a problem. Which search suits?
  options:
  - text: Breadth-first, counting each line as one step
    correct: true
  - text: Depth-first, since it reaches the goal sooner
    note: It might, but the first route it finds can have many needless changes.
  - text: Either, since both find the shortest route
    note: Depth-first gives no such guarantee.
  reference_answer: Breadth-first finds a path with the fewest steps, so choose steps that match what you want to
    minimise.
  difficulty: 3
- key: heuristic-search-recall-1
  concept: heuristic-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a heuristic estimate in search?
  options:
  - text: The cost remaining to reach the goal
    correct: true
  - text: The cost already spent to get here
    note: That is $g$, which is known exactly and need not be estimated.
  - text: The number of states in the problem
    note: That affects how hard the search is, but it is not what guides it.
  reference_answer: It is a guess about what lies ahead.
  difficulty: 1
- key: heuristic-search-recall-2
  concept: heuristic-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is A* guaranteed to find a cheapest path?
  options:
  - text: When its heuristic never overestimates
    correct: true
  - text: When its heuristic is quick to compute
    note: Speed helps, but a fast heuristic that overestimates can miss the best path.
  - text: When there is only one path
    note: Then any search would do. The guarantee covers problems with many paths.
  reference_answer: An admissible heuristic is optimistic, so A* never wrongly dismisses the best route.
  difficulty: 1
- key: heuristic-search-apply-1
  concept: heuristic-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: State X has cost so far 6 and estimate 5. State Y has cost so far 3 and estimate 9. State Z has cost so
    far 8 and estimate 2. Which does A* expand first?
  options:
  - text: Z
    correct: true
  - text: X
    note: X has $f = 6 + 5 = 11$, but Z has $f = 8 + 2 = 10$.
  - text: Y
    note: Y is cheapest so far, but its $f = 3 + 9 = 12$ is the largest.
  reference_answer: 'A* picks the smallest $g + h$: X is 11, Y is 12 and Z is 10.'
  difficulty: 2
- key: heuristic-search-apply-2
  concept: heuristic-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Someone doubles a perfectly good road-distance heuristic to make A* faster. What is the likely result?
  options:
  - text: It explores less, but may return a longer route
    correct: true
  - text: It explores less, and still returns the shortest route
    note: The doubled value can overestimate, so the guarantee is lost.
  - text: It explores more, since the numbers are larger
    note: Larger estimates pull the search harder towards the goal, which usually means exploring less.
  reference_answer: 'This is a known trade: speed for a possibly worse route.'
  difficulty: 3
- key: heuristic-search-connect-1
  concept: heuristic-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A* uses $h = 0$ for every state. How does it behave?
  options:
  - text: It is slower, but still finds a best path
    correct: true
  - text: It fails, since it needs an estimate
    note: Zero is an estimate. It never overestimates, so the guarantee holds.
  - text: It becomes greedy and rushes to the goal
    note: Greedy search uses $h$ alone. With $h = 0$ only the cost so far matters.
  reference_answer: 'With no sense of direction, $f = g$, so A* turns into uniform-cost search: correct but slow.'
  difficulty: 3
- key: state-space-search-do-1
  concept: state-space-search
  kind: check
  dimension: application
  format: blanks
  prompt: Turn a sliding puzzle into a map.
  text: Each arrangement of tiles is a {{place}}. Each slide is a {{step}}. Solving the puzzle means finding a {{route}}
    to the tidy arrangement.
  decoys:
  - tile
  - guess
  - score
  reference_answer: AI people call these states, actions and paths. The words change but the map is the same.
  difficulty: 2
- key: state-space-search-do-2
  concept: state-space-search
  kind: check
  dimension: application
  format: order
  prompt: Put the steps of a simple search in order.
  items:
  - Start from where you are now
  - List the places one step away
  - Check whether one of them is the goal
  - If not, explore onwards from those places
  reference_answer: Search repeats the same small routine until it reaches the goal or runs out of places.
  difficulty: 2
- key: state-space-search-solve-3
  concept: state-space-search
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A robot has to cross a room to a door. What is each of these in the search?
  groups:
    A state:
    - The robot at square B4
    - The robot at the door
    An action:
    - Move one square left
    - Turn to face north
  reference_answer: States are the situations you can be in. Actions take you from one to another.
  difficulty: 2
- key: heuristic-search-do-1
  concept: heuristic-search
  kind: check
  dimension: application
  format: sort
  prompt: You are driving to a town in the north. Which are useful heuristics, and which are not?
  groups:
    Useful guess:
    - Straight-line distance to the town
    - Number of junctions left on the map
    No help:
    - The colour of the road signs
    - How long you have owned the car
  reference_answer: A heuristic estimates how far there is left to go. It can be rough, but it has to say something
    about the goal.
  difficulty: 2
- key: heuristic-search-do-2
  concept: heuristic-search
  kind: check
  dimension: application
  format: fix
  prompt: One line in this description of heuristics is wrong. Find it and fix it.
  lines:
  - A heuristic guesses how far there is left to go.
  - It helps the search try promising routes first.
  - It is always exactly right.
  - It cuts down how much has to be explored.
  wrong: 2
  fix: It can be wrong, but it usually saves work.
  decoys:
  - It has to be worked out by hand.
  - It works only for mazes.
  reference_answer: A guess that was always exact would mean that you already knew the way.
  difficulty: 2
- key: heuristic-search-solve-3
  concept: heuristic-search
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A search must reach the tower. These are the straight-line distances left from four streets. In what order
    should it try them?
  items:
  - Mill Street, 200 m left
  - Park Road, 450 m left
  - High Street, 600 m left
  - Bridge Lane, 900 m left
  reference_answer: A search guided by a heuristic tries the place that looks closest to the goal first.
  difficulty: 2
- key: state-space-search-distinguish-1
  concept: state-space-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: In a search, A leads to B and C. B leads to D, and C leads to E. Put the states in the order in which **breadth-first** search visits them, taking neighbours in alphabetical order.
  items:
  - State A
  - State B
  - State C
  - State D
  - State E
  replies:
  - piece: State D
    before: State C
    note: Going down to D before trying C is depth-first. C is only one step from A, D is two.
  - piece: State E
    before: State D
    note: Both are two steps away. D was found first, through B, so it comes first.
  reference_answer: Breadth-first finishes every state one step away before any state two steps away.
  difficulty: 3
- key: state-space-search-transfer-1
  concept: state-space-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You have a 3 litre jug, a 5 litre jug and a tap. A move fills one jug, empties one jug, or pours one into the other until the first is empty or the second is full. What is the fewest moves that leave exactly 4 litres in a jug?
  answer: 6
  tolerance: 0
  unit: moves
  reference_answer: 'Each pair of amounts is a state, and breadth-first search finds 6 moves. One route, as (3 litre, 5 litre): (0,5), (3,2), (0,2), (2,0), (2,5), (3,4).'
  difficulty: 3
- key: heuristic-search-distinguish-1
  concept: heuristic-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'Four states wait to be expanded. Each is shown as cost so far + estimate to the goal: P is 5 + 5, Q is 9 + 3, R is 1 + 12 and S is 6 + 8. Which does each search expand first?'
  text: Greedy search expands {{Q}}, uniform-cost search expands {{R}}, and A* expands {{P}}.
  decoys:
  - S
  replies:
  - piece: S
    note: S is not lowest by cost so far (6), by estimate (8) or by the sum (14).
  - piece: P
    gap: 1
    note: P has the lowest sum, but greedy looks at the estimate alone, and Q's is lower.
  - piece: R
    gap: 1
    note: R has the lowest cost so far, but the largest estimate.
  - piece: P
    gap: 2
    note: Uniform-cost ignores the estimate. R has cost only 1 so far.
  - piece: Q
    gap: 3
    note: 'A* adds both parts: Q comes to 12, P to 10.'
  reference_answer: Greedy takes the lowest estimate (Q, 3), uniform-cost the lowest cost so far (R, 1), and A* the lowest sum (P, 10).
  difficulty: 3
- key: heuristic-search-transfer-1
  concept: heuristic-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: In a word ladder, each move changes **one** letter and must give a real word, and every move costs 1. You estimate the moves left to the target word. Which estimates can never be too high?
  groups:
    Never too high:
    - Letters that differ from the target
    - Always 0
    Can be too high:
    - Twice the letters that differ
    - The length of the word
  replies:
  - piece: Letters that differ from the target
    note: One move changes one letter, so every difference needs a move of its own.
  - piece: Always 0
    note: Zero can never be more than the true number of moves. It just gives no direction.
  - piece: Twice the letters that differ
    note: A word one move from the target would be given 2.
  - piece: The length of the word
    note: Next to the target, one move is left, not as many as there are letters.
  reference_answer: Each move fixes at most one differing letter, so you need at least as many moves as there are differences.
  difficulty: 3
---

## Every puzzle is a map {#state-space-search}
<!-- locator: Idea 1 -->
<!-- concept: state-space-search -->
<!-- level: beginner -->

Think of a maze. You stand somewhere, you can move in a few directions, and you want to reach the exit.

Many problems are mazes in disguise. In a sliding puzzle, each arrangement of tiles is a "place", and each slide is a "step". Solving it means finding a route from the messy place to the tidy one.

Early AI was built on this idea. If a computer can list the places and the steps, it can explore until it finds the way.

The trouble is size. Chess has more possible games than there are atoms in the visible universe.

<!-- level: intermediate -->

To state a problem as search, you need four things:

- the **initial state**
- the **actions** available in each state
- a **goal test**
- a **cost** for each action

The states and actions form a graph. Two basic ways to explore it:

- **Breadth-first**: try everything one step away, then two steps, and so on. It finds a path with the fewest steps, but must remember a great many states.
- **Depth-first**: follow one path as far as it goes, then back up. It needs little memory but may find a long path, or get lost in an endless one.

If each state has $b$ moves and the goal is $d$ steps away, there are about $b^d$ paths. With 10 moves and 6 steps that is already a million. This **combinatorial explosion** is the central problem of search.

<!-- level: advanced -->

Choosing the representation is often the real work. Describe the eight queens puzzle as placing queens anywhere on the board and there are over four billion arrangements. Place one per column and there are about 16 million; place one per row *and* column and there are 40,320. The puzzle is unchanged.

Breadth-first search keeps a queue and is optimal when all steps cost the same. Uniform-cost search (Dijkstra's algorithm) generalises it to unequal costs. Iterative deepening repeats depth-limited search with growing limits. It has the small memory of depth-first and the optimality of breadth-first, and wastes surprisingly little work, because most states are at the deepest level.

In a game an opponent chooses every second move. Minimax search assumes best play by both sides, and alpha-beta pruning skips branches that cannot affect the result, which in the best case doubles the depth reachable in the same time.


## A sense of direction {#heuristic-search}
<!-- locator: Idea 2 -->
<!-- concept: heuristic-search -->
<!-- level: beginner -->

You are walking to a tower that you can see in the distance. You do not try every street equally. You choose streets that head towards the tower.

That sense of direction is a **heuristic**: a quick guess at how far there is left to go. It might be wrong, since a street may be a dead end. But it saves you from exploring the whole town.

A sat nav does this. It explores roads that lead roughly your way first, and hardly looks at the rest of the country.

<!-- level: intermediate -->

A heuristic $h(n)$ estimates the cost from state $n$ to the goal. **A\*** search always expands the state with the smallest

$$
f(n) = g(n) + h(n)
$$

where $g(n)$ is the cost *so far*. It balances what you have spent against what you expect still to spend.

If you use $h$ alone (**greedy** search), you rush towards the goal and may take a poor route. If you use $g$ alone, you search evenly in all directions.

A\* is sure to find a cheapest path if $h$ **never overestimates**. On a road map, the straight-line distance works, as no road is shorter than that. Such a heuristic is called **admissible**.

<!-- level: advanced -->

Why does admissibility matter? Suppose that A\* is about to accept a path of cost $C$ when a cheaper one exists. Some state on the cheaper path is waiting, with $f = g + h$ no more than that path's true cost, and so less than $C$. A\* would have expanded that state first. An overestimate breaks this step.

If you keep a record of visited states and never reopen them, you need the stronger condition of **consistency**: $h(n) \le c(n, n') + h(n')$, a form of the triangle inequality.

Good heuristics often come from **relaxed problems**. Drop a rule and solve the easier version exactly. In a sliding puzzle, let tiles pass through one another and you get the Manhattan distance. The closer $h$ is to the true cost, the less you explore.

Modern systems learn the heuristic. AlphaGo combined tree search with neural networks that estimated which moves were promising and who was winning.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [AI4K12: Five Big Ideas](https://ai4k12.org/): a map of the field, made for schools.
- [Introduction to A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html) by Red Blob Games: interactive diagrams of search on a map.
