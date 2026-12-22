---
slug: interpreting-estimating-and-using-the-derivative
title: Interpreting, estimating, and using the derivative
objectives:
  - State the units of a derivative and interpret a derivative value in context
  - Use f'(a) to predict the change in f when the input increases by one unit
  - Estimate a derivative from data with a central difference
concepts: [derivative-units, central-difference]
exercises:
  - key: check-derivative-units
    concept: derivative-units
    kind: check
    dimension: comprehension
    prompt: >-
      $V(m)$ is the value of a car in dollars after it has been driven $m$ miles. Explain the statement
      $V'(10250) = -0.89$ in two sentences: first what it says about the instantaneous rate of change, with units,
      then how much the car's value should change if it is driven one more mile. (Activity 1.5.2)
    rubric:
      - criterion: Rate with units
        weight: 0.5
        description: Says that at 10,250 miles the value is changing at -0.89 dollars per mile.
      - criterion: One more mile
        weight: 0.5
        description: Says one more mile should lower the value by about 0.89 dollars (89 cents).
    reference_answer: >-
      When the car has been driven 10,250 miles, its value is changing at an instantaneous rate of $-0.89$ dollars
      per mile, so it is losing value. If it is driven one more mile, from 10,250 to 10,251 miles, we expect its
      value to decrease by about 0.89 dollars, that is about 89 cents.
    difficulty: 2
  - key: check-central-difference
    concept: central-difference
    kind: check
    dimension: application
    prompt: >-
      A potato's temperature $F$, in degrees Fahrenheit, after $t$ minutes in an oven is $F(0) = 65$,
      $F(10) = 94.7$, $F(20) = 141.7$, $F(30) = 167.6$, $F(40) = 182.4$, $F(50) = 197.9$ and $F(60) = 209.3$.
      Use a central difference to estimate $F'(20)$, with units. (Activity 1.5.3)
    rubric:
      - criterion: Points used
        weight: 0.3
        description: Uses F(30) and F(10), the values on both sides of t = 20.
      - criterion: Value
        weight: 0.4
        description: Computes 72.9 / 20 = 3.645.
      - criterion: Units
        weight: 0.3
        description: Gives the units as degrees Fahrenheit per minute.
    reference_answer: >-
      $F'(20) \approx \frac{F(30) - F(10)}{30 - 10} = \frac{167.6 - 94.7}{20} = \frac{72.9}{20} = 3.645$ degrees
      Fahrenheit per minute. At $t = 20$ the potato is warming at about 3.645 °F per minute.
    difficulty: 2
  - key: end-potato-prediction
    concept: derivative-units
    kind: end_check
    dimension: application
    prompt: >-
      For the same potato, suppose $F(46) = 192.5$ and $F'(46) = 1.39$. What are the units of each value?
      Estimate the potato's temperature at $t = 47$ and at $t = 48$, and explain your reasoning. (Activity 1.5.3)
    rubric:
      - criterion: Units
        weight: 0.3
        description: F(46) is in degrees Fahrenheit and F'(46) in degrees Fahrenheit per minute.
      - criterion: Estimates
        weight: 0.4
        description: Gets about 193.89 °F at t = 47 and about 195.28 °F at t = 48.
      - criterion: Reasoning
        weight: 0.3
        description: Explains that F'(46) predicts the change for each extra minute, and that these are approximations.
    reference_answer: >-
      $F(46) = 192.5$ is in degrees Fahrenheit: the potato is at 192.5 °F after 46 minutes. $F'(46) = 1.39$ is in
      degrees Fahrenheit per minute: at that moment the temperature is rising 1.39 °F per minute. Each extra
      minute adds about 1.39 °F, so $F(47) \approx 192.5 + 1.39 = 193.89$ °F and
      $F(48) \approx 192.5 + 2(1.39) = 195.28$ °F. These estimates assume the rate stays about the same; since the
      potato's warming is slowing down, the true values are probably a little lower.
    difficulty: 3
  - key: end-fuel-consumption
    concept: central-difference
    kind: end_check
    dimension: application
    prompt: >-
      A car's fuel consumption $C = f(s)$, in liters per kilometer, depends on its speed $s$ in kilometers per
      hour. Given $f(80) = 0.015$, $f(90) = 0.02$ and $f(100) = 0.027$, estimate $f'(90)$ as accurately as you
      can, with units, and write a sentence explaining what it means. (Activity 1.5.4)
    rubric:
      - criterion: Method
        weight: 0.3
        description: Uses a central difference with f(100) and f(80).
      - criterion: Value
        weight: 0.3
        description: Gets 0.012 / 20 = 0.0006.
      - criterion: Units
        weight: 0.2
        description: Gives liters per kilometer per kilometer per hour, without simplifying.
      - criterion: Meaning
        weight: 0.2
        description: Says each extra 1 km/h near 90 km/h raises consumption by about 0.0006 liters per kilometer.
    reference_answer: >-
      A central difference gives $f'(90) \approx \frac{f(100) - f(80)}{100 - 80} = \frac{0.027 - 0.015}{20} = 0.0006$
      liters per kilometer per kilometer per hour. At 90 km/h, each additional 1 km/h of speed increases the
      car's fuel consumption by about 0.0006 liters per kilometer.
    difficulty: 3
  # Lesson recall bank: rule-graded, drafted by AI on 2026-12-22, pending owner review (docs/content-decisions.md)
  - key: recall-units
    concept: derivative-units
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: '$V(t)$ is the volume of water in a pool in litres, with $t$ in minutes. What are the units of $V''(t)$?'
    format: choice
    options:
      - text: 'Litres per minute'
        correct: true
      - text: 'Minutes per litre'
        note: 'Output units come first: litres per minute.'
      - text: 'Litres'
        note: 'Those are the units of V. A rate also needs the time.'
      - text: 'Litres times minutes'
        note: 'The derivative comes from dividing, not multiplying.'
    reference_answer: 'The derivative is a limit of change in output divided by change in input, so its units are output units per input unit.'
  - key: recall-derivative-meaning
    concept: derivative-units
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 2
    prompt: '$C(q)$ is the cost in dollars of making $q$ chairs, and $C''(100) = 12$. Which reading is best?'
    format: choice
    options:
      - text: 'After 100 chairs, one more chair costs about 12 dollars'
        correct: true
      - text: 'Making 100 chairs costs 12 dollars'
        note: 'That would be C(100) = 12.'
      - text: 'The first 100 chairs cost 12 dollars each on average'
        note: 'The derivative describes the change at 100, not the average so far.'
      - text: 'Every chair after the first 100 costs exactly 12 dollars'
        note: 'The rate can change as q grows. It holds near 100.'
    reference_answer: '$C''(100)$ estimates how much the cost changes when $q$ goes up by one from 100.'
  - key: apply-units-cooling
    concept: derivative-units
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: 'Tea is at 80 degrees after 5 minutes, and its temperature is changing at $-3$ degrees per minute. Estimate its temperature after 7 minutes.'
    format: numeric
    answer: 74
    tolerance: 0.001
    unit: degrees
    reference_answer: 'Two more minutes at about $-3$ degrees per minute is a change of $-6$, so about $80 - 6 = 74$ degrees.'
  - key: apply-units-half-step
    concept: derivative-units
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: '$f(10) = 50$ and $f''(10) = 4$. Estimate $f(10.5)$.'
    format: numeric
    answer: 52
    tolerance: 0.001
    reference_answer: 'The input rises by 0.5, so the output changes by about $4 \cdot 0.5 = 2$, giving 52.'
  - key: recall-central-formula
    concept: central-difference
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 1
    prompt: 'Which expression is the central difference estimate of $f''(a)$?'
    format: choice
    options:
      - text: '$\frac{f(a + h) - f(a - h)}{2h}$'
        correct: true
      - text: '$\frac{f(a + h) - f(a - h)}{h}$'
        note: 'The two inputs are 2h apart, so divide by 2h.'
      - text: '$\frac{f(a + h) - f(a)}{h}$'
        note: 'That is the forward difference. It uses only one side.'
      - text: '$\frac{f(a + h) + f(a - h)}{2}$'
        note: 'That averages two heights, not a rate.'
    reference_answer: 'It is the slope of the secant line through the points a distance $h$ either side of $a$.'
  - key: recall-central-average
    concept: central-difference
    kind: end_check
    stage: recall
    dimension: recall
    difficulty: 2
    prompt: 'The central difference at $a$ is the average of which two numbers?'
    format: choice
    options:
      - text: 'The forward difference and the backward difference at $a$'
        correct: true
      - text: 'The heights $f(a - h)$ and $f(a + h)$'
        note: 'Averaging heights gives a height, not a slope.'
      - text: 'The derivatives $f''(a - h)$ and $f''(a + h)$'
        note: 'We don''t know those. The estimate uses only values of f.'
      - text: 'The largest and smallest slopes near $a$'
        note: 'It uses two particular secant slopes, one on each side.'
    reference_answer: 'Averaging the slope just before $a$ and the slope just after $a$ gives $\frac{f(a + h) - f(a - h)}{2h}$.'
  - key: apply-central-table
    concept: central-difference
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 2
    prompt: '$f(1) = 3.2$, $f(2) = 4.0$ and $f(3) = 6.2$. Estimate $f''(2)$ with a central difference.'
    format: numeric
    answer: 1.5
    tolerance: 0.001
    reference_answer: '$\frac{6.2 - 3.2}{3 - 1} = \frac{3.0}{2} = 1.5$.'
  - key: apply-central-wide
    concept: central-difference
    kind: end_check
    stage: apply
    dimension: application
    difficulty: 3
    prompt: 'A population is 10 thousand in year 0 and 18 thousand in year 4. Estimate its rate of change in year 2 with a central difference.'
    format: numeric
    answer: 2
    tolerance: 0.001
    unit: thousand per year
    reference_answer: 'With $h = 2$: $\frac{18 - 10}{2 \cdot 2} = 2$ thousand per year.'
  - key: connect-tide
    concept: central-difference
    kind: end_check
    stage: connect
    dimension: synthesis
    difficulty: 3
    prompt: 'The water in a harbour is 1.0 metres deep at 2 pm, 1.6 metres at 3 pm and 2.4 metres at 4 pm. Which is the best estimate and meaning of the derivative at 3 pm?'
    format: choice
    options:
      - text: '0.7: the water is rising by about 0.7 metres per hour'
        correct: true
      - text: '0.7: the water is about 0.7 metres deep'
        note: 'The number is right, but a derivative is a rate, not a depth.'
      - text: '1.4: the water is rising by about 1.4 metres per hour'
        note: '1.4 is the change over two hours. Divide by 2.'
      - text: '0.8: the water is about 0.8 metres deeper than at 2 pm'
        note: '0.8 is the change from 3 to 4 pm, and it uses only one side.'
    reference_answer: 'The central difference is $\frac{2.4 - 1.0}{2} = 0.7$, in metres per hour.'
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.5 -->

