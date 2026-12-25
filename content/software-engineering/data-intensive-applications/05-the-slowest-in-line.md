---
slug: the-slowest-in-line
title: The slowest in line
objectives:
- Read percentiles, and say what an average hides
- Explain why waiting grows so fast near the limit
- Find the stage that limits a system
concepts:
- tail-latency
- queueing-under-load
- finding-the-bottleneck
exercises:
- key: tail-latency-do-1
  concept: tail-latency
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Five people wait at a checkout: 2, 2, 3, 3 and 30 minutes. The average is 8 minutes. Which number best
    tells a new customer what a typical wait is like?'
  options:
  - text: 8 minutes, the average
    note: Nobody waited about 8 minutes. The one wait of 30 minutes pulls the average up.
  - text: 30 minutes, the longest wait
    note: Four of the five waited 3 minutes or less. 30 shows the bad case, not the typical one.
  - text: 3 minutes, the median
    correct: true
  reference_answer: Sorted, the third of the five waits is 3 minutes. That is the median. The 30 minutes are the tail,
    and you should name them as well.
  difficulty: 1
- key: tail-latency-do-2
  concept: tail-latency
  kind: check
  dimension: application
  format: blanks
  prompt: 'Ten response times in ms, sorted: 12, 14, 15, 15, 16, 18, 20, 22, 48, 320. Their sum is 500. Finish the
    report.'
  text: |-
    The median (p50) is the 5th value: {{16 ms}}.
    The p90 is the 9th value: {{48 ms}}.
    The average is {{50 ms}}.
    {{Nine}} of the ten requests were quicker than the average.
  decoys:
  - 18 ms
  - 320 ms
  - Five
  replies:
  - piece: 18 ms
    gap: 1
    note: That is the 6th value. The 5th covers half of the ten requests.
  - piece: 320 ms
    gap: 2
    note: That is the 10th value, the maximum. It covers all requests, not 90%.
  - piece: Five
    gap: 4
    note: 'Half of them are at or below the median. The average is much higher: compare each value with 500 ÷ 10.'
  reference_answer: One request of 320 ms pulls the average far away from the usual value. The median does not move.
  difficulty: 2
- key: tail-latency-do-3
  concept: tail-latency
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `percentile(times, p)` returns the smallest time that covers at least `p` percent of the requests.

    Example: `percentile([30, 10, 20], 50)` returns `20`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    import math

    def percentile(times, p):
        ordered = {{sorted(times)}}
        place = {{math.ceil(p * len(times) / 100)}}
        return ordered[{{place - 1}}]
  decoys:
  - times
  - p * len(times) // 100
  - place
  replies:
  - piece: times
    gap: 1
    note: The list stays in the order of arrival. `percentile([30, 10, 20], 50)` returns `10`, because that is what
      stands in the second place.
  - piece: p * len(times) // 100
    gap: 2
    note: This rounds down, so too few requests are covered. `percentile([10, 20, 30], 50)` returns `10`, which covers
      only one of three.
  - piece: place
    gap: 3
    note: Python counts from 0, so this is one step too far. `percentile([10, 20, 30], 50)` returns `30`.
  reference_answer: Sort, count how many requests must be covered, and take the last of them. Round up, so that the
    share is really reached.
  difficulty: 4
- key: tail-latency-do-4
  concept: tail-latency
  kind: check
  dimension: comprehension
  format: choice
  prompt: Server A has a p99 of 300 ms, and server B has a p99 of 900 ms. Somebody asks for the p99 of both together.
    What do you answer?
  options:
  - text: 600 ms, which is the average of the two
    note: What if A gets 99 of 100 requests? Then B hardly counts. An average of percentiles ignores that.
  - text: Two numbers are not enough to tell
    correct: true
  - text: 1,200 ms, the sum of the two
    note: A request goes to one of the servers, not to both, so nothing is added.
  reference_answer: You need all response times, or histograms that can be added. Then read the p99 from the whole.
  difficulty: 2
- key: queueing-under-load-do-1
  concept: queueing-under-load
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two shops each have one cashier, who needs one minute per customer. Both get 30 customers in an hour. In
    shop A, one customer comes exactly every two minutes. In shop B, they come in groups of three. Where do customers
    have to wait?
  options:
  - text: In neither, since both cashiers are free half of the time
    note: Free on average. But in shop B three people stand there at the same moment, and two of them have to wait.
  - text: Only in shop B
    correct: true
  - text: In both, since both have the same number of customers
    note: In shop A each customer is done one minute before the next one comes. Nobody waits there.
  reference_answer: Both cashiers have 30 minutes of work in the hour. The waiting comes from customers who arrive
    close together.
  difficulty: 1
