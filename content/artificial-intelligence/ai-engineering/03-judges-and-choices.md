---
slug: judges-and-choices
title: Judges and choices
objectives:
- Spot and reduce the biases of a model that judges
- Choose a model with your own cases and limits
concepts:
- ai-as-judge
- own-evaluation-sets
exercises:
- key: ai-as-judge-recall-1
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is position bias in a judge?
  options:
  - text: An answer gains an advantage from its place in the order
    correct: true
  - text: The judge favours whoever has the higher rank
    note: The word is about first or second place in the prompt.
  - text: The judge reads only the first line of each text
    note: It may read all of it and still lean towards one place.
  reference_answer: Swapping the two answers brings it to light.
  difficulty: 1
- key: ai-as-judge-recall-2
  concept: ai-as-judge
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you find out whether a judge model can be trusted?
  options:
  - text: Compare a sample of its marks with human marks
    correct: true
  - text: Ask it how certain it is of each mark
    note: Its stated certainty is generated text as well.
  - text: Let it judge many more answers than before
    note: More marks do not make a bias disappear.
  reference_answer: A sample marked by people shows where it agrees and where it fails.
  difficulty: 1
- key: ai-as-judge-apply-1
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A judge compares replies X and Y. With X first, it chooses X. With Y first, it chooses Y. What do you
    record?
  options:
  - text: No clear winner
    correct: true
  - text: X wins, since it won the first round
    note: The first round only shows that X was in first place.
  - text: Y wins, since it won the latest round
    note: Y won only when it stood first.
  reference_answer: The judge chose the first place both times, not a reply.
  difficulty: 2
- key: own-evaluation-sets-recall-1
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are public rankings of models good for?
  options:
  - text: Making a shortlist that you then test yourself
    correct: true
  - text: Proving which model is best for your task
    note: They measure other tasks, with other people's cases.
  - text: Replacing tests after the first release
    note: Every change needs a test on your own cases.
  reference_answer: They narrow the field. Your own cases decide.
  difficulty: 1
- key: own-evaluation-sets-recall-2
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why report results for each group of cases?
  options:
  - text: A good total can hide a weak group
    correct: true
  - text: Small groups give more certain numbers
    note: 'The opposite: fewer cases mean more uncertainty.'
  - text: It raises the total score of the system
    note: Reporting changes no score at all.
  reference_answer: Many easy cases can cover up failures in the hard ones.
  difficulty: 1
- key: own-evaluation-sets-apply-1
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A set has 90 common cases and 10 rare ones. A model passes 81 of the common cases and 3 of the rare ones.
    By how many percentage points is its result on the common cases higher than on the rare ones?
  answer: 60
  tolerance: 0
  unit: points
  reference_answer: $81/90 = 90\%$ and $3/10 = 30\%$. The total of 84% shows nothing of this gap.
  difficulty: 2
- key: ai-as-judge-connect-1
  concept: ai-as-judge
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You use a judge model to mark your evaluation set. Then you switch to a newer judge, and all scores rise
    by 6 points. What follows?
  options:
  - text: Nothing yet, until old answers are marked again
    correct: true
  - text: The system has improved by about 6 points
    note: The system is the same. The ruler has changed.
  - text: The new judge must be wrong and has to go
    note: It may be better or worse. Compare both with human marks.
  reference_answer: A judge is part of the measuring instrument. Change it, and the scale changes.
  difficulty: 3
- key: ai-as-judge-do-1
  concept: ai-as-judge
  kind: check
  dimension: application
  format: sort
  prompt: Which habit of the judge shows here?
  groups:
    Position:
    - It picks the first reply, and after a swap the first one again
    Length:
    - It prefers three empty paragraphs to one correct sentence
    Own style:
    - It favours replies by the same model that it runs on
  reference_answer: 'Each habit has its own test: swap the order, compare lengths, hide or vary the author.'
  difficulty: 2
- key: ai-as-judge-do-2
  concept: ai-as-judge
  kind: check
  dimension: application
  format: blanks
  prompt: 'People mark 50 answers: 40 good and 10 bad. A lazy judge calls all of them good.'
  text: The judge agrees with people on {{40}} answers, which is {{80%}}. Of the 10 bad answers it finds {{0}}.
    So agreement alone is not enough.
  decoys:
  - '10'
  - '50'
  - 100%
  reference_answer: 80% sounds fine, and yet the judge is useless for finding failures.
  difficulty: 2
