---
slug: many-tests-at-once
title: Testing many things at once
objectives:
- Say how many lucky winners to expect
- Make up for many tests
concepts:
- many-tests
exercises:
- key: somebody-always-wins
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each test is a chance for luck.
  - Multiply for the average. For “at least one”, start from “none at all”.
  - 'Smaller case: 2 tests with 10% each. None: 0.9 × 0.9 = 81%. At least one: 19%.'
  parts:
  - kind: number
    ask: How many false alarms do you expect on average?
    right: 1
    reply: 5% of 20 is 1.
    slips:
    - t: 5
      note: That’s the percentage. Take it of 20.
    - t: 20
      note: That’s all tests.
  - kind: number
    ask: What’s the chance of at least one false alarm, in %?
    right: 64
    reply: 100 − 36 = 64.
    slips:
    - t: 5
      note: That’s for a single test.
    - t: 36
      note: That’s the chance of none.
  - kind: choice
    ask: One of them “wins”. What do you think?
    right:
    - That was to be expected
    wrong:
    - t: It works, the test rang
      note: With 20 tests, one rings by luck quite easily.
    - t: The test is broken
      note: It does exactly what was agreed.
    reply: Many tests, many chances for luck.
  prompt: 20 colors for a button. Not one of them has any effect. Each test gives a false alarm in 5% of cases.
    The chance that all 20 stay silent is 36%.
  reference_answer: 1 false alarms on average, and at least one in 64% of cases.
  difficulty: 2
- key: somebody-always-wins-2
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each test is a chance for luck.
  - Multiply for the average. For “at least one”, start from “none at all”.
  - 'Smaller case: 2 tests with 10% each. None: 0.9 × 0.9 = 81%. At least one: 19%.'
  parts:
  - kind: number
    ask: How many false alarms do you expect on average?
    right: 0.7
    reply: 5% of 14 is 0.7.
    slips:
    - t: 5
      note: That’s the percentage. Take it of 14.
    - t: 14
      note: That’s all tests.
  - kind: number
    ask: What’s the chance of at least one false alarm, in %?
    right: 51
    reply: 100 − 49 = 51.
    slips:
    - t: 5
      note: That’s for a single test.
    - t: 49
      note: That’s the chance of none.
  - kind: choice
    ask: One of them “wins”. What do you think?
    right:
    - That was to be expected
    wrong:
    - t: It works, the test rang
      note: With 14 tests, one rings by luck quite easily.
    - t: The test is broken
      note: It does exactly what was agreed.
    reply: Many tests, many chances for luck.
  prompt: 14 teas against colds. Not one of them has any effect. Each test gives a false alarm in 5% of cases. The
    chance that all 14 stay silent is 49%.
  reference_answer: 0.7 false alarms on average, and at least one in 51% of cases.
  difficulty: 2
  case_of: somebody-always-wins
- key: somebody-always-wins-3
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Each test is a chance for luck.
  - Multiply for the average. For “at least one”, start from “none at all”.
  - 'Smaller case: 2 tests with 10% each. None: 0.9 × 0.9 = 81%. At least one: 19%.'
  parts:
  - kind: number
    ask: How many false alarms do you expect on average?
    right: 3
    reply: 5% of 60 is 3.
    slips:
    - t: 5
      note: That’s the percentage. Take it of 60.
    - t: 60
      note: That’s all tests.
  - kind: number
    ask: What’s the chance of at least one false alarm, in %?
    right: 95
    reply: 100 − 5 = 95.
    slips:
    - t: 5
      note: That’s the chance of none.
  - kind: choice
    ask: One of them “wins”. What do you think?
    right:
    - That was to be expected
    wrong:
    - t: It works, the test rang
      note: With 60 tests, one rings by luck quite easily.
    - t: The test is broken
      note: It does exactly what was agreed.
    reply: Many tests, many chances for luck.
  prompt: 60 lucky charms before an exam. Not one of them has any effect. Each test gives a false alarm in 5% of
    cases. The chance that all 60 stay silent is 5%.
  reference_answer: 3 false alarms on average, and at least one in 95% of cases.
  difficulty: 2
  case_of: somebody-always-wins
- key: one-more-chance
  concept: many-tests
  kind: check
  dimension: application
  format: sort
  groups:
    One more chance for luck:
    - Looking at women and men separately
    - Measuring clicks, sales and time
    No extra chance:
    - Twice as many visitors for the same question
  replies:
  - piece: Twice as many visitors for the same question
    note: Same question, sharper answer.
  prompt: You test a new page. What gives luck one more chance to fool you?
  reference_answer: Every extra question that you’d have cheered about counts, even if you only tell people about
    the winner.
  difficulty: 2