- key: queueing-under-load-do-2
  concept: queueing-under-load
  kind: check
  dimension: application
  format: blanks
  prompt: A server handles one request at a time. B arrives at 10 ms and needs 100 ms. C arrives at 20 ms and needs
    5 ms. D arrives at 30 ms and needs 5 ms. Finish the trace.
  text: |-
    B starts at 10 and is done at {{110}}.
    C has to wait for B. C is done at {{115}}.
    The response time of C is {{95}} ms.
    D is done at 120, so its response time is {{90}} ms.
  decoys:
  - '100'
  - '25'
  - '5'
  replies:
  - piece: '100'
    gap: 1
    note: That is how long B works. It started at 10.
  - piece: '25'
    gap: 2
    note: That would be right if the server were free at 20. It is busy with B.
  - piece: '5'
    gap: 3
    note: That is the work alone. The user of C also felt the wait.
  reference_answer: Response time = done - arrived. For C that is 115 - 20 = 95 ms, although its work took only 5.
  difficulty: 2
- key: queueing-under-load-do-3
  concept: queueing-under-load
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A server handles one request at a time, in the order of arrival. Each job is a pair: when it arrives, and how much work it needs. Return the response time of each job.

    Example: `response_times([(0, 5), (10, 100), (20, 5)])` returns `[5, 100, 95]`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def response_times(jobs):
        free_at = 0
        result = []
        for arrival, work in jobs:
            start = {{max(arrival, free_at)}}
            free_at = {{start + work}}
            result.append({{free_at - arrival}})
        return result
  decoys:
  - arrival
  - free_at + work
  - free_at - start
  replies:
  - piece: arrival
    gap: 1
    note: Then nobody ever waits, even if the server is busy. `response_times([(0, 10), (5, 10)])` returns `[10, 10]`.
  - piece: free_at + work
    gap: 2
    note: The server would start the next job in the past, before it has arrived. `response_times([(0, 5), (10, 5)])`
      returns `[5, 0]`.
  - piece: free_at - start
    gap: 3
    note: This is the work alone, without the wait. `response_times([(0, 10), (5, 10)])` returns `[10, 10]`.
  reference_answer: A job starts when it has arrived and the server is free, whichever is later. Its response time
    runs from arrival to the end.
  difficulty: 4
- key: queueing-under-load-do-4
  concept: queueing-under-load
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A server needs 10 ms per request. In a simple model, mean response time = 10 ms ÷ free share. At 90% load
    that is 100 ms. A manager says: "Let us go to 95%. That still leaves 5% free." What happens to the mean?'
  options:
  - text: It grows a little, to about 105 ms
    note: The load grows a little. But the free share is cut in half, from 10% to 5%.
  - text: It stays at 100 ms, because there is still room
    note: Less room means longer waits, well before the server is full.
  - text: It doubles, to 200 ms
    correct: true
  reference_answer: 10 ÷ 0.05 = 200. Near the limit each small step costs a lot. So many teams plan for much less
    than 90%.
  difficulty: 2
- key: finding-the-bottleneck-do-1
  concept: finding-the-bottleneck
  kind: check
  dimension: comprehension
  format: choice
  prompt: An airport is full of waiting passengers. All of them pass three stations. The luggage desk can serve 10
    people a minute, the security check 4, and the passport check 8. You may send one more helper. Where?
  options:
  - text: To the luggage desk, since everybody starts there
    note: It already sends 10 people a minute to a security check that can take only 4. More speed there makes the
      line longer.
  - text: To the security check
    correct: true
  - text: To the passport check, since it is the last station
    note: Only 4 people a minute arrive there, and it can take 8. It is half idle already.
  reference_answer: Only 4 people a minute get through security, so only 4 a minute reach the plane. Help counts only
    at the slowest station.
  difficulty: 1
