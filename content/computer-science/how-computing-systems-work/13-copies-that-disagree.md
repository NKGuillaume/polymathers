---
slug: copies-that-disagree
title: Copies that disagree
objectives:
- Say how old the answer of a copy can be, and if that is good enough
- Find the newer of two copies without a clock
- See when two copies are in conflict
concepts:
- copies-show-the-past
- newer-by-number
exercises:
- key: copies-show-the-past-do-1
  concept: copies-show-the-past
  kind: check
  dimension: application
  format: blanks
  prompt: A page shows a copy of the stock, renewed at each full minute. At 12:00:00, there are 5 lamps. At 12:00:20,
    2 are sold. At 12:01:10, 1 more is sold.
  text: 'At 12:00:50, the copy shows {{5}}, but the original says {{3}}.


    At 12:01:30, the copy shows 3, but the original says {{2}}.'
  decoys:
  - '4'
  replies:
  - piece: '3'
    gap: 1
    note: This is the original. The copy was renewed at 12:00:00 and not since.
  - piece: '5'
    gap: 2
    note: Two lamps were sold at 12:00:20. The original knows this at once.
  - piece: '3'
    gap: 3
    note: One more was sold at 12:01:10, after the copy was renewed.
  - piece: '4'
    gap: 3
    note: From 5, first 2 and then 1 are sold.
  reference_answer: 'The copy always shows the last full minute: first 12:00, then 12:01.'
  difficulty: 2
- key: copies-show-the-past-do-2
  concept: copies-show-the-past
  kind: check
  dimension: application
  format: sort
  prompt: Which answer may come from a copy that is some minutes old, and which must come from the original?
  groups:
    A copy is fine:
    - How many likes does this photo have?
    - What is the weather in 20 cities?
    Ask the original:
    - Is seat 12A free, right before paying?
    - Was this bank card reported stolen?
  replies:
  - piece: How many likes does this photo have?
    note: Nobody is harmed if some likes are missing for a while.
  - piece: What is the weather in 20 cities?
    note: It hardly changes within some minutes.
  - piece: Is seat 12A free, right before paying?
    note: Another person may have booked it a moment ago.
  - piece: Was this bank card reported stolen?
    note: A thief needs only a few minutes.
  reference_answer: Ask what happens if the answer is a few minutes old.
  difficulty: 1
- key: copies-show-the-past-do-3
  concept: copies-show-the-past
  kind: check
  dimension: application
  format: order
  prompt: A price changes from 8 to 9 euros. Put the events in order.
  items:
  - 'A copy is made: it says 8'
  - The original changes to 9
  - A reader looks at the copy and sees 8
  - The copy is renewed from the original
  - A reader looks at the copy and sees 9
  replies:
  - piece: The copy is renewed from the original
    before: The original changes to 9
    note: If it is renewed before the change, it still says 8. Then nobody could see 9 there.
  - piece: A reader looks at the copy and sees 9
    before: The copy is renewed from the original
    note: The copy does not know of the change before it is renewed.
  reference_answer: Between the change and the renewal, the copy shows the past.
  difficulty: 2
- key: newer-by-number-do-1
  concept: newer-by-number
  kind: check
  dimension: application
  format: blanks
  prompt: 'A note lies on two devices.


    - Phone: version 12, changed at 8:50

    - Laptop: version 11, changed at 9:10'
  text: 'The newer note is on the {{phone}}.


    After one more change of it, the note has version {{13}}.'
  decoys:
  - laptop
  - '12'
  replies:
  - piece: laptop
    gap: 1
    note: Its time looks later, but its clock may be wrong. Look at the versions.
  - piece: '12'
    gap: 2
    note: This is the version now. A change makes it one higher.
  reference_answer: The times come from two clocks, which can differ. The numbers count the changes.
  difficulty: 1
- key: newer-by-number-do-2
  concept: newer-by-number
  kind: check
  dimension: application
  format: fix
  prompt: The server has the version `stored`. A person sends a change of the version `based_on`. If both are the
    same, the function returns the new version. If not, it returns `"refused"`. But `save(8, 7)` returns `9`, so
    an old change wins. Find the wrong line and repair it.
  lines:
  - 'def save(stored, based_on):'
  - '    if based_on > stored:'
  - '        return "refused"'
  - '    return stored + 1'
  wrong: 1
  fix: '    if based_on != stored:'
  decoys:
  - '    if based_on == stored:'
  - '    if stored > 0:'
  replies:
  - piece: '    if based_on == stored:'
    note: 'This refuses the good change: `save(8, 8)` returns `"refused"`.'
  - piece: '    if stored > 0:'
    note: 'This refuses every change: `save(8, 8)` returns `"refused"`.'
  code: true
  reference_answer: Only a change of the newest version may be saved. Otherwise, the work of somebody else would
    be lost.
  difficulty: 3
