---
slug: learning-from-examples
title: Learning from examples
objectives:
- Tell learning from examples apart from following written rules
- Work out a mean squared error by hand
concepts:
- supervised-learning
- loss-function
exercises:
- key: supervised-learning-recall-1
  concept: supervised-learning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes learning "supervised"?
  options:
  - text: Each training example comes with the right answer
    correct: true
  - text: A person watches while the program trains
    note: No one need be there. The "supervision" is in the labels.
  - text: The model is corrected by its users after release
    note: That can happen, but it is not what the word means.
  reference_answer: The labels show the model what it should have said.
  difficulty: 1
- key: supervised-learning-recall-2
  concept: supervised-learning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does training a model change?
  options:
  - text: Its parameters
    correct: true
  - text: Its training examples
    note: The examples are fixed. The model is adjusted to fit them.
  - text: The question that it answers
    note: People choose the question before training begins.
  reference_answer: Training looks for parameter values that make predictions match the labels.
  difficulty: 1
- key: supervised-learning-apply-1
  concept: supervised-learning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which of these is a regression problem?
  options:
  - text: Predicting how many minutes a delivery will take
    correct: true
  - text: Deciding whether a review is positive or negative
    note: The answer is a category, so this is classification.
  - text: Sorting customers into groups with no labels given
    note: There are no right answers to learn from, so it is unsupervised.
  reference_answer: The answer is a number on a scale.
  difficulty: 2
- key: supervised-learning-apply-2
  concept: supervised-learning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model that predicts house prices from sales in 2010 does badly in 2026. What is the most likely cause?
  options:
  - text: What drives prices has changed
    correct: true
  - text: The model has worn out through use
    note: Parameters do not wear out. The world changed around them.
  - text: The model was never any good
    note: It may have been excellent for 2010. The trouble is using it on different conditions.
  reference_answer: This is distribution shift. The past examples no longer represent present cases.
  difficulty: 3
- key: loss-function-recall-1
  concept: loss-function
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the loss tell you?
  options:
  - text: How wrong the model's predictions are
    correct: true
  - text: How much data the model has lost
    note: The word is used here in the sense of a penalty, not of losing something.
  - text: How long training will take
    note: Time depends on the size of the model, the data and the hardware.
  reference_answer: A lower loss means predictions closer to the true answers.
  difficulty: 1
- key: loss-function-recall-2
  concept: loss-function
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does mean squared error react strongly to one very bad prediction?
  options:
  - text: Squaring makes large errors count far more
    correct: true
  - text: It ignores the small errors
    note: Small errors are included. They are just outweighed.
  - text: It counts errors above the true value twice
    note: Errors above and below are treated the same.
  reference_answer: An error of 10 adds 100, whereas ten errors of 1 add only 10 in all.
  difficulty: 1
- key: loss-function-apply-1
  concept: loss-function
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The true values are 2, 4 and 9. A model predicts 3, 4 and 7. What is the mean squared error? Give two
    decimal places.
  answer: 1.67
  tolerance: 0.01
  reference_answer: The errors are 1, 0 and -2, and their squares are 1, 0 and 4. The mean is 5 / 3, or about 1.67.
  difficulty: 2
- key: loss-function-apply-2
  concept: loss-function
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two models each make three predictions. Model A's errors are 2, 2, 2. Model B's errors are 0, 0, 5. Which
    has the lower mean squared error?
  options:
  - text: A
    correct: true
  - text: B
    note: B has the smaller total error (5 against 6), but its squares add up to 25, against 12 for A.
  - text: They are equal
    note: Their total errors are close, but squaring separates them.
  reference_answer: 'A: (4 + 4 + 4) / 3 = 4. B: 25 / 3, or about 8.3. By mean *absolute* error, B would win, so
    the choice of loss matters.'
  difficulty: 3
- key: loss-function-connect-1
  concept: loss-function
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A hospital has data on past patients and wants to predict how many days a new one will stay. A few past
    stays lasted over a year. Which setup fits best?
  options:
  - text: Regression, with absolute error to limit the pull of rare long stays
    correct: true
  - text: Classification, with the number of days as categories
    note: Then 5 days and 6 days would be as different as 5 and 300.
  - text: Regression, with squared error to limit the pull of rare long stays
    note: Squaring does the opposite. It makes those few stays dominate.
  reference_answer: The answer is a number, so this is regression. Absolute error treats outliers more gently.
  difficulty: 3
- key: supervised-learning-do-1
  concept: supervised-learning
  kind: check
  dimension: application
  format: order
  prompt: Put the steps of supervised learning in order.
  items:
  - Collect examples with the right answers attached
  - The model guesses an answer for each one
  - Compare the guesses with the right answers
  - Adjust the model so that it is less wrong
  - Try it on an example it has never seen
  reference_answer: The answers do the supervising. The last step shows whether it learned a pattern or only the
    examples.
  difficulty: 2
