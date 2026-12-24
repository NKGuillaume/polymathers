---
slug: neighbours-and-partners
title: Neighbours and partners
objectives:
- Model "not at the same time" as a colouring
- Find as many pairs as possible, and show why there cannot be more
concepts:
- graph-colouring
- graph-matching
exercises:
- key: graph-colouring-recall-1
  concept: graph-colouring
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the rule for a colouring of a graph?
  options:
  - text: The two ends of every edge have different colours
    correct: true
  - text: All the vertices of the graph have different colours
    note: That is allowed, but it wastes colours. Only neighbours have to differ.
  - text: Each colour is used for the same number of vertices
    note: The groups may have different sizes.
  reference_answer: Vertices that are not joined may share a colour, and that is how you save.
  difficulty: 1
- key: graph-colouring-recall-2
  concept: graph-colouring
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Six exams all clash with one another. How many time slots do you need?
  answer: 6
  tolerance: 0
  unit: slots
  reference_answer: Any two are neighbours, so no two can share a slot.
  difficulty: 1
- key: graph-colouring-apply-1
  concept: graph-colouring
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Five radio stations stand in a circle. Each disturbs the two next to it. How many frequencies are needed
    at least?
  answer: 3
  tolerance: 0
  unit: frequencies
  reference_answer: 'With 2 you would take turns: 1, 2, 1, 2, and the fifth stands between a 2 and a 1. It needs
    a third one.'
  difficulty: 2
- key: graph-colouring-apply-2
  concept: graph-colouring
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In a graph, no vertex has more than 4 neighbours. Which number of colours is *always* enough?
  options:
  - text: '5'
    correct: true
  - text: '4'
    note: Five vertices that are all joined have 4 neighbours each, and need 5 colours.
  - text: '2'
    note: A triangle fits the condition and needs 3.
  reference_answer: When you colour a vertex, its neighbours block at most 4 colours. So one of 5 is always free.
  difficulty: 2
- key: graph-matching-recall-1
  concept: graph-matching
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a matching?
  options:
  - text: A set of edges in which no two share a vertex
    correct: true
  - text: A set of edges that touches every vertex of the graph
    note: That is not required. Some vertices may stay without a partner.
  - text: A set of vertices of which no two are neighbours
    note: These are vertices that could share a colour. A matching consists of edges.
  reference_answer: Each vertex gets at most one partner.
  difficulty: 1
- key: graph-matching-recall-2
  concept: graph-matching
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: There are 7 people and 5 jobs, and everybody can do every job. Each person takes one job at most, and
    each job needs one person. How many pairs are there at most?
  answer: 5
  tolerance: 0
  unit: pairs
  reference_answer: The smaller side sets the limit. After 5 pairs there is no job left.
  difficulty: 1
- key: graph-matching-apply-1
  concept: graph-matching
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Ana can do jobs 1 and 2, Ben only job 1, Cem only job 1, and Dia jobs 2 and 3. Each job needs one person.
    How many jobs can be filled at most?
  answer: 3
  tolerance: 0
  unit: jobs
  reference_answer: Ben does job 1, Ana job 2 and Dia job 3. More than 3 is not possible, since there are only 3
    jobs. One of the four goes without.
  difficulty: 2
- key: graph-matching-apply-2
  concept: graph-matching
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Four people look for four jobs, and it cannot be done. What is a short and complete proof?
  options:
  - text: Three of them together can do only two of the jobs
    correct: true
  - text: Several people tried for an hour and did not find a solution
    note: Perhaps they missed one. Trying does not show that it is impossible.
  - text: One of the jobs can be done by only one of the four people
    note: That is no obstacle. This person simply takes that job.
  reference_answer: Three people need three jobs, and there are only two for them. By the theorem of Hall, there
    is always such a group if it cannot be done.
  difficulty: 2
- key: graph-matching-connect-1
  concept: graph-matching
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: From a board with 8 by 8 squares in two colours, two opposite corners are cut off. They have the same
    colour. Why can 31 dominoes, each covering two squares, not cover the rest?
  options:
  - text: Each domino covers one square of each colour, but 32 and 30 are left
    correct: true
  - text: The 62 squares that are left cannot be divided into pairs
    note: '62 is even: $31 \cdot 2 = 62$. The number of squares is not the problem.'
  - text: There are too many ways to place the dominoes to test them all
    note: Many possibilities do not show that it is impossible.
  reference_answer: Two squares next to each other have different colours, so this is a matching between the two
    colours. A group of 32 squares has only 30 partners.
  difficulty: 3
