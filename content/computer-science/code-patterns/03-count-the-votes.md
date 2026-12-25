---
slug: count-the-votes
title: Count the votes
objectives:
- Tell when a question needs counts and not only a set
- Compare two collections by their counts, whatever their order
- Use a count as a place in a list, and say when that is a bad idea
concepts:
- frequency-map
- comparing-counts
- buckets-by-frequency
exercises:
- key: frequency-map-do-1-recognise
  concept: frequency-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: You have a box of letter tiles and want to lay the word "banana". Each tile can be used once. What must
    you know about the box?
  options:
  - text: Which letters are in the box
    note: The box may hold a, b and n, but only one a. The word needs three.
  - text: How many tiles there are in the box all together
    note: There may be 50 tiles and not a single b among them.
  - text: How many tiles of each letter there are
    correct: true
  reference_answer: '"banana" needs one b, three a and two n. The clue is "enough copies", so you count each letter.
    In code, this is a dictionary from letter to count.'
  difficulty: 1
- key: frequency-map-do-2-reason
  concept: frequency-map
  kind: check
  dimension: application
  format: blanks
  prompt: The votes are Ana, Ben, Ana, Cy, Ana. A dictionary counts them. A new name starts at 0, and each vote adds
    1. Finish the trace.
  text: |-
    Ana is new and gets the count 1. Ben is new and gets the count 1.
    Ana comes again: the count is now {{2}}.
    Cy is new and gets the count {{1}}. Ana comes a third time.
    In the end the dictionary has {{3}} entries, and the counts add up to {{5}}.
  decoys:
  - '0'
  replies:
  - piece: '0'
    gap: 2
    note: 0 is the count before this vote is added.
  - piece: '5'
    gap: 3
    note: There are 5 votes, but a name that comes again does not get a new entry.
  - piece: '3'
    gap: 4
    note: That is the count of Ana alone. Add those of Ben and Cy.
  reference_answer: One entry for each different name, and one step of 1 for each vote. So the counts add up to the
    number of votes.
  difficulty: 2
