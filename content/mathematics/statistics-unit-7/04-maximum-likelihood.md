---
slug: maximum-likelihood
title: Maximum likelihood
objectives:
- Find the explanation under which the data are most likely
- Tell “explains it well” from “is true”
concepts:
- maximum-likelihood
exercises:
- key: which-one-was-it
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Pretend that one of them is true. How likely is what you saw?
  - Multiply the chances, one for each thing you saw. Then do the same for the other.
  - 'Smaller case: coin A always shows heads, coin B half the time. You see heads, heads: A 100%, B 25%. A explains
    it better.'
  parts:
  - kind: number
    ask: 'If it’s ad A: how likely is exactly this, in %?'
    right: 12.5
    reply: 50% × 50% × 50% = 12.5%.
    slips:
    - t: 25
      note: You left out the last one.
  - kind: number
    ask: And if it’s ad B, in %?
    right: 8.1
    reply: 90% × 90% × 10% = 8.1%.
    slips:
    - t: 81
      note: You left out the last one.
  - kind: choice
    ask: Which one explains it better?
    right:
    - Ad A, 12.5% is more than 8.1%
    wrong:
    - t: Ad B, since two of three clicked
      note: With B, a “no click” is rare.
    - t: Neither, both are below 50%
      note: Any exact sequence is rare. Compare the two.
    reply: B hardly ever gets a “no”.
  prompt: 'Two ads, and somebody mixed up the lists. Share of people who click: ad A: 50%. ad B: 90%. You see: click,
    click, no click.'
  reference_answer: 'ad A: 50% × 50% × 50% = 12.5%. ad B: 90% × 90% × 10% = 8.1%.'
  difficulty: 3
- key: which-one-was-it-2
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Pretend that one of them is true. How likely is what you saw?
  - Multiply the chances, one for each thing you saw. Then do the same for the other.
  - 'Smaller case: coin A always shows heads, coin B half the time. You see heads, heads: A 100%, B 25%. A explains
    it better.'
  parts:
  - kind: number
    ask: 'If it’s bag A: how likely is exactly this, in %?'
    right: 21.6
    reply: 60% × 60% × 60% = 21.6%.
    slips:
    - t: 60
      note: That’s only one of them.
  - kind: number
    ask: And if it’s bag B, in %?
    right: 72.9
    reply: 90% × 90% × 90% = 72.9%.
    slips:
    - t: 90
      note: That’s only one of them.
  - kind: choice
    ask: Which one explains it better?
    right:
    - Bag B, 72.9% is more than 21.6%
    wrong:
    - t: Bag A, it can do that as well
      note: It can, but much more rarely.
    - t: Both equally, all have sprouted
      note: With B, you’d see that far more often.
    reply: Three out of three fits B better.
  prompt: 'Two bags of seeds, and the labels are gone. Share of seeds that sprout: bag A: 60%. bag B: 90%. You see:
    sprout, sprout, sprout.'
  reference_answer: 'bag A: 60% × 60% × 60% = 21.6%. bag B: 90% × 90% × 90% = 72.9%.'
  difficulty: 3
  case_of: which-one-was-it
- key: which-one-was-it-3
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Pretend that one of them is true. How likely is what you saw?
  - Multiply the chances, one for each thing you saw. Then do the same for the other.
  - 'Smaller case: coin A always shows heads, coin B half the time. You see heads, heads: A 100%, B 25%. A explains
    it better.'
  parts:
  - kind: number
    ask: 'If it’s Ana: how likely is exactly this, in %?'
    right: 3.2
    reply: 80% × 20% × 20% = 3.2%.
    slips:
    - t: 80
      note: You left out the last one.
  - kind: number
    ask: And if it’s Ben, in %?
    right: 14.4
    reply: 40% × 60% × 60% = 14.4%.
    slips:
    - t: 40
      note: You left out the last one.
  - kind: choice
    ask: Which one explains it better?
    right:
    - Ben, 14.4% is more than 3.2%
    wrong:
    - t: Ana, since the first one went in
      note: And then two misses. She rarely does that.
    - t: You can’t compare them
      note: 'You just did: 14.4 against 3.2.'
    reply: Two misses fit Ben better.
  prompt: 'Two basketball players, and only one throws. Share of hits: Ana: 80%. Ben: 40%. You see: hit, miss, miss.'
  reference_answer: 'Ana: 80% × 20% × 20% = 3.2%. Ben: 40% × 60% × 60% = 14.4%.'
  difficulty: 3
  case_of: which-one-was-it
