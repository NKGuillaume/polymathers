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
- key: neural-networks-do-1
  concept: neural-networks
  kind: check
  dimension: application
  format: order
  prompt: A network looks at a photo of a cat. Put what it builds in order, from the first layers to the last.
  items:
  - Edges and spots of colour
  - Curves and corners
  - Ears and whiskers
  - '"This is a cat"'
  reference_answer: Each layer combines what the one before it found.
  difficulty: 2
- key: neural-networks-do-2
  concept: neural-networks
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the picture of one artificial neuron.
  text: It takes several {{inputs}}, multiplies each by a {{weight}}, adds them up, and passes on a {{score}}.
  decoys:
  - photos
  - rule
  - judge
  reference_answer: A weight says how much a clue matters. Learning changes the weights.
  difficulty: 2
- key: neural-networks-solve-3
  concept: neural-networks
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which parts are learned from data, and which are chosen by the people who build the network?
  groups:
    Learned:
    - The weights
    - What each hidden neuron responds to
    Chosen:
    - The number of layers
    - How big each training step is
  reference_answer: People set up the structure. Training fills in the weights, and with them what each neuron does.
  difficulty: 2
- key: backpropagation-do-1
  concept: backpropagation
  kind: check
  dimension: application
  format: order
  prompt: Put one round of learning in order.
  items:
  - The network makes a guess
  - The loss measures how wrong it was
  - Blame is passed back, layer by layer
  - Each weight is nudged by its share
  reference_answer: The guess goes forwards and the blame goes backwards. Then the weights move.
  difficulty: 2
- key: backpropagation-do-2
  concept: backpropagation
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the description.
  text: Backpropagation starts at the {{mistake}} and works {{backwards}}. It tells each {{weight}} how much it
    added to the error.
  decoys:
  - first layer
  - forwards
  - photo
  reference_answer: Like tracing a bad cake back from the oven to the shop, it follows the chain in reverse.
  difficulty: 2
- key: backpropagation-solve-3
  concept: backpropagation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line in this account of training is wrong. Find it and fix it.
  lines:
  - The network makes a prediction and the loss is measured.
  - Backpropagation works out each weight's share of the error.
  - Every weight is then changed by the same amount.
  - The next example starts the cycle again.
  wrong: 2
  fix: Each weight is then changed according to its own share.
  decoys:
  - The biggest weights are then deleted.
  - The weights are then reset to zero.
  reference_answer: The whole point of sharing out the blame is that different weights deserve different changes.
  difficulty: 2
- key: neural-networks-distinguish-1
  concept: neural-networks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: One ReLU unit has weights 2 and -1 and bias -3. The code mixes up where the bias goes. Fix the line.
  code: true
  lines:
  - 'def unit(x1, x2):'
  - '    return max(0, 2*x1 - x2) - 3'
  wrong: 1
  fix: '    return max(0, 2*x1 - x2 - 3)'
  decoys:
  - '    return max(0, 2*x1 - x2) * -3'
  - '    return 2*x1 - x2 - 3'
  replies:
  - piece: '    return max(0, 2*x1 - x2) * -3'
    note: A bias is added to the sum. It does not multiply the result.
  - piece: '    return 2*x1 - x2 - 3'
    note: This drops the activation function, so it can give negative values.
  reference_answer: The bias joins the weighted sum, and the activation function acts on the whole sum.
  difficulty: 3
- key: neural-networks-transfer-1
  concept: neural-networks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Inputs $a$ and $b$ are each 0 or 1. A network computes $p = \text{ReLU}(a + b)$ and $q = \text{ReLU}(a + b - 1)$, then outputs $p - 2q$. When is the output 1?
  options:
  - text: When exactly one input is 1
    correct: true
  - text: When at least one input is 1
    note: With both at 1, p is 2 and q is 1, so the output is 0.
  - text: Only when both inputs are 1
    note: With both at 1 the output is 2 - 2 = 0.
  reference_answer: The four input pairs give 0, 1, 1 and 0. This is XOR, which needs more than one layer.
  difficulty: 3
- key: backpropagation-distinguish-1
  concept: backpropagation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: 'A network computes $a = 4w$, with loss $L = (a - 10)^2$. Now $w = 2$ and the learning rate is 0.05. Order one round: forward pass, backward pass, then the gradient descent update.'
  items:
  - a = 8
  - L = 4
  - dL/da = -4
  - dL/dw = -16
  - w = 2.8
  replies:
  - piece: L = 4
    before: a = 8
    note: The loss is computed from a, so a comes first.
  - piece: dL/dw = -16
    before: dL/da = -4
    note: The backward pass starts at the loss end.
  - piece: w = 2.8
    before: dL/dw = -16
    note: The update uses the slope, so backpropagation must finish first.
  reference_answer: The forward pass gets a and L, backpropagation gets the slopes from the loss back, and only then does the weight move.
  difficulty: 3
- key: backpropagation-transfer-1
  concept: backpropagation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'Here one weight feeds two paths: $a = 3w$, $b = 5w$ and the loss is $L = a \times b$. What is $\frac{dL}{dw}$ when $w = 3$?'
  answer: 90
  tolerance: 0.001
  reference_answer: 'Add the paths: through a it is b × 3 = 15 × 3 = 45, and through b it is a × 5 = 9 × 5 = 45. The slope is 90.'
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

**Example.** A tiny network with one weight: the output is $a = 2w$. The target is 5, the loss is $L = (a - 5)^2$, and now $w = 3$.

1. Forward: $a = 2 \times 3 = 6$, so $L = (6 - 5)^2 = 1$.
2. Backward, at the output: $\frac{dL}{da} = 2(6 - 5) = 2$.
3. One step further back: $\frac{da}{dw} = 2$, so $\frac{dL}{dw} = 2 \times 2 = 4$.

The slope is positive, so a smaller $w$ lowers the loss. Check it with $w = 2.9$: then $a = 5.8$ and $L = 0.64$, which is less than 1.

Backpropagation computes the slopes. Gradient descent *uses* them to update the weights. They are two different steps.

<!-- level: advanced -->

Backpropagation is reverse-mode automatic differentiation. For a function with many inputs and one output, reverse mode gives the whole gradient for a small constant multiple of the cost of evaluating the function, whatever the number of parameters. Forward mode would need one pass per parameter. The price is memory, since intermediate values must be kept. Checkpointing saves memory by recomputing some of them.

Because slopes are multiplied through the layers, they can shrink or grow exponentially with depth: **vanishing** and **exploding** gradients. The sigmoid's slope is at most 0.25, so ten layers of it can shrink a signal by a factor of about a million. ReLU, careful initial weights, normalisation layers and **residual connections**, which add a layer's input to its output and so give the gradient a direct road back, made very deep networks trainable.

The method was described several times before Rumelhart, Hinton and Williams made it famous in 1986.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) by Michael Nielsen: a free online book that builds one from scratch.
- [Dive into Deep Learning, chapter 5](https://d2l.ai/): multilayer perceptrons.
