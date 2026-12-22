---
slug: judging-a-model
title: Is it any good?
objectives:
- Keep test data clean, and spot a leak
- Choose between precision and recall for a given purpose
concepts:
- held-out-testing
- precision-recall
exercises:
- key: held-out-testing-explain
  concept: held-out-testing
  kind: check
  dimension: comprehension
  prompt: Why should the test set be used only once, at the very end?
  rubric:
  - criterion: Purpose
    weight: 0.5
    description: Says it must stand for unseen data
  - criterion: Repeated use
    weight: 0.5
    description: Says that tuning against it makes the score unreliable or too high
  reference_answer: The test set estimates performance on new data because it played no part in building the model.
    If you look at the score, adjust the model and test again, your choices begin to fit that set, and the score
    becomes too optimistic.
  difficulty: 2
- key: held-out-testing-recall-1
  concept: held-out-testing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the validation set for?
  options:
  - text: Choosing between models and settings
    correct: true
  - text: Fitting the model's parameters
    note: That is the training set's job.
  - text: The final estimate of performance
    note: That is the test set, kept until the end.
  reference_answer: It lets you compare versions without touching the test set.
  difficulty: 1
- key: held-out-testing-recall-2
  concept: held-out-testing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is data leakage?
  options:
  - text: Hints of the answers in training
    correct: true
  - text: Private data being stolen
    note: That is a security breach. Here "leak" refers to an unfair hint.
  - text: Losing examples when the data are split
    note: Examples are set aside deliberately. That is not a leak.
  reference_answer: A leak gives excellent scores that disappear in real use.
  difficulty: 1
- key: held-out-testing-apply-1
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You have 5 photos of each of 1,000 birds and want to test whether a model recognises species. How should
    you split the data?
  options:
  - text: All photos of any one bird go in the same set
    correct: true
  - text: Shuffle all the photos and split at random
    note: Photos of the same bird would land in both sets, and the model could recognise the individual.
  - text: Train on every photo, then test on some of them
    note: Then the test photos have all been seen.
  reference_answer: Splitting by bird means that every test bird is new.
  difficulty: 2
- key: held-out-testing-apply-2
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model predicts with 99% accuracy which patients will get an infection. One feature is "antibiotics prescribed".
    What should you suspect?
  options:
  - text: The drugs were given because of the infection
    correct: true
  - text: The model has discovered a cause of infection
    note: Antibiotics treat infection. The order of events is the wrong way round.
  - text: 99% is normal for medical predictions
    note: It is remarkably high, and that is itself a warning.
  reference_answer: The feature is recorded after the outcome is known, so it leaks the answer. It would not be
    there at the time of prediction.
  difficulty: 3
- key: precision-recall-explain
  concept: precision-recall
  kind: check
  dimension: comprehension
  prompt: For screening for a serious but treatable disease, would you care more about precision or recall? Explain.
  rubric:
  - criterion: Choice
    weight: 0.5
    description: Chooses recall, or defends another choice by comparing costs
  - criterion: Reason
    weight: 0.5
    description: Compares the cost of a miss with the cost of a false alarm
  reference_answer: Recall, because a missed case could mean that someone goes untreated and dies. False alarms
    are a lesser cost, since a follow-up test can rule them out, though too many would cause worry and expense,
    so precision still matters to some extent.
  difficulty: 2
- key: precision-recall-recall-1
  concept: precision-recall
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does recall measure?
  options:
  - text: The share of real cases that were found
    correct: true
  - text: The share of flagged cases that were right
    note: That is precision.
  - text: The share of all answers that were right
    note: That is accuracy.
  reference_answer: Recall = TP / (TP + FN). Misses lower it.
  difficulty: 1
- key: precision-recall-recall-2
  concept: precision-recall
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can high accuracy be misleading for a rare condition?
  options:
  - text: Always answering "no" would score highly
    correct: true
  - text: Accuracy cannot be computed for rare conditions
    note: It can. The number just tells you little.
  - text: Rare conditions are always harder to detect
    note: Some are easy to detect. The trouble is that the common class dominates the score.
  reference_answer: The many true negatives swamp the few cases that matter.
  difficulty: 1
- key: precision-recall-apply-1
  concept: precision-recall
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A filter flags 50 emails as spam. 40 of them really are spam. It misses another 40 spam emails. What is
    its recall, in per cent?
  answer: 50
  tolerance: 0.1
  unit: '%'
  reference_answer: 'There are 80 spam emails in all, and it found 40: 40 / 80 = 50%. Its precision is 40 / 50 =
    80%.'
  difficulty: 2
- key: precision-recall-apply-2
  concept: precision-recall
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You raise the threshold for flagging fraud from 0.5 to 0.9. What will most likely happen?
  options:
  - text: Fewer false alarms, and more missed fraud
    correct: true
  - text: More false alarms, and less missed fraud
    note: That happens if you lower the threshold.
  - text: Fewer false alarms, and less missed fraud
    note: Moving the threshold trades one for the other. Improving both takes a better model.
  reference_answer: 'Only the surest cases are now flagged: precision tends to rise and recall falls.'
  difficulty: 3
