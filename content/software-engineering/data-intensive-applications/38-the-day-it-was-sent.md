---
slug: the-day-it-was-sent
title: The day it was sent
objectives:
- Tell a stream from a finished pile of data
- Put each event into the window in which it happened
- Trace a watermark and decide what happens to a trade that arrives too late
concepts:
- event-streams
- event-time-windows
- late-events-and-watermarks
exercises:
- key: event-streams-do-1
  concept: event-streams
  kind: check
  dimension: comprehension
  format: choice
  prompt: A bakery wants to know when its bread is running out. Until now, somebody counted all the sales of the day
    after closing time. What should change?
  options:
  - text: Count all the sales twice after closing time
    note: The number would be more certain, but the bread ran out at noon.
  - text: Keep a running count and look at it after each sale
    correct: true
  - text: Wait until no more customers will ever come, and then count
    note: That day does not come. Tomorrow there are new customers.
  reference_answer: Sales never end. To act in time, you need an answer that is brought up to date with each event.
  difficulty: 1
- key: event-streams-do-2
  concept: event-streams
  kind: check
  dimension: application
  format: blanks
  prompt: A program shows how many shares of Alder have been traded today. It handles each trade as it comes in. The
    trades so far are 100, 50 and 200 shares.
  text: 'After the first trade, the screen shows 100. After the second, it shows {{150}}.

    After the third, it shows {{350}}.

    Then a trade of 30 shares comes in. The program adds it to {{the last total}} and does not read the old trades
    again.

    It can never say that a total is {{final}}, since the next trade may already be on its way.'
  decoys:
  - '200'
  - the first trade
  - too low
  replies:
  - piece: '200'
    gap: 1
    note: This is the size of the third trade alone.
  - piece: '200'
    gap: 2
    note: This is only the third trade. What came before it?
  - piece: the first trade
    gap: 3
    note: Then the trades of 50 and 200 shares would be missing.
  - piece: too low
    gap: 4
    note: At the moment it is shown, the total is right for all trades that have arrived.
  - piece: '350'
    gap: 1
    note: This is the total after three trades.
  reference_answer: The program keeps one number, the total so far. It replaces the pile of all old trades.
  difficulty: 2
- key: event-streams-do-3
  concept: event-streams
  kind: check
  dimension: application
  format: sort
  prompt: Data can be a finished set or an endless stream. Sort these inputs.
  groups:
    Finished:
    - All orders of the year 2024
    - The product table as it was last night
    Endless:
    - Clicks on the pages of a shop
    - Temperature readings of a cold store
    - Trades at a stock exchange
  replies:
  - piece: All orders of the year 2024
    note: Can another order still be placed in that year?
  - piece: The product table as it was last night
    note: It is a picture of one moment. It does not change any more.
  - piece: Clicks on the pages of a shop
    note: When has the last click been made?
  - piece: Temperature readings of a cold store
    note: The sensor sends the next value in a few seconds.
  - piece: Trades at a stock exchange
    note: Each trading day is followed by another one.
  reference_answer: You can cut a finished part out of an endless stream, for example "yesterday". This is what a
    nightly batch job does.
  difficulty: 1
- key: event-streams-do-4
  concept: event-streams
  kind: check
  dimension: comprehension
  format: choice
  prompt: A company makes one sales report a month for the tax office. A developer wants to replace the monthly batch
    job by a stream processor that runs day and night. What do you say?
  options:
  - text: The stream is better, since fresh numbers are always worth the effort
    note: The tax office wants one final number each month. A service that must run all the time costs work and money.
  - text: The stream is better, since a batch job cannot handle a whole month of data
    note: A month is a finished input. That is what batch jobs are made for.
  - text: The batch job fits, since nobody acts on the report sooner
    correct: true
  reference_answer: Ask what somebody does with the answer, and how soon. A fraud warning is worthless after a day.
    A monthly report is not.
  difficulty: 2
- key: event-time-windows-do-1
  concept: event-time-windows
  kind: check
  dimension: comprehension
  format: choice
  prompt: A post office reports how many parcels were *sent* each day. One parcel was sent on Tuesday at 23:50, and
    another on Wednesday at 0:10. Both reach the sorting hall together, on Thursday at 8:00. How are they counted?
  options:
  - text: Both for Thursday, since they arrived together
    note: The report asks when people sent them. The arrival depends on the road.
  - text: Both for Tuesday, since they belong to one night
    note: The report goes by days. At 0:10, a new day had begun.
  - text: One for Tuesday and one for Wednesday
    correct: true
  reference_answer: Each parcel is counted by its own stamp. Neither the arrival nor its neighbours matter.
  difficulty: 1