- key: one-more-chance-2
  concept: many-tests
  kind: check
  dimension: application
  format: sort
  groups:
    One more chance for luck:
    - Trying out 10 headlines
    - Leaving out Sundays and testing again
    No extra chance:
    - Checking the sums a second time
  replies:
  - piece: Leaving out Sundays and testing again
    note: You’d have cheered about that one, too.
  prompt: You test a new page. What gives luck one more chance to fool you?
  reference_answer: Every extra question that you’d have cheered about counts, even if you only tell people about
    the winner.
  difficulty: 2
  case_of: one-more-chance
- key: one-more-chance-3
  concept: many-tests
  kind: check
  dimension: application
  format: sort
  groups:
    One more chance for luck:
    - Testing each of 50 states
    - Trying a second formula if the first says no
    No extra chance:
    - Deciding on one state before looking
  replies:
  - piece: Trying a second formula if the first says no
    note: You keep asking until somebody says yes.
  prompt: You test a new page. What gives luck one more chance to fool you?
  reference_answer: Every extra question that you’d have cheered about counts, even if you only tell people about
    the winner.
  difficulty: 2
  case_of: one-more-chance
- key: share-the-five-percent
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - headline A   p = 3%
  - headline B   p = 0.4%
  - headline C   p = 40%
  - headline D   p = 2%
  - headline E   p = 71%
  solved:
  - More tests, so each one has to be stricter.
  - Share the 5% out among all tests. Then compare each p-value with its share.
  - 'Smaller case: 2 tests: 2.5% each. p = 4% doesn’t count, p = 1% does.'
  parts:
  - kind: number
    ask: From which p-value on does a single test count, in %?
    right: 1
    reply: 5 ÷ 5 = 1.
    slips:
    - t: 5
      note: That’s for all 5 together.
    - t: 25
      note: Divide, don’t multiply.
  - kind: line
    ask: Tap the one that still counts.
    right: 2
    miss: Which one is below 1%?
    reply: 0.4% is below 1%.
    isLog: true
  - kind: choice
    ask: And the others below 5%?
    right:
    - Perhaps worth a new test of their own
    wrong:
    - t: They count as well, 5% is the usual limit
      note: With 5 tests, 3% isn’t rare enough.
    - t: They’re proven not to work
      note: They’re just not proven to work.
    reply: A new test, with this one question.
  prompt: 'Five new headlines against the old one. You agreed on 5% for everything together. A simple way: divide
    the 5% by the number of tests.'
  reference_answer: 5% ÷ 5 = 1%. Only a p-value below that counts.
  difficulty: 3
- key: share-the-five-percent-2
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - Grow-It     p = 6%
  - Leafy       p = 1%
  - GreenMax    p = 0.2%
  - Sunny       p = 4%
  solved:
  - More tests, so each one has to be stricter.
  - Share the 5% out among all tests. Then compare each p-value with its share.
  - 'Smaller case: 2 tests: 2.5% each. p = 4% doesn’t count, p = 1% does.'
  parts:
  - kind: number
    ask: From which p-value on does a single test count, in %?
    right: 0.5
    reply: 5 ÷ 10 = 0.5.
    slips:
    - t: 5
      note: That’s for all 10 together.
    - t: 50
      note: Divide, don’t multiply.
  - kind: line
    ask: Tap the one that still counts.
    right: 3
    miss: Which one is below 0.5%?
    reply: 0.2% is below 0.5%.
    isLog: true
  - kind: choice
    ask: And the others below 5%?
    right:
    - Perhaps worth a new test of their own
    wrong:
    - t: Throw them away, they clearly don’t work
      note: They may work. This just isn’t enough.
    - t: Add them together
      note: Three maybes don’t make a yes.
    reply: A new test, with these only.
  prompt: 'Ten fertilizers, four of them below 10%. You agreed on 5% for everything together. A simple way: divide
    the 5% by the number of tests.'
  reference_answer: 5% ÷ 10 = 0.5%. Only a p-value below that counts.
  difficulty: 3
  case_of: share-the-five-percent
