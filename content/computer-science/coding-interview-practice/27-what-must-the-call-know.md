---
slug: what-must-the-call-know
title: What must the call know?
objectives:
- Choose the arguments of a call so that stored answers are right and are used again
- Return not only the best value, but also the choices that lead to it
concepts:
- state-in-arguments
- choices-behind-the-answer
exercises:
- key: state-in-arguments-recall-1
  concept: state-in-arguments
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What must the arguments of a call hold, if you want to store its answers?
  typed: true
  text: Everything that the {{rest}} depends on, and {{nothing}} else.
  decoys:
  - past
  - something
  accept:
  - - Rest
    - remaining part
    - remainder
    - rest of the answer
  - - Nothing
    - no more
  reference_answer: How you got here does not matter, if the rest is the same.
  difficulty: 1
- key: state-in-arguments-recall-2
  concept: state-in-arguments
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You store answers under the arguments of the call, but one important fact is missing there. What happens?
  typed: true
  text: Two different questions share the {{same}} note. So some answers are {{wrong}}.
  decoys:
  - longest
  - slow
  accept:
  - - Same
    - one
    - single
  - - Wrong
    - incorrect
    - 'false'
    - not right
  reference_answer: Too much in the arguments makes the code slow. Too little makes it wrong.
  difficulty: 1
- key: state-in-arguments-apply-1
  concept: state-in-arguments
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Pieces of 1, 2 and 3 m sell for 1, 4 and 6 euros. What does a plank of 5 m bring at most?
  answer: 10
  tolerance: 0
  unit: euros
  reference_answer: 2 m and 3 m bring 4 + 6 = 10. The way over 2, 2 and 1 brings only 4 + 4 + 1 = 9.
  difficulty: 2
- key: choices-behind-the-answer-recall-1
  concept: choices-behind-the-answer
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You know the best value, but you also need the choices behind it. What do you store, and what do you do
    at the end?
  typed: true
  text: With each best value, store the {{choice}} that gave it. At the end, walk {{back}} from the full problem.
  decoys:
  - price
  - 'on'
  accept:
  - - Choice
    - cut
    - decision
    - first cut
  - - Back
    - backwards
    - backward
  reference_answer: Each note leads to a smaller problem, until nothing is left.
  difficulty: 1
- key: choices-behind-the-answer-recall-2
  concept: choices-behind-the-answer
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: 'Notes for the first cut: for 1 m it is 1, for 2 m it is 2, for 3 m it is 1, and for 4 m it is 3. Which
    cuts do you read off for a plank of 4 m?'
  typed: true
  text: First {{3}}, and then {{1}}.
  decoys:
  - '4'
  - '2'
  accept:
  - - three
  - - one
  reference_answer: After the cut of 3 m, 1 m is left. So you read the note for 1 m next.
  difficulty: 1
- key: choices-behind-the-answer-apply-1
  concept: choices-behind-the-answer
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Pieces of 1, 2 and 3 m sell for 3, 7 and 8 euros. The best values for 0 to 4 m are 0, 3, 7, 10 and 14
    euros. Nobody noted the cuts. Which first cut gives the 14 for 4 m?
  answer: 2
  tolerance: 0
  unit: m
  reference_answer: '2 m: 7 + 7 = 14. The others give 3 + 10 = 13 and 8 + 3 = 11.'
  difficulty: 2
- key: state-in-arguments-connect-1
  concept: state-in-arguments
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Now a plank may have at most 3 pieces, and you want the cuts as well. Under what do you store the best
    first cut?
  options:
  - text: Under metres left and pieces allowed
    correct: true
  - text: Under the metres left, as before
    note: The best cut can be another one if only one piece is allowed.
  - text: In one list that all the calls write to
    note: Then it also gets the cuts from ways that were tried and lost.
  reference_answer: The choice belongs to the state. So it gets the same key as the best value.
  difficulty: 3