- key: event-time-windows-do-2
  concept: event-time-windows
  kind: check
  dimension: application
  format: blanks
  prompt: Trades of Alder are added up in windows of 5 minutes. A window contains its start and not its end. Each
    trade counts in the window in which it *happened*. Three trades come in. The first happened at 10:03 and arrived
    at 10:03, with 50 shares. The second happened at 10:05 and arrived at 10:05, with 200 shares. The third happened
    at 10:04 and arrived at 10:06, with 30 shares.
  text: 'The trade of 50 shares goes into the window from {{10:00}} to 10:05.

    The trade of 200 shares goes into the window from {{10:05}} to 10:10.

    The trade of 30 shares goes into the {{first}} window.

    The total of the first window is now {{80}}.'
  decoys:
  - '10:03'
  - '10:06'
  - second
  - '280'
  replies:
  - piece: '10:03'
    gap: 1
    note: 'This is the time of the trade. Windows start at fixed times: 10:00, 10:05, 10:10.'
  - piece: '10:06'
    gap: 2
    note: The windows start every 5 minutes, at 10:00, 10:05 and so on.
  - piece: second
    gap: 3
    note: It *arrived* in the second one. When did it happen?
  - piece: '280'
    gap: 4
    note: This includes the trade of 200, which happened at 10:05.
  - piece: '10:00'
    gap: 2
    note: The end does not belong to a window. 10:05 is the end of the first one.
  reference_answer: The time of arrival was not needed anywhere. That is the idea of event time.
  difficulty: 2
