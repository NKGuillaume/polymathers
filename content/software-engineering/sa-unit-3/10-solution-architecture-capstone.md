---
slug: solution-architecture-capstone
title: 'Capstone: The island ferry'
objectives:
- Design a system for a client with a budget and a deadline
- Defend it to the client and to an engineering lead, and say what would change your mind
concepts:
- needs-to-requirements
- decision-owners
- build-buy-or-rent
- bill-estimates
- moving-live-data
- recovery-goals
- design-for-a-listener
- architecture-reviews
- decision-records
exercises:
- key: the-brief
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  solved:
  - What goes wrong today, how often, and for whom?
  - Is it a need, a solution, or a limit?
  - 'Smaller case: “I need a drill.” Or a hole?'
  parts:
  - kind: choice
    ask: What belongs at the top of the requirements?
    right:
    - “By noon, people know if they’ll get on”
    wrong:
    - t: “The app is in both of the app stores”
      note: It could be, and 30 people still sleep at the harbor.
    - t: “The ferry company becomes more digital”
      note: How would you tell on June 1?
    reply: An app is one way. A page on the phone or a call is another.
  - kind: number
    ask: How many percent of them don’t get on today?
    right: 15
    slips:
    - t: 30
      note: That’s how many. Out of 200?
    - t: 85
      note: They’re the ones who do.
    reply: 30 of 200. Now you can say later whether it’s better.
  - kind: choice
    ask: And the June 1? What do you ask about it?
    right:
    - “What happens if it’s June 15?”
    wrong:
    - t: “Could it be in autumn instead?”
      note: Perhaps. But you still don’t know what the date hangs on.
    - t: “Is 10 weeks enough for your app?”
      note: He can’t know that. You’re the one to tell him.
    reply: 'He says: “On June 1, the summer timetable begins. After that, nobody has time to learn anything.” So
      it’s a real limit.'
  prompt: Captain Moreau runs the ferry to the island. “I need an app! By June 1, for at most $800 a month.” Today
    is March 23, so there are 10 weeks left. In July, 200 people a day line up for the last ferry. 30 of them don’t
    get on and sleep at the harbor.
  reference_answer: A need with a number, a limit with a reason. Now you can start.
  difficulty: 3
- key: the-brief-2
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  solved:
  - What goes wrong today, how often, and for whom?
  - Is it a need, a solution, or a limit?
  - 'Smaller case: “I need a drill.” Or a hole?'
  parts:
  - kind: choice
    ask: What does that change about the requirements?
    right:
    - There are two groups with different needs
    wrong:
    - t: Nothing, a passenger is a passenger
      note: One misses a day at the beach, the other a day’s pay.
    - t: Only people from the island count now
      note: The others pay for most of the summer.
    reply: 'So: does somebody who lives there get a seat first?'
  - kind: choice
    ask: Who decides about that?
    right:
    - Captain Moreau, after asking the island
    wrong:
    - t: You, as you program the rule in
      note: You’d carry it out. You don’t live with it.
    - t: The passengers, by tapping the fastest
      note: Then the one with the best phone wins.
    reply: It’s about who he runs the ferry for. That isn’t a technical question.
  - kind: choice
    ask: “The mayor will have something to say about that,” he says. What do you do?
    right:
    - Talk with the mayor before you build
    wrong:
    - t: Build it first, then show it to the mayor
      note: Remember Ines?
    - t: Leave the mayor out, as he doesn’t pay
      note: He can still stop it. Or help.
    reply: An hour now, or a folder on a Friday in May.
  prompt: 'New fact: in July, 90 of the 200 passengers live on the island. They have jobs on the mainland. 6 of
    them are among those who don’t get on.'
  reference_answer: One new fact, and there’s another person at the table.
  difficulty: 3
  case_of: the-brief
