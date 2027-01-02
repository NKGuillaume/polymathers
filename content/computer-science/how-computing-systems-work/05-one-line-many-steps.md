---
slug: one-line-many-steps
title: One line, many small steps
objectives:
- Name the small steps behind one line of a program
- Work out what is stored if a line is interrupted
- Follow a call to a function and back to the place it left
concepts:
- steps-behind-a-line
- return-to-the-caller
exercises:
- key: steps-behind-a-line-do-1
  concept: steps-behind-a-line
  kind: check
  dimension: comprehension
  format: choice
  prompt: A café has 8 free chairs. Somebody takes 2 of them, and the program runs `chairs = chairs - 2`. The power
    fails after the subtraction, but before the result is stored. Which number is stored now?
  options:
  - text: '6'
    note: The machine had worked out 6, but the last step was missing. Nothing has stored it.
  - text: '8'
    correct: true
  - text: '2'
    note: 2 is the number that is taken away. It is part of the line, not a result.
  reference_answer: The stored number changes only in the last step. Until then, it is still the old 8.
  difficulty: 1
- key: steps-behind-a-line-do-2
  concept: steps-behind-a-line
  kind: check
  dimension: application
  format: order
  prompt: A gym has 5 free lockers. Program A runs `free = free - 1`. Right after it has read `free`, it is interrupted.
    Program B now runs the same line from start to end. Then A goes on. Put the steps in order.
  items:
  - A reads 5
  - B reads 5
  - B stores 4
  - A works out 5 - 1 with its old 5
  - A stores 4 again
  replies:
  - piece: B reads 5
    before: A reads 5
    note: A is the program that gets interrupted, so it starts first.
  - piece: A works out 5 - 1 with its old 5
    before: B stores 4
    note: A is interrupted right after it has read the number. B finishes its line first.
  reference_answer: Two lockers are taken, but the stored number is 4 and not 3. A has worked with a value that
    was out of date.
  difficulty: 2
- key: steps-behind-a-line-do-3
  concept: steps-behind-a-line
  kind: check
  dimension: application
  format: blanks
  prompt: Two tills share the number `points`, which is 50. Till A runs `points = points + 10`, and till B runs
    `points = points + 5`. Both read `points` before either of them stores a result.
  text: 'Till A stores {{60}}.


    Then till B stores {{55}}.


    Without the interruption, the end would be {{65}}.'
  decoys:
  - '50'
  - '15'
  replies:
  - piece: '65'
    gap: 2
    note: Till B has read 50, not 60. It does not look again before it stores.
  - piece: '55'
    gap: 3
    note: This is what is left if the 10 points are lost. Add up both changes.
  - piece: '60'
    gap: 3
    note: This is what is left if the 5 points are lost. Add up both changes.
  - piece: '50'
    gap: 1
    note: 50 is the number before the change. Till A stores its result.
  - piece: '15'
    gap: 3
    note: 15 is the sum of the two changes. The 50 from before is still there.
  reference_answer: Till B adds 5 to the 50 that it has read. So the 10 points of till A are lost.
  difficulty: 3
- key: return-to-the-caller-do-1
  concept: return-to-the-caller
  kind: check
  dimension: comprehension
  format: choice
  prompt: Look at `total = 20 + shipping(4) + 5` again. The function has just returned 11. Where does the program
    go on?
  options:
  - text: At the start of the same line
    note: Then it would call `shipping` again, and again, without an end.
  - text: At the next line
    note: Then nobody would add the 5, and `total` would never get its value.
  - text: In the middle of the same line
    correct: true
  reference_answer: The program goes back to the place that it left. There, it still has to add 20, 11 and 5.
  difficulty: 1
