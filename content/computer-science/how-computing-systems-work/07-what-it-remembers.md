---
slug: what-it-remembers
title: What it remembers
objectives:
- Tell state from input and from fixed settings
- Explain why the same input can give two answers
- Say what must be saved so that work can go on elsewhere
concepts:
- state-between-steps
- pause-and-resume
exercises:
- key: state-between-steps-do-1
  concept: state-between-steps
  kind: check
  dimension: comprehension
  format: choice
  prompt: The drinks machine has 100 cents in `paid`. Somebody puts in 50 more. What happens?
  options:
  - text: It says "100 to go".
    note: This was the answer to the first coin, when `paid` was 0.
  - text: It gives a drink, and `paid` stays at 150.
    note: Then the next person would get a drink for nothing.
  - text: It gives a drink, and `paid` goes back to 0.
    correct: true
  reference_answer: 100 + 50 = 150 is the price. After the sale, the state must be as it was at the beginning.
  difficulty: 1
- key: state-between-steps-do-2
  concept: state-between-steps
  kind: check
  dimension: application
  format: sort
  prompt: Which of these keep state from one step to the next?
  groups:
    Keeps state:
    - A button that turns a lamp on, then off
    - The "undo" command
    - A step counter on your wrist
    Keeps no state:
    - A function that turns miles into kilometres
    - A ruler
  replies:
  - piece: A button that turns a lamp on, then off
    note: The same press does two different things. The lamp has to be on or off before it.
  - piece: The "undo" command
    note: It has to know what you did last.
  - piece: A step counter on your wrist
    note: The same step shows another number each time.
  - piece: A function that turns miles into kilometres
    note: 5 miles give the same answer every time.
  - piece: A ruler
    note: It shows the same length, whatever you have measured before.
  reference_answer: Give the same input twice. If the answer can change, something was kept in between.
  difficulty: 2
- key: state-between-steps-do-3
  concept: state-between-steps
  kind: check
  dimension: application
  format: blanks
  prompt: The function gets what has been paid so far and a new coin. It returns what the machine must keep for
    the next step. A drink costs 150 cents, and the machine gives no change. For example, `after(50, 50)` returns
    `100`.
  text: "def after(paid, coin):\n    paid = {{paid + coin}}\n    if paid >= 150:\n        return {{0}}\n    return\
    \ paid"
  decoys:
  - coin
  - '150'
  replies:
  - piece: coin
    gap: 1
    note: 'Then the machine forgets the earlier coins: `after(50, 50)` returns `50`.'
  - piece: '150'
    gap: 2
    note: 'The next customer would find the drink already paid: `after(100, 50)` returns `150`.'
  code: true
  reference_answer: The new state comes from the old state and the input. After a sale, the machine starts again
    with 0.
  difficulty: 3
- key: pause-and-resume-do-1
  concept: pause-and-resume
  kind: check
  dimension: comprehension
  format: choice
  prompt: A download stops at 430 of 700 MB. The phone has saved only "430 MB are here", but not the version. Overnight,
    the film on the server is replaced by another version. The phone goes on in the morning. What does it get?
  options:
  - text: The new version, complete
    note: The first 430 MB are still from yesterday.
  - text: A file made of two versions
    correct: true
  - text: The old version, complete
    note: The server does not have the old version any more.
  reference_answer: The phone asks for the rest from 430 MB on, and this rest now belongs to another version. A
    part of the state was missing in the note.
  difficulty: 2
- key: pause-and-resume-do-2
  concept: pause-and-resume
  kind: check
  dimension: application
  format: order
  prompt: A long calculation runs on machine A. It has to be finished on machine B. There is only one power cable,
    so B can be switched on only after A is off. Put the steps in order. One piece does not belong.
  items:
  - A finishes the step it is working on
  - A saves its place and all its values
  - A is switched off
  - B is switched on and loads what A has saved
  - B does the next step
  decoys:
  - B does the first step again
  replies:
  - piece: B does the first step again
    note: Then the saved place would be of no use. B goes on where A has stopped.
  - piece: A is switched off
    before: A saves its place and all its values
    note: After that, A cannot save anything any more.
  - piece: B does the next step
    before: B is switched on and loads what A has saved
    note: Without the saved state, B does not know which step is next.
  reference_answer: 'Save first, then switch off: what is only in the memory of A is lost. B loads the state and
    goes on as if nothing had happened.'
  difficulty: 2
