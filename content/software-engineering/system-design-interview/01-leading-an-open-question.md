---
slug: leading-an-open-question
title: Leading an open question
objectives:
- Put the four steps of a design interview in order
- Ask the questions that change the design
concepts:
- design-interview-steps
- scoping-questions
exercises:
- key: design-interview-steps-recall-1
  concept: design-interview-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which step comes first in a design interview?
  options:
  - text: 'Scope: use cases and constraints'
    correct: true
  - text: 'Scale: caches, replicas and shards'
    note: You cannot scale a design that does not exist yet.
  - text: 'Core components: tables and API'
    note: The tables depend on the use cases, which are still unknown.
  reference_answer: Every later choice depends on what the system has to do, and for how many.
  difficulty: 1
- key: design-interview-steps-recall-2
  concept: design-interview-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who is expected to lead the conversation?
  options:
  - text: The candidate
    correct: true
  - text: The interviewer
    note: They answer questions and give hints. The path is yours to choose.
  - text: Nobody, it is a written test
    note: It is a conversation, usually at a whiteboard or in a shared document.
  reference_answer: Leading also means saying which step you are in and when you move on.
  difficulty: 1
- key: design-interview-steps-apply-1
  concept: design-interview-steps
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A candidate hears "Design a chat app" and draws twelve sharded databases in the first minute. What should
    have come before?
  options:
  - text: Questions about users, features and load
    correct: true
  - text: A choice between two database products
    note: A product is chosen later still, once the needs are known.
  - text: A longer look at how sharding works
    note: The details of sharding matter only if the load calls for it.
  reference_answer: Twelve databases may be far too many or too few. Without numbers, nobody can tell.
  difficulty: 2
- key: scoping-questions-recall-1
  concept: scoping-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a scoping question worth asking?
  options:
  - text: If its answers lead to different designs
    correct: true
  - text: If it shows how much you have read already
    note: A question that changes nothing only uses up time.
  - text: If the interviewer cannot answer it at all
    note: Then you make an assumption and go on.
  reference_answer: '"How many reads for each write?" is worth asking. "Which logo?" is not.'
  difficulty: 1
- key: scoping-questions-recall-2
  concept: scoping-questions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The interviewer answers your question with "You decide." What do you do?
  options:
  - text: State an assumption and write it down
    correct: true
  - text: Ask once more until you get a number
    note: 'You already have the answer: the number is yours to choose.'
  - text: Leave the point open and draw the design
    note: Later choices would then rest on a number that nobody has heard.
  reference_answer: A stated assumption can be corrected. A silent one cannot.
  difficulty: 1
- key: scoping-questions-apply-1
  concept: scoping-questions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are designing a page that shows how often a video was watched. Which question changes the design most?
  options:
  - text: May the count be a few minutes old?
    correct: true
  - text: Which colour should the counter have?
    note: This changes a style sheet, not the system.
  - text: Which language do the servers use?
    note: The same design can be built in many languages.
  reference_answer: If it may be old, views can be counted in batches. If it must be exact at once, each view has
    to update a shared counter.
  difficulty: 2
- key: scoping-questions-connect-1
  concept: scoping-questions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'In step 4 the interviewer says: "By the way, users write as often as they read." You had assumed 100
    reads for each write, and drawn a large cache. What now?'
  options:
  - text: Correct the assumption, and question the cache
    correct: true
  - text: Keep the design, since step 1 is finished
    note: A later step may correct an earlier one. The numbers have changed.
  - text: Start over from the beginning with a new drawing
    note: Only what rested on the wrong assumption has to change.
  reference_answer: The cache was there for repeated reads. Say which part rested on the old number, and change
    that part.
  difficulty: 3
- key: design-interview-steps-do-1
  concept: design-interview-steps
  kind: check
  dimension: application
  format: order
  prompt: You are asked to design a photo service. Put the four steps in order.
  items:
  - Agree on use cases, users and load
  - Sketch the main parts and how they connect
  - Work out the tables, the API and the keys
  - Find the bottleneck and remove it
  reference_answer: Scope, high-level design, core components, scale.
  difficulty: 2
- key: design-interview-steps-do-2
  concept: design-interview-steps
  kind: check
  dimension: application
  format: sort
  prompt: In which step does this belong?
  groups:
    Scope:
    - How many photos are uploaded each month?
    - Are private albums needed?
    Core components:
    - The table `photos` has the columns id, owner and address
    Scale:
    - Reads fill the database, so a cache goes in front
  reference_answer: Questions come first, details next, and growth last.
  difficulty: 2