- key: return-to-the-caller-do-2
  concept: return-to-the-caller
  kind: check
  dimension: application
  format: blanks
  prompt: "A program runs these lines:\n\n```python\ndef double(n):\n    return 2 * n\n\nx = double(3) + double(10)\n\
    print(x)\n```"
  text: 'The first call comes back with {{6}}.


    The program keeps it and makes the second call, which comes back with {{20}}.


    So it prints {{26}}.'
  decoys:
  - '13'
  - '10'
  replies:
  - piece: '20'
    gap: 3
    note: This is the result of the second call only. The program has kept the first result.
  - piece: '13'
    gap: 3
    note: 13 is 3 + 10. Use what the calls return.
  - piece: '10'
    gap: 2
    note: 10 is what goes into the second call. What comes out?
  reference_answer: Both calls use the same function, but each of them comes back to its own place in the line.
  difficulty: 2
- key: return-to-the-caller-do-3
  concept: return-to-the-caller
  kind: check
  dimension: application
  format: order
  prompt: "A program runs these lines:\n\n```python\ndef area(a, b):\n    return a * b\n\nprint(\"Area:\", area(3,\
    \ 4))\n```\n\nPut the steps of the last line in order. One piece does not belong."
  items:
  - Note the place inside the `print` line
  - Go to `area` with 3 and 4
  - Work out 12
  - Go back to the noted place
  - 'Print "Area: 12"'
  decoys:
  - Start the `print` line from its beginning
  replies:
  - piece: Start the `print` line from its beginning
    note: Then `area` would be called again. The program goes on where it left the line.
  - piece: Go to `area` with 3 and 4
    before: Note the place inside the `print` line
    note: Once the program has left, it cannot see any more where it was.
  reference_answer: The note is made before the program leaves. The result of the call is then used in the middle
    of the line.
  difficulty: 2
- key: steps-behind-a-line-recall-1
  concept: steps-behind-a-line
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: 'The line `n = n + 1` takes three steps: {{read}} the old value, add 1, and {{store}} the new value.'
  decoys:
  - print
  - delete
  replies:
  - piece: print
    gap: 2
    note: Printing shows a value on the screen. It does not keep it.
  - piece: delete
    gap: 1
    note: The old value is still needed for the sum.
  typed: true
  accept:
  - - Read
    - READ
    - load
    - Load
    - LOAD
    - fetch
    - Fetch
    - FETCH
    - get
    - Get
    - GET
    - look up
    - Look up
    - take
    - Take
    - TAKE
    - retrieve
    - Retrieve
    - RETRIEVE
  - - Store
    - STORE
    - save
    - Save
    - SAVE
    - write
    - Write
    - WRITE
    - write back
    - Write back
    - put back
    - Put back
    - keep
    - Keep
    - KEEP
    - record
    - Record
    - RECORD
  reference_answer: The stored value changes only in the last step.
  difficulty: 1
- key: steps-behind-a-line-recall-2
  concept: steps-behind-a-line
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program runs the line `n = n + 1`. At which moment can something else happen?
  options:
  - text: Before or after the line, but never during it
    note: The line looks like one action, but the machine needs several steps for it.
  - text: Between two of the steps behind the line
    correct: true
  - text: Only if the line contains a mistake
    note: A correct line is carried out in several steps too.
  reference_answer: One line is several steps. Between two of them, the power can fail or another program can run.
  difficulty: 1
- key: steps-behind-a-line-apply-1
  concept: steps-behind-a-line
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A counter shows 100. Three programs each run `count = count + 1` at the same time. All three read the
    counter before any of them stores a result. What does the counter show at the end?
  answer: 101
  reference_answer: Each program has read 100, so each of them stores 101. Two of the three changes are lost.
  difficulty: 2
  tolerance: 0
- key: steps-behind-a-line-apply-2
  concept: steps-behind-a-line
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: "A concert has 1 seat left. Two people press \"buy\" in the same second, and both get a ticket. The program\
    \ has these two lines:\n\n```text\nif seats > 0:\n    seats = seats - 1\n```\n\nWhat happened?"
  options:
  - text: The test in the first line should be `seats >= 0`.
    note: Then the program would sell a ticket even if no seat is left.
  - text: The subtraction gave a wrong result.
    note: 1 - 1 is 0, and that is right. Look at the moment when each program read the number.
  - text: Both programs read 1 before a 0 was stored.
    correct: true
  reference_answer: Between the test in the first line and the store in the second, the other program ran too. Both
    of them saw one free seat.
  difficulty: 3
