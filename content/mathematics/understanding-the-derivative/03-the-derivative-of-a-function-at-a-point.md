---
slug: the-derivative-of-a-function-at-a-point
title: The derivative of a function at a point
objectives:
- Compute the average rate of change of a function on an interval and interpret it as a slope
- Define the derivative f'(a) as a limit and compute it from the definition
- Interpret f'(a) as an instantaneous rate of change and as the slope of the tangent line
concepts:
- average-rate-of-change
- derivative-at-a-point
exercises:
- key: recall-arc-secant
  concept: average-rate-of-change
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: What does the average rate of change of $f$ on $[a, b]$ equal?
  format: choice
  options:
  - text: The slope of the secant line through $(a, f(a))$ and $(b, f(b))$
    correct: true
  - text: The slope of the tangent line at $a$
    note: That is the instantaneous rate of change at a.
  - text: The average of $f(a)$ and $f(b)$
    note: That averages two heights. A rate needs a change divided by a change.
  - text: The difference $f(b) - f(a)$
    note: That is the total change. Divide by the length of the interval.
  reference_answer: 'It is $\frac{f(b) - f(a)}{b - a}$: rise over run between two points on the graph.'
- key: apply-arc-cube
  concept: average-rate-of-change
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Find the average rate of change of $f(x) = x^3$ on $[1, 3]$.
  format: numeric
  answer: 13
  tolerance: 0.001
  reference_answer: $\frac{27 - 1}{3 - 1} = \frac{26}{2} = 13$.
- key: apply-arc-tank
  concept: average-rate-of-change
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A tank holds 90 litres at 2 minutes and 60 litres at 8 minutes. What is the average rate of change of
    its volume over that time?
  format: numeric
  answer: -5
  tolerance: 0.001
  unit: litres per minute
  reference_answer: $\frac{60 - 90}{8 - 2} = -5$. The negative sign says the tank is emptying.
- key: recall-derivative-limit
  concept: derivative-at-a-point
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: Which expression defines $f'(a)$, when the limit exists?
  format: choice
  options:
  - text: $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$
    correct: true
  - text: $\lim_{h \to 0} \left( f(a + h) - f(a) \right)$
    note: Without dividing by h this is just a change in height, and it usually heads to 0.
  - text: $\lim_{h \to 0} \frac{f(a + h)}{h}$
    note: 'The change in f is missing: subtract f(a) first.'
  - text: $\frac{f(a + 1) - f(a)}{1}$
    note: That is an average rate of change over an interval of length 1.
  reference_answer: The derivative is the limit of average rates of change on $[a, a + h]$ as the interval shrinks.
- key: recall-derivative-slope
  concept: derivative-at-a-point
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: On the graph of $y = f(x)$, what is $f'(a)$?
  format: choice
  options:
  - text: The slope of the tangent line at $(a, f(a))$
    correct: true
  - text: The height of the graph at $x = a$
    note: The height is f(a). The derivative measures steepness.
  - text: The slope of the line from the origin to $(a, f(a))$
    note: The origin plays no part in the derivative.
  - text: The point where the tangent line meets the $x$-axis
    note: The derivative is a slope, not a point.
  reference_answer: Secant lines turn into the tangent line as $h$ approaches 0, so their slopes approach the tangent
    line's slope, $f'(a)$.
- key: apply-derivative-quadratic
  concept: derivative-at-a-point
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Let $f(x) = x^2 - 4x$. Use the limit definition to find $f'(3)$.
  format: numeric
  answer: 2
  tolerance: 0.001
  reference_answer: $f(3) = -3$ and $f(3 + h) = -3 + 2h + h^2$, so the quotient is $2 + h$, which approaches 2.
- key: apply-derivative-from-quotient
  concept: derivative-at-a-point
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: For some function $f$, $\frac{f(1 + h) - f(1)}{h}$ simplifies to $h^2 + 6h - 5$. What is $f'(1)$?
  format: numeric
  answer: -5
  tolerance: 0.001
  reference_answer: As $h$ approaches 0, both $h^2$ and $6h$ approach 0, which leaves $-5$.
- key: connect-average-to-derivative
  concept: derivative-at-a-point
  kind: end_check
  stage: connect
  dimension: synthesis
  difficulty: 3
  prompt: Which single step turns the average rate of change of $f$ on $[a, a + h]$ into $f'(a)$?
  format: choice
  options:
  - text: Taking the limit as $h$ approaches 0
    correct: true
  - text: Substituting $h = 0$ into the quotient
    note: That gives 0 divided by 0, which has no value. This is why the limit is needed.
  - text: Substituting $a = 0$
    note: That moves the point. It does not shrink the interval.
  - text: Multiplying the quotient by $h$
    note: That gives back the change in f, not a rate.
  reference_answer: The average rate of change is a secant slope. Letting the interval shrink with a limit gives
    the tangent slope.
