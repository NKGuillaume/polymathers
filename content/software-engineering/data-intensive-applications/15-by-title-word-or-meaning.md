---
slug: by-title-word-or-meaning
title: By title, word or meaning
objectives:
- Trace a search through an inverted index
- Compute the similarity of small vectors by hand
- Match a search need to a retrieval method and name its risk
concepts:
- full-text-search-index
- vector-similarity-search
- approximate-neighbour-indexes
exercises:
- key: full-text-search-index-do-1
  concept: full-text-search-index
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A book has a word index at the back. A new page 601 is added. It says: "Strike in the harbour". What do
    you write in the index, so that a search for any of these words finds the page?'
  options:
  - text: A new entry "page 601", with all its words behind it
    note: This leads from the page to its words. Somebody who looks up "harbour" finds nothing new.
  - text: The number 601 behind "strike", its first word
    note: Then a search for "harbour" misses the page.
  - text: The number 601 behind each of its words
    correct: true
  reference_answer: The index leads from a word to its pages. So a new page touches many entries, one for each word
    on it.
  difficulty: 1
- key: full-text-search-index-do-2
  concept: full-text-search-index
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Three company filings, with the words that matter:

    1 (Alder): revenue rose after the new plant opened
    2 (Birch): supply delays cut revenue
    3 (Cedar): late deliveries from suppliers hurt sales

    The search index lists for each word the filings that contain it. It compares words exactly.
  text: |-
    The entry for `revenue` lists the filings {{1 and 2}}.
    A search for `delays` AND `revenue` keeps only what is in both lists: filing {{2}}.
    A search for `delivery` finds {{nothing}}.
    If the index cuts endings, so that deliveries and delivery become one word, it finds filing {{3}}.
  decoys:
  - 2 and 3
  - '1'
  - everything
  replies:
  - piece: 2 and 3
    gap: 1
    note: Filing 3 speaks of sales, not of revenue. The index does not know that these are close.
  - piece: '1'
    gap: 2
    note: Filing 1 has revenue but no delays.
  - piece: everything
    gap: 3
    note: A word without an entry leads to no list at all.
  reference_answer: Cutting endings is called stemming. It is done with the filings and with the search words, so
    that both sides match.
  difficulty: 2
