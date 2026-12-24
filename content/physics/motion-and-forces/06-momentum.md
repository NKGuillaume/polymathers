---
slug: momentum
title: Momentum and collisions
objectives:
- Use impulse to explain how padding protects
- Predict motion after a collision or a push
concepts:
- impulse-and-momentum
- momentum-conservation
exercises:
- key: impulse-and-momentum-recall-1
  concept: impulse-and-momentum
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is momentum?
  options:
  - text: Mass times velocity
    correct: true
  - text: Mass times acceleration
    note: That is net force.
  - text: Force times distance
    note: That is work.
  reference_answer: $p = mv$. It has a direction, because velocity does.
  difficulty: 1
- key: impulse-and-momentum-recall-2
  concept: impulse-and-momentum
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an impulse change?
  options:
  - text: An object's momentum
    correct: true
  - text: An object's mass
    note: A push does not alter how much matter there is.
  - text: The strength of gravity on the object
    note: Impulse is a force acting for a time. It alters motion, not gravity.
  reference_answer: $F\,\Delta t = \Delta p$.
  difficulty: 1
- key: impulse-and-momentum-apply-1
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 0.4 kg football at rest is kicked and leaves at 25 m/s. The foot is in contact for 0.02 s. What is the
    average force?
  answer: 500
  tolerance: 1
  unit: N
  reference_answer: The change in momentum is 0.4 × 25 = 10 kg·m/s, and 10 / 0.02 = 500 N.
  difficulty: 2
- key: impulse-and-momentum-apply-2
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 0.5 kg ball hits a wall at 6 m/s and bounces straight back at 4 m/s. What is the size of its change
    in momentum?
  answer: 5
  tolerance: 0.01
  unit: kg·m/s
  reference_answer: The velocity changes from +6 to -4, a change of 10 m/s. 0.5 × 10 = 5 kg·m/s. Reversing takes
    more impulse than just stopping.
  difficulty: 3
- key: momentum-conservation-recall-1
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is the total momentum of a group of objects conserved?
  options:
  - text: When no net external force acts on them
    correct: true
  - text: Only when they do not touch each other
    note: Forces between them are internal and cancel in pairs, so collisions are fine.
  - text: Only when no kinetic energy is lost
    note: Momentum is conserved even when objects crumple or stick together.
  reference_answer: Internal forces come in equal and opposite pairs. Only outside forces can change the total.
  difficulty: 1
- key: momentum-conservation-recall-2
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two objects collide and stick together. What is conserved?
  options:
  - text: Momentum, but not kinetic energy
    correct: true
  - text: Kinetic energy, but not momentum
    note: It is the reverse. Sticking together always turns some kinetic energy into other forms.
  - text: Both momentum and kinetic energy
    note: Both are conserved only in perfectly elastic collisions, where objects bounce.
  reference_answer: 'This is a perfectly inelastic collision: momentum is unchanged, and some kinetic energy becomes
    heat and deformation.'
  difficulty: 1
- key: momentum-conservation-apply-1
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 2 kg trolley moving at 6 m/s hits a 4 kg trolley at rest. They stick together. How fast do they move?
  answer: 2
  tolerance: 0.01
  unit: m/s
  reference_answer: The total momentum is 12 kg·m/s and the total mass is 6 kg, so the speed is 2 m/s.
  difficulty: 2
- key: momentum-conservation-apply-2
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 50 kg skater and a 75 kg skater push off from rest on smooth ice. The 50 kg skater moves away at 3 m/s.
    How fast does the other one move?
  answer: 2
  tolerance: 0.01
  unit: m/s
  reference_answer: The total stays zero, so 50 × 3 = 75 × v, giving v = 2 m/s in the opposite direction.
  difficulty: 3
- key: momentum-conservation-connect-1
  concept: momentum-conservation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A bullet lodges in a wooden block hanging on a string, and the block swings up. Which plan gives the bullet's
    speed?
  options:
  - text: Momentum first, and then energy
    correct: true
  - text: Energy for the whole event
    note: Much of the bullet's kinetic energy becomes heat as it lodges, so its energy does not equal the energy
      of the swing.
  - text: Momentum for the whole event
    note: During the swing the string and gravity act from outside, so momentum is not conserved.
  reference_answer: 'The impact is brief and inelastic: momentum is conserved, kinetic energy is not. The swing
    afterwards has almost no friction: energy is conserved, momentum is not.'
  difficulty: 3
- key: impulse-and-momentum-do-1
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: order
  prompt: Momentum is mass × velocity. Put these in order, from the easiest to stop to the hardest.
  items:
  - A 1 kg ball at 2 m/s
  - A 1 kg ball at 10 m/s
  - A 50 kg person at 2 m/s
  - A 10,000 kg lorry at 2 m/s
  reference_answer: The momenta are 2, 10, 100 and 20,000 kg m/s.
  difficulty: 2