- key: average-rate-of-change-do-1
  concept: average-rate-of-change
  kind: check
  dimension: application
  format: blanks
  prompt: For $f(x) = x^2$, find the average rate of change on $[1, 4]$.
  text: $f(4) - f(1) =$ {{15}}. $4 - 1 =$ {{3}}. The average rate of change is {{5}}.
  decoys:
  - '16'
  - '45'
  - '4'
  reference_answer: 16 − 1 = 15, and 15 ÷ 3 = 5. This is the slope of the secant line from (1, 1) to (4, 16).
  difficulty: 2
- key: average-rate-of-change-do-2
  concept: average-rate-of-change
  kind: check
  dimension: application
  format: sort
  prompt: What are the units of each average rate of change?
  groups:
    People per year:
    - Population measured each year
    Metres per second:
    - Position measured each second
    Euros per item:
    - Cost for each number of items made
  reference_answer: The units are always output units per input unit.
  difficulty: 2
- key: average-rate-of-change-solve-3
  concept: average-rate-of-change
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put these functions in order of their average rate of change on $[0, 2]$, from the smallest to the largest.
  items:
  - $f(x) = 5$
  - $f(x) = x$
  - $f(x) = x^2$
  - $f(x) = x^3$
  reference_answer: The rates are 0, 1, 2 and 4. For the last one, (8 − 0) ÷ 2 = 4.
  difficulty: 2
- key: derivative-at-a-point-do-1
  concept: derivative-at-a-point
  kind: check
  dimension: application
  format: order
  prompt: Find $f'(2)$ for $f(x) = x^2$. Put the steps in order.
  items:
  - Write $\frac{(2 + h)^2 - 2^2}{h}$
  - 'Expand the top: $\frac{4 + 4h + h^2 - 4}{h}$'
  - Simplify to $4 + h$
  - Let $h \to 0$, which gives 4
  reference_answer: The 4s cancel, then one $h$ cancels, and only then can $h$ go to 0.
  difficulty: 2
- key: derivative-at-a-point-do-2
  concept: derivative-at-a-point
  kind: check
  dimension: application
  format: blanks
  prompt: Match the parts of $\frac{f(a + h) - f(a)}{h}$ to the picture.
  text: $h$ is the {{length of the interval}}. The whole fraction is the slope of the {{secant line}}. When $h \to
    0$, it becomes the slope of the {{tangent line}}.
  decoys:
  - height of the graph
  - x-axis
  reference_answer: The secant line cuts the curve at two points. As they come together, it turns into the tangent
    line.
  difficulty: 2
- key: derivative-at-a-point-solve-3
  concept: derivative-at-a-point
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line in this working for $f'(3)$, where $f(x) = x^2$, and fix it.
  lines:
  - $\frac{(3 + h)^2 - 9}{h}$
  - $= \frac{9 + h^2 - 9}{h}$
  - Simplify by dividing by $h$
  - Let $h \to 0$
  wrong: 1
  fix: $= \frac{9 + 6h + h^2 - 9}{h}$
  decoys:
  - $= \frac{9 + 3h - 9}{h}$
  - $= \frac{h^2 - 9}{h}$
  reference_answer: $(3 + h)^2$ is $9 + 6h + h^2$. Forgetting the middle term would give 0, but the derivative is
    6.
  difficulty: 3
- key: average-rate-of-change-distinguish-1
  concept: average-rate-of-change
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The average rate of change of a function $f$ on $[0, 4]$ is 0. What do you know?
  options:
  - text: $f$ is constant on $[0, 4]$
    note: It may have gone up and come back down.
  - text: $f(0) = f(4)$
    correct: true
  - text: The slope of the graph is 0 at $x = 2$
    note: For a graph that goes up and back down, the top need not be in the middle.
  reference_answer: 'Only the two ends count: $\frac{f(4) - f(0)}{4} = 0$. What happens in between is hidden.'
  difficulty: 3
- key: average-rate-of-change-transfer-1
  concept: average-rate-of-change
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program needs $n^2$ steps for a list of $n$ names. The list grows from 10 to 20 names. How many extra
    steps does each new name cost on average?
  answer: 30
  tolerance: 0
  unit: steps per name
  reference_answer: $\frac{400 - 100}{20 - 10} = 30$. From 100 to 110 names, it would be 210 steps per name. The
    average rate of change shows how a program gets slower as the data grow.
  difficulty: 3
