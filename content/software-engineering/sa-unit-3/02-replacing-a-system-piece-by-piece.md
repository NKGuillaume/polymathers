---
slug: replacing-a-system-piece-by-piece
title: Replacing a system piece by piece
objectives:
- Plan a replacement in steps that can each be taken back
- Work out what running both costs, and when one big switch is fine
concepts:
- piece-by-piece
exercises:
- key: first-steps
  concept: piece-by-piece
  kind: check
  dimension: application
  format: order
  items:
  - Put a switch in front of the old program
  - Build the new reminders beside it
  - Send 5% of the reminders through the new ones
  - Compare, then send all of them
  - Turn off reminders in the old program
  decoys:
  - Turn off the old program for good
  replies:
  - piece: Turn off the old program for good
    note: It still does 39 other things.
  - piece: Turn off reminders in the old program
    before: Compare, then send all of them
    note: If the new ones fail now, nobody gets a reminder.
  prompt: The old program does everything. You want to begin with the text reminders. Bring the steps into order.
  reference_answer: 'First the switch: without it, there’s no way back. Turning off comes last.'
  difficulty: 2
- key: first-steps-2
  concept: piece-by-piece
  kind: check
  dimension: application
  format: order
  items:
  - Build a second lane beside it
  - Send the bikes over the new one
  - Send the cars over it, too
  - Tear down the old bridge
  decoys:
  - Close the road for two years
  replies:
  - piece: Close the road for two years
    note: Then you could’ve done it all at once. That was just what they didn’t want.
  - piece: Tear down the old bridge
    before: Send the cars over it, too
    note: And the cars, in the meantime?
  prompt: A town replaces its old bridge without closing the road. Bring the steps into order.
  reference_answer: Light traffic first. And nobody tears anything down before the new one has held.
  difficulty: 2
  case_of: first-steps
- key: which-first
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - patient list    used by 12 pieces
  - bookings        used by 8 pieces
  - reminders       used by 1 piece
  - opening times   used by 0 pieces
  solved:
  - What happens to patients if this piece goes wrong?
  - How many other pieces hang on it?
  - 'Smaller case: learn to cook with soup, not with a wedding cake.'
  parts:
  - kind: choice
    ask: Which one do you take first?
    right:
    - Reminders
    wrong:
    - t: Patient list
      note: Twelve others hang on it. Get some practice first.
    - t: Opening times
      note: Nobody would notice, and you’d learn almost nothing.
    inOrder:
    - Patient list
    - Reminders
    - Opening times
    reply: Real enough to learn from, small enough to go wrong.
  - kind: choice
    ask: The new reminders go wrong on the first evening. What do you do?
    right:
    - Turn the switch back, then look for the fault
    wrong:
    - t: Look for the fault, and leave the switch as it is
      note: Meanwhile, patients are getting wrong times.
    - t: Call all the patients and apologize to them
      note: Perhaps later. First stop it.
    reply: That takes a minute. Then you’ve got all night.
  - kind: choice
    ask: What do you need to know before you call it done?
    right:
    - That all the right texts went out, and no others
    wrong:
    - t: That no error was reported all week
      note: Perhaps nothing was reported because nothing ran.
    - t: That the new program is faster than the old
      note: Nice. And did Mrs. Kim get her reminder?
    reply: 'Put both lists side by side: whom would the old one have texted, whom did the new one text?'
  prompt: Four pieces of the old program, and how many other pieces use each one. You’re going to move one of them
    first.
  reference_answer: The first piece is there for you to learn how to move pieces.
  difficulty: 2
- key: which-first-2
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - articles      used by 9 pieces
  - comments      used by 1 piece
  - search        used by 4 pieces
  - legal notice  used by 0 pieces
  solved:
  - What happens to patients if this piece goes wrong?
  - How many other pieces hang on it?
  - 'Smaller case: learn to cook with soup, not with a wedding cake.'
  parts:
  - kind: choice
    ask: Which one do you take first?
    right:
    - Comments
    wrong:
    - t: Articles
      note: Everything hangs on them. Later, once you’ve got the hang of it.
    - t: Legal notice
      note: Changes once in two years. You’d learn nothing from it.
    inOrder:
    - Articles
    - Comments
    - Legal notice
    reply: Readers would notice if it broke, and the paper would still appear.
  - kind: choice
    ask: After the switch, comments are missing that had been there on Monday. What do you do?
    right:
    - Turn the switch back, then compare the two
    wrong:
    - t: Ask readers to write them once more
      note: Would you?
    - t: Wait a few days and see whether they turn up
      note: And lose more in the meantime?
    reply: The old comments still run beside it. That’s what you left them there for.
  - kind: choice
    ask: The comments run fine. And the next piece?
    right:
    - One that hangs on few others, again
    wrong:
    - t: All the rest at once, now that it works
      note: It worked because it was small.
    - t: None, the site is good enough as it is
      note: Then you’ll look after two systems for good.
    reply: From the edge inward. The core comes when only little still hangs on it.
  prompt: A newspaper replaces its website. Four pieces, and how many others use each one.
  reference_answer: Small steps aren’t slow. They only look that way until the first one goes wrong.
  difficulty: 2
  case_of: which-first
