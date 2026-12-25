---
slug: links-and-columns
title: Following the links
objectives:
- Read a table of links as a graph
- Trace a search that follows links until nothing new appears
- Write a recursive query in SQL and say when it ends
concepts:
- graph-data-models
- graph-traversal-queries
- recursive-sql-queries
exercises:
- key: graph-data-models-do-1b
  concept: graph-data-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You draw a map of flights. Each town is a dot, and each flight is an arrow. There are three flights: Oslo
    to Rome, Rome to Oslo, and Rome to Cairo. What is on your paper?'
  options:
  - text: 6 dots and 3 arrows
    note: Each flight names two towns, but Rome is one town and gets one dot, although it is named three times.
  - text: 3 dots and 3 arrows
    correct: true
  - text: 3 dots and 2 arrows
    note: Oslo to Rome and Rome to Oslo are two flights. An arrow points in one direction only.
  reference_answer: Each thing is one dot, or vertex, however many links it has. Each link is one arrow, or edge.
  difficulty: 1
- key: graph-data-models-do-2
  concept: graph-data-models
  kind: check
  dimension: application
  format: blanks
  prompt: 'A table `requires` has one row for each direct prerequisite, as (course, needs): (Cloud, Databases), (Cloud,
    Networks), (Databases, SQL), (Databases, Algorithms), (Algorithms, Programming), (Networks, Programming). Read
    it as a graph with an arrow from each course to what it needs.'
  text: |-
    The graph has {{6 edges}}, one for each row.
    It has {{5 courses}} besides Cloud.
    Two arrows leave Cloud. They lead to Databases and {{Networks}}.
    Two arrows arrive at {{Programming}}, because two courses need it directly.
  decoys:
  - 6 courses
  - Algorithms
  - SQL
  replies:
  - piece: 6 courses
    gap: 2
    note: With Cloud there are six. The line asks for the others.
  - piece: Algorithms
    gap: 3
    note: Cloud has no row with Algorithms. It is needed by Databases.
  - piece: SQL
    gap: 4
    note: Only one row has SQL on its right side.
  reference_answer: Each row is one edge. A course becomes one vertex, however many rows name it.
  difficulty: 2
- key: graph-data-models-do-3
  concept: graph-data-models
  kind: check
  dimension: application
  format: sort
  prompt: A property graph stores vertices and edges, and both can carry details. A shop wants to store who bought
    what, and who knows whom. Where does each fact go?
  groups:
    Vertex:
    - Ana, a customer
    - The lamp, a product
    Edge:
    - Ana knows Ben
    - Ben bought the lamp
    Detail on an edge:
    - The day on which Ben bought the lamp
    - How long Ana and Ben have known each other
  replies:
  - piece: Ana, a customer
    note: Ana is a thing that links can start from.
  - piece: The lamp, a product
    note: Many people can buy the lamp. It must be one dot that all these links point to.
  - piece: Ana knows Ben
    note: This names two things and a relationship between them.
  - piece: Ben bought the lamp
    note: A purchase connects a customer with a product.
  - piece: The day on which Ben bought the lamp
    note: The day describes neither Ben nor the lamp. It describes the purchase.
  - piece: How long Ana and Ben have known each other
    note: It is not a fact about Ana alone. It belongs to the link between the two.
  reference_answer: 'Ask what a fact describes: one thing, a link between two things, or a property of that link.'
  difficulty: 3
- key: graph-data-models-do-4
  concept: graph-data-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team wants a graph database "because our orders are related to customers". All its queries go from an
    order to its customer, or from a customer to their orders. What do you say?
  options:
  - text: They need it, because every relation is an edge
    note: Any relation can be drawn as an edge. The question is what the queries do with it.
  - text: They need it, because tables cannot store links
    note: A column with the id of the customer is a link, and a join follows it.
  - text: One known step is a simple join, so tables are fine
    correct: true
  reference_answer: A graph starts to pay when questions walk along many links, or when nobody knows how many.
  difficulty: 2
- key: graph-traversal-queries-do-1
  concept: graph-traversal-queries
  kind: check
  dimension: comprehension
  format: choice
  prompt: You want to know who has heard a rumour. Ana told Ben and Chidi. Ben told Dana. Dana told it to Ana again.
    You start at Ana and tick off each person you find. Round 1 brings Ben and Chidi, and round 2 brings Dana. Round
    3 brings only Ana. What now?
  options:
  - text: Go on with Ana, and follow the arrows from there
    note: They lead to Ben and Chidi again, then to Dana, then to Ana. You would walk in a circle for ever.
  - text: Write Ana down a second time, and then stop
    note: Then your list has five entries for four people.
  - text: Stop, because Ana is ticked off already
    correct: true
  reference_answer: A round without a new person ends the search. The ticks make sure that a circle does not keep
    you walking.
  difficulty: 1
