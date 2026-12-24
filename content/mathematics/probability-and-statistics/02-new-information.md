---
slug: new-information
title: When you learn something new
objectives:
- Work out a chance within a smaller group
- Use Bayes' rule with whole numbers of people
concepts:
- conditional-probability
- bayes-rule
exercises:
- key: conditional-probability-recall-1
  concept: conditional-probability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does $P(A \mid B)$ mean?
  options:
  - text: The chance of $A$ if $B$ is known to be true
    correct: true
  - text: The chance that both $A$ and $B$ are true
    note: That is $P(A \text{ and } B)$, a share of everybody.
  - text: The chance of $A$ divided by that of $B$
    note: You divide $P(A \text{ and } B)$ by $P(B)$.
  reference_answer: $B$ has become the new whole.
  difficulty: 1
- key: conditional-probability-recall-2
  concept: conditional-probability
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to the sample space when you learn that $B$ is true?
  options:
  - text: It shrinks to the outcomes in $B$
    correct: true
  - text: It grows by the outcomes in $B$
    note: Learning something rules cases out.
  - text: It stays as it is
    note: Then the information would be worth nothing.
  reference_answer: Everything outside $B$ can be crossed out.
  difficulty: 1
- key: conditional-probability-apply-1
  concept: conditional-probability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In an office, 30 of 50 people cycle. Of the cyclists, 12 wear a helmet. What is the chance that a cyclist
    wears a helmet?
  answer: 0.4
  tolerance: 0.0005
  reference_answer: 'Look only at the 30 cyclists: $\frac{12}{30} = 0.4$.'
  difficulty: 2
- key: bayes-rule-recall-1
  concept: bayes-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the "prior" in Bayes' rule?
  options:
  - text: The chance before the new evidence
    correct: true
  - text: The chance after the new evidence
    note: That is the posterior.
  - text: The chance of a false alarm
    note: That is part of how the evidence is judged.
  reference_answer: The evidence then moves it up or down.
  difficulty: 1
- key: bayes-rule-recall-2
  concept: bayes-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are so many positive tests false when an illness is rare?
  options:
  - text: There are so many healthy people
    correct: true
  - text: The test must be broken
    note: Even a good test does this if the illness is rare enough.
  - text: Sick people are rarely tested
    note: In the example everybody was tested.
  reference_answer: A small share of a very large group can exceed a large share of a small one.
  difficulty: 1
- key: bayes-rule-apply-1
  concept: bayes-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Of 1,000 messages, 200 are spam. The filter flags 180 of these, and 20 of the 800 good ones. What is the
    chance that a flagged message is spam?
  answer: 0.9
  tolerance: 0.0005
  reference_answer: 200 messages are flagged, and 180 of them are spam.
  difficulty: 2
- key: bayes-rule-connect-1
  concept: bayes-rule
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"The test detects 90% of sick people. So if you test positive, you are sick with 90% certainty." What
    is the mistake?'
  options:
  - text: It turns the condition round
    correct: true
  - text: It uses percentages and not fractions
    note: Both say the same thing.
  - text: It forgets that tests can be repeated
    note: They can, but that is not the error in this sentence.
  reference_answer: $P(\text{positive} \mid \text{sick})$ and $P(\text{sick} \mid \text{positive})$ are different
    chances. You need the base rate to get from one to the other.
  difficulty: 3
- key: conditional-probability-do-1
  concept: conditional-probability
  kind: check
  dimension: application
  format: blanks
  prompt: Of 80 plants, 20 got fertiliser. Of these, 15 bloomed. Of the other 60, 30 bloomed.
  text: Given fertiliser, the chance of blooming is {{15}} out of {{20}}. Without it, it is 30 out of {{60}}.
  decoys:
  - '45'
  - '80'
  reference_answer: The condition tells you which group to look at.
  difficulty: 2
- key: conditional-probability-do-2
  concept: conditional-probability
  kind: check
  dimension: application
  format: sort
  prompt: Which group is the "whole" for each question?
  groups:
    All pupils:
    - What share of pupils play chess and football?
    Football players only:
    - What share of football players play chess?
    Chess players only:
    - What share of chess players play football?
  reference_answer: The words after "of" tell you what to divide by.
  difficulty: 2
