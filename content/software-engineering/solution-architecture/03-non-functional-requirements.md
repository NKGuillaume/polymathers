---
slug: non-functional-requirements
title: Non-functional requirements
objectives:
- Turn “fast” and “reliable” into something you can test
- See what an average hides, and which quality pays for another
concepts:
- quality-scenarios
exercises:
- key: what-or-how-well
  concept: quality-scenarios
  kind: check
  dimension: application
  format: sort
  groups:
    What it does:
    - Patients can cancel a visit
    - The day list can be printed
    How well:
    - At 8 am, a page opens in 2 seconds
    - Works for an hour without internet
  replies:
  - piece: Works for an hour without internet
    note: Nothing new to do. It says under which conditions the rest still works.
  prompt: From the clinic’s list. Does it say *what* the system does, or *how well*?
  reference_answer: Two systems with the same “what” can feel very different.
  difficulty: 2
- key: what-or-how-well-2
  concept: quality-scenarios
  kind: check
  dimension: application
  format: sort
  groups:
    What it does:
    - It stops at all nine floors
    - It calls for help at the push of a button
    How well:
    - At 9 am, nobody waits over a minute
    - It carries 8 people without slowing down
  replies:
  - piece: It calls for help at the push of a button
    note: That’s something it does. How quickly someone answers would be “how well”.
  prompt: From the list for a new elevator. *What* it does, or *how well*?
  reference_answer: Nobody buys an elevator because it stops at floors. They complain when it’s slow at 9.
  difficulty: 2
  case_of: what-or-how-well
- key: complete-the-scene
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A good scene has four parts: who does it, when, what happens, how much is good enough.'
  - Which part is missing?
  - 'Smaller case: “The door opens fast.” When? For whom? How fast?'
  parts:
  - kind: fix
    ask: Which situation belongs into the gap?
    text: On {{Monday at 8, with 40 callers}}, a booking is saved within 2 seconds.
    tiles:
    - t: a quiet day, with one caller
      note: Even the old computer manages that.
    - t: any day, whoever calls
      note: Nobody can test “any day”.
    reply: The hard moment. If it holds there, it holds on Wednesday too.
  - kind: number
    ask: 95 of 100 bookings should be that fast. Of the 40 on Monday, how many is that?
    right: 38
    slips:
    - t: 95
      note: That’s out of 100. There are 40.
    - t: 40
      note: 'Then it’d be all of them: 100%.'
    reply: 95% of 40. Two may take longer.
  - kind: choice
    ask: Why not simply ask for 100%?
    right:
    - The last few cost the most
    wrong:
    - t: Nobody at the clinic would notice it
      note: The two who wait do notice.
    - t: Computers can’t count up to 100%
      note: They can. It’s about the price.
    reply: One slow phone on a bad line would break the promise.
  prompt: 'Tomas: “It has to be fast.” You turn that into a scene.'
  reference_answer: “Fast” has become a test that you can run before the first Monday.
  difficulty: 2
- key: complete-the-scene-2
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A good scene has four parts: who does it, when, what happens, how much is good enough.'
  - Which part is missing?
  - 'Smaller case: “The door opens fast.” When? For whom? How fast?'
  parts:
  - kind: fix
    ask: Which person belongs into the gap?
    text: '{{Someone who’s never used it}} borrows a book in under a minute.'
    tiles:
    - t: The one who built it
      note: They know each button by heart.
    - t: Everybody on earth
      note: You can’t invite them all to try it.
    reply: If a newcomer can do it, the regulars can.
  - kind: number
    ask: 20 newcomers try it. 9 of 10 should manage. How many is that?
    right: 18
    slips:
    - t: 9
      note: That’s out of 10. There are 20.
    - t: 20
      note: That would be all of them.
    reply: 90% of 20.
  - kind: choice
    ask: 15 manage it. What now?
    right:
    - It isn’t good enough yet
    wrong:
    - t: It’s fine, since most people managed
      note: You agreed on 18, before you saw the result.
    - t: Lower the goal to 15 of 20
      note: Then you wouldn’t have needed a goal.
    reply: 'That’s what the number is for: it can say no.'
  prompt: 'The library’s lending machine: “It must be easy.” You turn that into a scene.'
  reference_answer: Even “easy” can be tested, with 20 people and a clock.
  difficulty: 2
  case_of: complete-the-scene
