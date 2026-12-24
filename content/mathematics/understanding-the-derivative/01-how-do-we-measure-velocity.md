---
slug: how-do-we-measure-velocity
title: How do we measure velocity?
objectives:
- Compute the average velocity of a moving object from its position function, with units
- Interpret average velocity as the slope of a line through two points on the position graph
- Estimate instantaneous velocity from average velocities on shorter and shorter intervals
concepts:
- average-velocity
- instantaneous-velocity
exercises:
- key: recall-av-formula
  concept: average-velocity
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: An object's position at time $t$ is $s(t)$. Which expression is its average velocity on $[a, b]$?
  format: choice
  options:
  - text: $\frac{s(b) - s(a)}{b - a}$
    correct: true
  - text: $\frac{s(a) + s(b)}{2}$
    note: That averages two positions. Velocity needs the change in position.
  - text: $s(b) - s(a)$
    note: That is the change in position. Divide it by the time taken.
  - text: $\frac{b - a}{s(b) - s(a)}$
    note: 'That is upside down: time divided by distance.'
  reference_answer: Average velocity is the change in position divided by the time elapsed.
- key: recall-av-graph
  concept: average-velocity
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 2
  prompt: On the graph of $y = s(t)$, what does the average velocity on $[a, b]$ measure?
  format: choice
  options:
  - text: The slope of the line through $(a, s(a))$ and $(b, s(b))$
    correct: true
  - text: The slope of the curve halfway between $a$ and $b$
    note: It uses only the two endpoints. The slope halfway can be different.
  - text: The height of the graph at $b$
    note: Height is position, not velocity.
  - text: The area under the curve from $a$ to $b$
    note: Average velocity is a rise divided by a run, which is a slope.
  reference_answer: Change in position is the rise and elapsed time is the run, so the quotient is the slope of
    the line joining the two endpoints.
- key: apply-av-cyclist
  concept: average-velocity
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: A cyclist is $s(t) = t^2 + 3t$ metres from home after $t$ seconds. What is the cyclist's average velocity
    on $[2, 5]$?
  format: numeric
  answer: 10
  tolerance: 0.01
  unit: metres per second
  reference_answer: $s(5) = 40$ and $s(2) = 10$, so the average velocity is $\frac{40 - 10}{5 - 2} = 10$ metres
    per second.
- key: apply-av-drone
  concept: average-velocity
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 3
  prompt: A drone is 20 metres up at $t = 1$, 50 metres up at $t = 3$ and 20 metres up at $t = 5$, with $t$ in seconds.
    What is its average velocity on $[1, 5]$?
  format: numeric
  answer: 0
  tolerance: 0.001
  unit: metres per second
  reference_answer: 'Only the endpoints count: $\frac{20 - 20}{5 - 1} = 0$. The drone moved, but its overall change
    in height was zero.'
- key: recall-iv-meaning
  concept: instantaneous-velocity
  kind: end_check
  stage: recall
  dimension: recall
  difficulty: 1
  prompt: As $h$ gets closer to 0, the average velocity of a train on $[3, 3 + h]$ gets closer to 7 metres per second.
    What does this tell you?
  format: choice
  options:
  - text: The train's instantaneous velocity at $t = 3$ is 7 metres per second
    correct: true
  - text: The train travels 7 metres during the third second
    note: That describes a whole second, not the instant.
  - text: The train's average velocity on $[0, 3]$ is 7 metres per second
    note: The shrinking intervals start at 3. They say nothing about the time before.
  - text: The train's position at $t = 3$ is 7 metres
    note: Metres per second measures velocity, not position.
  reference_answer: Instantaneous velocity at $t = 3$ is the value the average velocities approach as the interval
    around 3 shrinks.
- key: apply-iv-simplified
  concept: instantaneous-velocity
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 2
  prompt: The average velocity of a toy car on $[2, 2 + h]$ simplifies to $12 - 5h$ metres per second. What is its
    instantaneous velocity at $t = 2$?
  format: numeric
  answer: 12
  tolerance: 0.001
  unit: metres per second
  reference_answer: As $h$ approaches 0, $5h$ approaches 0, so $12 - 5h$ approaches 12.