- key: newer-by-number-do-3
  concept: newer-by-number
  kind: check
  dimension: application
  format: order
  prompt: Ana and Ben work on the same page, and Ana is quicker. Put the events in order.
  items:
  - Ana and Ben both load version 7
  - Ana sends a change of version 7
  - The server stores it as version 8
  - Ben sends a change of version 7
  - 'The server refuses: 8 is not 7'
  - Ben loads version 8 and starts again
  replies:
  - piece: Ben sends a change of version 7
    before: The server stores it as version 8
    note: If Ben came first, the server would still have version 7 and accept it. But Ana is quicker.
  - piece: Ben loads version 8 and starts again
    before: 'The server refuses: 8 is not 7'
    note: Ben does not know of version 8 before the server refuses.
  reference_answer: The number shows that Ben has not seen the change of Ana.
  difficulty: 2
- key: copies-show-the-past-recall-1
  concept: copies-show-the-past
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: Every copy shows an {{earlier}} moment. So ask how {{old}} it may be.
  decoys:
  - imaginary
  - large
  replies:
  - piece: imaginary
    gap: 1
    note: What a copy shows was once true. When was that?
  - piece: large
    gap: 2
    note: The size does not matter here. Think of the time.
  typed: true
  accept:
  - - Earlier
    - EARLIER
    - older
    - Older
    - OLDER
    - past
    - Past
    - PAST
    - previous
    - Previous
    - PREVIOUS
    - a past
    - A past
  - - Old
    - OLD
    - stale
    - Stale
    - STALE
    - outdated
    - Outdated
    - OUTDATED
    - out of date
    - Out of date
    - far behind
    - Far behind
  reference_answer: A copy cannot know what has changed since it was made.
  difficulty: 1
- key: copies-show-the-past-recall-2
  concept: copies-show-the-past
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A copy is renewed every 10 minutes, and renewing takes no time. How many minutes old can it be at most?
  answer: 10
  reference_answer: Right before it is renewed, it is as old as it can get.
  difficulty: 1
  tolerance: 0
- key: copies-show-the-past-apply-1
  concept: copies-show-the-past
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Your browser keeps a page for up to 60 seconds. It got the page from a nearby server, which keeps it for
    up to 300 seconds. How many seconds old can the page be that you see, at most?
  answer: 360
  reference_answer: The page can already be 300 seconds old when it reaches your browser. There it can get 60 seconds
    older.
  difficulty: 3
  tolerance: 0
- key: copies-show-the-past-apply-2
  concept: copies-show-the-past
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A hotel sold its last room twice. The search page shows a copy of the free rooms that is up to 5 minutes
    old. What is the best repair?
  options:
  - text: Renew the copy each minute, not every five
    note: That makes the mistake rarer. But a minute is long enough to sell a room twice.
  - text: Let each search ask the original
    note: All searches get slower. And a room can still be sold between looking and booking.
  - text: Check the original when a room is booked
    correct: true
  reference_answer: Searching may use a copy. The decision is made at the original, in the moment of booking.
  difficulty: 3
- key: copies-show-the-past-distinguish-1
  concept: copies-show-the-past
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A copy can be old, or it can be wrong. An old copy was right at some time. A wrong one never was.
  groups:
    Old:
    - It says 5 lamps. At noon there were 5
    - It shows the score of a minute ago
    Wrong:
    - It says -2 lamps
    - It shows the score of another match
  replies:
  - piece: It says 5 lamps. At noon there were 5
    note: Now there are 3. Renewing the copy helps.
  - piece: It shows the score of a minute ago
    note: It was right then.
  - piece: It says -2 lamps
    note: There was no moment with -2 lamps. Look for a fault in the program.
  - piece: It shows the score of another match
    note: Waiting does not help here.
  reference_answer: For an old copy, wait or ask the original. For a wrong one, look for the fault.
  difficulty: 2
- key: copies-show-the-past-transfer-1
  concept: copies-show-the-past
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A doctor reads a blood test that was taken on Monday. On Tuesday, the patient began to take a new medicine.
    Now it is Thursday. What does the test show?
  options:
  - text: How the blood was before the medicine
    correct: true
  - text: That the new medicine does not work
    note: The test is older than the medicine. It cannot say anything about it.
  - text: How the blood is today
    note: The test shows Monday. Much can have changed since then.
  reference_answer: A test is a copy of one moment. For a question about today, a new one is needed.
  difficulty: 3
