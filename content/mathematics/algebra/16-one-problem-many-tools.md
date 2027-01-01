---
slug: one-problem-many-tools
title: One problem, many tools
objectives:
- See in a problem which tool from this pathway fits, and use it
- Find the mistake in somebody else's solution, and pick the right repair
concepts:
- linear-equations
- quadratic-equations
- logarithms
- domain-and-range
- function-composition
- parallel-and-perpendicular-lines
- right-triangle-ratios
- summation-notation
exercises:
- key: right-triangle-ratios-do-1
  concept: right-triangle-ratios
  kind: check
  dimension: application
  format: order
  prompt: A ramp has to climb $0.5$ metres. Its slope is $\frac{1}{12}$. Somebody wants the angle, but has only
    a $\sin^{-1}$ key. Put the plan in order.
  items:
  - 'Solve $\frac{0.5}{x} = \frac{1}{12}$: it is 6 m across'
  - 'Work out $\sqrt{6^2 + 0.5^2}$: it is about 6.02 m long'
  - 'Work out $\frac{0.5}{6.02} \approx 0.083$: this is the sine'
  - 'Press $\sin^{-1}$: the angle is about $4.8^\circ$'
  replies:
  - piece: 'Work out $\sqrt{6^2 + 0.5^2}$: it is about 6.02 m long'
    before: 'Solve $\frac{0.5}{x} = \frac{1}{12}$: it is 6 m across'
    note: The length needs both short sides. The 6 has to be found first.
  - piece: 'Work out $\frac{0.5}{6.02} \approx 0.083$: this is the sine'
    before: 'Work out $\sqrt{6^2 + 0.5^2}$: it is about 6.02 m long'
    note: The sine divides by the length of the ramp, so that has to be known.
  - piece: 'Press $\sin^{-1}$: the angle is about $4.8^\circ$'
    before: 'Work out $\frac{0.5}{6.02} \approx 0.083$: this is the sine'
    note: The key turns a sine into an angle. You need the sine first.
  reference_answer: Equation, distance, ratio, angle. Each step uses the result of the one before.
  difficulty: 2
- key: function-composition-do-1
  concept: function-composition
  kind: check
  dimension: application
  format: sort
  prompt: Which tool answers the question?
  groups:
    Linear equation:
    - At how many km do two taxis cost the same?
    - Which price leaves 90 euros after 10 euros off?
    Logarithm:
    - Each fold doubles the layers. When are there 512?
    - When has money at 5% a year doubled?
    Sine, cosine or tangent:
    - How high is a kite on 40 m of string at 35 degrees?
    - What angle has a 5 m ladder 3 m from the wall?
  replies:
  - piece: At how many km do two taxis cost the same?
    note: '"The same" is the clue: set the two prices equal.'
  - piece: Which price leaves 90 euros after 10 euros off?
    note: $x - 10 = 90$ has one unknown.
  - piece: Each fold doubles the layers. When are there 512?
    note: '$2^n = 512$: the unknown is the exponent, and it is 9.'
  - piece: When has money at 5% a year doubled?
    note: '$1.05^t = 2$: the unknown is the exponent.'
  - piece: How high is a kite on 40 m of string at 35 degrees?
    note: 'An angle and a length are given: $40 \cdot \sin 35^\circ$.'
  - piece: What angle has a 5 m ladder 3 m from the wall?
    note: 'Two sides are known: the cosine is $\frac{3}{5}$.'
  reference_answer: 'Look at what is wanted: a plain unknown, an exponent, or a side or angle of a right triangle.'
  difficulty: 2