- key: frequency-map-do-3-rebuild
  concept: frequency-map
  kind: check
  dimension: application
  format: order
  prompt: |-
    Count how often each name occurs.

    Example: `tally(["Ana", "Ben", "Ana"])` returns `{"Ana": 2, "Ben": 1}`.

    Put the blocks in order. Two blocks are mistakes. Leave them out.
  code: true
  items:
  - |-
    def tally(votes):
        counts = {}
  - '    for name in votes:'
  - |2-
            if name not in counts:
                counts[name] = 0
  - '        counts[name] += 1'
  - '    return counts'
  decoys:
  - |2-
            if name not in counts:
                counts[name] = 1
  - '        counts[name] = 1'
  replies:
  - piece: |2-
              if name not in counts:
                  counts[name] = 1
    note: 'The first vote is counted here, and then once more by the line that adds 1. `tally(["Ana"])` returns `{"Ana":
      2}`.'
  - piece: '        counts[name] = 1'
    note: 'This sets the count to 1 each time and forgets the votes before. `tally(["Ana", "Ana"])` returns `{"Ana":
      1}`.'
  - piece: '        counts[name] += 1'
    before: |2-
              if name not in counts:
                  counts[name] = 0
    note: The name has no entry yet, so there is nothing to add to. `tally(["Ana"])` stops with a `KeyError`.
  reference_answer: A new name gets an entry with 0. Then every vote adds 1, for new and old names alike.
  difficulty: 2
- key: frequency-map-do-4-recognise
  concept: frequency-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: You read a list of votes. For which question is a set of the names not enough?
  options:
  - text: Was Ana named in at least one vote?
    note: A set can tell you whether Ana is in it.
  - text: Which name has the most votes?
    correct: true
  - text: How many different names were voted for?
    note: A set holds each name once, so its size is the answer.
  reference_answer: If one more copy of an item can change the answer, you need counts.
  difficulty: 2
- key: comparing-counts-do-1-recognise
  concept: comparing-counts
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two helpers have each counted a box of votes. Board 1 says: Ana 3, Ben 1, Cy 1. Board 2 says: Ana 2, Ben
    2, Cy 1. Did they read the same votes?'
  options:
  - text: Yes, since both boards have 5 strokes
    note: 3 + 1 + 1 and 2 + 2 + 1 are both 5. But in one box Ana has a vote more than in the other.
  - text: Yes, since the same three names are on both boards
    note: The names are the same. But Ben has 1 vote on one board and 2 on the other.
  - text: No, since two of the names have other counts
    correct: true
  reference_answer: An equal total is not enough, and equal names are not enough. Each name must have the same count
    on both boards.
  difficulty: 1
- key: comparing-counts-do-2-reason
  concept: comparing-counts
  kind: check
  dimension: application
  format: blanks
  prompt: Do "loop" and "plop" use the same letters equally often? One set of counts goes up for each letter of "loop"
    and then down for each letter of "plop". Finish the trace.
  text: |-
    After "loop" the counts are: l is 1, o is {{2}}, p is 1.
    Now read "plop". The first p takes p to {{0}}, and l takes l to 0.
    Then o takes o to {{1}}.
    The last p would take p to {{-1}}. So the letters are not the same.
  decoys:
  - '4'
  replies:
  - piece: '4'
    gap: 1
    note: '"loop" has 4 letters in all. How many of them are o?'
  - piece: '0'
    gap: 4
    note: p was at 0 already, and one more p is taken away.
  reference_answer: A count below zero means that the second word needs a letter that the first word does not have
    any more.
  difficulty: 3
- key: comparing-counts-do-3-rebuild
  concept: comparing-counts
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return `True` if both words need exactly the same letter tiles, in any order.

    Example: `same_tiles("loop", "pool")` returns `True`, and `same_tiles("loop", "plop")` returns `False`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def same_tiles(first, second):
        if len(first) != len(second):
            return False
        counts = {}
  - |2-
        for tile in first:
            counts[tile] = counts.get(tile, 0) + 1
  - '    for tile in second:'
  - |2-
            if counts.get(tile, 0) == 0:
                return False
  - '        counts[tile] -= 1'
  - '    return True'
  decoys:
  - |2-
            if tile not in counts:
                return False
  - '        counts[tile] = 0'
  replies:
  - piece: |2-
              if tile not in counts:
                  return False
    note: p stays a key after its count has fallen to 0, so the second p is accepted. `same_tiles("loop", "plop")`
      returns `True`.
  - piece: '        counts[tile] = 0'
    note: One tile is needed, but this takes away all tiles of that letter. `same_tiles("oo", "oo")` returns `False`.
  - piece: '        counts[tile] -= 1'
    before: |2-
              if counts.get(tile, 0) == 0:
                  return False
    note: The tile is taken away first, so the last one looks as if it had been missing. `same_tiles("a", "a")` returns
      `False`.
  reference_answer: Count up for the first word. For the second, check that a tile is left and then take it away.
  difficulty: 3
- key: comparing-counts-do-4-reason
  concept: comparing-counts
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two words have the same length. You count up for the letters of the first and down for the letters of the
    second. No count ever falls below zero. Why must all counts be 0 at the end?
  options:
  - text: As many letters were taken out as were put in
    correct: true
  - text: Subtracting can never leave a count above zero
    note: 'It can: take one o out of two, and one is left. What rules that out here is the length.'
  - text: Both words have their letters in the same order
    note: The order plays no part. "loop" and "pool" pass this test as well.
  reference_answer: The counts add up to 0, and none is negative. So none can be positive either. Without equal lengths,
    letters could be left over.
  difficulty: 4
- key: buckets-by-frequency-do-1-recognise
  concept: buckets-by-frequency
  kind: check
  dimension: comprehension
  format: choice
  prompt: Each name lies in the box with its number of votes. Box 5 holds Ana. Box 4 is empty. Box 3 holds Ben and
    Cy. Box 2 is empty. Box 1 holds Dana. You want the three names with the most votes and start at box 5. After which
    box may you stop?
  options:
  - text: After box 4, since it is empty
    note: An empty box only says that nobody has 4 votes. So far you have one name, Ana.
  - text: After box 3
    correct: true
  - text: After box 1, since you have to open every box
    note: Dana has 1 vote and cannot be ahead of Ben or Cy. You need not go that far.
  reference_answer: Box 5 gives Ana, and box 3 gives Ben and Cy. That makes three names. All boxes below hold names
    with fewer votes.
  difficulty: 1
- key: buckets-by-frequency-do-2-reason
  concept: buckets-by-frequency
  kind: check
  dimension: application
  format: blanks
  prompt: 'Nine votes were cast: Ana 3, Ben 1, Cy 3, Dana 2. Each name goes into the bucket with its number of votes.
    There are buckets from 0 to 9. You want the three names with the most votes. Finish the trace.'
  text: |-
    Bucket 3 holds {{Ana and Cy}}, and bucket 1 holds Ben.
    Start at bucket 9 and walk down. The first bucket with a name in it is bucket {{3}}.
    It gives two names. The third name is {{Dana}}, from bucket 2.
    Bucket 1 is {{not needed}}.
  decoys:
  - only Ana
  - '9'
  - Ben
  replies:
  - piece: only Ana
    gap: 1
    note: Cy has 3 votes too. A bucket is a list and can hold several names.
  - piece: '9'
    gap: 2
    note: Bucket 9 would need a name with all nine votes.
  - piece: Ben
    gap: 3
    note: Ben is in bucket 1. The walk comes past another bucket first.
  reference_answer: The bucket numbers do the sorting. You stop as soon as you have three names.
  difficulty: 2
- key: buckets-by-frequency-do-3-rebuild
  concept: buckets-by-frequency
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the `k` names with the most votes, the highest count first. Names with equal counts stay in the order in which they first came up.

    Example: `most_votes(["Cy", "Ana", "Ben", "Ana", "Cy", "Ana"], 2)` returns `["Ana", "Cy"]`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def most_votes(votes, k):
        counts = {}
        for name in votes:
            counts[name] = counts.get(name, 0) + 1
        buckets = [[] for _ in range({{len(votes) + 1}})]
        for name, n in counts.items():
            buckets[{{n}}].append({{name}})
        best = []
        for bucket in {{reversed(buckets)}}:
            best.extend(bucket)
        return best[:k]
  decoys:
  - len(votes)
  - len(counts)
  - buckets
  replies:
  - piece: len(votes)
    gap: 1
    note: The last bucket then has the number 1, but Ana needs bucket 2. `most_votes(["Ana", "Ana"], 1)` stops with
      an `IndexError`.
  - piece: len(counts)
    gap: 1
    note: This is the number of different names, not the highest possible count. `most_votes(["Ana", "Ana"], 1)` stops
      with an `IndexError`.
  - piece: buckets
    gap: 4
    note: This reads the buckets from the lowest count up. `most_votes(["Ana", "Ben", "Ana"], 1)` returns `["Ben"]`.
  reference_answer: The count is the place, and the name is what lies there. The buckets are read from the highest
    count down.
  difficulty: 4
- key: buckets-by-frequency-do-4-recognise
  concept: buckets-by-frequency
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Buckets work well for votes: the number of votes is the number of the bucket. Now you have 200 shops, and
    the sales of each shop lie between 0 and 900 million dollars. You want the three highest. Is one bucket for each
    dollar a good idea?'
  options:
  - text: 'Yes: a sales figure is a whole number, like a count'
    note: It is a whole number. But think of how many buckets the program must create and walk through.
  - text: 'No: nearly all of the buckets would be empty'
    correct: true
  - text: 'No: two shops with equal sales would not fit'
    note: They would fit. A bucket is a list and can hold several shops.
  reference_answer: 900 million buckets for 200 shops is far too much. Sort the 200 shops instead. With votes, the
    count can never exceed the number of votes.
  difficulty: 3
- key: frequency-map-recall-1-rebuild
  concept: frequency-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: '`counts` is the dictionary `{"Ana": 3}`. What does `counts.get("Dana", 0)` give?'
  options:
  - text: '`0`'
    correct: true
  - text: '`None`'
    note: '`get` gives `None` only if you name no other value. Here a second value stands in the brackets.'
  - text: a `KeyError`
    note: That happens with `counts["Dana"]`. `get` avoids it.
  reference_answer: So `counts[name] = counts.get(name, 0) + 1` works for new and for known names.
  difficulty: 1
- key: frequency-map-recall-2-reason
  concept: frequency-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You count a million votes for 40 different names in a dictionary. How large does the dictionary get?
  options:
  - text: A million entries, one for each vote
    note: A second vote for Ana does not make a new entry. It changes the number in the old one.
  - text: One entry, with the total number of votes
    note: Then you could not tell the names apart.
  - text: 40 entries, one for each name
    correct: true
  reference_answer: The time depends on the number of votes. The memory depends on the number of different names.
  difficulty: 1
- key: frequency-map-solve-1-rebuild
  concept: frequency-map
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should count how often each bird was seen on a walk. `birds_seen(["owl", "crow", "owl"])`
    should return `{"owl": 2, "crow": 1}`, but returns `{"owl": 3, "crow": 2}`. Find the line to fix.'
  code: true
  lines:
  - 'def birds_seen(walk):'
  - '    counts = {}'
  - '    for bird in walk:'
  - '        counts[bird] = counts.get(bird, 1) + 1'
  - '    return counts'
  wrong: 3
  fix: '        counts[bird] = counts.get(bird, 0) + 1'
  decoys:
  - '        counts[bird] = counts.get(bird, 0)'
  - '        counts[bird] = counts[bird] + 1'
  replies:
  - piece: '        counts[bird] = counts.get(bird, 0)'
    note: 'Nothing is ever added. `birds_seen(["owl", "owl"])` returns `{"owl": 0}`.'
  - piece: '        counts[bird] = counts[bird] + 1'
    note: The first owl has no entry to read. `birds_seen(["owl"])` stops with a `KeyError`.
  reference_answer: The second value of `get` is the count before the first bird. Nothing has been seen yet, so it
    is 0.
  difficulty: 2
- key: frequency-map-solve-2-transfer
  concept: frequency-map
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Players score one point at a time. `points` lists the name of the player for each point, in order. The first player to reach `goal` points wins. Return the winner, or `None` if nobody gets there. `goal` is at least 1.

    Example: `winner(["Ben", "Ana", "Ana", "Ben"], 2)` returns `"Ana"`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - 1 + score.get(player, 0)
  - - score[player] >= goal
    - goal == score[player]
    - goal <= score[player]
    - score.get(player) == goal
    - score.get(player, 0) == goal
    - score.get(player, 0) >= goal
  - []
  text: |-
    def winner(points, goal):
        score = {}
        for player in points:
            score[player] = {{score.get(player, 0) + 1}}
            if {{score[player] == goal}}:
                return {{player}}
        return None
  decoys:
  - score.get(player, 0)
  - score[player] > goal
  - score[player]
  replies:
  - piece: score.get(player, 0)
    gap: 1
    note: The new point is not added, so every score stays at 0. `winner(["Ana"], 1)` returns `None`.
  - piece: score[player] > goal
    gap: 2
    note: Reaching the goal is enough. This waits for one point more. `winner(["Ana"], 1)` returns `None`.
  - piece: score[player]
    gap: 3
    note: This gives the points, not the player. `winner(["Ana", "Ana"], 2)` returns `2`.
  reference_answer: Only the player who has just scored can reach the goal now. So one check after each point is enough.
  difficulty: 3
- key: frequency-map-solve-3-recognise
  concept: frequency-map
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Problem A: which product was sold most often today? Problem B: does any student stand on more than three
    club lists? What do the two problems share?'
  options:
  - text: The answer depends on how often an item occurs
    correct: true
  - text: The answer depends on whether an item occurs at all
    note: In A every product on the list was sold, and that alone names no winner.
  - text: The answer depends on the order of the items
    note: Mix the sales of the day in any order. The answer stays the same.
  reference_answer: Count first. A then asks for the largest count, and B for a count above three.
  difficulty: 2
- key: frequency-map-solve-4-reason
  concept: frequency-map
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program counts the letters of the word "mississippi" in a dictionary. How many entries does the dictionary
    have at the end?
  answer: 4
  tolerance: 0
  unit: entries
  reference_answer: m, i, s and p. The counts are 1, 4, 4 and 2, and they add up to the 11 letters.
  difficulty: 2
- key: comparing-counts-recall-1-recognise
  concept: comparing-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You have two words. When can the letter tiles of one be used to lay the other, with no tile left over?
  options:
  - text: When both words contain the same set of letters
    note: '"loop" and "plop" both use l, o and p. But one has two o, and the other has two p.'
  - text: When both words have the same number of letters
    note: '"loop" and "tree" both have four letters.'
  - text: When each letter occurs equally often in both
    correct: true
  reference_answer: Same letters, same counts. The order does not matter.
  difficulty: 1
- key: comparing-counts-recall-2-reason
  concept: comparing-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two words have n letters each, and you want to know whether they use the same letters equally often. You
    could count, or sort both and compare. Which is true?
  options:
  - text: Only counting is right, since sorting loses repeated letters
    note: Sorting keeps every letter. "loop" becomes "loop", and "pool" becomes "loop" too.
  - text: Both are right, and counting takes fewer steps
    correct: true
  - text: Both are right, and sorting takes fewer steps
    note: Counting reads each letter once. A sort needs about n log n steps for each word.
  reference_answer: Counting is O(n) and sorting is O(n log n). For short words nobody will notice the difference.
  difficulty: 2
- key: comparing-counts-solve-1-transfer
  concept: comparing-counts
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You have a bag of magnetic letters. Return `True` if the bag holds enough letters to write the word. Letters may be left over.

    Example: `can_write("pool", "pillow o")` returns `True`, and `can_write("noon", "onto")` returns `False`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - have.get(letter, 0) <= 0
    - have.get(letter, 0) < 1
    - 0 == have.get(letter, 0)
    - not have.get(letter, 0)
    - not have.get(letter)
  - - have[letter] = have[letter] - 1
    - have[letter] = have.get(letter, 0) - 1
    - have[letter] += -1
  - []
  text: |-
    def can_write(word, bag):
        have = {}
        for letter in bag:
            have[letter] = have.get(letter, 0) + 1
        for letter in word:
            if {{have.get(letter, 0) == 0}}:
                return False
            {{have[letter] -= 1}}
        return {{True}}
  decoys:
  - letter not in have
  - have[letter] = 0
  - len(word) == len(bag)
  replies:
  - piece: letter not in have
    gap: 1
    note: After the first o the count is 0, but o is still a key. `can_write("oo", "o")` returns `True`.
  - piece: have[letter] = 0
    gap: 2
    note: This uses up all magnets of this letter at once. `can_write("oo", "oo")` returns `False`.
  - piece: len(word) == len(bag)
    gap: 3
    note: Magnets may be left over. `can_write("o", "to")` returns `False`.
  reference_answer: 'Each letter of the word uses up one magnet. The two sides are not equal here: the bag may hold
    more.'
  difficulty: 4
- key: comparing-counts-solve-2-rebuild
  concept: comparing-counts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A shelf comes with a list of needed parts and a bag of packed parts, both as counts. The function should
    return how many of each part are missing. `still_missing({"nut": 2, "cap": 1}, {"cap": 1})` should return `{"nut":
    2}`, but stops with a `KeyError`. Find the line to fix.'
  code: true
  lines:
  - 'def still_missing(needed, packed):'
  - '    missing = {}'
  - '    for part, n in needed.items():'
  - '        have = packed[part]'
  - '        if have < n:'
  - '            missing[part] = n - have'
  - '    return missing'
  wrong: 3
  fix: '        have = packed.get(part, 0)'
  decoys:
  - '        have = packed.get(part)'
  - '        have = packed.get(part, n)'
  replies:
  - piece: '        have = packed.get(part)'
    note: 'For a part that is not in the bag this gives `None`, and `None` cannot be compared with a number. `still_missing({"nut":
      2}, {})` stops with a `TypeError`.'
  - piece: '        have = packed.get(part, n)'
    note: 'This pretends that a part without an entry is there in full. `still_missing({"nut": 2}, {})` returns `{}`.'
  reference_answer: A part that is not in the bag has no entry. Its count is 0.
  difficulty: 3
- key: comparing-counts-solve-3-reason
  concept: comparing-counts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'You compare two plain Python dictionaries of counts. The first is `{"a": 1, "b": 0}`, the second is `{"a":
    1}`. What does `==` give?'
  options:
  - text: '`True`, since 0 and "not there" mean the same count'
    note: To you they do. A plain dictionary compares its keys too.
  - text: '`True`, since both counts add up to 1'
    note: '`==` does not add anything. It compares key by key.'
  - text: '`False`, since only one of them has the key b'
    correct: true
  reference_answer: After counting down, entries with 0 can remain. Remove them, or test that every count is 0.
  difficulty: 3
- key: buckets-by-frequency-recall-1-reason
  concept: buckets-by-frequency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You put names into buckets by their number of votes. n votes were cast. Why are buckets with the numbers
    0 to n always enough?
  options:
  - text: No name can get more votes than were cast
    correct: true
  - text: No two names can have the same count
    note: They can, and then they share a bucket. The question is about the highest number.
  - text: There are never more than n different names
    note: That is true, but the bucket number is a count of votes, not a count of names.
  reference_answer: The extreme case is that all n votes go to one name. It needs bucket n, so there must be n + 1
    buckets.
  difficulty: 2
- key: buckets-by-frequency-recall-2-recognise
  concept: buckets-by-frequency
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Names lie in buckets by frequency. What does it mean that a name lies in bucket 4?
  options:
  - text: The name is the fourth most frequent
    note: Then you would have to know the ranking already. The buckets are there to find it.
  - text: The name occurs four times
    correct: true
  - text: The name was the fourth new name
    note: The order of arrival plays no part in the number of the bucket.
  reference_answer: The count becomes the place in the list.
  difficulty: 1
- key: buckets-by-frequency-solve-1-rebuild
  concept: buckets-by-frequency
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should put each name into the bucket with its count. The highest count is `most`. `by_count({"Ana":
    2, "Ben": 1}, 2)` should return `[[], ["Ben"], ["Ana"]]`, but returns `[["Ana", "Ben"], ["Ana", "Ben"], ["Ana",
    "Ben"]]`. Find the line to fix.'
  code: true
  lines:
  - 'def by_count(counts, most):'
  - '    buckets = [[]] * (most + 1)'
  - '    for name, n in counts.items():'
  - '        buckets[n].append(name)'
  - '    return buckets'
  wrong: 1
  fix: '    buckets = [[] for _ in range(most + 1)]'
  decoys:
  - '    buckets = [[] for _ in range(most)]'
  - '    buckets = [0] * (most + 1)'
  replies:
  - piece: '    buckets = [[] for _ in range(most)]'
    note: 'These are separate lists, but one is missing: the places go from 0 to `most`. `by_count({"Ana": 1}, 1)`
      stops with an `IndexError`.'
  - piece: '    buckets = [0] * (most + 1)'
    note: 'A number cannot hold names and has no `append`. `by_count({"Ana": 1}, 1)` stops with an `AttributeError`.'
  reference_answer: '`[[]] * 3` holds the same list three times. The comprehension creates a new list for each place.'
  difficulty: 4
- key: buckets-by-frequency-solve-2-transfer
  concept: buckets-by-frequency
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A test gives whole marks from 0 to `top`. Return all marks in rising order, without comparing any two of them.

    Example: `in_order([4, 0, 2, 4], 5)` returns `[0, 2, 4, 4]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - 1 + top
  - - counts[mark] = counts[mark] + 1
    - counts[mark] = 1 + counts[mark]
  - []
  text: |-
    def in_order(marks, top):
        counts = [0] * ({{top + 1}})
        for mark in marks:
            {{counts[mark] += 1}}
        result = []
        for mark in range(top + 1):
            result.extend([mark] * {{counts[mark]}})
        return result
  decoys:
  - top
  - counts[mark] = 1
  - mark
  replies:
  - piece: top
    gap: 1
    note: Then the last place is `top - 1`, and the best mark has no counter. `in_order([1], 1)` stops with an `IndexError`.
  - piece: counts[mark] = 1
    gap: 2
    note: A second equal mark is lost. `in_order([2, 2], 2)` returns `[2]`.
  - piece: mark
    gap: 3
    note: This writes a mark as often as its own size. `in_order([1, 1], 1)` returns `[1]`.
  reference_answer: The mark is the place, and the count says how often to write it. This is called counting sort.
    It is good when `top` is small.
  difficulty: 4