- key: apply-iv-square
  concept: instantaneous-velocity
  kind: end_check
  stage: apply
  dimension: application
  difficulty: 3
  prompt: An object's position is $s(t) = t^2$ metres after $t$ seconds. Find its instantaneous velocity at $t =
    4$ by simplifying the average velocity on $[4, 4 + h]$.
  format: numeric
  answer: 8
  tolerance: 0.001
  unit: metres per second
  reference_answer: $\frac{(4 + h)^2 - 16}{h} = \frac{8h + h^2}{h} = 8 + h$, which approaches 8 as $h$ approaches
    0.
- key: connect-constant-velocity
  concept: instantaneous-velocity
  kind: end_check
  stage: connect
  dimension: synthesis
  difficulty: 3
  prompt: An object's position is $s(t) = 5t + 2$ metres. How does its average velocity on $[1, 4]$ compare with
    its instantaneous velocity at $t = 2$?
  format: choice
  options:
  - text: Both are 5 metres per second, because the position graph is a line
    correct: true
  - text: The average velocity is larger, because its interval is longer
    note: A longer interval does not mean a larger velocity. Here every interval gives the same slope.
  - text: The instantaneous velocity is 12 metres per second
    note: 12 is the position at 2 seconds, not the velocity.
  - text: They can't be compared without a table of values
    note: 'The formula is enough: a line has one slope everywhere.'
  reference_answer: Average velocity is the slope between two points and instantaneous velocity is the slope at
    one point. On a line with slope 5, both are 5.
- key: average-velocity-do-1
  concept: average-velocity
  kind: check
  dimension: application
  format: blanks
  prompt: A ball is at $s(1) = 20$ feet and at $s(3) = 8$ feet. Find its average velocity on $[1, 3]$.
  text: 'Change in position: {{$8 - 20 = -12$}} feet. Change in time: {{$3 - 1 = 2$}} seconds. Average velocity:
    {{$-6$}} feet per second.'
  decoys:
  - $6$
  - $20 - 8 = 12$
  - $-12$
  reference_answer: Take the later value minus the earlier one, top and bottom. The negative sign means that the
    ball moved down.
  difficulty: 2
- key: average-velocity-do-2
  concept: average-velocity
  kind: check
  dimension: application
  format: order
  prompt: Put the steps for finding an average velocity on $[a, b]$ in order.
  items:
  - Find the positions $s(a)$ and $s(b)$
  - Subtract to get the change in position, $s(b) - s(a)$
  - Subtract to get the change in time, $b - a$
  - Divide the change in position by the change in time
  reference_answer: It is always change in position over change in time.
  difficulty: 2
- key: average-velocity-solve-3
  concept: average-velocity
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A car is at 10 km at 2 o'clock and at 130 km at 4 o'clock. Find the wrong line and fix it.
  lines:
  - Change in position = 130 − 10 = 120 km
  - Change in time = 4 hours
  - Average velocity = change in position ÷ change in time
  wrong: 1
  fix: Change in time = 2 hours
  decoys:
  - Change in time = 6 hours
  - Change in time = 3 hours
  reference_answer: From 2 to 4 o'clock is 4 − 2 = 2 hours. So the average velocity is 120 ÷ 2 = 60 km/h.
  difficulty: 2
- key: instantaneous-velocity-do-1
  concept: instantaneous-velocity
  kind: check
  dimension: application
  format: order
  prompt: You want the velocity at exactly $t = 1$. Put these estimates in order, from the roughest to the best.
  items:
  - Average velocity on $[1, 2]$
  - Average velocity on $[1, 1.5]$
  - Average velocity on $[1, 1.1]$
  - Average velocity on $[1, 1.001]$
  reference_answer: The shorter the interval, the closer the average comes to the velocity at that moment.
  difficulty: 2
- key: instantaneous-velocity-do-2
  concept: instantaneous-velocity
  kind: check
  dimension: application
  format: blanks
  prompt: Average velocities near $t = 2$ come out as follows.
  text: 'On $[2, 2.1]$: 32.8. On $[2, 2.01]$: 32.08. On $[2, 2.001]$: 32.008. They are heading for {{32}}. This
    number is the {{instantaneous}} velocity at $t = 2$. We never use an interval of length {{0}}.'
  decoys:
  - '32.8'
  - average
  - '1'
  reference_answer: The averages approach 32. An interval of length 0 would mean dividing by zero.
  difficulty: 2