- key: ten-weeks
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  code:
  - booking page      4 weeks
  - payment           1 week
  - captain’s list    2 weeks
  - phone app         6 weeks
  - points for fans   2 weeks
  solved:
  - What do you need on June 1, and what can come later?
  - Is it what makes the ferry special, or does everybody need it?
  - 'Smaller case: moving in with a bed and a stove. The curtains can wait.'
  parts:
  - kind: number
    ask: How many weeks would all of it take?
    right: 15
    slips:
    - t: 10
      note: That’s what you have.
    - t: 13
      note: 'Add all five: 4 + 1 + 2 + 6 + 2.'
    reply: Five more than you have. So something has to go.
  - kind: choice
    ask: What do you leave out for June 1?
    right:
    - The app and the points
    wrong:
    - t: The captain’s list and the payment
      note: Then he doesn’t know who’s getting on.
    - t: The two weeks for trying it out
      note: Then July is your test.
    reply: 4 + 1 + 2 = 7, plus 2 for trying it out. One week’s left over.
  - kind: choice
    ask: Payment takes only one week. What must be true for that?
    right:
    - You rent it, and don’t write it yourself
    wrong:
    - t: The developer is especially fast at it
      note: Even a fast one shouldn’t keep card numbers.
    - t: Passengers only pay in cash on the boat
      note: Then it’d take zero weeks.
    reply: Everybody needs card payment, and nobody takes the ferry because of it.
  prompt: You’ve got 10 weeks and one developer. The list shows how long each part would take. Two weeks should
    be left for trying it out and for surprises.
  reference_answer: The deadline doesn’t make the work smaller. It makes you choose.
  difficulty: 3
- key: ten-weeks-2
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you need on June 1, and what can come later?
  - Is it what makes the ferry special, or does everybody need it?
  - 'Smaller case: moving in with a bed and a stove. The curtains can wait.'
  parts:
  - kind: number
    ask: How many weeks of work are left until June 1, if 2 are for trying it out?
    right: 2
    slips:
    - t: 4
      note: And the two weeks for trying it out?
    - t: 6
      note: Two without a developer, two for trying it out.
    reply: 6 − 2 − 2. You need three.
  - kind: choice
    ask: What’s the best way out?
    right:
    - Pay on board this summer, online later
    wrong:
    - t: Skip trying it out, and hope for the best
      note: 200 people will be trying it out on July 1.
    - t: Leave out the captain’s list
      note: Then nobody at the gate knows who has booked.
    reply: The captain’s list takes two weeks. It just fits.
  - kind: choice
    ask: Who needs to hear that today?
    right:
    - Captain Moreau, with both of the options
    wrong:
    - t: Nobody, until you know that it won’t work
      note: He’d have liked to know it in week 4, not in week 9.
    - t: The developer, so that they hurry up
      note: They have a fever.
    reply: He needs someone on board who takes the money. He can only arrange that if he knows.
  prompt: In week 4, the developer falls ill for two weeks. The booking page is done. Payment and the captain’s
    list are missing. 6 weeks are left, 2 of them without a developer.
  reference_answer: A plan isn’t kept by everyone trying harder. It’s kept by leaving something out in time.
  difficulty: 3
  case_of: ten-weeks
- key: eight-hundred
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Fixed + count × price, all for one month.
  - Which month is the worst one?
  - 'Smaller case: heating costs little in May. Nobody plans with May.'
  parts:
  - kind: number
    ask: What does May cost, in dollars?
    right: 520
    slips:
    - t: 200
      note: That’s only the fixed part.
    - t: 320
      note: That’s the part per booking. There’s the fixed part, too.
    reply: 200 + 1,000 × 0.32.
  - kind: number
    ask: And July, in dollars?
    right: 840
    slips:
    - t: 1040
      note: The fixed part doesn’t double.
    - t: 640
      note: That’s the part per booking.
    reply: 200 + 2,000 × 0.32. That’s over $800.
  - kind: choice
    ask: What do you tell Captain Moreau?
    right:
    - “July is $40 over, and here’s why”
    wrong:
    - t: “It’ll be about $500 a month”
      note: In May. And then comes July.
    - t: “It can’t be done for $800 a month”
      note: In eleven months, it can.
    reply: 'It’s the payments: $600 of 840. Each comes with a ticket that’s been sold, though.'
  prompt: 'Your estimate (made-up prices): server and database \$150, a second copy on another site \$50. Payment
    costs \$0.30 per booking, texts \$0.02. In May there are 1,000 bookings, in July 2,000, often for a whole family.
    Each booking gets one text.'
  reference_answer: The budget breaks in the month when he earns the most. That can be talked about.
  difficulty: 2
