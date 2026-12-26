---
slug: a-share-of-what
title: A share of what?
objectives:
- Add, multiply and divide fractions
- Work with percentages and ratios, and always say what the whole is
concepts:
- fraction-arithmetic
- percent-and-ratio
exercises:
- key: fraction-arithmetic-recall-1
  concept: fraction-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the rule for adding fractions.
  typed: true
  accept:
  - - Bottom
    - lower
    - denominator
    - denominators
    - bottom number
  - - Top
    - tops
    - upper
    - numerator
    - numerators
    - top number
  text: First give both fractions the same {{bottom}}. Then add the {{top}} numbers.
  decoys:
  - largest
  - both
  replies:
  - piece: largest
    note: The size of a number is not the point. Which one names the size of the pieces?
  - piece: both
    note: If you add both, $\frac{1}{2} + \frac{1}{2}$ becomes $\frac{2}{4}$, which is only a half.
  reference_answer: The bottom names the size of the pieces, and the top counts them. Count only pieces of one size.
  difficulty: 1
- key: fraction-arithmetic-recall-2
  concept: fraction-arithmetic
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Write a fraction such as 5/7 in lowest terms, or a whole number.
  typed: true
  accept:
  - []
  - - 4/1
  text: $\frac{2}{3}$ of $\frac{1}{5}$ is {{2/15}}. Dividing by $\frac{1}{4}$ is the same as multiplying by {{4}}.
  decoys:
  - 3/8
  - 1/4
  replies:
  - piece: 3/8
    note: That adds the tops and adds the bottoms. "Of" means times.
  - piece: 1/4
    note: Turn the fraction over before you multiply.
  reference_answer: $\frac{2 \cdot 1}{3 \cdot 5} = \frac{2}{15}$, and $\frac{1}{4}$ turned over is $\frac{4}{1}
    = 4$.
  difficulty: 1
- key: fraction-arithmetic-apply-1
  concept: fraction-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is $\frac{5}{6} - \frac{1}{4}$? Give a fraction, or a decimal with three places.
  answer: 0.5833333333
  tolerance: 0.0005
  reference_answer: 'Twelfths fit both: $\frac{10}{12} - \frac{3}{12} = \frac{7}{12} \approx 0.583$.'
  difficulty: 2
- key: percent-and-ratio-recall-1
  concept: percent-and-ratio
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Complete the meaning, and use it.
  typed: true
  accept:
  - - hundred
    - a hundred
    - one hundred
  - - '.07'
    - '0.070'
    - 7/100
  text: Percent means out of {{100}}. So 7% as a decimal is {{0.07}}.
  decoys:
  - '0.7'
  - '10'
  replies:
  - piece: '0.7'
    note: That is $\frac{7}{10}$, or 70%.
  - piece: '10'
    note: 'Out of ten would be tenths. Think of a century: 100 years.'
  reference_answer: $7\% = \frac{7}{100} = 0.07$.
  difficulty: 1
- key: percent-and-ratio-recall-2
  concept: percent-and-ratio
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A battery goes from 40% to 50%.
  typed: true
  accept:
  - []
  - - 25%
  text: That is {{10}} percentage points more. Compared with the charge before, it is {{25}} percent more.
  decoys:
  - '20'
  - '90'
  replies:
  - piece: '20'
    note: That divides by the new value, 50. A change is measured against the old one.
  - piece: '90'
    note: That is the sum of the two. You need the difference.
  reference_answer: The difference is 10 points. And $\frac{10}{40} = 0.25$, so 25 percent more than before.
  difficulty: 1
- key: percent-and-ratio-apply-1
  concept: percent-and-ratio
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: With 30% off, a jacket costs 63 euros. What did it cost before?
  answer: 90
  tolerance: 0
  unit: euros
  reference_answer: 63 is 70% of the old price, so the old price is $63 \div 0.7 = 90$. Adding 30% to 63 gives $81.90$,
    because it takes the wrong whole.
  difficulty: 2
