---
slug: choices-against-the-clock
title: Choices against the clock
objectives:
- State a trade-off with its gain, cost and condition
- Share out the minutes of an interview before it starts
concepts:
- trade-off-statements
- interview-time-plan
exercises:
- key: trade-off-statements-recall-1
  concept: trade-off-statements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the four parts of a trade-off statement?
  options:
  - text: Choice, gain, cost, condition
    correct: true
  - text: Name, version, price, licence
    note: These describe a product. They do not say why it fits.
  - text: Input, output, storage, network
    note: These are parts of a system, not of an argument.
  reference_answer: The condition says when you would choose differently.
  difficulty: 1
- key: trade-off-statements-recall-2
  concept: trade-off-statements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What ties a choice to this system and not to any system?
  options:
  - text: A number from its load or its data
    correct: true
  - text: The name of a well-known product
    note: A product fits many systems, and says nothing about this one.
  - text: A list of all its advantages
    note: The same list would fit any other system.
  reference_answer: '"1,000 instead of 10,000 reads per second" can only be about this design.'
  difficulty: 1
- key: trade-off-statements-apply-1
  concept: trade-off-statements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"I would add read replicas. They spread 8,000 reads per second over 4 machines." Which part of the statement
    comes next?'
  options:
  - text: 'The cost: a replica may lag behind'
    correct: true
  - text: 'A second gain: it sounds more modern'
    note: This is not a gain for the users or the team.
  - text: The name of the replica software to buy
    note: The product can wait. The price of the choice cannot.
  reference_answer: Choice and gain have been said. The cost is missing, and then the condition.
  difficulty: 2
- key: interview-time-plan-recall-1
  concept: interview-time-plan
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why share out the minutes before you start?
  options:
  - text: So that each step gets its turn
    correct: true
  - text: So that you can finish the talk early
    note: Time that is left over is better used for more depth.
  - text: So that you never follow a hint
    note: A hint is worth following. The plan can change.
  reference_answer: Without a plan, one detail easily takes the time for scaling.
  difficulty: 1
- key: interview-time-plan-recall-2
  concept: interview-time-plan
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: 'An example plan for 45 minutes: 8 for scope, 7 for the sketch, 15 for the core parts, 10 for scaling.
    How many minutes are left for your own questions?'
  answer: 5
  tolerance: 0
  unit: minutes
  reference_answer: 8 + 7 + 15 + 10 = 40, so 5 are left.
  difficulty: 1
- key: interview-time-plan-apply-1
  concept: interview-time-plan
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After 25 of 45 minutes you are still on the table design, and nothing has been said about load. What do
    you do?
  options:
  - text: Park the tables, and move on to scaling
    correct: true
  - text: Finish the tables first, however long it takes
    note: Then scaling may never come up, and nobody sees that you can do it.
  - text: Ask for another 45 minutes to cover the rest
    note: The time is usually fixed. The plan is what you can change.
  reference_answer: Say what is still open in the tables, note it, and look at the bottleneck.
  difficulty: 2
- key: trade-off-statements-connect-1
  concept: trade-off-statements
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Ten minutes are left. The interviewer asks: "Traffic grows tenfold. What fails first?" On the board:
    5 web servers without state, and one database at 60% of its limit. What is the best answer?'
  options:
  - text: The database, at six times its limit
    correct: true
  - text: The web servers, as there are only 5 of them
    note: Servers without state can be added in minutes. That is the easy part.
  - text: Nothing yet, because the database has 40% to spare
    note: Ten times 60% is 600%. The spare 40% is gone early on.
  reference_answer: '10 × 60% = 600% of what it can do. Go on with a trade-off statement: replicas or a cache, the
    gain, the cost.'
  difficulty: 3
- key: trade-off-statements-do-1
  concept: trade-off-statements
  kind: check
  dimension: application
  format: sort
  prompt: '"I would cache product pages for 60 seconds." Which part of the statement is it?'
  groups:
    Gain:
    - The database sees 1,000 reads per second and not 10,000
    Cost:
    - A page can be up to a minute old
    Condition:
    - If prices had to be exact, I would not do it
  reference_answer: Choice, gain, cost, condition. With all four, the choice can be discussed.
  difficulty: 2
- key: trade-off-statements-do-2
  concept: trade-off-statements
  kind: check
  dimension: application
  format: order
  prompt: 'Build one trade-off statement in the usual order: choice, gain, cost, condition.'
  items:
  - I would add three read replicas.
  - They share 8,000 reads per second.
  - A replica may be a second behind.
  - If users had to see their own change at once, I would read from the leader.
  reference_answer: The cost comes before anybody asks for it.
  difficulty: 2
- key: trade-off-statements-solve-3
  concept: trade-off-statements
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Notes for a trade-off. Find the line that would fit any system, and tie it to this one.
  lines:
  - 'Choice: a queue between upload and resizing.'
  - 'Gain: it is modern and scales well.'
  - 'Cost: the small picture appears a few seconds later.'
  - 'Condition: if resizing took 10 ms, no queue.'
  wrong: 1
  fix: 'Gain: an upload returns in 0.2 seconds, not in 4.'
  decoys:
  - 'Gain: many large companies use one.'
  - 'Gain: it makes the system better.'
  reference_answer: A number from this system makes the gain something you can check.
  difficulty: 2
