---
slug: work-for-later
title: Work for later
objectives:
- Decide which work can go into a queue
- Make a job safe to repeat
concepts:
- message-queues
- idempotent-operations
exercises:
- key: message-queues-recall-1
  concept: message-queues
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the main gain of a queue for the user?
  options:
  - text: They need not wait for slow work
    correct: true
  - text: Their work is finished sooner
    note: It may even take a little longer. They just do not have to wait.
  - text: Their work is done two times
    note: That can happen by accident, but is no gain.
  reference_answer: The system confirms quickly, and does the work afterwards.
  difficulty: 1
- key: message-queues-recall-2
  concept: message-queues
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When should a worker acknowledge a message?
  options:
  - text: After the work is done
    correct: true
  - text: Before the work is started
    note: If it then crashes, the message is gone and the work is lost.
  - text: As soon as the queue is empty
    note: The rest of the queue does not matter for this message.
  reference_answer: Until then, the queue can give it to another worker.
  difficulty: 1
- key: message-queues-apply-1
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Jobs arrive at 50 per second, and the workers do 40 per second. How many jobs are waiting after one minute,
    if the queue starts empty?
  answer: 600
  tolerance: 0
  unit: jobs
  reference_answer: The queue grows by 10 every second. Only more or faster workers can help.
  difficulty: 2
- key: idempotent-operations-recall-1
  concept: idempotent-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which operation is idempotent?
  options:
  - text: Set the lamp to "off"
    correct: true
  - text: Switch the lamp over
    note: Doing this twice brings back the first state.
  - text: Add one more lamp
    note: Doing this twice gives two more lamps.
  reference_answer: However often you set it to "off", it is off.
  difficulty: 1
- key: idempotent-operations-recall-2
  concept: idempotent-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who chooses the idempotency key for a payment?
  options:
  - text: The caller, before the first attempt
    correct: true
  - text: The server, after each new attempt
    note: Each attempt would then have a new key, and look like a new payment.
  - text: The bank, at the end of the month
    note: That is far too late to recognise a repeat.
  reference_answer: Only the caller knows that the second attempt means the same payment.
  difficulty: 1
- key: idempotent-operations-apply-1
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A worker sends a mail, and crashes before it acknowledges the message. What happens next?
  options:
  - text: The mail may be sent a second time
    correct: true
  - text: The mail is taken back from the reader
    note: A sent mail cannot be taken back.
  - text: The message is removed from the queue
    note: It is not confirmed, so it is given to another worker.
  reference_answer: At-least-once delivery means that you must expect repeats. Note down which mails have been sent.
  difficulty: 2
- key: idempotent-operations-connect-1
  concept: idempotent-operations
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A queue delivers "ship order 17" twice. Which worker does the right thing?
  options:
  - text: One that first looks if order 17 has been shipped
    correct: true
  - text: One that ships at once, as a queue never repeats
    note: Most queues promise at least once, so repeats do come.
  - text: One that throws away every second message it gets
    note: This would lose orders that came only once.
  reference_answer: The order number works as the key. Check and mark it in one step.
  difficulty: 3
- key: message-queues-do-1
  concept: message-queues
  kind: check
  dimension: application
  format: sort
  prompt: Do it at once, or put it into a queue?
  groups:
    At once:
    - Check the password
    - Show the price
    Queue:
    - Send the welcome mail
    - Resize a long video
  reference_answer: If the user's next step needs the answer, do it now. If not, it can wait.
  difficulty: 2
- key: message-queues-do-2
  concept: message-queues
  kind: check
  dimension: application
  format: order
  prompt: Put the life of a message in order.
  items:
  - The producer puts the message into the queue
  - A worker takes it
  - The worker does the job
  - The worker confirms the message
  - The queue removes it
  reference_answer: The confirmation comes after the work, so that a crash loses nothing.
  difficulty: 2