- key: eight-hundred-2
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Fixed + count × price, all for one month.
  - Which month is the worst one?
  - 'Smaller case: heating costs little in May. Nobody plans with May.'
  parts:
  - kind: number
    ask: From how many bookings a month is the fixed price cheaper?
    right: 1000
    slips:
    - t: 300
      note: Those are the dollars. What does one booking cost?
    - t: 90
      note: 300 × 0.30 doesn’t help. How often does 0.30 fit into 300?
    reply: 300 ÷ 0.30.
  - kind: choice
    ask: In winter, there are 200 bookings a month, and only four months are above 1,000. What do you suggest?
    right:
    - Pay per booking, and look again in fall
    wrong:
    - t: The fixed price, as July is so expensive
      note: And in January, you’d pay $300 for 200 bookings.
    - t: Whichever has the nicer website
      note: Is that in the requirements?
    reply: Eight quiet months against four busy ones. Work it out for the whole year.
  - kind: choice
    ask: How do you put that into the record?
    right:
    - “Reopen if most months pass 1,000 bookings”
    wrong:
    - t: “We’ll keep an eye on the costs”
      note: Who will, and what would they have to see?
    - t: “This decision is final for three years”
      note: Even if a second boat comes?
    reply: Now somebody can notice it without having been there.
  prompt: 'He asks: “What would turn this recommendation around?” You look at the payment: \$0.30 per booking. Another
    provider: \$300 a month, no matter how many.'
  reference_answer: A good recommendation says itself when it stops being right.
  difficulty: 2
  case_of: eight-hundred
- key: no-signal
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  code:
  - noon   page shows free seats
  - 5 pm   last people book
  - 6 pm   tablet loads the list
  - 6:10   captain checks names
  solved:
  - Which step hangs on something that isn’t always there?
  - What can still be done without it?
  - 'Smaller case: a map on paper, for when the phone’s dead.'
  parts:
  - kind: line
    ask: Tap the line where the day stops.
    right: 3
    miss: Which step needs the internet, just at the harbor?
    reply: No signal, no list. 200 people at the gate.
  - kind: fix
    ask: What’s the smallest change?
    text: 'at 5 pm: {{the list is saved on the tablet}}'
    tiles:
    - t: 'at 6 pm: load it faster'
      note: Faster than no signal?
    - t: 'at 6 pm: all aboard'
      note: 200 people, 170 seats.
    reply: One that’s an hour old is a lot better than none.
  - kind: choice
    ask: Somebody books at 5:30. What happens at the gate?
    right:
    - They’re missing, so close booking at 5
    wrong:
    - t: Nothing, as the list updates itself
      note: Without a signal?
    - t: They don’t get on, that’s how it is
      note: They’ve paid. Is that what the captain wants?
    reply: A new rule comes with the change. Have him agree to it.
  prompt: 'Your design. You send a day through it: *July 14, 6 pm, the last ferry. The harbor has no signal, as
    so often.*'
  reference_answer: You found it in March, at your desk. That’s the cheapest place.
  difficulty: 3
- key: no-signal-2
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  solved:
  - Which step hangs on something that isn’t always there?
  - What can still be done without it?
  - 'Smaller case: a map on paper, for when the phone’s dead.'
  parts:
  - kind: choice
    ask: What has he just settled?
    right:
    - How long he can be without it, and what’s lost
    wrong:
    - t: How many servers you’ll have to rent for it
      note: That’s up to you. You’ll work it out from this.
    - t: How the copies are made and where
      note: He’d look at you in surprise.
    reply: RTO one day, RPO zero for paid bookings. He’s never heard the words.
  - kind: choice
    ask: Zero lost for what’s been paid. Where do you get a second source?
    right:
    - The payment provider knows each payment
    wrong:
    - t: The passengers, they have their receipts
      note: 200 people at the gate, each with a phone without signal?
    - t: The copy from last night, it’s enough
      note: And those who paid this morning?
    reply: The nightly copy plus the list of payments since then. You didn’t even have to buy that.
  - kind: choice
    ask: How do you find out whether it takes less than a day?
    right:
    - Try it once in May, with a stopwatch
    wrong:
    - t: Ask the provider how long it takes them
      note: They know their part. Not your list, not your captain.
    - t: Wait for July, as it’s rarely needed
      note: That’s the worst time to learn it.
    reply: Two of the ten weeks are for just that.
  prompt: 'You ask Captain Moreau: “What if the system’s gone one day in July?” He says: “Then we do it as we always
    have. With paper, one day, no longer. But no booking may be lost that’s been paid for.”'
  reference_answer: He gave you two numbers without saying a number. You only had to ask about a bad day.
  difficulty: 3
  case_of: no-signal
