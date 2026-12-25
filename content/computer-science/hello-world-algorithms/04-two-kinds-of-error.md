---
slug: two-kinds-of-error
title: 'Medicine and justice: who is wrongly flagged?'
objectives:
- Work out false alarms and misses from sensitivity and specificity
- Compare the error rates of two groups, and explain why fairness measures clash
concepts:
- screening-errors
- fairness-trade-offs
exercises:
- key: screening-errors-recall-1
  concept: screening-errors
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a specificity of 97% mean?
  options:
  - text: 97% of healthy people test negative
    correct: true
  - text: 97% of ill people test positive
    note: That is the sensitivity.
  - text: 97% of positive people are ill
    note: That is precision, which also depends on how rare the illness is.
  reference_answer: The other 3% of the healthy get a false alarm.
  difficulty: 1
- key: screening-errors-recall-2
  concept: screening-errors
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does screening for a rare illness give many false alarms?
  options:
  - text: Nearly everybody tested is healthy
    correct: true
  - text: Tests for rare illnesses are badly made
    note: Even a very good test does this when few are ill.
  - text: Ill people are often tested too late
    note: That would lead to misses and not to false alarms.
  reference_answer: A small share of a very large group is still a lot of people.
  difficulty: 1
- key: screening-errors-apply-1
  concept: screening-errors
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A test is used on 5,000 people, and 100 of them are ill. The specificity is 95%. How many false alarms
    do you expect?
  answer: 245
  tolerance: 0
  unit: people
  reference_answer: 4,900 people are healthy, and 5% of 4,900 is 245.
  difficulty: 2
- key: fairness-trade-offs-recall-1
  concept: fairness-trade-offs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When do the usual fairness measures conflict?
  options:
  - text: When base rates differ and the score errs
    correct: true
  - text: Whenever a computer makes the decision
    note: The same sums hold for a human judge who errs.
  - text: When the two groups differ in size
    note: Size does not matter here. The shares do.
  reference_answer: With equal base rates, or with a perfect score, the conflict goes away.
  difficulty: 1
- key: fairness-trade-offs-recall-2
  concept: fairness-trade-offs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the false positive rate of a group?
  options:
  - text: The share wrongly flagged among those without the outcome
    correct: true
  - text: The share of errors among all who were flagged
    note: That is 1 minus the predictive value. The bottom line of the fraction differs.
  - text: The share of people who were flagged in the group
    note: This counts right and wrong flags together.
  reference_answer: Look only at those who did nothing, and ask how many were flagged.
  difficulty: 1
- key: fairness-trade-offs-apply-1
  concept: fairness-trade-offs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a group of 1,000 people, 400 miss court. The program flags 350, of whom 260 miss court. What is the
    false positive rate, in per cent?
  answer: 15
  tolerance: 0
  unit: '%'
  reference_answer: '90 people were flagged wrongly, out of 600 who came: $90 / 600 = 15\%$.'
  difficulty: 2
- key: fairness-trade-offs-connect-1
  concept: fairness-trade-offs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A test with the same sensitivity and specificity is used in two towns. The illness is rare in one and
    common in the other. What differs between the towns?
  options:
  - text: How much a positive result means
    correct: true
  - text: The share of the ill who are found
    note: That is the sensitivity, which is the same in both.
  - text: The share of the healthy who are flagged
    note: That is 1 minus the specificity, the same in both.
  reference_answer: Equal error rates and different base rates give different predictive values. It is the same
    conflict as in court.
  difficulty: 3
- key: screening-errors-do-1
  concept: screening-errors
  kind: check
  dimension: application
  format: blanks
  prompt: 1,000 people are screened, and 20 of them are ill. The sensitivity is 90%, the specificity 95%.
  text: The test finds {{18}} ill people and misses {{2}}. Of the 980 healthy ones, {{49}} get a false alarm. So
    {{67}} people have a positive result.
  decoys:
  - '20'
  - '50'
  - '931'
  reference_answer: $18 + 49 = 67$. Only 18 of the 67, about 27%, are ill.
  difficulty: 2
- key: screening-errors-do-2
  concept: screening-errors
  kind: check
  dimension: application
  format: sort
  prompt: A screening test gives a result. What kind of case is it?
  groups:
    Right result:
    - An ill person tests positive
    - A healthy person tests negative
    False alarm:
    - A healthy person is called back for more tests
    Miss:
    - An ill person is told that all is well
  reference_answer: Misses lower the sensitivity, and false alarms lower the specificity.
  difficulty: 2
