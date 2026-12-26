---
slug: no-choice-twice
title: No choice twice
objectives:
- Leave out equal options without losing a result
- Check each choice with one look, and undo it completely
concepts:
- equal-options-once
- instant-rule-check
exercises:
- key: equal-options-once-recall-1
  concept: equal-options-once
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: On one level of the search, an option comes that is equal to one you have already tried there. What do
    you do, and why?
  typed: true
  text: You {{skip}} it, because it would bring the {{same}} results again.
  decoys:
  - take
  - best
  accept:
  - - Skip
    - leave out
    - ignore
    - jump over
  - - Same
    - equal
    - identical
  reference_answer: Equal options lead to equal branches.
  difficulty: 1
- key: equal-options-once-recall-2
  concept: equal-options-once
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Two boxes weigh 2 kg. You have taken the first one. May the second one be taken for the next place?
  typed: true
  text: '{{Yes}}. The skip counts only on the same {{level}} of the search.'
  decoys:
  - 'No'
  - day
  accept:
  - - 'yes'
  - - Level
    - place
    - step
  reference_answer: Otherwise the pair 2, 2 would get lost.
  difficulty: 1
- key: equal-options-once-apply-1
  concept: equal-options-once
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Five boxes weigh 1, 1, 1, 5 and 5 kg. You choose three of them, and equal weights count once. How many
    different results are there?
  answer: 3
  tolerance: 0
  unit: results
  reference_answer: They are 1, 1, 1 and 1, 1, 5 and 1, 5, 5. By box there would be 10.
  difficulty: 2
- key: instant-rule-check-recall-1
  concept: instant-rule-check
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A search must know again and again whether a teacher is free at some hour. How do you make this check
    fast?
  typed: true
  text: Keep everything that is taken in a {{set}}. Then {{one}} look is enough for each rule.
  decoys:
  - list
  - every
  accept:
  - - Set
    - dictionary
    - hash table
    - hash set
  - - '1'
    - a single
  reference_answer: You no longer go through the whole plan.
  difficulty: 1
- key: instant-rule-check-recall-2
  concept: instant-rule-check
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The search takes a choice back. What must happen to the entries of this choice?
  typed: true
  text: They must be {{removed}}. Otherwise the hour still looks {{taken}}.
  decoys:
  - counted
  - free
  accept:
  - - Removed
    - taken out
    - deleted
    - erased
    - cleared
    - undone
  - - Taken
    - busy
    - occupied
    - used
    - booked
    - full
  reference_answer: The undo must mirror the choice, step by step.
  difficulty: 1
- key: instant-rule-check-apply-1
  concept: instant-rule-check
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 30 lessons are planned already. For a new lesson, you check at one hour if its teacher, its room and its
    class are free. Without a set, you compare all three with each planned lesson. With a set, you need one look
    for each of the three. How many looks do you save?
  answer: 87
  tolerance: 0
  unit: looks
  reference_answer: 30 x 3 = 90 comparisons become 3 looks. And the 90 grow with the plan, while the 3 stay.
  difficulty: 2
- key: equal-options-once-connect-1
  concept: equal-options-once
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You put the letters A, A, B, C in a row, and equal letters may not touch. Each different row must come
    out once. What do you need?
  options:
  - text: The letters tried here, and the last letter
    correct: true
  - text: Only a set of the letters tried at this place
    note: Then A, A, B, C comes out too, although the two A touch.
  - text: Only a look at the last letter in the row
    note: Then each row comes twice, because the two A can change places.
  reference_answer: One check stops repeated results, and the other one checks the rule.
  difficulty: 3
