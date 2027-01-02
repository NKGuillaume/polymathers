---
slug: reviewing-an-architecture
title: Reviewing an architecture
objectives:
- Walk bad days through a design and find where it stops
- Tell a finding from a matter of taste, and report both fairly
concepts:
- architecture-reviews
exercises:
- key: walk-it-through
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - patient picks a time
  - save the booking
  - then wait for the text to go out
  - show “booked”
  solved:
  - 'Go through line by line: what happens here if that one’s down?'
  - Is there a second way?
  - 'Smaller case: one key, and it’s in the house.'
  parts:
  - kind: line
    ask: Tap the line where the day stops.
    right: 3
    miss: Which step can’t finish while the text service is down?
    reply: The booking waits for the text. So nobody can book.
  - kind: fix
    ask: What’s the smallest change?
    text: then {{put the text in a queue}}
    tiles:
    - t: send the text twice
      note: Twice to a service that’s down.
    - t: do without texts
      note: Then 80 people a month don’t turn up again.
    reply: The booking’s done. The text goes out later.
  - kind: choice
    ask: How do you write that in your report?
    right:
    - “If the text service is down, nobody can book”
    wrong:
    - t: “The design is poorly thought through”
      note: What’s Ana supposed to do with that?
    - t: “Queues are used in every modern system today”
      note: That’s a fashion. What happens without one?
    reply: What happens, when, and to whom. Then everybody can judge how bad it is.
  prompt: 'Ana’s design for the clinic’s second branch. You walk a bad day through it: *Saturday, 9 am, the text
    service is down.*'
  reference_answer: You didn’t look for faults. You sent a Saturday through it, and looked where it stopped.
  difficulty: 2
- key: walk-it-through-2
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - driver puts in the ticket
  - driver pays by card
  - gate waits for the bank
  - gate opens
  solved:
  - 'Go through line by line: what happens here if that one’s down?'
  - Is there a second way?
  - 'Smaller case: one key, and it’s in the house.'
  parts:
  - kind: line
    ask: Tap the line where the day stops.
    right: 3
    miss: Which step can’t finish without the internet?
    reply: The gate waits for the bank. Behind it, 300 cars are waiting.
  - kind: fix
    ask: What’s the smallest change?
    text: 'no answer in 10 s: {{open, and bill later}}'
    tiles:
    - t: ask the bank again
      note: There’s no internet. Who would it ask?
    - t: keep the gate shut
      note: That’s the day as it is now.
    reply: A few won’t pay. That’s cheaper than a locked garage.
  - kind: choice
    ask: How do you write that in your report?
    right:
    - “Without internet, nobody gets out”
    wrong:
    - t: “The payment process has potential”
      note: Nobody would guess how bad it is.
    - t: “I’d have used another bank”
      note: Without internet, that one won’t answer, either.
    reply: Five words, and the owner’s awake.
  prompt: 'A design for a parking garage. You walk a bad day through it: *Sunday evening, a concert has ended, the
    internet is down.*'
  reference_answer: The day it goes wrong is always a busy one. So send a busy one through it.
  difficulty: 2
  case_of: walk-it-through
- key: finding-or-taste
  concept: architecture-reviews
  kind: check
  dimension: application
  format: sort
  groups:
    Finding:
    - If the one server dies, both branches stop
    - Nobody has tried the restore
    Taste:
    - I’d have written it in another language
    - The boxes could be rounder
  replies:
  - piece: I’d have written it in another language
    note: What would go wrong with this one? If you can’t name anything, it’s taste.
  prompt: Notes from your review of Ana’s design. Finding, or taste?
  reference_answer: 'A finding can be told as a story: when this happens, that happens, to these people.'
  difficulty: 2
- key: finding-or-taste-2
  concept: architecture-reviews
  kind: check
  dimension: application
  format: sort
  groups:
    Finding:
    - The back door is blocked by chairs
    - The alarm can’t be heard in the gym
    Taste:
    - The signs are an ugly green
  replies:
  - piece: The signs are an ugly green
    note: Can they be seen in the smoke? That would be a finding.
  prompt: Notes from a fire inspection at a school. Finding, or taste?
  reference_answer: Who’d be hurt, and how? That’s where the line is.
  difficulty: 2
  case_of: finding-or-taste
