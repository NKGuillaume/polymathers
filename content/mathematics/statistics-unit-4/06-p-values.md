---
slug: p-values
title: p-values
objectives:
- Say what a p-value says, and what it doesn’t
- Ask for the size of an effect as well
concepts:
- p-values
exercises:
- key: what-p-says
  concept: p-values
  kind: check
  dimension: application
  format: sort
  groups:
    The p-value says that:
    - With equal pages, luck does this 3 times in 100
    It doesn’t:
    - With 97% the new page is better
    - 3% of visitors were lucky
  replies:
  - piece: With 97% the new page is better
    note: p starts from “equal pages”. It can’t say how likely that is.
  prompt: New page against old page, p = 0.03. What does it say?
  reference_answer: A p-value starts from “only luck” and asks how often a result at least this extreme comes up.
    Nothing more.
  difficulty: 2
- key: what-p-says-2
  concept: p-values
  kind: check
  dimension: application
  format: sort
  groups:
    The p-value says that:
    - Without any effect, this comes up often
    It doesn’t:
    - The pill doesn’t work
    - The pill works for 40% of people
  replies:
  - piece: The pill doesn’t work
    note: Luck explains it well. That’s no proof against the pill.
  prompt: A pill against headaches, p = 0.4. What does it say?
  reference_answer: A p-value starts from “only luck” and asks how often a result at least this extreme comes up.
    Nothing more.
  difficulty: 2
  case_of: what-p-says
- key: what-p-says-3
  concept: p-values
  kind: check
  dimension: application
  format: sort
  groups:
    The p-value says that:
    - A fair coin strays that far about 6 times in 100
    It doesn’t:
    - The coin is fair with 5.7%
    - The next throw is 60% heads
  replies:
  - piece: The coin is fair with 5.7%
    note: It says what a fair coin does, not how likely a fair coin is.
  prompt: A coin with 60 heads in 100 throws, p = 0.057. What does it say?
  reference_answer: A p-value starts from “only luck” and asks how often a result at least this extreme comes up.
    Nothing more.
  difficulty: 2
  case_of: what-p-says
- key: count-both-ends
  concept: p-values
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Which shuffles are at least as extreme as your result?
  - Count both directions if both would have been news to you. Then divide by all shuffles.
  - 'Smaller case: 200 shuffles, 3 as high, 5 as low. 8 of 200 is 4%.'
  parts:
  - kind: number
    ask: What’s the p-value, in %?
    right: 2.5
    reply: 25 ÷ 1,000 = 2.5%.
    slips:
    - t: 1.4
      note: That’s only the upward direction. You’d also have noticed it downward.
    - t: 25
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: You had agreed on 5%. What do you write?
    right:
    - Luck explains this badly
    wrong:
    - t: The new menu is better with 97.5%
      note: p doesn’t say how likely that is.
    - t: No difference
      note: 2.5% is below the 5% you agreed on.
    reply: 2.5% is below 5%.
  prompt: A new menu. You want to know whether there’s a difference in either direction. Of 1,000 shuffles, 14 go
    at least that far up and 11 at least that far down.
  reference_answer: 14 + 11 = 25 of 1,000, so p = 2.5%.
  difficulty: 2
- key: count-both-ends-2
  concept: p-values
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Which shuffles are at least as extreme as your result?
  - Count both directions if both would have been news to you. Then divide by all shuffles.
  - 'Smaller case: 200 shuffles, 3 as high, 5 as low. 8 of 200 is 4%.'
  parts:
  - kind: number
    ask: What’s the p-value, in %?
    right: 7.2
    reply: 144 ÷ 2,000 = 7.2%.
    slips:
    - t: 3.5
      note: That’s only the upward direction. You’d also have noticed it downward.
    - t: 144
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: You had agreed on 5%. What do you write?
    right:
    - Luck could explain this
    wrong:
    - t: The soil does nothing
      note: You can’t rule out luck. You can’t rule out the soil either.
    - t: It works, since 3.5% is below 5%
      note: You’d have noticed it in the other direction, too. Count both.
    reply: 7.2% is above 5%.
  prompt: A new soil. You want to know whether there’s a difference in either direction. Of 2,000 shuffles, 70 go
    at least that far up and 74 at least that far down.
  reference_answer: 70 + 74 = 144 of 2,000, so p = 7.2%.
  difficulty: 2
  case_of: count-both-ends
