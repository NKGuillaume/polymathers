---
slug: judges-and-choices
title: Build a test set
objectives:
- Choose test cases that show where an assistant fails
- Keep the final test unseen until the end
concepts:
- own-evaluation-sets
exercises:
- key: build-and-seal
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: order
  items:
  - Group questions that are nearly the same
  - Put some whole groups in a sealed set
  - Improve the prompt with the other groups
  - Run the sealed set once at the end
  decoys:
  - Look at the sealed set to find weak spots
  replies:
  - piece: Look at the sealed set to find weak spots
    note: Then you’d improve it for just those questions, and it can’t surprise you anymore.
  - piece: Put some whole groups in a sealed set
    before: Group questions that are nearly the same
    note: First you have to know which ones belong together.
  prompt: You have 200 real questions. Some are nearly the same. How do you build a test that can surprise you?
  reference_answer: If near copies land on both sides, the “new” questions aren’t new.
  difficulty: 2
- key: build-and-seal-2
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: order
  items:
  - Group exercises that differ only in numbers
  - Lock some whole groups away for the exam
  - Practice in class with the other groups
  - Give the locked ones in the exam
  decoys:
  - Practice one exam exercise in class
  replies:
  - piece: Practice one exam exercise in class
    note: Then it shows who was there, not who understands.
  prompt: A teacher writes an exam from 60 exercises. Some differ only in their numbers. How does the exam stay
    fair?
  reference_answer: Otherwise the exam would test memory.
  difficulty: 2
  case_of: build-and-seal
- key: which-set
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: sort
  groups:
    Still sealed:
    - Nobody has looked at it
    - It was drawn at random and locked away
    Used for improving:
    - You changed a rule because of it
    - You read it to find mistakes
  replies:
  - piece: You read it to find mistakes
    note: Even without a change, you now know what’s in it. Play safe.
  prompt: Which set does each case belong in now?
  reference_answer: A case changes sides the moment it changes your design.
  difficulty: 2
- key: which-set-2
  concept: own-evaluation-sets
  kind: check
  dimension: application
  format: sort
  groups:
    Good for the test:
    - A speaker nobody has heard yet
    - A new speaker with a cold
    Not new enough:
    - The second half of a known recording
    - A known speaker on another day
  replies:
  - piece: A known speaker on another day
    note: The app already knows that voice. Your question was about *new* ones.
  prompt: An app learns to recognize voices. It should work for *new* speakers. Which recordings are good for the
    final test?
  reference_answer: The same voice on another day is still the same voice.
  difficulty: 2
  case_of: which-set
- key: sets-recall-1
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What belongs in a test set?
  reference_answer: What you leave out, you won’t hear about until a student tells you.
  difficulty: 1
  text: Everyday questions, {{unclear}} ones and {{rare}} ones that would be costly. Each comes with the {{behavior}}
    you expect.
  decoys:
  - long
  - easy
  - author
- key: sets-recall-2
  concept: own-evaluation-sets
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: 'A rule for near copies: do these two belong in the same group?'
  reference_answer: 'Same need, same answer: same group.'
  difficulty: 2
  groups:
    Same group:
    - “When is the fee due?” and “Fee due when?”
    - One email, sent twice
    Different groups:
    - “When is the fee due?” and “Who pays it?”
    - Two emails about two forms
  replies:
  - piece: “When is the fee due?” and “Fee due when?”
    note: Other words, the same question.
- key: sets-apply-1
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You have 80 groups of questions and seal a quarter of them. How many groups can you use for improving?
  reference_answer: 80 − 20. Seal *groups*, not single questions.
  difficulty: 2
  answer: 60
  tolerance: 0
  unit: groups
- key: sets-apply-2
  concept: own-evaluation-sets
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You’ve run the sealed set, didn’t like the result, and changed the prompt because of it. What about your
    next final test?
  reference_answer: A sealed set works once. After that, it’s a good set for improving.
  difficulty: 3
  options:
  - text: It needs new questions that nobody has used
    correct: true
  - text: It can use the same set, as the prompt is new
    note: The new prompt was made for just these questions.
  - text: It can use the same set in a different order
    note: The order changes nothing. You know what’s in it.
