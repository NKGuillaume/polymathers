---
slug: force-mass-acceleration
title: Force, mass and acceleration
objectives:
- Use $F_{net} = ma$ in both directions
- Pick out the two forces in an action and reaction pair
concepts:
- newtons-second-law
- action-reaction
exercises:
- key: newtons-second-law-recall-1
  concept: newtons-second-law
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: If the net force on an object doubles and its mass stays the same, what doubles?
  options:
  - text: Its acceleration
    correct: true
  - text: Its velocity
    note: Force sets how quickly velocity changes, not the velocity itself.
  - text: Its inertia
    note: Inertia is measured by mass, which has not changed.
  reference_answer: $a = F_{net}/m$, so acceleration is proportional to net force.
  difficulty: 1
- key: newtons-second-law-recall-2
  concept: newtons-second-law
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A constant net force pushes a trolley forward. What happens to its speed?
  options:
  - text: It keeps increasing
    correct: true
  - text: It stays constant
    note: Constant speed needs zero net force.
  - text: It increases, then levels off
    note: That happens when resistance grows to match the push. Here the net force itself is constant.
  reference_answer: Constant net force means constant acceleration, so the speed rises steadily.
  difficulty: 1
- key: newtons-second-law-apply-1
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 1,200 kg car's engine pushes it forward with 4,000 N. Resistance is 1,000 N. What is its acceleration?
  answer: 2.5
  tolerance: 0.01
  unit: m/s²
  reference_answer: The net force is 3,000 N, and 3,000 / 1,200 = 2.5 m/s².
  difficulty: 2
- key: newtons-second-law-apply-2
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 0.5 kg ball goes from rest to 20 m/s while in contact with a bat for 0.01 s. What is the average net
    force on it?
  answer: 1000
  tolerance: 1
  unit: N
  reference_answer: The acceleration is 20 / 0.01 = 2,000 m/s². The force is 0.5 × 2,000 = 1,000 N.
  difficulty: 3
- key: action-reaction-recall-1
  concept: action-reaction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A hammer hits a nail with 300 N. What does the nail do to the hammer?
  options:
  - text: Pushes back with 300 N
    correct: true
  - text: Pushes back with less than 300 N, since it moves
    note: The two forces are always equal, whichever object moves.
  - text: Nothing, because it is not alive
    note: Forces come in pairs between any two objects. Neither has to be active.
  reference_answer: By the third law the two forces are equal and opposite.
  difficulty: 1
- key: action-reaction-recall-2
  concept: action-reaction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do the two forces in an action and reaction pair not cancel?
  options:
  - text: They act on different objects
    correct: true
  - text: One of them is slightly larger
    note: They are exactly equal.
  - text: They happen one after the other
    note: They exist at the same moment and end together.
  reference_answer: Cancelling happens only among forces on one object.
  difficulty: 1
- key: action-reaction-apply-1
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A book rests on a table. Which force is the third-law partner of the book's weight?
  options:
  - text: The book's pull on the Earth
    correct: true
  - text: The table's push up on the book
    note: That also acts on the book. Partners act on two different objects.
  - text: The book's push down on the table
    note: That is the partner of the table's push on the book.
  reference_answer: 'The weight is the Earth pulling the book. Swap the two objects: the book pulls the Earth.'
  difficulty: 2
- key: action-reaction-apply-2
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A 60 kg skater pushes a 40 kg skater with 120 N. Both were at rest on smooth ice. What is the size of
    the 60 kg skater's acceleration?
  answer: 2
  tolerance: 0.01
  unit: m/s²
  reference_answer: The 40 kg skater pushes back with 120 N. So $a = 120 / 60 = 2$ m/s², in the opposite direction
    to the push.
  difficulty: 3
- key: newtons-second-law-connect-1
  concept: newtons-second-law
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You stand on bathroom scales in a lift. When does the reading exceed your usual weight?
  options:
  - text: When the lift accelerates upward
    correct: true
  - text: Whenever the lift is moving up
    note: At a steady speed the forces balance and the reading is normal.
  - text: When the lift slows down while going up
    note: The acceleration is then downward, so the scales push less and the reading drops.
  reference_answer: The scales show how hard they push you, which by the third law is how hard you push them. To
    accelerate upwards, their push must exceed your weight.
  difficulty: 3
