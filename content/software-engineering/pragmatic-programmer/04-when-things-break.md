---
slug: when-things-break
title: When things break
objectives:
- Debug in steps, with evidence
- State what a function needs and promises
concepts:
- systematic-debugging
- fail-early
exercises:
- key: systematic-debugging-recall-1
  concept: systematic-debugging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the first step in fixing a bug?
  options:
  - text: Make it happen reliably
    correct: true
  - text: Change the most suspicious line
    note: You would not be able to tell whether it helped.
  - text: Ask who wrote the code
    note: That does not show what goes wrong.
  reference_answer: A fault that you can call up can be studied, and its repair can be proved.
  difficulty: 1
- key: systematic-debugging-recall-2
  concept: systematic-debugging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you find a faulty version among 1,000 with few checks?
  options:
  - text: Test the middle one, and halve again
    correct: true
  - text: Test each version, beginning with the oldest
    note: This may take up to 1,000 checks.
  - text: Test ten versions picked at random
    note: You might miss the exact change that caused it.
  reference_answer: Halving needs about 10 steps, as 2 to the power of 10 is 1,024.
  difficulty: 1
- key: systematic-debugging-apply-1
  concept: systematic-debugging
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You changed the settings *and* updated a library, and the bug is gone. What should you do now?
  options:
  - text: Undo one of the two, and test again
    correct: true
  - text: Nothing, since it works now
    note: You do not know why, so it may come back.
  - text: Change a third thing as well, to be safe
    note: Now there are three possible causes in place of two.
  reference_answer: One change at a time tells you which one mattered.
  difficulty: 2
- key: fail-early-recall-1
  concept: fail-early
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a precondition?
  options:
  - text: What must hold before a call
    correct: true
  - text: What the function promises to return
    note: That is a postcondition.
  - text: What holds before and after every call
    note: That is an invariant.
  reference_answer: The caller has to make sure of it.
  difficulty: 1
- key: fail-early-recall-2
  concept: fail-early
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should a program stop early when data makes no sense?
  options:
  - text: The fault is still close to its cause
    correct: true
  - text: Stopping uses less memory than running
    note: That is true but beside the point.
  - text: Users like a crash better than a message
    note: It should stop with a clear message.
  reference_answer: Later on, wrong data has spread, and the trail is cold.
  difficulty: 1
- key: fail-early-apply-1
  concept: fail-early
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A user types "abc" into the field for their age. What is the right tool?
  options:
  - text: Normal error handling with a helpful message
    correct: true
  - text: An assertion that stops the program
    note: Users will mistype. This is expected, and is no bug.
  - text: Nothing, since the caller must follow the contract
    note: Users have signed no contract. Outside input always has to be checked.
  reference_answer: Assertions are for bugs. Expected trouble gets ordinary handling.
  difficulty: 2
- key: fail-early-connect-1
  concept: fail-early
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: How does failing early make debugging easier?
  options:
  - text: The message appears near the real cause
    correct: true
  - text: It makes sure that there are no more bugs
    note: It shows bugs. It does not prevent them.
  - text: It lets you skip reproducing the fault
    note: You still need to reproduce it. It is just easier.
  reference_answer: Less has happened between the cause and the symptom, so there is less to search.
  difficulty: 3
- key: systematic-debugging-do-1
  concept: systematic-debugging
  kind: check
  dimension: application
  format: order
  prompt: Put the hunt for a bug in order.
  items:
  - Find a small case that fails every time
  - Read the error message with care
  - Make one guess about the cause
  - Test the guess
  - Repair it, and see the small case pass
  reference_answer: Look before you change anything.
  difficulty: 2
- key: systematic-debugging-do-2
  concept: systematic-debugging
  kind: check
  dimension: application
  format: blanks
  prompt: A fault appeared somewhere in 1,000 versions.
  text: Test the {{middle}} one. If it is good, the fault came {{later}}. Each test {{halves}} what is left, so
    about 10 tests are enough.
  decoys:
  - first
  - earlier
  - doubles
  reference_answer: This is what git bisect does.
  difficulty: 2
- key: systematic-debugging-solve-3
  concept: systematic-debugging
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A note about a bug hunt. Find the step that makes the result worthless, and fix it.
  lines:
  - The page fails with every empty cart.
  - 'Guess: the total is not set for empty carts.'
  - I changed the total, the cache and the settings together.
  - The page works now, and I added a test with an empty cart.
  wrong: 2
  fix: I changed only the total, and tried again.
  decoys:
  - I changed the settings a few times until it worked.
  - I changed nothing, and tried again.
  reference_answer: After three changes at once, you cannot tell which one was the cure.
  difficulty: 2
