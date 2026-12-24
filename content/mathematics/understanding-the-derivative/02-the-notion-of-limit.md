---
slug: the-notion-of-limit
title: The notion of limit
objectives:
- Explain what the limit of f(x) as x approaches a means, and why the value f(a) does not decide it
- Estimate a limit from a graph or a table of values, and find it exactly with algebra
- Compute an instantaneous velocity as a limit of average velocities
concepts:
- limit
- instantaneous-velocity
exercises:
- key: recall-limit-definition
  concept: limit
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: What does $\lim_{x \to 2} f(x) = 5$ say?
  format: choice
  options:
  - text: $f(x)$ is as close to 5 as we like once $x$ is close enough, but not equal, to 2
    correct: true
  - text: $f(2) = 5$
    note: The limit never looks at the value at 2, only at values nearby.
  - text: $f(x)$ gets close to 5 but can never equal 5
    note: It may equal 5. A constant function that is always 5 has this limit.
  - text: $f(5) = 2$
    note: That swaps the input and the output.
  reference_answer: A limit describes where the outputs head as the inputs close in on 2. The value at 2 itself
    does not matter.
- key: recall-limit-undefined
  concept: limit
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: Suppose $f(3)$ is undefined. What can you say about $\lim_{x \to 3} f(x)$?
  format: choice
  options:
  - text: It may still exist, because it depends only on values of $f$ near 3
    correct: true
  - text: It can't exist
    note: A function can have a hole at 3 and still head to one value there.
  - text: It must be 0
    note: Undefined is not the same as zero.
  - text: It is undefined until someone chooses a value for $f(3)$
    note: Choosing a value for f(3) changes nothing about the limit.
  reference_answer: The limit ignores what happens exactly at 3. For example $\frac{x^2 - 9}{x - 3}$ is undefined
    at 3 but has limit 6 there.
- key: apply-limit-factor
  concept: limit
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: Evaluate $\lim_{x \to 5} \frac{x^2 - 25}{x - 5}$.
  format: numeric
  answer: 10
  tolerance: 0.001
  reference_answer: For $x \ne 5$ the quotient is $\frac{(x - 5)(x + 5)}{x - 5} = x + 5$, which approaches 10.
