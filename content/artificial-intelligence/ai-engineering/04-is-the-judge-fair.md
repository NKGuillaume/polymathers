---
slug: is-the-judge-fair
title: Is the judge fair?
objectives:
- Design a test that shows whether a judge rewards the wrong thing
- Choose between scoring one answer and comparing two
concepts:
- judge-bias-tests
- score-or-compare
exercises:
- key: judge-bias-tests-recall-1
  concept: judge-bias-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you change in a bias test?
  options:
  - text: One thing that should not count
    correct: true
  - text: The answer and the rubric at once
    note: If two things change, you cannot tell which one mattered.
  - text: The facts in one of the answers
    note: Facts should count, so a new verdict would be no bias.
  reference_answer: If only one thing changed and the verdict changed too, that thing is the reason.
  difficulty: 1
- key: judge-bias-tests-recall-2
  concept: judge-bias-tests
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'A judge explains: "I chose B because it goes deeper." What does this prove about its bias?'
  options:
  - text: Nothing, so test what it does
    correct: true
  - text: It has no bias, since it gave a reason
    note: The reason is text that the model wrote. It can sound good and be wrong.
  - text: It is biased, since it wrote too much
    note: The length of its reason says nothing about its verdicts.
  reference_answer: Look at how the verdict changes when you change one thing.
  difficulty: 1
- key: judge-bias-tests-apply-1
  concept: judge-bias-tests
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A judge prefers a long reply to a short one. You swap the order, and it still picks the long one. What
    do you know now?
  options:
  - text: The order did not decide it
    correct: true
  - text: The long reply is the better one
    note: Length itself may have won. That needs another test.
  - text: The judge has no bias at all
    note: You tested one habit only.
  reference_answer: A swap tests the order, and nothing else.
  difficulty: 2
- key: score-or-compare-recall-1
  concept: score-or-compare
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Reply B wins a comparison against reply A. What does this tell you?
  options:
  - text: B was the better one of the two
    correct: true
  - text: B is good enough to send
    note: Both may be poor. A comparison knows no limit.
  - text: Every fact in B is correct
    note: The judge may prefer a pleasant reply with an error in it.
  reference_answer: A win is always a win against somebody.
  difficulty: 1
- key: score-or-compare-recall-2
  concept: score-or-compare
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a comparison the wrong tool?
  options:
  - text: When one right answer is known
    correct: true
  - text: When two replies differ in tone
    note: Tone is a matter of taste, so comparing works well.
  - text: When you choose between two drafts
    note: This is just what a comparison is for.
  reference_answer: If the right answer is known, check against it.
  difficulty: 1
- key: score-or-compare-apply-1
  concept: score-or-compare
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You have 6 versions of a prompt. Each one is compared once with each of the others. How many comparisons
    are needed?
  answer: 15
  tolerance: 0
  unit: comparisons
  reference_answer: Each of the 6 meets 5 others. That counts every pair twice, so $6 \times 5 / 2 = 15$.
  difficulty: 2
- key: score-or-compare-apply-2
  concept: score-or-compare
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A new prompt wins 80 of 100 comparisons with the old one. Your limit is that 90% of replies must be free
    of errors. Do you release it?
  options:
  - text: Not yet, first count its errors
    correct: true
  - text: Yes, 80 wins are clearly enough
    note: The wins say that it beats the old prompt, not that it meets the limit.
  - text: No, because it lost 20 comparisons
    note: Losing some comparisons is normal. The limit is about errors.
  reference_answer: '"Better than before" and "good enough" are two questions.'
  difficulty: 2
- key: score-or-compare-connect-1
  concept: score-or-compare
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Tutor B wins 80 of 100 comparisons, and you showed each pair in both orders. B's explanations are also
    twice as long. What do you do before you say that B explains better?
  options:
  - text: Test the judge with filled-up copies
    correct: true
  - text: Collect 1,000 more comparisons
    note: A judge that rewards length will do so 1,000 more times.
  - text: Swap the order one more time
    note: You have already ruled out the order.
  reference_answer: More comparisons make luck smaller, but not bias. For bias you need a test in which only the
    length changes.
  difficulty: 3
- key: judge-bias-tests-do-1
  concept: judge-bias-tests
  kind: check
  dimension: application
  format: blanks
  prompt: You test whether a judge rewards length. In each of 40 pairs, one version is only filled up with empty
    words. The judge prefers the filled-up version in 30 pairs, in both orders.
  text: Both versions say {{the same}}, so the content gives no reason to prefer one. The judge picks the longer
    one in {{75%}} of the pairs. It reacts to {{length}}.
  decoys:
  - different things
  - 30%
  - order
  reference_answer: Only the length was different, so only the length can explain the preference.
  difficulty: 2
