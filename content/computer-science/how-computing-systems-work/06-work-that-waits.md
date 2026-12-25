---
slug: work-that-waits
title: Work that waits for other work
objectives:
- Say how many calls are unfinished at the deepest point
- Work out the memory that waiting calls need
- Choose between recursion and a loop by the shape of the data
concepts:
- cost-of-waiting-calls
- recursion-or-loop
exercises:
- key: cost-of-waiting-calls-do-1
  concept: cost-of-waiting-calls
  kind: check
  dimension: comprehension
  format: choice
  prompt: The folder Work holds two empty folders side by side, Bills and Letters. `size` looks at Bills first.
    Which calls are unfinished while it works on Letters?
  options:
  - text: Work, Bills and Letters
    note: The call for Bills has returned its result. Letters comes after it, not inside it.
  - text: Only Letters
    note: Somebody has to add up the results. Which call is waiting for that?
  - text: Work and Letters
    correct: true
  reference_answer: Bills was finished before Letters began, so its memory is free again. Only the call for Work
    is still waiting.
  difficulty: 1
- key: cost-of-waiting-calls-do-2
  concept: cost-of-waiting-calls
  kind: check
  dimension: application
  format: blanks
  prompt: Folder A holds B, B holds C, and C holds D. The program calls `size` for A. Each unfinished call keeps
    200 bytes.
  text: 'While the program works on D, {{3}} calls are waiting.


    The call for D keeps its values too, so {{4}} calls need memory.


    Together, they keep {{800}} bytes.'
  decoys:
  - '1'
  - '600'
  replies:
  - piece: '1'
    gap: 1
    note: C waits for D. But who waits for C?
  - piece: '4'
    gap: 1
    note: D is not waiting. It is at work.
  - piece: '3'
    gap: 2
    note: The call that is at work needs memory too.
  - piece: '600'
    gap: 3
    note: 600 bytes are for the three waiting calls. The call for D needs memory as well.
  reference_answer: The calls for A, B and C wait, and the call for D runs. 4 x 200 = 800.
  difficulty: 2
- key: cost-of-waiting-calls-do-3
  concept: cost-of-waiting-calls
  kind: check
  dimension: application
  format: sort
  prompt: Each of these programs makes 1,000 calls. How many calls are unfinished at the same time?
  groups:
    About 1,000:
    - 1,000 folders, each inside the one before
    - Each call makes one more call and waits for it
    2 at most:
    - One folder with 999 folders side by side
    - '`main` calls `price` 999 times in a loop'
  replies:
  - piece: 1,000 folders, each inside the one before
    note: The first call can finish only after all the others.
  - piece: Each call makes one more call and waits for it
    note: None of them can finish before the last one.
  - piece: One folder with 999 folders side by side
    note: The outer call waits for one inner folder at a time.
  - piece: '`main` calls `price` 999 times in a loop'
    note: Each call of `price` ends before the next one begins.
  reference_answer: Ask what happens to a call before the next one starts. If it ends, its memory is free again.
  difficulty: 2
- key: recursion-or-loop-do-1
  concept: recursion-or-loop
  kind: check
  dimension: comprehension
  format: choice
  prompt: Which of these contains smaller things of its own kind?
  options:
  - text: A list of 500 names
    note: A name in the list is not a list of names. This is a plain row.
  - text: A menu in which an entry can open another menu
    correct: true
  - text: A line of text with 80 letters and spaces in it
    note: A letter is not a line. This is a plain row, however long it is.
  reference_answer: The inner menu is a menu again, and it can hold more menus. So the same steps fit at every level.
  difficulty: 1
- key: recursion-or-loop-do-2
  concept: recursion-or-loop
  kind: check
  dimension: application
  format: sort
  prompt: Which way suits the job?
  groups:
    Loop:
    - Add up the prices on a receipt
    - Print every line of a letter
    Recursion:
    - Count the files in folders inside folders
    - Show a chat with replies to replies
    - Work out brackets inside brackets
  replies:
  - piece: Add up the prices on a receipt
    note: The prices are a plain row.
  - piece: Print every line of a letter
    note: One line after the other, and no line contains lines.
  - piece: Count the files in folders inside folders
    note: A folder in a folder is a folder again. How deep it goes is not known.
  - piece: Show a chat with replies to replies
    note: A reply can have replies, just like the first message.
  - piece: Work out brackets inside brackets
    note: What stands in the inner brackets is a small calculation of the same kind.
  reference_answer: Ask if a part looks like the whole. If so, the same function can work on the part.
  difficulty: 2
