---
slug: finding-the-target
title: Finding the target
objectives:
- Choose between a tracer bullet and a prototype
- Give an estimate that others can use
concepts:
- tracer-bullets
- estimating
exercises:
- key: tracer-bullets-recall-1
  concept: tracer-bullets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to tracer code after it has done its job?
  options:
  - text: It stays, and more is built on it
    correct: true
  - text: It is thrown away
    note: That is what happens to a prototype.
  - text: It is kept only as documentation
    note: It is a working part of the system.
  reference_answer: A tracer is thin, but it is real code.
  difficulty: 1
- key: tracer-bullets-recall-2
  concept: tracer-bullets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What may a prototype leave out?
  options:
  - text: Correctness, completeness and good style
    correct: true
  - text: The question that it is meant to answer
    note: Without that question it has no purpose.
  - text: Any statement that it will be thrown away
    note: This has to be said, or somebody will ship it.
  reference_answer: It exists to teach you something, not to run.
  difficulty: 1
- key: tracer-bullets-apply-1
  concept: tracer-bullets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team fears that its new phone app, server and payment provider will not work together. What should they
    build first?
  options:
  - text: One tiny purchase through all three
    correct: true
  - text: The complete server, then the app
    note: The fear is about the joints, and these would come last.
  - text: Drawings of all the screens in the app
    note: Drawings test the looks. The risk lies elsewhere.
  reference_answer: The doubt concerns the whole chain, so fire a tracer through it.
  difficulty: 2
- key: estimating-recall-1
  concept: estimating
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should an estimate contain besides the range?
  options:
  - text: The assumptions it rests on
    correct: true
  - text: The name of the person to blame
    note: An estimate is a tool for planning.
  - text: An exact date, so that it sounds sure
    note: False exactness misleads those who plan with it.
  reference_answer: If an assumption breaks, everybody knows that the figure has to change.
  difficulty: 1
- key: estimating-recall-2
  concept: estimating
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is "about 6 months" often better than "130 days"?
  options:
  - text: It shows how rough the figure is
    correct: true
  - text: It is a longer period of time
    note: Both are about the same length.
  - text: It sounds more impressive to a customer
    note: The aim is to inform, not to impress.
  reference_answer: The unit tells the listener how exact you are.
  difficulty: 1
- key: estimating-apply-1
  concept: estimating
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are asked in the corridor how long an unfamiliar feature will take. What is the most useful answer?
  options:
  - text: '"Let me look at it, and I''ll tell you tomorrow."'
    correct: true
  - text: '"Two days", so that the question goes away'
    note: You will be held to it, with no idea whether it is true.
  - text: '"That is impossible to say", and nothing more'
    note: This gives them nothing to plan with, now or later.
  reference_answer: Buy a little time, then come back with a range and its assumptions.
  difficulty: 2
- key: estimating-connect-1
  concept: estimating
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A project is new to everyone, and the client wants a date. How do tracer bullets help with the estimate?
  options:
  - text: The first thin slice shows the real pace
    correct: true
  - text: They make the estimate unnecessary
    note: The client still has to plan. The figure just gets better.
  - text: They let you promise the full scope at once
    note: They give evidence. They do not make the work smaller.
  reference_answer: Measure one real slice, then project from it, and repeat.
  difficulty: 3
- key: tracer-bullets-do-1
  concept: tracer-bullets
  kind: check
  dimension: application
  format: sort
  prompt: Tracer bullet or prototype?
  groups:
    Tracer bullet:
    - One real order goes from the screen to the database
    - The code is kept and built upon
    Prototype:
    - A clickable drawing to test the layout
    - A quick script to see if a library is fast enough
  reference_answer: A tracer stays. A prototype answers a question and goes.
  difficulty: 2
- key: tracer-bullets-do-2
  concept: tracer-bullets
  kind: check
  dimension: application
  format: order
  prompt: Put the work with a tracer bullet in order.
  items:
  - Choose one tiny feature that touches every layer
  - Build it for real, from end to end
  - Show it to users, and adjust the aim
  - Add further features to the same frame
  reference_answer: The frame is proved first, then filled.
  difficulty: 2