- key: precision-recall-connect-1
  concept: precision-recall
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A start-up claims "99% accuracy" for detecting a disease that 1% of people have, tested on its own training
    data. What is the most complete criticism?
  options:
  - text: The data were seen in training, and always saying "healthy" would match it
    correct: true
  - text: The data were seen in training, but the figure would otherwise be impressive
    note: Even on new data, 99% is what you get by never detecting anybody.
  - text: Always saying "healthy" would match it, but the test data were fine
    note: Testing on training data tells you about memory, not about new patients.
  reference_answer: Ask for precision and recall on patients that the model has never seen, and preferably from
    another clinic.
  difficulty: 3
---

## The exam must be secret {#held-out-testing}
<!-- locator: Idea 1 -->
<!-- concept: held-out-testing -->
<!-- level: beginner -->

If the teacher hands out the exam questions a week early, the marks tell you nothing.

It is the same for a model. If it has seen the test questions during training, a high score means nothing.

So before you begin, put some of the data in an envelope and seal it. Train on the rest. Only at the very end do you open the envelope, and only once.

If you open it, tweak the model and test again, you are slowly teaching it the exam.

<!-- level: intermediate -->

Split the data into three:

- **Training set**: to fit the parameters
- **Validation set**: to choose between models and settings
- **Test set**: used once, to estimate how the final model will do

Why separate the last two? If you try 100 versions and keep the one that does best on the validation set, its score is partly luck. The test set gives a fresh judgement.

**Leakage** is when information about the answer slips into training. Common forms:

- The same patient's scans appear in both training and test.
- A feature is recorded only after the outcome, such as "date of discharge" for predicting recovery.
- For forecasting, a random split lets the model learn from the future. Split by time instead.

When a result looks too good to be true, look for a leak first.

<!-- level: advanced -->

Scores have sampling error. With accuracy $p$ on $n$ test examples, the standard error is about $\sqrt{p(1-p)/n}$. For 90% on 100 examples that is 3 points, so a rival with 92% may be no better. With little data, **k-fold cross-validation** lets each part take a turn as the validation set.

Models also learn shortcuts that hold within a dataset and nowhere else. Systems for detecting pneumonia from X-rays have been found to recognise which hospital the image came from. A random split does not reveal this, since the test set shares the shortcut. Testing on data from *another* source does.

Public benchmarks wear out too. When thousands of teams tune against one test set, it is no longer unseen. For large language models **contamination** is a serious problem, as the test questions may be somewhere in the training text.


## Two ways to be wrong {#precision-recall}
<!-- locator: Idea 2 -->
<!-- concept: precision-recall -->
<!-- level: beginner -->

Imagine a smoke alarm. It can fail in two ways. It can shriek at burnt toast (a **false alarm**), or stay silent in a real fire (a **miss**).

Make it more sensitive: fewer misses, more toast alarms. Make it less sensitive: the opposite. You cannot simply have less of both by turning the dial.

Which is worse? For a fire alarm, a miss. For a spam filter, a false alarm, because it could hide a job offer.

So "how accurate is it?" is the wrong first question. Ask: "What kind of mistakes does it make?"

<!-- level: intermediate -->

For a yes or no classifier, count four outcomes: true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN).

$$
\text{precision} = \frac{TP}{TP + FP} \qquad \text{recall} = \frac{TP}{TP + FN}
$$

- **Precision**: of those I flagged, how many were right?
- **Recall**: of the real cases, how many did I find?

**Accuracy misleads when cases are rare.** If 1 payment in 1,000 is fraud, a program that always says "not fraud" is 99.9% accurate and useless. Its recall is 0.

Most models give a score, and you choose the **threshold**. Raise it and you flag only the clearest cases: precision usually rises and recall falls. The right threshold depends on what each mistake costs.

<!-- level: advanced -->

The $F_1$ score, $\frac{2PR}{P + R}$, is the harmonic mean of the two. It is low if either is low. It weighs them equally, which is seldom what your problem wants: if you know the costs, minimise expected cost directly.

ROC curves plot recall against the false positive rate, $FP / (FP + TN)$, over all thresholds. With rare positives they can look splendid while precision is dreadful, because an enormous TN count hides the false alarms. Precision-recall curves are more revealing there.

Precision also depends on how common the condition is. A test with 99% recall and a 1% false positive rate, for a condition that affects 1 in 1,000, has a precision of about 9%. Move a model to a population with a different base rate and its precision changes, although the model does not. For decisions, check **calibration** as well: of the cases given 70%, do about 70% turn out to be positive?


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Machine Learning Crash Course: classification](https://developers.google.com/machine-learning/crash-course/classification), Google: thresholds, precision and recall, with sliders.
- [Dive into Deep Learning, chapter 4](https://d2l.ai/): classification and test sets.