- key: recursion-or-loop-do-3
  concept: recursion-or-loop
  kind: check
  dimension: application
  format: blanks
  prompt: 'The function counts a box and all the boxes in it. Each box is a list of its inner boxes. For example,
    `count([[], []])` returns `3`: the outer box and two empty ones.'
  text: "def count(box):\n    n = {{1}}\n    for inner in box:\n        n = n + {{count(inner)}}\n    return n"
  decoys:
  - '0'
  - count(box)
  - len(inner)
  replies:
  - piece: '0'
    gap: 1
    note: 'Then no call ever counts its own box: `count([[], []])` returns `0`.'
  - piece: count(box)
    gap: 2
    note: The call asks the same question about the same box again. `count([[], []])` stops with a `RecursionError`.
  - piece: len(inner)
    gap: 2
    note: This looks only one step inside, and it does not count the inner box itself. `count([[], []])` returns
      `1`.
  code: true
  reference_answer: Each call counts its own box, and then adds the count for each inner box.
  difficulty: 2
- key: cost-of-waiting-calls-recall-1
  concept: cost-of-waiting-calls
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A program makes calls inside calls. Type the two missing words.
  text: Each call that is not finished keeps its own {{values}}. So the memory grows with the {{depth}} of the calls,
    not with their total number.
  decoys:
  - results
  - time
  replies:
  - piece: results
    gap: 1
    note: An unfinished call has no result yet. What does it need in order to go on?
  - piece: time
    gap: 2
    note: Two programs can take the same time and need very different amounts of memory.
  typed: true
  accept:
  - - Values
    - VALUES
    - value
    - Value
    - VALUE
    - variables
    - Variables
    - VARIABLES
    - variable
    - Variable
    - VARIABLE
    - data
    - Data
    - DATA
    - numbers
    - Numbers
    - NUMBERS
    - local variables
    - Local variables
    - local values
    - Local values
    - notes
    - Notes
    - NOTES
    - state
    - State
    - STATE
  - - Depth
    - DEPTH
    - deepness
    - Deepness
    - DEEPNESS
    - nesting
    - Nesting
    - NESTING
    - level
    - Level
    - LEVEL
    - levels
    - Levels
    - LEVELS
  reference_answer: A call that has finished needs no memory any more. Only the unfinished ones count.
  difficulty: 1
- key: cost-of-waiting-calls-recall-2
  concept: cost-of-waiting-calls
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a call give back the memory for its own values?
  options:
  - text: When it has finished
    correct: true
  - text: When it calls another function
    note: 'At this moment it needs its values most: it has to go on with them later.'
  - text: When the whole program ends
    note: Then a long loop with many calls would fill up the memory.
  reference_answer: After its result has gone back to the caller, nobody needs the values of the call any more.
  difficulty: 1
- key: cost-of-waiting-calls-apply-1
  concept: cost-of-waiting-calls
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A disk has 5,000 folders. The deepest path goes through 12 folders, each inside the one before. A program
    calls itself once for each folder, and an unfinished call keeps 300 bytes. How many bytes do the unfinished
    calls need at most?
  answer: 3600
  reference_answer: 'At most 12 calls are unfinished at once: 12 x 300 = 3,600. The other folders are handled earlier
    or later.'
  difficulty: 2
  tolerance: 0
