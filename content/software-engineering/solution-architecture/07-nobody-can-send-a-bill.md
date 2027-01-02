---
slug: nobody-can-send-a-bill
title: Nobody can send a bill
objectives:
- Find out why a design that everyone approved can’t go live
- Point to the evidence, choose an action, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: who-was-missed
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - Mon  front desk approves the form
  - Tue  doctors approve the calendar
  - 'Wed  old program: nightly export'
  - 'Thu  new system: no export'
  solved:
  - Everybody asked said yes. So look for somebody who wasn’t asked.
  - Which line shows the data going somewhere that isn’t in the design?
  - 'Smaller case: a new front door, and the mail carrier has no key.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - Someone who lives off the bookings was never asked
    wrong:
    - t: Ines doesn’t like new things and is holding it up
      note: Perhaps. But without codes there really are no bills.
    - t: The doctors and the front desk approved a bad form
      note: For *their* work, the form is fine.
    reply: Two groups said yes. A third one found out on Friday.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line was there all along, and shows a reader nobody asked?
    isLog: true
    reply: Every night, the old program sent the bookings to billing.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'Monday: {{follow one booking to its bill}}'
    tiles:
    - t: go live, billing comes later
      note: Then there’s no money coming in for weeks.
    - t: ask Ines to approve the form
      note: She’d have to guess what’s missing. So would you.
    reply: One real visit, from the phone call to the paid bill. Then you see which fields she needs.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Ines had seen the form and said yes
    wrong:
    - t: Ines has worked at the clinic for 20 years
      note: That makes her useful. It doesn’t tell you whether she was asked.
    - t: The form has been praised by all the doctors
      note: They don’t send bills.
    reply: Then somebody did ask, and the fault lies elsewhere.
  prompt: 'Friday, 4 pm. The new booking system is finished. Then Ines, the billing manager, says: “With this, I
    can’t send a single bill. It can’t go live.” Look at the log.'
  reference_answer: The design was right for everybody in the room. One chair had been empty.
  difficulty: 4
- key: who-was-missed-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 8:00  office writes absences down
  - 9:00  copy goes to the kitchen
  - new   teachers see it at once
  - new   no more paper list
  solved:
  - Everybody asked said yes. So look for somebody who wasn’t asked.
  - Which line shows the data going somewhere that isn’t in the design?
  - 'Smaller case: a new front door, and the mail carrier has no key.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - The kitchen used to read the absence list
    wrong:
    - t: The children threw their lunches away
      note: These were never handed out.
    - t: The parents tapped the wrong button
      note: The teachers saw the right names.
    reply: Nobody had told you about the kitchen, as nobody had thought of it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows where the old list used to go?
    isLog: true
    reply: At 9 o’clock, a copy went to the kitchen.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'today: {{send the kitchen the count}}'
    tiles:
    - t: go back to paper for good
      note: Then you’d throw away what works.
    - t: tell parents to call the kitchen
      note: Now 40 families do the job of one line.
    reply: A stopgap by hand today. The proper link comes this week.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The kitchen’s count was right all along
    wrong:
    - t: The lunch tasted better than usual
      note: Then more would’ve been eaten, not less.
    - t: The teachers like the new system
      note: They got what they needed.
    reply: Then the leftovers would have another cause.
  prompt: A school gets a new system for absences. Parents tap “sick”, teachers see it at once. On the first day,
    40 warm lunches are left over. Look at the log.
  reference_answer: The old list had a reader who wasn’t on anybody’s list.
  difficulty: 4
  case_of: who-was-missed
- key: who-was-missed-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - old  stubs torn off and counted
  - old  sold out is written on a sign
  - new  the phone opens the gate
  - new  seats chosen at home
  solved:
  - Everybody asked said yes. So look for somebody who wasn’t asked.
  - Which line shows the data going somewhere that isn’t in the design?
  - 'Smaller case: a new front door, and the mail carrier has no key.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - The fire officer’s count was forgotten
    wrong:
    - t: The fire officer came on the wrong day
      note: Opening night is just when it counts.
    - t: The theater sold more seats than it has
      note: Nobody knows. That’s the trouble.
    reply: The stubs at the door had a second reader.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line did two jobs at once?
    isLog: true
    reply: The torn-off stubs got in the guests *and* gave the count.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'tonight: {{count at the doors by hand}}'
    tiles:
    - t: let the show go on, just once
      note: On the one night it burns, somebody asks for that number.
    - t: sell fewer tickets from tomorrow
      note: You still wouldn’t know who’s inside.
    reply: Two people with clickers will do for tonight.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The officer gets the count another way
    wrong:
    - t: The guests like the new tickets
      note: They do. He still can’t count them.
    - t: The theater has more seats than before
      note: Then he’d need the number even more.
    reply: Then the stubs wouldn’t have been missed.
  prompt: 'A theater sells its seats online now. At the opening night, the fire officer stops the show: “Nobody
    can tell me how many people are in here.” Look at the log.'
  reference_answer: When you take something away, ask what *else* it did.
  difficulty: 4
  case_of: who-was-missed
- key: asked-or-told
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Before the start:
    - Each visit needs its insurance number
    - Each visit needs a code for what was done
    Can wait:
    - The list could be sorted by name
    - Last year’s bills in the same colors
  replies:
  - piece: The list could be sorted by name
    note: It costs her a minute a day. Write it down, and go live.
  prompt: Ines explains her work. Which of her points has to be solved before the start, and which can wait?
  reference_answer: Without the first two, there’s no bill. The others are only less pleasant.
  difficulty: 2
