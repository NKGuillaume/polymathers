---
slug: limits-continuity-and-differentiability
title: Limits, continuity, and differentiability
objectives:
  - Find left- and right-hand limits and decide whether a limit exists
  - Decide whether a function is continuous at a point using the three conditions of the definition
  - Explain why a differentiable function is continuous, and find points where a continuous function is not differentiable
concepts: [one-sided-limits, continuity, differentiability]
exercises:
  - key: check-one-sided-limits
    concept: one-sided-limits
    kind: check
    dimension: application
    prompt: >-
      Consider the piecewise function
      $$f(x) = \begin{cases} 3(x+2)+2 & -3 < x < -2 \\ \frac{2}{3}(x+2)+1 & -2 \le x < -1 \\ \frac{2}{3}(x+2)+1 & -1 < x < 1 \\ 2 & x = 1 \\ 4-x & x > 1 \end{cases}$$
      For $a = -2$ and for $a = 1$, find $f(a)$, the left-hand limit, the right-hand limit, and
      $\lim_{x \to a} f(x)$ if it exists. (Activity 1.7.2)
    rubric:
      - criterion: At a = -2
        weight: 0.5
        description: f(-2) = 1, left-hand limit 2, right-hand limit 1, so the limit does not exist.
      - criterion: At a = 1
        weight: 0.5
        description: f(1) = 2, both one-sided limits 3, so the limit is 3 (different from f(1)).
    reference_answer: >-
      At $a = -2$: $f(-2) = \frac{2}{3}(0) + 1 = 1$. From the left, $3(x+2) + 2 \to 2$; from the right,
      $\frac{2}{3}(x+2) + 1 \to 1$. The one-sided limits differ, so $\lim_{x \to -2} f(x)$ does not exist. At
      $a = 1$: $f(1) = 2$. From the left, $\frac{2}{3}(x+2) + 1 \to \frac{2}{3}(3) + 1 = 3$; from the right,
      $4 - x \to 3$. Both are 3, so $\lim_{x \to 1} f(x) = 3$, even though $f(1) = 2$.
    difficulty: 3
  - key: check-continuity
    concept: continuity
    kind: check
    dimension: application
    prompt: >-
      Let $p(x) = \frac{x^2 - 1}{x - 1}$ for $x \ne 1$, and $p(1) = 3$. Is $p$ continuous at $x = 1$? Check each
      condition in the definition of continuity. What value of $p(1)$ would make $p$ continuous at $1$?
    rubric:
      - criterion: Limit
        weight: 0.4
        description: Simplifies p(x) to x + 1 for x not 1 and finds the limit 2.
      - criterion: Conditions
        weight: 0.35
        description: Notes the limit exists and p(1) is defined, but the limit 2 is not p(1) = 3, so p is not continuous.
      - criterion: Fix
        weight: 0.25
        description: Says defining p(1) = 2 makes p continuous at 1.
    reference_answer: >-
      For $x \ne 1$, $p(x) = \frac{(x-1)(x+1)}{x-1} = x + 1$, so $\lim_{x \to 1} p(x) = 2$: the limit exists. And
      $p(1) = 3$ is defined. But $\lim_{x \to 1} p(x) = 2 \ne 3 = p(1)$, so the third condition fails and $p$ is
      not continuous at $1$. Defining $p(1) = 2$ instead makes it continuous there.
    difficulty: 2
  - key: check-differentiability
    concept: differentiability
    kind: check
    dimension: application
    prompt: >-
      Let $g(x) = |x|$. Use the limit definition to show that $g'(0) = \lim_{h \to 0} \frac{|h|}{h}$, and explain
      with small positive and negative values of $h$ why $g'(0)$ does not exist. Is $g$ continuous at $0$?
      (Activity 1.7.4)
    rubric:
      - criterion: Setup
        weight: 0.3
        description: Writes (g(0+h) - g(0))/h = |h|/h.
      - criterion: One-sided values
        weight: 0.4
        description: Shows |h|/h is 1 for h > 0 and -1 for h < 0, so the limit and g'(0) do not exist.
      - criterion: Continuity
        weight: 0.3
        description: Says g is continuous at 0 because the limit of |x| is 0 = g(0), but it has a corner there.
    reference_answer: >-
      $g'(0) = \lim_{h \to 0} \frac{g(0+h) - g(0)}{h} = \lim_{h \to 0} \frac{|h| - 0}{h} = \lim_{h \to 0} \frac{|h|}{h}$.
      For $h > 0$, $\frac{|h|}{h} = 1$ (for example $h = 0.01$ gives 1); for $h < 0$, $\frac{|h|}{h} = -1$ (for
      example $h = -0.01$ gives $-1$). The right- and left-hand limits are $1$ and $-1$, so the limit, and hence
      $g'(0)$, does not exist: the graph has a corner at the origin. But $g$ is continuous at $0$, because
      $\lim_{x \to 0} |x| = 0 = g(0)$.
    difficulty: 3
  - key: end-differentiable-implies-continuous
    concept: differentiability
    kind: end_check
    dimension: analysis
    prompt: >-
      Decide whether each statement is true or false, and explain. (a) If $p$ is differentiable at $x = b$, then
      $\lim_{x \to b} p(x)$ must exist. (b) If $f$ is continuous at $x = a$, then $f$ must be differentiable at
      $x = a$. (Activity 1.7.4)
    rubric:
      - criterion: Statement (a)
        weight: 0.5
        description: True, because differentiable implies continuous, and continuity requires the limit to exist.
      - criterion: Statement (b)
        weight: 0.5
        description: False, with a counterexample such as |x| at 0 (continuous, but with a corner).
    reference_answer: >-
      (a) True. A function that is differentiable at $x = b$ is continuous there, and continuity requires that
      $\lim_{x \to b} p(x)$ exists and equals $p(b)$. (b) False. $f(x) = |x|$ is continuous at $0$ but has a
      corner there, so $f'(0)$ does not exist.
    difficulty: 3
  - key: end-limit-vs-continuity
    concept: continuity
    kind: end_check
    dimension: comprehension
    prompt: >-
      Which condition is stronger, so that it implies the other: "$f$ has a limit at $x = a$" or "$f$ is
      continuous at $x = a$"? Complete the sentence "If $f$ … at $x = a$, then $f$ … at $x = a$" with the phrases
      "has a limit" and "is continuous", and give an example of a function that has a limit at a point but is not
      continuous there. (Activity 1.7.3)
    rubric:
      - criterion: Stronger condition
        weight: 0.3
        description: Says continuity is the stronger condition.
      - criterion: Sentence
        weight: 0.3
        description: If f is continuous at x = a, then f has a limit at x = a.
      - criterion: Example
        weight: 0.4
        description: Gives a valid example, such as a function with a hole or a moved point at a.
    reference_answer: >-
      Continuity is stronger. If $f$ is continuous at $x = a$, then $f$ has a limit at $x = a$, because continuity
      requires the limit to exist and equal $f(a)$. The converse fails: $p(x) = \frac{x^2 - 1}{x - 1}$ has limit
      2 at $x = 1$ but is not defined there, so it is not continuous at 1.
    difficulty: 2
  # Lesson recall bank: rule-graded, drafted by AI on 2026-12-22, pending owner review (docs/content-decisions.md)
  - key: recall-one-sided-agree
    concept: one-sided-limits
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'When does $\lim_{x \to a} f(x)$ exist?'
    format: choice
    options:
      - text: 'When the left-hand and right-hand limits at $a$ both exist and are equal'
        correct: true
      - text: 'When $f(a)$ is defined'
        note: 'The value at a does not matter to the limit.'
      - text: 'When at least one of the one-sided limits exists'
        note: 'Both must exist, and they must agree.'
      - text: 'Only when $f$ is continuous at $a$'
        note: 'Continuity asks for more. The limit can exist at a hole.'
    reference_answer: 'The outputs must head to the same number from both sides.'
  - key: recall-left-hand
    concept: one-sided-limits
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'What does $x \to 2^-$ mean?'
    format: choice
    options:
      - text: '$x$ approaches 2 through values less than 2'
        correct: true
      - text: '$x$ approaches $-2$'
        note: 'The minus sign marks the side, not a negative number.'
      - text: '$x$ approaches 2 through values greater than 2'
        note: 'That is written with a plus sign.'
      - text: '$x$ gets smaller without end'
        note: 'x still heads to 2. It only comes from the left.'
    reference_answer: 'The raised minus sign means approaching from the left.'
  - key: apply-left-limit
    concept: one-sided-limits
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: '$f(x) = x + 1$ for $x < 2$, and $f(x) = 7 - x$ for $x \ge 2$. Find $\lim_{x \to 2^-} f(x)$.'
    format: numeric
    answer: 3
    tolerance: 0.001
    reference_answer: 'From the left we use $x + 1$, which approaches $2 + 1 = 3$.'
  - key: apply-jump
    concept: one-sided-limits
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: '$f(x) = x^2$ for $x < 1$, and $f(x) = 3x$ for $x \ge 1$. What is $\lim_{x \to 1} f(x)$?'
    format: choice
    options:
      - text: 'It does not exist'
        correct: true
      - text: '1'
        note: 'That is only the limit from the left.'
      - text: '3'
        note: 'That is only the limit from the right.'
      - text: '2'
        note: 'A limit is not the average of the two sides.'
    reference_answer: 'The left-hand limit is 1 and the right-hand limit is 3. They differ, so the limit does not exist.'
  - key: recall-continuity-conditions
    concept: continuity
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'What does $f$ need in order to be continuous at $a$?'
    format: choice
    options:
      - text: 'The limit at $a$ exists, $f(a)$ is defined, and the two are equal'
        correct: true
      - text: 'Only that $f(a)$ is defined'
        note: 'The function could still jump at a.'
      - text: 'Only that the limit at $a$ exists'
        note: 'The value at a could be missing or somewhere else.'
      - text: 'That $f''(a)$ exists'
        note: 'That is more than continuity needs. A corner is continuous.'
    reference_answer: 'Continuous means the value is exactly where the nearby outputs are heading.'
  - key: apply-continuity-constant
    concept: continuity
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: '$f(x) = kx$ for $x < 2$, and $f(x) = x + 4$ for $x \ge 2$. Which value of $k$ makes $f$ continuous at 2?'
    format: numeric
    answer: 3
    tolerance: 0.001
    reference_answer: 'The left-hand limit is $2k$ and $f(2) = 6$. Setting $2k = 6$ gives $k = 3$.'
  - key: apply-continuity-hole
    concept: continuity
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: '$g(x) = \frac{x^2 - 1}{x - 1}$ for $x \ne 1$, and $g(1) = 5$. Is $g$ continuous at 1?'
    format: choice
    options:
      - text: 'No: the limit at 1 is 2, but $g(1) = 5$'
        correct: true
      - text: 'Yes, because the limit exists'
        note: 'The limit exists, but it also has to equal the value.'
      - text: 'Yes, because $g(1)$ is defined'
        note: 'The value is defined, but it is in the wrong place.'
      - text: 'No, because the limit at 1 does not exist'
        note: 'It does exist: the quotient simplifies to x + 1, which approaches 2.'
    reference_answer: 'For $x \ne 1$, $g(x) = x + 1$, so the limit at 1 is 2. The value there is 5, so the graph has a hole and a stray point.'
  - key: recall-differentiable-continuous
    concept: differentiability
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'Which statement is always true?'
    format: choice
    options:
      - text: 'If $f$ is differentiable at $a$, then $f$ is continuous at $a$'
        correct: true
      - text: 'If $f$ is continuous at $a$, then $f$ is differentiable at $a$'
        note: 'A corner is a counterexample: continuous, but with no single slope.'
      - text: 'Each one guarantees the other'
        note: 'Only one direction holds.'
      - text: 'Neither one guarantees the other'
        note: 'One direction does hold: a derivative cannot exist at a break.'
    reference_answer: 'Having a slope at a point forces the graph to be unbroken there. An unbroken graph can still have a corner.'
  - key: recall-not-differentiable
    concept: differentiability
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 2
    prompt: 'Where does a continuous function fail to be differentiable?'
    format: choice
    options:
      - text: 'At a corner or a cusp'
        correct: true
      - text: 'Wherever its tangent line is horizontal'
        note: 'The derivative exists there and equals 0.'
      - text: 'Wherever $f(x) = 0$'
        note: 'Crossing the axis has nothing to do with the slope existing.'
      - text: 'Wherever it is concave down'
        note: 'Smooth concave-down graphs have a slope at every point.'
    reference_answer: 'At a corner the slopes from the left and the right disagree, so there is no single tangent line.'
  - key: apply-absolute-value
    concept: differentiability
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: 'Let $f(x) = |x - 3|$. Which describes $f$ at $x = 3$?'
    format: choice
    options:
      - text: 'Continuous but not differentiable'
        correct: true
      - text: 'Differentiable, with $f''(3) = 0$'
        note: 'The bottom of the V is a point, not a flat spot.'
      - text: 'Not continuous'
        note: 'The two branches meet at height 0, with no break.'
      - text: 'Differentiable, with $f''(3) = 1$'
        note: 'The slope is 1 only on the right. On the left it is -1.'
    reference_answer: 'The graph is a V. Its slope is $-1$ on the left and $1$ on the right of 3, so there is no derivative at the corner.'
  - key: apply-smooth-join
    concept: differentiability
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 4
    prompt: '$f(x) = x^2$ for $x \le 1$, and $f(x) = 2x - 1$ for $x > 1$. Which describes $f$ at $x = 1$?'
    format: choice
    options:
      - text: 'Differentiable, with $f''(1) = 2$'
        correct: true
      - text: 'Not differentiable, because the formula changes'
        note: 'A change of formula is fine if the heights and slopes match.'
      - text: 'Not continuous'
        note: 'Both formulas give 1 at x = 1.'
      - text: 'Continuous, with a corner'
        note: 'The slopes match: both are 2 at x = 1.'
    reference_answer: 'Both pieces have height 1 and slope 2 at $x = 1$, so they join smoothly. The second piece is the tangent line of the first.'
  - key: connect-absolute-quotient
    concept: differentiability
    kind: end_check
    stage: connect
    dimension: synthesis
    difficulty: 3
    prompt: 'Let $f(x) = |x|$. What happens to $\frac{f(0 + h) - f(0)}{h}$ as $h$ approaches 0?'
    format: choice
    options:
      - text: 'It approaches 1 from the right and $-1$ from the left, so $f''(0)$ does not exist'
        correct: true
      - text: 'It approaches 0 from both sides, so $f''(0) = 0$'
        note: 'The change in f is not 0. Divided by h, it is always 1 or -1.'
      - text: 'It approaches 1 from both sides, so $f''(0) = 1$'
        note: 'For negative h, the quotient is -h divided by h, which is -1.'
      - text: 'It grows without bound, so $f$ is not continuous at 0'
        note: 'The quotient stays at 1 or -1, and the function is continuous.'
    reference_answer: 'The quotient is $\frac{|h|}{h}$. The one-sided limits differ, so the limit that defines $f''(0)$ does not exist.'
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.7 -->

