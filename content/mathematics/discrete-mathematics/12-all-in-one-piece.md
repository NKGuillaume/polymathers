---
slug: all-in-one-piece
title: All in one piece
objectives:
- Tell whether a network hangs together, and which line it cannot lose
- Recognise a tree, and count its lines without looking
concepts:
- connected-graphs
- tree-graphs
exercises:
- key: connected-graphs-recall-1
  concept: connected-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a graph connected?
  options:
  - text: When there is a path between any two vertices
    correct: true
  - text: When there is an edge between any two vertices of it
    note: That is a complete graph. For a connected one, a detour is enough.
  - text: When every vertex has at least one neighbour
    note: Two separate pairs of friends fulfil this, and still there are two pieces.
  reference_answer: You must be able to get from everywhere to everywhere, directly or by way of others.
  difficulty: 1
- key: connected-graphs-recall-2
  concept: connected-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A graph has 7 vertices. Its edges are 1-2, 2-3, 4-5 and 5-6. How many components does it have?
  answer: 3
  tolerance: 0
  unit: components
  reference_answer: The pieces are 1, 2, 3 and 4, 5, 6 and the single vertex 7. A vertex without edges is a component
    too.
  difficulty: 1
- key: connected-graphs-apply-1
  concept: connected-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A company has 6 separate networks. How many cables does it need at least to join them into one?
  answer: 5
  tolerance: 0
  unit: cables
  reference_answer: 'Each cable joins at most two pieces, so it lowers the number of pieces by at most one: from
    6 to 1 takes 5.'
  difficulty: 2
- key: connected-graphs-apply-2
  concept: connected-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A network has the cables A-B, B-C, C-A and C-D. Which cable must not break if everybody is to stay connected?
  options:
  - text: C-D
    correct: true
  - text: A-B
    note: From A you still get to B by way of C.
  - text: C-A
    note: From C you still get to A by way of B.
  reference_answer: A, B and C form a cycle, so each of its cables has a way round. D hangs on a single cable.
  difficulty: 2
- key: tree-graphs-recall-1
  concept: tree-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many edges does a tree with 15 vertices have?
  answer: 14
  tolerance: 0
  unit: edges
  reference_answer: One vertex needs no edge, and each of the 14 others adds one.
  difficulty: 1
- key: tree-graphs-recall-2
  concept: tree-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You take one edge out of a tree. What happens?
  options:
  - text: It falls into two pieces
    correct: true
  - text: It stays connected, by a detour
    note: A detour together with the edge would have been a cycle, and a tree has none.
  - text: It falls into single vertices
    note: Only one connection is gone. The two parts hang together as before.
  reference_answer: The edge was the only path between its two ends.
  difficulty: 1
- key: tree-graphs-apply-1
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A connected network has 30 computers and 41 cables. How many cables can you take out at most, so that
    it is still connected?
  answer: 12
  tolerance: 0
  unit: cables
  reference_answer: A spanning tree needs 29 cables, and $41 - 29 = 12$ are spare.
  difficulty: 2
- key: tree-graphs-apply-2
  concept: tree-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A graph has 8 vertices and 7 edges. Is it a tree?
  options:
  - text: Only if it is also connected
    correct: true
  - text: Yes, since it has exactly one edge less than vertices
    note: A cycle of 7 and a separate vertex have these numbers too.
  - text: No, since a tree with 8 vertices has 8 edges
    note: A tree with 8 vertices has 7 edges.
  reference_answer: You need two of the three properties. The right number of edges and connected gives a tree,
    and so does the right number and no cycle.
  difficulty: 2
- key: tree-graphs-connect-1
  concept: tree-graphs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: You add up the degrees of all vertices of a tree with 10 vertices. What is the sum?
  answer: 18
  tolerance: 0
  reference_answer: 'The tree has 9 edges, and each has two ends: 18. The average degree is below 2, and that is
    one way to see that a tree must have leaves.'
  difficulty: 3