- key: design-interview-steps-solve-3
  concept: design-interview-steps
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A candidate's plan for a chat service. Find the line that comes too early, and replace it.
  lines:
  - First I split the database over 12 servers.
  - Then I sketch the clients, the servers and the store.
  - Then I design the message table and the API.
  - Last, I look for the part that fails first.
  wrong: 0
  fix: First I ask who uses it, and how many messages they send.
  decoys:
  - First I choose the product for the database.
  - First I draw the final design with all its parts.
  reference_answer: Whether one server or twelve are needed follows from the answers.
  difficulty: 2
- key: scoping-questions-do-1
  concept: scoping-questions
  kind: check
  dimension: application
  format: sort
  prompt: You design a counter for video views. Does the answer change the design?
  groups:
    Changes the design:
    - May the count be an hour old?
    - Are there 10 views a second, or 100,000?
    Changes nothing:
    - Is the counter blue or grey?
    - Is the number shown on the left or on the right?
  reference_answer: Age and load decide between one update per view and one job per hour.
  difficulty: 2
- key: scoping-questions-do-2
  concept: scoping-questions
  kind: check
  dimension: application
  format: blanks
  prompt: '"You decide," says the interviewer. State your assumptions: 10 million people read 10 notes each a month,
    and 1 million new notes are written.'
  text: I assume {{100 million}} reads and {{1 million}} writes a month. That is a ratio of reads to writes of {{100
    to 1}}.
  decoys:
  - 10 to 1
  - 1 to 100
  - 20 million
  reference_answer: 10 million × 10 = 100 million reads, and 100 for each write. Now everybody can see what the
    design rests on.
  difficulty: 2
- key: scoping-questions-solve-3
  concept: scoping-questions
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'A service for sharing notes, in 45 minutes. The interviewer says: "Only the core: make a note, open it
    by its link." In scope or out?'
  groups:
    In scope:
    - Create a note and return a link
    - Show a note when its link is opened
    Out of scope:
    - Comments under a note
    - Folders and accounts
    - A mobile app
  reference_answer: Two use cases done properly are enough. Say aloud what you leave out.
  difficulty: 2
- key: design-interview-steps-distinguish-1
  concept: design-interview-steps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Step 2 sketches the main parts and how they connect. Step 3 details the parts that matter most. You design
    a food order app. Which step is each note from?
  groups:
    High-level design:
    - Boxes for the app, server and database
    - An arrow from the app to the server
    - A box for the outside payment service
    Core components:
    - The columns of the orders table
    - What the place-order call sends back
    - How an order number is made
  replies:
  - piece: Boxes for the app, server and database
    note: These are the main parts.
  - piece: An arrow from the app to the server
    note: This is a link between parts.
  - piece: A box for the outside payment service
    note: It is one more main part. Its details come later.
  - piece: The columns of the orders table
    note: This is detail inside the database.
  - piece: What the place-order call sends back
    note: This is detail of the API.
  - piece: How an order number is made
    note: This is how one key is made.
  reference_answer: 'A sketch shows which parts exist. The core components say what is inside them: tables, API calls
    and keys.'
  difficulty: 3
- key: design-interview-steps-transfer-1
  concept: design-interview-steps
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A club asks you to organise a charity run. Treat it like a design interview, and put your notes in the order
    of the four steps.
  items:
  - Ask how many runners come, and what they need
  - 'Sketch the route: start, water and finish'
  - Write out the sign-up form and timing list
  - Find where runners will queue, and widen it
  replies:
  - piece: 'Sketch the route: start, water and finish'
    before: Ask how many runners come, and what they need
    note: A route cannot be chosen before you know how many run and what they need.
  - piece: Write out the sign-up form and timing list
    before: 'Sketch the route: start, water and finish'
    note: The details belong to parts that the sketch has not shown yet.
  - piece: Find where runners will queue, and widen it
    before: Write out the sign-up form and timing list
    note: You look for the bottleneck when there is a whole plan to look at.
  reference_answer: Needs first, then the whole route, then the details, and last the place that will jam.
  difficulty: 3
