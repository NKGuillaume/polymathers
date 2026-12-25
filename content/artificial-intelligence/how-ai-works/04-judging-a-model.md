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
- key: held-out-testing-do-1
  concept: held-out-testing
  kind: check
  dimension: application
  format: order
  prompt: Put these steps in order, so that the final score can be trusted.
  items:
  - Seal part of the data away as a test set
  - Train the model on the rest
  - Choose and tune your settings without the test set
  - Open the test set once and report the score
  reference_answer: The test set is a secret exam. It stays honest only if nothing you did was shaped by it.
  difficulty: 2
- key: held-out-testing-do-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: sort
  prompt: Is each of these fair, or does it leak the exam?
  groups:
    Fair:
    - Tuning on a separate validation set
    - Testing once at the end
    Leaks the exam:
    - Testing, tweaking, then testing again
    - The same photo in both the training and test sets
  reference_answer: Anything that lets the test data shape the model makes the score look better than it is.
  difficulty: 2
- key: held-out-testing-solve-3
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team claims 99% accuracy. Find the step that makes the claim unsafe, and fix it.
  lines:
  - They collected 10,000 labelled photos.
  - They trained on all 10,000.
  - They tested on 2,000 of the photos.
  - They reported 99%.
  wrong: 1
  fix: They set 2,000 aside and trained on the other 8,000.
  decoys:
  - They trained on all 10,000 twice.
  - They removed the labels first.
  reference_answer: The test photos had already been seen in training, so 99% could be pure memory.
  difficulty: 2
- key: precision-recall-do-1
  concept: precision-recall
  kind: check
  dimension: application
  format: sort
  prompt: A smoke alarm can be wrong in two ways. Sort the cases.
  groups:
    False alarm:
    - It rings for burnt toast
    - A good email is sent to spam
    Miss:
    - It stays silent in a real fire
    - A medical scan overlooks a tumour
  reference_answer: A false alarm says yes when the truth is no. A miss says no when the truth is yes.
  difficulty: 2
- key: precision-recall-do-2
  concept: precision-recall
  kind: check
  dimension: application
  format: blanks
  prompt: You turn up an alarm's sensitivity. What happens?
  text: There are {{fewer}} misses and {{more}} false alarms. To cut both, you need a {{better detector}}, not a
    different setting.
  decoys:
  - 'no'
  - the same number of
  - louder bell
  reference_answer: The dial trades one mistake for the other. It cannot remove both.
  difficulty: 2
- key: precision-recall-solve-3
  concept: precision-recall
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A test flags 10 people. 8 of them are ill. There are 16 ill people in total. Fill in the numbers.
  text: Precision, the share of flagged people who are ill, is {{8 out of 10}}. Recall, the share of ill people
    who were flagged, is {{8 out of 16}}.
  decoys:
  - 10 out of 16
  - 2 out of 10
  reference_answer: Precision looks at the flags. Recall looks at everyone who should have been flagged.
  difficulty: 3
- key: held-out-testing-distinguish-1
  concept: held-out-testing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of the three sets is each line about?
  groups:
    Training:
    - Gradient descent lowers loss on it
    - The weights are fitted to it
    Validation:
    - Three learning rates are compared on it
    - It tells you when to stop training
    Test:
    - It gives the final figure you report
    - Nothing is chosen after you see it
  replies:
  - piece: Gradient descent lowers loss on it
    note: Fitting the weights is the training set's job.
  - piece: The weights are fitted to it
    note: These are the examples the model learns from.
  - piece: Three learning rates are compared on it
    note: Choosing settings is what validation is for.
  - piece: It tells you when to stop training
    note: Stopping is a choice, so it uses validation data.
  - piece: It gives the final figure you report
    note: It is kept unseen so that this figure is fair.
  - piece: Nothing is chosen after you see it
    note: A choice based on it would turn it into validation data.
  reference_answer: Weights are fitted on training data, choices are made on validation data, and the test set only reports.
  difficulty: 3
- key: held-out-testing-transfer-1
  concept: held-out-testing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A model should understand speakers it has never heard. `held` names the speakers kept for testing. All other recordings are for training. Fix the line.
  code: true
  lines:
  - rows = [("ana", 1), ("bo", 2), ("ana", 3), ("cy", 4)]
  - held = {"ana"}
  - test = [r for r in rows if r[0] in held]
  - train = rows
  wrong: 3
  fix: train = [r for r in rows if r[0] not in held]
  decoys:
  - train = [r for r in rows if r[1] not in held]
  - train = [r for r in rows if r not in test[:1]]
  replies:
  - piece: train = [r for r in rows if r[1] not in held]
    note: '`r[1]` is the recording number, never a name, so nothing is left out.'
  - piece: train = [r for r in rows if r not in test[:1]]
    note: Only one of Ana's recordings is removed. The other still leaks her voice.
  reference_answer: Splitting by speaker keeps every test voice new.
  difficulty: 3
- key: precision-recall-distinguish-1
  concept: precision-recall
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A spam filter is checked. Which measure answers each question?
  groups:
    Precision:
    - How much of the spam folder is spam?
    - Can I trust a spam flag?
    Recall:
    - How much of all spam was caught?
    - What share of spam slips through?
    Accuracy:
    - What share of all emails went right?
    - What share of all calls were wrong?
  replies:
  - piece: How much of the spam folder is spam?
    note: The share is taken out of what was flagged.
  - piece: Can I trust a spam flag?
    note: It asks how often a flag is right.
  - piece: How much of all spam was caught?
    note: The share is taken out of the real spam.
  - piece: What share of spam slips through?
    note: That is the share of real spam missed, which is 1 minus recall.
  - piece: What share of all emails went right?
    note: Every email counts, spam or not.
  - piece: What share of all calls were wrong?
    note: That is 1 minus accuracy, over every email.
  reference_answer: 'Look at what each share is taken out of: the flagged emails, the real spam, or everything.'
  difficulty: 3
- key: precision-recall-transfer-1
  concept: precision-recall
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A factory camera flags faulty parts with a precision of 80% and a recall of 60%. A batch holds 200 faulty parts. How many parts do you expect it to flag in all?
  answer: 150
  tolerance: 0
  unit: parts
  reference_answer: It finds 60% of 200, which is 120. Those 120 are 80% of its flags, so it flags 150.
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