- key: apply-limit-quotient
  concept: limit
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 3
  prompt: Evaluate $\lim_{h \to 0} \frac{(3 + h)^2 - 9}{h}$.
  format: numeric
  answer: 6
  tolerance: 0.001
  reference_answer: $\frac{(3 + h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h$ for $h \ne 0$, which approaches 6.
- key: connect-velocity-limit
  concept: limit
  kind: end_check
  stage: connect
  dimension: synthesis
  difficulty: 3
  prompt: An object's position is $s(t) = 3t^2$ metres after $t$ seconds. Write its instantaneous velocity at $t
    = 2$ as a limit of average velocities, then evaluate that limit.
  format: numeric
  answer: 12
  tolerance: 0.001
  unit: metres per second
  reference_answer: $\lim_{h \to 0} \frac{3(2 + h)^2 - 12}{h} = \lim_{h \to 0} \frac{12h + 3h^2}{h} = \lim_{h \to
    0} (12 + 3h) = 12$.
- key: limit-do-1
  concept: limit
  kind: check
  dimension: application
  format: order
  prompt: Find $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$. Put the steps in order.
  items:
  - Notice that putting in $x = 3$ gives $\frac{0}{0}$
  - 'Factor the top: $\frac{(x - 3)(x + 3)}{x - 3}$'
  - Cancel $x - 3$, which is allowed because $x \neq 3$
  - Let $x$ approach 3 in $x + 3$
  - The limit is 6
  reference_answer: A result of 0/0 does not mean that there is no limit. It means that you need to look more closely.
  difficulty: 2
- key: limit-do-2
  concept: limit
  kind: check
  dimension: application
  format: blanks
  prompt: A graph has a hole at $(2, 5)$ and a separate dot at $(2, 1)$.
  text: The value $f(2)$ is {{1}}. The limit as $x \to 2$ is {{5}}. The limit looks at the points {{near}} $x =
    2$.
  decoys:
  - '2'
  - exactly at
  - far from
  reference_answer: The limit follows the curve towards the hole. The dot does not affect it.
  difficulty: 2
- key: limit-solve-3
  concept: limit
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line in this working for $\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$, and fix it.
  lines:
  - At $x = 1$ the fraction is $\frac{0}{0}$
  - So the limit does not exist
  - The fraction equals $x + 1$ when $x \neq 1$
  - As $x \to 1$, this approaches 2
  wrong: 1
  fix: So simplify the fraction first
  decoys:
  - So the limit is 0
  - So the limit is 1
  reference_answer: 0/0 at the point says nothing about the values nearby, and here they approach 2.
  difficulty: 2
- key: limit-distinguish-1
  concept: limit
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the limit as $x$ approaches 2 exist?
  groups:
    It exists:
    - $\frac{x^2 - 4}{x - 2}$
    - $x + 1$ for $x \ne 2$, with the value 100 at $x = 2$
    It does not exist:
    - $\frac{1}{x - 2}$
    - $0$ for $x < 2$, and $1$ for $x \ge 2$
  reference_answer: A limit asks what happens *near* 2. The first has no value at 2 and the second a strange one,
    but the limits are 4 and 3. The third grows without bound, and the fourth has two different sides.
  difficulty: 3
- key: limit-transfer-1
  concept: limit
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: The limit of $\frac{(1 + h)^2 - 1}{h}$ as $h$ approaches 0 is 2. A program puts in $h = 10^{-20}$ and
    gets 0. Why?
  options:
  - text: The limit is really 0
    note: 'Simplify: $\frac{2h + h^2}{h} = 2 + h$.'
  - text: $h$ is not small enough yet
    note: With $h = 0.001$, the program gets a value close to 2.
  - text: It rounded $1 + h$ to 1
    correct: true
  reference_answer: A computer keeps only about 16 digits of a number, so $1 + 10^{-20}$ is stored as 1, and $1
    - 1 = 0$. In mathematics, smaller is always better. On a computer, there is a best size for $h$, and it is not
    the smallest.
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

**Solution.**

When working from a graph, it suffices to ask if the function _approaches_ a single value from each side of the fixed input. The function value _at_ the fixed input is irrelevant. Based on the graph of $g$ in Figure 1.2.1, we can conclude that

$$
\lim_{x \to -1} g(x) = 3, \ \lim_{x \to 0} g(x) = 4, \ \text{and} \ \lim_{x \to 2} g(x) = 1\text{,}
$$

because at each of those $x$\-values, the function approaches the same height from both sides of the point of interest.

However, $g$ does not have a limit as $x \to 1$ due to the jump in the graph at $x = 1\text{.}$ If we approach $x = 1$ from the left, the function values tend to get close to 3, but if we approach $x = 1$ from the right, the function values get close to 2. There is no single number that all of these function values approach. This is why the limit of $g$ does not exist at $x = 1\text{.}$

For any function $f\text{,}$ there are typically three ways to answer the question “does $f$ have a limit at $x = a\text{,}$ and if so, what is the limit?” The first is to reason graphically as we have just done with the example from Preview Activity 1.2.1. If we have a formula for $f(x)\text{,}$ there are two additional possibilities:

1.  Evaluate the function at a sequence of inputs that approach $a$ on either side (typically using some sort of computing technology), and ask if the sequence of outputs seems to approach a single value.
    
2.  Use the algebraic form of the function to understand the trend in its output values as the input values approach $a\text{.}$
    

The first approach produces only an approximation of the value of the limit, while the latter can often be used to determine the limit exactly.

### Example 1.2.4. Limits of Two Functions.

For each of the following functions, we’d like to know whether or not the function has a limit at the stated $a$\-values. Use both numerical and algebraic approaches to investigate and, if possible, estimate or determine the value of the limit. Compare the results with a careful graph of the function on an interval containing the points of interest.

-   (a) $f(x) = \frac{4-x^2}{x+2}\text{;}$ $a = -1\text{,}$ $a = -2$
    
-   (b) $g(x) = \sin\left(\frac{\pi}{x}\right)\text{;}$ $a = 3\text{,}$ $a = 0$
    

**Solution.**

a. We first construct a graph of $f$ along with tables of values near $a = -1$ and $a = -2\text{.}$

| $x$ | $f(x)$ |
| --- | --- |
| $-0.9$ | $2.9$ |
| $-0.99$ | $2.99$ |
| $-0.999$ | $2.999$ |
| $-0.9999$ | $2.9999$ |
| $-1.1$ | $3.1$ |
| $-1.01$ | $3.01$ |
| $-1.001$ | $3.001$ |
| $-1.0001$ | $3.0001$ |

Table 1.2.5. Values of $f$ near $x=-1\text{.}$

| $x$ | $f(x)$ |
| --- | --- |
| $-1.9$ | $3.9$ |
| $-1.99$ | $3.99$ |
| $-1.999$ | $3.999$ |
| $-1.9999$ | $3.9999$ |
| $-2.1$ | $4.1$ |
| $-2.01$ | $4.01$ |
| $-2.001$ | $4.001$ |
| $-2.0001$ | $4.0001$ |

Table 1.2.6. Values of $f$ near $x=-2\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ex1f.svg)

_Image description:_ The graph of $f(x)$ is shown on $[-4,2]\text{.}$

The graph looks like a straight line through the points $(-3,5)$ and $(0,2)$ with one exception: at $(-2,4)$ there’s a small open circle on the graph to indicate that $f(-2)$ is not defined.

Figure 1.2.7. Plot of $f(x)$ on $[-4,2]\text{.}$

From Table 1.2.5, it appears that we can make $f$ as close as we want to 3 by taking $x$ sufficiently close to $-1\text{,}$ which suggests that $\lim_{x \to -1} f(x) = 3\text{.}$ This is also consistent with the graph of $f\text{.}$ To see this a bit more rigorously and from an algebraic point of view, consider the formula for $f\text{:}$ $f(x) = \frac{4-x^2}{x+2}\text{.}$ As $x \to -1\text{,}$ $(4-x^2) \to (4 - (-1)^2) = 3\text{,}$ and $(x+2) \to (-1 + 2) = 1\text{,}$ so as $x \to -1\text{,}$ the numerator of $f$ tends to 3 and the denominator tends to 1, hence $\lim_{x \to -1} f(x) = \frac{3}{1} = 3\text{.}$

The situation is more complicated when $x \to -2\text{,}$ because $f(-2)$ is not defined. If we try to use a similar algebraic argument regarding the numerator and denominator, we observe that as $x \to -2\text{,}$ $(4-x^2) \to (4 - (-2)^2) = 0\text{,}$ and $(x+2) \to (-2 + 2) = 0\text{,}$ so as $x \to -2\text{,}$ the numerator and denominator of $f$ both tend to 0. We call $0/0$ an _indeterminate form_. This tells us that there is more work to do to try to determine the limit’s value. From Table 1.2.6 and Figure 1.2.7, it appears that $f$ should have a limit of $4$ at $x = -2\text{.}$

To see algebraically why this is the case, observe that

$$
\begin{aligned} \lim_{x \to -2} f(x) = & \lim_{x \to -2} \frac{4-x^2}{x+2}\\
= & \lim_{x \to -2} \frac{(2-x)(2+x)}{x+2}\text{.} \end{aligned}
$$

It is important to observe that, since we are taking the limit as $x \to -2\text{,}$ we are considering $x$ values that are close, but not equal, to $-2\text{.}$ Because we never actually allow $x$ to equal $-2\text{,}$ the quotient $\frac{2+x}{x+2}$ has value 1 for every possible value of $x\text{.}$ Thus, we can simplify the most recent expression above, and find that

$$
\lim_{x \to -2} f(x) = \lim_{x \to -2} 2-x\text{.}
$$

This limit is now easy to determine, and its value clearly is $4\text{.}$ Thus, from several points of view we’ve seen that $\lim_{x \to -2} f(x) = 4\text{.}$

b. Next we turn to the function $g\text{,}$ and construct two tables and a graph.

| $x$ | $g(x)$ |
| --- | --- |
| $2.9$ | $0.88351$ |
| $2.99$ | $0.86777$ |
| $2.999$ | $0.86620$ |
| $2.9999$ | $0.86604$ |
| $3.1$ | $0.84864$ |
| $3.01$ | $0.86428$ |
| $3.001$ | $0.86585$ |
| $3.0001$ | $0.86601$ |

Table 1.2.8. Values of $g$ near $x=3\text{.}$

| $x$ | $g(x)$ |
| --- | --- |
| $-0.1$ | $0$ |
| $-0.01$ | $0$ |
| $-0.001$ | $0$ |
| $-0.0001$ | $0$ |
| $0.1$ | $0$ |
| $0.01$ | $0$ |
| $0.001$ | $0$ |
| $0.0001$ | $0$ |

Table 1.2.9. Values of $g$ near $x=0\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ex1g.svg)