- key: supervised-learning-do-2
  concept: supervised-learning
  kind: check
  dimension: application
  format: sort
  prompt: You want to train a model to spot spam. Which data could it learn from in a supervised way?
  groups:
    Has the answers:
    - Emails marked "spam" or "not spam"
    - Messages that users moved to the spam folder
    No answers:
    - A million unread emails
    - A list of email addresses
  reference_answer: Supervised learning needs the right answer next to each example.
  difficulty: 2
- key: supervised-learning-solve-3
  concept: supervised-learning
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the plan for a model that predicts house prices.
  text: The {{input}} is the size and place of the house. The {{label}} is the price it sold for. The goal is to
    predict well for houses that are {{new}}.
  decoys:
  - loss
  - old
  - rule
  reference_answer: The label is the known answer. A model is useful only if it works on cases it has not seen.
  difficulty: 2
- key: loss-function-do-1
  concept: loss-function
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea of loss.
  text: The loss is one number that says how {{wrong}} the model was. Learning means changing the settings so that
    it goes {{down}}. A perfect round scores {{zero}}.
  decoys:
  - fast
  - up
  - one hundred
  reference_answer: Unlike marks in an exam, a loss is better when it is smaller.
  difficulty: 2
- key: loss-function-do-2
  concept: loss-function
  kind: check
  dimension: application
  format: order
  prompt: The right answer is 10. Put these guesses in order, from the smallest loss to the biggest.
  items:
  - '10'
  - '11'
  - '7'
  - '20'
  reference_answer: 'The loss grows with the distance from the right answer: 0, 1, 3, then 10 away.'
  difficulty: 2
- key: loss-function-solve-3
  concept: loss-function
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A company tells a system to raise one number. What does the machine chase, and what did the company hope
    for?
  groups:
    What it chases:
    - Minutes spent on the app
    - Clicks on a headline
    What was hoped for:
    - People enjoying the app
    - Readers who are well informed
  reference_answer: A machine follows the number you give it, even when that number and your real goal come apart.
  difficulty: 2
- key: supervised-learning-distinguish-1
  concept: supervised-learning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which kind of learning is each one?
  groups:
    Supervised:
    - X-rays, each marked broken or not
    - Old flats with the rent each one got
    Unsupervised:
    - Untagged songs to split into groups
    - Spot odd entries in unmarked logs
    Reinforcement:
    - A game player learns from its score
    - A robot is rewarded for staying up
  replies:
  - piece: X-rays, each marked broken or not
    note: Every input comes with its right answer.
  - piece: Old flats with the rent each one got
    note: The rent is the label for each flat.
  - piece: Untagged songs to split into groups
    note: No groups are given. The structure has to be found.
  - piece: Spot odd entries in unmarked logs
    note: Nobody says which entries are odd.
  - piece: A game player learns from its score
    note: It acts, and a reward tells it how well that went.
  - piece: A robot is rewarded for staying up
    note: It learns from the results of its own actions.
  reference_answer: 'Ask what the learner is given: right answers, no answers, or rewards for what it did.'
  difficulty: 3
- key: supervised-learning-transfer-1
  concept: supervised-learning
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: '`predict` should give a new fruit the label of the training example closest to it in width, in centimetres. Fix the line.'
  code: true
  lines:
  - seen = [(3, "plum"), (8, "apple"), (20, "melon")]
  - 'def predict(cm):'
  - '    near = min(seen, key=lambda e: abs(e[0] - cm))'
  - '    return near[0]'
  wrong: 3
  fix: '    return near[1]'
  decoys:
  - '    return near'
  - '    return seen[0][1]'
  replies:
  - piece: '    return near'
    note: That gives back the whole example, width and all, not a label.
  - piece: '    return seen[0][1]'
    note: That answers with the first example's label, whatever the width.
  reference_answer: The closest example lends the new case its label. The width was only used to find it.
  difficulty: 3
- key: loss-function-distinguish-1
  concept: loss-function
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: '`loss` must be the **mean squared error**. As written it only counts how many guesses are wrong, so a near miss costs as much as a wild one. Fix the line.'
  code: true
  lines:
  - 'def loss(guess, true):'
  - '    errors = [g != t for g, t in zip(guess, true)]'
  - '    return sum(e * e for e in errors) / len(errors)'
  wrong: 1
  fix: '    errors = [g - t for g, t in zip(guess, true)]'
  decoys:
  - '    errors = [abs(g - t) > 1 for g, t in zip(guess, true)]'
  - '    errors = [sum(guess) - sum(true)]'
  replies:
  - piece: '    errors = [abs(g - t) > 1 for g, t in zip(guess, true)]'
    note: This still counts misses. It only forgives the small ones.
  - piece: '    errors = [sum(guess) - sum(true)]'
    note: Errors above and below cancel in the totals before anything is squared.
  reference_answer: Squared error needs how far off each guess is, not just whether it is off.
  difficulty: 3