- key: top-of-the-hill
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - The best guess for a share is the share you saw.
  - Best guess doesn’t mean sure. How wide is the hill around the peak?
  - 'Smaller case: 2 of 2 like it. Best guess: 100%. Would you bet on that?'
  parts:
  - kind: number
    ask: Which true share makes this most likely, in %?
    right: 70
    reply: 7 of 10 is 70%. Under any other share, you’d see this less often.
    slips:
    - t: 7
      note: That’s the count.
  - kind: choice
    ask: What may you say now?
    right:
    - 70% is the best single guess
    wrong:
    - t: It’s 70% for sure
      note: 60% or 80% would show 7 of 10 nearly as often.
    - t: With 10 people, you know nothing
      note: You know that 10% would be very odd.
    reply: Best, but not sure.
  - kind: choice
    ask: What would make you surer?
    right:
    - Ask 1,000 people
    wrong:
    - t: Ask the same 10 again
      note: You know their answer.
    - t: Calculate with more decimals
      note: That doesn’t make it any surer.
    reply: The more people, the narrower the hill.
  prompt: 7 of 10 people who tried the new page signed up.
  reference_answer: 'Best single guess: 7 of 10 is 70%.'
  difficulty: 2
- key: top-of-the-hill-2
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - The best guess for a share is the share you saw.
  - Best guess doesn’t mean sure. How wide is the hill around the peak?
  - 'Smaller case: 2 of 2 like it. Best guess: 100%. Would you bet on that?'
  parts:
  - kind: number
    ask: Which true share makes this most likely, in %?
    right: 100
    reply: 3 of 3 is 100%. Under any other share, you’d see this less often.
    slips:
    - t: 3
      note: That’s the count.
  - kind: choice
    ask: What may you say now?
    right:
    - 100% explains it best, but hardly proves it
    wrong:
    - t: Everybody in the world loves it, that’s now proven
      note: With 80%, you’d see that in half of all cases, too.
    - t: It’s 50%, either love or not
      note: With 50%, you’d see it only in 1 of 8 cases.
    reply: Three are quickly all of one mind.
  - kind: choice
    ask: What would make you surer?
    right:
    - Let 50 strangers try it
    wrong:
    - t: Ask the 3 friends how much
      note: Still only three, and they’re friends.
    - t: Bake it once more for them
      note: Still the same three.
    reply: More people, and not only friends.
  prompt: 3 of 3 friends love your cake.
  reference_answer: 'Best single guess: 3 of 3 is 100%.'
  difficulty: 2
  case_of: top-of-the-hill
- key: top-of-the-hill-3
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - The best guess for a share is the share you saw.
  - Best guess doesn’t mean sure. How wide is the hill around the peak?
  - 'Smaller case: 2 of 2 like it. Best guess: 100%. Would you bet on that?'
  parts:
  - kind: number
    ask: Which true share makes this most likely, in %?
    right: 20
    reply: 40 of 200 is 20%. Under any other share, you’d see this less often.
    slips:
    - t: 40
      note: That’s the count.
  - kind: choice
    ask: What may you say now?
    right:
    - 20% is the best single guess
    wrong:
    - t: Every fifth one will be broken
      note: On average. Luck doesn’t count along.
    - t: It’s below 10%
      note: Then 40 of 200 would be next to impossible.
    reply: And with 200, the hill is fairly narrow.
  - kind: choice
    ask: What would make you surer?
    right:
    - Count 1,000 more deliveries
    wrong:
    - t: Count the 40 broken ones again
      note: They stay 40.
    - t: Ask the driver
      note: They’d give you a feeling, not a share.
    reply: More deliveries, a narrower hill.
  prompt: In 40 of 200 deliveries, something was broken.
  reference_answer: 'Best single guess: 40 of 200 is 20%.'
  difficulty: 2
  case_of: top-of-the-hill
- key: why-squares
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - 'On a bell curve, large misses are rare. So small squares mean: likely.'
  - Subtract, square, add up. Then compare.
  - 'Smaller case: measured 2 and 4. Truth 3: 1 + 1 = 2. Truth 2: 0 + 4 = 4. So 3 is likelier.'
  parts:
  - kind: number
    ask: Suppose the truth is 6. What do the squares of the misses add up to?
    right: 29
    reply: 2² + 0² + 5² = 29.
    slips:
    - t: 7
      note: Those are the plain misses. Square them first.
  - kind: number
    ask: And if it’s 7?
    right: 26
    reply: 3² + 1² + 4² = 26.
    slips:
    - t: 8
      note: Those are the plain misses. Square them first.
  - kind: choice
    ask: Which truth makes your numbers more likely?
    right:
    - 7, its squares are smaller
    wrong:
    - t: 6, it was actually measured
      note: And it misses 11 by 5. That counts a lot.
    - t: Both equally
      note: 29 against 26.
    reply: 7 is the average. It always has the smallest squares.
  prompt: 'You weigh a letter three times. You measured 4, 6 and 11 grams. The misses follow a bell curve: small
    ones often, large ones rarely.'
  reference_answer: 'Center 6: 29. Center 7: 26, and no other gets lower.'
  difficulty: 3
