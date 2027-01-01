---
slug: what-95-percent-promises
title: What “95% confident” promises
objectives:
- Say what the 95% is about
- Choose between surer and shorter
concepts:
- confidence-level
exercises:
- key: how-many-miss
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 95% is a promise about many ranges, not about one.
  - Take the share that misses, of all ranges.
  - 'Smaller case: 20 ranges at 90%. About 2 miss, and nobody knows which 2.'
  parts:
  - kind: number
    ask: About how many of them miss the truth?
    right: 20
    reply: 5% of 400 is 20.
    slips:
    - t: 380
      note: Those catch it.
    - t: 5
      note: That’s the share in %. Take it of 400.
  - kind: choice
    ask: Can you tell which ones?
    right:
    - No, they look like the others
    wrong:
    - t: Yes, the longest ones
      note: A long range catches the truth more easily.
    - t: Yes, those with the strangest results
      note: Some strange results are true. And a miss can look quite ordinary.
    reply: A range doesn’t say whether it missed.
  - kind: choice
    ask: At last it turns out that 22 of them missed. What do you think?
    right:
    - That’s what was promised
    wrong:
    - t: Somebody made mistakes
      note: Some misses are part of the deal.
    - t: The ranges should be shorter
      note: Then even more would miss.
    reply: 'Promised: about 20.'
  prompt: An institute publishes 400 ranges in a year, each made so that 95% of such ranges catch the truth.
  reference_answer: About 20 of 400 miss. Nobody can see which.
  difficulty: 2
- key: how-many-miss-2
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 95% is a promise about many ranges, not about one.
  - Take the share that misses, of all ranges.
  - 'Smaller case: 20 ranges at 90%. About 2 miss, and nobody knows which 2.'
  parts:
  - kind: number
    ask: About how many of them miss the truth?
    right: 20
    reply: 10% of 200 is 20.
    slips:
    - t: 180
      note: Those catch it.
    - t: 10
      note: That’s the share in %. Take it of 200.
  - kind: choice
    ask: Can you tell which ones?
    right:
    - No, they look like the others
    wrong:
    - t: Yes, the longest ones
      note: A long range catches the truth more easily.
    - t: Yes, those with the strangest results
      note: Some strange results are true. And a miss can look quite ordinary.
    reply: A range doesn’t say whether it missed.
  - kind: choice
    ask: At last it turns out that 18 of them missed. What do you think?
    right:
    - That’s what was promised
    wrong:
    - t: Somebody made mistakes
      note: Some misses are part of the deal.
    - t: The ranges should be shorter
      note: Then even more would miss.
    reply: 'Promised: about 20.'
  prompt: A lab publishes 200 ranges in a year, each made so that 90% of such ranges catch the truth.
  reference_answer: About 20 of 200 miss. Nobody can see which.
  difficulty: 2
  case_of: how-many-miss
- key: how-many-miss-3
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 95% is a promise about many ranges, not about one.
  - Take the share that misses, of all ranges.
  - 'Smaller case: 20 ranges at 90%. About 2 miss, and nobody knows which 2.'
  parts:
  - kind: number
    ask: About how many of them miss the truth?
    right: 5
    reply: 5% of 100 is 5.
    slips:
    - t: 95
      note: Those catch it.
  - kind: choice
    ask: Can you tell which ones?
    right:
    - No, they look like the others
    wrong:
    - t: Yes, the longest ones
      note: A long range catches the truth more easily.
    - t: Yes, those with the strangest results
      note: Some strange results are true. And a miss can look quite ordinary.
    reply: A range doesn’t say whether it missed.
  - kind: choice
    ask: At last it turns out that 30 of them missed. What do you think?
    right:
    - Something’s wrong with the method
    wrong:
    - t: That’s what was promised
      note: About 5 were promised.
    - t: The ranges should be shorter
      note: Then even more would miss.
    reply: 'Promised: about 5.'
  prompt: A newspaper prints 100 ranges in a year, each made so that 95% of such ranges catch the truth.
  reference_answer: About 5 of 100 miss. Nobody can see which.
  difficulty: 2
  case_of: how-many-miss
- key: what-95-promises
  concept: confidence-level
  kind: check
  dimension: application
  format: sort
  groups:
    That’s what 95% means:
    - 95 of 100 such ranges catch the true average
    A misreading:
    - 95% of callers wait 12 to 18 minutes
    - 95% of new samples average 12 to 18
  replies:
  - piece: 95% of callers wait 12 to 18 minutes
    note: It’s about the average, not about callers.
  - piece: 95% of new samples average 12 to 18
    note: Your sample may itself be off. Then new samples land elsewhere more often.
  prompt: 'A 95% range for the average wait: 12 to 18 minutes. What does the 95% mean?'
  reference_answer: '95% describes the recipe: used again and again, it catches the truth 95% of the time. It’s
    not about people, and not about the next sample.'
  difficulty: 2