- key: derivative-at-a-point-distinguish-1
  concept: derivative-at-a-point
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A tank holds $f(t)$ litres after $t$ minutes. Which statement goes with which fact?
  groups:
    $f(3) = 5$:
    - There are 5 litres in the tank at 3 minutes
    - The graph goes through $(3, 5)$
    $f'(3) = 5$:
    - The tank gains 5 litres a minute at 3 minutes
    - The tangent at $t = 3$ has the slope 5
  reference_answer: $f$ says how much there is, and $f'$ how fast it changes. A tank can be nearly empty and still
    fill quickly.
  difficulty: 3
- key: derivative-at-a-point-transfer-1
  concept: derivative-at-a-point
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A model has one setting $w$, and $E(w)$ is its error. Now $w = 2$, and $E'(2) = -3$. What should a program
    do to make the error smaller?
  options:
  - text: Make $w$ a little smaller
    note: A negative slope goes *up* when you walk to the left.
  - text: Make $w$ a little larger
    correct: true
  - text: Leave $w$, since a negative error is good
    note: The slope is negative, not the error.
  reference_answer: A slope of $-3$ means that the error falls when $w$ grows. So go against the sign of the derivative.
    This rule is called gradient descent, and most AI models are trained with it.
  difficulty: 3
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.3 -->

-   How is the average rate of change of a function on a given interval defined, and what does this quantity measure?
    
-   How is the instantaneous rate of change of a function at a particular point defined? How is the instantaneous rate of change linked to average rate of change?
    
-   What is the derivative of a function at a given point? What does this derivative value measure? How do we interpret the derivative value graphically?
    
-   How are limits used formally in the computation of derivatives?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.3.1 -->

The _instantaneous rate of change_ of a function is an idea that sits at the foundation of calculus. It is a generalization of the notion of instantaneous velocity and measures how fast a particular function is changing at a given input. If the original function represents the position of a moving object, this instantaneous rate of change is precisely the instantaneous velocity of the object. In other contexts, instantaneous rate of change could measure the number of cells added to a bacteria culture per day, the number of additional gallons of gasoline consumed per mile by increasing a car’s velocity one mile per hour, or the number of dollars added to a mortgage payment for each percentage point increase in interest rate. The instantaneous rate of change can also be interpreted geometrically on the function’s graph, and this connection is fundamental to many of the main ideas in calculus.

Recall that for a moving object with position function $s\text{,}$ its average velocity on the time interval $t = a$ to $t = a+h$ is given by the quotient

$$
AV_{[a,a+h]} = \frac{s(a+h)-s(a)}{h}\text{.}
$$

In a similar way, we make the following definition for an arbitrary function $y = f(x)\text{.}$

### Definition 1.3.1.

For a function $f\text{,}$ the average rate of change of $f$ on the interval $[a,a+h]$ is given by the value

$$
AV_{[a,a+h]} = \frac{f(a+h)-f(a)}{h}\text{.}
$$

Equivalently, the average rate of change of $f$ on $[a,b]$ is

$$
AV_{[a,b]} = \frac{f(b)-f(a)}{b-a}\text{.}
$$

It is essential to understand how the average rate of change of $f$ on an interval is connected to its graph.

#### Preview Activity 1.3.1.

Suppose that $f$ is the function given by the graph below and that $a$ and $a+h$ are the input values as labeled on the $x$\-axis. Use the graph in Figure 1.3.2 to answer the following questions.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_PA1.svg)

_Image description:_ The figure shows a portion of the graph of the cubic polynomial $y = f(x) = 0.1 x (x+2) (x-3) + 2$ in the first quadrant. On the $x$\-axis, two locations are marked: $a$ and $a+h\text{,}$ where both $a$ and $h$ are positive numbers. The points that lie on the curve directly above $a$ and $a+h$ are identified with small filled circles.

Figure 1.3.2. Plot of $y = f(x)$ for Preview Activity 1.3.1.

##### (a)

Locate and label the points $(a,f(a))$ and $(a+h, f(a+h))$ on the graph.

##### (b)

Construct a right triangle whose hypotenuse is the line segment from $(a,f(a))$ to $(a+h,f(a+h))\text{.}$ What are the lengths of the respective legs of this triangle?

##### (c)

What is the slope of the line that connects the points $(a,f(a))$ and $(a+h, f(a+h))\text{?}$

##### (d)

