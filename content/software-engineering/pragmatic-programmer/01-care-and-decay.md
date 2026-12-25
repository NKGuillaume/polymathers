---
slug: care-and-decay
title: Care and decay
objectives:
- Report a problem with options and not with excuses
- Explain how small neglect turns into large decay
concepts:
- owning-your-work
- software-entropy
exercises:
- key: owning-your-work-recall-1
  concept: owning-your-work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you bring along when you report a problem?
  options:
  - text: Options for what to do next
    correct: true
  - text: A list of the people who caused it
    note: That looks for blame and does not move anything forward.
  - text: Nothing until you have solved it
    note: Then others learn of it too late to help or to plan.
  reference_answer: Say it early, and say what could be done.
  difficulty: 1
- key: owning-your-work-recall-2
  concept: owning-your-work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A supplier's fault delays your work. What is still your responsibility?
  options:
  - text: Having a plan for that risk
    correct: true
  - text: Nothing, since it was their fault
    note: The fault is theirs, but the promise was yours.
  - text: The mistake that the supplier made
    note: You did not make it. You answer for how you prepared for it.
  reference_answer: You own the result, so you also own the risks you could have foreseen.
  difficulty: 1
- key: owning-your-work-apply-1
  concept: owning-your-work
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: On Monday you see that Friday's release will be late. What is the best message, and when?
  options:
  - text: 'Today: "It will be late. We can drop the export or ship on Tuesday."'
    correct: true
  - text: 'Friday: "It is late, because the tests took longer than expected."'
    note: Five days in which others could have planned are lost.
  - text: 'Today: "It might be late. I will work every night and we will see."'
    note: This hides the choice from the people who should make it.
  reference_answer: Early, honest, and with a choice.
  difficulty: 2
- key: software-entropy-recall-1
  concept: software-entropy
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "broken window" mean in a code base?
  options:
  - text: A flaw that people have stopped caring about
    correct: true
  - text: A bug that makes the program crash
    note: Many of them crash nothing. A long-ignored warning is one.
  - text: A part that shows the user interface
    note: The word is a picture for neglect, not for screens.
  reference_answer: 'What matters is the message that it sends: nobody cares here.'
  difficulty: 1
- key: software-entropy-recall-2
  concept: software-entropy
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You find a flaw, and there is no time to repair it. What should you do?
  options:
  - text: Contain it and make it visible
    correct: true
  - text: Leave it, as others have done
    note: That is how one flaw becomes ten.
  - text: Stop all other work until it is fixed
    note: Not every flaw is worth that. Mark it, and plan it.
  reference_answer: A clear note shows that someone is looking after the code.
  difficulty: 1
- key: software-entropy-apply-1
  concept: software-entropy
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A test has failed at random for weeks, and the team just runs it again. What is the real danger?
  options:
  - text: People learn to ignore failing tests
    correct: true
  - text: The computer wears out from extra runs
    note: Running a test again costs very little.
  - text: The test will soon delete some data
    note: Nothing suggests that. The harm is in the habit.
  reference_answer: On the day when a failure is real, nobody will look.
  difficulty: 2
- key: software-entropy-connect-1
  concept: software-entropy
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A new colleague says: "The module was a mess already, so I added my hack." Which reply joins both ideas
    of this lesson?'
  options:
  - text: '"The old mess is not your fault, but your change is yours."'
    correct: true
  - text: '"Then find out who made the mess, and tell them."'
    note: This looks for blame, and leaves two problems in place.
  - text: '"Fine, one more hack makes no difference there."'
    note: This is just how decay goes on.
  reference_answer: You own what you add, and you do not use old neglect as a licence for more.
  difficulty: 3
- key: owning-your-work-do-1
  concept: owning-your-work
  kind: check
  dimension: application
  format: sort
  prompt: A demo is in two hours, and the server is down. Is it an excuse or an option?
  groups:
    Excuse:
    - The server was old anyway
    - Nobody told me to check it
    Option:
    - We can show the recorded version
    - We can move the demo to 4 pm
  reference_answer: Excuses explain the past. Options help people decide what happens next.
  difficulty: 2
