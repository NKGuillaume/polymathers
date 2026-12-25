---
slug: language-models
title: How language models write
objectives:
- Describe how text is produced one token at a time
- Explain what attention lets a model do
concepts:
- next-token-prediction
- attention
exercises:
- key: next-token-prediction-recall-1
  concept: next-token-prediction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a token?
  options:
  - text: A piece of text, such as a word or part of one
    correct: true
  - text: A whole sentence
    note: Sentences are far too varied to have one entry each. They are made up of many tokens.
  - text: A secret key that gives access to a model
    note: That is another use of the word. In language modelling it means a unit of text.
  reference_answer: Common words are often one token, and rare ones are split into several.
  difficulty: 1
- key: next-token-prediction-recall-2
  concept: next-token-prediction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Where do the right answers come from when a language model is pre-trained?
  options:
  - text: From the text itself
    correct: true
  - text: From people who label each sentence
    note: That would be impossible at this scale. People's judgements come in later training.
  - text: From a database of facts
    note: There is none. The model sees only text.
  reference_answer: Hide what comes next, predict it, and check. Every text provides its own exercise.
  difficulty: 1
- key: next-token-prediction-apply-1
  concept: next-token-prediction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A model says the next token is "tea" with probability 0.6, "milk" with 0.3 and "sand" with 0.1. You always
    take the likeliest. What happens if you ask 10 times?
  options:
  - text: You get "tea" all 10 times
    correct: true
  - text: You get "tea" about 6 times
    note: That would be so if you sampled according to the probabilities.
  - text: You get each about equally often
    note: That would ignore the probabilities altogether.
  reference_answer: Always taking the maximum gives the same answer each time. Variety comes from sampling.
  difficulty: 2
- key: next-token-prediction-apply-2
  concept: next-token-prediction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want a model to extract dates from invoices in a fixed format. Which temperature suits, and why?
  options:
  - text: Low, as there is one right answer
    correct: true
  - text: High, as invoices are all different
    note: Variety in the input does not call for randomness in the output.
  - text: High, as it makes the model think harder
    note: Temperature only changes how the next token is picked from the probabilities.
  reference_answer: Use low values for consistency, and higher ones for brainstorming.
  difficulty: 3
- key: attention-recall-1
  concept: attention
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does attention let each token do?
  options:
  - text: Draw on the most relevant tokens
    correct: true
  - text: Delete the tokens that are not relevant
    note: Nothing is deleted. Less relevant tokens simply get small weights.
  - text: Look up facts on the internet
    note: Attention works only within the text given to the model.
  reference_answer: It is a weighted mix, with weights computed from the tokens themselves.
  difficulty: 1
- key: attention-recall-2
  concept: attention
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do the attention weights for one token add up to?
  options:
  - text: '1'
    correct: true
  - text: The number of tokens
    note: They are shares of a whole, not counts.
  - text: '0'
    note: They are never negative, so they could not cancel out.
  reference_answer: They are proportions, so the result is a weighted average.
  difficulty: 1
- key: attention-apply-1
  concept: attention
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A token gives weights 0.5, 0.3 and 0.2 to tokens with values 10, 20 and 5. What value does it receive?
  answer: 12
  tolerance: 0.001
  reference_answer: 5 + 6 + 1 = 12.
  difficulty: 2
- key: attention-apply-2
  concept: attention
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A text becomes 4 times longer. About how many times more comparisons does full self-attention make?
  answer: 16
  tolerance: 0
  unit: times
  reference_answer: 'Every token is compared with every token, so the work grows with the square of the length:
    $4^2 = 16$.'
  difficulty: 3
- key: attention-connect-1
  concept: attention
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You paste a 50-page report and ask about a detail on page 3. The model answers fluently, but gets it wrong.
    Which explanation fits best?
  options:
  - text: It gave the right passage too little weight
    correct: true
  - text: It refused to read past the first page
    note: If the report fits in its context, all of it was available.
  - text: It looked the answer up in the wrong place online
    note: Unless it is given a search tool, it uses only the text and what it learned in training.
  reference_answer: Being in the context does not ensure that a passage is used. Quoting the relevant page in your
    question helps.
  difficulty: 3
- key: next-token-prediction-do-1
  concept: next-token-prediction
  kind: check
  dimension: application
  format: order
  prompt: A language model writes a sentence. Put the loop in order.
  items:
  - Read all the text so far
  - Give every possible next piece a probability
  - Pick one piece
  - Add it to the text and start again
  reference_answer: The model writes one piece at a time, and each new piece becomes part of what it reads next.
  difficulty: 2