Write a meaningful sentence that explains how the average rate of change of the function on a given interval and the slope of a related line are connected.

## The Derivative of a Function at a Point {#the-derivative-of-a-function-at-a-point}
<!-- locator: Ch 1 §1.3.2 -->

Just as we defined instantaneous velocity in terms of average velocity, we now define the instantaneous rate of change of a function at a point in terms of the average rate of change of the function $f$ over related intervals. This instantaneous rate of change of $f$ at $a$ is called “the _derivative_ of $f$ at $a\text{,}$” and is denoted by $f'(a)\text{.}$

### Definition 1.3.3.

Let $f$ be a function and $x = a$ an input value in the function’s domain. We define the derivative of $f$ with respect to $x$ evaluated at $x = a$, denoted $f'(a)\text{,}$ by the formula

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}\text{,}
$$

provided this limit exists.

Aloud, we read the symbol $f'(a)$ as either “$f$\-prime at $a$” or “the derivative of $f$ evaluated at $x = a\text{.}$” Much of our work in Chapters 1-3 will be devoted to understanding, computing, applying, and interpreting derivatives. For now, we observe the following important things.

### Note 1.3.4.

-   The derivative of $f$ at the value $x = a$ is defined as the limit of the average rate of change of $f$ on the interval $[a,a+h]$ as $h \to 0\text{.}$ This limit may not exist, so not every function has a derivative at every point.
    
-   We say that a function is _differentiable_ at $x = a$ if it has a derivative at $x = a\text{.}$
    
-   The derivative is a generalization of the instantaneous velocity of a position function: if $y = s(t)$ is a position function of a moving body, $s'(a)$ tells us the instantaneous velocity of the body at time $t=a\text{.}$
    
-   Because the units on $\frac{f(a+h)-f(a)}{h}$ are “units of $f(x)$ per unit of $x\text{,}$” the derivative has these very same units. For instance, if $s$ measures position in feet and $t$ measures time in seconds, the units on $s'(a)$ are feet per second.
    
-   Because the quantity $\frac{f(a+h)-f(a)}{h}$ represents the slope of the line through $(a,f(a))$ and $(a+h, f(a+h))\text{,}$ when we compute the derivative we are taking the limit of a collection of slopes of lines. Thus, the derivative itself represents the slope of a particularly important line.
    

We first consider the derivative at a given value as the slope of a certain line.

When we compute an instantaneous rate of change, we allow the interval $[a,a+h]$ to shrink as $h \to 0\text{.}$ We can think of one endpoint of the interval as “sliding towards” the other. In particular, provided that $f$ has a derivative at $(a,f(a))\text{,}$ the point $(a+h,f(a+h))$ will approach $(a,f(a))$ as $h \to 0\text{.}$ Because the process of taking a limit is a dynamic one, it can be helpful to use computing technology to visualize it. One option is an interactive graphic in which the user is able to control the point that is moving. For a helpful collection of examples, consider the [work of David Austin](http://gvsu.edu/s/5r) of Grand Valley State University, and [this particularly relevant example](http://gvsu.edu/s/5s). For interactives that have been built in Geogebra (Footnote: You can even consider building your own examples; the fantastic program Geogebra is available for [free download](http://geogebra.org/) and is easy to learn and use.), see [Marc Renault’s library](http://gvsu.edu/s/5p) via Shippensburg University, with [this example](http://gvsu.edu/s/5q) being especially fitting for our work in this section.

Figure 1.3.5 shows a sequence of figures with several different lines through the points $(a, f(a))$ and $(a+h,f(a+h))\text{,}$ generated by different values of $h\text{.}$ These lines (shown in the first three figures in magenta), are often called _secant lines_ to the curve $y = f(x)\text{.}$ A secant line to a curve is simply a line that passes through two points on the curve. For each such line, the slope of the secant line is $m = \frac{f(a+h) - f(a)}{h}\text{,}$ where the value of $h$ depends on the location of the point we choose. We can see in the diagram how, as $h \to 0\text{,}$ the secant lines start to approach a single line that passes through the point $(a,f(a))\text{.}$ If the limit of the slopes of the secant lines exists, we say that the resulting value is the slope of the _tangent line_ to the curve. This tangent line (shown in the right-most figure in green) to the graph of $y = f(x)$ at the point $(a,f(a))$ has slope $m = f'(a)\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_SecToTanSeq.svg)

_Image description:_ This figure shows four adjacent graphs of the same function ($y = f(x) = 0.1 x (x+2) (x-3) + 2$ in the first quadrant) and focuses how we think about identifying the tangent line to graph at $(a,f(a))\text{.}$

The first image shows the points $(a,f(a))$ and $(a+h,f(a+h))$ where $h$ is a positive number, as well as the secant line that joins these two points.

The second image again shows the point $(a,f(a))\text{,}$ but now the point $(a+h,f(a+h))$ is adjusted to have $h$ be about half the size of $h$ in the first image so that $(a+h,f(a+h))$ is closer on the curve to $(a,f(a))\text{.}$ The secant line that joins $(a,f(a))$ and $(a+h,f(a+h))$ is again shown.

The third image is similar to the first and second. The point$(a,f(a))$ remains fixed, but the point $(a+h,f(a+h))$ is updated again to have $h$ be about half the size of $h$ in the second image so that $(a+h,f(a+h))$ is even closer on the curve to $(a,f(a))\text{.}$ Here the points $(a,f(a))$ and $(a+h,f(a+h))$ are very close to one another, andthe secant line that joins them is again shown.

The fourth and final image shows the point $(a,f(a))$ and the tangent line to the curvey $y = f(x)$ at that point. Up close, the tangent line looks indistinguishable from the curve itself.

Figure 1.3.5. A sequence of secant lines approaching the tangent line to $f$ at $(a,f(a))\text{.}$

If the tangent line at $x = a$ exists, the graph of $f$ looks like a straight line when viewed up close at $(a,f(a))\text{.}$ In Figure 1.3.6 we combine the four graphs in Figure 1.3.5 into the single one on the left, and zoom in on the box centered at $(a,f(a))$ on the right. Observe how the tangent line sits relative to the curve $y = f(x)$ at $(a,f(a))$ and how closely it resembles the curve near $x = a\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_SecToTan.svg)