- key: owning-your-work-do-2
  concept: owning-your-work
  kind: check
  dimension: application
  format: order
  prompt: You notice that you will miss a deadline. Put good steps in order.
  items:
  - Work out what can still be done in time
  - Tell the people who depend on it, today
  - Offer them two or three options
  - Do what was agreed
  - Afterwards, ask how to see it coming earlier
  reference_answer: Know your options first, then speak up early.
  difficulty: 2
- key: owning-your-work-solve-3
  concept: owning-your-work
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the weakest line in this message and replace it.
  lines:
  - The import failed last night, and 200 orders are missing.
  - It is not our fault, the file came in late.
  - Until then, the totals in the report are too low.
  - I will write to you again at noon.
  wrong: 1
  fix: We can load them again by noon, or by hand now if it is urgent.
  decoys:
  - It should work again some time soon.
  - Please do not look at the report today.
  reference_answer: The facts are there. What was missing was a way forward.
  difficulty: 2
- key: software-entropy-do-1
  concept: software-entropy
  kind: check
  dimension: application
  format: order
  prompt: Put the slide into decay in order.
  items:
  - One failing test is left as it is
  - People get used to a red test run
  - A real failure is overlooked
  - Nobody trusts the tests any more
  reference_answer: It never starts with the last step.
  difficulty: 2
- key: software-entropy-do-2
  concept: software-entropy
  kind: check
  dimension: application
  format: sort
  prompt: What does each action do to a code base?
  groups:
    Slows decay:
    - Repairing a small flaw in passing
    - Marking a known problem clearly
    Speeds decay:
    - Copying a hack since one more won't matter
    - Ignoring a warning for months
  reference_answer: Marking a problem does not repair it, but it shows that somebody cares.
  difficulty: 2
- key: software-entropy-solve-3
  concept: software-entropy
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the advice.
  text: If you cannot repair a flaw now, {{contain}} it and make it {{visible}}. An old mess is no {{licence}} for
    a new one.
  decoys:
  - copy
  - permanent
  - cure
  reference_answer: A clear note or a ticket keeps the flaw from becoming normal.
  difficulty: 2
- key: owning-your-work-distinguish-1
  concept: owning-your-work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You deleted a folder your team needs. What does each reply do?
  groups:
    Owns the result:
    - I can restore Monday's copy by 3 pm
    - That copy lacks two files. Shall I redo them?
    Only takes blame:
    - I am so sorry, I am useless at this
    - It is all my fault, please forgive me
    Passes it on:
    - The sync tool should have warned me
    - Nobody said that folder mattered
  replies:
  - piece: I can restore Monday's copy by 3 pm
    note: A way forward, with a time.
  - piece: That copy lacks two files. Shall I redo them?
    note: It says what is lost and offers the next step.
  - piece: I am so sorry, I am useless at this
    note: It sounds responsible, but the folder is still gone.
  - piece: It is all my fault, please forgive me
    note: Accepting fault is a start. It offers nothing to do.
  - piece: The sync tool should have warned me
    note: The fault is moved to a tool.
  - piece: Nobody said that folder mattered
    note: The fault is moved to other people.
  reference_answer: Owning a result means working on it. Saying sorry, or finding a culprit, does not restore anything.
  difficulty: 3
- key: owning-your-work-transfer-1
  concept: owning-your-work
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You agreed to print the posters for Saturday's club fair. On Wednesday the print shop's machine breaks.
    What do you send?
  options:
  - text: Shop broke. Pay 20 EUR more, or print on A4?
    correct: true
  - text: The shop's machine broke, so it is not on me
    note: True or not, nobody can act on it.
  - text: Leave it with me, I am sure it will work out
    note: The others cannot plan, and a choice that may be theirs is hidden.
  reference_answer: It reports early and gives options that others can decide on.
  difficulty: 3
