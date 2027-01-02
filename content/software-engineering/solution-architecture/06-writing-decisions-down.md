---
slug: writing-decisions-down
title: Writing decisions down
objectives:
- Write a record that still helps somebody in two years
- Say which fact would reopen a decision, and check whether it has happened
concepts:
- decision-records
exercises:
- key: build-a-record
  concept: decision-records
  kind: check
  dimension: application
  format: order
  items:
  - 200 bookings a day, two developers
  - We rent one managed database
  - Nobody here can repair one at night
  - 'Price: $90 a month, and we’re tied to it'
  - 'Owner: you. Reopen above 5,000 a day'
  decoys:
  - It is clearly the best database
  replies:
  - piece: It is clearly the best database
    note: Best for whom, and when? In two years, that line helps nobody.
  - piece: We rent one managed database
    before: 200 bookings a day, two developers
    note: A stranger first has to know the situation that this choice fits.
  prompt: Write the record for the clinic’s database. Bring the lines into the order in which a stranger can follow
    them.
  reference_answer: Situation, choice, reason, price, and then who owns it and when to look again.
  difficulty: 2
- key: build-a-record-2
  concept: decision-records
  kind: check
  dimension: application
  format: order
  items:
  - 9 of 10 guests show a phone already
  - We stop printing tickets in May
  - The printer breaks down every month
  - 'Price: guests without phones need a list'
  - 'Owner: Kim. Reopen if the line exceeds 10 min'
  decoys:
  - Everyone was in favor
  replies:
  - piece: Everyone was in favor
    note: Nice, but it isn’t a reason. What convinced them?
  - piece: We stop printing tickets in May
    before: 9 of 10 guests show a phone already
    note: Begin with what was known at the time.
  prompt: A theater stops printing tickets. Bring the record into order.
  reference_answer: The same five steps, and no computer in sight.
  difficulty: 2
  case_of: build-a-record
- key: reopen-or-not
  concept: decision-records
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - bookings   9,000 a month
  - speed      1 second on Mondays
  - complaints none about waiting
  - plan       a night branch in May
  solved:
  - Look up the fact in the record that reopens it. Nothing else counts.
  - 'Compare like with like: per day with per day.'
  - 'Smaller case: “Buy a second car if we drive over 1,000 miles a month.” 300 a week is about 1,300.'
  parts:
  - kind: number
    ask: How many bookings a day do 9,000 a month make? Count 30 days.
    right: 300
    slips:
    - t: 9000
      note: That’s the whole month.
    - t: 500
      note: That’s the limit in the record.
    reply: 9,000 ÷ 30.
  - kind: choice
    ask: 'Does the record say: reopen?'
    right:
    - No, 300 is below 500
    wrong:
    - t: Yes, as 9,000 is far above 500
      note: One’s a month, the other’s a day.
    - t: Yes, as someone new has asked about it
      note: Asking is fine. The answer’s in the record.
    reply: The situation that the choice was made for still holds.
  - kind: line
    ask: Which fact could be a *new* reason, one that the record doesn’t cover?
    right: 4
    miss: Which line has nothing to do with the number of bookings?
    isLog: true
    reply: A new branch that’s open at night. Nobody thought of that back then.
  prompt: 'The record says: “One server. Reopen if we have over 500 bookings a day.” Today, a new developer wants
    a second server. Look at the facts.'
  reference_answer: Not reopened by its own rule, but line 4 is worth a talk. Then there’ll be a new record.
  difficulty: 2