-   In contexts other than the position of a moving object, what does the derivative of a function measure?
    
-   What are the units on the derivative function $f'\text{,}$ and how are they related to the units of the original function $f\text{?}$
    
-   What is a central difference, and how can one be used to estimate the value of the derivative at a point from given function data?
    
-   Given the value of the derivative of a function at a point, what can we infer about how the value of the function changes nearby?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.5.1 -->

A powerful feature of mathematics is that it can be studied both as an abstract discipline and as an applied one. For instance, calculus can be developed almost entirely as an abstract collection of ideas that focus on properties of functions. At the same time, if we consider functions that represent meaningful processes, calculus can describe our experience of physical reality. We have already learned that for the position function $y = s(t)$ of a ball being tossed straight up in the air, the derivative of the position function, $v(t) = s'(t)\text{,}$ gives the ball’s velocity at time $t\text{.}$

In this section, we investigate several functions with contextual physical meaning and consider how the units on the independent variable, dependent variable, and the derivative function add to our understanding.

#### Preview Activity 1.5.1.

Suppose that you are driving a car on the highway using cruise control so that you drive at a constant speed. The time, $T$ (measured in hours), it takes to drive 50 miles depends on the constant rate, $s$ (measured in miles per hour), at which you are driving. Since

$$
\mbox{distance} = \mbox{rate} \cdot \mbox{travel time}\text{,}
$$