- key: asked-or-told-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Before the start:
    - The number of lunches by 9 am
    - Who can’t eat nuts
    Can wait:
    - A picture of each child
    - A count for the whole year
  replies:
  - piece: Who can’t eat nuts
    note: Perhaps it came with the old list. Ask, don’t assume.
  prompt: The kitchen explains its work. Which point has to be solved before the start?
  reference_answer: One is about the money for 40 lunches, one about somebody’s life.
  difficulty: 2
  case_of: asked-or-told
- key: missed-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Why did nobody mention Ines?
  reference_answer: Quiet readers are the ones you miss.
  difficulty: 1
  text: She never complained, because the nightly {{export}} just worked. People tell you about what {{hurts}}.
    What runs {{quietly}} you have to find by following the data.
  decoys:
  - meeting
  - sells
  - loudly
- key: missed-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the four parts of a good diagnosis into order.
  reference_answer: The last one keeps you honest. Without it, you’re only telling a story.
  difficulty: 1
  items:
  - Say what you think went wrong
  - Show the line that backs it up
  - Choose the action
  - Say what would prove you wrong
- key: missed-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Would it have turned up Ines before Friday?
  reference_answer: More questions to the same people bring the same answers.
  difficulty: 2
  groups:
    'Yes':
    - Following one booking to its end
    - Listing what the old program sends out
    'No':
    - Asking the doctors again
    - Testing the form with Tomas
  replies:
  - piece: Listing what the old program sends out
    note: The nightly export is on that list, with her address in it.
- key: missed-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Dr. Osei: “We start on Monday regardless. Ines can type the codes in by hand for a while.” Whose decision
    is that?'
  reference_answer: Work out how many hours a day that is, and then let her choose.
  difficulty: 3
  options:
  - text: Hers, once she knows what it costs
    correct: true
  - text: Yours, as you’ve built the whole system
    note: You’ve built it. She has to live without bills.
  - text: Nobody’s, since it simply can’t be done
    note: It can. It’s 200 visits a day, typed twice.
- key: missed-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You look for other quiet readers. Where’s the best place to look?
  reference_answer: Every printout has somebody waiting for it, or had once.
  difficulty: 3
  options:
  - text: In what the old program prints, sends and saves
    correct: true
  - text: In the minutes of all the meetings about the new system
    note: The quiet ones weren’t there. That’s how they stayed quiet.
  - text: In the manual that the old program came with in 2009
    note: It says what it *could* do, not who uses it.
- key: missed-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Did they forget *a person*, or *a condition*?
  reference_answer: For the first, follow the day of each person. For the second, tell the scene on a bad day.
  difficulty: 3
  groups:
    A person:
    - The cleaner can’t get in with the new locks
    A condition:
    - The locks don’t open when it’s freezing
    - The app fails if the phone is offline
  replies:
  - piece: The app fails if the phone is offline
    note: Everybody was asked. Nobody asked about the basement.
- key: missed-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A town closes an old footbridge that “hardly anyone uses”. The next morning, a care home calls. What might
    the town have done?
  reference_answer: “Hardly anyone” often means “nobody I’ve asked”.
  difficulty: 3
  options:
  - text: Stand there for one day and count who crosses
    correct: true
  - text: Ask the car drivers what they think of it
    note: 'They don’t use it. They’d say: close it.'
  - text: Put up a much larger sign that it’s closing
    note: Then the care home would have called a week earlier. Better, but still late.
- key: missed-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report has one line that puts the blame in the wrong place. Fix it.
  reference_answer: Whoever brings the bad news is often the first to have looked.
  difficulty: 3
  lines:
  - Two groups approved the form
  - Ines blocked the project
  - The old export wasn’t in the design
  wrong: 1
  fix: Nobody had asked Ines
  decoys:
  - Ines should have called us sooner
  - The doctors approved too fast
  replies:
  - piece: Ines should have called us sooner
    note: About a project that she knew nothing of?
  - piece: The doctors approved too fast
    note: They approved what they could judge.
---

## Friday, 4 pm {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The system is ready. The front desk likes it, the doctors like it. Dr. Osei has ordered a cake. Then a woman whom you’ve never met comes down from the second floor, with a folder.

Say what’s going on, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: who-was-missed -->

<!-- task: asked-or-told -->

### Case closed
Ines wasn’t in the way. She was **the first one to follow a booking to its end**. The repair took a week. On paper, a few weeks earlier, it would have taken an hour.

## What went wrong {#full-1}
<!-- locator: Full text -->

You had a list of stakeholders. It had everybody on it whom somebody had *mentioned*. Ines works upstairs, never calls the front desk, and gets her file at night. To the others she’s invisible, as long as all goes well.

Here’s how the unit would have found her:

- **Needs:** “Take bookings” was written down. “Get paid for visits” wasn’t, since everyone took it for granted.
- **Decision owners:** follow one booking to its end, and ask at each stop who reads it.
- **Data duties:** you’d asked of each field whether it’s needed. But needed *by whom*? The insurance number looked superfluous at the front desk.
- **Decision records:** “We leave out the insurance number. Reason: the front desk doesn’t need it.” Had Ines read that line, she’d have called.

When you replace something old, list everything that leaves it: prints, files, emails, and the numbers that someone copies down by hand. Then find the reader of each one.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) on finding the people whom nobody mentions.
