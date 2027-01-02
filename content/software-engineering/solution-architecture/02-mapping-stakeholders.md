---
slug: mapping-stakeholders
title: Mapping stakeholders
objectives:
- Say for each choice who decides, who’s asked and who’s told
- Find the people whom nobody has put on the list
concepts:
- decision-owners
exercises:
- key: whose-call
  concept: decision-owners
  kind: check
  dimension: application
  format: link
  items:
  - How many hours of bookings we could lose
  - How backups are compressed
  - Which days the front desk opens
  - Dr. Osei, owner
  - You, the architect
  - Tomas, front desk lead
  links:
  - - How many hours of bookings we could lose
    - Dr. Osei, owner
  - - How backups are compressed
    - You, the architect
  - - Which days the front desk opens
    - Tomas, front desk lead
  replies:
  - piece: How many hours of bookings we could lose
    to: You, the architect
    note: You know what each hour costs to protect. But it’s the clinic that would have to call the patients.
  - piece: How backups are compressed
    to: Dr. Osei, owner
    note: She’d ask you what that means, and then say “whatever you think”.
  prompt: Draw a line from each choice to the one person who decides it.
  reference_answer: Who has to live with the result? That person decides. The others can be asked.
  difficulty: 2
- key: whose-call-2
  concept: decision-owners
  kind: check
  dimension: application
  format: link
  items:
  - How much one lock may cost
  - Which radio chip the lock uses
  - Who may open all rooms in an emergency
  - The hotel owner
  - The lock engineer
  - The fire safety officer
  links:
  - - How much one lock may cost
    - The hotel owner
  - - Which radio chip the lock uses
    - The lock engineer
  - - Who may open all rooms in an emergency
    - The fire safety officer
  replies:
  - piece: Who may open all rooms in an emergency
    to: The hotel owner
    note: The owner pays. But here the one who answers for people’s lives has the last word.
  prompt: A hotel gets new door locks. Draw a line from each choice to the one person who decides it.
  reference_answer: 'Money, technology, safety: three choices, three people.'
  difficulty: 2
  case_of: whose-call
- key: before-or-after
  concept: decision-owners
  kind: check
  dimension: application
  format: sort
  groups:
    Ask before:
    - 'Tomas: he makes the calls today'
    - 'Nurse Lena: she knows who can’t read texts'
    Tell after:
    - 'The cleaning firm: the phone rings less'
    - 'The landlord: a new sign at the door'
  replies:
  - piece: 'Nurse Lena: she knows who can’t read texts'
    note: She could stop you from a mistake. That’s only possible before.
  prompt: The clinic wants to send reminders by text, not by phone. Dr. Osei decides. What about the others?
  reference_answer: Ask those who know something that could change the choice. Tell those who only have to know.
  difficulty: 2
- key: before-or-after-2
  concept: decision-owners
  kind: check
  dimension: application
  format: sort
  groups:
    Ask before:
    - 'The bus company: its last bus leaves at 3'
    - 'The sports teacher: the gym is shared'
    Tell after:
    - 'The bakery next door: breaks shift a little'
    - The paper that prints school hours
  replies:
  - piece: 'The sports teacher: the gym is shared'
    note: A clash in the gym would undo the plan. Better to hear it now.
  prompt: A school moves the last lesson to 3 pm. The head decides. What about the others?
  reference_answer: The bus could make the plan impossible. The bakery adjusts.
  difficulty: 2
  case_of: before-or-after