- key: two-rents
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Both run: both cost. For how many months?'
  - What does the step cost that nobody wants to do any more?
  - 'Smaller case: you’ve moved out, and still pay the rent for the old place.'
  parts:
  - kind: number
    ask: What do the two cost together over these 6 months, in dollars?
    right: 4200
    slips:
    - t: 700
      note: That’s one month.
    - t: 1800
      note: Only the new one? The old one’s still running.
    reply: 6 × 700.
  - kind: number
    ask: 'After 6 months, one piece is left: the yearly report. Nobody feels like doing it. So both run for another
      12 months. What does the *old one* cost in that time, in dollars?'
    right: 4800
    slips:
    - t: 8400
      note: That’s both of them.
    - t: 400
      note: That’s one month.
    reply: 12 × 400, for one report.
  - kind: choice
    ask: What do you suggest?
    right:
    - Write that one report by hand from now on
    wrong:
    - t: Keep the old one, as it’s nearly free by now
      note: It costs $4,800 a year, and somebody has to know how it works.
    - t: Move the report when there’s time for it
      note: That’s what everyone said for 12 months.
    reply: One afternoon once a year. Not everything that the old one could do has to be built again.
  prompt: The old program costs \$400 a month, the new one \$300. The move was planned for 6 months.
  reference_answer: The last 5% is the least fun, and it’s what ends the second rent. So plan it in from the start.
  difficulty: 3
- key: two-rents-2
  concept: piece-by-piece
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Both run: both cost. For how many months?'
  - What does the step cost that nobody wants to do any more?
  - 'Smaller case: you’ve moved out, and still pay the rent for the old place.'
  parts:
  - kind: number
    ask: What do the two cost together over these 10 months, in dollars?
    right: 800000
    slips:
    - t: 80000
      note: That’s one month.
    - t: 300000
      note: Only the new one? The old one’s still running.
    reply: 10 × 80,000.
  - kind: number
    ask: It takes 4 months longer than planned. What does the *old one* cost in that time, in dollars?
    right: 200000
    slips:
    - t: 320000
      note: That’s both of them.
    - t: 50000
      note: That’s one month.
    reply: 4 × 50,000.
  - kind: choice
    ask: 'The head of the bank: “Then let’s do it all in one night! It’s cheaper.” What do you answer?'
    right:
    - “What does a day without the bank cost?”
    wrong:
    - t: “All right, if it has to be cheaper”
      note: And if it doesn’t work the next morning?
    - t: “That can never work, with any system”
      note: With small ones it does. Not with this one, perhaps.
    reply: $800,000 is what it costs to be able to go back at any time. Compare it with what you’d lose if you couldn’t.
  prompt: A bank’s old system costs \$50,000 a month, the new one \$30,000. The move was planned for 10 months.
  reference_answer: Running both is insurance. It has a price, and it should have an end date.
  difficulty: 3
  case_of: two-rents
- key: piece-recall-1
  concept: piece-by-piece
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you replace a system that’s in use? Finish it.
  reference_answer: The last step gets forgotten the most.
  difficulty: 1
  text: Put a {{switch}} in front of it. Move {{one job}} at a time. If something goes wrong, turn it {{back}}.
    At the end, turn the old one {{off}}.
  decoys:
  - louder
  - everything
- key: piece-recall-2
  concept: piece-by-piece
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: 'Bring the pieces into order: which one moves first?'
  reference_answer: From the edge inward.
  difficulty: 2
  items:
  - 'Reminders: one other piece uses them'
  - 'Bookings: eight others use them'
  - 'Patient list: twelve others use it'
- key: piece-recall-3
  concept: piece-by-piece
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: The old one costs \$200 a month, the new one \$150. Both run for 4 months. What do you pay in that time,
    in dollars?
  reference_answer: 4 × 350.
  difficulty: 2
  answer: 1400
  tolerance: 0
  unit: dollars
