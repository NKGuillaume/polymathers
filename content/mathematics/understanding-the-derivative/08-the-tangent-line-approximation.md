---
slug: the-tangent-line-approximation
title: The tangent line approximation
objectives:
- Find the equation of the tangent line to a function at a point
- Use the local linearization to estimate values of a function near a point
- Use concavity to tell whether the local linearization over- or under-estimates the function
concepts:
- tangent-line
- local-linearization
exercises:
- key: recall-tangent-equation
  concept: tangent-line
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: Which is the equation of the tangent line to $y = f(x)$ at $x = a$?
  format: choice
  options:
  - text: $y = f'(a)(x - a) + f(a)$
    correct: true
  - text: $y = f'(x)(x - a) + f(a)$
    note: The slope of a line is one number, so use f'(a).
  - text: $y = f(a)(x - a) + f'(a)$
    note: The slope and the height have swapped places.
  - text: $y = f'(a)x + f(a)$
    note: This passes through (a, f(a)) only in special cases, such as a = 0.
  reference_answer: It is the line with slope $f'(a)$ through the point $(a, f(a))$.
- key: recall-tangent-shares
  concept: tangent-line
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: What do $f$ and its tangent line at $x = a$ always share at that point?
  format: choice
  options:
  - text: The same value and the same slope
    correct: true
  - text: The same slope, but not always the same value
    note: The tangent line passes through the point on the graph.
  - text: The same value, but not always the same slope
    note: Matching the slope is what makes it the tangent line.
  - text: The same value, slope and concavity
    note: A line has no concavity. The graph usually bends away from it.
  reference_answer: The tangent line goes through $(a, f(a))$ with slope $f'(a)$, so both match.
- key: apply-tangent-value
  concept: tangent-line
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: $f(2) = 3$ and $f'(2) = 4$. What is the height of the tangent line at $x = 2$ when it reaches $x = 5$?
  format: numeric
  answer: 15
  tolerance: 0.001
  reference_answer: $y = 4(5 - 2) + 3 = 15$.
- key: apply-tangent-write
  concept: tangent-line
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: $f(1) = -2$ and $f'(1) = 3$. Which is the tangent line at $x = 1$?
  format: choice
  options:
  - text: $y = 3(x - 1) - 2$
    correct: true
  - text: $y = -2(x - 1) + 3$
    note: The slope is 3 and the height is -2. These are swapped.
  - text: $y = 3x - 2$
    note: At x = 1 this gives 1, but the height there is -2.
  - text: $y = 3(x + 1) - 2$
    note: The point is x = 1, so the factor is x - 1.
  reference_answer: Slope 3 through $(1, -2)$ gives $y = 3(x - 1) - 2$.
- key: recall-linearization-near
  concept: local-linearization
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: When is $L(x) = f(a) + f'(a)(x - a)$ a good approximation of $f(x)$?
  format: choice
  options:
  - text: When $x$ is near $a$
    correct: true
  - text: For every $x$
    note: The graph can bend far away from its tangent line.
  - text: Only when $x > a$
    note: It works on both sides of a.
  - text: Only when $f$ is a line
    note: For a line it is exact. For other functions it is close near a.
  reference_answer: Zoomed in near $a$, a differentiable function looks like its tangent line.
- key: recall-linearization-under
  concept: local-linearization
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: $f$ is concave up near $a$. How does $L(x)$ compare with $f(x)$ for $x$ near, but not equal to, $a$?
  format: choice
  options:
  - text: $L(x)$ is too small, because the tangent line lies below the graph
    correct: true
  - text: $L(x)$ is too large, because the tangent line lies above the graph
    note: That happens when f is concave down.
  - text: $L(x)$ is too large on the right and too small on the left
    note: The graph bends up on both sides of a.
  - text: $L(x)$ is exact
    note: It is exact only at a itself.
  reference_answer: A concave-up graph bends above its tangent lines, so $L$ under-estimates $f$.
- key: apply-linearization-value
  concept: local-linearization
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: $f(4) = 2$ and $f'(4) = 0.25$. Use the local linearization at 4 to approximate $f(4.2)$.
  format: numeric
  answer: 2.05
  tolerance: 0.0005
  reference_answer: $L(4.2) = 2 + 0.25(0.2) = 2.05$.