- key: fail-early-do-1
  concept: fail-early
  kind: check
  dimension: application
  format: sort
  prompt: A function pays out money. What kind of condition is it?
  groups:
    Precondition:
    - The amount is above zero
    - The account exists
    Postcondition:
    - The balance is lower by that amount
    Invariant:
    - The balance equals the sum of all entries
  reference_answer: Before the call, after the call, and always.
  difficulty: 2
- key: fail-early-do-2
  concept: fail-early
  kind: check
  dimension: application
  format: sort
  prompt: Assertion or ordinary error handling?
  groups:
    Assertion:
    - A list that was just sorted is not in order
    - A month with the number 13 comes from our own code
    Error handling:
    - The file does not exist
    - The user types letters into a number field
  reference_answer: Assertions are for what can only be a bug. The rest will happen, so be ready for it.
  difficulty: 2
- key: fail-early-solve-3
  concept: fail-early
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function hides a problem. Find the line and make it fail early.
  code: true
  lines:
  - 'def average(values):'
  - '    if not values: return 0'
  - '    return sum(values) / len(values)'
  wrong: 1
  fix: '    if not values: raise ValueError("no values")'
  decoys:
  - '    if not values: return -1'
  - '    if not values: print("empty")'
  reference_answer: An average of 0 looks like a real result, and will be used as one. An error at this point names
    the cause.
  difficulty: 2
---

## Do not guess, look {#systematic-debugging}
<!-- locator: Idea 1 -->
<!-- concept: systematic-debugging -->
<!-- level: beginner -->

The lamp does not work. You could buy a new lamp. Or you could test: does the socket work with another lamp? Does this lamp work in another socket?

Two small tests, and you *know* where the fault is.

Debugging is the same. Do not panic, and do not change things at random.

1. Make it happen again.
2. Read what the message says.
3. Make one guess, and test it.

<!-- level: intermediate -->

Find a case that **reproduces** the fault every time, as small as possible. Best of all is a failing test: it will also show when you are done.

Then halve the search. If the data is right in the middle of the program, the fault lies in the second half. `git bisect` does the same with versions: 1,000 commits need only about 10 checks.

"It can't happen" is wrong, since it did. And the fault is almost always in your own code, not in the compiler or the library.

After the repair, ask: why was it not found earlier, and can it be elsewhere too?

<!-- level: advanced -->

Change one thing at a time. If you change two and the fault goes away, you do not know which one cured it, or whether one hid the other.

Some faults disappear when you look, since a log line or a debugger alters the timing. That itself is evidence, and points to a race condition or to memory misuse. Intermittent faults call for statistics: if it fails 1 time in 10, a single good run means little. Even after 20 good runs, chance alone would give you that result about 12% of the time ($0.9^{20} \approx 0.12$).


## Stop at the first sign {#fail-early}
<!-- locator: Idea 2 -->
<!-- concept: fail-early -->
<!-- level: beginner -->

A baker notices that the milk is sour. Two choices: stop now, or go on and hope. If they go on, 40 cakes are ruined, and nobody knows why.

A program should stop at the sour milk. If a value makes no sense, say so *there*, at once. Do not carry on with it.

Every function can state a small **contract**: "Give me a positive number, and I promise you its square root."

<!-- level: intermediate -->

In **design by contract**, a routine has:

- **preconditions**: what must be true before the call. The caller sees to it.
- **postconditions**: what it guarantees afterwards.
- **invariants**: what stays true all the time, such as "the balance equals the sum of the entries".

If a condition is broken, there is a bug: stop with a clear message. A dead program does less harm than one that goes on with wrong data.

Use **assertions** for things that should never happen. Use ordinary error handling for things that will, such as a missing file or bad input from a user.

<!-- level: advanced -->

The idea is Bertrand Meyer's, from the language Eiffel. Strong types move part of the contract to compile time, where breaking it is impossible and not just detected. "Parse, don't validate" is the same thought: turn raw input into a type that can only hold valid values.

"Crash early" needs a frame around it. One bad request should not take down a server for everybody. Erlang shows the pattern: small isolated processes crash freely, and a supervisor starts them again in a known state. In safety-critical machines, the safe state may be to go on in a limited way, not to stop.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapters 3 and 4: The Basic Tools, and Pragmatic Paranoia.
- [Tips from the book](https://pragprog.com/tips/), listed by the publisher.
