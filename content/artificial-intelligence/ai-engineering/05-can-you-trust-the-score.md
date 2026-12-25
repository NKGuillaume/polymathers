---
slug: can-you-trust-the-score
title: Can you trust the score?
objectives:
- Check a judge against human marks, for wrong and right answers separately
- Tell a better system from a kinder judge
concepts:
- judge-human-agreement
- comparable-scores
exercises:
- key: judge-human-agreement-recall-1
  concept: judge-human-agreement
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A judge agrees with people on 90% of all answers. What can this number hide?
  options:
  - text: That it misses most wrong answers
    correct: true
  - text: That people never marked the answers
    note: Without human marks there would be no such number.
  - text: That it agrees on fewer than half
    note: It agrees on 90%, so this cannot be.
  reference_answer: If wrong answers are rare, missing them hardly changes the total.
  difficulty: 1
- key: judge-human-agreement-recall-2
  concept: judge-human-agreement
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you find out before you expect a judge to agree with people?
  options:
  - text: How often people agree with each other
    correct: true
  - text: How long the judge takes for an answer
    note: Speed matters for cost, not for agreement.
  - text: How sure the judge says it is
    note: That is only text the model wrote.
  reference_answer: If two careful people often differ, the rubric is unclear, and no judge can agree with both.
  difficulty: 1
- key: judge-human-agreement-apply-1
  concept: judge-human-agreement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'People mark 100 answers: 60 right and 40 wrong. A judge catches 30 of the wrong ones and rejects 6 of
    the right ones by mistake. On how many answers does it agree with people?'
  answer: 84
  tolerance: 0
  unit: answers
  reference_answer: It agrees on 30 wrong answers and on $60 - 6 = 54$ right ones. Together that is 84.
  difficulty: 2
- key: judge-human-agreement-apply-2
  concept: judge-human-agreement
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: People found 25 wrong answers in a sample. The judge marked 20 of these 25 as wrong. What percentage of
    the wrong answers did it catch?
  answer: 80
  tolerance: 0
  unit: '%'
  reference_answer: $20/25 = 80\%$. The right answers in the sample do not matter for this number.
  difficulty: 2
- key: comparable-scores-recall-1
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When do you have a new judge?
  options:
  - text: If its model, instructions or settings change
    correct: true
  - text: Only if its model is replaced by another
    note: Kinder instructions alone can raise every score.
  - text: Each time it marks a new set of answers
    note: New answers are what a judge is for. The judge stays the same.
  reference_answer: All three together decide which marks it gives.
  difficulty: 1
- key: comparable-scores-recall-2
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must you keep so that a new judge's scores can be compared with last year's?
  options:
  - text: The old answers
    correct: true
  - text: The old average score
    note: This number came from the old judge, and the new one cannot mark a number.
  - text: The old judge's best marks
    note: The new judge has to mark the answers itself.
  reference_answer: With the old answers, the new judge can mark both years.
  difficulty: 1
- key: comparable-scores-apply-1
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The old judge gave tutor 1 a score of 72. A new judge gives tutor 2 a score of 81, and gives the saved
    answers of tutor 1 a score of 78. By how many points is tutor 2 better, measured by one judge?
  answer: 3
  tolerance: 0
  unit: points
  reference_answer: Only 78 and 81 come from the same judge. The other 6 points came from the change of judge.
  difficulty: 2
- key: comparable-scores-apply-2
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A judge marked 50 saved answers last month: 88 points on average. Today it marks the same 50 answers:
    82. Nobody touched its instructions or settings. What is the most likely reason?'
  options:
  - text: The model behind the judge changed
    correct: true
  - text: The tutor has become worse
    note: The answers are the saved ones. The tutor wrote nothing new.
  - text: The answers have become harder
    note: They are the same 50 answers.
  reference_answer: The same answers got other marks, so the change is in the marking. A service can replace a model
    under the same name.
  difficulty: 2