- key: connect-linearization-concavity
  concept: local-linearization
  kind: end_check
  stage: connect
  dimension: synthesis
  difficulty: 3
  prompt: $g(3) = 10$, $g'(3) = -2$, and $g''(x) < 0$ near 3. What does the tangent line give for $g(3.1)$, and
    how does that compare with the true value?
  format: choice
  options:
  - text: 9.8, which is an over-estimate
    correct: true
  - text: 9.8, which is an under-estimate
    note: The graph is concave down, so the tangent line lies above it.
  - text: 10.2, which is an over-estimate
    note: The slope is negative, so the estimate is below 10.
  - text: 9.8, which is exact
    note: It would be exact only if the graph were a line.
  reference_answer: $L(3.1) = 10 - 2(0.1) = 9.8$. With $g'' < 0$ the graph bends below its tangent line, so 9.8
    is too large.
- key: tangent-line-do-1
  concept: tangent-line
  kind: check
  dimension: application
  format: blanks
  prompt: $f(1) = 4$ and $f'(1) = -2$. Build the tangent line at $x = 1$.
  text: $y =$ {{4}} $+$ {{$(-2)$}} $\cdot (x -$ {{1}}$)$
  decoys:
  - $2$
  - $x$
  - $f$
  reference_answer: The height comes first, then the slope times the distance from the point.
  difficulty: 2
- key: tangent-line-do-2
  concept: tangent-line
  kind: check
  dimension: application
  format: order
  prompt: You want the tangent line to $f(x) = x^2$ at $x = 3$. Put the steps in order.
  items:
  - 'Find the height: $f(3) = 9$'
  - 'Find the slope: $f''(3) = 6$'
  - Put both into $y = f(a) + f'(a)(x - a)$
  - Write $y = 9 + 6(x - 3)$
  reference_answer: A point and a slope are all a line needs.
  difficulty: 2
- key: tangent-line-solve-3
  concept: tangent-line
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line in this working for the tangent to $f(x) = x^2$ at $x = 1$, and fix it.
  lines:
  - The height is $f(1) = 1$
  - The derivative is $f'(x) = 2x$
  - The slope is $f'(1) = 2x$
  - So the line is $y = 1 + \text{slope} \cdot (x - 1)$
  wrong: 2
  fix: The slope is $f'(1) = 2$
  decoys:
  - The slope is $f'(1) = 1$
  - The slope is $f'(1) = 0$
  reference_answer: A tangent line has one fixed slope, so put $x = 1$ into the derivative. The line is $y = 1 +
    2(x - 1)$.
  difficulty: 2
- key: local-linearization-do-1
  concept: local-linearization
  kind: check
  dimension: application
  format: blanks
  prompt: $f(3) = 20$ and $f'(3) = 5$. Estimate $f(3.2)$.
  text: The distance from 3 is {{0.2}}. The line goes up by {{$5 \times 0.2 = 1$}}. So $f(3.2) \approx$ {{21}}.
  decoys:
  - '3.2'
  - $5 \times 3.2 = 16$
  - '36'
  reference_answer: Start at the known height and add the slope times the small step.
  difficulty: 2
- key: local-linearization-do-2
  concept: local-linearization
  kind: check
  dimension: application
  format: order
  prompt: You know the tangent line at $x = 5$. Put these estimates in order, from the one to trust most to the
    one to trust least.
  items:
  - $f(5.01)$
  - $f(5.2)$
  - $f(6)$
  - $f(20)$
  reference_answer: The line stays close to the curve only near the point where it touches.
  difficulty: 2
- key: local-linearization-solve-3
  concept: local-linearization
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Is the estimate from the tangent line too low or too high?
  groups:
    Too low:
    - The graph is concave up
    - $f'' > 0$ near the point
    Too high:
    - The graph is concave down
    - $f'' < 0$ near the point
  reference_answer: A curve that bends up lies above its tangent line, so the line underestimates it.
  difficulty: 2