- key: share-the-five-percent-3
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - Lakeside    p = 3%
  - Oakfield    p = 1%
  - Hillview    p = 0.9%
  - Redbridge   p = 0.1%
  solved:
  - More tests, so each one has to be stricter.
  - Share the 5% out among all tests. Then compare each p-value with its share.
  - 'Smaller case: 2 tests: 2.5% each. p = 4% doesn’t count, p = 1% does.'
  parts:
  - kind: number
    ask: From which p-value on does a single test count, in %?
    right: 0.2
    reply: 5 ÷ 25 = 0.2.
    slips:
    - t: 5
      note: That’s for all 25 together.
    - t: 125
      note: Divide, don’t multiply.
  - kind: line
    ask: Tap the one that still counts.
    right: 4
    miss: Which one is below 0.2%?
    reply: 0.1% is below 0.2%.
    isLog: true
  - kind: choice
    ask: And the others below 5%?
    right:
    - Luck can do that in 25 towns
    wrong:
    - t: They count, 1% is very small
      note: In 25 towns, 1% comes up quite easily.
    - t: They’re mistakes
      note: No. They’re what luck does.
    reply: About one town below 4% is normal for luck alone.
  prompt: 'Twenty-five towns, the best four of them. You agreed on 5% for everything together. A simple way: divide
    the 5% by the number of tests.'
  reference_answer: 5% ÷ 25 = 0.2%. Only a p-value below that counts.
  difficulty: 3
  case_of: share-the-five-percent
- key: caught-fishing
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - tested on 2,000 people
  - no clear effect on all of them
  - but left-handed women over 60
  - had fewer colds, p = 3%
  solved:
  - How many questions were asked before this one came up?
  - Very special groups are often what’s left after many tries.
  - 'Smaller case: throw a handful of darts, then draw a circle around the closest two.'
  parts:
  - kind: line
    ask: Tap the line that should make you suspicious.
    right: 3
    miss: Which line names an oddly special group?
    reply: Why left-handed? Probably because that’s where luck struck.
    isLog: true
  - kind: number
    ask: 'Hand, sex and 5 age groups: 2 × 2 × 5. How many small groups can you look at?'
    right: 20
    reply: 2 × 2 × 5 = 20. One below 5% is what luck does.
    slips:
    - t: 9
      note: Multiply, don’t add.
    - t: 1
      note: That’s the one they show you.
  - kind: choice
    ask: What do you ask for?
    right:
    - A new test, only with this group
    wrong:
    - t: The names of the women
      note: That doesn’t make it less lucky.
    - t: The same numbers, sorted differently
      note: Same people, same luck.
    reply: If it’s real, it’ll come up again.
  prompt: A report on a vitamin.
  reference_answer: 20 groups, one hit. That’s luck’s average. Test this one group afresh.
  difficulty: 3
- key: caught-fishing-2
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - '5 years in a row: beat the market'
  - “that can’t be luck!”
  - found among 320 pickers
  - the others aren’t mentioned
  solved:
  - How many questions were asked before this one came up?
  - Very special groups are often what’s left after many tries.
  - 'Smaller case: throw a handful of darts, then draw a circle around the closest two.'
  parts:
  - kind: line
    ask: Tap the line that should make you suspicious.
    right: 3
    miss: Which line says how many tries there were?
    reply: 320 pickers, and you hear about one.
    isLog: true
  - kind: number
    ask: Suppose each year half of them beat the market by pure luck. How many of 320 do it 5 years in a row?
    right: 10
    reply: 320, 160, 80, 40, 20, 10.
    slips:
    - t: 1
      note: Halve 320 five times.
    - t: 64
      note: Halve it, don’t divide by 5.
  - kind: choice
    ask: What do you ask for?
    right:
    - How the other 319 did
    wrong:
    - t: How the picker feels about it
      note: Lucky people feel clever.
    - t: A photo of the office
      note: That says nothing.
    reply: Then you’ll see whether this one is special.
  prompt: A friend recommends a stock picker.
  reference_answer: About 10 of 320 do that by luck. You’re looking at one of them.
  difficulty: 3
  case_of: caught-fishing
- key: caught-fishing-3
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - compared 200 things with sales
  - moon, wind, shoe sizes, …
  - “sales rise after windy Tuesdays!”
  - p = 2%
  solved:
  - How many questions were asked before this one came up?
  - Very special groups are often what’s left after many tries.
  - 'Smaller case: throw a handful of darts, then draw a circle around the closest two.'
  parts:
  - kind: line
    ask: Tap the line that should make you suspicious.
    right: 1
    miss: Which line says how many tries there were?
    reply: 200 tries.
    isLog: true
  - kind: number
    ask: In how many of 200 useless things do you expect p = 2% or less?
    right: 4
    reply: 2% of 200 is 4.
    slips:
    - t: 2
      note: 2% of 200.
    - t: 200
      note: That’s all of them.
  - kind: choice
    ask: What do you ask for?
    right:
    - New sales, and only windy Tuesdays
    wrong:
    - t: More things to compare with sales
      note: More tries, more lucky hits.
    - t: The same sales once more
      note: They’ll say the same once more.
    reply: One question, new data.
  prompt: An AI looked through your sales.
  reference_answer: Luck alone hands out about 4 such finds. Check this one on new sales.
  difficulty: 3
  case_of: caught-fishing
