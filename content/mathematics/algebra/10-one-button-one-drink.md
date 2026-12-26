---
slug: one-button-one-drink
title: One button, one drink
objectives:
- Read and work out expressions such as f(3) and f(a + 1)
- Read inputs and outputs from the graph of a function
concepts:
- function-notation
- function-graphs
exercises:
- key: function-notation-recall-1
  concept: function-notation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the definition of a function.
  typed: true
  text: A function gives each allowed input exactly {{one}} output.
  decoys:
  - two
  - many
  replies:
  - piece: two
    note: Then you could not say what "the" output for an input is.
  - piece: many
    note: Many inputs may share an output. One input never has many outputs.
  reference_answer: Two inputs may share an output, but one input never has two outputs.
  difficulty: 1
- key: function-notation-recall-2
  concept: function-notation
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: $h(t)$ is the height of a lift in metres after $t$ seconds. Put $h(6) = 14$ into words.
  typed: true
  text: After {{6}} seconds the lift is {{14}} metres high.
  decoys:
  - '84'
  - '20'
  replies:
  - piece: '84'
    note: That is 6 times 14. The brackets hold the input, they do not multiply.
  - piece: '20'
    note: That is 6 plus 14. Input and output are not added.
  reference_answer: The input stands in the brackets, and the output after the equals sign.
  difficulty: 1
- key: function-notation-apply-1
  concept: function-notation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: $g(x) = 2x^2 - x + 1$. What is $g(3)$?
  answer: 16
  tolerance: 0
  reference_answer: $2 \cdot 3^2 - 3 + 1 = 18 - 3 + 1 = 16$. The square comes before the factor 2.
  difficulty: 2
- key: function-graphs-recall-1
  concept: function-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: If $f(5) = 8$, which point lies on the graph of $f$?
  typed: true
  text: The point with the first coordinate {{5}} and the second coordinate {{8}}.
  decoys:
  - '13'
  - '40'
  replies:
  - piece: '13'
    note: That is 5 plus 8. The two numbers stay apart.
  - piece: '40'
    note: That is 5 times 8. The brackets in $f(5)$ hold the input.
  reference_answer: 'Every point of the graph is $(x, f(x))$: input first, output second.'
  difficulty: 1
- key: function-graphs-recall-2
  concept: function-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How can you tell from a curve that it is not the graph of a function?
  typed: true
  text: On the graph of a function, an upright line meets the curve at most {{once}}, because each input has only
    one {{output}}.
  decoys:
  - twice
  - input
  accept:
  - - Once
    - one time
    - 1 time
    - '1'
    - one
  - - Output
    - value
    - result
    - height
  replies:
  - piece: twice
    note: Two meeting points would be two outputs for one input.
  - piece: input
    note: An upright line stands at one input. What could differ is what comes out.
  reference_answer: Two meeting points would mean two outputs for the same input.
  difficulty: 1
- key: function-graphs-apply-1
  concept: function-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The graph of $f$ is a straight line through $(0, 2)$ and $(4, 10)$. What is $f(3)$?
  answer: 8
  tolerance: 0
  reference_answer: The slope is $\frac{10 - 2}{4} = 2$ and the line starts at 2, so $f(x) = 2x + 2$ and $f(3) =
    8$.
  difficulty: 2
- key: function-graphs-connect-1
  concept: function-graphs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: $f(x) = 6x - x^2$. The inputs 5 and one other number have the same output. Which other number?
  answer: 1
  tolerance: 0
  reference_answer: '$f(5) = 30 - 25 = 5$. The graph has the height 5 at two places: $6x - x^2 = 5$ gives $x^2 -
    6x + 5 = 0$, so $(x - 1)(x - 5) = 0$. Check: $f(1) = 6 - 1 = 5$.'
  difficulty: 3
- key: function-notation-do-1
  concept: function-notation
  kind: check
  dimension: application
  format: blanks
  prompt: Work out $f(4)$ for $f(x) = 3x - 2$.
  text: Put {{4}} in place of $x$, which gives $3 \cdot 4 - 2$. The result is {{10}}. We write $f(4) = 10$ and say
    "f {{of}} 4 is 10".
  decoys:
  - '5'
  - '32'
  - times
  replies:
  - piece: '5'
    note: '$3x$ means 3 times $x$. You get 5 if you add: $3 + 4 - 2$.'
  - piece: '32'
    note: $3x$ with $x = 4$ is $3 \cdot 4 = 12$, and not 34.
  - piece: times
    note: The brackets in $f(4)$ hold the input. Nothing is multiplied by $f$.
  reference_answer: The input replaces the letter, and the rule does the rest.
  difficulty: 2