- key: equal-options-once-do-1
  concept: equal-options-once
  kind: check
  dimension: application
  format: blanks
  prompt: Four boxes weigh 2, 2, 5 and 5 kg. List all different pairs of weights. On each level, try equal weights
    only once.
  text: |-
    For the first place, you try {{two}} weights
    After a 2, the second place can get {{2 or 5}}
    After a 5, it can get {{only 5}}, because you look only forward
    So there are {{3}} different pairs
  decoys:
  - four
  - only 2
  replies:
  - piece: four
    gap: 1
    note: There are four boxes, but equal weights are tried only once.
  - piece: only 5
    gap: 2
    note: The second 2 is still there, and this is a new level.
  - piece: 2 or 5
    gap: 3
    note: Looking only forward, you do not go back to a 2.
  - piece: only 2
    gap: 2
    note: The 5 kg boxes are still there too.
  reference_answer: They are 2, 2 and 2, 5 and 5, 5. By box there would be six pairs.
  difficulty: 2
- key: equal-options-once-do-2
  concept: equal-options-once
  kind: check
  dimension: application
  format: fix
  prompt: The weights `w` are sorted. `picks([2, 2, 3], 2)` should be `[[2, 2], [2, 3]]`, but it returns `[[2, 3]]`.
    Find the line and repair it.
  code: true
  lines:
  - 'def picks(w, size, start=0):'
  - '    if size == 0: return [[]]'
  - '    found = []'
  - '    for i in range(start, len(w)):'
  - '        if i > 0 and w[i] == w[i - 1]: continue'
  - '        for rest in picks(w, size - 1, i + 1):'
  - '            found.append([w[i]] + rest)'
  - '    return found'
  wrong: 4
  fix: '        if i > start and w[i] == w[i - 1]: continue'
  decoys:
  - '        if i > start and w[i] == w[start]: continue'
  - '        if i > start + 1 and w[i] == w[i - 1]: continue'
  replies:
  - piece: '        if i > start and w[i] == w[start]: continue'
    note: This skips only what is equal to the first option. For `[2, 3, 3]` and 1 it returns `[[2], [3], [3]]`.
  - piece: '        if i > start + 1 and w[i] == w[i - 1]: continue'
    note: This looks away too long. For `[2, 2, 3]` and 2 it returns `[[2, 2], [2, 3], [2, 3]]`.
  reference_answer: '`start` is the first option on this level. It must never be skipped, even if an equal one was
    used on the level before.'
  difficulty: 2
- key: equal-options-once-do-3
  concept: equal-options-once
  kind: check
  dimension: application
  format: sort
  prompt: The boxes weigh 2, 2, 3 and 3 kg. You look for all different groups. Which options do you try, and which
    do you skip?
  groups:
    Try it:
    - The second 2, after the first 2 was taken
    - The first 3, after both 2 were taken
    Skip it:
    - The second 2, on a level where a 2 was tried
    - The second 3, on a level where a 3 was tried
  replies:
  - piece: The second 2, after the first 2 was taken
    note: This is a new level. Without it, no group has two boxes of 2 kg.
  - piece: The first 3, after both 2 were taken
    note: No 3 was tried on this level yet.
  - piece: The second 2, on a level where a 2 was tried
    note: It would bring the same groups again.
  - piece: The second 3, on a level where a 3 was tried
    note: It would bring the same groups again.
  reference_answer: 'Tried on this level: skip. Taken on the level before: go on.'
  difficulty: 2
- key: equal-options-once-solve-4
  concept: equal-options-once
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Return each different row of letters once. `rows_of('aab')` returns `['aab', 'aba', 'baa']`. The order
    counts here, so the search does not look only forward. Complete the code.
  code: true
  text: |-
    def rows_of(tiles):
        if not tiles: return ['']
        found, tried = [], set()
        for i, tile in enumerate(tiles):
            if {{tile in tried}}: continue
            {{tried.add(tile)}}
            for rest in rows_of({{tiles[:i] + tiles[i + 1:]}}):
                found.append(tile + rest)
        return found
  decoys:
  - tile in found
  - found.append(tile)
  - tiles[i + 1:]
  replies:
  - piece: tile in found
    gap: 1
    note: '`found` holds whole rows, and not the letters tried here. For `''aa''` this returns `[''aa'', ''aa'']`.'
  - piece: found.append(tile)
    gap: 2
    note: One letter is not a finished row. For `'a'` this returns `['a', 'a']`.
  - piece: tiles[i + 1:]
    gap: 3
    note: Then the letters before this one get lost. For `'ab'` this returns `['ab', 'b']`.
  reference_answer: Each call has its own set `tried`. So a second a is skipped on this level, but not on the next
    one.
  difficulty: 2