- key: comparable-scores-connect-1
  concept: comparable-scores
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You replace the judge, and the new one has marked all your old answers again. The scores can be compared.
    What is still missing before you trust them?
  options:
  - text: A check against people's marks
    correct: true
  - text: One more round with the old judge
    note: The old judge's marks do not tell you whether the new one is right.
  - text: A month without any changes
    note: Waiting shows whether scores are steady, not whether they are right.
  reference_answer: A new judge may catch fewer mistakes than the old one. The same judge for all makes scores comparable,
    and people show whether they are right.
  difficulty: 3
- key: judge-human-agreement-do-1
  concept: judge-human-agreement
  kind: check
  dimension: application
  format: blanks
  prompt: 'People mark 200 answers: 150 right and 50 wrong. A judge catches 40 of the wrong ones, and rejects 15
    of the right ones by mistake.'
  text: It catches {{80%}} of the wrong answers. It rejects {{10%}} of the right ones. It agrees with people on
    {{175}} answers.
  decoys:
  - 40%
  - 15%
  - '190'
  reference_answer: $40/50 = 80\%$ and $15/150 = 10\%$. It agrees on 40 wrong and $150 - 15 = 135$ right answers,
    which makes 175.
  difficulty: 2
- key: judge-human-agreement-do-2
  concept: judge-human-agreement
  kind: check
  dimension: application
  format: sort
  prompt: A judge marks answers. What happened in each case?
  groups:
    Caught a mistake:
    - '"7 × 8 = 54." The judge says: wrong'
    Missed a mistake:
    - '"Rome is in Spain." The judge says: right'
    False alarm:
    - '"Ice floats on water." The judge says: wrong'
    - '"9 × 3 = 27." The judge says: wrong'
  reference_answer: First ask whether the answer is really right. Then look at what the judge said.
  difficulty: 2
- key: judge-human-agreement-solve-3
  concept: judge-human-agreement
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each pair holds the mark given by people and the mark given by the judge, "right" or "wrong". The function
    should return the share of wrong answers that the judge caught. Find the wrong line and fix it.
  code: true
  lines:
  - 'def share_of_mistakes_caught(pairs):'
  - '    judge_marks = [judge for people, judge in pairs]'
  - '    mistakes_caught = judge_marks.count("wrong")'
  - '    return mistakes_caught / len(judge_marks)'
  wrong: 1
  fix: '    judge_marks = [judge for people, judge in pairs if people == "wrong"]'
  decoys:
  - '    judge_marks = [judge for people, judge in pairs if people == "right"]'
  - '    judge_marks = [judge for people, judge in pairs if people == judge]'
  reference_answer: Start with the answers that people called wrong. Then count how many of them the judge called
    wrong too.
  difficulty: 2
- key: judge-human-agreement-solve-4
  concept: judge-human-agreement
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Which number is it?
  groups:
    Overall agreement:
    - The judge and the teacher gave the same mark 45 times in 50
    - 90 of 100 verdicts match
    Mistakes caught:
    - Of 20 wrong answers, 18 were marked wrong
    False alarms:
    - Of 80 right answers, 8 were marked wrong
  reference_answer: 'Look at the group you divide by: all answers, only the wrong ones, or only the right ones.'
  difficulty: 3
- key: judge-human-agreement-solve-5
  concept: judge-human-agreement
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: A test looks for a rare illness in 1,000 people. Of these, 10 are ill. The test is positive for 9 of the
    10 ill people, and by mistake for 50 of the 990 healthy ones.
  text: It catches {{90%}} of the ill people. In all, {{59}} people get a positive result, and most of them are
    {{healthy}}.
  decoys:
  - 9%
  - '50'
  - ill
  reference_answer: $9 + 50 = 59$ positive results, and 50 of them are false alarms. That is why a positive result
    is usually followed by a second test.
  difficulty: 4
