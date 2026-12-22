---
slug: describing-motion
title: Describing motion
objectives:
- Tell velocity from speed
- Work out an acceleration and say what its sign means
concepts:
- velocity-and-speed
- acceleration
exercises:
- key: velocity-and-speed-explain
  concept: velocity-and-speed
  kind: check
  dimension: comprehension
  prompt: Can someone have an average speed of 5 m/s and an average velocity of zero over the same trip? Explain
    with an example.
  rubric:
  - criterion: Reason
    weight: 0.5
    description: Says velocity depends on displacement, which is zero for a round trip
  - criterion: Example
    weight: 0.5
    description: Gives a trip that returns to its start with a non-zero speed
  reference_answer: Yes. Average velocity uses displacement, so any trip that ends where it began has zero average
    velocity. A runner who completes a 400 m lap in 80 s has an average speed of 5 m/s, but zero displacement and
    so zero average velocity.
  difficulty: 2
- key: velocity-and-speed-recall-1
  concept: velocity-and-speed
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does velocity tell you that speed does not?
  options:
  - text: The direction of motion
    correct: true
  - text: How quickly the motion is changing
    note: That is acceleration.
  - text: The total distance covered
    note: Distance covered goes with speed. Neither quantity alone tells you a total.
  reference_answer: Velocity is speed together with direction.
  difficulty: 1
- key: velocity-and-speed-recall-2
  concept: velocity-and-speed
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: On a graph of position against time, what does the slope show?
  options:
  - text: Velocity
    correct: true
  - text: Acceleration
    note: That is the slope of a velocity graph, not a position graph.
  - text: Distance travelled
    note: Position is read from the height of the line. The slope is how fast it changes.
  reference_answer: Slope is change in position divided by change in time, which is velocity.
  difficulty: 1
- key: velocity-and-speed-apply-1
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You cycle 300 m east in 40 s, then 100 m west in 10 s. What is your average velocity, taking east as positive?
  answer: 4
  tolerance: 0.01
  unit: m/s
  reference_answer: Displacement is 300 - 100 = 200 m and the time is 50 s, so 200 / 50 = 4 m/s east. The average
    speed would be 400 / 50 = 8 m/s.
  difficulty: 2
- key: velocity-and-speed-apply-2
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two cars are level at $t = 5$ s on a position-time graph, where their lines cross. Car A's line is steeper.
    What is true at that moment?
  options:
  - text: They are at the same place, and A is faster
    correct: true
  - text: They have the same speed
    note: Crossing lines mean the same position. Speed is the slope, and the slopes differ.
  - text: A has travelled further since the start
    note: They may have started at different places. The graph shows equal positions at that moment.
  reference_answer: Height gives position and slope gives velocity. Equal heights mean the same place, and a steeper
    slope means a greater speed.
  difficulty: 3
- key: acceleration-explain
  concept: acceleration
  kind: check
  dimension: comprehension
  prompt: A ball is thrown straight up. What are its velocity and its acceleration at the very top? Explain why
    they are not both zero.
  rubric:
  - criterion: Velocity
    weight: 0.4
    description: Says the velocity is zero at the top
  - criterion: Acceleration
    weight: 0.6
    description: Says it is still g downward, because velocity is still changing or gravity still acts
  reference_answer: At the top its velocity is zero for an instant, but its acceleration is still about 9.8 m/s²
    downward, because gravity still acts and the velocity is changing from upward to downward. If the acceleration
    were also zero, the ball would hang there.
  difficulty: 2
- key: acceleration-recall-1
  concept: acceleration
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does acceleration measure?
  options:
  - text: How quickly velocity changes
    correct: true
  - text: How fast something is moving
    note: That is speed. Something can be very fast with no acceleration at all.
  - text: How much force something carries
    note: Objects do not carry force. Acceleration is a change in velocity per second.
  reference_answer: Acceleration is change in velocity divided by time.
  difficulty: 1
- key: acceleration-recall-2
  concept: acceleration
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is not accelerating?
  options:
  - text: A plane flying straight at steady speed
    correct: true
  - text: A car slowing down for a light
    note: Its velocity is getting smaller, which is acceleration.
  - text: A bus turning at a steady 10 m/s
    note: Its direction is changing, so its velocity is changing.
  reference_answer: Constant speed in a constant direction means constant velocity, so no acceleration.
  difficulty: 1
- key: acceleration-apply-1
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A train slows from 30 m/s to 12 m/s in 6 s. What is its acceleration, taking its direction of motion as
    positive?
  answer: -3
  tolerance: 0.01
  unit: m/s²
  reference_answer: (12 - 30) / 6 = -18 / 6 = -3 m/s². The minus sign shows that it points against the motion.
  difficulty: 2