- key: newtons-second-law-do-1
  concept: newtons-second-law
  kind: check
  dimension: application
  format: blanks
  prompt: A push of 10 N acts on a 2 kg trolley.
  text: Acceleration is {{force}} divided by {{mass}}. So a = 10 ÷ 2 = {{5 m/s²}}.
  decoys:
  - 20 m/s²
  - speed
  - weight
  reference_answer: The same force on 10 kg would give only 1 m/s².
  difficulty: 2
- key: newtons-second-law-do-2
  concept: newtons-second-law
  kind: check
  dimension: application
  format: order
  prompt: The same push acts on four trolleys. Put them in order, from the smallest acceleration to the biggest.
  items:
  - A full trolley, 40 kg
  - A half-full trolley, 20 kg
  - An empty trolley, 10 kg
  - A toy trolley, 1 kg
  reference_answer: More mass means less acceleration for the same force.
  difficulty: 2
- key: newtons-second-law-solve-3
  concept: newtons-second-law
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A 4 kg box is pushed with 30 N against 10 N of friction. Find the wrong line and fix it.
  lines:
  - Push = 30 N
  - Friction = 10 N, the other way
  - Net force = 40 N
  - a = net force ÷ mass, with mass 4 kg
  wrong: 2
  fix: Net force = 20 N
  decoys:
  - Net force = 30 N
  - Net force = 3 N
  reference_answer: 'Friction acts against the push, so subtract: 30 − 10 = 20 N. Then a = 20 ÷ 4 = 5 m/s².'
  difficulty: 2
- key: action-reaction-do-1
  concept: action-reaction
  kind: check
  dimension: application
  format: sort
  prompt: Find the partner of each force. What does the other half of the pair act on?
  groups:
    Acts on you:
    - You push a wall
    - Your foot pushes the ground
    Acts on the rocket:
    - The rocket pushes gas backwards
  reference_answer: The partner force always acts on whatever did the pushing.
  difficulty: 2
- key: action-reaction-do-2
  concept: action-reaction
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the law.
  text: When A pushes B, B pushes A {{equally hard}} in the {{opposite}} direction. The two forces act on {{different}}
    objects, so they do not cancel out.
  decoys:
  - a little less
  - same
  - heavier
  reference_answer: Forces cancel only when they act on the same object.
  difficulty: 2
- key: action-reaction-solve-3
  concept: action-reaction
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A lorry hits a small car. Find the wrong line and fix it.
  lines:
  - The lorry pushes the car.
  - The car pushes the lorry.
  - The lorry pushes harder, because it is heavier.
  - The car's motion changes more, because it has less mass.
  wrong: 2
  fix: Both pushes are equally strong.
  decoys:
  - The car pushes harder, because it is damaged more.
  - Only the lorry pushes.
  reference_answer: The forces are equal. The effects differ, because the same force gives a smaller mass a bigger
    acceleration.
  difficulty: 2
- key: newtons-second-law-distinguish-1
  concept: newtons-second-law
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Two trolleys have a mass of 2 kg each. A rolls at a steady 10 m/s. B stands still, and at this moment
    a net force of 4 N begins to act on it. Which has the larger acceleration now?
  options:
  - text: A, since it is much faster
    note: Its speed is large, but it does not change.
  - text: B
    correct: true
  - text: Neither, since B is not moving yet
    note: B's velocity is zero, but it is already changing.
  reference_answer: The net force on A is zero, so $a = 0$. For B, $a = 4 / 2 = 2$ m/s². Force goes with the change
    of the velocity, and not with the velocity.
  difficulty: 3
- key: newtons-second-law-transfer-1
  concept: newtons-second-law
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A small rocket has a mass of 1,000 kg, and its engine pushes with 15,000 N. After a while it has burnt
    500 kg of fuel, and the push is the same. It flies straight up, and $g = 10$ N/kg. Leave out the air. What is
    its acceleration now?
  answer: 20
  tolerance: 0.01
  unit: m/s²
  reference_answer: 'The mass is now 500 kg and the weight 5,000 N. The net force is 10,000 N, so $a = 10{,}000
    / 500 = 20$ m/s². At the start it was only $5000 / 1000 = 5$ m/s². Getting lighter helps twice: there is less
    to lift and less to speed up.'
  difficulty: 4
- key: action-reaction-distinguish-1
  concept: action-reaction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The two forces in each line are equal and opposite. Why?
  groups:
    They are a third-law pair:
    - The Earth pulls an apple, and the apple pulls the Earth
    - A tyre pushes the road, and the road pushes the tyre
    They balance on one object:
    - Gravity pulls a lamp down, and its cord pulls it up
    - Gravity pulls a book down, and the table pushes it up
  reference_answer: In a third-law pair, the two forces act on two different objects, and swapping the names gives
    the partner. The others act on the same object, and are equal only because it stays at rest.
  difficulty: 4
