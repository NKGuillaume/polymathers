---
slug: how-models-improve
title: How models improve, and go too far
objectives:
- Carry out one step of gradient descent
- Recognise overfitting from two error curves
concepts:
- gradient-descent
- overfitting
exercises:
- key: gradient-descent-recall-1
  concept: gradient-descent
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In gradient descent, which way does each step go?
  options:
  - text: In the direction that lowers the loss
    correct: true
  - text: In a random direction, kept if it helps
    note: That is random search. Gradient descent uses the slope to choose the direction.
  - text: Straight to the lowest point
    note: It knows only the local slope, so it approaches in many steps.
  reference_answer: Each parameter moves against its slope.
  difficulty: 1
- key: gradient-descent-recall-2
  concept: gradient-descent
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The slope of the loss for a weight is positive. What should happen to that weight?
  options:
  - text: It should decrease a little
    correct: true
  - text: It should increase a little
    note: A positive slope means that increasing the weight raises the loss.
  - text: It should stay the same
    note: It would stay the same only if the slope were zero.
  reference_answer: 'Step against the slope: subtract the learning rate times the slope.'
  difficulty: 1
- key: gradient-descent-apply-1
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A weight is 5, the slope of the loss there is 4, and the learning rate is 0.5. What is the weight after
    one step?
  answer: 3
  tolerance: 0.001
  reference_answer: 5 - 0.5 × 4 = 3.
  difficulty: 2
- key: gradient-descent-apply-2
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The loss is $L(w) = (w - 3)^2$, with slope $2(w - 3)$. Start from $w = 4$ with a learning rate of 1. What
    is $w$ after two steps?
  answer: 4
  tolerance: 0.001
  reference_answer: The first step gives 4 - 2 = 2, and the second gives 2 + 2 = 4. The rate is too large, so it
    jumps back and forth across the minimum at 3 for ever.
  difficulty: 3
- key: overfitting-recall-1
  concept: overfitting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is overfitting?
  options:
  - text: Learning quirks of the training examples
    correct: true
  - text: Training on more data than the model can store
    note: More data usually reduces overfitting.
  - text: Being too simple to capture the pattern
    note: That is underfitting.
  reference_answer: It shows as low training error and high error on new examples.
  difficulty: 1
- key: overfitting-recall-2
  concept: overfitting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which sign suggests that training should stop?
  options:
  - text: Validation error starts to rise
    correct: true
  - text: Training error is still falling
    note: Training error may fall for ever, even while the model gets worse on new data.
  - text: Training error reaches the validation error
    note: When the two are close, the model is not overfitting.
  reference_answer: Rising validation error means that further fitting is memorising.
  difficulty: 1
- key: overfitting-apply-1
  concept: overfitting
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model has 30% training error and 31% validation error, on a task people do with 2% error. What is the
    best next step?
  options:
  - text: Use a more flexible model or better features
    correct: true
  - text: Collect far more data of the same kind
    note: The two errors are nearly equal, so the model is not short of data. It cannot fit what it has.
  - text: Add regularisation
    note: That restrains a model that is too flexible. This one is not flexible enough.
  reference_answer: 'Both errors are high and close together: underfitting.'
  difficulty: 2
- key: overfitting-apply-2
  concept: overfitting
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Four models have these training and validation errors. Which would you choose?
  options:
  - text: 6% and 8%
    correct: true
  - text: 1% and 15%
    note: The best training error, but it does much worse on new data. It has memorised.
  - text: 5% and 9%
    note: Slightly better in training, but slightly worse where it matters.
  - text: 12% and 13%
    note: The gap is small, but both errors are higher than they need be.
  reference_answer: Choose by validation error, because it estimates how the model will do on new cases.
  difficulty: 3
- key: overfitting-connect-1
  concept: overfitting
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: During training the loss on the training set falls smoothly for hours, while validation loss falls and
    then climbs. What is the best reading?
  options:
  - text: Training works, but is now memorising
    correct: true
  - text: The learning rate is too large, as the loss is climbing
    note: Then the training loss would jump about or climb. It is falling smoothly.
  - text: Gradient descent has stopped working
    note: 'It is doing what it was told: lowering the training loss.'
  reference_answer: Minimising training loss is only a means. Once the two curves separate, go back to the model
    at the lowest validation loss.
  difficulty: 3
- key: gradient-descent-do-1
  concept: gradient-descent
  kind: check
  dimension: application
  format: order
  prompt: Put one step of gradient descent in order.
  items:
  - Measure how wrong the model is now
  - Work out which way the loss slopes
  - Change each weight a little, downhill
  - Measure again and repeat
  reference_answer: 'It is walking downhill in fog: feel the slope, take a small step, feel again.'
  difficulty: 2
- key: gradient-descent-do-2
  concept: gradient-descent
  kind: check
  dimension: application
  format: sort
  prompt: What happens with each step size?
  groups:
    Far too small:
    - Learning takes a very long time
    - The loss barely moves
    Far too big:
    - You leap past the valley
    - The loss jumps up and down
  reference_answer: The step size is called the learning rate. A good one is big enough to move and small enough
    not to overshoot.
  difficulty: 2
