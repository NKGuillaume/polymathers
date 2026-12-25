---
slug: trusting-ai
title: When should you trust it?
objectives:
- Explain why fluent answers can be false, and how to check them
- Trace unfair results back to data, labels or use
concepts:
- hallucination
- dataset-bias
exercises:
- key: hallucination-recall-1
  concept: hallucination
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do language models hallucinate?
  options:
  - text: They are trained to produce likely text
    correct: true
  - text: They are programmed to deceive
    note: No intention is needed. The error follows from the objective.
  - text: They run out of memory in long conversations
    note: Long contexts may cause errors, but hallucination happens in short answers as well.
  reference_answer: Likely and true usually go together, but not always, and the model does not mark the difference.
  difficulty: 1
- key: hallucination-recall-2
  concept: hallucination
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which kind of claim most needs checking?
  options:
  - text: An exact reference to an obscure article
    correct: true
  - text: The capital of France
    note: This appears so often in the training text that errors are rare.
  - text: The usual meaning of a common word
    note: Common usage is just what these models have seen the most of.
  reference_answer: Rare and precise details have the weakest support in training.
  difficulty: 1
- key: hallucination-apply-1
  concept: hallucination
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You must summarise a contract with a language model. Which instruction reduces the risk the most?
  options:
  - text: Paste the contract and ask for quoted clauses
    correct: true
  - text: Name the contract and ask for a careful summary
    note: Without the text it can only guess at what such contracts usually say.
  - text: Paste the contract and ask it to be 100% accurate
    note: A request for accuracy gives you no means of checking.
  reference_answer: Grounding supplies the facts, and quotations let you check each point quickly.
  difficulty: 2
- key: hallucination-apply-2
  concept: hallucination
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You ask the same factual question in five fresh conversations and get five different dates. What should
    you conclude?
  options:
  - text: The model probably does not know the date
    correct: true
  - text: The middle date is probably right
    note: Averaging guesses is no use if none of them rests on knowledge.
  - text: The last answer is best, as the model has learned
    note: Models do not normally learn from one conversation to the next.
  reference_answer: Stable answers are not proof of truth, but unstable ones are a strong warning.
  difficulty: 3
- key: dataset-bias-recall-1
  concept: dataset-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How can a model be biased if no one intended it?
  options:
  - text: Its data can reflect past unfairness
    correct: true
  - text: It develops opinions of its own
    note: It has no opinions. It reproduces patterns in its data and objective.
  - text: It cannot, because mathematics is neutral
    note: The arithmetic is neutral, but the choice of data, labels and goals is not.
  reference_answer: Bias arrives through what is collected, how it is labelled and how the system is used.
  difficulty: 1
- key: dataset-bias-recall-2
  concept: dataset-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a proxy, in this context?
  options:
  - text: A feature that stands in for another one
    correct: true
  - text: A person who makes decisions for the model
    note: That is the everyday meaning. Here it is a stand-in variable.
  - text: A copy of the model that is kept for testing
    note: That would be a backup or a test version.
  reference_answer: A postcode can act as a proxy for income or ethnicity.
  difficulty: 1
- key: dataset-bias-apply-1
  concept: dataset-bias
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A system is right for 95% of 900 people in group A, and for 60% of 100 people in group B. What is its
    overall accuracy, in per cent?
  answer: 91.5
  tolerance: 0.05
  unit: '%'
  reference_answer: 855 + 60 = 915 right out of 1,000, or 91.5%. The headline figure hides how badly it serves group
    B.
  difficulty: 2
- key: dataset-bias-apply-2
  concept: dataset-bias
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model predicts which patients need extra care by predicting next year's medical bills. Why might it
    underrate some groups?
  options:
  - text: Bills reflect access to care as well as illness
    correct: true
  - text: Bills cannot be predicted from medical data
    note: They can, and quite well. The trouble is what they stand for.
  - text: Patients with high bills are never really ill
    note: They often are. The gap is among ill people whose care was never paid for.
  reference_answer: The label is a proxy. The model may predict it perfectly and still fail at the real purpose.
  difficulty: 3
- key: dataset-bias-connect-1
  concept: dataset-bias
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A hospital wants a language model to answer patients' questions. Which safeguard covers both ideas in
    this lesson?
  options:
  - text: Ground answers in approved sources, and check error rates for each patient group
    correct: true
  - text: Ground answers in approved sources, and report the average accuracy
    note: Grounding helps with invented facts, but an average can hide failures for some groups.
  - text: Test error rates for each group, and tell it not to make things up
    note: Checking by group is right, but an instruction alone does not stop hallucination.
  reference_answer: One part limits false statements, and the other finds out who is being served badly. A clear
    route to a human covers what remains.
  difficulty: 3
- key: hallucination-do-1
  concept: hallucination
  kind: check
  dimension: application
  format: sort
  prompt: A model gives you four statements. Which are most important to check before you rely on them?
  groups:
    Check carefully:
    - A book title with a page number
    - A dose of a medicine
    - A quotation from a judge
    Low risk:
    - A rhyme for a birthday card
  reference_answer: Exact details are easy to invent and costly to get wrong. A confident tone tells you nothing.
  difficulty: 2