- key: what-95-promises-2
  concept: confidence-level
  kind: check
  dimension: application
  format: sort
  groups:
    That’s what 95% means:
    - The recipe misses about 1 time in 20
    A misreading:
    - 95% of people are between 41 and 53
    - A new survey lands in there 95% of the time
  replies:
  - piece: A new survey lands in there 95% of the time
    note: Both surveys wobble. It happens less often.
  prompt: 'A 95% range for the share of yes: 41% to 53%.'
  reference_answer: '95% describes the recipe: used again and again, it catches the truth 95% of the time. It’s
    not about people, and not about the next sample.'
  difficulty: 2
  case_of: what-95-promises
- key: what-95-promises-3
  concept: confidence-level
  kind: check
  dimension: application
  format: sort
  groups:
    That’s what 95% means:
    - Ranges made this way catch the truth 95% of the time
    A misreading:
    - 95% of plants grow 2 to 6 cm
    - The work was done 95% right
  replies:
  - piece: The work was done 95% right
    note: It’s only about luck. Mistakes aren’t in it at all.
  prompt: 'A 95% range for the average growth: 2 to 6 cm.'
  reference_answer: '95% describes the recipe: used again and again, it catches the truth 95% of the time. It’s
    not about people, and not about the next sample.'
  difficulty: 2
  case_of: what-95-promises
- key: surer-or-shorter
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - What does it cost you if the range misses?
  - Surer means longer. Pay for it where a miss is expensive.
  - 'Smaller case: step 1. 95%: 2 to each side. 99%: 2.6. Surer, and less exact.'
  parts:
  - kind: number
    ask: How far does the 95% range go to each side?
    right: 40
    reply: 2 × 20 = 40.
    slips:
    - t: 20
      note: 2 steps.
  - kind: number
    ask: And the 99% range?
    right: 52
    reply: 2.6 × 20 = 52.
    slips:
    - t: 40
      note: That’s for 95%.
    - t: 19.8
      note: 2.6 steps.
  - kind: choice
    ask: Which one do you take?
    right:
    - 99%, a miss costs too much
    wrong:
    - t: 95%, it’s shorter
      note: And misses 5 times as often.
    - t: The shorter one, and call it 99%
      note: That’s a false promise.
    reply: A longer range, but it hardly ever misses.
  prompt: How much weight does a climbing rope hold, in kg? Lives depend on it. The average is 900, and such averages
    stray by 20. For 95% you go 2 of these steps to each side, for 99% you go 2.6.
  reference_answer: '95%: 40 to each side. 99%: 52 to each side.'
  difficulty: 3
- key: surer-or-shorter-2
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - What does it cost you if the range misses?
  - Surer means longer. Pay for it where a miss is expensive.
  - 'Smaller case: step 1. 95%: 2 to each side. 99%: 2.6. Surer, and less exact.'
  parts:
  - kind: number
    ask: How far does the 95% range go to each side?
    right: 10
    reply: 2 × 5 = 10.
    slips:
    - t: 5
      note: 2 steps.
  - kind: number
    ask: And the 99% range?
    right: 13
    reply: 2.6 × 5 = 13.
    slips:
    - t: 10
      note: That’s for 95%.
    - t: 4.95
      note: 2.6 steps.
  - kind: choice
    ask: Which one do you take?
    right:
    - 95%, a miss costs little
    wrong:
    - t: 99%, since surer is always better
      note: It’s longer, and you may never decide anything.
    - t: 100%, then nothing can go wrong
      note: That range would hold every number there is.
    reply: If it missed, you change the button back.
  prompt: How many more clicks does a green button get per day? You can change it back at any time. The average
    is 50, and such averages stray by 5. For 95% you go 2 of these steps to each side, for 99% you go 2.6.
  reference_answer: '95%: 10 to each side. 99%: 13 to each side.'
  difficulty: 3
  case_of: surer-or-shorter
- key: surer-or-shorter-3
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - What does it cost you if the range misses?
  - Surer means longer. Pay for it where a miss is expensive.
  - 'Smaller case: step 1. 95%: 2 to each side. 99%: 2.6. Surer, and less exact.'
  parts:
  - kind: number
    ask: How far does the 95% range go to each side?
    right: 4
    reply: 2 × 2 = 4.
    slips:
    - t: 2
      note: 2 steps.
  - kind: number
    ask: And the 99% range?
    right: 5.2
    reply: 2.6 × 2 = 5.2.
    slips:
    - t: 4
      note: That’s for 95%.
    - t: 1.98
      note: 2.6 steps.
  - kind: choice
    ask: Which one do you take?
    right:
    - 99%, a miss costs too much
    wrong:
    - t: 95%, like everybody does
      note: A habit isn’t a reason.
    - t: Neither, only the 30 counts
      note: Without a range, nobody knows how far off 30 is.
    reply: For poison, you want to be very sure.
  prompt: How many mg of a new drug stay in the blood? Too much is poison. The average is 30, and such averages
    stray by 2. For 95% you go 2 of these steps to each side, for 99% you go 2.6.
  reference_answer: '95%: 4 to each side. 99%: 5.2 to each side.'
  difficulty: 3
  case_of: surer-or-shorter