- key: instantaneous-velocity-solve-3
  concept: instantaneous-velocity
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Average or instantaneous?
  groups:
    Average:
    - 300 km in 4 hours
    - The time a runner took for a whole race, used to find a speed
    Instantaneous:
    - The reading on a speedometer
    - The speed of a ball as it hits the ground
  reference_answer: An average covers an interval of time. An instantaneous velocity belongs to one moment.
  difficulty: 2
- key: average-velocity-distinguish-1
  concept: average-velocity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A van drives 60 km at 30 km/h, and then 60 km further in the same direction at 60 km/h. What is its average
    velocity for the whole trip?
  answer: 40
  tolerance: 0.01
  unit: km/h
  reference_answer: The first part takes 2 hours and the second 1 hour, so it is $\frac{120}{3} = 40$. The mean
    of the two speeds is 45, but the van spends more *time* at the slow one.
  difficulty: 3
- key: average-velocity-transfer-1
  concept: average-velocity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A download has reached 200 MB after 10 seconds and 800 MB after 40 seconds. The file has 1,800 MB. If
    the average rate between these two moments stays the same, how many **more** seconds will it take?
  answer: 50
  tolerance: 0.01
  unit: seconds
  reference_answer: The rate is $\frac{800 - 200}{40 - 10} = 20$ MB per second, and 1,000 MB are left. It is the
    formula for average velocity with megabytes in place of metres. The time left that a computer shows is worked
    out much like this.
  difficulty: 3
- key: instantaneous-velocity-distinguish-1
  concept: instantaneous-velocity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Camera A measures the speed of a car at one spot. Cameras B measure the time that a car needs for 2 km.
    A driver goes much too fast, but slows down at each camera. Who notices?
  options:
  - text: A, since it measures the exact speed
    note: It does, but only at the spot where the driver is slow.
  - text: B
    correct: true
  - text: Neither, as the driver was slow at all cameras
    note: The time for the 2 km gives the speeding away.
  reference_answer: A sees the instantaneous velocity, and B the average velocity over the stretch. An average holds
    information about the whole interval, but does not say where the car was fast.
  difficulty: 3
- key: instantaneous-velocity-transfer-1
  concept: instantaneous-velocity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A tank holds $V(t) = t^2 + 10$ litres after $t$ minutes. How fast is it filling at exactly $t = 3$? Simplify
    the average rate on $[3, 3 + h]$ first.
  answer: 6
  tolerance: 0.001
  unit: litres per minute
  reference_answer: '$\frac{(3 + h)^2 + 10 - 19}{h} = \frac{6h + h^2}{h} = 6 + h$, which approaches 6. The 10 litres
    from the start cancel: they matter for how much is there, but not for how fast it changes.'
  difficulty: 4
---

## Motivating Questions {#motivating-questions}
<!-- locator: Ch 1 §1.1 -->

-   How is the average velocity of a moving object connected to the values of its position function?
    
-   How do we interpret the average velocity of an object geometrically on the graph of its position function?
    
-   How is the notion of instantaneous velocity connected to average velocity?
    

## Introduction {#introduction}
<!-- locator: Ch 1 §1.1.1 -->

Calculus can be viewed broadly as the study of change. A natural and important question to ask about any changing quantity is “how fast is the quantity changing?”

We begin with a simple problem: a ball is tossed straight up in the air. How is the ball moving? Questions like this one are central to our study of differential calculus.

#### Preview Activity 1.1.1.

Suppose that the height $s$ of a ball at time $t$ (in seconds) is given in feet by the formula $s(t) = 64 - 16(t-1)^2\text{.}$

##### (a)

Construct a graph of $y = s(t)$ on the time interval $0 \le t \le 3\text{.}$ Label at least six distinct points on the graph, including the three points showing when the ball was released, when the ball reaches its highest point, and when the ball lands.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_3_Act3.svg)

_Image description:_ A blank set of coordinate axes and accompanying grid is provided. The $t$\-axis is horizontal and the $y$\-axis is vertical. The grid is $6$ units wide and $6$ units tall, but no scale is provided; the focus of the grid is on the first quadrant.

