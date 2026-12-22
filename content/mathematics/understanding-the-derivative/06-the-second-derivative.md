---
slug: the-second-derivative
title: The second derivative
objectives:
  - Use the sign of f' to tell where f is increasing or decreasing
  - Explain the second derivative as the rate of change of the first derivative, with units
  - Describe concavity with f' and f'', and say how a function is increasing or decreasing
concepts: [increasing-decreasing, second-derivative, concavity]
exercises:
  - key: check-increasing-decreasing
    concept: increasing-decreasing
    kind: check
    dimension: comprehension
    prompt: >-
      The function $f(x) = 4x - x^2$ has derivative $f'(x) = 4 - 2x$. On which interval is $f$ increasing, and on
      which is it decreasing? Justify your answer with the sign of $f'$.
    rubric:
      - criterion: Increasing
        weight: 0.35
        description: Says f is increasing for x < 2.
      - criterion: Decreasing
        weight: 0.35
        description: Says f is decreasing for x > 2.
      - criterion: Justification
        weight: 0.3
        description: Uses that f' = 4 - 2x is positive for x < 2 and negative for x > 2.
    reference_answer: >-
      $f'(x) = 4 - 2x$ is positive when $x < 2$ and negative when $x > 2$. So $f$ is increasing on
      $(-\infty, 2)$ and decreasing on $(2, \infty)$; at $x = 2$, the vertex, it changes from increasing to
      decreasing.
    difficulty: 2
  - key: check-second-derivative
    concept: second-derivative
    kind: check
    dimension: application
    prompt: >-
      Central differences of the potato data give $F'(20) \approx 3.645$ and $F'(40) \approx 1.515$, both in
      degrees Fahrenheit per minute. Use a central difference to estimate $F''(30)$, with units, and say what its
      sign means. (Activity 1.6.3)
    rubric:
      - criterion: Method
        weight: 0.3
        description: Divides F'(40) - F'(20) by 20.
      - criterion: Value
        weight: 0.3
        description: Gets about -0.1065.
      - criterion: Units
        weight: 0.2
        description: Gives degrees Fahrenheit per minute per minute.
      - criterion: Meaning
        weight: 0.2
        description: Says the rate of warming is decreasing, so the potato heats up more slowly.
    reference_answer: >-
      $F''(30) \approx \frac{F'(40) - F'(20)}{40 - 20} = \frac{1.515 - 3.645}{20} = \frac{-2.13}{20} = -0.1065$
      degrees Fahrenheit per minute per minute. It is negative, so at $t = 30$ the rate at which the potato warms
      is decreasing: it is still heating up, but more slowly each minute.
    difficulty: 3
  - key: check-concavity
    concept: concavity
    kind: check
    dimension: comprehension
    prompt: >-
      For a position function $s$ with velocity $v = s'$ and acceleration $a = v' = s''$, complete each sentence
      with one of increasing, decreasing, constant, concave up, concave down or linear. (1) On an interval where
      $v$ is positive, $s$ is … (2) On an interval where $a$ is positive, $v$ is … (3) On an interval where $a$
      is positive, $s$ is … (4) On an interval where $a$ is negative, $s$ is … (5) On an interval where $a$ is
      zero, $s$ is … (Activity 1.6.2)
    rubric:
      - criterion: Sentences 1 and 2
        weight: 0.3
        description: Increasing and increasing.
      - criterion: Sentences 3 and 4
        weight: 0.4
        description: Concave up and concave down.
      - criterion: Sentence 5
        weight: 0.3
        description: Linear. (A reason, such as constant velocity, is welcome but not required.)
    reference_answer: >-
      (1) increasing; (2) increasing; (3) concave up; (4) concave down; (5) linear, because the velocity is
      constant there, so the graph of $s$ is a straight line on that interval.
    difficulty: 2
  - key: end-potato-concavity
    concept: concavity
    kind: end_check
    dimension: analysis
    prompt: >-
      A potato's temperatures, in degrees Fahrenheit after $t$ minutes, are $F(10) = 94.7$, $F(20) = 141.7$,
      $F(30) = 167.6$ and $F(40) = 182.4$, and central differences give $F'(20) \approx 3.645$ and
      $F'(40) \approx 1.515$ °F per minute. On $[10, 40]$, is the temperature increasing at an increasing rate, at
      a constant rate, or at a decreasing rate? Explain with the data, and say whether $F$ is concave up or
      concave down there. (Activity 1.6.3)
    rubric:
      - criterion: Increasing
        weight: 0.25
        description: Notes the temperature rises on every step.
      - criterion: Decreasing rate
        weight: 0.4
        description: Cites the shrinking increases (47, 25.9, 14.8) or the falling estimates of F'.
      - criterion: Concavity
        weight: 0.35
        description: Says F is concave down there (F' decreasing, F'' negative).
    reference_answer: >-
      The temperature rises on every 10-minute step, by $47$, then $25.9$, then $14.8$ °F, so it is increasing.
      But the increases get smaller, and the rate of change falls from about 3.645 °F per minute at $t = 20$ to
      about 1.515 at $t = 40$. So $F'$ is decreasing: the temperature is increasing at a decreasing rate, and $F$
      is concave down on $[10, 40]$, with $F'' < 0$.
    difficulty: 3
  - key: end-acceleration
    concept: second-derivative
    kind: end_check
    dimension: comprehension
    prompt: >-
      A car's position $s(t)$ on a straight road is measured in thousands of feet, with $t$ in minutes. Its
      acceleration $a(t)$ is the instantaneous rate of change of its velocity $v(t)$. How is $a(t)$ computed from
      $v(t)$, and from $s(t)$? What are the units of $a(t)$? What can you say about the sign of $s''$ on an
      interval where $s'$ is increasing? (Activity 1.6.2)
    rubric:
      - criterion: From velocity
        weight: 0.25
        description: Says a(t) = v'(t).
      - criterion: From position
        weight: 0.25
        description: Says a(t) = s''(t), the second derivative of position.
      - criterion: Units
        weight: 0.25
        description: Thousands of feet per minute per minute.
      - criterion: Sign
        weight: 0.25
        description: >-
          Says s'' is positive, or at least nonnegative (s'' >= 0), where s' is increasing. Either earns full
          credit. Mentioning that s is concave up is optional.
    reference_answer: >-
      $a(t) = v'(t)$, and since $v(t) = s'(t)$, $a(t) = s''(t)$: acceleration is the second derivative of
      position. Its units are thousands of feet per minute per minute. Where $s'$ is increasing, its rate of
      change $s''$ is nonnegative, $s'' \ge 0$, and usually positive. It can be $0$ at a single point: $s' = t^3$
      is increasing, yet $s''(0) = 0$.
    difficulty: 2
  # Lesson recall bank: rule-graded, drafted by AI on 2026-12-22, pending owner review (docs/content-decisions.md)
  - key: recall-negative-derivative
    concept: increasing-decreasing
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: '$f''(x) < 0$ for every $x$ in an interval. What must be true of $f$ there?'
    format: choice
    options:
      - text: '$f$ is decreasing'
        correct: true
      - text: '$f$ is negative'
        note: 'A function can fall while staying positive, like a cooling cup of tea.'
      - text: '$f$ is concave down'
        note: 'Concavity depends on whether f'' rises or falls, not on its sign.'
      - text: '$f$ is increasing slowly'
        note: 'A negative slope means the graph goes down from left to right.'
    reference_answer: 'The derivative is the slope of the graph. Negative slopes mean the graph falls from left to right.'
  - key: recall-increasing-definition
    concept: increasing-decreasing
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'What does it mean for $f$ to be increasing on an interval?'
    format: choice
    options:
      - text: 'Whenever $x_1 < x_2$ in the interval, $f(x_1) < f(x_2)$'
        correct: true
      - text: '$f(x) > 0$ throughout the interval'
        note: 'That says the graph is above the axis, not that it rises.'
      - text: '$f''$ is increasing throughout the interval'
        note: 'That describes concave up.'
      - text: 'The graph bends upward'
        note: 'Bending is concavity. A graph can rise while bending down.'
    reference_answer: 'Increasing means larger inputs give larger outputs.'
  - key: apply-decreasing-below
    concept: increasing-decreasing
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: '$f''(x) = x - 4$. $f$ is decreasing for all $x$ less than which number?'
    format: numeric
    answer: 4
    tolerance: 0.001
    reference_answer: '$x - 4 < 0$ exactly when $x < 4$, so $f$ is decreasing for $x < 4$.'
  - key: apply-decreasing-interval
    concept: increasing-decreasing
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: '$f''(x) = x^2 - 9$. On which interval is $f$ decreasing?'
    format: choice
    options:
      - text: '$(-3, 3)$'
        correct: true
      - text: '$(-\infty, -3)$'
        note: 'Try x = -4: the derivative is 7, so f is rising there.'
      - text: '$(3, \infty)$'
        note: 'Try x = 4: the derivative is 7, so f is rising there.'
      - text: '$(0, 3)$ only'
        note: 'The derivative is also negative between -3 and 0. At -1 it is -8.'
    reference_answer: '$x^2 - 9 < 0$ when $x$ is between $-3$ and $3$.'
  - key: recall-second-derivative
    concept: second-derivative
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'What does $f''''$ measure?'
    format: choice
    options:
      - text: 'How fast the slope $f''$ is changing'
        correct: true
      - text: 'The square of the slope'
        note: 'The two marks mean taking the derivative twice, not squaring.'
      - text: 'How high the graph of $f$ is'
        note: 'Height is f itself.'
      - text: 'The average slope of $f$'
        note: 'It is a rate of change of slope, not an average.'
    reference_answer: '$f''''$ is the derivative of $f''$: the rate of change of the rate of change.'
  - key: apply-acceleration
    concept: second-derivative
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: 'An object''s velocity is $v(t) = 6t - 2$ metres per second. What is its acceleration, the second derivative of its position?'
    format: numeric
    answer: 6
    tolerance: 0.001
    unit: metres per second squared
    reference_answer: 'Acceleration is $v''(t)$. The velocity graph is a line with slope 6, so the acceleration is 6 at every time.'
  - key: apply-second-estimate
    concept: second-derivative
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: '$f''(1) = 5$ and $f''(3) = 1$. Estimate $f''''(2)$ with a central difference.'
    format: numeric
    answer: -2
    tolerance: 0.001
    reference_answer: '$\frac{f''(3) - f''(1)}{3 - 1} = \frac{1 - 5}{2} = -2$. The slope is falling.'
  - key: recall-concave-up
    concept: concavity
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: '$f''''(x) > 0$ throughout an interval. What must be true there?'
    format: choice
    options:
      - text: '$f''$ is increasing, so $f$ is concave up'
        correct: true
      - text: '$f$ is increasing'
        note: 'A concave-up graph can fall, like the left half of a parabola that opens upward.'
      - text: '$f$ is positive'
        note: 'Concavity says how the graph bends, not where it sits.'
      - text: '$f''$ is positive'
        note: 'The second derivative tells you f'' is rising. It could still be negative.'
    reference_answer: 'A positive second derivative means the slopes are growing, which bends the graph upward.'
  - key: recall-concave-tangent
    concept: concavity
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 2
    prompt: 'A graph is concave down near a point. Where does the tangent line at that point lie, close to the point?'
    format: choice
    options:
      - text: 'Above the graph'
        correct: true
      - text: 'Below the graph'
        note: 'That happens when the graph is concave up.'
      - text: 'Above on one side and below on the other'
        note: 'That needs the concavity to change at the point.'
      - text: 'Exactly on the graph'
        note: 'Only a straight line matches its tangent line.'
    reference_answer: 'A concave-down graph bends away beneath its tangent lines.'
  - key: apply-slowing-sales
    concept: concavity
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: 'A shop''s total sales $S(t)$ are still rising, but by less each month than the month before. What are the signs of $S''$ and $S''''$?'
    format: choice
    options:
      - text: '$S'' > 0$ and $S'''' < 0$'
        correct: true
      - text: '$S'' < 0$ and $S'''' < 0$'
        note: 'Sales are still rising, so the first derivative is positive.'
      - text: '$S'' > 0$ and $S'''' > 0$'
        note: 'The rise is getting smaller, so the slope is falling.'
      - text: '$S'' < 0$ and $S'''' > 0$'
        note: 'That describes sales falling more and more slowly.'
    reference_answer: 'Rising means a positive slope. Rising by less each time means the slope is decreasing.'
  - key: apply-slopes-list
    concept: concavity
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: 'The slopes of a smooth graph at $x = 1, 2, 3, 4$ are $-6, -4, -1, 3$. What do they suggest about the graph?'
    format: choice
    options:
      - text: 'It is concave up throughout, falling first and then rising'
        correct: true
      - text: 'It is concave down first and then concave up'
        note: 'The slopes rise the whole way, so the bend never changes.'
      - text: 'It is falling throughout'
        note: 'The last slope is positive, so the graph is rising by then.'
      - text: 'It is concave up only where the slope is positive'
        note: 'Concavity depends on the slopes increasing, not on their sign.'
    reference_answer: 'The slopes keep increasing, so the graph is concave up. They go from negative to positive, so it falls and then rises.'
  - key: connect-fever
    concept: concavity
    kind: end_check
    stage: connect
    dimension: synthesis
    difficulty: 3
    prompt: 'A patient''s temperature $H(t)$, in degrees after $t$ hours, has $H''(2) = 0.5$ and $H''''(2) = -0.3$. What is happening at $t = 2$?'
    format: choice
    options:
      - text: 'The temperature is rising, but more and more slowly'
        correct: true
      - text: 'The temperature is falling, because the second derivative is negative'
        note: 'The first derivative decides rising or falling, and it is positive.'
      - text: 'The temperature is rising faster and faster'
        note: 'That would need a positive second derivative.'
      - text: 'The temperature is at its highest'
        note: 'At a smooth peak the first derivative would be 0.'
    reference_answer: '$H'' > 0$ means rising, by about 0.5 degrees per hour. $H'''' < 0$ means that rate is itself falling.'
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.6 -->

-   How does the derivative of a function tell us whether the function is increasing or decreasing on an interval?
    
-   What can we learn by taking the derivative of the derivative (the _second_ derivative) of a function $f\text{?}$
    
-   What does it mean to say that a function is concave up or concave down? How are these characteristics connected to certain properties of the derivative of the function?
    
-   What are the units of the second derivative? How do they help us understand the rate of change of the rate of change?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.6.1 -->

Given a differentiable function $y= f(x)\text{,}$ we know that its derivative, $y = f'(x)\text{,}$ is a related function whose output at $x=a$ tells us the slope of the tangent line to $y = f(x)$ at the point $(a,f(a))\text{.}$ That is, heights on the derivative graph tell us the values of slopes on the original function’s graph.

At a point where $f'(x)$ is positive, the slope of the tangent line to $f$ is positive. Therefore, on an interval where $f'(x)$ is positive, the function $f$ is increasing (or rising). Similarly, if $f'(x)$ is negative on an interval, the graph of $f$ is decreasing (or falling).

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_Intro.svg)

_Image description:_ A plot of a cubic-looking function that might have formula $f(x) = 4x-x^3$ along with two of its tangent lines; one tangent line with slightly positive slope is shown at the point where $x \approx -0.9\text{,}$ and a second tangent line with quite negative slope is shown at the point where $x \approx 2.1\text{.}$

Figure 1.6.1. Two tangent lines on a graph.

The derivative of $f$ tells us not only _whether_ the function $f$ is increasing or decreasing on an interval, but also _how_ the function $f$ is increasing or decreasing. Look at the two tangent lines shown in Figure 1.6.1. We see that near point $A$ the value of $f'(x)$ is positive and relatively close to zero, so near that point the graph is rising slowly. By contrast, near point $B\text{,}$ the derivative is negative and relatively large in absolute value, so $f$ is decreasing rapidly near $B\text{.}$

Besides asking whether the value of the derivative function is positive or negative and whether it is large or small, we can also ask “how is the derivative changing?”

Because the derivative, $y = f'(x)\text{,}$ is itself a function, we can consider taking its derivative — the derivative of the derivative — and ask “what does the derivative of the derivative tell us about how the original function behaves?” We start with an investigation of a moving object.

#### Preview Activity 1.6.1.

The position of a car driving along a straight road at time $t$ in minutes is given by the function $y = s(t)$ whose graph is provided. The car’s position function has units measured in thousands of feet. For instance, the point $(2,4)$ on the graph indicates that after 2 minutes, the car has traveled 4000 feet.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_PA1.svg)

_Image description:_ This graph shows a position function that passes through the following key points: $(0,0)\text{,}$ $(0,0)\text{,}$ $(1,2)\text{,}$ $(2,4)\text{,}$ $(3,4)\text{,}$ $(4,6)\text{,}$ $(5,8)\text{,}$ $(7,8)\text{,}$ $(8,10)\text{,}$ $(9,12)\text{,}$ $(10,12)\text{,}$ $(11,14)\text{,}$ and $(12,16)\text{.}$ The position function never decreases, and on the intervals $2 \lt t \lt 3\text{,}$ $5 \lt t \lt 7\text{,}$ and $9 \lt t \lt 10$ is constant. In between those intervals, the function rises more and more quickly on the first half of the interval, and then rises less and less quickly on the second half of the interval. The overall graph is smooth and without sharp corners.

##### (a)

In everyday language, describe the behavior of the car over the provided time interval. In particular, you should carefully discuss what is happening on each of the time intervals $[0,1]\text{,}$ $[1,2]\text{,}$ $[2,3]\text{,}$ $[3,4]\text{,}$ and $[4,5]\text{,}$ plus provide commentary overall on what the car is doing on the interval $[0,12]\text{.}$

##### (b)

On the lefthand axes provided, sketch a careful, accurate graph of $y = s'(t)\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_PA1b.svg)

_Image description:_ Two sets of identical coordinate axes are provided. On each, the horizontal axis shows $t$\-values for $-2 \lt t \lt 12\text{;}$ the vertical axis is without scale, and shows both negative and positive values of $y\text{.}$

##### (c)

What is the meaning of the function $y = s'(t)$ in the context of the given problem? What can we say about the car’s behavior when $s'(t)$ is positive? when $s'(t)$ is zero? when $s'(t)$ is negative?

##### (d)

Rename the function you graphed in (b) to be called $y = v(t)\text{.}$ Describe the behavior of $v$ in words, using phrases like “$v$ is increasing on the interval $\ldots$” and “$v$ is constant on the interval $\ldots\text{.}$”

##### (e)

Sketch a graph of the function $y = v'(t)$ on the righthand axes provide in (b). Write at least one sentence to explain how the behavior of $v'(t)$ is connected to the graph of $y=v(t)\text{.}$

## Increasing or decreasing {#increasing-or-decreasing}
<!-- locator: Ch 1 §1.6.2 -->

So far, we have used the words _increasing_ and _decreasing_ intuitively to describe a function’s graph. Here we define these terms more formally.

### Definition 1.6.2.

Given a function $f(x)$ defined on the interval $(a,b)\text{,}$ we say that $f$ is increasing on $(a,b)$ provided that for all $x_1\text{,}$ $x_2$ in the interval $(a,b)\text{,}$ if $x_1 \lt x_2\text{,}$ then $f(x_1) \lt f(x_2)\text{.}$ Similarly, we say that $f$ is decreasing on $(a,b)$ provided that for all $x_1\text{,}$ $x_2$ in the interval $(a,b)\text{,}$ if $x_1 \lt x_2\text{,}$ then $f(x_1) \gt f(x_2)\text{.}$

Simply put, an increasing function is one that is rising as we move from left to right along the graph, and a decreasing function is one that falls as the value of the input increases. If the function has a derivative, the sign of the derivative tells us whether the function is increasing or decreasing.

Let $f$ be a function that is differentiable on an interval $(a,b)\text{.}$ It is possible to show that if $f'(x) > 0$ for every $x$ such that $a \lt x \lt b\text{,}$ then $f$ is increasing on $(a,b)\text{;}$ similarly, if $f'(x) \lt 0$ on $(a,b)\text{,}$ then $f$ is decreasing on $(a,b)\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_Intro2.svg)

_Image description:_ A plot of a periodic-looking function that might have formula $f(x) = 2\cos\left(\frac{\pi}{2}x\right) + \frac{1}{2}$ along with two of its tangent lines; one tangent line with negative slope is shown at the point where $x \approx 0.2\text{,}$ and a second tangent line with positive slope is shown at the point where $x \approx 2.2\text{.}$

Figure 1.6.3. A function that is decreasing on the intervals $-3 \lt x \lt -2$ and $0 \lt x \lt 2$ and increasing on $-2 \lt x \lt 0$ and $2 \lt x \lt 3\text{.}$

For example, the function pictured in Figure 1.6.3 is increasing on the entire interval $-2 \lt x \lt 0\text{,}$ and decreasing on the interval $0 \lt x \lt 2\text{.}$ Note that the value $x = 0$ is not included in either interval since at this location, the function is changing from increasing to decreasing.

## The Second Derivative {#the-second-derivative}
<!-- locator: Ch 1 §1.6.3 -->

We are now accustomed to investigating the behavior of a function by examining its derivative. The derivative of a function $f$ is a new function given by the rule

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h)-f(x)}{h}\text{.}
$$

Because $f'$ is itself a function, it is perfectly feasible for us to consider the derivative of the derivative, which is the new function $y = [f'(x)]'\text{.}$ We call this resulting function _the second derivative_ of $y = f(x)\text{,}$ and denote the second derivative by $y = f''(x)\text{.}$ Consequently, we will sometimes call $f'$ “the first derivative” of $f\text{,}$ rather than simply “the derivative” of $f\text{.}$

### Definition 1.6.4.

Let $f$ be a function and $x$ an input value in the function’s domain. We define the second derivative of $f$, a new function called $f''(x)\text{,}$ by the formula

$$
f''(x) = \lim_{h \to 0} \frac{f'(x+h)-f'(x)}{h}\text{,}
$$

provided this limit exists. That is, $f''(x)$ is given by limit definition of the derivative of the first derivative.

The meaning of the derivative function still holds, so when we compute $y = f''(x)\text{,}$ this new function measures slopes of tangent lines to the curve $y = f'(x)\text{,}$ as well as the instantaneous rate of change of $y = f'(x)\text{.}$ In other words, just as the first derivative measures the rate at which the original function changes, the second derivative measures the rate at which the first derivative changes. The second derivative will help us understand how the rate of change of the original function is itself changing.

## Concavity {#concavity}
<!-- locator: Ch 1 §1.6.4 -->

In addition to asking _whether_ a function is increasing or decreasing, it is also natural to inquire _how_ a function is increasing or decreasing. There are three basic behaviors that an increasing function can demonstrate on an interval, as pictured in Figure 1.6.5: the function can increase more and more rapidly, it can increase at the same rate, or it can increase in a way that is slowing down. Fundamentally, we are beginning to think about how a particular curve bends, with the natural comparison being made to lines, which don’t bend at all. More than this, we want to understand how the bend in a function’s graph is tied to behavior characterized by the first derivative of the function.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_3optsi.svg)

_Image description:_ Three adjacent graphs: at left, a function that is always increasing, but doing so in a way that “bends upward” as we move from left to right; in the middle, a function that is always increasing at a constant rate (that is, a graph of a line with positive slope); and at right, a function that is always increasing, but doing so in a way that “bends downward” as we move from left to right.

Figure 1.6.5. Three functions that are all increasing, but doing so in different ways.

On the leftmost curve in Figure 1.6.5, imagine drawing a sequence of tangent lines to the curve. As we move from left to right, the slopes of those tangent lines will increase. Therefore, the rate of change of the pictured function is increasing, and this explains why we sometimes say this function is _increasing at an increasing rate_. For the rightmost graph in Figure 1.6.5, observe that as $x$ increases, the function increases, but the slopes of the tangent lines decrease. This function is _increasing at a decreasing rate_.

Similar options hold for how a function can decrease. Here we must be extra careful with our language, because decreasing functions involve negative slopes. Negative numbers present an interesting tension between common language and mathematical language. For example, it can be tempting to say that “$-100$ is bigger than $-2\text{.}$” But we must remember that “greater than” describes how numbers lie on a number line: $x \gt y$ provided that $x$ lies to the right of $y\text{.}$ So of course, $-100$ is less than $-2\text{.}$ Informally, it can be helpful to say that “$-100$ is more negative than $-2\text{.}$” When a function’s values are negative, and those values get more negative as the input increases, the function must be decreasing. The situation gets a bit more complicated when we think about how the slope of the tangent line to a decreasing function changes as we move from left to right.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_3optsd.svg)

_Image description:_ Three adjacent graphs: at left, a function that is always decreasing, but doing so in a way that “bends upward” as we move from left to right; in the middle, a function that is always decreasing at a constant rate (that is, a graph of a line with negative slope); and at right, a function that is always decreasing, but doing so in a way that “bends downward” as we move from left to right.

Figure 1.6.6. From left to right, three functions that are all decreasing, but doing so in different ways.

The three graphs shown in Figure 1.6.6 show three possibilities for how a function can decrease in a consistent way. The middle graph depicts a function decreasing at a constant rate. If we imagine a sequence of tangent lines on the leftmost graph, the slopes of the tangent lines get less and less negative as we move from left to right. That means that the values of the first derivative of the leftmost function, while all negative, are increasing. In the rightmost curve in Figure 1.6.6, observe that as $x$ increases, the function value decreases, and the slopes of the tangent lines decrease (because they become more and more negative). That means that the values of the first derivative of the rightmost function are all negative and decreasing.

In calculus, we describe these possible behaviors through the language of _concavity_. When a curve opens upward on a given interval, such as the parabola $y = x^2$ or the natural exponential function $y = e^x\text{,}$ we say that the curve is _concave up_ on that interval. Likewise, when a curve opens down, such as the parabola $y = -x^2$ or the opposite of the exponential function $y = -e^{x}\text{,}$ we say that the function is _concave down_. Concavity is linked to both the first and second derivatives of the function.

In Figure 1.6.7, we see two functions and a sequence of tangent lines to each. On the lefthand plot, where the function is concave up, observe that the tangent lines always lie below the curve itself, and the slopes of the tangent lines are increasing as we move from left to right. In other words, the function $f$ is concave up on the interval shown because its derivative, $f'\text{,}$ is increasing on that interval. Similarly, on the righthand plot in Figure 1.6.7, where the function shown is concave down, we see that the tangent lines always lie above the curve, and the slopes of the tangent lines are decreasing as we move from left to right. The fact that its derivative, $f'\text{,}$ is decreasing makes $f$ concave down on the interval.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_concavity.svg)

_Image description:_ Two adjacent images. At left, a function looks like the parabola given by $y = (x-1)^2+\frac{1}{2}$ along with four tangent lines that emphasize how the slope of the tangent line is increasing as we move from left to right. At right, a function looks like the parabola given by $y = -(x-1)^2+\frac{5}{2}$ along with four tangent lines that emphasize how the slope of the tangent line is decreasing as we move from left to right.

Figure 1.6.7. At left, a function that is concave up; at right, one that is concave down.

We state these most recent observations formally as the definitions of the terms _concave up_ and _concave down_.

### Definition 1.6.8.

Let $f$ be a differentiable function on an interval $(a,b)\text{.}$ Then $f$ is concave up on $(a,b)$ if and only if $f'$ is increasing on $(a,b)\text{;}$ $f$ is concave down on $(a,b)$ if and only if $f'$ is decreasing on $(a,b)\text{.}$

Returning to Figure 1.6.6 with the three decreasing functions, we can now say that the leftmost function is “decreasing and concave up”, while the function on the right is “decreasing and concave down”. Applying the language of concavity to the options for increasing functions shown in Figure 1.6.5, the leftmost function is “increasing and concave up”, while the function on the right is “increasing and concave down”.

In Activity 1.6.2, we revisit Preview Activity 1.6.1 to use these latest ideas involving the second derivative and the concavity of a function.

#### Activity 1.6.2.

The position of a car driving along a straight road at time $t$ in minutes is given by the function $y = s(t)$ that is pictured in the following graph. The car’s position function has units measured in thousands of feet. Remember that you worked with this function and sketched graphs of $y = v(t) = s'(t)$ and $y = v'(t)$ in Preview Activity 1.6.1.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_PA1.svg)

_Image description:_ This graph shows a position function that passes through the following key points: $(0,0)\text{,}$ $(0,0)\text{,}$ $(1,2)\text{,}$ $(2,4)\text{,}$ $(3,4)\text{,}$ $(4,6)\text{,}$ $(5,8)\text{,}$ $(7,8)\text{,}$ $(8,10)\text{,}$ $(9,12)\text{,}$ $(10,12)\text{,}$ $(11,14)\text{,}$ and $(12,16)\text{.}$ The position function never decreases, and on the intervals $2 \lt t \lt 3\text{,}$ $5 \lt t \lt 7\text{,}$ and $9 \lt t \lt 10$ is constant. In between those intervals, the function rises more and more quickly on the first half of the interval, and then rises less and less quickly on the second half of the interval. The overall graph is smooth and without sharp corners.

##### (a)

On what intervals is the position function $y = s(t)$ increasing? decreasing? Why?

##### (b)

On which intervals is the velocity function $y = v(t) = s'(t)$ increasing? decreasing? neither? Why?

##### (c)

_Acceleration_ is defined to be the instantaneous rate of change of velocity, as the acceleration of an object measures the rate at which the velocity of the object is changing. Say that the car’s acceleration function is named $a(t)\text{.}$ How is $a(t)$ computed from $v(t)\text{?}$ How is $a(t)$ computed from $s(t)\text{?}$ Explain.

##### (d)

What can you say about $s''$ whenever $s'$ is increasing? Why?

##### (e)

Using only the words _increasing_, _decreasing_, _constant_, _concave up_, _concave down_, and _linear_, complete the following sentences. For the position function $s$ with velocity $v$ and acceleration $a\text{,}$

-   on an interval where $v$ is positive, $s$ is \_\_\_\_\_.
    
-   on an interval where $v$ is negative, $s$ is \_\_\_\_\_.
    
-   on an interval where $v$ is zero, $s$ is \_\_\_\_\_.
    
-   on an interval where $a$ is positive, $v$ is \_\_\_\_\_.
    
-   on an interval where $a$ is negative, $v$ is \_\_\_\_\_.
    
-   on an interval where $a$ is zero, $v$ is \_\_\_\_\_.
    
-   on an interval where $a$ is positive, $s$ is \_\_\_\_\_.
    
-   on an interval where $a$ is negative, $s$ is \_\_\_\_\_.
    
-   on an interval where $a$ is zero, $s$ is \_\_\_\_\_.
    

Exploring the context of position, velocity, and acceleration is a good way to understand how a function, its first derivative, and its second derivative are related to one another. In Activity 1.6.2, we can replace $s\text{,}$ $v\text{,}$ and $a$ with an arbitrary function $f$ and its derivatives $f'$ and $f''\text{,}$ and essentially all the same observations hold. In particular, note that the following are equivalent: on an interval where the graph of $f$ is concave up, $f'$ is increasing and $f''$ is positive; and where the graph of $f$ is concave down, $f'$ is decreasing and $f''$ is negative.

#### Activity 1.6.3.

A potato is placed in an oven whose temperature is 350 degrees Fahrenheit, and the potato’s temperature $F$ (in degrees Fahrenheit) is recorded in Table 1.6.9. Time $t$ is measured in minutes. (Footnote: Thanks to Nick Owad of Hood College for conducting experiments with actual potatoes in his oven in order to generate the data for this activity.)

Table 1.6.9. Select values of $F(t)\text{.}$

| $t$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ | $60$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $F(t)$ | $65$ | $94.7$ | $141.7$ | $167.6$ | $182.4$ | $197.9$ | $209.3$ |

Table 1.6.10. Select approximate values of $F'(t)\text{.}$

| $t$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ | $60$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $F'(t)$ | NA | $3.835$ | $3.645$ | $2.035$ | $1.515$ | $1.35$ | NA |

_Polymathers correction: the original reads "$3.805$" for $F'(10)$ and "$2.065$" for $F'(30)$._

In Activity 1.5.3, we used this data to compute approximations to $F'(20)$ and $F'(40)$ using central differences. Those values are provided in Table 1.6.10, along with several others computed in the same way.

##### (a)

What are the units on $F'(t)\text{?}$ What is the precise meaning of the value $F'(20) = 3.645\text{?}$

##### (b)

Use a central difference to estimate the value of $F''(30)\text{.}$

##### (c)

What is the meaning of the value of $F''(30)$ that you have computed in (b) in terms of the potato’s temperature? Write several careful sentences that describe the overall behavior of the potato’s temperature at this point in time. In particular, you should cite the values of $F(30)\text{,}$ $F'(30)\text{,}$ and $F''(30)\text{,}$ each with appropriate units. Be sure to explicitly discuss what you expect to happen in the minute that transpires from $t = 30$ to $t = 31\text{.}$

##### (d)

On the interval from $t = 10$ to $t = 40\text{,}$ is the potato’s temperature increasing at an increasing rate, increasing at a constant rate, or increasing at a decreasing rate? Why?

In [Subsection 1.5.2](https://activecalculus.org/single2e/sec-1-5-units.html#SS-1-5a-units-fprime), we learned that for a given function $f(x)\text{,}$ the units on the first derivative function, $f'(x)$ are “units of $f$ per unit of $x$”. Because $f''(x) = [f'(x)]'\text{,}$ it follows that the units on $f''(x)$ are “units of $f'$ per unit of $x$”. In other words, the units on $f''(x)$ are:

> (units of $f$ per unit of $x$) per unit of $x\text{.}$

As we observed in Note 1.5.4, it’s best _not_ to simplify the units. For example, in Activity 1.6.2, where $s(t)$ represents the position of a car driving on a straight road, with $t$ measured in minutes and $s(t)$ in thousands of feet, the units on $s'(t)$ are thousands of feet per minute, which represents the car’s instantaneous velocity at time $t\text{.}$ In addition, the units on $s''(t)$ are thousands of feet per minute per minute, which represents the car’s acceleration at time $t\text{.}$ Notice that a “square minute” is not a meaningful quantity when thinking about motion, so it’s much better to use “per minute per minute”. A similar observation holds from Activity 1.6.3, where $F(t)$ represents the temperature of a potato in degrees Fahrenheit at time $t$ in minutes; in that setting, the units on $F''(t)$ are “degrees Fahrenheit per minute per minute”, as the second derivative measures the instantaneous rate of change of the first derivative.

#### Activity 1.6.4.

This activity builds on our experience and understanding of how to sketch the graph of $f'$ given the graph of $f\text{.}$

In the provided figure, we given the respective graphs of two different functions $f\text{,}$ sketch the corresponding graph of $f'$ on the first axes below, and then sketch $f''$ on the second set of axes. In addition, for each, write several careful sentences in the spirit of those in Activity 1.6.2 that connect the behaviors of $f\text{,}$ $f'\text{,}$ and $f''\text{.}$ For instance, write something such as

> $f'$ is \_\_\_\_\_ on the interval \_\_\_\_\_, which is connected to the fact that $f$ is \_\_\_\_\_ on the same interval \_\_\_\_\_, and $f''$ is \_\_\_\_\_ on the interval.

but of course with the blanks filled in. Throughout, view the scale of the grid for the graph of $f$ as being $1 \times 1\text{,}$ and assume the horizontal scale of the grid for the graph of $f'$ is identical to that for $f\text{.}$ If you need to adjust the vertical scale on the axes for the graph of $f'$ or $f''\text{,}$ you should label that accordingly.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_Act2.svg)

_Image description:_ This figure has six sets of coordinate axes arranged with two in the first row, two in the second, and two in the third. In the first row, each image is a graph of a given function, and then in the two subsequent rows, blank axes are provided for graphing the original function’s first and second derivatives. While the axes are without scale, each horizontal axis ranges from $-7 \lt x \lt 7\text{,}$ and each vertical axis from $-4 \lt y \lt 4$ (provided we view each grid box as being $1 \times 1$).

At the top left, a cubic function $y = f(x)$ is shown; three key points on graph are approximately $(-2.2, -1.9)\text{,}$ $(0,-1)\text{,}$ and $(3,0.25)\text{.}$ The first point is the lowest point on the curve among other points nearby, and the third point is the highest point on the curve compared to other points nearby.

At the top right, the graph is of a function that’s symmetric about $x = 0\text{,}$ that has many alternating “humps”, with those humps having their lowest points always on the line $y = -1\text{,}$ and their highest points always along a bell curve whose highest point is $(0,3)\text{.}$

## Summary {#summary}
<!-- locator: Ch 1 §1.6.5 -->

-   A differentiable function $f$ is increasing on an interval whenever its first derivative is positive, and decreasing whenever its first derivative is negative.
    
-   By taking the derivative of the derivative of a function $f\text{,}$ we arrive at the second derivative, $f''\text{.}$ The second derivative measures the instantaneous rate of change of the first derivative. The sign of the second derivative tells us whether the slope of the tangent line to $f$ is increasing or decreasing.
    
-   A differentiable function is concave up whenever its first derivative is increasing (or equivalently whenever its second derivative is positive), and concave down whenever its first derivative is decreasing (or equivalently whenever its second derivative is negative). When a differentiable function is concave up on an interval, its tangent line always lies below the curve; when a differentiable function is concave down on an interval, its tangent line always lies above the curve. Examples of functions that are everywhere concave up are $y = x^2$ and $y = e^x\text{;}$ examples of functions that are everywhere concave down are $y = -x^2$ and $y = -e^x\text{.}$
    
-   The units on the second derivative are “units of output per unit of input per unit of input.” Is is best not to try to simplify these units, as the second derivative’s units and value tell us how the value of the derivative function is changing in response to changes in the input. In other words, the second derivative tells us the rate of change of the rate of change of the original function.
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.6.6 -->

_Interactive exercise omitted; see the original section._

### 10.

Suppose that $y = f(x)$ is a twice-differentiable function such that $f''$ is continuous for which the following information is known: $f(2) = -3\text{,}$ $f'(2) = 1.5\text{,}$ $f''(2) = -0.25\text{.}$

-   (a) Is $f$ increasing or decreasing near $x = 2\text{?}$ Is $f$ concave up or concave down near $x = 2\text{?}$
    
-   (b) Do you expect $f(2.1)$ to be greater than $-3\text{,}$ equal to $-3\text{,}$ or less than $-3\text{?}$ Why?
    
-   (c) Do you expect $f'(2.1)$ to be greater than $1.5\text{,}$ equal to $1.5\text{,}$ or less than $1.5\text{?}$ Why?
    
-   (d) Sketch a graph of $y = f(x)$ near $(2,f(2))$ and include a graph of the tangent line.
    

### 11.

For a certain function $y = g(x)\text{,}$ its derivative is given by the function pictured in Figure 1.6.11.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_6_Ez2.svg)

_Image description:_ The graph of $y = g'(x)$ is shown for $-4 \lt x \lt 4$ and $-1 \lt y \lt 5\text{.}$ While the graph of $g'(x)$ oscillates substantially and irregularly, the value of $g'(x)$ is always positive (between approximately $0.5$ and $4.5$).

Figure 1.6.11. The graph of $y = g'(x)\text{.}$

-   (a) What is the approximate slope of the tangent line to $y = g(x)$ at the point $(2,g(2))\text{?}$
    
-   (b) How many real number solutions can there be to the equation $g(x) = 0\text{?}$ Justify your conclusion fully and carefully by explaining what you know about how the graph of $g$ must behave based on the given graph of $g'\text{.}$
    
-   (c) On the interval $-3 \lt x \lt 3\text{,}$ how many times does the concavity of $g$ change? Why?
    
-   (d) Use the provided graph to estimate the value of $g''(2)\text{.}$
    

### 12.

A bungee jumper’s height $h$ (in feet ) at time $t$ (in seconds) is given in part by the table:

| $t$ | $0.0$ | $0.5$ | $1.0$ | $1.5$ | $2.0$ | $2.5$ | $3.0$ | $3.5$ | $4.0$ | $4.5$ | $5.0$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $h(t)$ | $200$ | $184.2$ | $159.9$ | $131.9$ | $104.7$ | $81.8$ | $65.5$ | $56.8$ | $55.5$ | $60.4$ | $69.8$ |

| $t$ | $5.5$ | $6.0$ | $6.5$ | $7.0$ | $7.5$ | $8.0$ | $8.5$ | $9.0$ | $9.5$ | $10.0$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $h(t)$ | $81.6$ | $93.7$ | $104.4$ | $112.6$ | $117.7$ | $119.4$ | $118.2$ | $114.8$ | $110.0$ | $104.7$ |

-   (a) Use the given data to estimate $h'(4.5)\text{,}$ $h'(5)\text{,}$ and $h'(5.5)\text{.}$ At which of these times is the bungee jumper rising most rapidly?
    
-   (b) Use the given data and your work in (a) to estimate $h''(5)\text{.}$
    
-   (c) What physical property of the bungee jumper does the value of $h''(5)$ measure? What are its units?
    
-   (d) Based on the data, on what approximate time intervals is the function $y = h(t)$ concave down? What is happening to the velocity of the bungee jumper on these time intervals?
    

### 13.

For each prompt that follows, sketch a possible graph of a function on the interval $-3 \lt x \lt 3$ that satisfies the stated properties.

-   (a) $y = f(x)$ such that $f$ is increasing on $-3 \lt x \lt 3\text{,}$ concave up on $-3 \lt x \lt 0\text{,}$ and concave down on $0 \lt x \lt 3\text{.}$
    
-   (b) $y = g(x)$ such that $g$ is increasing on $-3 \lt x \lt 3\text{,}$ concave down on $-3 \lt x \lt 0\text{,}$ and concave up on $0 \lt x \lt 3\text{.}$
    
-   (c) $y = h(x)$ such that $h$ is decreasing on $-3 \lt x \lt 3\text{,}$ concave up on $-3 \lt x \lt -1\text{,}$ neither concave up nor concave down on $-1 \lt x \lt 1\text{,}$ and concave down on $1 \lt x \lt 3\text{.}$
    
-   (d) $y = p(x)$ such that $p$ is decreasing and concave down on $-3 \lt x \lt 0$ and is increasing and concave down on $0 \lt x \lt 3\text{.}$