_Image description:_ The graph of $g(x) = \sin(\frac{\pi}{x})$ is shown on $[-4,4]\text{.}$ The graph oscillates like the standard sine function, but does so in a way that it oscillates more and more frequently as we approach $x = 0\text{,}$ and oscillates very little once $|x| \gt 2\text{.}$

The graph looks a bit like we took a large portion of the standard sine curve, say from $x=-200\pi$ to $x=200\pi\text{,}$ and compressed both ends of the graph toward $x=0\text{,}$ as one might do with a Slinky. The closer $x$ is to $0\text{,}$ the faster the graph oscillates between $y=-1$ and $y=1\text{.}$

Figure 1.2.10. Plot of $g(x)$ on $[-4,4]\text{.}$

First, as $x \to 3\text{,}$ it appears from the table values that the function is approaching a number between $0.86601$ and $0.86604\text{.}$ From the graph it appears that $g(x) \to g(3)$ as $x \to 3\text{.}$ The exact value of $g(3) = \sin(\frac{\pi}{3})$ is $\frac{\sqrt{3}}{2}\text{,}$ which is approximately 0.8660254038. This is convincing evidence that

$$
\lim_{x \to 3} g(x) = \frac{\sqrt{3}}{2}\text{.}
$$

As $x \to 0\text{,}$ we observe that $\frac{\pi}{x}$ does not behave in an elementary way. When $x$ is positive and approaching zero, we are dividing by smaller and smaller positive values, and $\frac{\pi}{x}$ increases without bound. When $x$ is negative and approaching zero, $\frac{\pi}{x}$ decreases without bound. In this sense, as we get close to $x = 0\text{,}$ the inputs to the sine function are growing rapidly, and this leads to increasingly rapid oscillations in the graph of $g$ betweem $1$ and $-1\text{.}$ If we plot the function $g(x) = \sin\left(\frac{\pi}{x}\right)$ with a graphing utility and then zoom in on $x = 0\text{,}$ we see that the function never settles down to a single value near the origin, which suggests that $g$ does not have a limit at $x = 0\text{.}$