- key: newer-by-number-recall-1
  concept: newer-by-number
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A {{number}} that grows with each {{change}} tells which copy is newer.
  decoys:
  - photo
  - reader
  replies:
  - piece: photo
    gap: 1
    note: What can grow by one each time?
  - piece: reader
    gap: 2
    note: Reading leaves the copy as it is. When does a copy become newer?
  typed: true
  accept:
  - - Number
    - NUMBER
    - version number
    - Version number
    - version
    - Version
    - VERSION
    - counter
    - Counter
    - COUNTER
    - count
    - Count
    - COUNT
    - revision number
    - Revision number
  - - Change
    - CHANGE
    - edit
    - Edit
    - EDIT
    - update
    - Update
    - UPDATE
    - modification
    - Modification
    - MODIFICATION
    - write
    - Write
    - WRITE
    - save
    - Save
    - SAVE
    - revision
    - Revision
    - REVISION
  reference_answer: No clock is needed for this.
  difficulty: 1
- key: newer-by-number-recall-2
  concept: newer-by-number
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: The times on two devices are a bad way to find the newer copy, because the two {{clocks}} can differ.
  decoys:
  - colours
  replies:
  - piece: colours
    gap: 1
    note: Where does each device get the time from?
  typed: true
  accept:
  - - Clocks
    - CLOCKS
    - clock
    - Clock
    - CLOCK
    - device clocks
    - Device clocks
    - system clocks
    - System clocks
    - watches
    - Watches
    - WATCHES
  reference_answer: One device can be some minutes slow, and nobody notices.
  difficulty: 1
- key: newer-by-number-apply-1
  concept: newer-by-number
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page on the server has version 30. Three people load it. Then each of them sends a change of version
    30, one after the other. The server accepts only changes of its newest version. How many of the three are refused?
  answer: 2
  reference_answer: The first change makes version 31. After that, both other changes belong to an old version.
  difficulty: 2
  tolerance: 0
- key: newer-by-number-apply-2
  concept: newer-by-number
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: Two devices share a list, and "the later time wins". The clock of the laptop is set to the year 2030 by
    mistake. Now all changes from the phone vanish. What is the best repair?
  options:
  - text: Compare a version number and not the time
    correct: true
  - text: Compare the lists every second, not every hour
    note: The entry from "2030" still wins each time, only sooner.
  - text: Set the clock of the phone to 2030 as well
    note: Then two clocks are wrong. The next device brings the trouble back.
  reference_answer: A version number does not depend on any clock.
  difficulty: 3
- key: newer-by-number-distinguish-1
  concept: newer-by-number
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two copies, A and B. Does B simply replace A, or are they in conflict?
  groups:
    B replaces A:
    - A is 7. B was made from A and is 8
    - A is 3. B was made from A and is 5
    Conflict:
    - Both are 8, both made from 7, but differ
    - Offline, two phones each changed version 4
  replies:
  - piece: A is 7. B was made from A and is 8
    note: B contains everything from A, and one change more.
  - piece: A is 3. B was made from A and is 5
    note: Two changes later, B is still a child of A.
  - piece: Both are 8, both made from 7, but differ
    note: Two people have changed version 7. Neither has seen the other change.
  - piece: Offline, two phones each changed version 4
    note: Both make a version 5, with different contents.
  reference_answer: The higher number wins only if it was made from the lower one. If two copies have the same parent,
    a person or a rule has to join them.
  difficulty: 4
- key: newer-by-number-transfer-1
  concept: newer-by-number
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A cake recipe hangs in three kitchens of a restaurant. Now the three sheets say different amounts of sugar.
    What should have been written on each sheet from the start?
  options:
  - text: The name of the cook who wrote it
    note: You know whom to ask, but not which sheet is the newest.
  - text: A number, one higher for each new recipe
    correct: true
  - text: The day of the week when it was written
    note: Tuesday comes every week. This does not say which sheet is newer.
  reference_answer: With numbers, everybody can see at once which sheet is the newest. One person should give the
    numbers.
  difficulty: 2
- key: newer-by-number-connect-1
  concept: newer-by-number
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: The original has version 20. Copy A has version 18, and copy B has version 20. A reader has already seen
    version 19 and must not go back in time.
  text: 'Copy A is {{2}} changes behind.


    The reader may use copy {{B}}.


    After the next change of the original, copy B is {{1}} change behind until it is renewed.'
  decoys:
  - A
  - '18'
  replies:
  - piece: A
    gap: 2
    note: Copy A shows version 18. The reader has already seen 19.
  - piece: '18'
    gap: 1
    note: This is the version of copy A. How many changes are missing up to 20?
  - piece: '1'
    gap: 1
    note: 'From 18 to 20, there are two changes: 19 and 20.'
  - piece: '2'
    gap: 3
    note: The original will have 21, and copy B has 20.
  reference_answer: The number tells how far behind a copy is. And every copy falls behind again with the next change.
  difficulty: 4
