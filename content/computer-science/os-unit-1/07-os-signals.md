---
slug: os-signals
title: Signals
objectives:
- Choose the right signal to stop a program
- Say what a program should do when it is asked to stop
concepts:
- os-signals
exercises:
- key: ask-or-force
  concept: os-signals
  kind: check
  dimension: application
  format: sort
  groups:
    Can be caught:
    - SIGINT, from Ctrl+C
    - SIGTERM, a request to end
    Can’t be caught:
    - SIGKILL, ends it at once
    - SIGSTOP, freezes it
  replies:
  - piece: SIGINT, from Ctrl+C
    note: An editor can use it to ask “Save first?”
  - piece: SIGSTOP, freezes it
    note: If a program could refuse, nobody could hold it up.
  prompt: Which of these can a program catch, so that it can tidy up first?
  reference_answer: The system keeps two for itself, so that no program can make itself unstoppable.
  difficulty: 2
- key: ask-or-force-2
  concept: os-signals
  kind: check
  dimension: application
  format: sort
  groups:
    Finish the file first:
    - You press Ctrl+C (SIGINT)
    - The server asks it to end (SIGTERM)
    Nothing any more:
    - '`kill -9` (SIGKILL)'
    - The power goes off
  replies:
  - piece: The power goes off
    note: That isn’t a signal at all. The program never hears of it.
  - piece: The server asks it to end (SIGTERM)
    note: It’s a request, and the program may take a moment.
  prompt: A program is writing a file. What can it still do after each signal?
  reference_answer: SIGKILL is like pulling the plug for one program.
  difficulty: 2
  case_of: ask-or-force
- key: a-tidy-end
  concept: os-signals
  kind: check
  dimension: application
  format: order
  items:
  - Take no new orders
  - Finish the orders already begun
  - Close the files and the database
  - End with code 0
  decoys: []
  replies:
  - piece: Finish the orders already begun
    before: Take no new orders
    note: Then new ones keep coming, and it never gets done.
  - piece: Close the files and the database
    before: Finish the orders already begun
    note: The orders still have to be saved somewhere.
  prompt: A shop’s server is asked to end. Put its steps in order.
  reference_answer: First close the door, then serve those who are inside.
  difficulty: 2
- key: a-tidy-end-2
  concept: os-signals
  kind: check
  dimension: application
  format: order
  items:
  - Start no new video
  - Finish the current one, or note how far it got
  - Delete the temporary files
  - End with code 0
  decoys: []
  replies:
  - piece: Delete the temporary files
    before: Finish the current one, or note how far it got
    note: The current video still needs them.
  prompt: A program that converts videos is asked to end. Put its steps in order.
  reference_answer: First stop taking on work, then bring what’s begun to a safe point.
  difficulty: 2
  case_of: a-tidy-end
- key: ten-seconds
  concept: os-signals
  kind: check
  dimension: application
  format: steps
  solved:
  - A program that ignores SIGTERM doesn’t get away with it. What comes after the waiting time?
  - What was begun when SIGKILL came is lost.
  - 'Smaller case: it needs 3 seconds and gets 10. All is well.'
  parts:
  - kind: number
    ask: It has begun 4 requests when SIGTERM comes, and it takes no new ones. After how many seconds is it done?
    right: 8
    slips:
    - t: 2
      note: There are four, one after the other.
    - t: 10
      note: It doesn’t have to use all the time.
    reply: 4 × 2 = 8, and that’s less than 10.
  - kind: number
    ask: It has begun 7 requests. How many are finished when SIGKILL comes?
    right: 5
    slips:
    - t: 7
      note: 7 × 2 = 14 seconds. It only has 10.
    reply: 10 ÷ 2 = 5.
  - kind: choice
    ask: What do you do about the other two?
    right:
    - Give it more time, or make it finish faster
    wrong:
    - t: Ignore SIGKILL until they’re done
      note: No program can do that.
    - t: Ignore SIGTERM, so that the time doesn’t start
      note: The time runs anyway.
    reply: '`docker stop --timeout 20`, for example.'
  prompt: '`docker stop` sends SIGTERM, waits 10 seconds, and then sends SIGKILL. Your server needs 2 seconds for
    each request it has begun, one after the other.'
  reference_answer: The waiting time is a deadline. Plan for it.
  difficulty: 2
- key: ten-seconds-2
  concept: os-signals
  kind: check
  dimension: application
  format: steps
  solved:
  - A program that ignores SIGTERM doesn’t get away with it. What comes after the waiting time?
  - What was begun when SIGKILL came is lost.
  - 'Smaller case: it needs 3 seconds and gets 10. All is well.'
  parts:
  - kind: number
    ask: 4 players are still to be saved, and no new ones come. After how many seconds is it done?
    right: 20
    slips:
    - t: 5
      note: There are four, one after the other.
    - t: 30
      note: It doesn’t have to use all the time.
    reply: 4 × 5 = 20, and that’s less than 30.
  - kind: number
    ask: 9 players are still to be saved. How many are saved when SIGKILL comes?
    right: 6
    slips:
    - t: 9
      note: 9 × 5 = 45 seconds. It only has 30.
    reply: 30 ÷ 5 = 6.
  - kind: choice
    ask: What do you do about the other three?
    right:
    - Save players as they play, and not only at the end
    wrong:
    - t: Ignore SIGKILL until they’re done
      note: No program can do that.
    - t: Ignore SIGTERM, so that the time doesn’t start
      note: The time runs anyway.
    reply: Then there’s little left to do at the end. It helps with a power cut, too.
  prompt: A system sends SIGTERM, waits 30 seconds, and then sends SIGKILL. A program saves players one after the
    other, 5 seconds each.
  reference_answer: The waiting time is a deadline. Plan for it.
  difficulty: 2
  case_of: ten-seconds
