---
slug: failing-gracefully
title: Failing gracefully
objectives:
- Decide in advance what a page shows when one of its parts fails
- Say when a program should stop calling a part, and when it tries again
concepts:
- fallback-answers
- circuit-breakers
exercises:
- key: fallback-answers-do-1
  concept: fallback-answers
  kind: check
  setting: design
  dimension: application
  format: sort
  prompt: A train app must stay useful and must never pretend. What should it do when each part fails?
  groups:
    Leave it out:
    - Adverts for hotels
    - Photos of the station
    Show the saved one, with its age:
    - Today's timetable
    - The list of all stations
    Say "not possible now":
    - Paying for a ticket
    - Giving back a ticket
  replies:
  - piece: Adverts for hotels
    note: Nobody came for them, and nobody misses them.
  - piece: Photos of the station
    note: The trip can be planned without them.
  - piece: Today's timetable
    note: It rarely changes during the day, and the travellers need it.
  - piece: The list of all stations
    note: It hardly ever changes, so a saved copy is nearly always right.
  - piece: Paying for a ticket
    note: A guess about money does harm. Say it openly.
  - piece: Giving back a ticket
    note: The app must not promise money that it cannot send.
  reference_answer: Unimportant parts vanish, slow-changing facts get old copies, and promises wait.
  difficulty: 2
- key: fallback-answers-do-2
  concept: fallback-answers
  kind: check
  dimension: application
  format: fix
  prompt: Fallbacks of a train app. One of them misleads the travellers. Find it and fix it.
  lines:
  - 'No photos: show the name of the station'
  - 'No delays known: show "on time"'
  - 'No map: show the address'
  - 'No adverts: show nothing'
  wrong: 1
  fix: 'No delays known: show "delays unknown"'
  decoys:
  - 'No delays known: show the delays of yesterday'
  - 'No delays known: show an error page'
  replies:
  - piece: 'No delays known: show the delays of yesterday'
    note: Yesterday's delays say nothing about today.
  - piece: 'No delays known: show an error page'
    note: Then the traveller also loses the timetable, which still works.
  reference_answer: '"Unknown" and "none" are different answers. The page has to say which one it is.'
  difficulty: 1
- key: library-app
  concept: fallback-answers
  kind: check
  dimension: application
  format: fix
  prompt: Fallbacks of a library app. One of them misleads the readers. Find it and fix it.
  lines:
  - 'No covers: show the title'
  - 'No map of the shelves: show the shelf number'
  - 'Reserving does not work: show "Reserved"'
  - 'No tips for other books: show nothing'
  wrong: 2
  fix: 'Reserving does not work: show "Not possible now"'
  decoys:
  - 'Reserving does not work: show nothing'
  - 'Reserving does not work: close the app'
  replies:
  - piece: 'Reserving does not work: show nothing'
    note: Then the reader cannot tell whether the book is waiting for them.
  - piece: 'Reserving does not work: close the app'
    note: Then the reader also loses the search, which still works.
  reference_answer: An honest "not now" costs a moment. A false "Reserved" costs a trip to the library.
  difficulty: 1
  case_of: fallback-answers-do-2
- key: circuit-breakers-do-1
  concept: circuit-breakers
  kind: check
  dimension: application
  format: order
  prompt: A part breaks down and later recovers. Put the life of the breaker in order.
  items:
  - The breaker is closed, and calls go through
  - Five calls in a row fail
  - The breaker opens, and no calls are made
  - 30 seconds pass
  - One trial call goes through and works
  - The breaker closes again
  replies:
  - piece: The breaker opens, and no calls are made
    before: Five calls in a row fail
    note: What would make it open? It needs a reason.
  - piece: One trial call goes through and works
    before: 30 seconds pass
    note: Give the part some rest first.
  - piece: The breaker closes again
    before: One trial call goes through and works
    note: First it has to know that the part works again.
  reference_answer: Closed, open, a trial, closed. The trial decides.
  difficulty: 1