-   What does it mean graphically to say that $f$ has limit $L$ as $x \to a\text{?}$ How is this connected to having a left-hand limit at $x = a$ and having a right-hand limit at $x = a\text{?}$
    
-   What does it mean to say that a function $f$ is continuous at $x = a\text{?}$ What role do limits play in determining whether or not a function is continuous at a point?
    
-   What does it mean graphically to say that a function $f$ is differentiable at $x = a\text{?}$ How is this connected to the function being locally linear?
    
-   How are the characteristics of a function having a limit, being continuous, and being differentiable at a given point related to one another?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.7.1 -->

In [Section 1.2](https://activecalculus.org/single2e/sec-1-2-lim.html), we learned how limits can be used to study the trending behavior of a function near a fixed input value. In this section, we aim to quantify how the function acts and how its values change near a particular point. If the function has a limit $L$ at $x = a\text{,}$ we will consider how the value of the function $f(a)$ is related to $\lim_{x \to a} f(x)\text{,}$ and whether or not the function has a derivative $f'(a)$ at $x = a\text{.}$

#### Preview Activity 1.7.1.

A function $f$ is given by the graph in the following figure. Use the graph to answer each of the following questions.

_Note_: to the right of $x = 2\text{,}$ the graph of $f$ is exhibiting infinite oscillatory behavior similar to the function $\sin(\frac{\pi}{x})$ . Assume that $f(2) = -2.5\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_PA1.svg)