- key: cost-of-waiting-calls-apply-2
  concept: cost-of-waiting-calls
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A program shows a chat in which people can reply to replies. It calls itself for each reply. It has worked
    for years. Today, it stops with a `RecursionError` on a chat where two people have answered each other 1,500
    times in turn. What is the reason?
  options:
  - text: The chat has too many replies in total.
    note: 1,500 replies to the *same* message would be no problem. They lie side by side.
  - text: Each reply lies inside the one before.
    correct: true
  - text: The program would never have ended.
    note: It would end at the last reply, which has no reply of its own. The memory for waiting calls ran out before
      that.
  reference_answer: 'Reply inside reply, 1,500 deep: that makes 1,500 unfinished calls. Python stops at about 1,000.'
  difficulty: 3
- key: cost-of-waiting-calls-distinguish-1
  concept: cost-of-waiting-calls
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Time and memory are two different costs. Program A makes 500 calls, each inside the one before. Program
    B makes 500 calls, one after the other. Each call does the same small piece of work. What is true?
  options:
  - text: A needs more time and more memory.
    note: Both make 500 calls with the same work. Where would the extra time come from?
  - text: Both need the same time and the same memory.
    note: The work is the same. But how many calls are unfinished at once?
  - text: Both do the same work, but A needs more memory.
    correct: true
  reference_answer: 'The total number of calls decides the work. The number of unfinished calls decides the memory:
    about 500 for A, and 1 or 2 for B.'
  difficulty: 3
- key: cost-of-waiting-calls-transfer-1
  concept: cost-of-waiting-calls
  kind: end_check
  stage: transfer
  setting: incident
  dimension: synthesis
  format: numeric
  prompt: A shop gets 10 orders each second. For each order, its server asks a payment service and keeps 2 MB until
    the answer is there. Usually this takes 1 second. Today, each answer takes 30 seconds. How many MB do the waiting
    orders need, after this has gone on for a few minutes?
  answer: 600
  reference_answer: 'In 30 seconds, 300 orders come in, and none of them has its answer yet: 300 x 2 MB = 600 MB.
    On a normal day, it is 20 MB. The shop did not get more orders. They only wait longer.'
  difficulty: 4
  tolerance: 0
- key: recursion-or-loop-recall-1
  concept: recursion-or-loop
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Two ways to repeat work. Type the two missing words.
  text: For a plain row, use a {{loop}}. For things that contain smaller things of the same kind, use {{recursion}}.
  decoys:
  - copy
  - condition
  replies:
  - piece: copy
    gap: 1
    note: A copy does not repeat any work.
  - piece: condition
    gap: 2
    note: A condition chooses between two ways. It does not repeat anything.
  typed: true
  accept:
  - - Loop
    - LOOP
    - for loop
    - For loop
    - while loop
    - While loop
    - for
    - For
    - FOR
    - loops
    - Loops
    - LOOPS
  - - Recursion
    - RECURSION
    - recursive function
    - Recursive function
    - a recursive function
    - A recursive function
    - recursive calls
    - Recursive calls
    - a recursive call
    - A recursive call
    - recursive
    - Recursive
    - RECURSIVE
    - recursions
    - Recursions
    - RECURSIONS
  reference_answer: Ask if a part looks like the whole.
  difficulty: 1
- key: recursion-or-loop-recall-2
  concept: recursion-or-loop
  kind: end_check
  stage: recall
  dimension: recall
  format: fix
  prompt: Somebody has noted which way suits which job. Find the wrong line and repair it.
  lines:
  - 'Folders inside folders: recursion'
  - 'A row of 10,000 prices: recursion'
  - 'Replies to replies: recursion'
  - 'The lines of a letter: a loop'
  wrong: 1
  fix: 'A row of 10,000 prices: a loop'
  decoys:
  - 'A row of 10,000 prices: calls inside calls'
  - 'A row of 10,000 prices: folders inside folders'
  replies:
  - piece: 'A row of 10,000 prices: calls inside calls'
    note: This is the same as recursion. 10,000 calls would wait at once.
  - piece: 'A row of 10,000 prices: folders inside folders'
    note: Prices in a row do not contain other prices.
  reference_answer: A price does not contain smaller rows of prices. In a plain row, recursion only adds waiting
    calls.
  difficulty: 2