- key: loss-function-transfer-1
  concept: loss-function
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A baker scores a daily plan: each unsold loaf costs 1 and each customer turned away costs 4. Demand on four days was 18, 23, 20 and 25 loaves. What is the total loss of baking 23 loaves every day?'
  answer: 16
  tolerance: 0
  reference_answer: 'Unsold: 5 + 0 + 3 + 0 = 8. Turned away: 2, on the last day. The loss is 8 × 1 + 2 × 4 = 16.'
  difficulty: 3
---

## Show, don't tell {#supervised-learning}
<!-- locator: Idea 1 -->
<!-- concept: supervised-learning -->
<!-- level: beginner -->

Try to write down exact rules for telling a cat from a dog in a photo. Pointed ears? Some dogs have those. You will give up fairly soon.

Yet a small child learns it from examples: "That's a cat. That's a dog."

Supervised learning does the same. We give a computer thousands of photos, each with the right answer attached. It adjusts itself until its answers match. Then we show it a photo it has never seen.

We do not write the rules. We supply examples and let the machine find a pattern that works.

<!-- level: intermediate -->

In **supervised learning** each example is a pair: an input described by **features** $x$, and a known answer, the **label** $y$.

We choose a **model**, which is a family of functions with adjustable **parameters**, and training picks the parameters that fit the examples. The simplest is a line:

$$
\hat{y} = wx + b
$$

Here $w$ and $b$ are the parameters and $\hat{y}$ is the prediction.

- **Regression** predicts a number, such as a price.
- **Classification** predicts a category, such as spam or not spam.

Other kinds: **unsupervised** learning looks for structure without labels, such as groups of similar customers. **Reinforcement** learning learns from rewards while acting.

<!-- level: advanced -->

Every learner needs assumptions, its **inductive bias**. Any finite set of points can be fitted by infinitely many functions, and the data cannot say which is right in between. A linear model assumes straight lines; a convolutional network assumes that a pattern means the same wherever it appears in an image. The "no free lunch" theorems make this precise: averaged over all conceivable problems, no learner beats any other. Learning works because real problems are not arbitrary.

The usual theory assumes that training and future examples are drawn independently from the same distribution. In practice they drift: fashions change, sensors age, and people react to the model itself. This is **distribution shift**, a leading cause of failure after launch.

Labels deserve doubt as well. They are often a stand-in for what we care about ("arrested" for "committed a crime"), and the model learns the stand-in, faithfully.


## A score for being wrong {#loss-function}
<!-- locator: Idea 2 -->
<!-- concept: loss-function -->
<!-- level: beginner -->

To get better at darts, you need to see where the darts land. "Bad" is not helpful. "Ten centimetres to the left" is.

A model needs the same. After each round of guesses we work out one number that says how wrong it was. This number is the **loss**. Big means bad. Zero means perfect.

Learning is then simple to describe: change the settings so that the number goes down.

But be careful what you count. The machine will chase exactly the number you give it, not the one you meant.

<!-- level: intermediate -->

A **loss function** turns predictions and true answers into one number. For regression the usual choice is **mean squared error**:

$$
\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (\hat{y}_i - y_i)^2
$$

Say the true values are 3 and 5 and the predictions are 4 and 8. The errors are 1 and 3, the squares are 1 and 9, and the MSE is $10 / 2 = 5$.

Squaring does two things. Errors above and below count alike, and large errors count much more than small ones. One wild error can dominate, so when the data have outliers, **mean absolute error** may serve better.

For classification, models usually give a probability, and the loss is **cross-entropy**: the penalty is small if the right answer was given a high probability, and huge if the model was confident and wrong.

<!-- level: advanced -->

These choices are not arbitrary. Minimising squared error is maximum likelihood if the noise is Gaussian, and leads to predicting the *mean* of $y$ given $x$. Absolute error corresponds to Laplace noise and predicts the *median*. Cross-entropy is maximum likelihood for categories, $-\log p(\text{correct class})$, and is a *proper* scoring rule: a model does best by reporting its honest probabilities.

Accuracy is seldom used as the loss itself, though it may be what we care about. It is flat almost everywhere, since a tiny change in a weight usually changes no decision, so its slope gives training nothing to follow. We train on a smooth substitute and report accuracy.

The gap between the two is a case of **Goodhart's law**: when a measure becomes a target, it stops being a good measure. A feed trained to maximise clicks learns to provoke, because that is what it was paid for.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dive into Deep Learning, chapters 1 and 3](https://d2l.ai/): what learning is, and linear regression from scratch. Free online.
- [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course), Google: a free introduction with interactive figures.
