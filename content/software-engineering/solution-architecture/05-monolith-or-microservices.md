---
slug: monolith-or-microservices
title: Monolith or microservices
objectives:
- Work out what each split costs in calls, releases and minutes of downtime
- Name the one reason that would make a split worth it
concepts:
- monolith-or-services
exercises:
- key: add-up-the-split
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - If all parts are needed, their minutes of downtime add up, more or less.
  - Count how many parts a single change has to touch.
  - 'Smaller case: two lamps in a row. If either one is broken, it’s dark.'
  parts:
  - kind: number
    ask: For how many minutes a month is booking down?
    right: 160
    slips:
    - t: 40
      note: That’s one service. Booking needs all four.
    - t: 10
      note: Down times don’t get shared out. Each one stops the booking.
    reply: 4 × 40. As one program it’d be about 40.
  - kind: number
    ask: How many minutes do the releases for the new field take?
    right: 60
    slips:
    - t: 20
      note: That’s one release. The change touches 3.
    - t: 80
      note: Only 3 of the 4 have to change.
    reply: 3 × 20, and in the right order.
  - kind: choice
    ask: What would have to be true for this to pay off?
    right:
    - Different teams, each waiting for the others
    wrong:
    - t: The services are written in a modern language
      note: That doesn’t change any of the sums.
    - t: The diagram gets more boxes for the meeting
      note: Each box is another thing that can fail.
    reply: A clinic with two developers has nobody who waits.
  prompt: A plan splits the clinic’s system into 4 services. A booking needs all 4. Each is down for about 40 minutes
    a month, at different times. Adding one field to a booking touches 3 of them, and each release takes 20 minutes.
  reference_answer: Splitting four ways cost four times the downtime, and three releases where there was one.
  difficulty: 2
- key: add-up-the-split-2
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - If all parts are needed, their minutes of downtime add up, more or less.
  - Count how many parts a single change has to touch.
  - 'Smaller case: two lamps in a row. If either one is broken, it’s dark.'
  parts:
  - kind: number
    ask: For how many minutes a month is buying down?
    right: 100
    slips:
    - t: 20
      note: That’s one service.
    - t: 4
      note: They don’t share the 20 minutes. Each has its own.
    reply: 5 × 20.
  - kind: number
    ask: How many minutes do the releases for the discount take?
    right: 60
    slips:
    - t: 30
      note: That’s one. The discount touches two.
    - t: 150
      note: Only 2 of the 5 change.
    reply: 2 × 30.
  - kind: choice
    ask: The shop has 60 developers in 5 teams. Does that change your view of the split?
    right:
    - Yes, teams can release without waiting
    wrong:
    - t: No, downtime is the only thing that counts
      note: 60 people who wait for each other cost a lot, too.
    - t: No, a split is always wrong to begin with
      note: Then these 60 would share one release queue.
    reply: The price is the same. But now somebody gets something for it.
  prompt: An online shop runs as 5 services. A purchase needs all of them. Each is down for about 20 minutes a month,
    at different times. A new discount touches 2 of them, and each release takes 30 minutes.
  reference_answer: Same sums, other people. The split pays when there are teams that it sets free.
  difficulty: 2
  case_of: add-up-the-split
- key: good-reason
  concept: monolith-or-services
  kind: check
  dimension: application
  format: sort
  groups:
    A real reason:
    - The X-ray part needs ten times the memory
    - An outside firm will look after billing alone
    Not a reason:
    - “Big companies do it that way”
    - “One program always turns into a mess”
    - “We might need it some day”
  replies:
  - piece: “One program always turns into a mess”
    note: It can. So can twelve. Clear borders inside one program help against mess.
  - piece: The X-ray part needs ten times the memory
    note: If it stays inside, every copy of the whole program needs that much.
  prompt: Is it a reason to split off a part of the clinic’s system?
  reference_answer: A real reason names a part that has to run, grow or be released *differently* from the rest.
  difficulty: 2
- key: good-reason-2
  concept: monolith-or-services
  kind: check
  dimension: application
  format: sort
  groups:
    A real reason:
    - Comments may fail, but articles must stay up
    - Video work slows every page down
    Not a reason:
    - “We’d like to try out a new language”
    - “Our diagram looks so empty”
  replies:
  - piece: Comments may fail, but articles must stay up
    note: Apart from each other, a broken comment box can’t take the articles down.
  prompt: Is it a reason to split off a part of a news site?
  reference_answer: Keeping a fault away from the rest is a real reason. An interesting project is one for the evening.
  difficulty: 2
  case_of: good-reason