- key: screening-errors-solve-3
  concept: screening-errors
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 2,000 people are tested, and 100 are ill. The test finds 80 of them, and flags 190 healthy people. Find
    the wrong line and fix it.
  lines:
  - The sensitivity is 80 / 100 = 80%.
  - The number of healthy people is 1,900.
  - The specificity is 190 / 1,900 = 10%.
  - Of all positive results, 80 / 270 are right.
  wrong: 2
  fix: The specificity is 1,710 / 1,900 = 90%.
  decoys:
  - The specificity is 1,710 / 2,000 = 85.5%.
  - The specificity is 190 / 270 = 70%.
  reference_answer: '190 / 1,900 is the false positive rate. Specificity counts the healthy who are cleared: $1{,}900
    - 190 = 1{,}710$.'
  difficulty: 3
- key: fairness-trade-offs-do-1
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: blanks
  prompt: Group A has 1,000 people, and 500 miss court. There are 500 warnings, 400 of them right. Group B has 1,000
    people, and 100 miss court. There are 100 warnings, 80 of them right.
  text: 'A warning is right in {{80%}} of cases in both groups. Of the 500 people in A who come to court, 100 were
    warned: {{20%}}. Of the 900 in B who come, 20 were warned: about {{2%}}.'
  decoys:
  - 50%
  - 10%
  - 40%
  reference_answer: A warning means the same in both groups, and yet innocent people in A are flagged about nine
    times as often.
  difficulty: 2
- key: fairness-trade-offs-do-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: sort
  prompt: Which measure of fairness does the person ask for?
  groups:
    Equal predictive value:
    - '"Among those with a warning, the same share should really stay away"'
    Equal false positive rates:
    - '"Among those who come, the same share should get a warning"'
    Equal misses:
    - '"Among those who stay away, the same share should get no warning"'
  reference_answer: Look for the group after "among". It is the bottom line of the fraction.
  difficulty: 2
- key: fairness-trade-offs-solve-3
  concept: fairness-trade-offs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Two groups with different base rates, and a score that makes errors. Find the false statement and fix
    it.
  lines:
  - The base rate is the share that has the outcome.
  - Equal predictive values mean that a warning is right equally often.
  - With better programming, all the measures can be equal at once.
  - Which measure matters most is a question of values.
  wrong: 2
  fix: With such base rates, some of the measures must differ.
  decoys:
  - With larger groups, all the measures become equal.
  - With the names removed, all the measures become equal.
  reference_answer: It is a matter of arithmetic. Only a perfect score or equal base rates would remove the conflict.
  difficulty: 3
- key: screening-errors-distinguish-1
  concept: screening-errors
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A test is run on 50 ill and 950 healthy people. Which measure can each count be turned into?
  groups:
    Sensitivity:
    - 45 of the 50 ill test positive
    - 5 of the 50 ill are missed
    Specificity:
    - 912 of the 950 healthy test negative
    - 38 of the 950 healthy are alarmed
    Predictive value:
    - 45 of the 83 positives are ill
    - 38 of the 83 positives are healthy
  replies:
  - piece: 45 of the 50 ill test positive
    note: The count is taken out of the ill.
  - piece: 5 of the 50 ill are missed
    note: 'Still out of the ill: it is what sensitivity leaves over.'
  - piece: 912 of the 950 healthy test negative
    note: The count is taken out of the healthy.
  - piece: 38 of the 950 healthy are alarmed
    note: 'Out of the healthy: it is what specificity leaves over.'
  - piece: 45 of the 83 positives are ill
    note: The count is taken out of the positive results.
  - piece: 38 of the 83 positives are healthy
    note: 'Out of the positives: it is what predictive value leaves over.'
  reference_answer: Sensitivity looks at the ill, specificity at the healthy, and predictive value at the positive results.
  difficulty: 3
- key: screening-errors-transfer-1
  concept: screening-errors
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 20,000 people are screened and 400 are ill. Each gets a test, and each positive gets a second one. Both have 90% sensitivity and 95% specificity, and err independently. Only two positives count.
  text: The plan gives {{49}} false alarms and misses {{76}} ill people.
  decoys:
  - '980'
  - '40'
  - '4'
  replies:
  - piece: '980'
    note: That is the false alarms after one test. The second clears most of them.
  - piece: '40'
    note: That is what one test misses. A miss by either test now counts.
  - piece: '4'
    note: That counts only those missed by both tests. One negative is enough to clear a person.
  reference_answer: 'Healthy: 19,600 × 0.05 × 0.05 = 49. Ill found: 400 × 0.9 × 0.9 = 324, so 76 are missed.'
  difficulty: 3