- key: one-pays-for-another
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  solved:
  - What gets better, and what gets worse for whom?
  - Most qualities are paid for with another one.
  - 'Smaller case: three locks on the door. Safer, and slower when it rains.'
  parts:
  - kind: number
    ask: How many minutes a day is that?
    right: 10
    slips:
    - t: 600
      note: Those are seconds.
    - t: 50
      note: 30 + 20 don’t add up to a time.
    reply: 30 × 20 = 600 seconds.
  - kind: choice
    ask: Which quality gets better, and which one pays?
    right:
    - Safer, and slower at the desk
    wrong:
    - t: Faster, and less safe at the desk
      note: The other way around.
    - t: Safer, and nothing else changes
      note: Ask Tomas about his 10 minutes.
    reply: 10 minutes a day, in front of waiting people.
  - kind: choice
    ask: What would keep most of the safety for less time?
    right:
    - Ask for the code once each morning
    wrong:
    - t: Drop the code, since it’s a bother
      note: Then a stolen password is enough again.
    - t: Ask for it only when the boss is there
      note: Thieves don’t look at the calendar.
    reply: 30 times 20 seconds becomes once 20 seconds. A little less safe, a lot quicker.
  prompt: You suggest that the front desk types a code from a phone at each sign-in. Tomas signs in about 30 times
    a day. The code takes 20 seconds.
  reference_answer: You didn’t choose between safe and fast. You found out what each costs, and moved the line.
  difficulty: 3
- key: one-pays-for-another-2
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  solved:
  - What gets better, and what gets worse for whom?
  - Most qualities are paid for with another one.
  - 'Smaller case: three locks on the door. Safer, and slower when it rains.'
  parts:
  - kind: number
    ask: How many checks an hour at one per second?
    right: 3600
    slips:
    - t: 60
      note: That’s per minute.
    - t: 360
      note: That’s with one every 10 seconds.
    reply: 60 × 60.
  - kind: choice
    ask: Which quality pays for the exact map?
    right:
    - How long the battery lasts
    wrong:
    - t: How many buses there are
      note: Their number stays the same.
    - t: How often the buses come
      note: They don’t drive differently.
    reply: Each check wakes up the phone.
  - kind: choice
    ask: Who can say whether 10 seconds are fine?
    right:
    - Someone waiting at a bus stop
    wrong:
    - t: The one who wrote the map code
      note: They know how exact it *can* be.
    - t: The maker of the phones
      note: They don’t wait for the bus.
    reply: For somebody at the stop, 10 seconds hardly matter. An empty phone does.
  prompt: A bus app checks the position of each bus every second. It’s very exact. The phones of the drivers are
    empty by noon. Checked every 10 seconds, the map is up to 10 seconds old.
  reference_answer: More isn’t better by itself. Ask who gains from it, and who pays.
  difficulty: 3
  case_of: one-pays-for-another
- key: quality-recall-1
  concept: quality-scenarios
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Complete the scene, so that it can be tested.
  reference_answer: Who, when, and how much is good enough.
  difficulty: 1
  text: '{{A new patient}} books a visit on a phone, {{on Monday at 8}}, and sees “booked” within {{3 seconds}}.'
  decoys:
  - quickly
  - the system
  - one day
- key: quality-recall-2
  concept: quality-scenarios
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: Ten people wait. Nine wait 1 second each, one waits 21 seconds. What’s the average in seconds?
  reference_answer: 9 + 21 = 30, shared among 10. Nobody waited 3 seconds.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: seconds
- key: quality-recall-3
  concept: quality-scenarios
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Can you test it before it goes live?
  reference_answer: “Never” and “as possible” have no test. So nobody can ever fail them, or pass.
  difficulty: 2
  groups:
    'Yes':
    - 500 bookings in an hour, none lost
    - Back at work 30 minutes after a power cut
    'No':
    - The system never goes down
    - It’s as secure as possible
  replies:
  - piece: Back at work 30 minutes after a power cut
    note: 'You can try it: pull the plug and look at the clock.'
- key: quality-apply-1
  concept: quality-scenarios
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The supplier writes: “Average answer time: 0.8 seconds.” What do you ask for?'
  reference_answer: An average over the week is mostly made of quiet hours.
  difficulty: 2
  options:
  - text: The time on a full Monday morning
    correct: true
  - text: The average to three decimal places
    note: More digits of the same number.
  - text: The average of all their other customers
    note: They may have quieter Mondays than you.
