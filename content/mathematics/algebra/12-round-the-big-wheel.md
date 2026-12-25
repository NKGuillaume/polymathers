---
slug: round-the-big-wheel
title: Round the big wheel
objectives:
- Find a side or an angle of a right triangle with sine, cosine or tangent
- Read sine and cosine of any angle as a position on a circle
concepts:
- right-triangle-ratios
- unit-circle
exercises:
- key: right-triangle-ratios-recall-1
  concept: right-triangle-ratios
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the ratio.
  typed: true
  text: The sine of an angle is the {{opposite}} side divided by the {{hypotenuse}}.
  decoys:
  - adjacent
  - shortest side
  accept:
  - - Opposite
  - - Hypotenuse
    - hypothenuse
    - longest side
  replies:
  - piece: adjacent
    note: The adjacent side lies next to the angle. It belongs to the cosine.
  - piece: shortest side
    note: Which side is shortest does not matter. Ask where a side lies as seen from the angle.
  reference_answer: 'Sine: opposite over hypotenuse. Cosine: adjacent over hypotenuse.'
  difficulty: 1
- key: right-triangle-ratios-recall-2
  concept: right-triangle-ratios
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A right triangle has the sides 8, 15 and 17. Angle $A$ lies opposite the side 8. Write fractions such
    as 3/5.
  typed: true
  text: $\cos A$ is {{15/17}} and $\tan A$ is {{8/15}}.
  decoys:
  - 8/17
  - 15/8
  replies:
  - piece: 8/17
    note: This is opposite over hypotenuse, so it is the sine of $A$.
  - piece: 15/8
    note: The tangent is opposite over adjacent. Seen from $A$, the opposite side is 8.
  reference_answer: The longest side, 17, is the hypotenuse. The side 8 is opposite and the side 15 is adjacent.
  difficulty: 1
- key: right-triangle-ratios-apply-1
  concept: right-triangle-ratios
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A kite flies on a tight, straight string of 40 metres. The string makes an angle of $35^\circ$ with the
    ground. How high is the kite? Use $\sin 35^\circ \approx 0.574$, $\cos 35^\circ \approx 0.819$ or $\tan 35^\circ
    \approx 0.700$, and round to one decimal.
  answer: 23
  tolerance: 0.12
  unit: metres
  reference_answer: 'The string is the hypotenuse and the height is opposite the angle, so the sine fits: $40 \cdot
    0.574 = 22.96 \approx 23.0$.'
  difficulty: 2
- key: unit-circle-recall-1
  concept: unit-circle
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A point on the unit circle belongs to the angle $\theta$. Which function gives which coordinate?
  typed: true
  text: The first coordinate, across, is the {{cosine}} of the angle. The second, up, is its {{sine}}.
  decoys:
  - tangent
  - radius
  accept:
  - - Cosine
    - cos
    - Cos
  - - Sine
    - sin
    - Sin
  replies:
  - piece: tangent
    note: The tangent is up divided by across. It is not a coordinate of the point.
  - piece: radius
    note: The radius is always 1 here. It does not change with the angle.
  reference_answer: 'The point is $(\cos\theta, \sin\theta)$: across first, then up.'
  difficulty: 1
- key: unit-circle-recall-2
  concept: unit-circle
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Picture the unit circle and read the values.
  typed: true
  text: $\cos 180^\circ$ is {{-1}} and $\sin 180^\circ$ is {{0}}.
  decoys:
  - '1'
  - '180'
  accept:
  - - minus 1
    - minus one
    - negative one
    - negative 1
  - []
  replies:
  - piece: '1'
    note: The point is on the left side of the centre, so across is negative.
  - piece: '180'
    note: 180 is the angle that goes in. A coordinate on the unit circle is never larger than 1.
  reference_answer: Half a turn from the right ends on the left, at the point $(-1, 0)$.
  difficulty: 1
- key: unit-circle-apply-1
  concept: unit-circle
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A big wheel has its centre 15 metres up and a radius of 12 metres. How high is a cabin at $150^\circ$?
    Use $\sin 150^\circ = 0.5$.
  answer: 21
  tolerance: 0
  unit: metres
  reference_answer: $15 + 12 \cdot 0.5 = 21$. At $150^\circ$ the cabin has passed the top and is as high as at $30^\circ$.
  difficulty: 2