_Image description:_ This image shows a complicated piecewise-defined function that shows several different types of unusual behavior. The viewing window is $-4 \lt x \lt 4$ and $-4 \lt y \lt 4\text{.}$

For $-4 \lt x \lt 2\text{,}$ the pieces of $f(x)$ are either linear or quadratic, and pass through the following points with the following behaviors:

-   on $-4 \lt x \lt -3$ a concave up parabola with vertex $(-4,1)$ and ending at point $(-3,3)\text{;}$
    
-   on $-3 \le x \lt -2\text{,}$ a linear function through $(-3,3)$ and $(-2,2)\text{,}$ with a small open circle at $(-2,2)\text{;}$
    
-   on $-2 \le x \lt 1$ (except for at the value $x=-1$) a concave up parabola with vertex $(0,-4)$ and passing through points $(-2,-1)$ and $(1,-3.25)\text{;}$ _Polymathers correction: the original reads "$(-2,1)$"._
    
-   at $x = -1\text{,}$ there’s a small open circle on the graph of $f(x)$ at the point $(-1,-3.25)\text{,}$ and a small filled circle representing the point $(-1,1)$ so that $f(-1) = 1\text{;}$ _Polymathers correction: the original reads "$f(1) = 1$"._
    
-   on $1 \le x \lt 2\text{,}$ a linear function through $(1,-3.25)$ and $(2,-2.5)\text{;}$
    
