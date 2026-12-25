---
slug: growing-fast
title: Growing fast
objectives:
- Tell growth by a factor from growth by an amount
- Use a logarithm to find an exponent
concepts:
- exponential-growth
- logarithms
exercises:
- key: exponential-growth-recall-1
  concept: exponential-growth
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What stays the same from step to step in exponential growth?
  options:
  - text: The factor
    correct: true
  - text: The amount that is added
    note: That is linear growth. Here the amount itself grows.
  - text: The value
    note: Then there would be no growth at all.
  reference_answer: Each step multiplies by the same number.
  difficulty: 1
- key: exponential-growth-recall-2
  concept: exponential-growth
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Prices rise by 3% each year. What is the growth factor?
  options:
  - text: $1.03$
    correct: true
  - text: $0.03$
    note: That is only the increase. The old price has to stay too.
  - text: $1.3$
    note: That would be a rise of 30%.
  reference_answer: $100\% + 3\% = 103\% = 1.03$.
  difficulty: 1
- key: exponential-growth-apply-1
  concept: exponential-growth
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A town of 8,000 people loses half its people every 20 years. How many are left after 60 years?
  answer: 1000
  tolerance: 0
  reference_answer: '60 years are three halvings: 4,000, then 2,000, then 1,000.'
  difficulty: 2
- key: logarithms-recall-1
  concept: logarithms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is $\log_{10} 1000$?
  options:
  - text: '3'
    correct: true
  - text: '100'
    note: This divides by 10. Ask for the exponent instead.
  - text: '30'
    note: The logarithm is the number of tens that are multiplied.
  reference_answer: $10^3 = 1000$.
  difficulty: 1
- key: logarithms-recall-2
  concept: logarithms
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What question does $\log_2 64$ ask?
  options:
  - text: To which power must 2 be raised to give 64?
    correct: true
  - text: What is half of 64, taken as a number?
    note: That is 32. Dividing once is not a logarithm.
  - text: What is 64 raised to the power of 2?
    note: That goes the other way, and with the wrong base.
  reference_answer: $2^6 = 64$, so the answer is 6.
  difficulty: 1
- key: logarithms-apply-1
  concept: logarithms
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list of 1,024 names is halved again and again. After how many halvings is one name left?
  answer: 10
  tolerance: 0
  reference_answer: $2^{10} = 1024$, so $\log_2 1024 = 10$. This is why binary search is so fast.
  difficulty: 2
- key: logarithms-connect-1
  concept: logarithms
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You want to know *when* $500 \cdot 1.1^t$ reaches 2,000. Why do you need a logarithm?
  options:
  - text: The unknown is in the exponent
    correct: true
  - text: The numbers are too large for algebra
    note: Size is not the difficulty.
  - text: Growth of 10% is not a whole number
    note: The factor 1.1 may be any positive number.
  reference_answer: $1.1^t = 4$, so $t = \frac{\log 4}{\log 1.1} \approx 14.5$.
  difficulty: 3
- key: exponential-growth-do-1
  concept: exponential-growth
  kind: check
  dimension: application
  format: sort
  prompt: How does it grow?
  groups:
    By the same amount:
    - Saving 50 euros each month
    - A candle that loses 2 cm each hour
    By the same factor:
    - Bacteria that double every hour
    - A price that rises by 4% each year
  reference_answer: Per cent means a factor. Cents and centimetres mean an amount.
  difficulty: 2
- key: exponential-growth-do-2
  concept: exponential-growth
  kind: check
  dimension: application
  format: blanks
  prompt: Find the growth factors.
  text: 'Up 12%: {{1.12}}. Down 12%: {{0.88}}. Doubling: {{2}}.'
  decoys:
  - '0.12'
  - '1.2'
  - '12'
  reference_answer: Start from 1, which is the whole, then add or take away the change.
  difficulty: 2
- key: exponential-growth-solve-3
  concept: exponential-growth
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A share falls by 20% and then rises by 20%. Find the wrong line and fix it.
  lines:
  - The first factor is 0.8.
  - The second factor is 1.2.
  - 'Together: $-20\% + 20\% = 0\%$'
  wrong: 2
  fix: 'Together: $0.8 \cdot 1.2 = 0.96$'
  decoys:
  - 'Together: $0.8 + 1.2 = 2$'
  - 'Together: $1.2 - 0.8 = 0.4$'
  reference_answer: Factors are multiplied. In the end 4% is missing, since the rise starts from a smaller value.
  difficulty: 2
- key: logarithms-do-1
  concept: logarithms
  kind: check
  dimension: application
  format: sort
  prompt: Put each logarithm in its place.
  groups:
    Equal to 2:
    - $\log_{10} 100$
    - $\log_3 9$
    Equal to 3:
    - $\log_2 8$
    - $\log_{10} 1000$
    Equal to 0:
    - $\log_5 1$
  reference_answer: 'Ask each time: which exponent do I need?'
  difficulty: 2
- key: logarithms-do-2
  concept: logarithms
  kind: check
  dimension: application
  format: blanks
  prompt: Say the same thing in two ways.
  text: $2^4 = 16$ means that the logarithm of {{16}} to the base {{2}} is {{4}}.
  decoys:
  - '8'
  - '32'
  reference_answer: The logarithm is the exponent.
  difficulty: 2
- key: logarithms-solve-3
  concept: logarithms
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: When does $3 \cdot 2^t$ reach 96? Put the steps in order.
  items:
  - $3 \cdot 2^t = 96$
  - $2^t = 32$
  - $t = \log_2 32$
  - $t = 5$
  reference_answer: First get the power alone, then ask for the exponent.
  difficulty: 2