- key: many-recall-1
  concept: many-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: With {{20}} tests at 5%, about {{one}} rings by luck. Test this ad {{again}}, on its own.
  decoys:
  - none
  - '5'
  - never
  prompt: “One of our 20 ads beat luck, p = 4%!” Finish your answer.
  reference_answer: 20 tests, one false alarm on average.
  difficulty: 1
- key: many-recall-2
  concept: many-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 15
  tolerance: 0
  unit: ''
  prompt: You run 300 tests on things that do nothing, with 5% false alarms. How many “finds” do you expect?
  reference_answer: 5% of 300.
  difficulty: 1
- key: many-apply-1
  concept: many-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0.625
  tolerance: 0
  unit: '%'
  prompt: You want at most 5% false alarms for 8 tests together. Below which p-value, in %, does one test count?
    Round to three decimals.
  reference_answer: 5 ÷ 8.
  difficulty: 2
- key: many-apply-2
  concept: many-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 27.1
  tolerance: 0
  unit: '%'
  prompt: Three separate tests, 10% false alarms each. What’s the chance of at least one, in %?
  reference_answer: 1 − 0.9 × 0.9 × 0.9 = 0.271.
  difficulty: 2
- key: many-distinguish-1
  concept: many-tests
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Worth a look:
    - The only question, fixed in advance
    Could easily be luck:
    - The best of 40 questions
    - Found after much searching
  replies:
  - piece: Found after much searching
    note: Every search step was another chance.
  prompt: p = 3% each time. Where does it mean more?
  reference_answer: How many questions were asked?
  difficulty: 3
- key: many-transfer-1
  concept: many-tests
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The 97 that didn’t come true
    correct: true
  - text: Predictions for the next year
    note: First look at this year’s.
  - text: Nothing, three came true
    note: Out of a hundred.
  prompt: A fortune teller made 100 predictions for this year. Three came true, and the newspaper prints those three.
    What’s missing?
  reference_answer: With 100 tries, a few come true by luck.
  difficulty: 3
- key: many-connect-1
  concept: many-tests
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - ps = [.03, .002, .2, .04]
  - limit = .05
  - print(sum(p < limit for p in ps))
  wrong: 1
  fix: limit = .05 / len(ps)
  decoys:
  - limit = .05 * len(ps)
  - limit = max(ps)
  replies:
  - piece: limit = .05 * len(ps)
    note: That makes it easier, not stricter.
  prompt: 'The code should print how many of the four p-values still count after sharing 5% among all tests: 1.
    Fix the wrong line.'
  reference_answer: Each test gets 5% divided by the number of tests.
  difficulty: 3
---

## Twenty colors {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: many-tests -->
<!-- short -->

<!-- figure: 1 -->

### Let teams test
<!-- figure: 2 -->

### “Purple won!”
<!-- figure: 3 -->

<!-- task: somebody-always-wins -->

<!-- task: one-more-chance -->

## What to do about it {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: many-tests -->
<!-- short -->

<!-- task: share-the-five-percent -->

<!-- task: caught-fishing -->

### Tell a friend
Whoever asks often enough gets a yes. So always ask: **how many** questions did you ask before this one?

Next puzzle: you ask only one question, but you look at the answer **every day**. Is that one test or fourteen?

## Every test is a chance for luck {#full-1}
<!-- locator: Full text -->

You test one color that does nothing. In 5% of cases the test rings anyway. You agreed to that.

Now test 20 colors, none of which does anything. Each one rings in 5% of cases, so on average there’s one winner. The chance that all 20 stay silent is 0.95 multiplied by itself 20 times, about 36%. So in about 64% of cases you have at least one “winner”.

It doesn’t have to be colors. Ten goals for one page, five age groups, three ways of calculating: each one is a chance. Even those nobody tells you about.

What helps? Choose one question in advance. If you need several, share out the 5%: with 5 tests, each one counts only below 1%. Or take the winner and test it again, alone, with new people.

## Where it stops working {#full-2}
<!-- locator: Full text -->

Sharing out the 5% is careful, sometimes too careful. With 1,000 tests, hardly anything would count, and you’d miss a lot. Researchers who test thousands of genes accept a small share of false finds among the winners and check them later.

And searching isn’t forbidden. It’s a good way to get ideas. Just don’t call a find a proof.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The p value and the base rate fallacy](https://www.statisticsdonewrong.com/p-value.html) from Statistics Done Wrong, a free book by Alex Reinhart. See the part on testing many things.