- key: circuit-breakers-do-2
  concept: circuit-breakers
  kind: check
  dimension: application
  format: blanks
  prompt: The breaker opens after 3 failures in a row. A success starts the count again. The program should print
    6, the number of calls made before it opens.
  code: true
  text: "calls = [\"bad\", \"bad\", \"ok\", \"bad\",\n         \"bad\", \"bad\", \"ok\"]\nfails = made = 0\nfor\
    \ call in calls:\n    if fails == 3:\n        break\n    made += 1\n    if call == \"ok\":\n        fails =\
    \ {{0}}\n    else:\n        fails = {{fails + 1}}\nprint(made)"
  decoys:
  - '1'
  replies:
  - piece: fails + 1
    gap: 1
    note: Then a success would count as a failure.
  - piece: '1'
    gap: 1
    note: Then a success leaves one failure behind, and the breaker opens too early.
  - piece: '0'
    gap: 2
    note: Then the failures are never counted, and the breaker never opens.
  - piece: '1'
    gap: 2
    note: Then the count stays at 1, and the breaker never opens.
  reference_answer: 'Two failures, a success, then three failures: the seventh call is not made.'
  difficulty: 3
- key: fallback-answers-recall-1
  concept: fallback-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  typed: true
  text: When a part fails, show {{less}} instead of {{nothing}}.
  decoys:
  - more
  - everything
  accept:
  - - Less
    - LESS
    - a little less
    - A little less
    - a bit less
    - A bit less
    - a smaller page
    - A smaller page
    - a simpler page
    - A simpler page
    - fewer things
    - Fewer things
  - - Nothing
    - NOTHING
    - an error
    - An error
    - an error page
    - An error page
    - a blank page
    - A blank page
    - an empty page
    - An empty page
    - no page
    - No page
  replies:
  - piece: more
    gap: 1
    note: One part is missing. Can the page still show everything?
  - piece: everything
    gap: 2
    note: What would a badly built page show?
  reference_answer: The rest of the page still works, so the user should get it.
  difficulty: 1
- key: fallback-answers-recall-2
  concept: fallback-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A page shows a saved value, because the part with the new one is down. Type the missing word.
  typed: true
  text: The page should also show the {{age}} of the value.
  decoys:
  - size
  accept:
  - - Age
    - AGE
    - time
    - Time
    - TIME
    - date
    - Date
    - DATE
    - timestamp
    - Timestamp
    - TIMESTAMP
    - date and time
    - Date and time
  replies:
  - piece: size
    gap: 1
    note: The value was right once. What does the reader need to know?
  reference_answer: '"As of 16:50" keeps an old value honest.'
  difficulty: 1
- key: fallback-answers-apply-1
  concept: fallback-answers
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: choice
  prompt: 'A cache answers 10,000 reads a second. The database behind it can do 2,000. The plan says: "If the cache
    fails, ask the database each time." What is wrong with it?'
  options:
  - text: The database gets five times what it can bear
    correct: true
  - text: The database gives older answers than the cache
    note: 'It is the other way round: the cache holds the copies.'
  - text: The readers would notice that the cache failed
    note: That would do little harm. Look at the two numbers.
  reference_answer: 10,000 is five times 2,000. The fallback would turn one failure into two.
  difficulty: 2
- key: fallback-answers-distinguish-1
  concept: fallback-answers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Some data cannot be loaded. Is the text on the page honest, or does it mislead?
  groups:
    Honest:
    - '"Prices as of 10:40"'
    - '"Reviews cannot be shown now"'
    Misleading:
    - '"0 reviews"'
    - '"In stock", from last week'
  replies:
  - piece: '"Prices as of 10:40"'
    note: It is old, and it says so.
  - piece: '"Reviews cannot be shown now"'
    note: The reader knows that something is missing.
  - piece: '"0 reviews"'
    note: There may be hundreds. Unknown is not zero.
  - piece: '"In stock", from last week'
    note: The value is old, and nothing on the page says so.
  reference_answer: A fallback may be old or empty, as long as the page says so.
  difficulty: 3
- key: fallback-answers-transfer-1
  concept: fallback-answers
  kind: end_check
  stage: transfer
  setting: incident
  dimension: synthesis
  format: choice
  prompt: At noon, all audio guides of a museum stop working. The paintings are fine. What fits the idea of this
    lesson?
  options:
  - text: Close the museum until they work again
    note: The paintings can still be seen. This is "nothing" instead of "less".
  - text: Hand out the silent guides and say nothing
    note: The visitors notice only in front of the first painting.
  - text: Hand out a printed sheet and say why
    correct: true
  reference_answer: The visit gets a little poorer, but it goes on, and everybody knows what is missing.
  difficulty: 2
