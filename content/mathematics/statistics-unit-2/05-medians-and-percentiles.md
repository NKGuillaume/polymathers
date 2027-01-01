---
slug: medians-and-percentiles
title: Medians and percentiles
objectives:
- Ask for the number an average hides
- Choose between mean, median and a high percentile
concepts:
- percentiles
exercises:
- key: ten-waits
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Mean: add up and share out. Median and percentiles: count places in the sorted list.'
  - 'Ten numbers: the median lies between the 5th and the 6th, and the 90th percentile is the 9th.'
  - 'Smaller case: 1, 2, 3, 4, 90. Mean 20, median 3. And 4 of 5, so 80%, are at 4 or below.'
  parts:
  - kind: number
    ask: The mean?
    right: 10
    reply: 100 ÷ 10 = 10.
    slips:
    - t: 100
      note: That’s the sum of all ten.
  - kind: number
    ask: The median, halfway between the 5th and the 6th?
    right: 4
    reply: The 5th is 4, the 6th is 4.
    slips:
    - t: 10
      note: That’s the mean. Count places instead.
  - kind: number
    ask: 'The 90th percentile: 9 of 10 are at or below it.'
    right: 31
    reply: The 9th of ten is 31.
    slips:
    - t: 41
      note: All ten are at or below that. Go one back.
    - t: 90
      note: 90 is the share. Which number in the list is the 9th?
  prompt: 'Ten waits for an answer, sorted: 2, 2, 3, 3, 4, 4, 5, 5, 31, 41 minutes.'
  reference_answer: Mean 10, median 4, 90th percentile 31. Most wait about 4 minutes. Two wait half an hour or more.
  difficulty: 2
- key: ten-waits-2
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Mean: add up and share out. Median and percentiles: count places in the sorted list.'
  - 'Ten numbers: the median lies between the 5th and the 6th, and the 90th percentile is the 9th.'
  - 'Smaller case: 1, 2, 3, 4, 90. Mean 20, median 3. And 4 of 5, so 80%, are at 4 or below.'
  parts:
  - kind: number
    ask: The mean?
    right: 10
    reply: 100 ÷ 10 = 10.
    slips:
    - t: 100
      note: That’s the sum of all ten.
  - kind: number
    ask: The median, halfway between the 5th and the 6th?
    right: 2
    reply: The 5th is 2, the 6th is 2.
    slips:
    - t: 10
      note: That’s the mean. Count places instead.
  - kind: number
    ask: 'The 90th percentile: 9 of 10 are at or below it.'
    right: 24
    reply: The 9th of ten is 24.
    slips:
    - t: 60
      note: All ten are at or below that. Go one back.
    - t: 90
      note: 90 is the share. Which number in the list is the 9th?
  prompt: 'Ten users’ plants, sorted: 1, 1, 1, 2, 2, 2, 3, 4, 24, 60 plants.'
  reference_answer: Mean 10, median 2, 90th percentile 24. Most have about 2 plants. Two collectors pull the mean
    up to 10.
  difficulty: 2
  case_of: ten-waits
- key: ten-waits-3
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Mean: add up and share out. Median and percentiles: count places in the sorted list.'
  - 'Ten numbers: the median lies between the 5th and the 6th, and the 90th percentile is the 9th.'
  - 'Smaller case: 1, 2, 3, 4, 90. Mean 20, median 3. And 4 of 5, so 80%, are at 4 or below.'
  parts:
  - kind: number
    ask: The mean?
    right: 6
    reply: 60 ÷ 10 = 6.
    slips:
    - t: 60
      note: That’s the sum of all ten.
  - kind: number
    ask: The median, halfway between the 5th and the 6th?
    right: 3
    reply: The 5th is 2, the 6th is 4.
    slips:
    - t: 6
      note: That’s the mean. Count places instead.
    - t: 2
      note: With ten numbers, two are in the middle. Take the number halfway between.
  - kind: number
    ask: 'The 90th percentile: 9 of 10 are at or below it.'
    right: 14
    reply: The 9th of ten is 14.
    slips:
    - t: 25
      note: All ten are at or below that. Go one back.
    - t: 90
      note: 90 is the share. Which number in the list is the 9th?
  prompt: 'Ten page loads, sorted: 1, 1, 2, 2, 2, 4, 4, 5, 14, 25 seconds.'
  reference_answer: Mean 6, median 3, 90th percentile 14. The middle is 3 seconds. Two loads took far longer.
  difficulty: 2
  case_of: ten-waits