_Image description:_ This figure shows two different perspectives on the graphs in Figure 1.3.5.

The first image shows the four plots of three secant lines and the tangent line to $y=f(x)$ on the same graph. There is also a small box centered on the point $(a,f(a))\text{.}$ In this image, especially within the box, the secant lines appear to get closer to the tangent line as $h$ gets closer to zero.

The second image zooms in on the contents of the box and focuses on the point $(a,f(a))\text{,}$ the tangent line, and the secant line that results from the point $(a+h,f(a+h))$ that is closest to $(a,f(a))$ from the preceding image. The tangent line looks very similar to the curve $y=f(x)$ (especially near the point $(a,f(a))$), and the secant line that is shown looks like a just-slightly-tilted version of the tangent line that is not as closely aligned with $y=f(x)\text{.}$

Figure 1.3.6. A sequence of secant lines approaching the tangent line to $f$ at $(a,f(a))\text{.}$ At right, we zoom in on the point $(a,f(a))\text{.}$ The slope of the tangent line (in green) to $f$ at $(a,f(a))$ is given by $f'(a)\text{.}$

### Note 1.3.7.

The instantaneous rate of change of $f$ with respect to $x$ at $x = a\text{,}$ $f'(a)\text{,}$ also measures the slope of the tangent line to the curve $y = f(x)$ at $(a,f(a))\text{.}$

The following example demonstrates several key ideas involving the derivative of a function.

### Example 1.3.8. Using the limit definition of the derivative.

For the function $f(x) = x - x^2\text{,}$ use the limit definition of the derivative to compute $f'(2)\text{.}$ In addition, discuss the meaning of this value and draw a labeled graph that supports your explanation.

**Solution.**

From the limit definition, we know that

$$
f'(2) = \lim_{h \to 0} \frac{f(2+h)-f(2)}{h}\text{.}
$$

Now we use the rule for $f\text{,}$ and observe that $f(2) = 2 - 2^2 = -2$ and $f(2+h) = (2+h) - (2+h)^2\text{.}$ Substituting these values into the limit definition, we have that

$$
f'(2) = \lim_{h \to 0} \frac{(2+h) - (2+h)^2 - (-2)}{h}\text{.}
$$

In order to let $h \to 0\text{,}$ we must simplify the quotient. Expanding and distributing in the numerator,

$$
f'(2) = \lim_{h \to 0} \frac{2+h - 4 - 4h - h^2 + 2}{h}\text{.}
$$

Combining like terms, we have

$$
f'(2) = \lim_{h \to 0} \frac{ -3h - h^2}{h}\text{.}
$$

Next, we remove a common factor of $h$ in both the numerator and denominator and find that

$$
f'(2) = \lim_{h \to 0} (-3-h)\text{.}
$$