- key: tracer-bullets-solve-3
  concept: tracer-bullets
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a prototype. Find the dangerous step and fix it.
  lines:
  - 'Question: can people find the search box?'
  - Draw three screens, with no real data
  - Watch five people try them
  - Clean up the prototype a little and ship it
  wrong: 3
  fix: Throw the prototype away and build the real screen
  decoys:
  - Add a login to the prototype and ship it
  - Write full tests for the prototype
  reference_answer: A prototype leaves out just the things that a product needs.
  difficulty: 2
- key: estimating-do-1
  concept: estimating
  kind: check
  dimension: application
  format: sort
  prompt: Is this a useful estimate?
  groups:
    Useful:
    - 3 to 5 weeks, if the data arrives by May
    - I need a day to look, then I can tell you
    Misleading:
    - 23.5 days
    - It will be quick
  reference_answer: A range with its assumption helps with planning. False exactness and vague comfort do not.
  difficulty: 2
- key: estimating-do-2
  concept: estimating
  kind: check
  dimension: application
  format: order
  prompt: Put the steps of an estimate in order.
  items:
  - Find out what is really being asked
  - Split the work into parts
  - Give each part a range
  - Do a first piece, and correct the figures
  reference_answer: The last step is the one that is most often left out.
  difficulty: 2
- key: estimating-solve-3
  concept: estimating
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the reasoning.
  text: A task may take three times as {{long}} as you think, but hardly three times {{less}}. So if you add up
    the most likely values, the total comes out too {{low}}.
  decoys:
  - cheap
  - more
  - high
  reference_answer: Overruns are larger than savings. This is why ranges and past experience matter.
  difficulty: 2
- key: tracer-bullets-distinguish-1
  concept: tracer-bullets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three ways to start a project. Which is which?
  groups:
    Tracer bullet:
    - One real login, from screen to database
    - Scan one ticket through app and server for real
    Prototype:
    - Paper screens shown to five people, then binned
    - A rough script to time one search library
    Layer by layer:
    - Finish every table before any screen exists
    - Build the whole server, then start the app
  replies:
  - piece: One real login, from screen to database
    note: Thin, but real in every layer.
  - piece: Scan one ticket through app and server for real
    note: A narrow feature that reaches all the parts.
  - piece: Paper screens shown to five people, then binned
    note: It is made to learn from and thrown away.
  - piece: A rough script to time one search library
    note: One question, and no intention to keep the code.
  - piece: Finish every table before any screen exists
    note: Nothing runs from end to end until late.
  - piece: Build the whole server, then start the app
    note: The parts first meet at the end.
  reference_answer: A tracer is thin and complete. A prototype is disposable. Layer by layer delays the joining.
  difficulty: 3
- key: tracer-bullets-transfer-1
  concept: tracer-bullets
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A team is making a smart doorbell and does not know if button, server and phone will work together. Put
    the tracer bullet steps in order.
  items:
  - 'Choose one path: a press alerts one phone'
  - Build that path for real through all parts
  - Press the button and see what breaks
  - Add video and more phones to the same path
  decoys:
  - Finish the whole server, then try the button
  replies:
  - piece: Finish the whole server, then try the button
    note: That works layer by layer, so trouble between the parts shows up last.
  reference_answer: One working path first, then growth on top of it.
  difficulty: 3
- key: estimating-distinguish-1
  concept: estimating
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Estimate, target or commitment?
  groups:
    Estimate:
    - Likely 4 to 6 weeks, if the API is ready
    - About 3 days, going by the last two like it
    Target:
    - We would like it out before the trade fair
    - The aim is pages that load in under a second
    Commitment:
    - I promise the fix by Friday noon
    - We have signed to deliver on 1 May
  replies:
  - piece: Likely 4 to 6 weeks, if the API is ready
    note: A forecast with a range and an assumption.
  - piece: About 3 days, going by the last two like it
    note: It says what to expect and what that rests on.
  - piece: We would like it out before the trade fair
    note: A wish about the date. It says nothing about how long the work takes.
  - piece: The aim is pages that load in under a second
    note: Something to steer towards, not a forecast.
  - piece: I promise the fix by Friday noon
    note: A promise that others will rely on.
  - piece: We have signed to deliver on 1 May
    note: An agreed duty, whatever the forecast said.
  reference_answer: An estimate says what is likely. It becomes a promise only if somebody makes one.
  difficulty: 3
