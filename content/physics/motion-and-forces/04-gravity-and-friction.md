---
slug: gravity-and-friction
title: Two everyday forces
objectives:
- Tell mass from weight, and work out either one
- Predict whether an object will slide
concepts:
- weight-and-mass
- friction
exercises:
- key: weight-and-mass-recall-1
  concept: weight-and-mass
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to your mass and weight on the Moon?
  options:
  - text: Mass stays the same; weight decreases
    correct: true
  - text: Both decrease
    note: Your amount of matter does not change on the way. Only the pull on it does.
  - text: Mass decreases; weight stays the same
    note: It is the other way round. Weight depends on the local gravity.
  reference_answer: $W = mg$, and only $g$ is smaller on the Moon.
  difficulty: 1
- key: weight-and-mass-recall-2
  concept: weight-and-mass
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What unit is weight measured in?
  options:
  - text: Newtons
    correct: true
  - text: Kilograms
    note: Kilograms measure mass. Shops use them for weight, but in physics weight is a force.
  - text: Newtons per kilogram
    note: That is the unit of $g$, the strength of gravity.
  reference_answer: Weight is a force, so its unit is the newton.
  difficulty: 1
- key: weight-and-mass-apply-1
  concept: weight-and-mass
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A rover weighs 740 N on Mars, where $g$ is 3.7 N/kg. What is its mass?
  answer: 200
  tolerance: 0.1
  unit: kg
  reference_answer: $m = W/g = 740 / 3.7 = 200$ kg. It has the same mass on Earth.
  difficulty: 2
- key: weight-and-mass-apply-2
  concept: weight-and-mass
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A 5 kg ball and a 1 kg ball are dropped together from a low balcony. Air resistance is negligible. Which
    is true?
  options:
  - text: They land together, and gravity pulls harder on the 5 kg ball
    correct: true
  - text: The 5 kg ball lands well before the other
    note: It is pulled five times harder, but has five times the mass to accelerate.
  - text: They land together, as gravity pulls equally on both
    note: The pull is not equal. The accelerations are.
  reference_answer: Forces of 49 N and 9.8 N act on masses of 5 kg and 1 kg. Each gives 9.8 m/s².
  difficulty: 3
- key: friction-recall-1
  concept: friction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How large is static friction on an object that is not sliding?
  options:
  - text: Just enough to stop it sliding
    correct: true
  - text: Always its maximum, $\mu_s N$
    note: That is only the limit. If it always acted in full, a gentle push would send things backwards.
  - text: Always zero, because nothing is moving
    note: If you are pushing and nothing moves, friction must be balancing your push.
  reference_answer: Static friction adjusts to match the other forces, until the limit is reached.
  difficulty: 1
- key: friction-recall-2
  concept: friction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What two things does kinetic friction mainly depend on?
  options:
  - text: The surfaces and the normal force
    correct: true
  - text: The speed and the area of contact
    note: In the simple model neither matters much.
  - text: The mass and the speed
    note: Mass matters only through the normal force, and speed hardly at all in this model.
  reference_answer: '$f_k = \mu_k N$: the coefficient describes the pair of surfaces, and $N$ is how hard they are
    pressed.'
  difficulty: 1
- key: friction-apply-1
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 10 kg box slides on a level floor with $\mu_k = 0.3$. Using $g = 10$ N/kg, how large is the friction?
  answer: 30
  tolerance: 0.1
  unit: N
  reference_answer: The normal force equals the weight, 100 N. Friction is 0.3 × 100 = 30 N.
  difficulty: 2
- key: friction-apply-2
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 10 kg box is at rest on a level floor with $\mu_s = 0.6$. You push it sideways with 45 N. Using $g =
    10$ N/kg, how large is the friction?
  answer: 45
  tolerance: 0.1
  unit: N
  reference_answer: 'The maximum is 0.6 × 100 = 60 N, which is more than your push. The box stays still, so friction
    matches the push: 45 N.'
  difficulty: 3
- key: friction-connect-1
  concept: friction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A book sits on the seat of a car that speeds up smoothly, and does not slide. Which force makes the book
    speed up?
  options:
  - text: Static friction from the seat, pointing forward
    correct: true
  - text: Its inertia, carrying it forward
    note: Inertia is not a force. On its own it would leave the book behind.
  - text: No force, because it does not move on the seat
    note: It is accelerating along with the car, so there must be a net force on it.
  reference_answer: The book would slip backwards relative to the seat. Static friction opposes that slip, so it
    acts forward and gives the book its acceleration.
  difficulty: 3