- key: which-number-fits
  concept: percentiles
  kind: check
  dimension: application
  format: sort
  groups:
    Mean:
    - How much water do 1,000 users need in all?
    Median:
    - What does a middle user wait?
    90th percentile:
    - What wait do 9 of 10 users stay under?
  replies:
  - piece: How much water do 1,000 users need in all?
    note: 'Only the mean gives you the total: 1,000 times the mean.'
  prompt: Which number answers the question?
  reference_answer: 'Mean: for totals. Median: for the one in the middle. 90th percentile: for how bad it gets for
    most.'
  difficulty: 2
- key: which-number-fits-2
  concept: percentiles
  kind: check
  dimension: application
  format: sort
  groups:
    Mean:
    - What will all repairs cost this year?
    Median:
    - Which rent splits the flats into two halves?
    90th percentile:
    - How early must I leave to be late 1 time in 10?
  replies:
  - piece: How early must I leave to be late 1 time in 10?
    note: You want a time that 9 of 10 trips stay under.
  prompt: Which number answers the question?
  reference_answer: 'Mean: for totals. Median: for the one in the middle. 90th percentile: for how bad it gets for
    most.'
  difficulty: 2
  case_of: which-number-fits
- key: which-number-fits-3
  concept: percentiles
  kind: check
  dimension: application
  format: sort
  groups:
    Mean:
    - How many rolls for 40 guests together?
    Median:
    - Half of all runners are faster than what time?
    90th percentile:
    - How tall a door lets 9 of 10 people through?
  replies:
  - piece: How many rolls for 40 guests together?
    note: For a total, take the mean times 40.
  - piece: Half of all runners are faster than what time?
    note: “Half” is the word for the median.
  prompt: Which number answers the question?
  reference_answer: 'Mean: for totals. Median: for the one in the middle. 90th percentile: for how bad it gets for
    most.'
  difficulty: 2
  case_of: which-number-fits
- key: what-it-doesnt-say
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - What would you decide with this number? What could go wrong?
  - An average can hide a few very bad cases, or many small ones.
  - 'Smaller case: “3 meals a day on average.” Two people: one has 6, the other none. Ask how many have fewer than
    2.'
  parts:
  - kind: choice
    ask: What do you ask for?
    right:
    - How long the slowest 10% wait
    wrong:
    - t: How many minutes an hour has
      note: You know that.
    - t: The average of last year
      note: Another average hides the same thing.
    reply: The average can’t show who waits an hour.
  - kind: number
    ask: 'Waits: 3, 3, 4, 4, 4, 5, 5, 6, 6, 60. How many of ten waited longer than the average of 10?'
    right: 1
    reply: Only the 60. It makes up more than half of all minutes.
    slips:
    - t: 5
      note: Half are above the median, not above the mean.
    - t: 9
      note: That’s how many waited less.
  prompt: 'An AI sums up: “Support answers within 10 minutes on average. No action needed.”'
  reference_answer: One wait of 60 minutes lifts the average to 10. Nine of ten wait 6 or less, and one is angry.
  difficulty: 3
- key: what-it-doesnt-say-2
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - What would you decide with this number? What could go wrong?
  - An average can hide a few very bad cases, or many small ones.
  - 'Smaller case: “3 meals a day on average.” Two people: one has 6, the other none. Ask how many have fewer than
    2.'
  parts:
  - kind: choice
    ask: What do you ask for?
    right:
    - The median
    wrong:
    - t: The total number of plants
      note: That gives you the mean again.
    - t: The largest number of plants
      note: One collector says nothing about typical users.
    reply: “Typical” means the middle, and a mean can be far from it.
  - kind: number
    ask: 'Plants: 1, 2, 2, 3, 52. What’s the median?'
    right: 2
    reply: The third of five is 2.
    slips:
    - t: 12
      note: That’s the mean.
    - t: 3
      note: 'Count again: which one is the third of five?'
  prompt: 'An AI sums up: “The typical user has 12 plants, so show 12 on the first page.”'
  reference_answer: The mean is 60 ÷ 5 = 12, and four of five users have 3 or fewer. The median is 2.
  difficulty: 3
  case_of: what-it-doesnt-say