- key: exponential-growth-distinguish-1
  concept: exponential-growth
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: How does each list go on?
  groups:
    By the same amount:
    - 5, 8, 11, 14
    - 100, 90, 80, 70
    By the same factor:
    - 3, 6, 12, 24
    - 80, 40, 20, 10
    By neither:
    - 1, 4, 9, 16
  reference_answer: Subtract neighbours, and then divide them. In the last list, the steps are 3, 5 and 7, and the
    factors are 4, 2.25 and about 1.8. Growing faster and faster is not enough to be exponential.
  difficulty: 2
- key: exponential-growth-transfer-1
  concept: exponential-growth
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A program cannot reach a server. It waits 1 second and tries again. After each failure it doubles the
    waiting time: 1, 2, 4 and so on. All tries fail. How many seconds has it waited in total after 8 waits?'
  answer: 255
  tolerance: 0
  unit: seconds
  reference_answer: $1 + 2 + 4 + \dots + 128 = 255$, one less than $2^8$. Doubling makes a crowd of programs back
    off quickly, so that a server in trouble gets time to recover.
  difficulty: 4
- key: logarithms-distinguish-1
  concept: logarithms
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Do these rules hold for all positive $x$ and $y$?
  groups:
    Always:
    - $\log(xy) = \log x + \log y$
    - $\log(x^3) = 3 \log x$
    Not in general:
    - $\log(x + y) = \log x + \log y$
    - $(\log x)^2 = 2 \log x$
  reference_answer: A logarithm turns a product into a sum, and there is no rule for a sum. In the last line the
    logarithm itself is squared, and not the $x$ inside it.
  difficulty: 3
- key: logarithms-transfer-1
  concept: logarithms
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: To find a name in a sorted list, you look in the middle and throw away the half that cannot hold it. A
    list with $2^{20}$ names, about a million, takes about 20 looks. How many looks does a list take that is 1,024
    times as long?
  answer: 30
  tolerance: 1
  unit: looks
  reference_answer: $1024 = 2^{10}$, so the list has $2^{30}$ names and takes about 30 looks. A thousand times the
    data costs only 10 more steps. That is the power of a logarithm.
  difficulty: 3
---

## Times two, times two, times two {#exponential-growth}
<!-- locator: Idea 1 -->
<!-- concept: exponential-growth -->
<!-- level: beginner -->

Would you rather have 100 euros a day for a month? Or 1 cent today, 2 tomorrow, 4 the next day, always double?

After 10 days, the cents have brought you just 10 euros. The other offer has brought 1,000.

But on day 30 *alone* the cents bring more than 5 million euros.

Adding the same amount makes a straight line. Multiplying by the same *factor* starts slowly, and then explodes.

<!-- level: intermediate -->

**Exponential growth**: $y = a \cdot b^t$, with starting value $a$ and growth factor $b$.

- Growth of 5% per year: the factor is $1.05$.
- A loss of 20% per year: the factor is $0.8$.

1,000 at 5% for 10 years: $1000 \cdot 1.05^{10} \approx 1629$. It is more than 1,500, as the interest earns interest too.

Percentages do not simply add. Up 50% and then down 50% gives $1.5 \cdot 0.5 = 0.75$: a loss of 25%.

<!-- level: advanced -->

The **doubling time** is constant: a quantity that doubles in 7 years doubles again in the next 7. The rule of 70 estimates it: at $p$ per cent it takes about $\frac{70}{p}$ steps, since $\ln 2 \approx 0.69$.

Nothing real grows exponentially for ever. Bacteria run out of food, and epidemics out of people who can still be infected. The usual next model is **logistic growth**, which begins in the same way and then levels off. In the early phase, the two can hardly be told apart from data, and this makes forecasts so uncertain just when they are most wanted.


## How many times? {#logarithms}
<!-- locator: Idea 2 -->
<!-- concept: logarithms -->
<!-- level: beginner -->

You fold a sheet of paper. Each fold doubles the layers: 2, 4, 8, 16, 32. How many folds for 32 layers? Count them: 5.

That is a **logarithm**: *how many times* must I multiply?

$2^5 = 32$, so $\log_2 32 = 5$.

Same fact, asked the other way round. The power asks "what comes out?". The logarithm asks "how many times?".

<!-- level: intermediate -->

$\log_b x = y$ means exactly $b^y = x$.

Since powers turn addition into multiplication, logarithms do the reverse:

- $\log(xy) = \log x + \log y$
- $\log\frac{x}{y} = \log x - \log y$
- $\log(x^n) = n \log x$

The last rule brings an exponent down to where you can reach it. When does money at 5% double?

$$1.05^t = 2 \;\Rightarrow\; t = \frac{\log 2}{\log 1.05} \approx 14.2 \text{ years}$$

There is no rule for $\log(x + y)$, and no logarithm of zero or of a negative number.

<!-- level: advanced -->

Any base will do, as they differ only by a constant factor: $\log_b x = \frac{\ln x}{\ln b}$. The natural logarithm $\ln$ has base $e \approx 2.718$, and calculus prefers it, for the slope of $e^x$ is $e^x$ itself.

Logarithmic scales show *ratios*. On the scale for earthquakes, one step of magnitude means waves with ten times the amplitude and roughly 32 times the energy. With pH, one step means a tenfold change in acidity. On such a scale, exponential growth looks like a straight line. This makes it easy to see whether growth is slowing down, and also easy to miss how large the numbers have become.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/orcca.html), open resources for algebra from Portland Community College.
- [Mathematics LibreTexts](https://math.libretexts.org/), a library of open textbooks.