- key: the-odd-one-out
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  code:
  - team 17    4.1 to 5.3
  - team 18    4.4 to 5.6
  - team 19    5.9 to 7.1
  - team 20    4.0 to 5.2
  solved:
  - Each range was made to miss 1 time in 20.
  - With many ranges, a miss somewhere is normal. Don’t pick out the odd one.
  - 'Smaller case: 40 honest ranges. About 2 miss, without any mistake.'
  parts:
  - kind: line
    ask: Tap the one that doesn’t fit the others.
    right: 3
    miss: Which range doesn’t touch the others?
    reply: Team 19 starts where the others have ended.
    isLog: true
  - kind: number
    ask: 20 teams, 95% each. How many misses do you expect on average?
    right: 1
    reply: 5% of 20 is 1.
    slips:
    - t: 19
      note: Those catch it.
    - t: 5
      note: 5%, of 20.
  - kind: choice
    ask: What do you make of it?
    right:
    - One miss in 20 is normal
    wrong:
    - t: Team 19 worked badly
      note: Perhaps. But even perfect work misses 1 time in 20.
    - t: Team 19 found something new
      note: It measured the same thing as the others.
    reply: Ask team 19 to measure again, and don’t be surprised if it then fits.
  prompt: '20 teams measured the same thing. The last four ranges:'
  reference_answer: 1 of 20 is what the recipe promises. No blame, no headline.
  difficulty: 3
- key: the-odd-one-out-2
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  code:
  - red       −2 to 3
  - blue      −3 to 2
  - purple     1 to 6
  - orange    −1 to 4
  solved:
  - Each range was made to miss 1 time in 20.
  - With many ranges, a miss somewhere is normal. Don’t pick out the odd one.
  - 'Smaller case: 40 honest ranges. About 2 miss, without any mistake.'
  parts:
  - kind: line
    ask: Tap the one that doesn’t fit the others.
    right: 3
    miss: Which range leaves out zero?
    reply: Purple starts at 1.
    isLog: true
  - kind: number
    ask: 40 teams, 95% each. How many misses do you expect on average?
    right: 2
    reply: 5% of 40 is 2.
    slips:
    - t: 38
      note: Those catch it.
    - t: 5
      note: 5%, of 40.
  - kind: choice
    ask: What do you make of it?
    right:
    - Could be one of the misses
    wrong:
    - t: Purple is the best color
      note: With 40 colors, about 2 leave out zero by luck.
    - t: The other ones were measured badly
      note: They contain zero, and zero is the truth.
    reply: Test purple again, alone.
  prompt: 'A shop tested 40 button colors against gray. In truth, color doesn’t matter. The ranges for the gain,
    in points:'
  reference_answer: Whoever tests 40 colors finds about 2 “winners” by luck.
  difficulty: 3
  case_of: the-odd-one-out
- key: the-odd-one-out-3
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  code:
  - school 7    −8 to −1
  - school 8     1 to 8
  - school 9     0 to 7
  - school 10    2 to 9
  solved:
  - Each range was made to miss 1 time in 20.
  - With many ranges, a miss somewhere is normal. Don’t pick out the odd one.
  - 'Smaller case: 40 honest ranges. About 2 miss, without any mistake.'
  parts:
  - kind: line
    ask: Tap the one that doesn’t fit the others.
    right: 1
    miss: Which range lies apart from the others?
    reply: School 7 is below zero.
    isLog: true
  - kind: number
    ask: 60 teams, 95% each. How many misses do you expect on average?
    right: 3
    reply: 5% of 60 is 3.
    slips:
    - t: 57
      note: Those catch it.
    - t: 5
      note: 5%, of 60.
  - kind: choice
    ask: What do you make of it?
    right:
    - With 60 schools, some miss
    wrong:
    - t: The app does harm at school 7
      note: One range in 60 is no evidence for that.
    - t: Leave school 7 out of the report
      note: Then you’d hide the misses. Show all 60.
    reply: About 3 of 60 miss by luck.
  prompt: '60 schools measured the same learning app. The gain in points:'
  reference_answer: Show all 60, and look at them together.
  difficulty: 3
  case_of: the-odd-one-out