- key: acceleration-apply-2
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A lift moving down at 4 m/s slows to a stop. Which way does its acceleration point?
  options:
  - text: Upward
    correct: true
  - text: Downward
    note: It is moving down, but its acceleration must oppose the motion for it to slow.
  - text: It has no direction, since it is slowing
    note: Slowing down is acceleration, and it always has a direction.
  reference_answer: The velocity is downward and shrinking, so the change in velocity points up.
  difficulty: 3
- key: acceleration-connect-1
  concept: acceleration
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A ball rolls up a ramp, stops for an instant and rolls back. Up the ramp is positive. Which describes
    the whole motion after it leaves the hand?
  options:
  - text: Velocity goes from positive to negative; acceleration stays negative
    correct: true
  - text: Acceleration goes from negative to positive as it turns round
    note: Gravity's pull along the ramp has the same direction throughout, so the acceleration does not flip.
  - text: Velocity and acceleration are both zero at the highest point
    note: Only the velocity is. If both were zero, it would stay there.
  reference_answer: The acceleration always points down the ramp. It reduces the upward velocity to zero, then builds
    velocity downwards.
  difficulty: 3
---

## How fast, and which way {#velocity-and-speed}
<!-- locator: Idea 1 -->
<!-- concept: velocity-and-speed -->
<!-- level: beginner -->

"60 kilometres an hour" is a speed. "60 kilometres an hour north" is a velocity. Velocity is speed with a direction attached.

Direction matters. Walk 10 steps forward and 10 steps back: you have walked 20 steps, but you are where you started.

- **Distance** counts every step: 20.
- **Displacement** asks how far you ended from the start: 0.

<!-- level: intermediate -->

Average speed is distance divided by time. Average velocity is **displacement** divided by time:

$$
v_{avg} = \frac{\Delta x}{\Delta t}
$$

Along a straight line, a sign shows the direction. If east is positive, then $-3$ m/s means 3 m/s to the west.

Suppose you run 100 m east in 20 s and then walk 40 m back west in 20 s.

- Average speed: $140 / 40 = 3.5$ m/s
- Average velocity: $60 / 40 = 1.5$ m/s east

On a graph of position against time, velocity is the slope. A flat line means standing still, and a line sloping down means moving backwards.

<!-- level: advanced -->

Average velocity hides what happens in between. Shrink the time interval towards zero and it approaches the **instantaneous velocity**, $v = dx/dt$, the slope of the tangent to the position graph. A speedometer shows its size.

Velocity is a vector, so in two dimensions it has components that can be treated separately. A thrown ball's horizontal velocity stays constant (ignoring air), while its vertical velocity changes.

Velocity is also always relative to something. Sitting in a train you are at rest relative to the seat and moving at 200 km/h relative to the track. Neither is the "real" velocity. The laws of mechanics take the same form in both frames, an idea that goes back to Galileo.


## How quickly velocity changes {#acceleration}
<!-- locator: Idea 2 -->
<!-- concept: acceleration -->
<!-- level: beginner -->

When a car pulls away and you sink into your seat, you feel acceleration. It is not about being fast. It is about *changing* how fast.

An airliner at 900 km/h in a straight line has no acceleration. A bicycle setting off does.

If something gains 3 metres per second of speed every second, its acceleration is "3 metres per second, per second", written 3 m/s².

Slowing down is acceleration too, and so is turning a corner. Your velocity changes in each case.

<!-- level: intermediate -->

Acceleration is the change in velocity divided by the time it takes:

$$
a = \frac{v - v_0}{t}
$$

A car going from 10 m/s to 25 m/s in 5 s has $a = 15/5 = 3$ m/s².

The sign shows direction, not whether something speeds up. An object speeds up when velocity and acceleration point the same way and slows down when they are opposite.

Near the Earth, everything in free fall has the same downward acceleration, $g \approx 9.8$ m/s². This includes a ball on its way up, and a ball at the very top. At the top its velocity is zero for an instant, but its velocity is still changing.

<!-- level: advanced -->

Constant acceleration gives $v = v_0 + at$ and $x = x_0 + v_0 t + \frac{1}{2}at^2$. Eliminating time gives $v^2 = v_0^2 + 2a\,\Delta x$. These hold **only** while $a$ is constant. In general $a = dv/dt = d^2x/dt^2$: the second derivative of position, and so the curvature of the position graph.

Because velocity is a vector, moving in a circle at a constant speed $v$ still requires acceleration of size $v^2/r$, pointing at the centre. The speed does not change because this acceleration is always at right angles to the motion.

That $v = 0$ and $a \neq 0$ can hold together is no paradox: a function can pass through zero while changing. If the acceleration were also zero at the top of a throw, the ball would stay there.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [AP Physics 1 course page](https://apcentral.collegeboard.org/courses/ap-physics-1): the topics and their order, from the College Board.
- [Motion simulations](https://phet.colorado.edu/en/simulations/filter?subjects=motion) from PhET, University of Colorado Boulder: try "Moving Man" style experiments yourself.