- key: fairness-trade-offs-distinguish-1
  concept: fairness-trade-offs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: In a group of 200 people, 80 miss court. A program warns about 60 people, and 45 of those miss court. Fill in the three figures.
  text: The base rate is {{40%}}, the predictive value is {{75%}}, and the false positive rate is {{12.5%}}.
  decoys:
  - 30%
  - 25%
  - 7.5%
  replies:
  - piece: 30%
    note: That is the share of the group that is warned, 60 of 200.
  - piece: 25%
    note: That is 15 of the 60 warned. The false positive rate is taken out of those who came.
  - piece: 7.5%
    note: That is 15 out of all 200. Only the 120 who came belong below the line.
  reference_answer: Base rate 80 / 200, predictive value 45 / 60, false positive rate 15 / 120. Each has its own bottom line.
  difficulty: 3
- key: fairness-trade-offs-transfer-1
  concept: fairness-trade-offs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A school's cheating detector must be right in 40% of its warnings and catch 80% of cheaters, in every class year. One year has 1,000 students, of whom 200 cheat. What false positive rate follows there, in per cent?
  answer: 30
  tolerance: 0
  unit: '%'
  reference_answer: It catches 160. These are 40% of the warnings, so there are 400, and 240 are wrong. 240 of 800 honest students is 30%.
  difficulty: 3
---

## Searching the healthy {#screening-errors}
<!-- locator: Idea 1 -->
<!-- concept: screening-errors -->
<!-- level: beginner -->

A village checks everybody for an eye disease. 10 people have it, and 2,000 do not.

The machine finds 9 of the 10. Very good.

It also raises a false alarm for 5% of the healthy. That sounds small. But 5% of 2,000 is 100 people.

So 109 people get a worrying letter, and 9 of them are ill.

In **screening** you look at people who feel fine. Nearly all of them *are* fine. So even a small rate of false alarms means many letters.

<!-- level: intermediate -->

Two rates describe a test:

- **Sensitivity**: of those who are ill, the share that tests positive. (It is the same as recall.)
- **Specificity**: of those who are healthy, the share that tests negative.

Screen 10,000 people, of whom 50 are ill. Sensitivity 90%, specificity 96%.

- Found: $50 \times 0.9 = 45$. Missed: 5.
- False alarms: $9{,}950 \times 0.04 = 398$.
- Of $45 + 398 = 443$ positives, about 10% are ill.

Raise the specificity to 98%, and the false alarms fall to 199. For a rare illness, specificity decides how many healthy people are called back.

<!-- level: advanced -->

A better detector is not yet a better programme. Finding a slow disease that would never have caused trouble is **overdiagnosis**: the test was right, and the person was still harmed by treatment. Survival times mislead too, since an earlier diagnosis starts the clock earlier, even if nobody lives longer (**lead-time bias**). So trials should count outcomes and not only findings.

In a Swedish trial with about 106,000 women, results from 2026 gave radiologists working with AI a sensitivity of 80.5%, against 73.8% for the usual reading by two radiologists. Specificity was 98.5% in both groups. Cancers that appeared between screenings were not more frequent. This was one system in one country, with radiologists still reading each image.


## Fair in which sense? {#fairness-trade-offs}
<!-- locator: Idea 2 -->
<!-- concept: fairness-trade-offs -->
<!-- level: beginner -->

A program guesses who will miss their court date. It is used on two groups. Is it fair?

Ann says: "Yes! In both groups, 60 of 100 people with a warning really stay away. A warning means the same for all."

Ben says: "No! Look at those who *do* come. In one group, 40 of 100 of them got a warning. In the other, only 10."

Both have counted correctly. They ask different questions. And if missing court is more common in one group, no such program can please both, unless it never errs.

<!-- level: intermediate -->

Each group has 1,000 people. In group A 500 miss court, and in group B 200 do. The **base rates** are 50% and 20%.

- A: 500 warnings, 300 of them right. B: 200 warnings, 120 right.
- **Predictive value** (warnings that are right): 60% in both. Equal.
- **Misses**: 40% of those who stay away get no warning, in both. Equal.
- **False positive rate**: A $200/500 = 40\%$, B $80/800 = 10\%$. Not equal.

This is no accident of the numbers. If the first two are equal and the base rates differ, the third *must* differ, as long as the score makes errors.

<!-- level: advanced -->

In 2016 journalists at ProPublica studied COMPAS, a risk score used in US courts, on data from one county in Florida. Of those with no new arrest within two years, about 45% of Black and 23% of white defendants had been marked as higher risk. The maker replied that a score meant about the same in both groups. In the published figures the predictive values were indeed close: 63% and 59%. Which measure should count is still disputed.

Two proofs of 2016 showed that such measures conflict in general. What remains is a choice of values: who should bear the errors?

Also ask what the data measure. A new *arrest* is not the same as a new *crime*. If policing differs between groups, the base rates themselves are in doubt.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its themes of medicine and of justice.
- [NHS population screening explained](https://www.gov.uk/guidance/nhs-population-screening-explained), UK government.
- [Fair prediction with disparate impact](https://arxiv.org/abs/1610.07524), Alexandra Chouldechova (2016).