- key: recursion-or-loop-apply-1
  concept: recursion-or-loop
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "What does this program print?\n\n```python\ndef depth(box):\n    deepest = 0\n    for inner in box:\n\
    \        deepest = max(deepest, depth(inner))\n    return deepest + 1\n\nprint(depth([[], [[], []]]))\n```"
  answer: 3
  reference_answer: 'An empty box has the depth 1. The second inner box holds empty ones, so its depth is 2. The
    outer box adds one more: 3.'
  difficulty: 3
  tolerance: 0
- key: recursion-or-loop-apply-2
  concept: recursion-or-loop
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: A colleague adds up 50,000 sales with a function that takes the first sale and calls itself for the rest.
    It worked in a test with 20 sales. What do you say in the review?
  options:
  - text: It is fine, since the test gave the right total.
    note: 20 waiting calls are no problem. How many will wait with 50,000 sales?
  - text: It will add up a wrong total.
    note: The method is right. The program will stop before it reaches a total.
  - text: Use a loop, since the sales are a plain row.
    correct: true
  reference_answer: With 50,000 sales, 50,000 calls would wait for each other. A loop over the row needs one call.
  difficulty: 3
- key: recursion-or-loop-distinguish-1
  concept: recursion-or-loop
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Recursion and a loop inside a loop are easy to confuse. A cinema has 12 rows of seats, and you want to
    count the free seats. What suits this job?
  options:
  - text: Recursion, because the cinema contains rows and these contain seats
    note: A seat does not contain rows or seats. So a part does not look like the whole.
  - text: A loop over the rows, and in it a loop over the seats
    correct: true
  - text: One loop over the 12 rows, which looks at each row once
    note: This would count rows. You have to look at each seat.
  reference_answer: There are always exactly two levels, and they are of different kinds. Recursion is for levels
    of the same kind, when you do not know how many there are.
  difficulty: 3
- key: recursion-or-loop-transfer-1
  concept: recursion-or-loop
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A bicycle is made of parts, and some parts have a parts list of their own. The wheel has one, and so has
    the hub inside the wheel. Only the smallest parts have a price. Which rule finds the cost of the bicycle, however
    deep the lists go?
  options:
  - text: Add up all the prices on the first list.
    note: The wheel has no price on this list. It has a list of its own.
  - text: Go through the first list, then through the list of the wheel.
    note: This stops after two levels. The hub has a list too.
  - text: For each part with a list, use this same rule on its list.
    correct: true
  reference_answer: A part with a list is a small version of the whole bicycle. A part with a price ends the search.
    This is recursion, in a workshop.
  difficulty: 4
- key: recursion-or-loop-connect-1
  concept: recursion-or-loop
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A box holds 100 boxes side by side. One of these holds one more box, and all the others are empty. The
    function `count` from the lesson counts them all, with one call for each box.
  text: 'In all, the program makes {{102}} calls.


    At most {{3}} of them are unfinished at the same time.


    The 100 boxes side by side do not add depth, because a {{loop}} handles them one after the other.'
  decoys:
  - '101'
  - '100'
  - waiting call
  replies:
  - piece: '101'
    gap: 1
    note: 101 are the outer box and the 100 in it. One of them holds another box.
  - piece: '100'
    gap: 2
    note: The boxes side by side are handled one after the other. Each call ends before the next one starts.
  - piece: '102'
    gap: 2
    note: This is the number of all calls. How many of them are unfinished at once?
  - piece: waiting call
    gap: 3
    note: If each of the 100 had a waiting call, the depth would be about 100. What handles a plain row?
  reference_answer: 'The recursion only goes as deep as the boxes do: outer box, inner box, and the one inside it.
    The loop takes care of the long row.'
  difficulty: 4
---

## Three folders deep {#cost-of-waiting-calls}
<!-- locator: Idea 1 -->
<!-- concept: cost-of-waiting-calls -->
<!-- level: beginner -->

A program works out the size of the folder Photos. It holds 5 MB of pictures and the folder 2026, with 2 MB and the folder Beach.

The call for Photos notes "5 so far" and waits for 2026. That call notes "2 so far" and waits for Beach. Now three calls are unfinished.

**Each unfinished call keeps its own values, so deeper calls need more memory.**