- key: said-nowhere
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  solved:
  - What has to be true for this to work?
  - Is it written anywhere, and has anyone checked?
  - 'Smaller case: “We’ll all fit in one car.” How many are we?'
  parts:
  - kind: choice
    ask: What does this sentence take for granted?
    right:
    - That there are never more than 50 a minute
    wrong:
    - t: That servers never break down
      note: Also an open question. But it’s not what “enough” means here.
    - t: That the clinic stays where it is
      note: The server doesn’t care.
    reply: It isn’t wrong. It just hasn’t been written down.
  - kind: number
    ask: When flu shots opened last year, 600 people called within 10 minutes. How many is that a minute?
    right: 60
    slips:
    - t: 600
      note: In ten minutes.
    - t: 6000
      note: Divide, don’t multiply.
    reply: 600 ÷ 10. That’s more than 50.
  - kind: choice
    ask: What do you write?
    right:
    - “On flu day, about 10 a minute have to wait”
    wrong:
    - t: “The server is far too small for a clinic”
      note: On 364 days it’s plenty.
    - t: “Please buy a larger server at once”
      note: First the finding. Perhaps a queue or a second flu day will do.
    reply: Once a year, for ten minutes. Now Dr. Osei can decide whether that’s bad.
  prompt: 'Ana’s design says: “One server is enough.” It can handle 50 bookings a minute.'
  reference_answer: The most dangerous assumption is the one that nobody has said out loud.
  difficulty: 3
- key: said-nowhere-2
  concept: architecture-reviews
  kind: check
  dimension: application
  format: steps
  solved:
  - What has to be true for this to work?
  - Is it written anywhere, and has anyone checked?
  - 'Smaller case: “We’ll all fit in one car.” How many are we?'
  parts:
  - kind: choice
    ask: What does this sentence take for granted?
    right:
    - That no more than 4 a minute will come
    wrong:
    - t: That the prices don’t change that year
      note: With a dollar more, the till’s as quick as before.
    - t: That children like to eat snacks
      note: They do. That’s just what might be the trouble.
    reply: It’s a claim about the break, not about the till.
  - kind: number
    ask: The break is 10 minutes long, and 70 children come. How many is that a minute?
    right: 7
    slips:
    - t: 70
      note: In ten minutes.
    - t: 700
      note: Divide, don’t multiply.
    reply: 70 ÷ 10. That’s more than 4.
  - kind: choice
    ask: What do you write?
    right:
    - “At each break, about 30 children get nothing”
    wrong:
    - t: “The till is much too slow for a school”
      note: Too slow for what?
    - t: “The children should be quicker”
      note: That’s not a finding about the design.
    reply: 10 × 4 = 40 get through. 70 − 40.
  prompt: 'The design for a school’s snack bar says: “One till is enough.” It can handle 4 children a minute.'
  reference_answer: “Enough” is always enough *for something*. Ask for what.
  difficulty: 3
  case_of: said-nowhere
- key: review-recall-1
  concept: architecture-reviews
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you review a design? Finish it.
  reference_answer: A design that only works on good days hasn’t been reviewed.
  difficulty: 1
  text: Send a few {{bad days}} through it and look where it {{stops}}. Write down what would happen and to {{whom}}.
    Keep your {{taste}} out of it.
  decoys:
  - praise
  - colors
  - box
- key: review-recall-2
  concept: architecture-reviews
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which one’s a good scenario for a review?
  reference_answer: When, what, how many? Only then can you follow it through line by line.
  difficulty: 2
  groups:
    Good:
    - Monday at 8, the database is down for 10 minutes
    - 'Flu day: 600 bookings in 10 minutes'
    Too vague:
    - Lots of people come
    - Something breaks
  replies:
  - piece: Lots of people come
    note: 50 or 5,000? The design has to be able to fail.
- key: review-recall-3
  concept: architecture-reviews
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the review into order.
  reference_answer: Without the first step, you’d be reviewing it against your own wishes.
  difficulty: 2
  items:
  - Ask what the design has to do
  - Pick a few bad days
  - Walk each one through it
  - Report what stops, and for whom
- key: review-apply-1
  concept: architecture-reviews
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You find 12 points. One would stop the clinic for a day, 11 are small. How do you hand them over?
  reference_answer: The order tells them how important it is.
  difficulty: 2
  options:
  - text: The large one first, the rest in a list after it
    correct: true
  - text: All 12 by the order in the drawing
    note: Then the large one is number 9, and nobody reads that far.
  - text: Only the large one, so as not to annoy Ana
    note: The small ones would help her, too. Just not as loudly.