- key: finding-the-bottleneck-do-2
  concept: finding-the-bottleneck
  kind: check
  dimension: application
  format: blanks
  prompt: A search request passes through two stages. The application has 4 workers, and each needs 20 ms per request.
    The database takes one request at a time and needs 8 ms. Finish the calculation.
  text: |-
    One worker does 50 requests per second, so the application can do {{200}}.
    The database can do {{125}} per second.
    The bottleneck is {{the database}}.
    An index halves its time to 4 ms. Now the bottleneck is {{the application}}.
  decoys:
  - '80'
  - '325'
  replies:
  - piece: '80'
    gap: 1
    note: 4 × 20 is not a rate. In one second, a worker finishes 1,000 ÷ 20 = 50 requests, and there are four workers.
  - piece: '325'
    gap: 2
    note: Limits of stages are not added, since each request needs both. For the database, take 1,000 ÷ 8.
  reference_answer: 'Before the index: 200 against 125. After it: 200 against 250. The smaller number is the limit
    of the whole.'
  difficulty: 2
- key: finding-the-bottleneck-do-3
  concept: finding-the-bottleneck
  kind: check
  dimension: application
  format: order
  prompt: A search has become slow. Put the steps of the investigation in order. One piece is a mistake. Leave it
    out.
  items:
  - Measure the response time as the users see it
  - Measure how busy each stage is, and where requests wait
  - Name the stage that is closest to its limit
  - Change this one stage
  - Measure again under the same load
  decoys:
  - Double all the machines, to be safe
  replies:
  - piece: Double all the machines, to be safe
    note: You pay for every stage and do not learn which one was full. If the limit is a shared lock, nothing gets
      quicker.
  - piece: Change this one stage
    before: Name the stage that is closest to its limit
    note: You would change something before you know whether it is the problem.
  - piece: Measure again under the same load
    before: Change this one stage
    note: Nothing has changed yet, so you would measure the same again.
  - piece: Name the stage that is closest to its limit
    before: Measure how busy each stage is, and where requests wait
    note: Without numbers for each stage this is a guess.
  reference_answer: Measure, find, change one thing, measure again. If you change two things at once, you do not know
    which one helped.
  difficulty: 3
- key: finding-the-bottleneck-do-4
  concept: finding-the-bottleneck
  kind: check
  dimension: comprehension
  format: choice
  prompt: The database of a shop is 96% busy, and the application servers are 60% busy. The team adds four more application
    servers. The traffic stays the same. What happens to the response time?
  options:
  - text: It is cut to about half
    note: The wait is in front of the database, and that is as busy as before.
  - text: 'Hardly anything: the database is as full as before'
    correct: true
  - text: It gets much shorter, because work is shared
    note: The work of the application is shared. The work of the database is not.
  reference_answer: Requests just reach the queue at the database a little sooner. More application servers can even
    make it worse, if they open more connections.
  difficulty: 2
- key: tail-latency-recall-1
  concept: tail-latency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "p95 = 200 ms" mean?
  options:
  - text: The slowest 5% took 200 ms on average
    note: It is a border, not an average. The slowest 5% may take many seconds.
  - text: 95% of the requests took at most 200 ms
    correct: true
  - text: 95 requests took exactly 200 ms
    note: It is a share of the requests, not a number of them.
  reference_answer: About 1 request in 20 was slower. How much slower, the p95 does not say.
  difficulty: 1
- key: tail-latency-recall-2
  concept: tail-latency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a team report percentiles and not only the average response time?
  options:
  - text: An average cannot be computed for millions of requests
    note: A sum and a count are enough for that. It is easy, but it says little.
  - text: A percentile is always lower, so the report looks better
    note: High percentiles are usually far above the average.
  - text: A few very slow requests distort the average, and stay hidden
    correct: true
  reference_answer: The median shows the usual request, and the p99 shows the tail. The average mixes the two.
  difficulty: 1
- key: tail-latency-solve-1
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page makes 20 calls to other services at the same time and waits for all of them. Each call is slow 1%
    of the time, independently of the others. What percentage of the pages is slow? Use 0.99^20 = 0.818.
  answer: 18.2
  tolerance: 0.3
  unit: '%'
  reference_answer: 'A page is quick only if all 20 calls are quick: 81.8%. The rest, 18.2%, is slow.'
  difficulty: 2
- key: tail-latency-solve-3
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report on response times has one wrong conclusion. Find it and fix it.
  lines:
  - p50 is 40 ms on both servers.
  - p99 is 300 ms on server A and 900 ms on server B.
  - So the p99 of the whole service is 600 ms.
  - We will look at server B first.
  wrong: 2
  fix: The p99 of the whole service needs the times from both servers.
  decoys:
  - So the p99 of the whole service is 1,200 ms.
  - So the p99 of the whole service is 300 ms.
  replies:
  - piece: So the p99 of the whole service is 1,200 ms.
    note: Each request goes to one server. Adding the two times describes no request at all.
  - piece: So the p99 of the whole service is 300 ms.
    note: That ignores server B, where 1% of the requests take longer than 900 ms.
  reference_answer: Percentiles cannot be averaged or added. Put the measurements together, and then take the percentile.
  difficulty: 2