- key: equal-options-once-solve-5
  concept: equal-options-once
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A search leaves out a branch. Why?
  groups:
    It would only repeat results:
    - A tile with this letter stood here before
    - The second of two equal coins is next in line
    It cannot reach any result:
    - The lorry is already over its limit
    - Four seats are open, and three people are left
  replies:
  - piece: A tile with this letter stood here before
    note: The branch might be fine, but you have seen all its results.
  - piece: The second of two equal coins is next in line
    note: The first coin has already brought everything that this one can bring.
  - piece: The lorry is already over its limit
    note: More boxes only make it worse. No result lies below.
  - piece: Four seats are open, and three people are left
    note: However you go on, one seat stays empty.
  reference_answer: To skip equal options avoids repeats. To cut a hopeless branch saves useless work.
  difficulty: 3
- key: equal-options-once-solve-6
  concept: equal-options-once
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: 'A shop window shows four flower pots in a row: two red ones and two yellow ones. Pots with the same colour
    look the same. How many different windows are possible?'
  answer: 6
  tolerance: 0
  reference_answer: RRYY, RYRY, RYYR, YRRY, YRYR and YYRR. For the first place, there are only two colours to try,
    and not four pots.
  difficulty: 3
- key: instant-rule-check-do-1
  concept: instant-rule-check
  kind: check
  dimension: application
  format: blanks
  prompt: 'Taken so far: Ito at 1, room 4 at 1, Paz at 2, room 4 at 2. The next lesson is with Ito in room 5. Find
    an hour and note it.'
  text: |-
    Hour 1 is not possible, because of {{Ito}}
    Hour 2 is {{free}} for this lesson
    Add two entries: Ito at 2, and {{room 5}} at 2
    If the plan ends in a dead end, {{remove}} both again
  decoys:
  - room 4
  - taken
  - keep
  replies:
  - piece: room 4
    gap: 1
    note: Room 4 is taken, but this lesson is in room 5.
  - piece: taken
    gap: 2
    note: At 2, only Paz and room 4 are taken. This lesson needs neither.
  - piece: room 4
    gap: 3
    note: Which room does this lesson use?
  - piece: keep
    gap: 4
    note: Then hour 2 would look taken, although no lesson is there.
  reference_answer: Two looks for each hour, and the undo removes exactly the two entries that you added.
  difficulty: 2
- key: instant-rule-check-do-2
  concept: instant-rule-check
  kind: check
  dimension: application
  format: order
  prompt: Give each lesson an hour from 0 on, so that nobody is needed twice at the same time. `plan([['Ito', 'room
    4'], ['Paz', 'room 4']], 2, set())` returns `[0, 1]`. If no hour works, the loop ends, and the result is `None`.
    Put the lines in order. Two lines are left over.
  code: true
  items:
  - 'def plan(lessons, hours, busy):'
  - '    if not lessons: return []'
  - '    for hour in range(hours):'
  - '        new = {(who, hour) for who in lessons[0]}'
  - '        free = not new & busy'
  - '        rest = plan(lessons[1:], hours, busy | new) if free else None'
  - '        if rest is not None: return [hour] + rest'
  decoys:
  - '        if rest: return [hour] + rest'
  - '        new = {(who, 0) for who in lessons[0]}'
  replies:
  - piece: '        if rest: return [hour] + rest'
    note: After the last lesson, `rest` is an empty list, and this counts as false. For `[['Ito']]` and one hour
      this returns `None`.
  - piece: '        new = {(who, 0) for who in lessons[0]}'
    note: The entry must hold the hour that you try. For `[['Ito'], ['Ito']]` and two hours this returns `None`.
  reference_answer: Here `busy | new` makes a new set for the next call. So nothing must be undone, but each call
    copies the set.
  difficulty: 2