- key: reopen-or-not-2
  concept: decision-records
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - range      180 miles
  - price      like the old vans
  - parking    no power at the yard
  - drivers    two have tried one
  solved:
  - Look up the fact in the record that reopens it. Nothing else counts.
  - 'Compare like with like: per day with per day.'
  - 'Smaller case: “Buy a second car if we drive over 1,000 miles a month.” 300 a week is about 1,300.'
  parts:
  - kind: number
    ask: A new van drives 2 miles per unit of charge and holds 90 units. How many miles is that?
    right: 180
    slips:
    - t: 45
      note: Divided. Each unit takes you 2 miles.
    - t: 92
      note: They don’t get added.
    reply: 2 × 90.
  - kind: choice
    ask: 'Does the record say: reopen?'
    right:
    - Yes, 180 is more than 150
    wrong:
    - t: No, a decision is a decision
      note: It said itself when it would end.
    - t: No, as the vans look the same
      note: The record asks about miles.
    reply: Looking at it again doesn’t mean that the answer changes. Perhaps the price is wrong now.
  - kind: line
    ask: Which line should the owner look at first?
    right: 3
    miss: Which of these could undo the whole plan?
    isLog: true
    reply: Nowhere to charge them overnight.
  prompt: 'The record of a delivery firm says: “No electric vans. Reopen if one charge lasts for 150 miles.” Look
    at the facts.'
  reference_answer: 'The old team did the new one a favor: it knew exactly when to look again.'
  difficulty: 2
  case_of: reopen-or-not
- key: worth-a-record
  concept: decision-records
  kind: check
  dimension: application
  format: sort
  groups:
    Write it down:
    - All patient data stays in this country
    - We buy the booking system, not build it
    Not worth one:
    - The button says “Book”, not “Reserve”
    - Meetings are on Tuesdays
  replies:
  - piece: The button says “Book”, not “Reserve”
    note: Changed in a minute. Nobody will wonder in two years.
  prompt: You can’t write down everything. Is it worth a record?
  reference_answer: 'Two questions: is it hard to undo? And will somebody ask why? Two yeses, one record.'
  difficulty: 2
- key: worth-a-record-2
  concept: decision-records
  kind: check
  dimension: application
  format: sort
  groups:
    Write it down:
    - No cellar, as the ground is wet
    - The pipes run behind the north wall
    Not worth one:
    - The door is painted green
    - We had pizza when the roof was done
  replies:
  - piece: The pipes run behind the north wall
    note: Nobody can see them any more, and somebody will want to drill.
  prompt: A family builds a house. Is it worth a record?
  reference_answer: Whoever wants to dig a cellar in ten years will be grateful.
  difficulty: 2
  case_of: worth-a-record
- key: record-recall-1
  concept: decision-records
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What belongs into a record? Finish it.
  reference_answer: Without the reason, the next person can’t tell whether it still holds.
  difficulty: 1
  text: The situation, the choice, the {{reason}}, the {{price}} you pay for it, its {{owner}}, and the fact that
    would {{reopen}} it.
  decoys:
  - color
  - winner
  - hide
- key: record-recall-2
  concept: decision-records
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A decision no longer fits. Bring the steps into order.
  reference_answer: The old one stays. It explains why things looked the way they did.
  difficulty: 2
  items:
  - See that its reopening fact has come true
  - Ask its owner
  - Decide again
  - Write a new record
  - Mark the old one “replaced by” the new
- key: record-recall-3
  concept: decision-records
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Could you tell, in a year, whether it has come true?
  reference_answer: A good reopening fact can be looked up. It doesn’t need an opinion.
  difficulty: 2
  groups:
    'Yes':
    - “Reopen above 500 bookings a day”
    - “Reopen if the supplier is sold”
    'No':
    - “Reopen if it no longer fits”
    - “Reopen when the time is right”
  replies:
  - piece: “Reopen if the supplier is sold”
    note: Not a number, but a fact. It’ll be in the news.
- key: record-apply-1
  concept: decision-records
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'You find a record: “We don’t offer online payment.” No reason, no owner. Patients ask for it every day.
    What do you do?'
  reference_answer: No reason in the record doesn’t mean that there was none. It means extra work for you.
  difficulty: 2
  options:
  - text: Ask around for the reason, then decide again
    correct: true
  - text: Leave it, since somebody must have had a reason
    note: Perhaps it was gone by the next spring.
  - text: Switch payment on today, as no reason is given
    note: The reason may be a law that nobody wrote down.