- key: quadratic-equations-do-1
  concept: quadratic-equations
  kind: check
  dimension: application
  format: fix
  prompt: A room is 3 metres longer than it is wide. Its area is 28 square metres. Find the wrong line and fix it.
  wrong: 3
  fix: The width is 4 metres.
  lines:
  - Width $x$, length $x + 3$, so $x(x + 3) = 28$
  - $x^2 + 3x - 28 = 0$
  - $(x + 7)(x - 4) = 0$
  - The width is $-7$ metres.
  decoys:
  - The width is 7 metres.
  - The width is 3 metres.
  replies:
  - piece: The width is 7 metres.
    note: 'Dropping the sign does not help: 7 times 10 is 70, and not 28.'
  - piece: The width is 3 metres.
    note: 3 is how much longer the room is. And 3 times 6 is only 18.
  reference_answer: 'The equation has two solutions, $-7$ and 4. Only a positive one can be a width. Check: $4 \cdot
    7 = 28$.'
  difficulty: 2
- key: summation-notation-do-1
  concept: summation-notation
  kind: check
  dimension: application
  format: blanks
  prompt: A tower of cups has 1 cup in the top row, 2 in the next, then 3, and so on, down to 8 cups.
  text: 'The number of cups is the sum of $n$ from $n = 1$ to {{8}}. Pair the first with the last: 1 and 8 make
    {{9}}. There are 4 such pairs, so the tower has {{36}} cups.'
  decoys:
  - '7'
  - '72'
  replies:
  - piece: '7'
    note: 7 is the number of steps from 1 to 8. The last $n$ is 8.
  - piece: '72'
    note: 72 is $8 \cdot 9$. But 8 rows make only 4 pairs.
  reference_answer: $\sum_{n=1}^{8} n = 4 \cdot 9 = 36$.
  difficulty: 2
- key: linear-equations-apply-1
  concept: linear-equations
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Storage A costs 20 euros a month and $0.5$ euros for each GB. Storage B costs 5 euros a month and 2 euros
    for each GB. When do both cost the same? Find the wrong line and fix it.
  wrong: 2
  fix: $15 = 1.5g$
  lines:
  - $20 + 0.5g = 5 + 2g$
  - $15 + 0.5g = 2g$
  - $15 = 2.5g$
  - Then divide both sides by the number in front of $g$.
  decoys:
  - $15 = 4g$
  - $15 = -1.5g$
  replies:
  - piece: $15 = 4g$
    note: That divides 2 by $0.5$. The $0.5g$ has to be taken off both sides.
  - piece: $15 = -1.5g$
    note: Taking $0.5g$ from $2g$ leaves a positive number of $g$.
  reference_answer: 'Take $0.5g$ off both sides: $2g - 0.5g = 1.5g$. So $g = 10$. Check: $20 + 5 = 25$ and $5 +
    20 = 25$.'
  difficulty: 2
- key: quadratic-equations-apply-1
  concept: quadratic-equations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You throw a ball straight up. After $t$ seconds it is $25t - 5t^2$ metres high. It passes a window 20
    metres up on the way up, and again on the way down. After how many seconds does it pass the window on the way
    **down**?
  answer: 4
  tolerance: 0
  unit: seconds
  reference_answer: $25t - 5t^2 = 20$ becomes $t^2 - 5t + 4 = 0$, or $(t - 1)(t - 4) = 0$. It goes up past the window
    after 1 second, and comes down past it after 4.
  difficulty: 3
- key: logarithms-apply-1
  concept: logarithms
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 200 people know a rumour, and each day their number is multiplied by $1.5$. When do 1,000 people know
    it? Put the lines in order. One line is wrong and stays out.
  items:
  - $200 \cdot 1.5^t = 1000$
  - $1.5^t = 5$
  - $t \cdot \log 1.5 = \log 5$
  - $t = \frac{\log 5}{\log 1.5} \approx 4$
  decoys:
  - $300^t = 1000$
  replies:
  - piece: $300^t = 1000$
    note: The power comes before the multiplication, so 200 and $1.5$ may not be joined.
  - piece: $t \cdot \log 1.5 = \log 5$
    before: $1.5^t = 5$
    note: First the power has to stand alone. Then take the logarithm.
  - piece: $1.5^t = 5$
    before: $200 \cdot 1.5^t = 1000$
    note: This line comes from dividing by 200. Start with the equation for the whole situation.
  - piece: $t = \frac{\log 5}{\log 1.5} \approx 4$
    before: $t \cdot \log 1.5 = \log 5$
    note: The solution comes last.
  reference_answer: 'Divide by 200, take the logarithm, divide again. Check: $200 \cdot 1.5^4 = 1012.5$.'
  difficulty: 2
