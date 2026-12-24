---
slug: dots-and-lines
title: Dots and lines
objectives:
- Turn a situation into a graph, and say what the dots and lines mean
- Use the ends of the lines to count, and to show that something is impossible
concepts:
- graph-models
- degree-sum
exercises:
- key: graph-models-recall-1
  concept: graph-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You move the dots of a graph to other places, and the lines move with them. What has changed?
  options:
  - text: Only the drawing, not the graph
    correct: true
  - text: The graph, because the lines have other lengths now
    note: Lengths are not part of the graph, unless they are written on the lines.
  - text: The graph, because some of the lines may cross now
    note: Crossings belong to the drawing. The same pairs are still joined.
  reference_answer: A graph consists of its vertices and of the pairs that are joined, and nothing else.
  difficulty: 1
- key: graph-models-recall-2
  concept: graph-models
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many edges does a complete graph with 5 vertices have?
  answer: 10
  tolerance: 0
  unit: edges
  reference_answer: 'Every pair is joined: $\frac{5 \cdot 4}{2} = 10$.'
  difficulty: 1
- key: graph-models-apply-1
  concept: graph-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A school wants to see which exams cannot be held at the same time. Which graph helps?
  options:
  - text: Exams are vertices, joined if a student takes both
    correct: true
  - text: Students are vertices, joined if they sit in the same class at school
    note: The question is about pairs of exams, so the exams should be the vertices.
  - text: Exams are vertices, joined if they were written by the same teacher
    note: A teacher can write two exams that are held at the same time. What matters is who has to be there.
  reference_answer: 'An edge should mean exactly what you want to know: these two must not be at the same time.'
  difficulty: 2
- key: graph-models-apply-2
  concept: graph-models
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A network has 1,000 computers. A program stores it as a table with one row and one column for each computer.
    How many cells does the table have?
  answer: 1000000
  tolerance: 0
  unit: cells
  reference_answer: $1{,}000 \cdot 1{,}000$. The size does not depend on the number of cables, so for a network
    with few cables almost all cells are empty.
  difficulty: 2
- key: degree-sum-recall-1
  concept: degree-sum
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You add up the degrees of all vertices of a graph. What do you get?
  options:
  - text: Twice the number of edges
    correct: true
  - text: The number of edges
    note: Every edge has two ends, so it is counted at two vertices.
  - text: Twice the number of vertices
    note: This is only so if the average degree is 2.
  reference_answer: Each edge adds 1 to the degree of both of its ends.
  difficulty: 1
- key: degree-sum-recall-2
  concept: degree-sum
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: The vertices of a graph have the degrees 3, 3, 2, 2 and 2. How many edges does it have?
  answer: 6
  tolerance: 0
  unit: edges
  reference_answer: The sum is 12, and half of it is 6.
  difficulty: 1
- key: degree-sum-apply-1
  concept: degree-sum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a club of 12 people, everybody has exactly 3 friends in the club. How many friendships are there?
  answer: 18
  tolerance: 0
  unit: friendships
  reference_answer: $12 \cdot 3 = 36$ counts each friendship twice, so there are 18.
  difficulty: 2
- key: degree-sum-apply-2
  concept: degree-sum
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Seven players want to arrange matches so that everybody plays exactly 3 matches against others of the
    group. Is this possible?
  options:
  - text: No, the sum of the matches would be 21, an odd number
    correct: true
  - text: Yes, since each of the seven has 6 others to choose from
    note: 'That is necessary, but not enough. Count the matches: $21 \div 2$ is not a whole number.'
  - text: No, since 7 is a prime number and cannot be divided
    note: Being prime is not the reason. With 9 players it fails too, and with 7 players and 2 matches each it works.
  reference_answer: Each match counts for two players, so the sum has to be even.
  difficulty: 2
- key: degree-sum-connect-1
  concept: degree-sum
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a group of 6 people, some are friends. Why must two of them have the same number of friends in the
    group?
  options:
  - text: The numbers 0 and 5 cannot both occur, so only 5 values are left for 6 people
    correct: true
  - text: The sum of all the numbers of friends is even, so two of them must be the same
    note: 0, 2 and 4 also have an even sum, and they are all different.
  - text: There are 6 people and only the 5 values from 1 to 5 to choose from
    note: The value 0 is possible too. You need a reason why 0 and 5 exclude each other.
  reference_answer: Whoever has 5 friends is friends with everybody, and then nobody has 0. So at most 5 different
    values occur, and by the pigeonhole principle two of the 6 people share one.
  difficulty: 3
