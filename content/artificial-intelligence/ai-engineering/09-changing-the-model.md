---
slug: changing-the-model
title: Changing the model itself
objectives:
- Say when fine-tuning helps, and what LoRA saves
- Prepare examples that teach the right thing
concepts:
- when-to-fine-tune
- fine-tuning-data
exercises:
- key: when-to-fine-tune-recall-1
  concept: when-to-fine-tune
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is fine-tuning best suited to?
  options:
  - text: A lasting style or a narrow skill
    correct: true
  - text: Facts that change from day to day
    note: You would have to train again each day. Look them up instead.
  - text: Showing the source of each statement
    note: Weights carry no page numbers. Retrieval does.
  reference_answer: It builds habits into the weights.
  difficulty: 1
- key: when-to-fine-tune-recall-2
  concept: when-to-fine-tune
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does LoRA train?
  options:
  - text: Two thin matrices that sit beside the frozen weights
    correct: true
  - text: All the weights, but only for a short time
    note: The original weights are not changed at all in training.
  - text: A new and smaller model from random weights
    note: The large model stays, with a small addition.
  reference_answer: Few numbers are trained, so memory and cost fall.
  difficulty: 1
- key: when-to-fine-tune-apply-1
  concept: when-to-fine-tune
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A weight matrix has 2,000 rows and 2,000 columns. You use LoRA with rank 10. What percentage of the number
    of weights in this matrix do you train?
  answer: 1
  tolerance: 0
  unit: '%'
  reference_answer: $2 \times 2000 \times 10 = 40{,}000$ out of 4,000,000. That is 1%.
  difficulty: 2
- key: fine-tuning-data-recall-1
  concept: fine-tuning-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When should duplicates be removed?
  options:
  - text: Before the test set is split off from the rest
    correct: true
  - text: After the final test, to save time
    note: By then the copies have already spoilt the test.
  - text: Only if the files take up much space
    note: The harm is in learning and testing, not in storage.
  reference_answer: Otherwise the same example may be in both parts.
  difficulty: 1
- key: fine-tuning-data-recall-2
  concept: fine-tuning-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must happen to synthetic examples before use?
  options:
  - text: They must be filtered and checked
    correct: true
  - text: They must be copied several times
    note: Copies add weight to single examples and nothing new.
  - text: They must be marked as human work
    note: This would be false, and it would hide a risk.
  reference_answer: They carry the errors of whatever made them.
  difficulty: 1
- key: fine-tuning-data-apply-1
  concept: fine-tuning-data
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'One text has the words *open, the, green, door*, another has *open, the, old, green, gate*. What is their
    Jaccard similarity: shared words divided by all different words?'
  answer: 0.5
  tolerance: 0
  reference_answer: They share 3 words (open, the, green). There are 6 different words in all. $3 / 6 = 0.5$.
  difficulty: 2
- key: when-to-fine-tune-connect-1
  concept: when-to-fine-tune
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A fine-tuned model scores 97% on its test set but fails with real users. What should be checked first?
  options:
  - text: Whether test cases resemble training examples
    correct: true
  - text: Whether the rank in LoRA was a round number
    note: Roundness has no effect at all.
  - text: Whether the prompt was long enough for users
    note: Length alone explains nothing. The gap points to the test.
  reference_answer: Near copies in both sets make the test look good. The tuned model may have learned little that
    is general.
  difficulty: 3
- key: when-to-fine-tune-do-1
  concept: when-to-fine-tune
  kind: check
  dimension: application
  format: sort
  prompt: What fits the problem better?
  groups:
    Retrieval:
    - Prices change every day
    - Each reply must name its source page
    Fine-tuning:
    - A long prompt with many examples still misses the house style
    - A small model should learn one narrow skill from a large one
  reference_answer: Changing facts are looked up. Lasting habits are trained.
  difficulty: 2
- key: when-to-fine-tune-do-2
  concept: when-to-fine-tune
  kind: check
  dimension: application
  format: blanks
  prompt: A weight matrix has 1,000 rows and 1,000 columns. LoRA uses rank 8.
  text: Full fine-tuning trains {{1000000}} numbers here. LoRA trains 1,000 by 8 and 8 by 1,000, together {{16000}}.
    That is {{1.6%}} of the full number.
  decoys:
  - '8000'
  - 0.8%
  - '64000'
  reference_answer: Two thin matrices are much smaller than one wide one.
  difficulty: 2
- key: when-to-fine-tune-solve-3
  concept: when-to-fine-tune
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: LoRA adds a small change to a frozen matrix w. First down makes the list x short, then up makes it long
    again. Find the wrong line and fix it.
  code: true
  lines:
  - 'def times(m, v): return [sum(a * b for a, b in zip(row, v)) for row in m]'
  - 'def lora(w, up, down, x):'
  - '    base = times(w, x)'
  - '    change = times(down, times(up, x))'
  - '    return [p + q for p, q in zip(base, change)]'
  wrong: 3
  fix: '    change = times(up, times(down, x))'
  decoys:
  - '    change = times(up, x)'
  - '    change = times(w, times(down, x))'
  reference_answer: The inner call happens first, so down has to be inside. In the formula W + BA, down is A and
    up is B.
  difficulty: 3