- key: domain-and-range-apply-1
  concept: domain-and-range
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A program works out $f(x) = \frac{\sqrt{x + 9}}{x - 7}$ with real numbers. For some inputs it stops with
    an error. For which ones?
  groups:
    It gives a number:
    - $-9$
    - $0$
    - $16$
    It stops with an error:
    - $7$
    - $-10$
    - $-25$
  replies:
  - piece: $-9$
    note: $\sqrt{0} = 0$, and the bottom is $-16$. The result is 0, which is fine.
  - piece: $0$
    note: $\sqrt{9} = 3$, and the bottom is $-7$. A negative bottom is fine.
  - piece: $16$
    note: $\sqrt{25} = 5$, and the bottom is 9.
  - piece: $7$
    note: The root is fine, but the bottom is $7 - 7 = 0$.
  - piece: $-10$
    note: $-10 + 9 = -1$ has no real square root.
  - piece: $-25$
    note: $-25 + 9 = -16$ has no real square root.
  reference_answer: The root needs $x \ge -9$, and the bottom needs $x \ne 7$. A careful program checks both before
    it calculates.
  difficulty: 2
- key: function-composition-apply-1
  concept: function-composition
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A shop has to take 10% off the price first and then add 5 euros for shipping. The price is 80 euros. Find
    the wrong line and fix it.
  wrong: 2
  fix: 'To pay: $s(d(80)) = 72 + 5 = 77$'
  lines:
  - $d(x) = 0.9x$ takes 10% off.
  - $s(x) = x + 5$ adds the shipping.
  - 'To pay: $d(s(80)) = 0.9 \cdot 85 = 76.5$'
  decoys:
  - 'To pay: $d(80) + s(80) = 72 + 85 = 157$'
  - 'To pay: $d(80) \cdot s(80) = 72 \cdot 85 = 6120$'
  replies:
  - piece: 'To pay: $d(80) + s(80) = 72 + 85 = 157$'
    note: Both functions got the full price here. The second one has to work on the result of the first.
  - piece: 'To pay: $d(80) \cdot s(80) = 72 \cdot 85 = 6120$'
    note: One after the other is not a product.
  reference_answer: '"First the discount" means that $d$ stands inside, next to the price. In the wrong line the
    shipping got a discount too.'
  difficulty: 2
- key: parallel-and-perpendicular-lines-apply-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: On a map a road has the slope $\frac{2}{5}$. A new path starts at the point $(4, 1)$ and is perpendicular
    to the road. At which $y$ does the path cross the $y$ axis?
  answer: 11
  tolerance: 0
  reference_answer: 'The slope of the path is $-\frac{5}{2}$. Put in the point: $1 = -\frac{5}{2} \cdot 4 + b$,
    so $1 = -10 + b$ and $b = 11$.'
  difficulty: 3
