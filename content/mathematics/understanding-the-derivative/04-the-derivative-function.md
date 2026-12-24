---
slug: the-derivative-function
title: The derivative function
objectives:
- Explain how the derivative of a function is itself a function
- Sketch the graph of f' from the graph of f, reading heights of f' as slopes of f
- Find a formula for f'(x) with the limit definition
concepts:
- derivative-function
exercises:
- key: recall-derivative-heights
  concept: derivative-function
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: How are the graphs of $f$ and $f'$ related?
  format: choice
  options:
  - text: The height of $f'$ at $x$ is the slope of $f$ at $x$
    correct: true
  - text: The slope of $f'$ at $x$ is the height of $f$ at $x$
    note: 'That is the wrong way round: slopes of f become heights of f''.'
  - text: $f'$ is the graph of $f$ shifted down
    note: A shift keeps every slope the same. It does not record them.
  - text: The height of $f'$ is the height of $f$ divided by $x$
    note: The derivative depends on how f changes, not on height divided by x.
  reference_answer: 'Measure the slope of $f$ at each $x$ and plot it as a height: that graph is $f''$.'
- key: apply-derivative-function-value
  concept: derivative-function
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Let $f(x) = x^2 + x$. Use the limit definition to find a formula for $f'(x)$. What is $f'(4)$?
  format: numeric
  answer: 9
  tolerance: 0.001
  reference_answer: $\frac{f(x + h) - f(x)}{h} = 2x + 1 + h$, so $f'(x) = 2x + 1$ and $f'(4) = 9$.
- key: apply-derivative-of-line
  concept: derivative-function
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The graph of $f$ is the line through $(0, 1)$ and $(2, 7)$. What is the graph of $f'$?
  format: choice
  options:
  - text: The horizontal line $y = 3$
    correct: true
  - text: The same line
    note: The line's height changes, but its slope does not.
  - text: The horizontal line $y = 1$
    note: 1 is where the line starts, not how steep it is.
  - text: The line $y = 3x$
    note: Its height would change with x, but the slope of f is always 3.
  reference_answer: The slope is $\frac{7 - 1}{2 - 0} = 3$ at every point, so $f'(x) = 3$ for all $x$.
- key: connect-horizontal-tangent
  concept: derivative-function
  kind: end_check
  stage: connect
  dimension: synthesis
  difficulty: 3
  prompt: The tangent line to $y = f(x)$ at $x = 2$ is horizontal. What must be true of the graph of $f'$?
  format: choice
  options:
  - text: It meets the $x$-axis at $x = 2$
    correct: true
  - text: It has a horizontal tangent line at $x = 2$
    note: That is about the slope of f'. We only know its height.
  - text: It has a gap at $x = 2$
    note: A slope of 0 is a perfectly good value. The derivative exists there.
  - text: It passes through $(2, f(2))$
    note: The height of f' is the slope of f, not the height of f.
  reference_answer: A horizontal tangent line has slope 0, so $f'(2) = 0$ and the graph of $f'$ meets the $x$-axis
    there.
- key: derivative-function-do-1
  concept: derivative-function
  kind: check
  dimension: application
  format: sort
  prompt: You see the graph of $f$. What does it tell you about $f'$?
  groups:
    $f'$ is positive:
    - The graph of $f$ is rising
    $f'$ is zero:
    - The top of a smooth hill
    $f'$ is negative:
    - The graph of $f$ is falling
  reference_answer: The height of $f'$ is the slope of $f$.
  difficulty: 2
- key: derivative-function-do-2
  concept: derivative-function
  kind: check
  dimension: application
  format: order
  prompt: The slopes of $f(x) = x^2$ are given by $f'(x) = 2x$. Put these points in order, from the lowest slope
    to the highest.
  items:
  - $x = -3$
  - $x = -1$
  - $x = 0$
  - $x = 2$
  reference_answer: The slopes are −6, −2, 0 and 4.
  difficulty: 2
- key: derivative-function-solve-3
  concept: derivative-function
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Find the derivative of $f(x) = x^2$ from the definition.
  text: $\frac{(x + h)^2 - x^2}{h} =$ {{$\frac{2xh + h^2}{h}$}} $=$ {{$2x + h$}}. As $h \to 0$, this becomes {{$2x$}}.
  decoys:
  - $\frac{h^2}{h}$
  - $x^2$
  - $2h$
  reference_answer: Expanding gives $x^2 + 2xh + h^2$. The $x^2$ cancels, and then one $h$ does.
  difficulty: 3