- key: function-notation-do-2
  concept: function-notation
  kind: check
  dimension: application
  format: sort
  prompt: Does the rule give exactly one output for each input?
  groups:
    Function:
    - From a person to their date of birth
    - From a number to its square
    - From any number to 7
    Not a function:
    - From a date to a person born on it
    - From a person to a language they speak
    - From a positive number to a number with that square
  replies:
  - piece: From a person to their date of birth
    note: Everybody has one date of birth. That many people share it does no harm.
  - piece: From a number to its square
    note: Each number has exactly one square, though 3 and $-3$ share theirs.
  - piece: From any number to 7
    note: Each input has one output, 7. All inputs may share it.
  - piece: From a date to a person born on it
    note: Many people are born on the same day, so the output is not fixed.
  - piece: From a person to a language they speak
    note: Some people speak two languages. Then one input has two outputs.
  - piece: From a positive number to a number with that square
    note: For 9 there are two such numbers, 3 and $-3$.
  reference_answer: Many inputs may share one output, even all of them. But no input may have two.
  difficulty: 2
- key: function-notation-solve-3
  concept: function-notation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Somebody works out $f(-4)$ for $f(x) = x^2 - 2x$. Find the wrong line and fix it.
  lines:
  - $f(x) = x^2 - 2x$
  - $f(-4) = (-4)^2 - 2 \cdot (-4)$
  - $f(-4) = -16 + 8$
  wrong: 2
  fix: $f(-4) = 16 + 8$
  decoys:
  - $f(-4) = 16 - 8$
  - $f(-4) = -8 + 8$
  replies:
  - piece: $f(-4) = 16 - 8$
    note: The square is right now. But $-2 \cdot (-4)$ is $+8$.
  - piece: $f(-4) = -8 + 8$
    note: $(-4)^2$ means $-4$ times $-4$, and not 2 times $-4$.
  reference_answer: $(-4)^2 = 16$, and $-2 \cdot (-4) = 8$, so $f(-4) = 24$.
  difficulty: 2
- key: function-graphs-do-1
  concept: function-graphs
  kind: check
  dimension: application
  format: order
  prompt: You have the graph of $f$ and want to know $f(3)$. Put the steps in order.
  items:
  - Find 3 on the horizontal axis
  - Go straight up or down to the curve
  - Go across to the vertical axis
  - Read the number there
  replies:
  - piece: Go across to the vertical axis
    before: Go straight up or down to the curve
    note: You need a point of the curve first. Only the curve links inputs and outputs.
  reference_answer: Input axis, curve, output axis. For an equation such as $f(x) = 3$ you go the other way round.
  difficulty: 2
- key: function-graphs-do-2
  concept: function-graphs
  kind: check
  dimension: application
  format: blanks
  prompt: A function has only three inputs. Its graph is the points $(0, 4)$, $(2, 7)$ and $(5, 0)$.
  text: $f(2)$ is {{7}}. The output is 0 when the input is {{5}}. The equation $f(x) = 4$ has the solution $x =$
    {{0}}.
  decoys:
  - '4'
  - '2'
  replies:
  - piece: '4'
    note: In $(0, 4)$ the 4 is the output. It belongs to the input 0.
  - piece: '2'
    note: In $(2, 7)$ the 2 is the input. It belongs to the output 7.
  reference_answer: The first number of each point is the input, and the second is the output.
  difficulty: 2