- key: graph-traversal-queries-do-2
  concept: graph-traversal-queries
  kind: check
  dimension: application
  format: blanks
  prompt: Cloud needs Databases and Networks. Databases needs SQL and Algorithms. Algorithms needs Programming, and
    Networks needs Programming. We look for everything that must be learnt before Cloud, one round of arrows at a
    time.
  text: |-
    Round 1 finds Databases and Networks.
    Round 2 finds SQL, Algorithms and {{Programming}}.
    Round 3 follows the arrow from Algorithms. It leads to a course that is {{already known}}.
    Round 4 {{has nothing to follow}}, so the search ends.
    In total, {{5}} courses come before Cloud.
  decoys:
  - new
  - '6'
  replies:
  - piece: new
    gap: 3
    note: Look at round 2. Which course came in through Networks?
  - piece: '6'
    gap: 4
    note: One course was reached on two paths. It has to be learnt only once.
  reference_answer: Remember what you have seen. Programming is reached through Networks and through Algorithms, but
    it counts once.
  difficulty: 2
- key: graph-traversal-queries-do-3
  concept: graph-traversal-queries
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `reachable(needs, start)` returns all courses that come before `start`, sorted by name. The dictionary `needs` lists the direct prerequisites. The data may contain a circle by mistake.

    Example: `reachable({'C': ['B'], 'B': ['A']}, 'C')` returns `['A', 'B']`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def reachable(needs, start):
        seen = set()
        todo = [start]
        while todo:
            course = todo.pop()
            for other in needs.get({{course}}, []):
                if {{other not in seen}}:
                    seen.add(other)
                    todo.append({{other}})
        return sorted(seen)
  decoys:
  - start
  - other not in todo
  - seen
  replies:
  - piece: start
    gap: 1
    note: 'Then every round looks at the first course again and never goes deeper. `reachable({''C'': [''B''], ''B'':
      [''A'']}, ''C'')` returns `[''B'']`.'
  - piece: other not in todo
    gap: 2
    note: 'This forgets a course as soon as it was handled. With a circle, `reachable({''A'': [''B''], ''B'': [''A'']},
      ''A'')` `never ends`.'
  - piece: seen
    gap: 3
    note: 'The list of work must hold single courses. A whole set cannot be looked up: `reachable({''C'': [''B''],
      ''B'': [''A'']}, ''C'')` stops with a `TypeError`.'
  reference_answer: The set `seen` does two jobs. It avoids double work, and it makes the search end if the data has
    a circle.
  difficulty: 4
- key: graph-traversal-queries-do-4
  concept: graph-traversal-queries
  kind: check
  dimension: comprehension
  format: choice
  prompt: A query looks for everybody within 5 steps of Ana in a social network. Each person has about 100 friends.
    Why can this be slow in any database, also in a graph database?
  options:
  - text: Each step can multiply the number of people by up to 100
    correct: true
  - text: A graph database has to scan all people at each step
    note: It follows the links of the people it has found. The trouble is how many these are.
  - text: Five steps always need five separate programs
    note: One query can describe all five steps. That does not make it slow.
  reference_answer: 100, 10,000, 1,000,000, and so on. Friends share friends, so the real numbers are smaller, but
    still large. Limit the depth, or stop at the first match.
  difficulty: 3
- key: recursive-sql-queries-do-1
  concept: recursive-sql-queries
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You have a list of pairs: "to do A you first need B". You want all steps that come before "bake the cake".
    You may use only one kind of move: look up, for each step on your sheet, what it needs, and add that to the sheet.
    What must stand on the sheet at the start?'
  options:
  - text: What "bake the cake" needs directly
    correct: true
  - text: Every step in the list
    note: Then steps for quite different jobs would be on the sheet from the beginning.
  - text: Nothing, because the move will fill it
    note: The move looks up steps that are on the sheet. An empty sheet stays empty.
  reference_answer: A start, and a move that is repeated until nothing new comes. A recursive query in SQL has exactly
    these two parts.
  difficulty: 1
- key: recursive-sql-queries-do-2
  concept: recursive-sql-queries
  kind: check
  dimension: application
  format: blanks
  prompt: A recursive query over (course, needs) starts with what Cloud needs and uses `UNION`, which drops repeated
    rows. The rows are (Cloud, Databases), (Cloud, Networks), (Databases, SQL), (Databases, Algorithms), (Algorithms,
    Programming), (Networks, Programming). Finish the trace, as PostgreSQL runs it.
  text: |-
    The first part gives Databases and Networks.
    Round 1 uses these two rows. It adds {{3 rows}}: SQL, Algorithms, Programming.
    Round 2 uses only {{the rows of round 1}}.
    It finds Programming once more, and `UNION` {{drops it}}.
    Now there are no new rows. The result has {{5 rows}}.
  decoys:
  - all rows so far
  - keeps it
  - 6 rows
  replies:
  - piece: all rows so far
    gap: 2
    note: Then Databases and Networks would be looked up again in every round. Only the newest rows are used.
  - piece: keeps it
    gap: 3
    note: '`UNION ALL` would do that. Plain `UNION` compares with all rows found so far.'
  - piece: 6 rows
    gap: 4
    note: That is the count with the second Programming. It was not added.
  reference_answer: Start 2 rows, round 1 adds 3, round 2 adds none. The query ends because a round came out empty.
  difficulty: 3
- key: recursive-sql-queries-do-3
  concept: recursive-sql-queries
  kind: check
  dimension: application
  format: blanks
  prompt: The table `requires (course, needs)` lists direct prerequisites. This query returns everything that comes
    before the course Cloud, each course once. Three pieces in the bank are mistakes.
  code: true
  text: |-
    WITH RECURSIVE needed(course) AS (
      SELECT needs FROM requires
      WHERE course = {{'Cloud'}}
      {{UNION}}
      SELECT requires.needs
      FROM requires
      JOIN needed ON requires.course = {{needed.course}}
    )
    SELECT course FROM needed;
  decoys:
  - '''Programming'''
  - UNION ALL
  - requires.needs
  replies:
  - piece: '''Programming'''
    gap: 1
    note: Programming needs nothing, so the first part finds no row, and the result is empty.
  - piece: UNION ALL
    gap: 2
    note: Programming is reached on two paths, through Networks and through Algorithms. It would come out twice.
  - piece: requires.needs
    gap: 3
    note: That asks for courses that need themselves. There are none, so the search stops after Databases and Networks.
  reference_answer: The part before `UNION` is the start. The part after it joins the table with the rows found last,
    and is repeated.
  difficulty: 4
- key: recursive-sql-queries-do-4
  concept: recursive-sql-queries
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A query follows links with `UNION` and also returns the number of steps, as in (course, steps). By mistake
    the data contains a circle: A needs B, and B needs A. What happens?'
  options:
  - text: It ends, because `UNION` drops repeated rows
    note: (A, 2) and (A, 4) are different rows, so nothing is repeated.
  - text: It never ends, because each round makes new rows
    correct: true
  - text: It ends at once with an error about the circle
    note: The database does not look for circles unless you ask for it.
  reference_answer: With the step number, each trip around the circle gives a new row. Add a limit such as `steps
    < 20`, or use the `CYCLE` clause in PostgreSQL 14 or later.
  difficulty: 3
- key: graph-data-models-recall-1
  concept: graph-data-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two building blocks of a graph?
  options:
  - text: Rows and columns
    note: These are the parts of a table.
  - text: Vertices and edges
    correct: true
  - text: Keys and documents
    note: These belong to a document store.
  reference_answer: Things are vertices, and the links between them are edges.
  difficulty: 1
- key: graph-data-models-recall-2
  concept: graph-data-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question is hard to write with a fixed number of joins?
  options:
  - text: All the parts inside a machine, at any depth
    correct: true
  - text: The supplier of one given part
    note: One join is enough.
  - text: The number of parts that each supplier sells
    note: One join and a `GROUP BY` do it.
  reference_answer: Parts contain parts, and you do not know in advance how deep it goes.
  difficulty: 1
- key: graph-data-models-apply-1
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An app stores invoices. Each is shown whole, with its own lines, and nothing links one to another. Is a
    graph database a good choice?
  options:
  - text: Yes, because an invoice is related to its lines
    note: This is a small tree. A document or two tables fit well.
  - text: Yes, because graphs can store any data at all
    note: They can, but that does not make them the best fit.
  - text: No, there are hardly any links to follow
    correct: true
  reference_answer: The benefit of a graph appears when queries walk along links.
  difficulty: 2
- key: graph-data-models-solve-1
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A bus network is stored as a graph with an arrow for each direct ride. There are direct rides from Port
    to Mill, from Mill to Park, from Park to Mill, and from Mill to Zoo. Type the missing parts.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - two
    - Two
    - TWO
  - - zoo
    - ZOO
    - the Zoo
    - the zoo
    - The Zoo
    - THE ZOO
    - The zoo
  text: |-
    The graph has {{4}} stops and as many arrows.
    From Port to Zoo you ride along {{2}} arrows.
    No arrow starts at {{Zoo}}, so from there you cannot go on.
  decoys:
  - '3'
  - Port
  replies:
  - piece: '3'
    gap: 2
    note: Port to Mill, then Mill to Zoo. Park is a detour.
  - piece: Port
    gap: 3
    note: An arrow leads from Port to Mill.
  reference_answer: 'Stops: Port, Mill, Park, Zoo. Arrows have a direction: you can arrive at Zoo, but not leave it.'
  difficulty: 2
- key: graph-data-models-solve-2
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A company stores which firm owns which firm, as rows of (owner, owned). Ownership chains can be 1 or 12
    steps long. Which two designs can both answer "Which firms does Alder control, directly or through others?"
  options:
  - text: An edge table with a recursive query, or a graph database
    correct: true
  - text: One column for each level, or one document for each firm
    note: Twelve columns fail at step 13. A document for each firm shows only its direct links.
  - text: A table with a single join, or a larger server
    note: A single join sees one step of the chain. Speed does not add the other steps.
  reference_answer: The data is the same graph in both cases. What differs is the language of the query and how the
    links are stored.
  difficulty: 3
- key: graph-data-models-solve-4
  concept: graph-data-models
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes how to keep a social network in two tables. One line does not work. Find it and fix
    it.
  lines:
  - The table people has one row for each person.
  - The table friendships has one row for each pair of friends.
  - Each row of friendships holds the names of the two people.
  - An index on each of its two columns helps to find friends quickly.
  wrong: 2
  fix: Each row of friendships holds the ids of the two people.
  decoys:
  - Each row of friendships holds one person and a count of friends.
  - Each row of friendships holds full copies of both people.
  replies:
  - piece: Each row of friendships holds one person and a count of friends.
    note: A count does not say who the friends are. No link can be followed.
  - piece: Each row of friendships holds full copies of both people.
    note: Somebody with 300 friends would stand in the table 300 more times, and each change must reach all copies.
  reference_answer: Two people can have the same name, and names change. An edge has to point to exactly one vertex,
    so it uses ids.
  difficulty: 3
- key: graph-traversal-queries-recall-1
  concept: graph-traversal-queries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A search follows links step by step. When is it finished?
  options:
  - text: After as many steps as there are tables
    note: The number of tables says nothing about the length of a chain.
  - text: When a round finds nothing new
    correct: true
  - text: When it comes back to the start
    note: It may never do so. A family tree has no way back.
  reference_answer: No new vertex means no new links to follow.
  difficulty: 1
- key: graph-traversal-queries-recall-2
  concept: graph-traversal-queries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a graph search keep a list of the vertices it has already visited?
  options:
  - text: To return them in the order of their names
    note: The order is a matter of display. The list protects the search itself.
  - text: To delete them from the graph afterwards
    note: A search only reads. The graph stays as it is.
  - text: To avoid double work and endless circles
    correct: true
  reference_answer: If A links to B and B links to A, a search without memory would go round for ever.
  difficulty: 1
- key: graph-traversal-queries-solve-1
  concept: graph-traversal-queries
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A file `main` includes `shop` and `log`. The file `shop` includes `cart` and `log`. The file `cart` includes
    `price`. No other file includes anything. Somebody changes `price`. We look for all files that must be rebuilt
    because they include it, directly or through others. Type the names and the number.
  typed: true
  accept:
  - - Cart
    - CART
  - - Shop
    - SHOP
  - - Main
    - MAIN
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
  text: |-
    Round 1 finds {{cart}}, which includes `price` itself.
    Round 2 finds {{shop}}.
    Round 3 finds {{main}}.
    The file `log` is found in {{0}} rounds.
  decoys:
  - '1'
  replies:
  - piece: '1'
    gap: 4
    note: Does `log` include anything? Follow the arrows backwards from `price`.
  reference_answer: 'This search runs against the direction of the links: from a file to those that include it. The
    file `log` includes nothing, so no path leads from it to `price`.'
  difficulty: 2
- key: graph-traversal-queries-solve-2
  concept: graph-traversal-queries
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer explains a search for all firms that belong to Alder, directly or through others. One line is
    wrong. Find it and fix it.
  lines:
  - Start with the firms that Alder owns directly.
  - In each round, look up what the new firms own.
  - Skip firms that were found before.
  - Stop after as many rounds as Alder has direct firms.
  wrong: 3
  fix: Stop when a round brings no new firm.
  decoys:
  - Stop after three rounds.
  - Stop when a firm owns nothing.
  replies:
  - piece: Stop after three rounds.
    note: A chain of four firms would lose its last one, without any error.
  - piece: Stop when a firm owns nothing.
    note: One branch has ended there. The others may go on.
  reference_answer: The number of direct firms says how wide the first round is, not how deep the chains go.
  difficulty: 3
- key: graph-traversal-queries-solve-3
  concept: graph-traversal-queries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'In the graph language Cypher, `[:PARENT_OF*1..]` means "one or more steps along PARENT_OF". Which question
    fits the pattern `(a {name: ''Rosa''})-[:PARENT_OF*1..]->(d)`?'
  options:
  - text: Who are the ancestors of Rosa?
    note: The arrow points away from Rosa. Ancestors would need it the other way round.
  - text: Who are all the descendants of Rosa?
    correct: true
  - text: Who are the children of Rosa, and nobody else?
    note: That would be exactly one step. The star with `1..` allows more.
  reference_answer: The pattern gives the start, the direction and the kind of link. The database works out the steps.
  difficulty: 3
- key: recursive-sql-queries-recall-1
  concept: recursive-sql-queries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two parts of a recursive query in SQL?
  options:
  - text: A query for the rows and a query for the columns
    note: Both parts must return the same columns. They differ in what they read.
  - text: A loop with a counter and a list of results
    note: There is no counter to write. The database repeats by itself until nothing new comes.
  - text: A start, and a step that uses the rows found
    correct: true
  reference_answer: They are joined by `UNION` or `UNION ALL`. The second part refers to the query by its own name.
  difficulty: 1
- key: recursive-sql-queries-recall-2
  concept: recursive-sql-queries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a recursive SQL query, what is the difference between `UNION` and `UNION ALL`?
  options:
  - text: '`UNION` drops repeated rows, `UNION ALL` keeps them'
    correct: true
  - text: '`UNION` runs once, `UNION ALL` repeats'
    note: Both repeat. They differ in which rows are kept.
  - text: '`UNION` sorts the result, `UNION ALL` does not'
    note: Neither promises an order. For that you need `ORDER BY`.
  reference_answer: If the links can form a circle, and the rows hold nothing but the ids, `UNION` lets the query
    end.
  difficulty: 1
- key: recursive-sql-queries-solve-1
  concept: recursive-sql-queries
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The table `follows (person, friend)` contains a circle: Ana follows Ben, Ben follows Chidi, and Chidi follows
    Ana. This query should list everybody who can be reached from Ana, but it never ends. Fix one line.'
  code: true
  lines:
  - WITH RECURSIVE reach(person) AS (
  - '  SELECT friend FROM follows WHERE person = ''Ana'''
  - '  UNION ALL'
  - '  SELECT follows.friend FROM follows'
  - '  JOIN reach ON follows.person = reach.person'
  - )
  - SELECT person FROM reach;
  wrong: 2
  fix: '  UNION'
  decoys:
  - '  EXCEPT'
  - '  INTERSECT'
  replies:
  - piece: '  EXCEPT'
    note: A recursive query needs `UNION` or `UNION ALL` between its parts. With `EXCEPT`, the database refuses it.
  - piece: '  INTERSECT'
    note: A recursive query needs `UNION` or `UNION ALL` between its parts. With `INTERSECT`, the database refuses
      it.
  reference_answer: After Ben, Chidi and Ana, the next row would be Ben again. `UNION` drops it, no new row is left,
    and the query ends.
  difficulty: 4
- key: recursive-sql-queries-solve-2
  concept: recursive-sql-queries
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Rows of (part, contains): (bike, wheel), (bike, frame), (wheel, rim), (wheel, bolt), (frame, bolt). A recursive
    query starts with what the bike contains and goes on to the end, with `UNION ALL`. How many rows does it return?'
  answer: 5
  tolerance: 0
  unit: rows
  reference_answer: 'Start: wheel, frame. Next round: rim, bolt, bolt. That is 5 rows, and bolt comes twice. With
    `UNION` there would be 4.'
  difficulty: 3
- key: recursive-sql-queries-solve-3
  concept: recursive-sql-queries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A recursive query returns all prerequisites of a course with the largest number of steps to each: Programming
    3, SQL 2, Algorithms 2, Databases 1, Networks 1. You want to plan the studies so that nothing comes before what
    it needs. In which order do you teach?'
  options:
  - text: By the number of steps, smallest first
    note: Then Databases would come before SQL, which it needs.
  - text: By name, since all of them are needed
    note: Algorithms would come before Programming, which it needs.
  - text: By the number of steps, largest first
    correct: true
  reference_answer: If a course needs another, the other lies at least one step further away. So start with the furthest.
    Two courses with the same number do not need each other.
  difficulty: 3
- key: recursive-sql-queries-solve-4
  concept: recursive-sql-queries
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A forum stores comments as (id, reply_to). The rows are (2, 1), (3, 1), (4, 2), (5, 4). A recursive SQL
    query lists everything below comment 1. Type the missing parts.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - five
    - Five
    - FIVE
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
  - - recursive
  text: |-
    The start gives comments 2 and 3.
    The first round adds comment {{4}}.
    The second round adds comment {{5}}.
    The third round adds {{0}} rows, and the query ends.
    The keyword that allows a query to refer to itself is WITH {{RECURSIVE}}.
  decoys:
  - '3'
  replies:
  - piece: '3'
    gap: 2
    note: Comment 3 was already there at the start. Which row has 4 on its right side?
  reference_answer: Each round follows one more level of replies. The round without a new row is the last one.
  difficulty: 3
- key: graph-data-models-connect-1
  concept: graph-data-models
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop has three questions. Show customer Ana with all orders. List every order that contains a lamp. Find
    everybody who was invited by Ana, directly or through others. All data is in tables. Which question needs a recursive
    query?
  options:
  - text: 'Only the third: nobody knows how long a chain of invitations is'
    correct: true
  - text: 'The second and the third: both follow links between tables'
    note: 'From the order to its lines and from there to the product: two joins, always.'
  - text: 'All three: each of them needs data from several tables'
    note: Several tables need several joins. The number is known when you write the query.
  reference_answer: Count the steps. A fixed number means joins, or nesting. An unknown number means recursion, or
    a graph query.
  difficulty: 4
- key: graph-traversal-queries-connect-2
  concept: graph-traversal-queries
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A company keeps its orders in tables. A second system, a graph database, is filled from them every night
    and answers "who is connected to whom". One morning the two disagree. Which one is right?
  options:
  - text: The graph database, because it is made for links
    note: It is made to search them quickly. Where did its links come from?
  - text: The tables, because the graph is filled from them
    correct: true
  - text: 'Neither: the data has to be entered again'
    note: One of the two is the source, so the other can be built again from it.
  reference_answer: The tables are the system of record, and the graph is derived data. Fill it again, and look for
    the reason why it fell behind.
  difficulty: 3
- key: graph-data-models-distinguish-1
  concept: graph-data-models
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which data is a tree that nests well in a document, and which is a graph?
  groups:
    Tree:
    - 'A form: sections, each with its own questions'
    - 'A menu: headings, and dishes listed once each'
    - 'A manual: chapters, sections and paragraphs'
    Graph:
    - Roads between towns
    - Courses that need other courses
    - Who follows whom
  replies:
  - piece: 'A form: sections, each with its own questions'
    note: Each question sits in one section.
  - piece: 'A menu: headings, and dishes listed once each'
    note: Each dish has one heading.
  - piece: 'A manual: chapters, sections and paragraphs'
    note: Each paragraph has one place.
  - piece: Roads between towns
    note: Many ways lead to a town, and roads form loops.
  - piece: Courses that need other courses
    note: One course can be needed by many.
  - piece: Who follows whom
    note: Anyone can be linked with anyone, in both directions.
  reference_answer: In a tree each item has one place under one parent. Once items are shared or links form loops, it
    is a graph.
  difficulty: 3
- key: graph-data-models-transfer-1
  concept: graph-data-models
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A food web has a row for each (eater, food): (rabbit, grass), (mouse, grass), (fox, rabbit), (fox, mouse),
    (owl, mouse), (hawk, mouse), (hawk, rabbit). Read it as a graph with an arrow from eater to food.'
  text: |-
    The graph has {{6}} vertices and {{7}} edges.
    The number of arrows that arrive at mouse is {{3}}.
  decoys:
  - '14'
  - '4'
  - '2'
  replies:
  - piece: '14'
    gap: 1
    note: That counts every name in every row. A thing named twice is still one vertex.
  - piece: '4'
    gap: 3
    note: Mouse stands in four rows, but in one of them the arrow leaves mouse.
  - piece: '2'
    gap: 3
    note: Fox, owl and hawk all eat mice.
  reference_answer: Each animal or plant is one vertex, and each row is one edge. Mouse is named four times but drawn
    once.
  difficulty: 3
- key: graph-traversal-queries-distinguish-1
  concept: graph-traversal-queries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Arrows go from a package to what it needs: app to web, app to db, web to log, db to log, cli to db, log to
    fmt, tests to web. Sort the others by their relation to db, directly or through others.'
  groups:
    db needs it:
    - log
    - fmt
    It needs db:
    - app
    - cli
    Neither:
    - web
    - tests
  replies:
  - piece: log
    note: An arrow goes from db to log.
  - piece: fmt
    note: From db to log, then from log to fmt.
  - piece: app
    note: An arrow goes from app to db.
  - piece: cli
    note: An arrow goes from cli to db.
  - piece: web
    note: It needs log, as db does, but no path along the arrows links web and db.
  - piece: tests
    note: It reaches web, log and fmt, but never db.
  reference_answer: Following the arrows from db finds what it needs. Following them backwards finds what needs it. The
    two searches give different sets.
  difficulty: 3
- key: graph-traversal-queries-transfer-1
  concept: graph-traversal-queries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A spreadsheet holds `B1 = A1 * 2`, `C1 = B1 + 1`, `D1 = A1 + C1`, `E1 = D1 * 10` and `F1 = G1 + 1`. A1 changes.
    Put the cells to recalculate in order, so that each is worked out once.
  items:
  - B1
  - C1
  - D1
  - E1
  decoys:
  - F1
  replies:
  - piece: F1
    note: F1 reads only G1. No path leads from A1 to it.
  - piece: C1
    before: B1
    note: C1 reads B1, which would still hold the old value.
  - piece: D1
    before: C1
    note: D1 reads C1, which would still hold the old value.
  - piece: E1
    before: D1
    note: E1 reads D1, which would still hold the old value.
  reference_answer: Follow the links from A1 to everything that uses it, and work out a cell only after the cells it reads.
  difficulty: 3
- key: recursive-sql-queries-distinguish-1
  concept: recursive-sql-queries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: The query should list everything that comes before Cloud, at any depth, and nothing else. It also lists courses
    that have nothing to do with Cloud. Fix one line.
  code: true
  lines:
  - WITH RECURSIVE needed(course) AS (
  - '  SELECT needs FROM requires WHERE course = ''Cloud'''
  - '  UNION'
  - '  SELECT r.needs FROM requires AS r'
  - '  JOIN requires AS p ON r.course = p.needs'
  - )
  - SELECT course FROM needed;
  wrong: 4
  fix: '  JOIN needed ON r.course = needed.course'
  decoys:
  - '  JOIN needed ON r.needs = needed.course'
  - '  JOIN requires AS p ON r.needs = p.course'
  replies:
  - piece: '  JOIN needed ON r.needs = needed.course'
    note: This asks which courses need a found course, and then returns what was found already.
  - piece: '  JOIN requires AS p ON r.needs = p.course'
    note: It still never looks at the rows found, so other courses stay in.
  reference_answer: A recursive step has to join with the query's own name. A join of the table with itself knows nothing
    about the rows found for Cloud.
  difficulty: 3
- key: recursive-sql-queries-transfer-1
  concept: recursive-sql-queries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: The table `folders (id, parent, mb)` holds a tree of folders. Return the total size of folder 2, counting the
    folder itself and everything below it.
  code: true
  text: |-
    WITH RECURSIVE inside(id, mb) AS (
      SELECT id, mb FROM folders WHERE {{id = 2}}
      UNION ALL
      SELECT f.id, f.mb FROM folders AS f
      JOIN inside ON {{f.parent = inside.id}}
    )
    SELECT {{SUM(mb)}} FROM inside;
  decoys:
  - parent = 2
  - f.id = inside.parent
  - COUNT(mb)
  replies:
  - piece: parent = 2
    gap: 1
    note: This starts below folder 2, so its own size is left out.
  - piece: f.id = inside.parent
    gap: 2
    note: '`inside` has no column `parent`, so the database stops with an error.'
  - piece: COUNT(mb)
    gap: 3
    note: That counts the folders, not their size.
  reference_answer: The start is the folder itself. Each round adds the folders whose parent was found in the round before.
  difficulty: 3
---

## Dots and arrows {#graph-data-models}
<!-- locator: Idea 1 -->
<!-- concept: graph-data-models -->
<!-- level: beginner -->

Draw a family on paper. Each person is a dot. Each "is a parent of" is an arrow.

Rosa has an arrow to Ivo and one to Lea. Ivo has an arrow to Mai.

Now somebody asks: "Who are the descendants of Rosa?" Put your finger on Rosa and follow the arrows. The paper shows the links, so you can simply walk along them.

In some data, the links matter as much as the things: roads between towns, friends, courses that need other courses.

A **graph** is such a drawing, stored in a computer. A dot is called a **vertex**. An arrow is called an **edge**.

<!-- level: intermediate -->

As in the family drawing, a graph has **vertices** (things) and **edges** (links). Take courses and what they need first:

- Cloud needs Databases and Networks
- Databases needs SQL and Algorithms
- Algorithms needs Programming
- Networks needs Programming

That is 6 courses and 6 edges. In a **property graph**, vertices and edges can both carry details, and each edge has a label, such as `NEEDS`.

You do not need a special database for this. A table `requires (course, needs)` with one row for each edge holds the same graph. It is a link table, with one difference: both columns point to the *same* kind of thing.

The graph has no fixed top and no fixed depth. That is what sets it apart from a nested document. Programming is needed by two courses, so it has no single place in a tree.

<!-- level: advanced -->

There is a second common form, the **triple**: subject, predicate, object, as in (Cloud, needs, Databases). RDF stores use it, and SPARQL is their query language. Triples and property graphs can express much the same facts.

A graph can grow in all directions. A new kind of link, such as `TAUGHT_BY`, needs no new table. The price is familiar from schema-on-read: unless you add rules, nothing stops a wrong edge.

Do not choose a graph database because your data "has relations". Nearly all data has. Look at the questions:

- A known number of steps: joins in a relational database do well.
- An unknown or large number of steps, or patterns of several links at once: a graph language is shorter to write and easier to read.

Vendors of graph databases often say that joins get slow with many links. That depends on indexes, on the size of the data and on the query. Measure with your own.


## Follow the arrows to the end {#graph-traversal-queries}
<!-- locator: Idea 2 -->
<!-- concept: graph-traversal-queries -->
<!-- level: beginner -->

You want to find all descendants of Rosa. Do it in rounds.

- Round 1: the children of Rosa are Ivo and Lea.
- Round 2: the children of Ivo and Lea. That is Mai.
- Round 3: the children of Mai. There are none. Stop.

You did not know at the start that there would be three rounds. The search tells you when it is finished: a round brings nobody new.

One more rule: tick off each person you have found. In a family you can reach a person on two ways, for example when two cousins marry. Without ticks you would count them twice.

This walk is called a **traversal**.

<!-- level: intermediate -->

The rounds of the family search work for any graph. What must you learn before Cloud?

1. Follow the arrows from Cloud: Databases, Networks.
2. From these two: SQL, Algorithms, Programming.
3. From these three: Programming, which is already known.
4. Nothing new. Stop. Five courses.

The new finds of a round are called the **frontier**. The set of ticked courses is the **visited set**. It also protects you from circles: if A needs B, and B needs A, a search without memory never ends.

Graph languages let you write only the pattern. In Cypher, `*1..` means one or more steps:

```
MATCH (:Course {name: 'Cloud'})-[:NEEDS*1..]->(c)
RETURN DISTINCT c.name
```

The direction matters. Along the arrows you find what Cloud needs. Against them, starting from Programming, you find every course that depends on it.

<!-- level: advanced -->

What does a traversal cost? Roughly one lookup for each vertex and each edge that it touches. The size of the whole graph matters little, as long as each lookup uses an index or a direct pointer. The *reach* matters: with 100 links per person, four steps can touch up to 100 million paths.

So practical queries set limits: a maximum depth, a filter on the kind of link, or a stop at the first match. Searching from both ends at once also helps when start and goal are known.

Languages differ in how they treat circles. By default, Cypher does not use the same edge twice within one match, so a circle cannot trap it. But the same course can come out once for each path, which is why the query says `DISTINCT`.

**Where the picture breaks down:** in a family tree, time runs in one direction, so nobody is their own ancestor. Course lists, links between web pages and ownership of firms have no such law. Expect circles, also by mistake.


## The same walk in SQL {#recursive-sql-queries}
<!-- locator: Idea 3 -->
<!-- concept: recursive-sql-queries -->
<!-- level: beginner -->

Imagine a sheet of paper and a helper.

First you write down the children of Rosa: Ivo and Lea. That is the **start**.

Then you give the helper one instruction: "For each *new* name on the sheet, look up the children and add them." The helper repeats this until there is nothing to add.

You did not say how many times. The instruction refers to the sheet, and the sheet grows by it. This is called **recursion**.

SQL can do this too. You write two small queries: one for the start, and one for the step that is repeated. The database is the helper.

<!-- level: intermediate -->

The sheet with its start and its repeated step looks like this in SQL:

```
WITH RECURSIVE needed(course) AS (
  SELECT needs FROM requires
  WHERE course = 'Cloud'
  UNION
  SELECT requires.needs FROM requires
  JOIN needed ON requires.course = needed.course
)
SELECT course FROM needed;
```

1. The first `SELECT` is the start: Databases, Networks.
2. The second one joins the table with the rows found **last**. It adds SQL, Algorithms and Programming.
3. The next round finds only Programming again. `UNION` drops it.
4. No new rows, so the query ends with 5 courses.

`UNION ALL` would keep the second Programming: 6 rows. If the links form a circle, `UNION ALL` never ends.

Compare this with Cypher. There, one line says "one or more steps". SQL makes you write the step yourself, but it runs in the database you already have.

<!-- level: advanced -->

Two details decide whether the query ends. `UNION` compares **whole rows**. If you add a column with the number of steps, (Programming, 2) and (Programming, 3) are both kept. In a circle, the number grows for ever. Add a limit, or let PostgreSQL 14 or later watch the path with its `CYCLE` clause.

The number of steps is still useful. Take the *largest* one for each course, and teach the courses from the largest to the smallest. Then each comes after everything it needs, provided there is no circle.

Systems differ inside. PostgreSQL works in rounds, with all new rows at once. SQLite takes one row at a time from a queue. The set of rows in this example is the same. Do not rely on the order: use `ORDER BY`.

An index on `requires (course)` matters here, since each round looks up courses. The planner has little to go on when it guesses how many rows a round will bring, so check slow recursive queries with `EXPLAIN ANALYZE`.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on graph-like data models.
- [WITH queries](https://www.postgresql.org/docs/current/queries-with.html) in the PostgreSQL documentation, with the rules for recursion and circles.
- [The WITH clause](https://www.sqlite.org/lang_with.html) in SQLite: many short recursive examples to try out.
- [Variable-length paths](https://neo4j.com/docs/cypher-manual/current/patterns/variable-length-paths/) in the Cypher manual.
