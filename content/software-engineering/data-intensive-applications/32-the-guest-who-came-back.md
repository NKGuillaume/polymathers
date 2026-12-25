---
slug: the-guest-who-came-back
title: The guest who came back
objectives:
- Explain why a lock between machines needs an end time
- Trace how a paused worker overwrites the data of its successor
- Stop a stale worker with a number that the storage checks
concepts:
- leases-and-locks
- process-pauses
- fencing-tokens
exercises:
- key: leases-and-locks-do-1
  concept: leases-and-locks
  kind: check
  dimension: comprehension
  format: choice
  prompt: Dana has booked a study room until 14:00. At 13:50, Dana sees that the work will take until 14:30. What
    should Dana do?
  options:
  - text: Stay in the room, since nobody has complained up to now
    note: At 14:00 the room is free on paper, and somebody else may book it.
  - text: Ask now for a new end time and leave if the answer is no
    correct: true
  - text: Ask for a new end time at 14:05, when the work is nearly done
    note: From 14:00 to 14:05 Dana has no right to the room. Another guest may already have it.
  reference_answer: A booking with an end can be renewed, but only while it is still valid. Programs do it in the
    same way.
  difficulty: 1
- key: leases-and-locks-do-2
  concept: leases-and-locks
  kind: check
  dimension: application
  format: blanks
  prompt: Only one worker at a time may import prices. A lock service gives out a lease for 10 seconds. Workers renew
    it every 5 seconds. Worker W1 gets the lease at second 0, renews it at second 5 and crashes at second 7.
  text: 'After the renewal at second 5, the lease is valid until second {{15}}.

    Worker W2 asks at second 8 and gets the answer {{no}}.

    W1 died at second 7, and the work stands still for {{8}} seconds until W2 can get the lease.'
  decoys:
  - '10'
  - 'yes'
  - '17'
  replies:
  - piece: '10'
    gap: 1
    note: This was the end of the first lease. The renewal gives 10 new seconds from second 5 on.
  - piece: 'yes'
    gap: 2
    note: The service does not know that W1 has crashed. What does its table say at second 8?
  - piece: '17'
    gap: 1
    note: The 10 seconds count from the renewal and not from the crash.
  - piece: '10'
    gap: 3
    note: Count from the crash at second 7 to the end of the lease.
  reference_answer: This pause is the price for not having to know whether W1 is dead.
  difficulty: 2
- key: leases-and-locks-do-3
  concept: leases-and-locks
  kind: check
  dimension: application
  format: sort
  prompt: A lock service offers two kinds of lock. A plain lock stays until its holder gives it back. A lease ends
    by itself after 30 seconds unless it is renewed. What happens in each kind?
  groups:
    Plain lock:
    - The holder crashes, and the task is blocked until somebody steps in
    - The holder is slow for 2 minutes and still has the only right to work
    Lease:
    - The holder crashes, and another worker can take over within 30 seconds
    - The holder is slow for 2 minutes, and a second worker may start
  replies:
  - piece: The holder crashes, and the task is blocked until somebody steps in
    note: Who gives this lock back if its holder is dead?
  - piece: The holder is slow for 2 minutes and still has the only right to work
    note: Nothing ends this right except the holder itself.
  - piece: The holder crashes, and another worker can take over within 30 seconds
    note: This needs a right that ends without the help of the holder.
  - piece: The holder is slow for 2 minutes, and a second worker may start
    note: The right has run out in the meantime. That can only happen with an end time.
  reference_answer: Each kind solves one problem and creates another. A plain lock can block for ever. A lease can
    lead to two workers that both believe they are alone.
  difficulty: 2
- key: leases-and-locks-do-4
  concept: leases-and-locks
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team wants to shorten its lease from 30 seconds to 1 second, so that another worker takes over faster
    after a crash. What is the drawback?
  options:
  - text: Crashed workers keep the lease for a longer time than now
    note: They lose it sooner. That is the gain and not the drawback.
  - text: The lock service gets fewer messages and may fall asleep
    note: Renewals must come much more often, so it gets more messages.
  - text: Healthy workers lose the lease after a short delay
    correct: true
  reference_answer: This is the same trade as with every timeout. Short means fast but nervous. Long means calm but
    slow.
  difficulty: 2
- key: process-pauses-do-1
  concept: process-pauses
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A swimming pool lets nobody in after 20:00. Ben looks at the clock in the tram: 19:40, and the pool is
    10 minutes away. "That is enough time." Then the tram stands still for an hour. At the pool, Ben remembers: "I
    have checked, I am in time." What is wrong?'
  options:
  - text: The check was right then and is out of date now
    correct: true
  - text: The check was wrong, since the clock in the tram was slow
    note: The clock may be perfectly right. The hour was lost after the check.
  - text: Ben should have looked at the clock twice in the tram
    note: Twice at 19:40 gives the same result. The delay came after that.
  reference_answer: A check holds for the moment in which it is made. Between checking and acting, time can pass.
    Programs have the same problem.
  difficulty: 1
