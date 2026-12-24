---
slug: work-and-energy
title: Work and energy
objectives:
- Work out the work done by a force
- Follow energy from one form to another
concepts:
- work
- energy-conservation
exercises:
- key: work-recall-1
  concept: work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is work, in physics?
  options:
  - text: Energy transferred by a force acting over a distance
    correct: true
  - text: Any effort that makes you tired
    note: Holding a weight still is tiring, but no work is done on it.
  - text: The rate at which energy is used
    note: That is power.
  reference_answer: $W = Fd$ for a force along the motion.
  difficulty: 1
- key: work-recall-2
  concept: work
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a force do no work on a moving object?
  options:
  - text: When it is at right angles to the motion
    correct: true
  - text: When it is opposite to the motion
    note: It then does negative work, taking energy from the motion.
  - text: When the object moves at a steady speed
    note: The net work is then zero, but individual forces can still do work.
  reference_answer: Only the part of the force along the motion does work. At a right angle there is none.
  difficulty: 1
- key: work-apply-1
  concept: work
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You pull a sledge 40 m along level snow with a horizontal force of 25 N. How much work do you do?
  answer: 1000
  tolerance: 1
  unit: J
  reference_answer: 'The force and the motion are in the same direction: 25 × 40 = 1,000 J.'
  difficulty: 2
- key: work-apply-2
  concept: work
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lift raises a 500 kg load by 12 m in 20 s at a steady speed. Using $g = 10$ N/kg, what power is delivered
    to the load?
  answer: 3000
  tolerance: 5
  unit: W
  reference_answer: The force equals the weight, 5,000 N. The work is 5,000 × 12 = 60,000 J, and 60,000 / 20 = 3,000
    W.
  difficulty: 3
- key: energy-conservation-recall-1
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does conservation of energy say?
  options:
  - text: The total amount of energy never changes
    correct: true
  - text: Energy should be saved, as it runs out
    note: That is everyday advice about useful fuels. The physical law is about the total.
  - text: Kinetic energy stays the same
    note: One form can shrink while another grows. Only the total is fixed.
  reference_answer: Energy changes form and place, but the total is constant.
  difficulty: 1
- key: energy-conservation-recall-2
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A ball falls freely. What happens to its energy on the way down?
  options:
  - text: Potential energy becomes kinetic
    correct: true
  - text: Kinetic energy becomes potential
    note: That happens on the way up.
  - text: Its total energy increases as it speeds up
    note: Its kinetic energy grows, but only by as much as its potential energy shrinks.
  reference_answer: Height is lost and speed is gained, with the same total.
  difficulty: 1
- key: energy-conservation-apply-1
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A roller coaster car starts from rest and drops 20 m with negligible friction. Using $g = 10$ N/kg, how
    fast is it going at the bottom?
  answer: 20
  tolerance: 0.1
  unit: m/s
  reference_answer: $v = \sqrt{2gh} = \sqrt{2 \times 10 \times 20} = \sqrt{400} = 20$ m/s. The mass is not needed.
  difficulty: 2
- key: energy-conservation-apply-2
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 2 kg block slides from rest down a rough slope, dropping 5 m, and arrives at 8 m/s. Using $g = 10$ N/kg,
    how much energy became thermal?
  answer: 36
  tolerance: 0.1
  unit: J
  reference_answer: It lost $mgh = 100$ J of potential energy and gained $\frac{1}{2} \times 2 \times 64 = 64$ J
    of kinetic energy. The other 36 J became thermal.
  difficulty: 3
- key: energy-conservation-connect-1
  concept: energy-conservation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A car's speed goes from 15 m/s to 45 m/s. With the same braking force, how does its stopping distance
    change?
  options:
  - text: It becomes nine times longer
    correct: true
  - text: It becomes three times longer
    note: That would hold if kinetic energy grew in step with speed. It grows with the square of speed.
  - text: It becomes six times longer
    note: Adding the factors is not the rule. Three times the speed means $3^2$ times the energy.
  reference_answer: The brakes must do work equal to the kinetic energy. Three times the speed is nine times the
    energy, and the same force needs nine times the distance.
  difficulty: 3
- key: work-do-1
  concept: work
  kind: check
  dimension: application
  format: sort
  prompt: Is work done on the box?
  groups:
    Work is done:
    - Lifting it onto a shelf
    - Pushing it across the floor
    No work is done:
    - Holding it still for an hour
    - Pushing it against a wall when it does not move
  reference_answer: Work needs a force and movement in the direction of the force. Feeling tired does not count.
  difficulty: 2
