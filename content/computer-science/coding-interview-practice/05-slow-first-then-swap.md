---
slug: slow-first-then-swap
title: Slow first, then swap
objectives:
- Write a slow answer that is surely right, and use it to check a faster one
- Find the question that slow code repeats, and replace it with a stored answer
concepts:
- slow-but-right
- repeated-question
exercises:
- key: slow-but-right-recall-1
  concept: slow-but-right
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why can you trust the slow answer?
  typed: true
  text: It tries {{every}} pair, so no pair can be {{forgotten}}.
  decoys:
  - one
  - sorted
  accept:
  - - Every
    - each
    - all
    - every single
    - each single
  - - Forgotten
    - missed
    - left out
    - skipped
    - overlooked
    - lost
  reference_answer: It is not clever, and that is its strength. There is little that can go wrong.
  difficulty: 1
- key: slow-but-right-recall-2
  concept: slow-but-right
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You compare a fast version with the slow one. What kind of lists do you take?
  typed: true
  text: Take {{small}} lists. On large ones, the slow version takes too {{long}}.
  decoys:
  - large
  - few
  accept:
  - - Small
    - short
    - tiny
    - little
  - - Long
    - much time
    - many steps
  reference_answer: A small list is enough to show most mistakes, and you can also check it by hand.
  difficulty: 1
- key: slow-but-right-apply-1
  concept: slow-but-right
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: For 3, 4, 10, 11, 7 your slow code says 4. Your fast code says 2. For the list 3, 4 both say 1. What do
    you do?
  options:
  - text: Look for a mistake in the fast code first
    correct: true
  - text: Use the fast code, because both agree on 3, 4
    note: One example on which they agree is not enough. On the other one they differ.
  - text: Use the fast code, because it was written later
    note: Later does not mean better. The slow code tried every pair.
  reference_answer: Both cannot be right. The simple code that tries everything is the one to trust first.
  difficulty: 2
- key: repeated-question-recall-1
  concept: repeated-question
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which question does the inner loop ask for each board?
  typed: true
  text: How many {{earlier}} boards have the {{remainder}} that I need?
  decoys:
  - longer
  - price
  accept:
  - - Earlier
    - previous
    - former
    - seen
    - other earlier
  - - Remainder
    - rest
    - remainders
  reference_answer: 'Once you can say the question, you know what to store: a count for each remainder.'
  difficulty: 1
- key: repeated-question-recall-2
  concept: repeated-question
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In which order does the fast code work, and why?
  typed: true
  text: First look, then {{store}}. The other way round, a board could find {{itself}}.
  decoys:
  - sort
  - nothing
  accept:
  - - Store
    - save
    - write
    - write down
    - note
    - add
    - update
    - count it
  - - Itself
    - its own note
    - its own entry
  reference_answer: A board of 7 dm needs the remainder 0, and it has the remainder 0 itself.
  difficulty: 1
- key: repeated-question-apply-1
  concept: repeated-question
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two long lists hold names. For each name in list A, slow code reads through list B to see if the name
    is there. What is the repeated question?
  options:
  - text: Is this name in list B?
    correct: true
  - text: How long is list B?
    note: The answer never changes, and nobody has to search for it.
  - text: What is the next name in list A?
    note: The loop simply goes one step on. Nothing is searched there.
  reference_answer: The search through list B is done again for each name. Put the names of B in a set, and each
    question takes one look.
  difficulty: 2
- key: repeated-question-connect-1
  concept: repeated-question
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: For 3, 4, 10, 11, 7 the slow code says 4. A new fast version says 5. What has most likely gone wrong?
  options:
  - text: It stores 7 before it looks, so 7 finds itself
    correct: true
  - text: The slow code has forgotten one of the pairs
    note: It tries all 10 pairs, so nothing is forgotten.
  - text: It looks for equal remainders, such as 3 and 10
    note: Then it would find only 3 and 10, and 4 and 11. It would say 2.
  reference_answer: 'The slow answer shows that something is wrong. The repeated question shows where: at the look
    and the store.'
  difficulty: 3
- key: slow-but-right-do-1
  concept: slow-but-right
  kind: check
  dimension: application
  format: numeric
  prompt: The boards are 5, 9, 14 and 7 dm long. Try every pair. How many pairs add up to a multiple of 7?
  answer: 2
  tolerance: 0
  unit: pairs
  reference_answer: Of the 6 pairs, 5 + 9 = 14 and 14 + 7 = 21 fit.
  difficulty: 2