- key: tail-latency-solve-2
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A page makes 100 calls to one service at the same time and waits for all the answers. Two services are
    on offer. A: median 20 ms, p99 900 ms. B: median 40 ms, and no call takes longer than 120 ms. Which one makes
    the page quicker, most of the time?'
  options:
  - text: B, because the page waits for the slowest call
    correct: true
  - text: A, because its usual call takes half as long
    note: Among 100 calls, there is most often one of the slowest 1%. With A that one takes 900 ms or more.
  - text: Both the same, because the calls run at once
    note: They run at once, but the page still waits for the last one. The tails differ a lot.
  reference_answer: With 100 calls, about 63% of the pages meet at least one call beyond the p99. Then the median
    hardly matters.
  difficulty: 3
- key: tail-latency-solve-4
  concept: tail-latency
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Ten pizza deliveries took these times in minutes, sorted: 18, 20, 21, 22, 24, 25, 26, 30, 33, 93. The p50
    is the smallest time that covers 5 of the 10 deliveries, and the p90 the smallest that covers 9. Type the numbers.'
  typed: true
  accept:
  - - 24 minutes
    - 24 min
  - - 33 minutes
    - 33 min
  - - 93 minutes
    - 93 min
  text: |-
    The median delivery took {{24}} minutes.
    The p90 is {{33}} minutes.
    The slowest delivery took {{93}} minutes, and neither the p50 nor the p90 shows it.
  decoys:
  - '25'
  - '30'
  replies:
  - piece: '25'
    gap: 1
    note: 25 is the 6th value and covers 6 of 10. A smaller one already covers 5.
  - piece: '30'
    gap: 2
    note: 30 is the 8th value and covers only 8 of 10.
  reference_answer: 'Count from the left: the 5th value is the median, and the 9th is the p90. A p90 says nothing
    about the last 10%.'
  difficulty: 2
- key: queueing-under-load-recall-1
  concept: queueing-under-load
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A request needs 5 ms of work, but the user waits 95 ms. What is a likely reason?
  options:
  - text: It waited in a queue for most of the time
    correct: true
  - text: The server is too slow at this kind of work
    note: The work took only 5 ms. A quicker server would save a part of those 5, not the other 90.
  - text: The average was used in place of the median
    note: This is one single request. There is nothing to average.
  reference_answer: Response time = waiting time + service time. Under load the first part is often much larger.
  difficulty: 1
- key: queueing-under-load-recall-2
  concept: queueing-under-load
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do queues form on a server that is only 80% busy?
  options:
  - text: Because 20% of the requests are always lost
    note: A busy server does not lose requests. It makes them wait.
  - text: Because requests arrive in bursts and differ in size
    correct: true
  - text: Because a server can never do more than 80%
    note: It can do up to 100%, but then the waits get extremely long.
  reference_answer: If all requests came at even intervals and had the same size, nobody would wait at 80%. Real traffic
    is not like that.
  difficulty: 1
- key: queueing-under-load-solve-1
  concept: queueing-under-load
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A print shop has one printer. A job takes 2 minutes on average, and the printer is busy 75% of the time.
    Use the simple model: mean response time = service time ÷ free share. How many minutes pass on average from sending
    a job until it is finished?'
  answer: 8
  tolerance: 0.01
  unit: minutes
  reference_answer: The free share is 25%. 2 ÷ 0.25 = 8 minutes, so 6 of them are waiting.
  difficulty: 2
- key: queueing-under-load-solve-2
  concept: queueing-under-load
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Dana is alone at a help desk and takes one call at a time. Call 1 comes at 09:00 and takes 10 minutes. Call
    2 comes at 09:05 and takes 30 minutes. Call 3 comes at 09:10 and takes 2 minutes. Type the missing parts.
  typed: true
  accept:
  - - '9:40'
    - '09.40'
    - '9.40'
  - - '9:42'
    - '09.42'
    - '9.42'
  - - 32 minutes
    - 32 min
    - thirty-two
    - Thirty-two
  text: |-
    Call 1 ends at 09:10.
    Call 2 ends at {{09:40}}.
    Call 3 ends at {{09:42}}.
    From the first ring to the end, caller 3 needed {{32}} minutes.
  decoys:
  - 09:35
  - 09:12
  - '2'
  replies:
  - piece: 09:35
    gap: 1
    note: Call 2 comes at 09:05, but Dana is busy until 09:10. The 30 minutes start then.
  - piece: 09:12
    gap: 2
    note: At 09:10 Dana takes call 2, which came first.
  - piece: '2'
    gap: 3
    note: That is only the talk. Caller 3 also waited for call 2.
  reference_answer: Caller 3 had a question of 2 minutes and waited 30. One long call makes the short ones behind
    it slow.
  difficulty: 3