- key: count-both-ends-3
  concept: p-values
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Which shuffles are at least as extreme as your result?
  - Count both directions if both would have been news to you. Then divide by all shuffles.
  - 'Smaller case: 200 shuffles, 3 as high, 5 as low. 8 of 200 is 4%.'
  parts:
  - kind: number
    ask: What’s the p-value, in %?
    right: 0.8
    reply: 40 ÷ 5,000 = 0.8%.
    slips:
    - t: 0.42
      note: That’s only the upward direction. You’d also have noticed it downward.
    - t: 40
      note: That’s the count. Divide by all shuffles.
  - kind: choice
    ask: You had agreed on 5%. What do you write?
    right:
    - Luck explains this badly
    wrong:
    - t: The teacher is 99.2% better
      note: p says nothing about how much better.
    - t: Luck could explain this
      note: 0.8% is far below the 5% you agreed on.
    reply: 0.8% is below 5%.
  prompt: A new teacher. You want to know whether there’s a difference in either direction. Of 5,000 shuffles, 21
    go at least that far up and 19 at least that far down.
  reference_answer: 21 + 19 = 40 of 5,000, so p = 0.8%.
  difficulty: 2
  case_of: count-both-ends
- key: small-p-small-gain
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p = 0.001 only says how well luck explains it. What else do you need?
  - Look at how large the effect is, and whether that’s enough for you.
  - 'Smaller case: with a million users, a gain of 0.01 points can have a tiny p. Nobody would notice it.'
  parts:
  - kind: number
    ask: How large is the gain, in points?
    right: 0.1
    reply: 10.1 − 10.0 = 0.1.
    slips:
    - t: 1
      note: From 10.0 to 10.1.
    - t: 0.001
      note: That’s p. It isn’t the gain.
  - kind: choice
    ask: What do the numbers say?
    right:
    - A real gain, and a tiny one
    wrong:
    - t: A huge gain, since p is tiny
      note: p gets tiny with many visitors, also for a tiny gain.
    - t: No gain, 0.1 is nothing
      note: Luck hardly explains it. It’s there, just tiny.
    reply: Small p, small gain.
  - kind: choice
    ask: What do you do?
    right:
    - Work out whether 0.1 points is worth $30,000
    wrong:
    - t: Switch, since p is below 5%
      note: p doesn’t know what switching costs.
    - t: Test again with more visitors
      note: You already know the gain very exactly.
    reply: The test is done. Now it’s about money.
  prompt: 2,000,000 visitors. Old page 10.0%, new page 10.1% sign up. p = 0.001. Switching would cost $30,000.
  reference_answer: p tells you that it’s hardly luck. Whether 0.1 points is worth it, you have to work out.
  difficulty: 3
- key: small-p-small-gain-2
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p = 0.15 only says how well luck explains it. What else do you need?
  - Look at how large the effect is, and whether that’s enough for you.
  - 'Smaller case: with a million users, a gain of 0.01 points can have a tiny p. Nobody would notice it.'
  parts:
  - kind: number
    ask: How much more did they grow, in cm?
    right: 4
    reply: 12 − 8 = 4.
    slips:
    - t: 12
      note: Compare with 8.
  - kind: choice
    ask: What do the numbers say?
    right:
    - A large gain, and still unsure
    wrong:
    - t: No gain, since p is above 5%
      note: 4 cm is a lot. Luck just can’t be ruled out with 30 plants.
    - t: A safe gain, since 4 cm is a lot
      note: With 30 plants, luck does that in 15% of cases.
    reply: Large effect, few plants.
  - kind: choice
    ask: What do you do?
    right:
    - Test with more plants
    wrong:
    - t: Give up on the light
      note: You’d perhaps miss out on 4 cm.
    - t: Buy it for all 10,000 plants
      note: First find out whether it’s real.
    reply: It looks good, so it’s worth a second look.
  prompt: 30 plants. With the new light they grew 12 cm, without it 8 cm. p = 0.15.
  reference_answer: p above 5% doesn’t mean “no effect”. With 30 plants, even 4 cm can’t be told from luck.
  difficulty: 3
  case_of: small-p-small-gain