- key: two-listeners
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Who’s asking, and what do they need to decide?
  - Answer with a fact, a price, or a “you’re right”.
  - 'Smaller case: your parents ask “is it safe?”, your friends ask “how fast does it go?”'
  parts:
  - kind: choice
    ask: How do you begin?
    right:
    - “On June 1, nobody sleeps at the harbor”
    wrong:
    - t: “An app would take six more weeks”
      note: True. It sounds like an excuse, though, if it comes first.
    - t: “A page is technically just as good”
      note: He didn’t ask about the technology.
    reply: First what he gets. It was his own worry.
  - kind: choice
    ask: 'He: “And the app?” What do you say?'
    right:
    - “In fall, if people miss it. That’s what we’d look at”
    wrong:
    - t: “Nobody needs an app nowadays, if we’re being honest”
      note: You don’t know that. And he wants one.
    - t: “If you insist, we’ll do it by June”
      note: With which weeks?
    reply: Not a no. A date, and something that decides it.
  - kind: choice
    ask: He’s about to say yes. You know that July is going to cost $840. What now?
    right:
    - Say it now, before he says yes
    wrong:
    - t: Say it in June, when it’s certain
      note: It’s certain today.
    - t: Say it only if he asks about July
      note: He can’t ask about something he doesn’t know.
    reply: “In July, we’ll be $40 over, at twice the bookings.” He laughs, and signs.
  prompt: 'The meeting. Captain Moreau: “I said I want an app. Now it’s a page. Why should I pay for less than I
    ordered?”'
  reference_answer: You didn’t talk him out of anything. You told him what he gets, what it costs, and when to talk
    about the app again.
  difficulty: 4
- key: two-listeners-2
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Who’s asking, and what do they need to decide?
  - Answer with a fact, a price, or a “you’re right”.
  - 'Smaller case: your parents ask “is it safe?”, your friends ask “how fast does it go?”'
  parts:
  - kind: choice
    ask: What’s the *finding* in there?
    right:
    - One server dies, and nobody can book
    wrong:
    - t: It isn’t how things are built today
      note: That’s taste, or fashion.
    - t: It’s only one single program
      note: What goes wrong because of that?
    reply: Take that part seriously, and leave the rest.
  - kind: choice
    ask: What do you answer?
    right:
    - “Right. Then it’s paper, for up to a day”
    wrong:
    - t: “That won’t happen, servers are reliable”
      note: It will. In July, most likely.
    - t: “Then let’s take three services instead”
      note: If one of them stops, booking stops, too. And you have one developer.
    reply: 'He’s agreed to it: it’s in the record, with his name. And you show what a second server would cost.'
  - kind: choice
    ask: 'Priya: “And who looks after it when you’re gone?” You hadn’t thought of that. What do you say?'
    right:
    - “I don’t know yet. I’ll find out by Friday”
    wrong:
    - t: “That’s been taken care of, don’t worry”
      note: It hasn’t. She’ll ask who it is.
    - t: “That’s not part of my job any more”
      note: Then the ferry has a system that belongs to no one.
    reply: It’s the best question of the day. Write it down with a name and a date.
  prompt: The engineering lead, Priya, has read your design. “One program, one database, one server? That isn’t
    how you build things today. If it dies, it’s all gone!”
  reference_answer: 'Defending doesn’t mean winning each point. It means: this was on purpose, that’s a good point,
    and this I don’t know yet.'
  difficulty: 4
  case_of: two-listeners