- key: buckets-by-frequency-solve-3-reason
  concept: buckets-by-frequency
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program counts a million votes for 40 names and then needs the top three. One developer sorts the 40 names
    by their counts. Another builds a million and one buckets. Which argument is right?
  options:
  - text: Sorting takes n log n steps, so it is always worse than buckets
    note: Here n would be 40, the number of names. The votes themselves are not sorted.
  - text: Sorting 40 names is hardly any work, so it is a good choice
    correct: true
  - text: Buckets avoid the walk through the million votes
    note: Both must first count every vote. They differ only in what comes after.
  reference_answer: Ask which number grows. With few names, sorting the counts is cheap. Buckets help when there are
    very many different items.
  difficulty: 4
- key: frequency-map-connect-1-recognise
  concept: frequency-map
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: What must a program remember about each value while it walks through a list? Sort the questions by the smallest
    memory that is enough.
  groups:
    That it came:
    - Is any seat booked twice?
    - How many different cities are there?
    Where it came last:
    - Did a badge come back within 3 scans?
    - How many places ago was this word used before?
    How often it came:
    - Which song was played most?
    - Does any name have at least three votes?
  replies:
  - piece: Is any seat booked twice?
    note: The first repeat is enough here. You need not know where it was or whether a third one follows.
  - piece: How many places ago was this word used before?
    note: A distance needs the place of the last use.
  - piece: Does any name have at least three votes?
    note: It is not enough to know that a name came. The question names a number.
  reference_answer: A set, a dictionary from value to place, and a dictionary from value to count. Ask first what
    the answer depends on.
  difficulty: 3