- key: full-text-search-index-do-3
  concept: full-text-search-index
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Build a search index: for each word, the set of documents that contain it. Upper and lower case should not matter.

    Example: `build({1: 'Revenue rose', 2: 'revenue fell'})` returns `{'revenue': {1, 2}, 'rose': {1}, 'fell': {2}}`.

    Three pieces in the bank are mistakes.
  text: |-
    def build(docs):
        index = {}
        for number, text in docs.items():
            for word in {{text.lower().split()}}:
                index.setdefault(word, set()).add({{number}})
        return index
  decoys:
  - text.split()
  - '[text.lower()]'
  - word
  code: true
  replies:
  - piece: text.split()
    gap: 1
    note: 'Then `Revenue` and `revenue` are two words. `build({1: ''Revenue rose'', 2: ''revenue fell''})` returns
      `{''Revenue'': {1}, ''rose'': {1}, ''revenue'': {2}, ''fell'': {2}}`.'
  - piece: '[text.lower()]'
    gap: 1
    note: 'This takes the whole text as one word. `build({1: ''Revenue rose'', 2: ''revenue fell''})` returns `{''revenue
      rose'': {1}, ''revenue fell'': {2}}`.'
  - piece: word
    gap: 2
    note: 'Each word then points to itself, not to a document. `build({1: ''Revenue rose'', 2: ''revenue fell''})`
      returns `{''revenue'': {''revenue''}, ''rose'': {''rose''}, ''fell'': {''fell''}}`.'
  reference_answer: The input goes from document to words, and the output from word to documents. That is why it is
    called an inverted index.
  difficulty: 3
- key: full-text-search-index-do-4
  concept: full-text-search-index
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Somebody searches for "late shipments". The full-text index finds nothing, although one filing says: "Deliveries
    arrived weeks after the agreed date." Why?'
  options:
  - text: The index is out of date and has to be built again
    note: A fresh index would contain the same words. None of them is "late" or "shipments".
  - text: The filing has no word in common with the search
    correct: true
  - text: The search has two words, and an index can look up only one
    note: It looks up both and compares the two lists. Here both lists lack this filing.
  reference_answer: A full-text index compares words, not what they mean. A list of synonyms helps in known cases.
    The next idea looks for another way.
  difficulty: 2
- key: vector-similarity-search-do-1
  concept: vector-similarity-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Texts get places on a map, and texts that are alike lie close together. Here are three titles. A: "Bread
    for beginners: baking at home". B: "Bread and blood: a murder in Paris". C: "Cakes without sugar". Which two lie
    closest?'
  options:
  - text: A and B, since both have "bread" in the title
    note: They share a word. But one teaches baking, and the other is a crime story.
  - text: B and C, since they follow each other in the list
    note: The order of the list says nothing about what the texts are about.
  - text: A and C, since both are about baking
    correct: true
  reference_answer: A and C share no word, but they are alike in meaning. The map is made of meaning, not of words.
  difficulty: 1
- key: vector-similarity-search-do-2
  concept: vector-similarity-search
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A model gives each text two numbers. In this toy example the first stands for "trouble with deliveries" and the second for "money".

    Search "supply delays": (12, 5), length 13
    Filing 1, revenue rose: (0, 5), length 5
    Filing 2, supply delays cut revenue: (3, 4), length 5
    Filing 3, late deliveries hurt sales: (4, 3), length 5

    Similarity = (first × first + second × second) ÷ (length × length).
  text: |-
    Filing 3: 12 × 4 + 5 × 3 = {{63}}, and 63 ÷ 65 is about 0.97.
    Filing 2: 12 × 3 + 5 × 4 = {{56}}, and 56 ÷ 65 is about 0.86.
    Filing 1: 12 × 0 + 5 × 5 = {{25}}, and 25 ÷ 65 is about {{0.38}}.
    The best match is filing {{3}}, though it shares no word with the search.
  decoys:
  - '48'
  - '60'
  - '1'
  replies:
  - piece: '48'
    gap: 1
    note: The second part, 5 × 3, is missing.
  - piece: '60'
    gap: 3
    note: 12 × 0 is 0, not 60.
  - piece: '1'
    gap: 5
    note: Compare the three results. Which one is closest to 1?
  reference_answer: This measure is the cosine of the angle between two arrows. 1 means the same direction, and 0
    means a right angle. Real models use hundreds of numbers, and no single one has such a clear meaning.
  difficulty: 3
- key: vector-similarity-search-do-3
  concept: vector-similarity-search
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the cosine similarity of two vectors, rounded to 3 digits. `math.hypot` returns the length of a vector.

    Example: `cosine([12, 5], [4, 3])` returns `0.969`.

    Three pieces in the bank are mistakes.
  text: |-
    import math
    def cosine(a, b):
        dot = sum({{x * y}} for x, y in zip(a, b))
        return round(dot / ({{math.hypot(*a)}} * math.hypot(*b)), 3)
  decoys:
  - x + y
  - sum(a)
  - len(a)
  code: true
  replies:
  - piece: x + y
    gap: 1
    note: The numbers of each pair have to be multiplied. `cosine([12, 5], [4, 3])` returns `0.369`.
  - piece: sum(a)
    gap: 2
    note: The sum of the numbers is not the length of the arrow. For 12 and 5 the length is 13. `cosine([12, 5], [4,
      3])` returns `0.741`.
  - piece: len(a)
    gap: 2
    note: This is how many numbers there are, not how long the arrow is. `cosine([12, 5], [4, 3])` returns `6.3`.
  reference_answer: Dividing by both lengths leaves only the direction. So (4, 3) and (8, 6) get the same similarity
    to every search.
  difficulty: 4
- key: vector-similarity-search-do-4
  concept: vector-similarity-search
  kind: check
  dimension: comprehension
  format: choice
  prompt: A user types the ticker BIR into a search by meaning. There are 5,000 companies. The first results are a
    company with a similar name and one from the same sector. Birch comes seventh. What is the lesson?
  options:
  - text: The model is broken and has to be trained again
    note: 'It does what it is made for: it finds things that are alike. The user wanted one exact thing.'
  - text: An exact code belongs in an ordinary index
    correct: true
  - text: The list of results should show fewer entries
    note: Then Birch would disappear altogether.
  reference_answer: A ticker has one right answer. Many products check for an exact match first, then search by words
    and by meaning, and combine the results.
  difficulty: 3
- key: approximate-neighbour-indexes-do-1
  concept: approximate-neighbour-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library has 20,000 books on 200 shelves, 100 on each. Books that are alike stand on the same shelf. You
    look for the book most like yours, and compare it with all books on the 3 closest shelves. What do you get?
  options:
  - text: 300 comparisons, and the best match for certain
    note: The best match may stand on one of the 197 shelves that you did not visit.
  - text: 300 comparisons, and very likely the best match
    correct: true
  - text: 20,000 comparisons, and the best match for certain
    note: That is what you get if you visit all 200 shelves. You looked at 3.
  reference_answer: You do 300 comparisons in place of 20,000. In return, you give up the last bit of certainty. That
    is why the search is called approximate.
  difficulty: 1
- key: approximate-neighbour-indexes-do-2
  concept: approximate-neighbour-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Nine points are split into three groups. Each group has a centre: A at (2, 2), B at (8, 3), C at (4, 8). The search point is (4, 3). Distances are squared: (4, 3) to (2, 2) is 2 × 2 + 1 × 1 = 5.

    Group A: (1, 1), (2, 3), (3, 2)
    Group B: (5, 3), (9, 2), (10, 4)
    Group C: (3, 8), (4, 9), (5, 7)
  text: |-
    The distances to the centres are 5 for A, {{16}} for B and 25 for C.
    So the search opens group {{A}} first. The best point there is (3, 2), with the distance {{2}}.
    Now it opens group B too. There it finds (5, 3), with the distance {{1}}.
    With one group, the search would have missed the {{nearest}} point.
  decoys:
  - '4'
  - C
  - farthest
  replies:
  - piece: '4'
    gap: 1
    note: The points are 8 - 4 = 4 apart. This still has to be squared.
  - piece: C
    gap: 2
    note: C is the farthest of the three centres.
  - piece: farthest
    gap: 5
    note: Which of the nine points should a search return?
  reference_answer: The search point lies near the border between A and B. The centre of A is closer, but the best
    point belongs to B.
  difficulty: 3
- key: approximate-neighbour-indexes-do-3
  concept: approximate-neighbour-indexes
  kind: check
  dimension: application
  format: order
  prompt: An index has split a million vectors into 1,000 groups, each with a centre. Put the steps of one search
    in order. Two pieces are mistakes. Leave them out.
  items:
  - Turn the search text into a vector
  - Compare the vector with the 1,000 centres
  - Pick the 10 groups with the closest centres
  - Compare the vector with all vectors in these groups
  - Return the 5 closest of them
  decoys:
  - Compare the vector with all million vectors
  - Split the million vectors into groups
  replies:
  - piece: Compare the vector with all million vectors
    note: That would be the exact search. The groups are there to avoid it.
  - piece: Split the million vectors into groups
    note: This is done once, when the index is built. A search must not repeat it.
  - piece: Compare the vector with all vectors in these groups
    before: Pick the 10 groups with the closest centres
    note: Which groups? They have to be chosen first.
  - piece: Compare the vector with the 1,000 centres
    before: Turn the search text into a vector
    note: A text has no distance to a centre. Only a vector has.
  reference_answer: 1,000 centres and about 10 × 1,000 vectors make 11,000 comparisons in place of a million.
  difficulty: 3
- key: approximate-neighbour-indexes-do-4
  concept: approximate-neighbour-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A small company wants to search 5,000 documents by meaning, a few times per minute. A colleague says that
    this needs a special index. What do you say?
  options:
  - text: Yes, without an index a search by meaning is impossible
    note: 'It is possible: compare the search with every vector and sort. The result is even exact.'
  - text: Yes, an index makes the results more exact
    note: It is the other way round. These indexes give up some exactness for speed.
  - text: 'Not yet: comparing with all 5,000 vectors is exact and simple'
    correct: true
  reference_answer: 5,000 comparisons are little work for a computer. Measure first. The index becomes worth its trouble
    when the full comparison is too slow.
  difficulty: 3
- key: full-text-search-index-recall-1
  concept: full-text-search-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an inverted index store?
  options:
  - text: For each document, the words in it, in the order of the text
    note: That is the document itself. To find a word you would have to go through all of them.
  - text: For each user, the words they have searched for
    note: That would be a search history.
  - text: For each word, the documents that contain it
    correct: true
  reference_answer: The direction is turned around. So a search for a word is one lookup.
  difficulty: 1
- key: full-text-search-index-recall-2
  concept: full-text-search-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Before words go into a full-text index, they are usually prepared. What for?
  options:
  - text: So that different forms of a word lead to the same entry
    correct: true
  - text: So that nobody can read the documents from the index
    note: The index is not encrypted. Its words can be read.
  - text: So that words with a similar meaning share an entry
    note: Lower case and stemming change the form only. `sales` and `revenue` stay two entries.
  reference_answer: '"Delays", "delay" and "DELAY" can become one entry. The search words must be prepared in the
    same way.'
  difficulty: 1
- key: full-text-search-index-solve-1
  concept: full-text-search-index
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    A recipe app has a search index. Each word leads to a sorted list of recipe numbers.

    onion: 1, 3, 4, 7
    rice: 2, 3, 7, 9
    egg: 4, 7

    Type the numbers.
  typed: true
  accept:
  - - seven
    - Seven
    - SEVEN
    - recipe 7
    - Recipe 7
    - RECIPE 7
  - - one
    - One
    - ONE
    - a
    - A
  - - five
    - Five
    - FIVE
  text: |-
    A search for onion AND rice finds two recipes, 3 and {{7}}.
    A search for all three words finds {{1}} recipe.
    A search for egg OR rice finds {{5}} different recipes.
  decoys:
  - '9'
  - '2'
  - '6'
  replies:
  - piece: '9'
    gap: 1
    note: Recipe 9 has rice, but no onion.
  - piece: '2'
    gap: 2
    note: Which numbers are in all three lists?
  - piece: '6'
    gap: 3
    note: Recipe 7 is in both lists. It counts once.
  reference_answer: Onion and rice share 3 and 7. Only 7 also has egg. Egg or rice gives 2, 3, 4, 7 and 9. Because
    the lists are sorted, one pass over them is enough.
  difficulty: 2
- key: full-text-search-index-solve-2
  concept: full-text-search-index
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A table of articles has an ordinary B-tree index on the column `title`. A search for titles that contain
    the word "harbour" anywhere is slow. Why does this index not help?
  options:
  - text: A B-tree can hold only numbers, not text
    note: It holds text well. A search for titles that begin with "Harbour" could use it.
  - text: The titles are too long for an index
    note: Titles are short. The trouble is where the word stands in them.
  - text: It is sorted by the beginning of the title
    correct: true
  reference_answer: '"The old harbour" stands under T. A full-text index has an entry for each word, wherever it stands
    in the title.'
  difficulty: 2
- key: full-text-search-index-solve-3
  concept: full-text-search-index
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A search over 1,000 filings has the two words "revenue strike". The word `revenue` stands in 800 filings,
    and `strike` in 5. Filing A contains only `revenue`, and filing B only `strike`. Both are about equally long and
    use the word once. Which one should come first?
  options:
  - text: A, because more filings agree on this word
    note: A word that nearly every filing has says little about any of them.
  - text: B, because the rare word tells the filings apart better
    correct: true
  - text: Neither, because both contain exactly one of the words
    note: Counting words alone would give a tie. But the two words do not say equally much.
  reference_answer: Common ranking formulas such as BM25 give rare words more weight. They also look at how often
    a word comes in a document and how long the document is.
  difficulty: 3
- key: full-text-search-index-solve-4
  concept: full-text-search-index
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes the search in its shop. One line will lead to missing results. Find it and fix it.
  lines:
  - Each product text is split into words.
  - The words are put into lower case and shortened to their stem.
  - A customer's search words are looked up exactly as typed.
  - The lists of all search words are compared, and the hits are ranked.
  wrong: 2
  fix: A customer's search words are prepared in the same way as the texts.
  decoys:
  - A customer's search words are put in capital letters first.
  - A customer's search words are compared with every product text.
  replies:
  - piece: A customer's search words are put in capital letters first.
    note: The index holds lower case. No word would match any more.
  - piece: A customer's search words are compared with every product text.
    note: This finds more, but it reads all texts for each search. The index would be useless.
  reference_answer: The index has "lamp". A customer types "Lamps". Without the same preparation, there is no entry
    for it.
  difficulty: 3
- key: vector-similarity-search-recall-1
  concept: vector-similarity-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is an embedding?
  options:
  - text: A list of numbers from a model, in which similar things get similar numbers
    correct: true
  - text: A list of the most important words of a text, sorted by how often they come
    note: That comes from counting words. An embedding contains no words.
  - text: A shortened copy of a text, from which the original can be restored
    note: It is made for comparing. It cannot be unpacked like a compressed file.
  reference_answer: It is also called a vector. Close vectors should mean similar content, as far as the model has
    learnt it.
  difficulty: 1
- key: vector-similarity-search-recall-2
  concept: vector-similarity-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two vectors have a cosine similarity of 1. What does that say?
  options:
  - text: They contain exactly the same numbers
    note: (1, 2) and (2, 4) also have the similarity 1. They differ in length.
  - text: They have nothing in common
    note: That would be a similarity near 0.
  - text: They point in the same direction
    correct: true
  reference_answer: The cosine looks at the angle only. It ignores the length.
  difficulty: 1
- key: vector-similarity-search-solve-1
  concept: vector-similarity-search
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    A music app describes songs with two numbers: how fast and how loud. Song A is (3, 4), song B is (4, 3), and song C is (5, 0). Each of them has the length 5.

    Cosine similarity = (first × first + second × second) ÷ (length × length).

    Type the numbers, with a point for decimals.
  typed: true
  accept:
  - - 0,96
    - '.96'
    - 96%
  - - 0,6
    - '.6'
    - '0.60'
    - 60%
  - - 0,8
    - '.8'
    - '0.80'
    - 80%
  - - song b
    - Song b
    - SONG B
  text: |-
    A and B: 12 + 12 = 24, and 24 ÷ 25 = {{0.96}}.
    A and C: 15 + 0 = 15, and 15 ÷ 25 = {{0.6}}.
    B and C: 20 + 0 = 20, and 20 ÷ 25 = {{0.8}}.
    For a listener who likes A, the app suggests song {{B}}.
  decoys:
  - '4.8'
  - '3'
  - C
  replies:
  - piece: '4.8'
    gap: 1
    note: 'Divide by both lengths: 5 × 5.'
  - piece: '3'
    gap: 2
    note: 'Divide by both lengths: 5 × 5.'
  - piece: C
    gap: 4
    note: Compare the first two results.
  reference_answer: 0.96 is closer to 1 than 0.6. The direction of B is nearly the direction of A.
  difficulty: 2
- key: vector-similarity-search-solve-2
  concept: vector-similarity-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A help centre stores embeddings of 20,000 articles, made with model 1. For new articles and for search words,
    it now uses model 2. Both give 768 numbers. Searches hardly find any old article. Why?
  options:
  - text: The numbers of the two models cannot be compared
    correct: true
  - text: 20,000 articles are too many for one model
    note: The number of articles does not matter here. New articles are found.
  - text: 768 numbers are not enough for old texts
    note: They were enough before the change. What has changed since then?
  reference_answer: Each model has its own way to place texts. Direction 1 in one means nothing in the other. All
    articles need new embeddings, and the switch comes when they are complete. Embeddings are derived data, so this
    is possible as long as the texts are kept.
  difficulty: 3
- key: vector-similarity-search-solve-3
  concept: vector-similarity-search
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A database holds company filings. Which method fits each search best?
  groups:
    Ordinary index:
    - The filing with the number F-2026-0117
    - All filings of the ticker CED
    Full-text search:
    - Filings that contain the phrase "going concern"
    - Filings that mention the name Harbourline
    Search by meaning:
    - Filings with risks like the ones in this paragraph
    - Texts about staff shortages, whatever words they use
  replies:
  - piece: The filing with the number F-2026-0117
    note: There is one right answer, and it is known exactly.
  - piece: All filings of the ticker CED
    note: A ticker is an exact value, not a word in a text.
  - piece: Filings that contain the phrase "going concern"
    note: The user wants these very words, next to each other.
  - piece: Filings that mention the name Harbourline
    note: The name has to be there. Something similar is no use.
  - piece: Filings with risks like the ones in this paragraph
    note: Others will describe such risks in their own words.
  - piece: Texts about staff shortages, whatever words they use
    note: Think of "we could not fill open positions".
  reference_answer: 'Ask what the user knows: the exact value, the words, or only the idea.'
  difficulty: 3
- key: vector-similarity-search-solve-4
  concept: vector-similarity-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer explains the new search by meaning. One line is wrong. Find it and fix it.
  lines:
  - A model turns each filing into a list of numbers.
  - The search text goes through the same model.
  - The filings with the closest vectors come first.
  - If no filing fits, the list of results is empty.
  wrong: 3
  fix: If no filing fits, the closest ones still come back.
  decoys:
  - If no filing fits, the search returns an error.
  - If no filing fits, the filings come in a random order.
  replies:
  - piece: If no filing fits, the search returns an error.
    note: The search does not know that nothing fits. It only computes distances.
  - piece: If no filing fits, the filings come in a random order.
    note: They are still sorted by distance. The nearest is just not near.
  reference_answer: Something is always the nearest, even if it is far away. A limit for the similarity helps, but
    it has to be tested for each model.
  difficulty: 3
- key: approximate-neighbour-indexes-recall-1
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is given up in an "approximate" nearest neighbour search?
  options:
  - text: The certainty that the closest vectors are found
    correct: true
  - text: The exact distances, which are now guessed
    note: For each vector that it looks at, many indexes compute the real distance. The question is which vectors
      it looks at.
  - text: The order of the results by distance
    note: The results that were found are sorted. Some may be missing.
  reference_answer: The search looks at a small part of the data that is likely to hold the best matches.
  difficulty: 1
- key: approximate-neighbour-indexes-recall-2
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "recall" measure for such an index?
  options:
  - text: How many searches it can handle each second
    note: That is throughput. It usually falls when recall rises.
  - text: The share of the true nearest results that it returns
    correct: true
  - text: How much of the index stays in memory
    note: This affects the speed, not which results are found.
  reference_answer: If the exact search gives ten results and the index returns nine of them, the recall is 0.9.
  difficulty: 1
- key: approximate-neighbour-indexes-solve-1
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: To test an index, a team runs one search twice. The exact search gives the photos 3, 8, 12, 15, 20, 31,
    44, 52, 67 and 90. The index gives 3, 8, 12, 15, 20, 31, 44, 60, 71 and 90. What is the recall of the index for
    this search, in percent?
  answer: 80
  tolerance: 0
  unit: '%'
  reference_answer: 8 of the 10 true results are there. Photos 52 and 67 are missing, and 60 and 71 took their places.
    A real test averages over many searches.
  difficulty: 2
- key: approximate-neighbour-indexes-solve-2
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A photo app has 2 million vectors in 1,000 groups of equal size. A search compares its vector with all 1,000
    centres and then with all vectors in the 5 closest groups. Type the numbers.
  typed: true
  accept:
  - - '2000'
    - 2 000
    - '2.000'
    - two thousand
    - Two thousand
    - TWO THOUSAND
  - - '10000'
    - 10 000
    - '10.000'
    - ten thousand
    - Ten thousand
    - TEN THOUSAND
  - - '11000'
    - 11 000
    - '11.000'
    - eleven thousand
    - Eleven thousand
    - ELEVEN THOUSAND
  text: |-
    Each group holds {{2,000}} vectors.
    In the 5 groups, the search makes {{10,000}} comparisons.
    With the centres, that is {{11,000}} in total, where the exact search needs 2,000,000.
  decoys:
  - '200'
  - 5,000
  - 10,005
  replies:
  - piece: '200'
    gap: 1
    note: 2,000,000 ÷ 1,000 has three zeros.
  - piece: 5,000
    gap: 2
    note: How many vectors does each of the 5 groups hold?
  - piece: 10,005
    gap: 3
    note: All 1,000 centres are compared, not only the 5 that are chosen.
  reference_answer: 11,000 of 2,000,000 is about half a percent of the work. Opening 10 groups would raise it to 21,000
    and make a miss less likely.
  difficulty: 3
- key: approximate-neighbour-indexes-solve-3
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A shop searches for similar products and shows only those in stock. The index returns the 10 closest products,
    and then the program removes what is sold out. Often only 2 are left, although hundreds of similar ones are in
    stock. What is the cause?
  options:
  - text: The model does not know the word "stock"
    note: It does not have to. The stock is a plain column, not a question of meaning.
  - text: The filter runs after the index has already picked 10
    correct: true
  - text: The recall is too low, so the index returns the wrong products
    note: Even with the exact 10 closest, the sold-out ones would be removed and 2 might be left.
  reference_answer: Fetch more candidates, or let the search go on until 10 fit, or filter first. If only few products
    match the filter, an ordinary index on it plus an exact comparison can be the best way.
  difficulty: 4
- key: approximate-neighbour-indexes-solve-4
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A search opens 3 of 1,000 groups. It takes 4 ms, and 50 ms would be fine. But a test shows a recall of 0.7,
    and users miss results. What is the first thing to try?
  options:
  - text: Return fewer results, so that fewer can be wrong
    note: The missing results do not come back that way.
  - text: Split the vectors into 10,000 groups and still open 3
    note: Then the search sees an even smaller part of the data. The recall will probably fall.
  - text: Open more groups per search and measure again
    correct: true
  reference_answer: There is time to spare, and more groups mean fewer misses. Raise the number step by step until
    recall and time both fit. This setting is often called the number of probes.
  difficulty: 3
- key: full-text-search-index-connect-2
  concept: full-text-search-index
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A filing is withdrawn and deleted from the table of filings. The full-text index and the vector index are
    separate systems. Users still find the filing. What went wrong, and what is the way out if nobody knows what else
    is missing?
  options:
  - text: The indexes have become the system of record, so the table must be restored from them
    note: The deletion was wanted. An index is a copy and must follow the table.
  - text: The deletion never reached the derived indexes. Build them again from the table
    correct: true
  - text: Search indexes can never delete anything, so the filing has to be hidden on the page
    note: They can delete. Somebody has to tell them to.
  reference_answer: Both indexes are derived data. Every change of the table has to reach them, and a rebuild must
    stay possible. A later lesson shows how to send each change along.
  difficulty: 4
- key: vector-similarity-search-connect-1
  concept: vector-similarity-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Users of a filing search type tickers, exact phrases and vague ideas into one box. Which design can you
    defend best?
  options:
  - text: Search by meaning only, because it covers the other two
    note: It has no notion of an exact match. The ticker BIR may bring up a company with a similar name.
  - text: Full-text only, because it is exact and well known
    note: A vague idea in other words finds nothing.
  - text: Check for an exact value, run both searches, and merge the rankings
    correct: true
  reference_answer: 'This is often called hybrid search. The scores of the two methods cannot be compared directly,
    so many systems merge by rank: what stands high in both lists comes first.'
  difficulty: 4
- key: full-text-search-index-distinguish-1
  concept: full-text-search-index
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A search prepares words before indexing them. Its stemmer only cuts endings. Which step lets each search find
    the text `Delays`?
  text: |-
    Lower case and no other step: the search {{delays}} finds it.
    Lower case and stemming: the search {{delay}} now finds it too.
    To find it with {{lateness}}, a synonym list is needed.
  decoys:
  - delayed ship
  replies:
  - piece: delayed ship
    gap: 2
    note: The text has no word for a ship, so this search asks for more than the text holds.
  reference_answer: Lower case removes differences of capitals, stemming differences of endings. A different word with
    the same meaning needs a synonym list.
  difficulty: 3
- key: full-text-search-index-transfer-1
  concept: full-text-search-index
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A lyrics site stores, for each word and song, the positions of the word. `phrase` must say whether `second`
    stands directly after `first` in a song. One line is wrong. Find it and fix it.
  code: true
  lines:
  - 'def phrase(index, first, second, song):'
  - '    a = index[first].get(song, [])'
  - '    b = index[second].get(song, [])'
  - '    return any(p in b for p in a)'
  wrong: 3
  fix: '    return any(p + 1 in b for p in a)'
  decoys:
  - '    return any(p - 1 in b for p in a)'
  - '    return bool(a) and bool(b)'
  replies:
  - piece: '    return any(p - 1 in b for p in a)'
    note: This finds `second` just before `first`, the phrase the wrong way round.
  - piece: '    return bool(a) and bool(b)'
    note: This only asks whether both words occur somewhere in the song.
  reference_answer: 'For a phrase, both words being in the song is not enough: some position of the second word must be
    one more than a position of the first.'
  difficulty: 3
- key: vector-similarity-search-distinguish-1
  concept: vector-similarity-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: The vectors a = (3, 4) and b = (6, 8) have a cosine similarity of 1. What is the straight-line distance between
    them?
  answer: 5
  tolerance: 0
  reference_answer: The differences are 3 and 4, so the distance is the root of 9 + 16, which is 5. Cosine looks only
    at direction, distance also at length.
  difficulty: 3
- key: vector-similarity-search-transfer-1
  concept: vector-similarity-search
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A film app averages the vectors of films you liked and suggests the other film that points most nearly the same
    way. `cosine` returns the cosine similarity. Fill the gaps.
  code: true
  text: |-
    def recommend(liked, others):
        taste = [sum(part) / len(liked) for part in {{zip(*liked)}}]
        return {{max}}(others, key=lambda name: cosine(taste, others[name]))
  decoys:
  - liked
  - min
  replies:
  - piece: liked
    gap: 1
    note: This averages within each film, so the taste gets one number per film.
  - piece: min
    gap: 2
    note: This suggests the film that is least like the ones you liked.
  reference_answer: '`zip(*liked)` gathers the numbers of each dimension, which are averaged. The highest cosine means
    the closest direction, so take the maximum.'
  difficulty: 3
- key: approximate-neighbour-indexes-distinguish-1
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An index has split vectors into 1,000 groups. Which searches are certain to return the true nearest vectors
    among those they are asked about?
  groups:
    Certain:
    - Compare the query with every single vector
    - Open all 1,000 groups and compare everything
    - Filter to 300 rows, then compare all 300
    Can miss:
    - Open the 10 groups with the closest centres
    - Open only the group with the closest centre
    - Follow graph links to ever closer neighbours
  replies:
  - piece: Compare the query with every single vector
    note: Nothing is skipped.
  - piece: Open all 1,000 groups and compare everything
    note: All vectors are compared after all.
  - piece: Filter to 300 rows, then compare all 300
    note: Every vector that passes the filter is compared.
  - piece: Open the 10 groups with the closest centres
    note: A close vector may sit in an 11th group.
  - piece: Open only the group with the closest centre
    note: A vector near a border may sit next door.
  - piece: Follow graph links to ever closer neighbours
    note: The walk can stop before it reaches the best one.
  reference_answer: Only a search that compares with every vector in question is certain. Skipping vectors on the basis
    of centres or links can miss one.
  difficulty: 3
- key: approximate-neighbour-indexes-transfer-1
  concept: approximate-neighbour-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A search compares the query with 4,000 centres, then with all 500 vectors of each group it opens. One comparison
    takes 2 microseconds, and the search may take 20 ms. How many groups can it open at most?
  answer: 12
  tolerance: 0
  unit: groups
  reference_answer: 20 ms allow 10,000 comparisons. After 4,000 for the centres, 6,000 remain, which is 12 groups of 500.
  difficulty: 3
---

## The index at the back of the book {#full-text-search-index}
<!-- locator: Idea 1 -->
<!-- concept: full-text-search-index -->
<!-- level: beginner -->

A thick book has 600 pages. You want every page about a strike. You do not read the book. You turn to the index at the back:

strike: 41, 212, 390

Somebody has done the work before you. They went through all pages once and wrote down for each word where it stands.

Search by word on a computer works the same way:

- The pages are **documents**, for example company filings.
- The index at the back is the **inverted index**.
- A search for two words compares two lists and keeps the pages that are in both.

The index is made of words. If you look for "strike" and the page says "the workers stopped work", the index does not help.

<!-- level: intermediate -->

The index at the back leads from word to pages. Take three filings:

- 1: Revenue rose after the new plant opened
- 2: Supply delays cut revenue
- 3: Late deliveries from suppliers hurt sales

**Building.** Each text is split into words. They are put into lower case, and often cut to a stem, so that "delays" and "delay" are one entry. The result is an **inverted index**: revenue → 1, 2. supply → 2. delay → 2. And so on.

**Searching.** "Supply delays" is prepared in the same way. The lists for `supply` and `delay` are both just 2, so the answer is filing 2.

**Phrases.** For "supply delays" as a phrase, the index also stores positions. In filing 2, the words stand at the places 1 and 2, side by side.

**Ranking.** Many filings may match. Those with rare search words, or with several hits in a short text, come first.

An ordinary index on the text would be sorted by how each text begins. It cannot find a word in the middle.

<!-- level: advanced -->

Ranking is often done with **BM25**. A word counts more if few documents have it. More hits in one document help, but each further hit helps less. Long documents are marked down a little. SQLite's FTS5 has it built in. PostgreSQL's built-in `ts_rank` works differently: it does not look at how rare a word is in the whole collection.

Preparing the words is a choice with two sides. The Porter stemmer for English makes "delivery" and "deliveries" one entry, which is wanted. Other pairs fall together that should not. For names and codes, stemming does harm. And it must be made for the language of the text: German joins words, and Chinese puts no spaces between them.

New documents are a cost. One filing with 3,000 different words changes 3,000 lists. Lucene, the library behind several search engines, therefore writes small finished index files and merges them later. This is the idea of sorted segment files again. That is one reason why a new document may show up in the search with a short delay.


## Alike, in other words {#vector-similarity-search}
<!-- locator: Idea 2 -->
<!-- concept: vector-similarity-search -->
<!-- level: beginner -->

A reader asks the librarian for "something like this book". It is about a storm at sea. The librarian brings a novel about sailors in the ice. The titles share no word. But the stories are alike.

How could a computer do that? Imagine a large map. Every book gets a place on it. Sea stories lie in one corner, cookbooks in another. Books that are alike lie close together.

Then "something like this" is easy: take the place of the book and look at what lies around it.

- The place on the map is a list of numbers, a **vector**.
- A trained model decides where each text goes.
- The search text gets a place on the same map too.

A real map has two directions. These maps have hundreds.

<!-- level: intermediate -->

On the librarian's map, alike means close. Here is a map with only two directions, and we choose what they mean: trouble with deliveries, and money.

- Search "supply delays": (12, 5), length 13
- Filing 1, "Revenue rose ...": (0, 5), length 5
- Filing 2, "Supply delays cut revenue": (3, 4), length 5
- Filing 3, "Late deliveries ... hurt sales": (4, 3), length 5

Such a list of numbers is an **embedding**. A common measure is the **cosine similarity**: multiply pair by pair, add up, and divide by both lengths.

- Filing 3: (48 + 15) ÷ 65 = 0.97
- Filing 2: (36 + 20) ÷ 65 = 0.86
- Filing 1: (0 + 25) ÷ 65 = 0.38

Filing 3 comes first, and it shares no word with the search. Full-text search would have found only filing 2.

In a real model there are hundreds of numbers, learnt from large amounts of text. Nobody chose what each one means.

<!-- level: advanced -->

**Which measure?** The cosine ignores the length of a vector. The dot product rewards long ones. The straight-line distance looks at both. If all vectors have the length 1, all three give the same order. Use the measure that the model was made for.

**What it cannot do:**

- It always returns something. "No match" does not exist, only "far away".
- It is weak with codes, numbers and names. "Loss of 5 million" and "loss of 50 million" can lie very close.
- "Sales rose" and "sales did not rise" may be near each other, since both are about the same subject.
- A long filing in one vector becomes a blur. So texts are cut into pieces, and how you cut them changes the results.

**Changing the model** means new vectors for everything. Two models have different maps, even with equally many numbers.

The quality is hard to see from the inside. Collect real searches with results that people have judged, and compare methods on them. A plain full-text search is a good opponent, and it sometimes wins.


## Look on the closest shelves only {#approximate-neighbour-indexes}
<!-- locator: Idea 3 -->
<!-- concept: approximate-neighbour-indexes -->
<!-- level: beginner -->

A library has 10,000 books. You want the one that is most like the book in your hand. To be sure, you would have to compare it with all of them.

But the library has shelves by theme. You go to the shelf that fits best and compare only the 100 books there.

This is a hundred times less work. Usually you find the best match. But a book about a cook on a ship could stand with the sea stories or with the cookbooks. If you look at one shelf only, you may miss it.

So look at two or three shelves. That is a little more work and a little more certain.

Search by meaning over millions of texts does this. It is called **approximate**, because it finds *nearly* always the best match.

<!-- level: intermediate -->

The shelves are groups of vectors, and each group has a centre. Take nine points and the search point (4, 3). Distances here are squared.

- Centre A (2, 2): distance 5. Centre B (8, 3): 16. Centre C (4, 8): 25.
- Open group A: the best point is (3, 2), with distance 2.
- Open group B as well: (5, 3) has distance 1. This is the true nearest.

With one group the answer is good, but not the best. With two it is right. The number of opened groups is a dial between speed and certainty.

With 1 million vectors in 1,000 groups, a search that opens 10 groups makes 1,000 + 10 × 1,000 = 11,000 comparisons.

How good is the index? Run some searches exactly as well. **Recall** is the share of the true results that the index returns: 9 of 10 gives 0.9.

This kind is called an **inverted file index** (IVF). Without any index, the search compares everything. That is exact, and for small amounts of data it is fast enough.

<!-- level: advanced -->

The other common kind is **HNSW**, a graph. Each vector is linked to some close neighbours, and a few upper layers have long links, like motorways. A search starts at the top, moves to whichever neighbour is closer to the target, and goes down a layer when no neighbour is closer. It keeps a list of candidates. A longer list means better recall and more work.

The documentation of pgvector compares the two: HNSW gives a better balance of speed and recall, but it takes longer to build and needs more memory.

Why not a B-tree? It sorts by one order. In hundreds of dimensions, no single order keeps all neighbours together. Exact tree methods also lose their advantage there and end up looking at most of the data.

Filters are the usual trap. If the index picks 10 and a filter removes 8, only 2 are left.

**Where the picture breaks down:** a librarian who reaches the wrong shelf notices it. An approximate index does not tell you that it missed something. The results look fine, so recall has to be measured, again and again as the data grows.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on full-text search and vector embeddings.
- [Full-text search in PostgreSQL](https://www.postgresql.org/docs/current/textsearch-intro.html): how texts become searchable words.
- [pgvector](https://github.com/pgvector/pgvector): exact and approximate search in PostgreSQL, with the settings for recall.
- [HNSW](https://arxiv.org/abs/1603.09320) by Malkov and Yashunin: the paper on the graph index.
