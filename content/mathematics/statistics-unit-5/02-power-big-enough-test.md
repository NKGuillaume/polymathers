---
slug: power-big-enough-test
title: 'Power: is the test big enough?'
objectives:
- Work out how many people a test needs
- Say what a silent test is worth
concepts:
- statistical-power
exercises:
- key: how-many-visitors
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The smaller what you’re looking for, the more people you need.
  - Square the gain, divide 40,000 by it. Two pages, so double it.
  - 'Smaller case: 20 points: 20 × 20 = 400, and 40,000 ÷ 400 = 100 per page.'
  parts:
  - kind: number
    ask: How many people per page?
    right: 1600
    reply: 5 × 5 = 25, and 40,000 ÷ 25 = 1,600.
    slips:
    - t: 8000
      note: Square the gain first.
    - t: 3200
      note: That’s both pages.
  - kind: number
    ask: 400 visitors a day, half for each page. How many days does the test run?
    right: 8
    reply: 2 × 1,600 = 3,200, and 3,200 ÷ 400 = 8.
    slips:
    - t: 4
      note: Both pages need people.
  - kind: choice
    ask: Your friend wants to notice 2.5 points as well. What does that cost?
    right:
    - 4 times as many people
    wrong:
    - t: Twice as many people
      note: The gain is squared. Half the gain, 4 times the people.
    - t: The same number, just look closer
      note: Looking closer doesn’t bring new people.
    reply: 40,000 ÷ 2.5² = 6,400 per page.
  prompt: 'A new sign-up page. You want to notice a gain of 5 points 8 times out of 10. For that, a good rule for
    shares near 50%: people per page = 40,000 ÷ gain², with the gain in points.'
  reference_answer: 40,000 ÷ 25 = 1,600 per page, 3,200 in all, 8 days.
  difficulty: 2
- key: how-many-visitors-2
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The smaller what you’re looking for, the more people you need.
  - Square the gain, divide 40,000 by it. Two pages, so double it.
  - 'Smaller case: 20 points: 20 × 20 = 400, and 40,000 ÷ 400 = 100 per page.'
  parts:
  - kind: number
    ask: How many people per page?
    right: 400
    reply: 10 × 10 = 100, and 40,000 ÷ 100 = 400.
    slips:
    - t: 4000
      note: Square the gain first.
    - t: 800
      note: That’s both pages.
  - kind: number
    ask: 100 visitors a day, half for each page. How many days does the test run?
    right: 8
    reply: 2 × 400 = 800, and 800 ÷ 100 = 8.
    slips:
    - t: 4
      note: Both pages need people.
  - kind: choice
    ask: Your friend wants to notice 5 points as well. What does that cost?
    right:
    - 4 times as many people
    wrong:
    - t: Twice as many people
      note: The gain is squared. Half the gain, 4 times the people.
    - t: 10 more people per page
      note: That hardly changes anything.
    reply: 40,000 ÷ 5² = 1,600 per page.
  prompt: 'A new price tag. You want to notice a gain of 10 points 8 times out of 10. For that, a good rule for
    shares near 50%: people per page = 40,000 ÷ gain², with the gain in points.'
  reference_answer: 40,000 ÷ 100 = 400 per page, 800 in all, 8 days.
  difficulty: 2
  case_of: how-many-visitors
- key: how-many-visitors-3
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The smaller what you’re looking for, the more people you need.
  - Square the gain, divide 40,000 by it. Two pages, so double it.
  - 'Smaller case: 20 points: 20 × 20 = 400, and 40,000 ÷ 400 = 100 per page.'
  parts:
  - kind: number
    ask: How many people per page?
    right: 10000
    reply: 2 × 2 = 4, and 40,000 ÷ 4 = 10,000.
    slips:
    - t: 20000
      note: That’s both pages.
  - kind: number
    ask: 4,000 visitors a day, half for each page. How many days does the test run?
    right: 5
    reply: 2 × 10,000 = 20,000, and 20,000 ÷ 4,000 = 5.
    slips:
    - t: 2.5
      note: Both pages need people.
  - kind: choice
    ask: Your friend wants to notice 1 points as well. What does that cost?
    right:
    - 4 times as many people
    wrong:
    - t: Twice as many people
      note: The gain is squared. Half the gain, 4 times the people.
    - t: Nothing, if you’re patient
      note: Patience costs days, and days are people.
    reply: 40,000 ÷ 1² = 40,000 per page.
  prompt: 'A new headline. You want to notice a gain of 2 points 8 times out of 10. For that, a good rule for shares
    near 50%: people per page = 40,000 ÷ gain², with the gain in points.'
  reference_answer: 40,000 ÷ 4 = 10,000 per page, 20,000 in all, 5 days.
  difficulty: 2
  case_of: how-many-visitors