- key: small-p-small-gain-3
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p = 0.002 only says how well luck explains it. What else do you need?
  - Look at how large the effect is, and whether that’s enough for you.
  - 'Smaller case: with a million users, a gain of 0.01 points can have a tiny p. Nobody would notice it.'
  parts:
  - kind: number
    ask: How many words more than you need is that?
    right: 5
    reply: 15 − 10 = 5.
    slips:
    - t: 15
      note: That’s the gain. You need 10.
  - kind: choice
    ask: What do the numbers say?
    right:
    - A real gain, and large enough
    wrong:
    - t: Real, and too small
      note: You needed 10, and it’s 15.
    - t: Luck could explain this
      note: In 2 of 1,000 cases.
    reply: Both boxes ticked.
  - kind: choice
    ask: What do you do?
    right:
    - Use it, and check the range next to the 15
    wrong:
    - t: Use it, p is all you need
      note: See whether the lower end is above 10 as well.
    - t: Test again, p can’t be that small
      note: It can. Nothing here is odd.
    reply: Small p, large gain, and a range to back it.
  prompt: 500 pupils. With the new app they know 15 more words than without, p = 0.002. You need at least 10 more.
  reference_answer: 'Ask twice: is it luck? And is it enough? Here both answers are good.'
  difficulty: 3
  case_of: small-p-small-gain
- key: one-line-too-many
  concept: p-values
  kind: check
  dimension: application
  format: steps
  code:
  - 1,000 visitors, by coin toss
  - sign-ups up by 4 points
  - p = 0.02
  - so 98% sure that it’s better
  solved:
  - Which line turns the p-value into something else?
  - p starts from “only luck”. So it can’t say how likely luck is.
  - 'Smaller case: nearly all cats have four legs. That doesn’t make four-legged animals nearly all cats.'
  parts:
  - kind: line
    ask: Tap the line that says more than the test does.
    right: 4
    miss: Which line turns p around?
    reply: p starts from “equal pages”. It can’t say how likely that is.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: If the pages were equal, luck would do this in {{2% of cases}}
    tiles:
    - t: 98% of cases
      note: That’s how often luck stays below it.
    - t: no case at all
      note: 2% isn’t zero.
    reply: That’s what 0.02 means.
    typed: []
    slips: []
  prompt: A report.
  reference_answer: 'p = 0.02: with equal pages, a result like this comes up in 2% of cases.'
  difficulty: 3
- key: one-line-too-many-2
  concept: p-values
  kind: check
  dimension: application
  format: steps
  code:
  - 80 people, half with the tea
  - slept 9 minutes longer
  - p = 0.3
  - 'the study proves: tea does nothing'
  solved:
  - Which line turns the p-value into something else?
  - p starts from “only luck”. So it can’t say how likely luck is.
  - 'Smaller case: nearly all cats have four legs. That doesn’t make four-legged animals nearly all cats.'
  parts:
  - kind: line
    ask: Tap the line that says more than the test does.
    right: 4
    miss: Which line makes a proof out of “can’t tell”?
    reply: Luck explains it well. That’s no proof against the tea.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: With 80 people, {{luck could explain the 9 minutes}}
    tiles:
    - t: the tea was shown to be useless
      note: That’s the same mistake in other words.
    - t: the tea works with 70%
      note: p doesn’t say that.
    reply: And perhaps the tea explains them.
    typed: []
    slips: []
  prompt: An AI sums up a study.
  reference_answer: 'p = 0.3 means: luck does this often. What the tea does stays open.'
  difficulty: 3
  case_of: one-line-too-many
- key: one-line-too-many-3
  concept: p-values
  kind: check
  dimension: application
  format: steps
  code:
  - 12,000 people asked
  - p = 0.0001
  - coffee drinkers live longer
  - a tiny p, so a huge effect
  solved:
  - Which line turns the p-value into something else?
  - p starts from “only luck”. So it can’t say how likely luck is.
  - 'Smaller case: nearly all cats have four legs. That doesn’t make four-legged animals nearly all cats.'
  parts:
  - kind: line
    ask: Tap the line that says more than the test does.
    right: 4
    miss: Which line confuses sure with large?
    reply: With 12,000 people, a few days could give this p.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: 'A tiny p means: {{luck explains it very badly}}'
    tiles:
    - t: the effect is large
      note: It may be tiny. Look at how many days.
    - t: coffee is the reason
      note: p doesn’t know the reason.
    reply: How large, and why, are other questions.
    typed: []
    slips: []
  prompt: A news story.
  reference_answer: p says how badly luck explains it. Not how large the effect is, and not why.
  difficulty: 3
  case_of: one-line-too-many
- key: pvalue-recall-1
  concept: p-values
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: No. {{If}} only luck were at work, a result at least this {{extreme}} would come up in {{4%}} of cases.
  decoys:
  - Because
  - small
  - 96%
  prompt: “p = 0.04, so there’s a 96% chance that it works!” Finish your answer.
  reference_answer: p starts from “only luck”.
  difficulty: 1