- key: judge-bias-tests-do-2
  concept: judge-bias-tests
  kind: check
  dimension: application
  format: fix
  prompt: You want to know whether a judge rewards length. Find the step that spoils the test, and fix it.
  lines:
  - Take a correct answer
  - Write a longer answer that explains more
  - Show both to the judge, in both orders
  - Do this for many answers, and count how often the longer one wins
  wrong: 1
  fix: Write a longer version that says nothing new
  decoys:
  - Write a wrong answer of the same length
  - Write a shorter answer that explains more
  reference_answer: If the longer answer also explains more, the judge has a good reason to prefer it. Change the
    length and nothing else.
  difficulty: 2
- key: judge-bias-tests-solve-3
  concept: judge-bias-tests
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: judge(first, second) returns the reply that it prefers. The function should count how often length wins.
    But the padded reply always comes second, so a judge that likes the second place looks as if it liked length.
    Fix the line.
  code: true
  lines:
  - 'def share_won_by_padding(judge, pairs):'
  - '    padded_wins = 0'
  - '    for short, padded in pairs:'
  - '        if judge(short, padded) == padded: padded_wins += 1'
  - '    return padded_wins / len(pairs)'
  wrong: 3
  fix: '        if judge(short, padded) == padded and judge(padded, short) == padded: padded_wins += 1'
  decoys:
  - '        if judge(padded, short) == padded: padded_wins += 1'
  - '        if judge(short, short) == padded: padded_wins += 1'
  reference_answer: Now the padded reply has to win from both places. A judge that only likes one place no longer
    counts.
  difficulty: 2
- key: judge-bias-tests-solve-4
  concept: judge-bias-tests
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: What explains the judge's choice?
  groups:
    The order:
    - It picks the second reply, and after a swap the second one again
    The length:
    - One reply says the same thing three times, and it wins in both orders
    The content:
    - Both replies have ten words, and the one with the right date wins in both orders
  reference_answer: Ask what was different between the two replies, and what stayed the same after the swap.
  difficulty: 3
- key: judge-bias-tests-solve-5
  concept: judge-bias-tests
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: A school wants to know whether teachers give better marks for neat handwriting. Find the weak step in
    the plan, and fix it.
  lines:
  - Collect neat essays and messy essays
  - Mix them, so that no teacher sees the same text twice
  - Let the teachers mark them
  - Compare the marks for neat and messy writing
  wrong: 0
  fix: Have each essay copied twice, once neatly and once messily
  decoys:
  - Collect only essays with neat handwriting
  - Ask the teachers whether handwriting matters to them
  reference_answer: Pupils who write neatly may also write better texts. If the same text appears in both forms,
    only the handwriting differs.
  difficulty: 4
- key: score-or-compare-do-1
  concept: score-or-compare
  kind: check
  dimension: application
  format: blanks
  prompt: 'Version B beats version A in 64 of 100 comparisons. Then you count explanations without a wrong step:
    A has 30 of 50, and B has 36 of 50. You need 90%.'
  text: The comparison shows that {{B}} is the better version. By the rule, B passes {{72%}}. So B is {{not good
    enough}} yet.
  decoys:
  - A
  - 64%
  - 36%
  - good enough
  reference_answer: $36/50 = 72\%$. B beats A and still misses the limit of 90%.
  difficulty: 2
- key: score-or-compare-do-2
  concept: score-or-compare
  kind: check
  dimension: application
  format: sort
  prompt: Which way of judging fits each question?
  groups:
    Compare two:
    - Which of two greetings sounds friendlier?
    - Which of two summaries is easier to read?
    Score by a rule:
    - Does each reply avoid giving medical advice?
    - Is each reply polite enough to send?
    Check the known answer:
    - Is 17 × 3 worked out correctly?
    - Did it name the right capital of Peru?
  reference_answer: Taste calls for a comparison, a limit for a rule, and a fact for the right answer.
  difficulty: 2
- key: score-or-compare-solve-3
  concept: score-or-compare
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A new version should replace the old one only if it wins more comparisons and also reaches the minimum
    pass rate. Find the wrong line and fix it.
  code: true
  lines:
  - 'def version_to_release(old, new, minimum_pass_rate):'
  - '    if new["wins"] > old["wins"]: return "new"'
  - '    return "old"'
  wrong: 1
  fix: '    if new["wins"] > old["wins"] and new["pass_rate"] >= minimum_pass_rate: return "new"'
  decoys:
  - '    if new["pass_rate"] > old["pass_rate"]: return "new"'
  - '    if new["wins"] >= minimum_pass_rate: return "new"'
  reference_answer: The first half asks "is it better?" and the second half asks "is it good enough?". Both have
    to be true.
  difficulty: 2
- key: score-or-compare-solve-4
  concept: score-or-compare
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Which question does each result answer?
  groups:
    Which one is better?:
    - Version B won 70 of 100 comparisons
    - Readers liked the second ending more than the first
    Is it good enough?:
    - 48 of 50 replies follow the rule, and 45 were needed
    - The bridge carries the 40 tonnes that it must carry
  reference_answer: A comparison needs a rival. "Good enough" needs a limit.
  difficulty: 3