##### (b)

Describe the behavior of the ball on the time interval $0 \lt t \lt 1$ and on time interval $1 \lt t \lt 3\text{.}$ What occurs at the instant $t = 1\text{?}$

##### (c)

Consider the expression

$$
AV_{[0.5,1]} = \frac{s(1) - s(0.5)}{1-0.5}\text{.}
$$

Compute the value of $AV_{[0.5,1]}\text{.}$ What does this value measure on the graph? What does this value tell us about the motion of the ball? In particular, what are the units on $AV_{[0.5,1]}\text{?}$

## Position and average velocity {#position-and-average-velocity}
<!-- locator: Ch 1 §1.1.2 -->

Any moving object has a _position_ that can be considered a function of _time_. When the motion is along a straight line, the position is given by a single variable, which we denote by $s(t)\text{.}$ For example, $s(t)$ might give the mile marker of a car traveling on a straight highway at time $t$ in hours. Similarly, the function $s$ described in Preview Activity 1.1.1 is a position function, where position is measured vertically relative to the ground.

On any time interval, a moving object also has an _average velocity_. For example, to compute a car’s average velocity we divide the number of miles traveled by the time elapsed, which gives the velocity in _miles per hour_. Similarly, the value of $AV_{[0.5,1]}$ in Preview Activity 1.1.1 gave the average velocity of the ball on the time interval $[0.5,1]\text{,}$ measured in feet per second.

In general, we make the following definition:

### Average Velocity.

For an object moving in a straight line with position function $s(t)\text{,}$ the _average velocity of the object on the interval from $t = a$ to $t = b$_, denoted $AV_{[a,b]}\text{,}$ is given by the formula

$$
AV_{[a,b]} = \frac{s(b)-s(a)}{b-a}\text{.}
$$

_Note well_: the units on $AV_{[a,b]}$ are “units of $s$ per unit of $t\text{,}$” such as “miles per hour” or “feet per second.”

#### Activity 1.1.2.

The following questions concern the position function given by $s(t) = 64 - 16(t-1)^2\text{,}$ considered in Preview Activity 1.1.1, and plotted in the given figure.

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Act1.svg)

_Image description:_ A plot of $s(t) = 64 - 16(t-1)^2$ on the interval $0 \lt t \lt 1.2$ is shown. On the horizontal axis, there are tick marks every $0.4$ units at $0.4\text{,}$ $0.8\text{,}$ and $1.2\text{.}$ On the vertical axis, the values from $0 \lt y \lt 42$ are omitted to focus on the most important behavior of the graph. The vertical axis has tickmarks every $6$ units from the point $(0,42)$ at the origin up to $70\text{.}$

The parabolic curve $s(t) = 64 - 16(t-1)^2$ has $y$\-intercept $(0,48)$ and then rises to its vertex at $(1,64)\text{.}$ The points $A = (0.4, s(0.4))$ and $A = (0.8, s(0.8))$ are shown on the plot.

##### (a)

Compute the average velocity of the ball on each of the following time intervals: $[0.4,0.8]\text{,}$ $[0.7,0.8]\text{,}$ $[0.79, 0.8]\text{,}$ $[0.799,0.8]\text{,}$ $[0.8,1.2]\text{,}$ $[0.8,0.9]\text{,}$ $[0.8,0.81]\text{,}$ $[0.8,0.801]\text{.}$ Include units for each value.

##### (b)

On the graph provided in (a), sketch the line that passes through the points $A=(0.4, s(0.4))$ and $B=(0.8, s(0.8))\text{.}$ What is the meaning of the slope of this line? In light of this meaning, what is a geometric way to interpret each of the values computed in the preceding question?

##### (c)

Use a graphing utility to plot the graph of $s(t) = 64 - 16(t-1)^2$ on an interval containing the value $t = 0.8\text{.}$ Then, zoom in repeatedly on the point $(0.8, s(0.8))\text{.}$ What do you observe about how the graph appears as you view it more and more closely?

##### (d)

What do you conjecture is the velocity of the ball at the instant $t = 0.8\text{?}$ Why?