- key: level-recall-1
  concept: confidence-level
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: No, it’s about the {{recipe}}. Used 100 times, it {{catches}} the truth about {{95}} times.
  decoys:
  - customer
  - misses
  - '100'
  prompt: '“95% confident means: 95% of our customers are in this range.” Finish your answer.'
  reference_answer: It’s about the recipe and about the average.
  difficulty: 1
- key: level-recall-2
  concept: confidence-level
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 3
  tolerance: 0
  unit: ''
  prompt: You make 300 ranges at 99%. About how many miss the truth?
  reference_answer: 1% of 300.
  difficulty: 1
- key: level-apply-1
  concept: confidence-level
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 13
  tolerance: 0
  unit: ''
  prompt: A 95% range goes 10 to each side. About how far does the 99% range go, with 2.6 steps in place of 2?
  reference_answer: One step is 5, and 2.6 × 5 = 13.
  difficulty: 2
- key: level-apply-2
  concept: confidence-level
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 90.3
  tolerance: 0
  unit: '%'
  prompt: Two ranges, 95% each, made separately. What’s the chance that both catch the truth, in %? Round to one
    decimal.
  reference_answer: 0.95 × 0.95 = 0.9025.
  difficulty: 2
- key: level-distinguish-1
  concept: confidence-level
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Shorter:
    - Four times as many people
    Longer:
    - Going to 99%
    - People who differ more
    No change:
    - A larger country
  replies:
  - piece: A larger country
    note: What counts is how many you ask.
  prompt: What makes a 95% range shorter, what longer, and what changes nothing?
  reference_answer: 'More people: shorter. Surer: longer.'
  difficulty: 3
- key: level-transfer-1
  concept: confidence-level
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, 1 dry day in 10 is what it says
    correct: true
  - text: Yes, it was wrong on the dry day
    note: 90% leaves room for a dry day.
  - text: You can never check such an app
    note: You can, over many days.
  prompt: A weather app says “90% chance of rain” on ten days. On one of them, it stays dry. Was the app wrong?
  reference_answer: A promise about many days can only be judged over many days.
  difficulty: 3
- key: level-connect-1
  concept: confidence-level
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - r = [[3,6], [4,7], [6,9]]
  - m = [a > 5 and b < 5 for a, b in r]
  - print(sum(m))
  wrong: 1
  fix: m = [a > 5 or b < 5 for a, b in r]
  decoys:
  - m = [a < 5 < b for a, b in r]
  - m = [a > 0 for a, b in r]
  replies:
  - piece: m = [a < 5 < b for a, b in r]
    note: That counts the ones that catch it.
  prompt: 'Each range is [low, high], and the truth is 5. The code should print how many ranges miss it: 1. Fix
    the wrong line.'
  reference_answer: A miss lies fully above or fully below the truth.
  difficulty: 3
---

## One hundred teams {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: confidence-level -->
<!-- short -->

Everybody asks the same question. Everybody works carefully.

<!-- figure: 1 -->

### Watch for thick lines
<!-- figure: 2 -->

### And yours?
<!-- figure: 3 -->

<!-- task: how-many-miss -->

<!-- task: what-95-promises -->

## Surer costs something {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: confidence-level -->
<!-- short -->

<!-- task: surer-or-shorter -->

<!-- task: the-odd-one-out -->

### Tell a friend
95% is how good the **recipe** is, not how good this one range is. Surer means longer. And if you make many ranges, some will miss, without anybody’s fault.

Next puzzle: your friend says they can taste the difference between tap water and bottled water. 8 of 10 right. **Believe it**?

## A promise about the recipe {#full-1}
<!-- locator: Full text -->

100 teams ask the same question, each with its own people. Each team gets its own average and its own range. Most ranges catch the truth, and about 5 miss. Nobody made a mistake. Those teams just met unusual people.

That’s what “95% confident” means. It’s how often **the recipe** works. For a finished range, the truth is inside or it isn’t, and you can’t see which.

With more people, the ranges get shorter, but still 5 in 100 miss. If you want fewer misses, you need longer ranges: for 99% go 2.6 steps to each side. So think about what a miss would cost you. A rope for climbers deserves 99%. For a button that you can change back, 95% is fine.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The promise is only about luck. Asking the wrong people, a broken clock, or a misleading question isn’t in it. So in real life, more than 5 in 100 miss.

It also breaks when somebody makes many ranges and shows you only the most exciting one. Then you’re looking at the misses. Ask how many there were.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Confidence intervals, introduction](https://openstax.org/books/introductory-statistics-2e/pages/8-introduction) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Seeing Theory: Frequentist Inference](https://seeing-theory.brown.edu/frequentist-inference/) from Brown University. Watch ranges hit and miss.
