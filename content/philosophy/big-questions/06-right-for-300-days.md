---
slug: right-for-300-days
title: Right for 300 days
objectives:
- Say what a long run of right answers hides
- Point to the evidence, choose a check, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: day-three-hundred-one
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'days 1-300  Juno and door: 6 pm'
  - source      web page “Hours”
  - Jan 1       door 4 pm, page 6 pm
  - day 301     Juno says 6 pm
  solved:
  - First say what went wrong, in one sentence.
  - Then look for the line that would be different if you were mistaken.
  - 'Smaller case: a clock is right all week and wrong on Monday. Which line says “clocks changed on Sunday”?'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Juno’s source stopped following the real hours
    wrong:
    - t: It was bad luck, and it won’t happen again tomorrow
      note: Tomorrow the same old page will be there.
    - t: Juno isn’t clever enough to understand opening hours
      note: It read the page correctly. Look at the page.
    reply: Nobody noticed, because the two agreed until the hours changed.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 4 show when it was right and when it wasn’t. Which line shows what changed in between?
    isLog: true
    reply: The door changed, the page didn’t.
  - kind: fix
    ask: 'Your action: what should be checked from now on?'
    text: 'every morning: {{compare page and door}}'
    tiles:
    - t: count the right answers
      note: That number was perfect on day 300.
    - t: ask Juno if it is sure
      note: It’ll look at the same old page.
    reply: That checks the link, not the record.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The page had the new hours, and Juno still said 6
    wrong:
    - t: Juno was right on day 302 as well as on day 300
      note: The hours might have changed back. That says nothing about the cause.
    - t: The forty people were annoyed
      note: They would be, whatever the cause.
    reply: Then the page isn’t the trouble, and you’d have to look inside Juno.
  prompt: 'For 300 days, every opening time Juno gave was right, so the team stopped checking. On day 301, forty
    people stand in front of a locked door. Someone says: “Just bad luck.”'
  reference_answer: 300 right answers showed that page and door agreed. They didn’t show that they always would.
  difficulty: 4
- key: day-three-hundred-one-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - day 12     display 5.0
  - day 90     door open 2 h, 5.0
  - day 200    display 5.0
  - day 301    5.0, vaccines warm
  solved:
  - First say what went wrong, in one sentence.
  - Then look for the line that would be different if you were mistaken.
  - 'Smaller case: a clock is right all week and wrong on Monday. Which line says “clocks changed on Sunday”?'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The display got stuck long ago
    wrong:
    - t: The fridge broke last night, out of the blue
      note: Look at the day the door stood open.
    - t: Somebody swapped the vaccines for warm ones
      note: Nothing in the log points to that.
    reply: It would have said 5 whatever happened.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: A working display reacts. On which line should it have moved?
    isLog: true
    reply: An open door for two hours, and still 5.0.
  - kind: fix
    ask: 'Your action: what should be checked from now on?'
    text: 'every week: {{use a second thermometer}}'
    tiles:
    - t: write down the display
      note: A stuck number is easy to write down.
    - t: clean the display
      note: It’s readable. It just doesn’t move.
    reply: Now two readings have to agree.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The old display moves when the door opens
    wrong:
    - t: The fridge is ten years old and was never repaired
      note: That would fit both stories.
    - t: The display says 5.0 tomorrow as well
      note: That’s what a stuck one does.
    reply: Then it follows the real temperature, and the fridge did break overnight.
  prompt: 'A clinic keeps vaccines in a fridge. For 300 days the display has said 5 degrees, so nobody opens it
    any more. On day 301, the vaccines are warm. Someone says: “The fridge broke overnight.”'
  reference_answer: A reading that never moves isn’t a good sign. It may have lost touch.
  difficulty: 4
  case_of: day-three-hundred-one
- key: day-three-hundred-one-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 300 days   no miss known
  - known      = found by program
  - day 301    customer finds 20
  - oldest     from day 40
  solved:
  - First say what went wrong, in one sentence.
  - Then look for the line that would be different if you were mistaken.
  - 'Smaller case: a clock is right all week and wrong on Monday. Which line says “clocks changed on Sunday”?'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Missed cases were never counted
    wrong:
    - t: It really did catch every fraud until day 301
      note: Who would have told the bank about the ones it missed?
    - t: The customer made the payments and forgot
      note: Twenty of them, from another country?
    reply: “Every case we heard of” isn’t “every case”.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says where the 300 perfect days come from?
    isLog: true
    reply: The program graded itself.
  - kind: fix
    ask: 'Your action: what should be checked from now on?'
    text: 'each month: {{check unflagged payments}}'
    tiles:
    - t: check flagged payments again
      note: The misses aren’t among them.
    - t: praise the program
      note: Kind, but it finds nothing.
    reply: That’s where the misses hide.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A sample of unflagged payments is clean
    wrong:
    - t: The program flags more payments next month
      note: It can flag more and still miss many.
    - t: The customer gets the money back
      note: Fair, and no help with the question.
    reply: Then the program really did catch nearly everything.
  prompt: 'A bank’s program flags fraud. For 300 days it caught every case the bank heard of, so the night shift
    was cut. On day 301, a customer finds 20 strange payments. Someone says: “One miss in 300 days is fine.”'
  reference_answer: A record is only as good as the way it would have shown a failure.
  difficulty: 4
  case_of: day-three-hundred-one
