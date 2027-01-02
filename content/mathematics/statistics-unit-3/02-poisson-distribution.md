---
slug: poisson-distribution
title: The Poisson distribution
objectives:
- Tell normal wobble in a count from a real change
- Work out how long quiet stretches last
- Notice arrivals that come together
concepts:
- poisson-distribution
exercises:
- key: is-this-hour-odd
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Nobody gets the average every hour. How much wobble is normal?
  - Up to 2 times the usual distance happens often. 3 times or more is rare.
  - 'Smaller case: 4 letters an hour on average. Usual distance 2. An hour with 6 is 1 time that: normal.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average? For such counts it’s the root of the average.
    right: 5
    reply: 5 × 5 = 25.
    slips:
    - t: 12.5
      note: Half isn’t the root.
    - t: 25
      note: That’s the average. Which number times itself gives it?
  - kind: number
    ask: How many times that is 31 away from 25?
    right: 1.2
    reply: (31 − 25) ÷ 5 = 1.2.
    slips:
    - t: 6
      note: That’s how many more came. Divide it by 5.
  - kind: choice
    ask: What do you do?
    right:
    - Nothing, that’s normal wobble
    wrong:
    - t: Look for the new bug at once
      note: 1.2 times the usual distance. That happens every few hours.
    - t: Hire somebody tonight
      note: One ordinary hour is no reason.
    reply: Hours like that come up all the time.
  prompt: 'Support letters: 25 an hour on average, each on its own. This hour it’s 31.'
  reference_answer: A usual hour strays by about 5, the root of 25. 31 is 1.2 times that.
  difficulty: 3
- key: is-this-hour-odd-2
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Nobody gets the average every hour. How much wobble is normal?
  - Up to 2 times the usual distance happens often. 3 times or more is rare.
  - 'Smaller case: 4 letters an hour on average. Usual distance 2. An hour with 6 is 1 time that: normal.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average? For such counts it’s the root of the average.
    right: 4
    reply: 4 × 4 = 16.
    slips:
    - t: 8
      note: Half isn’t the root.
    - t: 16
      note: That’s the average. Which number times itself gives it?
  - kind: number
    ask: How many times that is 36 away from 16?
    right: 5
    reply: (36 − 16) ÷ 4 = 5.
    slips:
    - t: 20
      note: That’s how many more came. Divide it by 4.
  - kind: choice
    ask: What do you do?
    right:
    - Look for a cause right away
    wrong:
    - t: Nothing, that’s just normal wobble
      note: 5 times the usual distance practically never happens by luck.
    - t: Wait until next month
      note: Something changed in this hour. Look now.
    reply: Luck alone almost never goes that far.
  prompt: 'Error reports: 16 an hour on average, each on its own. This hour it’s 36.'
  reference_answer: A usual hour strays by about 4, the root of 16. 36 is 5 times that.
  difficulty: 3
  case_of: is-this-hour-odd
- key: is-this-hour-odd-3
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  solved:
  - Nobody gets the average every hour. How much wobble is normal?
  - Up to 2 times the usual distance happens often. 3 times or more is rare.
  - 'Smaller case: 4 letters an hour on average. Usual distance 2. An hour with 6 is 1 time that: normal.'
  parts:
  - kind: number
    ask: How far does a usual hour stray from the average? For such counts it’s the root of the average.
    right: 10
    reply: 10 × 10 = 100.
    slips:
    - t: 50
      note: Half isn’t the root.
    - t: 100
      note: That’s the average. Which number times itself gives it?
  - kind: number
    ask: How many times that is 115 away from 100?
    right: 1.5
    reply: (115 − 100) ÷ 10 = 1.5.
    slips:
    - t: 15
      note: That’s how many more came. Divide it by 10.
  - kind: choice
    ask: What do you do?
    right:
    - Nothing, that’s normal wobble
    wrong:
    - t: Thank the new ad for the extra 15
      note: 1.5 times the usual distance. That happens without any ad.
    - t: Look for robots
      note: Too early. Hours like this are common.
    reply: About one hour in seven strays that far, up or down.
  prompt: 'New sign-ups: 100 an hour on average, each on its own. This hour it’s 115.'
  reference_answer: A usual hour strays by about 10, the root of 100. 115 is 1.5 times that.
  difficulty: 3
  case_of: is-this-hour-odd