- key: message-queues-solve-3
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One of the jobs fails, and must stay in the queue. The program should print ['b'], but prints []. Find
    the line to fix.
  code: true
  lines:
  - queue = ["a", "b"]
  - 'def work(job): return job != "b"'
  - 'for job in list(queue):'
  - '    queue.remove(job); work(job)'
  - print(queue)
  wrong: 3
  fix: '    if work(job): queue.remove(job)'
  decoys:
  - '    if not work(job): queue.remove(job)'
  - '    if queue.remove(job): work(job)'
  reference_answer: Remove a message only after its work has succeeded.
  difficulty: 3
- key: idempotent-operations-do-1
  concept: idempotent-operations
  kind: check
  dimension: application
  format: sort
  prompt: What happens if the step is done twice?
  groups:
    Same result:
    - Set the status to "paid"
    - Delete photo 7
    - Put the name "Ana" into the field
    Different result:
    - Add 10 to the balance
    - Append a line to a list
  reference_answer: Steps that name the end state can be repeated. Steps that name a change cannot.
  difficulty: 2
- key: idempotent-operations-do-2
  concept: idempotent-operations
  kind: check
  dimension: application
  format: blanks
  prompt: The same payment arrives twice. Fill the gaps so that it counts once. The program should print 50.
  code: true
  text: |-
    seen = {{set()}}
    total = 0
    for key, amount in [("k1", 50), ("k1", 50)]:
        if key {{in}} seen: continue
        seen.{{add}}(key)
        total += amount
    print(total)
  decoys:
  - not in
  - remove
  - '[]'
  reference_answer: The key tells that it is the same payment. The second one is skipped.
  difficulty: 2
- key: idempotent-operations-solve-3
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'The first two attempts fail, and the third works. Put the lines in order so that the waits double, and
    the program prints: wait 1, wait 2, ok.'
  code: true
  items:
  - results, wait = [False, False, True], 1
  - 'for ok in results:'
  - '    if ok: print("ok"); break'
  - '    print("wait", wait)'
  - '    wait = wait * 2'
  reference_answer: Check for success first. After a failure, wait, and double the time for the next one.
  difficulty: 3
- key: message-queues-distinguish-1
  concept: message-queues
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A team wants to add a queue. Does it solve each problem?
  groups:
    A queue helps:
    - Uploads burst at 9:00; all done by 10:00
    - The mail service is down for ten minutes
    A queue does not help:
    - All day, jobs arrive faster than they are done
    - The next screen needs this result right now
  replies:
  - piece: Uploads burst at 9:00; all done by 10:00
    note: The burst waits and is worked off.
  - piece: The mail service is down for ten minutes
    note: The messages wait until it is back.
  - piece: All day, jobs arrive faster than they are done
    note: The queue only grows. More capacity is needed.
  - piece: The next screen needs this result right now
    note: Waiting in a queue only makes it later.
  reference_answer: A queue lets work wait. It smooths peaks and short outages, but adds no capacity and no speed
    to an answer that is needed now.
  difficulty: 3
- key: message-queues-transfer-1
  concept: message-queues
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A print shop gets 300 orders evenly over its first hour, then 60 evenly in each later hour. Its printers
    finish 100 orders an hour. The queue is empty at opening. How many hours after opening is it empty again?
  answer: 6
  tolerance: 0
  unit: hours
  reference_answer: After hour 1, 200 orders wait. Then the queue shrinks by 40 an hour, which takes 5 more hours.
  difficulty: 3
- key: idempotent-operations-distinguish-1
  concept: idempotent-operations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A speaker takes these commands. Which one changes something and is still idempotent?
  options:
  - text: Set the volume to 5
    correct: true
  - text: Turn the volume up one step
    note: Each repeat makes it louder.
  - text: Read the current volume
    note: Repeating it is harmless, but it changes nothing.
  - text: Switch mute on or off
    note: A second press undoes the first.
  reference_answer: '"Set the volume to 5" changes the volume, and sending it again leaves it at 5.'
  difficulty: 3