- key: process-pauses-do-2
  concept: process-pauses
  kind: check
  dimension: application
  format: blanks
  prompt: Worker W1 holds a lease until second 20. It wants to write the price 24 to a file. Follow the times.
  text: 'Second 16: W1 checks its lease. It is still valid for {{4}} seconds.

    Second 17: W1 is paused, and it does {{not notice this}}.

    Second 20: the lease runs out. W2 gets it and writes the price 25.

    Second 32: W1 wakes up and goes on {{after the check}}. It writes 24.

    Now the file holds the price {{24}}.'
  decoys:
  - '25'
  - before the check
  - '20'
  replies:
  - piece: '25'
    gap: 4
    note: Who wrote last?
  - piece: before the check
    gap: 3
    note: A paused program goes on exactly where it stood. What had it already done?
  - piece: '20'
    gap: 1
    note: The lease *ends* at second 20. How long is that from second 16?
  - piece: '4'
    gap: 4
    note: This is the time that was left on the lease.
  reference_answer: W1 broke no rule that it knew of. It had checked. From its point of view, the writing followed
    the check at once.
  difficulty: 2
- key: process-pauses-do-3
  concept: process-pauses
  kind: check
  dimension: application
  format: fix
  prompt: A worker must write only while it holds its lease. A developer describes the program and draws a conclusion.
    Find the line that is wrong and fix it.
  lines:
  - Get the lease for 10 seconds
  - Work out the new prices
  - Check that the lease is still valid
  - If it is valid, write the prices to the file
  - So no write can take place after the lease has ended
  wrong: 4
  fix: So a write after the end is less likely, but possible
  decoys:
  - So a write after the end is possible only if the clock is wrong
  - So the write is safe if the check is made twice
  replies:
  - piece: So a write after the end is possible only if the clock is wrong
    note: The clock may be perfect. The worker can be paused between lines 3 and 4.
  - piece: So the write is safe if the check is made twice
    note: After the second check, there is again a moment in which the worker can be paused.
  reference_answer: Between the check and the write there is always a gap, however small. And the write itself can
    be held up on its way through the network.
  difficulty: 3
- key: process-pauses-do-4
  concept: process-pauses
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A developer suggests: "We stop working 2 seconds before the lease ends. This margin covers every pause."
    The lease lasts 10 seconds. How do you judge this?'
  options:
  - text: It solves the problem, since no pause takes more than 2 seconds
    note: A virtual machine can be stopped for minutes, and so can a laptop with a closed lid.
  - text: It is useless, since pauses occur only after the lease has ended
    note: Pauses can occur at any time. A pause of 1 second is caught by the margin.
  - text: It helps with short pauses, but no margin covers them all
    correct: true
  reference_answer: 'A margin makes the error rarer. If the data must never be wrong, the protection has to be in
    a place that is not paused together with the worker: the storage.'
  difficulty: 3
- key: fencing-tokens-do-1
  concept: fencing-tokens
  kind: check
  dimension: comprehension
  format: choice
  prompt: A doorkeeper lets guests into a room. Each booking has a number, and later bookings have higher numbers.
    The doorkeeper remembers the highest number seen so far, 12, and turns away lower ones. The guest with number
    12 went out for a coffee and comes back. What does the doorkeeper do?
  options:
  - text: Turn the guest away, since number 12 was already here
    note: The rule turns away *lower* numbers. 12 is not lower than 12.
  - text: Let the guest in, since no newer booking has come
    correct: true
  - text: Let the guest in and give out the number 13 for it
    note: A new number belongs to a new booking. This is still the same one.
  reference_answer: The holder of the newest booking may come as often as needed. Only when number 13 has appeared
    is 12 out of date.
  difficulty: 1
- key: fencing-tokens-do-2
  concept: fencing-tokens
  kind: check
  dimension: application
  format: blanks
  prompt: A lock service gives a growing number with each lease. The storage keeps the highest number that it has
    seen and refuses writes with a lower one. It has seen 6 so far. W1 gets the lease with number 7. W1 is paused.
    W2 gets the lease with number 8.
  text: 'W2 writes the price 25 with the number 8. The storage accepts and keeps the number {{8}}.

    W1 wakes up and writes the price 24 with the number {{7}}.

    The storage compares the two and {{refuses}}.

    The file still holds the price {{25}}.'
  decoys:
  - '9'
  - accepts
  - '24'
  - '6'
  replies:
  - piece: '9'
    gap: 1
    note: The storage does not count. It remembers the highest number that came with a write.
  - piece: '9'
    gap: 2
    note: W1 has asked for no new lease. It still uses its old number.
  - piece: accepts
    gap: 3
    note: A newer holder has already written. Compare 7 with the number that the storage keeps.
  - piece: '24'
    gap: 4
    note: Did this write go through?
  - piece: '6'
    gap: 1
    note: This was the highest number before the write of W2.
  reference_answer: Neither W1 nor the lock service had to notice anything. The storage found out by itself, from
    two numbers.
  difficulty: 2