- key: unit-circle-connect-1
  concept: unit-circle
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: A wheel has its centre 12 metres up and a radius of 10 metres. A cabin on the **left** side is 18 metres
    high. What is its angle in degrees? You know that $\sin 37^\circ \approx 0.6$ and $\cos 37^\circ \approx 0.8$.
  answer: 143
  tolerance: 0.5
  unit: degrees
  reference_answer: The cabin is 6 metres above the centre, so $\sin\theta = \frac{6}{10} = 0.6$. A right triangle
    gives $37^\circ$, but that cabin is on the right. Its mirror image on the left is at $180^\circ - 37^\circ =
    143^\circ$.
  difficulty: 3
- key: right-triangle-ratios-do-1
  concept: right-triangle-ratios
  kind: check
  dimension: application
  format: blanks
  prompt: A right triangle has the sides 5, 12 and 13. Angle $A$ lies opposite the side 5.
  text: The hypotenuse is {{$13$}}. So $\sin A$ is {{$\frac{5}{13}$}}, $\cos A$ is {{$\frac{12}{13}$}} and $\tan
    A$ is {{$\frac{5}{12}$}}.
  decoys:
  - $12$
  - $\frac{12}{5}$
  replies:
  - piece: $12$
    note: 12 is only the longer of the two short sides. The hypotenuse is the longest side of all.
  - piece: $\frac{12}{5}$
    note: This is the tangent of the other angle. Seen from $A$, the side 5 is opposite.
  reference_answer: 'Find the longest side first. Then ask for each other side: opposite the angle, or next to it?'
  difficulty: 2
- key: right-triangle-ratios-do-2
  concept: right-triangle-ratios
  kind: check
  dimension: application
  format: sort
  prompt: You know the angle at the ground. Which ratio links the two lengths?
  groups:
    Sine:
    - Height a ladder reaches, length of the ladder
    - Height of a kite, length of its string
    Cosine:
    - Floor under a ramp, length of the ramp
    Tangent:
    - Height of a tree, its shadow on the ground
  replies:
  - piece: Height a ladder reaches, length of the ladder
    note: The height is opposite the angle, and the ladder is the hypotenuse.
  - piece: Height of a kite, length of its string
    note: The height is opposite the angle, and the string is the hypotenuse.
  - piece: Floor under a ramp, length of the ramp
    note: The floor lies next to the angle, and the ramp is the hypotenuse.
  - piece: Height of a tree, its shadow on the ground
    note: Neither length is the hypotenuse. The tree is opposite, and the shadow is adjacent.
  reference_answer: Name the two sides as seen from the angle. That tells you the ratio.
  difficulty: 2
- key: right-triangle-ratios-solve-3
  concept: right-triangle-ratios
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The foot of a ladder stands 2 metres from a wall. The ladder makes an angle of $70^\circ$ with the floor.
    We look for its length $L$. Find the wrong line and fix it.
  lines:
  - The 2 metres on the floor lie next to the angle.
  - The ladder is the hypotenuse.
  - So $\sin 70^\circ = \frac{2}{L}$.
  wrong: 2
  fix: So $\cos 70^\circ = \frac{2}{L}$.
  decoys:
  - So $\cos 70^\circ = \frac{L}{2}$.
  - So $\tan 70^\circ = \frac{2}{L}$.
  replies:
  - piece: So $\cos 70^\circ = \frac{L}{2}$.
    note: The cosine is right, but the hypotenuse belongs at the bottom.
  - piece: So $\tan 70^\circ = \frac{2}{L}$.
    note: The tangent leaves the hypotenuse out, and $L$ is the hypotenuse.
  reference_answer: Adjacent over hypotenuse is the cosine. With $\cos 70^\circ \approx 0.342$, $L \approx \frac{2}{0.342}
    \approx 5.8$ metres.
  difficulty: 2