- key: percent-and-ratio-connect-1
  concept: percent-and-ratio
  kind: end_check
  stage: connect
  dimension: synthesis
  format: numeric
  prompt: A download brings $\frac{1}{4}$ of the file in the first minute and $\frac{1}{5}$ of the file in the second.
    How many percent of the file are still missing?
  answer: 55
  tolerance: 0
  unit: percent
  reference_answer: 'Both fractions are shares of the same whole, so you may add them: $\frac{5}{20} + \frac{4}{20}
    = \frac{9}{20}$. Missing are $\frac{11}{20} = \frac{55}{100}$, and that is 55%.'
  difficulty: 3
- key: fraction-arithmetic-do-1
  concept: fraction-arithmetic
  kind: check
  dimension: application
  format: blanks
  prompt: Add $\frac{1}{4}$ and $\frac{1}{6}$.
  text: Both 4 and 6 go into {{12}}. So $\frac{1}{4}$ becomes {{3}} pieces and $\frac{1}{6}$ becomes {{2}} pieces
    of the new size. Together that is $\frac{5}{12}$.
  decoys:
  - '10'
  - '1'
  replies:
  - piece: '10'
    note: 10 is $4 + 6$, but neither 4 nor 6 goes into it.
  - piece: '1'
    note: If the bottom gets larger, the top has to grow with it. One twelfth is less than a quarter.
  reference_answer: $\frac{1}{4} = \frac{3}{12}$ and $\frac{1}{6} = \frac{2}{12}$.
  difficulty: 2
- key: fraction-arithmetic-do-2
  concept: fraction-arithmetic
  kind: check
  dimension: application
  format: order
  prompt: Put the fractions in order, smallest first.
  items:
  - $\frac{1}{3}$
  - $\frac{2}{5}$
  - $\frac{1}{2}$
  - $\frac{3}{5}$
  - $\frac{3}{4}$
  replies:
  - piece: $\frac{2}{5}$
    before: $\frac{1}{3}$
    note: In fifteenths they are $\frac{6}{15}$ and $\frac{5}{15}$. So $\frac{1}{3}$ is smaller.
  - piece: $\frac{3}{4}$
    before: $\frac{3}{5}$
    note: Both count 3 pieces. Fifths are smaller pieces than quarters.
  - piece: $\frac{1}{2}$
    before: $\frac{2}{5}$
    note: Half of 5 is $2.5$, so 2 fifths are less than a half.
  reference_answer: As decimals they are $0.333\dots$, $0.4$, $0.5$, $0.6$ and $0.75$. A large bottom number means
    small pieces.
  difficulty: 2
- key: fraction-arithmetic-solve-3
  concept: fraction-arithmetic
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Somebody adds $\frac{3}{4}$ and $\frac{2}{5}$. Find the wrong line and fix it.
  wrong: 2
  fix: $\frac{15}{20} + \frac{8}{20} = \frac{23}{20}$
  lines:
  - $\frac{3}{4} = \frac{15}{20}$
  - $\frac{2}{5} = \frac{8}{20}$
  - $\frac{15}{20} + \frac{8}{20} = \frac{23}{40}$
  decoys:
  - $\frac{15}{20} + \frac{8}{20} = \frac{120}{20}$
  - $\frac{15}{20} + \frac{8}{20} = \frac{7}{20}$
  replies:
  - piece: $\frac{15}{20} + \frac{8}{20} = \frac{120}{20}$
    note: 120 is 15 times 8. Here the pieces are added.
  - piece: $\frac{15}{20} + \frac{8}{20} = \frac{7}{20}$
    note: 7 is 15 minus 8. Here the pieces are added.
  reference_answer: 15 pieces and 8 pieces are 23 pieces, and their size stays a twentieth. The sum is a little
    more than 1.
  difficulty: 2