- key: a-quiet-stretch
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A long quiet stretch is several short ones in a row.
  - 'Each part has to stay quiet: a share of a share.'
  - 'Smaller case: half of all minutes stay quiet. Two in a row: 0.5 × 0.5 = 0.25, so 25%.'
  parts:
  - kind: number
    ask: Chance of nothing in 2 hours, in %?
    right: 4
    reply: 'All 2 quiet: 0.2 × 0.2 = 0.04.'
    slips:
    - t: 40
      note: That adds. But quiet gets rarer the longer you wait.
    - t: 20
      note: That’s one hour. All 2 have to stay quiet.
  - kind: number
    ask: Chance of at least one in 2 hours, in %?
    right: 96
    reply: 100 − 4 = 96.
    slips:
    - t: 80
      note: That’s for one hour.
  prompt: Letters come one by one, whenever they like. In 20% of all hours, nothing comes. Now you wait for 2 hours.
  reference_answer: 0.2 × 0.2 = 0.04, so 4% stay quiet, and 96% bring at least one.
  difficulty: 2
- key: a-quiet-stretch-2
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A long quiet stretch is several short ones in a row.
  - 'Each part has to stay quiet: a share of a share.'
  - 'Smaller case: half of all minutes stay quiet. Two in a row: 0.5 × 0.5 = 0.25, so 25%.'
  parts:
  - kind: number
    ask: Chance of nothing in 3 minutes, in %?
    right: 12.5
    reply: 'All 3 quiet: 0.5 × 0.5 × 0.5 = 0.125.'
    slips:
    - t: 150
      note: That adds. But quiet gets rarer the longer you wait.
    - t: 50
      note: That’s one minute. All 3 have to stay quiet.
  - kind: number
    ask: Chance of at least one in 3 minutes, in %?
    right: 87.5
    reply: 100 − 12.5 = 87.5.
    slips:
    - t: 50
      note: That’s for one minute.
  prompt: Visitors drop in on their own. In 50% of all minutes, nothing comes. Now you wait for 3 minutes.
  reference_answer: 0.5 × 0.5 × 0.5 = 0.125, so 12.5% stay quiet, and 87.5% bring at least one.
  difficulty: 2
  case_of: a-quiet-stretch
- key: a-quiet-stretch-3
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - A long quiet stretch is several short ones in a row.
  - 'Each part has to stay quiet: a share of a share.'
  - 'Smaller case: half of all minutes stay quiet. Two in a row: 0.5 × 0.5 = 0.25, so 25%.'
  parts:
  - kind: number
    ask: Chance of nothing in 2 days, in %?
    right: 36
    reply: 'All 2 quiet: 0.6 × 0.6 = 0.36.'
    slips:
    - t: 120
      note: That adds. But quiet gets rarer the longer you wait.
    - t: 60
      note: That’s one day. All 2 have to stay quiet.
  - kind: number
    ask: Chance of at least one in 2 days, in %?
    right: 64
    reply: 100 − 36 = 64.
    slips:
    - t: 40
      note: That’s for one day.
  prompt: Small bugs turn up now and then. In 60% of all days, nothing comes. Now you wait for 2 days.
  reference_answer: 0.6 × 0.6 = 0.36, so 36% stay quiet, and 64% bring at least one.
  difficulty: 2
  case_of: a-quiet-stretch
- key: on-their-own
  concept: poisson-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    One by one, on their own:
    - Wrong numbers on your phone
    - Typing errors in a long book
    Linked or planned:
    - Guests at a concert door
    - Trains at a station
  replies:
  - piece: Trains at a station
    note: A timetable spaces them out.
  - piece: Guests at a concert door
    note: They come in groups, and all before eight.
  prompt: You know the average per hour. Do these arrive one by one, on their own?
  reference_answer: If one arrival makes the next likelier, or a plan spaces them out, the rule for lone arrivals
    gives wrong chances.
  difficulty: 2
- key: on-their-own-2
  concept: poisson-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    One by one, on their own:
    - Shooting stars on a normal night
    - Lost keys handed in per week
    Linked or planned:
    - Likes on a post that spreads
    - Buses when one is late
  replies:
  - piece: Likes on a post that spreads
    note: Each like brings more people, and more likes.
  prompt: You know the average per hour. Do these arrive one by one, on their own?
  reference_answer: If one arrival makes the next likelier, or a plan spaces them out, the rule for lone arrivals
    gives wrong chances.
  difficulty: 2
  case_of: on-their-own
- key: on-their-own-3
  concept: poisson-distribution
  kind: check
  dimension: application
  format: sort
  groups:
    One by one, on their own:
    - Punctures in a city per hour
    - Calls from strangers to a help line
    Linked or planned:
    - Calls after a power cut
    - Your own heartbeats
  replies:
  - piece: Your own heartbeats
    note: They’re spaced out. Never two at once.
  - piece: Calls after a power cut
    note: One cause, many calls.
  prompt: You know the average per hour. Do these arrive one by one, on their own?
  reference_answer: If one arrival makes the next likelier, or a plan spaces them out, the rule for lone arrivals
    gives wrong chances.
  difficulty: 2
  case_of: on-their-own