- key: what-silence-means
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - Could this test have heard what you’re listening for?
  - Compare how many were tested with how many it takes.
  - 'Smaller case: for 10 points you need 400 per page. With 30 per page, silence means nothing.'
  parts:
  - kind: number
    ask: How many people per page would it take for 5 points? 40,000 ÷ gain².
    right: 1600
    reply: 40,000 ÷ 25 = 1,600.
    slips:
    - t: 8000
      note: Square the gain.
  - kind: choice
    ask: So what does the silence tell you?
    right:
    - Hardly anything
    wrong:
    - t: The page doesn’t help
      note: With 100 per page, 5 points mostly stay hidden.
    - t: The page is worse than before
      note: Nothing clear came out, in either direction.
    reply: 1,600 would have been needed.
  - kind: choice
    ask: What do you write?
    right:
    - “Too small a test for 5 points”
    wrong:
    - t: “Both pages are equally good”
      note: You’d only know that if you could have heard it.
    - t: “The new page has failed”
      note: The test was too small to fail anybody.
    reply: It was the test that was too small.
  prompt: A new start page. 100 people saw each page. Nothing clear came out. You care about gains from 5 points
    on.
  reference_answer: 'Needed: 1,600 per page. Tested: 100.'
  difficulty: 3
- key: what-silence-means-2
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - Could this test have heard what you’re listening for?
  - Compare how many were tested with how many it takes.
  - 'Smaller case: for 10 points you need 400 per page. With 30 per page, silence means nothing.'
  parts:
  - kind: number
    ask: How many people per page would it take for 2 points? 40,000 ÷ gain².
    right: 10000
    reply: 40,000 ÷ 4 = 10,000.
    slips:
    - t: 20000
      note: Square the gain.
  - kind: choice
    ask: So what does the silence tell you?
    right:
    - A gain of 2 is unlikely
    wrong:
    - t: Hardly anything
      note: With 12,000 per page, it would mostly have shown.
    - t: The color makes no difference at all
      note: Half a point could still be hiding.
    reply: More than the 10,000 it takes.
  - kind: choice
    ask: What do you write?
    right:
    - “Probably less than 2 points”
    wrong:
    - t: “We need more people”
      note: For your question, there were enough.
    - t: '“Proven: exactly zero”'
      note: Nobody can prove exactly zero.
    reply: That’s a result, and a useful one.
  prompt: A new color for the button. 12,000 people saw each page. Nothing clear came out. You care about gains
    from 2 points on.
  reference_answer: 'Needed: 10,000 per page. Tested: 12,000.'
  difficulty: 3
  case_of: what-silence-means
- key: what-silence-means-3
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - Could this test have heard what you’re listening for?
  - Compare how many were tested with how many it takes.
  - 'Smaller case: for 10 points you need 400 per page. With 30 per page, silence means nothing.'
  parts:
  - kind: number
    ask: How many people per page would it take for 20 points? 40,000 ÷ gain².
    right: 100
    reply: 40,000 ÷ 400 = 100.
    slips:
    - t: 2000
      note: Square the gain.
  - kind: choice
    ask: So what does the silence tell you?
    right:
    - Not much, it’s on the small side
    wrong:
    - t: The text makes no difference
      note: 50 per page is half of what 20 points take.
    - t: The text helps by less than 20 points
      note: With half the people, 20 points stay hidden quite often.
    reply: 100 would have been needed.
  - kind: choice
    ask: What do you write?
    right:
    - “Too early to say”
    wrong:
    - t: “The text doesn’t work”
      note: The test wasn’t large enough for that.
    - t: “The text works by 20 points”
      note: Nothing clear came out.
    reply: Double the test, then look.
  prompt: A new welcome text. 50 people saw each page. Nothing clear came out. You care about gains from 20 points
    on.
  reference_answer: 'Needed: 100 per page. Tested: 50.'
  difficulty: 3
  case_of: what-silence-means
- key: what-gives-power
  concept: statistical-power
  kind: check
  dimension: application
  format: sort
  groups:
    Finds it more often:
    - Twice as many visitors
    - A bolder change with a larger effect
    Finds it less often:
    - Only 1% false alarms allowed
  replies:
  - piece: Only 1% false alarms allowed
    note: It rings less, also when it should.
  prompt: A real effect is there. What does each change do to your test?
  reference_answer: More people, larger effects and less scatter help. A stricter rule and more scatter hurt.
  difficulty: 2
- key: what-gives-power-2
  concept: statistical-power
  kind: check
  dimension: application
  format: sort
  groups:
    Finds it more often:
    - Measuring each plant twice as exactly
    Finds it less often:
    - Plants of ten different kinds mixed
    - Stopping after half of the plants
  replies:
  - piece: Plants of ten different kinds mixed
    note: They differ so much that the effect drowns.
  prompt: A real effect is there. What does each change do to your test?
  reference_answer: More people, larger effects and less scatter help. A stricter rule and more scatter hurt.
  difficulty: 2
  case_of: what-gives-power