it follows that

$$
\mbox{travel time} = \frac{\mbox{distance}}{\mbox{rate}}\text{,}
$$

and thus we know that $T(s) = \frac{50}{s}\text{.}$

For instance, observe that $T(75) = \frac{50}{75} = \frac{2}{3}\text{,}$ so it takes $\frac{2}{3}$ of an hour to drive $50$ miles at $75$ miles per hour, and the point $(75, \frac{2}{3})$ lies on the graph of $T(s)\text{.}$

##### (a)

Plot the graph of $T(s) = \frac{50}{s}$ on the axes provided in Figure 1.5.1. Include the point $(75, \frac{2}{3})\text{,}$ and plot and label 2 additional points of your choice. Write a sentence to explain why the shape of the graph makes sense.

![described in detail following the image](https://activecalculus.org/single2e/generated/prefigure/PA-1-5.svg)

_Image description:_ Axes for plotting $T(s)\text{.}$ The horizontal axis ranges from $s = 0$ to $s = 80\text{,}$ and the vertical axis ranges from $T = 0$ to $T = 8\text{.}$

Figure 1.5.1. Axes for plotting $T(s)\text{.}$

##### (b)

What is the value of $T(60)\text{?}$ Include units on your answer. Write a sentence to explain the meaning of this value in context.

##### (c)

Recall the average rate of change of a function $f$ on an interval $[a,b]\text{,}$ given by $AV_{[a,b]} = \frac{f(b)-f(a)}{b-a}\text{.}$ Determine the average rate of change of $T$ on the interval $[60,65]\text{,}$ $AV_{[60, 65]}\text{.}$ Include units on your answer.

##### (d)

Is the sign of $AV_{[60, 65]}$ positive or negative? Why does this sign make sense in light of the graph of $T(s)\text{?}$ Explain your thinking.

##### (e)

Write a sentence in everyday language that explains the meaning of the value of $AV_{[60, 65]}\text{.}$ Include units in your sentence.

## Units of the derivative function {#units-of-the-derivative-function}
<!-- locator: Ch 1 §1.5.2 -->

We know that the derivative of the function $f$ at a fixed value $x$ is given by

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h)-f(x)}{h}\text{,}
$$

