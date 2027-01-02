---
slug: disaster-recovery-rpo-and-rto
title: 'Disaster recovery: RPO and RTO'
objectives:
- Work out how much work is lost and how long it takes to be back
- Say who decides on both, and which disaster a copy doesn’t help against
concepts:
- recovery-goals
exercises:
- key: five-pm
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 02:00  backup finished
  - 08:00  clinic opens
  - 17:00  disk is dead
  - 18:00  restore started
  - 21:00  bookings work again
  solved:
  - 'Lost: from the last good copy to the failure.'
  - 'Away: from the failure to the moment when people can work again.'
  - 'Smaller case: you save your essay at 4. The computer dies at 4:30. What’s gone?'
  parts:
  - kind: number
    ask: For how many hours can nobody work with the system?
    right: 4
    slips:
    - t: 15
      note: That’s from the backup to the failure.
    - t: 1
      note: At 6 pm it’s only started.
    reply: From 5 pm to 9 pm. That’s the time to be back.
  - kind: number
    ask: How many bookings are gone for good?
    right: 180
    slips:
    - t: 300
      note: Nobody books at night. Count from 8 am.
    - t: 20
      note: That’s one hour.
    reply: 9 hours × 20. Everything since the night copy.
  - kind: choice
    ask: A copy every hour would cost $30 more a month. What does it change?
    right:
    - At most 20 bookings are lost, same 4 hours away
    wrong:
    - t: The system would be back after just one single hour
      note: Bringing it back takes just as long.
    - t: The disk would last much longer
      note: It doesn’t know about the copies.
    reply: More copies shorten the *loss*. They don’t shorten the *repair*.
  prompt: The disk with the bookings dies. Look at the log. About 20 bookings come in per hour, from 8 am to 6 pm.
  reference_answer: 'Two different questions: *how much is gone* and *how long are we away*. Each has its own cure.'
  difficulty: 2
- key: five-pm-2
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 10:00  backup finished
  - 14:00  system is dead
  - 15:00  instructions found
  - 17:00  editing works again
  solved:
  - 'Lost: from the last good copy to the failure.'
  - 'Away: from the failure to the moment when people can work again.'
  - 'Smaller case: you save your essay at 4. The computer dies at 4:30. What’s gone?'
  parts:
  - kind: number
    ask: For how many hours can nobody work with the system?
    right: 3
    slips:
    - t: 2
      note: The restore took 2. But it died before that.
    - t: 7
      note: That’s from the backup to the restore.
    reply: From 2 pm to 5 pm.
  - kind: number
    ask: How many articles are gone for good?
    right: 12
    slips:
    - t: 21
      note: Since 10 am, not since the restore ended.
    - t: 3
      note: That’s one hour.
    reply: 4 hours × 3.
  - kind: choice
    ask: The print deadline is at 6 pm. What would have helped most?
    right:
    - Practicing the restore, so it starts at once
    wrong:
    - t: A copy each minute instead of once a day
      note: Twelve articles less to write. And still nothing until 5.
    - t: A second backup, kept in another town
      note: Good against fire. It wouldn’t have been faster.
    reply: They lost an hour looking for the instructions.
  prompt: A newspaper’s editing system dies. Look at the log. Since 10 am, the editors have written about 3 articles
    an hour.
  reference_answer: With a deadline, the time away matters most. At the clinic, perhaps the lost bookings do.
  difficulty: 2
  case_of: five-pm
- key: whose-decision
  concept: recovery-goals
  kind: check
  dimension: application
  format: sort
  groups:
    Dr. Osei:
    - How many hours of bookings they could stand to lose
    - How long the clinic could work on paper
    You:
    - How the backup is compressed
    - Which region hosts the second copy
  replies:
  - piece: Which region hosts the second copy
    note: Almost always yours. Unless the law says where health data has to stay. Ask about that first.
  prompt: Who decides? The clinic’s owner, or you?
  reference_answer: What the clinic can bear, only the clinic knows. How it’s done is your job.
  difficulty: 2
- key: whose-decision-2
  concept: recovery-goals
  kind: check
  dimension: application
  format: sort
  groups:
    The director:
    - How many scenes could be shot again
    - Whether the shoot may stop for a day
    The camera team:
    - How often the cards are copied
    - In which cases the disks travel
  replies:
  - piece: How often the cards are copied
    note: They work that out from “at most one scene”. But the “at most one” doesn’t come from them.
  prompt: A film crew shoots in the desert. Who decides? The director, or the camera team?
  reference_answer: One knows what a lost scene costs. The others know how not to lose one.
  difficulty: 2
  case_of: whose-decision
