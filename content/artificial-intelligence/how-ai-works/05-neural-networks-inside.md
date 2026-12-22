---
slug: neural-networks-inside
title: Inside a neural network
objectives:
- Compute the output of one artificial neuron
- Explain in words what backpropagation works out
concepts:
- neural-networks
- backpropagation
exercises:
- key: neural-networks-explain
  concept: neural-networks
  kind: check
  dimension: comprehension
  prompt: Why does a neural network need a nonlinear activation function between its layers?
  rubric:
  - criterion: Collapse
    weight: 0.5
    description: Says stacked linear layers equal one linear layer
  - criterion: Benefit
    weight: 0.5
    description: Says nonlinearity allows more complex patterns
  reference_answer: Without one, each layer only takes weighted sums, and weighted sums of weighted sums are still
    weighted sums. So the whole network would be no more powerful than a single linear layer. The nonlinear step
    lets it represent curved boundaries and combinations of features.
  difficulty: 2
- key: neural-networks-recall-1
  concept: neural-networks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a single artificial neuron do first with its inputs?
  options:
  - text: Takes their weighted sum
    correct: true
  - text: Stores them for later
    note: A basic unit has no memory. It computes from the present inputs.
  - text: Compares each with the right answer
    note: That happens only at the output, when the loss is computed.
  reference_answer: A weighted sum plus a bias, then the activation function.
  difficulty: 1
- key: neural-networks-recall-2
  concept: neural-networks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What changes when a neural network learns?
  options:
  - text: Its weights and biases
    correct: true
  - text: Its number of layers
    note: In ordinary training the design is fixed by people beforehand.
  - text: Its activation functions
    note: These too are normally chosen beforehand.
  reference_answer: Learning finds values for the weights and biases that make the loss small.
  difficulty: 1
- key: neural-networks-apply-1
  concept: neural-networks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A ReLU unit has weights 2 and -1 and bias -3. Its inputs are 4 and 1. What does it output?
  answer: 4
  tolerance: 0.001
  reference_answer: 2 × 4 + (-1) × 1 - 3 = 8 - 1 - 3 = 4. It is positive, so ReLU passes it on unchanged.
  difficulty: 2
- key: neural-networks-apply-2
  concept: neural-networks
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The same unit (weights 2 and -1, bias -3, ReLU) now gets inputs 1 and 5. What does it output?
  answer: 0
  tolerance: 0.001
  reference_answer: 2 - 5 - 3 = -6. ReLU turns negative values into 0.
  difficulty: 3
- key: backpropagation-explain
  concept: backpropagation
  kind: check
  dimension: comprehension
  prompt: What does backpropagation compute, and how does it differ from gradient descent?
  rubric:
  - criterion: Computes slopes
    weight: 0.5
    description: Says it finds the effect of each weight on the loss, working backwards
  - criterion: Uses slopes
    weight: 0.5
    description: Says gradient descent is the step that updates the weights
  reference_answer: Backpropagation computes how much the loss would change with each weight, by working backwards
    from the output with the chain rule. Gradient descent then uses those slopes to change the weights a little
    in the direction that lowers the loss.
  difficulty: 2
- key: backpropagation-recall-1
  concept: backpropagation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does backpropagation work out?
  options:
  - text: The slope of the loss for every weight
    correct: true
  - text: The best value for every weight
    note: It gives only directions for a small step. Good values take many steps to reach.
  - text: The prediction for a new input
    note: That is the forward pass.
  reference_answer: The slopes say how each weight affected the error.
  difficulty: 1
- key: backpropagation-recall-2
  concept: backpropagation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which rule of calculus does backpropagation rely on?
  options:
  - text: The chain rule
    correct: true
  - text: The product rule
    note: This may appear in a local slope, but what links layer to layer is the chain rule.
  - text: The fundamental theorem of calculus
    note: That connects slopes and areas. No areas are needed here.
  reference_answer: A network is functions inside functions, which is just what the chain rule deals with.
  difficulty: 1
- key: backpropagation-apply-1
  concept: backpropagation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The loss changes by 3 per unit of $a$, and $a$ changes by 2 per unit of $w$. What is the slope of the
    loss with respect to $w$?
  answer: 6
  tolerance: 0.001
  reference_answer: 'By the chain rule, multiply along the path: 3 × 2 = 6.'
  difficulty: 2
- key: backpropagation-apply-2
  concept: backpropagation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a chain of 5 layers, each has a local slope of 0.2. By what factor is the signal multiplied on its
    way back through all of them?
  answer: 0.00032
  tolerance: 5.0e-06
  reference_answer: '$0.2^5 = 0.00032$. The first layers receive almost no signal and hardly learn: the vanishing
    gradient problem.'
  difficulty: 3