- key: impulse-and-momentum-do-2
  concept: impulse-and-momentum
  kind: check
  dimension: application
  format: sort
  prompt: You must lose the same momentum either way. Which make the force on you smaller?
  groups:
    Smaller force:
    - Bending your knees when you land
    - An airbag
    - Foam inside a helmet
    Bigger force:
    - Landing with straight legs
    - Hitting a hard dashboard
  reference_answer: Stretching the stop over more time makes the force smaller.
  difficulty: 2
- key: impulse-and-momentum-solve-3
  concept: impulse-and-momentum
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A 2 kg ball moving at 6 m/s is caught and stops in 0.5 s.
  text: Its momentum was {{12 kg m/s}}. All of it is lost in 0.5 s. So the average force was {{24 N}}. If the catch
    took longer, the force would be {{smaller}}.
  decoys:
  - 6 N
  - 3 kg m/s
  - bigger
  reference_answer: 2 × 6 = 12, and 12 ÷ 0.5 = 24. More time means less force for the same change.
  difficulty: 2
- key: momentum-conservation-do-1
  concept: momentum-conservation
  kind: check
  dimension: application
  format: blanks
  prompt: Two skaters stand still, then push off from each other.
  text: Before the push, the total momentum is {{zero}}. After it, one goes left and the other goes {{right}}. The
    total is {{still zero}}.
  decoys:
  - left as well
  - doubled
  - the heavier one's
  reference_answer: Left and right momentum cancel out exactly.
  difficulty: 2
- key: momentum-conservation-do-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: order
  prompt: Three pairs of skaters push off with the same momentum, 60 kg m/s each. Put these skaters in order, from
    the slowest to the fastest.
  items:
  - The 120 kg skater
  - The 60 kg skater
  - The 30 kg skater
  reference_answer: 'With the same momentum, less mass needs more speed: 0.5, 1 and 2 m/s.'
  difficulty: 2
- key: momentum-conservation-solve-3
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A 60 kg skater and a 30 kg skater push off from rest. Find the wrong line and fix it.
  lines:
  - Total momentum before = 0
  - The 60 kg skater moves left at 1 m/s
  - The 30 kg skater moves right at 1 m/s
  - Total momentum after = 0
  wrong: 2
  fix: The 30 kg skater moves right at 2 m/s
  decoys:
  - The 30 kg skater moves left at 2 m/s
  - The 30 kg skater stays still
  reference_answer: 'The left momentum is 60 × 1 = 60, so the right must be 60 too: 30 × 2.'
  difficulty: 2
- key: impulse-and-momentum-distinguish-1
  concept: impulse-and-momentum
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two balls of 0.2 kg hit a wall at 10 m/s. Ball A sticks to it. Ball B bounces straight back at 10 m/s.
  text: |-
    The momentum of A changes by {{2 kg m/s}}.

    The momentum of B changes by {{4 kg m/s}}.

    So the wall gives ball B {{twice}} the impulse.
  decoys:
  - 0 kg m/s
  - half
  replies:
  - piece: 0 kg m/s
    gap: 2
    note: 'The speed is the same, but the direction is not: from $+10$ to $-10$ m/s.'
  - piece: half
    gap: 3
    note: B must first be stopped, like A, and then sent back.
  reference_answer: A changes by $0.2 \times 10$ and B by $0.2 \times 20$. Momentum has a direction. Bouncing back
    takes stopping and then starting again.
  difficulty: 3
- key: impulse-and-momentum-transfer-1
  concept: impulse-and-momentum
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A phone of 0.2 kg hits the floor at 5 m/s and stops in 0.001 s. The average net force on it is 1,000 N.
    In a soft case, it takes 0.01 s to stop. What is the average net force then?
  answer: 100
  tolerance: 0.5
  unit: N
  reference_answer: The momentum of 1 kg m/s must go in both cases. $1 / 0.01 = 100$ N, a tenth of the force. The
    case does not absorb the fall by being strong. It gives the phone more time.
  difficulty: 3
- key: momentum-conservation-distinguish-1
  concept: momentum-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A 1 kg trolley at 4 m/s hits another 1 kg trolley at rest, without friction. Here are some results. Check
    the momentum, and then the kinetic energy.
  groups:
    Momentum and kinetic energy are kept:
    - The first stops, the second moves at 4 m/s
    Only momentum is kept:
    - Both move on at 2 m/s
    - The first moves on at 1 m/s, the second at 3 m/s
    Impossible:
    - The first stops, the second moves at 2 m/s
    - Both move on at 4 m/s
  reference_answer: 'Before, the momentum is 4 kg m/s and the kinetic energy is 8 J. Both at 2 m/s have 4 J, and
    1 with 3 m/s has 5 J: the rest became warmth. The last two have a momentum of 2 and of 8 kg m/s.'
  difficulty: 4
