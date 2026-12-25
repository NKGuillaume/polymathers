---
slug: looking-it-up
title: Looking it up first
objectives:
- Follow a question through retrieval to a grounded answer
- Choose between matching words, matching meaning and both
concepts:
- retrieval-augmented-generation
- keyword-and-embedding-search
exercises:
- key: retrieval-augmented-generation-recall-1
  concept: retrieval-augmented-generation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does RAG add to the prompt?
  options:
  - text: Passages found for this question
    correct: true
  - text: New weights trained on the documents
    note: The weights stay the same. Only the input changes.
  - text: All the documents of the collection
    note: Selecting a few is the point of the search.
  reference_answer: The model reads them together with the question.
  difficulty: 1
- key: retrieval-augmented-generation-recall-2
  concept: retrieval-augmented-generation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do chunks often overlap?
  options:
  - text: So that a sentence at a border stays whole
    correct: true
  - text: So that the index takes up less space
    note: Overlap makes the index larger.
  - text: So that each search returns every chunk
    note: The search still returns only the best few.
  reference_answer: A sentence cut in half in one chunk is complete in the next.
  difficulty: 1
- key: retrieval-augmented-generation-apply-1
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A text of 1,100 words is split into chunks of 200 words with an overlap of 50. The last chunk ends exactly
    at the end of the text. How many chunks are there?
  answer: 7
  tolerance: 0
  unit: chunks
  reference_answer: A chunk starts every 150 words. After the first, $900 / 150 = 6$ more follow.
  difficulty: 2
- key: keyword-and-embedding-search-recall-1
  concept: keyword-and-embedding-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is embedding search good at?
  options:
  - text: Finding the same idea in other words
    correct: true
  - text: Finding an exact serial number quickly
    note: Similar numbers look alike to it. Keyword search is better here.
  - text: Working without any trained model
    note: The vectors come from a trained model.
  reference_answer: It compares meaning as captured by vectors, not spelling.
  difficulty: 1
- key: keyword-and-embedding-search-recall-2
  concept: keyword-and-embedding-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a reranker see only a few dozen candidates?
  options:
  - text: It is accurate but slow
    correct: true
  - text: It can only compare very short words
    note: It reads whole passages together with the question.
  - text: The other documents have been deleted
    note: They are still there. The first search has left them out.
  reference_answer: The quick search narrows the field, and the careful one sorts what is left.
  difficulty: 1
- key: keyword-and-embedding-search-apply-1
  concept: keyword-and-embedding-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: What is the cosine of the vectors $(1, 2, 2)$ and $(2, 1, 2)$? Round to two decimals.
  answer: 0.89
  tolerance: 0.005
  reference_answer: The dot product is $2 + 2 + 4 = 8$, and both lengths are 3. So $8 / 9 \approx 0.89$.
  difficulty: 2
- key: retrieval-augmented-generation-connect-1
  concept: retrieval-augmented-generation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A RAG system answers wrongly. The right passage is at place 31 of the first search, and the prompt holds
    the first 5. What should be tried first?
  options:
  - text: Reranking the first 50 candidates of the search
    correct: true
  - text: Fine-tuning the model to write better
    note: It writes from what it is given, and the passage was not given.
  - text: Asking the model to be more careful
    note: Care does not help if the page is missing.
  reference_answer: The passage was found, but too far down. Moving it up is exactly what a reranker does.
  difficulty: 3
- key: retrieval-augmented-generation-do-1
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  format: order
  prompt: Put the path from documents to an answer in order.
  items:
  - Split the documents into chunks
  - Store the chunks in an index
  - Search the index with the user's question
  - Put the best chunks into the prompt
  - Write an answer that names its sources
  reference_answer: The first two steps are done in advance. The others happen for each question.
  difficulty: 2
- key: retrieval-augmented-generation-do-2
  concept: retrieval-augmented-generation
  kind: check
  dimension: application
  format: blanks
  prompt: Split a list of words into overlapping chunks. The list is longer than one chunk, and size is larger than
    overlap.
  code: true
  text: |-
    def split(words, size, overlap):
        step = size {{-}} overlap
        starts = range(0, len(words) - overlap, {{step}})
        return [words[i:i + {{size}}] for i in starts]
  decoys:
  - +
  - overlap
  - '1'
  reference_answer: With size 200 and overlap 50, a new chunk starts every 150 words and is 200 words long.
  difficulty: 2
- key: retrieval-augmented-generation-solve-3
  concept: retrieval-augmented-generation
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A RAG system gave a bad answer. Which half needs repair?
  groups:
    The search:
    - The right page was not among the chunks
    - A chunk border cut the rule from its exception
    The writing:
    - The right chunk was in the prompt, but the answer contradicts it
    - The answer adds a detail that is in no chunk
  reference_answer: Look at the prompt first. If the answer cannot be found there, no model could have written it
    with good reason.
  difficulty: 2