How do we reconcile the graph with the righthand table above, which seems to suggest that the limit of $g$ as $x$ approaches $0$ may in fact be $0\text{?}$ The data misleads us because of the special nature of the sequence of input values $\{0.1, 0.01, 0.001, \ldots\}\text{.}$ When we evaluate $g(10^{-k})\text{,}$ we get $g(10^{-k}) = \sin\left(\frac{\pi}{10^{-k}}\right) = \sin(10^k \pi) = 0$ for each positive integer value of $k\text{.}$ But if we take a different sequence of values approaching zero, say $\{0.3, 0.03, 0.003, \ldots\}\text{,}$ then we find that

$$
g(3 \cdot 10^{-k}) = \sin\left(\frac{\pi}{3 \cdot 10^{-k}}\right) = \sin\left(\frac{10^k \pi}{3}\right) = -\frac{\sqrt{3}}{2} \approx -0.866025\text{.}
$$

That sequence of function values suggests that the value of the limit is $-\frac{\sqrt{3}}{2}\text{.}$ Clearly the function cannot have two different values for the limit, so $g$ has no limit as $x \to 0\text{.}$

_Polymathers correction: the original reads "$\sin\left(\frac{10^k \pi}{3}\right) = \frac{\sqrt{3}}{2} \approx 0.866025$" and "the value of the limit is $\frac{\sqrt{3}}{2}$"._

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

-   (a) What is the domain of $f\text{?}$
    
-   (b) Use a sequence of values of $x$ near $a = 2$ to estimate the value of $\lim_{x \to 2} f(x)\text{,}$ if you think the limit exists. If you think the limit doesn’t exist, explain why.
    
-   (c) Use algebra to simplify the expression $\frac{16-x^4}{x^2-4}$ and hence work to evaluate $\lim_{x \to 2} f(x)$ exactly, if it exists, or to explain how your work shows the limit fails to exist. Discuss how your findings compare to your results in (b).
    
-   (d) True or false: $f(2) = -8\text{.}$ Why?
    
-   (e) True or false: $\frac{16-x^4}{x^2-4} = -4-x^2\text{.}$ Why? How is this equality connected to your work above with the function $f\text{?}$
    