- key: why-squares-2
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - 'On a bell curve, large misses are rare. So small squares mean: likely.'
  - Subtract, square, add up. Then compare.
  - 'Smaller case: measured 2 and 4. Truth 3: 1 + 1 = 2. Truth 2: 0 + 4 = 4. So 3 is likelier.'
  parts:
  - kind: number
    ask: Suppose the truth is 12. What do the squares of the misses add up to?
    right: 40
    reply: 2² + 0² + 0² + 6² = 40.
    slips:
    - t: 8
      note: Those are the plain misses. Square them first.
  - kind: number
    ask: And if it’s 13?
    right: 36
    reply: 3² + 1² + 1² + 5² = 36.
    slips:
    - t: 10
      note: Those are the plain misses. Square them first.
  - kind: choice
    ask: Which truth makes your numbers more likely?
    right:
    - 13, its squares are smaller
    wrong:
    - t: 12, since it was measured twice
      note: And it misses 18 by 6. That counts a lot.
    - t: 18, it’s the largest
      note: Then the other three are far off.
    reply: 13 is the average.
  prompt: 'You stop the time of a pendulum four times. You measured 10, 12, 12 and 18 tenths of a second. The misses
    follow a bell curve: small ones often, large ones rarely.'
  reference_answer: 'Center 12: 40. Center 13: 36, and no other gets lower.'
  difficulty: 3
  case_of: why-squares
- key: why-squares-3
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - 'On a bell curve, large misses are rare. So small squares mean: likely.'
  - Subtract, square, add up. Then compare.
  - 'Smaller case: measured 2 and 4. Truth 3: 1 + 1 = 2. Truth 2: 0 + 4 = 4. So 3 is likelier.'
  parts:
  - kind: number
    ask: Suppose the truth is 81. What do the squares of the misses add up to?
    right: 17
    reply: 1² + 0² + 4² = 17.
    slips:
    - t: 5
      note: Those are the plain misses. Square them first.
  - kind: number
    ask: And if it’s 82?
    right: 14
    reply: 2² + 1² + 3² = 14.
    slips:
    - t: 6
      note: Those are the plain misses. Square them first.
  - kind: choice
    ask: Which truth makes your numbers more likely?
    right:
    - 82, its squares are smaller
    wrong:
    - t: 81, it lies in the middle
      note: The middle one misses 85 by 4.
    - t: 85, better too long than too short
      note: Nothing was asked about safety.
    reply: 82 is the average.
  prompt: 'You measure a door three times. You measured 80, 81 and 85 inches. The misses follow a bell curve: small
    ones often, large ones rarely.'
  reference_answer: 'Center 81: 17. Center 82: 14, and no other gets lower.'
  difficulty: 3
  case_of: why-squares
- key: explains-or-true
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: sort
  groups:
    How well it explains what I saw:
    - If it’s a zebra, I’d hear hooves
    How likely it is to be true:
    - 'Hooves in Ohio: surely a horse'
  replies:
  - piece: 'Hooves in Ohio: surely a horse'
    note: A zebra explains it just as well. But horses are common.
  prompt: Which question does this sentence answer?
  reference_answer: “If this is true, how often would I see that?” is only half. For “is it true?”, you also need
    how **common** it is.
  difficulty: 2
- key: explains-or-true-2
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: sort
  groups:
    How well it explains what I saw:
    - A loaded dice shows four sixes often
    How likely it is to be true:
    - Most dice are fine, so it was luck
    - One in 1,000 dice is loaded
  replies:
  - piece: One in 1,000 dice is loaded
    note: That’s how common it is, before any throw.
  prompt: Which question does this sentence answer?
  reference_answer: “If this is true, how often would I see that?” is only half. For “is it true?”, you also need
    how **common** it is.
  difficulty: 2
  case_of: explains-or-true
- key: explains-or-true-3
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: sort
  groups:
    How well it explains what I saw:
    - With the flu, 90% have a fever
    - With 70%, I’d see 7 of 10 most often
    How likely it is to be true:
    - In July, a fever is rarely the flu
  replies:
  - piece: With the flu, 90% have a fever
    note: That starts from the flu. It doesn’t say how common it is.
  prompt: Which question does this sentence answer?
  reference_answer: “If this is true, how often would I see that?” is only half. For “is it true?”, you also need
    how **common** it is.
  difficulty: 2
  case_of: explains-or-true
- key: likely-recall-1
  concept: maximum-likelihood
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Pretend each one is {{true}}. Work out how likely you’d {{see}} what you saw. Take the one where that is
    {{largest}}.
  decoys:
  - 'false'
  - want
  - smallest
  prompt: How do you choose between several explanations? Fill in the rule.
  reference_answer: Pretend each is true, and compare how likely the data would be.
  difficulty: 1