- key: comparable-scores-do-1
  concept: comparable-scores
  kind: check
  dimension: application
  format: blanks
  prompt: The old judge gave tutor 1 a score of 70. The new judge gives the same answers of tutor 1 a score of 76,
    and tutor 2 a score of 78.
  text: From 70 to 78, the score rose by {{8}} points. The change of judge explains {{6}} of them. That leaves {{2}}
    for the tutor.
  decoys:
  - '14'
  - '4'
  - '78'
  reference_answer: The same answers went from 70 to 76, so that part is the judge. Only 76 and 78 come from one
    judge.
  difficulty: 2
- key: comparable-scores-do-2
  concept: comparable-scores
  kind: check
  dimension: application
  format: fix
  prompt: Somebody wants to know whether tutor 2 is better than tutor 1. Find the wrong step and fix it.
  lines:
  - Judge 1 gives the answers of tutor 1 a score of 64
  - Judge 2 gives the answers of tutor 2 a score of 75
  - The difference shows that tutor 2 is 11 points better
  - By the same judge, tutor 2 is 2 points better
  wrong: 2
  fix: Judge 2 marks the saved answers of tutor 1 and gives 73
  decoys:
  - The average of the two scores is 69.5
  - Judge 1 marks the saved answers of tutor 1 again and gives 64
  reference_answer: Two tutors can only be compared by one judge. $75 - 73 = 2$, so most of the 11 points came from
    the judge.
  difficulty: 2
- key: comparable-scores-solve-3
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: score(answers, judge) returns the average mark. "strict" was the old judge, and only "kind" is still in
    use. The function should show how much the new answers are better. Find the wrong line and fix it.
  code: true
  lines:
  - 'def improvement(score, old_answers, new_answers):'
  - '    score_before = score(old_answers, "strict")'
  - '    score_after = score(new_answers, "kind")'
  - '    return score_after - score_before'
  wrong: 1
  fix: '    score_before = score(old_answers, "kind")'
  decoys:
  - '    score_before = score(new_answers, "strict")'
  - '    score_before = score(new_answers, "kind")'
  reference_answer: Both sets of answers now get their marks from the judge in use, so only the answers differ.
  difficulty: 2
- key: comparable-scores-solve-4
  concept: comparable-scores
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A score has changed. What must have changed?
  groups:
    The judge:
    - The same saved answers get 88 in May and 82 in June
    The answers:
    - One unchanged judge gives the old answers 70 and the new ones 85
    You cannot tell yet:
    - A new tutor and a new judge arrive together, and the score rises from 80 to 86
  reference_answer: Look for the thing that stayed the same. If nothing stayed the same, you cannot tell.
  difficulty: 3
- key: comparable-scores-solve-5
  concept: comparable-scores
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: A report looks at stolen bicycles. Find the line that does not follow, and fix it.
  lines:
  - Last year, 200 thefts were reported, all at the police station
  - This year, people can also report online, and there were 300 reports
  - In a survey with the same question in both years, 4% said that their bicycle had been stolen
  - So this year, half as many bicycles again were stolen
  wrong: 3
  fix: So the extra reports probably come from the easier way to report
  decoys:
  - So the online reports must be false
  - So this year, fewer bicycles were stolen
  reference_answer: The way of counting changed, like a new judge. The survey asked in the same way both times,
    and it shows no rise.
  difficulty: 4
---

## The inspector who waves everyone through {#judge-human-agreement}
<!-- locator: Idea 1 -->
<!-- concept: judge-human-agreement -->
<!-- level: beginner -->

A ticket inspector checks 200 passengers. Of these, 190 have a ticket and 10 do not. The inspector is right about 190 of the 200. Take a guess: is this a good inspector?

This one never looks. Everyone is waved through, so all 10 without a ticket get away.

An inspector who fines everybody is no better. All 10 are caught, and so are 190 honest people.

So ask two questions. How many of the 10 were caught? How many honest people were fined?