- key: unit-circle-do-1
  concept: unit-circle
  kind: check
  dimension: application
  format: blanks
  prompt: A wheel has its centre 12 metres up and a radius of 10 metres. A cabin is at $330^\circ$, which is $30^\circ$
    short of a full turn.
  text: The cabin is {{below}} the level of the centre. So $\sin 330^\circ$ is {{$-0.5$}}, and the height is {{$7$}}
    metres.
  decoys:
  - above
  - $0.5$
  - $17$
  replies:
  - piece: above
    note: $330^\circ$ is $30^\circ$ before the end of a full turn, so the cabin is still climbing towards the level
      of the centre.
  - piece: $0.5$
    note: The size is right. But below the centre the sine is negative.
  - piece: $17$
    note: This is the height at $30^\circ$, above the centre.
  reference_answer: $12 + 10 \cdot (-0.5) = 7$, just as high as at $210^\circ$.
  difficulty: 2
- key: unit-circle-do-2
  concept: unit-circle
  kind: check
  dimension: application
  format: order
  prompt: Put the angles in order of the height of the cabin, lowest first.
  items:
  - $270^\circ$
  - $210^\circ$
  - $180^\circ$
  - $30^\circ$
  - $90^\circ$
  replies:
  - piece: $210^\circ$
    before: $270^\circ$
    note: At $270^\circ$ the cabin is at the very bottom.
  - piece: $180^\circ$
    before: $210^\circ$
    note: At $180^\circ$ the cabin is level with the centre. At $210^\circ$ it is below.
  - piece: $30^\circ$
    before: $180^\circ$
    note: At $180^\circ$ the cabin is level with the centre. At $30^\circ$ it is above.
  - piece: $90^\circ$
    before: $30^\circ$
    note: At $90^\circ$ the cabin is at the top, so it comes last.
  reference_answer: The sines are $-1$, $-0.5$, $0$, $0.5$ and $1$. A larger angle does not always mean a greater
    height.
  difficulty: 2
- key: unit-circle-solve-3
  concept: unit-circle
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: How far to the right of the centre is a cabin at $120^\circ$? You know that $\cos 60^\circ = 0.5$. Find
    the wrong line and fix it.
  lines:
  - At $120^\circ$ the cabin has passed the top.
  - Across is the cosine, so we need $\cos 120^\circ$.
  - $\cos 120^\circ = 0.5$
  wrong: 2
  fix: $\cos 120^\circ = -0.5$
  decoys:
  - $\cos 120^\circ \approx 0.87$
  - $\cos 120^\circ \approx -0.87$
  replies:
  - piece: $\cos 120^\circ \approx 0.87$
    note: 'That is the sine of $120^\circ$: how far up. We need how far across.'
  - piece: $\cos 120^\circ \approx -0.87$
    note: The sign is right. But 0.87 belongs to the sine of $120^\circ$, and the size of the cosine is 0.5.
  reference_answer: Past the top the cabin is on the left, so the cosine is negative. With arms of 10 metres it
    is 5 metres to the left of the centre.
  difficulty: 2
- key: right-triangle-ratios-distinguish-1
  concept: right-triangle-ratios
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A right triangle has the sides 3, 4 and 5. Angle $A$ lies opposite the side 3, and angle $B$ opposite
    the side 4. What is the value of each ratio?
  groups:
    $\frac{3}{5}$:
    - $\sin A$
    - $\cos B$
    $\frac{4}{5}$:
    - $\cos A$
    - $\sin B$
    $\frac{3}{4}$:
    - $\tan A$
  replies:
  - piece: $\sin A$
    note: Opposite $A$ lies 3, and the hypotenuse is 5.
  - piece: $\cos B$
    note: Next to $B$ lies 3, and the hypotenuse is 5.
  - piece: $\cos A$
    note: Next to $A$ lies 4, and the hypotenuse is 5.
  - piece: $\sin B$
    note: Opposite $B$ lies 4, and the hypotenuse is 5.
  - piece: $\tan A$
    note: Opposite $A$ lies 3, and next to it lies 4.
  reference_answer: '"Opposite" and "adjacent" are seen from the angle you chose. Change the angle and the two sides
    swap their names, so the sine of one angle is the cosine of the other.'
  difficulty: 3