- key: estimating-transfer-1
  concept: estimating
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Your last three room paintings were planned at 4, 6 and 10 days and took 6, 9 and 15. A new room looks
    like 8 days of work. Using the outside view, what do you estimate as the middle figure?
  answer: 12
  tolerance: 0
  unit: days
  reference_answer: Each job took 1.5 times the plan, and $8 \times 1.5 = 12$. Then give a range around it.
  difficulty: 3
---

## A thin line all the way through {#tracer-bullets}
<!-- locator: Idea 1 -->
<!-- concept: tracer-bullets -->
<!-- level: beginner -->

You want to build a house in a place you do not know. Would you finish one perfect room first?

Better: run a simple path through the whole job. One small room, with a door, light and water that work. It is tiny, but real. People can stand in it and say: "The door should be over there."

In software this is a **tracer bullet**: one small feature that goes through every layer, from the screen to the database.

A **prototype** is something else. It is a cardboard model. You learn from it, and throw it away.

<!-- level: intermediate -->

**Tracer code** is lean but complete: real error handling, real structure, and it stays. It shows early whether the parts fit, and gives users something to react to.

A **prototype** answers one question, such as "is this layout clear?" or "is this library fast enough?". It may ignore correctness, completeness and style, because it will be thrown away.

- Unsure whether the *whole thing* hangs together? Tracer.
- Unsure about *one risky point*? Prototype.

**Example.** A team builds a shop for concert tickets.

- Tracer: a visitor can buy *one* ticket for *one* concert. The click goes through the page, the payment service and the database, and an order number comes back. There is no seat plan and no discount yet, but this code stays.
- Prototype: is a seat plan clear on a phone? They draw it as clickable pictures, watch five people use it, and throw it away.

The great danger is that a prototype is taken for a finished product. Say clearly, before you start, that it is disposable.

<!-- level: advanced -->

Related names are "walking skeleton" and "vertical slice". They all oppose working layer by layer, where integration comes last, and with it the most expensive surprises.

Fred Brooks advised in 1975 to "plan to throw one away". Twenty years later he revised this: it assumed a waterfall process, and growing a system step by step is better. Tracers and prototypes keep both insights: throw away what was only for learning, and grow what was meant to stay.


## How long will it take? {#estimating}
<!-- locator: Idea 2 -->
<!-- concept: estimating -->
<!-- level: beginner -->

"How long to the station?" If you say "17 minutes and 20 seconds", people will plan around it. If you say "15 to 25 minutes, more if it rains", they know what they can rely on.

A good estimate has three parts:

1. A range.
2. What it assumes.
3. A promise to update it.

And if you do not know yet, the best answer is: "I'll get back to you."

<!-- level: intermediate -->

The **unit** carries a message. "About 6 months" and "130 working days" are nearly the same length, but the second sounds exact. Choose the unit that fits what you know.

To estimate:

- Make sure what is being asked.
- Split the work into parts, and estimate each.
- Look at how long similar work *really* took.
- Do a first small piece, and correct the figure.

Keep a record of your estimates and the results. That is how you get better.

<!-- level: advanced -->

People tend to be too hopeful even about tasks that overran the last time. Kahneman and Tversky called this the **planning fallacy**. Their remedy is the outside view: start from what similar projects took, and only then adjust for this one.

Adding up most likely values gives too low a total, because durations are lopsided: a task can take three times as long, but hardly three times less. And an estimate is not a target or a promise. When someone turns "probably 6 weeks" into a deadline, a forecast has silently become a commitment.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapter 2: A Pragmatic Approach.
- [Tips from the book](https://pragprog.com/tips/), listed by the publisher.