- key: follow-the-data
  concept: decision-owners
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 08:10 Tomas types the booking
  - 11:30 Lena prints the day list
  - 12:00 X-ray reads tomorrow’s list
  - 16:00 Dr. Osei sees the patient
  solved:
  - Take one booking and follow it through the day. Who touches it, and who reads it?
  - Who in the log isn’t on the list yet?
  - 'Smaller case: a pizza order. Cook, driver, and the one who counts the cash at night.'
  parts:
  - kind: line
    ask: Tap the line with someone who isn’t on your list.
    right: 3
    miss: Who uses the booking there?
    isLog: true
    reply: The X-ray room reads it, and nobody had mentioned them.
  - kind: choice
    ask: Why did nobody tell you?
    right:
    - It works, so nobody thinks of it
    wrong:
    - t: They wanted to keep it a secret from you
      note: Possible, but there’s a much duller reason.
    - t: The X-ray room isn’t important enough
      note: On Monday morning it’d be the most important room.
    reply: People tell you about what hurts. What runs quietly you have to find yourself.
  - kind: choice
    ask: What’s the cheapest way to find such people?
    right:
    - Follow one real booking to its end
    wrong:
    - t: Ask the owner for the full list of staff
      note: You’d get 20 names, and not who reads what.
    - t: Wait for the first complaints after the start
      note: That’s the most expensive way.
    reply: One booking, one day, one notebook.
  prompt: 'You’ve talked to the doctors and the front desk. Then you follow one booking for a day. On your list:
    Tomas, Lena and Dr. Osei.'
  reference_answer: You found someone who’d have been left without a list on the first morning.
  difficulty: 3
- key: follow-the-data-2
  concept: decision-owners
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 09:00 clerk writes the order
  - 13:00 baker bakes the cake
  - 15:00 owner checks the price
  - 16:30 driver reads the address
  solved:
  - Take one booking and follow it through the day. Who touches it, and who reads it?
  - Who in the log isn’t on the list yet?
  - 'Smaller case: a pizza order. Cook, driver, and the one who counts the cash at night.'
  parts:
  - kind: line
    ask: Tap the line with someone who isn’t on your list.
    right: 4
    miss: Who needs the order there?
    isLog: true
    reply: The driver reads the address. If it’s missing, the cake goes nowhere.
  - kind: choice
    ask: What do you ask the driver?
    right:
    - “What do you need to read on it?”
    wrong:
    - t: “Do you like the system we’ve chosen?”
      note: Too late and too vague. The address is what counts.
    - t: “Could you do without the order sheet?”
      note: Then you’d have to know what’s on it first.
    reply: Perhaps the driver needs a phone number that nobody else ever looks at.
  prompt: 'A bakery wants a new order system. You follow one cake order. On your list: the shop clerk, the baker
    and the owner.'
  reference_answer: The order ends at a front door, not in the kitchen.
  difficulty: 3
  case_of: follow-the-data
- key: owners-recall-1
  concept: decision-owners
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Who gets which role? Finish the rule.
  reference_answer: Three roles for each choice. The roles change from choice to choice.
  difficulty: 1
  text: The one who has to {{live with}} the result decides. Ask those who {{know}} something that could change
    it. The others are {{told}} once it’s settled.
  decoys:
  - pay for
  - asked
  - ignored
- key: owners-recall-2
  concept: decision-owners
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: The clinic picks a cloud region. The law says that patient data must stay in the country. What’s whose
    part?
  reference_answer: The lawyer doesn’t pick the region. But the lawyer can rule some out.
  difficulty: 2
  groups:
    Decides:
    - 'You: you run the system'
    Asked before:
    - 'The lawyer: knows the law'
    Told after:
    - 'The front desk: nothing changes there'
  replies:
  - piece: 'The lawyer: knows the law'
    note: The lawyer says what’s allowed. Among the allowed ones, you choose.
- key: owners-recall-3
  concept: decision-owners
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the work on one choice into order.
  reference_answer: If you ask first and name the decider later, everybody thinks they’ve decided.
  difficulty: 2
  items:
  - Write the choice as a question
  - Name the one who decides
  - Ask those who know something
  - Get the decision
  - Tell those it touches
- key: owners-apply-1
  concept: decision-owners
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Two doctors want different things: one wants 10-minute slots, the other 15. Both look at you. What do
    you do?'
  reference_answer: It’s about how the clinic treats people. You can show what each one does to the day.
  difficulty: 2
  options:
  - text: Ask Dr. Osei, and bring numbers for both
    correct: true
  - text: Take 12 minutes, so that both get something
    note: Now nobody has what they need, and you’ve decided about medicine.
  - text: Take 10, since it was the first one to ask
    note: Being first doesn’t make it theirs to decide.