- key: percent-and-ratio-do-1
  concept: percent-and-ratio
  kind: check
  dimension: application
  format: blanks
  prompt: Sand and cement are mixed 5 to 2. You need 21 kg of the mixture.
  text: There are {{7}} parts in all, and each part weighs {{3}} kg. So you need {{15}} kg of sand.
  decoys:
  - '10'
  - '6'
  replies:
  - piece: '10'
    note: '10 is 5 times 2. The parts are added: 5 of sand and 2 of cement.'
  - piece: '6'
    note: '6 kg is the cement: 2 parts of 3 kg. The sand has 5 parts.'
  reference_answer: $21 \div 7 = 3$, and $5 \cdot 3 = 15$. The cement weighs $2 \cdot 3 = 6$ kg.
  difficulty: 2
- key: percent-and-ratio-do-2
  concept: percent-and-ratio
  kind: check
  dimension: application
  format: sort
  prompt: A price has changed. In each sentence, which price is the whole, that is 100 percent?
  groups:
    The old price:
    - The price rose by 10%
    - You now pay 20% less than before
    - The price doubled, so it rose by 100%
    The new price:
    - Of the price you pay now, 19% is tax
    - Before, it was 10% cheaper than it is now
  replies:
  - piece: The price rose by 10%
    note: A rise is measured against the price before it.
  - piece: You now pay 20% less than before
    note: '"Than before" names the whole: the old price.'
  - piece: The price doubled, so it rose by 100%
    note: The rise is as large as the old price.
  - piece: Of the price you pay now, 19% is tax
    note: '"Of the price you pay now" names the whole.'
  - piece: Before, it was 10% cheaper than it is now
    note: '"Than it is now" names the whole: the new price.'
  reference_answer: Look for the words after "of" or "than". They name the whole.
  difficulty: 2
- key: percent-and-ratio-solve-3
  concept: percent-and-ratio
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A rent rises from 500 to 600 euros. Find the wrong line and fix it.
  wrong: 1
  fix: $\frac{100}{500} = 0.2$, so it rises by 20%.
  lines:
  - The rent rises by $600 - 500 = 100$ euros.
  - $\frac{100}{600} \approx 0.17$, so it rises by 17%.
  - The new rent is six fifths of the old one.
  decoys:
  - $\frac{600}{500} = 1.2$, so it rises by 120%.
  - The rise is 100, so it rises by 100%.
  replies:
  - piece: $\frac{600}{500} = 1.2$, so it rises by 120%.
    note: The new rent *is* 120% of the old one. The rise is only the part above 100%.
  - piece: The rise is 100, so it rises by 100%.
    note: 100 euros are not 100 percent. A rise by 100% would double the rent.
  reference_answer: A change is measured against the old value, and here that is 500.
  difficulty: 2
- key: fraction-arithmetic-distinguish-1
  concept: fraction-arithmetic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What do you have to do with the two fractions?
  groups:
    Add:
    - You drink 1/2 litre, then 3/4 litre. How much in all?
    - You walk 3/4 km, then 1/2 km. How far in all?
    Multiply:
    - A bottle holds 3/4 litre. How much is half of it?
    - 3/4 of the class came, 1/3 of them late. Which share?
    Divide:
    - How many 1/8 litre glasses does 3/4 litre fill?
    - 3/4 m of ribbon is cut into 1/4 m pieces. How many?
  replies:
  - piece: You drink 1/2 litre, then 3/4 litre. How much in all?
    note: 'Two amounts are put together: $\frac{5}{4}$ litres.'
  - piece: You walk 3/4 km, then 1/2 km. How far in all?
    note: 'One way after the other: $\frac{5}{4}$ km.'
  - piece: A bottle holds 3/4 litre. How much is half of it?
    note: '"Half of" means times $\frac{1}{2}$: $\frac{3}{8}$ litre.'
  - piece: 3/4 of the class came, 1/3 of them late. Which share?
    note: 'A share of a share: $\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}$ of the class.'
  - piece: How many 1/8 litre glasses does 3/4 litre fill?
    note: How often does one fit into the other? $\frac{3}{4} \div \frac{1}{8} = 6$.
  - piece: 3/4 m of ribbon is cut into 1/4 m pieces. How many?
    note: How often does a piece fit in? $\frac{3}{4} \div \frac{1}{4} = 3$.
  reference_answer: 'Put together: add. A share *of* something: multiply. How often does it fit in: divide.'
  difficulty: 3