- key: steps-behind-a-line-distinguish-1
  concept: steps-behind-a-line
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A counter is sometimes wrong. It can be a plain mistake in the code, or an interruption between two steps.
    Sort the signs.
  groups:
    Plain mistake:
    - It is wrong each time, also with one user
    - It is wrong by the same amount in every test
    Interruption:
    - It is wrong only now and then, on busy days
    - Two changes at once, and only one is kept
  replies:
  - piece: It is wrong each time, also with one user
    note: An interruption by another user is not possible here.
  - piece: It is wrong by the same amount in every test
    note: What happens in the same way each time does not depend on the moment.
  - piece: It is wrong only now and then, on busy days
    note: On busy days, two programs often run at the same moment.
  - piece: Two changes at once, and only one is kept
    note: Each program alone does the right thing here.
  reference_answer: A plain mistake shows up every time. An interruption depends on the exact moment, so it is hard
    to repeat in a test.
  difficulty: 3
- key: steps-behind-a-line-transfer-1
  concept: steps-behind-a-line
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: Ana and Ben edit the same page of a club website. Ana opens it at 10:00, and Ben at 10:01. Ana saves at
    10:05, and Ben at 10:06. Now the text by Ana is gone. Which change to the website prevents this?
  options:
  - text: Saving is made so fast that it takes less than one second.
    note: The trouble is not the time for saving. Ben opened the page before Ana saved.
  - text: The website shows who saved the page last, and at what time.
    note: Then Ana knows who it was, but her text is still gone.
  - text: A save is refused if the page has changed since it was opened.
    correct: true
  reference_answer: Open, edit and save are three steps, like read, add and store. Ben worked with an old page,
    so the website has to check this before it stores his.
  difficulty: 4
- key: return-to-the-caller-recall-1
  concept: return-to-the-caller
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: Before a call leaves its place, the machine notes where to go on later. This note is called the return {{address}}.
  decoys:
  - value
  - line
  replies:
  - piece: value
    gap: 1
    note: The return value is the result that the function brings back. Here, you need the word for the place.
  - piece: line
    gap: 1
    note: The place can be in the middle of a line.
  typed: true
  accept:
  - - Address
    - ADDRESS
    - adress
    - Adress
    - ADRESS
    - addresses
    - Addresses
    - ADDRESSES
  reference_answer: Each call has a return address of its own, because a function can be called from many places.
  difficulty: 1
- key: return-to-the-caller-recall-2
  concept: return-to-the-caller
  kind: end_check
  stage: recall
  dimension: recall
  format: fix
  prompt: Somebody explains how a call works. Find the wrong sentence and repair it.
  lines:
  - The program leaves the place where it is.
  - The function does its work.
  - The program goes on at the next line.
  - It uses the result there.
  wrong: 2
  fix: The program goes on at the place it left.
  decoys:
  - The program goes on at the start of the line.
  - The program goes on at the end of the function.
  replies:
  - piece: The program goes on at the start of the line.
    note: Then it would make the same call again and again.
  - piece: The program goes on at the end of the function.
    note: There, the function has just finished. The result is needed where the call was made.
  reference_answer: A call can stand in the middle of a line, and the rest of this line still has to be done.
  difficulty: 2
- key: return-to-the-caller-apply-1
  concept: return-to-the-caller
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: "What does this program print?\n\n```python\ndef add_fee(n):\n    return n + 3\n\nx = add_fee(10) * 2\n\
    print(add_fee(x) - 1)\n```"
  answer: 28
  reference_answer: The first call brings back 13, and the line goes on with 13 * 2 = 26. The second call brings
    back 29, and 29 - 1 = 28.
  difficulty: 2
  tolerance: 0