- key: derivative-function-distinguish-1
  concept: derivative-function
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The graph of $f'$ has its lowest point at $x = 1$, and $f'(1) = 2$. What does the graph of $f$ do at $x
    = 1$?
  options:
  - text: It has its lowest point there too
    note: The lowest point belongs to $f'$. For $f$, the slope there is 2.
  - text: It falls, but less steeply than nearby
    note: For this, $f'(1)$ would have to be negative.
  - text: It climbs, but less steeply than nearby
    correct: true
  reference_answer: Heights on the graph of $f'$ are slopes on the graph of $f$. The lowest height, 2, is the gentlest
    slope, and it is still above 0.
  difficulty: 4
- key: derivative-function-transfer-1
  concept: derivative-function
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: The error of a model is $E(w) = w^2$, so $E'(w) = 2w$. In each step a program replaces $w$ by $w - 0.1
    \cdot E'(w)$. It starts at $w = 5$. What is $w$ after **two** steps?
  answer: 3.2
  tolerance: 0.001
  reference_answer: $5 - 0.1 \cdot 10 = 4$, and then $4 - 0.1 \cdot 8 = 3.2$. The slope is worked out again at each
    place, which is why the derivative as a *function* is needed. The steps get smaller as the valley gets flatter.
  difficulty: 4
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.4 -->

-   How does the limit definition of the derivative of a function $f$ lead to an entirely new (but related) function $f'\text{?}$
    
-   What is the difference between writing $f'(a)$ and $f'(x)\text{?}$
    
-   How is the graph of the derivative function $f'(x)$ related to the graph of $f(x)\text{?}$
    
-   What are some examples of functions $f$ for which $f'$ is not defined at one or more points?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.4.1 -->

We now know that the instantaneous rate of change of a function $f(x)$ at $x = a\text{,}$ or equivalently the slope of the tangent line to the graph of $y = f(x)$ at $x = a\text{,}$ is given by the value $f'(a)\text{.}$ In all of our examples so far, we have identified a particular value of $a$ as our point of interest: $a = 1\text{,}$ $a = 3\text{,}$ etc. But it is not hard to imagine that we will often be interested in the derivative value for more than just one $a$\-value, and possibly for many of them. In this section, we explore how we can move from computing the derivative at a single point to computing a formula for $f'(a)$ at any point $a\text{.}$ Indeed, the process of “taking the derivative” generates a new function, denoted by $f'(x)\text{,}$ derived from the original function $f(x)\text{.}$

#### Preview Activity 1.4.1.

Consider the function $f(x) = 4x - x^2\text{.}$

##### (a)

Use the limit definition to compute each of the following derivative values: $f'(0)\text{,}$ $f'(1)\text{,}$ $f'(2)\text{,}$ and $f'(3)\text{.}$

##### (b)

Observe that the work to find $f'(a)$ is the same, regardless of the value of $a\text{.}$ Based on your work in (a), what do you conjecture is the value of $f'(4)\text{?}$ How about $f'(5)\text{?}$ (_Note_: you should _not_ use the limit definition of the derivative to find either value.)

##### (c)

Conjecture a formula for $f'(a)$ that depends only on the value $a\text{.}$ That is, in the same way that we have a formula for $f(x)$ (recall $f(x) = 4x - x^2$), see if you can use your work above to guess a formula for $f'(a)$ in terms of $a\text{.}$

## How the derivative is itself a function {#how-the-derivative-is-itself-a-function}
<!-- locator: Ch 1 §1.4.2 -->

In your work in Preview Activity 1.4.1 with $f(x) = 4x - x^2\text{,}$ you may have found several patterns. One comes from observing that $f'(0) = 4\text{,}$ $f'(1) = 2\text{,}$ $f'(2) = 0\text{,}$ and $f'(3) = -2\text{.}$ That sequence of values leads us naturally to conjecture that $f'(4) = -4$ and $f'(5) = -6\text{.}$ We also observe that the particular value of $a$ has very little effect on the process of computing the value of the derivative through the limit definition. To see this more clearly, we compute $f'(a)\text{,}$ where $a$ represents a number to be named later. Following the now standard process of using the limit definition of the derivative,