-   finally, on $2 \lt x \lt 4\text{,}$ the function oscillates infinitely often between $y = -1.5$ and $y = -3.5$ as we approach $a = 2$ from the right. The graph looks a bit like we took a large portion of the right half of the standard sine curve, say from $x=0$ to $x=200\pi\text{,}$ and compressed the right end of the graph toward $x=0\text{,}$ as one might do with a Slinky, and then shifted the resulting graph $2$ unit to the right and $2.5$ units down. In addition, $f(3)$ is not defined with a small open circle on the graph at the point $(3,-2.5)\text{.}$

##### (a)

For each of the values $a = -3, -2, -1, 0, 1, 2, 3\text{,}$ determine whether or not $\lim_{x \to a} f(x)$ exists. If the function has a limit $L$ at a given $x$\-value, state the value of the limit using the notation $\lim_{x \to a} f(x) = L\text{.}$ If the function does not have a limit at a given point, write a sentence to explain why.

##### (b)

For each of the values of $a$ from part (a) where $f$ has a limit, determine the value of $f(a)$ at each such point, or explain why $f(a)$ is undefined. In addition, for each such $a$ value, does $f(a)$ have the same value as $\lim_{x \to a} f(x)\text{?}$

##### (c)

For each of the values $a = -3, -2, -1, 0, 1, 2, 3\text{,}$ determine whether or not $f'(a)$ exists. In particular, based on the given graph, ask yourself if it is reasonable to say that $f$ has a tangent line at $(a,f(a))$ for each of the given $a$\-values. If so, visually estimate the slope of the tangent line to find the value of $f'(a)\text{.}$

## Having a limit at a point {#having-a-limit-at-a-point}
<!-- locator: Ch 1 §1.7.2 -->

In [Section 1.2](https://activecalculus.org/single2e/sec-1-2-lim.html), we learned that $f$ has limit $L$ as $x$ approaches $a$ provided that we can make the value of $f(x)$ as close to $L$ as we like by taking $x$ sufficiently close (but not equal to) $a\text{.}$ If so, we write $\lim_{x \to a} f(x) = L\text{.}$

Essentially there are two behaviors that a function can exhibit near a point where it fails to have a limit. In Figure 1.7.2, at left we see a function $f$ whose graph shows a jump at $a = 1\text{.}$ If we let $x$ approach 1 from the left side, the value of $f$ approaches 2, but if we let $x$ approach $1$ from the right, the value of $f$ tends to 3. Because the value of $f$ does not approach a single number as $x$ gets arbitrarily close to 1 from both sides, we know that $f$ does not have a limit at $a = 1\text{.}$

For such cases, we introduce the notion of _left_ and _right_ (or _one-sided_) limits.

### Definition 1.7.1.

We say that _$f$ has limit $L_1$ as $x$ approaches $a$ from the left_ and write

$$
\lim_{x \to a^-} f(x) = L_1
$$

provided that we can make the value of $f(x)$ as close to $L_1$ as we like by taking $x$ sufficiently close to $a$ while always having $x \lt a\text{.}$ We call $L_1$ the left-hand limit of $f$ as $x$ approaches $a\text{.}$ Similarly, we say _$f$ has limit $L_2$ as $x$ approaches $a$ from the right_ and write

$$
\lim_{x \to a^+} f(x) = L_2
$$

provided that we can make the value of $f(x)$ as close to $L_2$ as we like by taking $x$ sufficiently close to $a$ while always having $x \gt a\text{.}$ We call $L_2$ the right-hand limit of $f$ as $x$ approaches $a\text{.}$ _Polymathers correction: the original reads "We call $L_1$ the right-hand limit"._

In the graph of the function $f$ in Figure 1.7.2, we see that

$$
\lim_{x \to 1^-} f(x) = 2 \ \ \text{and} \ \lim_{x \to 1^+} f(x) = 3\text{.}
$$

Precisely because the left and right limits are not equal, the overall limit of $f$ as $x \to 1$ fails to exist.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_NoLimit.svg)

_Image description:_ Two adjacent images that show functions $f$ and $g$ that fail to have a limit at $a = 1\text{.}$

In the left image, $f$ is a piecewise linear function that is undefined at $a = 1$ and jumps from a height of about $2$ as $x$ approaches $a = 1$ from the left to a height of about $3$ as $x$ approaches $a = 1$ from the right. On the right,

In the right image, $g$ is the linear function $\frac{x}{2} + \frac{3}{2}$ for $x \lt 1\text{,}$ and for $x \gt 1\text{,}$ the function oscillates infinitely often as we approach $a = 1$ from the right. The graph looks a bit like we took a large portion of the right half of the standard sine curve, say from $x=0$ to $x=200\pi\text{,}$ and compressed the right end of the graph toward $x=0\text{,}$ as one might do with a Slinky, and then shifted the resulting graph $1$ unit to the right and $2$ units up. _Polymathers correction: the original reads "the linear function $\frac{x}{2} + \frac{3}{x}$"._

Figure 1.7.2. Functions $f$ and $g$ that each fail to have a limit at $a = 1\text{.}$

For the function $g$ pictured at right in Figure 1.7.2, the function fails to have a limit at $a = 1$ for a different reason. While the function does not have a jump in its graph at $a = 1\text{,}$ it is still not the case that $g$ approaches a single value as $x$ approaches 1. In particular, due to the infinitely oscillating behavior of $g$ to the right of $a = 1\text{,}$ we say that the right-hand limit of $g$ as $x \to 1^+$ does not exist, and thus $\lim_{x \to 1} g(x) \ \text{does not exist} \text{.}$