- key: work-do-2
  concept: work
  kind: check
  dimension: application
  format: blanks
  prompt: You lift a box that weighs 10 N onto a shelf 2 m high.
  text: Work = {{force}} × {{distance}} = {{20 J}}
  decoys:
  - time
  - 5 J
  - 12 J
  reference_answer: 10 × 2 = 20 joules. Twice the height would be twice the work.
  difficulty: 2
- key: work-solve-3
  concept: work
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A box that weighs 100 N goes up a 4 m ramp to a height of 1 m, with no friction. Find the wrong line and
    fix it.
  lines:
  - Lifting it straight up takes 100 N × 1 m = 100 J
  - Up the ramp takes the same work, 100 J
  - So the push along the ramp is 100 N
  - The ramp swaps force for distance
  wrong: 2
  fix: So the push along the ramp is 25 N
  decoys:
  - So the push along the ramp is 400 N
  - So the push along the ramp is 4 N
  reference_answer: 100 J spread over 4 m is 25 N. You push less hard, but for four times as far.
  difficulty: 2
- key: energy-conservation-do-1
  concept: energy-conservation
  kind: check
  dimension: application
  format: order
  prompt: You lift a ball and let it go. Follow the energy.
  items:
  - Your muscles give energy to the ball
  - It is stored as height energy at the top
  - It turns into motion energy as the ball falls
  - It spreads out as warmth after the ball has stopped bouncing
  reference_answer: The total never changes. It only moves from one pocket to another.
  difficulty: 2
- key: energy-conservation-do-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: blanks
  prompt: A ball has 50 J of height energy at the top of its fall. There is no air resistance.
  text: Halfway down, it has {{25 J}} of height energy and 25 J of motion energy. Just before the ground, it has
    {{50 J}} of motion energy. The total was always the same, so none was {{lost}}.
  decoys:
  - 100 J
  - 0 J
  - stored
  reference_answer: Height energy falls evenly with height, and the motion energy makes up the difference.
  difficulty: 2
- key: energy-conservation-solve-3
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line in this account is wrong. Find it and fix it.
  lines:
  - A swing starts high, with height energy.
  - At the bottom, most of it is motion energy.
  - In the end the swing stops, so the energy is gone.
  - The total amount never changed.
  wrong: 2
  fix: In the end the swing stops, and the energy has become warmth.
  decoys:
  - In the end the swing stops, so the energy went back into height.
  - In the end the swing stops, so new energy is made.
  reference_answer: Air and friction turn the motion into a little warmth. It is hard to collect again, but it has
    not vanished.
  difficulty: 2
- key: work-distinguish-1
  concept: work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A force *adds* energy if it points along the motion, and *takes* energy if it points against it. What
    does each force do?
  groups:
    Adds energy:
    - Gravity, on a falling ball
    - The push of a hand that starts a trolley
    Takes energy:
    - Gravity, on a ball going up
    - Friction, on a sliding box
    Neither:
    - The table's upward push, on a ball rolling across it
  reference_answer: 'The same force can do both: gravity gives energy to a falling ball and takes it from a rising
    one. A force at a right angle to the motion does no work.'
  difficulty: 4
- key: work-transfer-1
  concept: work
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: The battery of a phone stores 36,000 J. Playing a film uses 2 W, that is 2 J in each second. For how many
    **hours** can the phone play?
  answer: 5
  tolerance: 0.01
  unit: hours
  reference_answer: $36{,}000 / 2 = 18{,}000$ s, and that is 5 hours. Power says how fast energy is used. The same
    store lasts twice as long if a better program needs only half the power.
  difficulty: 3
- key: energy-conservation-distinguish-1
  concept: energy-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two smooth slides without friction start at the same height and end on the ground. One is steep, the other
    long and gentle. Two children start from rest at the same moment. How do they arrive?
  options:
  - text: The one on the steep slide is faster at the bottom
    note: That child speeds up more quickly, but over a shorter way.
  - text: At the same time and with the same speed
    note: One of the two things is equal. Which one does energy tell you about?
  - text: With the same speed, but at different times
    correct: true
  reference_answer: Both turn the same $mgh$ into $\frac{1}{2}mv^2$, so the speed is the same. Energy says nothing
    about how *long* it takes. For this you need the forces, and the steep slide is quicker.
  difficulty: 4