- key: slow-but-right-do-2
  concept: slow-but-right
  kind: check
  dimension: application
  format: fix
  prompt: '`whole_pairs([3, 4])` must return `1`, but it returns `2`. Find the line and repair it.'
  code: true
  lines:
  - 'def whole_pairs(boards):'
  - '    count = 0'
  - '    for i in range(len(boards)):'
  - '        for j in range(len(boards)):'
  - '            total = boards[i] + boards[j]'
  - '            if total % 7 == 0:'
  - '                count += 1'
  - '    return count'
  wrong: 3
  fix: '        for j in range(i):'
  decoys:
  - '        for j in range(i + 1):'
  - '        for j in range(1, i):'
  replies:
  - piece: '        for j in range(i + 1):'
    note: Now `j` can be equal to `i`, and a board is paired with itself. For `[7]` this returns `1`.
  - piece: '        for j in range(1, i):'
    note: This never uses the first board as a partner. For `[3, 4]` it returns `0`.
  reference_answer: With `range(i)`, each board meets only the boards before it. So each pair is tried exactly once.
  difficulty: 2
- key: slow-but-right-do-3
  concept: slow-but-right
  kind: check
  dimension: application
  format: sort
  prompt: You have a slow answer that is right. What can you use it for?
  groups:
    A good use:
    - Check fast code on six boards
    - See which work is repeated
    - Show a result before time runs out
    Not a good use:
    - Run it on a million boards
    - Prove that fast code is always right
  replies:
  - piece: Check fast code on six boards
    note: Six boards make only 15 pairs.
  - piece: See which work is repeated
    note: The inner loop shows what is done again for each board.
  - piece: Show a result before time runs out
    note: A slow result that is right is better than half of a clever one.
  - piece: Run it on a million boards
    note: That would be about 500 billion pairs.
  - piece: Prove that fast code is always right
    note: If both agree on some lists, they can still differ on another one.
  reference_answer: On small inputs it is a check and a teacher. It cannot do large inputs, and a check is not a
    proof.
  difficulty: 2
- key: slow-but-right-solve-4
  concept: slow-but-right
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: There can be 100,000 boards. Complete what Sam says aloud.
  text: |-
    I start with {{every pair}}, because that is surely right.
    For 100,000 boards this means about {{5 billion}} steps.
    So I look for a faster way, and use the slow one to {{check}} it.
  decoys:
  - 100,000
  - sort
  replies:
  - piece: 100,000
    gap: 2
    note: That is the number of boards. Each of them is compared with many others.
  - piece: sort
    gap: 3
    note: The slow way does not change the fast one. What can you do with a result you trust?
  - piece: check
    gap: 1
    note: What does the slow way try?
  reference_answer: Say what you do, why it is right, what it costs, and what comes next.
  difficulty: 2
- key: slow-but-right-solve-5
  concept: slow-but-right
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: The task is the longest run of equal letters. Which plan is slow but right?
  options:
  - text: Measure the run from each letter on, keep the longest
    correct: true
  - text: Count each letter, keep the highest count
    note: 'This is wrong for `aabba`: it says 3, and the right answer is 2.'
  - text: Measure only the run at the start of the word
    note: This is quick, but it misses a longer run later on.
  reference_answer: A slow answer may waste work. It may not leave out a case or answer another question.
  difficulty: 3
- key: slow-but-right-solve-6
  concept: slow-but-right
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A shop has a new till that adds up baskets by itself. You want to be sure that it adds up correctly. What
    do you do?
  options:
  - text: Add up a few small baskets by hand and compare
    correct: true
  - text: Add up each basket of the day by hand as well
    note: This is sure, but it never ends. Then you would not need the till.
  - text: Compare it with a second new till of the same kind
    note: Both could make the same mistake.
  reference_answer: The slow way that you trust checks the fast one, on a few small cases.
  difficulty: 3
- key: repeated-question-do-1
  concept: repeated-question
  kind: check
  dimension: application
  format: blanks
  prompt: The boards are 3, 4, 10, 11, 7, and pieces are 7 dm long. The fast code has come to 11. Complete the notes.
  text: |-
    11 leaves the remainder {{4}}.
    So it needs an earlier board with remainder {{3}}.
    So far, {{2}} boards have that remainder.
  decoys:
  - '1'
  - '7'
  replies:
  - piece: '1'
    gap: 3
    note: Look at 3 and at 10. Both leave the remainder 3.
  - piece: '7'
    gap: 1
    note: Take one piece of 7 dm away from 11 dm. What is left?
  - piece: '7'
    gap: 2
    note: 4 and 7 make 11, and that is no multiple of 7.
  - piece: '4'
    gap: 2
    note: 4 and 4 make 8, and that is no multiple of 7.
  reference_answer: 11 = 7 + 4, and 4 + 3 = 7. The boards 3 and 10 fit, so `count` grows by 2 at once.
  difficulty: 2
