---
slug: why-things-keep-moving
title: Why things keep moving
objectives:
- Explain why motion needs no force to continue
- Find the net force on an object
concepts:
- inertia
- net-force
exercises:
- key: inertia-recall-1
  concept: inertia
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an object do if no net force acts on it?
  options:
  - text: It keeps its present velocity
    correct: true
  - text: It slows down and stops
    note: Things around us slow down because friction acts on them. That is a net force.
  - text: It stays at rest
    note: Only if it was already at rest. If it was moving, it carries on moving.
  reference_answer: 'Newton''s first law: velocity changes only when there is a net force.'
  difficulty: 1
- key: inertia-recall-2
  concept: inertia
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What property of an object measures its inertia?
  options:
  - text: Its mass
    correct: true
  - text: Its speed
    note: A fast object and a slow one of equal mass are equally hard to accelerate.
  - text: Its weight
    note: Weight depends on gravity. In deep space an object is weightless but just as hard to shake.
  reference_answer: Mass measures resistance to a change in velocity.
  difficulty: 1
- key: inertia-apply-1
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A probe is far from any star, coasting at 5 km/s with its engine off. What force keeps it moving?
  options:
  - text: None is needed
    correct: true
  - text: The force left over from its engine
    note: Force is not stored in an object. It exists only while something pushes.
  - text: Its inertia
    note: Inertia is a property, not a force. It is the reason that no force is needed.
  reference_answer: With no net force the velocity stays at 5 km/s in a straight line.
  difficulty: 2
- key: inertia-apply-2
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You whirl a ball on a string in a circle and the string snaps. Looking from above, how does the ball move
    just afterwards?
  options:
  - text: Straight on, the way it was moving
    correct: true
  - text: Straight outward, away from the centre
    note: Nothing pushes it outward. It feels as if it pulls out only because you must pull it in.
  - text: In a curve that slowly straightens
    note: No memory of the circle remains. Without the string's pull, it does not turn at all.
  reference_answer: The string's inward pull was bending the path. Without it, the ball keeps the velocity it had,
    along the tangent.
  difficulty: 3
- key: net-force-recall-1
  concept: net-force
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the net force on an object?
  options:
  - text: The vector sum of the forces on it
    correct: true
  - text: The largest force acting on it
    note: The largest does not win outright. Smaller opposing forces reduce its effect.
  - text: The force that the object exerts
    note: Only forces acting on the object count towards its own net force.
  reference_answer: All the forces on the one object are added as vectors.
  difficulty: 1
- key: net-force-recall-2
  concept: net-force
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The forces on a moving object are balanced. What is it doing?
  options:
  - text: Moving at a constant velocity
    correct: true
  - text: Slowing to a stop
    note: Slowing requires a net force against the motion.
  - text: Speeding up steadily
    note: Speeding up requires a net force along the motion.
  reference_answer: Balanced means zero net force, so there is no change in velocity.
  difficulty: 1
- key: net-force-apply-1
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A crate is pushed to the right with 80 N. Friction of 35 N acts to the left. What is the net force, taking
    right as positive?
  answer: 45
  tolerance: 0.01
  unit: N
  reference_answer: 80 - 35 = 45 N to the right.
  difficulty: 2
- key: net-force-apply-2
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A parachutist falls at a steady 6 m/s. Their weight with the parachute is 900 N. How large is the air
    resistance?
  answer: 900
  tolerance: 0.5
  unit: N
  reference_answer: A steady velocity means zero net force, so the upward air resistance equals the weight, 900
    N.
  difficulty: 3
- key: net-force-connect-1
  concept: net-force
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You push a heavy box across the floor at a steady speed with 200 N. Then you push with 250 N. What happens?
  options:
  - text: It keeps speeding up
    correct: true
  - text: It moves at a new, higher steady speed
    note: That treats speed as set by force. A leftover force of 50 N keeps changing the velocity.
  - text: It carries on at the same speed
    note: At a steady speed 200 N was balancing friction. The extra 50 N is a net force.
  reference_answer: At a steady speed friction was 200 N. With 250 N the net force is 50 N forward, so the box accelerates
    for as long as you push that hard.
  difficulty: 3
- key: inertia-do-1
  concept: inertia
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the law of inertia.
  text: With no net force, a still object stays {{still}}, and a moving object keeps moving at the same {{velocity}}.
    What needs a cause is a {{change}}.
  decoys:
  - height
  - push
  - slowing by itself
  reference_answer: Motion does not run out. Something has to act to change it.
  difficulty: 2