- key: ai-or-you
  concept: decision-owners
  kind: check
  dimension: application
  format: sort
  groups:
    Hand to an AI, then check:
    - Ten bad days for a small ferry
    - A first draft of the cost table
    Stays with a person:
    - Whether islanders get a seat first
    - The signature under the design
  replies:
  - piece: A first draft of the cost table
    note: It’s quick. But look up each price yourself, as they change, and check what’s missing.
  prompt: An AI is helping you. What would you hand to it, and what stays with a person?
  reference_answer: 'Drafts are cheap to check: you can see whether a bad day makes sense, and add up the table.
    Who gets a seat can’t be looked up anywhere.'
  difficulty: 2
- key: ai-or-you-2
  concept: decision-owners
  kind: check
  dimension: application
  format: sort
  groups:
    Hand to an AI, then check:
    - Ideas for 20 soups
    - A shopping list for 40 guests
    Stays with a person:
    - Whether the soup tastes good
    - Answering for the allergy list
  replies:
  - piece: A shopping list for 40 guests
    note: 'Easy to check: does it fit 40, and is anything missing?'
  prompt: A cook is opening a restaurant, and an AI is helping. What would you hand to it, and what stays with a
    person?
  reference_answer: Nobody can hold an AI to account if someone ends up in the hospital.
  difficulty: 2
  case_of: ai-or-you
- key: ferry-need-1
  concept: needs-to-requirements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Captain Moreau: “Can’t we also show the weather?” It’s week 6. What do you ask?'
  reference_answer: 'Not no. An exchange: what’s less important than the weather? If there’s nothing, that’s his
    answer.'
  difficulty: 3
  options:
  - text: “What should it replace?”
    correct: true
  - text: “Which weather service do you like best?”
    note: Then it’s as good as in.
  - text: “Do you know how late that is?”
    note: He does now. And he’s annoyed.
- key: ferry-owner-1
  concept: decision-owners
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Who signs off on it?
  reference_answer: The last one is subject to the law. He needs advice there, and he has to follow it.
  difficulty: 3
  groups:
    Captain Moreau:
    - Booking closes at 5 pm
    - $840 in July
    The engineering lead:
    - How the program is divided up
    Nobody can alone:
    - What may be kept about passengers
- key: ferry-move-1
  concept: moving-live-data
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The old list of 300 season tickets is in a spreadsheet. How do you move it?
  reference_answer: Nobody writes in it at night. So nothing has to be caught. Comparing each one still pays.
  difficulty: 3
  options:
  - text: Copy it in an evening, and compare each one
    correct: true
  - text: With a switch in front, in five careful steps
    note: For a list that nobody changes at night?
  - text: Ask all 300 to sign up once more
    note: 40 of them won’t, and they’ll stand at the gate.
- key: ferry-review-1
  concept: architecture-reviews
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Two notes from Priya. A: “I’d use another programming language.” B: “If two people book the last seat
    at once, both get it.” What do you do?'
  reference_answer: B says what happens, when, and to whom. A says what she likes.
  difficulty: 3
  options:
  - text: Fix B, and thank her for A
    correct: true
  - text: Fix both of them, as she’s the lead
    note: A costs you weeks. What would it bring?
  - text: Fix neither, as the design’s been signed
    note: Two people on one seat, on July 14?
- key: ferry-record-1
  concept: decision-records
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the record won’t help anyone later on. Fix it.
  reference_answer: 'And then: “Reopen in fall, if more than 1 in 5 ask for it.”'
  difficulty: 3
  lines:
  - A page for now, no app
  - Because it’s better that way
  - 'Owner: Captain Moreau'
  wrong: 1
  fix: Because an app takes 6 weeks more
  decoys:
  - Because we all agreed on it
  - Because apps are out of fashion
  replies:
  - piece: Because we all agreed on it
    note: On what grounds?
  - piece: Because apps are out of fashion
    note: And once they’re back in?
- key: ferry-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'September. Captain Moreau: “It worked, hardly anybody had to stay behind!” What would make you doubt
    that it was your system?'
  reference_answer: Then all of them would have got on without you. Compare days with the same number of people.
  difficulty: 3
  options:
  - text: There were far fewer visitors this summer
    correct: true
  - text: Some of the passengers didn’t like the page
    note: They got on, though.
  - text: The boat was painted in the spring
    note: It doesn’t hold any more people for that.