- key: sig-recall-1
  concept: os-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Ask first, force only if nothing else helps.
  difficulty: 1
  text: A signal is a short {{message}} to a process. SIGTERM {{asks}} it to end, so it can tidy up. SIGKILL ends
    it at once and can’t be {{caught}}.
  decoys:
  - file
  - forces
  - sent
- key: sig-recall-2
  concept: os-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  prompt: A program hangs. Put your attempts in order, from gentle to hard.
  reference_answer: Each step gives it less of a chance to tidy up.
  difficulty: 1
  items:
  - Close it from its own menu
  - Send SIGTERM
  - Wait a few seconds
  - Send SIGKILL
- key: sig-apply-1
  concept: os-signals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A script stops the database before a backup. Since then, the database has to repair itself at each start.
    Find the line to blame and repair it.
  reference_answer: SIGKILL gave it no chance to write everything down.
  difficulty: 2
  code: true
  lines:
  - PID=$(cat db.pid)
  - kill -9 $PID
  - wait_until_gone $PID
  - copy_files
  wrong: 1
  fix: kill -TERM $PID
  decoys:
  - kill -STOP $PID
  - kill -KILL $PID
  replies:
  - piece: kill -STOP $PID
    note: That freezes it with files half written, and it never goes away.
  - piece: kill -KILL $PID
    note: That’s `-9` with its name written out.
- key: sig-apply-2
  concept: os-signals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You press Ctrl+C in a Python program. It prints `KeyboardInterrupt`, but the `finally` block still closes
    its file. How does that fit together?
  reference_answer: So the usual rules for exceptions apply, and `finally` is carried out.
  difficulty: 2
  options:
  - text: Python turns SIGINT into an exception
    correct: true
  - text: Ctrl+C sends SIGKILL, and Python catches it
    note: Nobody can catch SIGKILL.
  - text: The system runs `finally` by itself
    note: The system doesn’t know Python. What does Python make of the signal?
- key: sig-distinguish-1
  concept: os-signals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Program A calls `read_file()` and waits for the kernel’s answer. Program B is just adding numbers when
    SIGTERM arrives. What is the main difference?
  reference_answer: A system call starts in the program, at a moment it chose. A signal comes from outside, at any
    moment.
  difficulty: 3
  options:
  - text: A asked, and B was interrupted
    correct: true
  - text: A talks to the kernel, B to another program
    note: B’s signal is delivered by the kernel, too.
  - text: A has to wait, and B has ended
    note: B hasn’t ended yet. It may still react.
- key: sig-transfer-1
  concept: os-signals
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: Closing time in a library. Which announcements are like SIGTERM, and which like SIGKILL?
  reference_answer: One leaves you time to put things in order, and the other doesn’t.
  difficulty: 3
  groups:
    Like SIGTERM:
    - “We close in ten minutes, please finish”
    - “Please bring your books to the desk”
    Like SIGKILL:
    - The lights go out and the doors lock
    - A guard carries you out in mid-sentence
  replies:
  - piece: “Please bring your books to the desk”
    note: You can still do it yourself.
---

## Please, or at once {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: os-signals -->
<!-- short -->

<!-- figure: 1 -->

### Three ways to stop
<!-- figure: 2 -->

### No handler helps
<!-- figure: 3 -->

<!-- task: ask-or-force -->

<!-- task: a-tidy-end -->

## A moment to tidy up {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: os-signals -->
<!-- short -->

### In the middle of a print
<!-- figure: 4 -->

<!-- task: ten-seconds -->

### Tell a friend
“We’re closing in ten minutes” works for most people. The guard is for the ones who don’t listen.

Next puzzle: what happens when a program is asked for more than it’s allowed to open?

## What a signal is {#full-1}
<!-- locator: Full text -->

On Linux and macOS, the kernel can send a process a short message, a signal. It has a number and a name, and hardly anything else.

| | |
|---|---|
| SIGINT (2) | you pressed Ctrl+C |
| SIGTERM (15) | please end |
| SIGKILL (9) | ends at once |
| SIGSEGV (11) | forbidden memory access |
| SIGCHLD | a child process has ended |

For each, there’s a default, and it’s often: end. A program can set a handler instead. Only SIGKILL and SIGSTOP can’t be caught or ignored.

`kill` on the command line sends a signal. Without a number, it’s SIGTERM, so `kill` is more polite than it sounds.

## Ending well {#full-2}
<!-- locator: Full text -->

In Python, a handler can look like this:

```python
from signal import signal, SIGTERM

is_ending = False

def on_term(number, frame):
    global is_ending
    is_ending = True

signal(SIGTERM, on_term)

while not is_ending:
    do_one_job()
close_everything()
```

The handler only takes note. The loop ends after the current job.

Servers are stopped all the time, for example with each new version. Most systems send SIGTERM, wait a while, and then send SIGKILL. So a good server takes no new requests, finishes those it has begun, and ends before the time is up.

And since the power can fail as well, it must never depend on a tidy end. Important data is saved when it arises.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [signal(7)](https://man7.org/linux/man-pages/man7/signal.7.html) in the Linux manual: all signals and their defaults.
- [signal](https://docs.python.org/3/library/signal.html) in the Python documentation.
