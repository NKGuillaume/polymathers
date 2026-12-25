---
slug: what-complexity-is
title: What makes software hard
objectives:
- Name the three symptoms of complexity
- Explain why quick fixes cost more in the end
concepts:
- software-complexity
- strategic-programming
exercises:
- key: software-complexity-recall-1
  concept: software-complexity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which is the worst symptom of complexity?
  options:
  - text: Not knowing what you need to know
    correct: true
  - text: Having to change several places
    note: That is annoying, but at least you can see it.
  - text: Having to read much before you begin
    note: This costs time, but you know what is asked of you.
  reference_answer: With unknown unknowns you find out only when something breaks.
  difficulty: 1
- key: software-complexity-recall-2
  concept: software-complexity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the two causes of complexity?
  options:
  - text: Dependencies and obscurity
    correct: true
  - text: Long files and long functions
    note: Length may go along with complexity, but does not cause it.
  - text: Old languages and slow machines
    note: A modern system can be just as complex.
  reference_answer: Things hang together, and that is not obvious.
  difficulty: 1
- key: software-complexity-apply-1
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The timeout is 30 seconds in one file. Another file waits 35 seconds "to be safe", and nothing connects
    the two. Which symptom will the next person meet?
  options:
  - text: An unknown unknown
    correct: true
  - text: Slow code, because of the waiting
    note: The danger lies in a change, not in the time.
  - text: Too many files in the project
    note: Two files are not many. The link between them is hidden.
  reference_answer: Whoever raises the 30 has no hint that the 35 exists.
  difficulty: 2
- key: strategic-programming-recall-1
  concept: strategic-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the main goal in strategic programming?
  options:
  - text: A good design, which also works
    correct: true
  - text: Working code as quickly as possible
    note: That is the tactical style.
  - text: A complete plan before any code
    note: The investment is made in small steps along the way.
  reference_answer: Working code is needed, but it is not enough.
  difficulty: 1
- key: strategic-programming-recall-2
  concept: strategic-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a system become hard to change?
  options:
  - text: By many small shortcuts
    correct: true
  - text: By one very bad decision in most cases
    note: It may happen, but the usual way is slow and quiet.
  - text: By growing older than five years
    note: Age alone does no harm. Neglect does.
  reference_answer: Each one seems harmless, which is why it is so hard to stop.
  difficulty: 1
- key: strategic-programming-apply-1
  concept: strategic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A colleague finishes twice as many tasks as others, and others spend their days repairing the results.
    What is the honest view of their speed?
  options:
  - text: They move work to others
    correct: true
  - text: They are the best on the team
    note: Look at the total time, including the repairs.
  - text: They should get only the hardest tasks
    note: This would put the most careless work in the worst spots.
  reference_answer: The book calls such a person a tactical tornado.
  difficulty: 2
- key: strategic-programming-connect-1
  concept: strategic-programming
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: How are tactical programming and complexity connected?
  options:
  - text: Each shortcut adds a dependency or hides one
    correct: true
  - text: Tactical code always has too many comments
    note: It usually has too few.
  - text: They are not, since the code does work
    note: Working code can still be very hard to change.
  reference_answer: Complexity grows in small amounts, and tactical work adds one with every task.
  difficulty: 3
- key: software-complexity-do-1
  concept: software-complexity
  kind: check
  dimension: application
  format: sort
  prompt: Which symptom is it?
  groups:
    One change, many places:
    - A new colour has to be typed into 14 files
    Much to keep in mind:
    - You must learn 5 modules before you can change one line
    Unknown unknowns:
    - A rule you never heard of breaks after your change
  reference_answer: The last is the worst, since nothing warns you.
  difficulty: 2
- key: software-complexity-do-2
  concept: software-complexity
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the causes of complexity.
  text: Complexity comes from {{dependencies}}, when parts cannot be changed alone, and from {{obscurity}}, when
    something important is not plain to see. It grows in {{small amounts}}.
  decoys:
  - comments
  - one big step
  - speed
  reference_answer: This is why no single line ever looks guilty.
  difficulty: 2