- key: state-in-arguments-do-1
  concept: state-in-arguments
  kind: check
  dimension: application
  format: sort
  prompt: 'You cut a plank to earn as much as possible. New rule: at most 3 cuts. A call must say how much the rest
    can still bring. What belongs in its state?'
  groups:
    Belongs in the state:
    - The metres that are left
    - The number of cuts still allowed
    Does not belong there:
    - The pieces cut so far
    - The money earned so far
    - The price list
  replies:
  - piece: The metres that are left
    note: A longer rest can bring more.
  - piece: The number of cuts still allowed
    note: Without any cut left, the rest must be sold in one piece.
  - piece: The pieces cut so far
    note: They are sold. The rest does not become longer or shorter because of them.
  - piece: The money earned so far
    note: The rest brings the same, whether you have earned 2 or 200 euros.
  - piece: The price list
    note: The rest depends on it, but it is the same in every call. So it does not tell two calls apart.
  reference_answer: 'Ask of each fact: can it change what the rest will bring, and does it differ between calls?'
  difficulty: 2
- key: state-in-arguments-do-2
  concept: state-in-arguments
  kind: check
  dimension: application
  format: fix
  prompt: 'Now at most `parts` pieces may be cut, and a rest may stay unsold. `best(6, 3, {1: 2, 2: 5}, {})` should
    be `15`, but it returns `12`. Find the line and repair it.'
  code: true
  lines:
  - 'def best(left, parts, prices, notes):'
  - '    if left == 0 or parts == 0: return 0'
  - '    key = left'
  - '    if key not in notes:'
  - '        ways = [p + best(left - s, parts - 1, prices, notes)'
  - '                for s, p in prices.items() if s <= left]'
  - '        notes[key] = max(ways, default=0)'
  - '    return notes[key]'
  wrong: 2
  fix: '    key = (left, parts)'
  decoys:
  - '    key = parts'
  - '    key = left + parts'
  replies:
  - piece: '    key = parts'
    note: Then 1 m and 2 m with one piece allowed share a note. For 3 m, 2 pieces and the same prices this returns
      `10`, and right is 7.
  - piece: '    key = left + parts'
    note: 'Two different states can have the same sum. For 4 m, 3 pieces and `{1: 2, 2: 5, 3: 7}` this returns `12`,
      and right is 10.'
  reference_answer: 4 m with one piece allowed and 4 m with two pieces allowed are different questions. The first
    way to 4 m wrote its note for both.
  difficulty: 2
- key: state-in-arguments-do-3
  concept: state-in-arguments
  kind: check
  dimension: application
  format: numeric
  prompt: A plank of 30 m, and at most 5 cuts. The state is (metres left, cuts left). Both go down to 0. How many
    different states can there be at most?
  answer: 186
  tolerance: 0
  unit: states
  reference_answer: 'Metres left: 0 to 30, so 31 values. Cuts left: 0 to 5, so 6 values. 31 x 6 = 186.'
  difficulty: 2
- key: state-in-arguments-solve-4
  concept: state-in-arguments
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Read a book in the fewest minutes. You may leave out chapters, but never two in a row. `skipped` says
    if the last chapter was left out. `least([10, 40, 50, 20], 0, False, {})` returns `60`. Complete the code.
  code: true
  text: |-
    def least(minutes, i, skipped, notes):
        if i == len(minutes): return 0
        key = {{(i, skipped)}}
        if key not in notes:
            notes[key] = minutes[i] + least(minutes, i + 1, {{False}}, notes)
            if not skipped:
                skip = least(minutes, i + 1, {{True}}, notes)
                notes[key] = min(notes[key], skip)
        return notes[key]
  decoys:
  - i
  - skipped
  replies:
  - piece: i
    gap: 1
    note: Then "may leave it out" and "must read it" share one note. For `[10, 40, 50, 20]` this returns `0`.
  - piece: skipped
    gap: 1
    note: Then all chapters share two notes. For `[10, 40, 50, 20]` this returns `20`.
  - piece: skipped
    gap: 2
    note: You have just read this chapter, so it was not left out. For `[10, 40, 50, 20]` this returns `70`.
  - piece: skipped
    gap: 3
    note: Then the next call does not know that this chapter was left out. For `[10, 40, 50, 20]` this returns `0`.
  reference_answer: Whether you may leave out the next chapter depends on the last one. So this must be in the state.
  difficulty: 2