- key: right-triangle-ratios-transfer-1
  concept: right-triangle-ratios
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A road sign says 12%. This means that the road climbs 12 metres for every 100 metres across. How steep
    is the road in degrees? You know that $\tan 7^\circ \approx 0.12$ and $\tan 12^\circ \approx 0.21$.
  options:
  - text: About $7^\circ$
    correct: true
  - text: About $12^\circ$
    note: Per cent and degrees are different scales. A road at $12^\circ$ climbs about 21 metres for every 100.
  - text: About $0.12^\circ$
    note: 0.12 is the tangent of the angle, and not the angle itself.
  - text: About $11^\circ$, since 12% of $90^\circ$ is 10.8
    note: The sign compares two lengths. It does not give a share of a right angle.
  reference_answer: Climb and distance across are the opposite and the adjacent side, so $\tan A = \frac{12}{100}
    = 0.12$. The angle with this tangent is about $7^\circ$.
  difficulty: 3
- key: unit-circle-distinguish-1
  concept: unit-circle
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: On a wheel with a radius of 10 metres, a cabin at $30^\circ$ is 5 metres above the centre. Does the height
    above the centre grow in step with the angle, like a straight line? Where is the cabin at $60^\circ$?
  options:
  - text: About 8.7 metres above the centre, so it is not a straight line
    correct: true
  - text: 10 metres above the centre, so it is a straight line
    note: Twice the angle is not twice the sine. 10 metres is the top, and the cabin gets there only at $90^\circ$.
  - text: 7.5 metres above the centre, halfway between 5 and 10
    note: $60^\circ$ is halfway between $30^\circ$ and $90^\circ$, but the cabin climbs more slowly near the top.
      By $60^\circ$ it has done more than half.
  - text: 5 metres above the centre, as at $30^\circ$
    note: The angle with the same height as $30^\circ$ is $150^\circ$, on the other side.
  reference_answer: $10 \cdot \sin 60^\circ \approx 8.7$. The cabin gains 5 metres in the first $30^\circ$, then
    3.7, then only 1.3. Near the top it moves mostly sideways.
  difficulty: 3
- key: unit-circle-transfer-1
  concept: unit-circle
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A radar stands at $(0, 0)$ on a map. It reports a boat 10 km away, at an angle of $120^\circ$ from the
    direction right, measured against the clock. Where is the boat? Use $\sin 120^\circ \approx 0.87$ and $\cos
    120^\circ = -0.5$.
  options:
  - text: At $(-5, 8.7)$
    correct: true
  - text: At $(8.7, -5)$
    note: Sine and cosine are swapped. The first coordinate, across, belongs to the cosine.
  - text: At $(5, 8.7)$
    note: This point is at $60^\circ$. Beyond $90^\circ$ the boat lies to the left.
  - text: At $(-0.5, 0.87)$
    note: This is the point on a circle with radius 1. The boat is 10 km away.
  reference_answer: 'Multiply the point on the unit circle by the distance: $10 \cdot (-0.5) = -5$ across and $10
    \cdot 0.87 = 8.7$ up. The same rule turns any angle and distance into a position.'
  difficulty: 3
---

## The ladder and its shadow {#right-triangle-ratios}
<!-- locator: Idea 1 -->
<!-- concept: right-triangle-ratios -->
<!-- level: beginner -->

A ladder of 5 metres leans against a wall. Its foot stands 3 metres from the wall, and its top reaches 4 metres up. Ladder, floor and wall form a right triangle.

Now take a ladder of 10 metres at the same angle. Everything doubles: 6 metres from the wall, 8 metres up.

Divide each side by the ladder, and the doubling disappears:

- Up: $\frac{4}{5} = \frac{8}{10} = 0.8$
- Across: $\frac{3}{5} = \frac{6}{10} = 0.6$

These shares depend only on the angle at the floor. So they have names. The share going up is the **sine** of the angle, and the share going across is its **cosine**.

<!-- level: intermediate -->

**Sine, cosine and tangent** are ratios of two sides of a right triangle, and the angle alone fixes them. A ratio is one length divided by another.

Seen from the angle $A$, the **opposite** side lies across from it and the **adjacent** side lies next to it. The **hypotenuse** is the longest side.