- key: which-copy
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  solved:
  - What happens to the copy when this happens to the original?
  - Is there a version from *before* the trouble?
  - 'Smaller case: a mirror shows you everything. Your spot, too.'
  parts:
  - kind: choice
    ask: What’s in the mirror at 11:01?
    right:
    - Nothing, as it has deleted them as well
    wrong:
    - t: All the bookings, as it’s a second copy
      note: It repeats *every* change. That one, too.
    - t: All the bookings up to yesterday evening
      note: That’s in the backup.
    reply: It did its job perfectly, in one second.
  - kind: choice
    ask: What helps now?
    right:
    - The backup from last night
    wrong:
    - t: Switching over to the mirror
      note: You’d be switching to an empty one.
    - t: Starting the database again
      note: It’s running fine. It’s just empty.
    reply: It’s old. That’s just what saves you.
  - kind: choice
    ask: What’s the mirror for, then?
    right:
    - If the first database dies, it takes over at once
    wrong:
    - t: For nothing, so you can save the money
      note: When the disk dies, you’re back in seconds.
    - t: For looking up how it all was the day before
      note: It only knows now.
    reply: One for broken machines, one for mistakes. You need both.
  prompt: The clinic has a mirror, a second database that repeats each change within a second, and a backup every
    night. At 11 am, somebody deletes all the bookings by mistake.
  reference_answer: A mirror protects you from *failures*. Only an older version protects you from *mistakes*.
  difficulty: 3
- key: which-copy-2
  concept: recovery-goals
  kind: check
  dimension: application
  format: steps
  solved:
  - What happens to the copy when this happens to the original?
  - Is there a version from *before* the trouble?
  - 'Smaller case: a mirror shows you everything. Your spot, too.'
  parts:
  - kind: choice
    ask: What’s in the cloud folder a minute later?
    right:
    - The scrambled photos, nicely up to date
    wrong:
    - t: The good photos, since the cloud is safe
      note: It repeats what happens on your laptop.
    - t: Nothing at all, since the virus deletes
      note: It doesn’t delete. It scrambles.
    reply: To the folder, that was a change like any other.
  - kind: choice
    ask: What helps now?
    right:
    - The disk in the drawer
    wrong:
    - t: A new laptop
      note: It’d fetch the scrambled ones from the cloud.
    - t: A faster connection
      note: Then it’s scrambled sooner.
    reply: It wasn’t plugged in. The virus couldn’t get at it.
  - kind: choice
    ask: What do you lose?
    right:
    - At most a month of photos
    wrong:
    - t: Nothing, as it’s all on the disk
      note: What was taken since the last copy isn’t on there.
    - t: All the photos there ever were
      note: Only the ones since the last copy.
    reply: 'If that’s too much, copy each week. That’s your decision, and it has a name: RPO.'
  prompt: You keep your photos on your laptop. The cloud folder repeats every change at once. Once a month, you
    copy everything onto a disk in the drawer. A virus scrambles all the photos.
  reference_answer: One copy that’s *not* connected beats three that are.
  difficulty: 3
  case_of: which-copy
- key: recovery-recall-1
  concept: recovery-goals
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two terms, two questions. Finish it.
  reference_answer: RPO looks back from the failure. RTO looks ahead.
  difficulty: 1
  text: 'RPO: how much {{work}} may be lost at most? It depends on how often you {{copy}}. RTO: how {{long}} may
    it take to be back? It depends on how well you’ve {{practiced}}.'
  decoys:
  - pay
  - cheap
  - guess
- key: recovery-recall-2
  concept: recovery-goals
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At most 30 minutes of work may be lost. How many backups does it take per day, at least?
  reference_answer: 24 hours × 2.
  difficulty: 2
  answer: 48
  tolerance: 0
  unit: backups
- key: recovery-recall-3
  concept: recovery-goals
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which one does it shorten?
  reference_answer: One’s about the last copy, the other’s about the way back.
  difficulty: 2
  groups:
    What’s lost (RPO):
    - A copy every 15 minutes
    Time away (RTO):
    - Practicing the restore twice a year
    - A second server that’s ready to go
  replies:
  - piece: A second server that’s ready to go
    note: You save the time for setting one up.
- key: recovery-apply-1
  concept: recovery-goals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “We’ve been making a backup each night for three years.” When was one of them last brought back? Never.
    What’s the RTO?
  reference_answer: Perhaps the files are empty. Try it on a quiet Tuesday, with a stopwatch.
  difficulty: 3
  options:
  - text: Nobody knows until someone’s tried it
    correct: true
  - text: Zero, as the backup is always there
    note: It’s there. And is it complete? Can it be read?
  - text: One night, as it’s made each night
    note: That’s how old it is, not how long the way back takes.