- key: pause-and-resume-do-3
  concept: pause-and-resume
  kind: check
  dimension: application
  format: sort
  prompt: A program adds up 1,000 invoices and has to stop in the middle. What must it save in order to go on later?
  groups:
    Must be saved:
    - The number of the next invoice
    - The sum so far
    Not needed:
    - The amounts that are already added
    - The time at which the program started
  replies:
  - piece: The number of the next invoice
    note: Without it, nobody knows where to go on.
  - piece: The sum so far
    note: Without it, the sum would start at 0 again.
  - piece: The amounts that are already added
    note: The sum so far contains them.
  - piece: The time at which the program started
    note: It changes nothing in the next step.
  reference_answer: Ask what the next step needs. The next step takes an invoice and adds it to a sum.
  difficulty: 2
- key: state-between-steps-recall-1
  concept: state-between-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: What a system keeps from one step to the next is called its {{state}}.
  decoys:
  - input
  - step
  replies:
  - piece: input
    gap: 1
    note: The input comes from outside at each step. Here, you need the word for what is kept.
  - piece: step
    gap: 1
    note: A step is one round of work. What stays after it?
  typed: true
  accept:
  - - State
    - STATE
    - states
    - States
    - STATES
    - status
    - Status
    - STATUS
  reference_answer: 'A sum so far, a lamp that is on, a basket in a shop: all of these are state.'
  difficulty: 1
- key: state-between-steps-recall-2
  concept: state-between-steps
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: A system with state can give two different answers to the same {{input}}.
  decoys:
  - output
  replies:
  - piece: output
    gap: 1
    note: The output is the answer itself. What goes in?
  typed: true
  accept:
  - - Input
    - INPUT
    - inputs
    - Inputs
    - INPUTS
    - question
    - Question
    - QUESTION
    - questions
    - Questions
    - QUESTIONS
    - request
    - Request
    - REQUEST
    - requests
    - Requests
    - REQUESTS
    - coin
    - Coin
    - COIN
    - call
    - Call
    - CALL
    - command
    - Command
    - COMMAND
    - value
    - Value
    - VALUE
  reference_answer: The answer depends on the input and also on what was kept from the steps before.
  difficulty: 1
- key: state-between-steps-apply-1
  concept: state-between-steps
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A machine sells a drink for 150 cents and gives no change. After a sale, it starts again with 0. Somebody
    puts in these coins, one after the other: 100, 100, 50, 50, 50, 100. How many cents does the machine keep as
    paid at the end?'
  answer: 100
  reference_answer: '100, then 200: a drink, back to 0. Then 50, 100 and 150: a drink, back to 0. The last coin
    makes 100.'
  difficulty: 2
  tolerance: 0
- key: state-between-steps-apply-2
  concept: state-between-steps
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A door lock refused the right code this morning. In the afternoon, it accepts the same code. The lock
    is not broken, and its clock plays no part. What do you ask first?
  options:
  - text: What was typed in before the right code?
    correct: true
  - text: Which finger was used for the keys?
    note: The lock gets only the digits. This cannot change its answer.
  - text: Is the code really the right one?
    note: The lock has accepted it in the afternoon, so it is.
  reference_answer: The same input gave two answers, so the lock keeps something between the steps. Many locks count
    wrong tries and then refuse every code for a while.
  difficulty: 3
- key: state-between-steps-distinguish-1
  concept: state-between-steps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: State, input and a fixed setting are three different things. A drinks machine has a price of 150 cents,
    which is built in. It has 100 cents from earlier coins. Now a coin of 50 comes in. Which of these is the state?
  options:
  - text: The price of 150 cents
    note: It is the same at every step. This is a fixed setting.
  - text: The 100 cents from earlier
    correct: true
  - text: The coin of 50 that comes in
    note: It comes from outside at this step. This is the input.
  reference_answer: State comes from earlier steps and can be different at the next one.
  difficulty: 2
- key: state-between-steps-transfer-1
  concept: state-between-steps
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: You call a help line for the third time. Each time, another person answers, and you have to explain everything
    again. The firm wants any of its 20 people to be able to go on at once. What helps?
  options:
  - text: You always get the same person, from the first call on.
    note: This helps you, but only this one person can go on. What if they are ill?
  - text: Each person gets a better training.
    note: A trained person still does not know what you said last week.
  - text: Notes on each case, which all 20 can read.
    correct: true
  reference_answer: What was said so far is the state. If it lies in a shared place and not in the head of one person,
    anybody can go on.
  difficulty: 4