- key: quality-apply-2
  concept: quality-scenarios
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Dr. Osei wants it “fast, safe and cheap”. Bring your steps into order.
  reference_answer: She can only rank them once she’s seen the price.
  difficulty: 3
  items:
  - Write one scene for each wish
  - Say what each scene would cost
  - Let her pick the three that matter most
  - Design for those three
  - Test the three scenes
- key: quality-distinguish-1
  concept: quality-scenarios
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two hospitals bought the same program. Which complaints are about *what*, which about *how well*?
  reference_answer: The first needs a new function. The others need the same one, done better.
  difficulty: 3
  groups:
    What:
    - “It can’t move a visit to another doctor”
    How well:
    - “Moving a visit takes 40 clicks”
    - “On the first of the month it stands still”
  replies:
  - piece: “Moving a visit takes 40 clicks”
    note: It can be done. It’s just awful.
- key: quality-transfer-1
  concept: quality-scenarios
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A restaurant says: “Our guests wait 10 minutes on average.” On Saturday you wait 45. Who’s wrong?'
  reference_answer: Ask for the hour you’re going to be there.
  difficulty: 3
  options:
  - text: 'Nobody: Saturday gets lost in the average'
    correct: true
  - text: The restaurant, since you waited 45
    note: Their sum may be right. It’s just no help to you.
  - text: You, since 10 minutes is what was measured
    note: Not on Saturday at your table.
- key: quality-connect-1
  concept: quality-scenarios
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The contract has one line that nobody can ever check. Fix it.
  reference_answer: Who, when, and now how much is good enough.
  difficulty: 3
  lines:
  - Front desk saves a booking
  - On Monday, with 40 callers
  - In a reasonable time
  wrong: 2
  fix: In 2 seconds, 95 times of 100
  decoys:
  - As fast as is possible
  - In 2 seconds, if all goes well
  replies:
  - piece: As fast as is possible
    note: Who decides what’s possible? Each side will.
  - piece: In 2 seconds, if all goes well
    note: And if it doesn’t, who’s to blame?
---

## Same list, other Monday {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: quality-scenarios -->
<!-- short -->

Two suppliers, two designs for the clinic, one list of functions. Dr. Osei says: “They’re the same. Take the cheaper one.”

<!-- figure: 1 -->

### Change the moment
<!-- figure: 2 -->

### What should you have asked for?
<!-- figure: 3 -->

<!-- task: what-or-how-well -->

<!-- task: complete-the-scene -->

## What the average hides {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: quality-scenarios -->
<!-- short -->

### Two people wait
<!-- figure: 4 -->

That’s why good goals say “95 of 100 within 2 seconds” and not “2 seconds on average”.

<!-- task: one-pays-for-another -->

### Tell a friend
“Fast”, “safe” and “easy” aren’t requirements yet. Tell the **scene on a bad day**, with a number at the end. And ask which other quality pays for it.

Next puzzle: a text message says, “See you Tuesday at the **fertility clinic**.” Whoever holds the phone reads it.

## Which qualities should you ask about? {#full-1}
<!-- locator: Full text -->

There are long lists. For most small systems, seven questions cover it.

- **Speed:** how long may it take at the busiest moment?
- **Load:** how many at once, now and in two years?
- **Uptime:** when may it be down, and for how long?
- **Recovery:** if it breaks, how much may be lost?
- **Security:** who mustn’t see or change what?
- **Ease:** who has to manage without help?
- **Change:** what will surely be different next year?

Ask all seven, then let the client pick the three that decide. A design that’s supposed to win in all seven wins in none.

## A scene in six parts {#full-2}
<!-- locator: Full text -->

The Software Engineering Institute splits such a scene into six: who or what starts it, what happens, which part is hit, in which situation, how the system answers, and how the answer is measured.

*A patient (who) sends a booking (what) to the web page (part) on Monday at 8 with 40 others (situation). It’s saved and confirmed (answer), within 2 seconds for 95 of 100 (measure).*

You don’t have to name all six every time. If you leave out the **situation** or the **measure**, though, the sentence stops being a test.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Quality Attribute Workshop Collection](https://www.sei.cmu.edu/library/quality-attribute-workshop-collection/) where the scenes in six parts come from.
- [Service level objectives](https://sre.google/sre-book/service-level-objectives/) Google on why averages hide the slow ones.