- key: border-inside
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  code:
  - 'def remind(booking):'
  - '  id = booking.patient_id'
  - '  phone = db.read("patients", id)'
  - '  texts.send(phone, booking.time)'
  solved:
  - Each part may use the *front door* of another part, not its drawers.
  - Which line reaches into the tables of somebody else’s part?
  - 'Smaller case: you ask the kitchen for salt. You don’t search its cupboards.'
  parts:
  - kind: line
    ask: Tap the line that breaks the border.
    right: 3
    miss: Which line takes something that belongs to another part?
    reply: It reads a table of *patients* directly.
  - kind: fix
    ask: How does the line respect the border?
    text: phone = {{patients.phone_of(id)}}
    tiles:
    - t: db.read("patients", id)
      note: Still straight into the drawer of the other part.
    - t: bookings.phone_of(id)
      note: Bookings doesn’t own the phone number, either.
    reply: Ask the part that owns it. Then it can change its table without breaking yours.
  - kind: choice
    ask: What did that buy you?
    right:
    - The part can move out later without a rewrite
    wrong:
    - t: The program now runs twice as fast as before
      note: It does the same work.
    - t: Reminders can’t ever fail from now on
      note: They can. But a new column won’t be the reason.
    reply: Clean borders first. If a real reason comes along, you cut along them.
  prompt: 'You keep one program, with three parts inside: bookings, patients, reminders. Each part owns its tables.
    Look at the reminders part.'
  reference_answer: One program with clean borders inside is called a modular monolith.
  difficulty: 3
- key: border-inside-2
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  code:
  - 'def buy(item):'
  - '  db.minus("stock", item, 1)'
  - '  total = prices.of(item)'
  - '  return pay(total)'
  solved:
  - Each part may use the *front door* of another part, not its drawers.
  - Which line reaches into the tables of somebody else’s part?
  - 'Smaller case: you ask the kitchen for salt. You don’t search its cupboards.'
  parts:
  - kind: line
    ask: Tap the line that breaks the border.
    right: 2
    miss: Which line changes something that belongs to another part?
    reply: It writes into the table of *stock*.
  - kind: fix
    ask: How does the line respect the border?
    text: '{{stock.take(item, 1)}}'
    tiles:
    - t: db.write("stock", item, -1)
      note: The same thing, spelled differently.
    - t: prices.take(item, 1)
      note: Prices doesn’t count the shelves.
    reply: Stock can now check that there’s still one left.
  - kind: choice
    ask: The next day, stock begins to keep two warehouses. What has to change in the cart?
    right:
    - Nothing at all
    wrong:
    - t: The line that takes one from stock
      note: It asks the same question. Stock works out from which warehouse.
    - t: The whole part has to be rewritten
      note: Only if it had known the tables.
    reply: The border has just paid for itself.
  prompt: 'An online shop is one program, with three parts inside: cart, stock, prices. Each owns its tables. Look
    at the cart part.'
  reference_answer: You didn’t need a second server for that. You needed a door.
  difficulty: 3
  case_of: border-inside
- key: split-recall-1
  concept: monolith-or-services
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What does a split give, and what does it take?
  reference_answer: You buy freedom for teams, and pay with more things that can fail.
  difficulty: 1
  text: Separate services can be {{released}} and scaled on their own. But a call inside a program becomes a call
    over the {{network}}, and if all are needed, their {{downtime}} adds up.
  decoys:
  - painted
  - memory
  - price
- key: split-recall-2
  concept: monolith-or-services
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A page needs 3 services. Each is down for 30 minutes a month, never at the same time. How many minutes
    a month is the page down?
  reference_answer: 3 × 30. It needs all of them.
  difficulty: 1
  answer: 90
  tolerance: 0
  unit: minutes
- key: split-recall-3
  concept: monolith-or-services
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: One program with clean borders inside, or separate services?
  reference_answer: Look at the people and the parts, not at the fashion.
  difficulty: 2
  groups:
    One program:
    - Two developers, one product
    - A change often touches several parts
    Separate services:
    - One part needs special machines
    - Eight teams block each other’s releases
  replies:
  - piece: A change often touches several parts
    note: Apart, each of those changes would need several releases.