- key: keyword-and-embedding-search-do-1
  concept: keyword-and-embedding-search
  kind: check
  dimension: application
  format: sort
  prompt: Which search is more likely to find it?
  groups:
    Keyword search:
    - 'Question: error E4417. Page: list of error codes, with E4417'
    - 'Question: part BX-20. Page: BX-20 spare parts'
    Embedding search:
    - 'Question: my screen stays black. Page: the display shows no picture'
    - 'Question: may I bring my dog? Page: pets are welcome'
  reference_answer: Codes need the same characters. Paraphrases need the same meaning.
  difficulty: 2
- key: keyword-and-embedding-search-do-2
  concept: keyword-and-embedding-search
  kind: check
  dimension: application
  format: blanks
  prompt: Work out the cosine of the vectors (3, 4) and (4, 3).
  text: The dot product is {{24}}. The length of each vector is {{5}}. The two lengths multiplied give {{25}}, so
    the cosine is {{0.96}}.
  decoys:
  - '7'
  - '14'
  - '0.48'
  reference_answer: A cosine near 1 means that the two vectors point in almost the same direction.
  difficulty: 2
- key: keyword-and-embedding-search-solve-3
  concept: keyword-and-embedding-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: careful() is accurate but slow, and may see 20 documents at most. The result should be the best 3 by careful().
    Find the wrong line and fix it.
  code: true
  lines:
  - 'def search(docs, quick, careful):'
  - '    first = sorted(docs, key=quick, reverse=True)[:20]'
  - '    second = sorted(docs, key=careful, reverse=True)'
  - '    return second[:3]'
  wrong: 2
  fix: '    second = sorted(first, key=careful, reverse=True)'
  decoys:
  - '    second = sorted(first, key=quick, reverse=True)'
  - '    second = sorted(first, key=careful)'
  reference_answer: The quick search narrows the field, and the careful one sorts what is left, with the highest
    score first.
  difficulty: 3
---

## An exam with the book open {#retrieval-augmented-generation}
<!-- locator: Idea 1 -->
<!-- concept: retrieval-augmented-generation -->
<!-- level: beginner -->

In a closed-book exam, you write what you remember. Sometimes you remember wrongly. In an open-book exam, you first find the right page, then answer, and note the page number.

You can let a model take the exam with the book open. A search finds a few pages that fit the question. The model gets the question *and* the pages.

It still has to read well. If the search brings the wrong pages, the best reader cannot help.

And when a rule changes, you replace a page. You do not have to teach the model again.

<!-- level: intermediate -->

**Retrieval-augmented generation** (RAG) has two phases.

*Before:* split the documents into **chunks**, and store them in an index.

*For each question:* fetch the best chunks, add them to the prompt, and ask for an answer that rests on them and names its sources.

The size of a chunk is a trade-off. Too small, and a rule is separated from its exception. Too large, and much of the prompt is beside the point. An **overlap** keeps sentences at the borders whole.

A text of 500 words, chunks of 200 and an overlap of 50: a new chunk starts every 150 words, at 0, 150 and 300. That makes three.

<!-- level: advanced -->

RAG lowers the risk of invention but does not remove it. The model may ignore a passage, mix two of them, or fill a gap from memory. So test the two halves separately. Was the right passage fetched? Does the answer follow from the passages? An overall score cannot tell you which half to repair.

In the 2020 paper, the part that encodes the question and the part that writes the answer were trained together. Today the name covers almost any system that searches before it writes.

Do larger context windows make RAG unnecessary? For a small collection, putting in everything may indeed be simpler. For a large or changing one, or where people may see different documents, selection still pays off in cost, focus and access control.


## Same word or same meaning? {#keyword-and-embedding-search}
<!-- locator: Idea 2 -->
<!-- concept: keyword-and-embedding-search -->
<!-- level: beginner -->

You ask two librarians for a book on "sore knees".

The first looks for exactly these words, and misses a fine book called *Joint Pain in Runners*. The second thinks about what you mean, and finds it.

Now you ask for form 27-B. The first librarian finds it at once. The second brings you form 27-A, as it is "very similar".

Neither is better. Ask both. Then have a slow, careful reader look through the twenty books they bring, and put the best three on top.

<!-- level: intermediate -->

**Keyword search** scores shared words. Rare words count for more, since "the" is in every text. BM25 is the classic formula.

**Embedding search** turns each text into a vector and compares directions, often by the **cosine**: the dot product divided by both lengths. For $(3, 4)$ and $(4, 3)$ it is $24 / 25 = 0.96$.

- Keyword search is strong on names, codes and rare terms, and weak on synonyms.
- Embedding search is strong on paraphrases, and weak on exact codes.

**Hybrid** search joins both lists. A **reranker** then reads the question together with each candidate. That is slower and more accurate, so it only sees the first few dozen.

<!-- level: advanced -->

The two stages have different duties. The first must not miss anything, so measure its **recall**: how often is the right passage among the first 50? The reranker cares about the top, so measure how often the right passage is in the first three. No reranker can bring back what the first stage lost.

Large collections use *approximate* nearest-neighbour search. It skips most vectors and may miss a true neighbour now and then in return for speed.

Embeddings depend on the model that made them. If you change that model, all documents must be embedded again, as vectors from two models cannot be compared. And "similar" is not "answers the question": a question is often most similar to another question.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapter 6, first part, on RAG and retrieval.
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401), Lewis and colleagues (2020): the paper that gave the method its name.