- key: software-complexity-solve-3
  concept: software-complexity
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two values belong together, but nothing says so. Find the line that hides it, and fix it.
  code: true
  lines:
  - SERVER_TIMEOUT = 30
  - CLIENT_WAIT = 35
  - response = ask(server, wait=CLIENT_WAIT)
  wrong: 1
  fix: CLIENT_WAIT = SERVER_TIMEOUT + 5
  decoys:
  - CLIENT_WAIT = 40
  - client_wait = 35
  reference_answer: Now the dependency can be seen, and a change to the first value carries over to the second.
  difficulty: 2
- key: strategic-programming-do-1
  concept: strategic-programming
  kind: check
  dimension: application
  format: sort
  prompt: Tactical or strategic?
  groups:
    Tactical:
    - Just make it work, we will tidy up some day
    - Copy the block again, it is quicker
    Strategic:
    - Give the function a clearer shape while adding the feature
    - Repair a small flaw when you find it
  reference_answer: Tactical saves minutes today. Strategic saves hours later.
  difficulty: 2
- key: strategic-programming-do-2
  concept: strategic-programming
  kind: check
  dimension: application
  format: order
  prompt: Put the story of a tactical project in order.
  items:
  - Shortcuts make the first features quick
  - Small messes pile up
  - Each change takes longer than the last
  - The team asks for a rewrite from scratch
  reference_answer: The slowdown comes slowly, so nobody can name the day when it began.
  difficulty: 2
- key: strategic-programming-solve-3
  concept: strategic-programming
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team's working rules. Find the one that lets complexity grow, and fix it.
  lines:
  - We spend some time on design in each task.
  - We repair small flaws when we find them.
  - We clean up when the project is over.
  - A prototype is thrown away after use.
  wrong: 2
  fix: We clean up a little with every change.
  decoys:
  - We clean up when somebody complains.
  - We never change code that works.
  reference_answer: '"Later" without a date usually means never.'
  difficulty: 2
- key: software-complexity-distinguish-1
  concept: software-complexity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Which cause of complexity is at work: a dependency that everyone can see, or obscurity with no dependency?'
  groups:
    Visible dependency:
    - Two files must change together, and each says so
    - A new colour needs two edits; the build says so
    Obscurity alone:
    - A one-off script has `d = 7`, with no unit
    - A pattern used once, that nobody can read
  replies:
  - piece: Two files must change together, and each says so
    note: The link is stated in both places. You cannot change one alone, but you know it.
  - piece: A new colour needs two edits; the build says so
    note: Two places are tied, and the build shows you the tie.
  - piece: A one-off script has `d = 7`, with no unit
    note: No other code is involved. You just cannot tell what 7 means.
  - piece: A pattern used once, that nobody can read
    note: Nothing else is tied to it. What it matches is simply hidden.
  reference_answer: A dependency ties parts together. Obscurity keeps something important from being plain.
  difficulty: 3
- key: software-complexity-transfer-1
  concept: software-complexity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Adding `"phone"` to `COLUMNS` should be the only change needed to export phone numbers. Every user record
    may hold extra keys, in any order. Fix the line.
  code: true
  lines:
  - COLUMNS = ["name", "city"]
  - 'def header(): return ",".join(COLUMNS)'
  - 'def row(u): return ",".join([u["name"], u["city"]])'
  wrong: 2
  fix: 'def row(u): return ",".join(u[c] for c in COLUMNS)'
  decoys:
  - 'def row(u): return ",".join(u.values())'
  - 'def row(u): return ",".join(COLUMNS)'
  replies:
  - piece: 'def row(u): return ",".join(u.values())'
    note: This writes every key, in the record's order, so values land under the wrong headings.
  - piece: 'def row(u): return ",".join(COLUMNS)'
    note: This writes the column names, not the user's values.
  reference_answer: The row now follows the same list as the header, so one change is enough.
  difficulty: 3
- key: strategic-programming-distinguish-1
  concept: strategic-programming
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which way of working does each one show?
  groups:
    Tactical:
    - Paste the block and change two names
    - Add a flag that skips the failing check
    Strategic:
    - Rename a misleading function while adding to it
    - Move shared steps into one function, then add
    Big design up front:
    - Draw every class for two months before coding
    - Settle all future reports before writing one
  replies:
  - piece: Paste the block and change two names
    note: A quick result now, and two copies to maintain later.
  - piece: Add a flag that skips the failing check
    note: The problem stays, and there is one more special case.
  - piece: Rename a misleading function while adding to it
    note: A small investment made along with the task.
  - piece: Move shared steps into one function, then add
    note: The design improves a little, and the feature still ships.
  - piece: Draw every class for two months before coding
    note: This invests all at once, on guesses. Strategic work invests in small steps.
  - piece: Settle all future reports before writing one
    note: Nobody can foresee them all. Strategic work improves the design as needs appear.
  reference_answer: Strategic programming invests steadily. It is neither rushing nor planning everything first.
  difficulty: 3