## Instantaneous Velocity {#instantaneous-velocity}
<!-- locator: Ch 1 §1.1.3 -->

Whether we are driving a car, riding a bike, or throwing a ball, we have an intuitive sense that a moving object has a velocity at any given moment — a number that measures how fast the object is moving _right now_. For instance, a car’s speedometer tells the driver the car’s velocity at any given instant. In fact, the velocity on a speedometer is really an average velocity that is computed over a very small time interval. If we let the time interval over which average velocity is computed become shorter and shorter, we can progress from average velocity to _instantaneous_ velocity.

Informally, we define the _instantaneous velocity_ of a moving object at time $t = a$ to be the value that the average velocity approaches as we take smaller and smaller intervals of time containing $t = a\text{.}$ We will develop a more formal definition of instantaneous velocity soon, and this definition will be the foundation of much of our work in calculus. For now, it is fine to think of instantaneous velocity as follows: take average velocities on smaller and smaller time intervals around a specific point. If those average velocities approach a single number, then that number will be the instantaneous velocity at that point.

#### Activity 1.1.3.

Each of the following questions concern $s(t) = 64 - 16(t-1)^2\text{,}$ the position function from Preview Activity 1.1.1.

##### (a)

Compute the average velocity of the ball on the time interval $[1.5,2]\text{.}$ What is different between this value and the average velocity on the interval $[0,0.5]\text{?}$

##### (b)

Use appropriate computing technology to estimate the instantaneous velocity of the ball at $t = 1.5\text{.}$ Likewise, estimate the instantaneous velocity of the ball at $t = 2\text{.}$ Which value is greater?

##### (c)

How is the sign of the instantaneous velocity of the ball related to its behavior at a given point in time? That is, what does positive instantaneous velocity tell you the ball is doing? Negative instantaneous velocity?

##### (d)

Without doing any computations, what do you expect to be the instantaneous velocity of the ball at $t = 1\text{?}$ Why?

At this point we have started to see a close connection between average velocity and instantaneous velocity. Each is connected not only to the physical behavior of the moving object but also to the geometric behavior of the graph of the position function. We are interested in computing average velocities on the interval $[a,b]$ for smaller and smaller intervals. In order to make the link between average and instantaneous velocity more formal, think of the value $b$ as $b = a + h\text{,}$ where $h$ is a small (non-zero) number that is allowed to vary. Then the average velocity of the object on the interval $[a,a+h]$ is

$$
AV_{[a,a+h]} = \frac{s(a+h)-s(a)}{h}\text{,}
$$

with the denominator being simply $h$ because $(a+h) - a = h\text{.}$ Note that when $h \lt 0\text{,}$ $AV_{[a,a+h]}$ measures the average velocity on the interval $[a+h,a]\text{.}$

To find the instantaneous velocity at $t = a\text{,}$ we investigate what happens as the value of $h$ approaches zero.

### Example 1.1.1. Computing instantaneous velocity for a falling ball.

The position function for a falling ball is given by $s(t) = 16 - 16t^2$ (where $s$ is measured in feet and $t$ in seconds).

-   (a) Find an expression for the average velocity of the ball on a time interval of the form $[0.5, 0.5+h]$ where $-0.5 \lt h \lt 0.5$ and $h \ne 0\text{.}$
    
-   (b) Use this expression to compute the average velocity on $[0.5,0.75]$ and $[0.4,0.5]\text{.}$
    
-   (c) Make a conjecture about the instantaneous velocity at $t = 0.5\text{.}$
    

**Solution.**