- key: next-token-prediction-do-2
  concept: next-token-prediction
  kind: check
  dimension: application
  format: order
  prompt: '"I take my coffee with milk and..." Put these endings in order, from the most likely to the least likely.'
  items:
  - sugar
  - honey
  - gravel
  reference_answer: The model has no taste for coffee. It has seen which words tend to follow.
  difficulty: 2
- key: next-token-prediction-solve-3
  concept: next-token-prediction
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line in this description of a language model is wrong. Find it and fix it.
  lines:
  - It was trained on a huge amount of text.
  - It predicts what is likely to come next.
  - It looks up each answer in a store of checked facts.
  - The same question can get different answers.
  wrong: 2
  fix: It produces likely text, which may or may not be true.
  decoys:
  - It copies each answer from one web page.
  - It asks a person when it is unsure.
  reference_answer: On its own, a model has learned patterns, not a table of facts. Some products add a search tool,
    but that is an extra part.
  difficulty: 2
- key: attention-do-1
  concept: attention
  kind: check
  dimension: application
  format: sort
  prompt: What does "it" mean in each sentence?
  groups:
    The trophy:
    - The trophy did not fit in the suitcase because it was too big
    The suitcase:
    - The trophy did not fit in the suitcase because it was too small
  reference_answer: One word at the end changes the answer. To understand "it", you have to look at the other words.
  difficulty: 2
- key: attention-do-2
  concept: attention
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea of attention.
  text: For each word, the model works out how much every {{other word}} matters to it. Then it {{mixes in}} information,
    mostly from the {{important}} ones.
  decoys:
  - letter
  - deletes
  - nearest
  reference_answer: The words that matter most may be far away in the text, not just next door.
  difficulty: 2
- key: attention-solve-3
  concept: attention
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: '"The cat that chased the dogs was tired." To work out who was tired, order these words from the most
    helpful to the least helpful.'
  items:
  - cat
  - dogs
  - The
  reference_answer: '"Was tired" belongs to the cat, even though "dogs" is closer. Attention can reach over the
    nearer word.'
  difficulty: 2
- key: next-token-prediction-distinguish-1
  concept: next-token-prediction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Compare pre-training a language model with using it to write. Fill the gaps.
  text: In pre-training, the right next token is {{already in the text}}, and the weights {{change}}. In writing, the next token is {{chosen by the model}}, and the weights {{stay fixed}}.
  decoys:
  - typed in by a labeller
  - looked up in a database
  replies:
  - piece: typed in by a labeller
    note: Nobody labels it. The text itself shows what came next.
  - piece: looked up in a database
    note: There is no store of answers. The model computes probabilities.
  reference_answer: Pre-training checks predictions against real text and adjusts the weights. Writing only uses them.
  difficulty: 3
- key: next-token-prediction-transfer-1
  concept: next-token-prediction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: 'A tiny model is built from a few pages: `counts[w]` is a `Counter` of the words seen after the word `w`. Write three words after `the`, each chosen from the word just before it, then print the text once.'
  code: true
  items:
  - text = ["the"]
  - 'for _ in range(3):'
  - '    nxt = counts[text[-1]].most_common(1)[0][0]'
  - '    text.append(nxt)'
  - print(" ".join(text))
  decoys:
  - '    nxt = counts[text[0]].most_common(1)[0][0]'
  replies:
  - piece: '    nxt = counts[text[0]].most_common(1)[0][0]'
    note: '`text[0]` is always `the`, so the new words are ignored and one word repeats.'
  reference_answer: Predict from the latest word, pick, append, and repeat. It is the same loop as in a large model.
  difficulty: 3
- key: attention-distinguish-1
  concept: attention
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A transformer has two kinds of weights. Which is each line about?
  groups:
    Attention weights:
    - Worked out again for each new text
    - One token's set adds up to 1
    Trained weights:
    - Stay the same when you ask anew
    - Were set by gradient descent
  replies:
  - piece: Worked out again for each new text
    note: They depend on the tokens in front of the model.
  - piece: One token's set adds up to 1
    note: They are shares used to mix the values.
  - piece: Stay the same when you ask anew
    note: Asking a question does not change them.
  - piece: Were set by gradient descent
    note: Training adjusted them to lower the loss.
  reference_answer: Trained weights are fixed once training ends. Attention weights are computed again from each text.
  difficulty: 3
