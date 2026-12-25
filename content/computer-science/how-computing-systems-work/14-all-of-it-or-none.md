---
slug: all-of-it-or-none
title: All of it, or none
objectives:
- Prepare a change aside and make it count with one step
- Say what is left after a crash at any moment
- Choose between finishing the work and going back
concepts:
- one-deciding-step
- finish-or-go-back
exercises:
- key: one-deciding-step-do-1
  concept: one-deciding-step
  kind: check
  dimension: application
  format: order
  prompt: A program saves a book in a safe way. Put the steps in order.
  items:
  - Write the whole new text to `book.new`
  - Make sure that it is really on the disk
  - Rename `book.new` to `book.txt`
  - Show the message "saved"
  replies:
  - piece: Rename `book.new` to `book.txt`
    before: Make sure that it is really on the disk
    note: If the power fails right after this, the new file may still be incomplete, and the old one is gone.
  - piece: Show the message "saved"
    before: Rename `book.new` to `book.txt`
    note: Before the renaming, the old text still counts. So "saved" is not true yet.
  reference_answer: The renaming is the step that counts. All the slow and risky work comes before it.
  difficulty: 1
- key: one-deciding-step-do-2
  concept: one-deciding-step
  kind: check
  dimension: application
  format: sort
  prompt: The power fails. Which text is in `book.txt` afterwards?
  groups:
    The old text:
    - While `book.new` is being written
    - Right before the renaming
    The new text:
    - Right after the renaming
    - While the message "saved" is shown
  replies:
  - piece: While `book.new` is being written
    note: '`book.txt` has not been touched.'
  - piece: Right before the renaming
    note: The new text is ready, but it does not count yet.
  - piece: Right after the renaming
    note: The one step is done.
  - piece: While the message "saved" is shown
    note: The renaming came before the message.
  reference_answer: There is no moment with half a book. It is always the one or the other.
  difficulty: 1
- key: one-deciding-step-do-3
  concept: one-deciding-step
  kind: check
  dimension: application
  format: blanks
  prompt: A website has a list of `live` pages. The function gets new `pages`. If one of them is empty, the old
    pages must stay as they are. For example, `publish(["a"], ["b", "", "c"])` returns `["a"]`.
  text: "def publish(live, pages):\n    draft = []\n    for page in pages:\n        if page == \"\":\n         \
    \   return {{live}}\n        {{draft}}.append(page)\n    return draft"
  decoys:
  - pages
  replies:
  - piece: draft
    gap: 1
    note: 'Then the website has only the pages before the empty one: `publish(["a"], ["b", "", "c"])` returns `["b"]`.'
  - piece: pages
    gap: 1
    note: 'Then the empty page goes live too: `publish(["a"], ["b", "", "c"])` returns `["b", "", "c"]`.'
  code: true
  reference_answer: The new pages are collected aside in `draft`. They count only with the last line.
  difficulty: 3
- key: finish-or-go-back-do-1
  concept: finish-or-go-back
  kind: check
  dimension: application
  format: blanks
  prompt: A program moves 300 photos to a new folder. The power fails, and the note says that 120 are done.
  text: 'To finish the work, {{180}} photos have to be moved.


    To go back, {{120}} photos have to be moved.'
  decoys:
  - '300'
  replies:
  - piece: '120'
    gap: 1
    note: These are done already. How many are left?
  - piece: '180'
    gap: 2
    note: These are still in the old folder. Going back concerns the others.
  - piece: '300'
    gap: 1
    note: It is not necessary to begin again. The note says that 120 are done.
  - piece: '300'
    gap: 2
    note: Not all of them have been moved yet.
  reference_answer: Both ways end with all the photos in one folder.
  difficulty: 1
- key: finish-or-go-back-do-2
  concept: finish-or-go-back
  kind: check
  dimension: application
  format: sort
  prompt: A shop is halfway through an order when something happens. Which way is the right one?
  groups:
    Finish:
    - 'The customer was already told: "bought"'
    - The ticket was already sent by email
    Go back:
    - The bank refuses the card
    - The last lamp is broken
  replies:
  - piece: 'The customer was already told: "bought"'
    note: A promise was made. The shop has to keep it.
  - piece: The ticket was already sent by email
    note: An email cannot be taken back. So do the steps that are left.
  - piece: The bank refuses the card
    note: Without a payment, the order cannot be finished. Free the reserved lamp again.
  - piece: The last lamp is broken
    note: There is nothing to send. Give the money back.
  reference_answer: If one step cannot be taken back, go on. If one step cannot be done, go back.
  difficulty: 2