$$\sin A = \frac{\text{opposite}}{\text{hypotenuse}} \quad \cos A = \frac{\text{adjacent}}{\text{hypotenuse}}$$

$$\tan A = \frac{\text{opposite}}{\text{adjacent}}$$

A ramp of 10 metres rises at $20^\circ$. A calculator gives $\sin 20^\circ \approx 0.342$, so it climbs $10 \cdot 0.342 = 3.42$ metres.

Backwards: $\cos A = 0.6$ gives $A \approx 53^\circ$, with the key $\cos^{-1}$.

With the sun straight above, cosine is the ladder's shadow as a share of the ladder. The picture stops at $90^\circ$, for no right triangle has a larger angle.

<!-- level: advanced -->

Pythagoras holds in every right triangle. Divide it by the square of the hypotenuse, and you get

$$(\sin A)^2 + (\cos A)^2 = 1$$

And $\tan A = \frac{\sin A}{\cos A}$ is rise divided by run: the slope of the ladder.

Some values are exact. Half of a triangle with three equal sides shows $\sin 30^\circ = \frac{1}{2}$ and $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0.866$.

Three traps. Twice the angle is not twice the sine: $\sin 60^\circ \approx 0.87$, and not 1. The key $\sin^{-1}$ finds an angle, it does not mean $\frac{1}{\sin}$. And a calculator set to RAD uses another unit for angles, the radian, and shows $\sin 30 \approx -0.99$. Set it to DEG.


## When the angle keeps growing {#unit-circle}
<!-- locator: Idea 2 -->
<!-- concept: unit-circle -->
<!-- level: beginner -->

The centre of a big wheel is 12 metres above the ground, and its arms are 10 metres long. We measure the angle of a cabin from the right, against the clock.

At $30^\circ$ the arm is the long side of a right triangle. The cabin is $10 \cdot \sin 30^\circ = 5$ metres above the centre, so it is 17 metres high.

At $90^\circ$ it is at the top, 10 metres above the centre: 22 metres.

At $210^\circ$ it is 5 metres *below* the centre: 7 metres. No right triangle has an angle of $210^\circ$. But the wheel turns on, and the height still makes sense. So we let the wheel say what the sine is.

<!-- level: intermediate -->

The **unit circle** has radius 1 and its centre at $(0, 0)$. Start on the right and turn by the angle $\theta$, against the clock. The point you reach is

$$(\cos\theta, \sin\theta)$$

Cosine says how far *across* the point lies, and sine says how far *up*. Left and down are negative.

- $0^\circ$: $(1, 0)$
- $90^\circ$: $(0, 1)$
- $180^\circ$: $(-1, 0)$
- $270^\circ$: $(0, -1)$

Below $90^\circ$ this agrees with the triangle, whose hypotenuse is now 1.

For another radius, multiply. A cabin at $210^\circ$ has the height $12 + 10 \cdot \sin 210^\circ = 12 + 10 \cdot (-0.5) = 7$.

You can think of the hand of a clock and watch its tip. The picture stops here: a clock starts at the top and turns the other way.

<!-- level: advanced -->

The unit circle is $x^2 + y^2 = 1$. So $(\cos\theta)^2 + (\sin\theta)^2 = 1$ holds for every angle, also for negative ones, which turn with the clock.

After $360^\circ$ everything repeats. So many angles share a sine: $30^\circ$, $150^\circ$, $390^\circ$ and so on all have $0.5$. The key $\sin^{-1}$ shows only one of them, $30^\circ$. Whether the other one fits, you have to decide from the situation.

Draw the height against the angle, and the circle unrolls into a wave. Such waves describe sound and tides.

Cosine for angles beyond $90^\circ$ has a use as well. If two arrows are more than a right angle apart, their [dot product](concept:dot-product) is negative.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Active Prelude to Calculus](https://activecalculus.org/prelude/) by Matthew Boelkins, an open textbook: see the chapters on circular functions and on trigonometry.
- [Precalculus: An Investigation of Functions](https://www.opentextbookstore.com/precalc/) by David Lippman and Melonie Rasmussen, an open textbook: see the chapter on the trigonometric functions of angles.