- key: queueing-under-load-solve-3
  concept: queueing-under-load
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A test program sends one request, waits for the answer, and then sends the next. During the test, the server
    freezes for 10 seconds. The program reports one slow request. In real use, 50 users per second send requests without
    waiting for each other. How many of them would the freeze have hit?
  options:
  - text: One, as the test has shown
    note: The test stopped sending while it waited. Real users do not agree on a pause.
  - text: None, because the server recovers
    note: It recovers, but everybody who came in those 10 seconds had to wait.
  - text: About 500
    correct: true
  reference_answer: 10 seconds × 50 per second = 500. A test has to send on a schedule, or it leaves out exactly the
    bad moments.
  difficulty: 3
- key: finding-the-bottleneck-recall-1
  concept: finding-the-bottleneck
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the bottleneck of a system?
  options:
  - text: The stage that takes the longest for one request
    note: A slow stage with many workers can handle a lot. What counts is how close it is to its limit.
  - text: The stage that every request passes first
    note: The place in the order does not matter. Any stage can be the one that is full.
  - text: The stage that reaches its limit first
    correct: true
  reference_answer: It sets the limit for the whole path. The other stages have room that nobody can use.
  difficulty: 1
- key: finding-the-bottleneck-recall-2
  concept: finding-the-bottleneck
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You have doubled the capacity of the bottleneck. What should you expect?
  options:
  - text: Another stage may now set the limit
    correct: true
  - text: The whole system can now do twice as much
    note: Only if every other stage has room for twice as much.
  - text: The system has no bottleneck any more
    note: There is always one stage that fills up first.
  reference_answer: So measure again after each change, and stop when the target is reached.
  difficulty: 1
- key: finding-the-bottleneck-solve-1
  concept: finding-the-bottleneck
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A bakery mixes dough for 60 loaves per hour, bakes 40 per hour and packs 90 per hour. It buys a second oven
    of the same size. How many loaves per hour can the bakery finish now?
  answer: 60
  tolerance: 0
  unit: loaves
  reference_answer: Two ovens bake 80 per hour. Now mixing is the limit, at 60. The bakery gains 20, not 40.
  difficulty: 2
- key: finding-the-bottleneck-solve-2
  concept: finding-the-bottleneck
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A team measures two stages. At 50 requests per second, the application takes 40 ms and the database 10 ms.
    At 100 requests per second, the application takes 42 ms and the database 180 ms. Which stage is close to its limit?
  options:
  - text: 'The application: at 50 per second it took the longest'
    note: It takes 40 ms because that is its work. With twice the load it hardly changes, so it has room.
  - text: 'The database: its time jumped with the load'
    correct: true
  - text: 'Both: each of them got slower'
    note: From 40 to 42 ms is almost nothing. From 10 to 180 ms is a queue.
  reference_answer: The work for one request did not change. What grew from 10 to 180 ms is the waiting. Compare a
    stage with itself at low load.
  difficulty: 3
- key: finding-the-bottleneck-solve-3
  concept: finding-the-bottleneck
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Each request makes three calls, one after another, of 30 ms each. The server is almost idle. The team adds
    a second server of the same kind. What improves?
  options:
  - text: 'Each request gets quicker: 45 ms'
    note: The three calls of a request still run one after another. A second server does not split them.
  - text: 'Both: more requests per second, and each one quicker'
    note: The server was almost idle, so there was no waiting that could be saved.
  - text: It can handle more requests per second, each in 90 ms
    correct: true
  reference_answer: Machines add throughput. To shorten this request, make a call quicker, drop one, or run the three
    at the same time.
  difficulty: 3