- key: hallucination-do-2
  concept: hallucination
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the explanation.
  text: A model writes what sounds {{likely}}. That is often {{true}}, but not always. When it does not know, it
    may still sound {{confident}}.
  decoys:
  - impossible
  - silent
  - short
  reference_answer: Fluency and truth are two different things, and the model was trained mainly on the first.
  difficulty: 2
- key: hallucination-solve-3
  concept: hallucination
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A model cites a study you need for your essay. Put a sensible check in order.
  items:
  - Search for the study by title and author
  - Open it and confirm that it exists
  - Find the passage that is supposed to support the claim
  - Cite it, using what you read yourself
  reference_answer: A reference can be invented, or it can be real and say something else. You need to rule out
    both.
  difficulty: 2
- key: dataset-bias-do-1
  concept: dataset-bias
  kind: check
  dimension: application
  format: sort
  prompt: Where does each problem come from?
  groups:
    Who is in the data:
    - Faces of mostly one skin tone
    - Voices from only one region
    What counted as right:
    - Past hiring decisions that were unfair
    - Arrests used as if they measured crime
  reference_answer: A model can go wrong because people are missing, or because the "right answers" were themselves
    unfair.
  difficulty: 2
- key: dataset-bias-do-2
  concept: dataset-bias
  kind: check
  dimension: application
  format: fix
  prompt: One line of this reasoning is wrong. Find it and fix it.
  lines:
  - The model was trained on ten years of hiring decisions.
  - Those decisions favoured one group.
  - The model is a machine, so its choices are neutral.
  - It should be tested on each group separately.
  wrong: 2
  fix: The model learned to repeat the same preference.
  decoys:
  - The model corrected the unfair decisions by itself.
  - The model ignores past decisions.
  reference_answer: A model copies the patterns it is shown, including the unfair ones.
  difficulty: 2
- key: dataset-bias-solve-3
  concept: dataset-bias
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A skin app was trained mostly on photos of light skin. Complete the check.
  text: The average score can hide the problem. So measure the errors {{for each group}}. To fix the cause, add
    {{more varied photos}}, then {{test again}}.
  decoys:
  - only once
  - a louder warning
  - in total
  reference_answer: One average can look fine while a smaller group gets much worse results.
  difficulty: 2
- key: hallucination-distinguish-1
  concept: hallucination
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A model summarises a memo that says the firm was founded in 1988 and has 40 staff. In fact it was founded in 1990 and now has 55 staff. Sort the claims it might make.
  groups:
    Faithful, but false:
    - '"The firm has 40 staff."'
    - '"It was founded in 1988."'
    True, but not faithful:
    - '"The firm has 55 staff."'
    - '"It was founded in 1990."'
  replies:
  - piece: '"The firm has 40 staff."'
    note: The memo says so, but the number is out of date.
  - piece: '"It was founded in 1988."'
    note: The memo says so, and the memo is wrong.
  - piece: '"The firm has 55 staff."'
    note: Right about the world, but not in the memo.
  - piece: '"It was founded in 1990."'
    note: Right about the world, but it contradicts the memo.
  reference_answer: Faithful means it matches the source. True means it matches the world. They can come apart.
  difficulty: 3
- key: hallucination-transfer-1
  concept: hallucination
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A model wrote this function using a method that Python strings do not have. It must return `True` exactly when `text` holds at least one `@`. Fix the line.
  code: true
  lines:
  - 'def has_at(text):'
  - '    return text.contains("@")'
  wrong: 1
  fix: '    return "@" in text'
  decoys:
  - '    return text.find("@")'
  - '    return text.find("@") > 0'
  - '    return text in "@"'
  replies:
  - piece: '    return text.find("@")'
    note: '`find` gives a position, or -1, not `True` or `False`.'
  - piece: '    return text.find("@") > 0'
    note: An `@` at position 0 would be reported as missing.
  - piece: '    return text in "@"'
    note: This asks whether the whole text is inside `@`, which is backwards.
  reference_answer: Invented names appear in code too, so run it. Python tests for a substring with `in`.
  difficulty: 3
- key: dataset-bias-distinguish-1
  concept: dataset-bias
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Where does the bias enter?
  groups:
    Who is in the data:
    - A voice tool heard few old voices
    - Few dark faces in a face data set
    A poor stand-in label:
    - '"Need for care" measured as spending'
    - '"Safe driver" means never stopped'
    Used for another job:
    - A shift planner now picks who to fire
    - An adult reading test ranks children
  replies:
  - piece: A voice tool heard few old voices
    note: It is meant for everyone, but one group is barely there.
  - piece: Few dark faces in a face data set
    note: A group is rare in what the model learned from.
  - piece: '"Need for care" measured as spending'
    note: Money spent is not the same as how ill someone is.
  - piece: '"Safe driver" means never stopped'
    note: Being stopped depends on where police look, not only on driving.
  - piece: A shift planner now picks who to fire
    note: It was built to fill rotas, not to judge people.
  - piece: An adult reading test ranks children
    note: It was made for different people and a different purpose.
  reference_answer: Ask whether people are missing, the target is a poor stand-in, or a sound tool is used for something else.
  difficulty: 3