- key: what-gives-power-3
  concept: statistical-power
  kind: check
  dimension: application
  format: sort
  groups:
    Finds it more often:
    - Comparing the same people before and after
    Finds it less often:
    - Asking only half as many
    - A timer that’s off by a minute each time
  replies:
  - piece: Comparing the same people before and after
    note: Differences between people drop out. Less scatter.
  prompt: A real effect is there. What does each change do to your test?
  reference_answer: More people, larger effects and less scatter help. A stricter rule and more scatter hurt.
  difficulty: 2
  case_of: what-gives-power
- key: the-winners-are-lucky
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - A small test rings only if luck helps a lot.
  - So look at what it shows when it rings, and compare with the truth.
  - 'Smaller case: truth: 1 point. The test rings from 9 on. Each time it rings, it’s at least 8 too high.'
  parts:
  - kind: number
    ask: Whenever this test rings, by how many points is the result too high, at least?
    right: 15
    reply: 18 − 3 = 15.
    slips:
    - t: 18
      note: That’s what it shows. Compare with the truth.
    - t: 0
      note: To ring, it has to show more than the truth.
  - kind: choice
    ask: Somebody repeats it with 20,000 people. What will probably come out?
    right:
    - A much smaller gain
    wrong:
    - t: 18 points again, or close to it
      note: 18 needed a lot of luck.
    - t: No gain at all
      note: 'There is one: 3 points.'
    reply: About 3, the truth.
  - kind: choice
    ask: What do you learn about small tests?
    right:
    - When they ring, they exaggerate
    wrong:
    - t: When they ring, they’re exactly right
      note: They only ring with luck on top.
    - t: They never ring
      note: Sometimes they do. That’s the trap.
    reply: “Only 50 people, and still so clear!” is a warning, not a compliment.
  prompt: 50 people test a new button. In truth, the gain is 3 points. But the test is so small that only gains
    of 18 points or more count as clear.
  reference_answer: Whenever it rings, it shows at least 18, which is 15 too much.
  difficulty: 3
- key: the-winners-are-lucky-2
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - A small test rings only if luck helps a lot.
  - So look at what it shows when it rings, and compare with the truth.
  - 'Smaller case: truth: 1 point. The test rings from 9 on. Each time it rings, it’s at least 8 too high.'
  parts:
  - kind: number
    ask: Whenever this test rings, by how many points is the result too high, at least?
    right: 30
    reply: 35 − 5 = 30.
    slips:
    - t: 35
      note: That’s what it shows. Compare with the truth.
    - t: 0
      note: To ring, it has to show more than the truth.
  - kind: choice
    ask: Somebody repeats it with 20,000 people. What will probably come out?
    right:
    - A much smaller gain
    wrong:
    - t: 35 points again, or close to it
      note: Only with the same luck again.
    - t: More than 35 points
      note: Why should luck grow?
    reply: About 5, the truth.
  - kind: choice
    ask: What do you learn about small tests?
    right:
    - When they ring, they exaggerate
    wrong:
    - t: They’re more honest than large ones
      note: They’re honest, and lucky.
    - t: They prove that the effect is huge
      note: A huge effect on paper, a small one in truth.
    reply: First studies often sound sensational. Repeats sound sober.
  prompt: 20 people test a pill against headaches. In truth, the gain is 5 points. But the test is so small that
    only gains of 35 points or more count as clear.
  reference_answer: Whenever it rings, it shows at least 35, which is 30 too much.
  difficulty: 3
  case_of: the-winners-are-lucky
- key: the-winners-are-lucky-3
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  solved:
  - A small test rings only if luck helps a lot.
  - So look at what it shows when it rings, and compare with the truth.
  - 'Smaller case: truth: 1 point. The test rings from 9 on. Each time it rings, it’s at least 8 too high.'
  parts:
  - kind: number
    ask: Whenever this test rings, by how many points is the result too high, at least?
    right: 7
    reply: 9 − 2 = 7.
    slips:
    - t: 9
      note: That’s what it shows. Compare with the truth.
    - t: 0
      note: To ring, it has to show more than the truth.
  - kind: choice
    ask: Somebody repeats it with 20,000 people. What will probably come out?
    right:
    - A much smaller gain
    wrong:
    - t: 9 points again, or close to it
      note: It took luck to get there.
    - t: A loss
      note: On average, the soil does help.
    reply: About 2, the truth.
  - kind: choice
    ask: What do you learn about small tests?
    right:
    - When they ring, they exaggerate
    wrong:
    - t: When they’re silent, nothing’s there
      note: They’re silent nearly always.
    - t: Ten pots are enough if it’s clear
      note: It only looks clear when luck helps.
    reply: Ask for the number of pots before you cheer.
  prompt: 10 pots test a new soil. In truth, the gain is 2 points. But the test is so small that only gains of 9
    points or more count as clear.
  reference_answer: Whenever it rings, it shows at least 9, which is 7 too much.
  difficulty: 3
  case_of: the-winners-are-lucky
