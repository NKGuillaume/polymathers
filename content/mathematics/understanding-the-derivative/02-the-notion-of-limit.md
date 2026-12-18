---
slug: the-notion-of-limit
title: The notion of limit
objectives:
  - Explain what the limit of f(x) as x approaches a means, and why the value f(a) does not decide it
  - Estimate a limit from a graph or a table of values, and find it exactly with algebra
  - Compute an instantaneous velocity as a limit of average velocities
concepts: [limit, instantaneous-velocity]
exercises:
  - key: check-limit-algebra
    concept: limit
    kind: check
    dimension: application
    prompt: >-
      Find $\lim_{x \to 0} \frac{(2+x)^3 - 8}{x}$ exactly by simplifying the function algebraically. Why can't
      you just substitute $x = 0$? (Activity 1.2.2)
    rubric:
      - criterion: Why not substitute
        weight: 0.2
        description: Notes that x = 0 gives 0/0, so the function is undefined there and nearby values must be used.
      - criterion: Simplification
        weight: 0.5
        description: Expands (2+x)^3 - 8 = 12x + 6x^2 + x^3 and cancels x to get 12 + 6x + x^2 for x not 0.
      - criterion: Limit
        weight: 0.3
        description: Concludes the limit is 12.
    reference_answer: >-
      Substituting $x = 0$ gives $\frac{0}{0}$, which is undefined, so we must study values of $x$ near 0
      instead. For $x \ne 0$, $(2+x)^3 - 8 = 8 + 12x + 6x^2 + x^3 - 8 = 12x + 6x^2 + x^3$, so
      $\frac{(2+x)^3 - 8}{x} = 12 + 6x + x^2$. As $x \to 0$ this approaches $12$, so the limit is $12$.
    difficulty: 3
  - key: check-velocity-as-limit
    concept: instantaneous-velocity
    kind: check
    dimension: application
    prompt: >-
      An object's position is $s(t) = t^2$, with $s$ in meters and $t$ in minutes. Find the most simplified
      expression for its average velocity on $[3, 3+h]$, use it to find the average velocity on $[3, 3.2]$, and
      then find the instantaneous velocity at $t = 3$ as a limit. Include units. (Activity 1.2.3)
    rubric:
      - criterion: Expression
        weight: 0.4
        description: Simplifies ((3+h)^2 - 9)/h to 6 + h.
      - criterion: Average on [3, 3.2]
        weight: 0.25
        description: Gets 6.2 meters per minute.
      - criterion: Limit
        weight: 0.35
        description: Takes the limit as h approaches 0 to get 6 meters per minute.
    reference_answer: >-
      $AV_{[3,3+h]} = \frac{(3+h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h$ for $h \ne 0$. On $[3, 3.2]$,
      $h = 0.2$, so the average velocity is $6.2$ meters per minute. The instantaneous velocity at $t = 3$ is
      $\lim_{h \to 0} (6 + h) = 6$ meters per minute.
    difficulty: 3
  - key: end-limit-meaning
    concept: limit
    kind: end_check
    dimension: comprehension
    prompt: >-
      A function $g$ has $g(0) = 1$, but as $x$ gets closer and closer to $0$ from either side (never equal to
      $0$), the values $g(x)$ get as close as we like to $4$. What is $\lim_{x \to 0} g(x)$? Explain why the value
      $g(0) = 1$ does not change your answer. (Preview Activity 1.2.1)
    rubric:
      - criterion: Value
        weight: 0.4
        description: Says the limit is 4.
      - criterion: Meaning of a limit
        weight: 0.4
        description: Explains that a limit describes g(x) for x near 0 but not equal to 0.
      - criterion: Role of g(0)
        weight: 0.2
        description: Says the single value g(0) is never used, so it does not affect the limit.
    reference_answer: >-
      $\lim_{x \to 0} g(x) = 4$. A limit describes the values of $g(x)$ for $x$ near $0$ but not equal to $0$:
      we can make $g(x)$ as close to 4 as we like by taking $x$ close enough to 0. The value $g(0) = 1$ is never
      used, so it does not affect the limit. On the graph there is a hole at $(0, 4)$ and a separate point at
      $(0, 1)$.
    difficulty: 2
  - key: end-limit-conjugate
    concept: limit
    kind: end_check
    dimension: application
    prompt: >-
      Estimate $\lim_{x \to 0} \frac{\sqrt{x+1} - 1}{x}$ with a small table of values on both sides of $0$, then
      find its exact value with algebra. (Activity 1.2.2)
    rubric:
      - criterion: Numerical estimate
        weight: 0.25
        description: Uses values on both sides of 0 (such as 0.1, 0.01, -0.01, -0.1) that point to about 0.5.
      - criterion: Algebra
        weight: 0.5
        description: Multiplies by the conjugate and cancels x to get 1/(sqrt(x+1) + 1).
      - criterion: Exact value
        weight: 0.25
        description: Concludes the limit is 1/2.
    reference_answer: >-
      A table suggests $0.5$: $x = 0.1$ gives about $0.488$, $x = 0.01$ about $0.499$, $x = -0.01$ about
      $0.501$ and $x = -0.1$ about $0.513$. Exactly, multiply by the conjugate:
      $\frac{\sqrt{x+1} - 1}{x} \cdot \frac{\sqrt{x+1} + 1}{\sqrt{x+1} + 1} = \frac{x}{x(\sqrt{x+1} + 1)} = \frac{1}{\sqrt{x+1} + 1}$
      for $x \ne 0$, which approaches $\frac{1}{1 + 1} = \frac{1}{2}$ as $x \to 0$. The limit is $\frac{1}{2}$.
    difficulty: 4
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.2 -->

-   What is the mathematical notion of _limit_ and what role do limits play in the study of functions?
    
-   What is the meaning of the notation $\lim_{x \to a} f(x) = L\text{?}$
    
-   How do we go about determining the value of the limit of a function at a point?
    
-   How do we manipulate average velocity to compute instantaneous velocity?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.2.1 -->

In [Section 1.1](https://activecalculus.org/single2e/sec-1-1-vel.html) we used a function, $s(t)\text{,}$ to model the location of a moving object at a given time. Functions can model other interesting phenomena, such as the rate at which an automobile consumes gasoline at a given velocity, or the reaction of a patient to a given dosage of a drug. We can use calculus to study how a function value changes in response to changes in the input variable.

Think about the falling ball whose position function is given by $s(t) = 64 - 16t^2\text{.}$ Its average velocity on the interval $[1,x]$ is given by

$$
AV_{[1,x]} = \frac{s(x) - s(1)}{x-1} = \frac{(64-16x^2) - (64-16)}{x-1} = \frac{16 - 16x^2}{x-1}\text{.}
$$

Note that the average velocity is a function of $x\text{.}$ That is, the function $g(x) = \frac{16 - 16x^2}{x-1}$ tells us the average velocity of the ball on the interval from $t = 1$ to $t = x\text{.}$ To find the instantaneous velocity of the ball when $t = 1\text{,}$ we need to know what happens to $g(x)$ as $x$ gets closer and closer to $1\text{.}$ But also notice that $g(1)$ is not defined, because it leads to the quotient $0/0\text{.}$

This is where the notion of a _limit_ comes in. By using a limit, we can investigate the behavior of $g(x)$ as $x$ gets arbitrarily close, but not equal, to $1\text{.}$ We first use the graph of a function to explore points where interesting behavior occurs.

#### Preview Activity 1.2.1.

Suppose that $g$ is the function given by the graph below. Use the graph in Figure 1.2.1 to answer each of the following questions.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_PA1.svg)

_Image description:_ A graph of a piecewise function $y = g(x)$ on the interval $-2.5 \lt x \lt 3.5$ that has some “holes” and a “jump”.

On the interval $-2.5 \lt x \le 1\text{,}$ $g(x)$ is the quadratic function $g(x) = 4-x^2\text{,}$ except that there’s a small open circle at the point $(0,4)$ and a small filled circle at $(0,1)\text{,}$ which indicates that $g(0) = 1\text{.}$

On the interval $1 \lt x \lt 3.5\text{,}$ $g(x)$ is the linear function $g(x) = 3-x\text{,}$ except that there’s a small open circle at the point $(1,2)$ and another small open circle at $(2,1)\text{;}$ the latter open circle indicates that $g(2)$ is not defined.

Figure 1.2.1. Graph of $y = g(x)$ for Preview Activity 1.2.1.

##### (a)

Determine the values $g(-2)\text{,}$ $g(-1)\text{,}$ $g(0)\text{,}$ $g(1)\text{,}$ and $g(2)\text{,}$ if defined. If the function value is not defined, explain what feature of the graph tells you this.

##### (b)

For each of the values $a = -1\text{,}$ $a = 0\text{,}$ and $a = 2\text{,}$ complete the following sentence: “As $x$ gets closer and closer (but not equal) to $a\text{,}$ $g(x)$ gets as close as we want to \_\_\_\_\_.”

##### (c)

What happens as $x$ gets closer and closer (but not equal) to $a = 1\text{?}$ Does the function $g(x)$ get as close as we would like to a single value?

## The Notion of Limit {#the-notion-of-limit}
<!-- locator: Ch 1 §1.2.2 -->

Limits give us a way to identify a trend in the values of a function as its input variable approaches a particular value of interest. We need a precise understanding of what it means to say “a function $f$ has limit $L$ as $x$ approaches $a\text{.}$” To begin, think about a recent example.

In Preview Activity 1.2.1, we saw that as $x$ gets closer and closer (but not equal) to 0, $g(x)$ gets as close as we want to the value 4. At first, this may feel counterintuitive, because the value of $g(0)$ is $1\text{,}$ not $4\text{.}$ But limits describe the behavior of a function _arbitrarily close to_ a fixed input, and the value of the function _at_ the fixed input does not matter. More formally, (Footnote: What follows here is not what mathematicians consider the formal definition of a limit. To be completely precise, it is necessary to quantify both what it means to say “as close to $L$ as we like” and “sufficiently close to $a\text{.}$” That can be accomplished through what is traditionally called the epsilon-delta definition of limits. The definition presented here is sufficient for the purposes of this text.)we say the following.

### Definition 1.2.2.

Given a function $f\text{,}$ a fixed input $x = a\text{,}$ and a real number $L\text{,}$ we say that $f$ has limit $L$ as $x$ approaches $a$, and write

$$
\lim_{x \to a} f(x) = L
$$

provided that we can make $f(x)$ as close to $L$ as we like by taking $x$ sufficiently close (but not equal) to $a\text{.}$ If we cannot make $f(x)$ as close to a single value as we would like as $x$ approaches $a\text{,}$ then we say that $f$ does not have a limit as $x$ approaches $a\text{.}$

### Example 1.2.3.

For the function $g$ pictured in Figure 1.2.1 from Preview Activity 1.2.1, what can we say about the values of

$$
\lim_{x \to -1} g(x), \ \lim_{x \to 0} g(x), \ \lim_{x \to 1} g(x), \ \text{and} \ \lim_{x \to 2} g(x)\text{?}
$$

For any function $f\text{,}$ there are typically three ways to answer the question “does $f$ have a limit at $x = a\text{,}$ and if so, what is the limit?” The first is to reason graphically as we have just done with the example from Preview Activity 1.2.1. If we have a formula for $f(x)\text{,}$ there are two additional possibilities:

1.  Evaluate the function at a sequence of inputs that approach $a$ on either side (typically using some sort of computing technology), and ask if the sequence of outputs seems to approach a single value.
    
2.  Use the algebraic form of the function to understand the trend in its output values as the input values approach $a\text{.}$
    

The first approach produces only an approximation of the value of the limit, while the latter can often be used to determine the limit exactly.

### Example 1.2.4. Limits of Two Functions.

For each of the following functions, we’d like to know whether or not the function has a limit at the stated $a$\-values. Use both numerical and algebraic approaches to investigate and, if possible, estimate or determine the value of the limit. Compare the results with a careful graph of the function on an interval containing the points of interest.

1.  $f(x) = \frac{4-x^2}{x+2}\text{;}$ $a = -1\text{,}$ $a = -2$
    
2.  $g(x) = \sin\left(\frac{\pi}{x}\right)\text{;}$ $a = 3\text{,}$ $a = 0$
    

An important lesson to take from Example 1.2.4 is that tables can be misleading when determining the value of a limit. While a table of values is useful for investigating the possible value of a limit, we should also use other tools to confirm the value.

#### Activity 1.2.2.

Estimate the value of each of the following limits by constructing appropriate tables of values. Then determine the exact value of the limit by using algebra to simplify the function. Finally, plot each function on an appropriate interval to check your result visually.

##### (a)

$\displaystyle \lim_{x \to 1} \frac{x^2 - 1}{x-1}$

##### (b)

$\displaystyle \lim_{x \to 0} \frac{(2+x)^3 - 8}{x}$

##### (c)

$\displaystyle \lim_{x \to 0} \frac{\sqrt{x+1} - 1}{x}$

Recall that our primary motivation for considering limits of functions comes from our interest in studying the rate of change of a function. To that end, we close this section by revisiting our previous work with average and instantaneous velocity and highlighting the role that limits play.

## Instantaneous Velocity {#instantaneous-velocity}
<!-- locator: Ch 1 §1.2.3 -->

Suppose that we have a moving object whose position at time $t$ is given by a function $s\text{.}$ We know that the average velocity of the object on the time interval $[a,b]$ is $AV_{[a,b]} = \frac{s(b)-s(a)}{b-a}\text{.}$ We define the _instantaneous velocity_ at $a$ to be the limit of average velocity as $b$ approaches $a\text{.}$ Note particularly that as $b \to a\text{,}$ the length of the time interval gets shorter and shorter (while always including $a$). We will write $IV_{t=a}$ for the instantaneous velocity at $t = a\text{,}$ and thus

$$
IV_{t=a} = \lim_{b \to a} AV_{[a,b]} = \lim_{b \to a} \frac{s(b)-s(a)}{b-a}\text{.}
$$

Equivalently, if we think of the changing value $b$ as being of the form $b = a + h\text{,}$ where $h$ is some small number, then we may instead write

$$
IV_{t=a} = \lim_{h \to 0} AV_{[a,a+h]} = \lim_{h \to 0} \frac{s(a+h)-s(a)}{h}\text{.}
$$

Again, the most important idea here is that to compute instantaneous velocity, we take a limit of average velocities as the time interval shrinks.

#### Activity 1.2.3.

Consider a moving object whose position function is given by $s(t) = t^2\text{,}$ where $s$ is measured in meters and $t$ is measured in minutes.

##### (a)

Determine the most simplified expression for the average velocity of the object on the interval $[3, 3+h]\text{,}$ where $h \gt 0\text{.}$

##### (b)

Determine the average velocity of the object on the interval $[3,3.2]\text{.}$ Include units on your answer.

##### (c)

Determine the instantaneous velocity of the object when $t = 3\text{.}$ Include units on your answer.

The closing activity of this section asks you to make some connections among average velocity, instantaneous velocity, and slopes of certain lines.

#### Activity 1.2.4.

For the moving object whose position $s$ at time $t$ is given by the graph provided, answer each of the following questions. Assume that $s$ is measured in feet and $t$ is measured in seconds.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Act3.svg)

_Image description:_ The function $y = s(t) = t + 0.5\sin(\pi t)$ is graphed on the interval $-1.5 \lt t \lt 5.5\text{.}$ The vertical scale is the same as the horizontal scale. The graph rises and falls periodically, doing so above and below the line $y = t\text{.}$

##### (a)

Use the graph to estimate the average velocity of the object on each of the following intervals: $[0.5,1]\text{,}$ $[1.5,2.5]\text{,}$ $[0,5]\text{.}$ Draw each line whose slope represents the average velocity you seek.

##### (b)

How could you use average velocities or slopes of lines to estimate the instantaneous velocity of the object at a fixed time?

##### (c)

Use the graph to estimate the instantaneous velocity of the object when $t = 2\text{.}$ Should this instantaneous velocity at $t = 2$ be greater or less than the average velocity on $[1.5,2.5]$ that you computed in (a)? Why?

## Summary {#summary}
<!-- locator: Ch 1 §1.2.4 -->

-   Limits enable us to examine trends in function behavior near a specific point. In particular, taking a limit at a given point asks if the function values nearby tend to approach a particular fixed value.
    
-   We read $\lim_{x \to a} f(x) = L\text{,}$ as “the limit of $f$ as $x$ approaches $a$ is $L\text{,}$” which means that we can make the value of $f(x)$ as close to $L$ as we want by taking $x$ sufficiently close (but not equal) to $a\text{.}$
    
-   To find $\lim_{x \to a} f(x)$ for a given value of $a$ and a known function $f\text{,}$ we can estimate this value from the graph of $f\text{,}$ or we can make a table of function values for $x$\-values that are closer and closer to $a\text{.}$ If we want the exact value of the limit, we can work with the function algebraically to understand how different parts of the formula for $f$ change as $x \to a\text{.}$
    
-   We find the instantaneous velocity of a moving object at a fixed time by taking the limit of average velocities of the object over shorter and shorter time intervals containing the time of interest.
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.2.5 -->

_Interactive exercise omitted; see the original section._

### 8.

Consider the function whose formula is $f(x) = \frac{16-x^4}{x^2-4}\text{.}$

1.  What is the domain of $f\text{?}$
    
2.  Use a sequence of values of $x$ near $a = 2$ to estimate the value of $\lim_{x \to 2} f(x)\text{,}$ if you think the limit exists. If you think the limit doesn’t exist, explain why.
    
3.  Use algebra to simplify the expression $\frac{16-x^4}{x^2-4}$ and hence work to evaluate $\lim_{x \to 2} f(x)$ exactly, if it exists, or to explain how your work shows the limit fails to exist. Discuss how your findings compare to your results in (b).
    
4.  True or false: $f(2) = -8\text{.}$ Why?
    
5.  True or false: $\frac{16-x^4}{x^2-4} = -4-x^2\text{.}$ Why? How is this equality connected to your work above with the function $f\text{?}$
    
6.  Based on all of your work above, construct an accurate, labeled graph of $y = f(x)$ on the interval $[1,3]\text{,}$ and write a sentence that explains what you now know about $\lim_{x \to 2} \frac{16-x^4}{x^2-4}\text{.}$
    

### 9.

Let $g(x) = -\frac{|x+3|}{x+3}\text{.}$

1.  What is the domain of $g\text{?}$
    
2.  Use a sequence of values near $a = -3$ to estimate the value of $\lim_{x \to -3} g(x)\text{,}$ if you think the limit exists. If you think the limit doesn’t exist, explain why.
    
3.  Use algebra to simplify the expression $\frac{|x+3|}{x+3}$ and hence work to evaluate $\lim_{x \to -3} g(x)$ exactly, if it exists, or to explain how your work shows the limit fails to exist. Discuss how your findings compare to your results in (b). (Hint: $|a| = a$ whenever $a \ge 0\text{,}$ but $|a| = -a$ whenever $a \lt 0\text{.}$)
    
4.  True or false: $g(-3) = -1\text{.}$ Why?
    
5.  True or false: $-\frac{|x+3|}{x+3} = -1\text{.}$ Why? How is this equality connected to your work above with the function $g\text{?}$
    
6.  Based on all of your work above, construct an accurate, labeled graph of $y = g(x)$ on the interval $[-4,-2]\text{,}$ and write a sentence that explains what you now know about $\lim_{x \to -3} g(x)\text{.}$
    

### 10.

For each of the following prompts, sketch a graph on the provided axes of a function that has the stated properties.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ez3.svg)