A model that marks answers is such an inspector, and the wrong answers are the passengers without a ticket. "It is right 95% of the time" can hide that it misses all of them.

One thing is harder here. You can see whether somebody has a ticket. To know whether an answer is wrong, people first have to mark a sample by hand.

<!-- level: intermediate -->

Let people mark a sample. Let the judge mark the same answers. Then look at two groups:

- Of the answers that people called **wrong**, how many did the judge catch? This share is its **recall**.
- Of the answers that people called **right**, how many did it reject by mistake? These are **false alarms**.

**Example.** People mark 100 answers: 80 right and 20 wrong.

- **Judge A** catches 10 of the 20 wrong ones and rejects none of the right ones. It agrees with people on $10 + 80 = 90$.
- **Judge B** catches 18 of the 20 and rejects 8 right ones. It agrees on $18 + 72 = 90$.

Both agree with people 90% of the time. But A misses half of the mistakes, and B only one in ten. If a missed mistake would mislead a learner, take B, and let a person check the 26 answers it rejects.

<!-- level: advanced -->

How much agreement can you expect? People do not always agree with each other either. In the study by Zheng and colleagues, the strongest judge agreed with people 85% of the time, and people agreed with each other 81% of the time, ties left out. So let two people mark the same sample first. If they often differ, make the rubric clearer before you blame the judge.

Marking can also change the markers. Shankar and colleagues saw people change their idea of a good answer while they were marking. So go back to the first answers once the rubric has settled.

Watch the size of the small group. With 20 wrong answers, each one moves the result by 5 points. You may add more wrong answers on purpose. Then report the two groups separately, because the overall agreement no longer describes real use.


## Did you get faster, or did the path get shorter? {#comparable-scores}
<!-- locator: Idea 2 -->
<!-- concept: comparable-scores -->
<!-- level: beginner -->

Last month you ran round the park in 30 minutes. Today you need 27. Take a guess: are you faster?

Then a friend tells you that the path was rebuilt, and it is shorter now. Two things have changed, you and the path. So the clock alone cannot tell you.

It is the same with a tutor and the model that marks it. If you change both, a better score may come from a better tutor or from a kinder judge.

Here you are luckier than the runner. You cannot run last month's race again, but you can keep last month's **answers**. Let the new judge mark them too. Then both scores come from the same judge.

<!-- level: intermediate -->

A judge is a model, its instructions and its settings. Change any of the three, and you have a **new judge**.

1. Write down which judge gave each score.
2. Compare only scores from the same judge.
3. If the judge changes, let the new one mark the old answers again.

**Example.** In May, judge 1 gives tutor 1 a score of 80. In June, judge 2 gives tutor 2 a score of 86. Judge 2 has kinder instructions.

You kept the answers of tutor 1, so judge 2 marks them as well: 85.

- From 80 to 85, only the judge changed. That is 5 points.
- From 85 to 86, only the tutor changed. That is 1 point, and it may be luck.

<!-- level: advanced -->

A judge can change without your doing. If you use a model through a service, the same name may stand for a newer version. Chen and colleagues tested one service in March and in June 2023. On one task, telling prime numbers from others, its accuracy went from 84% to 51%.

So choose a fixed, dated version if the service offers one. Also keep a small set of answers with known marks, and let the judge mark it before each use. If the marks of these same answers move, the judge has moved. Mark them several times at the start, because even an unchanged judge may waver a little, and you need to know how much is normal.

A fixed judge makes scores comparable, not correct. It can repeat the same mistake every month.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 3 and 4, on the limits of AI as a judge and on designing an evaluation.
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), Zheng and colleagues (2023): how often a judge agrees with people, and people with each other.
- [Who Validates the Validators?](https://arxiv.org/abs/2404.12272), Shankar and colleagues (2024): people change their criteria while they mark.
- [How is ChatGPT's behavior changing over time?](https://arxiv.org/abs/2307.09009), Chen, Zaharia and Zou (2023): one service, tested in March and again in June.
