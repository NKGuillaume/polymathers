---
slug: standing-on-big-models
title: Standing on a big model
objectives:
- Choose the lightest way to adapt an existing model
- Predict what temperature, top-k and top-p do to the choice of a token
concepts:
- building-on-foundation-models
- token-sampling
exercises:
- key: building-on-foundation-models-recall-1
  concept: building-on-foundation-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a model a foundation model?
  options:
  - text: Broad training that can be adapted to many tasks
    correct: true
  - text: Being the first model that a company builds
    note: The word is about its role under many applications, not about dates.
  - text: Containing only facts that have been checked
    note: Its training text is broad, and it holds errors as well.
  reference_answer: It is trained once on broad data and then adapted again and again.
  difficulty: 1
- key: building-on-foundation-models-recall-2
  concept: building-on-foundation-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is usually the first way to adapt a model to a task?
  options:
  - text: Writing a clear prompt and testing it
    correct: true
  - text: Fine-tuning it on every document you own
    note: This takes data and work, and may turn out not to be needed.
  - text: Training a new model with random weights
    note: This is the most expensive way of all.
  reference_answer: A prompt can be changed in minutes, so you learn quickly what is missing.
  difficulty: 1
- key: building-on-foundation-models-apply-1
  concept: building-on-foundation-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A school wants to sort incoming e-mails into four folders. It has 20,000 e-mails that people have already
    sorted. What should it do first?
  options:
  - text: Compare a small trained classifier with a prompted large model
    correct: true
  - text: Pre-train a large language model on the 20,000 e-mails
    note: Far too little text for that, and far too much effort for four folders.
  - text: Use the largest model on offer, as size settles the matter
    note: Size is no proof. For a narrow task with many labels, a small model may do as well.
  reference_answer: With good labels and a narrow task, the simple method is a serious rival.
  difficulty: 2
- key: token-sampling-recall-1
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a temperature below 1 do?
  options:
  - text: It favours the likeliest tokens even more strongly
    correct: true
  - text: It checks the facts in the answer more strictly
    note: Temperature only reshapes probabilities. It knows nothing about facts.
  - text: It makes the model compute its answer more slowly
    note: The amount of computing per token stays the same.
  reference_answer: The gaps between scores grow, so the leaders gain.
  difficulty: 1
- key: token-sampling-recall-2
  concept: token-sampling
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does top-k with $k = 5$ keep?
  options:
  - text: The five likeliest tokens at each step
    correct: true
  - text: All tokens above 5 per cent
    note: That would be a limit on probability, not on number.
  - text: The first five words of the answer
    note: It applies again at each new token.
  reference_answer: Then it draws from these five, after scaling their probabilities.
  difficulty: 1
- key: token-sampling-apply-1
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Four tokens have the probabilities 0.4, 0.35, 0.15 and 0.1. You use top-p with $p = 0.75$. What is the
    new probability of the first token? Round to two decimals.
  answer: 0.53
  tolerance: 0.005
  reference_answer: The first two reach 0.75. Then $0.4 / 0.75 \approx 0.53$.
  difficulty: 2
- key: building-on-foundation-models-connect-1
  concept: building-on-foundation-models
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team's prompted model gives a slightly different refund rule each time. The rule is not in the prompt.
    What helps most?
  options:
  - text: Putting the text of the real rule into the prompt
    correct: true
  - text: Setting the temperature close to zero
    note: Then it would perhaps give the same wrong rule each time.
  - text: Pre-training a model that never samples
    note: A huge effort, and the missing fact would still be missing.
  reference_answer: Sampling explains the variety, but the cause is a missing fact. That is your part of the work.
  difficulty: 3
- key: building-on-foundation-models-do-1
  concept: building-on-foundation-models
  kind: check
  dimension: application
  format: sort
  prompt: A shop builds a helper on a general language model. What comes with the model, and what must the shop
    add?
  groups:
    Comes with the model:
    - Grammar of common languages
    - Skill at summing up a text
    The shop must add:
    - Its own refund rules
    - This morning's stock
    - A test of its typical questions
  reference_answer: The general part is bought. The special part is your work.
  difficulty: 2
- key: building-on-foundation-models-do-2
  concept: building-on-foundation-models
  kind: check
  dimension: application
  format: order
  prompt: Order these by how much training you do yourself, from none to the most.
  items:
  - Write a prompt for an existing model
  - Train a small add-on beside its frozen weights
  - Train all of its weights further on your examples
  - Train a large model from random weights
  reference_answer: Each step costs more data, time and skill than the one before.
  difficulty: 2