_Image description:_ Two identical sets of blank coordinate axes. On each, $x$ ranges horizontally from $-3.5$ to $3.5\text{,}$ and $y$ ranges vertically from $-3.5$ to $3.5\text{.}$ The grid boxes are each $0.5 \times 0.5\text{.}$

Figure 1.2.11. Axes for plotting $y = f(x)$ in (a) and $y = g(x)$ in (b).

1.  $y = f(x)$ such that
    
    -   $f(-2) = 2$ and $\lim_{x \to -2} f(x) = 1$
        
    -   $f(-1) = 3$ and $\lim_{x \to -1} f(x) = 3$
        
    -   $f(1)$ is not defined and $\lim_{x \to 1} f(x) = 0$
        
    -   $f(2) = 1$ and $\lim_{x \to 2} f(x)$ does not exist.
        
    
2.  $y = g(x)$ such that
    
    -   $g(-2) = 3\text{,}$ $g(-1) = -1\text{,}$ $g(1) = -2\text{,}$ and $g(2) = 3$
        
    -   At $x = -2, -1, 1$ and $2\text{,}$ $g$ has a limit, and its limit equals the value of the function at that point.
        
    -   $g(0)$ is not defined and $\lim_{x \to 0} g(x)$ does not exist.
        
    

### 11.

A bungee jumper dives from a tower at time $t=0\text{.}$ Her height $s$ in feet at time $t$ in seconds is given by $s(t) = 100\cos(0.75t) \cdot e^{-0.2t}+100\text{.}$

1.  Write an expression for the average velocity of the bungee jumper on the interval $[1,1+h]\text{.}$
    
2.  Use computing technology to estimate the value of the limit as $h \to 0$ of the quantity you found in (a).
    
3.  What is the meaning of the value of the limit in (b)? What are its units?