- key: gradient-descent-solve-3
  concept: gradient-descent
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The slope of the loss for one weight is positive. Complete the reasoning.
  text: A positive slope means that raising the weight makes the loss go {{up}}. So the step should make the weight
    {{smaller}}. That moves the loss {{down}}.
  decoys:
  - larger
  - sideways
  reference_answer: Gradient descent always steps against the slope.
  difficulty: 2
- key: overfitting-do-1
  concept: overfitting
  kind: check
  dimension: application
  format: sort
  prompt: Which sign belongs to which model?
  groups:
    Overfitting:
    - Perfect on training data, poor on new data
    - It has memorised accidents in the examples
    Learning well:
    - Nearly as good on new data as on training data
    - It has picked up the general pattern
  reference_answer: The gap between old and new examples is the sign to look for.
  difficulty: 2
- key: overfitting-do-2
  concept: overfitting
  kind: check
  dimension: application
  format: fix
  prompt: One line of this advice about overfitting is wrong. Find it and fix it.
  lines:
  - Compare the scores on training data and on new data.
  - A big gap suggests overfitting.
  - Making the model more flexible usually closes the gap.
  - What counts is how it does on new examples.
  wrong: 2
  fix: More varied examples usually help to close the gap.
  decoys:
  - Testing on the training data closes the gap.
  - Training for longer always closes the gap.
  reference_answer: A more flexible model can memorise even more. More varied examples make memorising harder and
    the real pattern easier to find.
  difficulty: 2
- key: overfitting-solve-3
  concept: overfitting
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A model keeps training for a very long time. Put the usual story in order.
  items:
  - It is poor on both old and new examples
  - It improves on both
  - It keeps improving on old examples, but gets worse on new ones
  reference_answer: The best moment to stop is just before the new examples start to get worse.
  difficulty: 2
- key: gradient-descent-distinguish-1
  concept: gradient-descent
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three ways to find good weights. Which is each?
  groups:
    Gradient descent:
    - The slope is -6, so w is raised
    - Take 0.1 × slope from each weight
    Random search:
    - Nudge w by chance, keep what helps
    - Draw 50 random w and keep the best
    Try every value:
    - Test w = 0, 0.01, 0.02 and so on to 10
    - Test all pairs from two fixed lists
  replies:
  - piece: The slope is -6, so w is raised
    note: The sign of the slope sets the direction.
  - piece: Take 0.1 × slope from each weight
    note: That is the update rule itself.
  - piece: Nudge w by chance, keep what helps
    note: The direction is a guess, tested afterwards.
  - piece: Draw 50 random w and keep the best
    note: The values are picked by chance, with no slope.
  - piece: Test w = 0, 0.01, 0.02 and so on to 10
    note: Every value on a fixed list is measured.
  - piece: Test all pairs from two fixed lists
    note: Nothing is left to chance or to slope.
  reference_answer: Only gradient descent uses the slope to decide which way to move.
  difficulty: 3
- key: gradient-descent-transfer-1
  concept: gradient-descent
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You fit a price rule $y = wx$ to one sale, $x = 3$ and $y = 12$. The loss is $(wx - 12)^2$ with $x = 3$. Start at $w = 1$ with a learning rate of 0.05. What is $w$ after one step?
  answer: 3.7
  tolerance: 0.001
  reference_answer: The slope is 2 × (wx − y) × x = 2 × (3 − 12) × 3 = −54. So w = 1 − 0.05 × (−54) = 3.7.
  difficulty: 3
- key: overfitting-distinguish-1
  concept: overfitting
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What has gone wrong with each model?
  groups:
    Overfitting:
    - Error 1% in training, 19% on unseen
    - Curve through every point, then poor
    Underfitting:
    - Error 30% in training, 31% on unseen
    - A straight line for clearly bent data
    The world changed:
    - Good on unseen data, poor a year on
    - Fails after a new camera is fitted
  replies:
  - piece: Error 1% in training, 19% on unseen
    note: It learned the examples, not the pattern.
  - piece: Curve through every point, then poor
    note: It bent to fit the accidents in the training points.
  - piece: Error 30% in training, 31% on unseen
    note: It cannot even fit what it was shown.
  - piece: A straight line for clearly bent data
    note: The model is too simple for the pattern.
  - piece: Good on unseen data, poor a year on
    note: It passed on fresh examples of the same time. Later cases differ.
  - piece: Fails after a new camera is fitted
    note: It worked before. The inputs are no longer like the examples.
  reference_answer: Overfitting shows from the start on unused examples. Underfitting shows even on the training set. A shift comes later, when the world changes.
  difficulty: 3
