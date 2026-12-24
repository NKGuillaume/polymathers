---
slug: judging-evidence
title: Judging evidence
objectives:
- Say correctly what a confidence interval means
- Explain what a p-value is, and what it is not
concepts:
- confidence-intervals
- hypothesis-tests
exercises:
- key: confidence-intervals-recall-1
  concept: confidence-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the "95%" in a confidence interval describe?
  options:
  - text: How often the method catches the true value
    correct: true
  - text: The share of people whose answer lies in the interval
    note: It is about the true figure, not about single people.
  - text: How certain the people were who took part
    note: Their feelings play no part.
  reference_answer: Repeat it many times, and about 95% of the intervals contain the true value.
  difficulty: 1
- key: confidence-intervals-recall-2
  concept: confidence-intervals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a confidence interval narrower?
  options:
  - text: A larger sample
    correct: true
  - text: A higher level of confidence
    note: 99% needs a wider net.
  - text: A larger spread in the data
    note: This makes it wider.
  reference_answer: The standard error falls with $\sqrt{n}$.
  difficulty: 1
- key: confidence-intervals-apply-1
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sample has a mean of 50 and a standard error of 2. What is the upper end of the 95% interval, using
    $\pm 2$ standard errors?
  answer: 54
  tolerance: 0
  reference_answer: $50 + 2 \cdot 2 = 54$. The interval is 46 to 54.
  difficulty: 2
- key: hypothesis-tests-recall-1
  concept: hypothesis-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a p-value of 0.03 mean?
  options:
  - text: Such data are rare if there is no effect
    correct: true
  - text: There is a 3% chance that there is no effect
    note: This turns the condition round, as with Bayes' rule.
  - text: The effect is only 3% large
    note: It says nothing about the size.
  reference_answer: Given the null hypothesis, results at least this extreme come up in 3% of cases.
  difficulty: 1
- key: hypothesis-tests-recall-2
  concept: hypothesis-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A study finds $p = 0.4$. What may you conclude?
  options:
  - text: The data do not rule out chance
    correct: true
  - text: It is proved that there is no effect
    note: Missing evidence is not evidence of absence. The sample may be small.
  - text: The effect is present in 40% of people
    note: A p-value is not a share of people.
  reference_answer: Not significant means "not settled", and not "no effect".
  difficulty: 1
- key: hypothesis-tests-apply-1
  concept: hypothesis-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A team tests 100 useless pills at the 0.05 level. About how many will look effective by chance?
  answer: 5
  tolerance: 0
  reference_answer: 5% of 100. This is why one positive result among many tests means little.
  difficulty: 2
- key: hypothesis-tests-connect-1
  concept: hypothesis-tests
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The 95% interval for the difference between two groups is 0.5 to 3.5. What does this say about "no difference"?
  options:
  - text: It is a poor fit, as 0 lies outside
    correct: true
  - text: It is proved to be false for certain
    note: The method misses in about 5% of cases.
  - text: Nothing, since intervals and tests are unrelated
    note: 0 outside the 95% interval matches $p < 0.05$.
  reference_answer: 'The interval says more than the test: it also shows how large the difference may be.'
  difficulty: 3
- key: confidence-intervals-do-1
  concept: confidence-intervals
  kind: check
  dimension: application
  format: sort
  prompt: What does each change do to a confidence interval?
  groups:
    Narrower:
    - Four times as much data
    Wider:
    - 99% in place of 95%
    - A larger spread in the data
  reference_answer: More data, more precision. More confidence, a wider net.
  difficulty: 2
- key: confidence-intervals-do-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: blanks
  prompt: A mean of 20, with a standard error of 1.5.
  text: The 95% interval is about 20 plus or minus {{3}}, so from {{17}} to {{23}}.
  decoys:
  - '1.5'
  - '18.5'
  - '21.5'
  reference_answer: Two standard errors to each side.
  difficulty: 2
- key: confidence-intervals-solve-3
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A newspaper explains a poll. Find the wrong line and fix it.
  lines:
  - In the poll 48% said yes.
  - The 95% interval runs from 45% to 51%.
  - So 95% of people think between 45% and 51% yes.
  - The poll leaves open whether yes has a majority.
  wrong: 2
  fix: So a method that is right 95% of the time gives this range.
  decoys:
  - So yes has a 95% chance of winning.
  - So 95% of those asked said yes.
  reference_answer: The interval is about the true share in the whole population, and the 95% are about the method.
  difficulty: 2
- key: hypothesis-tests-do-1
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: order
  prompt: Put the steps of a test in order.
  items:
  - Say what "no effect" would mean
  - Choose the limit, such as 0.05
  - Collect the data
  - Work out how surprising they are if there is no effect
  - Compare the p-value with the limit
  reference_answer: The limit is chosen before you see the data.
  difficulty: 2
- key: hypothesis-tests-do-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: sort
  prompt: A study reports $p = 0.01$. Which statements are right?
  groups:
    Right:
    - If there were no effect, such data would be rare
    - The result is significant at the 0.05 level
    Wrong:
    - The effect must be large
    - There is a 1% chance that there is no effect
  reference_answer: A p-value measures surprise, not size, and not the truth of the hypothesis.
  difficulty: 2
- key: hypothesis-tests-solve-3
  concept: hypothesis-tests
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A report on a study. Find the step that is p-hacking, and fix it.
  lines:
  - We asked whether the drink improves memory.
  - The first test gave $p = 0.30$.
  - We tried 19 other measures and report the one with $p = 0.04$.
  - We suggest repeating the study.
  wrong: 2
  fix: We report all 20 measures and correct for their number.
  decoys:
  - We changed the limit to 0.35, and report a success.
  - We report that the drink certainly has no effect.
  reference_answer: Among 20 tests of nothing, one with $p < 0.05$ is to be expected.
  difficulty: 2