- key: momentum-conservation-transfer-1
  concept: momentum-conservation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An astronaut floats at rest, out of reach of the station. Without the tool in their hand, their mass with
    the suit is 100 kg. They throw the tool, 2 kg, away from the station at 10 m/s. How fast do they move towards
    the station?
  answer: 0.2
  tolerance: 0.001
  unit: m/s
  reference_answer: 'The total stays zero: $100 \times v = 2 \times 10$, so $v = 0.2$ m/s. The station may be 60
    m away, and then it takes 5 minutes. A rocket works in the same way: it throws away gas.'
  difficulty: 4
---

## Hard to stop {#impulse-and-momentum}
<!-- locator: Idea 1 -->
<!-- concept: impulse-and-momentum -->
<!-- level: beginner -->

Would you rather stop a rolling tennis ball or a rolling lorry, both at walking pace? A slow pea, or a fast one?

Momentum measures how hard something is to stop. It is mass × velocity.

To take the momentum away you need a force for a time. You can use a big force briefly or a small force for longer.

That is why you bend your knees when you land. You stop just the same, but more slowly, so the force on your legs is smaller. Airbags, helmets and packing foam all do this job: they stretch the time.

<!-- level: intermediate -->

**Momentum** is $p = mv$, in kg·m/s, with the direction of the velocity.

**Impulse** is force × time, and it equals the change in momentum:

$$
F\,\Delta t = m\,\Delta v
$$

This is the second law rearranged. In a crash the change in momentum is fixed, because you go from your speed to zero whatever happens. What a designer can change is $\Delta t$. Ten times the stopping time means a tenth of the average force.

Take care with bounces. A 0.2 kg ball that hits a wall at 10 m/s and comes back at 10 m/s changes its velocity by **20** m/s, not 0, so its momentum changes by 4 kg·m/s.

<!-- level: advanced -->

Momentum and kinetic energy are different answers to "how much motion?". Momentum, $mv$, is a vector and measures force × time. Kinetic energy, $\frac{1}{2}mv^2 = p^2/2m$, is a scalar and measures force × distance.

Two objects with equal momentum need the same force for the same time to stop, but the lighter one has more kinetic energy and travels further while stopping. This is why, when a rifle recoils, the bullet and the rifle have equal and opposite momentum, but the bullet carries nearly all of the kinetic energy.

For a force that varies, impulse is $\int F\,dt$, the area under the force-time graph. Impacts have tall, narrow peaks. Injury depends on the height of the peak and how long it lasts, so good padding aims for a low, flat curve.


## The total stays the same {#momentum-conservation}
<!-- locator: Idea 2 -->
<!-- concept: momentum-conservation -->
<!-- level: beginner -->

Two skaters stand still, face to face, and push off. One glides left and the other right. Before the push, the total momentum was zero. Afterwards one has "left" momentum and the other an equal amount of "right". The total is still zero.

The lighter skater goes faster. Less mass needs more speed to match.

The same bookkeeping works for a rocket. It throws gas backwards, so it goes forwards. It does not need any air to push against.

<!-- level: intermediate -->

In a collision each object pushes the other equally hard, in opposite directions, for the same time. So whatever momentum one gains, the other loses. If no net outside force acts:

$$
m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2'
$$

A 3 kg trolley moving at 4 m/s hits a 1 kg trolley at rest, and they stick together. Before, the total is 12 kg·m/s. After, $4v = 12$, so $v = 3$ m/s.

Kinetic energy went from 24 J to 18 J. The missing 6 J became heat, sound and bending. Momentum is conserved in **every** collision. Kinetic energy is conserved only in perfectly elastic ones.

<!-- level: advanced -->

What counts as an outside force depends on where you draw the boundary. A falling ball's momentum is not conserved, since the Earth pulls it. Include the Earth and the total is constant: the planet recoils, unmeasurably.

During a brief impact, even with friction present, momentum is conserved to a good approximation, because the collision forces are enormous compared with the others for that instant. Investigators use this to work back from skid marks to the speeds before a crash.

Viewed from the **centre of mass**, total momentum is zero, and every collision looks simple. In an elastic one the speeds are unchanged and only the directions turn. In a perfectly inelastic one everything stops.

By Noether's theorem momentum is conserved because the laws of physics are the same everywhere in space, just as energy is conserved because they are the same at all times.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) from PhET: change the masses and speeds, and check the totals.
- [The Feynman Lectures on Physics, volume I, chapter 10](https://www.feynmanlectures.caltech.edu/I_10.html): conservation of momentum. Free to read online.