To summarize, if either a left- or right-hand limit fails to exist or if the left- and right-hand limits are not equal to each other, the overall limit does not exist.

### When a function $f$ has a limit.

A function $f$ has limit $L$ as $x \to a$ if and only if

$$
\lim_{x \to a^-} f(x) = L = \lim_{x \to a^+} f(x)\text{.}
$$

That is, a function has a limit at $x = a$ if and only if both the left- and right-hand limits at $x = a$ exist and have the same value.

The function $f$ given in the figure in Preview Activity 1.7.1 fails to have a limit at only two values: at $a = -2$ (where the left- and right-hand limits are 2 and $-1\text{,}$ respectively) and at $x = 2\text{,}$ where $\lim_{x \to 2^+} f(x)$ does not exist. Note well that even at values such as $a = -1$ and $a = 0$ where there are holes in the graph, the limit still exists.

#### Activity 1.7.2.

Consider a function that is piecewise-defined according to the formula

$$
f(x) = \begin{cases}3(x+2)+2 & \text{ for }-3 \lt x \lt -2 \\
\frac{2}{3}(x+2)+1 & \text{ for }-2 \le x \lt -1 \\
\frac{2}{3}(x+2)+1 & \text{ for }-1 \lt x \lt 1 \\
2 & \text{ for }x = 1 \\
4-x & \text{ for }x \gt 1 \end{cases}
$$

Use the given formula to answer the following questions.

##### (a)

For each of the values $a = -2, -1, 0, 1, 2\text{,}$ compute $f(a)\text{.}$

##### (b)

For each of the values $a = -2, -1, 0, 1, 2\text{,}$ determine $\displaystyle \lim_{x \to a^-} f(x)$ and $\displaystyle \lim_{x \to a^+} f(x)\text{.}$

##### (c)

For each of the values $a = -2, -1, 0, 1, 2\text{,}$ determine $\displaystyle \lim_{x \to a} f(x)\text{.}$ If the limit fails to exist, explain why by discussing the left- and right-hand limits at the relevant $a$\-value.

##### (d)

For which values of $a$ is the following statement true?

$$
\lim_{x \to a} f(x) \ne f(a)
$$

##### (e)

On the axes provided, sketch an accurate, labeled graph of $y = f(x)\text{.}$ Be sure to carefully use open circles (○) and filled circles (●) to represent key points on the graph, as dictated by the piecewise formula.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_Act1.svg)

_Image description:_ Blank axes for plotting $y = f(x)\text{.}$ The values of $x$ range from $-3$ to $3\text{;}$ the values of $x$ range from $-2$ to $4\text{.}$

## Being continuous at a point {#being-continuous-at-a-point}
<!-- locator: Ch 1 §1.7.3 -->

Intuitively, a function is continuous if we can draw its graph without ever lifting our pencil from the page. Alternatively, we might say that the graph of a continuous function has no jumps or holes in it. In Figure 1.7.3 we consider three functions that have a limit at $a = 1\text{,}$ and use them to make the idea of continuity more precise.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_Cont.svg)

_Image description:_ Three adjacent graphs of functions that are similar but that exhibit key different behaviors at $a = 1\text{.}$

In the leftmost figure, $f$ is the quadratic function given by $\frac{-1}{2}\left(x-1\right)^{2}+3\text{,}$ except for the fact that $f(1)$ is undefined, so there’s an open “hole” at the vertex of the graph.

In the middle figure, $g$ is also the quadratic function given by $\frac{-1}{2}\left(x-1\right)^{2}+3\text{,}$ except for the fact that $g(1)$ is defined to be $2\text{,}$ so there’s an open “hole” at the vertex of the graph and the point $(1,2)$ is shown in the plot to demonstrate the function’s value at $a = 1\text{.}$

In the rightmost figure, $h$ is the quadratic function given by $\frac{-1}{2}\left(x-1\right)^{2}+3\text{,}$ and here we take $h(1)$ as given by the algebraic formula so that $h(1) = 3\text{,}$ which is represented by the point $(1,3)$ explicitly shown on the graph.

Figure 1.7.3. Functions $f\text{,}$ $g\text{,}$ and $h$ that demonstrate subtly different behaviors at $a = 1\text{.}$

First consider the function in the left-most graph. Note that $f(1)$ is not defined, which leads to the resulting hole in the graph of $f$ at $a = 1\text{.}$ We will naturally say that $f$ is _not continuous at $a = 1$_. For the function $g\text{,}$ we observe that while $\lim_{x \to 1} g(x) = 3\text{,}$ the value of $g(1) = 2\text{,}$ and thus the limit does not equal the function value. Here, too, we will say that $g$ is _not continuous_, even though the function is defined at $a = 1\text{.}$ Finally, the function $h$ appears to be the most well-behaved of all three, since at $a = 1$ its limit and its function value agree. That is,

$$
\lim_{x \to 1} h(x) = 3 = h(1)\text{.}
$$

With no hole or jump in the graph of $h$ at $a = 1\text{,}$ we say that $h$ is _continuous_ there. More formally, we make the following definition.

### Definition 1.7.4.

A function $f$ is continuous at $x = a$ provided that

-   (a) $f$ has a limit as $x \to a\text{,}$
    
-   (b) $f$ is defined at $x = a\text{,}$ and
    
-   (c) $\lim_{x \to a} f(x) = f(a)\text{.}$
    

Conditions (a) and (b) are technically contained implicitly in (c), but we state them explicitly to emphasize their individual importance. The definition says that a function is continuous at $x = a$ provided that its limit as $x \to a$ exists and equals its function value at $x = a\text{.}$ If a function is continuous at every point in an interval $[a,b]\text{,}$ we say the function is “continuous on $[a,b]\text{.}$” If a function is continuous at every point in its domain, we simply say the function is “continuous.” Thus, continuous functions are particularly nice: to evaluate the limit of a continuous function at a point, all we need to do is evaluate the function.