- key: function-graphs-solve-3
  concept: function-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: For $h(t) = 20t - 5t^2$, find the wrong line and fix it.
  lines:
  - $h(0) = 0$, so the graph starts at $(0, 0)$.
  - $h(1) = 15$, so $(1, 15)$ is on the graph.
  - $h(2) = 20$, so $(20, 2)$ is on the graph.
  - $h(4) = 0$, so the graph meets the time axis at 4.
  wrong: 2
  fix: $h(2) = 20$, so $(2, 20)$ is on the graph.
  decoys:
  - $h(2) = 20$, so $(2, 0)$ is on the graph.
  - $h(2) = 20$, so $(2, 40)$ is on the graph.
  replies:
  - piece: $h(2) = 20$, so $(2, 0)$ is on the graph.
    note: '$(2, 0)$ would mean $h(2) = 0$: the ball on the ground after 2 seconds.'
  - piece: $h(2) = 20$, so $(2, 40)$ is on the graph.
    note: Do not multiply 2 by 20. The output itself is the second coordinate.
  reference_answer: The input comes first and the output second.
  difficulty: 2
- key: function-notation-distinguish-1
  concept: function-notation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Brackets can mean "times" or "of". Here $k$ is a number and $f$ is the function $f(x) = x^2$. Which lines
    are true for all numbers $a$ and $b$?
  groups:
    Always true:
    - $k(a + b) = ka + kb$
    - $f(a + b) = (a + b)^2$
    - $f(3a) = 9a^2$
    Not always true:
    - $f(a + b) = f(a) + f(b)$
    - $f(3a) = 3 \cdot f(a)$
  replies:
  - piece: $k(a + b) = ka + kb$
    note: $k$ is a number, so this is the distributive law.
  - piece: $f(a + b) = (a + b)^2$
    note: This only puts $a + b$ in the place of $x$.
  - piece: $f(3a) = 9a^2$
    note: 'Put $3a$ in the place of $x$: $(3a)^2 = 9a^2$.'
  - piece: $f(a + b) = f(a) + f(b)$
    note: 'Try $a = b = 1$: $f(2) = 4$, but $f(1) + f(1) = 2$.'
  - piece: $f(3a) = 3 \cdot f(a)$
    note: 'Try $a = 1$: $f(3) = 9$, but $3 \cdot f(1) = 3$.'
  reference_answer: A number in front of a bracket multiplies everything inside. A function takes the whole bracket
    as its input. You may not share out $f$ as if it were a number.
  difficulty: 3
- key: function-notation-transfer-1
  concept: function-notation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A car park charges 3 euros for each hour that has begun. $p(t)$ is the price in euros for parking $t$
    hours. What is $p(2.5)$?
  answer: 9
  tolerance: 0
  unit: euros
  reference_answer: 'After 2.5 hours the third hour has begun, so $p(2.5) = 3 \cdot 3 = 9$. This rule is a function
    although it is given in words: each time has exactly one price. The formula $3t$ would give 7.5, and that is
    a different rule.'
  difficulty: 3
- key: function-graphs-distinguish-1
  concept: function-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A graph shows the temperature $T(t)$ in a town, $t$ hours after midnight. On which axis do you start?
  groups:
    Start at a time:
    - How warm was it at 3 in the afternoon?
    - Find $T(6)$
    - Was it warmer at 8:00 or at 20:00?
    Start at a temperature:
    - When was it exactly 12 degrees?
    - Solve $T(t) = 5$
  replies:
  - piece: How warm was it at 3 in the afternoon?
    note: The time is known, $t = 15$. The temperature is wanted.
  - piece: Find $T(6)$
    note: 'The 6 stands in the brackets, so it is an input: a time.'
  - piece: Was it warmer at 8:00 or at 20:00?
    note: Two times are known. Read a temperature for each.
  - piece: When was it exactly 12 degrees?
    note: The temperature is known, and a time is wanted.
  - piece: Solve $T(t) = 5$
    note: The 5 is an output. You look for the times that belong to it.
  reference_answer: 'If the input is known, start on the input axis: there is one answer. If the output is known,
    start on the output axis: there may be several answers, or none.'
  difficulty: 3
- key: function-graphs-transfer-1
  concept: function-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A lift goes straight up at a steady speed. You draw its height against the time. What does the graph look
    like?
  options:
  - text: A straight line that slants upwards
    correct: true
  - text: An upright line, since the lift goes straight up
    note: That is a picture of the shaft. As a graph it would mean many heights at one moment.
  - text: A level line, since the speed does not change
    note: The speed stays the same, but the graph shows the height, and that grows.
  - text: A curve that gets steeper and steeper
    note: Then the lift would gain more height each second. Its speed is steady.
  reference_answer: In each second the lift gains the same height, so the graph is a line with a positive slope.
    A graph is not a picture of the path.
  difficulty: 3