---

## The neighbours cheer first {#copies-show-the-past}
<!-- locator: Idea 1 -->
<!-- concept: copies-show-the-past -->
<!-- level: beginner -->

You watch a match on your phone. The neighbours cheer, but on your screen nobody has scored. Half a minute later, you see the goal too. Your picture is a copy that is 30 seconds old.

**Every copy shows an earlier moment. So ask how old it may be.**

For a match, 30 seconds are fine. A list of the weather in 20 cities may be ten minutes old. But "is this the last ticket?" needs the original.

It is the same with the sun. Its light needs about 8 minutes to reach you, so you see the sun as it was 8 minutes ago.

The picture stops here: nobody can see the sun of this moment. A program can ask the original. That costs a longer trip.

<!-- level: intermediate -->

A shop page shows how many lamps are left. The number is a copy, renewed at each full minute.

| time | original | copy |
|---|---|---|
| 12:00:00 | 5 | 5 |
| 12:00:40 | 3 | 5 |
| 12:01:00 | 3 | 3 |

The 5 at 12:00:40 is not nonsense. It was right 40 seconds before.

**Every copy shows an earlier moment. So ask how old it may be.** For a rough overview, a minute is fine. Right before you sell the last lamp, ask the original.

You see the sun in this way too: its light needs about 8 minutes, so you see the past. But nobody can see the sun of this moment. A program can ask the original, on a longer trip.

<!-- level: advanced -->

**Ages add up.** Your browser keeps a page for up to 1 minute. It came from a nearby server that keeps it for up to 5 minutes. So you may see a page that is 6 minutes old.

**Two copies, two ages.** If you ask one copy and then another, the second answer can be older than the first. See [no step back in time](concept:monotonic-reads).

**Look at a copy, decide at the original.** A list of free seats may be old, if the booking itself checks the original.

**Where the picture breaks down:** light always needs the same time. A copy can fall far behind. So show its age: "as of 12:00".

The idea returns in **Designing Data-Intensive Applications**, with [copies that lag behind](concept:replication-lag).


## Version 8 beats five past nine {#newer-by-number}
<!-- locator: Idea 2 -->
<!-- concept: newer-by-number -->
<!-- level: beginner -->

Your shopping list is on your laptop and on your phone. The laptop says "changed at 9:05". The phone says "changed at 9:02". So the laptop seems to be newer.

But the clock of the phone is ten minutes slow. Really, the phone was changed last.

Numbers are safer. Each change makes the number one higher. The laptop has version 7 and the phone version 8. So the phone is newer.

**A number that grows with each change tells which copy is newer, without a clock.**

Books do this too: the 3rd edition is newer than the 2nd.

The picture stops here: only the publisher makes a new edition. Two people can both change version 7. Then there are two different versions 8, and this is a **conflict**.

<!-- level: intermediate -->

A shopping list is on two devices. The clock of the phone is ten minutes slow.

| device | changed at | version |
|---|---|---|
| laptop | 9:05 | 7 |
| phone | 9:02 | 8 |

The times say "laptop", but the phone was changed last. **A number that grows with each change tells which copy is newer, without a clock.**

A server can use the number as a guard. Ana and Ben both load version 7. Ana saves, and that makes version 8. Then Ben sends a change of version 7. The server refuses, so the work of Ana is not lost.

Books have such numbers: the 3rd edition is newer than the 2nd. But only the publisher makes a new edition. If two devices change version 7 offline, there are two different versions 8: a **conflict**.

<!-- level: advanced -->

**Who gives the number?** The simplest way is one place that counts all the changes. The number can count the changes of one row or of a whole database.

**Without one place,** a single number is not enough. Then each device has a counter of its own, and a copy carries all the counters. See [who knew what](concept:version-vectors).

**On the web,** a page can carry a mark called `ETag`. A browser sends it back with a change. If the page has changed since then, the server answers with error 412. The mark tells "same or not", but not which one is newer.

**Where the picture breaks down:** a new edition is usually a better book. A higher version is only later. It can hold a mistake.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Designing Data-Intensive Applications](/pathways/data-intensive-applications) goes on from here, with three lessons on copies: how a change reaches them, what a reader sees meanwhile, and what happens if several places accept changes.

- [Redis replication](https://redis.io/docs/latest/operate/oss_and_stack/management/replication/): how a real database counts how far each copy has come.
- [If-Match](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/If-Match) in the MDN Web Docs: how a server refuses a change of an old version.
