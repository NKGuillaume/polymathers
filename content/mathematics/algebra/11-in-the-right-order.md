---
slug: in-the-right-order
title: In the right order
objectives:
- Say which inputs a function allows and which outputs it can give
- Put two functions together, and work from the inside out
concepts:
- domain-and-range
- function-composition
exercises:
- key: domain-and-range-recall-1
  concept: domain-and-range
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Name the two sets.
  typed: true
  text: All allowed inputs of a function form its {{domain}}. All outputs that occur form its {{range}}.
  decoys:
  - slope
  - graph
  accept:
  - - Domain
  - - Range
    - image
  replies:
  - piece: slope
    note: The slope says how steep a line is. It is not a set of inputs or outputs.
  - piece: graph
    note: The graph shows inputs and outputs together. Here each set needs its own name.
  reference_answer: Domain is what may go in, and range is what can come out.
  difficulty: 1
- key: domain-and-range-recall-2
  concept: domain-and-range
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two things can a formula not do with real numbers?
  typed: true
  text: It cannot divide by {{0}}, and it cannot take the square root of a {{negative}} number.
  decoys:
  - '1'
  - positive
  accept:
  - []
  - - Negative
  replies:
  - piece: '1'
    note: Dividing by 1 is harmless. It changes nothing.
  - piece: positive
    note: Positive numbers do have a real square root, such as $\sqrt{9} = 3$.
  reference_answer: These two are what you look for when no domain is given.
  difficulty: 1
- key: domain-and-range-apply-1
  concept: domain-and-range
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: $f(x) = \frac{4}{2x - 10}$. Which number is **not** allowed as an input?
  answer: 5
  tolerance: 0
  reference_answer: The bottom may not be 0. $2x - 10 = 0$ gives $x = 5$. Every other number is allowed.
  difficulty: 2
- key: function-composition-recall-1
  concept: function-composition
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In $f(g(x))$, which function works first?
  typed: true
  text: First {{g}} works on $x$. Then {{f}} works on the result.
  decoys:
  - x
  - both
  accept:
  - - G
    - g(x)
  - - F
  replies:
  - piece: x
    note: $x$ is the input that starts it all, and not a function.
  - piece: both
    note: They work one after the other. The outer one has to wait for the inner one.
  reference_answer: Work from the inside out. The function next to the input goes first.
  difficulty: 1
- key: function-composition-recall-2
  concept: function-composition
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does $f(g(x))$ tell you to do?
  options:
  - text: Put the output of $g$ into $f$
    correct: true
  - text: Multiply $f(x)$ by $g(x)$
    note: That would be written $f(x) \cdot g(x)$. Here $g(x)$ stands inside the brackets of $f$, so it is the input.
  - text: Put the output of $f$ into $g$
    note: That is $g(f(x))$. The function written last, next to $x$, works first.
  reference_answer: The brackets of $f$ hold its input, and that input is $g(x)$.
  difficulty: 1
- key: function-composition-apply-1
  concept: function-composition
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: $f(x) = 2x + 1$ and $g(x) = x^2$. What is $f(g(3))$?
  answer: 19
  tolerance: 0
  reference_answer: 'Inside first: $g(3) = 9$. Then $f(9) = 2 \cdot 9 + 1 = 19$. The other order gives $g(f(3))
    = 7^2 = 49$.'
  difficulty: 2
- key: function-composition-connect-1
  concept: function-composition
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: $f(x) = \sqrt{x}$ and $g(x) = 2x - 14$. What is the smallest input in the domain of $f(g(x))$?
  answer: 7
  tolerance: 0
  reference_answer: $f(g(x)) = \sqrt{2x - 14}$. What $g$ hands over may not be negative, so $2x - 14 \ge 0$ and
    $x \ge 7$. The 7 itself is allowed, for $\sqrt{0} = 0$.
  difficulty: 3
- key: domain-and-range-do-1
  concept: domain-and-range
  kind: check
  dimension: application
  format: blanks
  prompt: A car park has 80 places and takes 12 euros a day for each car. With $n$ cars it earns $E(n) = 12n$ euros
    that day.
  text: The domain is the whole numbers from {{0}} to {{80}}. The largest number in the range is {{960}}.
  decoys:
  - '1'
  - '92'
  - '12'
  replies:
  - piece: '1'
    note: The car park can also be empty. Then 0 cars bring in 0 euros.
  - piece: '92'
    note: That is 80 plus 12. Each of the 80 cars pays 12, so multiply.
  - piece: '12'
    note: One car brings in 12 euros. The question is about the ends of the two sets.
  reference_answer: $12 \cdot 80 = 960$. The formula would accept 100 cars, but the car park would not.
  difficulty: 2