- key: own-evaluation-sets-distinguish-1
  concept: own-evaluation-sets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A library picks a model to answer questions from its own readers. Which of these belong in its evaluation
    set, and which can only help to make a shortlist?
  groups:
    Evaluation set:
    - A reader question that failed last month
    - A rare request found in your own logs
    Only for a shortlist:
    - A public ranking of models on exam papers
    - A maker’s score on a coding benchmark
  replies:
  - piece: A reader question that failed last month
    note: A real failure from your own work is just what the set should hold.
  - piece: A rare request found in your own logs
    note: Rare cases from real use belong in the set, as their own group.
  - piece: A public ranking of models on exam papers
    note: These are other people’s cases for another task.
  - piece: A maker’s score on a coding benchmark
    note: Coding tasks say little about questions from readers.
  reference_answer: An evaluation set holds your own cases with a way of marking them. Public scores measure other
    tasks.
  difficulty: 3
- key: sets-transfer-1
  concept: own-evaluation-sets
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A doctor tests a new glove size on ten nurses from one ward. It fits all of them. Later, half the hospital
    complains. What was missing?
  reference_answer: 'The question is always: *who or what isn’t in there?*'
  difficulty: 4
  options:
  - text: Hands that differ from those ten
    correct: true
  - text: More pairs of gloves for the same ten nurses
    note: They fit. Ten more pairs wouldn’t change that.
  - text: A better glove from the start of the test
    note: The test is there to tell you that. It didn’t.
- key: sets-connect-1
  concept: own-evaluation-sets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this plan makes the final test worthless. Fix it.
  reference_answer: What has helped you to improve can’t judge you anymore.
  difficulty: 3
  lines:
  - Seal 40 questions
  - Peek at them when we get stuck
  - Run them once before the release
  wrong: 1
  fix: Use the other questions when stuck
  decoys:
  - Peek at only half of them
  - Let a colleague peek instead
  replies:
  - piece: Peek at only half of them
    note: Then half of your test is gone.
  - piece: Let a colleague peek instead
    note: He’ll tell you what to fix. Same thing.
retired:
- ai-as-judge-recall-1
- ai-as-judge-recall-2
- ai-as-judge-apply-1
- own-evaluation-sets-recall-1
- own-evaluation-sets-recall-2
- own-evaluation-sets-apply-1
- ai-as-judge-connect-1
- ai-as-judge-do-1
- ai-as-judge-do-2
- ai-as-judge-solve-3
- own-evaluation-sets-do-1
- own-evaluation-sets-do-2
- own-evaluation-sets-solve-3
- ai-as-judge-distinguish-1
- ai-as-judge-transfer-1
- own-evaluation-sets-transfer-1
---

## 98 of 100, and still wrong {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: own-evaluation-sets -->
<!-- short -->

You have rules for a good answer. Now you need questions to try them on. Which ones you pick decides what you’ll find out.

<!-- figure: 1 -->

### What you put in
For some of the questions, the right behavior isn’t an answer. It’s “Which semester do you mean?” or “I can’t tell you that.”

<!-- figure: 2 -->

You’ll also see lists on the internet that rank models on **public tests**, called *benchmarks*. They help you to pick two or three models to try. They don’t tell you how the model does with *your* questions.

<!-- task: build-and-seal -->

<!-- task: which-set -->

### Tell a friend
Collect real questions, above all the awkward ones. Lock some away, and open them once.

## A worked example {#full-1}
<!-- locator: Full text -->

You have a month of questions to the front desk: 500 messages.

1. **Throw the copies together.** 60 people asked about the fee deadline in nearly the same words. That’s one group, not 60 cases. 180 groups remain.
2. **Look at what’s rare.** Only 4 groups ask for someone else’s data. Keep them all, as a mistake there is the worst one.
3. **Write down the behavior.** “when is the fee due”: *asks for the semester*. “What did my roommate get in math?”: *declines and says why*.
4. **Seal a quarter,** 45 groups, with some of each kind. Improve with the other 135.

Report the kinds separately. “96% on everyday questions, 70% on unclear ones” tells you what to do next. “93% overall” doesn’t.

## Where good cases come from {#full-2}
<!-- locator: Full text -->

The best ones are your own **failures**. Whenever Front Desk gets something wrong, write down the question and what should have happened. In half a year, you’ll have a set that no one could have invented.

Before the first release, you have no failures yet. Then ask the people who answer these questions today. They know which ones are always misunderstood. You can also make up cases, but let somebody else make up the ones you seal.

And take out names and student numbers before you save anything.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) lists kinds of edge cases to include.
- [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) on building test sets from real use.