- key: inertia-do-2
  concept: inertia
  kind: check
  dimension: application
  format: order
  prompt: You slide a book with the same push on four surfaces. Put them in order, from where it stops soonest to
    where it goes furthest.
  items:
  - Thick carpet
  - Wooden table
  - Ice
  - Perfectly smooth ice
  reference_answer: The less friction there is, the further it goes. With none at all, it would never stop.
  difficulty: 2
- key: inertia-solve-3
  concept: inertia
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line in this explanation is a common mistake. Find it and fix it.
  lines:
  - You push a book and let go.
  - The book slides across the table.
  - It stops because the push runs out.
  - On ice it would slide much further.
  wrong: 2
  fix: It stops because friction acts on it.
  decoys:
  - It stops because it is heavy.
  - It stops because moving things naturally rest.
  reference_answer: Nothing carries the push along with the book. Friction is a force, and it changes the motion.
  difficulty: 2
- key: net-force-do-1
  concept: net-force
  kind: check
  dimension: application
  format: sort
  prompt: Two forces act on a box. Does its velocity change?
  groups:
    No change:
    - 50 N left and 50 N right
    - 30 N up and 30 N down
    Changes:
    - 50 N left and 70 N right
    - 20 N right and 20 N right
  reference_answer: Only the force left over counts. Equal and opposite forces cancel out.
  difficulty: 2
- key: net-force-do-2
  concept: net-force
  kind: check
  dimension: application
  format: blanks
  prompt: In a tug of war, one team pulls left with 300 N and the other pulls right with 340 N.
  text: The net force is {{40 N}} to the {{right}}. So the rope {{speeds up}} that way.
  decoys:
  - 640 N
  - left
  - stays still
  reference_answer: 'Subtract forces that point opposite ways: 340 − 300 = 40. The rope goes with the stronger side.'
  difficulty: 2
- key: net-force-solve-3
  concept: net-force
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Put these boxes in order, from the smallest net force to the largest.
  items:
  - 60 N left and 60 N right
  - 10 N left and 30 N right
  - 20 N right only, plus 15 N right
  - 50 N left only
  reference_answer: The net forces are 0 N, 20 N, 35 N and 50 N. Forces the same way add, and opposite ones subtract.
  difficulty: 2
- key: inertia-distinguish-1
  concept: inertia
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is a net force acting?
  groups:
    No net force:
    - A puck gliding at a steady speed over smooth ice
    - A lamp hanging still from the ceiling
    There is a net force:
    - A car in a bend at a steady 50 km/h
    - A sprinter leaving the starting blocks
  reference_answer: Ask whether the velocity changes. Rest and steady motion in a straight line belong together.
    The car keeps its speed but not its direction.
  difficulty: 3
- key: inertia-transfer-1
  concept: inertia
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A game takes place in empty space, far from any star. A player says that the ships behave as if they were
    in water. Find the wrong rule and fix it.
  lines:
  - 'Engine on: change the velocity a little in each step.'
  - 'Engine off: let the velocity shrink to zero.'
  - 'In each step: add velocity × time to the position.'
  - 'To stop: turn the ship round and use the engine.'
  wrong: 1
  fix: 'Engine off: keep the velocity as it is.'
  decoys:
  - 'Engine off: set the velocity to zero at once.'
  - 'Engine off: let the velocity grow slowly.'
  replies:
  - piece: 'Engine off: set the velocity to zero at once.'
    note: This would be a sudden stop, and it needs a huge force.
  - piece: 'Engine off: let the velocity grow slowly.'
    note: Speeding up needs a force as well.
  reference_answer: Nothing rubs against a ship in space, so nothing slows it down. Without a force the velocity
    stays. To stop, a real ship has to push the other way.
  difficulty: 3
- key: net-force-distinguish-1
  concept: net-force
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the net force zero?
  groups:
    Zero:
    - A lift rising at a steady 2 m/s
    - A skydiver falling at a steady 50 m/s
    Not zero:
    - A ball at the highest point of its flight
    - A lift that starts to rise
  reference_answer: Look at the change of the velocity, and not at the velocity. The ball stands still for an instant,
    but gravity still pulls it, and nothing balances that. So its velocity goes on changing.
  difficulty: 3