- key: right-triangle-ratios-apply-1
  concept: right-triangle-ratios
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A cable of 50 metres runs from the top of a mast to the ground. It makes an angle of $60^\circ$ with the
    ground. How high is the mast? You know that $\sin 60^\circ \approx 0.866$ and $\cos 60^\circ = 0.5$. Find the
    wrong line and fix it.
  wrong: 2
  fix: 'Height: $50 \cdot 0.866 = 43.3$ metres'
  lines:
  - The cable is the hypotenuse.
  - The mast lies opposite the angle.
  - 'Height: $50 \cdot 0.5 = 25$ metres'
  decoys:
  - 'Height: $50 \div 0.866 \approx 57.7$ metres'
  - 'Height: $50 \div 0.5 = 100$ metres'
  replies:
  - piece: 'Height: $50 \div 0.866 \approx 57.7$ metres'
    note: The mast cannot be longer than the cable, which is the longest side.
  - piece: 'Height: $50 \div 0.5 = 100$ metres'
    note: The mast cannot be longer than the cable, which is the longest side.
  reference_answer: 'Opposite and hypotenuse: that is the sine. The cosine gives the 25 metres from the mast to
    the foot of the cable.'
  difficulty: 2
- key: summation-notation-apply-1
  concept: summation-notation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pile of bricks has 5 rows. Row $n$ has $4n - 1$ bricks. How many bricks are in the pile?
  answer: 55
  tolerance: 0
  unit: bricks
  reference_answer: $\sum_{n=1}^{5} (4n - 1) = 3 + 7 + 11 + 15 + 19 = 55$. The last row alone has only 19.
  difficulty: 2
- key: linear-equations-transfer-1
  concept: linear-equations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A download has 15 GB in all. 3 GB are already there, and each minute brings $0.4$ GB more. How many minutes
    will the rest take?
  answer: 30
  tolerance: 0
  unit: minutes
  reference_answer: $3 + 0.4m = 15$, so $0.4m = 12$ and $m = 30$.
  difficulty: 3
- key: quadratic-equations-transfer-1
  concept: quadratic-equations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'Somebody asks: "Which numbers have a square that is 6 times the number itself?" Find the wrong line and
    fix it.'
  wrong: 3
  fix: So the answers are $x = 0$ and $x = 6$.
  lines:
  - $x^2 = 6x$
  - $x^2 - 6x = 0$
  - $x(x - 6) = 0$
  - So the only answer is $x = 6$.
  decoys:
  - So the answers are $x = 0$ and $x = -6$.
  - So the answers are $x = -6$ and $x = 6$.
  replies:
  - piece: So the answers are $x = 0$ and $x = -6$.
    note: The bracket $x - 6$ is zero for 6. For $-6$ it is $-12$.
  - piece: So the answers are $x = -6$ and $x = 6$.
    note: 'That would fit $x^2 = 36$. Test $-6$ here: 36 is not $-36$.'
  reference_answer: 'A product is zero if one of its parts is zero. The first part is $x$ itself, so 0 is an answer
    too: $0^2 = 6 \cdot 0$.'
  difficulty: 3
- key: logarithms-distinguish-1
  concept: logarithms
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What do you need to find $t$?
  groups:
    A logarithm:
    - $2^t = 50$
    - $3 \cdot 1.2^t = 9$
    A root:
    - $t^2 = 50$
    - $4t^2 = 100$
    Only a division:
    - $2t = 50$
    - $1.2t = 9$
  replies:
  - piece: $2^t = 50$
    note: The unknown is the exponent.
  - piece: $3 \cdot 1.2^t = 9$
    note: Divide by 3 first. Then the unknown is still in the exponent.
  - piece: $t^2 = 50$
    note: The unknown is the base, and the exponent is known.
  - piece: $4t^2 = 100$
    note: 'Divide by 4 first. Then a square is left: $t^2 = 25$.'
  - piece: $2t = 50$
    note: Here $t$ is multiplied, and there is no power.
  - piece: $1.2t = 9$
    note: The $1.2$ stands beside $t$, and not below it.
  reference_answer: 'Ask where the unknown stands: up in the exponent, down in the base, or beside a number.'
  difficulty: 3
- key: domain-and-range-transfer-1
  concept: domain-and-range
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A fence of 30 metres encloses a rectangle. One side is $x$ metres long, so the other one is $15 - x$.
    The area is $x(15 - x)$. Both sides must be longer than 0. Below which number must $x$ stay?
  answer: 15
  tolerance: 0
  unit: metres
  reference_answer: $15 - x > 0$ gives $x < 15$. With $x > 0$ the domain is $0 < x < 15$. The formula itself would
    take any number, but the fence would not.
  difficulty: 3
