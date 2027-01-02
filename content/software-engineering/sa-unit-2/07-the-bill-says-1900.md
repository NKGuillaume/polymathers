---
slug: the-bill-says-1900
title: The bill says $1,900
objectives:
- Find the line on a bill that doesn’t fit, and what produces it
- Point to the evidence, choose an action, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: what-runs-at-night
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 09:00  X-rays sent to screens  1 GB
  - 18:00  new X-rays stored       2 GB
  - 02:00  copy sent outside     500 GB
  - 03:00  copy finished, no errors
  solved:
  - Put what was planned beside what came. Where’s the gap?
  - Which job moves that much, and when?
  - 'Smaller case: a water bill five times too high. Look at night, when nobody’s using any.'
  parts:
  - kind: choice
    ask: 'Your claim: where do the extra $1,400 come from?'
    right:
    - A job sends the same pictures out again each night
    wrong:
    - t: Patients are looking at their X-rays too often
      note: There were as many visits as planned. And the jump would be by day.
    - t: The provider has raised all of its prices
      note: Then the other lines would be dearer, too.
    reply: 500 GB each night, and most of it was sent the night before as well.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line moves far more than a day’s work?
    isLog: true
    reply: The second copy goes to another company, so it leaves the cloud each night.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'tonight: {{send only what’s new}}'
    tiles:
    - t: switch off all copies
      note: Then the first broken disk costs you more than $1,400.
    - t: move to a larger server
      note: The server isn’t the trouble.
    reply: About 2 GB instead of 500. The copy stays, the bill doesn’t.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The gap stays when the job is off for a night
    wrong:
    - t: The job was written by a very careful developer
      note: It was. That’s why it copies everything.
    - t: The bill looks the same again on the same day
      note: It takes a while to show up there.
    reply: Then something else is sending, and you go on looking.
  prompt: 'The first full month: planned \$500, billed \$1,900. Server, database and texts are as planned. “Data
    out” was planned at \$100, and it’s \$1,500. There were as many visits as expected. Look at the log.'
  reference_answer: Nobody made a mistake in the program. It did exactly what it was told to, 30 times.
  difficulty: 4
- key: what-runs-at-night-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - live   1 machine    used today
  - test  10 machines   used on the 4th
  - web    1 machine    used today
  solved:
  - Put what was planned beside what came. Where’s the gap?
  - Which job moves that much, and when?
  - 'Smaller case: a water bill five times too high. Look at night, when nobody’s using any.'
  parts:
  - kind: choice
    ask: 'Your claim: where do the extra $800 come from?'
    right:
    - Test machines that nobody switched off
    wrong:
    - t: More players than the studio had counted
      note: They’ve stayed the same.
    - t: The live machine has become much slower
      note: Slower machines don’t cost more.
    reply: The test was over in 3 days. They’ve been running for 30.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line is costly and hasn’t been used for weeks?
    isLog: true
    reply: Ten machines, last used on the 4th.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'today: {{ask, then switch them off}}'
    tiles:
    - t: delete all machines at once
      note: The live one, too?
    - t: wait for the next bill
      note: That’ll be another $800.
    reply: Ask whoever started it. Perhaps there are results on them that somebody needs.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Someone is using them under another name
    wrong:
    - t: They were started by the head of the studio
      note: Then ask the head. It doesn’t mean they’re in use.
    - t: The test on them went very well
      note: Good. And it’s over.
    reply: Then they aren’t forgotten, just badly labeled.
  prompt: 'A small game studio: planned \$300, billed \$1,100. The gap is in the line “servers”. The number of players
    has stayed the same. Look at the list of machines.'
  reference_answer: Put an end date on everything that you start for a test.
  difficulty: 4
  case_of: what-runs-at-night
- key: what-runs-at-night-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - saved   cat.jpg        → run
  - saved   small-cat.jpg  → run
  - saved   small-small-cat.jpg → run
  solved:
  - Put what was planned beside what came. Where’s the gap?
  - Which job moves that much, and when?
  - 'Smaller case: a water bill five times too high. Look at night, when nobody’s using any.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The function keeps calling itself
    wrong:
    - t: Readers are uploading far too many pictures
      note: One picture was uploaded.
    - t: The function needs more memory for its work
      note: It works fine. Far too often.
    reply: It saves a picture. That calls the function. It saves a picture.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line should never have happened?
    isLog: true
    reply: It’s made a small one of the small one.
  - kind: fix
    ask: 'Your action: what comes first?'
    text: 'now: {{stop the function}}'
    tiles:
    - t: give it a higher limit
      note: It’d use that up as well.
    - t: delete the first picture
      note: The circle doesn’t need it any more.
    reply: First stop it. Then save the small ones in a place that doesn’t call it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The calls go on with that trigger removed
    wrong:
    - t: The small pictures look very good
      note: They do, all 400,000.
    - t: The same function ran well in the test
      note: In the test, perhaps nobody looked at the count.
    reply: Then something else is calling it.
  prompt: 'A news site uses a function for thumbnails: “when a picture’s saved, make a small one and save that,
    too.” Planned \$20, billed \$900 in two days. Look at the log.'
  reference_answer: A program that reacts to what it does itself needs a way to stop.
  difficulty: 4
  case_of: what-runs-at-night
- key: now-or-later
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Tonight:
    - Change the job to copy only what’s new
    - Check that the copy still works
    This week:
    - Set an alarm at $20 a day
    - Ask the provider for some money back
  replies:
  - piece: Check that the copy still works
    note: A cheap copy that’s broken would be the dearest of all.
  prompt: You’ve found the nightly copy. What do you do tonight, and what this week?
  reference_answer: First stop the loss without losing the safety. Then see to it that you hear of it sooner.
  difficulty: 2