- key: state-in-arguments-solve-5
  concept: state-in-arguments
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A robot walks down through a tower and collects coins. All doors lead down, so it never comes back to
    a room. It starts with 2 keys, and each locked door uses one up. A call says how many coins the rest of the
    way can bring at most. How good are these arguments?
  groups:
    Too little:
    - Only the room
    - Only the number of keys left
    Too much:
    - Room, keys left, and the coins so far
    - Room, keys left, and the number of steps so far
    Just right:
    - Room and keys left
  replies:
  - piece: Only the room
    note: With a key, the robot can go further than without one.
  - piece: Only the number of keys left
    note: From another room, other coins are near.
  - piece: Room, keys left, and the coins so far
    note: The rest brings the same, however many coins the robot has.
  - piece: Room, keys left, and the number of steps so far
    note: No rule limits the steps, so they change nothing below.
  - piece: Room and keys left
    note: They fix which rooms can still be reached.
  reference_answer: Two robots in the same room with the same number of keys have the same way ahead of them.
  difficulty: 3
- key: state-in-arguments-solve-6
  concept: state-in-arguments
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A navigation system for electric cars stores the fastest way from each point to the goal. Charging takes
    time. Which facts must it know at a point?
  options:
  - text: The place and the charge of the battery
    correct: true
  - text: Only the place on the map
    note: With an empty battery, the car must charge first. So the same place can need different times.
  - text: The place, the charge, and all roads driven so far
    note: The roads behind the car do not change the way ahead. Then hardly any stored answer could be used again.
  reference_answer: Two cars at the same place with the same charge have the same way ahead of them.
  difficulty: 3
- key: choices-behind-the-answer-do-1
  concept: choices-behind-the-answer
  kind: check
  dimension: application
  format: blanks
  prompt: 'The notes for the first cut, for lengths from 1 m to 7 m: 1, 2, 3, 2, 2, 3, 2. Read off the cuts for
    a plank of 7 m.'
  text: |-
    The note for 7 m says: cut {{2}} m
    So {{5}} m are left, and the note there says 2 m again
    Now {{3}} m are left, and the next cut takes all of it
    Then {{0}} m are left, and you stop
  decoys:
  - '7'
  - '4'
  replies:
  - piece: '7'
    gap: 1
    note: 7 is the length. The note is the last number in the list.
  - piece: '4'
    gap: 3
    note: Take the cut away from the metres that were left, and not from the 7.
  - piece: '3'
    gap: 2
    note: 7 - 2 is not 3.
  - piece: '2'
    gap: 4
    note: The cut takes all that was left.
  reference_answer: The cuts are 2, 2 and 3. You used only the notes for 7, 5 and 3 m.
  difficulty: 2
- key: choices-behind-the-answer-do-2
  concept: choices-behind-the-answer
  kind: check
  dimension: application
  format: order
  prompt: '`first[n]` is the first cut for a plank of n metres. `read_back([0, 1, 2, 3, 2], 4)` returns `[2, 2]`.
    Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def read_back(first, length):'
  - '    found = []'
  - '    while length > 0:'
  - '        found.append(first[length])'
  - '        length -= first[length]'
  - '    return found'
  decoys:
  - '        length -= 1'
  - '    while length > 1:'
  replies:
  - piece: '        length -= 1'
    note: The next note to read is the one for the metres that are left. For `[0, 1, 2, 3, 2]` and 4 this returns
      `[2, 3, 2, 1]`.
  - piece: '    while length > 1:'
    note: One metre can be left, and it must be cut too. For `[0, 1, 1]` and 2 this returns `[1]`.
  reference_answer: Read a note, take its cut away, and read the note for the rest.
  difficulty: 2