- key: circuit-breakers-recall-1
  concept: circuit-breakers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: While a circuit breaker is {{open}}, no calls go through.
  decoys:
  - closed
  accept:
  - - Open
    - OPEN
    - tripped
    - Tripped
    - TRIPPED
  replies:
  - piece: closed
    gap: 1
    note: 'Think of electricity: in a closed circuit, current flows.'
  reference_answer: A closed circuit lets current flow, and an open one does not.
  difficulty: 1
- key: circuit-breakers-recall-2
  concept: circuit-breakers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The pause of a breaker is over. Type the missing word.
  typed: true
  text: First, a single {{trial}} call goes through, to see if the part works again.
  decoys:
  - urgent
  accept:
  - - Trial
    - TRIAL
    - test
    - Test
    - TEST
    - probe
    - Probe
    - PROBE
    - testing
    - Testing
    - TESTING
    - check
    - Check
    - CHECK
    - sample
    - Sample
    - SAMPLE
    - exploratory
    - Exploratory
    - EXPLORATORY
  replies:
  - piece: urgent
    gap: 1
    note: The purpose is not to get something done, but to find something out.
  reference_answer: If it works, the breaker closes. If it fails, the pause begins again.
  difficulty: 1
- key: circuit-breakers-apply-1
  concept: circuit-breakers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page waits 3 seconds for a part that is dead, and then gives up. 150 pages a second do this. How many
    pages are waiting at any moment?
  answer: 450
  tolerance: 0
  reference_answer: 'Pages of the last 3 seconds are still waiting: 150 x 3 = 450. An open breaker brings this down
    to about 0.'
  difficulty: 2
- key: circuit-breakers-apply-2
  concept: circuit-breakers
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A shop asks 10 delivery firms for prices, through one shared breaker. The system of one firm goes down,
    and now the shop shows no prices at all. What do you change?
  options:
  - text: Give the breaker a longer pause
    note: Then the nine healthy firms are cut off for even longer.
  - text: Give each firm its own breaker
    correct: true
  - text: Let the breaker open more slowly
    note: The sick firm would still open it for all ten, only later.
  reference_answer: Each part that can fail alone needs its own breaker. Then one firm is missing, and nine prices
    are shown.
  difficulty: 3
- key: circuit-breakers-distinguish-1
  concept: circuit-breakers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A call has failed. Is it better to try it again, or to stop calling for a while?
  groups:
    Try again:
    - One call in 1,000 fails
    - A cable was unplugged for a moment
    Stop for a while:
    - Every call has failed for 5 minutes
    - The part is drowning in requests
  replies:
  - piece: One call in 1,000 fails
    note: The next one will very probably work.
  - piece: A cable was unplugged for a moment
    note: It is back already, so a second call finds its way.
  - piece: Every call has failed for 5 minutes
    note: There is no reason to think that the next one will work.
  - piece: The part is drowning in requests
    note: More calls make it worse. It needs a rest.
  reference_answer: Repeat after a rare, short fault. Stop when the fault lasts, or when the calls themselves do
    harm.
  difficulty: 3
- key: circuit-breakers-transfer-1
  concept: circuit-breakers
  kind: end_check
  stage: transfer
  setting: incident
  dimension: synthesis
  format: choice
  prompt: A hotel desk rings a taxi firm for its guests. For an hour the line has been dead, and every guest waits
    two minutes before hearing it. What follows the idea of a breaker?
  options:
  - text: Ring twice for each guest, to be sure
    note: Then every guest waits twice as long for the same dead line.
  - text: Never ring this firm again
    note: The line may be repaired tomorrow. A breaker tries again.
  - text: Try now and then, and tell guests so
    correct: true
  reference_answer: The guests get an answer without waiting, and an occasional trial shows when the line works
    again.
  difficulty: 2
- key: circuit-breakers-connect-1
  concept: circuit-breakers
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: A travel page shows the weather. The weather service has been failing, and the breaker is open. What should
    the page do now?
  options:
  - text: Wait until the breaker closes, then load
    note: Then the whole page waits for its least important part.
  - text: Show the forecast of 14:00, with its time
    correct: true
  - text: Call the service again for this one reader
    note: An open breaker is there to prevent exactly this.
  reference_answer: The breaker saves the waiting, and the fallback fills the gap. Each is only half the plan.
  difficulty: 4
---