- key: graph-colouring-do-1
  concept: graph-colouring
  kind: check
  dimension: application
  format: blanks
  prompt: 'Four dots form a cycle: A-B, B-C, C-D, D-A. Colour them with as few colours as possible.'
  text: |-
    Give A the colour red. Then B and D must be {{different from red}}.
    B and D are not joined, so they may {{share}} a colour.
    In all you need {{2}} colours.
  decoys:
  - red too
  - not share
  - '4'
  reference_answer: A and C are red, B and D are blue. In an even cycle you can take turns.
  difficulty: 2
- key: graph-colouring-do-2
  concept: graph-colouring
  kind: check
  dimension: application
  format: sort
  prompt: The lines mean "must not be at the same time". They are A-B, B-C and C-D. May these two be at the same
    time?
  groups:
    'Yes':
    - A and C
    - A and D
    - B and D
    'No':
    - A and B
    - C and D
  reference_answer: Two dots may share a colour if no line joins them.
  difficulty: 2
- key: graph-matching-do-1
  concept: graph-matching
  kind: check
  dimension: application
  format: fix
  prompt: Ana can do jobs 1 and 2. Ben can do only job 1. Find the wrong line and fix it.
  lines:
  - Give job 1 to Ana
  - Now there is no job for Ben
  - So it is impossible to give both a job
  - Check that no job is given out twice
  wrong: 2
  fix: So move Ana to job 2 and give job 1 to Ben
  decoys:
  - So Ben has to share job 1 with Ana
  - So both should take job 2
  reference_answer: A bad first choice is not a proof. Change it before you give up.
  difficulty: 2
- key: graph-matching-do-2
  concept: graph-matching
  kind: check
  dimension: application
  format: sort
  prompt: The lines are A-1, A-2, B-1 and C-2. Is it a matching?
  groups:
    A matching:
    - A-1 and C-2
    - A-2 and B-1
    - B-1 and C-2
    Not a matching:
    - A-1 and A-2
    - A-1 and B-1
  reference_answer: In a matching, no letter and no number may appear twice.
  difficulty: 2
- key: graph-colouring-distinguish-1
  concept: graph-colouring
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is this enough to show that a graph needs exactly 3 colours?
  groups:
    Shows only that 3 are enough:
    - A colouring with 3 colours
    Shows only that fewer do not work:
    - A triangle somewhere in the graph
    Shows both:
    - A triangle in the graph, and a colouring with 3 colours
  reference_answer: '"Exactly 3" is two statements: it works with 3, and it does not work with 2.'
  difficulty: 3
- key: graph-colouring-transfer-1
  concept: graph-colouring
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Seven variables of a program are to be kept in as few registers as possible. Two variables that are needed
    at the same moment must not share one. At the busiest moment, 4 variables are needed at once. What can you say
    for sure?
  options:
  - text: At least 4 registers are needed
    correct: true
  - text: Exactly 4 registers are always enough, whatever the other moments look like
    note: Here you know only one moment. In general, a graph can need more colours than its largest group of joined
      dots, such as a cycle of five.
  - text: 7 registers are needed, one for each variable
    note: Variables that are never needed at the same moment may share a register.
  reference_answer: The 4 variables are all joined with each other, so they need 4 colours. This is a lower limit.
  difficulty: 4
- key: graph-matching-distinguish-1
  concept: graph-matching
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a question of matching or of colouring?
  groups:
    Matching:
    - Give each student one of the projects they chose
    - Find a driver for each car
    Colouring:
    - Plan exams so that nobody has two at once
    - Give radio stations frequencies that do not disturb neighbours
  reference_answer: A matching looks for pairs that fit. A colouring looks for groups in which nobody clashes.
  difficulty: 3
- key: graph-matching-transfer-1
  concept: graph-matching
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Taxi A can reach customers 1 and 2, taxi B only 1, and taxi C only 1 and 2. A program sends the first
    taxi to the first free customer and goes on like that. How many customers can be served at most, and why?
  options:
  - text: 2, because the three taxis can reach only two customers together
    correct: true
  - text: 1, because taxi B can reach only customer 1
    note: Taxi B takes customer 1, and A or C takes customer 2.
  - text: 3, because there are three taxis and each can reach somebody
    note: Together they reach only customers 1 and 2. That is not enough for three.
  reference_answer: The group of all three taxis has only two possible partners. So 2 is the limit, and B-1 and
    A-2 reach it.
  difficulty: 4
---

## Neighbours must differ {#graph-colouring}
<!-- locator: Idea 1 -->
<!-- concept: graph-colouring -->
<!-- level: beginner -->