- key: scoping-questions-distinguish-1
  concept: scoping-questions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You design a chat app. Is each question about use cases, load or quality?
  groups:
    Use cases:
    - Can a sent message be edited?
    - Are voice calls part of it?
    Load:
    - How many messages a second at the peak?
    - How many reads for each message written?
    Quality:
    - Must a message arrive within a second?
    - May chat stop for an hour a month?
  replies:
  - piece: Can a sent message be edited?
    note: It asks what a user can do.
  - piece: Are voice calls part of it?
    note: It asks what is in scope.
  - piece: How many messages a second at the peak?
    note: It counts requests.
  - piece: How many reads for each message written?
    note: It counts reads against writes.
  - piece: Must a message arrive within a second?
    note: It asks how fast.
  - piece: May chat stop for an hour a month?
    note: It asks how available.
  reference_answer: Use cases say what must work, load says how much of it there is, and quality says how well it
    must work.
  difficulty: 3
- key: scoping-questions-transfer-1
  concept: scoping-questions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Friends ask for a site to share the photos of their wedding. Find the question that would change nothing
    in the system, and replace it with one that would.
  lines:
  - How many guests will upload photos?
  - Must guests sign in to see the photos?
  - Which font do you like for the title?
  - May a new photo take a minute to appear?
  wrong: 2
  fix: How long must the photos be kept?
  decoys:
  - What colour should the upload button be?
  - Do you prefer round or square corners?
  replies:
  - piece: What colour should the upload button be?
    note: Any colour gives the same system.
  - piece: Do you prefer round or square corners?
    note: This changes the look only.
  reference_answer: How long the photos are kept decides how much storage is needed and whether old data must be removed.
    A font changes only the look.
  difficulty: 3
---

## Four steps, and you lead {#design-interview-steps}
<!-- locator: Idea 1 -->
<!-- concept: design-interview-steps -->
<!-- level: beginner -->

A friend says: "Plan me a holiday." You do not book a flight at once. You ask where, when and with whom. Then you sketch the route. Then you choose the hotels. Last, you check what happens if a train is late.

A design interview works the same way. Somebody says: "Design a service for sharing photos." There is no single right answer. They want to see how you get from a vague wish to a plan.

You lead. The other person answers questions and gives hints.

<!-- level: intermediate -->

A system design interview is an open conversation, and you are expected to lead it. Four steps keep it in order:

1. **Scope**: use cases, constraints and assumptions.
2. **High-level design**: the main parts and the links between them.
3. **Core components**: the details of the few parts that matter most, such as the API, the tables and how keys are made.
4. **Scale**: find the bottleneck, fix it, look again.

Say 10 million writes a month came up in step 1. That is about 4 per second, so in step 4 you can explain why one database is enough for writes.

These lessons are practice. Real interviews differ between companies, and some do not have this kind of interview at all.

<!-- level: advanced -->

The steps are an order for talking, not a wall between topics. If a number in step 4 shows that an assumption from step 1 was wrong, go back and say so. That is good engineering, and it is easy to follow when it is said aloud.

The most common way to go wrong is to start at step 4: a drawing with caches, queues and shards before anybody has asked how many users there are. Each of those parts may be right for some system. Without the numbers, nobody can tell whether it is right for this one. Draw the small version first, and let the numbers add the rest.


## Questions that change the design {#scoping-questions}
<!-- locator: Idea 2 -->
<!-- concept: scoping-questions -->
<!-- level: beginner -->

You are asked to build a shelf. "How many books?" is a good question. The answer changes the shelf. "Do you like books?" is friendly, but the shelf stays the same.

Good questions in a design interview are like the first one. *Who uses it? What do they do most? How much data?* Each answer rules something out.

Sometimes the reply is: "What do you think?" Then you choose a sensible number, say it aloud and write it down. That is an **assumption**. Everything after it rests on it.

<!-- level: intermediate -->

Ask about five things:

- **Users**: who are they, and how many?
- **Use cases**: which two or three must work? What is out of scope?
- **Data**: how large is one item, and how long is it kept?
- **Load**: how many requests, and how many reads for each write?
- **Quality**: how fast, how fresh, how available?

A question is worth asking if two possible answers lead to two different designs. "Must the count be exact right away?" is such a question. If yes, each click updates a counter. If a delay of an hour is fine, one job per hour can count the logs.

No answer? State an assumption: "I assume 100 million reads a month."

<!-- level: advanced -->

Scoping is also cutting. A service for sharing text could have accounts, comments, search and folders. Two use cases, done properly, show more than eight that are only named. Say what you leave out, so that the interviewer can object.

Do not ask for permission at each step, and do not fire off twenty questions from a memorised list. Five or six are usually enough to begin, and more will come up as you draw. If an answer surprises you, use it. "Reads and writes are equal" removes the usual argument for a cache, because a cache mostly helps when the same data is read again and again.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to approach a system design interview question](https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question), in The System Design Primer, adapted.