- key: function-composition-transfer-1
  concept: function-composition
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program makes a picture smaller in two steps. First `half` divides the width by 2. Then `trim` cuts
    off 40 points. At the end the picture is 260 points wide. How wide was it at the start?
  answer: 600
  tolerance: 0
  unit: points
  reference_answer: 'The width at the end is `trim(half(x))`, or $\frac{x}{2} - 40 = 260$. Go back from the outside:
    first add 40, which gives 300, and then double: 600.'
  difficulty: 3
- key: parallel-and-perpendicular-lines-transfer-1
  concept: parallel-and-perpendicular-lines
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A game draws a wall along the line $y = 2x + 1$. A ball has to roll straight away from the wall, at a
    right angle to it. Find the wrong line and fix it.
  wrong: 1
  fix: The path of the ball has the slope $-\frac{1}{2}$.
  lines:
  - The wall has the slope 2.
  - The path of the ball has the slope $\frac{1}{2}$.
  - The start of the ball then fixes the rest of the line.
  decoys:
  - The path of the ball has the slope $-2$.
  - The path of the ball has the slope $2$.
  replies:
  - piece: The path of the ball has the slope $-2$.
    note: Then the product would be $-4$. The number has to be turned over as well.
  - piece: The path of the ball has the slope $2$.
    note: Then the ball would roll along the wall, parallel to it.
  reference_answer: 'Turn over **and** change the sign: $2 \cdot \left(-\frac{1}{2}\right) = -1$.'
  difficulty: 3
- key: right-triangle-ratios-transfer-1
  concept: right-triangle-ratios
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A slide in a playground is 4 metres long. Its top is 2 metres higher than its end. The slide is straight.
    What angle does it make with the ground, in degrees?
  answer: 30
  tolerance: 0.5
  unit: degrees
  reference_answer: 'The slide is the hypotenuse, and the height is opposite the angle: $\sin A = \frac{2}{4} =
    0.5$. That is the sine of $30^\circ$.'
  difficulty: 3
- key: summation-notation-transfer-1
  concept: summation-notation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: This program should work out $\sum_{n=1}^{10} 3n$, but it shows 135 and not 165. Find the wrong line and
    fix it.
  code: true
  wrong: 1
  fix: 'for n in range(1, 11):'
  lines:
  - total = 0
  - 'for n in range(1, 10):'
  - '    total += 3 * n'
  - print(total)
  decoys:
  - 'for n in range(10):'
  - 'for n in range(1, 30):'
  replies:
  - piece: 'for n in range(10):'
    note: Now `n` runs from 0 to 9. The 0 adds nothing, and the 10 is still missing.
  - piece: 'for n in range(1, 30):'
    note: The 3 is already in the next line. Here only the last `n` counts.
  reference_answer: '`range(1, 10)` stops before 10, so the last term $3 \cdot 10 = 30$ is missing.'
  difficulty: 3
- key: right-triangle-ratios-connect-1
  concept: right-triangle-ratios
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: The ladder of a fire engine starts 2 metres above the ground and points up at an angle of $30^\circ$.
    It has to reach a window 10 metres above the ground. It gets longer by 2 metres each second, starting from 0.
    How many seconds does it take? Use $\sin 30^\circ = 0.5$.
  answer: 8
  tolerance: 0
  unit: seconds
  reference_answer: The ladder has to climb $10 - 2 = 8$ metres. From $\sin 30^\circ = \frac{8}{L}$ follows $L =
    \frac{8}{0.5} = 16$ metres. And $2t = 16$ gives $t = 8$ seconds.
  difficulty: 4
---

## One beam, three tools {#right-triangle-ratios}
<!-- locator: Part 1 -->
<!-- concept: right-triangle-ratios -->
<!-- level: beginner -->

