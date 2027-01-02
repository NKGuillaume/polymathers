---
slug: missing-on-monday
title: Missing on Monday morning
objectives:
- Find out where records got lost in a move that reported no errors
- Point to the evidence, choose an action, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: where-did-they-go
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 10:00  copy and catch changes
  - 13:00  compared, all match
  - 14:00  web page uses the new one
  - 15:10  desk saves to the old one
  solved:
  - 'What do the missing ones have in common: time, place, way in?'
  - Which way in did nobody switch over?
  - 'Smaller case: three letters are missing, and all were put in the same mailbox.'
  parts:
  - kind: choice
    ask: 'Your claim: where are the three bookings?'
    right:
    - In the old database, entered after the switch
    wrong:
    - t: Lost in the copy, on Saturday morning
      note: They were only made in the afternoon. The copy was long done.
    - t: Never made, the three patients are mistaken
      note: All three? On the same afternoon?
    reply: The page had been switched. The desk hadn’t.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Which line shows something still going into the old one?
    isLog: true
    reply: Tomas went on working as always. Nobody had told him.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'now: {{find all made in the old one since 2 pm}}'
    tiles:
    - t: switch everything back
      note: Then the weekend’s online bookings would be missing.
    - t: ask patients to call again
      note: You don’t know which ones. And they don’t know it, either.
    reply: There are 11, not three. The other eight aren’t even here yet.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - One of them had booked online on Saturday
    wrong:
    - t: The new system has been running without errors
      note: It has. It just never heard of them.
    - t: Tomas is very careful with his entries
      note: He is. That’s why they’re all in the old one.
    reply: Then the desk couldn’t be the only leak.
  prompt: Monday, 8 am. Three patients stand at the desk, and the new system doesn’t know them. All three had *called*
    on Saturday afternoon. The copy finished at 1 pm without errors, and each booking was compared. Look at the
    log.
  reference_answer: Everything that had been planned worked. A second way in wasn’t in the plan.
  difficulty: 4
- key: where-did-they-go-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - old   late class  Mon 21:00
  - old   booked by   Ruiz
  - new   late class  Tue 02:00
  - new   booked by   Ruiz
  solved:
  - 'What do the missing ones have in common: time, place, way in?'
  - Which way in did nobody switch over?
  - 'Smaller case: three letters are missing, and all were put in the same mailbox.'
  parts:
  - kind: choice
    ask: 'Your claim: where are the six bookings?'
    right:
    - They’re there, but under another day
    wrong:
    - t: Deleted by somebody over the weekend
      note: Then the numbers wouldn’t match.
    - t: Lost, as the copy broke off early
      note: Then there’d be fewer. They match.
    reply: Nothing’s missing. It’s in the wrong drawer.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Compare the two times. Which one is odd?
    isLog: true
    reply: '9 pm on Monday became 2 am on Tuesday: another time zone.'
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'tonight: {{look at Tuesday, 2 am}}'
    tiles:
    - t: enter all six again
      note: Then they’re in there twice.
    - t: cancel the late class
      note: Six people are standing there in their gym clothes.
    reply: There they are. So the class can start, and you can put the times right tomorrow.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Tuesday’s list at 2 am is empty as well
    wrong:
    - t: The class is popular with the members
      note: That tells you nothing about the list.
    - t: The gym has a new clock at the entrance
      note: It’s not about the clock on the wall.
    reply: Then the six would be somewhere else, or gone.
  prompt: A gym moves its courses. On Monday at 9 pm, six people come for the late class, and the list is empty.
    The copy reported no errors, and the numbers match. Look at one of the bookings.
  reference_answer: “Missing” may also mean “in the wrong place”. Look before you enter anything again.
  difficulty: 4
  case_of: where-did-they-go