- key: choices-behind-the-answer-do-3
  concept: choices-behind-the-answer
  kind: check
  dimension: application
  format: fix
  prompt: '`first_cuts` should return the first cut for each length from 0 on, and `p` holds the prices. For `first_cuts(4,
    {1: 2, 2: 5, 3: 7, 4: 8})`, it should be `[0, 1, 2, 3, 2]`, but it returns `[0, 0, 0, 0, 2]`. Find the line
    and repair it.'
  code: true
  lines:
  - 'def first_cuts(length, p):'
  - '    best, first = [0], [0]'
  - '    for n in range(1, length + 1):'
  - '        ways = [(p[s] + best[n - s], s) for s in p if s <= n]'
  - '        money, size = max(ways)'
  - '        best.append(money)'
  - '        first.append(n - size)'
  - '    return first'
  wrong: 6
  fix: '        first.append(size)'
  decoys:
  - '        first.append(n)'
  - '        first.append(ways[0][1])'
  replies:
  - piece: '        first.append(n)'
    note: This stores the whole length, as if nothing were ever cut. For length 4 this returns `[0, 1, 2, 3, 4]`.
  - piece: '        first.append(ways[0][1])'
    note: This takes the first way in the list, and not the best one. For length 2 this returns `[0, 1, 1]`.
  reference_answer: The wrong line stores what is left, and not what is cut off.
  difficulty: 2
- key: choices-behind-the-answer-solve-4
  concept: choices-behind-the-answer
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A band may play on evening 1, 2, 3 and so on, but never two evenings in a row. `best[i + 1]` is the most
    money up to evening `i`. Return the evenings of the best plan. If two plans are equal, leave the later evening
    free. `evenings([6, 9, 5])` returns `[1, 3]`. Complete the code.
  code: true
  text: |-
    def evenings(pay):
        best = [0, 0]
        for p in pay: best.append(max(best[-1], best[-2] + p))
        found, i = [], len(pay)
        while i > 0:
            if best[i + 1] == best[i]: {{i -= 1}}
            else:
                found.append(i)
                {{i -= 2}}
        return {{found[::-1]}}
  decoys:
  - i = 0
  - found
  replies:
  - piece: i = 0
    gap: 2
    note: Then the walk stops after one evening. For `[6, 9, 5]` this returns `[3]`.
  - piece: i -= 1
    gap: 2
    note: The evening before must stay free. For `[6, 9, 5]` this returns `[1, 2, 3]`.
  - piece: found
    gap: 3
    note: You walk from the end, so the last evening comes first. For `[6, 9, 5]` this returns `[3, 1]`.
  reference_answer: If the last evening brought nothing new, it was free. Otherwise the band played, and the evening
    before was free.
  difficulty: 2
- key: choices-behind-the-answer-solve-5
  concept: choices-behind-the-answer
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Is the best value enough, or must you store the choices too?
  groups:
    The value is enough:
    - What is the plank worth at most?
    - Can the trip be done in 5 days?
    Store the choices too:
    - Which pieces do I cut?
    - On which days do I drive, and where to?
  replies:
  - piece: What is the plank worth at most?
    note: One number answers this.
  - piece: Can the trip be done in 5 days?
    note: Find the fewest days, and compare with 5.
  - piece: Which pieces do I cut?
    note: The best sum does not name the pieces.
  - piece: On which days do I drive, and where to?
    note: This asks for the plan, and not for its length.
  reference_answer: '"How much" and "how many" ask for a value. "Which" and "where" ask for the choices.'
  difficulty: 3
- key: choices-behind-the-answer-solve-6
  concept: choices-behind-the-answer
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: 'A program looks for the fastest way from A. For each town, it notes from where the best way comes: D
    from B, E from A, B from C, C from A. Put the way from A to D in order.'
  items:
  - A
  - C
  - B
  - D
  decoys:
  - E
  replies:
  - piece: E
    note: E comes from A too, but nothing on the way to D comes from E.
  reference_answer: 'Read from the end: D from B, B from C, C from A. Then turn it round.'
  difficulty: 3
---

## Only what still matters {#state-in-arguments}
<!-- locator: Idea 1 -->
<!-- concept: state-in-arguments -->
<!-- level: beginner -->

A plank is 4 m long. Pieces of 1, 2, 3 and 4 m sell for 2, 5, 7 and 8 euros. The best plan is 2 + 2, for 10 euros.

Sam writes a call that answers: "What do I get for the rest?" Say that 2 m are left. Has Sam cut one piece of 2 m, or two of 1 m? For the rest, this does not matter. Both times, 2 m bring 5 euros.

So the call needs only the **metres left**. This is the **state**. Sam stores the answer once and uses it again.

It is like a note for the next shift: only what they need. But a colleague can ask if something is missing. A call cannot.

<!-- level: intermediate -->

Pieces of 1, 2, 3 and 4 m sell for 2, 5, 7 and 8 euros. What does a plank of 4 m bring at most? The call needs the metres that are left. **The arguments hold everything that the rest of the answer depends on, and nothing else.** This is the **state**.

```python
def best(left, prices, notes):
    if left == 0:
        return 0
    if left not in notes:
        notes[left] = max(
            p + best(left - s,
                     prices, notes)
            for s, p
            in prices.items()
            if s <= left)
    return notes[left]