- key: domain-and-range-do-2
  concept: domain-and-range
  kind: check
  dimension: application
  format: sort
  prompt: Which inputs does $f(x) = \frac{\sqrt{x + 4}}{x}$ allow?
  groups:
    Allowed:
    - $-4$
    - $-1$
    - $5$
    Not allowed:
    - $0$
    - $-5$
    - $-10$
  replies:
  - piece: $-4$
    note: $-4 + 4 = 0$, and the root of 0 is 0. The bottom is $-4$, which is no problem.
  - piece: $-1$
    note: $-1 + 4 = 3$ has a root, and the bottom is not 0. A negative input can be fine.
  - piece: $5$
    note: $5 + 4 = 9$ has a root, and the bottom is not 0.
  - piece: $0$
    note: The root is fine, but the bottom would be 0.
  - piece: $-5$
    note: $-5 + 4 = -1$, and no real number has the square $-1$.
  - piece: $-10$
    note: $-10 + 4 = -6$ has no real square root.
  reference_answer: The root needs $x \ge -4$, and the bottom needs $x \ne 0$. Both must hold.
  difficulty: 2
- key: domain-and-range-solve-3
  concept: domain-and-range
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Find the wrong line in the search for the domain of $f(x) = \sqrt{12 - 3x}$, and fix it.
  lines:
  - The root needs $12 - 3x \ge 0$
  - So $-3x \ge -12$
  - So $x \ge 4$
  wrong: 2
  fix: So $x \le 4$
  decoys:
  - So $x \le -4$
  - So $x \ge -4$
  replies:
  - piece: So $x \le -4$
    note: The sign does turn. But $-12$ divided by $-3$ is $+4$.
  - piece: So $x \ge -4$
    note: $-12$ divided by $-3$ is $+4$, and the sign has to turn as well.
  reference_answer: 'Dividing by $-3$ turns the sign. Test $x = 0$: $\sqrt{12}$ exists, so 0 must be in the domain.'
  difficulty: 2
- key: function-composition-do-1
  concept: function-composition
  kind: check
  dimension: application
  format: blanks
  prompt: A photo is 10 cm wide. $t(x) = 3x$ makes it three times as wide. $r(x) = x + 4$ adds a frame.
  text: 'Enlarge first, then frame: $t(10)$ is {{30}}, so $r(t(10))$ is {{34}}. Frame first, then enlarge: $t(r(10))$
    is {{42}}.'
  decoys:
  - '14'
  - '420'
  replies:
  - piece: '14'
    note: 14 is $r(10)$, the framed small photo. It still has to be enlarged.
  - piece: '420'
    note: That is 30 times 14. In a composition the outputs are not multiplied.
  reference_answer: $3 \cdot 10 + 4 = 34$, but $3 \cdot (10 + 4) = 42$. In the second case the frame is enlarged
    too.
  difficulty: 2
- key: function-composition-do-2
  concept: function-composition
  kind: check
  dimension: application
  format: order
  prompt: You put a number $x$ into $5(x - 2)^3 + 1$. Put the steps in the order in which you do them.
  items:
  - Subtract 2
  - Take the third power
  - Multiply by 5
  - Add 1
  replies:
  - piece: Add 1
    before: Multiply by 5
    note: The 1 stands outside the product, so it is added last.
  - piece: Multiply by 5
    before: Take the third power
    note: The power belongs to the bracket only. It comes before the factor 5.
  - piece: Take the third power
    before: Subtract 2
    note: The bracket is worked out first.
  reference_answer: Start next to the $x$ and work outwards. Each step takes the output of the one before.
  difficulty: 2