- key: tangent-line-distinguish-1
  concept: tangent-line
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Take $y = x^2$. Which lines touch the curve at $x = 1$, and which cut it at $x = 1$ and $x = 3$?
  groups:
    Tangent at $x = 1$:
    - $y = 2x - 1$
    - $y = 1 + 2(x - 1)$
    Line through $x = 1$ and $x = 3$:
    - $y = 4x - 3$
    - $y = 1 + 4(x - 1)$
  reference_answer: All four go through $(1, 1)$, so look at the slope. The tangent has the slope $2 \cdot 1 = 2$,
    and the other line has $\frac{9 - 1}{3 - 1} = 4$. Each line is written in two ways.
  difficulty: 4
- key: tangent-line-transfer-1
  concept: tangent-line
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: How does a computer find $\sqrt{10}$? One way is to look for a zero of $f(x) = x^2 - 10$. Start at $x
    = 3$, where $f(3) = -1$ and $f'(3) = 6$. Follow the tangent line until it reaches the height 0. At which $x$
    is this? Give at least two decimals.
  answer: 3.1667
  tolerance: 0.004
  reference_answer: $-1 + 6(x - 3) = 0$ gives $x = 3 + \frac{1}{6} \approx 3.167$. The true value is about 3.162.
    Repeat the step from there, and you get many correct digits. This is Newton's method.
  difficulty: 4
- key: local-linearization-distinguish-1
  concept: local-linearization
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Near $a = 1$, the line $L(x) = 1 + 2(x - 1)$ approximates $f(x) = x^2$. At $x = 1.1$, the error is 0.01.
    How large is the error at $x = 1.2$?
  options:
  - text: 0.02, since the distance is twice as large
    note: 'Work it out: $1.44 - 1.4$.'
  - text: '0.04'
    correct: true
  - text: 0.01, since the line is the same
    note: The curve bends away from the line, so the error grows.
  reference_answer: '$1.2^2 = 1.44$ and $L(1.2) = 1.4$. Twice the distance gives *four* times the error. This is
    the good news about tangent lines: if you halve the distance, the error falls to a quarter.'
  difficulty: 4
- key: local-linearization-transfer-1
  concept: local-linearization
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: For small $x$, $(1 + x)^{10}$ is close to its tangent line at 0, which is $1 + 10x$. Money grows by 0.5%
    a month. Use the line to estimate its growth after 10 months, in per cent.
  answer: 5
  tolerance: 0.05
  unit: per cent
  reference_answer: $10 \cdot 0.005 = 0.05$, so about 5%. The exact value is about 5.11%. The line leaves out the
    interest on interest, which is tiny at first. After 200 months this estimate would be badly wrong.
  difficulty: 4
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.8 -->

-   What is the formula for the general tangent line approximation to a differentiable function $y = f(x)$ at the point $(a,f(a))\text{?}$
    
-   What is the principle of local linearity and what is the local linearization of a differentiable function $f$ at a point $(a,f(a))\text{?}$
    
-   How does knowing just the tangent line approximation tell us information about the behavior of the original function itself near the point of approximation? How does knowing the second derivative’s value at this point provide us additional knowledge of the original function’s behavior?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.8.1 -->

Among all functions, linear functions are simplest. One of the powerful consequences of a function $y = f(x)$ being differentiable at a point $(a,f(a))$ is that, up close, the function $y = f(x)$ is locally linear and looks like its tangent line at that point. In certain circumstances, this allows us to approximate the original function $f$ with a simpler function $L$ that is linear: this can be advantageous when we have limited information about $f$ or when $f$ is computationally or algebraically complicated. We will explore all of these situations in what follows.

It is essential to recall that when $f$ is differentiable at $x = a\text{,}$ the value of $f'(a)$ provides the slope of the tangent line to $y = f(x)$ at the point $(a,f(a))\text{.}$ If we know both a point on the line and the slope of the line we can find the equation of the tangent line and write the equation in point-slope form (Footnote: Recall that a line with slope $m$ that passes through $(x_0,y_0)$ has equation $y - y_0 = m(x - x_0)\text{,}$ and this is the _point-slope form_ of the equation.).

#### Preview Activity 1.8.1.

Consider the function $y = g(x) = -x^2+3x+2\text{.}$

##### (a)

Use the limit definition of the derivative to compute a formula for $y = g'(x)\text{.}$