$$
\begin{aligned} f'(a) =\mathstrut & \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} = \lim_{h \to 0} \frac{4(a + h) - (a + h)^2 - (4a-a^2)}{h}\\
=\mathstrut & \lim_{h \to 0} \frac{4a + 4h - a^2 - 2ha - h^2 - 4a+a^2}{h} = \lim_{h \to 0} \frac{4h - 2ha - h^2}{h}\\
=\mathstrut & \lim_{h \to 0} \frac{h(4 - 2a - h)}{h} = \lim_{h \to 0} (4 - 2a - h)\text{.} \end{aligned}
$$

Here we observe that neither $4$ nor $2a$ depend on the value of $h\text{,}$ so as $h \to 0\text{,}$ $(4 - 2a - h) \to (4 - 2a)\text{.}$ Thus, $f'(a) = 4 - 2a\text{.}$

This result is consistent with the specific values we found above: e.g., $f'(3) = 4 - 2(3) = -2\text{.}$ And indeed, our work confirms that the value of $a$ has almost no bearing on the process of computing the derivative. We note further that the letter being used is immaterial: whether we call it $a\text{,}$ $x\text{,}$ or anything else, the derivative at a given value is simply given by “4 minus 2 times the value.” We choose to use $x$ for consistency with the original function given by $y = f(x)\text{,}$ as well as for the purpose of graphing the derivative function. For the function $f(x) = 4x - x^2\text{,}$ it follows that $f'(x) = 4 - 2x\text{.}$

Because the value of the derivative function is linked to the graph of the original function, it makes sense to look at both of these functions plotted on the same domain.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_ffprimeplot.svg)

_Image description:_ Two adjacent plots: on the left, the graph of $f(x) = 4x - x^2\text{,}$ and on the right the graph of $f'(x) = 4 - 2x\text{.}$ Both graphs have $x$ ranging horizontally from $-1$ to $5\text{,}$ and $y$ ranging vertically from $-5$ to $5\text{.}$

On the left, the graph of $f(x) = 4x - x^2\text{,}$ which is a parabola with vertex $(2,4)$ and $x$\-intercepts $(0,0)$ and $(4,0)\text{.}$ In addition, portions of $5$ tangent lines are shown: at $(0,0)\text{,}$ $(1,3)\text{,}$ $(2,4)\text{,}$ $(3,3)\text{,}$ and $(4,0)\text{,}$ with respective slopes $4\text{,}$ $2\text{,}$ $0\text{,}$ $-2\text{,}$ and $-4\text{.}$

On the left, the graph of $f'(x) = 4 - 2x\text{,}$ which is a line with $y$\-intercept $(0,4)$ and $x$\-intercept and $(2,0)\text{.}$ In addition, $5$ points are labeled with their coordinates, showing the height of $f'(x)$ at each of them: $(0,4)\text{,}$ $(1,2)\text{,}$ $(2,0)\text{,}$ $(3,-2)\text{,}$ and $(4,-4)\text{.}$ These heights on the derivative graph match the corresponding slopes (at each value of $x$) on the graph of the original function.

Figure 1.4.1. The graphs of $f(x) = 4x - x^2$ (at left) and $f'(x) = 4 - 2x$ (at right). Slopes on the graph of $f$ correspond to heights on the graph of $f'\text{.}$

In Figure 1.4.1, on the left we show a plot of $f(x) = 4x - x^2$ together with a selection of tangent lines at the points we’ve considered above. On the right, we show a plot of $f'(x) = 4 - 2x$ with emphasis on the heights of the derivative graph at the same selection of points. Notice the connection between colors in the left and right graphs: the green tangent line on the original graph is tied to the green point on the right graph in the following way: _the slope of the tangent line_ at a point on the lefthand graph is the same as the _height_ at the corresponding point on the righthand graph. That is, at each respective value of $x\text{,}$ the slope of the tangent line to the original function is the same as the height of the derivative function. Do note, however, that the units on the vertical axes are different: in the left graph, the vertical units are simply the output units of $f\text{.}$ On the righthand graph of $y = f'(x)\text{,}$ the units on the vertical axis are units of $f$ per unit of $x\text{.}$

An excellent way to explore how the graph of $f(x)$ generates the graph of $f'(x)$ is through an interactive graphic. See, for instance, [gvsu.edu/s/5C](https://gvsu.edu/s/5C) or [gvsu.edu/s/5D](https://gvsu.edu/s/5D), via the sites of [David Austin](https://gvsu.edu/s/5r) and [Marc Renault](http://gvsu.edu/s/5p).