- key: comparing-counts-connect-1-transfer
  concept: comparing-counts
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You have 10,000 bags of letter tiles, with letters from a to z. You want one group for all bags with the
    same tiles, using a dictionary of groups. What can be the key of a bag?
  options:
  - text: A tuple with its 26 letter counts
    correct: true
  - text: A set of the letters in the bag
    note: A set forgets how often a letter occurs, so "loop" and "plop" would match. It also cannot be a dictionary
      key.
  - text: A dictionary with its letter counts
    note: The counts are right, but a dictionary can be changed. Python does not accept it as a key.
  reference_answer: Equal counts mean equal tiles, so the counts make a good key. Sorted letters would work too.
  difficulty: 4
- key: frequency-map-distinguish-1
  concept: frequency-map
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Each tile can be used once. A function says that a word can be laid if `set(word) <= set(tiles)`, that is, if each
    letter of the word is among the tiles. You have the tiles p, o, t. For which word is its answer wrong?
  options:
  - text: top
    note: Each of the three tiles is used once. The answer yes is right.
  - text: toot
    correct: true
  - text: tap
    note: There is no a among the tiles. The answer no is right.
  reference_answer: For toot the sets agree, because t and o are present. But toot needs two t and two o. Only counts can
    see that.
  difficulty: 3