- key: repeated-question-do-2
  concept: repeated-question
  kind: check
  dimension: application
  format: order
  prompt: '`whole_pairs([3, 4, 10, 11, 7])` returns `4`. Put the lines of the fast version in order. One line is
    left over.'
  code: true
  items:
  - 'def whole_pairs(boards):'
  - '    seen, count = {}, 0'
  - '    for board in boards:'
  - '        rest, need = board % 7, -board % 7'
  - '        count += seen.get(need, 0)'
  - '        seen[rest] = seen.get(rest, 0) + 1'
  - '    return count'
  decoys:
  - '        seen[need] = seen.get(need, 0) + 1'
  replies:
  - piece: '        seen[need] = seen.get(need, 0) + 1'
    note: Store what the board *has*, not what it needs. For `[3, 4, 10, 11, 7]` this returns `2`.
  - piece: '        seen[rest] = seen.get(rest, 0) + 1'
    before: '        count += seen.get(need, 0)'
    note: Here a board of 7 finds itself. For `[3, 4, 10, 11, 7]` this returns `5`.
  reference_answer: Look first, then store. Then the note holds earlier boards only.
  difficulty: 2
- key: repeated-question-do-3
  concept: repeated-question
  kind: check
  dimension: application
  format: choice
  prompt: By mistake, some code stores each board before it looks. The list has only one board, of 7 dm. What does
    the code return?
  options:
  - text: '1'
    correct: true
  - text: '0'
    note: That is the right answer. But this code has already stored the 7 when it looks for a remainder of 0.
  - text: '7'
    note: The code counts pairs. It does not add up lengths.
  reference_answer: The board has the remainder 0 and needs the remainder 0. It finds itself and counts as a pair.
  difficulty: 2
- key: repeated-question-solve-4
  concept: repeated-question
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '`whole_pairs([3, 4])` must return `1`, but it returns `0`. Find the line and repair it.'
  code: true
  lines:
  - 'def whole_pairs(boards):'
  - '    seen, count = {}, 0'
  - '    for board in boards:'
  - '        rest, need = board % 7, -board % 7'
  - '        count += seen.get(rest, 0)'
  - '        seen[rest] = seen.get(rest, 0) + 1'
  - '    return count'
  wrong: 4
  fix: '        count += seen.get(need, 0)'
  decoys:
  - '        count = seen.get(need, 0)'
  - '        count += 1 if need in seen else 0'
  replies:
  - piece: '        count = seen.get(need, 0)'
    note: This forgets the pairs found before. For `[3, 4, 7]` it returns `0`.
  - piece: '        count += 1 if need in seen else 0'
    note: This counts one partner at most. For `[3, 10, 4]` it returns `1`, but 4 fits with both.
  reference_answer: The board asks for the remainder it needs. Its own remainder is what it leaves for later boards.
  difficulty: 2
- key: repeated-question-solve-5
  concept: repeated-question
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A list of 10,000 orders is read once. Which question comes again for each order, so that a stored answer
    helps?
  groups:
    Comes again for each order:
    - Which customer has this number?
    - How many earlier orders came from this town?
    Asked once:
    - How many orders are there?
    - What is the date of the first order?
  replies:
  - piece: Which customer has this number?
    note: Each order has a customer number. Without a note, you search the customers 10,000 times.
  - piece: How many earlier orders came from this town?
    note: Without a note, you read all earlier orders each time.
  - piece: How many orders are there?
    note: One answer for the whole list. Nothing is repeated.
  - piece: What is the date of the first order?
    note: One look at the start of the list is enough.
  reference_answer: Storing pays when the same kind of question returns with another key.
  difficulty: 3
- key: repeated-question-solve-6
  concept: repeated-question
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At a bus stop, everybody asks the driver when the last bus leaves. So the driver puts up a sign. Today
    the timetable changes. What now?
  options:
  - text: Change the sign as soon as the timetable changes
    correct: true
  - text: Leave the sign, because one look is quick
    note: The look is quick, but the answer is now wrong.
  - text: Take the sign away and answer each person again
    note: This is always right, but all the repeated work is back.
  reference_answer: A stored answer saves work only if it stays up to date. The fast code changes `seen` after each
    board for the same reason.
  difficulty: 3