- key: graph-models-do-1
  concept: graph-models
  kind: check
  dimension: application
  format: sort
  prompt: What is a dot, and what is a line?
  groups:
    A dot:
    - An airport
    - A person in a group of friends
    - A web page
    A line:
    - A direct flight
    - A friendship
    - A link
  reference_answer: Things become dots, and what connects two of them becomes a line.
  difficulty: 2
- key: graph-models-do-2
  concept: graph-models
  kind: check
  dimension: application
  format: fix
  prompt: How many lines can a graph with 6 dots have at most? Find the wrong line and fix it.
  lines:
  - Each of the 6 dots can be joined to 5 others
  - 6 · 5 = 30 counts the ends of the lines
  - Each line has one end, so there are 30 lines
  wrong: 2
  fix: Each line has two ends, so there are 15 lines
  decoys:
  - Each line has three ends, so there are 10 lines
  - Each line has two ends, so there are 60 lines
  reference_answer: $\frac{6 \cdot 5}{2} = 15$. A line from A to B is the same as one from B to A.
  difficulty: 2
- key: degree-sum-do-1
  concept: degree-sum
  kind: check
  dimension: application
  format: blanks
  prompt: 'Five people report how many hands they shook: 4, 3, 3, 2 and 2.'
  text: |-
    The sum is {{14}}.
    Each handshake was counted {{twice}}.
    So there were {{7}} handshakes.
  decoys:
  - once
  - '28'
  - '5'
  reference_answer: Half of 14 is 7.
  difficulty: 2
- key: degree-sum-do-2
  concept: degree-sum
  kind: check
  dimension: application
  format: sort
  prompt: Can these be the degrees of all the dots of a graph?
  groups:
    Possible:
    - 1, 1
    - 2, 2, 2
    - 3, 1, 1, 1
    Impossible, the sum is odd:
    - 3, 2, 2
    - 1, 1, 1
    - 3, 3, 2, 1
  reference_answer: The possible ones are a single line, a triangle, and a dot with three neighbours.
  difficulty: 2
- key: graph-models-distinguish-1
  concept: graph-models
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two drawings show graphs. The first has the lines A-B, B-C, C-D and D-A, drawn as a square. The second
    has A-B, B-C, C-D and D-A, drawn so that two lines cross. What is true?
  options:
  - text: They are the same graph
    correct: true
  - text: They are different, because lines cross in the second
    note: Where lines cross there is no dot, so the crossing has no meaning.
  - text: They are different, because a square has other angles
    note: Angles and lengths belong to the drawing.
  reference_answer: The same pairs are joined, and that is all that counts.
  difficulty: 3
- key: graph-models-transfer-1
  concept: graph-models
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A group of friends wants to find a film. Everybody has a list of films that they like. Which graph keeps
    the information that is needed?
  options:
  - text: People and films are dots, with a line from a person to each film they like
    correct: true
  - text: People are dots, with a line between two who like at least one common film
    note: Then you no longer know *which* film it was. Three people can agree in pairs without one film for all.
  - text: Films are dots, with a line between two that are liked by the same person
    note: You no longer know who that person is.
  reference_answer: The dots may be of two kinds. A film with a line to everybody is the answer.
  difficulty: 4
- key: degree-sum-distinguish-1
  concept: degree-sum
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each time you count something at every dot and add. Is a line counted once or twice?
  groups:
    Twice, so halve the sum:
    - The number of friends of each person
    - The number of matches each team has played
    Once, so do not halve:
    - The number of e-mails each person has sent
    - The number of games each team has won, if no game is a draw
  reference_answer: A friendship and a match belong to two people or teams. A sent e-mail and a win belong to only
    one.
  difficulty: 3
- key: degree-sum-transfer-1
  concept: degree-sum
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A football is sewn from 12 pieces with 5 sides and 20 pieces with 6 sides. At every seam, two sides meet.
    How many seams are there?
  answer: 90
  tolerance: 0
  unit: seams
  reference_answer: The pieces have $12 \cdot 5 + 20 \cdot 6 = 180$ sides in all. Each seam uses two of them, so
    there are 90.
  difficulty: 4
---

## What is connected with what {#graph-models}
<!-- locator: Idea 1 -->
<!-- concept: graph-models -->
<!-- level: beginner -->