and that this value has several different interpretations. For instance, if we set $x = a\text{,}$ $f'(a)$ is the slope of the tangent line to the graph of $y = f(x)$ at the point $(a,f(a))\text{.}$

We sometimes write $\frac{df}{dx}$ or $\frac{dy}{dx}$ instead of $f'(x)\text{,}$ and these alternate notations emphasize the meaning of the derivative as _the instantaneous rate of change of $f$ with respect to $x$_. To understand the units on the derivative function, we use the fact that the instantaneous rate of change is the limit of the average rate of change. Recall that the average rate of change of $f$ on the interval $[a,a+h]$ is

$$
AV_{[a,a+h]} = \frac{f(a+h)-f(a)}{(a+h) - a}\text{,}
$$

which is the quotient

$$
\frac{\mbox{change in } f}{\mbox{change in } x}\text{.}
$$

It follows that the units on the average rate of change are:

> units of $f$ per unit of $x\text{.}$

Note that since $(a+h) - a = h\text{,}$ we usually write

$$
AV_{[a,a+h]} = \frac{f(a+h)-f(a)}{h}\text{.}
$$

Thus, when we take the limit of the average rate of change as $h$ goes to zero, the derivative

$$
f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}
$$

has the same units: units of $f$ per unit of $x\text{.}$ Said slightly differently, the units on the derivative function are “units of output per unit of input” for the variables and context of the original function, $f\text{.}$

### Example 1.5.2. Population growth.

Suppose that the function $y = P(t)$ measures the population of a city (in thousands) at the start of year $t$ (where $t = 0$ corresponds to the year 2020). What does

$$
P'(2) = 21.37
$$

mean in context?

**Solution.**

The value $P'(2) = 21.37$ tells us that the instantaneous rate of change of the city’s population with respect to time at the start of 2022 is $21.37$ thousand people per year, since $P$ is measured in thousands of people and $t$ is measured in years. In addition, because the derivative value tells us how fast the population is changing, we can also infer about how much the population will change: we expect that in the year from 2022 to 2023, about $21,370$ people will be added to the city’s population.

### Example 1.5.3. Time as a function of speed.

Consider the function $T(s) = \frac{50}{s}$ from Preview Activity 1.5.1, whose output tells us the amount of time (in hours) it takes to drive 50 miles at $s$ miles per hour. What is the meaning of