- key: what-it-doesnt-say-3
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  solved:
  - What would you decide with this number? What could go wrong?
  - An average can hide a few very bad cases, or many small ones.
  - 'Smaller case: “3 meals a day on average.” Two people: one has 6, the other none. Ask how many have fewer than
    2.'
  parts:
  - kind: choice
    ask: What do you ask for?
    right:
    - The mean
    wrong:
    - t: The cheapest repair of the last year
      note: That only tells you how lucky you can get.
    - t: The median of last year
      note: Another median doesn’t give you a total either.
    reply: For a total you need the mean.
  - kind: number
    ask: 'Repairs: 10, 10, 20, 20, 140. What’s the mean?'
    right: 40
    reply: 200 ÷ 5 = 40.
    slips:
    - t: 20
      note: That’s the median.
    - t: 200
      note: That’s the sum. Share it out over 5.
  prompt: 'An AI sums up: “The median repair costs \$20, so save \$200 for ten repairs.”'
  reference_answer: Ten repairs cost about 10 × 40 = $400. The median leaves out how dear the dear ones are.
  difficulty: 3
  case_of: what-it-doesnt-say
- key: sorted-or-not
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  code:
  - waits = [9, 2, 30, 4, 5]
  - ordered = waits
  - middle = len(ordered) // 2
  - 'print(ordered[middle])   # 30'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 7, 1, 3. The one in the middle of this line is 1. Sorted: 1, 3, 7, and the median is 3, at place
    1 if you count from 0.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Half of the waits should be at or below the median. Are they?
    reply: Line 2 never sorts the list.
  - kind: fix
    ask: Fix it.
    text: ordered = {{sorted(waits)}}
    tiles:
    - t: sum(waits)
      note: That’s one number, and it has no middle.
    - t: waits[::-1]
      note: That only turns the list around.
    reply: '2, 4, 5, 9, 30: the middle is 5.'
    typed:
    - ordered = sorted(waits, reverse=True)
    - ordered = sorted([9, 2, 30, 4, 5])
    slips:
    - t: ordered = max(waits)
      note: That’s the longest wait.
  - kind: choice
    ask: What did the code find?
    right:
    - Whatever stood in the middle
    wrong:
    - t: The longest of all the waits
      note: By accident, here. Put 30 at the end, and it finds another one.
    - t: The mean wait
      note: The mean is 10.
    reply: The median needs the order of size, not the order of arrival.
  prompt: 'Five waits: 9, 2, 30, 4 and 5 minutes. The code says that the median is 30.'
  reference_answer: Sort first. Of 2, 4, 5, 9, 30 the third one is 5.
  difficulty: 2
- key: sorted-or-not-2
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  code:
  - t = [1,1,2,2,3,3,4,5,8,20]
  - share = 0.9
  - place = round(share * len(t))
  - 'print(t[place])   # 20'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 7, 1, 3. The one in the middle of this line is 1. Sorted: 1, 3, 7, and the median is 3, at place
    1 if you count from 0.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: Python counts places from 0. Which place is the 9th?
    reply: Line 4 takes the 10th number.
  - kind: fix
    ask: Fix it.
    text: print(t[{{place - 1}}])
    tiles:
    - t: place + 1
      note: There’s nothing behind the last one.
    - t: '0'
      note: That’s the fastest one.
    reply: The 9th number has place 8.
    typed:
    - print(t[8])
    slips:
    - t: print(t[9])
      note: That’s the 10th.
  - kind: choice
    ask: Why does one place matter so much here?
    right:
    - The last value lies far out
    wrong:
    - t: A list of ten is too long
      note: The longer the list, the less one place matters.
    - t: Percentiles are always the largest values
      note: The 10th percentile is one of the smallest.
    reply: From 8 to 20 seconds, in one step.
  prompt: 'Ten load times, already sorted. The code should find the 90th percentile: the 9th of ten.'
  reference_answer: 9 of 10 loads take 8 seconds or less. Counting from 0, the 9th has place 8.
  difficulty: 2
  case_of: sorted-or-not
- key: sorted-or-not-3
  concept: percentiles
  kind: check
  dimension: application
  format: steps
  code:
  - waits = [2, 4, 5, 9, 500]
  - middle = len(waits) // 2
  - 'print(sorted(waits)[middle])   # 5'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 7, 1, 3. The one in the middle of this line is 1. Sorted: 1, 3, 7, and the median is 3, at place
    1 if you count from 0.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - 5 is in the middle either way
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 500 was left out of the list
      note: It’s in there, as the last one.
    reply: That’s what makes the median calm.
  prompt: 'Somebody’s wait was 500 minutes instead of 30, by mistake. A tester says: “The median didn’t change.
    It must be broken!”'
  reference_answer: The median only looks at places. The largest value can be 30 or 500, the third one is still
    5.
  difficulty: 2
  case_of: sorted-or-not