- key: review-apply-2
  concept: architecture-reviews
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You find nothing. What do you write?
  reference_answer: '“Tried: text service down, flu day, disk dead. Not looked at: the phone system.” Now everybody
    knows what your yes covers.'
  difficulty: 3
  options:
  - text: Which days you tried, and what you didn’t look at
    correct: true
  - text: “No faults found, so this design is safe to build”
    note: You found none. That isn’t the same.
  - text: Something small, so that it looks thorough
    note: Then someone spends a day on something that isn’t a problem.
- key: review-distinguish-1
  concept: architecture-reviews
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Ana: “I know that both branches stop if the server dies. A second one costs $150 a month. Dr. Osei said
    no, it’s in the record.” What about your finding?'
  reference_answer: 'Check whether the reason still holds: has there been a second branch since then? If so, that
    would reopen it.'
  difficulty: 4
  options:
  - text: It’s a known risk that someone has accepted
    correct: true
  - text: It’s still a fault, so insist on it
    note: You’d be deciding for Dr. Osei.
  - text: It was never a real risk in the first place
    note: 'It is. Somebody has said: we can live with it.'
- key: review-transfer-1
  concept: architecture-reviews
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Friends are planning a beach party for 50. What’s the most useful question you could ask?
  reference_answer: 'A bad day with a time. Now they can go through it: the music, the food, 50 people without a
    roof.'
  difficulty: 3
  options:
  - text: “What do we do if it rains at 6?”
    correct: true
  - text: “Wouldn’t a party in the woods be nicer?”
    note: That’s another party. It doesn’t help with this one.
  - text: “Have you thought of everything?”
    note: They’d say yes.
- key: review-connect-1
  concept: architecture-reviews
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the report is taste. Fix it.
  reference_answer: Now each line says something that could really happen.
  difficulty: 3
  lines:
  - 'Text service down: nobody can book'
  - The database is old-fashioned
  - 'Flu day: 10 a minute have to wait'
  wrong: 1
  fix: 'Restore: nobody has ever tried it'
  decoys:
  - The database is from 1996
  - I like another database better
  replies:
  - piece: The database is from 1996
    note: And what goes wrong because of that?
  - piece: I like another database better
    note: Honest. It’s still taste.
---

## A tidy drawing {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: architecture-reviews -->
<!-- short -->

You’re on the other side now. Ana has drawn the design for the second branch and asks you: “Can you take a look?”

<!-- figure: 1 -->

### Three bad days
<!-- figure: 2 -->

### Parts, and what happens
<!-- figure: 3 -->

<!-- task: walk-it-through -->

<!-- task: finding-or-taste -->

## What nobody has said {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: architecture-reviews -->
<!-- short -->

### Two notes
<!-- figure: 4 -->

<!-- task: said-nowhere -->

### Tell a friend
Send **bad days** through it, with a time and a number. Look for what’s **taken for granted**. Report what happens and to whom. And say what you *didn’t* look at.

Next: the weekend of the move. Everything went to plan. Then it’s Monday, 8 am, and **three patients stand at the desk whom nobody can find.**

## How the pros do it {#full-1}
<!-- locator: Full text -->

At the Software Engineering Institute in Pittsburgh, they developed a method for this, *ATAM*. Put simply, it goes like this:

1. Those who need the system say what matters to them.
2. Together, they write down *scenarios*: concrete situations, normal and bad ones, and sort them by importance.
3. The architect shows how the design deals with each.
4. They write down where it’s sensitive, where one quality is paid for with another, and which risks remain.

It takes days and many people. For a clinic, an afternoon will do: three scenarios, two people, one sheet of paper. What matters is the same: it isn’t a beauty contest. It’s checked against what *these people* need.

## How to take a review {#full-2}
<!-- locator: Full text -->

Sooner or later, it’ll be your design on the table. A few things help:

- **Say what you’re unsure about.** “Please look at the restore.” Then they look where it counts.
- **Write along, don’t defend.** You can still disagree tomorrow.
- **Ask “When would that happen?”** That turns a vague note into a scenario, or makes it go away.
- **Show the records.** If something was decided on purpose, there’s a reason with an owner. Perhaps it still holds.

And an AI can help: “Give me ten bad days for this design.” It’s good at that. Whether one of them matters to the clinic, and whether you can live with it, is for people who know the clinic.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The ATAM collection](https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/) the method in full.
- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) so that the next review knows what was done on purpose.