- key: connected-graphs-do-1
  concept: connected-graphs
  kind: check
  dimension: application
  format: sort
  prompt: The lines are 1-2, 2-3, 3-1, 3-4 and 5-6. Can you get from the first dot to the second?
  groups:
    'Yes':
    - From 1 to 4
    - From 2 to 4
    - From 6 to 5
    'No':
    - From 1 to 5
    - From 4 to 6
  reference_answer: 'There are two pieces: 1, 2, 3, 4 and 5, 6. Inside a piece you can get everywhere.'
  difficulty: 2
- key: connected-graphs-do-2
  concept: connected-graphs
  kind: check
  dimension: application
  format: blanks
  prompt: A network has the cables A-B, B-C, C-D and D-A. Then the cable A-B breaks.
  text: |-
    The four cables formed a {{cycle}}.
    From A to B you can still go by way of {{D and C}}.
    So the network is still {{connected}}.
  decoys:
  - tree
  - in two pieces
  - C only
  reference_answer: A cable on a cycle always leaves a way round.
  difficulty: 2
- key: tree-graphs-do-1
  concept: tree-graphs
  kind: check
  dimension: application
  format: sort
  prompt: Is it a tree?
  groups:
    A tree:
    - Lines 1-2, 2-3, 3-4
    - Lines 1-2, 1-3, 1-4
    Not a tree:
    - Lines 1-2, 2-3, 3-1
    - Lines 1-2 and 3-4 only
  reference_answer: The first is a row and the second a star. The third has a cycle, and the last one is in two
    pieces.
  difficulty: 2
- key: tree-graphs-do-2
  concept: tree-graphs
  kind: check
  dimension: application
  format: blanks
  prompt: A village wants to connect 25 houses to the water supply of one of them, with as few pipes as possible.
  text: |-
    It needs {{24}} pipes.
    If one pipe breaks, {{some}} houses have no water.
    One more pipe would make {{a cycle}}.
  decoys:
  - '25'
  - 'no'
  - a leaf
  reference_answer: The cheapest network has no spare pipe. If you want it to survive a break, you pay for cycles.
  difficulty: 2
- key: connected-graphs-distinguish-1
  concept: connected-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a property of a single dot, or of the graph as a whole?
  groups:
    You can see it at the dot:
    - It has 3 neighbours
    - It has no line at all
    You need the whole graph:
    - The graph is connected
    - Losing one line cuts the graph in two
    - The shortest way to a far dot
  reference_answer: From close by, a graph in one piece and a graph in two pieces can look the same. That is why
    programs must search.
  difficulty: 3
- key: connected-graphs-transfer-1
  concept: connected-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: In a graph with 10 dots, every dot has at least 5 neighbours. Can it be in two pieces?
  options:
  - text: No, because the smaller piece would have at most 5 dots
    correct: true
  - text: Yes, if both pieces have 5 dots and all lines in them are drawn
    note: In a piece with 5 dots, each has at most 4 neighbours. It needs 5.
  - text: Yes, because the number of neighbours says nothing about connection
    note: A small number says nothing, but many neighbours need many dots in the same piece.
  reference_answer: A dot with 5 neighbours lies in a piece of at least 6 dots. Two such pieces would need 12.
  difficulty: 4
- key: tree-graphs-distinguish-1
  concept: tree-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Trees and other graphs. Which statement is true?
  groups:
    True for every tree:
    - There is exactly one path between any two dots
    - Losing any line cuts it in two
    - It has one line less than dots
    Not true for every tree:
    - One dot is the root
    - Every dot has at most two branches
  reference_answer: Roots and two branches belong to special trees in programming, such as the binary search tree.
  difficulty: 3
- key: tree-graphs-transfer-1
  concept: tree-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A chocolate bar has 24 pieces. You break it along the lines, always one part at a time, until all pieces
    are separate. How many times do you have to break?
  answer: 23
  tolerance: 0
  unit: times
  reference_answer: 'Each break turns one part into two, so the number of parts grows by one: from 1 to 24 takes
    23. The order does not matter. It is a tree growing, one line for each new dot.'
  difficulty: 4
---

## Can you get there? {#connected-graphs}
<!-- locator: Idea 1 -->
<!-- concept: connected-graphs -->
<!-- level: beginner -->

Four islands are joined by bridges. Can you walk from every island to every other? You need not have a direct bridge. It is enough if you can get there **by way of** others.

