---
slug: how-psychologists-know
title: How do psychologists know?
objectives:
- Give at least two other explanations for a correlation
- Say why random assignment matters
concepts:
- correlation
- experiments
exercises:
- key: correlation-recall-1
  concept: correlation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these shows the strongest relationship?
  options:
  - text: $r = -0.7$
    correct: true
  - text: $r = +0.4$
    note: The sign shows direction only. Strength is the distance from zero, and 0.7 is further.
  - text: $r = 0$
    note: This means no straight-line relationship at all.
  reference_answer: Strength depends on the size of $r$, ignoring its sign.
  difficulty: 1
- key: correlation-recall-2
  concept: correlation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a third variable?
  options:
  - text: Something that affects both of the things measured
    correct: true
  - text: A mistake in measuring one of the two things
    note: Measurement error is a different problem. A third variable is a real influence.
  - text: The result of the two things acting together
    note: That would be an effect. A third variable comes before both.
  reference_answer: Hot weather is the third variable behind ice cream sales and drowning.
  difficulty: 1
- key: correlation-apply-1
  concept: correlation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Teenagers who use social media more report lower mood. Which claim does this finding support by itself?
  options:
  - text: Heavy use and low mood go together
    correct: true
  - text: Social media lowers teenagers' mood
    note: It may, but low mood could also lead to more use, or loneliness could cause both.
  - text: Cutting use would improve mood
    note: That is a claim about changing something, which needs an experiment.
  reference_answer: A correlation supports a statement about things occurring together, and nothing about the cause.
  difficulty: 2
- key: correlation-apply-2
  concept: correlation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Towns with more police officers have more crime. The mayor concludes that police cause crime. Which explanation
    is the most likely flaw?
  options:
  - text: High crime leads towns to hire more officers
    correct: true
  - text: The correlation is probably negative
    note: It is stated to be positive. The problem is what it means, not its sign.
  - text: Crime cannot be measured
    note: It can be, imperfectly. Even with perfect data, the conclusion would not follow.
  reference_answer: This is reverse causation. Town size is another possible culprit, since big towns have more
    of both.
  difficulty: 3
- key: experiments-recall-1
  concept: experiments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the independent variable in an experiment?
  options:
  - text: What the researcher changes
    correct: true
  - text: What the researcher measures at the end
    note: That is the dependent variable.
  - text: What the researcher keeps the same
    note: Those are controlled variables.
  reference_answer: The independent variable is manipulated; the dependent variable is measured.
  difficulty: 1
- key: experiments-recall-2
  concept: experiments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does random assignment decide?
  options:
  - text: Which condition each participant gets
    correct: true
  - text: Who is invited to take part
    note: That is sampling. It affects whom the results apply to.
  - text: The order in which data are analysed
    note: Assignment happens before any data are collected.
  reference_answer: Chance places each participant in a condition, which evens the groups out.
  difficulty: 1
- key: experiments-apply-1
  concept: experiments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Volunteers choose for themselves whether to join a meditation class or a reading class. The meditators
    end up calmer. What is the main weakness?
  options:
  - text: The groups may have differed from the start
    correct: true
  - text: There was no control group
    note: The reading class serves as one. The trouble is how people came to be in each group.
  - text: Calmness is not an independent variable
    note: True, but no fault. It is the dependent variable here.
  reference_answer: Without random assignment, calmer people may simply have chosen meditation.
  difficulty: 2
- key: experiments-apply-2
  concept: experiments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A drug trial finds that people given the drug feel better than people given nothing. What change would
    best rule out the effect of expectation?
  options:
  - text: Give the second group a pill with no drug in it
    correct: true
  - text: Double the number of people in each group
    note: A larger sample reduces chance, but the drug group would still be the only one expecting to improve.
  - text: Measure how people feel twice
    note: Both measurements would be affected by what people expect.
  reference_answer: A placebo makes expectations the same in both groups. Neither patients nor staff should know
    who has which.
  difficulty: 3
- key: experiments-connect-1
  concept: experiments
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A study of 12 students finds that chewing gum raises test scores. A blog calls it proven. What is the
    best response?
  options:
  - text: Wait for larger studies that repeat it
    correct: true
  - text: Reject it, since small studies are always wrong
    note: They are less certain, not always wrong. The finding might hold up.
  - text: Accept it if students were assigned at random
    note: Random assignment helps, but with 12 people chance can easily produce a difference.
  reference_answer: One small study is weak evidence. Chance is large, and surprising results are more likely to
    be published. Replication is what builds confidence.
  difficulty: 3