-   (a) We make the assumptions that $-0.5 \lt h \lt 0.5$ and $h \ne 0$ because $h$ cannot be zero (otherwise there is no interval on which to compute average velocity) and because the function only makes sense on the time interval $0 \le t \le 1\text{,}$ as this is the duration of time during which the ball is falling. We want to compute and simplify
    
    $$
    AV_{[0.5, 0.5+h]} = \frac{s(0.5+h) - s(0.5)}{(0.5+h) - 0.5}\text{.}
    $$
    
    We start by finding $s(0.5+h)\text{.}$ To do so, we follow the rule that defines the function $s\text{,}$ and then expand and simplify. Doing so,
    
    $$
    \begin{aligned} s(0.5+h) & = 16 - 16(0.5 + h)^2\\
    & = 16 - 16(0.25 + h + h^2)\\
    & = 16 - 4 - 16h - 16h^2\\
    & = 12 - 16h - 16h^2\text{.} \end{aligned}
    $$
    
    Now, returning to our computation of the average velocity, we find that
    
    $$
    \begin{aligned} AV_{[0.5, 0.5+h]} & = \frac{s(0.5+h) - s(0.5)}{(0.5+h) - 0.5}\\
    & = \frac{(12 - 16h - 16h^2) - (16 - 16(0.5)^2)}{0.5 + h - 0.5}\\
    & = \frac{12 - 16h - 16h^2 - 12}{h}\\
    & = \frac{-16h - 16h^2}{h}\\
    & = \frac{h(-16 - 16h)}{h}\text{.} \end{aligned}
    $$
    
    At this point, we note two things: first, the expression for average velocity clearly depends on $h\text{,}$ which it must, since as $h$ changes the average velocity will change. Further, we note that since $h$ can never equal zero, we may remove the common factor of $h$ from the numerator and denominator. It follows that
    
    $$
    AV_{[0.5, 0.5+h]} = -16 - 16h\text{.}
    $$
    
-   (b) From this expression we can compute the average for any small positive or negative value of $h\text{.}$ For instance, to obtain the average velocity on $[0.5,0.75]\text{,}$ we let $h = 0.25\text{,}$ and the average velocity is $AV_{[0.5, 0.75]} = -16 - 16(0.25) = -20$ ft/sec. To get the average velocity on $[0.4, 0.5]\text{,}$ we let $h = -0.1\text{,}$ and compute the average velocity as
    
    $$
    AV_{[0.4, 0.5]} = -16 - 16(-0.1) = -14.4\ \text{ft/sec}\text{.}
    $$
    
-   (c) We can even explore what happens to $AV_{[0.5, 0.5+h]} = -16 - 16h$ as $h$ gets closer and closer to zero. As $h$ approaches zero, $-16h$ will also approach zero, so it appears that the instantaneous velocity of the ball at $t = 0.5$ should be $-16$ ft/sec.

#### Activity 1.1.4.

For the function given by $s(t) = 64 - 16(t-1)^2$ from Preview Activity 1.1.1, find the most simplified expression you can for the average velocity of the ball on the interval $[2, 2+h]\text{.}$ Use your result to compute the average velocity on $[1.5,2]$ and to estimate the instantaneous velocity at $t = 2\text{.}$ Finally, compare your earlier work in Activity 1.1.3.

## Summary {#summary}
<!-- locator: Ch 1 §1.1.4 -->

-   For an object moving in a straight line with position function $s(t)\text{,}$ the _average velocity of the object on the interval from $t = a$ to $t = b$_, denoted $AV_{[a,b]}\text{,}$ is given by the formula
    
    $$
    AV_{[a,b]} = \frac{s(b)-s(a)}{b-a}\text{.}
    $$
    
-   The average velocity on $[a,b]$ can be viewed geometrically as the slope of the line between the points $(a,s(a))$ and $(b,s(b))$ on the graph of $y = s(t)\text{,}$ as shown in Figure 1.1.2.
    
    ![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Summary.svg)
    
    _Image description:_ The graph of a representative position function $s$ together with two points on the curve and the line that passes through them.
    
    The curve shown in the first quadrant is a portion of a cubic polynomial. For values of $a$ and $b$ that satisfy $0 \lt a \lt b\text{,}$ the points $(a,s(a))$ and $(b,s(b))$ on the curve are shown, along with the line of slope $m = \frac{s(b)-s(a)}{b-a}$ that passes through those points.
    
    Figure 1.1.2. The graph of position function $s$ together with the line through $(a,s(a))$ and $(b,s(b))$ whose slope is $m = \frac{s(b)-s(a)}{b-a}\text{.}$ The line’s slope is the average rate of change of $s$ on the interval $[a,b]\text{.}$
    