- key: function-composition-solve-3
  concept: function-composition
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: $f(x) = 3x - 2$ and $g(x) = x + 4$. Work out $f(g(x))$ by putting the lines in order.
  items:
  - $f(g(x)) = f(x + 4)$
  - $= 3(x + 4) - 2$
  - $= 3x + 12 - 2$
  - $= 3x + 10$
  replies:
  - piece: $= 3x + 12 - 2$
    before: $= 3(x + 4) - 2$
    note: You can only multiply out a bracket that is already there.
  - piece: $= 3x + 10$
    before: $= 3x + 12 - 2$
    note: This is the tidy result. It comes last.
  reference_answer: First put $g(x)$ inside. Then use the rule of $f$, multiply out and tidy up.
  difficulty: 2
- key: domain-and-range-distinguish-1
  concept: domain-and-range
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: $f(x) = x^2 + 2$, and every real number may go in. Where does each number belong?
  groups:
    In the domain and in the range:
    - $2$
    - $5$
    - $100$
    Only in the domain:
    - $0$
    - $1$
    - $-3$
  replies:
  - piece: $2$
    note: The input 0 gives $0^2 + 2 = 2$. So 2 does come out.
  - piece: $5$
    note: $x^2 + 2 = 5$ needs $x^2 = 3$, and $\sqrt{3}$ does that.
  - piece: $100$
    note: $x^2 + 2 = 100$ needs $x^2 = 98$, and $\sqrt{98}$ does that.
  - piece: $0$
    note: 0 may go in. To come out, $x^2$ would have to be $-2$.
  - piece: $1$
    note: 1 may go in. To come out, $x^2$ would have to be $-1$.
  - piece: $-3$
    note: $-3$ may go in and gives 11. But no output is below 2.
  reference_answer: 'Every number is in the domain. For the range, ask what can come out: $x^2$ is never negative,
    so $x^2 + 2$ is always at least 2.'
  difficulty: 3
- key: domain-and-range-transfer-1
  concept: domain-and-range
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A water tank holds 60 litres and loses 4 litres each hour. Nobody refills it. After $t$ hours it holds
    $V(t) = 60 - 4t$ litres. What is the largest input that makes sense?
  answer: 15
  tolerance: 0
  unit: hours
  reference_answer: 'After 15 hours the tank is empty: $60 - 4 \cdot 15 = 0$. For $t = 20$ the formula gives $-20$
    litres, which no tank can hold. So the domain is $0 \le t \le 15$.'
  difficulty: 3
- key: function-composition-distinguish-1
  concept: function-composition
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: $f(x) = x + 3$ and $g(x) = 2x$. Which expression does each one show?
  groups:
    $f(g(x))$:
    - $2x + 3$
    - Double, then add 3
    $g(f(x))$:
    - $2(x + 3)$
    - Add 3, then double
    $f(x) \cdot g(x)$:
    - $2x(x + 3)$
    - $2x^2 + 6x$
  replies:
  - piece: $2x + 3$
    note: $x$ is doubled first, by $g$. Then $f$ adds 3.
  - piece: Double, then add 3
    note: $g$ doubles and goes first. So $g$ is the inner function.
  - piece: $2(x + 3)$
    note: $x + 3$ comes first, and then all of it is doubled.
  - piece: Add 3, then double
    note: $f$ adds 3 and goes first. So $f$ is the inner function.
  - piece: $2x(x + 3)$
    note: 'This is $2x$ times $x + 3$: two outputs multiplied.'
  - piece: $2x^2 + 6x$
    note: Multiply out $2x(x + 3)$. An $x^2$ appears because both functions got the $x$.
  reference_answer: In a composition one function works on the output of the other, so $x$ goes in once. In a product
    both work on $x$, and the two results are multiplied.
  difficulty: 3
- key: function-composition-transfer-1
  concept: function-composition
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A sensor gives a voltage $v$. The function $c$ turns a voltage into degrees Celsius. The function $f$
    turns degrees Celsius into degrees Fahrenheit. Which expression gives the temperature in Fahrenheit?
  options:
  - text: $f(c(v))$
    correct: true
  - text: $c(f(v))$
    note: Here $f$ would work first, but it needs degrees Celsius and would get a voltage.
  - text: $f(v) \cdot c(v)$
    note: Two conversions one after the other are not a product. And $f$ cannot use a voltage.
  - text: $f(v) + c(v)$
    note: This adds two results. The output of $c$ has to go into $f$.
  reference_answer: The voltage goes into $c$, and out come degrees Celsius. That is just what $f$ needs. The output
    of the inner function must suit the outer one.
  difficulty: 3