- key: correlation-do-1
  concept: correlation
  kind: check
  dimension: application
  format: sort
  prompt: Ice cream sales and drownings rise together. Sort the possible stories.
  groups:
    A causes B:
    - Ice cream makes people drown
    B causes A:
    - News of drownings makes people buy ice cream
    Something else causes both:
    - Hot days bring out ice cream and swimmers
  reference_answer: A link by itself fits all of these. Here the third is by far the most likely.
  difficulty: 2
- key: correlation-do-2
  concept: correlation
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the rule.
  text: When two things rise and fall together, they are {{correlated}}. That alone does not show that one {{causes}}
    the other. A third {{factor}} may drive both.
  decoys:
  - identical
  - follows
  - headline
  reference_answer: A link is a reason to look further, not the answer.
  difficulty: 2
- key: correlation-solve-3
  concept: correlation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One step in this news story goes too far. Find it and fix it.
  lines:
  - A survey asked 2,000 teenagers about sleep and phones.
  - Those who used phones more slept less.
  - So phones make teenagers sleep badly.
  - More research is needed to find out why.
  wrong: 2
  fix: So phone use and poor sleep are linked.
  decoys:
  - So poor sleep causes phone use.
  - So phones have nothing to do with sleep.
  reference_answer: A survey shows a link. It could be the phones, or people who cannot sleep reaching for them,
    or worry behind both.
  difficulty: 2
- key: experiments-do-1
  concept: experiments
  kind: check
  dimension: application
  format: order
  prompt: Put an experiment on music and studying in order.
  items:
  - Gather a group of volunteers
  - Flip a coin for each one to choose the group
  - One group studies with music, the other in silence
  - Give everybody the same test
  - Compare the average scores
  reference_answer: The coin flip makes the groups alike on average, so music is the only planned difference.
  difficulty: 2
- key: experiments-do-2
  concept: experiments
  kind: check
  dimension: application
  format: fix
  prompt: One step in this study of a memory pill ruins it. Find it and fix it.
  lines:
  - A hundred people agreed to take part.
  - People chose whether to take the pill or not.
  - After a month, everyone took the same memory test.
  - The pill group scored higher.
  wrong: 1
  fix: A coin flip decided who took the pill.
  decoys:
  - The oldest people took the pill.
  - Everybody took the pill.
  reference_answer: Those who chose the pill may have been more worried or more motivated. Random assignment removes
    that difference.
  difficulty: 2
- key: experiments-solve-3
  concept: experiments
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: An experiment tests whether coffee improves reaction time. What is each part?
  groups:
    What is changed:
    - Coffee or no coffee
    What is measured:
    - Reaction time in milliseconds
    What is kept the same:
    - The time of day
    - The test itself
  reference_answer: Change one thing, measure one thing and hold the rest steady.
  difficulty: 2
- key: correlation-distinguish-1
  concept: correlation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line reports a link and the likely story behind it. Is it reverse causation or a third variable?
  groups:
    Reverse causation:
    - 'Tutored pupils score low: low marks bring tutors'
    - 'Cane users fall more: falls lead to canes'
    Third variable:
    - 'Big shoes, good reading: age raises both'
    - 'More fire crews, more damage: big fires do both'
  replies:
  - piece: 'Tutored pupils score low: low marks bring tutors'
    note: The marks come first and lead to the tutoring.
  - piece: 'Cane users fall more: falls lead to canes'
    note: The falls are why the cane was bought.
  - piece: 'Big shoes, good reading: age raises both'
    note: Age is a separate thing that drives the two.
  - piece: 'More fire crews, more damage: big fires do both'
    note: The size of the fire brings the crews and the damage.
  reference_answer: In reverse causation the supposed effect drives the supposed cause. A third variable drives
    both.
  difficulty: 3
- key: correlation-transfer-1
  concept: correlation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A street keeps a cafe open only if it has good food, or a great location, or both. Among all cafes that
    open, the two are unrelated. What should you expect among those still open?
  options:
  - text: Those in poor spots tend to have better food
    correct: true
  - text: Those in great spots tend to have better food
    note: A great spot lets a cafe survive with weaker food.
  - text: Food and spot stay unrelated, as before
    note: Selecting the survivors creates a link among them.
  reference_answer: This is collider bias. A surviving cafe in a poor spot needs good food to be there at all.
  difficulty: 3
- key: experiments-distinguish-1
  concept: experiments
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A school tests a new reading app. Complete the description.
  text: |-
    Drawing 200 names from all pupils to
    invite them is random {{sampling}}.
    It shapes {{whom the results apply to}}.

    Tossing a coin to decide who gets the
    app is random {{assignment}}.
    It lets you speak of {{cause}}.
  decoys:
  - blinding
  - how large the effect is
  replies:
  - piece: blinding
    note: Blinding is about who knows the condition.
  - piece: how large the effect is
    note: Who is invited does not set the size of the effect in advance.
  reference_answer: Sampling decides whom the results apply to. Assignment decides whether you can speak of cause.
  difficulty: 3