Look at the map of an underground railway. The distances are wrong and the curves are made straight. Still it is the best map for finding your way, because it keeps the one thing you need: which station is connected with which.

A drawing like this, of dots and lines, is called a **graph**. The dots can be stations, people, computers or web pages. A line says that two of them belong together in some way.

Before you draw one, answer two questions:

- What is a dot?
- When do two dots get a line?

Where you put the dots does not matter. You may move them around, and as long as the same dots are connected, it is the same graph.

A graph also leaves things out. This one does not tell you how long a ride takes.

<!-- level: intermediate -->

A **graph** has a set of **vertices** (the dots) and a set of **edges** (the lines). Each edge joins two different vertices. Joined vertices are **neighbours**.

Modelling means to choose what these are. For friendships: a vertex for each person, an edge for each pair of friends. For exams: a vertex for each exam, and an edge if some student takes both.

How many edges can there be? Each edge is a pair of vertices, and order does not matter. So with $n$ vertices there are at most $\binom{n}{2} = \frac{n(n-1)}{2}$. If all of them are there, the graph is called **complete**.

A drawing is not the graph. Two drawings that look different can show the same edges. And the plain model drops weights and directions. If you need the length of a road, write it on the edge.

<!-- level: advanced -->

A program stores a graph in one of two common ways. An **adjacency list** keeps the neighbours of each vertex, and an **adjacency matrix** is a table with a 1 wherever two vertices are joined. With $n$ vertices and $m$ edges, the lists need space for about $n + 2m$ entries, and the table always needs $n^2$.

Real networks are mostly sparse. Think of a billion users with 200 friends each. The lists hold 200 billion entries, and the table would have $10^{18}$ cells, almost all of them 0. On the other hand, the table answers "are these two joined?" with one look.

Graph theory began in 1736, when Leonhard Euler asked whether one could walk through Königsberg and cross each of its seven bridges exactly once. His step was to forget the city. Four pieces of land became vertices, and the bridges became edges. The answer, no, then follows from counting. Note that two pieces of land were joined by more than one bridge, so his graph allowed several edges between the same two vertices.


## Every line has two ends {#degree-sum}
<!-- locator: Idea 2 -->
<!-- concept: degree-sum -->
<!-- level: beginner -->

At a party some people shake hands. Afterwards you ask everybody: "How many hands did you shake?" Then you add up the answers.

The sum is always even. Why? Each handshake has two people in it, so it is counted **twice**, once by each of them. The sum is twice the number of handshakes.

In a graph it is the same. Count the lines at each dot, and add. Since every line has two ends, you get twice the number of lines.

So you can count lines without looking at them. And if somebody tells you that the sum was 15, you know that someone made a mistake, although you were not there.

It works because every line has exactly two ends. If people could shake their own hand, you would have to agree on how to count that.

<!-- level: intermediate -->

The **degree** of a vertex is the number of edges that end there. For every graph with $m$ edges:

$$\text{sum of all degrees} = 2m$$

An example: Ana has 3 friends in a group, Ben 2, Cem 2 and Dia 1. The sum is 8, so there are 4 friendships.

It also shows that some things cannot be. Can 5 computers have exactly 3 cables each, all of them inside the group? The sum would be $5 \cdot 3 = 15$, which is odd. So it is impossible, and no amount of trying will help.

A consequence: the number of vertices with an **odd** degree is always even. Otherwise the sum would be odd.

The reverse is not true. An even sum does not prove that such a graph exists: with 3 vertices, the degrees 4, 1 and 1 have the sum 6, but nobody has 4 neighbours among 2 others.

<!-- level: advanced -->

This is **double counting**: count one collection in two ways, and set the results equal. Here the collection is the set of all ends. Counted by vertices, it is the sum of the degrees, and counted by edges it is $2m$. The [selections](concept:selections) used the same idea when we counted every group once for each order.

It also solves the bridges of Königsberg. If you walk through a vertex without stopping, you use one edge to come and another one to go. So every vertex apart from the start and the end needs an even degree. Königsberg had four pieces of land, with 5, 3, 3 and 3 bridges. All four are odd, and at most two may be. So the walk cannot exist.

Euler also stated the other direction: if a graph is connected and has at most two vertices of odd degree, there is such a walk. For this you must build one, and counting alone is not enough.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on graphs.
- [Seven Bridges of Königsberg](https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg) on Wikipedia: the puzzle that began graph theory.