-   Given a moving object whose position at time $t$ is given by a function $s\text{,}$ the average velocity of the object on the time interval $[a,b]$ is given by $AV_{[a,b]} = \frac{s(b) - s(a)}{b-a}\text{.}$ Viewing the interval $[a,b]$ as having the form $[a,a+h]\text{,}$ we equivalently compute average velocity by the formula $AV_{[a,a+h]} = \frac{s(a+h) - s(a)}{h}\text{.}$
    
-   The instantaneous velocity of a moving object at a fixed time is estimated by considering average velocities on shorter and shorter time intervals that contain the instant of interest.
    

## Exercises {#exercises}
<!-- locator: Ch 1 §1.1.5 -->

_Interactive exercise omitted; see the original section._

### 9.

A bungee jumper dives from a tower at time $t=0\text{.}$ Her height $s$ (measured in feet) at time $t$ (in seconds) is given by the graph in Figure 1.1.3. In this problem, you may base your answers on estimates from the graph or use the fact that the jumper’s height function is given by $s(t) = 100\cos(0.75t) \cdot e^{-0.2t}+100\text{.}$

![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Ez1.svg)

_Image description:_ The function $s(t) = 100\cos(0.75t) \cdot e^{-0.2t}+100$ is graphed on the interval $0 \le t \le 20\text{.}$ The corresponding $y$\-values range up to $y = 200$ at the point $(0,s(0))\text{.}$ The curve falls from $(0,200)$ to approximately $(4,55)\text{,}$ and then rises again to approximately $(8,120)\text{,}$ and then falls and rises once more before mostly leveling off to a height of $y = 100$ around $t=20\text{.}$

Figure 1.1.3. A bungee jumper’s height function.

-   (a) What is the change in vertical position of the bungee jumper between $t=0$ and $t=15\text{?}$
    
-   (b) Estimate the jumper’s average velocity on each of the following time intervals: $[0,15]\text{,}$ $[0,2]\text{,}$ $[1,6]\text{,}$ and $[8,10]\text{.}$ Include units on your answers.
    
-   (c) On what time interval(s) do you think the bungee jumper achieves her greatest average velocity? Why?
    
-   (d) Estimate the jumper’s instantaneous velocity at $t=5\text{.}$ Show your work and explain your reasoning, and include units on your answer.
    
-   (e) Among the average and instantaneous velocities you computed in earlier questions, which are positive and which are negative? What does negative velocity indicate?
    

### 10.

A diver leaps from a 3 meter springboard. Their feet leave the board at time $t=0\text{,}$ they reaches a maximum height of 4.5 m at $t = 1.1$ seconds, and enter the water at $t = 2.45\text{.}$ Once in the water, the diver coasts to the bottom of the pool (depth 3.5 m), touches bottom at $t=7\text{,}$ rests for one second, and then pushes off the bottom. From there they coast to the surface, and take a breath at $t=13\text{.}$