- key: owners-apply-2
  concept: decision-owners
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In the meeting, one man speaks most and is surest. He rents out the building. The question is whether
    patients may cancel online. What weight does his view get?
  reference_answer: Loud isn’t a role.
  difficulty: 2
  options:
  - text: He’s told; it isn’t his to decide
    correct: true
  - text: He decides, as he knows what he wants
    note: Lots of people know what they want for others.
  - text: He must be asked before every choice
    note: Does he know anything about cancelled visits?
- key: owners-distinguish-1
  concept: decision-owners
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An online shop. Can an engineer decide it alone, or not?
  reference_answer: The last one looks technical. But the customer reads it at the worst moment.
  difficulty: 3
  groups:
    Engineer alone:
    - Which library reads the date
    - How logs are named
    Not alone:
    - How long a customer may return things
    - What’s shown when the payment fails
  replies:
  - piece: What’s shown when the payment fails
    note: The engineer knows *when* it’s shown. What it says is a promise of the shop.
- key: owners-transfer-1
  concept: decision-owners
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A family plans a trip. Everybody has been asked, everybody has agreed, and grandma can’t get up the stairs
    of the hotel. What went wrong?
  reference_answer: Walk through the day with each person in it. Then the stairs turn up.
  difficulty: 3
  options:
  - text: Nobody followed the trip step by step
    correct: true
  - text: The family should have voted on the hotel
    note: They’d all have voted for the one with the stairs.
  - text: Grandma should have spoken up by herself
    note: About stairs that nobody had mentioned?
- key: owners-connect-1
  concept: decision-owners
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line in the plan will lead to trouble. Fix it.
  reference_answer: If everyone decides, in the end nobody has.
  difficulty: 3
  lines:
  - 'Choice: how long we keep old bookings'
  - Everyone on the team decides
  - The lawyer is asked before
  wrong: 1
  fix: Dr. Osei decides
  decoys:
  - The fastest one decides
  - The software decides
  replies:
  - piece: The fastest one decides
    note: Speed isn’t what this choice needs.
  - piece: The software decides
    note: Somebody typed the number into it.
---

## Whose yes? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: decision-owners -->
<!-- short -->

The clinic has an owner, two more doctors, a nurse, a front desk and a landlord with opinions. You can’t ask everyone everything.

<!-- figure: 1 -->

### Same people, other choice
<!-- figure: 2 -->

### Why not always the boss?
<!-- figure: 3 -->

<!-- task: whose-call -->

<!-- task: before-or-after -->

## Who’s missing? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: decision-owners -->
<!-- short -->

### “You’re the expert”
<!-- figure: 4 -->

<!-- task: follow-the-data -->

### Tell a friend
Don’t ask “who’s important?” Ask, **for this choice**: who lives with it, who knows something, who just needs to hear? Then follow one real case to its end and see who turns up.

Next puzzle: two designs can do exactly the same things. One of them makes the whole waiting room **wait on Monday**.

## A map on one page {#full-1}
<!-- locator: Full text -->

Write the choices down the side and the people across the top. Put one letter in each box: **D** for decides, **A** for asked before, **T** for told after.

Then check two things.

- **Each row has exactly one D.** Two mean a fight later. None means that it’ll be decided by accident.
- **Each column has something in it.** An empty one means that this person doesn’t need to come to your meetings. They’ll thank you.

Larger companies use a similar table with four letters, called RACI. The idea’s the same. For a clinic, three are enough.

## What you keep for yourself {#full-2}
<!-- locator: Full text -->

An architect doesn’t decide everything. But you do decide how the choices get made: which questions are asked, in which words, with which numbers beside them.

That’s a lot of power, so be fair with it. If you show Dr. Osei one plan for \$90 and one for \$900, she’ll take the first, and you’ll have chosen it. Show her what she gives up with each of them.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ATAM: Method for Architecture Evaluation](https://www.sei.cmu.edu/library/atam-method-for-architecture-evaluation/) a classic method in which stakeholders rank what matters.
- [Define user needs](https://www.gov.uk/guidance/define-user-needs) on who counts as a user.