- key: comparing-counts-distinguish-1
  concept: comparing-counts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each tile can be used once. Compare the counts of the tiles with the counts of the word. Which answer does each
    case get?
  groups:
    Same tiles:
    - Tiles loop, word pool
    - Tiles tab, word bat
    Enough, with tiles left over:
    - Tiles loops, word pool
    - Tiles seed, word see
    Not enough:
    - Tiles lop, word pool
    - Tiles aab, word abb
  replies:
  - piece: Tiles loop, word pool
    note: Each side has one l, two o and one p.
  - piece: Tiles tab, word bat
    note: One t, one a and one b on each side.
  - piece: Tiles loops, word pool
    note: The word is covered and the s is left over.
  - piece: Tiles seed, word see
    note: The d is left over.
  - piece: Tiles lop, word pool
    note: There is one o and two are needed.
  - piece: Tiles aab, word abb
    note: There is one b and two are needed.
  reference_answer: Same tiles means equal counts. Enough tiles means that no count of the word is larger than the count of
    the tiles. Then tiles may be left over.
  difficulty: 3
- key: buckets-by-frequency-distinguish-1
  concept: buckets-by-frequency
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: '500 votes were cast: Ana 260, Ben 140, Cy 100. The names go into buckets numbered 0 to 500. A walk starts at bucket
    500, goes down and stops as soon as it has two names. How many buckets does it look at, counting empty ones?'
  answer: 361
  tolerance: 0
  unit: buckets
  reference_answer: It looks at buckets 500 down to 140, which is 500 - 140 + 1 = 361. Sorting three names would be far less
    work. Buckets pay off when there are many different names.
  difficulty: 3