- key: pause-and-resume-recall-1
  concept: pause-and-resume
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: If all the {{state}} is saved, work can stop and go on later, or even on another {{machine}}.
  decoys:
  - screen
  - input
  replies:
  - piece: screen
    gap: 2
    note: A screen only shows the work. What does it?
  - piece: input
    gap: 1
    note: The input of the next steps is still to come. What do you have to keep from the steps before?
  typed: true
  accept:
  - - State
    - STATE
    - states
    - States
    - STATES
    - status
    - Status
    - STATUS
  - - Machine
    - MACHINE
    - computer
    - Computer
    - COMPUTER
    - device
    - Device
    - DEVICE
    - server
    - Server
    - SERVER
    - laptop
    - Laptop
    - LAPTOP
    - system
    - System
    - SYSTEM
    - pc
    - Pc
    - PC
    - processor
    - Processor
    - PROCESSOR
  reference_answer: What the work needs is in the saved state, and not in the machine.
  difficulty: 1
- key: pause-and-resume-recall-2
  concept: pause-and-resume
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What has to be saved so that work can go on later as if nothing had happened?
  options:
  - text: Only the place where it stopped
    note: The values that were worked out so far would be lost, such as a sum.
  - text: A list of all the steps so far
    note: The next step does not need the past, only what came out of it.
  - text: The place and all the values in use
    correct: true
  reference_answer: The place says which step is next, and the values are what this step works with. Both must come
    from the same moment.
  difficulty: 1
- key: pause-and-resume-apply-1
  concept: pause-and-resume
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A program adds up five invoices: 10, 20, 30, 40 and 50. After the second one, it saves "next: number
    3, sum: 30". It adds two more and then crashes. Another machine loads what was saved and finishes the work.
    Which sum does it get?'
  answer: 150
  reference_answer: The new machine starts with 30 and adds 30, 40 and 50. The work on numbers 3 and 4 is done again,
    but the saved sum does not contain it, so nothing is counted twice.
  difficulty: 2
  tolerance: 0
- key: pause-and-resume-apply-2
  concept: pause-and-resume
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: 'A program adds up 1,000 invoices. After a crash, it goes on with this note: "next: number 601, sum of
    the first 500". What is wrong with the result?'
  options:
  - text: 100 invoices are missing in it.
    correct: true
  - text: 100 invoices are in it twice.
    note: 'This would happen with "next: number 501" and the sum of the first 600.'
  - text: Nothing, since both parts were saved.
    note: They were saved at two different moments. Which invoices are in neither part?
  reference_answer: Numbers 501 to 600 are not in the sum, and the program will not read them again. Place and sum
    must come from the same moment.
  difficulty: 3
- key: pause-and-resume-distinguish-1
  concept: pause-and-resume
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: To go on is not the same as to start again. Sort the cases.
  groups:
    Goes on:
    - A film app opens at minute 43
    - A laptop wakes up with all windows open
    Starts again:
    - A game puts you back to level 1
    - After a crash, a list is read from line 1
  replies:
  - piece: A film app opens at minute 43
    note: The app has saved the film and the minute.
  - piece: A laptop wakes up with all windows open
    note: The windows and their contents were kept while it slept.
  - piece: A game puts you back to level 1
    note: Your place was not kept.
  - piece: After a crash, a list is read from line 1
    note: Nobody has saved how far the program was.
  reference_answer: To start again needs no saved state, but all the work is done once more.
  difficulty: 2
- key: pause-and-resume-transfer-1
  concept: pause-and-resume
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: At 8 in the evening, a nurse hands over a patient to the night shift. Which note lets the next nurse go
    on without a gap?
  options:
  - text: The names of all the nurses who have worked since Monday
    note: They say who did the work, but not what is next.
  - text: What was given today, and what is due next
    correct: true
  - text: '"All fine, please go on as usual"'
    note: The night nurse does not know which medicine has already been given.
  reference_answer: 'The note holds the state: what has been done, and what comes next. As with a program, a missing
    part can do harm.'
  difficulty: 4
- key: pause-and-resume-connect-1
  concept: pause-and-resume
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A drink costs 150 cents. Somebody has put in 100 cents when machine A breaks down. Machine B can take
    over, if it gets what A has kept.
  text: 'The state that B has to load is {{100}} cents.


    The next coin of 50 then gives {{a drink}}.


    Without the saved state, the same coin would give the answer {{"100 to go"}}.'
  decoys:
  - '150'
  - '"50 to go"'
  replies:
  - piece: '150'
    gap: 1
    note: 150 is the price. It is the same in every machine. What has been paid so far?
  - piece: '"50 to go"'
    gap: 2
    note: This was the answer to the second coin. Now it is the third.
  - piece: '"50 to go"'
    gap: 3
    note: Without the state, B begins at 0. One coin of 50 is paid, and the price is 150.
  - piece: a drink
    gap: 3
    note: Without the state, B knows nothing about the first 100 cents.
  reference_answer: The answer depends on the coin and on the state. So whoever has the state can go on with the
    work, on any machine.
  difficulty: 3