- key: event-time-windows-do-3
  concept: event-time-windows
  kind: check
  dimension: application
  format: blanks
  prompt: 'This Python function adds up shares in windows by event time. Each trade is (happened, arrived, shares),
    with times in minutes. The result maps the start of each window to its total. `per_window([(1, 1, 100), (4, 7,
    30), (6, 6, 200)], 5)` returns `{0: 130, 5: 200}`. Fill the gaps.'
  text: "def per_window(trades, size):\n    totals = {}\n    for happened, arrived, shares in trades:\n        start\
    \ = {{happened - happened % size}}\n        totals[start] = {{totals.get(start, 0) + shares}}\n    return totals"
  decoys:
  - arrived - arrived % size
  - happened % size
  - shares
  code: true
  replies:
  - piece: arrived - arrived % size
    gap: 1
    note: 'This uses the time of arrival. For `[(1, 1, 100), (4, 7, 30), (6, 6, 200)]` it returns `{0: 100, 5: 230}`,
      so the late trade is in the wrong window.'
  - piece: happened % size
    gap: 1
    note: 'This is the distance from the start of the window and not the start itself. For `[(1, 1, 100), (4, 7, 30),
      (6, 6, 200)]` it returns `{1: 300, 4: 30}`.'
  - piece: shares
    gap: 2
    note: 'This forgets what was in the window before. For `[(1, 1, 100), (4, 7, 30), (6, 6, 200)]` it returns `{0:
      30, 5: 200}`.'
  reference_answer: Minute 4 minus the remainder 4 gives 0. Minute 6 minus the remainder 1 gives 5. The start of a
    window follows from the event alone, so every machine finds the same one.
  difficulty: 3
- key: event-time-windows-do-4
  concept: event-time-windows
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team wants an alarm when its *server* gets more than 1,000 requests in a minute, whatever the reason.
    Phones that were offline often send many old events at once. Which time should the windows use?
  options:
  - text: The event time, since it is always the more exact one
    note: By event time, 5,000 old events would be spread over last night. The server is overloaded *now*.
  - text: The time of arrival, since the load is felt at that moment
    correct: true
  - text: The time of arrival, since phones have no clocks of their own
    note: They do have clocks. The question decides, and it is about the server.
  reference_answer: Event time is right for questions about the world. Processing time is right for questions about
    the system itself.
  difficulty: 3
- key: late-events-and-watermarks-do-1
  concept: late-events-and-watermarks
  kind: check
  dimension: comprehension
  format: choice
  prompt: A post office closes the list of parcels sent on a day when the parcels coming in are two days newer. Usually
    this is enough. This week there is a strike in one town, and its parcels are five days late. All others are on
    time. The office keeps its rule. What happens?
  options:
  - text: The lists stay open until the parcels of that town have come
    note: The rule looks at the newest parcels, and those come from the other towns on time.
  - text: The late parcels are counted for the day on which they arrive
    note: They still have their old stamp. The list for that day is closed, and today is not their day.
  - text: The lists are closed on time, without the parcels of that town
    correct: true
  reference_answer: The rule is a guess from experience. It does not notice when something unusual happens in one
    place.
  difficulty: 2
- key: late-events-and-watermarks-do-2
  concept: late-events-and-watermarks
  kind: check
  dimension: application
  format: blanks
  prompt: A stream processor adds up trades in windows of 5 minutes by event time. Its watermark is always 2 minutes
    behind the highest event time seen so far. A window closes when the watermark reaches its end. In this order,
    trades arrive that happened at 10:01 (100 shares), 10:03 (50), 10:05 (200), 10:04 (30), 10:08 (70) and 10:02 (20).
  text: 'After the trade of 10:05, the watermark is at {{10:03}}.

    After the trade of 10:04, the watermark is {{still there}}.

    After the trade of 10:08, it jumps to 10:06. The window from 10:00 to 10:05 closes with a total of {{180}}.

    The trade of 10:02 is {{too late}} for this window.'
  decoys:
  - '10:02'
  - at 10:02 now
  - '200'
  - in time
  replies:
  - piece: '10:02'
    gap: 1
    note: This would be 3 minutes behind. The highest event time is 10:05.
  - piece: at 10:02 now
    gap: 2
    note: The *highest* event time is still 10:05. A watermark does not go back.
  - piece: '200'
    gap: 4
    note: The window has closed. What does this mean for a trade that belongs in it?
  - piece: '200'
    gap: 3
    note: This includes the 20 shares of the trade of 10:02. It has not arrived yet.
  - piece: in time
    gap: 4
    note: The window was closed when the watermark passed 10:05. Only then did this trade arrive.
  reference_answer: 100 + 50 + 30 = 180. The trade of 10:04 was out of order, but it came before the window closed.
    The trade of 10:02 did not.
  difficulty: 3
- key: late-events-and-watermarks-do-3
  concept: late-events-and-watermarks
  kind: check
  dimension: application
  format: order
  prompt: A stream processor uses windows of 10 minutes and a watermark that is 3 minutes behind the highest event
    time. It also keeps a closed window for 5 more minutes of event time, to correct it. Put the story of the window
    from 9:00 to 9:10 in order.
  items:
  - A trade of 9:01 opens the window
  - A trade of 9:13 moves the watermark to 9:10
  - The first total for the window is sent out
  - A trade of 9:08 arrives, and a corrected total is sent out
  - A trade of 9:18 moves the watermark to 9:15
  - The window is deleted from memory
  - A trade of 9:09 arrives and is put into a list of late trades
  replies:
  - piece: The first total for the window is sent out
    before: A trade of 9:13 moves the watermark to 9:10
    note: The window ends at 9:10. As long as the watermark is before that, more trades are expected.
  - piece: A trade of 9:08 arrives, and a corrected total is sent out
    before: The first total for the window is sent out
    note: A total can only be corrected if there was one before.
  - piece: A trade of 9:18 moves the watermark to 9:15
    before: A trade of 9:08 arrives, and a corrected total is sent out
    note: 'At 9:15 the time for corrections is over: 9:10 plus 5 minutes.'
  - piece: The window is deleted from memory
    before: A trade of 9:18 moves the watermark to 9:15
    note: The window is kept until the watermark reaches 9:10 plus 5 minutes.
  - piece: A trade of 9:09 arrives and is put into a list of late trades
    before: The window is deleted from memory
    note: While the window is still there, a late trade is added to it.
  reference_answer: 'There are three phases: open, closed but still kept, and gone. A trade is counted, corrects the
    result or goes into the list, depending on the phase.'
  difficulty: 4
- key: late-events-and-watermarks-do-4
  concept: late-events-and-watermarks
  kind: check
  dimension: comprehension
  format: choice
  prompt: A watermark that is 2 minutes behind loses 1 trade in 1,000. With 30 minutes, almost none would be lost.
    A team shows live totals on a screen for traders. What is the price of 30 minutes?
  options:
  - text: The totals are less exact than before
    note: They get more exact, since fewer trades are lost.
  - text: Each total appears about 28 minutes later
    correct: true
  - text: The stream processor needs less memory for its windows
    note: It needs more. All windows of the last 30 minutes have to stay open.
  reference_answer: The choice is between early and complete. Many systems send an early total and correct it later.
  difficulty: 3
- key: event-streams-recall-1
  concept: event-streams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean that a stream is *unbounded*?
  options:
  - text: It has no last event
    correct: true
  - text: It has too many events for one machine
    note: Even one event an hour makes an unbounded stream. The word is not about the amount.
  - text: Its events may have any form
    note: The form can be fixed exactly. The word is about the end.
  reference_answer: So a program can never wait for "all the data". It must give answers in between.
  difficulty: 1
- key: event-streams-recall-2
  concept: event-streams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: An event has an *event time* and a *processing time*. What do the two say?
  options:
  - text: When it was handled first, and when it was handled again
    note: A repeat has a processing time of its own. Both would be times of handling.
  - text: When it happened, and when the system handled it
    correct: true
  - text: When it began, and when it was over
    note: That would be the length of the event. Here, one time belongs to the world and one to the computer.
  reference_answer: The two are often close together. After a broken connection, hours can lie between them.
  difficulty: 1
- key: event-streams-solve-1
  concept: event-streams
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A train passenger buys two e-books on a phone in a tunnel. The phone sends both events 40 minutes later,
    when it has a connection. Which time should a chart "purchases by time of day" use?
  options:
  - text: The time at which they were bought
    correct: true
  - text: The time at which the event arrived
    note: Then the chart shows when trains leave tunnels.
  - text: The time in the middle between the two
    note: Nothing happened at that moment, neither in the train nor in the computer.
  reference_answer: The question is about people, so the event time counts. To watch how busy the *server* is, you
    would take the arrival time.
  difficulty: 2
- key: event-streams-solve-2
  concept: event-streams
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team explains why its fraud warning is a stream processor. Find the wrong sentence and fix it.
  lines:
  - Payments come in day and night, without an end
  - Each payment is checked as it arrives
  - The check is made when all payments have arrived
  - A warning is useful only within seconds
  wrong: 2
  fix: The check uses what is known up to that moment
  decoys:
  - The check is made each night, when the shops are closed
  - The check looks only at the one payment and forgets all others
  replies:
  - piece: The check is made each night, when the shops are closed
    note: Then a warning comes hours after the theft. The last sentence asks for seconds.
  - piece: The check looks only at the one payment and forgets all others
    note: '"Two towns within five minutes" can only be seen if earlier payments are remembered.'
  reference_answer: '"When all have arrived" never comes for a stream. Every answer is an answer so far.'
  difficulty: 2
- key: event-streams-solve-3
  concept: event-streams
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A new colleague asks why the live chart and the nightly report of a shop show different numbers for the
    same day.
  typed: true
  accept:
  - - End
    - END
    - ending
    - Ending
    - ENDING
    - an end
    - An end
    - AN END
    - limit
    - Limit
    - LIMIT
    - bound
    - Bound
    - BOUND
    - last event
    - Last event
    - LAST EVENT
    - last order
    - Last order
    - LAST ORDER
    - boundary
    - Boundary
    - BOUNDARY
    - finish
    - Finish
    - FINISH
  - - Stream
    - STREAM
    - continuous stream
    - Continuous stream
    - CONTINUOUS STREAM
    - live stream
    - Live stream
    - LIVE STREAM
    - flow
    - Flow
    - FLOW
    - event stream
    - Event stream
    - EVENT STREAM
    - data stream
    - Data stream
    - DATA STREAM
  - - Happened
    - HAPPENED
    - occurred
    - Occurred
    - OCCURRED
    - took place
    - Took place
    - TOOK PLACE
    - were placed
    - Were placed
    - WERE PLACED
    - were made
    - Were made
    - WERE MADE
    - were created
    - Were created
    - WERE CREATED
    - came about
    - Came about
    - CAME ABOUT
    - were sent
    - Were sent
    - WERE SENT
  text: 'The report is a batch job. Its input has an {{end}}, so its total is final.

    The chart follows a {{stream}} of orders and shows the total so far.

    Some orders reach the chart late. For these, the time at which they {{happened}} is earlier than the time at which
    they were processed.'
  decoys:
  - index
  - queue
  - were repeated
  replies:
  - piece: index
    gap: 1
    note: An index helps to find rows. What makes a total final?
  - piece: queue
    gap: 2
    note: A queue is one way to hand over messages. What is the word for an endless flow of events?
  - piece: were repeated
    gap: 3
    note: A repeat would come later still, and not earlier.
  reference_answer: Neither number is wrong. They answer the question at different times, with different data.
  difficulty: 2
- key: event-time-windows-recall-1
  concept: event-time-windows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *window* in stream processing?
  options:
  - text: The delay between an event and its arrival
    note: That is the lag. A window has a start and an end.
  - text: A screen on which the newest events are shown
    note: Such a screen may show the *results* of windows.
  - text: A part of the stream, cut out by time
    correct: true
  reference_answer: An endless stream has no total. A window such as "10:00 to 10:05" has one.
  difficulty: 1
- key: event-time-windows-recall-2
  concept: event-time-windows
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the difference between a *tumbling* and a *sliding* window, as Flink uses the words?
  options:
  - text: Sliding windows can overlap, tumbling windows do not
    correct: true
  - text: Tumbling windows use event time, sliding ones the arrival time
    note: Both can use either time. The words describe where the windows begin.
  - text: Tumbling windows have a gap between them, sliding ones do not
    note: 'Tumbling windows follow each other directly: 10:00 to 10:05, then 10:05 to 10:10.'
  reference_answer: '"In the last 10 minutes, updated every minute" is a sliding window. Each event is then in 10
    windows.'
  difficulty: 2
- key: event-time-windows-solve-1
  concept: event-time-windows
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Shop tills send each sale as an event. Some tills were offline overnight and sent their sales at 9:00. The
    chart "sales per hour" shows a high peak at 9:00. What is the reason?
  options:
  - text: The tills sent each sale more than once
    note: Then the total of the day would be too high as well. Here, only the hour is wrong.
  - text: The sales were put into the hour of their arrival
    correct: true
  - text: The windows of one hour are too short for a shop
    note: With longer windows, the peak would be flatter, but the sales would still be at the wrong time.
  reference_answer: The peak was in the network and not in the shops. With event time, the sales go back to the hours
    in which they were made.
  difficulty: 2
- key: event-time-windows-solve-2
  concept: event-time-windows
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A stream is cut into sliding windows. Each one is 10 minutes long, and a new one starts every 2 minutes.
    In how many windows does each event lie?
  answer: 5
  tolerance: 0
  unit: windows
  reference_answer: 10 ÷ 2 = 5. An event at 10:09 lies in the windows that start at 10:00, 10:02, 10:04, 10:06 and
    10:08.
  difficulty: 3
- key: event-time-windows-solve-3
  concept: event-time-windows
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A music service wants to know how long people listen in one sitting. A sitting ends when nothing has been
    played for 30 minutes. Which kind of window fits?
  options:
  - text: A session window with a gap of 30 minutes
    correct: true
  - text: A tumbling window of 30 minutes
    note: Somebody who listens from 20:10 to 21:40 would be cut into four parts.
  - text: A sliding window of 30 minutes, moved every minute
    note: It answers "how much in the last 30 minutes". No window would be as long as the sitting.
  reference_answer: A session window has no fixed length. It grows with each event and closes after a pause.
  difficulty: 3
- key: event-time-windows-solve-4
  concept: event-time-windows
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team reports trades per minute. A trade happened at 14:07:50. It reached the system at 14:09:10.
  typed: true
  accept:
  - - '14:09:00'
    - '1409'
    - '14.09'
    - 2:09 pm
    - 2:09 PM
    - '2:09'
  - - '14:07:00'
    - '1407'
    - '14.07'
    - 2:07 pm
    - 2:07 PM
    - '2:07'
  - - Tumbling
    - TUMBLING
    - fixed
    - Fixed
    - FIXED
    - tumble
    - Tumble
    - TUMBLE
    - a tumbling
    - A tumbling
    - A TUMBLING
    - tumbling time
    - Tumbling time
    - TUMBLING TIME
  text: 'By processing time, the trade counts in the minute that starts at {{14:09}}.

    By event time, it counts in the minute that starts at {{14:07}}.

    Fixed windows like these, which follow each other without a gap and without an overlap, are called {{tumbling}}
    windows.'
  decoys:
  - '14:08'
  - sliding
  replies:
  - piece: '14:08'
    gap: 1
    note: Nothing happened in this minute. The trade was on its way.
  - piece: '14:08'
    gap: 2
    note: This is the next full minute after the trade. A window goes by its start.
  - piece: sliding
    gap: 3
    note: Windows of this kind can overlap.
  reference_answer: The trade was 80 seconds on its way and crossed the borders of two windows.
  difficulty: 2
- key: late-events-and-watermarks-recall-1
  concept: late-events-and-watermarks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a *watermark* of 10:06 say in a stream processor?
  options:
  - text: It is 10:06 by the clock of the computer
    note: A watermark follows the times *in the events*. The computer may read trades of last year.
  - text: The last event arrived at 10:06
    note: It says nothing about one arrival. It is an estimate of how complete the data is.
  - text: Events up to 10:06 have probably all arrived
    correct: true
  reference_answer: It is a statement about event time, and usually a guess. An event from 10:02 can still turn up.
  difficulty: 2
- key: late-events-and-watermarks-recall-2
  concept: late-events-and-watermarks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does Flink do by default with an event whose window has already been closed by the watermark?
  options:
  - text: It drops the event
    correct: true
  - text: It puts the event into the next open window
    note: Then the total of another period would be wrong as well.
  - text: It opens the old window again
    note: This is possible only if you allow some lateness. The default for that is 0.
  reference_answer: You can allow some lateness, and you can send late events to a side output in order to count or
    repair them.
  difficulty: 2
- key: late-events-and-watermarks-solve-1
  concept: late-events-and-watermarks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A watermark is always 4 minutes behind the highest event time. Windows are 10 minutes long and start at
    10:00, 10:10 and so on. A window closes when the watermark reaches its end. How many minutes after 10:00 is the
    event time of the first event that can close the window from 10:10 to 10:20?
  answer: 24
  tolerance: 0
  unit: minutes
  reference_answer: The watermark must reach 10:20. It is 4 minutes behind, so an event of 10:24 is needed.
  difficulty: 3
- key: late-events-and-watermarks-solve-2
  concept: late-events-and-watermarks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A stream processor reads two partitions. The events of partition 1 are at 10:20, and those of partition
    2 at 10:05. Its watermark follows the slower of the two. Partition 2 now gets no more events at all. What happens
    to the results?
  options:
  - text: All windows close at once, since one partition has ended
    note: The processor does not know that nothing more will come. It keeps waiting for partition 2.
  - text: No window closes any more, since the watermark stands still
    correct: true
  - text: The windows close as before, since partition 1 goes on
    note: The watermark is the *lower* of the two times. It is stuck at that of partition 2.
  reference_answer: An idle partition holds up everything. In Flink, you can mark a source as idle after some time
    without events. Then the watermark no longer waits for it.
  difficulty: 4
- key: late-events-and-watermarks-solve-3
  concept: late-events-and-watermarks
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A stream processor uses windows of 5 minutes by event time. The watermark is now at 10:12. A window closes
    when the watermark reaches its end, and late events are dropped. What happens to these trades, which arrive next?
  groups:
    Counted:
    - Happened at 10:14
    - Happened at 10:11
    Dropped:
    - Happened at 10:09
    - Happened at 10:04
  replies:
  - piece: Happened at 10:14
    note: Its window ends at 10:15. Has the watermark reached that?
  - piece: Happened at 10:11
    note: 'It is older than the watermark, but look at the *end of its window*: 10:15.'
  - piece: Happened at 10:09
    note: Its window was from 10:05 to 10:10, and the watermark is at 10:12.
  - piece: Happened at 10:04
    note: Its window ended at 10:05. That is long past.
  reference_answer: The trade of 10:11 is the interesting one. It comes after the watermark has passed it, but its
    window is still open, so it counts.
  difficulty: 3
- key: late-events-and-watermarks-solve-4
  concept: late-events-and-watermarks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report shows the shares traded in each window of 5 minutes. Trades that arrive after the window has closed
    may still correct it for one hour. Find the line that leads to wrong numbers in the report and fix it.
  lines:
  - The processor sends the first total when the window closes
  - After a late trade, it sends the new total of the window
  - The report adds each total that it receives to the one it has
  - After one hour, late trades go into a separate list
  wrong: 2
  fix: The report replaces the total of a window by the new one
  decoys:
  - The report keeps the first total and ignores the later ones
  - The report adds up all windows into one number
  replies:
  - piece: The report keeps the first total and ignores the later ones
    note: Then the late trades are missing, although the processor has counted them.
  - piece: The report adds up all windows into one number
    note: Then nobody can see the total of a single window any more.
  reference_answer: A correction is a new version of the same result. If 180 is followed by 200, the answer is 200
    and not 380.
  difficulty: 3
- key: late-events-and-watermarks-solve-5
  concept: late-events-and-watermarks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A team explains how it handles sensor values that arrive late.
  typed: true
  accept:
  - - Watermark
    - WATERMARK
    - water mark
    - Water mark
    - WATER MARK
    - water-mark
    - Water-mark
    - WATER-MARK
    - watermarks
    - Watermarks
    - WATERMARKS
    - a watermark
    - A watermark
    - A WATERMARK
    - the watermark
    - The watermark
    - THE WATERMARK
  - - Closed
    - CLOSED
    - shut
    - Shut
    - SHUT
    - finished
    - Finished
    - FINISHED
    - completed
    - Completed
    - COMPLETED
    - complete
    - Complete
    - COMPLETE
    - fired
    - Fired
    - FIRED
    - evaluated
    - Evaluated
    - EVALUATED
    - finalised
    - Finalised
    - FINALISED
    - finalized
    - Finalized
    - FINALIZED
    - triggered
    - Triggered
    - TRIGGERED
    - computed
    - Computed
    - COMPUTED
  - - Late
    - LATE
    - delayed
    - Delayed
    - DELAYED
    - a late
    - A late
    - A LATE
    - straggling
    - Straggling
    - STRAGGLING
    - late-arriving
    - Late-arriving
    - LATE-ARRIVING
    - belated
    - Belated
    - BELATED
    - straggler
    - Straggler
    - STRAGGLER
  text: 'The processor estimates up to which event time the data is complete. This estimate is called the {{watermark}}.

    When it passes the end of a window, the window is {{closed}} and the result is sent out.

    A value that belongs in this window but comes afterwards is called a {{late}} event.'
  decoys:
  - offset
  - opened
  - lost
  replies:
  - piece: offset
    gap: 1
    note: This is a position in a log. Here, it is about time.
  - piece: opened
    gap: 2
    note: The window has been open since its first value.
  - piece: lost
    gap: 3
    note: It has arrived after all. What was wrong with its arrival?
  reference_answer: The estimate can be cautious or bold. It decides how long people wait and how many values miss
    their window.
  difficulty: 2
- key: event-streams-connect-2
  concept: event-streams
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A nightly batch job reads "all trades of Monday" at 1:00 on Tuesday. At 3:00, a trade arrives that happened
    on Monday at 23:58. What does the batch job have in common with a stream processor here?
  options:
  - text: It has no problem, since the input of a batch job is finished
    note: It was finished at 1:00 only because somebody decided so. The trade of 23:58 is missing.
  - text: It also handles each trade at the moment in which it arrives
    note: It reads them all together at 1:00.
  - text: It also has to decide when Monday is complete
    correct: true
  reference_answer: 'The start time of a batch job is a hidden watermark. The remedy is known too: run the job for
    Monday again on a later day.'
  difficulty: 3
- key: event-time-windows-connect-1
  concept: event-time-windows
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Events carry the time of the device on which they happened. One phone has a clock that is two days fast.
    The watermark is always 5 minutes behind the highest event time. What can this one phone do?
  options:
  - text: It moves the watermark far ahead, and real events count as late
    correct: true
  - text: Nothing, since one event in a million cannot change a total
    note: Its share of the total is tiny. But the *highest* time decides about the watermark.
  - text: It holds the watermark back, and no window closes for two days
    note: A slow clock would not hold it back either, since only the highest time counts.
  reference_answer: Clocks of other machines cannot be trusted. Refuse events from the future, or limit them to the
    time of arrival.
  difficulty: 4
- key: event-streams-distinguish-1
  concept: event-streams
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A shop has 10 lamps. Its stream then says: 2 sold, 1 sold, 5 delivered. The program keeps the stock as
    its current state.'
  text: 'The stream holds {{3}} events, and the stock is {{12}}.

    Then 1 more lamp is sold.

    Now the stream holds {{4}} events, and the stock is {{11}}.'
  decoys:
  - '1'
  - '8'
  - '13'
  replies:
  - piece: '1'
    gap: 1
    note: A new event does not replace the older ones.
  - piece: '8'
    gap: 2
    note: The delivery adds 5 lamps.
  - piece: '13'
    gap: 4
    note: A sale takes a lamp away.
  reference_answer: An event records something that happened and is added to the stream. The state is one value
    that the events change.
  difficulty: 3
- key: event-streams-transfer-1
  concept: event-streams
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A cold store sends temperature readings without end. A dashboard shows their average so far. The state
    is the pair of sum and count. `update((10, 2), 8)` returns `(18, 3)`.
  code: true
  text: "def update(state, reading):\n    total, count = state\n    total = {{total + reading}}\n    count = {{count\
    \ + 1}}\n    return (total, count)"
  decoys:
  - reading
  - count + reading
  - total + 1
  replies:
  - piece: reading
    gap: 1
    note: 'This keeps only the last reading: the result starts with 8.'
  - piece: count + reading
    gap: 2
    note: The count becomes 10 and not 3.
  - piece: total + 1
    gap: 1
    note: 'This adds 1 and not the reading: the result starts with 11.'
  reference_answer: Sum and count are enough to continue the average, so no old reading is read again.
  difficulty: 3
- key: event-time-windows-distinguish-1
  concept: event-time-windows
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop wants several figures from its stream of clicks and sales. Which kind of window does each one need?
  groups:
    Tumbling:
    - Sales of each clock hour
    - Sales of each calendar day
    Sliding:
    - Errors of the last 10 minutes, each minute
    - Clicks of the last hour, every 5 minutes
    Session:
    - One visit, over after 20 quiet minutes
    - One chat, over after 10 silent minutes
  replies:
  - piece: Sales of each clock hour
    note: Each sale is in exactly one hour.
  - piece: Sales of each calendar day
    note: One day ends where the next begins.
  - piece: Errors of the last 10 minutes, each minute
    note: Each error is counted in several windows.
  - piece: Clicks of the last hour, every 5 minutes
    note: The hours overlap.
  - piece: One visit, over after 20 quiet minutes
    note: Its length depends on the pauses.
  - piece: One chat, over after 10 silent minutes
    note: A pause ends it, not the clock.
  reference_answer: Tumbling windows follow each other without overlap. Sliding windows overlap. A session ends
    after a pause.
  difficulty: 3
- key: event-time-windows-transfer-1
  concept: event-time-windows
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A reading app counts sittings with session windows. A sitting ends after 30 minutes without a page turn.
    One reader turns pages at the minutes 0, 5, 12, 50, 55, 80 and 120. How many sittings does the app count?
  answer: 3
  tolerance: 0
  unit: sittings
  reference_answer: The pauses are 5, 7, 38, 5, 25 and 40 minutes. Two of them reach 30, which gives three sittings.
  difficulty: 3
- key: late-events-and-watermarks-distinguish-1
  concept: late-events-and-watermarks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A watermark is 2 minutes behind the highest event time. A closed window is kept for 5 more minutes of
    watermark time, to correct it. Look at the window from 12:00 to 12:10.
  text: 'The first result is sent when an event of {{12:12}} is seen.

    At that moment, the watermark is {{12:10}}.

    The window is deleted when an event of {{12:17}} is seen.'
  decoys:
  - '12:15'
  - '12:08'
  - '12:05'
  replies:
  - piece: '12:15'
    gap: 3
    note: At that event, the watermark is only 12:13.
  - piece: '12:08'
    gap: 2
    note: The watermark is 2 minutes behind 12:12.
  reference_answer: The delay of the watermark decides when the first result is sent. The extra time decides how
    long it can still be corrected.
  difficulty: 3
- key: late-events-and-watermarks-transfer-1
  concept: late-events-and-watermarks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A team measures how late 1,000 sensor readings are: 900 are at most 1 second late, 990 at most 10 seconds,
    999 at most 60 seconds, and all at most 600 seconds. It may lose 10 in 1,000. What is the smallest of these
    four delays, in seconds, that the watermark can use?'
  answer: 10
  tolerance: 0
  unit: seconds
  reference_answer: With 1 second, 100 readings would be lost. With 10 seconds, 10 are lost, which is allowed.
  difficulty: 3
---

## The parcels never stop {#event-streams}
<!-- locator: Idea 1 -->
<!-- concept: event-streams -->
<!-- level: beginner -->

In the hall of a parcel office, a belt runs day and night. Parcels come from the left, are sorted, and leave on the right.

Nobody in the hall says: "We begin when all the parcels are here." There is no such moment. After each parcel comes another one.

So the workers handle each parcel when it arrives. A counter on the wall goes up by one. It shows how many parcels have come *so far*.

Each parcel has a stamp with the time at which it was sent. That is not the time at which it reaches the hall. One parcel is there after an hour, another after three days.

In a data system:

- The belt is an **event stream**. It has no end.
- A parcel is an **event**, something that has happened: a trade, a click, an order.
- The counter is a result that is always up to date and never final.
- The stamp is the **event time**. The moment in the hall is the **processing time**.

<!-- level: intermediate -->

The belt now carries trades in shares of Alder.

| happened | arrived | shares |
|---|---|---|
| 10:01 | 10:01 | 100 |
| 10:03 | 10:03 | 50 |
| 10:05 | 10:05 | 200 |
| 10:04 | 10:06 | 30 |
| 10:08 | 10:08 | 70 |
| 10:02 | 10:09 | 20 |

A **stream processor** takes one event after the other and brings its result up to date: 100, 150, 350, 380, 450, 470.

Compare it with a batch job:

- The input is **unbounded**. There is no last trade.
- An answer comes after moments and not after a night.
- The processor has to **remember** something, here the total so far. It does not read old trades again.

Look at the fourth and the sixth line. These trades arrived after newer ones. The events are **out of order**. For a total of the day, this does not matter. For "shares per five minutes", it does.

<!-- level: advanced -->

**Batch and stream are closer than they look.** Flink runs a batch job as a stream that happens to end. Spark went the other way: its streaming engine first cut the stream into many small batches. The difference that remains is what you can know. With a finished input, you can sort everything and see the largest value. With a stream, you can only say what was the largest so far.

**Why is the order lost?** Events come from many machines over different routes. A phone without a connection sends its events hours later. A log with several partitions keeps the order only within each one.

**When is a stream not worth it?** A service that runs day and night must be watched, updated without a stop and recovered after crashes. If somebody looks at the result once a day, a batch job is simpler and easier to repair.

**Too fast for the consumer.** If events come faster than they can be handled, there are three ways out: store them, which a log does, slow down the sender, or drop some. You should know which of these your system does.


## By the stamp, not by the arrival {#event-time-windows}
<!-- locator: Idea 2 -->
<!-- concept: event-time-windows -->
<!-- level: beginner -->

The parcel office reports each week how many parcels were *sent* on each day.

A parcel was sent on Monday evening. There was snow on the road, and it reached the hall on Wednesday. It still counts for Monday. The stamp decides.

If the office counted by arrival, the snow would show up in the report. Tuesday would look empty, and on Wednesday it would seem that everybody had sent parcels. But the senders behaved as always.

So there is one list for each day. The workers look at the stamp and put a stroke on the right list. It does not matter that the list of Monday gets its last strokes on Wednesday.

In stream processing:

- A list for one day is a **window**. It has a start and an end.
- Sorting by the stamp is called using **event time**.
- Counting by arrival is called using **processing time**.

<!-- level: intermediate -->

The lists become windows of five minutes. The start belongs to a window, and the end does not. So 10:05 lies in the second window.

**By processing time**, the arrival decides:

- 10:00 to 10:05: 100 + 50 = **150**
- 10:05 to 10:10: 200 + 30 + 70 + 20 = **320**

**By event time**, the trade itself decides:

- 10:00 to 10:05: 100 + 50 + 30 + 20 = **200**
- 10:05 to 10:10: 200 + 70 = **270**

The total is 470 both times. But the first count shows a rush after 10:05 that never took place.

The window follows from the event alone: 10:04 is rounded down to 10:00. If the events are processed again tomorrow, the result is the same.

There are several kinds of window:

- **Tumbling:** one after the other, without overlap.
- **Sliding:** for example 10 minutes long, with a new one every minute. They overlap.
- **Session:** it lasts as long as events keep coming, and ends after a pause.

<!-- level: advanced -->

**Which time?** Use event time for questions about the world, such as sales per hour. Use processing time for questions about the system, such as requests per second. A repeat after a fault gives the same windows only with event time.

**Days need a time zone.** Flink's daily windows begin at midnight UTC unless you set an offset. For a shop in another time zone, the sales of the late evening would be in the wrong day. When the clocks change, a local day has 23 or 25 hours.

**Windows cost memory.** Each open window of each company takes space. A sliding window of one hour that moves every second puts each event into 3,600 windows. It helps to keep only the running total of each window and not its events.

**Is the stamp true?** The event time comes from a device, and its clock can be wrong by minutes or years. Store the time of arrival as well. Then you can find such events, and correct them if the device also sends the time at which it *thinks* it is sending.


## When is the list for Monday closed? {#late-events-and-watermarks}
<!-- locator: Idea 3 -->
<!-- concept: late-events-and-watermarks -->
<!-- level: beginner -->

The parcel office has a list for each day. Parcels go by their stamp. At some point, the list for Monday has to go to the manager.

On Tuesday, there are still parcels from Monday on the road. If the office waits for a month, it has nearly all of them, but nobody wants such an old report any more.

So the office looks at the belt. By now, parcels from Thursday are coming in. Experience says: hardly any parcel is more than two days behind the newest one. So Monday should be complete. The list is closed.

On Friday, a parcel from Monday comes in after all. It is **late**. The office has to decide: ignore it, or send a corrected list.

In a stream processor, the estimate "everything up to this time should be here" is called the **watermark**. It moves forward with the events. When it passes the end of a window, the window is closed.

<!-- level: intermediate -->

The rule of the office becomes a number. The watermark is the highest event time so far, minus 2 minutes. The window from 10:00 to 10:05 closes when the watermark reaches 10:05.

| happened | watermark | window from 10:00 |
|---|---|---|
| 10:01 | 9:59 | 100 |
| 10:03 | 10:01 | 150 |
| 10:05 | 10:03 | 150 |
| 10:04 | 10:03 | 180 |
| 10:08 | 10:06 | **closed: 180** |
| 10:02 | 10:06 | late |

The trade of 10:04 was out of order, but the window was still open. The trade of 10:02 came too late.

There are three ways to handle it:

- **Drop it.** This is the default in Flink. Count how many you drop.
- **Correct the result.** The window is kept a little longer. A late trade then sends a new total, 200. In Flink, this is called *allowed lateness*.
- **Put it aside** in a separate stream, for a check or a repair at night.

A longer delay makes the watermark safer and every result later.

<!-- level: advanced -->

**A guess with a name.** The paper on Google's Dataflow model says so: for most real sources, no watermark is always right, since the system does not know what is still on its way.

**Exact details in Flink.** The generator for a fixed delay subtracts one more millisecond, because a watermark of *t* says that no event with a time *up to and including* t should follow. With several inputs, the lowest watermark counts. So one idle partition stops all windows, unless you mark it as idle after a while.

**Corrections reach the next system.** After a late trade, Flink sends the whole new total of the window. The receiver must replace the old number, for example by writing it under the key (company, window start). If it adds them up, 180 and 200 become 380.

**Where the picture breaks down:** in the office, somebody sees the snow outside and waits a day longer. A fixed delay sees no snow. If a region is cut off for an hour while the others go on, the watermark moves on with them, and an hour of trades is late.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on streams and time, with windows and events that arrive late.
- [Flink: timely stream processing](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/): event time, watermarks and lateness, with drawings.
- [Streaming 101](https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/) by Tyler Akidau: a long and readable introduction to event time and windows.
- [The Dataflow Model](https://www.vldb.org/pvldb/vol8/p1792-Akidau.pdf) by Tyler Akidau and others, 2015: the paper on which many of today's systems are based.