- key: conditional-probability-solve-3
  concept: conditional-probability
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '50 people: 30 drink coffee, 10 of these smoke. In all, 15 people smoke. What is the chance that a smoker
    drinks coffee?'
  lines:
  - 'The condition is: the person smokes.'
  - So the whole is the 30 coffee drinkers.
  - 10 of them drink coffee and smoke.
  - Divide 10 by the whole.
  wrong: 1
  fix: So the whole is the 15 smokers.
  decoys:
  - So the whole is all 50 people.
  - So the whole is the 20 who drink no coffee.
  reference_answer: $\frac{10}{15} \approx 0.67$. For a coffee drinker who smokes, it would be $\frac{10}{30}$.
  difficulty: 2
- key: bayes-rule-do-1
  concept: bayes-rule
  kind: check
  dimension: application
  format: order
  prompt: Work out what a positive test means, with whole people.
  items:
  - Imagine 1,000 people
  - Split them into sick and healthy
  - Count the positive tests in each group
  - Add up all the positive tests
  - Divide the sick ones among them by this sum
  reference_answer: Whole numbers of people make Bayes' rule easy to see.
  difficulty: 2
- key: bayes-rule-do-2
  concept: bayes-rule
  kind: check
  dimension: application
  format: blanks
  prompt: An illness has a rate of 2%. The test finds all the sick, and wrongly flags 10% of the healthy. Take 1,000
    people.
  text: 'Sick and positive: {{20}}. Healthy and positive: {{98}}. So a positive person is sick in 20 of {{118}}
    cases.'
  decoys:
  - '100'
  - '980'
  - '200'
  reference_answer: That is about 17%, though the test never misses a sick person.
  difficulty: 2
- key: bayes-rule-solve-3
  concept: bayes-rule
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: What does each change do to the chance that a positive person is really sick?
  groups:
    It goes up:
    - The illness is more common in the group tested
    - Fewer false alarms
    It goes down:
    - The illness is rarer in the group tested
    - More false alarms
  reference_answer: The base rate matters as much as the quality of the test.
  difficulty: 2
- key: conditional-probability-distinguish-1
  concept: conditional-probability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Of 100 messages, 40 are spam. The word "free" is in 30 of the spam messages and in 20 of the others.
  text: |-
    The chance that a spam message says "free" is {{30 out of 40}}.

    The chance that a message with "free" is spam is {{30 out of 50}}.

    The chance that a message is spam *and* says "free" is {{30 out of 100}}.
  decoys:
  - 20 out of 40
  - 40 out of 100
  replies:
  - piece: 30 out of 40
    gap: 2
    note: Now you know that the message says "free". How many messages do?
  - piece: 30 out of 50
    gap: 1
    note: Here the whole is the group of spam messages.
  reference_answer: The top number is 30 every time. What changes is the group that you divide by.
  difficulty: 3
- key: conditional-probability-transfer-1
  concept: conditional-probability
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A simple language model guesses the next word by counting. In its texts, "New" appears 200 times, and
    120 times "York" comes next. "York" appears 150 times in all. With what probability does it guess "York" after
    "New"?
  answer: 0.6
  tolerance: 0.001
  reference_answer: $P(\text{York} \mid \text{New}) = \frac{120}{200} = 0.6$. The 150 would be needed for the other
    direction. Large language models also work out the chance of the next word given the text so far, but from far
    more than the last word.
  difficulty: 3
- key: bayes-rule-distinguish-1
  concept: bayes-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A test finds 90% of the sick and gives a false alarm for 10% of the healthy. At a clinic, half of those
    tested are sick. In a check of the whole town, 1 in 100 is. Somebody gets a positive result. Where does it mean
    more?
  options:
  - text: The same in both, since it is the same test
    note: The test is the same, but the groups are not.
  - text: At the clinic
    correct: true
  - text: In the town, since more people are tested
    note: More people also bring more false alarms.
  reference_answer: 'Of 1,000 people at the clinic, 450 sick and 50 healthy test positive: 90% are sick. In the
    town it is 9 sick and 99 healthy: about 8%. The same evidence moves you from where you started.'
  difficulty: 4