- key: finish-or-go-back-do-3
  concept: finish-or-go-back
  kind: check
  dimension: application
  format: order
  prompt: A program renames photos and survives a power failure in the middle. Put the events in order.
  items:
  - 'Write down the plan: all old and new names'
  - Rename the first photos
  - The power fails
  - Read the plan after the start
  - Rename the photos that still have old names
  - Delete the plan
  replies:
  - piece: Rename the first photos
    before: 'Write down the plan: all old and new names'
    note: If the power fails now, nobody knows the plan.
  - piece: Delete the plan
    before: Rename the photos that still have old names
    note: If the power fails again, the plan is still needed.
  reference_answer: The plan comes first and goes last. As long as it is there, something is unfinished.
  difficulty: 2
- key: one-deciding-step-recall-1
  concept: one-deciding-step
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Prepare everything {{aside}}, then make it count with {{one}} small step.
  decoys:
  - quickly
  - many
  replies:
  - piece: quickly
    gap: 1
    note: Speed only makes an accident rarer. Where should the new version be prepared?
  - piece: many
    gap: 2
    note: With many steps, the power can fail between two of them.
  typed: true
  accept:
  - - Aside
    - ASIDE
    - on the side
    - On the side
    - to the side
    - To the side
    - to one side
    - To one side
    - separately
    - Separately
    - SEPARATELY
    - elsewhere
    - Elsewhere
    - ELSEWHERE
    - beside
    - Beside
    - BESIDE
    - apart
    - Apart
    - APART
    - somewhere else
    - Somewhere else
    - in another place
    - In another place
  - - One
    - ONE
    - a single
    - A single
    - '1'
    - a
    - A
    - just one
    - Just one
    - only one
    - Only one
  reference_answer: Before the step, the old state counts. After it, the new one does.
  difficulty: 1
- key: one-deciding-step-recall-2
  concept: one-deciding-step
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A new version is prepared aside. Then the power fails, before the deciding step. Type the missing word.
  text: After the start, the {{old}} version counts.
  decoys:
  - new
  replies:
  - piece: new
    gap: 1
    note: It was prepared, but the one step that makes it count is missing.
  typed: true
  accept:
  - - Old
    - OLD
    - previous
    - Previous
    - PREVIOUS
    - earlier
    - Earlier
    - EARLIER
    - last
    - Last
    - LAST
    - original
    - Original
    - ORIGINAL
    - former
    - Former
    - FORMER
    - older
    - Older
    - OLDER
    - existing
    - Existing
    - EXISTING
  reference_answer: What was prepared aside does not count yet.
  difficulty: 1
- key: one-deciding-step-apply-1
  concept: one-deciding-step
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A program saves its settings, 10 lines. All 10 lines are new. The power fails after 4 lines are written.
  text: 'If it writes over the old file from top to bottom, the file now has {{4}} new lines and {{6}} old ones.


    If it writes to a second file first, the settings file has {{0}} new lines.'
  decoys:
  - '10'
  replies:
  - piece: '6'
    gap: 1
    note: 4 lines were written before the power failed.
  - piece: '10'
    gap: 2
    note: Some lines have been written over already.
  - piece: '4'
    gap: 3
    note: The 4 new lines are in the second file. The settings file has not been touched.
  - piece: '10'
    gap: 3
    note: All 10 lines are still old there. How many are new?
  reference_answer: In the first case, the settings are a mixture that nobody ever chose. In the second, they are
    old but whole.
  difficulty: 2
- key: one-deciding-step-apply-2
  concept: one-deciding-step
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: Each night, a shop changes 5,000 prices, one after the other. It takes some minutes. Last night, a customer
    saw old and new prices in one basket. What is the best repair?
  options:
  - text: Change the prices in the order of the alphabet
    note: The basket can still hold one price from before and one from after its turn.
  - text: Prepare a new price list, then switch to it
    correct: true
  - text: Change the prices with two programs at once
    note: The mixture lasts for a shorter time, but it is still there.
  reference_answer: While the new list is being prepared, everybody sees the old one. Then one step makes the new
    list count.
  difficulty: 2
- key: one-deciding-step-distinguish-1
  concept: one-deciding-step
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is there one step that decides, or can the change stop halfway?
  groups:
    One step decides:
    - A finished folder gets the name "live"
    - A contract counts once it is signed
    Can stop halfway:
    - 20 new files are copied over the old ones
    - Each row of a table is changed in turn
  replies:
  - piece: A finished folder gets the name "live"
    note: Before it, all pages are old. After it, all are new.
  - piece: A contract counts once it is signed
    note: The text can be changed for weeks. Only the signature makes it count.
  - piece: 20 new files are copied over the old ones
    note: After 7 files, the folder is a mixture.
  - piece: Each row of a table is changed in turn
    note: Whoever looks in between sees both kinds of rows.
  reference_answer: Ask what somebody would find if the power failed in the middle.
  difficulty: 3