A route like that is called a **path**. If there is a path between any two dots, the graph is **connected**: it is all in one piece. If not, it falls into several pieces.

Now a bridge is closed. Does it matter? If there is another way round, no. But if it was the only way, the graph breaks into two pieces. A line like that is a weak point.

A network of computers is the same. If one cable breaks and half the office is offline, there was no way round. The model says only whether a way exists, not whether it is fast.

<!-- level: intermediate -->

A **path** goes from vertex to vertex along edges and visits none of them twice. Its **length** is the number of its edges. A graph is **connected** if there is a path between any two vertices. The pieces of a graph are called its **components**.

One new edge joins at most two components. So a graph with 4 pieces needs at least 3 more edges to become connected.

A **cycle** is a round trip: it returns to its start, and uses no edge twice. An edge whose loss disconnects its piece is called a **bridge**. An edge is a bridge exactly when it lies on **no** cycle, because a cycle offers a way round.

To find a component in code, start anywhere and visit all neighbours, their neighbours, and so on. That is what [breadth-first search](concept:breadth-first-search) does.

<!-- level: advanced -->

"There is a path between them" sorts the vertices into groups, and each group is one component. It has the three properties that this needs. Everybody reaches themselves. If $a$ reaches $b$, then $b$ reaches $a$. And two paths can be joined to one.

If you only want to know which things belong to the same piece while edges keep arriving, you do not need a search each time. Give each piece one representative, and let a new edge merge two pieces. This structure is called **union-find**, and it is very fast in practice.

Being connected is a low standard. A ring of computers survives the loss of any one cable, but not of any two. Engineers ask for the smallest number of cables whose loss splits the network. A famous theorem by Menger says that this number has a second meaning: between any two vertices, there are at least that many routes that share no cable.

The length of the longest of all shortest paths is the **diameter**. In social networks it is often surprisingly small compared with the number of people.


## No line to spare {#tree-graphs}
<!-- locator: Idea 2 -->
<!-- concept: tree-graphs -->
<!-- level: beginner -->

You want to connect 5 houses with as few pipes as possible. How many do you need?

Begin with one house. Each further house needs one new pipe. That makes 4 pipes for 5 houses, however you lay them.

A graph like this is a **tree**: everything is connected, and there is no round trip. It has no line to spare. Take one away, and it falls into two pieces. Add one, and you get a round trip.

It is called a tree because it branches like one, and the branches do not grow together again. A family tree or the folders on your computer look like this too.

But unlike a real tree, it need not have a root. You may pick any dot and call it the top.

<!-- level: intermediate -->

A **tree** is a connected graph without a cycle. For a graph with $n$ vertices, any two of these three statements give the third:

- It is connected.
- It has no cycle.
- It has $n - 1$ edges.

In a tree there is exactly one path between any two vertices. If there were two, they would form a cycle.

This makes it easy to count. A network has 20 computers and 26 cables and is connected. 19 cables are enough for a tree. So up to 7 cables can be taken out without cutting anybody off, if you choose the right ones. The tree that is left is called a **spanning tree**.

The number of edges alone proves nothing. A triangle and a separate vertex have 4 vertices and 3 edges, but this is not a tree.

<!-- level: advanced -->

Why $n - 1$? Every tree with at least two vertices has a **leaf**, a vertex of degree 1. To find one, walk along the edges and never turn back. You cannot meet a vertex again, since there is no cycle, and so the walk has to end, at a leaf. Take the leaf away with its edge, and a smaller tree is left. Repeat until one vertex remains. You have taken away $n - 1$ vertices and $n - 1$ edges. This is [induction](concept:mathematical-induction) in the form of an algorithm.

If the cables have costs, you want the cheapest spanning tree. A greedy method finds it: go through the cables from cheap to expensive, and take each one that does not close a cycle. This is Kruskal's algorithm. Being greedy goes wrong in many other problems, but here it can be proved to be right.

How many trees are there on $n$ numbered vertices? Cayley's formula says $n^{n-2}$. For 4 vertices these are 16, and for 10 vertices already 100 million.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on graphs.
- [Tree (graph theory)](https://en.wikipedia.org/wiki/Tree_(graph_theory)) on Wikipedia, with the different ways to define a tree.