---

## A stroke for each vote {#frequency-map}
<!-- locator: Idea 1 -->
<!-- concept: frequency-map -->
<!-- level: beginner -->

A class elects a speaker. Somebody reads the votes aloud: Ana, Ben, Ana, Cy, Ana.

You stand at the board. When a new name is called, you write it down and make one stroke. When the name is there already, you only add a stroke.

At the end the board says: Ana 3, Ben 1, Cy 1. You never had to go through the votes again.

A list of names seen, as at the door of a party, would not be enough. It says that Ana was called, but not how often.

In code, the board is a **dictionary**. The name is the key, and the number of strokes is the value. Such a dictionary is called a **frequency map**.

The clue in the question: "how often", "the most", or "enough copies".

<!-- level: intermediate -->

The board with its strokes becomes a dictionary from name to count:

```python
def tally(votes):
    counts = {}
    for name in votes:
        if name not in counts:
            counts[name] = 0
        counts[name] += 1
    return counts
```

For Ana, Ben, Ana, Cy, Ana:

- Ana is new: 0, then 1.
- Ben is new: 0, then 1.
- Ana is there: 2.
- Cy is new: 0, then 1.
- Ana is there: 3.

There is a shorter way to write the middle lines: `counts[name] = counts.get(name, 0) + 1`. `get` returns the count, or 0 if the name is not there yet.