##### (b)

Determine the slope of the tangent line to $y = g(x)$ at the value $x = 2\text{.}$

##### (c)

Compute $g(2)\text{.}$

##### (d)

Find an equation for the tangent line to $y = g(x)$ at the point $(2,g(2))\text{.}$ Write your result in point-slope form.

##### (e)

On the axes provided below, sketch an accurate, labeled graph of $y = g(x)$ along with its tangent line at the point $(2,g(2))\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_8_PA1.svg)

_Image description:_ Axes for plotting $y = g(x)$ and its tangent line at the point $(2,g(2))\text{.}$ While there is not scale on the axes or grid, if the boxes are taken to be $1 \times 1\text{,}$ the horizontal and vertical axes then range from $-2$ to $5\text{.}$

## The tangent line {#the-tangent-line}
<!-- locator: Ch 1 §1.8.2 -->

Given a function $f$ that is differentiable at $x = a\text{,}$ we know that we can determine the slope of the tangent line to $y = f(x)$ at $(a,f(a))$ by computing $f'(a)\text{.}$ The equation of the resulting tangent line is given in point-slope form by

$$
y - f(a) = f'(a)(x-a) \ \ \text{or} \ \ y = f'(a)(x-a) + f(a)\text{.}
$$

_Note well_: there is a major difference between $f(a)$ and $f(x)$ in this context. The former is a constant that results from using the given fixed value of $a\text{,}$ while the latter is the general expression for the rule that defines the function. The same is true for $f'(a)$ and $f'(x)\text{:}$ we must carefully distinguish between these expressions. Each time we find the tangent line, we need to evaluate the function and its derivative at a fixed $a$\-value.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_8_TanLine.svg)

_Image description:_ At left, there’s a graph of a polynomial function $y = f(x)$ and its tangent line at the point $(a,f(a))\text{.}$ There’s a small box shown around the point $(a,f(a))\text{.}$ At right, the graph is the magnified version of what appears in the box: this shows the point $(a,f(a))$ and how near that point, the tangent line function $y = L(x)$ is very close to the graph of $y = f(x)\text{.}$ We thus write $f(x) \approx L(x)\text{.}$

Figure 1.8.1. A function $y = f(x)$ and its tangent line at the point $(a,f(a))\text{:}$ at left, from a distance, and at right, up close. At right, we label the tangent line function by $y = L(x)$ and observe that for $x$ near $a\text{,}$ $f(x) \approx L(x)\text{.}$

In Figure 1.8.1, we see the graph of a function $f$ and its tangent line at the point $(a,f(a))\text{.}$ Notice how when we zoom in we see the local linearity of $f$ more clearly highlighted. The function and its tangent line are nearly indistinguishable up close. Local linearity can also be seen dynamically in [this interactive graphic](https://gvsu.edu/s/6J).

## The local linearization {#the-local-linearization}
<!-- locator: Ch 1 §1.8.3 -->

A slight change in perspective and notation will enable us to be more precise in discussing how the tangent line approximates $f$ near $x = a\text{.}$ By solving for $y\text{,}$ we can write the equation for the tangent line as

$$
y = f'(a)(x-a) + f(a)
$$

This line is itself a function of $x\text{.}$ Replacing the variable $y$ with the expression $L(x)\text{,}$ we call

$$
L(x) = f'(a)(x-a) + f(a)
$$

the _local linearization of $f$_ at the point $(a,f(a))\text{.}$ In this notation, $L(x)$ is nothing more than a new name for the tangent line. As we saw above, for $x$ close to $a\text{,}$ $f(x) \approx L(x)\text{.}$

### Example 1.8.2.

Suppose that a function $y = f(x)$ has its tangent line approximation given by $L(x) = 3 - 2(x-1)$ at the point $(1,3)\text{,}$ but we do not know anything else about the function $f\text{.}$ How can we estimate the value of $f(x)$ for $x$ near $1\text{?}$

**Solution.**

To estimate a value of $f(x)$ for $x$ near 1, such as $f(1.2)\text{,}$ we can use the fact that $f(1.2) \approx L(1.2)$ and hence

$$
f(1.2) \approx L(1.2) = 3 - 2(1.2-1) = 3 - 2(0.2) = 2.6\text{.}
$$

We emphasize that $y = L(x)$ is simply a new name for the tangent line function. Using this new notation and our observation that $L(x) \approx f(x)$ for $x$ near $a\text{,}$ it follows that we can write

$$
f(x) \approx f(a) + f'(a)(x-a) \ \text{for} \ x \ \text{near} \ a\text{.}
$$

#### Activity 1.8.2.

Suppose it is known that for a given differentiable function $y = g(x)\text{,}$ its local linearization at the point where $a = -1$ is given by $L(x) = -2 + 3(x+1)\text{.}$

##### (a)

Compute the values of $L(-1)$ and $L'(-1)\text{.}$

##### (b)

What must be the values of $g(-1)$ and $g'(-1)\text{?}$ Why?

##### (c)

Do you expect the value of $g(-1.03)$ to be greater than or less than the value of $g(-1)\text{?}$ Why?

##### (d)

Use the local linearization to estimate the value of $g(-1.03)\text{.}$

##### (e)

Suppose that you also know that $g''(-1) = 2\text{.}$ What does this tell you about the graph of $y = g(x)$ at $a = -1\text{?}$

##### (f)

For $x$ near $-1\text{,}$ sketch the graph of the local linearization $y = L(x)$ as well as a possible graph of $y = g(x)$ on the axes provided.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_8_Act1.svg)