- key: backpropagation-connect-1
  concept: backpropagation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A deep network trains, but its first layers barely change while its last ones learn quickly. Which explanation
    and remedy fit?
  options:
  - text: Slopes shrink on the way back; add residual connections
    correct: true
  - text: The network is overfitting; collect more data
    note: Overfitting shows in the gap between training and validation error, not in which layers move.
  - text: The learning rate is too high; reduce it
    note: Then the first layers would move even less, and the cause would be untouched.
  reference_answer: Multiplying many small slopes leaves little for the early layers. Residual connections give
    the signal a shorter way back.
  difficulty: 3
---

## Many small votes {#neural-networks}
<!-- locator: Idea 1 -->
<!-- concept: neural-networks -->
<!-- level: beginner -->

Picture a panel of judges. Each one looks at a few clues, gives each clue a certain importance, and holds up a score. A second panel looks only at the first panel's scores and gives its own. And so on, until the last judge says "cat".

Each judge is an artificial neuron. The importance it gives to each clue is a **weight**. Learning means adjusting the weights.

The first panels notice simple things, such as edges. Later ones combine them into ears and whiskers. Nobody told them to. It turned out to be useful.

<!-- level: intermediate -->

One unit computes a weighted sum of its inputs, adds a **bias**, and applies an **activation function**:

$$
a = f(w_1 x_1 + w_2 x_2 + \dots + b)
$$

A common choice is **ReLU**: $f(z) = \max(0, z)$. It passes on positive values and turns negative ones into zero.

With inputs 2 and 1, weights 3 and $-4$ and bias 1, the sum is $6 - 4 + 1 = 3$, so ReLU gives 3.

A **layer** is many units working on the same inputs. A network is layer after layer, and **deep** means many of them.

Why have an activation function? Without it, each layer is linear, and a stack of linear layers is equivalent to a single one. The bend in $f$ is what lets a network represent curves and combinations.

<!-- level: advanced -->

The **universal approximation theorem** says that one hidden layer with enough units can approximate any continuous function on a bounded region as closely as you like. It is an existence result. It does not say how many units you need, or that training will find them. Depth matters because some functions need exponentially many units in a shallow network but few in a deep one.

XOR is the classic small example. No single linear unit can compute "one or the other but not both", as no straight line separates the cases. Two layers can.

The likeness to the brain is loose. Real neurons communicate in timed spikes, have complex chemistry and probably do not learn by backpropagation as computers do. "Neural" records where the idea came from. It is not evidence that these systems think as we do. What the inner units represent is an active research question, called interpretability. Single units often respond to several unrelated things.


## Sharing out the blame {#backpropagation}
<!-- locator: Idea 2 -->
<!-- concept: backpropagation -->
<!-- level: beginner -->

A cake comes out badly. Whose fault was it? The baker followed the recipe, the recipe used the shop's flour, and the shop stored it badly. You trace the problem **backwards**, giving each person a share of the blame.

A network has millions of weights. When it gets an answer wrong, which ones should change, and by how much?

Backpropagation starts at the mistake and works back, layer by layer, giving every weight its share. Then each is nudged a little. Do this many times over, and the network learns.

<!-- level: intermediate -->

Gradient descent needs the slope of the loss for **every** weight. Trying each one separately, by nudging it and running the network again, would take millions of runs for a single step.

**Backpropagation** gets them all in one pass forwards and one backwards, using the **chain rule**. If $L$ depends on $a$, and $a$ depends on $w$, then

$$
\frac{dL}{dw} = \frac{dL}{da} \cdot \frac{da}{dw}
$$

1. **Forward pass**: compute the prediction and the loss, keeping the values in between.
2. **Backward pass**: begin with the slope of the loss at the output. At each layer multiply by that layer's local slope, and pass the result back.

Backpropagation computes the slopes. Gradient descent *uses* them to update the weights. They are two different steps.

<!-- level: advanced -->

Backpropagation is reverse-mode automatic differentiation. For a function with many inputs and one output, reverse mode gives the whole gradient for a small constant multiple of the cost of evaluating the function, whatever the number of parameters. Forward mode would need one pass per parameter. The price is memory, since intermediate values must be kept. Checkpointing saves memory by recomputing some of them.

Because slopes are multiplied through the layers, they can shrink or grow exponentially with depth: **vanishing** and **exploding** gradients. The sigmoid's slope is at most 0.25, so ten layers of it can shrink a signal by a factor of about a million. ReLU, careful initial weights, normalisation layers and **residual connections**, which add a layer's input to its output and so give the gradient a direct road back, made very deep networks trainable.

The method was described several times before Rumelhart, Hinton and Williams made it famous in 1986.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) by Michael Nielsen: a free online book that builds one from scratch.
- [Dive into Deep Learning, chapter 5](https://d2l.ai/): multilayer perceptrons.