- key: weight-and-mass-do-1
  concept: weight-and-mass
  kind: check
  dimension: application
  format: sort
  prompt: Mass or weight?
  groups:
    Mass:
    - Measured in kilograms
    - The same on Earth and on the Moon
    Weight:
    - Measured in newtons
    - Smaller on the Moon than on Earth
  reference_answer: Mass is how much stuff there is. Weight is how hard gravity pulls on it.
  difficulty: 2
- key: weight-and-mass-do-2
  concept: weight-and-mass
  kind: check
  dimension: application
  format: blanks
  prompt: A 6 kg bowling ball is taken to the Moon. On Earth, gravity pulls with about 10 N on each kilogram.
  text: On Earth it weighs about {{60 N}}. On the Moon its mass is {{6 kg}} and its weight is {{less}}.
  decoys:
  - 1 kg
  - 6 N
  - more
  reference_answer: The stuff in the ball does not change. The pull on it does.
  difficulty: 2
- key: weight-and-mass-solve-3
  concept: weight-and-mass
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put these in order, from the smallest weight to the largest. Gravity is about 1.6 N/kg on the Moon, 3.7
    N/kg on Mars and 10 N/kg on Earth.
  items:
  - 10 kg on the Moon
  - 10 kg on Mars
  - 5 kg on Earth
  - 10 kg on Earth
  reference_answer: The weights are 16 N, 37 N, 50 N and 100 N. Multiply the mass by the local pull.
  difficulty: 2
- key: friction-do-1
  concept: friction
  kind: check
  dimension: application
  format: order
  prompt: You push a heavy sofa harder and harder. Put what happens in order.
  items:
  - You push gently, and friction matches your push
  - You push harder, and friction still matches it
  - Your push passes the limit, and the sofa starts to slide
  - It keeps sliding with less effort than it took to start
  reference_answer: Friction on a still object adjusts itself up to a limit. Sliding friction is usually smaller
    than that limit.
  difficulty: 2
- key: friction-do-2
  concept: friction
  kind: check
  dimension: application
  format: sort
  prompt: Does each change increase friction or reduce it?
  groups:
    Increases it:
    - Putting a heavy box on the sofa
    - Sliding on rubber instead of ice
    Reduces it:
    - Oiling the surface
    - Lifting some of the weight
  reference_answer: Friction depends mostly on the two surfaces and on how hard they are pressed together.
  difficulty: 2
- key: friction-solve-3
  concept: friction
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A crate stays still while you push with 80 N. The most friction it can have before it slides is 120 N.
  text: The friction right now is {{80 N}}. The net force is {{0 N}}. To make it slide, push with more than {{120
    N}}.
  decoys:
  - 40 N
  - 200 N
  reference_answer: A crate at rest has no net force, so friction exactly matches the push. 120 N is the limit,
    not the present value.
  difficulty: 2
- key: weight-and-mass-distinguish-1
  concept: weight-and-mass
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: An astronaut of 80 kg floats in a space station. At this height, gravity still pulls with about 8.7 N
    on each kilogram.
  text: |-
    Their mass is {{80 kg}}.

    The Earth pulls on them with about {{700 N}}.

    Scales under their feet would show {{0 N}}.
  decoys:
  - 0 kg
  - 80 N
  replies:
  - piece: 0 N
    gap: 2
    note: Without this pull, the station would fly off in a straight line and not circle the Earth.
  - piece: 700 N
    gap: 3
    note: The scales fall round the Earth together with the astronaut. Can anything press on them?
  - piece: 0 kg
    gap: 1
    note: Pushing the astronaut is just as hard as on the ground.
  reference_answer: $80 \times 8.7 \approx 700$ N. They float not because gravity is missing, but because they and
    the station are falling together.
  difficulty: 4
- key: weight-and-mass-transfer-1
  concept: weight-and-mass
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A robot arm can lift objects that weigh up to 200 N. On the Moon, $g$ is 1.6 N/kg. What is the largest
    **mass** that it can hold up there?
  answer: 125
  tolerance: 0.1
  unit: kg
  reference_answer: 'The limit of the arm is a force, so $m = 200 / 1.6 = 125$ kg. On Earth it would be about 20
    kg. But take care when it swings the load round: stopping 125 kg is just as hard as on Earth.'
  difficulty: 3
- key: friction-distinguish-1
  concept: friction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it static or kinetic friction?
  groups:
    Static:
    - Your shoe on the ground as you walk
    - A tyre that rolls without slipping
    - A crate that stays put on a ramp
    Kinetic:
    - A locked wheel that skids
    - A sledge gliding over snow
  reference_answer: Ask whether the two surfaces *slide* over each other. The shoe and the bottom of a rolling tyre
    stand still on the ground for a moment. Static friction can be larger, so brakes with ABS keep the wheels from
    skidding.
  difficulty: 4