- key: percentile-recall-1
  concept: percentiles
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: “Half” belongs to the {{median}}. A few very dear flats pull the {{mean}} up, so {{more}} than half can
    cost less than $2,000.
  decoys:
  - total
  - never
  - fewer
  prompt: “The average flat here costs $2,000, so half of them cost less.” Finish your answer.
  reference_answer: Half are below the median. A few very dear flats pull the mean up.
  difficulty: 1
- key: percentile-recall-2
  concept: percentiles
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: minutes
  prompt: 'Seven waits: 1, 2, 2, 3, 8, 9 and 90 minutes. What’s the median?'
  reference_answer: The 4th of seven.
  difficulty: 1
- key: percentile-apply-1
  concept: percentiles
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 7
  tolerance: 0
  unit: seconds
  prompt: 20 page loads, sorted. 18 take 4 seconds or less, one takes 7, one takes 30. What’s the 95th percentile,
    in seconds?
  reference_answer: 95% of 20 is 19. The 19th load takes 7 seconds.
  difficulty: 2
- key: percentile-apply-2
  concept: percentiles
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 16
  tolerance: 0
  unit: ''
  prompt: Five numbers have a median of 6 and a mean of 6. The largest one grows by 50. What’s the new mean?
  reference_answer: 'The sum grows by 50, shared out over 5: 10 more. The median stays 6.'
  difficulty: 2
- key: percentile-distinguish-1
  concept: percentiles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Changes:
    - The mean
    - The total
    Stays:
    - The median
    - What 4 of 5 earn at most
  replies:
  - piece: The median
    note: 'Sorted: 10, 10, 10, 10, 110. The third one is 10.'
  - piece: What 4 of 5 earn at most
    note: Four of five still earn $10.
  prompt: Five people earn \$10 an hour each. One of them gets a raise to \$110. What happens?
  reference_answer: The mean goes from 10 to 30. The middle person still earns $10.
  difficulty: 3
- key: percentile-transfer-1
  concept: percentiles
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The time that 90% of past calls stayed under
    correct: true
  - text: The average time of past calls
    note: Many calls take longer than the average.
  - text: 90% of the average time
    note: That’s even shorter than the average.
  prompt: An ambulance service must promise a time that it keeps for 9 of 10 calls. Which number does it need?
  reference_answer: A promise for 9 of 10 is the 90th percentile.
  difficulty: 3
- key: percentile-connect-1
  concept: percentiles
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - data = [8, 1, 9, 3, 4]
  - ordered = sorted(data)
  - middle = len(data) / 2
  - print(ordered[int(middle) + 1])
  wrong: 3
  fix: print(ordered[int(middle)])
  decoys:
  - print(data[int(middle)])
  - print(sum(ordered) / 5)
  replies:
  - piece: print(data[int(middle)])
    note: That list isn’t sorted.
  prompt: 'The code should print the median of five numbers: 4. Fix the wrong line.'
  reference_answer: 'Sorted: 1, 3, 4, 8, 9. The third has place 2.'
  difficulty: 3
---

## What the average hides {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: percentiles -->
<!-- short -->

Sprout answers letters from worried plant owners.

<!-- figure: 1 -->

### Pull one wait
<!-- figure: 2 -->

### Minutes or people?
<!-- figure: 3 -->

<!-- task: ten-waits -->

<!-- task: which-number-fits -->

## Ask for the missing number {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: percentiles -->
<!-- short -->

### Two teams
<!-- figure: 4 -->

<!-- task: what-it-doesnt-say -->

<!-- task: sorted-or-not -->

### Tell a friend
The mean is for totals. The median is for the one in the middle. A high percentile shows how bad it gets. If a summary gives you one of them, ask for the one it left out.

Next puzzle: your average wait is fine, and your inbox is full of **angry** letters. Both are true. Find out why.

## Places in a line {#full-1}
<!-- locator: Full text -->

Line up all waits from short to long. The **median** is the one in the middle: half are at or below it. With an even number of waits, take the number halfway between the two middle ones.

A **percentile** works the same way with another share. 90% of the waits are at or below the 90th percentile. In a sorted list of ten, that’s the 9th. Computer programs use slightly different rules for the place, and with many values they nearly agree.

One very long wait pulls the mean up, because its minutes are shared out over everybody. The median only counts people, and it’s one person, however long they wait.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The median ignores how large the large values are. That’s good if they’re typing errors, and bad if they’re people who wait for 90 minutes. It also can’t give you a total: a hundred repairs cost a hundred times the **mean**.

A very high percentile needs many values. In a list of ten, the 99th percentile is just the longest one, and next week it will be another.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Service level objectives](https://sre.google/sre-book/service-level-objectives/) in Google’s free book on running large services, on why they watch percentiles instead of averages.