Compare two questions. "Was Ana voted for at all?" needs only a set. "Who has the most votes?" needs counts. If the answer changes when an item comes *once more*, you need a frequency map.

<!-- level: advanced -->

Counting n items takes O(n) time on average. The memory is O(m), where m is the number of *different* items. With a million votes for 40 names, the map has 40 entries.

The counts always add up to the number of items read so far. This is a handy check when you test your code.

In Python, `collections.Counter(votes)` does the same. In an interview, say that you know it, and be ready to write the loop. Two details are worth knowing:

- `counter["Dana"]` gives 0 for a missing name and does not raise an error. A plain dictionary raises a `KeyError`.
- A plain `counts.get("Dana", 0)` does not add Dana to the dictionary.

You can also ask questions while you count. "Who is the first to reach 3 votes?" is answered in the same walk, and the walk stops there. A second walk over the counts would no longer know who was first.


## Two boards side by side {#comparing-counts}
<!-- locator: Idea 2 -->
<!-- concept: comparing-counts -->
<!-- level: beginner -->

Two helpers count the same box of votes. Each reads the papers in a different order. Did they read the same votes?

Do not compare their lists line by line. The order differs, and it does not matter. Compare the **boards**: Ana 3 and 3, Ben 1 and 1, Cy 1 and 1. The same names have the same number of strokes, so the votes are the same.

There is a way with only one board. The first helper makes a stroke for each vote. The second helper *rubs out* a stroke for each vote. If a stroke is missing, the votes differ. If the board is empty at the end, they are the same.