- key: building-on-foundation-models-solve-3
  concept: building-on-foundation-models
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a new AI feature. Find the step that is far too expensive as a start, and fix it.
  lines:
  - We collect 50 real questions and note what a good answer is.
  - We train our own large model from random weights.
  - We compare the results with the simple search that we have today.
  - We decide on the next step after looking at the failures.
  wrong: 1
  fix: We try an existing model with a clear prompt.
  decoys:
  - We fine-tune three large models on all our files.
  - We release it now and wait for complaints.
  reference_answer: The lightest method comes first. What fails in the test tells you whether you need more.
  difficulty: 2
- key: token-sampling-do-1
  concept: token-sampling
  kind: check
  dimension: application
  format: sort
  prompt: Which setting suits the task?
  groups:
    Low temperature:
    - Copy the date out of a letter
    - Label a message as spam or not
    Higher temperature:
    - Suggest 20 names for a café
    - Write five different openings for a story
  reference_answer: If there is one right answer, chance does harm. If you want variety, chance helps.
  difficulty: 2
- key: token-sampling-do-2
  concept: token-sampling
  kind: check
  dimension: application
  format: blanks
  prompt: The next token is tea (0.5), coffee (0.3), juice (0.15) or soup (0.05). Complete the results.
  text: Top-k with k = 3 removes {{1}} token. Top-p with p = 0.8 keeps {{2}} tokens. After this top-p cut, the 0.5
    of tea is divided by {{0.8}}, which gives {{0.625}}.
  decoys:
  - '0.4'
  - '4'
  - '0.95'
  reference_answer: Top-k counts tokens, and top-p adds up probabilities. Afterwards the rest must sum to 1 again.
  difficulty: 2
- key: token-sampling-solve-3
  concept: token-sampling
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A lower temperature t should make the likeliest token even likelier. Find the wrong line and fix it.
  code: true
  lines:
  - import math
  - 'def probabilities(scores, t):'
  - '    scaled = [s * t for s in scores]'
  - '    weights = [math.exp(s) for s in scaled]'
  - '    total = sum(weights)'
  - '    return [w / total for w in weights]'
  wrong: 2
  fix: '    scaled = [s / t for s in scores]'
  decoys:
  - '    scaled = [s + t for s in scores]'
  - '    scaled = [s - t for s in scores]'
  reference_answer: Dividing by a small t widens the gaps between scores. Adding or subtracting t changes nothing
    in the end, as all weights grow by the same factor.
  difficulty: 3
- key: building-on-foundation-models-distinguish-1
  concept: building-on-foundation-models
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A museum adapts a model to answer visitors. Some steps only change what the model reads. Others change or create
    its weights. Which is which?
  groups:
    Changes only the input:
    - Paste the ticket prices into the input
    - Show three sample answers in the prompt
    - Say in the prompt to answer in French
    Changes or creates weights:
    - Train further on 2,000 past answers
    - Start from random weights and train
  replies:
  - piece: Paste the ticket prices into the input
    note: The model reads the prices. Nothing inside it changes.
  - piece: Show three sample answers in the prompt
    note: Examples in the prompt are part of the input. No training happens.
  - piece: Say in the prompt to answer in French
    note: This is an instruction that the model reads.
  - piece: Train further on 2,000 past answers
    note: 'This is fine-tuning: the existing weights are moved.'
  - piece: Start from random weights and train
    note: 'This is pre-training: the weights are created by training.'
  reference_answer: Prompting and adding context only change the input. Fine-tuning and pre-training change the weights.
  difficulty: 3
- key: building-on-foundation-models-transfer-1
  concept: building-on-foundation-models
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A bank, a school and a clinic each build a helper on the same model from a provider. Each team writes its own
    prompt, and they share no data. All three helpers misread the same unusual way of writing dates. What is the likeliest
    reason?
  options:
  - text: The shared model carries the flaw into all three
    correct: true
  - text: The three prompts happen to hold the same mistake
    note: Each team wrote its own prompt. What the three share is the model.
  - text: The helpers have passed the habit on to each other
    note: They share no data, so nothing can travel between them.
  - text: Each team chose a temperature that is too high
    note: Chance would give scattered errors, not the same one in all three.
  reference_answer: A flaw of a shared model is inherited by the applications built on it. Each team has to test for
    it.
  difficulty: 3
- key: token-sampling-distinguish-1
  concept: token-sampling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: At step A, four tokens have the probabilities 0.9, 0.05, 0.03 and 0.02. At step B they have 0.3, 0.25, 0.25
    and 0.2. Compare top-k with k = 3 and top-p with p = 0.85.
  text: Top-k keeps {{3}} tokens at each of the two steps. Top-p keeps {{1}} at step A and {{4}} at step B.
  decoys:
  - '2'
  - '0.85'
  replies:
  - piece: '1'
    gap: 1
    note: That is top-p at step A. Top-k keeps k tokens, however likely they are.
  - piece: '3'
    gap: 2
    note: Top-p has no fixed number. The first token alone already reaches 0.85.
  - piece: '3'
    gap: 3
    note: The first three add up to 0.8, which is still below 0.85.
  - piece: '2'
    gap: 3
    note: The first two add up to only 0.55.
  reference_answer: Top-k keeps a fixed number. Top-p keeps few tokens when one is very likely, and more when the probabilities
    are close together.
  difficulty: 3