- key: interview-time-plan-do-1
  concept: interview-time-plan
  kind: check
  dimension: application
  format: blanks
  prompt: A plan for 45 minutes, with 5 minutes left for your own questions. The core parts get the most time.
  text: Scope {{8}} minutes, sketch 7, core parts {{15}}, scale 10. Together that makes {{40}}.
  decoys:
  - '45'
  - '50'
  - '30'
  reference_answer: 'The core parts get the largest share, and scoping one of the smaller ones: 8 + 7 + 15 + 10
    = 40.'
  difficulty: 2
- key: interview-time-plan-do-2
  concept: interview-time-plan
  kind: check
  dimension: application
  format: sort
  prompt: 30 of 45 minutes are gone, and scaling has not come up. Does it help?
  groups:
    Helps:
    - Say what is still open, and move on to scaling
    - Ask which of two topics the interviewer would rather see
    Does not help:
    - Finish every column of the tables first
    - Go back and collect more use cases
  reference_answer: Naming what you leave out is better than silently running out of time.
  difficulty: 2
- key: interview-time-plan-solve-3
  concept: interview-time-plan
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A time plan for a 45-minute interview. Find the line that breaks it, and fix it.
  lines:
  - 'Scope: 8 minutes'
  - 'High-level design: 7 minutes'
  - 'Core components: 40 minutes'
  - 'Scale: 10 minutes'
  - 'Your own questions: 5 minutes'
  wrong: 2
  fix: 'Core components: 15 minutes'
  decoys:
  - 'Core components: 25 minutes'
  - 'Core components: 35 minutes'
  reference_answer: 45 - 8 - 7 - 10 - 5 = 15.
  difficulty: 2
---

## Say what it costs {#trade-off-statements}
<!-- locator: Idea 1 -->
<!-- concept: trade-off-statements -->
<!-- level: beginner -->

"Take the train or the car?" A poor answer is: "The train is better." A useful one is: "The train, because I can work on the way. It costs 20 minutes more. If we had six bags, I would take the car."

The second answer has three parts: what you **gain**, what it **costs**, and **when you would change your mind**.

In a design interview nearly every choice has two sides. If you name only the good side, the next question will be about the other one. So name it first.

<!-- level: intermediate -->

Build the sentence from four parts: **choice, gain, cost, condition**.

"I would keep a copy of popular pages in memory (choice). At 10,000 reads per second and 90% hits, the database sees only 1,000 (gain). A page may be up to 60 seconds old (cost). If prices had to be exact, I would not cache them (condition)."

The number ties the choice to *this* system. Without it, the sentence would fit any system, and so it says little.

Always offer a real second option. "Cache or nothing" is a weak pair. "Cache, or two more read replicas" is a real one, because both would lower the load.

<!-- level: advanced -->

Some choices are easy to undo and some are not. A cache can be added and removed again without moving any data. Changing the key by which data is split across machines means moving the data. Spend your words on the second kind, and say which kind it is.

There is a limit: listing pros and cons without choosing is no answer. The interviewer wants a decision. "It depends" is a good beginning only if you go on to say *on what*, and then pick a side for the numbers on the board. If new numbers arrive, change your mind openly.


## Forty-five minutes {#interview-time-plan}
<!-- locator: Idea 2 -->
<!-- concept: interview-time-plan -->
<!-- level: beginner -->

You have one hour to cook three courses. If the soup takes 50 minutes, there is no dessert, however good the soup is.

So before you start, you share out the hour. When the soup time is over, you move on, even if it could be a little better.

An interview has a clock too. The danger is the detail you love. You explain it for 20 minutes, and nobody ever sees how your design copes with more users. Look at the clock when you change to the next step.

<!-- level: intermediate -->

An example plan for 45 minutes, with 5 kept free for your own questions at the end:

- **Scope**: 8 minutes
- **High-level design**: 7 minutes
- **Core components**: 15 minutes
- **Scale**: 10 minutes

That makes 8 + 7 + 15 + 10 = 40. The core parts get the most, because the details are decided there.

Say the plan aloud: "I will scope for a few minutes, then sketch, then go into the two most important parts." The interviewer can now correct it early.

When a topic would take too long, park it: "I will note key collisions here and come back." Then do come back.

<!-- level: advanced -->

The minutes are a suggestion, not a rule from any company. Ask how long the conversation will be, and scale the plan. In 60 minutes the extra time belongs to the core parts and to scaling, not to scoping.

If the interviewer pulls you towards a topic, follow. They have a reason, and a plan is no contract. What you drop then is your decision: "We have 10 minutes left. I would skip the statistics and look at failures." Silence costs more than it seems. If you need a minute to think, say so. It is normal, and better than filling the time with words.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to approach a system design interview question](https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question), in The System Design Primer, adapted.
- [Introducing Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/), in The Site Reliability Workbook: a design made step by step with numbers.