_Image description:_ Axes for plotting $y = g(x)$ and its given tangent line. While there is not scale on the axes or grid, if the boxes are taken to be $1 \times 1\text{,}$ the horizontal and vertical axes then range from $-5$ to $2\text{.}$

From Activity 1.8.2, we see that the local linearization $y = L(x)$ is a linear function that shares two important values with the function $y = f(x)$ that it is derived from. In particular,

-   because $L(x) = f(a) + f'(a)(x-a)\text{,}$ it follows that $L(a) = f(a)\text{;}$ and
    
-   because $L$ is a linear function, its derivative is its slope.
    

Hence, $L'(x) = f'(a)$ for every value of $x\text{,}$ and specifically $L'(a) = f'(a)\text{.}$ Therefore, we see that $L$ is a linear function that has both the same value and the same slope as the function $f$ at the point $(a,f(a))\text{.}$

Thus, if we know the linear approximation $y = L(x)$ for a function, we know the original function’s value and its slope at the point of tangency. What remains unknown, however, is the shape of the function $f$ at the point of tangency. There are essentially four possibilities, as shown in Figure 1.8.3.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_8_Options.svg)

_Image description:_ We describe the graphs from left to right. The first graph is always concave up on the interval shown, and thus its tangent line falls below the graph at the point of tangency. The second graph is always concave down on the interval shown, and thus its tangent line lies above the graph at the point of tangency. The third graph is concave down to the left of the point of tangency and concave up to the right of that point; this makes the tangent line lie above the curve to the left of the point of tangency, and lie below the curve to the right of that point. The fourth and final graph is concave up to the left of the point of tangency and concave down to the right of that point; this makes the tangent line lie below the curve to the left of the point of tangency, and lie above the curve to the right of that point.

Figure 1.8.3. Four possible graphs for a nonlinear differentiable function and how it can be situated relative to its tangent line at a point.

These possible shapes result from the fact that there are three options for the value of the second derivative: either $f''(a) \lt 0\text{,}$ $f''(a) = 0\text{,}$ or $f''(a) \gt 0\text{.}$

-   If $f''(a) \gt 0\text{,}$ then we know the graph of $f$ is concave up, and we see the first possibility on the left, where the tangent line lies entirely below the curve.
    
-   If $f''(a) \lt 0\text{,}$ then $f$ is concave down and the tangent line lies above the curve, as shown in the second figure.
    
-   If $f''(a) = 0$ and $f''$ changes sign at $x = a\text{,}$ the concavity of the graph will change, and we will see either the third or fourth figure. (Footnote: It is possible that $f''(a) = 0$ but $f''$ does not change sign at $x = a\text{,}$ in which case the graph will look like one of the first two options.)
    