- key: instant-rule-check-do-3
  concept: instant-rule-check
  kind: check
  dimension: application
  format: choice
  prompt: 'A new rule for the timetable: a class has maths, or any other subject, only once a day. Which entry do
    you keep in the set?'
  options:
  - text: (class, day, subject)
    correct: true
  - text: (class, day)
    note: Then a class could have only one lesson a day.
  - text: (class, subject)
    note: Then a class could have maths only once a week.
  reference_answer: Ask what may not come twice together. The hour does not matter for this rule.
  difficulty: 2
- key: instant-rule-check-solve-4
  concept: instant-rule-check
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each guest names the seats they like, and each seat is used once. In how many ways can all sit? `seatings([[1,
    2], [2, 3], [3, 1]], set())` should be `2`, but it returns `3`. Find the line and repair it.
  code: true
  lines:
  - 'def seatings(likes, taken):'
  - '    if not likes: return 1'
  - '    total = 0'
  - '    for seat in set(likes[0]) - taken:'
  - '        taken.add(seat)'
  - '        total += seatings(likes[1:], taken)'
  - '        taken.clear()'
  - '    return total'
  wrong: 6
  fix: '        taken.remove(seat)'
  decoys:
  - '        taken.add(seat)'
  - '        taken.remove(likes[0][0])'
  replies:
  - piece: '        taken.add(seat)'
    note: Then the seat stays taken for ever. For `[[1, 2], [1]]` this returns `0`.
  - piece: '        taken.remove(likes[0][0])'
    note: This always removes the first seat on the list, and not the one that was tried. With `[[1, 2]]` it stops
      with a `KeyError`.
  reference_answer: '`clear` also removes the seats of the guests before. The undo removes exactly what this choice
    has added.'
  difficulty: 2
- key: instant-rule-check-solve-5
  concept: instant-rule-check
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A search checks a rule at each step. What must it carry along to check it with one look?
  groups:
    A set of what is taken:
    - Each seat is used at most once
    - No two shops in a street have the same name
    A number so far:
    - The lift carries at most 900 kg
    - A trip may cost at most 300 euros
  replies:
  - piece: Each seat is used at most once
    note: The question is whether *this* seat was used.
  - piece: No two shops in a street have the same name
    note: The question is whether *this* name was used.
  - piece: The lift carries at most 900 kg
    note: Which people are in it does not matter. Only the sum counts.
  - piece: A trip may cost at most 300 euros
    note: You need only what has been spent so far.
  reference_answer: '"Not twice" asks for a set. "At most this much" asks for a sum. Both must be undone.'
  difficulty: 3
- key: instant-rule-check-solve-6
  concept: instant-rule-check
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At a swimming pool, each free locker has its key on a hook at the desk. A guest goes home, gives the key
    to the wrong person, and it never gets back to the hook. What happens?
  options:
  - text: The locker looks taken, although it is empty
    correct: true
  - text: Two guests get the same locker
    note: That would happen if a key hung there although the locker was in use.
  - text: Nothing, because the locker itself is empty
    note: Nobody looks at the locker. The desk looks only at the hooks.
  reference_answer: One look at the hooks is fast. But it is only right if each change is noted there too.
  difficulty: 3
---

## The same weight, twice {#equal-options-once}
<!-- locator: Idea 1 -->
<!-- concept: equal-options-once -->
<!-- level: beginner -->

Three boxes weigh 2, 2 and 3 kg. Sam lists all pairs: 2 and 2, 2 and 3, 2 and 3. The last two are different boxes, but the same **weights**. Mia wants each pair of weights only once.

For the first place in the pair, Sam tries the first 2. Next in line is the second 2. It would bring the same pairs again, so Sam **skips** it.

But after taking one 2, Sam may take the other 2 for the **second** place. That is how 2 and 2 comes about. So the skip counts only for the same place.

It is like two equal keys. If the first does not open this door, the second will not. But the next door is a new question.