- key: ferry-explain-1
  concept: design-for-a-listener
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: You’ve got two minutes with the mayor. He has to agree to islanders getting a seat first. Bring your sentences
    into order.
  reference_answer: The decision, the rule, what it brings, what it costs. He can take that straight to the next
    meeting.
  difficulty: 3
  items:
  - We need your yes to a rule
  - Islanders can book a day earlier
  - So they get to work, even in July
  - Some tourists will be annoyed
- key: ferry-assumption-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: What’s the one assumption that your whole recommendation hangs on?
  reference_answer: If they all just turn up at 6 as they always have, the best page is no use. So ask 20 people
    at the harbor, this week.
  difficulty: 4
  options:
  - text: That people book before they come
    correct: true
  - text: That it’s going to be a sunny summer
    note: With rain, there’d be fewer. It’d still work.
  - text: That the server’s as fast as it says
    note: With 2,000 bookings a month, any will do.
- key: ferry-bill-1
  concept: bill-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In August there are 1,500 bookings, at \$0.32 each. The fixed part is \$200. What does August cost, in
    dollars?
  reference_answer: 200 + 480. It fits.
  difficulty: 2
  answer: 680
  tolerance: 0
  unit: dollars
---

## “I need an app!” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: needs-to-requirements -->
<!-- short -->

An island, one boat, one captain. **$800 a month. Ten weeks. One developer.** At the end, you’ll defend your design twice: to the one who pays, and to one who knows her trade.

There’s more than one good design. But each of your decisions needs a reason that holds.

<!-- task: the-brief -->

<!-- task: ten-weeks -->

<!-- task: eight-hundred -->

## A day in July, and a meeting in April {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: needs-to-requirements -->
<!-- short -->

### No signal
<!-- task: no-signal -->

### Two people take it apart
<!-- task: two-listeners -->

### And the AI?
<!-- task: ai-or-you -->

### Before you sign
Take a sheet of paper and write five lines for the ferry. Then show it to somebody who doesn’t know anything about it.

1. **What you recommend,** in one sentence.
2. **What it costs,** in a quiet month and in July.
3. **What can go wrong,** and what happens then.
4. **Who signs off on what.**
5. **Which fact would turn it around.**

If they can tell you afterward what it’s about and what might go wrong, you’re done. That’s what architects do: they work out *who has to decide what*, and see to it that those people can.

## One possible answer {#full-1}
<!-- locator: Full text -->

- **Recommendation:** a booking page with payment by card, and a list for the captain that works without a signal. No app this summer.
- **Cost:** \$520 in May, \$840 in July (with the made-up prices of this lesson).
- **Risks:** one server. If it dies, they use paper for up to a day. What’s been paid isn’t lost, as the payment provider has it, too. Booking closes at 5 pm.
- **Sign-off:** Captain Moreau for the money, the 5 pm rule and the order of seats, after talking with the mayor. Priya for the way it’s built. What may be stored about passengers: with legal advice.
- **Turning point:** if most people don’t book ahead, the page won’t help. Then a number that you pull at the harbor at noon would be better.

Yours may look different. Check it with these questions: does it fit into 10 weeks, with time to try it out? Is July in there? What happens without a signal? Is there a name for each decision?

## The whole pathway on one page {#full-2}
<!-- locator: Full text -->

**Unit 1: what do they need, and who says so?** Needs instead of wishes. Owners instead of meetings. Scenes with numbers instead of “fast and secure”. Reasons that somebody can still check in two years.

**Unit 2: what does it cost, and what could double it?** Build what makes you special. Few doors. The whole list, count × price, for a busy month, too. Look at what grows.

**Unit 3: how do you change it while it’s in use?** Step by step, with a way back. Compare each record. Targets in minutes and dollars. Tell each person what they need to decide. Send bad days through it before they come.

What runs through all of it: **an architect rarely decides alone. You make sure that the right person decides, with the right numbers, in time.**

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) for the record.
- [The C4 model](https://c4model.com/) for the drawing.
- [ATAM](https://www.sei.cmu.edu/library/atam-method-for-architecture-evaluation/) for the questions you’ll be asked.