- key: strategic-programming-transfer-1
  concept: strategic-programming
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A team compares two ways of adding reports. Rushing: report 1 takes 4 days, and each later report takes
    1 day more than the one before. Investing: every report takes 6 days. After how many reports is the investing
    total first strictly smaller?'
  answer: 6
  tolerance: 0
  unit: reports
  reference_answer: Rushing totals 4, 9, 15, 22, 30, 39. Investing totals 6, 12, 18, 24, 30, 36. They tie at 5,
    and investing wins at 6.
  difficulty: 3
---

## Three symptoms {#software-complexity}
<!-- locator: Idea 1 -->
<!-- concept: software-complexity -->
<!-- level: beginner -->

You want to change one word on a website. How hard can it be?

- You find the word in 14 files. (**One change, many places.**)
- To change it you must first read 30 pages of rules. (**Much to keep in your head.**)
- You change it, and something else breaks that nobody warned you about. (**You did not know what you needed to know.**)

These are the three symptoms of complexity. The third is the worst, since you do not notice it until it is too late.

<!-- level: intermediate -->

Ousterhout defines complexity by its effect: whatever makes a system hard to understand or modify. The symptoms:

- **Change amplification**: a simple change touches many places.
- **Cognitive load**: how much you must know to do a task.
- **Unknown unknowns**: it is not clear what you must know or change.

There are two causes: **dependencies**, when code cannot be understood or changed alone, and **obscurity**, when something important is not obvious.

It grows in small amounts. No single line makes a system complex. Hundreds of small ones do.

<!-- level: advanced -->

The definition weighs complexity by use: an ugly corner that nobody ever visits costs little. So isolating complexity is nearly as good as removing it.

Brooks separated **essential** complexity, which belongs to the problem, from **accidental** complexity, which we add. Only the second can be designed away. Fewer lines do not mean less complexity: a dense one-liner may raise the cognitive load. The judge is the reader. If a colleague finds your code complex, it is complex, whatever you think of it.


## Working code is not enough {#strategic-programming}
<!-- locator: Idea 2 -->
<!-- concept: strategic-programming -->
<!-- level: beginner -->

Two cooks. The first only wants to get dinner out. Pans pile up, and knives lie anywhere. The second cleans up while cooking.

On the first evening the first cook is quicker. After a week, they can hardly find a spoon.

Programming has these two styles as well. **Tactical**: make it work, now. **Strategic**: make it work, *and* leave the kitchen in order.

A little time each day is enough.

<!-- level: intermediate -->

In **tactical** programming, each task adds a small mess, and each is "just this once". The sum is a system in which every change is slow.

In **strategic** programming, the main goal is a good design that also works. You invest a little all the time: a better structure, a good comment, a repair when you find a flaw. The book suggests about 10 to 20 percent of the time.

**Example.** A shop takes cards and wants to add a second way to pay.

- Tactical: copy the card code and change four lines. It takes an hour. Two more ways to pay follow, and so do two more copies. Then a rounding error has to be repaired in four places, and one is missed.
- Strategic: first move the shared steps into one function. It takes half a day. Each new way to pay is then short, and the rounding error is repaired once.

A **tactical tornado** is a person who produces code faster than anyone, and leaves others to clean up.

<!-- level: advanced -->

The figure of 10 to 20 percent is the author's judgment, not a measured result. How soon the investment pays off is hard to study, because no team builds the same system twice.

It is not a case for a large design up front. Nobody can foresee everything, so the investment comes in small amounts, spread over time. And there are honest reasons to be tactical: a prototype that will be thrown away, or a start-up that may not exist in three months. The mistake is to tell yourself that you will clean up later, without ever setting a time for it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, chapters 1 to 3, on complexity and on strategic programming.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout, with sample chapters.
