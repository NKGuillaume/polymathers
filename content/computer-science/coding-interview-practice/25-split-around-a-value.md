---
slug: split-around-a-value
title: Split around a value
objectives:
- Sort a list by splitting it around one of its values, and say when this gets slow
- Find the k-th smallest value without sorting the whole list
concepts:
- quicksort-partition
- quickselect
exercises:
- key: quicksort-partition-recall-1
  concept: quicksort-partition
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You split a list around one of its values. What happens to the others, and what do you know about the
    splitter?
  typed: true
  text: Smaller values go to its left, and {{larger}} ones to its right. Now the splitter stands at its {{final}}
    place.
  decoys:
  - equal
  - first
  accept:
  - - Larger
    - bigger
    - greater
    - higher
  - - Final
    - right
    - correct
    - sorted
    - definite
  reference_answer: Whatever happens to the two sides later, the splitter never moves again.
  difficulty: 1
- key: quicksort-partition-recall-2
  concept: quicksort-partition
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Quicksort always takes the first value as the splitter. Why does an already sorted list take so long?
  typed: true
  text: One side is always {{empty}}. So each round removes only {{one}} value.
  decoys:
  - sorted
  - half
  accept:
  - - Empty
  - - '1'
    - a single
  reference_answer: Ten sorted values need 9 + 8 + ... + 1 = 45 comparisons.
  difficulty: 1
- key: quicksort-partition-apply-1
  concept: quicksort-partition
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A quicksort has only two sides: smaller values go left, all others go right. It gets 1,000 equal values.
    What happens?'
  options:
  - text: 'One side is always empty: 499,500 comparisons'
    correct: true
  - text: One round is enough, because nothing has to move
    note: The code does not know this. It goes on with the 999 values on the right.
  - text: About 10 rounds, because each split halves the list
    note: No value is smaller, so nothing goes left. The right side gets 999 values.
  reference_answer: 999 + 998 + ... + 1 = 499,500. If equal values stay with the splitter, one round is enough.
  difficulty: 2
- key: quickselect-recall-1
  concept: quickselect
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: After a split, the splitter stands at place 7. You want the 10th smallest value. How do you go on?
  typed: true
  text: Go on with the {{larger}} values. There, look for place {{3}}.
  decoys:
  - smaller
  - '10'
  accept:
  - - Larger
    - bigger
    - greater
    - higher
    - right
  - - three
  reference_answer: Seven values lie behind you, and 10 - 7 = 3.
  difficulty: 1
- key: quickselect-recall-2
  concept: quickselect
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You want the k-th smallest value. After a split, how much work is left?
  typed: true
  text: You go on in {{one}} side. The other side never has to be {{sorted}}.
  decoys:
  - two
  - shorter
  accept:
  - - '1'
    - One
    - a single
  - - Sorted
    - in order
    - ordered
    - split
    - searched
  reference_answer: If each split halves the list, you read less than 2n values in all.
  difficulty: 1
- key: quickselect-apply-1
  concept: quickselect
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Ten sorted values. You look for the largest one, and the splitter is always the first value. How many
    comparisons with a splitter do you need, if each split compares it with every other value?
  answer: 45
  tolerance: 0
  unit: comparisons
  reference_answer: '9 + 8 + ... + 1 = 45. This is the worst case here too: each split removes only one value.'
  difficulty: 2
- key: quicksort-partition-connect-1
  concept: quicksort-partition
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'You split 1,000 values: 400 are smaller than the splitter, 599 are larger. You want the 100th smallest.
    What would quicksort do that you can leave out?'
  options:
  - text: Sort the 599 larger values
    correct: true
  - text: Compare the splitter with all the other values
    note: You need this too. Without it, you do not know which side to take.
  - text: Bring the splitter to its final place
    note: This happens in both. That is how you know that place 100 is on the left.
  reference_answer: Both begin with the same split. Quicksort goes on in both sides, and you only in one.
  difficulty: 3
- key: quicksort-partition-do-1
  concept: quicksort-partition
  kind: check
  dimension: application
  format: blanks
  prompt: Split the list 7, 4, 9, 7, 2 around its first value. Equal values stay with the splitter.
  text: |-
    To the left go 4 and {{2}}
    To the right goes {{9}}
    The splitter comes {{twice}}
    So the first 7 stands at place {{3}}
  decoys:
  - once
  - '1'
  replies:
  - piece: '9'
    gap: 1
    note: 9 is larger than 7. Only smaller values go left.
  - piece: '2'
    gap: 2
    note: 2 is smaller than 7. Only larger values go right.
  - piece: once
    gap: 3
    note: Read the list again and count each 7.
  - piece: '1'
    gap: 4
    note: That was its old place. How many values stand before it now?
  reference_answer: The list is now 4, 2, 7, 7, 9. The two 7s never move again.
  difficulty: 2