- key: action-reaction-transfer-1
  concept: action-reaction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A closed box stands on scales. A small drone in it takes off and hovers. What do the scales show now?
  options:
  - text: Only the weight of the box
    note: What holds the drone up? The air is pushed down, and it pushes on something else.
  - text: The same as before the drone took off
    correct: true
  - text: More than before, since the air is pushed down
    note: The push of the air equals the weight that the box carried before.
  reference_answer: To hover, the drone pushes the air down with a force equal to its weight, and the air passes
    this on to the floor of the box. The drone has not got rid of its weight. It now rests on the air and not on
    the floor.
  difficulty: 4
---

## How much it changes {#newtons-second-law}
<!-- locator: Idea 1 -->
<!-- concept: newtons-second-law -->
<!-- level: beginner -->

Push an empty shopping trolley and it leaps forward. Give a full one the same push and it barely moves.

- More force: more acceleration.
- More mass: less acceleration.

That is the whole law. Acceleration is the force shared out over the mass:

$$
a = \frac{F}{m}
$$

A push of 10 newtons on 2 kilograms gives 5 m/s². The same push on 10 kilograms gives only 1 m/s².

<!-- level: intermediate -->

**Newton's second law**: $F_{net} = ma$, and the acceleration points the same way as the net force.

One newton is the net force that gives 1 kg an acceleration of 1 m/s².

Always use the **net** force. A 4 kg box is pushed with 30 N against 10 N of friction:

$$
a = \frac{30 - 10}{4} = 5 \text{ m/s}^2
$$

Using 30 N on its own would give the wrong answer.

The law links force to *change* in velocity, not to velocity. A constant net force gives a constant acceleration, so the speed keeps on growing. Doubling the force doubles the acceleration. It does not simply double the speed.

<!-- level: advanced -->

Newton wrote the law in terms of momentum: $\vec F_{net} = d\vec p/dt$. When mass is constant it becomes $m\vec a$. The momentum form is the one that survives into relativity, where $\vec F = m\vec a$ fails near the speed of light.

It is a vector law, so it can be applied to each direction independently, and it is an instantaneous one: remove the force and the acceleration vanishes at once, although the velocity stays.

For connected objects, choose your system well. Take two blocks tied together and pulled with force $F$. Treat them as one object and $a = F/(m_1 + m_2)$, since the tension is internal and drops out. Then apply the law to one block alone to find the tension.

The equation can predict only when you have a separate law for the force, such as gravity or a spring. Finding those laws is most of physics.


## You cannot push without being pushed {#action-reaction}
<!-- locator: Idea 2 -->
<!-- concept: action-reaction -->
<!-- level: beginner -->

Stand on a skateboard and push a wall. You roll backwards. You pushed the wall, but the wall pushed you.

Every push comes as a pair. Your foot pushes the ground backwards, and the ground pushes you forwards. That is how you walk. On ice your foot cannot push back on the ground, so the ground cannot push you.

The two pushes are always equally strong. They act on different things: one on the wall, one on you.

<!-- level: intermediate -->

**Newton's third law**: if A exerts a force on B, then B exerts an equal and opposite force on A.

To name the partner of any force, swap the two objects:

- "The Earth pulls the apple down" pairs with "the apple pulls the Earth up".
- "The bat pushes the ball" pairs with "the ball pushes the bat".

The two forces never cancel, because they act on **different** objects. Only forces on the same object can balance.

Equal forces do not mean equal effects. When a lorry hits a car, each feels the same size of force. The car has much less mass, so it accelerates much more, and its passengers come off worse.

<!-- level: advanced -->

The weight of a book and the table's push on it are equal and opposite, but they are **not** a third-law pair. Both act on the book, and they are different kinds of force. The partner of the book's weight is the book's gravitational pull on the whole Earth. The partner of the table's push is the book's push on the table. In an accelerating lift the first two are no longer equal, whereas third-law pairs always are.

How can a horse pull a cart, if the cart pulls back equally? Look at one object at a time. The cart moves because the horse's pull on it exceeds the friction on it. The horse moves because the ground's push on its hooves exceeds the cart's pull.

The third law, applied to every pair in a system, is what makes total momentum constant.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Newton's laws in the Principia](https://plato.stanford.edu/entries/newton-principia/), Stanford Encyclopedia of Philosophy.
- [Forces and Motion: Basics](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) from PhET: push crates and watch the net force.