A beam leans against a wall and holds up the roof of a stage. It has to reach 4 metres up, and its slope has to be $\frac{4}{3}$. The builder asks three questions.

*How far from the wall does its foot stand?* Slope is up divided by across: $\frac{4}{x} = \frac{4}{3}$, so $x = 3$ metres. That was an equation.

*How long is the beam?* 3 across and 4 up give $\sqrt{9 + 16} = 5$ metres. That was the rule for distances.

*What is its angle $A$ with the floor?* $\tan A = \frac{4}{3}$, so $A$ is about $53^\circ$. That was trigonometry.

One problem, three tools. And the second answer needed the first.

<!-- level: intermediate -->

A **plan** says which questions you have to answer, in which order, and with which tool.

1. Write down what you know and what is wanted.
2. Make a sketch, if there is a shape in it.
3. Pick a tool for each question, and use it.
4. Check the answers against the situation.

Check the beam: 5 metres is more than 4 and less than $3 + 4 = 7$. And $\sin A = \frac{4}{5} = 0.8$ gives about $53^\circ$ as well.

Think of a toolbox. Owning a tool is not yet knowing when to use it. The picture stops here: a saw cannot do the work of a hammer, but two mathematical tools often lead to the same answer. Use the second one as a test.

<!-- level: advanced -->

Round only at the end. If you cut $\frac{1}{3}$ to $0.33$ and then multiply by 300, you get 99 in place of 100. In a long plan such small errors pile up. Keep fractions and roots as they are until the last line.

If you are stuck, work backwards. The builder wants the length. For that you need the way across. For that you need the slope, and the slope is given.

Good problems in real life differ from exercises in two ways. Some numbers are given that you do not need. And some that you need are missing, so you have to measure them or ask.


## What do you see, which tool fits? {#function-composition}
<!-- locator: Part 2 -->
<!-- concept: function-composition -->
<!-- level: beginner -->

A bag costs 100 euros. You hold a coupon for 10 euros off, and today everything is 20% off. You expect to pay 70, but the till shows 72.

Nobody has calculated wrongly. You took 20% off first and then the 10 euros. The till used the coupon first.

Two things happen to one price, one after the other. That is the clue: these are functions put together, so ask what comes first and what comes then.

Other problems give you other clues. "How many times must it double?" asks for a logarithm. "When do both cost the same?" asks for an equation.

<!-- level: intermediate -->

A **clue** is a word or a shape in the problem that points to a tool.

| You see | The tool |
|---|---|
| Two things are equal, one number is unknown | Linear equation |
| The unknown times itself, a thrown ball | Quadratic equation |
| The unknown is in the exponent | Logarithm |
| A root, a fraction, a limit in real life | Domain |
| "First this, then that" | Composition |
| Two lines at a right angle | Slopes with product $-1$ |
| An angle and a length | Sine, cosine, tangent |
| Many terms with one rule | Sum sign |

Clues are like road signs. The picture stops here: a road sign shows one way, but one problem may hold several clues.

<!-- level: advanced -->

Tools work together. A quadratic equation often gives two answers, and the domain decides which one makes sense. A width of $-7$ metres solves the equation, and yet it is no answer.

Beware of look-alikes. In $t^2 = 50$ the unknown is the base, so you need a root. In $2^t = 50$ it is the exponent, so you need a logarithm.

And sometimes no tool of this pathway fits. For $2^t = t + 6$ there is no rule that sets $t$ free. Draw both sides as graphs, or let a program try values. It finds one solution near $t = 3.2$ and another near $-5.98$.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College: each chapter ends with a review and many exercises.
- Next pathways that use these tools: [Linear Algebra, Hands On](/pathways/tastes-as-arrows), [Discrete Mathematics](/pathways/discrete-mathematics) and [Understanding the Derivative](/pathways/understanding-the-derivative).