- key: confidence-intervals-distinguish-1
  concept: confidence-intervals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two polls both find 52% for yes. Poll A has the 95% interval from 49% to 55%, and poll B from 51% to 53%.
    What do they say about a majority for yes?
  options:
  - text: Both show it, since 52 is more than 50
    note: For poll A, 49% and 50% fit the data as well.
  - text: Neither can, since polls are never certain
    note: No poll is certain, but B rules out 50% at the usual level.
  - text: Only B speaks clearly for it
    correct: true
  reference_answer: A result is more than its middle value. In poll A, 50% lies inside the interval. B is more exact,
    probably because it asked more people.
  difficulty: 3
- key: confidence-intervals-transfer-1
  concept: confidence-intervals
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A model answers 900 of 1,000 test questions correctly. So its true share of right answers is estimated
    as 90%, with a 95% interval of about 88% to 92%. About how many questions in all does the test need for an interval
    half as wide?
  answer: 4000
  tolerance: 0
  unit: questions
  reference_answer: 'Half the width needs four times the data. Keep this in mind when somebody says that a model
    with 90.5% beats one with 90.0% on 1,000 questions: the gap is much smaller than the uncertainty.'
  difficulty: 4
- key: hypothesis-tests-distinguish-1
  concept: hypothesis-tests
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three studies. Which description fits?
  groups:
    Significant, but tiny:
    - 10 million users, pages load 0.001 s sooner, $p < 0.001$
    Large, but not significant:
    - 8 patients, well again 5 days sooner, $p = 0.2$
    Significant and large:
    - 500 patients, well again 5 days sooner, $p = 0.001$
  reference_answer: The p-value mixes the size of an effect with the amount of data. With millions of users, almost
    nothing is too small to be significant. With 8 patients, even a large effect may be missed.
  difficulty: 3
- key: hypothesis-tests-transfer-1
  concept: hypothesis-tests
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: The chance of guessing 10 coin tosses in a row is 1 in 1,024. In a hall, 2,048 people each guess 10 tosses.
    How many of them should we expect to get all 10 right by pure luck?
  answer: 2
  tolerance: 0
  unit: people
  reference_answer: $2048 \cdot \frac{1}{1024} = 2$. If you interview only these two, they look like fortune tellers.
    The same happens when somebody tries out thousands of ideas and shows you only the best one.
  difficulty: 4
---

## A net, not a needle {#confidence-intervals}
<!-- locator: Idea 1 -->
<!-- concept: confidence-intervals -->
<!-- level: beginner -->

You ask 1,000 people. 52% say yes. Is it 52% in the whole country?

Hardly exactly. Another 1,000 people would give 50, or 54. So it is more honest to give a range: "between 49 and 55 per cent".

Think of a net thrown at a fish that you cannot see. A wider net catches it more often.

"95%" says how good the *method* is: of 100 such nets, about 95 catch the fish. You just do not know if yours did.

<!-- level: intermediate -->

A 95% **confidence interval** for a mean is about

$$\bar{x} \pm 2 \cdot SE$$

(more exactly 1.96). For a share: $SE = \sqrt{\frac{p(1-p)}{n}}$. With $p = 0.52$ and $n = 1000$ this is about $0.016$, so the interval runs from about 49% to 55%.

- More data: narrower.
- More confidence, 99% in place of 95%: wider.

As the interval includes 50%, the poll does not settle whether there is a majority.

<!-- level: advanced -->

"The true value lies in this interval with a probability of 95%" is the most common misreading. In the frequentist view the true value is fixed, and the *interval* is what varies. Once it has been worked out, it contains the value or it does not. If you want a probability for the value itself, you need a Bayesian **credible interval**, and with it a prior.

In practice the two often nearly agree. But not always: in rare cases, an interval from a perfectly correct 95% method can visibly miss, for instance by containing only impossible values.

And two intervals that overlap do not prove that there is no difference. For that, work out the interval of the *difference*.


## Could it be just luck? {#hypothesis-tests}
<!-- locator: Idea 2 -->
<!-- concept: hypothesis-tests -->
<!-- level: beginner -->

A friend says: "I can guess coin tosses." They get 6 out of 10. Impressed? No. That happens all the time by luck.

They get 10 out of 10. By luck alone, this happens once in about 1,000 tries. *Now* you start to wonder.

This is how a test works. Assume that there is **nothing special**. Then ask: how often would luck give a result like this, or a stronger one? If hardly ever, luck becomes a poor explanation.

<!-- level: intermediate -->

The **null hypothesis** says that there is no effect. The **p-value** is the chance of data at least as extreme as yours, *if the null hypothesis is true*.

If $p$ is below an agreed limit, often 0.05, the result is called **statistically significant**.

What a p-value is **not**:

- not the chance that the null hypothesis is true
- not a measure of how large or important the effect is

And $p > 0.05$ does not prove that there is no effect. Perhaps the sample was too small.

<!-- level: advanced -->

If you test 20 true null hypotheses at 0.05, one false alarm is to be expected. If you try many analyses and report only the one that "worked", you can find almost anything. This is **p-hacking**. Remedies are to register the plan in advance, to correct for the number of tests, and to repeat the study.

In 2016 the American Statistical Association warned against basing conclusions only on whether $p$ passes a limit. The value of 0.05 is a convention that goes back to Fisher, and 0.049 and 0.051 say practically the same.

With millions of users, tiny differences become "significant". So always give the *size* of the effect, with an interval.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Statement on p-values](https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf), American Statistical Association, 2016.
- [Online Statistics Education](https://onlinestatbook.com/2/index.html), a free course led by David Lane at Rice University.