- key: where-did-they-go-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - start    3,000 season tickets
  - skipped  4 rows, bad character
  - copied   2,996 rows
  - done
  solved:
  - 'What do the missing ones have in common: time, place, way in?'
  - Which way in did nobody switch over?
  - 'Smaller case: three letters are missing, and all were put in the same mailbox.'
  parts:
  - kind: choice
    ask: 'Your claim: why these four?'
    right:
    - The copy tripped over unusual letters
    wrong:
    - t: They hadn’t paid for their tickets
      note: All four, and all with an accent or an apostrophe?
    - t: They came later than the other guests
      note: The list doesn’t know who comes when.
    reply: Look at what they have in common. It isn’t the seat.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says that something was left out?
    isLog: true
    reply: It was there all along. Nobody had read it, as the last line said “done”.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'tonight: {{let them in, they have tickets}}'
    tiles:
    - t: send them home for now
      note: With a ticket in their hand?
    - t: copy everything again
      note: With the same program? It’d skip the same ones.
    reply: First the guests. Then the program, and then you look for all the others that it skipped.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Guests with plain names are missing, too
    wrong:
    - t: The four have been coming for many years
      note: Good customers. It doesn’t explain the gap.
    - t: The program is used by other theaters
      note: Perhaps they’ve got the same gap.
    reply: Then the letters weren’t the reason, or not the only one.
  prompt: 'A theater moves its season tickets. At the door, four guests aren’t on the list: Núñez, O’Brien, Zoë
    Blum and Müller. 2,996 others are. Look at the log.'
  reference_answer: '“Done” doesn’t mean “complete”. Read what was skipped, and count: 2,996 isn’t 3,000.'
  difficulty: 4
  case_of: where-did-they-go
- key: before-nine
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Before 9:
    - Enter the 11 into the new one
    - Get the desk to use the new one
    This week:
    - Find out which other ways in there are
    - Practice the next move with Tomas
  replies:
  - piece: Get the desk to use the new one
    note: Otherwise number 12 comes in at 8:15.
  prompt: It’s 8:10. You know that 11 bookings are in the old database. What do you do before 9, and what this week?
  reference_answer: First close the leak and get the people seen. Then see to it that it doesn’t happen again.
  difficulty: 2
- key: before-nine-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Right away:
    - Read through the phone pad
    - Write the next ones on the list
    This week:
    - Change the plan for who takes calls
  replies:
  - piece: Change the plan for who takes calls
    note: Worth it. But nobody’s cake gets baked by it at 7.
  prompt: A bakery notices at 7 that orders by phone aren’t on the list. What do you do right away, and what this
    week?
  reference_answer: Cakes for today first.
  difficulty: 2
  case_of: before-nine
- key: monday-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Three are missing. Where do you begin? Finish it.
  reference_answer: Not “who did the move?”. That gives you a name, and not the cause.
  difficulty: 1
  text: 'Ask what the missing ones have in {{common}}: the same {{afternoon}}, and all came in by {{phone}}. That
    leads to the place where they leaked out.'
  decoys:
  - color
  - luck
  - copy
- key: monday-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What did the plan overlook? Finish it.
  reference_answer: 'Apps, phone, the lab, imports at night: where does something get in?'
  difficulty: 1
  text: The {{web page}} was switched over. The {{desk}} went on using the old one. Each {{way in}} needs its own
    line in the plan.
  decoys:
  - copy
  - patient
- key: monday-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Missing, or in the wrong place?
  reference_answer: The total and a search by name tell the two apart.
  difficulty: 2
  groups:
    Missing:
    - The total is four short
    In the wrong place:
    - The total’s right, the day is empty
    - It’s there when you search by name
  replies:
  - piece: The total’s right, the day is empty
    note: Or one’s missing and one’s double. So search by name as well.
- key: monday-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: How could you have noticed it on Saturday at 3:10 pm?
  reference_answer: 'After the switch, nothing should arrive there. So every single entry is an alarm. Or lock it:
    read only.'
  difficulty: 3
  options:
  - text: An alarm for anything new in the old one
    correct: true
  - text: Comparing both of them again on Sunday
    note: Better than Monday. Still a day late.
  - text: 'A sign at the desk: “We’re moving!”'
    note: Helps if somebody reads it. You’d like to know if nobody does.