---

## One thing in, one thing out {#function-notation}
<!-- locator: Idea 1 -->
<!-- concept: function-notation -->
<!-- level: beginner -->

You throw a ball straight up. After $t$ seconds it is $20t - 5t^2$ metres high.

- After 1 second: $20 \cdot 1 - 5 \cdot 1^2 = 15$
- After 2 seconds: $20 \cdot 2 - 5 \cdot 2^2 = 20$
- After 3 seconds: $20 \cdot 3 - 5 \cdot 3^2 = 15$

A time goes in, and one height comes out. Such a rule is called a **function**.

Give the rule a name, $h$ for height. Then "after 3 seconds the ball is 15 metres high" becomes very short:

$$h(3) = 15$$

Say "h of 3 is 15". The number in the brackets goes in. The number after the equals sign comes out.

<!-- level: intermediate -->

A **function** is a rule that gives each allowed input exactly one output.

Think of a drinks machine. One button always gives the same drink. Two buttons may give the same drink, just as $h(1)$ and $h(3)$ are both 15. The picture stops here: a machine can run out, and a function never does.

To find $f(-3)$ for $f(x) = x^2 + 2x$, put $-3$ in *every* place where $x$ stands. Keep brackets around it:

$$f(-3) = (-3)^2 + 2 \cdot (-3) = 9 - 6 = 3$$

The brackets in $f(x)$ do not mean "times". For the ball, $h(2 + 1) = h(3) = 15$, but $h(2) + h(1) = 20 + 15 = 35$.

<!-- level: advanced -->

The input can be a whole expression. With $f(x) = x^2 + 3x$:

$$f(a + 1) = (a + 1)^2 + 3(a + 1) = a^2 + 5a + 4$$

The letter is only a placeholder: $f(t) = t^2 + 3t$ is the same function. And $f$ is the rule, while $f(x)$ is one output of it.

A function needs no formula. A table or a sentence will do, such as "from each country to its capital", if each input has one output.

Going backwards may fail. The ball is 15 metres high at two times, so "from a height to its time" is not a function. When going backwards does work, we get the [inverse function](concept:inverse-functions).


## A picture of every answer {#function-graphs}
<!-- locator: Idea 2 -->
<!-- concept: function-graphs -->
<!-- level: beginner -->

Take the ball again and draw its height. Time runs to the right, height goes up.

Each pair becomes a point. After 1 second, 15 metres gives $(1, 15)$. Then come $(2, 20)$, $(3, 15)$ and $(4, 0)$.

Do this for every moment in between, and the points join into a curve. That curve is the **graph** of $h$.

To read $h(3)$, start at 3 on the time axis. Go up to the curve, then across to the height axis: 15.

The curve is not the path of the ball. The ball goes straight up and straight down. The graph shows *when* it was *how high*.

<!-- level: intermediate -->

The **graph** of $f$ is made of all points $(x, f(x))$: the input across, the output up. It answers two kinds of question.

- $h(2)$: start at 2 on the *input* axis and read the height, 20.
- $h(t) = 15$: start at the *height* 15 and read every input there, $t = 1$ and $t = 3$.

An upright line can meet the graph at most once, because an input has only one output. So a full circle is not the graph of a function.

A graph is like the height profile of a hike. This picture stops too: on a hike "up" is higher ground, but on a graph it only means a larger output, even if that output is debt.

<!-- level: advanced -->

Two graphs in one picture solve equations without algebra. Where they cross, $f(x) = g(x)$. Where the graph of $f$ lies above, $f(x) > g(x)$. So $h(t) > 15$ holds for $1 < t < 3$.

The line through two points of a graph also has a meaning. From $(1, 15)$ to $(2, 20)$ its slope is 5: on average the ball rose 5 metres per second. [Understanding the Derivative](/pathways/understanding-the-derivative) begins with this idea.

Be careful with joined points. If you measure the temperature each day at noon and connect the points, the line in between is a guess. It says nothing about the nights.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College: see the part on functions.
- [Active Prelude to Calculus](https://activecalculus.org/prelude/) by Matthew Boelkins, an open textbook that starts with functions.