The same idea works with letter tiles. Can you lay "pool" with the tiles of "loop"? Yes: both need one l, two o and one p.

<!-- level: intermediate -->

With one board, count up for the first word and down for the second:

```python
def same_tiles(first, second):
    if len(first) != len(second):
        return False
    counts = {}
    for tile in first:
        counts[tile] = counts.get(tile, 0) + 1
    for tile in second:
        if counts.get(tile, 0) == 0:
            return False
        counts[tile] -= 1
    return True
```

"loop" gives l: 1, o: 2, p: 1. Now read "plop":

- p: 1 becomes 0
- l: 1 becomes 0
- o: 2 becomes 1
- p: the count is 0, so no p is left. Return `False`.

Watch the test. `if tile not in counts` is not enough, because p is still a key, with the count 0. You must ask for the *number*.

If the question is "are there **enough** tiles?", leave out the length test. Tiles may then be left over.

<!-- level: advanced -->

Why is it enough to look for a count that would go below zero? The words have the same length n. So n tiles go in and n are taken out, and the counts add up to 0 at the end. If none is negative and the sum is 0, all are 0. Without the length test, "loop" and "lop" would pass: one o is left, and nobody looks.

Another way is to sort both words and compare them. That takes O(n log n) time instead of O(n), and it is shorter to write. In an interview, name both.

Take care if you compare two dictionaries with `==`. The order of the keys does not matter, but a count of 0 does: `{"a": 1, "b": 0} == {"a": 1}` is `False`. For two `Counter` objects, a missing key counts as 0 since Python 3.10, so there the same comparison is `True`.

What counts as one item? "Tom" and "tom" are different, and so are "é" as one character and "e" with a separate accent. Agree on this before you count.


## Boxes with numbers {#buckets-by-frequency}
<!-- locator: Idea 3 -->
<!-- concept: buckets-by-frequency -->
<!-- level: beginner -->

The votes are counted. Nine votes were cast: Ana 3, Ben 1, Cy 3, Dana 2. You want the three names with the most votes.

Put a row of boxes on the table, with the numbers 0 to 9. Write each name on a slip and put it into the box with its number of votes:

- box 3: Ana, Cy
- box 2: Dana
- box 1: Ben

Now start at the highest box and walk down. Boxes 9 to 4 are empty. Box 3 gives Ana and Cy. Box 2 gives Dana. You have three names, so stop.

You never compared two names. The number on the box did the sorting.

Why are ten boxes enough? Nobody can have more votes than were cast.

In code, each box is a list, called a **bucket**. All boxes together are a list of lists.

<!-- level: intermediate -->

The numbered boxes turn a count into a place in a list:

```python
buckets = [[] for _ in range(len(votes) + 1)]
for name, n in counts.items():
    buckets[n].append(name)
best = []
for bucket in reversed(buckets):
    best.extend(bucket)
return best[:k]
```

For nine votes with Ana 3, Ben 1, Cy 3, Dana 2 there are 10 buckets, with the places 0 to 9. Read from the end, they give Ana, Cy, Dana, Ben. With k = 3, the first three are returned.

Two details go wrong often:

- `range(len(votes))` makes one bucket too few. If all votes go to one name, place `len(votes)` is needed.
- `[[]] * 10` does not make ten lists. It makes one list and refers to it ten times. A name added to one bucket appears in all of them.

Names with equal counts share a bucket. Which of them comes first is a decision, so ask about ties.

<!-- level: advanced -->

With n votes and m different names, the steps are: count O(n), fill the buckets O(m), read them O(n). Since m is at most n, this is O(n) time and O(n) memory.

Other ways to get the k most frequent:

- Sort the names by count: O(n + m log m). If m is small, this is just as good and shorter.
- Keep a heap of k names: O(n + m log k). It has its own lesson later. It needs no buckets.

Buckets work because a count is a **whole number with a small upper limit**: at most n. That is what lets a value be a place in a list. For sums of money up to 900 million, nearly all buckets would be empty. For values such as 3.7 there is no place 3.7.

**Where the picture breaks down:** on the table you see at a glance which boxes are empty. The program has to walk past each one. With a million votes spread over a million names, it passes nearly a million empty buckets before it reaches the names, each with one vote.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Counter](https://docs.python.org/3/library/collections.html#collections.Counter), in the Python documentation.
- [Counting sort](https://opendatastructures.org/ods-python/11_2_Counting_Sort_Radix_So.html), in Open Data Structures: numbers as places in a list.
- [Why `[[]] * 3` surprises](https://docs.python.org/3/faq/programming.html#how-do-i-create-a-multidimensional-list), in the Python FAQ.
- On LeetCode: Valid Anagram, and Top K Frequent Elements.