- key: ai-as-judge-solve-3
  concept: ai-as-judge
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: judge(x, y) returns the reply that it prefers. It may favour the first place. Find the line that spoils
    the test, and fix it.
  code: true
  lines:
  - 'def fair_winner(judge, a, b):'
  - '    first = judge(a, b)'
  - '    second = judge(a, b)'
  - '    if first == second: return first'
  - '    return "tie"'
  wrong: 2
  fix: '    second = judge(b, a)'
  decoys:
  - '    second = judge(a, a)'
  - '    second = judge(b, b)'
  reference_answer: Swap the order the second time. A judge that only likes the first place then contradicts itself,
    and the result is a tie.
  difficulty: 3
- key: own-evaluation-sets-do-1
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: order
  prompt: You choose a model for a task. Put the steps in order.
  items:
  - Decide what a good answer is
  - Collect cases and mark them by this definition
  - Run the candidate models on these cases
  - Choose the cheapest model that is good enough
  - Run the same cases again after each later change
  reference_answer: The definition of good comes before the results, or you will bend it to fit them.
  difficulty: 2
- key: own-evaluation-sets-do-2
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: blanks
  prompt: A test has 80 easy cases, of which 76 pass, and 20 hard ones, of which 8 pass.
  text: 'Easy cases: {{95%}}. Hard cases: {{40%}}. All cases together: {{84%}}. The total mostly shows the {{easy}}
    cases.'
  decoys:
  - hard
  - 67.5%
  - 76%
  reference_answer: The total is not the plain average of 95 and 40, since there are four times as many easy cases.
  difficulty: 2
- key: own-evaluation-sets-solve-3
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The function should return the cheapest model that is good enough and fast enough. Find the wrong line
    and fix it.
  code: true
  lines:
  - 'def choose(models, min_score, max_seconds):'
  - '    good = [m for m in models if m["score"] >= min_score]'
  - '    fast = [m for m in good if m["seconds"] <= max_seconds]'
  - '    return max(fast, key=lambda m: m["cost"])'
  wrong: 3
  fix: '    return min(fast, key=lambda m: m["cost"])'
  decoys:
  - '    return min(models, key=lambda m: m["cost"])'
  - '    return min(good, key=lambda m: m["cost"])'
  reference_answer: Hard limits first, then the price. Choosing from the earlier lists would bring back models that
    broke a limit.
  difficulty: 3
- key: ai-as-judge-distinguish-1
  concept: ai-as-judge
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A recipe site plans who checks each quality of a written recipe. One job should not go to a judge model. Find
    that line and fix it.
  lines:
  - 'Friendly tone: ask a judge model.'
  - 'Amounts add up: ask a judge model.'
  - 'Steps are easy to follow: ask a judge model.'
  wrong: 1
  fix: 'Amounts add up: let a program add them.'
  decoys:
  - 'Amounts add up: ask two judge models.'
  - 'Amounts add up: ask the writing model.'
  replies:
  - piece: 'Amounts add up: ask two judge models.'
    note: Judges can share a blind spot. A sum can be computed exactly.
  - piece: 'Amounts add up: ask the writing model.'
    note: It would check its own work, and a sum needs no model at all.
  reference_answer: What a program or a source can verify, let it verify. Keep the judge for qualities such as tone and
    clarity.
  difficulty: 3
- key: ai-as-judge-transfer-1
  concept: ai-as-judge
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A college uses a judge model to flag weak essays. Teachers have marked 200 essays and found 30 weak ones. The
    judge flags 12 of those 30, and also 5 of the other 170. What percentage of the weak essays does the judge catch?
  answer: 40
  tolerance: 0
  unit: '%'
  reference_answer: 12 of 30 is 40%. It agrees with the teachers on 177 of 200 essays, which is 88.5% and hides that
    it misses most weak ones.
  difficulty: 3
- key: own-evaluation-sets-distinguish-1
  concept: own-evaluation-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A library picks a model to answer questions from its own readers. Which of these belong in its evaluation set,
    and which can only help to make a shortlist?
  groups:
    Evaluation set:
    - A reader question that failed last month
    - A rare request found in your own logs
    Only for a shortlist:
    - A public ranking of models on exam papers
    - A maker's score on a coding benchmark
  replies:
  - piece: A reader question that failed last month
    note: A real failure from your own work is just what the set should hold.
  - piece: A rare request found in your own logs
    note: Rare cases from real use belong in the set, as their own group.
  - piece: A public ranking of models on exam papers
    note: These are other people's cases for another task.
  - piece: A maker's score on a coding benchmark
    note: Coding tasks say little about questions from readers.
  reference_answer: An evaluation set holds your own cases with a way of marking them. Public scores measure other tasks.
  difficulty: 3
