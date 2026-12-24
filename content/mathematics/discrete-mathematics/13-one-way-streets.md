---
slug: one-way-streets
title: One-way streets
objectives:
- Read a graph with arrows, and say who can reach whom
- Decide whether tasks that depend on each other can be put in order
concepts:
- directed-graphs
- acyclic-graphs
exercises:
- key: directed-graphs-recall-1
  concept: directed-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an arrow from A to B tell you about the way from B to A?
  options:
  - text: Nothing
    correct: true
  - text: There is an arrow from B to A as well
    note: It may exist, but it would be a second arrow of its own.
  - text: There is no way from B to A
    note: There may be a detour, or a second arrow.
  reference_answer: Each arrow stands for one direction only.
  difficulty: 1
- key: directed-graphs-recall-2
  concept: directed-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A directed graph has 4 vertices with the out-degrees 2, 1, 0 and 3. How many arrows does it have?
  answer: 6
  tolerance: 0
  unit: arrows
  reference_answer: Every arrow starts at exactly one vertex, so you just add. There is nothing to halve.
  difficulty: 1
- key: directed-graphs-apply-1
  concept: directed-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The arrows are A to B, B to C, C to A, C to D and E to C. Which vertex can reach all the others?
  options:
  - text: E
    correct: true
  - text: A
    note: From A you get to B, C and D, but no arrow leads to E.
  - text: D
    note: No arrow leaves D.
  reference_answer: E goes to C, and from there to A, D and B. No arrow comes back to E, so it is the only one.
  difficulty: 2
- key: directed-graphs-apply-2
  concept: directed-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a group of 8 people, everybody may follow everybody else. How many arrows are possible at most?
  answer: 56
  tolerance: 0
  unit: arrows
  reference_answer: 'Each of the 8 can follow 7 others: $8 \cdot 7 = 56$. For friendships, without a direction,
    it would be half of that.'
  difficulty: 2
- key: acyclic-graphs-recall-1
  concept: acyclic-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When can tasks that depend on each other be put in an order?
  options:
  - text: When no walk along the arrows leads back to its start
    correct: true
  - text: When each task depends on at most one other task
    note: Two tasks that wait for each other have one dependency each, and no order exists.
  - text: When there are fewer arrows between the tasks than tasks
    note: A cycle of two tasks among ten tasks already makes it impossible.
  reference_answer: A cycle is the only thing that can prevent it.
  difficulty: 1
- key: acyclic-graphs-recall-2
  concept: acyclic-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Shoes come after socks, shoes come after trousers, and the belt comes after trousers. Which order is allowed?
  options:
  - text: Trousers, belt, socks, shoes
    correct: true
  - text: Socks, belt, trousers, shoes
    note: The belt has to come after the trousers.
  - text: Trousers, shoes, belt, socks
    note: The shoes have to come after the socks.
  reference_answer: 'Check each arrow: the first thing must stand before the second.'
  difficulty: 1
- key: acyclic-graphs-apply-1
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A must come before B and before C. B and C must both come before D, and D before E. How many different
    orders are allowed?
  answer: 2
  tolerance: 0
  unit: orders
  reference_answer: 'Only B and C are free to change places: A, B, C, D, E and A, C, B, D, E.'
  difficulty: 2
- key: acyclic-graphs-apply-2
  concept: acyclic-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: There are arrows from A to B, from B to C and from A to C. Which new arrow makes an order impossible?
  options:
  - text: C to A
    correct: true
  - text: C to D
    note: D is new and leads nowhere, so there is no way back.
  - text: D to A
    note: D simply has to come first.
  reference_answer: 'With C to A you can go round: A, B, C, A.'
  difficulty: 2
- key: acyclic-graphs-connect-1
  concept: acyclic-graphs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: 'Five tasks have only one condition: A must come before B. In how many orders can you do them?'
  answer: 60
  tolerance: 0
  unit: orders
  reference_answer: 'Five tasks have $5! = 120$ orders. Swapping A and B pairs up the orders, and exactly one of
    each pair is allowed. So it is half: 60.'
  difficulty: 3
