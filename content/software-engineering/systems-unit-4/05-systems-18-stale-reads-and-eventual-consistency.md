---
slug: systems-18-stale-reads-and-eventual-consistency
title: Stale reads and eventual consistency
objectives:
- You save revision 9 but the refresh shows revision 8. Is the write definitely lost?
- Which test checks read-your-writes?
concepts:
- consistency-choices
exercises:
- key: trace
  concept: consistency-choices
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Save revision 12.
  items:
  - Save revision 12
  - Observe a follower at 11
  - Wait until it reaches 12
  reference_answer: Save revision 12 → Observe a follower at 11 → Wait until it reaches 12
  difficulty: 2
- key: measure
  concept: consistency-choices
  kind: check
  dimension: application
  format: numeric
  prompt: A copy has applied version 83. Your edit is version 90. How many sequential changes must it
    apply to include it?
  answer: 7
  tolerance: 0
  reference_answer: Versions 84 through 90 remain.
  difficulty: 2
- key: repair
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Convergence alone promises no fixed delay.
  difficulty: 2
  format: fix
  lines:
  - Assume eventual means visible in one second
  - Eventual consistency allows copies to differ temporarily
  - For read-your-writes, remember the saved version and wait for a copy at least that current or read
    from the current leader
  wrong: 0
  fix: Track the required revision explicitly
  decoys:
  - Sleep for a fixed delay without checking the revision
  replies:
  - piece: Sleep for a fixed delay without checking the revision
    note: Convergence alone promises no fixed delay. A fixed sleep can be longer than necessary or shorter
      than the lag. Check the revision itself.
- key: decision
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: Which test checks read-your-writes?
  reference_answer: The guarantee concerns this writer’s earlier change.
  difficulty: 2
  format: blanks
  text: My decision is {{Read immediately as the writer and inspect the revision}}.
  decoys:
  - Read an unrelated record tomorrow
  replies:
  - piece: Read an unrelated record tomorrow
    note: The guarantee concerns this writer’s earlier change.
- key: new-case
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: A change commits at second 8 and appears on a copy at second 14. Lag in seconds?
  reference_answer: Subtract the commit time from the visibility time.
  difficulty: 2
  format: numeric
  answer: 6
  tolerance: 0
- key: another-trace
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: You save revision 9 but the refresh shows revision 8. Is the write definitely lost?
  reference_answer: A follower may be behind the successful write.
  difficulty: 2
  format: choice
  options:
  - text: The write definitely vanished
    note: A follower may be behind the successful write.
  - text: A lagging read is possible
    correct: true
  case_of: trace
- key: another-measure
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: A reader needs revision 17 and sees revision 14. How many sequential versions behind is it?
  reference_answer: The missing versions are 15, 16 and 17.
  difficulty: 2
  format: numeric
  answer: 3
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: consistency-choices
  prompt: A reader requires revision 21 or later. Among copies at 19, 20, 21 and 23, how many qualify?
  answer: 2
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: 21 and 23 meet the requirement.
- key: another-decision
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: A copy has applied version 83. Your edit is version 90. How many sequential changes must it
    apply to include it?
  reference_answer: Versions 84 through 90 remain.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: consistency-choices
  kind: check
  dimension: application
  prompt: A write at revision 104 reaches one follower at second 7 and another at second 13. At what second
    can you route to either follower without checking which one?
  reference_answer: Both must have caught up to make an arbitrary choice safe.
  difficulty: 3
  format: numeric
  answer: 13
  tolerance: 0
  case_of: new-case
- key: count
  concept: consistency-choices
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A reader needs revision 17 and sees revision 14. How many sequential versions behind is it?
  reference_answer: The missing versions are 15, 16 and 17.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{3}}
- key: reason
  concept: consistency-choices
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Which test checks read-your-writes?
  reference_answer: The guarantee concerns this writer’s earlier change.
  difficulty: 3
  format: choice
  options:
  - text: Read an unrelated record tomorrow
    note: The guarantee concerns this writer’s earlier change.
  - text: Read immediately as the writer and inspect the revision
    correct: true
- key: elsewhere
  concept: consistency-choices
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A write at revision 104 reaches one follower at second 7 and another at second 13. At what second
    can you route to either follower without checking which one?
  reference_answer: Both must have caught up to make an arbitrary choice safe.
  difficulty: 3
  format: numeric
  answer: 13
  tolerance: 0
- key: first
  concept: consistency-choices
  kind: end_check
  stage: apply
  dimension: application
  prompt: You save revision 9 but the refresh shows revision 8. Is the write definitely lost?
  reference_answer: A follower may be behind the successful write.
  difficulty: 2
  format: choice
  options:
  - text: The write definitely vanished
    note: A follower may be behind the successful write.
  - text: A lagging read is possible
    correct: true
- key: sequence
  concept: consistency-choices
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Save revision 12
  - Observe a follower at 11
  - Wait until it reaches 12
  reference_answer: Save revision 12 → Observe a follower at 11 → Wait until it reaches 12
  difficulty: 2
  stage: apply
---

## Stale reads and eventual consistency {#prediction}
<!-- locator: Stale reads and eventual consistency -->
<!-- concept: consistency-choices -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: consistency-choices -->
<!-- short -->

Eventual consistency allows copies to differ temporarily. With updates stopped and propagation working they converge. For read-your-writes, remember the saved version and wait for a copy at least that current or read from the current leader.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: consistency-choices -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Track the required revision explicitly. Convergence alone promises no fixed delay.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Does seeing your own write prove you have seen everyone else’s latest write?

## Stale reads and eventual consistency {#read}
<!-- locator: Full text -->

**You save revision 9 but the refresh shows revision 8. Is the write definitely lost?** A follower may be behind the successful write.

Eventual consistency allows copies to differ temporarily. With updates stopped and propagation working they converge. For read-your-writes, remember the saved version and wait for a copy at least that current or read from the current leader.

1. Save revision 12
2. Observe a follower at 11
3. Wait until it reaches 12

**A copy has applied version 83. Your edit is version 90. How many sequential changes must it apply to include it?** Versions 84 through 90 remain.

Track the required revision explicitly. Convergence alone promises no fixed delay.

**Which test checks read-your-writes?** The guarantee concerns this writer’s earlier change.

### Compare the outcomes
Your save returned revision 12. A follower catches up at an unknown speed. When can it satisfy a read requiring at least 12?

1. Follower 10 → Behind by 2 → Wait or reroute
2. Follower 11 → Behind by 1 → Still behind
3. Follower 13 → Past 12 → Serve

**Watch for this mistake.** A fixed sleep can be longer than necessary or shorter than the lag. Check the revision itself.

**Think back.** Does seeing your own write prove you have seen everyone else’s latest write?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