$$
T'(60) = -0.0139\text{?}
$$

**Solution.**

The value $T'(60) = -0.0139$ means that the instantaneous rate of change of travel time, $T\text{,}$ when $s = 60$ is $-0.0139$ hours per (mile per hour). This also tells us about how much the function value will change if we change the speed at which we drive: if we are driving at a speed of $60$ miles per hour and we increase our speed by one mile per hour, we expect the time it takes us to drive 50 miles to drop by about $0.0139$ hours. Similarly, if we increase our speed by two miles per hour, we’d expect the time it takes us to drive 50 miles to drop by about $2 \cdot 0.0139 = 0.0278$ hours.

### Note 1.5.4.

It is usually best _not_ to simplify complicated units on a rate of change, but rather to leave their form as “(units of output) per (unit of input)”.

The units on $T'(60)$ in Example 1.5.3 are “hours per (mile per hour)”, since the number of hours it takes to drive 50 miles depends on the speed (in miles per hour) at which we travel. If we tried to simplify those units, we lose the meaning inherent to the context of the value of $T'(60)\text{.}$

#### Activity 1.5.2.

In each of the following contexts, explain the meaning of the given derivative values in two ways that are similar to the sentence structures and discussions of units in the two examples preceding this activity in the text.

First, write a sentence that explicitly describes what we know about the instantaneous rate of change of the given function at a particular instant, with units. Then, write a second sentence that explains the amount of change we expect in the function value if the input variable changes by one unit at the known instant.

Remember not to try to simplify the units on the derivative value, but rather keep the units in the form “units of output per unit of input”.

##### (a)

Suppose that $V(m)$ measures the value of a car (in dollars) after the car has been driven $m$ miles. Explain the meaning of the statement

$$
V'(10250) = -0.89
$$

by writing two sentences that address the instantaneous rate of change and the predicted change in the function, respectively.

Explicitly, your first sentence might have structure like

> $V'(10250) = -0.89$ means that the instantaneous rate of change of \_\_\_\_\_ when the car has been driven \_\_\_\_\_ miles is $-0.89$\_\_\_\_\_,

where the final blank should be completed using the units on the derivative. Your second sentence might have form

> When the car has been driven \_\_\_\_\_ miles, if the car is driven one more mile, we expect that the value of the car will \_\_\_\_\_ by about $0.89$\_\_\_\_\_.

##### (b)

Suppose that $W(h)$ measures the amount of water (in liters) in a tank that is filled with water that is $h$ meters deep. Explain the meaning of the statement

$$
W'(0.75) = 3.43
$$

by writing two sentences in the structure described above.

##### (c)

Suppose that $S(t)$ measures the temperature of a can of soda (in degrees Celsius) in a refrigerator at time $t$ in minutes. Explain the meaning of the statement

$$
S'(20) = -0.527
$$

by writing two sentences in the structure described above.

##### (d)

Suppose that $C(s)$ measures the rate at which a person burns calories (in calories per hour) when riding a bike at a speed of $s$ kilometers per hour. Explain the meaning of the statement

$$
C'(19) = 52.1
$$

by writing two sentences in the structure described above.

## Toward more accurate derivative estimates {#toward-more-accurate-derivative-estimates}
<!-- locator: Ch 1 §1.5.3 -->

Recall that to estimate the value of $f'(a)$ at a given value of $x = a\text{,}$ we can compute a _difference quotient_ $\frac{f(a+h)-f(a)}{h}$ with a relatively small value of $h\text{.}$ We usually use both positive and negative values of $h$ in order to account for the behavior of the function on both sides of the point of interest. In the setting where we have limited data, we introduce the notion of a _central difference_ for estimating the value of $f'(a)\text{.}$

### Example 1.5.5.

Suppose that $y = f(x)$ is a function for which three values are known: $f(1) = 2.5\text{,}$ $f(2) = 3.25\text{,}$ and $f(3) = 3.625\text{.}$ Estimate $f'(2)\text{.}$

**Solution.**

We know that $f'(2) = \lim_{h \to 0} \frac{f(2+h) - f(2)}{h}\text{.}$ But since we don’t have a graph or a formula for the function, we can neither sketch a tangent line nor evaluate the limit algebraically, nor can we use smaller and smaller values of $h$ to estimate the limit.