- key: software-entropy-distinguish-1
  concept: software-entropy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a broken window, or technical debt accepted openly?
  groups:
    Broken window:
    - A warning everyone has ignored since spring
    - A test switched off, with no note or owner
    Open debt:
    - A shortcut with a ticket due next sprint
    - 'A note: replace this search at 10,000 users'
  replies:
  - piece: A warning everyone has ignored since spring
    note: Nobody tracks it, and it teaches people not to care.
  - piece: A test switched off, with no note or owner
    note: It looks forgotten, so the next one is easier to switch off.
  - piece: A shortcut with a ticket due next sprint
    note: It is known, visible and has a date.
  - piece: 'A note: replace this search at 10,000 users'
    note: The condition for paying it back is written down.
  reference_answer: 'The difference is care that others can see: an owner, a date or a condition.'
  difficulty: 3
- key: software-entropy-transfer-1
  concept: software-entropy
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A lab's shared freezer goes the way of a neglected code base. Put the slide in order.
  items:
  - One tube goes in with no label, and stays
  - Others skip labels, as some are bare already
  - Nobody can tell whose old samples are whose
  - No one dares to throw anything away
  decoys:
  - Someone labels the bare tube that same day
  replies:
  - piece: Someone labels the bare tube that same day
    note: That would stop the slide. It is not a step of it.
  reference_answer: One flaw left alone says that it is normal, and the rest follows.
  difficulty: 3
---

## Options, not excuses {#owning-your-work}
<!-- locator: Idea 1 -->
<!-- concept: owning-your-work -->
<!-- level: beginner -->

You promised a report for Friday. On Thursday your disk dies, and there is no copy.

You could say: "The disk died." It is true, and it helps nobody.

Or you could say, on Thursday: "I lost the report. I can send a short version on Friday, or the full one on Tuesday. Which do you prefer?"

The second person had the same bad luck. But they own the problem, and offer a way forward.

<!-- level: intermediate -->

Taking responsibility has three parts:

- **Before:** look for risks you can do something about. A backup was your job, even if the broken disk was not your fault.
- **During:** speak up early. Bad news gets more expensive with time.
- **After:** bring options. What can be saved? What would it cost? What do you need?

You may refuse a responsibility, if the task is impossible or the risks too high. But once you have accepted it, the result is yours.

<!-- level: advanced -->

Personal responsibility works well with a team rule that seems to contradict it: the blameless review after an incident. A review asks how the *system* allowed the error, since people who fear blame hide facts. Owning a result and hunting for a culprit are different things.

There is a limit. Responsibility without the power to act is only blame in advance. If you are asked to answer for a deadline that you cannot influence, the honest move is to say so at the start.


## The first broken window {#software-entropy}
<!-- locator: Idea 2 -->
<!-- concept: software-entropy -->
<!-- level: beginner -->

A shared kitchen is clean. Someone leaves one dirty cup. By the evening there are nine.

Nobody decided to have a dirty kitchen. The first cup said: "Here, this is normal."

Code is the same. One ugly shortcut that nobody repairs tells the next person that shortcuts are fine here.

So wash the first cup. If you have no time, at least put up a note, so that everybody sees that somebody cares.

<!-- level: intermediate -->

The authors call this **software entropy**, and the first neglected flaw a **broken window**. Examples: a failing test that everybody ignores, a warning that has been there for months, a function nobody dares to touch.

What helps:

- Repair small flaws when you find them.
- If you cannot, contain them: disable the code, write a ticket, mark it clearly.
- Do not let an old mess be your reason for a new one.

The opposite also works. In a clean code base, people take care not to be the first to spoil it.

<!-- level: advanced -->

The picture comes from the "broken windows" theory of crime by Wilson and Kelling (1982). As a theory about crime it is strongly disputed, and policing built on it has been criticised for its harm. The software version does not depend on it, but it is itself mostly experience, with limited direct study.

There is a trade-off, too. Repairing everything you pass makes a change hard to review. A common compromise is to keep clean-up in a commit of its own, and to accept known **technical debt** openly, with a date or a condition for paying it back.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapter 1: A Pragmatic Philosophy.
- [Tips from the book](https://pragprog.com/tips/), listed by the publisher.