- key: quicksort-partition-do-2
  concept: quicksort-partition
  kind: check
  dimension: application
  format: order
  prompt: '`quicksort([5, 2, 8, 1, 9])` returns `[1, 2, 5, 8, 9]`. In this version, equal values go to the right.
    Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def quicksort(values):'
  - '    if len(values) < 2: return values'
  - '    split, small, large = values[0], [], []'
  - '    for v in values[1:]:'
  - '        if v < split: small.append(v)'
  - '        else: large.append(v)'
  - '    return quicksort(small) + [split] + quicksort(large)'
  decoys:
  - '    for v in values:'
  - '    return quicksort(small) + quicksort(large)'
  replies:
  - piece: '    for v in values:'
    note: Then the splitter is also compared with itself, and goes right. For `[2, 1]` this returns `[1, 2, 2]`.
  - piece: '    return quicksort(small) + quicksort(large)'
    note: The splitter is on neither side, so it gets lost. For `[2, 1]` this returns `[1]`.
  reference_answer: First split, then sort both sides with the same function. The splitter stands between them.
  difficulty: 2
- key: quicksort-partition-do-3
  concept: quicksort-partition
  kind: check
  dimension: application
  format: numeric
  prompt: A sorted list has 12 different values. The splitter is always the first value, and each split compares
    it with every other value. How many comparisons are there in all?
  answer: 66
  tolerance: 0
  unit: comparisons
  reference_answer: 11 + 10 + ... + 1 = 66. The left side is empty each time, so only the splitter is removed.
  difficulty: 2
- key: quicksort-partition-solve-4
  concept: quicksort-partition
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '`arrange([4, 1, 4])` should be `[1, 4, 4]`, but it returns `[1, 4]`. Find the line and repair it.'
  code: true
  lines:
  - 'def arrange(values):'
  - '    if len(values) < 2: return values'
  - '    split = values[0]'
  - '    small = [v for v in values if v < split]'
  - '    large = [v for v in values if v > split]'
  - '    same = [split]'
  - '    return arrange(small) + same + arrange(large)'
  wrong: 5
  fix: '    same = [split] * values.count(split)'
  decoys:
  - '    same = [split] * 2'
  - '    same = [split] * len(small)'
  replies:
  - piece: '    same = [split] * 2'
    note: Not every value comes twice. For `[4, 1]` this returns `[1, 4, 4]`.
  - piece: '    same = [split] * len(small)'
    note: How many are smaller says nothing about how many are equal. For `[1, 4]` this returns `[4]`.
  reference_answer: Values that equal the splitter go to neither side. So you must put back as many as there were.
  difficulty: 2
- key: quicksort-partition-solve-5
  concept: quicksort-partition
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Quicksort or merge sort? Merge sort halves the list, sorts both halves, and joins them.
  groups:
    Quicksort:
    - The work is done before the two calls
    - One side can be empty
    Merge sort:
    - The work is done after the two calls
    - Both parts are always about equally long
  replies:
  - piece: The work is done before the two calls
    note: Here the values are compared first. Then the sides are simply put together.
  - piece: One side can be empty
    note: This happens when the splitter is the smallest or the largest value.
  - piece: The work is done after the two calls
    note: Here the values are compared when two sorted halves become one.
  - piece: Both parts are always about equally long
    note: Here the list is cut in the middle, whatever the values are.
  reference_answer: Quicksort looks at values to split. Merge sort looks at values to join.
  difficulty: 3
- key: quicksort-partition-solve-6
  concept: quicksort-partition
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'You sort 600 photos by date with piles: earlier than a chosen day to the left, later to the right, then
    the same with each pile. The photos are from 1990 to 2024, but nearly all are from last summer. How do you choose
    the day?'
  options:
  - text: Draw a photo at random and take its day
    correct: true
  - text: Take the middle of all the years, so a day in 2007
    note: Nearly all photos are later than 2007, so nearly all go to one side.
  - text: Take the day of the oldest photo in the pile
    note: Then no photo is earlier, and one side is empty.
  reference_answer: A day drawn from the pile itself probably lies where most photos are. So both sides get some.
  difficulty: 3
- key: quickselect-do-1
  concept: quickselect
  kind: check
  dimension: application
  format: blanks
  prompt: Find the fifth smallest value of 8, 3, 9, 5, 12, 1. Split around the first value and complete the notes.
  text: |-
    Smaller than 8 are {{3}} values
    So 8 is at place {{4}}
    Go on with the {{larger}} values
    There, look for place {{1}}
    The answer is {{9}}
  decoys:
  - smaller
  - '5'
  - '12'
  replies:
  - piece: smaller
    gap: 3
    note: 8 is at place 4. Does place 5 come before it or after it?
  - piece: '5'
    gap: 4
    note: Four values are behind you already. Take them away from 5.
  - piece: '3'
    gap: 2
    note: Three values stand before 8. So at which place is 8 itself?
  - piece: '12'
    gap: 5
    note: Of 9 and 12, you need the smaller one.
  reference_answer: In order, the list is 1, 3, 5, 8, 9, 12. You never had to sort 3, 5 and 1.
  difficulty: 2