For example, consider $p(x) = x^2 - 2x + 3\text{.}$ It can be proved that every polynomial is a continuous function at every real number, and thus if we would like to know $\lim_{x \to 2} p(x)\text{,}$ we simply compute

$$
\lim_{x \to 2} (x^2 - 2x + 3) = 2^2 - 2 \cdot 2 + 3 = 3\text{.}
$$

This approach of substituting an input value to evaluate a limit works whenever we know that the function being considered is continuous. Besides polynomial functions, all exponential functions and the sine and cosine functions are continuous at every point, as are many other familiar functions and combinations thereof.

#### Activity 1.7.3.

This activity builds on your work in Preview Activity 1.7.1, using the same function $f$ as given by the graph that is repeated in the following figure. Assume that $f(2) = -2.5\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_PA1.svg)

_Image description:_ This image shows a complicated piecewise-defined function that shows several different types of unusual behavior. The viewing window is $-4 \lt x \lt 4$ and $-4 \lt y \lt 4\text{.}$

For $-4 \lt x \lt 2\text{,}$ the pieces of $f(x)$ are either linear or quadratic, and pass through the following points with the following behaviors:

-   on $-4 \lt x \lt -3$ a concave up parabola with vertex $(-4,1)$ and ending at point $(-3,3)\text{;}$
    
-   on $-3 \le x \lt -2\text{,}$ a linear function through $(-3,3)$ and $(-2,2)\text{,}$ with a small open circle at $(-2,2)\text{;}$
    
-   on $-2 \le x \lt 1$ (except for at the value $x=-1$) a concave up parabola with vertex $(0,-4)$ and passing through points $(-2,-1)$ and $(1,-3.25)\text{;}$ _Polymathers correction: the original reads "$(-2,1)$"._
    
-   at $x = -1\text{,}$ there’s a small open circle on the graph of $f(x)$ at the point $(-1,-3.25)\text{,}$ and a small filled circle representing the point $(-1,1)$ so that $f(-1) = 1\text{;}$ _Polymathers correction: the original reads "$f(1) = 1$"._
    
-   on $1 \le x \lt 2\text{,}$ a linear function through $(1,-3.25)$ and $(2,-2.5)\text{;}$
    
-   finally, on $2 \lt x \lt 4\text{,}$ the function oscillates infinitely often between $y = -1.5$ and $y = -3.5$ as we approach $a = 2$ from the right. The graph looks a bit like we took a large portion of the right half of the standard sine curve, say from $x=0$ to $x=200\pi\text{,}$ and compressed the right end of the graph toward $x=0\text{,}$ as one might do with a Slinky, and then shifted the resulting graph $2$ unit to the right and $2.5$ units down. In addition, $f(3)$ is not defined with a small open circle on the graph at the point $(3,-2.5)\text{.}$

##### (a)

At which values of $a$ does $\lim_{x \to a} f(x)$ not exist?

##### (b)

At which values of $a$ is $f(a)$ not defined?

##### (c)

At which values of $a$ does $f$ have a limit, but $\lim_{x \to a} f(x) \ne f(a)\text{?}$

##### (d)

State all values of $a$ for which $f$ is not continuous at $x = a\text{.}$

##### (e)

Which condition is stronger, and hence implies the other: $f$ has a limit at $x = a$ or $f$ is continuous at $x = a\text{?}$ Explain, and hence complete the following sentence: “If $f$\_\_\_\_\_ at $x = a\text{,}$ then $f$\_\_\_\_\_ at $x = a\text{,}$” where you complete the blanks with _has a limit_ and _is continuous_, using each phrase once.

## Being differentiable at a point {#being-differentiable-at-a-point}
<!-- locator: Ch 1 §1.7.4 -->

We recall that a function $f$ is said to be differentiable at $x = a$ if $f'(a)$ exists. Moreover, for $f'(a)$ to exist, we know that the function $y = f(x)$ must have a tangent line at the point $(a,f(a))\text{,}$ since $f'(a)$ is precisely the slope of this line. In order to even ask if $f$ has a tangent line at $(a,f(a))\text{,}$ it is necessary that $f$ be continuous at $x = a\text{:}$ if $f$ fails to have a limit at $x = a\text{,}$ if $f(a)$ is not defined, or if $f(a)$ does not equal the value of $\lim_{x \to a} f(x)\text{,}$ then it doesn’t make sense to talk about a tangent line to the curve at this point.

Indeed, it can be proved formally that if a function $f$ is differentiable at $x = a\text{,}$ then it must be continuous at $x = a\text{.}$ So, if $f$ is not continuous at $x = a\text{,}$ then it is automatically the case that $f$ is not differentiable there. For example, in Figure 1.7.3, both $f$ and $g$ fail to be differentiable at $x = 1$ because neither function is continuous at $x = 1\text{.}$ But can a function fail to be differentiable at a point where the function is continuous?

In Figure 1.7.5, the function has a sharp corner at a point. For the pictured function $f\text{,}$ we observe that $f$ is clearly continuous at $a = 1\text{,}$ since $\lim_{x \to 1} f(x) = 1 = f(1)\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_NotDiff.svg)

_Image description:_ Two adjacent images that show perspectives on the function $f(x) = |x-1|+1\text{.}$ In the left image, we see this V-shaped graph on the approximate interval $-1 \lt x \lt 4\text{,}$ with a small square box around the point $(1,1)\text{.}$ In the right image, we zoom in so the full window is the small box from left, which corresponds to approximately $0.8 \lt x \lt 1.2\text{.}$ The key observation to make is that the zoomed-in graph looks identical to the zoomed-out graph with the same sharp corner at $(1,1)\text{.}$