---

## Try every pair {#slow-but-right}
<!-- locator: Idea 1 -->
<!-- concept: slow-but-right -->
<!-- level: beginner -->

Mia has five boards. They are 3, 4, 10, 11 and 7 dm long. She lays two of them end to end and cuts pieces of 7 dm. How many pairs leave nothing over?

Sam starts with the slow way: try every pair. There are 10 pairs, and 4 of them fit. This is **slow but right**: not clever, but nothing can be forgotten.

Ben has a faster idea, and it says 2. Now Sam knows that Ben's idea is wrong.

Imagine a jar of beans. Before you trust a clever guess, count a small jar bean by bean. For a huge jar you would never finish, so take a small one.

<!-- level: intermediate -->

The task: count the pairs of boards whose lengths add up to a multiple of 7. The boards are 3, 4, 10, 11, 7.

```python
def whole_pairs(boards):
    count = 0
    for i in range(len(boards)):
        for j in range(i):
            total = boards[i]
            total += boards[j]
            if total % 7 == 0:
                count += 1
    return count
```

A **slow but right** answer tries everything that the task allows. Here that is 10 pairs, and 4 fit. It gives you three things: a result to show, a check for faster code, and a place to look for repeated work.

Counting a jar bean by bean is just as sure. But for a huge jar it never ends, so compare on small inputs.

<!-- level: advanced -->

Say it as a decision: "I start with every pair, because that is surely right. For 100,000 boards it is too slow, so I will improve it." If the limit is small, you are already done. If time is short, say the slow way aloud and do not write it.

With a computer, compare both versions on many small random lists:

```python
for _ in range(1000):
    size = random.randint(0, 6)
    boards = [random.randint(1, 19)
              for _ in range(size)]
    right = whole_pairs(boards)
    assert fast(boards) == right
```

Is the slow code always right? No. If `j` runs over all places, each pair counts twice, and 7 is paired with itself. For our five boards that gives 9. So check the slow code by hand once, on a small example.


## One question, asked again {#repeated-question}
<!-- locator: Idea 2 -->
<!-- concept: repeated-question -->
<!-- level: beginner -->

Look at what the slow way does. For each new board, it reads all earlier boards again.

Take the board of 10 dm. After one piece of 7 dm, 3 dm are left over. So it needs a partner that leaves 4 dm. The slow way asks: "How many earlier boards leave 4?" Then comes the next board, and it asks the same kind of question again.

Think of a clerk who hears one question all day. At some point the clerk writes the answer on the wall.

Sam does the same. Sam keeps a note for each remainder: how many boards had it so far. Now the **repeated question** takes one look.

<!-- level: intermediate -->

For each board, the inner loop asks: "How many **earlier** boards have the **remainder** I need?" It answers from scratch each time. That is a **repeated question**. Store the answers, and look them up:

```python
def whole_pairs(boards):
    seen, count = {}, 0
    for board in boards:
        rest = board % 7
        need = -board % 7
        count += seen.get(need, 0)
        old = seen.get(rest, 0)
        seen[rest] = old + 1
    return count
```

`rest` is what is left over, and `need` is what is missing to the next multiple of 7. For 10 they are 3 and 4. `get(need, 0)` gives 0 if there is no note yet. First look, then store, or a board could find itself.

For 1,000 boards, 499,500 looks at boards become 1,000 looks at `seen`.

A clerk writes a common answer on the wall. But an old note can be wrong, so `seen` must change with each board.

<!-- level: advanced -->

To find the question, say what the inner loop is for. Then check three things:

- **Is there an exact key?** "The remainder I need" is one value. "How many earlier boards are shorter?" has no single key, so a dictionary does not help at once.
- **What does the note cost?** Here there are at most 7 remainders. In other tasks the note can grow as long as the input. You pay with memory for time.
- **When is it out of date?** Here, after each board.

In Code Patterns you looked up one missing price. Here the key is not the length but the remainder, so one look can find many partners at once.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Brute-force search](https://en.wikipedia.org/wiki/Brute-force_search), on Wikipedia: trying everything, and when that is a good idea.
- [Space-time tradeoff](https://en.wikipedia.org/wiki/Space%E2%80%93time_tradeoff), on Wikipedia: spending memory to save time.
- [Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries), in the Python tutorial.
- The lesson "The directory of values" in [Code Patterns](/pathways/code-patterns) looks up one missing price. "Numbers that go round" in [Discrete Mathematics](/pathways/discrete-mathematics) explains remainders.