For folders *side by side*, each call ends before the next one starts. Then two unfinished calls are the most, even with 1,000 folders.

At a help line, a person asks a colleague, who asks another one. Each keeps your file on the desk.

The picture stops here: people can work meanwhile. A waiting call only waits.

<!-- level: intermediate -->

The folder Photos holds 5 MB and the folder 2026. That one holds 2 MB and the folder Beach, with 9 MB.

```python
def size(folder):
    total = folder["own"]
    for inner in folder["inside"]:
        total = total + size(inner)
    return total
```

While `size` works on Beach, three calls are unfinished:

| call | its own `total` |
|---|---|
| Photos | 5 |
| 2026 | 2 |
| Beach | 9 |

**Each unfinished call keeps its own values, so deeper calls need more memory.** Say one call needs 100 bytes:

- 1,000 folders, each inside the last: 1,000 unfinished calls, 100,000 bytes.
- 999 folders side by side in one: at most 2 unfinished calls, 200 bytes.

Both make 1,000 calls. Only the **depth** differs.

At a help line, each person who asks a colleague keeps your file on the desk. But people can work meanwhile, and a waiting call only waits.

<!-- level: advanced -->

**There is a limit.** The memory for waiting calls is small. Python stops at a depth of about 1,000 with a `RecursionError`.

**Large values add up.** `items[1:]` makes a copy without the first item. With 1,000 items, the waiting calls hold copies of 999, 998, 997 items and so on: 499,500 items in all.

**Between machines.** A shop server waits for a payment service and keeps the data of each open order. If the service gets slow, more orders wait at once, and memory can run out.

**Where the picture breaks down:** a help line can take a new caller. A plain chain of calls handles one question.

The idea builds on the [call stack](concept:call-stack) in the pathway **How Programs Work**.


## A row, or boxes in boxes {#recursion-or-loop}
<!-- locator: Idea 2 -->
<!-- concept: recursion-or-loop -->
<!-- level: beginner -->

A parcel holds two boxes, and one of these holds two more. To count them all, you open a box and do the same with every box inside. A function that calls itself in this way uses **recursion**.

For ten letters in a row, you go from one to the next. This is a **loop**.

**Recursion suits things that contain smaller things of the same kind. A loop suits a plain row.**

So ask: does a part look like the whole? A box in a box does. A letter in a row does not.

The picture stops here: you could also put all boxes on the floor and take one after the other. A program can do that with a loop and a to-do list.

<!-- level: intermediate -->

A parcel holds two boxes, and one of these holds two more. Each box is written as a list of the boxes in it, so an empty box is `[]`.

```python
def count(box):
    n = 1
    for inner in box:
        n = n + count(inner)
    return n

print(count([[], [[], []]]))
```

It prints 5. Each call counts its own box and adds what the inner calls return. An empty box makes no more calls.

**Recursion suits things that contain smaller things of the same kind. A loop suits a plain row.**

It uses both: a loop for the boxes side by side, and recursion for the way inside.

You would open real boxes in this way. But you could also put them all on the floor and take one after the other. A program can do that with a loop and a list of things to do.

<!-- level: advanced -->

**Why not recursion for everything?** On a plain row, each item adds a waiting call. For 10,000 prices, Python would stop.

**Why not a loop for everything?** You have to keep the list of things to do yourself. In recursion, the waiting calls do this for you.

**Where is it used?** For folders in folders, brackets in brackets, parts of a web page in other parts. SQL has recursive queries for tables that point to themselves.

**Where the picture breaks down:** a box cannot lie inside itself. But a web page can link to a page that links back. Then recursion never ends, so note what you have seen.

The idea builds on the [base case](concept:base-case) in **How Programs Work**.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [How Programs Work](/pathways/programming-foundations) teaches recursion from the beginning, in its lesson Recursion. In [Computer Systems](/pathways/computer-systems), you see what one waiting call looks like in memory.

- [Think Python](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: the chapters on recursion, with drawings of the waiting calls.
- [The WITH clause](https://www.sqlite.org/lang_with.html) in the SQLite documentation: recursion in a database.
