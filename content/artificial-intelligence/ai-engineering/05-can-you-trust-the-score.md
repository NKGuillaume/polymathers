---
slug: can-you-trust-the-score
title: How sure a test score is
objectives:
- Say how much one answer moves a score
- Tell whether a score changed because of the answers or the judge
concepts:
- comparable-scores
exercises:
- key: luck-or-better
  concept: comparable-scores
  kind: check
  dimension: application
  format: steps
  solved:
  - What is one answer worth? 100 ÷ number of questions.
  - How many answers does the difference come to?
  - 'Smaller case: 7 of 10 and 8 of 10. One answer apart.'
  parts:
  - kind: number
    ask: By how many percentage points did the score rise?
    right: 5
    slips:
    - t: 1
      note: That’s the number of answers. Out of 20?
    - t: 85
      note: That’s the new score.
    reply: 80% to 85%. One answer is worth 5 points.
  - kind: choice
    ask: “The new one is 5 points better!” What do you say?
    right:
    - “That’s one answer. Let’s test more questions”
    wrong:
    - t: “Great, let’s switch to the new one today”
      note: The next 20 questions might turn it around.
    - t: “5 points can never come from luck alone”
      note: One answer can. And that’s all it was.
    reply: A small test can find big problems. It can’t settle small differences.
  prompt: 20 questions. The old version got 16 right, the new one 17.
  reference_answer: Turn the points back into answers before you get excited.
  difficulty: 2
- key: luck-or-better-2
  concept: comparable-scores
  kind: check
  dimension: application
  format: steps
  solved:
  - What is one answer worth? 100 ÷ number of questions.
  - How many answers does the difference come to?
  - 'Smaller case: 7 of 10 and 8 of 10. One answer apart.'
  parts:
  - kind: number
    ask: By how many percentage points did the score fall?
    right: 4
    slips:
    - t: 1
      note: That’s the number of answers. Out of 25?
    - t: 76
      note: That’s the new score.
    reply: 80% to 76%. One answer is worth 4 points.
  - kind: choice
    ask: “The new one is worse, throw it out!” What do you say?
    right:
    - “Let’s look at that one answer first”
    wrong:
    - t: “Right, it’s 4 points worse, so it’s out”
      note: Because of one question? It may even be a wrong label.
    - t: “Scores don’t mean anything at all”
      note: With more questions, they do.
    reply: Read it. Perhaps it’s just the kind of mistake you fear. Perhaps it’s a typo in the key.
  prompt: 25 questions. The old version got 20 right, the new one 19.
  reference_answer: Small tests are for reading, not for ranking.
  difficulty: 2
  case_of: luck-or-better
- key: luck-or-gap
  concept: comparable-scores
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - The score jumps when one answer flips
    - Two versions are one answer apart
    Doesn’t help:
    - Only daytime students were asked
    - No question is about refunds
  replies:
  - piece: Only daytime students were asked
    note: A million daytime questions still tell you nothing about the evening.
  prompt: What would more questions *of the same kind* help against?
  reference_answer: More of the same makes the score steadier. It doesn’t fill a hole.
  difficulty: 2
- key: luck-or-gap-2
  concept: comparable-scores
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - Only 4 guests have answered so far
    - One grumpy guest turns the result
    Doesn’t help:
    - Only regulars get the form
    - Those who left aren’t asked
  replies:
  - piece: Those who left aren’t asked
    note: You can collect forms for a year. They won’t be among them.
  prompt: A café asks its guests whether they like the new menu. What would *more answers of the same kind* help
    against?
  reference_answer: The people who stayed away are the ones you’d need to hear.
  difficulty: 2
  case_of: luck-or-gap
- key: score-recall-1
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What belongs next to every score?
  reference_answer: Without these three, two scores can’t be compared.
  difficulty: 1
  text: The number of {{questions}} and what {{kind}} they were. And the same {{judge}} for all versions.
  decoys:
  - points
  - color
  - winner
- key: score-recall-2
  concept: comparable-scores
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A test has 50 questions. By how many percentage points does one answer move the score?
  reference_answer: 100 ÷ 50.
  difficulty: 1
  answer: 2
  tolerance: 0
  unit: points
- key: score-apply-1
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Front Desk scored 70 in May. In June, it has a new prompt *and* a new judge, and scores 82. What can you
    say?
  reference_answer: Let the new judge mark the *old* answers, too. Then you’ll know.
  difficulty: 3
  options:
  - text: 'Nothing yet: two things changed at once'
    correct: true
  - text: The new prompt has made it 12 points better
    note: Or the new judge is kinder.
  - text: The new judge is 12 points too generous
    note: Or the prompt really is better.