Instead, we have just two choices: using $h = -1$ or $h = 1\text{,}$ depending on which point we pair with $(2,3.25)\text{.}$

So, one estimate is

$$
f'(2) \approx \frac{f(1)-f(2)}{1-2} = \frac{2.5-3.25}{-1} = 0.75\text{.}
$$

The other is

$$
f'(2) \approx \frac{f(3)-f(2)}{3-2} = \frac{3.625-3.25}{1} = 0.375\text{.}
$$

Because the first approximation looks backward from the point $(2,3.25)$ and the second approximation looks forward, it makes sense to average these two estimates in order to account for behavior on both sides of $x=2\text{.}$ Doing so, we find that

$$
f'(2) \approx \frac{0.75 + 0.375}{2} = 0.5625\text{.}
$$

When we have two function values for $f$ at equally spaced locations on opposite sides of $x=a\text{,}$ the approach of averaging the two estimates — as we did in Example 1.5.5 — results in the best possible estimate we can find for $f'(a)$ using the two known function values.

To see why, let’s think about how we look both “backward” and “forward” from $x=a\text{,}$ like we did for the specific data in Example 1.5.5. Using a _backward difference_, $BD\text{,}$ one estimate for $f'(a)$ is

$$
BD = \frac{f(a)-f(a-h)}{a - (a-h)} = \frac{f(a)-f(a-h)}{h}\text{.}
$$

When we instead use a _forward difference_, $FD\text{,}$ we now get the estimate

$$
FD = \frac{f(a+h)-f(a)}{(a+h) - a} = \frac{f(a+h)-f(a)}{h}\text{.}
$$

Because these two estimates take into account the function’s behavior on both sides of $x=a\text{,}$ it makes sense to average them to include the most possible information for an even better estimate for the value of $f'(a)\text{.}$ Doing so, we find that

$$
\begin{aligned} \frac{BD + FD}{2} &= \frac{1}{2}(BD + FD) \\
&= \frac{1}{2} \left(\frac{f(a)-f(a-h)}{h} + \frac{f(a+h)-f(a)}{h} \right) \\
&= \frac{1}{2} \left(\frac{f(a)-f(a-h) + f(a+h)-f(a)}{h} \right) \\
&= \frac{f(a+h)-f(a-h)}{2h} \end{aligned}
$$

We naturally call the resulting estimate a _central difference_.

### Definition 1.5.6.

For a given value of $h\text{,}$ the central difference approximation of $f'(a)$ is given by

$$
f'(a) \approx \frac{f(a+h) - f(a-h)}{2h}\text{.}
$$

Observe that the central difference is also the average rate of change of $f$ on $[a-h,a+h]\text{,}$

$$
AV_{[a-h,a+h]} = \frac{f(a+h) - f(a-h)}{2h}\text{,}
$$

and thus we can even interpret the central difference as a slope of a certain secant line.

