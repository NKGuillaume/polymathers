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
- key: velocity-and-speed-do-1
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: sort
  prompt: Speed or velocity?
  groups:
    Speed:
    - 60 kilometres an hour
    - 5 metres per second
    Velocity:
    - 60 kilometres an hour north
    - 5 metres per second downwards
  reference_answer: Velocity is speed with a direction attached.
  difficulty: 2
- key: velocity-and-speed-do-2
  concept: velocity-and-speed
  kind: check
  dimension: application
  format: blanks
  prompt: You walk 10 steps forward and 10 steps back.
  text: The distance is {{20 steps}}. The displacement is {{0 steps}}. So your average velocity is {{zero}}, although
    you were moving.
  decoys:
  - 10 steps
  - twice your speed
  reference_answer: Distance counts every step. Displacement asks only how far you ended from the start.
  difficulty: 2
- key: velocity-and-speed-solve-3
  concept: velocity-and-speed
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A runner does one 400 m lap in 80 s and ends where they started. Find the wrong line and fix it.
  lines:
  - Distance = 400 m
  - Average speed = 400 ÷ 80 = 5 m/s
  - Displacement = 400 m
  - Average velocity = 0 m/s
  wrong: 2
  fix: Displacement = 0 m
  decoys:
  - Displacement = 80 m
  - Displacement = 5 m
  reference_answer: The lap ends where it began, so the displacement is zero, and so is the average velocity.
  difficulty: 2
- key: acceleration-do-1
  concept: acceleration
  kind: check
  dimension: application
  format: sort
  prompt: Is each of these accelerating?
  groups:
    Accelerating:
    - A bicycle setting off
    - A car turning a corner at a steady speed
    - A train slowing down
    Not accelerating:
    - An airliner at a steady 900 km/h in a straight line
  reference_answer: 'Acceleration is any change of velocity: faster, slower or in a new direction.'
  difficulty: 2
- key: acceleration-do-2
  concept: acceleration
  kind: check
  dimension: application
  format: order
  prompt: Each car speeds up from rest to 20 m/s. Put them in order, from the smallest acceleration to the biggest.
  items:
  - It takes 20 seconds
  - It takes 10 seconds
  - It takes 5 seconds
  reference_answer: 'The change is the same, so the less time it takes, the bigger the acceleration: 1, 2 and 4
    m/s².'
  difficulty: 2
- key: acceleration-solve-3
  concept: acceleration
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A car goes from 10 m/s to 22 m/s in 4 seconds. Fill in the working.
  text: Change of velocity = {{12 m/s}}. Time = {{4 s}}. Acceleration = {{3 m/s²}}.
  decoys:
  - 22 m/s
  - 5.5 m/s²
  - 32 m/s
  reference_answer: 22 − 10 = 12, and 12 ÷ 4 = 3. The velocity rises by 3 m/s every second.
  difficulty: 2
- key: velocity-and-speed-distinguish-1
  concept: velocity-and-speed
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: On a graph of *position* against time, a flat line means standing still. What does a flat line above zero
    mean on a graph of *velocity* against time?
  options:
  - text: Standing still as well
    note: Standing still would be a line at the height 0.
  - text: Moving at a steady velocity
    correct: true
  - text: Speeding up steadily
    note: For this, the velocity would have to climb.
  reference_answer: Always read the axis first. Flat means that the quantity on the axis does not change. If this
    is the velocity, the object keeps moving in the same way.
  difficulty: 3
- key: velocity-and-speed-transfer-1
  concept: velocity-and-speed
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Signals travel through a glass fibre at about 200,000 km/s. A server is 3,000 km away. How many **milliseconds**
    does it take at least until its answer reaches you? The question has to get there first.
  answer: 30
  tolerance: 0.1
  unit: ms
  reference_answer: There and back is 6,000 km, and $6000 / 200{,}000 = 0.03$ s, or 30 ms. The displacement of the
    signal is zero, but the time depends on the distance. No faster computer can shorten this. That is why large
    websites keep copies of their data near their users.
  difficulty: 3
- key: acceleration-distinguish-1
  concept: acceleration
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Right is positive. Is the object getting faster or slower?
  groups:
    Faster:
    - $v = 5$ m/s, $a = 2$ m/s²
    - $v = -5$ m/s, $a = -2$ m/s²
    Slower:
    - $v = 5$ m/s, $a = -2$ m/s²
    - $v = -5$ m/s, $a = 2$ m/s²
  reference_answer: Compare the two signs. The same sign means faster, and different signs mean slower. A negative
    acceleration alone does not mean slowing down.
  difficulty: 3
- key: acceleration-transfer-1
  concept: acceleration
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A delivery robot drives at 4 m/s. Its brakes slow it by 2 m/s every second. Its program must begin to
    brake before it reaches a wall. How many metres does it need at least?
  answer: 4
  tolerance: 0.01
  unit: m
  reference_answer: It takes $4 / 2 = 2$ s to stop. On the way, its speed falls evenly from 4 to 0, so it is 2 m/s
    on average, and $2 \times 2 = 4$ m. At twice the speed it would need four times the distance.
  difficulty: 4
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