- key: one-deciding-step-transfer-1
  concept: one-deciding-step
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: Five friends want to rent a boat. It works only if all five pay their part. How should they do it?
  options:
  - text: Each one pays the boat owner as soon as possible
    note: If the fifth does not pay, four have paid for nothing.
  - text: One friend pays all and asks for the money later
    note: If somebody does not pay, this friend is left with the cost.
  - text: Collect the money, and book once it is complete
    correct: true
  reference_answer: The collected money is the part prepared aside. The booking is the one step that makes it count.
    If a part is missing, everybody gets the money back.
  difficulty: 3
- key: finish-or-go-back-recall-1
  concept: finish-or-go-back
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: 'After a crash there are two safe ways: {{finish}} the work, or go back to the last {{good}} state.'
  decoys:
  - forget
  - broken
  replies:
  - piece: forget
    gap: 1
    note: Then the work stays half done. What is the way forward?
  - piece: broken
    gap: 2
    note: You want to go back to a state in which everything fitted together.
  typed: true
  accept:
  - - Finish
    - FINISH
    - complete
    - Complete
    - COMPLETE
    - end
    - End
    - END
    - continue
    - Continue
    - CONTINUE
    - finish off
    - Finish off
    - go on with
    - Go on with
    - carry on with
    - Carry on with
  - - Good
    - GOOD
    - safe
    - Safe
    - SAFE
    - correct
    - Correct
    - CORRECT
    - complete
    - Complete
    - COMPLETE
    - valid
    - Valid
    - VALID
    - whole
    - Whole
    - WHOLE
    - stable
    - Stable
    - STABLE
    - saved
    - Saved
    - SAVED
    - consistent
    - Consistent
    - CONSISTENT
    - working
    - Working
    - WORKING
    - known good
    - Known good
  reference_answer: Only the middle is not safe.
  difficulty: 1
- key: finish-or-go-back-recall-2
  concept: finish-or-go-back
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: After a crash, a program knows only what was {{written}} down before.
  decoys:
  - thought
  replies:
  - piece: thought
    gap: 1
    note: The memory is empty after a crash. What is left?
  typed: true
  accept:
  - - Written
    - WRITTEN
    - noted
    - Noted
    - NOTED
    - put
    - Put
    - PUT
  reference_answer: So the note comes before the work.
  difficulty: 1
- key: finish-or-go-back-apply-1
  concept: finish-or-go-back
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A job moves 500 files. After a crash, the note says that 350 are done. Moving one file takes 2 seconds,
    in both directions. How many seconds quicker is it to finish than to go back?
  answer: 400
  reference_answer: Going back takes 350 x 2 = 700 seconds. Finishing takes 150 x 2 = 300 seconds.
  difficulty: 2
  tolerance: 0
- key: finish-or-go-back-apply-2
  concept: finish-or-go-back
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A program adds a bonus of 10 euros to 1,000 accounts, one after the other. After 400 accounts, it crashes.
    A colleague simply starts it again from the beginning. Now 400 people have the bonus twice. What was missing?
  options:
  - text: A note of which accounts were done
    correct: true
  - text: A quicker computer for the job
    note: It would crash more rarely in the middle, but a second start would still pay twice.
  - text: A second program that runs at the same time
    note: Then even more accounts would get the bonus twice.
  reference_answer: With the note, the second start would skip the 400 accounts, or first take their 10 euros back.
    Both ways are safe.
  difficulty: 3
- key: finish-or-go-back-distinguish-1
  concept: finish-or-go-back
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Some steps can be taken back. Others can only be made good by a new step.
  groups:
    Can be taken back:
    - A file got another name
    - A seat was reserved for five minutes
    Can only be made good:
    - An email went to all customers
    - A parcel has left the house
  replies:
  - piece: A file got another name
    note: Rename it again, and nobody notices.
  - piece: A seat was reserved for five minutes
    note: Free it, and everything is as before.
  - piece: An email went to all customers
    note: You can send a second email, but everybody has read the first one.
  - piece: A parcel has left the house
    note: It can come back, but the trip has happened and costs money.
  reference_answer: Put the steps that cannot be taken back at the end, when nothing else can fail.
  difficulty: 3
- key: finish-or-go-back-transfer-1
  concept: finish-or-go-back
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Two offices swap their rooms. When half of the desks are moved, the lift breaks for a day. Which plan
    is *not* safe?
  options:
  - text: Everybody works on, wherever the desk is now
    correct: true
  - text: Next day, the other desks are moved too
    note: This finishes the work. It is one of the two safe ways.
  - text: The moved desks are carried back by the stairs
    note: This leads back to the last good state. It is one of the two safe ways.
  reference_answer: In the middle, no team is together, and no plan of the rooms is right. Go on or go back, but
    do not stay there.
  difficulty: 2