![described in detail following the image](https://activecalculus.org/single2e/generated/prefigure/Fig-1-5a-CD.svg)

_Image description:_ Plot of a function $f$ for which $f(1) = 2.5\text{,}$ $f(2) = 3.25\text{,}$ and $f(3) = 3.625\text{.}$ The function $f$ has a similar shape to a function such as $-e^{-x}\text{,}$ but shifted appropriately to pass through the noted points. In addition, the secant line between the first and third points, $(1,2.5)$ and $(3,3.625)\text{,}$ is shown, along with the tangent line to the curve at the point $(2,3.25)$

Figure 1.5.7. Plot of a function $f$ that satisfies the data in Example 1.5.5.

In Figure 1.5.7, we see a function that passes through the three data points given in Example 1.5.5: $(1,2.5)\text{,}$ $(2,3.25)\text{,}$ and $(3,3.625)\text{.}$ The top line in the figure is the tangent line to the curve at $(2,f(2))\text{;}$ for the function shown, the slope of that tangent line turns out to be $f'(2) = 0.5199\text{.}$ We found in Example 1.5.5 that the central difference approximation is $0.5625\text{,}$ which is the slope of the secant line through the points $(1,f(1))$ and $(3,f(3))$ in Figure 1.5.7. _Polymathers correction: the original reads "$(3,3.265)$"._

In general, the central difference

$$
AV_{[a-h,a+h]} = \frac{f(a+h) - f(a-h)}{2h}
$$

is the slope of the secant line between the points $(a-h,f(a-h))$ and $(a+h,f(a+h))\text{.}$

#### Activity 1.5.3.

A potato is placed in an oven whose temperature is 350 degrees Fahrenheit, and the potato’s temperature $F$ (in degrees Fahrenheit) is recorded in the following table. Time $t$ is measured in minutes. (Footnote: Thanks to Nick Owad of Hood College for conducting experiments with actual potatoes in his oven in order to generate the data for this activity.)

Table 1.5.8. Potato temperature data in degrees Fahrenheit.

| $t$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ | $60$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $F(t)$ | $65$ | $94.7$ | $141.7$ | $167.6$ | $182.4$ | $197.9$ | $209.3$ |

##### (a)

Use a central difference to estimate the instantaneous rate of change of the potato’s temperature at $t= 20\text{.}$ Include units on your answer.

##### (b)

Use a central difference to estimate the instantaneous rate of change of the potato’s temperature at $t= 40\text{.}$ Include units on your answer.

##### (c)

Without doing any calculation, which do you expect to be greater: $F'(50)$ or $F'(60)\text{?}$ Why?

##### (d)

Suppose we know that $F(46) = 192.5$ and $F'(46) = 1.39\text{.}$ What are the respective units on these two quantities? What do you expect the temperature of the potato to be when $t = 47\text{?}$ when $t = 48\text{?}$ Why?

##### (e)

Write a couple of careful sentences that describe the behavior of the temperature of the potato on the time interval $[10,40]\text{,}$ as well as the behavior of the instantaneous rate of change of the potato’s temperature on the same time interval.

In [Section 1.4](https://activecalculus.org/single2e/sec-1-4-derivative-fxn.html), we learned how use to the graph of a given function $f$ to plot the graph of its derivative, $f'\text{.}$ It is important to remember that when we do so, the scale (often) and the units (always) on the vertical axis have to change to represent $f'\text{.}$ For example, suppose that $P(t) = 212-148e^{-0.05t}$ tells us the temperature in degrees Fahrenheit of a potato in an oven at time $t$ in minutes. In Figure 1.5.9, we sketch the graph of $P\text{,}$ and in Figure 1.5.10 the graph of $P'\text{.}$ Notice that the vertical scales are different in size and different in units, as the units of $P$ are °F, while those of $P'$ are °F/min.

![described in detail following the image](https://activecalculus.org/single2e/generated/prefigure/Fig-1-5a-P-1.svg)

_Image description:_ This figure is a plot of the temperature function, $P(t) = 212-148e^{-0.05t}\text{,}$ on the interval $0 \lt t \lt 85\text{;}$ the vertical axis has values $0 \lt y \lt 350\text{.}$ The temperature function’s value gets larger as $t$ increases, but does so more and more slowly, and appears to approach $y = 212$ as a horizontal asymptote.

Figure 1.5.9. Plot of the temperature function, $P(t) = 212-148e^{-0.05t}\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/generated/prefigure/PA-1-5-PPrime-1.svg)

_Image description:_ This figure shows a graph of the temperature function’s derivative, $P'(t)\text{,}$ on the interval $0 \lt t \lt 85\text{;}$ the vertical axis has values $0 \lt y \lt 10\text{,}$ here with units “degrees $F$ per minute”. The derivative function’s value gets smaller as $t$ increases, and approaches $y = 0$ as a horizontal asymptote.

Figure 1.5.10. Plot of the temperature function’s derivative, $P'(t)\text{.}$

#### Activity 1.5.4.

Researchers at a major car company have found a function that relates gasoline consumption to speed for a particular model of car. In particular, they have determined that the consumption $C\text{,}$ in _liters per kilometer_, at a given speed $s\text{,}$ is given by a function $C = f(s)\text{,}$ where $s$ is the car’s speed in _kilometers per hour_.

##### (a)

Data provided by the car company tells us that $f(80) = 0.015\text{,}$ $f(90) = 0.02\text{,}$ and $f(100) = 0.027\text{.}$ Use this information to estimate the instantaneous rate of change of fuel consumption with respect to speed at $s = 90\text{.}$ Be as accurate as possible, use proper notation, and include units on your answer.

##### (b)

By writing a complete sentence, interpret the meaning (in the context of fuel consumption) of “$f(80) = 0.015\text{.}$”

##### (c)

Write at least one complete sentence that interprets the meaning of the value of $f'(90)$ that you estimated in (a).

## Summary {#summary}
<!-- locator: Ch 1 §1.5.4 -->

-   The derivative of a given function $y=f(x)$ measures the instantaneous rate of change of the output variable with respect to the input variable. It also predicts about how much change we can expect when the input variable changes a small amount.
    
-   The units on the derivative function $y = f'(x)$ are units of $f$ per unit of $x\text{.}$ Again, this measures how fast the output of the function $f$ changes when the input variable changes.
    
-   The central difference approximation to the value of the first derivative is given by
    
    $$
    f'(a) \approx \frac{f(a+h) - f(a-h)}{2h}\text{.}
    $$
    
    This quantity measures the slope of the secant line to $y = f(x)$ through the points $(a-h, f(a-h))$ and $(a+h, f(a+h))\text{.}$ The central difference generates a good approximation of the derivative’s value at $x = a\text{.}$
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.5.5 -->

_Interactive exercise omitted; see the original section._

### 6.

A cup of coffee has its temperature $F$ (in degrees Fahrenheit) at time $t$ given by the function $F(t) = 75 + 110 e^{-0.05t}\text{,}$ where time is measured in minutes.

-   (a) Use a central difference with $h = 0.01$ to estimate the value of $F'(10)\text{.}$
    
-   (b) What are the units on the value of $F'(10)$ that you computed in (a)? What is the practical meaning of the value of $F'(10)\text{?}$
    
-   (c) Which do you expect to be greater: $F'(10)$ or $F'(20)\text{?}$ Why?
    
-   (d) Write a sentence that describes the behavior of the function $y = F'(t)$ on the time interval $0 \le t \le 30\text{.}$ How do you think its graph will look? Why?
    

### 7.

The temperature change $T$ (in Fahrenheit degrees), in a patient, that is generated by a dose $q$ (in milliliters), of a drug, is given by the function $T = f(q)\text{.}$

-   (a) What does it mean to say $f(50) = 0.75\text{?}$ Write a complete sentence to explain, using correct units.
    
-   (b) A person’s sensitivity, $s\text{,}$ to the drug is defined by the function $s(q) = f'(q)\text{.}$ What are the units of sensitivity?
    
-   (c) Suppose that $f'(50) = -0.02\text{.}$ Write a complete sentence to explain the meaning of this value. Include in your response the information given in (a).
    

### 8.

The velocity of a ball that has been tossed vertically in the air is given by $v(t) = 16 - 32t\text{,}$ where $v$ is measured in feet per second, and $t$ is measured in seconds. The ball is in the air from $t = 0$ until $t = 2\text{.}$

-   (a) When is the ball’s velocity greatest?
    
-   (b) Determine the value of $v'(1)\text{.}$ Justify your thinking.
    
-   (c) What are the units on the value of $v'(1)\text{?}$ What does this value and the corresponding units tell you about the behavior of the ball at time $t = 1\text{?}$
    
-   (d) What is the physical meaning of the function $v'(t)\text{?}$
    

### 9.

The value, $V\text{,}$ of a particular automobile (in dollars) depends on the number of miles, $m\text{,}$ the car has been driven, according to the function $V = h(m)\text{.}$

-   (a) Suppose that $h(40000) = 15500$ and $h(55000) = 13200\text{.}$ What is the average rate of change of $h$ on the interval $[40000,55000]\text{,}$ and what are the units on this value?
    
-   (b) In addition to the information given in (a), say that $h(70000) = 11100\text{.}$ Determine the best possible estimate of $h'(55000)$ and write one sentence to explain the meaning of your result, including units on your answer.
    
-   (c) Which value do you expect to be greater: $h'(30000)$ or $h'(80000)\text{?}$ Why?
    
-   (d) Write a sentence to describe the long-term behavior of the function $V = h(m)\text{,}$ plus another sentence to describe the long-term behavior of $h'(m)\text{.}$ Provide your discussion in practical terms regarding the value of the car and the rate at which that value is changing.