-   (a) Let $s(t)$ denote the function that gives the height of the diver’s feet (in meters) above the water at time $t\text{.}$ (Note that the “height” of the bottom of the pool is $-3.5$ meters.) Sketch a carefully labeled graph of $s(t)$ on the provided axes in Figure 1.1.4. Include scale and units on the vertical axis. Be as detailed as possible.
    
    ![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Ez2a.svg)
    
    _Image description:_ Axes for plotting $s(t)\text{.}$ The values of $t$ range horizontally from $-2$ to $14\text{.}$ The vertical axis represents $s\text{,}$ but no scale is provided.
    
    Figure 1.1.4. Axes for plotting $s(t)$ in part (a).
    
    ![described in detail following the image](https://activecalculus.org/single2e/external/images/1_1_Ez2b.svg)
    
    _Image description:_ Axes for plotting $v(t)\text{.}$ The values of $t$ range horizontally from $-2$ to $14\text{.}$ The vertical axis represents $v\text{,}$ but no scale is provided.
    
    Figure 1.1.5. Axes for plotting $v(t)$ in part (c).
    
-   (b) Based on your graph in (a), what is the average velocity of the diver between $t = 2.45$ and $t=7\text{?}$ Is their average velocity the same on every time interval within $[2.45,7]\text{?}$
    
-   (c) Let the function $v(t)$ represent the _instantaneous vertical velocity_ of the diver at time $t$ (i.e. the rate at which the height function $s(t)$ is changing; note that velocity in the upward direction is positive, while the velocity of a falling object is negative). Based on your understanding of the diver’s behavior, as well as your graph of the position function, sketch a carefully labeled graph of $v(t)$ on the axes provided in Figure 1.1.5. Include scale and units on the vertical axis. Write several sentences that explain how you constructed your graph, discussing when you expect $v(t)$ to be zero, positive, negative, relatively large, and relatively small.
    
-   (d) Is there a connection between the two graphs that you can describe? What can you say about the velocity graph when the height function is increasing? decreasing? Make as many observations as you can.
    

### 11.

According to the U.S. census, the population of the city of Grand Rapids, MI, was 181,843 in 1980; 189,126 in 1990; and 197,800 in 2000.

-   (a) Between 1980 and 2000, by how many people did the population of Grand Rapids grow?
    
-   (b) In an average year between 1980 and 2000, by how many people did the population of Grand Rapids grow?
    
-   (c) Just like we can find the average velocity of a moving body by computing change in position over change in time, we can compute the average rate of change of any function $f\text{.}$ In particular, the _average rate of change_ of a function $f$ over an interval $[a,b]$ is the quotient
    
    $$
    \frac{f(b)-f(a)}{b-a}\text{.}
    $$
    
    What does the quantity $\frac{f(b)-f(a)}{b-a}$ measure on the graph of $y = f(x)$ over the interval $[a,b]\text{?}$
    
-   (d) Let $P(t)$ represent the population of Grand Rapids at time $t\text{,}$ where $t$ is measured in years from January 1, 1980. What is the average rate of change of $P$ on the interval $t = 0$ to $t = 20\text{?}$ What are the units on this quantity?
    
-   (e) If we assume the population of Grand Rapids is growing at a rate of approximately 4% per decade, we can model the population function with the formula
    
    $$
    P(t) = 181843 (1.04)^{t/10}\text{.}
    $$
    
    Use this formula to compute the average rate of change of the population on the intervals $[5,10]\text{,}$ $[5,9]\text{,}$ $[5,8]\text{,}$ $[5,7]\text{,}$ and $[5,6]\text{.}$
    
-   (f) How fast do you think the population of Grand Rapids was changing on January 1, 1985? Said differently, at what rate do you think people were being added to the population of Grand Rapids as of January 1, 1985? How many additional people should the city have expected in the following year? Why?

## Average velocity {#short-average-velocity}
<!-- locator: §1.1.2 -->
<!-- concept: average-velocity -->
<!-- short -->

A train covers 300 km in 3 hours. It stopped at stations and raced between them, yet you can still say it averaged 100 km per hour. Average velocity ignores the story in the middle. It looks only at the start and the finish.

So divide the change in position by the change in time:

$$
AV_{[a,b]} = \frac{s(b) - s(a)}{b - a}
$$

**Example.** A ball is thrown up. It is at 16 feet after 0.5 seconds and at 20 feet after 1 second.

1. Change in position: $20 - 16 = 4$ feet.
2. Change in time: $1 - 0.5 = 0.5$ seconds.
3. Average velocity: $\frac{4}{0.5} = 8$ feet per second.

On a graph of position against time, this is the slope of the straight line between the two points.

## Instantaneous velocity {#short-instantaneous-velocity}
<!-- locator: §1.1.3 -->
<!-- concept: instantaneous-velocity -->
<!-- short -->

One photo of a moving car cannot show how fast it is going. Two photos can: see how far it moved, and divide by the time between them. The closer together the photos, the closer you get to the speed at that very moment.

So take average velocities over shorter and shorter intervals around the moment. If they settle on one number, that number is the **instantaneous velocity**.

**Example.** A dropped stone falls $s(t) = 16t^2$ feet in $t$ seconds. How fast is it going at $t = 0.5$, when it has fallen 4 feet?

- From 0.5 to 0.6 seconds: $\frac{5.76 - 4}{0.1} = 17.6$
- From 0.5 to 0.51 seconds: $\frac{4.1616 - 4}{0.01} = 16.16$
- From 0.5 to 0.501 seconds: about $16.016$

They are closing in on 16 feet per second.

The interval never becomes zero. That would be one photo again, and a division by zero. You ask what the averages are heading for.