- key: record-apply-2
  concept: decision-records
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two options came out nearly equal. You pick one. What’s most useful to note about the other one?
  reference_answer: “B, if we had a second developer.” When she starts, they’ll know where to look.
  difficulty: 3
  options:
  - text: What would have made it the better choice
    correct: true
  - text: That it was the worse of the two by far
    note: It wasn’t. Your successor would rule it out for nothing.
  - text: Nothing, since it’s out of the race now
    note: Then somebody will work it all out again in a year.
- key: record-distinguish-1
  concept: decision-records
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it the *reason* for the choice, or its *price*?
  reference_answer: An honest record has both. If a choice has no price, somebody forgot to look.
  difficulty: 3
  groups:
    Reason:
    - “Nobody here can repair it at night”
    - “It was ready in two weeks”
    Price:
    - “We can’t change how invoices look”
    - “Leaving will take us a month”
  replies:
  - piece: “Leaving will take us a month”
    note: That’s what you’ll pay, if you ever want out.
- key: record-transfer-1
  concept: decision-records
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A new teacher wants to open the back door of the school at lunch. “It’s always been locked, nobody knows
    why.” What’s the wise first step?
  reference_answer: 'Chesterton wrote of a fence across a road: first learn why it’s there, then you may take it
    away.'
  difficulty: 3
  options:
  - text: Find out what the lock was for
    correct: true
  - text: Open it, since nobody can name a reason
    note: The reason might be the street behind it.
  - text: Keep it locked, since it always was
    note: That’s no reason, only a habit.
- key: record-connect-1
  concept: decision-records
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The record has one line that will help nobody in two years. Fix it.
  reference_answer: The reason has to be one that a stranger can check. “Is there anybody now who can?”
  difficulty: 3
  lines:
  - We rent the database
  - It seemed like a good idea then
  - Reopen above 5,000 a day
  wrong: 1
  fix: Nobody here can repair one at night
  decoys:
  - We had talked about it for hours
  - The others were not so good
  replies:
  - piece: We had talked about it for hours
    note: About what? That’s just what’s missing.
  - piece: The others were not so good
    note: At what? It could all have changed.
---

## Who decided that? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: decision-records -->
<!-- short -->

You’ve decided a lot in five lessons: one program, reminders without details, at most 6 lost callers. All of it is in your head.

<!-- figure: 1 -->

### Line by line
<!-- figure: 2 -->

### Two notes, same choice
<!-- figure: 3 -->

<!-- task: build-a-record -->

<!-- task: reopen-or-not -->

## Old and replaced {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: decision-records -->
<!-- short -->

### What about the old one?
<!-- figure: 4 -->

<!-- task: worth-a-record -->

### Tell a friend
Write down **why**, what it **costs**, who **owns** it, and **what would change your mind**. Five lines are enough. You’re writing to somebody who wasn’t there. Most likely, that’s you in a year.

Next: the design is finished, all records are written, and somebody says that **it can’t go live**.

## A real one, in full {#full-1}
<!-- locator: Full text -->

**Number 7: We rent the database**

*Situation.* About 200 bookings a day. Two developers, both asleep at night. Losing more than an hour of bookings isn’t acceptable (Dr. Osei).

*Choice.* A managed database from our cloud provider.

*Reason.* Backups and repairs at night are the provider’s job. We have nobody for that.

*Price.* \$90 a month, against \$25 for running our own. Moving away would take about two weeks.

*Also looked at.* Our own database on our own server. Better if we ever have someone on call.

*Owner.* The architect.

*Reopen if* we pass 5,000 bookings a day, or if the price more than doubles.

That’s all. If it needs three pages, it’s probably three decisions.

## Where the idea comes from {#full-2}
<!-- locator: Full text -->

Michael Nygard described these short notes in 2011 and called them *architecture decision records*, ADRs for short. He noticed that new people on a project can only do one of two things with an old decision: accept it blindly, or change it blindly. The reason is what gets them out of that.

His version has a title, a status, the context, the decision and its consequences. We’ve added two lines, the owner and the reopening fact, as those are what people ask for first.

Keep them where the code is. A record that nobody finds might as well not exist.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) Michael Nygard’s original article.
- [Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html) a short overview by Martin Fowler.