-   A fifth option (which is not very interesting) can occur if the function $f$ itself is linear, so that $f(x) = L(x)$ for all values of $x\text{.}$
    

The plots in Figure 1.8.3 highlight yet another important thing that we can learn from the concavity of the graph near the point of tangency: whether the tangent line lies above or below the curve itself. This is key because it tells us whether or not the tangent line approximation’s values will be too large or too small in comparison to the true value of $f\text{.}$ For instance, in the first situation in the leftmost plot in Figure 1.8.3 where $f''(a) > 0\text{,}$ because the tangent line falls below the curve, we know that $L(x) \le f(x)$ for all values of $x$ near $a\text{.}$

#### Activity 1.8.3.

This activity concerns a function $f(x)$ about which the following information is known:

-   $f$ is a differentiable function defined at every real number $x$
    
-   $\displaystyle f(2) = -1$
    
-   $y = f'(x)$ has its graph given in the following figure.
    

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_8_Act2.svg)

_Image description:_ There are three sets of coordinate axes provided, all with $x$ ranging from $-2$ to $6\text{,}$ and $y$ ranging from $-4$ to $4\text{.}$ The leftmost and rightmost axes are blank and will be used for plotting $y = f(x)$ and $y = f''(x)\text{,}$ respectively.

On the middle set of axes, a plot of $f'(x)$ is given; this function is a parabola with vertex $(2,2)\text{,}$ opening down, and passing through $(0,0)$ and $(4,0)\text{.}$

Your overall task is to determine as much information as possible about $f$ (especially near the value $a = 2$) by responding to the questions below.

##### (a)

Find a formula for the tangent line approximation, $L(x)\text{,}$ to $f$ at the point $(2,-1)\text{.}$

##### (b)

Use the tangent line approximation to estimate the value of $f(2.07)\text{.}$ Show your work carefully and clearly.

##### (c)

Sketch a graph of $y = f''(x)$ on the righthand grid in the provided figure; label it appropriately. Write a sentence to explain why your graph looks the way it does.

##### (d)

Is the slope of the tangent line to $y = f(x)$ increasing, decreasing, or neither when $x = 2\text{?}$ Explain.

##### (e)

Sketch a possible graph of $y = f(x)$ near $x = 2$ on the lefthand grid in the provided figure. Include a sketch of $y=L(x)$ (found in part (a)). Explain how you know the graph of $y = f(x)$ looks like you have drawn it.

##### (f)

Does your estimate in (b) over- or under-estimate the true value of $f(2.07)\text{?}$ Why?

The idea that a differentiable function looks linear and can be well-approximated by a linear function is an important one that finds wide application in calculus. For example, by approximating a function with its local linearization, it is possible to develop an effective algorithm to estimate the zeroes of a function. Local linearity also helps us to make further sense of certain challenging limits. For instance, we have seen that the limit

$$
\lim_{x \to 0} \frac{\sin(x)}{x}
$$

is indeterminate, because both its numerator and denominator tend to 0. While there is no algebra that we can do to simplify $\frac{\sin(x)}{x}\text{,}$ it is straightforward to show that the linearization of $f(x) = \sin(x)$ at the point $(0,0)$ is given by $L(x) = x\text{.}$ Hence, for values of $x$ near 0, $\sin(x) \approx x\text{,}$ and therefore

$$
\frac{\sin(x)}{x} \approx \frac{x}{x} = 1\text{,}
$$

which makes plausible the fact that

$$
\lim_{x \to 0} \frac{\sin(x)}{x} = 1\text{.}
$$

Another important question — one that we study in depth in second semester calculus — regards how accurate the tangent line approximation remains as we move away from the point of tangency. We explore some related ideas in the next activity.

#### Activity 1.8.4.

Consider $f(x) = 0.1 x^2 - 1.1x + 3.4$ and $g(x) = -0.5x^2 + 2.5x - 2\text{.}$

##### (a)

Compute $f(3)\text{,}$ $f'(3)\text{,}$ $g(3)\text{,}$ and $g'(3)\text{.}$ What do you observe?

##### (b)

Determine $L(x)\text{,}$ the local linear approximation to $f(x)$ at $x = 3\text{.}$ Explain why this function is also the local linear approximation to $g(x)$ at $x = 3\text{.}$