- key: finding-the-bottleneck-connect-1
  concept: finding-the-bottleneck
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Three servers share the traffic, and each is 60% busy. One crashes, and the other two take over its share.
    No request is lost. What do the users notice?
  options:
  - text: Longer waits, above all for the slowest requests
    correct: true
  - text: Nothing, because the fault was tolerated
    note: No errors, that is true. But look at how busy the two servers are now.
  - text: Errors, because two servers cannot do the work of three
    note: Each now has 90% of what it can do. That is less than 100%, so the work gets done.
  reference_answer: 60% × 3 ÷ 2 = 90%. In the simple model the free share falls from 40% to 10%, so waits are four
    times as long. Plan spare capacity for response time too.
  difficulty: 4
- key: tail-latency-connect-1
  concept: tail-latency
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: One of three copies of a service is overloaded and answers slowly, but it does not crash. The other two
    are fine. Requests are spread evenly. How does this show up in the numbers for the whole service?
  options:
  - text: Nothing shows, because no copy has failed
    note: A third of the users get slow answers. The numbers contain them.
  - text: The p99 rises a lot, and the median only a little
    correct: true
  - text: All percentiles rise by about the same amount
    note: Two thirds of the requests still go to healthy copies and are as quick as before.
  reference_answer: A fault does not have to be a crash. Slow parts appear in the tail first, long before the median
    moves.
  difficulty: 3
- key: tail-latency-distinguish-1
  concept: tail-latency
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Of 1,000 requests, 980 took 10 ms and 20 took 500 ms. A percentile is the smallest time that covers that share
    of the requests. Fill in the report.
  text: |-
    Median: {{10 ms}}
    p99: {{500 ms}}
    Average: {{19.8 ms}}
  decoys:
  - 255 ms
  - 510 ms
  replies:
  - piece: 255 ms
    gap: 3
    note: That is halfway between 10 and 500. It ignores how many requests had each time.
  - piece: 10 ms
    gap: 2
    note: Only 98% took 10 ms or less. To cover 99% you need the slow group.
  - piece: 255 ms
    gap: 1
    note: The 500th request in order took 10 ms.
  reference_answer: The median ignores the slow 2%, the p99 lands inside them, and the average, (9,800 + 10,000) ÷ 1,000
    = 19.8, matches no request.
  difficulty: 3
- key: tail-latency-transfer-1
  concept: tail-latency
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A map app sends each search to two servers at once and uses the first answer. Each server is slow 1% of the
    time, independently. About how many of 200,000 searches are slow?
  answer: 20
  tolerance: 0
  unit: searches
  reference_answer: 'A search is slow only if both are: 0.01 × 0.01 = 0.0001, and 200,000 × 0.0001 = 20. With one server
    it would be 2,000. The price is twice the requests.'
  difficulty: 3
- key: queueing-under-load-distinguish-1
  concept: queueing-under-load
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A page is slow. Does each observation point to waiting in a queue, or to slow work?
  groups:
    Waiting in line:
    - 20 ms at 3 a.m. and 600 ms at noon, for the same page
    - The log shows 300 ms waiting for a worker, 5 ms working
    - Quick pages get slow while a huge export runs
    Slow work:
    - Alone on an idle server it still takes 3 seconds
    - The log shows no waiting and 900 ms of working
    - It reads 2 million rows, even with no other users
  replies:
  - piece: 20 ms at 3 a.m. and 600 ms at noon, for the same page
    note: Only the traffic differs.
  - piece: The log shows 300 ms waiting for a worker, 5 ms working
    note: Nearly all the time is waiting.
  - piece: Quick pages get slow while a huge export runs
    note: They stand behind the big job.
  - piece: Alone on an idle server it still takes 3 seconds
    note: Nobody is ahead of it.
  - piece: The log shows no waiting and 900 ms of working
    note: All the time goes into the request itself.
  - piece: It reads 2 million rows, even with no other users
    note: The work itself is large.
  reference_answer: Slow work stays slow on an idle server. Queueing depends on what else is going on at the same time.
  difficulty: 3
- key: queueing-under-load-transfer-1
  concept: queueing-under-load
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Four copy shops each have one machine. Use mean response time = service time ÷ free share. Put the shops in
    order, from the shortest mean response time to the longest.
  items:
  - 10 minute jobs, busy 50%
  - 30 minute jobs, busy 20%
  - 4 minute jobs, busy 90%
  - 2 minute jobs, busy 98%
  replies:
  - piece: 30 minute jobs, busy 20%
    before: 10 minute jobs, busy 50%
    note: 30 ÷ 0.8 is 37.5 minutes, and 10 ÷ 0.5 is 20.
  - piece: 4 minute jobs, busy 90%
    before: 30 minute jobs, busy 20%
    note: 4 ÷ 0.1 is 40 minutes, a little more than 37.5.
  - piece: 2 minute jobs, busy 98%
    before: 4 minute jobs, busy 90%
    note: 2 ÷ 0.02 is 100 minutes. The short job does not make up for the full machine.
  reference_answer: The times are 10 ÷ 0.5 = 20, 30 ÷ 0.8 = 37.5, 4 ÷ 0.1 = 40 and 2 ÷ 0.02 = 100 minutes. A fast machine
    that is nearly full can be the slowest.
  difficulty: 3