Finally, we are able to take the limit as $h \to 0\text{,}$ and thus conclude that $f'(2) = -3\text{.}$ We note that $f'(2)$ is the instantaneous rate of change of $f$ at the point $(2,-2)\text{.}$ It is also the slope of the tangent line to the graph of $y = x - x^2$ at the point $(2,-2)\text{.}$ Figure 1.3.9 shows both the function and the line through $(2,-2)$ with slope $m = f'(2) = -3\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_Ex1.svg)

_Image description:_ This figure shows a graph of the quadratic function $y = x - x^2$ along with its tangent line at the point $(2,-2)\text{.}$ The values of $x$ range horizontally from $-1$ to $3\text{;}$ values of $y$ range vertically from $-6$ to $1\text{.}$ The grid boxes are $1 \times 1\text{.}$

The graph of $y = x - x^2$ is a parabola that opens down with vertex at $(\frac12, \frac14)$ and $x$\-intercepts at $(0,0)$ and $(1,0)\text{.}$ The tangent line passes through $(2,-2)$ on the curve and has slope $m = -3\text{.}$ Near $x=2\text{,}$ the curve and the tangent line align perfectly and look indistinguishable.

Figure 1.3.9. The tangent line to $y = x - x^2$ at the point $(2,-2)\text{.}$

The following activities will help you explore a variety of key ideas related to derivatives.

#### Activity 1.3.2.

Consider the function $f$ whose formula is $\displaystyle f(x) = 3 - 2x\text{.}$

##### (a)

What familiar type of function is $f\text{?}$ What can you say about the slope of $f$ at every value of $x\text{?}$

##### (b)

Compute the average rate of change of $f$ on the intervals $[1,4]\text{,}$ $[3,7]\text{,}$ and $[5,5+h]\text{;}$ simplify each result as much as possible. What do you notice about these quantities?

##### (c)

Use the limit definition of the derivative to compute the exact instantaneous rate of change of $f$ with respect to $x$ at the value $a = 1\text{.}$ That is, compute $f'(1)$ using the limit definition. Show your work. Is your result surprising?

##### (d)

Without doing any additional computations, what are the values of $f'(2)\text{,}$ $f'(\pi)\text{,}$ and $f'(-\sqrt{2})\text{?}$ Why?

#### Activity 1.3.3.

A water balloon is tossed vertically in the air from a window. The balloon’s height in feet at time $t$ in seconds after being launched is given by $s(t) = -16t^2 + 16t + 32\text{.}$ Use this function to respond to each of the following questions.

##### (a)

Sketch an accurate, labeled graph of $s$ on the axes provided. You should be able to do this without using computing technology.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_Act2.svg)

_Image description:_ A coordinate grid for plotting the function and its tangent line. The values of $t$ range horizontally from $-0.5$ to $2.5\text{;}$ values of $y$ range vertically from $-8$ to $40\text{.}$

##### (b)

Compute the average rate of change of $s$ on the time interval $[1,2]\text{.}$ Include units on your answer and write one sentence to explain the meaning of the value you found.

##### (c)

Use the limit definition to compute the instantaneous rate of change of $s$ with respect to time, $t\text{,}$ at the instant $a = 1\text{.}$ Show your work using proper notation, include units on your answer, and write one sentence to explain the meaning of the value you found.

##### (d)

On your graph in (a), sketch two lines: one whose slope represents the average rate of change of $s$ on $[1,2]\text{,}$ the other whose slope represents the instantaneous rate of change of $s$ at the instant $a=1\text{.}$ Label each line clearly.

##### (e)

For what values of $a$ do you expect $s'(a)$ to be positive? Why? Answer the same questions when “positive” is replaced by “negative” and “zero.”

#### Activity 1.3.4.

A rapidly growing city in Arizona has its population $P$ at time $t\text{,}$ where $t$ is the number of decades after the year 2010, modeled by the formula $P(t) = 25000 e^{t/5}\text{.}$ Use this function to respond to the following questions.

##### (a)

Sketch an accurate graph of $P$ for $t = 0$ to $t = 5$ on the axes provided. Label the scale on the axes carefully.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_Act3.svg)

_Image description:_ A grid an axes for plotting the function $P(t)$ in the first quadrant. The grid is $6$ units wide and tall, with no labeled scale, and the coordinate axes lie one unit up from the bottom and one unit in from the left.

##### (b)

Compute the average rate of change of $P$ between 2030 and 2050. Include units on your answer and write one sentence to explain the meaning (in everyday language) of the value you found.

##### (c)