- key: fraction-arithmetic-transfer-1
  concept: fraction-arithmetic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: One pump fills a tank in 3 hours, and a second one in 6 hours. Both run at the same time. Which share
    of the tank do they fill in one hour? Give a fraction or a decimal.
  answer: 0.5
  tolerance: 0
  reference_answer: In one hour the first fills $\frac{1}{3}$ and the second $\frac{1}{6}$. Together that is $\frac{2}{6}
    + \frac{1}{6} = \frac{3}{6} = \frac{1}{2}$. So the tank is full after 2 hours.
  difficulty: 3
- key: percent-and-ratio-distinguish-1
  concept: percent-and-ratio
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Which word is missing at the end: "percentage points" or "percent"?'
  groups:
    Percentage points:
    - Turnout goes from 60% to 66%. It is up by 6 ...
    - A fee goes from 2% to 3%. It is up by 1 ...
    Percent:
    - Turnout goes from 60% to 66%. It is up by 10 ...
    - A fee goes from 2% to 3%. It is up by 50 ...
    - A price goes from 80 to 88 euros. It is up by 10 ...
  replies:
  - piece: Turnout goes from 60% to 66%. It is up by 6 ...
    note: $66 - 60 = 6$ is the plain difference of two percentages.
  - piece: A fee goes from 2% to 3%. It is up by 1 ...
    note: $3 - 2 = 1$ is the plain difference of two percentages.
  - piece: Turnout goes from 60% to 66%. It is up by 10 ...
    note: '$\frac{6}{60} = 0.1$: it is 10 percent more than before.'
  - piece: A fee goes from 2% to 3%. It is up by 50 ...
    note: '$\frac{1}{2} = 0.5$: the fee is half as high again as before.'
  - piece: A price goes from 80 to 88 euros. It is up by 10 ...
    note: $\frac{8}{80} = 0.1$. Prices are no percentages, so there are no points here.
  reference_answer: Points are the plain difference between two percentages. Percent compares the change with the
    old value.
  difficulty: 3
- key: percent-and-ratio-transfer-1
  concept: percent-and-ratio
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: '1,000 emails arrive, and 40 of them are spam. A filter marks 40 emails: 30 are spam, and 10 are harmless.
    How many percent of the spam did the filter find?'
  answer: 75
  tolerance: 0
  unit: percent
  reference_answer: 'The whole is the spam: 40 emails. The filter found 30 of them, and $\frac{30}{40} = 0.75$.
    All 1,000 emails are a different whole, and they would give only 3%.'
  difficulty: 3
---

## Halves and thirds {#fraction-arithmetic}
<!-- locator: Idea 1 -->
<!-- concept: fraction-arithmetic -->
<!-- level: beginner -->

Half a pizza is left over, and a third of another one of the same size. How much is that together? You cannot count "2 pieces", because the pieces have different sizes.

So cut both into sixths. The half becomes 3 sixths. The third becomes 2 sixths. Now you can count: 5 sixths.

$$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$$

The bottom number names the size of the pieces. The top number counts them.

<!-- level: intermediate -->

A **fraction** $\frac{a}{b}$ stands for $a$ pieces, where $b$ of these pieces make one whole.