- key: friction-transfer-1
  concept: friction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program for a self-driving car must know how soon it can stop. The car drives at 20 m/s. Braking is
    limited by friction with $\mu = 0.5$, and $g = 10$ N/kg. How many seconds does it take at least to stop on a
    level road?
  answer: 4
  tolerance: 0.01
  unit: s
  reference_answer: The largest friction is $0.5 \cdot mg$, so $a = 0.5 \times 10 = 5$ m/s², and $20 / 5 = 4$ s.
    The mass cancels, so the program does not need to know how many people are in the car. But it does need to notice
    ice, where $\mu$ may be 0.1.
  difficulty: 4
---

## Heavy is not the same as massive {#weight-and-mass}
<!-- locator: Idea 1 -->
<!-- concept: weight-and-mass -->
<!-- level: beginner -->

Take a bowling ball to the Moon. It becomes much easier to lift. But kick it, and it hurts your foot just as much.

- **Mass** is how much stuff there is. It is the same everywhere.
- **Weight** is how hard gravity pulls on that stuff. It depends on where you are.

Mass is measured in kilograms and weight in newtons. On Earth, each kilogram is pulled with about 10 newtons.

<!-- level: intermediate -->

Weight is a force: $W = mg$. On Earth $g \approx 9.8$ N/kg, and on the Moon about 1.6 N/kg.

A 10 kg box weighs 98 N on Earth and 16 N on the Moon. Its mass is 10 kg in both places.

Why do heavy and light things fall together? A heavier object is pulled harder, but it has more mass to move, in exactly the same proportion:

$$
a = \frac{F}{m} = \frac{mg}{m} = g
$$

The mass cancels. A feather falls slowly because of air, not because it is light. On the Moon, with no air, a hammer and a feather dropped together land together.

<!-- level: advanced -->

Two different ideas are hiding in the letter $m$. **Inertial mass** resists acceleration, and **gravitational mass** feels gravity. Nothing in Newton's theory says they must be equal, yet experiments agree to about one part in $10^{15}$. Einstein took the equality as a clue. If all things fall alike, then gravity cannot be told apart locally from acceleration, and that principle leads to general relativity.

Newton's law of gravitation, $F = GMm/r^2$, gives $g = GM/r^2$. At 400 km up, $g$ is still almost 90 per cent of its value at the ground. Astronauts there float not because gravity is absent but because they and their craft are falling together. Nothing presses on them, so they have no **apparent** weight.


## The force that says no {#friction}
<!-- locator: Idea 2 -->
<!-- concept: friction -->
<!-- level: beginner -->

Try to push a heavy sofa. You push a little, and nothing happens. You push harder: still nothing. Then suddenly it slides, and it is easier to keep it moving than it was to start it.

Friction was matching your push, up to a limit. Beyond that limit it could not hold any longer.

Friction depends mostly on two things: how rough the pair of surfaces is, and how hard they are pressed together. It is not always a nuisance. Without it you could not walk or hold a cup.

<!-- level: intermediate -->

There are two kinds:

- **Static** friction acts when surfaces are not sliding. It takes whatever value prevents sliding, up to a maximum of $\mu_s N$.
- **Kinetic** friction acts during sliding, with a roughly constant size $\mu_k N$.

$N$ is the normal force, which on level ground (with no other vertical push) equals the weight. $\mu$ is a number that depends on the pair of surfaces. Usually $\mu_k < \mu_s$.

Take a 20 kg crate with $\mu_s = 0.5$ and $g = 10$ N/kg. The maximum static friction is $0.5 \times 200 = 100$ N. If you push with 60 N, it does not move, and friction is **60 N**, not 100. If you push with 120 N, it slides.

<!-- level: advanced -->

The simple law has a surprising feature: the area of contact does not appear in it. Real surfaces touch only at tiny high points. Pressing harder flattens them, so the **true** contact area grows with $N$, however large the visible area is.

It is an empirical rule, not a fundamental law. It fails for sticky, very soft or lubricated surfaces. Racing tyres are wide partly because rubber does not obey it.

On a slope tilted slowly, sliding begins when $mg\sin\theta = \mu_s mg\cos\theta$, that is when $\tan\theta = \mu_s$. The mass cancels, so tilting a plank is an easy way to measure $\mu_s$.

Friction opposes **relative** sliding, not motion as such. When you walk, your foot tries to slip backwards, so static friction pushes you forwards.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Apollo 15 hammer and feather drop](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html), NASA: heavy and light falling together on the Moon.
- [Friction](https://phet.colorado.edu/en/simulations/friction) from PhET: a close look at two surfaces rubbing.