Use the limit definition to write an expression for the instantaneous rate of change of $P$ with respect to time, $t\text{,}$ at the instant $a = 2\text{.}$ Explain why this limit is difficult to evaluate exactly.

##### (d)

Estimate the limit in (c) for the instantaneous rate of change of $P$ at the instant $a = 2$ by using several small $h$ values. Once you have determined an accurate estimate of $P'(2)\text{,}$ include units on your answer, and write one sentence (using everyday language) to explain the meaning of the value you found.

##### (e)

On your graph, sketch two lines: one whose slope represents the average rate of change of $P$ on $[2,4]\text{,}$ the other whose slope represents the instantaneous rate of change of $P$ at the instant $a=2\text{.}$

##### (f)

In a carefully-worded sentence, describe the behavior of $P'(a)$ as $a$ increases in value. What does this reflect about the behavior of the given function $P\text{?}$

## Summary {#summary}
<!-- locator: Ch 1 §1.3.3 -->

-   The average rate of change of a function $f$ on the interval $[a,b]$ is $AV_{[a,b]} = \frac{f(b)-f(a)}{b-a}\text{.}$ The units on the average rate of change are “units of $f(x)$ per unit of $x$”, and the numerical value of the average rate of change represents the slope of the secant line between the points $(a,f(a))$ and $(b,f(b))$ on the graph of $y = f(x)\text{.}$ If we view the interval as being $[a,a+h]$ instead of $[a,b]\text{,}$ the meaning is still the same, but the average rate of change is now computed by $AV_{[a,b]} = \frac{f(a+h)-f(a)}{h}\text{.}$
    
-   The instantaneous rate of change with respect to $x$ of a function $f$ at a value $x = a$ is denoted $f'(a)$ (read “the derivative of $f$ evaluated at $a$” or “$f$\-prime at $a$”) and is defined by the formula
    
    $$
    f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}\text{,}
    $$
    
    provided the limit exists. Note particularly that the instantaneous rate of change at $x = a$ is the limit of the average rate of change on $[a,a+h]$ as $h \to 0\text{,}$ and that its units are also “units of $f(x)$ per unit of $x$”.
    
-   Provided the derivative $f'(a)$ exists, its value tells us the instantaneous rate of change of $f$ with respect to $x$ at $x = a\text{,}$ which geometrically is the slope of the tangent line to the curve $y = f(x)$ at the point $(a,f(a))\text{.}$ We even say that $f'(a)$ is the “slope of the curve” at the point $(a,f(a))\text{.}$
    
-   Limits allow us to move from the rate of change over an interval to the rate of change at a single point.
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.3.4 -->

_Interactive exercise omitted; see the original section._

### 10.

Consider the graph of $y = f(x)$ provided in Figure 1.3.10.

-   (a) On the graph of $y = f(x)\text{,}$ sketch and label the following quantities:
    
    -   the secant line to $y = f(x)$ on the interval $[-3,-1]$ and the secant line to $y = f(x)$ on the interval $[0,2]\text{.}$
        
    -   the tangent line to $y = f(x)$ at $x = -3$ and the tangent line to $y = f(x)$ at $x = 0\text{.}$
        
    
-   (b) What is the approximate value of the average rate of change of $f$ on $[-3,-1]\text{?}$ On $[0,2]\text{?}$ How are these values related to your work in (a)?
    
-   (c) What is the approximate value of the instantaneous rate of change of $f$ at $x = -3\text{?}$ At $x = 0\text{?}$ How are these values related to your work in (a)?
    

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_Ez1.svg)

_Image description:_ Plot of $f(x)=0.1 x (x+2) (x-3) + 2$ on the interval $-5 \lt x \lt 5\text{.}$ The $y$\-values also are shown on the interval $-5 \lt y \lt 5\text{.}$

Figure 1.3.10. Plot of $y = f(x)\text{.}$

### 11.

For each of the following prompts, sketch a graph on the provided axes in Figure 1.3.11 of a function that has the stated properties.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ez3.svg)

_Image description:_ Two adjacent coordinate axes for plotting the described functions. Each grid has $x$ ranging horizontally from $-3.5$ to $-3.5\text{,}$ and $y$ ranging vertically from $-3.5$ to $-3.5\text{.}$

Figure 1.3.11. Axes for plotting $y = f(x)$ in (a) and $y = g(x)$ in (b).

-   (a) $y = f(x)$ such that
    
    -   the average rate of change of $f$ on $[-3,0]$ is $-2$ and the average rate of change of $f$ on $[1,3]$ is 0.5, and
        
    -   the instantaneous rate of change of $f$ at $x = -1$ is $-1$ and the instantaneous rate of change of $f$ at $x = 2$ is 1.
        
    