In [Section 1.3](https://activecalculus.org/single2e/sec-1-3-derivative-pt.html) when we first defined the derivative, we wrote the definition in terms of a value $a$ to find $f'(a)\text{.}$ As we have seen above, the letter $a$ is merely a placeholder, and it often makes more sense to use $x$ instead. For the record, here we restate the definition of the derivative.

### Definition 1.4.2.

Let $f$ be a function and $x$ an input value in the function’s domain. We define the derivative of $f$, a new function called $f'\text{,}$ by the formula $f'(x) = \lim_{h \to 0} \frac{f(x+h)-f(x)}{h}\text{,}$ provided this limit exists.

We now have two different natural questions we can ask about the derivative function:

1.  given a graph of $y = f(x)\text{,}$ how does this graph lead to the graph of the derivative function $y = f'(x)\text{?}$ and
    
2.  given a formula for $y = f(x)\text{,}$ how does the limit definition of derivative generate a formula for $y = f'(x)\text{?}$
    

Both of these issues are explored in the following activities.

#### Activity 1.4.2.

For each given graph of $y = f(x)\text{,}$ sketch an approximate graph of its derivative function, $y = f'(x)\text{,}$ on the axes immediately below. The scale of the grid for the graph of $f$ is $1 \times 1\text{;}$ assume the horizontal scale of the grid for the graph of $f'$ is identical to that for $f\text{.}$ If necessary, adjust and label the vertical scale on the axes for $f'\text{.}$

When you are finished with all 8 graphs, write several sentences that describe your overall process for sketching the graph of the derivative function, given the graph the original function. What are the values of the derivative function that you tend to identify first? What do you do thereafter? How do key traits of the graph of the derivative function exemplify properties of the graph of the original function?

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Act1a.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a cubic function $f$ that crosses the $x$\-axis three times. In the top right, there is a decreasing exponential function $g$ that is always positive and that approaches the $x$\-axis as $x$ increases without bound. Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $f'$ and $g'\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Act1b.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a function $p$ that looks like $\sin(x)$ that crosses the $x$\-axis three times to the left of the origin, at the origin, and three times to the right of the origin. In the top right, there is a function $q$ that has a horizontal asymptote of $y = 0$ in both directions, is always negative for $x \lt 0$ and always positive for $x \gt 0$ and that passes through the origin. Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $p'$ and $q'\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Act1c.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a function $r$ that is always increasing but occasionally levels off to have a horizontal tangent line, once to the left of $x=0\text{,}$ and once to the right of $x=0\text{.}$ In the top right, there is a function $s$ that looks like the absolute value function, but shifted slightly down; in other words, the graph of $s$ is a “V” with the point of the V located at $(0,-3)\text{.}$ Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $r'$ and $s'\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Act1d.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a function $w$ that looks like the absolute value of the sine function: the graph is a sequence of adjacent“humps”. In the top right, there is a function $z$ that looks like the rational function $y = \frac{1}{x}\text{.}$ Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $w'$ and $z'\text{.}$

For a dynamic investigation that allows you to experiment with graphing $f'$ when given the graph of $f\text{,}$ see [this interactive by Marc Renault](https://gvsu.edu/s/8y).

Now, recall the opening example of this section: we began with the function $y = f(x) = 4x - x^2$ and used the limit definition of the derivative to show that $f'(a) = 4 - 2a\text{,}$ or equivalently that $f'(x) = 4 - 2x\text{.}$ We subsequently graphed the functions $f$ and $f'$ as shown in Figure 1.4.1. Following Activity 1.4.2, we now understand that we could have constructed a fairly accurate graph of $f'(x)$ _without_ knowing a formula for either $f$ or $f'\text{.}$ At the same time, it is useful to know a formula for the derivative function whenever it is possible to find one.

In the next activity, we further explore the more algebraic approach to finding $f'(x)\text{:}$ given a formula for $y = f(x)\text{,}$ the limit definition of the derivative will be used to develop a formula for $f'(x)\text{.}$

#### Activity 1.4.3.

For each of the listed functions, determine a formula for the derivative function. For the first two, determine the formula for the derivative by thinking about the nature of the given function and its slope at various points; do not use the limit definition. For the latter four, use the limit definition. Pay careful attention to the function names and independent variables. It is important to be comfortable with using letters other than $f$ and $x\text{.}$ For example, given a function $p(z)\text{,}$ we call its derivative $p'(z)\text{.}$

##### (a)

$f(x) = 1$

##### (b)

$g(t) = t$

##### (c)

$p(z) = z^2$

##### (d)

$q(s) = s^3$

##### (e)

$F(t) = \dfrac{1}{t}$

##### (f)

$G(y) = \sqrt{y}$

## Summary {#summary}
<!-- locator: Ch 1 §1.4.3 -->

-   The limit definition of the derivative, $f'(x) = \lim_{h \to 0} \frac{f(x+h)-f(x)}{h}\text{,}$ produces a value for each $x$ at which the derivative is defined, and this leads to a new function $y = f'(x)\text{.}$ It is especially important to note that taking the derivative is a process that starts with a given function ($f$) and produces a new, related function ($f'$).
    
-   There is essentially no difference between writing $f'(a)$ (as we did regularly in [Section 1.3](https://activecalculus.org/single2e/sec-1-3-derivative-pt.html)) and writing $f'(x)\text{.}$ In either case, the variable is just a placeholder that is used to define the rule for the derivative function.
    
-   Given the graph of a function $y = f(x)\text{,}$ we can sketch an approximate graph of its derivative $y = f'(x)$ by observing that _heights_ on the derivative’s graph correspond to _slopes_ on the original function’s graph.
    
-   In Activity 1.4.2, we encountered some functions that had sharp corners on their graphs, such as the shifted absolute value function. At such points, the derivative fails to exist, and we say that $f$ is not differentiable there. For now, it suffices to understand this as a consequence of the jump that must occur in the derivative function at a sharp corner on the graph of the original function.
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.4.4 -->

_Interactive exercise omitted; see the original section._

### 10.

Let $f$ be a function with the following properties: $f$ is differentiable at every value of $x$ (that is, $f$ has a derivative at every point), $f(-2) = 1\text{,}$ and $f'(-2) = -2\text{,}$ $f'(-1) = -1\text{,}$ $f'(0) = 0\text{,}$ $f'(1) = 1\text{,}$ and $f'(2) = 2\text{.}$

-   (a) On the axes provided at left in Figure 1.4.3, sketch a possible graph of $y = f(x)\text{.}$ Explain why your graph meets the stated criteria.
    
-   (b) Conjecture a formula for the function $y = f(x)\text{.}$ Use the limit definition of the derivative to determine the corresponding formula for $y = f'(x)\text{.}$ Discuss both graphical and algebraic evidence for whether or not your conjecture is correct.
    

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ez3.svg)

_Image description:_ Two sets of blank axes for plotting $y = f(x)$ in (a) and $y = f'(x)$ in (b). Both sets of axes range horizontally from $x = -3.5$ to $x = 3.5\text{,}$ and vertically from $y = -3.5$ to $y = 3.5\text{.}$

Figure 1.4.3. Axes for plotting $y = f(x)$ in (a) and $y = f'(x)$ in (b).

### 11.

Consider the function $g(x) = x^2 - x + 3\text{.}$

-   (a) Use the limit definition of the derivative to determine a formula for $g'(x)\text{.}$
    
-   (b) Use a graphing utility to plot both $y = g(x)$ and your result for $y = g'(x)\text{;}$ does your formula for $g'(x)$ generate the graph you expected?
    
-   (c) Use the limit definition of the derivative to find a formula for $p'(x)$ where $p(x) = 5x^2 - 4x + 12\text{.}$
    
-   (d) Compare and contrast the formulas for $g'(x)$ and $p'(x)$ you have found. How do the constants 5, 4, 12, and 3 affect the results?
    

### 12.

For each graph that provides an original function $y = f(x)$ in Figure 1.4.4, your task is to sketch an approximate graph of its derivative function, $y = f'(x)\text{,}$ on the axes immediately below. View the scale of the grid for the graph of $f$ as being $1 \times 1\text{,}$ and assume the horizontal scale of the grid for the graph of $f'$ is identical to that for $f\text{.}$ If you need to adjust the vertical scale on the axes for the graph of $f'\text{,}$ you should label that accordingly.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Ez3a.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a function $f$ that is piecewise linear, consisting of line segments that connect the following points: $(-6,3)\text{,}$ $(-3,-3)\text{,}$ $(1,-1)\text{,}$ $(2,-1)\text{,}$ $(3,1)\text{,}$ $(5,-3)\text{,}$ and $(6,-3)\text{.}$ In the top right, there is a different function, also labeled $f$ that looks like the normal distribution (i.e., a bell curve), with its maximum at the point $(0,4)$ and a horizontal asymptote in each direction at $y = 1\text{.}$ Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $f'$ for each given graph.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Ez3b.svg)