- key: token-sampling-transfer-1
  concept: token-sampling
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A weather assistant chooses between two tokens: "rain" with probability 0.6 and "sun" with 0.4. You set the
    temperature to 0.5. This has the same effect as raising each probability to the power 1/T and scaling them to sum
    to 1. What is the new probability of "rain"? Round to two decimals.'
  answer: 0.69
  tolerance: 0.005
  reference_answer: 1/T is 2. The squares are 0.36 and 0.16, and 0.36 / 0.52 is about 0.69.
  difficulty: 3
---

## Do not grow your own wheat {#building-on-foundation-models}
<!-- locator: Idea 1 -->
<!-- concept: building-on-foundation-models -->
<!-- level: beginner -->

You want to open a sandwich bar. Do you buy a field, grow wheat and build a mill? No. You buy good bread, and put your work into the filling.

A very large model is like that bread. Others have trained it on huge amounts of text. It can already write, translate and sum up.

You add what it cannot know: your customers, your rules, your facts. You also check whether the result is good enough to serve.

Some people do need to grow wheat. For most sandwich bars, it would be a costly mistake.

<!-- level: intermediate -->

A **foundation model** is trained on broad data at a large scale and can be adapted to many tasks. There are several ways to adapt one:

1. **Prompting**: describe the task in the input.
2. **Adding context**: put the needed facts in the input as well.
3. **Fine-tuning**: train the existing weights further on your examples.
4. **Pre-training**: start from random weights. This needs vast data, computing power and expertise.

**Example.** A shop wants a model to answer questions about returns.

- With prompting alone, the answers are polite, but the deadlines are invented.
- With the shop's returns page added to the input, the deadlines are right.

The shop tries 100 real questions. 96 answers are good enough, and the other 4 go to a person. It stops there. Nobody had to train anything.

Start at the top, and move down only when tests show a need. Before all that, ask three questions. What would a simple method achieve? What happens if the answer is wrong? Will a person check it?

<!-- level: advanced -->

Building on a shared model has a price. Its flaws are inherited by every application on top of it, a point that the Stanford report calls homogenisation. If you reach it through a provider, it may change or be withdrawn. If you run open weights yourself, you control the version, but you also carry the work of serving it.

A general model is not always the right choice. For sorting messages into five groups, with many labelled examples, a small classifier may be cheaper, faster and easier to explain. And a demo is misleading: the first good results come in days, while the last few per cent of reliability may take months, or never come.


## A loaded dice for every word {#token-sampling}
<!-- locator: Idea 2 -->
<!-- concept: token-sampling -->
<!-- level: beginner -->

Think of a dice with words on its sides. After "I would like a cup of", the side "tea" is large, "coffee" is a little smaller, and "soup" is tiny. The model rolls it, writes down the word, and gets a new dice for the next word.

You can change the dice. Make the big sides even bigger, and you get the same safe words nearly every time. Make the sides more equal, and you get more surprises. Or cut off the tiny sides, so that the oddest words can never come up.

So the same question may get different answers.

<!-- level: intermediate -->

The model gives each token in its vocabulary a score, and the scores become probabilities. Then:

- **Temperature** $T$ divides the scores first. Below 1, the likeliest tokens gain. Above 1, the probabilities move closer together.
- **Top-k** keeps only the $k$ likeliest tokens.
- **Top-p** keeps the smallest set of likeliest tokens whose probabilities add up to at least $p$.

Say tea has 0.5, coffee 0.3, juice 0.15 and soup 0.05. With $p = 0.8$, tea and coffee stay. They are scaled so that they sum to 1: tea gets $0.5 / 0.8 = 0.625$.

Dividing scores by $T$ has the same effect as raising each probability to the power $1/T$ and scaling again.

<!-- level: advanced -->

Always taking the likeliest token is called **greedy** decoding. It suits extraction, but in long free text it often leads to dull and repetitive writing, as Holtzman and colleagues showed for the models of 2019. The likeliest text is not always the most human.

Two warnings. A low temperature makes answers more *stable*, not more *true*: a model can repeat the same mistake every time. And a temperature of zero does not promise identical output in practice, since rounding can differ with the way requests are grouped on the hardware.

Text is counted in tokens, and one sentence may need many more tokens in one language than in another. So equal requests can differ in cost.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 1 and 2, on planning AI applications and on foundation models.
- [On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258), Stanford (2021): the report that introduced the term.
- [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751), Holtzman and colleagues (2019): why likely text can be dull, and the idea behind top-p.