- key: return-to-the-caller-apply-2
  concept: return-to-the-caller
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: 'A program stops with an error. The report shows the calls that were open, from the first to the last:


    ```text

    line 12, in main

    line 7, in invoice

    line 3, in tax

    ```


    Which place was waiting for the result of `tax`?'
  options:
  - text: Line 3
    note: This is where the program stopped, inside `tax` itself.
  - text: Line 7
    correct: true
  - text: Line 12
    note: This line was waiting for `invoice`, not for `tax`.
  - text: Line 8
    note: The program goes back to the place of the call first, and this is line 7.
  reference_answer: 'Read the report from the end: `tax` was called by `invoice` in line 7, and `invoice` was called
    in line 12.'
  difficulty: 3
- key: return-to-the-caller-distinguish-1
  concept: return-to-the-caller
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A **jump** goes to a fixed place and forgets where it came from. A **call** comes back to the place it
    left. Sort the cases.
  groups:
    Call:
    - '`area(3, 4)` in the middle of a sum'
    - You look up a word, then finish the sentence
    Jump:
    - At the end of a loop, go to its first line
    - An old web address sends you to the new one
  replies:
  - piece: '`area(3, 4)` in the middle of a sum'
    note: The sum still has to be finished with the result.
  - piece: You look up a word, then finish the sentence
    note: You come back to the place where you stopped.
  - piece: At the end of a loop, go to its first line
    note: The target is always the first line of the loop, wherever the program is.
  - piece: An old web address sends you to the new one
    note: You stay at the new address. Nothing brings you back.
  reference_answer: Ask if there is a way back to the place that was left. A loop goes to its own start, not to
    where somebody called it.
  difficulty: 3
- key: return-to-the-caller-transfer-1
  concept: return-to-the-caller
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: An app asks a computer in another city for a price and waits for the answer. The cable is cut, and no
    answer will ever come. What does the app need that a call inside one program can do without?
  options:
  - text: A time limit, and a plan for "no answer"
    correct: true
  - text: A note of the place where it stopped
    note: It needs this too, but so does every call. The trouble is that nothing ever brings the app back.
  - text: A loop that waits until the answer is there
    note: Then the app waits for ever.
  reference_answer: Inside one program, a call comes back with a result or with an error. Between two machines,
    there may be silence, so the caller has to stop waiting at some point.
  difficulty: 4
- key: return-to-the-caller-connect-1
  concept: return-to-the-caller
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: "In this program, the function changes `total` while the last line is still under way. The word `global`\
    \ allows this.\n\n```python\ntotal = 10\n\ndef price():\n    global total\n    total = 50\n    return 5\n\n\
    total = total + price()\nprint(total)\n```"
  text: 'The last line first reads `total`, which is {{10}}.


    Then it calls `price`. This sets `total` to 50 and comes back with {{5}}.


    The line goes on with the values that it holds, and the program prints {{15}}.'
  decoys:
  - '55'
  - '50'
  replies:
  - piece: '50'
    gap: 1
    note: '`total` is set to 50 only during the call. The line reads it before that.'
  - piece: '55'
    gap: 3
    note: This would be 50 + 5. But the line had read `total` before the call changed it.
  - piece: '50'
    gap: 3
    note: 50 was stored during the call. The last step of the line stores its own result over it.
  - piece: '50'
    gap: 2
    note: 50 is stored in `total`. What does the function return?
  reference_answer: A call is a long stop between two steps of a line. The line has read its value before the stop,
    and it does not read it again.
  difficulty: 4
---

## One line at the car park {#steps-behind-a-line}
<!-- locator: Idea 1 -->
<!-- concept: steps-behind-a-line -->
<!-- level: beginner -->

A car park has 7 free places. A car drives in, and the program at the gate runs one line:

```python
free = free - 1
```

The machine needs three steps for it:

1. Read `free`. It is 7.
2. Subtract 1. That makes 6.
3. Store 6 in `free`.

So **one line is carried out as several smaller steps, and something can happen between two of them.** If the power fails after step 2, the car is inside, but the stored number is still 7.

In a recipe, "add the juice of a lemon" means cut, squeeze and pour. If the phone rings in between, no juice is in the bowl yet.