---

## What may go in {#domain-and-range}
<!-- locator: Idea 1 -->
<!-- concept: domain-and-range -->
<!-- level: beginner -->

A concert hall has 200 seats, and a ticket costs 15 euros. So $n$ tickets bring in $E(n) = 15n$ euros.

The formula will calculate anything. It says $E(-3) = -45$ and $E(250) = 3750$. But nobody sells $-3$ tickets, and there are only 200 seats. Half a ticket makes no sense either.

So only the whole numbers from 0 to 200 may go in. Together they are the **domain** of $E$.

What can come out? 0, 15, 30, and so on, up to $15 \cdot 200 = 3000$. Together these are the **range**.

<!-- level: intermediate -->

The **domain** of a function is the set of all allowed inputs. The **range** is the set of all outputs that occur.

If no domain is given, take every real number the formula can handle. Two things are impossible:

- Dividing by 0: $\frac{1}{x - 3}$ allows every $x$ except 3.
- The square root of a negative number. $\sqrt{9}$ is 3 because $3^2 = 9$, but no real number has the square $-9$.

So $\sqrt{x - 5}$ needs $x - 5 \ge 0$, so $x \ge 5$. A square root is never negative, so the range is all $y \ge 0$.

A domain is like the coins that a machine accepts. The picture stops here: there are few coins, but a domain can hold endlessly many numbers.

<!-- level: advanced -->

The domain is part of the function. $x^2$ for all real numbers and $x^2$ for $x \ge 0$ share a formula, but only the second can be undone by a square root.

Simplifying can hide a gap. $\frac{x^2 - 9}{x - 3}$ equals $x + 3$ for every $x$ except 3. At 3 it has no value, and its graph has a hole there.

The range is often harder to find. Ask which outputs $y$ can be reached. For $x^2 - 4x + 7 = (x - 2)^2 + 3$ the square is never negative, so the range is all $y \ge 3$.

With a formula from real life, check two things: what the formula allows, and what the situation allows.


## Out of one, into the next {#function-composition}
<!-- locator: Idea 2 -->
<!-- concept: function-composition -->
<!-- level: beginner -->

A jacket costs 100 euros. You have a coupon for 10 euros off, and today there is 20% off. After 20% off you pay 80% of the price, so you multiply by $0.8$.

- Coupon first: $100 - 10 = 90$, then $90 \cdot 0.8 = 72$.
- Sale first: $100 \cdot 0.8 = 80$, then $80 - 10 = 70$.

The same two steps, but another price. The order matters.

Each step is a function. What comes out of the first goes into the second. Putting functions together like this is called **composition**.

<!-- level: intermediate -->

In the **composition** $f(g(x))$, the output of $g$ becomes the input of $f$.

Take the coupon $c(x) = x - 10$ and the sale $s(x) = 0.8x$. Work from the inside out:

$$s(c(100)) = s(90) = 72$$

$$c(s(100)) = c(80) = 70$$

It works with letters too: $s(c(x)) = 0.8(x - 10) = 0.8x - 8$.

Do not multiply the two functions: $f(g(x))$ is not $f(x) \cdot g(x)$.

Think of stations on an assembly line. What leaves the first enters the second. The picture stops here: on the line you meet the first station first, but in $s(c(x))$ you read $s$ first, although $c$ works first.

<!-- level: advanced -->

Another way to write $f(g(x))$ is $(f \circ g)(x)$. Here too, $g$ works first.

An input must pass both stations. For $f(x) = \sqrt{x}$ and $g(x) = x - 5$, any number may enter $g$. But what comes out must suit $f$, so $f(g(x)) = \sqrt{x - 5}$ needs $x \ge 5$.

Sometimes the order makes no difference. Two sales of 20% and 10% give $0.8 \cdot 0.9 = 0.72$ either way. And an [inverse function](concept:inverse-functions) undoes its partner: $f(g(x)) = x$.

Reading a formula as a composition is a skill that calculus needs. In $(3x + 1)^5$ the inner function is $3x + 1$, and the outer one takes the fifth power.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College: see the part on functions.
- [Precalculus: An Investigation of Functions](https://www.opentextbookstore.com/precalc/) by David Lippman and Melonie Rasmussen, an open textbook: chapter 1 covers domain, range and composition.