- key: finding-the-bottleneck-distinguish-1
  concept: finding-the-bottleneck
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'An upload passes three stages. Scan: 50 ms, 8 workers. Resize: 200 ms, 40 workers. Save: 10 ms, 1 worker. Finish
    the notes.'
  text: |-
    The longest step for one upload is {{Resize}}.
    The bottleneck is {{Save}}.
    The whole path handles {{100}} uploads a second.
  decoys:
  - Scan
  - '200'
  - '460'
  replies:
  - piece: Resize
    gap: 2
    note: Resize takes long, but with 40 workers it can do 200 a second.
  - piece: '200'
    gap: 3
    note: That is the limit of Resize. Save passes only 100 a second.
  - piece: '460'
    gap: 3
    note: Limits are not added, since each upload needs all three stages.
  - piece: Scan
    gap: 2
    note: Scan can do 160 a second, more than Save.
  reference_answer: Scan does 8 × 20 = 160 a second, Resize 40 × 5 = 200, Save 100. The longest step is not the one that
    fills up first.
  difficulty: 3
- key: finding-the-bottleneck-transfer-1
  concept: finding-the-bottleneck
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A shop's program shares a pool of 10 database connections, and each request holds one for 40 ms. With more connections,
    the program could do 400 requests a second and the database 600. How many requests a second can the shop finish now?
  answer: 250
  tolerance: 0
  unit: requests per second
  reference_answer: One connection serves 1,000 ÷ 40 = 25 requests a second, so ten serve 250. The pool is the bottleneck
    although no machine is full.
  difficulty: 3
---

## The average hides the long wait {#tail-latency}
<!-- locator: Idea 1 -->
<!-- concept: tail-latency -->
<!-- level: beginner -->

Ten people wait at the checkouts of a supermarket. Nine wait 1 minute. One waits 41 minutes. The manager says: "On average, people wait 5 minutes." But *nobody* waited 5 minutes.

A better way: line everybody up, from the shortest wait to the longest.

- The person in the middle shows the **median**. Half of the people waited no longer than that.
- The person near the end shows the **tail**, the long waits.

Here the median is 1 minute, and the end of the line is 41 minutes. These two numbers tell you more than the average.

For a website you do the same with response times.

<!-- level: intermediate -->

As at the checkouts, sort the waits first. Here are ten response times in milliseconds:

`12 14 15 15 16 18 20 22 48 320`

- **p50**, the median: half of the requests took at most this long. That is the 5th value, 16 ms.
- **p90**: 90% took at most this long. That is the 9th value, 48 ms.
- The average is 500 ÷ 10 = 50 ms. Nine of ten requests were quicker, so it describes nobody.

For p99 you need at least 100 requests, and in practice many more.

The tail matters more than it seems. A page may need 100 calls to other services and has to wait for the slowest one. If each call is slow 1% of the time, and they are independent, then 1 - 0.99^100 is about 63% of all pages are slow.

<!-- level: advanced -->

The exact definition differs. This lesson takes the smallest value that covers the given share of requests. PostgreSQL offers that as `percentile_disc`, while `percentile_cont` computes a value between two neighbours. With many requests the difference is small.

Percentiles cannot be averaged. If server A has a p99 of 300 ms and server B of 900 ms, the p99 of both together can be anywhere from 300 to 900. It depends on how many requests each one gets, and how they are spread. Keep histograms, add them up, and read the percentile from the sum. The result is as exact as the steps of the histogram.

A lower p99.9 gets more and more expensive, because rare events outside your control begin to decide it. Against slow single calls, *The Tail at Scale* describes hedged requests: if an answer takes unusually long, ask a second server and use the quicker reply.


## Why the line suddenly grows {#queueing-under-load}
<!-- locator: Idea 2 -->
<!-- concept: queueing-under-load -->
<!-- level: beginner -->