A school has to plan its exams. Mathematics and physics cannot be at the same time, because some students take both. How many time slots does the school need?

Draw a dot for each exam, and a line between two exams that clash. Now give every dot a **colour**, so that **neighbours never have the same colour**. Each colour is a time slot: all red exams on Monday, all blue ones on Tuesday.

Few colours mean few slots. If three exams all clash with each other, they need three. If none clash, one is enough.

The colours of a map work in the same way: countries with a shared border should differ. But a colouring knows only "may" and "may not". It does not know that students would like a free day in between.

<!-- level: intermediate -->

A **colouring** gives each vertex a colour so that the two ends of every edge differ. The smallest number of colours that works is the **chromatic number** of the graph.

A few cases to know:

- $k$ vertices that are all joined need $k$ colours.
- A cycle with an even number of vertices needs 2. With an odd number it needs 3, because taking turns fails at the end.

A simple method: go through the vertices, and give each one the first colour that no neighbour has. If no vertex has more than $d$ neighbours, this never needs more than $d + 1$ colours. At worst, $d$ colours are taken.

The method always gives a valid colouring, but not always the smallest. The result depends on the order of the vertices.

To show that 3 is the answer, you need **both**: a colouring with 3, and a reason why 2 are not enough.

<!-- level: advanced -->

Two colours or three makes a great difference. Whether 2 are enough is easy to decide: colour a vertex, give its neighbours the other colour, and go on. If you get a contradiction, there is an odd cycle, and it proves that 2 will not do.

Whether 3 are enough is a different matter. No method is known that is fast for all graphs. The problem is NP-complete: a fast method for it would give a fast one for thousands of other hard problems. That is why real timetables use methods that are good but not always the best.

For maps the answer is known: 4 colours are enough for every map drawn on a flat sheet, if each country is one piece. In 1976 Kenneth Appel and Wolfgang Haken proved it with a computer that checked well over a thousand cases. At the time, people argued whether this counts as a proof.

Compilers use colouring too. Variables are vertices, and two are joined if both are needed at the same moment. The colours are the few registers of the processor.


## One partner each {#graph-matching}
<!-- locator: Idea 2 -->
<!-- concept: graph-matching -->
<!-- level: beginner -->

Three people apply for three jobs. Ana can do the desk or the kitchen. Ben can do only the desk. Cem can do the kitchen or the garden. Who gets what?

Draw the people on the left and the jobs on the right, with a line for "can do". Now choose lines so that **nobody is used twice**. This is called a **matching**.

If you begin with Ana at the desk, Ben has nothing. That does not mean that it is impossible. **Move Ana** to the kitchen, and Cem to the garden. Now the desk is free for Ben, and everybody has a job.

So the first choice that looks good can stand in the way of a better plan. Sometimes you must change old decisions.

The lines say only "can do", and not "would like to". If wishes matter, you need a different model.

<!-- level: intermediate -->

A **matching** is a set of edges that share no vertex. Often there are two sides, such as people and jobs, and every edge goes from one side to the other. Such a graph is called **bipartite**.

A matching is **as large as possible** if no other one has more edges. To enlarge one, look for a path that begins and ends at vertices without a partner, and whose edges are in turn outside and inside the matching. Swap them along the path: those outside come in, and those inside go out. This gains one edge.

When is there no job for everybody? If Ana, Ben and Cem together can do only 2 jobs, one of them stays without. The **marriage theorem** of Philip Hall says that this is the only obstacle: everybody can be placed exactly when every group of $k$ people can do at least $k$ different jobs together.

So a "no" also has a short proof: show the group.

<!-- level: advanced -->

That swapping paths are enough is a theorem by Claude Berge: a matching is as large as possible exactly when no such path exists. So a simple program is right. Start with nothing, search for a path, swap, and repeat until there is none. With $n$ vertices there are at most $\frac n2$ rounds. It finds the best result although there can be exponentially many matchings.

Compare this with colouring. Both ask about pairs that fit or do not fit. But the largest matching can be found fast in every graph, while the smallest number of colours seems to be hard. You cannot see this difference from the wording of the problem. That is why it is worth knowing which problems are solved.

If both sides have wishes, as with students and universities, you ask for a **stable** matching: no two who would both rather have each other than what they got. The method of David Gale and Lloyd Shapley always finds one. It was used, in a changed form, for placing young doctors in hospitals, and in 2012 Shapley and Alvin Roth received the Nobel Prize in economics for work on this.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on graphs, with colouring and matching.
- [Graph coloring](https://en.wikipedia.org/wiki/Graph_coloring) on Wikipedia, with many applications.