- key: same-average-other-hours
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - Mon   5  3  4  6  2
  - Tue   4  5  3  4  4
  - Wed   0  0 20  0  0
  - Thu   3  6  4  2  5
  solved:
  - Compare the lines with each other. Do they look like the same kind of day?
  - On their own, counts stray by about the root of the average.
  - 'Smaller case: average 4. Hours like 3, 6, 4, 2 fit. Hours like 0, 0, 16, 0 don’t.'
  parts:
  - kind: line
    ask: Tap the line that doesn’t fit “each on its own”.
    right: 3
    miss: One day looks like no other.
    reply: 20 letters at once, and nothing else all day.
    isLog: true
  - kind: number
    ask: The average on Wednesday?
    right: 4
    reply: 20 ÷ 5 = 4.
    slips:
    - t: 20
      note: Share it out over five hours.
    - t: 0
      note: Four hours were empty. One wasn’t.
  - kind: choice
    ask: So what does the average hide here?
    right:
    - One cause brought 20 letters
    wrong:
    - t: Wednesdays are quieter than others
      note: As many letters as on other days.
    - t: 4 is the wrong average
      note: 20 ÷ 5 is 4.
    reply: A newsletter went out at noon, for example.
  prompt: Letters per hour on four days. The average is 4 each day.
  reference_answer: Wednesday has the same average, but its letters came together. For such a day, lone arrivals
    are the wrong picture.
  difficulty: 4
- key: same-average-other-hours-2
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - street 1   8 10  9 12  6
  - street 2  11  7 10  5 12
  - street 3   9  9  9  9  9
  - street 4  13  8  6 10  8
  solved:
  - Compare the lines with each other. Do they look like the same kind of day?
  - On their own, counts stray by about the root of the average.
  - 'Smaller case: average 4. Hours like 3, 6, 4, 2 fit. Hours like 0, 0, 16, 0 don’t.'
  parts:
  - kind: line
    ask: Tap the line that doesn’t fit “each on its own”.
    right: 3
    miss: Arrivals on their own wobble by about 3. Which street doesn’t?
    reply: Exactly 9 every day is too calm.
    isLog: true
  - kind: number
    ask: How far should a usual day stray, if the average is 9?
    right: 3
    reply: 3 × 3 = 9.
    slips:
    - t: 0
      note: Arrivals on their own always wobble.
    - t: 4.5
      note: Half isn’t the root.
  - kind: choice
    ask: So what does the average hide here?
    right:
    - Somebody fills in 9 without counting
    wrong:
    - t: The lamps in that street are much better
      note: Then there would be fewer reports, not always 9.
    - t: It was luck
      note: Five times exactly the average is very rare for lone arrivals.
    reply: Too little wobble is a clue as well.
  prompt: Reports of broken lamps, day by day. The average is 9 in each street.
  reference_answer: Counts of lone arrivals around 9 stray by about 3. Exactly 9 each day looks made up or planned.
  difficulty: 4
  case_of: same-average-other-hours
- key: same-average-other-hours-3
  concept: poisson-distribution
  kind: check
  dimension: application
  format: steps
  code:
  - 10:00   1  0  2  1  1
  - 11:00   0  1  1  3  0
  - 12:00   0  0  0  0  5
  - 13:00   2  1  0  1  1
  solved:
  - Compare the lines with each other. Do they look like the same kind of day?
  - On their own, counts stray by about the root of the average.
  - 'Smaller case: average 4. Hours like 3, 6, 4, 2 fit. Hours like 0, 0, 16, 0 don’t.'
  parts:
  - kind: line
    ask: Tap the line that doesn’t fit “each on its own”.
    right: 3
    miss: Look for visitors who came together.
    reply: Five at once after four empty minutes.
    isLog: true
  - kind: number
    ask: How many of the five minutes at 12:00 stayed empty?
    right: 4
    reply: Four of five. On their own, only about 37% of minutes stay empty at this average.
    slips:
    - t: 1
      note: That’s the minute with five.
  - kind: choice
    ask: So what does the average hide here?
    right:
    - A group of five came together
    wrong:
    - t: 12:00 is less busy than other hours
      note: Five visitors, like in the other rows.
    - t: The stand was closed
      note: Then nobody would have come.
    reply: You need more hands for a minute, not for an hour.
  prompt: Visitors per minute at a small stand. The average is 1.
  reference_answer: Same average, but one group of five. Plan for groups, and the average won’t tell you.
  difficulty: 4
  case_of: same-average-other-hours