- key: now-or-later-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Now:
    - Close the main valve
    - Move the boxes off the floor
    This week:
    - Have the old pipes checked
    - Write to the insurance
  replies:
  - piece: Write to the insurance
    note: Soon. But take pictures before you mop up.
  prompt: A pipe has burst in the basement of a school. What do you do now, and what this week?
  reference_answer: Whatever gets worse by the minute comes first.
  difficulty: 2
  case_of: now-or-later
- key: night-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: The job sends 500 GB a night, at $0.10 per GB. What’s that for 30 nights, in dollars?
  reference_answer: 50 a night. That’s the line on the bill.
  difficulty: 1
  answer: 1500
  tolerance: 0
  unit: dollars
- key: night-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Where do you look on a bill that’s too high? Finish it.
  reference_answer: The gap tells you where. The time tells you who.
  difficulty: 1
  text: Put {{planned}} beside {{billed}}, line by line. In the line with the gap, ask which {{job}} makes that
    number, and {{when}} it runs.
  decoys:
  - cheap
  - color
  - sorry
- key: night-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: The line “data out” has jumped. Could it be the cause?
  reference_answer: Only what *leaves* counts there.
  difficulty: 2
  groups:
    Could be:
    - A nightly copy to another company
    - A video on the public page
    Could not:
    - A slow search in the database
    - More X-rays coming in
  replies:
  - piece: More X-rays coming in
    note: They come in. That’s another line, and often free.
- key: night-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: How could you have known about it on day 2, and not on day 30?
  reference_answer: \$50 on one line in one day, with \$100 planned for the month. That’s loud enough.
  difficulty: 3
  options:
  - text: An alarm on the cost of each day
    correct: true
  - text: A developer who checks each job by hand
    note: For how many weeks would anyone keep that up?
  - text: A cheaper provider for the data
    note: You’d have lost less, just as late.
- key: night-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Now the job sends only the new pictures: 2 GB a night at $0.10 per GB. What’s that for 30 nights, in
    dollars?'
  reference_answer: \$1,500 became \$6, and the clinic’s as safe as before.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: dollars
- key: night-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In March, the clinic has twice as many visits, and the bill goes from \$500 to \$700. Is that the same
    kind of problem?
  reference_answer: Here you talk about the budget. There, you look for a fault.
  difficulty: 3
  options:
  - text: No, this growth comes with more visits
    correct: true
  - text: Yes, the bill’s over budget again
    note: It is. But nothing’s broken. The budget is too small.
  - text: Yes, somebody has copied too much again
    note: Then visits wouldn’t have doubled along with it.
- key: night-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your phone plan’s used up after 5 days, and you’ve hardly touched the phone. Where do you look?
  reference_answer: Perhaps it sends *all* your photos to the cloud each night, and not just the new ones.
  difficulty: 3
  options:
  - text: At what uses data while you’re asleep
    correct: true
  - text: At how many minutes you’ve talked
    note: Calls don’t use up the data.
  - text: At whether a friend has the same plan
    note: That won’t tell you who’s using yours.
- key: night-transfer-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Bring the search into order.
  reference_answer: One change at a time, or you won’t know which one helped.
  difficulty: 3
  items:
  - Compare planned and billed, line by line
  - Find the job behind the line with the gap
  - Change that one job
  - See whether the next day is cheaper
- key: night-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report has one line that won’t help next time. Fix it.
  reference_answer: You can’t repair “careless”. You can set an alarm.
  difficulty: 3
  lines:
  - The copy sent everything, each night
  - 'Cause: somebody was careless'
  - Now it sends what’s new
  wrong: 1
  fix: 'Cause: no one looked at cost per day'
  decoys:
  - 'Cause: the cloud is too expensive'
  - 'Cause: backups are a bad idea'
  replies:
  - piece: 'Cause: the cloud is too expensive'
    note: At $6 a month?
  - piece: 'Cause: backups are a bad idea'
    note: Ask again when the first disk breaks.
---

## The email from the provider {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The first month with everything switched on. Patients book, texts go out, X-rays open. All’s well. Then there’s an email: **$1,900**. Dr. Osei had approved 500.

Say what’s going on, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: what-runs-at-night -->

<!-- task: now-or-later -->

### Case closed
The most careful job in the house was the most expensive one. **It wasn’t the use that cost so much. It was the repeating.** Now it sends 2 GB a night, and there’s an alarm.

## What went wrong {#full-1}
<!-- locator: Full text -->

The estimate said: “Backups: data out, $100.” Behind that stood an assumption that nobody had said out loud: that each picture would be sent *once*.

Here’s how the unit would have helped:

- **Estimating:** write the count beside each price. “500 GB × 1 night” would have raised the question: why only one?
- **Cost that grows:** each night the pile was larger than the night before. The line would have kept growing by itself.
- **Storage:** old X-rays hardly ever change. So it makes sense to copy each of them once.
- **Doors:** data that leaves the cloud is often charged, data that comes in often isn’t.

An alarm tells you that money’s going out. It usually doesn’t stop anything. So write down who gets it, and what that person may switch off at 2 am.

The prices are made up. That sending data out of a cloud usually costs money is not.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [S3 pricing](https://aws.amazon.com/s3/pricing/) look for “data transfer”.
- [Recursive loop detection](https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html) how a cloud notices functions that call themselves.