- key: directed-graphs-do-1
  concept: directed-graphs
  kind: check
  dimension: application
  format: sort
  prompt: Does the connection need an arrow?
  groups:
    An arrow, it has a direction:
    - Ana follows Ben
    - Page A links to page B
    - Program A needs library B
    No arrow, it holds both ways:
    - Ana and Ben are neighbours
    - Two countries share a border
  reference_answer: Ask whether the sentence is still true if you swap the two names.
  difficulty: 2
- key: directed-graphs-do-2
  concept: directed-graphs
  kind: check
  dimension: application
  format: blanks
  prompt: The arrows are A to B, A to C, B to C and C to B.
  text: |-
    {{2}} arrows leave A.
    {{0}} arrows arrive at A.
    So from B you {{cannot}} get to A.
  decoys:
  - '1'
  - '3'
  - can
  reference_answer: If no arrow arrives at a dot, nobody can reach it.
  difficulty: 2
- key: acyclic-graphs-do-1
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: order
  prompt: You bake a cake. The oven must be hot before you bake. You mix the dough before you fill the tin. The
    tin must be full before you bake. You put the icing on last. Read a possible order, beginning with the oven.
  items:
  - Switch on the oven
  - Mix the dough
  - Fill the tin
  - Bake
  - Put the icing on
  reference_answer: The oven could also be switched on later, as long as it is hot before you bake.
  difficulty: 2
- key: acyclic-graphs-do-2
  concept: acyclic-graphs
  kind: check
  dimension: application
  format: sort
  prompt: Is there an order in which every arrow points forward?
  groups:
    There is one:
    - A to B, B to C
    - A to B, A to C, B to C
    There is none:
    - A to B, B to A
    - A to B, B to C, C to A
  reference_answer: The last two contain a cycle, so everybody there waits for somebody else.
  difficulty: 2
- key: directed-graphs-distinguish-1
  concept: directed-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In a network where people *follow* each other, the average person follows 50 others. What is the average
    number of followers?
  options:
  - text: Also 50
    correct: true
  - text: More than 50, because famous people have millions of followers
    note: They pull the average up, but many people have almost none. The sums are equal.
  - text: Impossible to say without more information
    note: Each arrow leaves one person and arrives at one person. So the two sums are the same.
  reference_answer: Both sums are the number of arrows, and you divide both by the number of people. But the numbers
    can be spread very differently.
  difficulty: 3
- key: directed-graphs-transfer-1
  concept: directed-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You want to change a function and need to know everything that could break. An arrow from X to Y means
    that X calls Y. What do you look for?
  options:
  - text: All functions from which the arrows lead to yours, also by detours
    correct: true
  - text: All functions that can be reached from yours by following the arrows
    note: These are the ones that yours uses. They do not notice your change.
  - text: Only the functions that have an arrow leading straight to yours
    note: Their callers can break too, since they rely on a function that now behaves differently.
  reference_answer: Follow the arrows backwards. Turn all of them round and search from your function.
  difficulty: 4
- key: acyclic-graphs-distinguish-1
  concept: acyclic-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line describes tasks. What do the arrows allow?
  groups:
    Exactly one order:
    - A before B, and B before C, with only these three tasks
    Several orders:
    - A before C, and B before C
    - Three tasks without any condition
    No order:
    - A before B, B before C, and C before A
  reference_answer: One order is left if each task must wait for the one before it. The fewer conditions, the more
    orders.
  difficulty: 3
- key: acyclic-graphs-transfer-1
  concept: acyclic-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Every task takes one hour, and you have as many helpers as you like. B and C need A. D needs B. E needs
    C and D. F needs nothing. How many hours does it take at least?
  answer: 4
  tolerance: 0
  unit: hours
  reference_answer: The longest chain is A, B, D, E. These four must wait for one another, and C and F fit in beside
    them.
  difficulty: 4
---

## Arrows instead of lines {#directed-graphs}
<!-- locator: Idea 1 -->
<!-- concept: directed-graphs -->
<!-- level: beginner -->

Friendship goes both ways: if Ana is a friend of Ben, Ben is a friend of Ana. **Following** somebody does not. You may follow a singer who has never heard of you.