A cashier needs one minute for each customer. On average one customer comes every two minutes. So the cashier is busy half of the time. Is there ever a line?

Yes. Customers do not come at even intervals. Sometimes three come together, and the third one waits two minutes.

As long as there are quiet minutes, the line gets shorter again. Now more customers come, and the quiet minutes disappear. The next group arrives before the last one is served.

That is why a line does not grow slowly. For a long time all seems fine. Then a few more customers come, and the wait is suddenly very long.

<!-- level: intermediate -->

The cashier is a server that handles one request at a time. Four requests arrive, 10 ms apart. A, C and D need 5 ms, and B needs 100 ms.

- A arrives at 0 and is done at 5. Response time: 5 ms.
- B arrives at 10 and is done at 110. Response time: 100 ms.
- C arrives at 20, waits until 110, and is done at 115. Response time: 95 ms, for 5 ms of work.
- D arrives at 30 and is done at 120. Response time: 90 ms.

On the server, **response time is waiting time plus service time**. The user also waits for the network. One slow request holds up the ones behind it.

How much waiting is there on average? In a simple model, where requests arrive at random and differ in size, the mean response time is service time ÷ free share. With 10 ms of work per request:

- 50% busy: 10 ÷ 0.5 = 20 ms
- 90% busy: 10 ÷ 0.1 = 100 ms
- 95% busy: 10 ÷ 0.05 = 200 ms

<!-- level: advanced -->

The model is called M/M/1: random arrivals, random service times, one server. Its response times are spread so that the median is 0.69 times the mean, and the p99 is 4.6 times the mean. So with 10 ms of work, the p99 goes from 92 ms at 50% load to 921 ms at 95%. Real systems differ. Several servers behind one shared queue wait less, and requests of very uneven size wait more. The steep end is always there.

At 100% or more, no waiting time is stable. The queue grows until something breaks, so limit its length and refuse the rest early.

Load tests often miss all this. A test client that waits for each answer before it sends the next request stops sending exactly when the server is slow. This is called **coordinated omission**. Send requests on a fixed schedule.

**Where the picture breaks down:** people see a long line and go home. Computers that get no answer often send the request again, and make the line longer.


## Which counter is too slow? {#finding-the-bottleneck}
<!-- locator: Idea 3 -->
<!-- concept: finding-the-bottleneck -->
<!-- level: beginner -->

In a canteen you take a tray, get your food, and pay. There are three people serving food and one cash desk. The line in front of the cash desk is long.

The manager adds a fourth person at the food counter. What happens? People get their food sooner, and then stand in the same line at the cash desk.

The cash desk is the **bottleneck**. It decides how many people get through, however quick the rest is.

So first find out where the line is. Change that place. Then look again, because now another place may be the slowest.

<!-- level: intermediate -->

The canteen has a food counter and a cash desk. A search request has two stages: application server and database.

- The application has 4 workers and needs 20 ms per request. One worker does 50 per second, so 4 do 200.
- The database handles one request at a time in 8 ms: 125 per second.

The whole path can do 125 per second. At 100 per second the application is 50% busy and the database 80%. At 120 per second the database is 96% busy, and its queue makes the p99 jump.

Now an index halves the database time to 4 ms. The database can do 250 per second. The new bottleneck is the application, at 200.

Note what misled people at the start: the application takes 20 ms and the database only 8. The longer stage was not the bottleneck. The *fuller* one was.

<!-- level: advanced -->

Look for three things in each resource, as in Brendan Gregg's USE method: **utilisation** (how busy), **saturation** (how long the queue), and **errors**. Do it for processors, memory, disks and network, but also for limits that you set yourself. A pool of 10 database connections is a resource too. If it is full, requests wait although every machine looks idle.

Average utilisation hides short peaks. A disk that is 60% busy over a minute may have been full for half of it.

Little's law helps to check your numbers: requests in the system = arrival rate × mean time in the system. At 100 per second and 50 ms, there are 5 requests inside at any moment. It holds for any stable system.

Two goals are easy to confuse. **Throughput** is requests per second, and more machines can raise it. **Response time** of a single request on an idle system does not get shorter with more machines, unless its work can be split.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on performance and response time.
- [The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) by Dean and Barroso: why slow requests matter in large systems.
- [wrk2](https://github.com/giltene/wrk2): a load test tool whose guide explains coordinated omission.
- [The USE Method](https://www.brendangregg.com/usemethod.html) by Brendan Gregg: a checklist for finding the resource that is full.