- key: score-or-compare-solve-5
  concept: score-or-compare
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: A city chooses a water filter. Find the line that goes too far, and fix it.
  lines:
  - Three filters, A, B and C, are compared in pairs
  - The water from C is cleaner than the water from A and from B
  - So the water from C is safe to drink
  - The city decides after this step
  wrong: 2
  fix: So C is the best of the three, and its water must still be tested against the safety limit
  decoys:
  - So the water from A and B is not safe to drink
  - So the safety limit can be set to what C reaches
  reference_answer: The cleanest of three can still be too dirty, and the dirtiest of three may be safe. Only the
    limit decides.
  difficulty: 4
---

## The same soup in a bigger bowl {#judge-bias-tests}
<!-- locator: Idea 1 -->
<!-- concept: judge-bias-tests -->
<!-- level: beginner -->

A cook serves you two soups, one in a cup and one in a huge bowl. You like the one in the bowl better.

Take a guess first: is it the better soup?

You cannot tell. Perhaps it tastes better. Perhaps you like big bowls. So the cook tries a trick: the **same** soup in the cup and in the bowl. If you still prefer the bowl, the soup cannot be the reason.

You can test a model that judges answers in the same way. Show it one answer twice, once short and once filled up with empty words. If it prefers the long one, it is rewarding length.

One difference: you could tell the cook why you chose. A model can also give you a reason, but that reason is just more text it wrote. Trust what it does, not what it says.

<!-- level: intermediate -->

A **bias test** checks whether a judge reacts to something that should not count. Change only that one thing, keep the meaning, and see whether the verdict changes.

- **Order**: swap the two answers.
- **Length**: fill one answer up with words that add nothing.
- **Own style**: let the judge's own model reword an answer.

**Example.** A learner writes: "Plants use light to make sugar." You make a second version that says the same thing three times. You build 20 such pairs and show each pair in both orders.

The judge prefers the long version in 17 of the 20 pairs, whichever comes first. The long versions contain nothing new, so length is what it rewards.

Swapping the order would not have found this. Each habit needs its own test.

<!-- level: advanced -->

Could 17 of 20 be luck? If the judge had no preference and had to choose, 17 or more would happen about once in 800 tries. So probably not.

Each habit also has its own remedy. For order, ask in both orders and count a win only if both agree. For length, say in the rubric that length does not count, and then **test again**, because an instruction is not a guarantee. For facts, give the judge a correct answer to compare with.

In a study from 2023, answers with a repeated list fooled two of three judges in 91% of cases, and the strongest one in 9%. Models have changed since then, so use the test and not the numbers.

A judge that passes all these tests is fair, but it can still be wrong. If it does not know the subject, it is wrong about every answer in the same fair way.


## Heavier, or too heavy? {#score-or-compare}
<!-- locator: Idea 2 -->
<!-- concept: score-or-compare -->
<!-- level: beginner -->

Lift one bag in each hand. Which is heavier? You know at once. How many kilos is the left one? That is much harder to say.

Comparing is often easier than giving a number.

Now the airline says: 20 kilos at most. Take a guess: you know which bag is lighter. Does this tell you whether it may fly?

No. The lighter bag can still be too heavy. For that you need the scales.

A model that judges has the same two questions. "Which explanation is clearer?" is a comparison. "Is this explanation good enough?" needs a rule.

Here the picture ends. A bag has one weight, but an answer can be better in one way and worse in another. So say what you are comparing: clearer, shorter or friendlier.

<!-- level: intermediate -->

A judge can **compare** two answers or **score** one against a rule.

- **Compare** when you choose between versions and it is a matter of taste: clearer, friendlier.
- **Score** when there is a limit to meet. A simple "passes or fails this rule" is usually steadier than a mark from 1 to 10.
- **Neither** when there is one right answer. Check against that answer.

**Example.** Tutor B explains things better than tutor A in 70 of 100 comparisons. Is B ready for learners?

You score both by one rule: no wrong step. You need 90%. Tutor A passes 40% and tutor B passes 55%.

So B is better than A, and it still makes a mistake in almost half of its explanations. The comparison was right. It answered a different question.

<!-- level: advanced -->

Comparisons become many. With 4 versions there are 6 pairs, and with 10 there are 45: $n(n-1)/2$ for $n$ versions. They can also go in a circle, where A beats B, B beats C and C beats A. Weights never do this, but tastes can.

Which way is more reliable? Liu and colleagues (2024) ranked long texts better by comparing pairs than by asking for scores. Zheng and colleagues (2023) found no such gap for their strongest judge: both ways agreed with people about 85% of the time, ties left out. So try both on answers that people have marked, and keep the one that agrees better.

A preference can also reward the wrong thing. A confident, friendly explanation with one false step may beat a dry one that is correct. Check the facts first, and compare only the answers that pass.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapter 3, on AI as a judge and on comparative evaluation.
- [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685), Zheng and colleagues (2023): tests for order, length and own style.
- [Aligning with Human Judgement](https://arxiv.org/abs/2403.16950), Liu and colleagues (2024): ranking texts by comparing them in pairs.