- key: finish-or-go-back-connect-1
  concept: finish-or-go-back
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A program writes a book to `book.new` and then renames it to `book.txt`. After a power failure, it starts
    and finds an incomplete `book.new`.
  text: 'The renaming has not happened, so the {{old}} text counts.


    The safe way is to go {{back}}: the program {{deletes}} `book.new`.'
  decoys:
  - new
  - 'on'
  - renames
  replies:
  - piece: new
    gap: 1
    note: The new text counts only after the renaming.
  - piece: 'on'
    gap: 2
    note: The rest of the text was in the memory, and that is empty now.
  - piece: renames
    gap: 3
    note: Then half a book would count.
  reference_answer: 'The missing step decides: the old text is whole, and the rest is only cleaned up. If the renaming
    had happened, there would be nothing left to do.'
  difficulty: 4
---

## The new text waits next door {#one-deciding-step}
<!-- locator: Idea 1 -->
<!-- concept: one-deciding-step -->
<!-- level: beginner -->

A student saves a book of 300 pages. The program begins to write over the old file. On page 120, the battery is empty. Now the file is half new and half old, and nobody can use it.

A good program writes the whole text to a *second* file. The old one stays as it is. Only at the end does the new file get the name of the old one. This is one small step.

**Prepare everything aside, then make it count with one small step.**

In a theatre, the next scene is built behind the curtain. Then the curtain goes up.

The picture stops here: a curtain can get stuck halfway. The one step must have no halfway.

<!-- level: intermediate -->

A program saves a book. If it writes over the old file and the battery dies, the file is half new and half old. So it uses two files:

```python
import os
text = "the new text"

with open("book.new", "w") as f:
    f.write(text)
os.replace("book.new", "book.txt")
```

**Prepare everything aside, then make it count with one small step.** Here, the last line is the step. It renames the file.

| power fails | `book.txt` holds |
|---|---|
| while writing `book.new` | the old text, whole |
| after the renaming | the new text, whole |

In a theatre, the next scene is built behind the curtain, and then the curtain goes up. But a curtain can get stuck halfway. The one step must have no halfway.

<!-- level: advanced -->

**Where else?** A new version of a website goes into a new folder, and then one pointer is switched. A database writes all changes to a log. One last entry, the **commit**, makes them count.

**Is it really on the disk?** A system may keep written data in memory for a while. So a careful program first forces them to the disk (`fsync`) and then renames.

**What does it cost?** Room for both versions at once, and a second file to clean up after a crash.

**Where the picture breaks down:** in a theatre, one curtain is enough. With two machines, there are two steps, and the power can fail between them. Then one has to decide for both.

The idea returns in **Designing Data-Intensive Applications**, with [transactions](concept:atomic-transactions).


## Not in the middle of the road {#finish-or-go-back}
<!-- locator: Idea 2 -->
<!-- concept: finish-or-go-back -->
<!-- level: beginner -->

You are halfway across a road when the light turns red. You can go on to the other side, or go back. Both are safe. Only the middle is not.

A phone that loses power during an update is in the same place. When it starts again, it must not stay half old and half new.

**After a crash there are two safe ways: finish the work, or go back to the last good state.**

For this, the phone needs a note, written *before* the work: "changing from version 8 to 9". Without the note, it would not even know that something is unfinished.

The picture stops here: on a road, you see where you are. After a crash, a program knows only what was written down.

<!-- level: intermediate -->

A program gives new names to 300 photos. After 120, the power fails. Now there are two kinds of names.

Before the work, the program wrote down a plan: each old name with its new name. So it can choose:

- **Finish:** rename the other 180.
- **Go back:** give the 120 their old names.

**After a crash there are two safe ways: finish the work, or go back to the last good state.**

A second crash can come. So each step must do no harm if it is done twice.

You are halfway across a road, and the light turns red: go on or go back. But on a road, you see where you are. A program knows only what was written down.

<!-- level: advanced -->

**Which way?** A database looks at its log. If the commit is there, it finishes the work. If not, it goes back. So the one deciding step also says which way to go.

**Some steps have no way back.** An email that was sent stays sent. So put such a step last. Or make it good: a refund does not undo a payment, it is a second one.

**With another machine,** you may not know if a step was done, because the answer got lost. Then ask, or repeat the request in a way that does no harm. See [no answer from the bank](concept:ambiguous-retries).

**Where the picture breaks down:** on a road, both ways are open. In a program, one may be blocked, for example by a full disk.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Designing Data-Intensive Applications](/pathways/data-intensive-applications) goes on from here: transactions in a database, payments that must not happen twice, and what to do if no answer comes. [System Design](/pathways/system-design) shows steps that do no harm if they are repeated.

- [os.replace](https://docs.python.org/3/library/os.html#os.replace) in the Python documentation: renaming as one step.
- [Atomic commit in SQLite](https://www.sqlite.org/atomiccommit.html): how a small database survives a power failure, with drawings.