- key: own-evaluation-sets-transfer-1
  concept: own-evaluation-sets
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A translation team tests with 150 sentences, and the pass rate is uncertain by about 4 points. The uncertainty
    shrinks with the square root of the number of cases. About how many sentences bring it down to 1 point?
  answer: 2400
  tolerance: 0
  unit: sentences
  reference_answer: '4 points to 1 point is a quarter. That takes 4 x 4 = 16 times as many cases: 16 x 150 = 2,400.'
  difficulty: 3
---

## The judge has habits {#ai-as-judge}
<!-- locator: Idea 1 -->
<!-- concept: ai-as-judge -->
<!-- level: beginner -->

A baking contest has 500 cakes and one tired judge. The judge likes the first cake on the table, whichever it is. The judge also likes big cakes, and cakes that taste like their own.

You can still use this judge, if you know the habits. Swap the cakes and ask again. Cover the names. Now and then, let other people taste, and see if they agree.

A model can judge the answers of other models. It never gets tired, and it is cheap. But it has such habits as well.

<!-- level: intermediate -->

A judge model can **score** one answer against a rubric or **compare** two answers. Comparing is often easier than giving a number. Known biases:

- **Position bias**: it prefers an answer because of its place, first or second.
- **Verbosity bias**: it prefers longer answers.
- **Self-preference**: it prefers text like its own.

Remedies: ask twice with the order swapped, and count a win only if both agree. Write a precise rubric. Hide which model wrote what. Above all, compare the judge with human marks on a sample.

**Example.** You ask a judge which of two answers is better, and then ask again with the order swapped.

- Pair 1: it picks answer A when A comes first, and answer B when B comes first. It chose the first place both times, so count a tie.
- Pair 2: it picks answer A both times. That is a real win for A.

In the study by Zheng and colleagues, the strongest judge agreed with people in over 80% of cases, about as often as people agreed with each other.

<!-- level: advanced -->

An average agreement can deceive. If 90% of answers are good, a judge that says "good" every time agrees with people 90% of the time and finds no failure at all. Look separately at the answers that people marked as bad.

A judge is a model *plus* a prompt. Change either, and scores from last month can no longer be compared with today's. Keep both fixed, or mark the old answers again.

A judge also shares blind spots with the model it judges. If both believe the same false fact, the error passes. For anything that can be verified by a program or a source, use that instead. Comparisons have a limit of their own: they tell you which answer is better, not whether either is good enough.


## Try the shoes on {#own-evaluation-sets}
<!-- locator: Idea 2 -->
<!-- concept: own-evaluation-sets -->
<!-- level: beginner -->

A magazine names the best running shoe of the year. You buy it. It pinches, because your feet are wide.

The test was honest, but it was not done with your feet.

Lists of the best models are the same. They help you to pick three pairs to try. Then you must walk in them.

So collect real questions from your own work, and write down what a good answer looks like. Let each model answer them. Keep the list: you will need it again whenever something changes.

<!-- level: intermediate -->

An **evaluation set** is a collection of cases with a way of marking them. Build it from real use: common cases, rare ones, and cases that failed before. Report each group (**slice**) on its own.

To choose a model:

1. **Hard limits** first: privacy, licence, language, speed. A model that breaks one is out.
2. **Quality** on your own cases.
3. **Cost**: among those that are good enough, prefer the cheaper one.

Say 76 of 80 easy cases pass, and 8 of 20 hard ones. The total is 84%. The slices say 95% and 40%, and that is what you need to know.

Run the same set after each change of prompt, model or data.

<!-- level: advanced -->

How many cases are enough? The uncertainty of a pass rate shrinks with the square root of the number of cases, so halving it takes four times as many. With 100 cases, a gap of 2 points is mostly noise. Running both models on the *same* cases and looking only at those where they differ is more sensitive.

Public benchmarks have a second problem besides fit. Their questions may have been in the training data. Use them to make a shortlist.

Your own set wears out too. If you adjust the prompt again and again until the set passes, you have fitted the prompt to it. Keep some cases aside, and add new ones from real use.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 3 and 4, on AI as a judge and on evaluating systems.
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), Zheng and colleagues (2023): how well it works, and its biases.