- key: quickselect-do-2
  concept: quickselect
  kind: check
  dimension: application
  format: fix
  prompt: '`kth([5, 2, 8, 1, 9], 4)` should be `8`, but it returns `None`. Find the line and repair it.'
  code: true
  lines:
  - 'def kth(values, k):'
  - '    if k > len(values): return None'
  - '    small = [v for v in values if v < values[0]]'
  - '    large = [v for v in values if v > values[0]]'
  - '    gone = len(values) - len(large)'
  - '    if k <= len(small): return kth(small, k)'
  - '    if k > gone: return kth(large, k)'
  - '    return values[0]'
  wrong: 6
  fix: '    if k > gone: return kth(large, k - gone)'
  decoys:
  - '    if k > gone: return kth(values, k - gone)'
  - '    if k > gone: return kth(large, k - len(small))'
  replies:
  - piece: '    if k > gone: return kth(values, k - gone)'
    note: The search must go on in the larger side only. For `[5, 2, 8, 1, 9]` and 4 this returns `1`.
  - piece: '    if k > gone: return kth(large, k - len(small))'
    note: The splitter is behind you too, not only the smaller values. For `[10, 30, 20]` and 2 this returns `30`.
  reference_answer: 'Three values are behind you: 2, 1 and 5. So place 4 is place 1 among the larger ones.'
  difficulty: 2
- key: quickselect-do-3
  concept: quickselect
  kind: check
  dimension: application
  format: numeric
  prompt: 'A list has 64 different values, and luckily each split leaves half of them: 64, then 32, then 16, and
    so on, down to 1. How many values do you read in all?'
  answer: 127
  tolerance: 0
  unit: values
  reference_answer: 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127, which is less than 2 times 64.
  difficulty: 2
- key: quickselect-solve-4
  concept: quickselect
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Return the k-th **dearest** price. Equal prices count one by one. `kth_dearest([30, 80, 50, 80], 3)` returns
    `50`. Complete the code.
  code: true
  text: |-
    def kth_dearest(prices, k):
        if k > len(prices): return None
        split = prices[0]
        dearer = [p for p in prices if {{p > split}}]
        cheaper = [p for p in prices if p < split]
        gone = {{len(prices) - len(cheaper)}}
        if k <= {{len(dearer)}}: return kth_dearest(dearer, k)
        if k > gone: return kth_dearest(cheaper, k - gone)
        return split
  decoys:
  - p >= split
  - len(prices) - len(dearer)
  - len(cheaper)
  replies:
  - piece: p >= split
    gap: 1
    note: Then the splitter goes into the dearer side itself, and nothing gets shorter. The call stops with a `RecursionError`.
  - piece: len(prices) - len(dearer)
    gap: 2
    note: Behind you are the dearer ones and the splitter. For `[20, 10]` and 2 this returns `20`.
  - piece: len(cheaper)
    gap: 3
    note: Place k lies among the dearer ones if there are at least k of them. For `[80, 30]` and 1 this returns
      `None`.
  reference_answer: 'The same method, turned round: now the dearer side comes first.'
  difficulty: 2
- key: quickselect-solve-5
  concept: quickselect
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You need values from a long list. What is the simplest way that is fast enough?
  groups:
    Go on in one side:
    - The middle value of a finished list, once
    - The 50th cheapest of a million prices, once
    Sort everything:
    - A ranking that shows every runner
    - Every day, 1,000 questions about other places
    Keep a small heap:
    - The ten best so far, while results still arrive
    - The 5 largest in a stream without an end
  replies:
  - piece: The middle value of a finished list, once
    note: One place, asked once, and the list is complete.
  - piece: The 50th cheapest of a million prices, once
    note: Only one place counts, so nothing else must be in order.
  - piece: A ranking that shows every runner
    note: All places are asked for, so all must be in order.
  - piece: Every day, 1,000 questions about other places
    note: Sort once, and each question is one look.
  - piece: The ten best so far, while results still arrive
    note: The list is not complete, so you cannot split it yet.
  - piece: The 5 largest in a stream without an end
    note: You cannot store everything. Five values are enough.
  reference_answer: 'Ask: one place or all of them? Is the list complete?'
  difficulty: 3
- key: quickselect-solve-6
  concept: quickselect
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: '200 runners stand in a hall, and all have different times. You look for the 50th fastest. Lea calls out
    her time, and everybody who is faster goes out: 29 runners. Lea sits down. At which place do you look among
    those who are still standing?'
  answer: 20
  tolerance: 0
  reference_answer: 'The 29 faster ones and Lea are behind you: 50 - 30 = 20. Nobody had to stand in order.'
  difficulty: 3