- key: energy-conservation-transfer-1
  concept: energy-conservation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A server in a computer centre takes in 500 W of electrical power all day. It lifts nothing and stores
    no energy. How many watts of heat must the cooling carry away?
  answer: 500
  tolerance: 1
  unit: W
  reference_answer: Energy does not vanish, so all 500 W come out again as warmth. Calculating leaves no energy
    in the results. This is why computer centres are often built in cool places, and why cooling is a large part
    of their cost.
  difficulty: 3
---

## Force over a distance {#work}
<!-- locator: Idea 1 -->
<!-- concept: work -->
<!-- level: beginner -->

In physics, "work" means moving something with a force. Lift a box onto a shelf and you have done work on it. Hold it still for an hour and you have done none *on the box*, however tired you are.

Work = force × distance moved in the direction of the force.

Lifting 10 newtons by 2 metres is 20 joules of work. Do it for twice the height and it is twice the work.

A ramp lets you use less force, but over a longer distance. The work comes out the same if there is no friction.

<!-- level: intermediate -->

Work is energy transferred by a force: $W = Fd\cos\theta$, where $\theta$ is the angle between the force and the motion.

- Same direction: $W = Fd$, positive. The object gains energy.
- At right angles: $W = 0$. Carrying a bag across a level room at a steady speed, your upward force does no work on it.
- Opposite: $W = -Fd$. Friction on a sliding box takes energy away from its motion.

The unit is the joule: 1 J = 1 N·m.

**Power** is how fast work is done, $P = W/t$, in watts. Walking and running up the same stairs take the same work against gravity. Running takes more power.

<!-- level: advanced -->

When the force varies, work is the area under a graph of force against position, $W = \int F\,dx$. For a spring with $F = kx$ this gives $\frac{1}{2}kx^2$.

The **work-energy theorem** says that the net work on an object equals its change in kinetic energy. It follows from the second law: $\int m\frac{dv}{dt}\,dx = \int mv\,dv = \frac{1}{2}mv^2 - \frac{1}{2}mv_0^2$.

Why do you tire when holding a box still? Muscle fibres repeatedly contract and relax, doing tiny amounts of internal work that end up as heat. The physics definition is about energy given to the box, and that is zero.

A force that always acts at right angles to the motion changes direction but never speed. The magnetic force on a charged particle is one such force.


## It never disappears {#energy-conservation}
<!-- locator: Idea 2 -->
<!-- concept: energy-conservation -->
<!-- level: beginner -->

Energy is like money. It moves from one pocket to another, but the total stays the same.

Lift a ball and you put energy in its "height" pocket. Drop it, and that energy moves to its "motion" pocket. At the bottom it is all motion.

And when it stops bouncing? The energy has not vanished. It has spread out as a little warmth in the ball, the floor and the air. It is hard to collect again, but it is all still there.

<!-- level: intermediate -->

The forms you will meet most:

- **Kinetic** energy, of motion: $\frac{1}{2}mv^2$
- **Gravitational potential** energy, of height: $mgh$
- **Thermal** energy, of warmth

Without friction, $mgh + \frac{1}{2}mv^2$ stays the same. Something dropped from rest at height $h$ arrives with

$$
mgh = \tfrac{1}{2}mv^2 \quad\Rightarrow\quad v = \sqrt{2gh}
$$

The mass cancels, and so does the path. A smooth slide of any shape gives the same final speed for the same drop.

With friction the total is still conserved, but part of it becomes thermal.

Speed is squared, so doubling a car's speed gives it **four** times the kinetic energy, and about four times the braking distance.

<!-- level: advanced -->

Potential energy belongs to a system (ball and Earth), not to the ball, and only differences in it matter, so you can put $h = 0$ wherever you like. It can be defined only for **conservative** forces, for which the work done does not depend on the path. Friction is not one of them.

"Losing" energy means that it becomes disordered. The first law of thermodynamics says that the total is constant. The second says that energy tends to spread out, which is why a ball never gathers warmth from the floor and leaps up, although energy would allow it. When people speak of using up energy, it is usefulness that they are running out of.

At the deepest level conservation comes from symmetry. Noether's theorem shows that because the laws of physics do not change with time, there must be a conserved quantity, and that quantity is energy.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Energy Skate Park](https://phet.colorado.edu/en/simulations/energy-skate-park) from PhET: watch kinetic, potential and thermal energy trade places.
- [The Feynman Lectures on Physics, volume I, chapter 4](https://www.feynmanlectures.caltech.edu/I_04.html): conservation of energy, told through a child's blocks. Free to read online.