##### (c)

Complete the following table of values for $f(x)\text{,}$ $g(x)\text{,}$ and $L(x)\text{:}$

Table 1.8.4. Values of $f(x)\text{,}$ $g(x)\text{,}$ and $L(x)\text{.}$

| $x$ | $2.9$ | $2.99$ | $2.999$ | $3$ | $3.001$ | $3.01$ | $3.1$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ |  |  |  |  |  |  |  |
| $g(x)$ |  |  |  |  |  |  |  |
| $L(x)$ |  |  |  |  |  |  |  |

What do you notice about how $L(x)$ approximates $f(x)$ and $g(x)$ near $x = 3\text{?}$

##### (d)

On the axes provided in Figure 1.8.5, plot $f(x)\text{,}$ $g(x)\text{,}$ and $L(x)$ near $x = 3\text{.}$ In addition, compute $f''(3)\text{,}$ $g''(3)\text{,}$ and $L''(3)\text{.}$ How do the second derivative values and the graph explain why $L(x)$ is a better approximation for one of the functions than it is for the other?

![described in detail following the image](https://activecalculus.org/single2e/generated/prefigure/F-act-1-8-3-axe.svg)

_Image description:_ Axes for plotting $f(x)\text{,}$ $g(x)\text{,}$ and $L(x)$ near $x = 3\text{.}$

Figure 1.8.5. Axes for plotting $f(x)\text{,}$ $g(x)\text{,}$ and $L(x)$ near $x = 3\text{.}$

## Summary {#summary}
<!-- locator: Ch 1 §1.8.4 -->

-   The tangent line to a differentiable function $y = f(x)$ at the point $(a,f(a))$ is given in point-slope form by the equation
    
    $$
    y - f(a) = f'(a)(x-a)\text{.}
    $$
    
-   The principle of local linearity tells us that if we zoom in on a point where a function $y = f(x)$ is differentiable, the function will be indistinguishable from its tangent line. That is, a differentiable function looks linear when viewed up close. We rename the tangent line to be the function $y = L(x)\text{,}$ where $L(x) = f(a) + f'(a)(x-a)\text{.}$ Thus, $f(x) \approx L(x)$ for all $x$ near $x = a\text{.}$
    
-   If we know the tangent line approximation $L(x) = f(a) + f'(a)(x-a)$ to a function $y=f(x)\text{,}$ then because $L(a) = f(a)$ and $L'(a) = f'(a)\text{,}$ we also know the values of both the function and its derivative at the point where $x = a\text{.}$ In other words, the linear approximation tells us the height and slope of the original function. If, in addition, we know the value of $f''(a)\text{,}$ we then know whether the tangent line lies above or below the graph of $y = f(x)\text{,}$ depending on the concavity of $f\text{.}$
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.8.5 -->

_Interactive exercise omitted; see the original section._

### 7.

A certain function $y=p(x)$ has its local linearization at $a = 3$ given by $L(x) = -2x + 5\text{.}$

-   (a) What are the values of $p(3)$ and $p'(3)\text{?}$ Why?
    
-   (b) Estimate the value of $p(2.79)\text{.}$
    
-   (c) Suppose that $p''(3) = 0$ and you know that $p''(x) \lt 0$ for $x \lt 3\text{.}$ Is your estimate in (b) too large or too small?
    
-   (d) Suppose that $p''(x) \gt 0$ for $x \gt 3\text{.}$ Use this fact and the additional information above to sketch an accurate graph of $y = p(x)$ near $x = 3\text{.}$ Include a sketch of $y = L(x)$ in your work.
    

### 8.

A potato is placed in an oven, and the potato’s temperature $F$ (in degrees Fahrenheit) at various points in time is taken and recorded in the following table. Time $t$ is measured in minutes.

Table 1.8.6. Temperature data for the potato.

| $t$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ | $60$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $F(t)$ | $65$ | $94.7$ | $141.7$ | $167.6$ | $182.4$ | $197.9$ | $209.3$ |

-   (a) Use a central difference to estimate $F'(30)\text{.}$ Use this estimate as needed in subsequent questions.
    
-   (b) Find the local linearization $y = L(t)$ to the function $y = F(t)$ at the point where $a = 30\text{.}$
    
-   (c) Determine an estimate for $F(33)$ by employing the local linearization.
    
-   (d) Do you think your estimate in (c) is too large or too small? Why?
    

### 9.

An object moving along a straight line path has a differentiable position function $y = s(t)\text{;}$ $s(t)$ measures the object’s position relative to the origin at time $t\text{.}$ It is known that at time $t = 9$ seconds, the object’s position is $s(9) = 4$ feet (i.e., 4 feet to the right of the origin). Furthermore, the object’s instantaneous velocity at $t = 9$ is $-1.2$ feet per second, and its acceleration at the same instant is $0.08$ feet per second per second.

-   (a) Use local linearity to estimate the position of the object at $t = 9.34\text{.}$
    
-   (b) Is your estimate likely too large or too small? Why?
    
-   (c) In everyday language, describe the behavior of the moving object at $t = 9\text{.}$ Is it moving toward the origin or away from it? Is its velocity increasing or decreasing?
    

### 10.

For a certain function $f\text{,}$ its derivative is known to be $f'(x) = (x-1)e^{-x^2}\text{.}$ Note that you do not know a formula for $y = f(x)\text{.}$

-   (a) At what $x$\-value(s) is $f'(x) = 0\text{?}$ Justify your answer algebraically, but include a graph of $f'$ to support your conclusion.
    
-   (b) Reasoning graphically, for what intervals of $x$\-values is $f''(x) \gt 0\text{?}$ What does this tell you about the behavior of the original function $f\text{?}$ Explain.
    
-   (c) Assuming that $f(2) = -3\text{,}$ estimate the value of $f(1.88)$ by finding and using the tangent line approximation to $f$ at $x=2\text{.}$ Is your estimate larger or smaller than the true value of $f(1.88)\text{?}$ Justify your answer.

## The line that just touches {#short-tangent-line}
<!-- locator: §1.8.2 -->
<!-- concept: tangent-line -->
<!-- short -->

You drive at night along a winding road. The road bends, but your headlights shine straight ahead, in the direction you are going at that moment. The **tangent line** is like that beam: a straight line that leaves the curve in the direction the curve has at that point.

There is one difference. A beam only shines forwards, and a tangent line runs both ways.

You need two things to write it down: the point $(a, f(a))$ and the slope $f'(a)$.

$$
y = f(a) + f'(a)(x - a)
$$

**Example.** Suppose $f(2) = 5$ and $f'(2) = 3$.

1. The point is $(2, 5)$ and the slope is 3.
2. Fill them in: $y = 5 + 3(x - 2)$.
3. Check the point: at $x = 2$ you get $5 + 3 \times 0 = 5$.
4. Check the slope: at $x = 3$ you get $5 + 3 \times 1 = 8$. One step to the right, the line has gone up by 3.

## Using the line to estimate {#short-local-linearization}
<!-- locator: §1.8.3 -->
<!-- concept: local-linearization -->
<!-- short -->

You are 50 km into a drive, and the speedometer shows 80 km per hour. Where will you be in 3 minutes? You do not need to know every bend and traffic light ahead. Three minutes is $0.05$ hours, so add $80 \times 0.05 = 4$ and say: at about 54 km.

You started from what you know and added the rate times a small step. For any function this is called the **local linearization**. It uses the tangent line, which is easy, in place of the curve, which may be hard:

$$
L(x) = f(a) + f'(a)(x - a)
$$

**Example.** What is $\sqrt{102}$, without a calculator? You know $\sqrt{100} = 10$, and the slope of $\sqrt{x}$ at 100 is $0.05$.

1. Start from what you know: 10.
2. The step is $102 - 100 = 2$.
3. Estimate: $10 + 0.05 \times 2 = 10.1$.

The true value is about $10.0995$. That is very close.

Stay near the start, though. In three hours the drive may look quite different, and the further you go, the more a curve bends away from its line.

If the curve is concave up, the line lies below it and your estimate is too low. For example, if $f(10) = 50$ and $f'(10) = 4$, the line gives $f(10.5) \approx 50 + 4(0.5) = 52$, and a concave up curve is a little higher than that.