- key: power-recall-1
  concept: statistical-power
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: With 30 people, the test was nearly {{blind}}. It {{could}} only have noticed a {{huge}} effect.
  decoys:
  - perfect
  - tiny
  - should
  prompt: “We tested it on 30 people and found nothing. So it does nothing.” Finish your answer.
  reference_answer: Silence only counts if the test could have heard it.
  difficulty: 1
- key: power-recall-2
  concept: statistical-power
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 4000
  tolerance: 0
  unit: people
  prompt: It takes 1,000 people per page to notice a gain of 6 points. How many per page for 3 points?
  reference_answer: Half the gain takes 4 times as many.
  difficulty: 1
- key: power-apply-1
  concept: statistical-power
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: points
  prompt: People per page = 40,000 ÷ gain². You have 2,500 per page. Which gain can you notice, in points?
  reference_answer: 40,000 ÷ 2,500 = 16, and 4 × 4 = 16.
  difficulty: 2
- key: power-apply-2
  concept: statistical-power
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: teams
  prompt: A test finds a real effect 80% of the time. Ten teams run it on ten real effects. How many do you expect
    to come home with nothing?
  reference_answer: 20% of 10.
  difficulty: 2
- key: power-distinguish-1
  concept: statistical-power
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Probably no 5 points:
    - 8,000 per page
    Can’t tell:
    - 200 per page
    - 60 per page
  replies:
  - piece: 200 per page
    note: That’s an eighth of what it takes.
  prompt: The test found nothing. For a gain of 5 points, you need 1,600 per page. What does the silence mean?
  reference_answer: Compare tested with needed.
  difficulty: 3
- key: power-transfer-1
  concept: statistical-power
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Could be, that search was weak
    correct: true
  - text: No, or you’d have found them
    note: In the dark, in ten seconds?
  - text: Yes, that’s why it took so long
    note: It took ten seconds.
  prompt: You look for your keys in the dark living room for ten seconds and don’t find them. Are they in the living
    room?
  reference_answer: A quick look in the dark would have missed them anyway.
  difficulty: 3
- key: power-connect-1
  concept: statistical-power
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - gain = 10
  - per_page = 40000 / gain
  - print(int(2 * per_page))
  wrong: 1
  fix: per_page = 40000 / gain**2
  decoys:
  - per_page = 40000 / (2 * gain)
  - per_page = 40000 * gain
  replies:
  - piece: per_page = 40000 / (2 * gain)
    note: Squared, not doubled.
  prompt: 'The code should print how many people both pages need together for a gain of 10 points: 800. Fix the
    wrong line.'
  reference_answer: Square the gain, then two pages.
  difficulty: 3
---

## The better page loses {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: statistical-power -->
<!-- short -->

<!-- figure: 1 -->

### Test it again and again
<!-- figure: 2 -->

### Silence
<!-- figure: 3 -->

<!-- task: how-many-visitors -->

<!-- task: what-silence-means -->

## Small and loud {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: statistical-power -->
<!-- short -->

<!-- task: what-gives-power -->

<!-- task: the-winners-are-lucky -->

### Tell a friend
Before a test, ask: if the effect is there, would I **see** it? If not, save yourself the test, or make it larger.

Next puzzle: you test 20 button colors, and none of them matters. How many **winners** do you find?

## Could the test have seen it? {#full-1}
<!-- locator: Full text -->

54% of all users prefer the new page. Ask 25 of them, and in about a third of all tests the new page doesn’t come out ahead. The page is better, and the test doesn’t notice.

How often a test finds an effect that’s there is called its **power**. Many teams want at least 80%. For shares near 50%, this rule gets you there: people per page = 40,000 ÷ gain², with the gain in points. For 10 points that’s 400 per page, for 5 points 1,600, and for 2 points 10,000.

So decide before the test which gain would matter to you. Then work out how many people it takes. If you can’t get that many, test something bolder, or don’t test at all.

And be careful with small tests that did find something. They ring only when luck helps, so what they show is too large.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The rule is for two groups of equal size, shares near 50%, and false alarms of 5%. For shares near 5%, other numbers apply, and for averages it depends on how much single values scatter.

Don’t work out the power afterward from the result you got. That only repeats the result. Use the gain that would matter to you.

And with millions of people, every test finds something. Then ask whether it’s large enough to care.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Statistical power and underpowered statistics](https://www.statisticsdonewrong.com/power.html) from Statistics Done Wrong, a free book by Alex Reinhart.