- key: piece-apply-1
  concept: piece-by-piece
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Nobody knows what the old program does on the last day of the month. Something’s printed, that’s for sure.
    How do you find out?
  reference_answer: The same trick that would have found Ines.
  difficulty: 3
  options:
  - text: Be there on the 31st, and follow the paper
    correct: true
  - text: Leave it out, and see who complains
    note: Perhaps it’s the wages. Then everybody complains.
  - text: Look it up in the old manual from 2009
    note: Worth a look. But it won’t say who needs it.
- key: piece-apply-2
  concept: piece-by-piece
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A patient calls. She sees her old phone number, though she changed it yesterday. At the moment, both systems
    are running. What’s your first guess?
  reference_answer: 'While both are running, decide for each piece of data: *who’s in charge of it?* The other one
    only gets a copy.'
  difficulty: 4
  options:
  - text: It was changed in one system and read from the other
    correct: true
  - text: She mistyped the number when she changed it
    note: Then she’d see a wrong number, not the old one.
  - text: The new system is too slow for so many patients
    note: By a whole day?
- key: piece-distinguish-1
  concept: piece-by-piece
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: All at once, or piece by piece?
  reference_answer: How long may it be down, and how well do you know it?
  difficulty: 3
  groups:
    All at once is fine:
    - A list that three people use on weekdays
    - A tool that may be down for a weekend
    Piece by piece:
    - Bookings at a clinic that’s open every day
    - A system that nobody fully knows
  replies:
  - piece: A list that three people use on weekdays
    note: Copy it on Saturday, check it on Sunday. A switch in front would be more work than the list.
- key: piece-transfer-1
  concept: piece-by-piece
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your family wants to eat better. Somebody suggests throwing out everything on Sunday and starting over
    on Monday. What would piece by piece look like?
  reference_answer: If it goes wrong, one breakfast was bad. And you’ve learned something for lunch.
  difficulty: 3
  options:
  - text: Change breakfast first, and keep the rest
    correct: true
  - text: Throw it all out, but on a Wednesday
    note: Same plan, other day.
  - text: Read about food until you know it all
    note: Then nobody will have changed anything by summer.
- key: piece-connect-1
  concept: piece-by-piece
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan takes away the way back. Fix it.
  reference_answer: Delete last. Until then, it’s your way back.
  difficulty: 3
  lines:
  - Switch in front of the old one
  - Delete the old one
  - Move the reminders
  wrong: 1
  fix: Build the new reminders beside it
  decoys:
  - Update the old one first
  - Ask who likes the old one
  replies:
  - piece: Update the old one first
    note: Then you’d look after it even longer.
  - piece: Ask who likes the old one
    note: Nice of you. It’s no step of the move.
---

## One weekend? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: piece-by-piece -->
<!-- short -->

The old program from 2009 runs the whole clinic: bookings, reminders, patient list, and a few things nobody can explain. Your new one is ready.

<!-- figure: 1 -->

### A switch in front
<!-- figure: 2 -->

### Same surprises, other outcome
<!-- figure: 3 -->

<!-- task: first-steps -->

<!-- task: which-first -->

## The price of going slow {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: piece-by-piece -->
<!-- short -->

<!-- task: two-rents -->

### Always in steps?
<!-- figure: 4 -->

### Tell a friend
**Switch in front, one job at a time, a way back at each step.** Write down when the old one gets turned off. Otherwise you’ll pay two rents for good.

Next puzzle: the jobs are one thing. But there are 40,000 bookings in the old database, and **while you’re copying them, new ones keep coming in.**

## Where the switch sits {#full-1}
<!-- locator: Full text -->

The switch has to be in a place that everything passes through:

- **In front of a website,** it looks at the address: `/reminders` goes to the new one, all the rest to the old one.
- **Between two programs,** it takes the message and passes it on, sometimes to both.
- **Inside the program,** it’s a setting: “use new reminders: yes/no”. Some tools can do that for only 5% of the users.

If there’s no such place yet, making one is the first step. It doesn’t change anything that patients notice, and it’s the most important one.

Be careful with the switch itself: from now on, everything depends on it. Keep it as dumb as possible.

## What not to build again {#full-2}
<!-- locator: Full text -->

In old programs, there’s always something nobody has used for years. The move is a good time to ask: who reads this report? For what?

Martin Fowler, who gave the strangler fig its name, points out that replacing a system is also a chance to rethink what it does. If you copy each of the 40 jobs exactly, in the end you’ll have the same system, only newer.

So sort the jobs into three piles: **needed as it is**, **needed, but different**, and **nobody misses it**. For the third pile you need an owner who says so. You know the trick from unit 1.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) where the name comes from, and why it works.
- [Event Interception](https://www.martinfowler.com/articles/patterns-legacy-displacement/event-interception.html) on catching events on their way to the old system.