- key: attention-transfer-1
  concept: attention
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: '`blend` mixes readings from nearby sensors the way attention mixes values: by shares that add up to 1. `scores` are positive but do not add up to 1. Fix the line.'
  code: true
  lines:
  - 'def blend(scores, values):'
  - '    total = sum(s * v for s, v in zip(scores, values))'
  - '    return total'
  wrong: 2
  fix: '    return total / sum(scores)'
  decoys:
  - '    return total / len(values)'
  - '    return total / sum(values)'
  replies:
  - piece: '    return total / len(values)'
    note: That divides by the number of sensors, so the shares do not add up to 1.
  - piece: '    return total / sum(values)'
    note: The shares come from the scores, not from the readings.
  reference_answer: Dividing by the total score turns the scores into shares that add up to 1.
  difficulty: 3
---

## One piece at a time {#next-token-prediction}
<!-- locator: Idea 1 -->
<!-- concept: next-token-prediction -->
<!-- level: beginner -->

Finish this sentence: "I take my coffee with milk and..."

You thought of "sugar". You have heard it many times, so it seems likely.

A language model does this, at huge scale. It has read an enormous amount of text and learned what tends to come next. To write, it picks a next piece, adds it, looks at everything again, and picks another.

That sounds too simple to be useful. But to guess the next word well in a physics book, a story and a legal letter, it helps to pick up a good deal about physics, people and law.

<!-- level: intermediate -->

Text is first split into **tokens**: whole words, parts of words or punctuation. Each becomes a list of numbers, called an **embedding**.

The model takes the tokens so far and gives a probability to every token in its vocabulary as the next one. Training needs no hand-made labels, as the text itself supplies the right answer: the token that came next. The loss is high when the true token was given a low probability.

To generate:

1. Compute the probabilities for the next token.
2. Choose one, by taking the likeliest or by sampling.
3. Add it to the text and repeat.

**Temperature** controls the sampling. Low values stick to the likeliest tokens and are predictable; high values are more varied and more error-prone.

A model trained in this way only continues text. Turning it into a helpful assistant takes further training on examples and on human judgements of its answers.

<!-- level: advanced -->

Minimising next-token cross-entropy is maximum likelihood estimation of the distribution of text. **Perplexity**, the exponential of the average loss, can be read as the effective number of options the model is hesitating between.

Loss falls smoothly as a power of model size, data and compute (**scaling laws**), which made investment in larger models predictable. Whether particular abilities appear suddenly with scale or only seem to, because of how they are scored, is debated.

After pre-training, supervised fine-tuning and preference methods such as RLHF shape behaviour. They also bring side effects, for example **sycophancy**: people rate agreement highly, so the model learns to agree.

"It only predicts the next word" describes the training objective. It does not settle what has been learned in meeting it. Studies of model internals find some structured representations, but also brittle shortcuts. Both "it understands" and "it is mere autocomplete" claim more than has been shown.


## What should I look at? {#attention}
<!-- locator: Idea 2 -->
<!-- concept: attention -->
<!-- level: beginner -->

"The trophy did not fit in the suitcase because **it** was too big." What was too big? The trophy.

"The trophy did not fit in the suitcase because **it** was too small." Now it is the suitcase.

To understand "it", you looked back at the other words, and paid more attention to some than to others.

Models do something similar. For each word, they work out how much every other word matters to it, then mix in information from the important ones. This is called attention.

<!-- level: intermediate -->

In **self-attention**, each token produces three lists of numbers:

- a **query**: what am I looking for?
- a **key**: what do I offer?
- a **value**: what I pass on if chosen

Each query is compared with every key. The scores are turned into weights that add up to 1, and the token receives the weighted average of the values.

Say a token gives weight 0.75 to a token with value 8 and 0.25 to one with value 4. It receives $0.75 \times 8 + 0.25 \times 4 = 7$.

A **transformer** stacks many such layers, with several attention "heads" side by side that can follow different relationships. Earlier networks read text one word at a time and tended to forget the beginning. Attention links any two positions directly, and all positions can be computed at the same time, which suits modern hardware.

<!-- level: advanced -->

In matrix form, $\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$. The $\sqrt{d_k}$ keeps the scores from growing with dimension, which would push the softmax into regions where its gradient vanishes.

Attention by itself ignores order: shuffle the input and the outputs shuffle with it. Position must be added, through positional encodings or rotations. A model that generates text also uses a **causal mask**, so that a token cannot look at later ones, which it is being trained to predict.

Every token is compared with every other, so cost grows with the *square* of the length. This is why long contexts are expensive, and why so much work goes into cheaper variants. A long context window is also no guarantee of use: models often attend less well to material in the middle.

Attention weights are tempting as explanations, but they show where information was drawn from, not why the model answered as it did.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Attention Is All You Need](https://arxiv.org/abs/1706.03762), Vaswani and colleagues (2017): the paper that introduced the transformer.
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) by Jay Alammar: the same ideas in pictures.