- key: recovery-apply-2
  concept: recovery-goals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Dr. Osei: “Nothing may ever get lost, and we have to be back at once!” What’s your best next sentence?'
  reference_answer: 'Nightly, hourly, constantly: three prices. Once she sees them, an hour often turns out to be
    fine.'
  difficulty: 3
  options:
  - text: “That’s possible. Shall I show you three prices?”
    correct: true
  - text: “That can’t be done, by anyone in the world”
    note: Almost everything can be done. The question is for how much.
  - text: “All right, then I’ll build it that way”
    note: And the bill comes as a surprise.
- key: recovery-distinguish-1
  concept: recovery-goals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which one helps?
  reference_answer: Is the *machine* broken, or the *content*?
  difficulty: 3
  groups:
    The mirror:
    - The server room is under water
    - The disk is dead
    Last night’s backup:
    - A program has mixed up all the times since 9
    - Someone deleted March
  replies:
  - piece: A program has mixed up all the times since 9
    note: The mirror has mixed them up, too. To the second.
- key: recovery-transfer-1
  concept: recovery-goals
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You lose your house key. A neighbor has a spare. Which question from this lesson would you ask *today*?
  reference_answer: An untested spare is a hope on a hook.
  difficulty: 3
  options:
  - text: Does the spare really open the door?
    correct: true
  - text: Who made the spare for us back then?
    note: Nice to know. And if it jams?
  - text: How many keys does the neighbor have?
    note: Yours is enough.
- key: recovery-connect-1
  concept: recovery-goals
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the plan only looks like safety. Fix it.
  reference_answer: A plan that’s been tried has a date and a number.
  difficulty: 3
  lines:
  - Mirror, in case a machine dies
  - Backup each hour
  - 'Restore: see instructions'
  wrong: 2
  fix: 'Restore: practiced in March, 2 h'
  decoys:
  - 'Restore: we have got good people'
  - 'Restore: the backup is encrypted'
  replies:
  - piece: 'Restore: we have got good people'
    note: On vacation, on the day.
  - piece: 'Restore: the backup is encrypted'
    note: Good. And who has the key?
---

## 11 am, one wrong click {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: recovery-goals -->
<!-- short -->

The provider takes care of its minutes. But some days don’t end after 43 minutes: the disk’s dead, the basement’s under water, or somebody was in the wrong window.

<!-- figure: 1 -->

### How often do you copy?
<!-- figure: 2 -->

### Two questions
<!-- figure: 3 -->

<!-- task: five-pm -->

<!-- task: whose-decision -->

## The mirror and the old copy {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: recovery-goals -->
<!-- short -->

### Three databases at 11:01
<!-- figure: 4 -->

<!-- task: which-copy -->

### Tell a friend
**How much may be lost? How long may we be away?** The client chooses, you work out the prices. And a backup that nobody has ever brought back is only a hope.

Next puzzle: you’ve got the design, the prices and the plan. Tomorrow, you’ll present it to Dr. Osei. **You have 40 slides, and she has ten minutes.**

## Four levels, four prices {#full-1}
<!-- locator: Full text -->

Amazon’s guide describes four ways to prepare, from cheap to expensive:

1. **Backup and restore:** only the copies are there. If something happens, you set everything up again. Hours.
2. **Pilot light:** the data is always up to date over there, the machines are off. Tens of minutes.
3. **Warm standby:** a small version of everything is running already, and has to be scaled up. Minutes.
4. **Active in several places:** everything runs at least twice, all the time. Almost no break, and you pay for it every day.

The same guide warns about the trap in this lesson: copying data constantly doesn’t protect you from data that’s been damaged or destroyed, unless you can also go back to an earlier point in time.

Not everything needs the same level. At the clinic, the bookings could be on level 2 and the old X-rays on level 1.

## How to practice {#full-2}
<!-- locator: Full text -->

Once or twice a year, on a quiet day:

1. Somebody who *didn’t* write the instructions takes them and a stopwatch.
2. They bring the latest backup back, onto a fresh machine, never onto the real one.
3. They check it: is the last booking there? Do the numbers match? Can you log in?
4. They write down how long it took and where they got stuck.

The first time, it almost always gets stuck. A password’s missing. The instructions talk about a server that hasn’t existed for a year. The one person who knows is on a plane. That’s exactly why you do it on a Tuesday, and not when it’s burning.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Planning for recovery](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel_planning_for_recovery_disaster_recovery.html) the four levels, and the warning.
- [Disaster recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html) RPO and RTO in Amazon’s words.