- key: score-apply-2
  concept: comparable-scores
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Version A was tested on 200 easy questions, B on 200 hard ones. A has 95%, B has 85%. How do you find
    the better one?
  reference_answer: Same questions, same judge. Then the version is the only thing that differs.
  difficulty: 2
  options:
  - text: Give both of them the same 200 questions
    correct: true
  - text: Take A, as it has the higher score of the two
    note: It had the easier exam.
  - text: Add 10 points to B because of the hard questions
    note: Why 10? You’d be making up the result.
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
    Cannot tell:
    - A new tutor and a new judge arrive together, and the score rises from 80 to 86
  reference_answer: Look for the thing that stayed the same. If nothing stayed the same, you cannot tell.
  difficulty: 3
- key: score-transfer-1
  concept: comparable-scores
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A poster says: “100% of our customers are satisfied!” Small print: “4 customers, asked by our staff.”
    Which two things are wrong?'
  reference_answer: How many, and who? These two questions help with any number.
  difficulty: 4
  options:
  - text: Too few people, and maybe the wrong ones
    correct: true
  - text: The percentage is too round, and the print too small
    note: Small print is a bad sign. But it isn’t what makes the number weak.
  - text: The customers lied, and the staff made it up
    note: You don’t know that. It can all be true and still be worthless.
- key: score-connect-1
  concept: comparable-scores
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this report claims too much. Fix it.
  reference_answer: Everything was done right here. Only the conclusion is too big for 20 questions.
  difficulty: 3
  lines:
  - 'Version B: 18 of 20, version A: 17 of 20'
  - B is clearly better
  - Same questions, same judge
  wrong: 1
  fix: B is one answer ahead
  decoys:
  - B is 5% better for all students
  - A has become worse
  replies:
  - piece: B is 5% better for all students
    note: Were all students in these 20 questions?
  - piece: A has become worse
    note: Nobody tested A twice.
retired:
- judge-human-agreement-recall-1
- judge-human-agreement-recall-2
- judge-human-agreement-apply-1
- judge-human-agreement-apply-2
- comparable-scores-recall-1
- comparable-scores-recall-2
- comparable-scores-apply-1
- comparable-scores-apply-2
- comparable-scores-connect-1
- judge-human-agreement-do-1
- judge-human-agreement-do-2
- judge-human-agreement-solve-3
- judge-human-agreement-solve-4
- judge-human-agreement-solve-5
- comparable-scores-do-1
- comparable-scores-do-2
- comparable-scores-solve-3
- comparable-scores-solve-5
---

## 90% of what? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: comparable-scores -->
<!-- short -->

Front Desk gets a score. The whole team looks at it, and a decision hangs on it. But how firm is that number?

<!-- figure: 1 -->

### One answer flips
<!-- figure: 2 -->

<!-- task: luck-or-better -->

### A bigger test isn’t always enough
More questions make the score *steadier*. They don’t help if a whole group is missing. And if the **judge** changes between two tests, you don’t know who moved: the answers or the ruler.

<!-- task: luck-or-gap -->

### Tell a friend
Before you believe a score, ask: how many questions, which kind, and was it the same judge?

## A worked example {#full-1}
<!-- locator: Full text -->

The old version has 42 of 50 right, the new one 45 of 50. Same questions, same judge.

1. **Percent:** 84% and 90%. That’s 6 points.
2. **Answers:** one answer is worth 2 points. So it’s 3 answers.
3. **Look at the single questions.** Say the new one gets 7 right that the old one missed, and misses 4 that the old one had. 11 questions changed sides, 7 one way and 4 the other. Toss a coin 11 times, and you’ll often see 7 to 4.
4. **Conclusion:** it may be better. You can’t tell yet. Read the 4 new mistakes, and test 200 more questions.

If it had been 14 to 0 instead, you wouldn’t need a coin.

## How far off can a score be? {#full-2}
<!-- locator: Full text -->

There’s a rule of thumb for a score from *n* independent questions. The true value usually lies within about **100 ÷ √n** points of it, up or down.

- 25 questions: about 20 points.
- 100 questions: about 10 points.
- 400 questions: about 5 points.

It’s rough, and for scores close to 100% it’s too careful. But you see the pattern: for half the uncertainty, you need *four times* as many questions.

When two versions answer the **same** questions, you can do better than that. Then you compare question by question, as in the example above.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [A statistical approach to model evaluations](https://www.anthropic.com/research/statistical-approach-to-model-evals) on error bars, and on comparing question by question.