## The salmon is off tonight {#fallback-answers}
<!-- locator: Idea 1 -->
<!-- concept: fallback-answers -->
<!-- level: beginner -->

A train app shows the next trains and how full each one is. Then the part that knows how full they are breaks down.

A badly built app now shows an error page, and nobody finds a train. A well-built one shows the trains and leaves out the bar.

**When a part fails, show less instead of nothing.** What is shown in its place is called a **fallback**.

A restaurant does this every evening. The salmon has run out, so the waiter crosses it off and serves the rest.

The picture stops here: a guest sees the crossed-out line. An app must say how old a saved value is, and a gap can lie. If delays are unknown and the app says "on time", people miss their trains.

<!-- level: intermediate -->

A train app is built from several parts. For each one, the team decides *in advance* what the page shows without it:

| Part that fails | The page shows |
|---|---|
| how full it is | no bar |
| timetable | the saved one, "as of 16:50" |
| ticket sales | "not possible right now" |

**When a part fails, show less instead of nothing.** The replacement is a **fallback**. Three rules keep it honest:

- **True:** an old value shows its age. Unknown is not "on time".
- **Cheap:** it must not load another part that is already busy.
- **Tried out:** switch the part off on purpose, and look.

A restaurant crosses out the salmon and serves the rest. But a guest sees the line, and a gap in an app can go unnoticed.

<!-- level: advanced -->

**When does a fallback make things worse?** A cache answers 10,000 reads a second and fails. The fallback asks the database, which can do 2,000. Now the database fails too. Better: a simple page for most readers.

**Why do fallbacks surprise people?** They run only on bad days, so their faults stay hidden. Keep them simple, or use them every day.

**Where is none allowed?** For money and the last free seat, a guess does harm. Say that it is not possible now.

**What do you gain?** A part that a page can do without no longer counts in its [availability](concept:availability-arithmetic).

**Where the picture breaks down:** a kitchen knows at once that the salmon is gone. A program first waits for an answer, as the next idea shows.


## Stop ringing the dead line {#circuit-breakers}
<!-- locator: Idea 2 -->
<!-- concept: circuit-breakers -->
<!-- level: beginner -->

One part of a train app knows how full the trains are. Now it gives no answer at all. For each page, the app waits 2 seconds, gives up and leaves out the bar. The page is right, but slow.

After five failures in a row, the app stops asking. For 30 seconds, it leaves out the bar at once. Then it makes *one* trial call. If that works, all is normal again.

**After several failures, stop calling for a while. Then try once.** This is a **circuit breaker**.

It is like a dead phone line. You stop ringing, and try again after lunch.

The picture stops here: you go by feeling. A program needs two numbers: how many failures, and how long a pause.

<!-- level: intermediate -->

One part of a train app has stopped answering. 100 pages a second each wait 2 seconds for it. So 200 pages are waiting at any moment, for nothing.

**After several failures, stop calling for a while. Then try once.** This **circuit breaker** has three states:

- **Closed:** calls go through. Five failures in a row open it.
- **Open:** no calls for 30 seconds. The page uses its fallback at once.
- **Half-open:** the pause is over, and one trial call goes through. If it works, the breaker closes. If not, it opens again.

In a *closed* electric circuit, current flows.

It is like a dead phone line: stop ringing, and try again after lunch. But you go by feeling, and a program needs numbers.

<!-- level: advanced -->

**Breaker or retry?** A retry hopes that the next call works. A breaker expects that it will not. Both need a time limit for each call: see [choosing a timeout](concept:choosing-timeouts) and [retrying without knowing](concept:ambiguous-retries).

**Why only a trial call?** A part that has just recovered is weak. If all callers come back at once, it falls over again.

**What counts as a failure?** Timeouts and server errors. "No such station" is a good answer to a bad question.

**How many breakers?** One for each part that can fail alone. If ten partners share one, a sick partner cuts off nine healthy ones.

**Where the picture breaks down:** one person stops ringing. Here, each server counts for itself, so some still call while others have stopped.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

How long to wait and when to repeat a call is the subject of [Designing Data-Intensive Applications](/pathways/data-intensive-applications), in the lessons "No answer" and "Pay only once".

- [Avoiding fallback in distributed systems](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems), in the Amazon Builders' Library: why a rarely used plan B is risky.
- [Circuit Breaker pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker), in the Azure Architecture Center: the three states in detail.