- key: poisson-recall-1
  concept: poisson-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: If they come on their own, an hour usually strays by about {{3}}. So 12 is {{normal}}. I’d look for a cause
    at {{20}}.
  decoys:
  - '0'
  - alarming
  - '10'
  prompt: “We get 9 letters an hour on average. This hour it was 12, so something is wrong!” Finish your answer.
  reference_answer: 'Lone arrivals stray by about the root of the average: 3.'
  difficulty: 1
- key: poisson-recall-2
  concept: poisson-distribution
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 6
  tolerance: 0
  unit: calls
  prompt: A phone rings on its own 36 times a day on average. By how much does a usual day stray from that?
  reference_answer: The root of 36.
  difficulty: 1
- key: poisson-apply-1
  concept: poisson-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 9
  tolerance: 0
  unit: '%'
  prompt: In 30% of hours, no customer comes. What’s the chance that two hours in a row stay empty, in %?
  reference_answer: 30% of 30% is 9%.
  difficulty: 2
- key: poisson-apply-2
  concept: poisson-distribution
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 120
  tolerance: 0
  unit: visits
  prompt: A web page gets 2 visits a minute on average, each on its own. How many does it get in an hour on average?
  reference_answer: 60 × 2 = 120.
  difficulty: 2
- key: poisson-distinguish-1
  concept: poisson-distribution
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    By about the root:
    - Meteors per night
    - Random typing errors per page
    Much more:
    - Umbrellas sold per day
    Much less:
    - Breakfasts you eat per week
  replies:
  - piece: Umbrellas sold per day
    note: One rain shower sells a hundred at once.
  - piece: Breakfasts you eat per week
    note: Nearly always 7.
  prompt: How far do these counts stray from their average?
  reference_answer: Only counts of lone arrivals stray by about the root.
  difficulty: 3
- key: poisson-transfer-1
  concept: poisson-distribution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, many nights bring more
    correct: true
  - text: Yes, 4 is what comes every night
    note: 4 is the average. Nights with 6 are common.
  - text: Yes, above 4 is as rare as winning a lottery
    note: It happens in more than a third of nights.
  prompt: A hospital has 4 births a night on average. It has 4 beds ready. Is that enough?
  reference_answer: On their own, births stray by about 2. More than a third of nights bring more than 4.
  difficulty: 3
- key: poisson-connect-1
  concept: poisson-distribution
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - quiet = 0.2
  - all_quiet = quiet * 3
  - print(round(1 - all_quiet, 3))
  wrong: 1
  fix: all_quiet = quiet ** 3
  decoys:
  - all_quiet = quiet / 3
  - all_quiet = 1 - quiet ** 3
  replies:
  - piece: all_quiet = 1 - quiet ** 3
    note: That’s the answer already. The next line would turn it around.
  prompt: '20% of hours stay quiet. The code should print the chance of at least one letter in 3 hours: 0.992. Fix
    the wrong line.'
  reference_answer: 'All three quiet: 0.2 × 0.2 × 0.2 = 0.008.'
  difficulty: 3
---

## Eight letters in an hour {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: poisson-distribution -->
<!-- short -->

Sprout’s inbox is quiet today. Then it isn’t.

<!-- figure: 1 -->

### Watch the inbox
<!-- figure: 2 -->

### How much wobble is normal?
<!-- figure: 3 -->

<!-- task: is-this-hour-odd -->

<!-- task: a-quiet-stretch -->

## On their own, or together? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: poisson-distribution -->
<!-- short -->

<!-- task: on-their-own -->

### Read the hours, not the average
<!-- task: same-average-other-hours -->

### Tell a friend
Things that arrive on their own wobble by about the root of their average. Far more than that, and something pushes them. Far less, and somebody plans them.

Next puzzle: two exams, two scales. You got 80 in one and 65 in the other. Which was the **better** result?

## Counts without tries {#full-1}
<!-- locator: Full text -->

Letters, calls and meteors can come at any moment. There are no tries to count, only an average per hour. If they come one by one, each on its own and at a steady rate, their counts follow the **Poisson distribution**.

It has a handy property: the variance is the same as the average. So the usual distance is the root of the average. With 25 letters an hour, most hours lie between 20 and 30.

Quiet stretches multiply. If 20% of hours stay empty, two in a row stay empty in 0.2 × 0.2 = 0.04, so 4% of cases.

## Where it stops working {#full-2}
<!-- locator: Full text -->

It needs arrivals on their own. A newsletter brings 20 letters at once. A post that spreads brings more likes the more it has. In both cases, counts stray much further than the root.

Timetables do the opposite. Buses every ten minutes hardly wobble at all.

And the rate has to stay the same. Nights and days need an average of their own.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Poisson distribution](https://openstax.org/books/introductory-statistics-2e/pages/4-6-poisson-distribution) in Introductory Statistics 2e by OpenStax, a free textbook.