- key: bayes-rule-transfer-1
  concept: bayes-rule
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program watches 10,000 logins. 10 of them are attacks, and it reports all of these. It also raises an
    alarm for 1% of the harmless ones. What percentage of the alarms are real attacks? Round to a whole number.
  answer: 9
  tolerance: 1
  unit: per cent
  reference_answer: There are 10 real alarms and about 100 false ones, so $\frac{10}{110} \approx 9\%$. The program
    misses nothing, and still ten out of eleven alarms are false. Soon nobody looks at them any more. For rare events,
    the false alarms decide.
  difficulty: 4
---

## Look only at the smaller group {#conditional-probability}
<!-- locator: Idea 1 -->
<!-- concept: conditional-probability -->
<!-- level: beginner -->

In a school of 100 pupils, 40 play football. Of these 40, 10 also play chess. In all, 20 play chess.

Pick any pupil. The chance of a chess player is 20 out of 100.

Now you hear: "The pupil plays football." Forget the other 60. Look only at the 40. Of those, 10 play chess. The chance is now 10 out of 40, a quarter.

New information makes the group smaller. Then you count again.

<!-- level: intermediate -->

The **conditional probability** of $A$ given $B$ is

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)}$$

Turned round: $P(A \text{ and } B) = P(B) \cdot P(A \mid B)$. This is the general rule for multiplying. If $A$ and $B$ are independent, then $P(A \mid B) = P(A)$.

The *order* matters. $P(\text{chess} \mid \text{football}) = \frac{10}{40}$, but $P(\text{football} \mid \text{chess}) = \frac{10}{20}$.

<!-- level: advanced -->

*How* you got the information can matter as much as the information. In the **Monty Hall problem** you choose one of three doors. The host, who knows where the prize is, opens another door with no prize. Switching wins in $\frac{2}{3}$ of cases. If the host had opened a door at random, and it happened to be empty, switching would win only half of the time.

Conditions can also turn a comparison upside down. In **Simpson's paradox**, a treatment is better in each of two groups and yet worse overall, because the groups were of different sizes and difficulty. Which figure to trust is a question about causes, and the numbers alone cannot answer it.


## The test says yes {#bayes-rule}
<!-- locator: Idea 2 -->
<!-- concept: bayes-rule -->
<!-- level: beginner -->

An illness affects 1 person in 100. The test finds 9 out of 10 sick people. But it also raises a false alarm for 1 in 10 healthy people.

Your test is positive. How worried should you be?

Think of 1,000 people. 10 are sick, and 9 of those test positive. 990 are healthy, and 99 of *those* test positive too.

So 108 people have a positive test. Only 9 of them are sick. That is about 1 in 12!

<!-- level: intermediate -->

**Bayes' rule** turns a condition round:

$$P(H \mid E) = \frac{P(E \mid H) \cdot P(H)}{P(E)}$$

- $P(H)$ is the **prior**: how likely was it before? Here 0.01.
- $P(E \mid H)$ is the **likelihood** of the evidence. Here 0.9.
- $P(H \mid E)$ is the **posterior**. Here $\frac{0.009}{0.108} \approx 0.083$.

To ignore the prior is called **base rate neglect**. A second, independent positive test would start from 0.083, and would bring the chance to about 45%.

<!-- level: advanced -->

In terms of **odds** the rule is short: posterior odds = prior odds × likelihood ratio. Here the odds are $1 : 99$, the ratio is $0.9 : 0.1 = 9$, so the result is $9 : 99 = 1 : 11$.

To confuse $P(E \mid H)$ with $P(H \mid E)$ is known in court as the **prosecutor's fallacy**. "Only one in a million would match by chance" does not mean that the accused is innocent with a chance of one in a million.

Where does the prior come from? Critics call it subjective. Supporters answer that every method makes assumptions, and that this one shows them. With plenty of data, different reasonable priors lead to nearly the same result. With few data they do not.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Probability](https://chance.dartmouth.edu/teaching_aids/books_articles/probability_book/book.html) by Charles Grinstead and Laurie Snell, a free textbook.
- [Seeing Theory](https://seeing-theory.brown.edu/), moving pictures of probability from Brown University.