-   (b) $y = g(x)$ such that
    
    -   $\frac{g(3)-g(-2)}{5} = 0$ and $\frac{g(1)-g(-1)}{2} = -1\text{,}$ and
        
    -   $g'(2) = 1$ and $g'(-1) = 0$
        
    

### 12.

Suppose that the population, $P\text{,}$ of China (in billions) can be approximated by the function $P(t) = 1.15(1.014)^t$ where $t$ is the number of years since the start of 1993.

-   (a) According to the model, what was the total change in the population of China between January 1, 1993 and January 1, 2000? What will be the average rate of change of the population over this time period? Is this average rate of change greater or less than the instantaneous rate of change of the population on January 1, 2000? Explain and justify, being sure to include proper units on all your answers.
    
-   (b) According to the model, what is the average rate of change of the population of China in the ten-year period starting on January 1, 2012?
    
-   (c) Write an expression involving limits that, if evaluated, would give the exact instantaneous rate of change of the population on today’s date. Then estimate the value of this limit (discuss how you chose to do so) and explain the meaning (including units) of the value you have found.
    
-   (d) Find an equation for the tangent line to the function $y = P(t)$ at the point where the $t$\-value is given by today’s date.
    

### 13.

The goal of this problem is to compute the value of the derivative at a point for several different functions, where for each one we do so in three different ways, and then to compare the results to see that each produces the same value.

For each of the following functions, use the limit definition of the derivative to compute the value of $f'(a)$ using three different approaches: strive to use the algebraic approach first (to compute the limit exactly), then test your result using numerical evidence (with small values of $h$), and finally plot the graph of $y = f(x)$ near $(a,f(a))$ along with the appropriate tangent line to estimate the value of $f'(a)$ visually. Compare your findings among all three approaches; if you are unable to complete the algebraic approach, still work numerically and graphically.

-   (a) $f(x) = x^2 - 3x\text{,}$ $a = 2$
    
-   (b) $f(x) = \frac{1}{x}\text{,}$ $a = 1$
    
-   (c) $f(x) = \sqrt{x}\text{,}$ $a = 1$
    
-   (d) $f(x) = 2 - |x-1|\text{,}$ $a = 1$
    
-   (e) $f(x) = \sin(x)\text{,}$ $a = \frac{\pi}{2}$

## Average rate of change {#short-average-rate-of-change}
<!-- locator: §1.3.2 -->
<!-- concept: average-rate-of-change -->
<!-- short -->

Your savings go from 100 to 460 euros in 12 months. Some months you saved a lot, some nothing. Still, it comes to 30 euros a month on average.

Average velocity is the same idea, with distance in place of money. For any function $f$, the **average rate of change** on $[a, b]$ is

$$
AV_{[a,b]} = \frac{f(b) - f(a)}{b - a}
$$

It tells you how much the output changes, on average, for each unit of input.

**Example.** A town grows from 5,000 to 5,600 people in 3 years.

1. Change in output: $5600 - 5000 = 600$ people.
2. Change in input: 3 years.
3. Rate: $\frac{600}{3} = 200$ people per year.

If the town had shrunk, the top would be negative, and so would the rate.

On a graph, it is the slope of the **secant line**, the straight line through the two points.

## The derivative at a point {#short-derivative-at-a-point}
<!-- locator: §1.3.2 -->
<!-- concept: derivative-at-a-point -->
<!-- short -->

A trail climbs 300 metres over 3 kilometres. That is its average steepness, but your legs feel something else: how steep it is *right under your feet*. To measure that, look at a shorter and shorter piece of trail around you.

Do this with any function. Shrink the interval of an average rate of change until it closes in on one point. The number it settles on is the **derivative** at that point:

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

Here $h$ is the length of the interval, the piece of trail you look at.

**Example.** Find $f'(5)$ for $f(x) = x^2$.

1. One step ahead: $f(5 + h) = (5 + h)^2 = 25 + 10h + h^2$.
2. Subtract $f(5) = 25$, which leaves $10h + h^2$.
3. Divide by $h$, which leaves $10 + h$.
4. Let $h$ shrink to 0. What remains is $f'(5) = 10$.

Divide *before* you let $h$ shrink. Otherwise you get $\frac{0}{0}$.

On the graph, the secant lines turn into the **tangent line**. So $f'(a)$ is the slope of the curve at that point. If it is positive, the graph is rising there. If it is negative, the graph is falling.