- key: fine-tuning-data-do-1
  concept: fine-tuning-data
  kind: check
  dimension: application
  format: order
  prompt: Prepare examples for fine-tuning. Put the steps in order.
  items:
  - Read a sample by hand and correct the rules for good answers
  - Remove wrong examples and duplicates
  - Split off a test set
  - Train on the rest
  - Measure on the test set
  reference_answer: Duplicates go before the split, so that no copy of a test case is left in the training part.
  difficulty: 2
- key: fine-tuning-data-do-2
  concept: fine-tuning-data
  kind: check
  dimension: application
  format: blanks
  prompt: Compare "the red bus is late" with "the red bus is early".
  text: They share {{4}} words. Together they have {{6}} different words. The Jaccard similarity is {{0.67}}.
  decoys:
  - '5'
  - '0.8'
  - '10'
  reference_answer: 4 divided by 6. Yet the meaning is opposite, so look before you delete near copies.
  difficulty: 2
- key: fine-tuning-data-solve-3
  concept: fine-tuning-data
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Texts that differ only in capitals and spaces should count as copies. Find the wrong line and fix it.
  code: true
  lines:
  - 'def without_copies(texts):'
  - '    seen, kept = set(), []'
  - '    for text in texts:'
  - '        key = " ".join(text.lower().split())'
  - '        if text not in seen:'
  - '            seen.add(key)'
  - '            kept.append(text)'
  - '    return kept'
  wrong: 4
  fix: '        if key not in seen:'
  decoys:
  - '        if key in seen:'
  - '        if text not in kept:'
  reference_answer: The set holds tidied keys, so look for the tidied key. The original text is what you keep.
  difficulty: 3
- key: when-to-fine-tune-distinguish-1
  concept: when-to-fine-tune
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A firm compares full fine-tuning with LoRA for a weight matrix W. It wants a different habit for each of two
    customers.
  text: Full fine-tuning leaves W {{changed}}. LoRA leaves W {{frozen}} and uses {{W + BA}}. To serve both customers,
    LoRA needs one W and two {{add-ons}}.
  decoys:
  - BA
  - copies of W
  replies:
  - piece: frozen
    gap: 1
    note: Full fine-tuning trains the weights of W themselves.
  - piece: changed
    gap: 2
    note: In LoRA the original weights are not trained.
  - piece: BA
    gap: 3
    note: BA is only the change. Without W the model has lost what it knew.
  - piece: copies of W
    gap: 4
    note: W can be shared, as it never changes. Only the small parts differ.
  reference_answer: Full fine-tuning changes W itself. LoRA leaves W frozen and trains a small add-on, B times A, which
    can be swapped.
  difficulty: 3
- key: when-to-fine-tune-transfer-1
  concept: when-to-fine-tune
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A model is fine-tuned to write legal letters, and its pass rate on letters rises from 40% to 90%. It used to
    pass 46 of 50 translation cases. Now it passes 37 of them. By how many percentage points did the translation pass
    rate fall?
  answer: 18
  tolerance: 0
  unit: points
  reference_answer: 46/50 is 92% and 37/50 is 74%, a fall of 18 points. Training for one task can weaken others, so test
    the old ones too.
  difficulty: 3
- key: fine-tuning-data-distinguish-1
  concept: fine-tuning-data
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A team checks its training data for three different faults: in quality, in coverage and in quantity.'
  text: 'Many answers state a wrong price: a fault of {{quality}}. No example asks about refunds, though users do: a
    fault of {{coverage}}. All is correct and varied, but results still improve with each added portion: a fault of {{quantity}}.'
  decoys:
  - duplicates
  - speed
  replies:
  - piece: coverage
    gap: 1
    note: The topic is there. The answers about it are wrong.
  - piece: quality
    gap: 2
    note: No answer is wrong here. A whole kind of request is missing.
  - piece: duplicates
    gap: 3
    note: Copies add nothing new. Here new examples still help.
  reference_answer: Quality asks whether each answer is right. Coverage asks whether the variety is there. Quantity asks
    whether more examples still help.
  difficulty: 3