-   (f) Based on all of your work above, construct an accurate, labeled graph of $y = f(x)$ on the interval $[1,3]\text{,}$ and write a sentence that explains what you now know about $\lim_{x \to 2} \frac{16-x^4}{x^2-4}\text{.}$
    

### 9.

Let $g(x) = -\frac{|x+3|}{x+3}\text{.}$

-   (a) What is the domain of $g\text{?}$
    
-   (b) Use a sequence of values near $a = -3$ to estimate the value of $\lim_{x \to -3} g(x)\text{,}$ if you think the limit exists. If you think the limit doesn’t exist, explain why.
    
-   (c) Use algebra to simplify the expression $\frac{|x+3|}{x+3}$ and hence work to evaluate $\lim_{x \to -3} g(x)$ exactly, if it exists, or to explain how your work shows the limit fails to exist. Discuss how your findings compare to your results in (b). (Hint: $|a| = a$ whenever $a \ge 0\text{,}$ but $|a| = -a$ whenever $a \lt 0\text{.}$)
    
-   (d) True or false: $g(-3) = -1\text{.}$ Why?
    
-   (e) True or false: $-\frac{|x+3|}{x+3} = -1\text{.}$ Why? How is this equality connected to your work above with the function $g\text{?}$
    
-   (f) Based on all of your work above, construct an accurate, labeled graph of $y = g(x)$ on the interval $[-4,-2]\text{,}$ and write a sentence that explains what you now know about $\lim_{x \to -3} g(x)\text{.}$
    

### 10.

For each of the following prompts, sketch a graph on the provided axes of a function that has the stated properties.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_2_Ez3.svg)

_Image description:_ Two identical sets of blank coordinate axes. On each, $x$ ranges horizontally from $-3.5$ to $3.5\text{,}$ and $y$ ranges vertically from $-3.5$ to $3.5\text{.}$ The grid boxes are each $0.5 \times 0.5\text{.}$

Figure 1.2.11. Axes for plotting $y = f(x)$ in (a) and $y = g(x)$ in (b).

-   (a) $y = f(x)$ such that
    
    -   $f(-2) = 2$ and $\lim_{x \to -2} f(x) = 1$
        
    -   $f(-1) = 3$ and $\lim_{x \to -1} f(x) = 3$
        
    -   $f(1)$ is not defined and $\lim_{x \to 1} f(x) = 0$
        
    -   $f(2) = 1$ and $\lim_{x \to 2} f(x)$ does not exist.
        
    
-   (b) $y = g(x)$ such that
    
    -   $g(-2) = 3\text{,}$ $g(-1) = -1\text{,}$ $g(1) = -2\text{,}$ and $g(2) = 3$
        
    -   At $x = -2, -1, 1$ and $2\text{,}$ $g$ has a limit, and its limit equals the value of the function at that point.
        
    -   $g(0)$ is not defined and $\lim_{x \to 0} g(x)$ does not exist.
        
    

### 11.

A bungee jumper dives from a tower at time $t=0\text{.}$ Her height $s$ in feet at time $t$ in seconds is given by $s(t) = 100\cos(0.75t) \cdot e^{-0.2t}+100\text{.}$

-   (a) Write an expression for the average velocity of the bungee jumper on the interval $[1,1+h]\text{.}$
    
-   (b) Use computing technology to estimate the value of the limit as $h \to 0$ of the quantity you found in (a).
    
-   (c) What is the meaning of the value of the limit in (b)? What are its units?

## The idea of a limit {#short-limit}
<!-- locator: §1.2.2 -->
<!-- concept: limit -->
<!-- short -->

You walk down a hall towards a door. Anyone watching can say which door you are heading for, even if it is locked and you never go through it.

A **limit** asks the same about a function: as $x$ gets close to $a$, what does $f(x)$ get close to? It does not matter what happens *at* $a$. The function may have a hole there, or a different value.

**Example.** Take $f(x) = \frac{x^2 - 4}{x - 2}$ near $x = 2$. At 2 itself it is $\frac{0}{0}$, which means nothing. That is the locked door. So look nearby:

| $x$ | 1.9 | 1.99 | 2.01 | 2.1 |
| --- | --- | --- | --- | --- |
| $f(x)$ | 3.9 | 3.99 | 4.01 | 4.1 |

From both sides the values head for 4, so $\lim_{x \to 2} f(x) = 4$.

Algebra agrees. The top is $(x - 2)(x + 2)$, so for $x \neq 2$ the fraction simplifies to $x + 2$, and that heads for 4.