The picture stops here: the cook still has the juice. After a power cut, the 6 is gone.

<!-- level: intermediate -->

A car park has 7 free places and two gates. Two cars drive in at once. Each gate runs `free = free - 1` on the same number.

**One line is carried out as several smaller steps, and something can happen between two of them.** Here, the steps are read, subtract and store:

| gate A | gate B | stored |
|---|---|---|
| reads 7 | | 7 |
| | reads 7 | 7 |
| stores 6 | | 6 |
| | stores 6 | 6 |

It should be 5. Gate B went on with the old 7.

A recipe has such lines too. "Add the juice of a lemon" means cut, squeeze and pour, and the phone can ring in between.

The picture stops here: a cook who comes back looks into the bowl first. A program does not look again.

<!-- level: advanced -->

**See the steps.** For `free = free - 1`, the Python module `dis` shows `LOAD_NAME`, `LOAD_CONST`, `BINARY_OP` and `STORE_NAME`. Below them are the instructions of the processor.

**When is it dangerous?** The system interrupts programs all the time, but it saves their values and brings them back. The danger is a second user of the half-finished result: another program, or the same one after a crash.

**The way out** is a step that nothing can interrupt. This is called **atomic**. A lock makes others wait. A database puts several changes into one transaction.

**Where the picture breaks down:** a cook does one step after the other. A modern processor works on several at once.

The idea returns in **Computer Systems**, as a [data race](concept:data-races).


## Over to Ali, and back {#return-to-the-caller}
<!-- locator: Idea 2 -->
<!-- concept: return-to-the-caller -->
<!-- level: beginner -->

A news presenter reads the news. In the middle of a story, she says: "Over to Ali at the harbour." Ali reports. Then he says: "Back to the studio." The presenter goes on with exactly the next word of her story.

A program does this when it calls a function:

```python
def shipping(weight):
    return 3 + 2 * weight

total = 20 + shipping(4) + 5
```

`shipping` works out 11. Then the program goes on in the middle of the last line: 20 + 11 + 5 = 36.

So **a call leaves the current place, does its work, and comes back to exactly that place with a result.**

The picture stops here: the presenter remembers her place. A machine has to write it down. This note is the **return address**.

<!-- level: intermediate -->

A shop works out a bill:

```python
def shipping(weight):
    return 3 + 2 * weight

total = 20 + shipping(4) + 5
print(shipping(1))
```

**A call leaves the current place, does its work, and comes back to exactly that place with a result.**

1. The program holds the 20 and meets `shipping(4)`.
2. It notes where to go on. This note is the **return address**.
3. `shipping` returns 11.
4. The program goes on *in the middle of the line*: 20 + 11 + 5 = 36.

The call in the last line comes back to the last line. So each call needs a note of its own.

It is like a news presenter who says "over to Ali at the harbour" and later goes on with her story. But she remembers her place, and a machine has to write it down.

<!-- level: advanced -->

**Where is the note?** Often in memory, on the [call stack](concept:call-stack), and on some processors first in a [register](concept:registers-and-stack-frames).

**A second way back.** An error skips the rest of the line. It goes back from caller to caller until one of them handles it. An error report shows this chain of places.

**Between machines.** A program can also ask another computer and wait. But the other machine can fail, or the answer can get lost. So such a call needs a time limit.

**Where the picture breaks down:** while Ali speaks, the presenter can drink some water. In a plain call, the caller does nothing but wait.

The idea returns in the pathway **Computer Systems**, where you see the note in memory.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [How Computers Work](/pathways/how-computers-work) goes on from here: it shows how a processor fetches one instruction after another. [Computer Systems](/pathways/computer-systems) shows how a call is kept in memory. If functions are new to you, start with [How Programs Work](/pathways/programming-foundations).

- [dis](https://docs.python.org/3/library/dis.html) in the Python documentation: see the steps behind your own lines.
- [The processor's execution of instructions](https://diveintosystems.org/book/C5-Arch/instrexec.html), from the free online textbook Dive into Systems.