- key: monday-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The old one is set to *read only* at the moment of the switch. What would have happened at the desk at
    3:10?
  reference_answer: A loud error on Saturday is better than a quiet one on Monday.
  difficulty: 3
  options:
  - text: Tomas gets an error, and calls you
    correct: true
  - text: Nothing, he’d have saved it as always
    note: 'Read only: it can’t be saved.'
  - text: The booking would’ve gone to the new one
    note: Not by itself. But he’d have known that something’s wrong.
- key: monday-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Someone suggests: “Next time, we’ll compare twice.” Would that have helped?'
  reference_answer: Check *when* it happened, before you strengthen a check that was fine.
  difficulty: 4
  options:
  - text: No, they were made after the comparison
    correct: true
  - text: Yes, twice finds more than once does
    note: The same thing twice. At 1 pm, everything *did* match.
  - text: Yes, if somebody else does it
    note: Even a stranger can’t compare bookings that don’t exist yet.
- key: monday-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: You change your phone number. Bring the steps into order, so that no call gets lost.
  reference_answer: The list comes first. The one who isn’t on it is your Tomas.
  difficulty: 3
  items:
  - List who calls you
  - Get the new number
  - Forward the old to the new
  - Tell everybody on the list
  - Cancel the old one
- key: monday-transfer-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A shop moves across the street. There’s a sign on the old door. Yet on Monday, a pallet of milk stands
    in front of the old shop. What was forgotten?
  reference_answer: Customers have one way in, suppliers have another.
  difficulty: 2
  options:
  - text: The back way in, for deliveries
    correct: true
  - text: The sign should have been larger
    note: The driver never comes by the front door.
  - text: The milk should have come on Sunday
    note: Then it’d have stood there a day longer.
- key: monday-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the report won’t help the next time. Fix it.
  reference_answer: Nobody had told him. “Pay attention” isn’t a step in a plan.
  difficulty: 3
  lines:
  - 11 bookings went to the old one
  - 'Cause: Tomas didn’t pay attention'
  - The old one is read only now
  wrong: 1
  fix: 'Cause: the desk wasn’t in the plan'
  decoys:
  - 'Cause: patients shouldn’t call'
  - 'Cause: the copy was too fast'
  replies:
  - piece: 'Cause: patients shouldn’t call'
    note: They’ve been calling for 20 years.
  - piece: 'Cause: the copy was too fast'
    note: It was done before any of it happened.
---

## Three patients at the desk {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The weekend of the move. Everything was planned: catch, copy, compare, switch. At 2 pm on Saturday, you sent Dr. Osei a picture of the green check mark. Now it’s Monday, 8 am.

Say what’s going on, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: where-did-they-go -->

<!-- task: before-nine -->

### Case closed
The move hadn’t lost anything. **There was a second way in, and nobody had switched it.** All 11 patients were seen. Mrs. Kim got a coffee.

## What went wrong {#full-1}
<!-- locator: Full text -->

The plan followed the data: from the old database into the new one. It should have followed the *people* as well: who writes something in there, and by which way?

Here’s how the unit would have helped:

- **Piece by piece:** the switch belongs in front of *everything* that gets in. The web page had one. The desk’s program went straight to the database.
- **Live data:** keep the old one, but **read only** from the moment of the switch. Then a forgotten way in gives an error at once.
- **Explaining:** Tomas was told about Monday. He needed one sentence about Saturday.
- **Review:** one walk through “Saturday, 3 pm, somebody calls” would have taken five minutes.

And the old one was still there. That’s why this story ends with a coffee. If someone had deleted it on Sunday to tidy up, there’d have been 11 patients and no explanation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Online migrations at scale](https://stripe.com/en-gb/blog/online-migrations) also on finding every place that writes to the old table.