- key: split-apply-1
  concept: monolith-or-services
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer at the clinic: “If we split, a fault in reminders can’t hurt bookings.” Bookings wait for
    an answer from reminders each time. Is that so?'
  reference_answer: Cutting the program isn’t enough. You also have to cut the waiting, for instance with a queue.
  difficulty: 3
  options:
  - text: No, bookings still wait for reminders
    correct: true
  - text: Yes, they’d run on two different machines
    note: And one of them waits for the other.
  - text: Yes, if both of them are written carefully
    note: Careful code waits, too, if nobody answers.
- key: split-apply-2
  concept: monolith-or-services
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The X-ray part really does need its own machine. Bring the move into order.
  reference_answer: The first three steps can be undone in an hour. The last one can’t.
  difficulty: 3
  items:
  - Draw the border inside the program
  - Send all calls through one door
  - Check that nothing goes around it
  - Move the part to its own machine
- key: split-distinguish-1
  concept: monolith-or-services
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two teams complain. Would a split help?
  reference_answer: Confusing code doesn’t get clearer when you put a network through it.
  difficulty: 3
  groups:
    It could help:
    - “We wait a week until the others are ready to release”
    It won’t help:
    - “Nobody understands our own code any more”
    - “We fix the same bug in three places”
  replies:
  - piece: “We fix the same bug in three places”
    note: Split up, they’d be three places in three programs.
- key: split-transfer-1
  concept: monolith-or-services
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A small café has one person who cooks, serves and takes the money. A consultant suggests three counters
    with three queues. When would he be right?
  reference_answer: The counters are for the people behind them.
  difficulty: 3
  options:
  - text: When three people get in each other’s way
    correct: true
  - text: At once, as large restaurants all do it
    note: They have 30 people. Here, one person would run between three counters.
  - text: Never, as one counter is always the best
    note: At lunch with a full team it isn’t.
- key: split-connect-1
  concept: monolith-or-services
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The note for Dr. Osei has one line that isn’t a reason. Fix it.
  reference_answer: Line 3 says when you’d change your mind. That’s what makes it a decision, not a belief.
  difficulty: 3
  lines:
  - We build one program
  - Because splitting is out of fashion
  - We split if X-rays slow it down
  wrong: 1
  fix: Because two people look after all of it
  decoys:
  - Because one is less than twelve
  - Because I’ve always done it that way
  replies:
  - piece: Because one is less than twelve
    note: Less of what? She’ll ask.
  - piece: Because I’ve always done it that way
    note: That’s about you, not about the clinic.
---

## Twelve small ones {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: monolith-or-services -->
<!-- short -->

You’ve drawn one box: “Booking system”. A friend who works at a large company looks at it with pity.

<!-- figure: 1 -->

### Cut it up
<!-- figure: 2 -->

### So why does anybody do it?
<!-- figure: 3 -->

<!-- task: add-up-the-split -->

<!-- task: good-reason -->

## Borders come first {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: monolith-or-services -->
<!-- short -->

### A reason turns up
<!-- figure: 4 -->

<!-- task: border-inside -->

### Tell a friend
Don’t ask “monolith or microservices?” Ask: **who would be freed by a split**, and is that worth more failures and more releases? Clean borders inside one program keep both ways open.

Next puzzle: half a year on, a new developer asks: “Who on earth decided on *one* program, **and why**?”

## Why the sum is only roughly right {#full-1}
<!-- locator: Full text -->

Three parts with 99.9% each give \$0.999^3 = 0.997\$, so 99.7%. A month has 43,200 minutes, and 0.3% of that is about 130. Simply adding up \$3 \times 43\$ gives 129. For small numbers, adding is close enough.

This holds if the parts fail *independently* and if booking needs *all* of them at that moment. Both can be changed. If reminders sit behind a queue, booking no longer needs them, and their 43 minutes drop out of the sum. So count only the parts on the path that the patient waits for.

## Starting with one {#full-2}
<!-- locator: Full text -->

Martin Fowler looked back at many projects and noticed something. Nearly all the successful ones with microservices had begun as a single program that grew too large. Many that began with microservices got into serious trouble.

His explanation: at first, you don’t know yet where the borders belong. Inside one program, a wrong border is an afternoon’s work. Between two services with two databases, it’s a project.

It’s an observation, not a law. If you already know the field very well, or if 80 people start on the same day, it can be different.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) Martin Fowler’s case for beginning with one.
- [How to break a monolith into microservices](https://martinfowler.com/articles/break-monolith-into-microservices.html) if you have a real reason.