_Image description:_ This image consists of $4$ sets of axes arranged in two rows and two columns. There is no scale on any of the axes. In the top left, there is a function $f$ that is piecewise-defined, consisting of pieces that are quadratic or linear. The first piece is a quadratic function that passes through $(-6,1)\text{,}$ $(-4,-3)$ (the vertex), and $(-3,-2)\text{;}$ the next piece is a line segment from $(-3,-2)$ to $(0,4)\text{;}$ the third piece is a quadratic function through $(0,4)\text{,}$ $(2,0)$ (the vertex), and $(3,1)\text{.}$ The final piece is a line segment through $(3,1)$ and $(6,2.5)\text{.}$ In the top right, there is a different function, also labeled $f$ that looks like the cosine function: one period of this curve has the function passing through the points $(0,2)\text{,}$ $(1,0)\text{,}$ $(2,-2)\text{,}$ $(3,0)\text{,}$ and $(4,2)\text{.}$ Beneath each of these two figures there are similar-sized blank coordinate axes for plotting $f'$ for each given graph.

Figure 1.4.4. Graphs of $y = f(x)$ and grids for plotting the corresponding graph of $y = f'(x)\text{.}$

### 13.

Let $g$ be a continuous function (that is, one with no jumps or holes in the graph) and suppose that a graph of $y= g'(x)$ is given by the graph on the right in Figure 1.4.5.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_4_Ez2.svg)