---

## The same coin, another answer {#state-between-steps}
<!-- locator: Idea 1 -->
<!-- concept: state-between-steps -->
<!-- level: beginner -->

A drink costs 150 cents, and the machine takes only coins of 50.

You put in a coin: "100 to go." You put in the same kind of coin: "50 to go." The third coin gives you a drink.

The same coin gets three different answers, because the machine remembers how much has been paid.

**State is what a system keeps from one step to the next. With state, the same input can give another answer.**

A function that doubles a number has no state. For 4, it always gives 8.

A talk has state too. "And on Friday?" makes sense only after what was said before.

The picture stops here: friends remember a lot. A machine keeps only what it was built to keep.

<!-- level: intermediate -->

A drink costs 150 cents, and the machine takes coins of 50. It keeps one number, `paid`.

| input | `paid` before | answer | `paid` after |
|---|---|---|---|
| 50 | 0 | 100 to go | 50 |
| 50 | 50 | 50 to go | 100 |
| 50 | 100 | a drink | 0 |

The input is the same each time, but the answer also depends on `paid`.

**State is what a system keeps from one step to the next. With state, the same input can give another answer.** A function that doubles a number has no state: 4 always gives 8.

A talk has state too. "And on Friday?" depends on what was said before. But friends remember many things. A machine keeps only what it was built to keep.

<!-- level: advanced -->

**Where is the state?** In a circuit, it is a loop that holds a bit. In a program, it is a variable. In a web shop, it is a row in a database.

**It makes faults hard to repeat.** "I pressed the button, and it failed" is not enough. You need to know what came before.

**Its size has a limit.** With *n* bits, a system can be in at most $2^n$ states. A machine that keeps 0, 50 or 100 cents needs 2 bits.

**Where the picture breaks down:** in a talk, you can ask what was meant. A program uses its state, even if it is wrong.

The idea returns in **System Design**, with [servers that remember nothing](concept:stateless-servers).


## Stop here, go on there {#pause-and-resume}
<!-- locator: Idea 2 -->
<!-- concept: pause-and-resume -->
<!-- level: beginner -->

A phone loads a film of 700 MB. At 430 MB, the connection breaks.

The phone has a note: the name of the film, its version, and "430 MB are here". Later, it asks only for the rest. With the note and the 430 MB, even a laptop could go on.

**If all the state is saved, work can stop here and go on later, or on another machine.** The state is the place and the values in use, all from the same moment.

Knitters hand over a scarf with a note: "row 48, pattern B".

The picture stops here: a knitter can look at the scarf and guess what the note forgot. A program cannot.

<!-- level: intermediate -->

A program adds up 1,000 invoices. After 600, the computer must be switched off. It saves two things:

- The place: the next invoice is number 601.
- The sum so far: 48,200.

Another computer loads both and goes on with 48,200.

**If all the state is saved, work can stop here and go on later, or on another machine.**

With only the place, the sum would start at 0. With only the sum, nobody knows where to go on. They must come from the same moment. The old invoices are not needed: they are in the sum.

Knitters hand over a scarf with a note: "row 48, pattern B". But a knitter can look at the scarf and guess what the note forgot. A program cannot.

<!-- level: advanced -->

**It happens all the time.** The system stops your program many times each second, saves its state, and lets another one run.

**How often should you save?** Saving after each step costs time. If you save once an hour, a crash can cost an hour of work.

**What cannot be saved.** An open connection has another side, so the program has to connect again.

**What has changed meanwhile?** If a film on the server is replaced, the old part and the new rest do not fit. So the note needs the version.

**Where the picture breaks down:** there is only one scarf. But two machines can load the same note, and the work is done twice.

The idea returns in **Computer Systems**, with [many programs on one processor](concept:processes-and-signals).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Computer Systems](/pathways/computer-systems) shows how many programs share a processor by being stopped and started again. [System Design](/pathways/system-design) uses servers that remember nothing, so that any of them can help you. In [Designing Data-Intensive Applications](/pathways/data-intensive-applications), a program saves its place and its sum together and goes on after a crash.

- [HTTP range requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Range_requests) in the MDN Web Docs: how a download asks for the rest of a file.
- [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) by Remzi and Andrea Arpaci-Dusseau, a free online book: how a system stops a program and lets it go on.