- key: experiments-transfer-1
  concept: experiments
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A company tests whether its new drink tastes better. Find the step that lets expectations in, and fix
    it.
  lines:
  - A coin decides which drink each person gets.
  - The server knows which is new, and says so.
  - Each taster rates the drink from 1 to 10.
  - The two average ratings are compared.
  wrong: 1
  fix: Neither server nor taster knows which is new.
  decoys:
  - The server knows which is new, but smiles.
  - Only the taster is told which one is new.
  replies:
  - piece: The server knows which is new, but smiles.
    note: The server can still give it away, and may treat the two differently.
  - piece: Only the taster is told which one is new.
    note: Knowing it is new can change the rating.
  reference_answer: If the server or the taster knows which drink is new, expectations can differ. Keeping both
    unaware is double-blind.
  difficulty: 3
---

## Going together is not causing {#correlation}
<!-- locator: Idea 1 -->
<!-- concept: correlation -->
<!-- level: beginner -->

On days when more ice cream is sold, more people drown. Ice cream does not cause drowning. Hot days cause both.

When two things rise and fall together, there are always several possible stories:

- A causes B.
- B causes A.
- Something else causes both.
- It is chance.

A headline picks one story. Your job is to think of the other three.

<!-- level: intermediate -->

A **correlation** is measured by $r$, from $-1$ to $+1$. The sign gives the direction: positive means the two rise together, negative that one falls as the other rises. The distance from zero gives the strength, so $-0.8$ is a stronger relationship than $+0.3$.

Suppose children who sleep more do better at school. It may be that sleep helps learning. It may be that less anxious children both sleep and learn better (a **third variable**). Or doing well may reduce worry and so improve sleep (**reverse causation**).

A correlation is still useful. It lets you predict, and it tells you where to look. It does not tell you what would happen if you *changed* one of the two.

<!-- level: advanced -->

Correlation can mislead in quieter ways too. $r$ captures only straight-line relationships: performance often rises and then falls with arousal, which can give an $r$ near zero despite a strong pattern. Studying a narrow range of people shrinks $r$. Selecting on the outcome can create a correlation from nothing: if a college admits people for either talent or connections, the two will be negatively related among its students, though unrelated in the world (collider bias).

A small correlation is not always unimportant, nor a large one important. With enough participants a trivial $r$ is "statistically significant", so ask about size as well as significance.

Causal claims from observational data are possible, but they need assumptions stated openly, as in natural experiments, or in studies that follow the same people over time and adjust for measured confounders.


## Change one thing {#experiments}
<!-- locator: Idea 2 -->
<!-- concept: experiments -->
<!-- level: beginner -->

You want to know whether music helps people study. If you just compare people who like music with people who do not, you learn little. They differ in a hundred ways.

So flip a coin for each person. Heads: study with music. Tails: study in silence. Now the two groups are alike on average in everything else, including things you never thought of.

If the groups end up different, the music is the likely reason. That coin flip is one of the most powerful ideas in science.

<!-- level: intermediate -->

An experiment has three essential parts:

- The **independent variable**: what the researcher changes (music or silence).
- The **dependent variable**: what is measured (the test score).
- **Random assignment**: chance decides who goes in which condition, so that other differences even out.

Random **assignment** is not random **sampling**. Sampling is about who is in the study, and so whom the results apply to. Assignment is about who gets which condition, and so whether you can speak of cause.

Good studies also use a **control group** for comparison. Where they can, they keep participants and researchers from knowing who is in which condition (**double-blind**), because expectations change behaviour.

<!-- level: advanced -->

Random assignment balances groups *on average*, not in every study. Small samples can be unbalanced by bad luck, and when they do find an effect they tend to exaggerate it.

In 2015 a large project repeated 100 published psychology studies. About 36 per cent gave a statistically significant result the second time, against 97 per cent originally, and effects were on average about half the size. Among the causes were small samples, a preference for publishing positive results, and flexible analysis ("p-hacking"). The field has responded with preregistration, larger samples and shared data.

So ask of any single finding: how big was the sample, was the analysis planned in advance, and has anyone repeated it? Also consider who was studied. Many classic results rest on students in rich Western countries, and may not describe people in general.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Research methods in psychology](https://nobaproject.com/modules/research-designs), Noba Project: a free module on research designs.
- [Estimating the reproducibility of psychological science](https://www.science.org/doi/10.1126/science.aac4716), Open Science Collaboration, Science (2015): the large replication project.