- key: pvalue-recall-2
  concept: p-values
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  groups:
    p = 0.01:
    - Luck hardly ever does this
    p = 0.6:
    - Luck does this all the time
    Neither:
    - How large the effect is
  replies:
  - piece: How large the effect is
    note: That’s not in any p-value.
  prompt: p = 0.01 or p = 0.6? What goes with which?
  reference_answer: 'Small p: luck explains it badly.'
  difficulty: 3
- key: pvalue-apply-1
  concept: p-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: '%'
  prompt: 10,000 shuffles. 130 go at least as far up, 170 at least as far down. What’s p for both directions, in
    %?
  reference_answer: 300 of 10,000.
  difficulty: 2
- key: pvalue-apply-2
  concept: p-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3.1
  tolerance: 0
  unit: '%'
  prompt: A fair coin, 6 throws, 6 heads. What’s p for “all the same”, heads or tails, in %? Round to one decimal.
  reference_answer: 2 of 64 orders.
  difficulty: 2
- key: pvalue-distinguish-1
  concept: p-values
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    The p-value:
    - Could it be luck?
    The range:
    - How large is it?
    - Is it worth the money?
  replies:
  - piece: Is it worth the money?
    note: For that you need the size, and the worst case.
  prompt: Two questions about a test. Which number answers what?
  reference_answer: p for luck, the range for size.
  difficulty: 3
- key: pvalue-transfer-1
  concept: p-values
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, that turns the sentence around
    correct: true
  - text: Yes, since 100 − 0.1 is 99.9 percent
    note: With 5,000 clean sprinters, about 5 tests are positive.
  - text: No, tests are never right
    note: This one is right quite often. But it says something else.
  prompt: A sprinter’s blood test is positive. Clean blood would do that in 1 of 1,000 cases. May the paper write
    “99.9% guilty”?
  reference_answer: 1 in 1,000 is about clean blood, not about this sprinter.
  difficulty: 3
- key: pvalue-connect-1
  concept: p-values
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - d = [1, -6, 5, 0, -2]
  - real = 5
  - far = [g for g in d if g >= real]
  - print(len(far) / len(d))
  wrong: 2
  fix: far = [g for g in d if abs(g) >= 5]
  decoys:
  - far = [g for g in d if g < real]
  - far = [g for g in d if g == real]
  replies:
  - piece: far = [g for g in d if g == real]
    note: More extreme ones count as well.
  prompt: 'd holds five shuffled differences. The code should print the share of shuffles that are at least as extreme
    as 5, in both directions: 0.4. Fix the wrong line.'
  reference_answer: 'Both directions: −6 is extreme, too.'
  difficulty: 3
---

## Everybody nods {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: p-values -->
<!-- short -->

<!-- figure: 1 -->

### Same share, other p
<!-- figure: 2 -->

### What made it shrink?
<!-- figure: 3 -->

<!-- task: what-p-says -->

<!-- task: count-both-ends -->

## Is it enough? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: p-values -->
<!-- short -->

<!-- task: small-p-small-gain -->

<!-- task: one-line-too-many -->

### Tell a friend
p says how badly luck explains it. For “how much”, ask for the range. For “is it worth it”, ask yourself.

Next puzzle: a team ships a new page because it was 2 points better. Three months later, nothing has changed. Where’s the **mistake**?

## One question, one number {#full-1}
<!-- locator: Full text -->

You already know the idea. Assume only luck is at work, shuffle many times, and count how often a shuffle goes at least as far as your real result. The share you get is the **p-value**.

A small p means that luck explains your result badly. A large p means that luck explains it well. Many teams agree on 5% in advance as the limit. That’s a habit, not a law of nature.

Count both directions if both would have been news to you. If you’d also have noticed a worse page, a drop is as extreme as a rise.

And keep two questions apart. Is it luck? That’s p. How much is it? That’s the range. With two million visitors, a gain of 0.1 points has a tiny p. With 30 plants, a gain of 4 cm may have a large one.

## Where it stops working {#full-2}
<!-- locator: Full text -->

p doesn’t say how likely it is that the new page is better. For that you’d have to know how often such ideas work at all. You’ll meet this again with false alarms.

p = 0.049 and p = 0.051 say nearly the same. Whoever celebrates one and throws away the other is reading too much into a line.

And p only holds if you ran one test, planned in advance. If you test twenty things, or look every day and stop when it’s good, luck gets many chances.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The p value and the base rate fallacy](https://www.statisticsdonewrong.com/p-value.html) from Statistics Done Wrong, a free book by Alex Reinhart.
- [Rare events and the decision](https://openstax.org/books/introductory-statistics-2e/pages/9-4-rare-events-the-sample-decision-and-conclusion) in Introductory Statistics 2e by OpenStax, a free textbook.