---

## Smaller left, larger right {#quicksort-partition}
<!-- locator: Idea 1 -->
<!-- concept: quicksort-partition -->
<!-- level: beginner -->

Sam sorts 5, 2, 8, 1, 9. The first value, 5, is the **splitter**. The smaller values, 2 and 1, go to its left, and the larger ones, 8 and 9, to its right.

Now 5 stands at its **final** place, the third one. It never moves again. Sam does the same with 2, 1 and with 8, 9. A side with one value or none is done.

With bad luck, the splitter is the smallest value. Then the left side is **empty**. In a sorted list, this happens each time.

It is like sorting post: names before M to the left, the others to the right. But a clerk can look at the pile first and choose a good letter.

<!-- level: intermediate -->

Split 5, 2, 8, 1, 9 around 5: smaller values left, larger ones right. Now 5 stands at its **final** place. **Do the same with each side**, until a side has at most one value. This is **quicksort**.

```python
def quicksort(values):
    if len(values) < 2:
        return values
    split = values[0]
    small = [v for v in values
             if v < split]
    same = [v for v in values
            if v == split]
    large = [v for v in values
             if v > split]
    return (quicksort(small) + same
            + quicksort(large))
```

Count one comparison for each other value. If the first value splits a **sorted** list, one side is always empty. Ten values then need 9 + 8 + ... + 1 = 45 comparisons.

**Equal values** stay with the splitter. If they all went right, a list of equal values would be just as slow.

A post clerk does this too: before M, after M. But a clerk can look at the pile first and choose a good letter.

<!-- level: advanced -->

**Cost:** good splitters halve the list. Then there are about log n rounds with about n comparisons each: O(n log n). In the worst case, it is n(n - 1) / 2, so O(n²).

**Choose the splitter at random.** Then no fixed list is always bad. A sorted list is common, so the first value is a poor choice.

**Random does not help against equal values.** Each splitter is the same then. The group `same` solves this: with ten equal values, one split is enough.

**Merge sort does it the other way round.** It halves without looking, and works when it joins. Quicksort works when it splits, and joining is easy.

**Memory:** our version builds new lists. Most libraries that use quicksort swap values inside one list instead.


## Only one side counts {#quickselect}
<!-- locator: Idea 2 -->
<!-- concept: quickselect -->
<!-- level: beginner -->

Now Mia wants only the **fourth smallest** of 5, 2, 8, 1, 9.

Sam splits around 5 again: 2 and 1 left, 8 and 9 right. So 5 is the third smallest. The fourth one must be on the **right**. The left side is not needed any more, and nobody has to sort it.

On the right are 8 and 9. Three values are already behind Sam: 2, 1 and 5. So Sam looks for place 4 - 3 = **1** there. It is the 8.

You also find a book like this: you need the right shelf, and not a tidy library. But a shelf is a small part of the library. With bad splitters, the "shelf" is nearly the whole list each time.

<!-- level: intermediate -->

The fourth smallest of 5, 2, 8, 1, 9: after the split around 5, three values are 5 or less. So **go on only in the side that holds the place you want**. On the right, look for place 4 - 3 = 1. It is 8.

```python
def kth(values, k):
    split = values[0]
    small = [v for v in values
             if v < split]
    large = [v for v in values
             if v > split]
    gone = len(values) - len(large)
    if k <= len(small):
        return kth(small, k)
    if k > gone:
        return kth(large, k - gone)
    return split
```

If each split halves the list, you read n + n/2 + n/4 + ..., which is less than **2n** values.

For many places, sort once. If values still arrive, keep the k best in a heap.

For one book, you need one shelf, and not a tidy library. But with bad splitters, the shelf is nearly the whole library.

<!-- level: advanced -->

This is **quickselect**.

**Cost:** O(n) on average with random splitters, and O(n²) in the worst case. Say both. Sorting costs O(n log n).

**Going left, k stays.** Going right, take away everything that you leave behind: the smaller values *and* the splitter with its equals. To forget the splitter is the usual slip.

**Clarify in the round:** Is it the k-th smallest or the k-th largest? Does k begin at 1? Do equal values count one by one? In our code, they do: the second smallest of 3, 3, 7 is 3.

**A gift:** after a search for the k-th smallest inside *one* list, the smaller values all stand before it. They are not sorted, but often that is enough.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Quicksort](https://en.wikipedia.org/wiki/Quicksort), on Wikipedia: other ways to split, and the worst case.
- [Quickselect](https://en.wikipedia.org/wiki/Quickselect), on Wikipedia: the method of the second idea.
- The lesson "Sorting and exploring" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains merge sort. "The podium" in [Code Patterns](/pathways/code-patterns) finds the k best values with a heap.
