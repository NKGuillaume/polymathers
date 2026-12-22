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
- key: hallucination-explain
  concept: hallucination
  kind: check
  dimension: comprehension
  prompt: A language model gives you a quotation with a book title and page number. Why should you still check it?
  rubric:
  - criterion: Reason
    weight: 0.5
    description: Says models generate likely text and may invent references
  - criterion: Check
    weight: 0.5
    description: Says to confirm it in an independent source
  reference_answer: The model produces text that is likely, not text that has been verified. A reference has a familiar
    form, so it can generate a convincing one that does not exist. Fluency and detail are not evidence, so look
    the quotation up in the actual book.
  difficulty: 2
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
- key: dataset-bias-explain
  concept: dataset-bias
  kind: check
  dimension: comprehension
  prompt: A bank trains a loan model on 20 years of its own decisions, leaving out ethnicity. Explain why the model
    might still be unfair.
  rubric:
  - criterion: History
    weight: 0.5
    description: Says the training decisions themselves may be biased, or incomplete
  - criterion: Proxies
    weight: 0.5
    description: Says other features can stand in for the one removed
  reference_answer: The past decisions may have been unfair, and the model learns to copy them. Removing ethnicity
    does not remove its traces, because features such as postcode or school stand in for it. And if some groups
    were seldom given loans, there is little data on how they would have repaid.
  difficulty: 2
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