Figure 1.7.5. A function $f$ that is continuous at $a = 1$ but not differentiable at $a = 1\text{;}$ at right, we zoom in on the point $(1,1)$ in a magnified version of the box in the left-hand plot.

But the function $f$ in Figure 1.7.5 is not differentiable at $a = 1$ because $f'(1)$ fails to exist. One way to see this is to observe that $f'(x) = -1$ for every value of $x$ that is less than 1, while $f'(x) = +1$ for every value of $x$ that is greater than 1. That makes it seem that either $+1$ or $-1$ would be equally good candidates for the value of the derivative at $x = 1\text{.}$ Alternately, we could use the limit definition of the derivative to attempt to compute $f'(1)\text{,}$ and discover that the derivative does not exist. Finally, we can see visually that the function $f$ in Figure 1.7.5 does not have a tangent line. When we zoom in on $(1,1)$ on the graph of $f\text{,}$ no matter how closely we examine the function, it will always look like a “V”, and never like a single line, which tells us there is no possibility for a tangent line there.

If a function does have a tangent line at a given point, when we zoom in on the point of tangency, the function and the tangent line should appear essentially indistinguishable (Footnote: See, for instance, [this interactive graphic](https://gvsu.edu/s/6J), where zooming in shows the increasing similarity between the tangent line and the curve.). Conversely, if we zoom in on a point and the function looks like a single straight line, then the function should have a tangent line there, and thus be differentiable. Hence, a function that is differentiable at $x = a$ will, up close, look more and more like its tangent line at $(a,f(a))\text{.}$ Therefore, we say that a function that is differentiable at $x = a$ is _locally linear_.

To summarize the preceding discussion of differentiability and continuity, we make several important observations.

### When a function is differentiable and/or continuous.

-   If $f$ is differentiable at $x = a\text{,}$ then $f$ is continuous at $x = a\text{.}$ Equivalently, if$f$ fails to be continuous at $x = a\text{,}$ then $f$ will not be differentiable at $x = a\text{.}$
    
-   A function can be continuous at a point, but not be differentiable there. In particular, a function $f$ is not differentiable at $x = a$ if the graph has a sharp corner (or _cusp_) at the point $(a,f(a))\text{.}$
    
-   If $f$ is differentiable at $x = a\text{,}$ then $f$ is locally linear at $x = a\text{.}$ That is, when a function is differentiable, it looks linear when viewed up close because it resembles its tangent line there.
    

#### Activity 1.7.4.

In this activity, we explore two different functions and classify the points at which each is not differentiable.

For (a)-(c), let $g$ be the function given by the rule $g(x) = |x|\text{.}$ Note that for part (d) we use the function $f$ given by the graph in (d).

##### (a)

Reasoning graphically (that is, by discussing the graph of $g(x)=|x|$), explain why $g$ is differentiable at every point $x$ such that $x \ne 0\text{.}$

##### (b)

Use the limit definition of the derivative to show that $g'(0) = \lim_{h \to 0} \frac{|h|}{h}\text{.}$

##### (c)

Explain why $g'(0)$ fails to exist by using small positive and negative values of $h\text{.}$

##### (d)

Let $f$ be the function that we have previously explored in Preview Activity 1.7.1, whose graph is given again in the following figure.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_PA1.svg)

_Image description:_ This image shows a complicated piecewise-defined function that shows several different types of unusual behavior. The viewing window is $-4 \lt x \lt 4$ and $-4 \lt y \lt 4\text{.}$

For $-4 \lt x \lt 2\text{,}$ the pieces of $f(x)$ are either linear or quadratic, and pass through the following points with the following behaviors:

-   on $-4 \lt x \lt -3$ a concave up parabola with vertex $(-4,1)$ and ending at point $(-3,3)\text{;}$
    
-   on $-3 \le x \lt -2\text{,}$ a linear function through $(-3,3)$ and $(-2,2)\text{,}$ with a small open circle at $(-2,2)\text{;}$
    
-   on $-2 \le x \lt 1$ (except for at the value $x=-1$) a concave up parabola with vertex $(0,-4)$ and passing through points $(-2,-1)$ and $(1,-3.25)\text{;}$ _Polymathers correction: the original reads "$(-2,1)$"._
    
-   at $x = -1\text{,}$ there’s a small open circle on the graph of $f(x)$ at the point $(-1,-3.25)\text{,}$ and a small filled circle representing the point $(-1,1)$ so that $f(-1) = 1\text{;}$ _Polymathers correction: the original reads "$f(1) = 1$"._
    
-   on $1 \le x \lt 2\text{,}$ a linear function through $(1,-3.25)$ and $(2,-2.5)\text{;}$
    
-   finally, on $2 \lt x \lt 4\text{,}$ the function oscillates infinitely often between $y = -1.5$ and $y = -3.5$ as we approach $a = 2$ from the right. The graph looks a bit like we took a large portion of the right half of the standard sine curve, say from $x=0$ to $x=200\pi\text{,}$ and compressed the right end of the graph toward $x=0\text{,}$ as one might do with a Slinky, and then shifted the resulting graph $2$ unit to the right and $2.5$ units down. In addition, $f(3)$ is not defined with a small open circle on the graph at the point $(3,-2.5)\text{.}$

State all values of $a$ for which $f$ is not differentiable at $x = a\text{.}$ For each, provide a reason for your conclusion.

##### (e)

True or false: if a function $p$ is differentiable at $x = b\text{,}$ then $\lim_{x \to b} p(x)$ must exist. Why?

## Summary {#summary}
<!-- locator: Ch 1 §1.7.5 -->

-   A function $f$ has limit $L$ as $x \to a$ if and only if $f$ has a left-hand limit at $x = a\text{,}$ $f$ has a right-hand limit at $x = a\text{,}$ and the left- and right-hand limits are equal. Visually, this means that there can be a hole in the graph at $x = a\text{,}$ but the function must approach the same single value from either side of $x = a\text{.}$
    
-   A function $f$ is continuous at $x = a$ whenever $f(a)$ is defined, $f$ has a limit as $x \to a\text{,}$ and the value of the limit and the value of the function agree. This guarantees that there is not a hole or jump in the graph of $f$ at $x = a\text{.}$
    
-   A function $f$ is differentiable at $x = a$ whenever $f'(a)$ exists, which means that $f$ has a tangent line at $(a,f(a))$ and thus $f$ is locally linear at $x = a\text{.}$ Informally, this means that the function looks like a line when viewed up close at $(a,f(a))$ and that there is not a corner point or cusp at $(a,f(a))\text{.}$
    
-   Of the three conditions discussed in this section (having a limit at $x = a\text{,}$ being continuous at $x = a\text{,}$ and being differentiable at $x = a$), the strongest condition is being differentiable, and the next strongest is being continuous. In particular, if $f$ is differentiable at $x = a\text{,}$ then $f$ is also continuous at $x = a\text{,}$ and if $f$ is continuous at $x = a\text{,}$ then $f$ has a limit at $x = a\text{.}$
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.7.6 -->

_Interactive exercise omitted; see the original section._

### 7.

Consider the graph of the function $y = p(x)$ that is provided in Figure 1.7.6. Assume that each portion of the graph of $p$ is a straight line, as pictured.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_Ez2.svg)