- key: dataset-bias-transfer-1
  concept: dataset-bias
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A report shows only that a system is right for 93% of 1,000 people. You learn that it is right for 97% of the 900 people in group A. The other 100 form group B. What is its accuracy for group B, in per cent?
  answer: 57
  tolerance: 0
  unit: '%'
  reference_answer: 930 are right in all, and 873 of them are in A. That leaves 57 of the 100 in B.
  difficulty: 3
---

## Fluent is not the same as true {#hallucination}
<!-- locator: Idea 1 -->
<!-- concept: hallucination -->
<!-- level: beginner -->

Ask a confident friend who hates saying "I don't know". They will always give you an answer. Sometimes they make it up, and it sounds just as good as when they are right.

A language model is a bit like that. It was trained to write what *sounds* likely. Often, what is likely is also true. But when it does not know, it still writes something that sounds likely.

It can invent a book, with a title, an author and a page number. Nothing in its tone will warn you.

So check whatever matters.

<!-- level: intermediate -->

A **hallucination** is output that is fluent but false or unsupported. It follows from how models are made:

- The objective rewards *likely* text, not *true* text.
- Rare facts, such as exact dates, quotations and references, appear seldom in training, so the pattern is weak.
- Tests and human raters often reward a confident guess over "I don't know".

Fluency is not evidence. People are used to judging competence by how well someone writes, and that signal no longer works.

What helps:

- Give the model the source text, and ask it to quote it (**grounding** or **retrieval**).
- Let it use tools for arithmetic and search.
- Check claims against an independent source, especially names, numbers and citations.

These reduce the problem but do not remove it. A model can misread a source as well.

<!-- level: advanced -->

It helps to separate **factuality** (does it match the world?) from **faithfulness** (does it match the source it was given?). A summary can be true and unfaithful.

Asking the model whether it is sure gives limited information. Models have some internal signal of uncertainty, and base models can be reasonably well calibrated on multiple choice questions, but further training for helpfulness may spoil this, and stated confidence is itself generated text. Asking the same question several times and comparing the answers is a better sign: facts tend to be stable, and inventions vary.

One theoretical argument says that a well-calibrated language model must hallucinate at some rate on facts seen only once in training. It is not an argument against abstaining: a system can be built to say "I don't know". That costs coverage, and most leaderboards punish it.

How careful to be depends on the stakes, how easy it is to check, and whether errors can be undone.


## Whose data? {#dataset-bias}
<!-- locator: Idea 2 -->
<!-- concept: dataset-bias -->
<!-- level: beginner -->

Suppose that you learned about dogs only from photos of poodles. You would be puzzled by a bulldog.

A model knows only what it was shown. If a face recognition system is trained mostly on lighter-skinned faces, it will make more mistakes on darker ones. Nobody needs to have intended that. It is enough that nobody checked.

And if past decisions were unfair, a model trained on them learns to repeat them, faster, and with an air of being neutral.

Ask three questions. Who is in the data? Who decided what counts as right? Who pays when it is wrong?

<!-- level: intermediate -->

Bias can enter at any stage:

- **Sampling**: some groups are missing or rare. A study in 2018 found that commercial systems for classifying gender from faces had error rates of up to about 35% for darker-skinned women, and under 1% for lighter-skinned men.
- **Labels**: the target is a poor stand-in. A US health system predicted patients' *costs* as a measure of *need*. Less had been spent on Black patients who were equally ill, so the system underrated their need.
- **History**: the data are accurate, but record unfair practice.
- **Use**: a tool is applied to people or purposes that it was not built for.

An overall score hides this. **Report results for each group separately.**

Removing the sensitive attribute rarely helps, since others stand in for it. A postcode can reveal a good deal about ethnicity or income.

<!-- level: advanced -->

"Fair" has several precise meanings, and they conflict. You might ask for equal selection rates, equal error rates, or scores that mean the same for each group (calibration). It has been proved that when base rates differ between groups, a classifier that is not perfect cannot be calibrated *and* have equal false positive and false negative rates. The dispute over the COMPAS risk scores was partly this: each side was right by its own definition. Choosing between them is an ethical decision, not a technical one.

Feedback loops make things worse. If police go where a model predicts crime, they record more crime there, which seems to confirm the model.

Mitigation can act on the data (better collection), on training (constraints) or on outputs (different thresholds). Each has costs, and some may be illegal in some places. Sometimes the right answer is not to build it. Documentation such as model cards and datasheets, audits by outsiders, and a real way to appeal matter as much as the mathematics.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Gender Shades](http://gendershades.org/), Buolamwini and Gebru (2018): how face analysis failed some groups more than others.
- [Dissecting racial bias in an algorithm used to manage the health of populations](https://www.science.org/doi/10.1126/science.aax2342), Obermeyer and colleagues, Science (2019).
- [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework), US National Institute of Standards and Technology.