```

`prices` never changes, so it is not a part of the state.

- **Too little:** two different questions share one note, and some answers are **wrong**.
- **Too much:** with the pieces cut so far, hardly any call comes twice. The answers are right, but it is **slow**.

A note for the next shift works like this. But a colleague can ask back, and a call cannot.

<!-- level: advanced -->

**Two tests for your arguments**

- *Too little?* Can two ways arrive with the same arguments, and need different answers? Then something is missing.
- *Too much?* Take one argument away. Is the rest of the answer still clear? Then leave it out.

**A new rule often adds an argument.** "At most 3 pieces" means that 2 m with one piece allowed and 2 m with three are two questions. The state is now (metres left, pieces allowed).

**The state gives you the cost:** the number of states times the choices in each. For 20 m and four sizes, that is about 80 steps. Without notes, it would be 590,081 calls.

**Use a tuple as the key**, such as `(left, pieces)`. A sum of the two mixes up states.


## Now show me the cuts {#choices-behind-the-answer}
<!-- locator: Idea 2 -->
<!-- concept: choices-behind-the-answer -->
<!-- level: beginner -->

"10 euros," says Sam. Mia asks: "And where do I cut?" The number alone does not say it.

So Sam notes two things for each length: the best money, and the **first cut** that leads to it. For 4 m, this is 10 euros, first cut 2 m. For 2 m, it is 5 euros, first cut 2 m.

Now Sam **walks back**. At 4 m, the note says: cut 2 m. Then 2 m are left. There the note says: cut 2 m. Then nothing is left. The cuts are 2 and 2.

It is like crumbs on a path that show you the way back. But here you leave a crumb at each length, and you follow only some of them.

<!-- level: intermediate -->

10 euros is the best for 4 m, but where do you cut? **Store with each best value the choice that gave it.** Here it is the first cut. **Then walk back and read one choice at a time.**

```python
def cuts(length, p):
    best, first = [0], [0]
    for n in range(1, length + 1):
        money, size = max(
            (p[s] + best[n - s], s)
            for s in p if s <= n)
        best.append(money)
        first.append(size)
    found = []
    while length > 0:
        found.append(first[length])
        length -= first[length]
    return found
```

`p` holds the prices, and `max` compares the money first. For 4 m, `first[4]` is 2. Then 2 m are left, and `first[2]` is 2. So the cuts are 2 and 2.

Crumbs on a path show you the way back, too. But here each length has one, and you follow only some of them.

<!-- level: advanced -->

**Why not store whole lists of cuts?** For 1,000 m in pieces of 1 m, the lists would hold 500,500 cuts in all. One choice for each length is 1,000.

**You can also do without `first`.** At 4 m, ask which piece explains the 10: 5 + `best[2]` = 5 + 5 fits. This saves memory, but tests all choices again on the way back.

**More than one best plan?** Here, 3 m bring 7 euros in one piece, or as 1 + 2. Say aloud which one your code returns. Ask Mia if any of them will do.

**The walk needs the whole table.** If you keep only the last few values to save memory, you know the best number, but not how you got there.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Memoization](https://en.wikipedia.org/wiki/Memoization), on Wikipedia: storing the results of calls under their arguments.
- [Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/), by Jeff Erickson, a free textbook: chapter 3 is about dynamic programming.
- The lesson "Now or later" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains why stored answers help. "A note for every day" in [Code Patterns](/pathways/code-patterns) builds tables.