- key: fine-tuning-data-transfer-1
  concept: fine-tuning-data
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A model wrote sums to train on: (a, b, answer). Only correct sums may be kept, each question once. From [(2,
    3, 5), (4, 4, 9), (2, 3, 5), (4, 4, 8)] the result must be [(2, 3, 5), (4, 4, 8)]. Find the wrong line and fix it.'
  code: true
  lines:
  - 'def keep(examples):'
  - '    seen, good = set(), []'
  - '    for a, b, s in examples:'
  - '        if (a, b) not in seen:'
  - '            seen.add((a, b))'
  - '            good.append((a, b, s))'
  - '    return good'
  wrong: 3
  fix: '        if s == a+b and (a, b) not in seen:'
  decoys:
  - '        if s == a+b or (a, b) not in seen:'
  - '        if s > 0 and (a, b) not in seen:'
  replies:
  - piece: '        if s == a+b or (a, b) not in seen:'
    note: A new question passes even when its sum is wrong, so (4, 4, 9) is kept.
  - piece: '        if s > 0 and (a, b) not in seen:'
    note: 9 is above zero too, so the wrong sum for 4 and 4 is kept.
  reference_answer: Generated examples need a check and a filter. Keep a sum only if it is right and new.
  difficulty: 3
---

## A course and a note {#when-to-fine-tune}
<!-- locator: Idea 1 -->
<!-- concept: when-to-fine-tune -->
<!-- level: beginner -->

A new colleague writes good letters, but not in the style of your firm. You could put a note on their desk each morning. Or you send them on a course, and after that the style is a habit.

The course takes time and good examples. It is worth it for something they do all day.

But nobody goes on a course to learn today's prices. They will change tomorrow. For that, the price list on the desk is best.

**Habits by training, facts by looking them up.** That is a good first rule.

<!-- level: intermediate -->

**Fine-tuning** continues the training of an existing model on your examples. It suits lasting *behaviour*: a tone, a format, a narrow skill, or teaching a small model what a large one does well. RAG suits *facts*, above all changing ones that need a source. The two can be combined.

Try prompts, examples and retrieval first. Fine-tuning needs data, evaluation, hosting, and new work whenever the base model changes.

**LoRA** makes it cheaper. The original weights stay frozen. For a large matrix $W$, it trains two thin ones, and uses $W + BA$. For a $1000 \times 1000$ matrix and **rank** 8, that is $2 \times 1000 \times 8 = 16{,}000$ numbers to train instead of a million: 1.6%.

<!-- level: advanced -->

The rule "behaviour by training, facts by retrieval" is useful, but not strict. Fine-tuning can add knowledge. It is just hard to control, hard to update, and it gives no source.

Training for one task may weaken others, which is known as **catastrophic forgetting**. So test the old abilities too, not only the new one.

LoRA rests on the observation that the *change* needed for a task is often simple, even if the model is not. Hu and colleagues reported quality on a par with full fine-tuning in their tests. The product $BA$ can be added into $W$, so it need not slow down the model. Small add-ons can also be swapped, one for each customer. The rank is a setting: too low, and the task may not fit.


## Fewer and better {#fine-tuning-data}
<!-- locator: Idea 2 -->
<!-- concept: fine-tuning-data -->
<!-- level: beginner -->

You learn a dance from videos. Ten clear videos, each with a different step, teach you a lot. A thousand copies of one video teach you one step. And if some of them show the step wrongly, you learn that too.

A model copies its examples in the same way: the good, the bad and the careless. So look at them yourself before you use them.

Do not test yourself with a video that you practised with. Of course you will do well on that one.

<!-- level: intermediate -->

Three questions about the data:

- **Quality**: is each answer correct, consistent and in the right format?
- **Coverage**: do the examples show the variety of real requests, rare ones included?
- **Quantity**: only then ask how many. Train on growing portions and see whether results still improve.

**Remove duplicates**, including near ones, before you split off the test set. Otherwise copies of test cases stay in the training set. One measure of likeness is shared words divided by all different words (the **Jaccard** similarity).

**Example.** Two training questions: "how do I reset my password" and "how do I reset my old password".

1. Shared words: how, do, I, reset, my, password. That is 6.
2. All different words: the same 6 and "old". That is 7.
3. Likeness: $\frac{6}{7} \approx 0.86$. They are nearly the same, so keep one.

Compare the first with "where is my parcel". They share only "my", out of 9 different words: $\frac{1}{9} \approx 0.11$. Keep both.

**Synthetic data** are examples written by a model or a program. Generate, then filter: check the facts, run the code, drop copies, and have people read a sample.

<!-- level: advanced -->

How few examples are enough? A study called LIMA (2023) got strong conversational results from only 1,000 carefully chosen examples, with a large pre-trained model. This shows the value of care. It is not a rule for every task.

Lee and colleagues found that models trained on data without duplicates repeated memorised text about ten times less often.

Synthetic data have limits. Errors and habits of the generating model are passed on, and rare cases tend to vanish. Shumailov and colleagues showed that training generation after generation on model output damages the result. Later work suggests that keeping real data in the mix reduces this. Also check rights and privacy: may you use these texts, and may you train on the output of that model?


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 7 and 8, on finetuning and on dataset engineering.
- [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685), Hu and colleagues (2021).
- [Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499), Lee and colleagues (2021).