- key: idempotent-operations-transfer-1
  concept: idempotent-operations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A café stamps a loyalty card once per visit day, but the till may send the same stamp twice. Kim came
    on Monday and Friday, so it should print 2. Fix the line.
  code: true
  lines:
  - cards = {}
  - 'def stamp(card, day):'
  - '    cards.setdefault(card, []).append(day)'
  - stamp("kim", "mon")
  - stamp("kim", "mon")
  - stamp("kim", "fri")
  - print(len(cards["kim"]))
  wrong: 2
  fix: '    cards.setdefault(card, set()).add(day)'
  decoys:
  - '    cards[card] = [day]'
  - '    cards.setdefault(card, set()).add(card)'
  replies:
  - piece: '    cards[card] = [day]'
    note: This keeps only the last day, so it prints 1.
  - piece: '    cards.setdefault(card, set()).add(card)'
    note: This stores the card's name, not the day, so it prints 1.
  reference_answer: A set keeps each day once, so a repeated stamp changes nothing.
  difficulty: 3
---

## The rail in the kitchen {#message-queues}
<!-- locator: Idea 1 -->
<!-- concept: message-queues -->
<!-- level: beginner -->

In a restaurant, the waiter does not cook. They write your order on a slip, hang it on a rail, and go to the next table.

The cooks take the slips one by one. On a busy evening, the rail fills up. That is fine. Nobody shouts, and no order is lost.

A **queue** between two parts of a system is such a rail. One part says what has to be done. Another part does it when it can.

The user hears "Got it!" right away, and need not wait for the cooking.

<!-- level: intermediate -->

The **producer** puts messages into the queue, and **workers** take them out. This helps when:

- the work is slow: resizing a video, sending mails
- the load comes in peaks
- the other side is down for a while

A worker takes a message, does the job, and then confirms it (**acknowledges**). If the worker dies before that, the message comes back and another worker gets it.

Watch two numbers: the length of the queue, and the age of the oldest message. If 100 jobs arrive each second and the workers do 80, the queue grows by 20 every second, and no queue is long enough.

<!-- level: advanced -->

Not all work belongs in a queue. A quick sum, or an answer that the user needs now, only gets slower and harder to follow.

A queue smooths peaks. It does not add capacity. If the average load is too high, a queue only delays the failure, and makes it larger: after an outage of an hour, the backlog may take several hours to clear. Decide what to drop, or work on the newest first, if old jobs lose their value.

Messages that always fail would come back for ever. After a few attempts, move them to a **dead letter queue**, where a person can look.

Order is not free either. With several workers, message 2 may be done before message 1. If order matters, for example for one account, give all its messages the same key and handle that key one at a time.


## Press the button twice {#idempotent-operations}
<!-- locator: Idea 2 -->
<!-- concept: idempotent-operations -->
<!-- level: beginner -->

You press the button for the lift. Nothing seems to happen. You press again. Does the lift come twice? No. Pressing twice does the same as pressing once.

Now think of a button "Pay 50 euros". You press, and the page hangs. You press again. Did you pay twice?

That depends on how it was built. A good system knows: "This is the same payment again. I have done it already."

So every payment gets its own number. The same number is only paid once.

<!-- level: intermediate -->

An operation is **idempotent** if repeating it has the same effect as doing it once. "Set the price to 30" is. "Add 10 to the balance" is not.

Repeats are normal: a reply is lost, a client tries again, a queue delivers a message twice. Most queues promise **at least once**, not exactly once.

The usual cure is an **idempotency key**, chosen by the *caller*:

```python
done = {}
balance = 0

def pay(key, amount):
    global balance
    if key not in done:
        balance += amount
        done[key] = "paid"
    return done[key]

pay("k1", 50)
pay("k1", 50)
print(balance)  # 50
```

<!-- level: advanced -->

The check and the action must be *one* step. If two copies of the request run at the same moment, both can find the key missing. In a database, put a unique constraint on the key, and store it in the same transaction as the change.

"Exactly once" delivery over a network that can fail is not possible in general. What works is delivery at least once plus an effect that is idempotent, which looks the same from outside.

Retries need manners too. Wait longer after each failure (**exponential backoff**), and add a random part (**jitter**), so that a thousand clients do not all come back in the same second. Set a limit as well, since retries at three layers multiply: 3 × 3 × 3 is 27 calls.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Avoiding insurmountable queue backlogs](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/), in the Amazon Builders' Library.
- [Making retries safe with idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/), in the Amazon Builders' Library.
- [Asynchronism](https://github.com/donnemartin/system-design-primer#asynchronism), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