_Image description:_ At left, the piecewise linear function $y = p(x)$ that consists of $5$ pieces, the line segments that connect $(-3.25,3.5)$ and $(-2,1)\text{;}$ $(-2,3.1)$ and $(0,0)\text{;}$ $(0,-2)$ and $(1,-1)\text{;}$ $(1,-1)$ and $(2,-1)\text{;}$ and $(2,-1)$ and $(3.5,3.5)\text{.}$ In addition, there are open circles at $(0,0)$ and $(3,2)\text{,}$ as well as a filled circle at $(0,-2)\text{.}$

At right, axes for plotting $y = p'(x)\text{.}$

Figure 1.7.6. At left, the piecewise linear function $y = p(x)\text{.}$ At right, axes for plotting $y = p'(x)\text{.}$

-   (a) State all values of $a$ for which $\lim_{x \to a} p(x)$ does not exist.
    
-   (b) State all values of $a$ for which $p$ is not continuous at $a\text{.}$
    
-   (c) State all values of $a$ for which $p$ is not differentiable at $x = a\text{.}$
    
-   (d) On the axes provided in Figure 1.7.6, sketch an accurate graph of $y = p'(x)\text{.}$
    

### 8.

For each of the following prompts, give an example of a function that satisfies the stated criteria. A formula or a graph, with reasoning, is sufficient for each. If no such example is possible, explain why.

-   (a) A function $f$ that is continuous at $a = 2$ but not differentiable at $a = 2\text{.}$
    
-   (b) A function $g$ that is differentiable at $a = 3$ but does not have a limit at $a=3\text{.}$
    
-   (c) A function $h$ that has a limit at $a = -2\text{,}$ is defined at $a = -2\text{,}$ but is not continuous at $a = -2\text{.}$
    
-   (d) A function $p$ that satisfies all of the following:
    
    -   $p(-1) = 3$ and $\lim_{x \to -1} p(x) = 2$
        
    -   $p(0) = 1$ and $p'(0) = 0$
        
    -   $\lim_{x \to 1} p(x) = p(1)$ and $p'(1)$ does not exist
        
    

### 9.

Let $h(x)$ be a function whose derivative $y= h'(x)$ is given by the graph on the right in Figure 1.7.7.

-   (a) Based on the graph of $y = h'(x)\text{,}$ what can you say about the behavior of the function $y = h(x)\text{?}$
    
-   (b) At which values of $x$ is $y = h'(x)$ not defined? What behavior does this lead you to expect to see in the graph of $y=h(x)\text{?}$
    
-   (c) Is it possible for $y = h(x)$ to have points where $h$ is not continuous? Explain your answer.
    
-   (d) On the axes provided at left, sketch at least two distinct graphs that are possible functions $y = h(x)$ that each have a derivative $y = h'(x)$ that matches the provided graph at right. Explain why there are multiple possibilities for $y = h(x)\text{.}$
    

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_7_Ez3.svg)

_Image description:_ At left, axes for plotting $y = h(x)\text{;}$ the horizontal and vertical axes range from $-3.5$ to $3.5$ and each grid box is $0.5 \times 0.5\text{.}$

At right, the graph of $y = h'(x)\text{,}$ which is a piecewise constant function whose value is $1$ for $x \lt -2$ and $0 \lt x \lt 2\text{,}$ and whose value is $-1$ for $-2 \lt x \lt 0$ and $x \gt 2\text{.}$ Note that $h'(x)$ is not defined at $x = -2, 0, 2\text{,}$ and this is reflected by the open circles at the endpoints of each piece of the graph.

Figure 1.7.7. Axes for plotting $y = h(x)$ and, at right, the graph of $y = h'(x)\text{.}$

### 10.

Consider the function $g(x) = \sqrt{|x|}\text{.}$

-   (a) Use a graph to explain visually why $g$ is not differentiable at $x = 0\text{.}$
    
-   (b) Use the limit definition of the derivative to show that
    
    $$
    g'(0) = \lim_{h \to 0} \frac{\sqrt{|h|}}{h}\text{.}
    $$
    
-   (c) Investigate the value of $g'(0)$ by estimating the limit in (b) using small positive and negative values of $h\text{.}$ For instance, you might compute $\frac{\sqrt{|-0.01|}}{0.01}\text{.}$ Be sure to use several different values of $h$ (both positive and negative), including ones closer to 0 than 0.01. What do your results tell you about $g'(0)\text{?}$
    
-   (d) Use your graph in (a) to sketch an approximate graph of $y = g'(x)\text{.}$