- key: fencing-tokens-do-3
  concept: fencing-tokens
  kind: check
  dimension: application
  format: blanks
  prompt: 'A storage keeps one value and the highest fencing token seen so far. Write the method that accepts a write
    only if it does not come from an old holder. Return the state of the storage.


    Example: `write({''highest'': 8, ''value'': 25}, 7, 24)` returns `{''highest'': 8, ''value'': 25}`.


    Three pieces in the bank are mistakes.'
  text: "def write(store, token, new_value):\n    if {{token >= store['highest']}}:\n        store['highest'] = {{token}}\n\
    \        store['value'] = {{new_value}}\n    return store"
  decoys:
  - token > store['highest']
  - token <= store['highest']
  - store['highest'] + 1
  code: true
  replies:
  - piece: token > store['highest']
    gap: 1
    note: 'The holder of the newest lease could write only once. `write({''highest'': 8, ''value'': 25}, 8, 26)` returns
      `{''highest'': 8, ''value'': 25}`.'
  - piece: token <= store['highest']
    gap: 1
    note: 'This lets the old holder in. `write({''highest'': 8, ''value'': 25}, 7, 24)` returns `{''highest'': 7,
      ''value'': 24}`.'
  - piece: store['highest'] + 1
    gap: 2
    note: 'The storage would invent numbers that nobody was given. `write({''highest'': 8, ''value'': 25}, 8, 26)`
      returns `{''highest'': 9, ''value'': 26}`.'
  reference_answer: Test and change must be one step in the storage. Otherwise there would be a gap between check
    and act once more.
  difficulty: 3
- key: fencing-tokens-do-4
  concept: fencing-tokens
  kind: check
  dimension: comprehension
  format: choice
  prompt: A worker with a lease sends reminders by email. A colleague suggests a fencing token to keep an old worker
    from sending. The mail server belongs to another firm. What is the difficulty?
  options:
  - text: The mail server does not check the token
    correct: true
  - text: The worker cannot put a number into an email
    note: It can. But who refuses the mail because of this number?
  - text: The token becomes too large after many leases
    note: A counter has room for far more leases than will ever be given.
  reference_answer: Fencing works only if the place where the effect happens takes part. For such effects, you let
    a system of your own decide, for example one row for each reminder with a unique key.
  difficulty: 3
- key: leases-and-locks-recall-1
  concept: leases-and-locks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *lease* in a distributed system?
  options:
  - text: A lock that ends by itself after a set time
    correct: true
  - text: A lock that can be held by several workers at once
    note: That would be a shared lock. A lease is about *how long* a lock is valid.
  - text: A machine that is rented from a cloud provider
    note: The word is borrowed from renting. Here, a right is given for a time.
  reference_answer: As long as the holder is well, it renews the lease in good time. If it crashes, the lease runs
    out.
  difficulty: 1
- key: leases-and-locks-recall-2
  concept: leases-and-locks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a lock between machines need an end time?
  options:
  - text: Without one, two workers could hold the lock at once
    note: With one, this can happen. The end time solves another problem.
  - text: Its holder may crash and never give it back
    correct: true
  - text: Without one, the lock service would run out of memory
    note: A few forgotten locks take up hardly any space. They block the work.
  reference_answer: On one machine, the operating system notices that a program has ended. Between machines, nobody
    can be sure.
  difficulty: 1
- key: leases-and-locks-solve-1
  concept: leases-and-locks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lease is valid for 30 seconds. The holder renews it every 10 seconds, and each renewal gives a full 30
    seconds from that moment. The holder crashes immediately before its next renewal. How many seconds after the crash
    can another worker get the lease?
  answer: 20
  tolerance: 0
  unit: seconds
  reference_answer: The last renewal was 10 seconds before the crash, so 30 - 10 = 20 seconds are left. If it had
    crashed immediately after a renewal, it would be 30.
  difficulty: 3
- key: leases-and-locks-solve-2
  concept: leases-and-locks
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A worker holds a lease for sending the daily report. It crashes. Put the events in order.
  items:
  - W1 gets the lease until 9:30
  - W1 renews the lease until 9:40
  - W1 crashes
  - W2 asks for the lease and is refused
  - The lease runs out at 9:40
  - W2 asks again and gets the lease
  decoys:
  - W1 gives the lease back
  replies:
  - piece: W1 gives the lease back
    note: W1 has crashed. It does nothing any more.
  - piece: W2 asks again and gets the lease
    before: The lease runs out at 9:40
    note: As long as the lease of W1 is valid, nobody else gets it.
  - piece: W2 asks for the lease and is refused
    before: W1 crashes
    note: In this story, W2 asks twice after the crash. The first time is too early.
  reference_answer: The lock service never learned that W1 had crashed. It did not need to know. The end time did
    the work.
  difficulty: 2
- key: leases-and-locks-solve-3
  concept: leases-and-locks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Only one server at a time may act as the leader. It gets this right from a lock service for 15 seconds at
    a time.
  typed: true
  accept:
  - - Lease
    - LEASE
    - time-limited lock
    - Time-limited lock
    - TIME-LIMITED LOCK
    - a lease
    - A lease
    - A LEASE
    - timed lock
    - Timed lock
    - TIMED LOCK
    - lock with a timeout
    - Lock with a timeout
    - LOCK WITH A TIMEOUT
    - expiring lock
    - Expiring lock
    - EXPIRING LOCK
  - - Renew
    - RENEW
    - extend
    - Extend
    - EXTEND
    - refresh
    - Refresh
    - REFRESH
    - prolong
    - Prolong
    - PROLONG
    - reacquire
    - Reacquire
    - REACQUIRE
    - update
    - Update
    - UPDATE
  - - Stop
    - STOP
    - give up
    - Give up
    - GIVE UP
    - end
    - End
    - END
    - quit
    - Quit
    - QUIT
    - cease
    - Cease
    - CEASE
    - finish
    - Finish
    - FINISH
    - abandon
    - Abandon
    - ABANDON
    - step down from
    - Step down from
    - STEP DOWN FROM
  text: 'A right that ends by itself is called a {{lease}}.

    To keep it, the leader has to {{renew}} it before the 15 seconds are over.

    If this fails, the leader must {{stop}} acting as the leader, even if it feels well.'
  decoys:
  - delete
  - go on
  replies:
  - piece: delete
    gap: 2
    note: The leader wants to keep the right.
  - piece: go on
    gap: 3
    note: After 15 seconds, another server may have the right.
  reference_answer: The last line is the hard part. A server can only stop in time if it notices the time. The next
    question is what happens when it does not.
  difficulty: 2
- key: process-pauses-recall-1
  concept: process-pauses
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a program notice of a pause while it is paused?
  options:
  - text: It receives an error message as soon as the pause begins
    note: Who should handle the message? The program is standing still.
  - text: Nothing at all, and it goes on as if no time had passed
    correct: true
  - text: It notices the pause only if it lasts longer than its lease
    note: It knows neither the pause nor its length, unless it looks at a clock *afterwards*.
  reference_answer: It is like sleep without a dream. Only a look at a clock or a message from others shows that time
    has passed.
  difficulty: 1
- key: process-pauses-recall-2
  concept: process-pauses
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these can stop a running program for many seconds, without a crash?
  options:
  - text: Another program on the same machine has a syntax error
    note: That program does not run. It has no effect on yours.
  - text: The program itself reads a small number from its memory
    note: That takes far less than a millionth of a second.
  - text: The machine is short of memory and moves it to disk
    correct: true
  reference_answer: 'Other causes: a garbage collector that stops everything, a virtual machine that is moved to other
    hardware, or somebody who suspends the process by hand.'
  difficulty: 1
- key: process-pauses-solve-1
  concept: process-pauses
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A worker gets a lease at second 100 that is valid for 12 seconds. At second 105 it checks the lease, and
    at the same moment it is paused. How many seconds may the pause last at most, so that the lease has not run out
    when the worker wakes up?
  answer: 7
  tolerance: 0
  unit: seconds
  reference_answer: The lease ends at second 112, and 112 - 105 = 7. The worker cannot know in advance how long a
    pause will last.
  difficulty: 2
- key: process-pauses-solve-2
  concept: process-pauses
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A worker writes to a storage service over the network. It checks its lease immediately before sending, and
    it is never paused. Can its write still arrive after the lease has ended?
  options:
  - text: Yes, the message can be held up on the way
    correct: true
  - text: No, since the lease was still valid when it was sent
    note: It was valid when the message was *sent*. What counts is when the storage carries it out.
  - text: No, since the storage knows the end of each lease
    note: The storage gets a write. Unless you send more along, it knows nothing about leases.
  reference_answer: So it is not enough to make the worker reliable. The network can delay a message just as a pause
    delays a program.
  difficulty: 3
- key: process-pauses-solve-3
  concept: process-pauses
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Two workers damage a file, although each of them checked its lease. Put the events in order.
  items:
  - 'W1 checks its lease: valid'
  - W1 is paused
  - The lease of W1 runs out
  - W2 gets the lease
  - W2 writes the price 25
  - W1 wakes up and writes the price 24
  decoys:
  - 'W1 checks its lease again: valid'
  replies:
  - piece: 'W1 checks its lease again: valid'
    note: After the pause, the lease is no longer valid. And in this program, W1 checks only once.
  - piece: W2 gets the lease
    before: The lease of W1 runs out
    note: Until then, the lock service refuses.
  - piece: The lease of W1 runs out
    before: W1 is paused
    note: W1 would have renewed its lease if it had been running.
  reference_answer: The dangerous order is check, pause, write. No single step in this list is a mistake by itself.
  difficulty: 2
- key: process-pauses-solve-4
  concept: process-pauses
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A developer looks for the reason why two workers wrote to the same file. Each of them had tested its lease
    before writing.
  typed: true
  accept:
  - - Check
    - CHECK
    - test
    - Test
    - TEST
    - lease check
    - Lease check
    - LEASE CHECK
    - checking
    - Checking
    - CHECKING
    - validation
    - Validation
    - VALIDATION
    - lease test
    - Lease test
    - LEASE TEST
    - verification
    - Verification
    - VERIFICATION
  - - Paused
    - PAUSED
    - stopped
    - Stopped
    - STOPPED
    - suspended
    - Suspended
    - SUSPENDED
    - frozen
    - Frozen
    - FROZEN
    - halted
    - Halted
    - HALTED
    - interrupted
    - Interrupted
    - INTERRUPTED
    - blocked
    - Blocked
    - BLOCKED
    - stalled
    - Stalled
    - STALLED
  - - Expired
    - EXPIRED
    - ended
    - Ended
    - ENDED
    - run out
    - Run out
    - RUN OUT
    - lapsed
    - Lapsed
    - LAPSED
    - timed out
    - Timed out
    - TIMED OUT
    - finished
    - Finished
    - FINISHED
    - been lost
    - Been lost
    - BEEN LOST
    - been given away
    - Been given away
    - BEEN GIVEN AWAY
  text: 'The time between the {{check}} and the write is a gap in which anything can happen.

    One common cause is a program that is {{paused}} for some seconds, for example by the garbage collector.

    When it runs again, its right may have {{expired}} without its noticing.'
  decoys:
  - write
  - crashed
  - begun
  replies:
  - piece: write
    gap: 1
    note: The gap lies between two steps. This is the second one.
  - piece: crashed
    gap: 2
    note: After a crash, this program would not write anything any more.
  - piece: begun
    gap: 3
    note: It had the right before the gap. What can have happened to it since?
  reference_answer: 'This kind of error is called "check, then act". You have met it before: search for a key first,
    then insert it.'
  difficulty: 2
- key: fencing-tokens-recall-1
  concept: fencing-tokens
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *fencing token*?
  options:
  - text: A password that a worker needs in order to log in
    note: A password proves who you are. It does not show whether your lease is out of date.
  - text: A time at which the lease of a worker ends
    note: Times need clocks that agree. The token works without any clock.
  - text: A number that grows with each lease given out
    correct: true
  reference_answer: The holder sends it along with each write, and the storage refuses numbers that are lower than
    one it has already seen.
  difficulty: 1
- key: fencing-tokens-recall-2
  concept: fencing-tokens
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who has to check the fencing token so that a stale worker does no harm?
  options:
  - text: The worker, immediately before each write
    note: The worker may be paused after its check. This is the very problem to be solved.
  - text: The storage that carries out the write
    correct: true
  - text: The lock service, when a lease has ended
    note: The write does not go through the lock service. It never sees it.
  reference_answer: The check has to be at the last station, where nothing can come between the check and the effect.
  difficulty: 1
- key: fencing-tokens-solve-1
  concept: fencing-tokens
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team protects a file with leases and fencing tokens. One rule in its plan leaves a gap. Find it and fix
    it.
  lines:
  - The lock service gives each new lease a higher number
  - The worker sends its number with each write
  - The worker compares its number with the highest one
  - The storage remembers the highest number it has seen
  wrong: 2
  fix: The storage compares the number with the highest one
  decoys:
  - The worker compares its number twice before it writes
  - The lock service compares the numbers once a minute
  replies:
  - piece: The worker compares its number twice before it writes
    note: However often it compares, it can be paused after the last time.
  - piece: The lock service compares the numbers once a minute
    note: A minute is long, and the writes go past the lock service.
  reference_answer: The test must be at the place that writes, in the same step as the writing.
  difficulty: 3
- key: fencing-tokens-solve-2
  concept: fencing-tokens
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A storage has seen no token so far. It accepts a write if its token is at least as high as the highest one
    seen. Writes arrive in this order, with the tokens 3, 4, 3, 4, 6, 5, 6. How many of them are refused?
  answer: 2
  tolerance: 0
  unit: writes
  reference_answer: The second 3 is refused, because 4 has been seen. 5 is refused, because 6 has been seen. The second
    4 and the second 6 come from the newest holder at that moment and are accepted.
  difficulty: 2
- key: fencing-tokens-solve-3
  concept: fencing-tokens
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A storage service knows no fencing tokens. But it offers "write only if the version is still 41" and raises
    the version with each write. A worker reads version 41, works, is paused and then writes under this condition.
    Meanwhile, another worker has written. What happens?
  options:
  - text: The write is accepted, since the worker had read version 41
    note: That was before the pause. The storage checks the version at the time of the write.
  - text: Both versions are kept, and a person has to pick one of them
    note: This condition lets only one write through for each version.
  - text: The write is refused, since the version is now 42
    correct: true
  reference_answer: This is compare-and-set, as with lost updates. It protects one object without any lock service.
    The lease then only saves double work.
  difficulty: 3
- key: fencing-tokens-solve-4
  concept: fencing-tokens
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A lock service gives out leases with growing numbers. Worker K holds number 20 and is cut off from the network.
    Worker M gets number 21.
  typed: true
  accept:
  - - Token
    - TOKEN
    - number
    - Number
    - NUMBER
    - tokens
    - Tokens
    - TOKENS
    - a token
    - A token
    - A TOKEN
  - - 21 as the highest
    - 21 AS THE HIGHEST
  - - Refuse
    - REFUSE
    - reject
    - Reject
    - REJECT
    - deny
    - Deny
    - DENY
    - block
    - Block
    - BLOCK
    - turn down
    - Turn down
    - TURN DOWN
    - ignore
    - Ignore
    - IGNORE
    - decline
    - Decline
    - DECLINE
    - drop
    - Drop
    - DROP
    - discard
    - Discard
    - DISCARD
  text: 'The number that goes along with each write is called a fencing {{token}}.

    M writes, and the storage remembers {{21}}.

    When K is back and writes with the number 20, the storage must {{refuse}} the write.'
  decoys:
  - lease
  - '22'
  - accept
  replies:
  - piece: lease
    gap: 1
    note: This is the right itself. What is the name of the number that belongs to it?
  - piece: '22'
    gap: 2
    note: Nobody has been given this number yet.
  - piece: accept
    gap: 3
    note: Then the file would hold the result of the older worker.
  reference_answer: K has done nothing wrong and will learn of its loss from the refusal. It should then stop and
    ask for a new lease.
  difficulty: 2
- key: process-pauses-connect-2
  concept: process-pauses
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A monitor suspects a leader because its heartbeats are missing, and another server takes over. The old leader
    was only paused. Why can better monitoring alone never remove this danger?
  options:
  - text: Monitoring is always slower than the storage service
    note: The speed is not the point. Even a fast monitor sees only silence.
  - text: A pause and a crash look the same from outside
    correct: true
  - text: Heartbeats are lost more often than other messages
    note: They are messages like any others. The trouble is what their absence means.
  reference_answer: The detector can be wrong, and so the storage must be able to refuse the old leader. Detection
    makes the system fast. Fencing makes it correct.
  difficulty: 3
- key: fencing-tokens-connect-1
  concept: fencing-tokens
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A payment request carries an idempotency key, and a write by a lease holder carries a fencing token. Both
    are sent along with a request. How do their tasks differ?
  options:
  - text: The key stops a repeat, and the token stops an old holder
    correct: true
  - text: The key stops an old holder, and the token stops any repeat
    note: A repeat with the same token is accepted. The storage lets the newest holder write as often as it likes.
  - text: They do the same, but the key is a text and the token a number
    note: A key is only compared for equality. For a token, it matters which one is higher.
  reference_answer: 'The receiver asks two different questions: "Have I seen this request?" and "Has somebody newer
    been here?"'
  difficulty: 3
- key: leases-and-locks-distinguish-1
  concept: leases-and-locks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A worker holds a lease of 30 seconds. The storage that it writes to checks nothing. What does the lease
    give by itself, and what does it not give?
  groups:
    The lease gives this:
    - The task becomes free after a crash
    - Usually only one worker is at work
    It does not:
    - A paused holder can write no more
    - The service learns why W1 is silent
  replies:
  - piece: The task becomes free after a crash
    note: The end time passes and another worker can ask.
  - piece: Usually only one worker is at work
    note: While renewals arrive, nobody else gets the lease.
  - piece: A paused holder can write no more
    note: The holder may wake up and write. Nothing stands in its way.
  - piece: The service learns why W1 is silent
    note: It only sees that no renewal came.
  reference_answer: A lease frees a task after a crash. It does not tell anybody why the holder is silent, and it
    does not stop a late write.
  difficulty: 3
- key: leases-and-locks-transfer-1
  concept: leases-and-locks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A nightly job uses a lease of 60 seconds. Worker X gets it at second 0, renews it at seconds 20 and 40,
    and crashes at second 50. Worker Y asks for it at seconds 0, 15, 30, 45 and so on, every 15 seconds. At which
    second does Y get the lease?
  answer: 105
  tolerance: 0
  reference_answer: The last renewal at second 40 holds until second 100. The first request of Y after that is at
    second 105.
  difficulty: 3
- key: process-pauses-distinguish-1
  concept: process-pauses
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Worker W1 holds a lease and falls silent. Which of these can happen if W1 was paused, but not if its process
    had crashed?
  options:
  - text: The lease of W1 runs out without a renewal
    note: This happens after a crash as well.
  - text: A monitor hears no heartbeat from W1 any more
    note: Silence follows from both.
  - text: W1 writes later on the strength of an old check
    correct: true
  reference_answer: A crashed process does nothing more. A paused one goes on where it was, with what it knew before.
  difficulty: 3
- key: process-pauses-transfer-1
  concept: process-pauses
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A dosing device may pump only while its lease is valid. It checks that at least 3 seconds are left and
    then pumps for 2 seconds. A check finds 5 seconds left. Right after it, the program is paused for 9 seconds.
    How many seconds after the end of the lease does the pump stop?
  answer: 6
  tolerance: 0
  unit: seconds
  reference_answer: 'The pause ends 4 seconds after the lease did. Only then does the pump start, and it runs its
    full 2 seconds: 4 + 2 = 6.'
  difficulty: 3
- key: fencing-tokens-distinguish-1
  concept: fencing-tokens
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A storage must refuse writes from a holder that has been replaced. Which number, sent along with each
    write, can do this job?
  options:
  - text: The fixed ID of the worker that sends the write
    note: IDs do not rise with each new lease. A new holder may have a lower one.
  - text: A counter that the lock service raises per lease
    correct: true
  - text: The time on the clock of the worker as it writes
    note: A stale worker that wakes up writes with a later time than its successor did.
  - text: How often this worker has renewed its own lease
    note: Each worker counts by itself, so the counts of two holders cannot be compared.
  reference_answer: A fencing token must grow with every new holder, so that the storage can tell old from new.
  difficulty: 3
- key: fencing-tokens-transfer-1
  concept: fencing-tokens
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A table holds the live config and its token, now 33. A new leader with token 34 writes twice, and both
    writes must work. Writes with a token below the stored one must fail. Fix the wrong line.
  code: true
  lines:
  - UPDATE config
  - SET value = 'v2', token = 34
  - WHERE id = 1 AND token = 34;
  wrong: 2
  fix: WHERE id = 1 AND token <= 34;
  decoys:
  - WHERE id = 1 AND token < 34;
  - WHERE id = 1 AND token >= 34;
  replies:
  - piece: WHERE id = 1 AND token < 34;
    note: The first write works, but the second finds 34 stored and changes nothing.
  - piece: WHERE id = 1 AND token >= 34;
    note: The stored token is 33, so even the first write changes nothing.
  reference_answer: '`token <= 34` lets the holder of token 34 write as often as it likes, and shuts out everybody
    with a lower token once 34 is stored.'
  difficulty: 3
---

## A booking with an end {#leases-and-locks}
<!-- locator: Idea 1 -->
<!-- concept: leases-and-locks -->
<!-- level: beginner -->

A firm has one meeting room. Whoever wants it takes the key at the front desk.

One day, a guest takes the key and never comes back. The room stays locked. Nobody knows whether the guest is still working in there. All others wait.

So the front desk changes the rule. The room is given out **until a fixed time**. "You have it until 15:00. If you need longer, call me before that."

If a guest disappears now, the harm is small. At 15:00, the room is free again. The front desk does not need to know what happened.

Computers have the same problem. Sometimes only one worker may do a task, for example import the prices of the day. It takes a **lock**. If it crashes, it cannot give the lock back.

So the lock gets an end time. A lock that ends by itself is called a **lease**. A worker that needs more time **renews** it.

<!-- level: intermediate -->

The front desk is now a lock service with a small table: task, holder, valid until. A lease lasts 10 seconds, and the holder renews it every 5 seconds.

1. Second 0: W1 gets the lease for "import prices", valid until 10.
2. Second 5: W1 renews. Valid until 15.
3. Second 7: W1 crashes.
4. Second 8: W2 asks. The answer is no, since the table says "W1, until 15".
5. Second 15: the lease has run out. W2 asks again and gets it, valid until 25.

The service never found out that W1 had crashed. It did not have to.

**How long should a lease be?** It is a timeout, with the usual trade:

- A **long** one leaves the task lying idle after a crash.
- A **short** one is lost when a renewal is late, although the worker is well.

Holders renew long before the end, so that one lost message does no harm.

The service itself must not give the lease to two workers. So it usually runs on several machines that agree. ZooKeeper and etcd are built for this.

<!-- level: advanced -->

**Whose clock?** The service measures the lease with its own clock, and the holder with another. They need not show the same time of day, but they must run at nearly the same speed. A careful holder starts to count *before* it sends its request. Then its lease ends a little earlier in its own view than in that of the service.

**What do you need the lock for?** Martin Kleppmann separates two purposes:

- *Efficiency:* two workers would do the same work twice. That wastes a little money. A simple lease will do.
- *Correctness:* two workers would damage the data. Then a lease alone is not enough, as the next two ideas show.

**A grace period.** Google's lock service Chubby can hold a lock back for a while if its holder has failed, at that time for up to one minute. So delayed messages of the old holder have time to arrive. The authors call this imperfect.

**In daily use.** Kubernetes keeps Lease objects. With them, several copies of a control program decide which of them is active.


## The guest who fell asleep {#process-pauses}
<!-- locator: Idea 2 -->
<!-- concept: process-pauses -->
<!-- level: beginner -->

A guest has the room until 15:00. At 14:50, the guest looks at the clock. "Ten minutes left. That is enough to write my results on the board."

Then the guest falls asleep at the table.

At 15:00, the front desk gives the room to a new group. They wipe the board and write down their plan. At 15:30 they go to fetch coffee.

Now the guest wakes up. For the guest, no time has passed. It is still "ten minutes left". The guest walks to the board, wipes it and writes down the old results.

The plan of the new group is gone. And yet the guest had looked at the clock.

A program can fall asleep too. It is **paused** for seconds or even minutes, and then goes on exactly where it was. It notices nothing. If its lease has run out in the meantime, it does not know.

<!-- level: intermediate -->

The sleeping guest is worker W1, and the board is a file with a price. The program of W1 has two steps: check the lease, then write.

1. Second 16: W1 checks. The lease is valid until 20.
2. Second 17: W1 is **paused**.
3. Second 20: the lease runs out. W2 gets it.
4. Second 24: W2 writes 25.
5. Second 32: W1 wakes up. The check is behind it, so it writes 24.

The new price is overwritten by an old one. Both workers followed the rules.

What can pause a program?

- A **garbage collector** that stops the whole program to clean up memory.
- A **virtual machine** that is stopped or moved to other hardware.
- Too little memory, so that parts of the program are moved to disk.
- A laptop whose lid is closed.

A second check does not help. The pause can come after that one too. And even without a pause, the write can be **held up in the network**.

So a worker cannot protect the data from itself.

<!-- level: advanced -->

**How long are pauses?** Modern garbage collectors do most of their work while the program runs, and they often stop it for a few milliseconds or less. Others can stop it for seconds. But a collector is only one cause of many. For a proof, the length does not matter. A pause of *any* length can occur at *any* point.

**Even a look at the clock can mislead.** On Linux, the usual monotonic clock does not count the time during which the whole system is suspended. A program that measures its lease with it can wake up and believe that the lease is still valid. `CLOCK_BOOTTIME` includes this time.

**Can one rule pauses out?** Systems for airbags or aircraft guarantee a longest reaction time. This needs a special operating system, careful programming and much testing. For servers it is rarely worth the cost.

**Living with it.** Some services watch themselves. If a thread that should wake up every 100 ms wakes up after 5 seconds, the process gives up its role. This makes the danger smaller and does not remove it.


## The number on the booking {#fencing-tokens}
<!-- locator: Idea 3 -->
<!-- concept: fencing-tokens -->
<!-- level: beginner -->

The front desk thinks about the guest who fell asleep. Looking at the clock did not help. So there is a new rule.

Each booking gets a **number**. The first one gets 1, the next one 2, and so on. The numbers never go down.

A doorkeeper stands beside the board. Whoever wants to write shows the number. The doorkeeper remembers the **highest** number that has come so far.

The sleeping guest had number 7. The new group got number 8 and has already written on the board. Now the guest wakes up and wants to write. "Number 7? Number 8 has been here. You may not write any more."

The guest did not have to notice anything. No clock was needed.

For computers, this number is called a **fencing token**. The lock service gives it out with each lease. The doorkeeper is the **storage**. It refuses each write that comes with a number that is too low.

<!-- level: intermediate -->

The doorkeeper becomes a comparison in the storage. The lock service gives each lease a higher number.

1. W1 gets the lease with **token 7** and is paused.
2. The lease runs out. W2 gets it with **token 8**.
3. W2 sends "write 25, token 8". The storage has seen 6 at most. It accepts and remembers 8.
4. W1 wakes up and sends "write 24, token 7". The storage compares: 7 is less than 8. **Refused.**

The price stays at 25. W1 learns from the error that it is out of date.

Three things are needed:

- The numbers only ever **grow**.
- **Each write** carries its token.
- The **storage** checks it, in one step with the write.

If the storage knows no tokens, a conditional write often helps: "write only if the version is still 41". This is the compare-and-set that you know from lost updates.

So the lease makes sure that *mostly* only one works. The token makes sure that the data stays right when two do.

<!-- level: advanced -->

**A gap that remains.** The storage refuses token 7 only after it has *seen* 8. Suppose W2 reads the file, and then the late write of W1 arrives before the first write of W2. It is accepted, and W2 goes on with a price that it read before. So W2 should show its token already when it reads, or begin with a small write.

**Several storages.** Each one has to check for itself. A storage that has not heard of token 8 still accepts token 7.

**Fencing by force.** Database clusters often cut the power of the old leader. This works with a storage that knows no tokens, as long as you can reach the switch.

**You will see it again.** Chubby calls such a proof a *sequencer*. Kafka gives producers and leaders an *epoch*. Raft has *terms*. It is the same idea each time: a number that shows who is out of date.

**Where the picture breaks down:** a room has one door and one doorkeeper. A worker may act in many places, and some of them, such as a mail server, have no doorkeeper at all.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on process pauses, leases and fencing.
- [How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) by Martin Kleppmann: what a lock is for, and why a time limit is not enough.
- [The Chubby lock service](https://research.google.com/archive/chubby-osdi06.pdf) by Mike Burrows, 2006: see section 2.4 on locks and sequencers.