- key: likely-recall-2
  concept: maximum-likelihood
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: 12 of 48 people click. Which true share makes that most likely, in %?
  reference_answer: The share you saw.
  difficulty: 1
- key: likely-apply-1
  concept: maximum-likelihood
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 4
  tolerance: 0
  unit: '%'
  prompt: A machine makes 20% bad parts. How likely is “bad, bad”, in %?
  reference_answer: 20% × 20%.
  difficulty: 2
- key: likely-apply-2
  concept: maximum-likelihood
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: Bus A
    correct: true
  - text: Bus B
    note: 0.2 × 0.2 × 0.8 = 3.2%.
  - text: Both equally
    note: 12.5% against 3.2%.
  prompt: 'You see: late, late, on time. Bus A is late 50% of the time, bus B 20%. Which one explains it better?'
  reference_answer: 'A: 12.5%. B: 3.2%.'
  difficulty: 3
- key: likely-distinguish-1
  concept: maximum-likelihood
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Right:
    - It would explain the light
    Wrong:
    - So it was probably aliens
    - So no plane can be the reason
  replies:
  - piece: So it was probably aliens
    note: You’d also have to know how common aliens are.
  prompt: “Aliens would explain the light in the sky perfectly.” Which sentences are right?
  reference_answer: Explaining well isn’t the same as being true.
  difficulty: 3
- key: likely-transfer-1
  concept: maximum-likelihood
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: They speak for the dog
    correct: true
  - text: They prove it was the dog
    note: Your brother could have been sloppy, just this once.
  - text: They speak for your brother
    note: He never leaves any.
  prompt: The cookies are gone. The dog would leave crumbs, your brother never does. There are crumbs everywhere.
    What do crumbs tell you?
  reference_answer: They’re more likely with one than with the other.
  difficulty: 3
- key: likely-connect-1
  concept: maximum-likelihood
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'def chance(p):'
  - '    return p**7 * (100 - p)**3'
  - shares = range(10, 100, 10)
  - best = min(shares, key=chance)
  - print(best)
  wrong: 3
  fix: best = max(shares, key=chance)
  decoys:
  - best = max(shares)
  - best = sum(shares) / 9
  replies:
  - piece: best = max(shares)
    note: That’s simply the largest share, 90.
  prompt: 'The code should find the share, in %, that makes 7 of 10 most likely: 70. Fix the wrong line.'
  reference_answer: Take the largest chance.
  difficulty: 3
---

## Turn the question around {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: maximum-likelihood -->
<!-- short -->

You don’t know the truth, but you know what you saw. So try out truths.

<!-- figure: 1 -->

<!-- figure: 2 -->

<!-- task: which-one-was-it -->

<!-- task: top-of-the-hill -->

### The squares come back
Remember the line with the smallest squares? Here’s where they come from.

<!-- task: why-squares -->

## Explains it, but is it true? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: maximum-likelihood -->
<!-- short -->

<!-- figure: 3 -->

<!-- task: explains-or-true -->

### Tell a friend
Ask every explanation: if you were true, how often would I see **this**? The best answer wins. But a zebra also explains hooves. So ask how **common** it is as well.

Next puzzle: a model matched last month’s sign-ups **perfectly**. This month, it’s off by half. Who’s guilty?

## Trying out truths {#full-1}
<!-- locator: Full text -->

10 people see the new page, and 7 sign up. What’s the true share?

Try some out. If it were 30%, you’d see exactly 7 of 10 in only 0.9% of cases. With 50%, in 11.7%. With 70%, in 26.7%. With 90%, in 5.7% again. 70% makes what you saw most likely, so that’s the best single guess.

It works with any explanation you can calculate with. Is it ad A or ad B? Multiply the chances of what you saw, once for A and once for B, and compare.

Even the smallest squares come from here. If misses follow a bell curve, large ones are rare. The line that makes your points most likely is then exactly the one with the smallest squares. And the best single number for a few measurements is their average.

## Where it stops working {#full-2}
<!-- locator: Full text -->

**Few data.** 3 of 3 like your cake. The best explanation is 100%. Hardly anybody would bet on it. The peak tells you where the hill is highest, not how wide it is.

**Rare explanations.** A zebra explains hooves as well as a horse. What’s missing is how common each one is. Bayes’ rule brings in both.

**The right one isn’t on the list.** Maximum likelihood takes the best of those you’ve tried. If all of them are wrong, it takes the least wrong one, without a warning.

**Misses without a bell curve.** With wild outliers, the smallest squares aren’t the best choice anymore.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Maximum likelihood estimates, class 10](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials) from the class notes of MIT’s free course 18.05.
- [Regression analysis](https://seeing-theory.brown.edu/regression-analysis/) pictures to play with, from Seeing Theory.