- key: overfitting-transfer-1
  concept: overfitting
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: This script picks which saved model to use. `train` and `val` hold the error of each on the training and validation sets. It should pick the one likely to do best on new cases. Fix the line.
  code: true
  lines:
  - rounds = [2, 4, 8, 16, 32]
  - train = [28, 14, 9, 4, 1]
  - val = [29, 17, 12, 15, 22]
  - keep = rounds[train.index(min(train))]
  wrong: 3
  fix: keep = rounds[val.index(min(val))]
  decoys:
  - keep = val.index(min(val))
  - keep = rounds[val.index(max(val))]
  replies:
  - piece: keep = val.index(min(val))
    note: That is a position in the list, 2, not a number of rounds.
  - piece: keep = rounds[val.index(max(val))]
    note: That keeps the model with the highest validation error.
  reference_answer: Training error nearly always favours the longest training. Validation error is the estimate for new cases.
  difficulty: 3
---

## Walk downhill {#gradient-descent}
<!-- locator: Idea 1 -->
<!-- concept: gradient-descent -->
<!-- level: beginner -->

You are on a foggy hillside and want to reach the valley. You cannot see it. But you can feel which way the ground slopes under your feet.

So you take a small step downhill. Feel again. Step again.

This is how most AI learns. The height is the loss, meaning how wrong the model is. Each step changes the settings a little, in the direction that lowers it.

The size of the step matters. Too small, and it takes for ever. Too big, and you leap right over the valley and up the far side.

<!-- level: intermediate -->

The slope of the loss with respect to a parameter $w$ is the derivative $\frac{dL}{dw}$. If it is positive, increasing $w$ increases the loss, so we should decrease $w$. This gives the update rule:

$$
w_{\text{new}} = w - \eta \frac{dL}{dw}
$$

Here $\eta$ is the **learning rate**.

Take $L(w) = (w - 3)^2$, whose slope is $2(w - 3)$. Start at $w = 0$ with $\eta = 0.1$. The slope is $-6$, so $w$ becomes $0 + 0.6 = 0.6$. It has moved towards 3, where the loss is lowest.

With millions of parameters the principle is the same. The **gradient** is the list of all the slopes, and every parameter takes its step at once. Usually each step uses a small random **batch** of examples, which is quicker and good enough. This is **stochastic** gradient descent.

<!-- level: advanced -->

The gradient points in the direction of steepest increase, so its negative is locally the best direction to go. "Locally" is the catch: the rule comes from a linear approximation, valid only for small steps. For a quadratic loss with curvature $c$, gradient descent converges only if $\eta < 2/c$. Where curvature differs greatly between directions, it zigzags across narrow valleys. Momentum and adaptive methods such as Adam reduce this.

Neural network losses are not convex, so a global minimum is not guaranteed. In practice this is less of a problem than was feared. In high dimensions most points with zero gradient are saddles and not poor local minima, and large networks have many solutions of similar quality.

The noise from small batches is not merely the price of speed. There is evidence that it steers training towards solutions that generalise better, although why is still being studied.


## Learning too well {#overfitting}
<!-- locator: Idea 2 -->
<!-- concept: overfitting -->
<!-- level: beginner -->

One student understands the subject. Another memorises last year's exam answers. On last year's exam, the second one scores 100%.

On this year's exam, the first does far better.

A model can memorise too. If it is very flexible and has few examples, it learns every quirk, including the accidents. It looks brilliant on the examples it has seen and fails on new ones. This is **overfitting**.

The goal was never to do well on the old examples. It was to do well on the next one.

<!-- level: intermediate -->

Compare two errors:

- **Training error**, on the examples used for learning
- **Validation error**, on examples kept aside

What the pair tells you:

- Both high: **underfitting**. The model is too simple or not trained enough.
- Training low, validation high: **overfitting**.
- Both low and close: good.

During training, both usually fall at first. If validation error then starts to rise while training error goes on falling, the model has begun to memorise.

**Example.** A model is measured after 1, 5, 10 and 20 rounds of training:

| rounds | 1 | 5 | 10 | 20 |
| --- | --- | --- | --- | --- |
| training error | 30% | 12% | 6% | 1% |
| validation error | 32% | 15% | 11% | 19% |

After 20 rounds the training error looks best, but new examples go worse than at 10. The model has begun to memorise. Of these four, keep the version from round 10.

Remedies: get more data, use a simpler model, stop early (**early stopping**), or penalise large weights (**regularisation**). More data is often the best, because accidents do not repeat but real patterns do.

<!-- level: advanced -->

The classical account splits expected error into **bias** (the model is too rigid to express the truth), **variance** (it depends too much on which sample it happened to see) and irreducible noise. Added flexibility lowers bias and raises variance, which gives a U-shaped validation curve.

Modern networks do not fit neatly. Many have enough parameters to memorise random labels, yet they generalise well on real ones. As model size grows past the point where training data can be fitted exactly, test error may fall *again*: **double descent**. Part of the explanation seems to be that among all the solutions that fit, gradient descent tends to find comparatively simple ones.

So counting parameters is a poor measure of effective complexity. The practical advice survives, though: watch the error on held-out data, not the theory.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dive into Deep Learning, chapters 3 and 12](https://d2l.ai/): generalisation, and optimisation.
- Understanding the Derivative, the mathematics pathway here on Polymathers: the calculus behind this lesson.