<!-- level: intermediate -->

Boxes of 2, 2 and 3 kg give three pairs of boxes, but only two pairs of weights: 2, 2 and 2, 3. Each call of the search fills one place. This is a **level**. **If two options are equal, try only one of them on each level.**

```python
def picks(weights, size):
    weights = sorted(weights)
    n = len(weights)
    found, picked = [], []
    def pick(start):
        if len(picked) == size:
            found.append(picked[:])
            return
        last = None
        for i in range(start, n):
            if weights[i] == last:
                continue
            last = weights[i]
            picked.append(last)
            pick(i + 1)
            picked.pop()
    pick(0)
    return found
```

Sorting puts equal weights side by side. Each call has its **own** `last`, so the next level may use the second 2.

A second equal key is no help at the same door. But at the next door, try it again.

<!-- level: advanced -->

**Another common form** needs no `last`: `if i > start and w[i] == w[i - 1]`. Here `i > start` means "not the first option on this level". With `i > 0`, the skip also hits the next level, and the pair 2, 2 gets lost.

**Why not remove repeats at the end?** A set of results is right too, but slow. Choose 10 of 20 equal boxes: that search finds 184,756 results and keeps one.

**Orders instead of groups:** if the order counts, you cannot look only forward. Then keep a set of the values that were tried on this level.

**Clarify in the round:** Mia says "all pairs". Does she mean boxes or weights? For 2, 2 and 3, show her both results.


## Taken or free? {#instant-rule-check}
<!-- locator: Idea 2 -->
<!-- concept: instant-rule-check -->
<!-- level: beginner -->

Sam plans the lessons of a school. Ms Ito teaches class 7b in room 4 at 9 o'clock. For the next lesson, 9 o'clock may only be used if its teacher, its room and its class are all free.

Sam could go through all lessons planned so far. Instead, Sam keeps a **set** of what is taken: "Ito at 9", "room 4 at 9", "7b at 9". Now three looks are enough, however long the plan is.

Sometimes the plan does not work out, and Sam moves a lesson. Then its entries must **leave** the set again.

A wall calendar is like this: one look says if a day is free. But if a plan is cancelled, you must rub it out yourself.

<!-- level: intermediate -->

A lesson needs a teacher and a room, and both must be free. **Keep everything that is taken in a set. Then one look for each rule is enough.** An entry is a pair, such as `("Ito", 9)`.

```python
def plan(lessons, hours, busy):
    if not lessons:
        return []
    for hour in hours:
        new = {(who, hour) for who
               in lessons[0]}
        if new & busy:
            continue
        busy |= new
        rest = plan(lessons[1:],
                    hours, busy)
        if rest is not None:
            return [hour] + rest
        busy -= new
    return None
```

`new & busy` holds what is in both sets. If it is not empty, the hour is not possible. `|=` puts the entries in, and `-=` takes **the same ones** out when the way was a dead end.

One look at a wall calendar works like this. But when you cancel something, you must rub it out.

<!-- level: advanced -->

**One key for each rule.** Ask: what may not come twice *together*? "A teacher has one lesson at a time" gives (teacher, hour). "Maths only once a day for each class" gives (class, day, subject). If you leave out a part, the rule becomes too strict.

**The undo mirrors the choice.** Remove exactly what you added, and nothing else. An entry that stays behind raises no error. The search only finds too few plans.

**Or hand on a new set:** `busy | new` makes a copy for the next call, so nothing must be undone. But each call then copies the whole set.

**Fast looks do not make the tree small.** Plan the lesson with the fewest free hours first. Then dead ends show early.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Backtracking](https://en.wikipedia.org/wiki/Backtracking), on Wikipedia: searches that give up a choice as soon as it breaks a rule.
- [Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/), by Jeff Erickson, a free textbook: chapter 2 is about backtracking.
- The lesson "Back on the shelf" in [Code Patterns](/pathways/code-patterns) explains choosing, undoing and looking only forward. "Grids with a rule" in this pathway finds the key for a rule.