- **Add or subtract**: give both the same bottom, then add or subtract the tops. $\frac{3}{4} - \frac{1}{6} = \frac{9}{12} - \frac{2}{12} = \frac{7}{12}$
- **Multiply**: top times top, bottom times bottom. "Of" means times: $\frac{2}{3}$ of $\frac{3}{4}$ is $\frac{6}{12} = \frac{1}{2}$.
- **Divide**: turn the second fraction over, then multiply. $\frac{3}{4} \div \frac{1}{8} = \frac{3}{4} \cdot \frac{8}{1} = 6$

Top and bottom times the same number changes the look, and not the value: $\frac{1}{2} = \frac{3}{6}$.

It is like money: you add euros and dollars only after changing them into one currency. The picture stops here: exchange rates change, but $\frac{1}{2}$ is always $\frac{3}{6}$.

<!-- level: advanced -->

Why not add the bottoms as well? Then $\frac{1}{2} + \frac{1}{2}$ would be $\frac{2}{4}$, and two halves would make a half.

Dividing by a number between 0 and 1 makes things *larger*. $6 \div \frac{1}{2}$ asks how many halves fit into 6. There are 12.

You may cancel only what multiplies the whole top and the whole bottom. $\frac{2 \cdot 5}{2 \cdot 7} = \frac{5}{7}$ is fine. But $\frac{2 + 5}{2 + 7}$ is $\frac{7}{9}$, and not $\frac{5}{7}$.

Python can calculate with exact fractions. With `from fractions import Fraction`, the sum `Fraction(1, 10) + Fraction(2, 10)` is exactly `Fraction(3, 10)`, while `0.1 + 0.2` is slightly off.


## Five points or 25 percent? {#percent-and-ratio}
<!-- locator: Idea 2 -->
<!-- concept: percent-and-ratio -->
<!-- level: beginner -->

Your phone was at 20% and is now at 25%. Is that 5 more or 25 percent more?

Both are right. It is 5 points more, measured against the full battery. But against the 20 you had before, 5 is a quarter, and a quarter is 25 percent.

So always ask: percent *of what*?

A ratio shares something out. Mix blue and white paint 3 to 2, in a bucket of 10 litres. That is $3 + 2 = 5$ parts, so each part is 2 litres. You need 6 litres of blue and 4 of white.

<!-- level: intermediate -->

A **percentage** is a share out of 100 of some whole: $15\% = \frac{15}{100} = 0.15$. A **ratio** compares two amounts by division.

- **Find a share**: 15% of 80 is $0.15 \cdot 80 = 12$.
- **Find a change**: divide it by the *old* value. From 80 to 92 it is $\frac{12}{80}$, so 15% more. The difference of two percentages is counted in **percentage points**.
- **Go back**: after 20% off, a bag costs 60. That is 80% of the old price: $60 \div 0.8 = 75$.
- **Share out** 3 to 2: 5 parts, so $\frac{3}{5}$ and $\frac{2}{5}$ of the whole.

"Percent" is like "half full": half a cup is less than half a lake. The picture stops here: a cup is never more than full, but a change can exceed 100%.

<!-- level: advanced -->

Up by 25% and then down by 25% does not bring you back, since the whole has changed. From 20 to 25 is 25% up, but from 25 to 20 is only 20% down. How such changes add up over years comes later, in Growing fast.

Large percentages can hide small numbers. If a risk grows from 1 in 10,000 to 2 in 10,000, it is 100% higher. It has grown by only $0.01$ percentage points. Honest reports give both.

A ratio is not yet a share. At 3 to 2, the blue paint is $\frac{3}{2}$ of the *white* paint, but $\frac{3}{5}$ of the *mixture*.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [ORCCA](https://spot.pcc.edu/math/orcca/ed2/html/section-fractions-and-fraction-arithmetic.html), open resources for algebra from Portland Community College: see the section on fractions.
- [ORCCA, percentages](https://spot.pcc.edu/math/orcca/ed2/html/section-percentages.html): more examples from shops and surveys.