For such cases the lines need a direction, so we draw **arrows**. Think of one-way streets. You may drive from A to B, but the way back can be long, or there may be none.

At each dot you can now count two things: the arrows that go out, and the arrows that come in. For the singer, the arrows that come in are the followers.

If you add up all arrows out, you get the number of arrows. If you add up all arrows in, you get the same number, since each arrow starts once and ends once.

A road that is open in both directions is simply drawn as two arrows.

<!-- level: intermediate -->

In a **directed graph** each edge is an ordered pair: $(A, B)$ is an arrow from $A$ to $B$, and $(B, A)$ is a different one. Each vertex has an **out-degree** and an **in-degree**. With $m$ arrows:

$$\text{sum of out-degrees} = \text{sum of in-degrees} = m$$

There is no factor 2 here, because the two ends are counted separately.

$B$ is **reachable** from $A$ if you can follow arrows from $A$ to $B$. That $B$ is reachable from $A$ does not mean that $A$ is reachable from $B$.

Take the arrows A to B, B to C, C to A and C to D. From A, B and C you can reach every vertex. From D you reach nothing else.

Links between web pages, calls between functions, and "needs" between software packages are directed. If you draw them without arrows, you lose the question that matters: who depends on whom?

<!-- level: advanced -->

Because reaching is not mutual, "connected" splits into two notions. A directed graph is **weakly** connected if it is connected once you forget the arrows. It is **strongly** connected if every vertex reaches every other along the arrows. Every directed graph falls into strongly connected pieces, and the arrows between the pieces never lead back.

A useful trick: to find everybody who can reach $X$, turn all arrows round and search from $X$. That answers "which programs break if I change this library?" with a single search.

The numbers of arrows alone are a weak measure of importance. The early Google ranked pages with PageRank. A link counts for more if it comes from a page that is itself important. This is a definition that uses itself, but without a base case. It is solved by starting with equal values and [repeating the step](concept:repeated-matrix-steps) until the values settle.


## What must come first {#acyclic-graphs}
<!-- locator: Idea 2 -->
<!-- concept: acyclic-graphs -->
<!-- level: beginner -->

You put on socks before shoes, and trousers before shoes. Can you find an order for everything? Yes: socks, trousers, shoes. Or trousers, socks, shoes.

Draw an arrow from each thing to what must come later. An order exists only if **no walk along the arrows leads back to its start**.

If it does, you are stuck. "To get a job I need experience, and to get experience I need a job." Each waits for the other, and nothing can come first.

If there is no such round trip, an order always exists. Look for something that waits for nothing, do it first, and cross it out. Then look again.

The arrows say only what must wait. Socks and trousers have no arrow between them, so their order is up to you.

<!-- level: intermediate -->

A directed graph without a cycle is called a **directed acyclic graph**, or DAG. Its vertices can be written in a row so that every arrow points forward. This is a [topological order](concept:topological-order). With a cycle it is impossible: on the way round, some arrow would have to point back.

Why does it work without a cycle? There is always a vertex with **no arrow coming in**. If every vertex had one, you could walk backwards forever. There are only finitely many vertices, so you would meet one twice, and that is a cycle.

So take a vertex without incoming arrows, write it down, remove it, and repeat.

There can be many orders. With arrows from A to B and C, and from B and C to D, there are two: A, B, C, D and A, C, B, D.

Arrows show order, not time. Two tasks with no path between them may even run at the same time.

<!-- level: advanced -->

A DAG also tells you how fast a project can be if you have as many helpers as you like. If each task takes one hour, the time is the number of vertices on the **longest path**, since these must wait for each other. More helpers cannot beat it. In project planning it is called the critical path.

Finding the longest path is hard in graphs in general. In a DAG it is easy: go through the vertices in topological order, and give each one 1 plus the largest value of those that point to it. Many programs that use [dynamic programming](concept:dynamic-programming) do just this. The small problems are the vertices, and the arrows say which results are needed first.

Git stores the history of a project as a DAG. Each commit points to its parents. A cycle cannot come up in practice, since the name of a commit is a hash calculated from its content, including the names of its parents. So the parents must exist first.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on directed graphs.
- [Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting) on Wikipedia, with two algorithms.