_Image description:_ Two adjacent coordinate axes where each grid has $x$ ranging horizontally from $-3.5$ to $-3.5\text{,}$ and $y$ ranging vertically from $-3.5$ to $-3.5\text{.}$ On the righthand graph, a plot of the piecewise constant function $g'(x)$ is shown, which has the value $g'(x) = 2$ on the intervals $-3.5 \lt x \lt -2$ and $0 \lt x \lt 2\text{,}$ and has the value $g'(x) = -2$ on the intervals $-2 \lt x \lt 0$ and $2 \lt x \lt 3.5\text{.}$

Figure 1.4.5. Axes for plotting $y = g(x)$ and, at right, the graph of $y = g'(x)\text{.}$

-   (a) Observe that for every value of $x$ that satisfies $0 \lt x \lt 2\text{,}$ the value of $g'(x)$ is constant. What does this tell you about the behavior of the graph of $y = g(x)$ on this interval?
    
-   (b) On what intervals other than $0 \lt x \lt 2$ do you expect $y = g(x)$ to be a linear function? Why?
    
-   (c) At which values of $x$ is $g'(x)$ not defined? What behavior does this lead you to expect to see in the graph of $y=g(x)\text{?}$
    
-   (d) Suppose that $g(0) = 1\text{.}$ On the axes provided at left in Figure 1.4.5, sketch an accurate graph of $y = g(x)\text{.}$

## The derivative is a function too {#short-derivative-function}
<!-- locator: §1.4.2 -->
<!-- concept: derivative-function -->
<!-- short -->

Imagine walking over a hill with a meter that shows how steep the ground is. At every step you write the reading down. At the end you have a second graph: not the height of the hill, but its steepness at each place.

The derivative does this for a curve. Find the slope at *every* point, and the slopes make a new function, called $f'(x)$.

The rule is simple: **the height of $f'$ is the slope of $f$.**

- Where $f$ rises, $f'$ is positive.
- Where $f$ falls, $f'$ is negative.
- Where $f$ is flat for a moment, $f'$ is zero.

**Example.** For $f(x) = x^2$ the derivative is $f'(x) = 2x$. Put in a place, and out comes the slope there:

- At $x = -1$: $2 \times (-1) = -2$, so the curve is falling.
- At $x = 0$: $2 \times 0 = 0$, the flat bottom.
- At $x = 3$: $2 \times 3 = 6$, a steep climb.