- key: what-the-record-shows
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    They support it:
    - The source matched the door on those days
    - Juno reads that page without mistakes
    They don’t:
    - The page will be updated next time
    - Juno will notice when the page is wrong
  replies:
  - piece: Juno will notice when the page is wrong
    note: The page had never been wrong before. So this was never tested.
  prompt: 300 right answers in a row. What do they support, and what don’t they?
  reference_answer: The record is about the days it covers.
  difficulty: 2
- key: what-the-record-shows-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    It supports it:
    - They drive well on dry roads
    - They know the daily route
    It doesn’t:
    - They can handle ice
    - They’ll stay calm in snow
  replies:
  - piece: They can handle ice
    note: There was none in those 300 days.
  prompt: A new driver had no accident in 300 days, all of them in summer. What does that support?
  reference_answer: Ask which situations never came up.
  difficulty: 2
  case_of: what-the-record-shows
- key: record-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'Somebody says: “It was always right, so we can stop checking.” Finish your answer.'
  reference_answer: Check the cause, not the count.
  difficulty: 1
  text: The record covers the days {{it was tested}}. Ask what {{keeps it right}}, and check that this is {{still
    there}}.
  decoys:
  - we like it
  - made it famous
  - long ago
- key: record-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the work on an incident in order.
  reference_answer: Claim, evidence, action, and a way out if you’re mistaken.
  difficulty: 1
  items:
  - Say what you think went wrong
  - Point to the line that shows it
  - Choose a fix for the cause
  - Name what would prove you wrong
- key: record-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Would this check notice when the source goes stale?
  reference_answer: A check has to touch the real thing.
  difficulty: 2
  groups:
    'Yes':
    - Compare the page with the door
    - Call the front desk once a week
    'No':
    - Ask Juno how sure it is
    - Count how often it was right last year
  replies:
  - piece: Ask Juno how sure it is
    note: It’s sure of what it read.
- key: record-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A smoke alarm has been silent for five years. What does the silence tell you?
  reference_answer: Silence fits both. The test button tells them apart.
  difficulty: 2
  options:
  - text: Too little, until you press “test”
    correct: true
  - text: That it works, or it would have made a noise
    note: A dead battery is silent, too.
  - text: That it’s broken, since it has never rung
    note: With no fire, a good one is silent as well.
- key: record-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Juno’s team wants one check a day. Which one is worth most?
  reference_answer: Where things change, the old reason may be gone.
  difficulty: 2
  options:
  - text: The answer that changed most recently
    correct: true
  - text: The answer that has been right the longest
    note: That’s the one you know best.
  - text: A random answer that nobody ever asks for
    note: Errors there hurt hardly anybody.
- key: record-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two kinds of failure. Which is which?
  reference_answer: A broken link once worked, so old answers may be fine. Without any link, all of them were luck.
  difficulty: 3
  groups:
    The link broke:
    - The page was no longer updated
    - The sensor’s cable fell off
    It never had a link:
    - The number was made up from the start
    - The sensor was never connected
  replies:
  - piece: The number was made up from the start
    note: Then even the right ones were luck.
- key: record-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A student has passed every test by learning last year’s answers. This year the teacher writes new ones.
    What should you expect, and why?
  reference_answer: Know the cause, and you know when it ends.
  difficulty: 3
  options:
  - text: Trouble, because the trick needs old tests
    correct: true
  - text: Another pass, because the record is perfect
    note: The record is about tests that came back.
  - text: Nobody can say anything about it at all
    note: You know what made it work, and that it’s gone.
- key: record-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report on day 301 has one line that doesn’t follow. Fix it.
  reference_answer: Don’t swing from blind trust to none. Say what the trust rests on.
  difficulty: 3
  lines:
  - Juno was right on 300 days
  - On day 301 the page was out of date
  - So Juno can never be trusted again
  - We now compare page and door daily
  wrong: 2
  fix: So its answers are as good as its page
  decoys:
  - So day 301 was only bad luck
  - So the 300 days were all luck
  replies:
  - piece: So day 301 was only bad luck
    note: The page explains it.
  - piece: So the 300 days were all luck
    note: On those days the page matched the door.
---

## Forty people, one locked door {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Nobody touched Juno, and nobody made a mistake that morning. Still, forty people stand in the cold.

Say what happened, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: day-three-hundred-one -->

<!-- task: what-the-record-shows -->

### Case closed
Somebody looked at the record for 300 days. Nobody looked at the page. Trust in a tool should rest on what **keeps** it right.

## What went wrong {#full-1}
<!-- locator: Full text -->

Juno reads the opening hours from a web page. For 300 days the page and the door said the same, so Juno was right. The team took its record as proof and stopped looking.

On January 1, the door changed to 4 pm. The page didn’t. Juno went on reading it without a single mistake, and sent forty people to a locked door.

All five ideas of the unit are in here. On day 301, Juno’s answer had lost its **link** to the fact. “It *could* be wrong” had been true all along, and helped nobody. What was missing was a **reason** to doubt, and the changed page was one. The record supported the next day only if the next day was **like** the others. And how often to check isn’t in the numbers: it depends on **how bad** it is when forty people stand in the cold.

The fix doesn’t count right answers. It compares the page with the door each morning.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Computing and Moral Responsibility](https://plato.stanford.edu/entries/computing-responsibility/) describes real cases in which people relied too much on a system that had worked before.