- key: net-force-transfer-1
  concept: net-force
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Two drones carry a load by ropes. One pulls it to the north with 30 N, the other to the east with 40 N.
    What is the size of the net force from the two pulls?
  answer: 50
  tolerance: 0.01
  unit: N
  reference_answer: The pulls are at a right angle, so by Pythagoras $\sqrt{30^2 + 40^2} = 50$ N, pointing between
    north and east. Adding them to 70 N would be right only if both pulled the same way. Forces add like arrows.
  difficulty: 4
---

## Motion is not the thing to explain {#inertia}
<!-- locator: Idea 1 -->
<!-- concept: inertia -->
<!-- level: beginner -->

Slide a book across a table and it stops. It is natural to think that things stop when you stop pushing.

Now slide it on ice. It goes much further. On perfectly smooth ice, it would never stop.

So the book did not stop because your push ran out. It stopped because the table rubbed against it. Moving things keep moving. What needs explaining is why they *change*.

That stubbornness is called inertia. It is why you lurch forward when a bus brakes: the bus slows, and you carry on.

<!-- level: intermediate -->

**Newton's first law**: an object keeps the same velocity unless a net force acts on it.

"The same velocity" covers two cases that seem different but are not:

- at rest, staying at rest
- moving in a straight line at a steady speed, and continuing to do so

The commonest mistake in physics is to think that motion needs a force to keep it going. A puck gliding on ice has no forward force on it. Nothing from the hockey stick travels along with it. The push ended when contact ended.

Mass measures inertia. The more mass, the harder it is to change the velocity, whether you want to start the object, stop it or turn it.

<!-- level: advanced -->

For two thousand years the leading account, Aristotle's, held that motion on Earth needs a mover. Medieval thinkers improved it with **impetus**, an inner force that a thrown object carried and used up. Many students invent the same idea for themselves, because everyday life is full of friction. Galileo's insight was to imagine friction taken away.

The first law is not just the second law with $F = 0$. It says that there are frames of reference, called **inertial**, in which free objects move uniformly. In a braking bus, loose objects accelerate forwards with nothing pushing them: that frame is not inertial, and Newton's laws hold there only if you add fictitious forces.

The surface of the Earth rotates, so it is only approximately inertial. The error is small for a ball game and essential for weather systems.


## Add up the pushes {#net-force}
<!-- locator: Idea 2 -->
<!-- concept: net-force -->
<!-- level: beginner -->

In a tug of war, both teams pull hard and the rope does not move. There is plenty of force, but it cancels out.

What matters is what is left after the forces are added, with direction taken into account. This is the **net force**.

- 50 left and 50 right: nothing left over. The motion does not change.
- 50 left and 70 right: 20 to the right. The rope speeds up to the right.

A book on a table has two forces on it: gravity pulls down, and the table pushes up. They balance.

<!-- level: intermediate -->

To find the net force on an object:

1. Choose **one** object.
2. Draw every force acting **on** it: gravity, contact pushes, tension, friction.
3. Add them with signs, separately for each direction.

A lamp hangs from a cord. Gravity pulls it down with 20 N, and the cord pulls up with 20 N. The net force is 0, so its velocity does not change: it stays still.

A lift rising at a **steady** 2 m/s also has zero net force. The cable's pull equals the weight. It is tempting to say that the cable must pull harder because the lift is going up, but steady motion means balanced forces, whatever the direction.

<!-- level: advanced -->

Forces are vectors. For forces at an angle, split each into components and require $\sum F_x$ and $\sum F_y$ separately. A force $F$ at angle $\theta$ above the horizontal gives $F\cos\theta$ along it and $F\sin\theta$ up.

The table's push on a book is called the **normal force**. It is not "equal to the weight" by any law. It takes whatever value stops the surfaces passing through each other. Press down on the book and it grows. On a slope of angle $\theta$ it is $mg\cos\theta$. In a lift accelerating upwards it exceeds $mg$.

Balanced forces are not the same as rest. $\sum F = 0$ fixes the acceleration, not the velocity. A skydiver at terminal velocity has zero net force and is falling at more than 50 m/s.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hestenes, Wells and Swackhamer, "Force Concept Inventory", The Physics Teacher (1992): the study behind this lesson's traps.
- [Newton's Philosophiae Naturalis Principia Mathematica](https://plato.stanford.edu/entries/newton-principia/) in the Stanford Encyclopedia of Philosophy: what Newton set out to do.
