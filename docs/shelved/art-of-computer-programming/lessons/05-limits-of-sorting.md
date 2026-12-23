---
slug: limits-of-sorting
title: A limit, and a way round it
objectives:
- Use counting to show that some tasks need a minimum of steps
- Sort by position in place of comparison, and know when it pays
concepts:
- comparison-sort-bound
- sorting-without-comparing
exercises:
- key: comparison-sort-bound-recall-1
  concept: comparison-sort-bound
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many different cases can you tell apart with 5 yes-or-no questions?
  answer: 32
  tolerance: 0
  unit: cases
  reference_answer: 'Each question doubles the number: $2^5 = 32$.'
  difficulty: 1
- key: comparison-sort-bound-recall-2
  concept: comparison-sort-bound
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the bound of $\log_2(n!)$ comparisons tell you?
  options:
  - text: No sort that only compares can always need fewer
    correct: true
  - text: Every sort that only compares needs exactly that many
    note: Many need more. A lower bound is a floor, not a promise.
  - text: No sort of any kind can ever need fewer steps than this
    note: Methods that use the digits of the keys are not covered.
  reference_answer: It rules out all comparing methods at once, for the worst case.
  difficulty: 1
- key: comparison-sort-bound-apply-1
  concept: comparison-sort-bound
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Someone claims to sort any 5 different items with at most 6 comparisons. What do you say?
  options:
  - text: 'Impossible: 64 outcomes, but 120 orders'
    correct: true
  - text: 'Possible: 6 is more than the number of items'
    note: The number to beat is that of the orders, not of the items.
  - text: We cannot know this before we test the program
    note: Counting is enough. No program can do it.
  reference_answer: $2^6 = 64$ is less than $5! = 120$, so two different orders would get the same answers.
  difficulty: 2
- key: sorting-without-comparing-recall-1
  concept: sorting-without-comparing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the bound of $\log_2(n!)$ not apply to counting sort?
  options:
  - text: It never compares two items
    correct: true
  - text: It works only on small lists of items
    note: The size of the list does not matter. The range of the keys does.
  - text: It uses more memory, and that lifts the bound
    note: Memory is a price, but a comparing sort with much memory is still bound.
  reference_answer: The bound counts comparisons. Counting sort uses each key as a position.
  difficulty: 1
- key: sorting-without-comparing-recall-2
  concept: sorting-without-comparing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Radix sort begins with the last digit. What must each pass do?
  options:
  - text: Keep the order of items with equal digits
    correct: true
  - text: Compare the items that share the same digit
    note: No comparison is needed, and it would spoil the idea.
  - text: Start again from the original order of the list
    note: Then the work of the earlier passes would be lost.
  reference_answer: This property is called stability.
  difficulty: 1
- key: sorting-without-comparing-apply-1
  concept: sorting-without-comparing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: For which task does counting sort fit best?
  options:
  - text: A million exam marks from 0 to 100
    correct: true
  - text: Ten bank account numbers with 12 digits each
    note: It would need a trillion counters for ten numbers.
  - text: A thousand long words in dictionary order
    note: Words are not small whole numbers that could serve as positions.
  reference_answer: 'Many items and few possible keys: 101 counters are enough.'
  difficulty: 2
- key: sorting-without-comparing-connect-1
  concept: sorting-without-comparing
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A million different numbers of six digits are to be sorted. Any comparison sort may need over 18 million
    comparisons. What does radix sort with ten boxes need?
  options:
  - text: 6 passes, so 6 million moves into boxes
    correct: true
  - text: 20 passes, since $2^{20}$ is about a million
    note: This number belongs to comparisons. Here only the digits count.
  - text: 1 pass, since no two of them are compared
    note: One pass orders only one of the six digits.
  reference_answer: The two counts are of different things, so the 6 and the 18 million do not translate directly
    into time.
  difficulty: 3
- key: comparison-sort-bound-do-1
  concept: comparison-sort-bound
  kind: check
  dimension: application
  format: blanks
  prompt: Can 4 comparisons always sort 4 different items?
  text: There are {{24}} orders. 4 comparisons tell apart at most {{16}} cases. So you may need at least {{5}} comparisons.
  decoys:
  - '8'
  - '12'
  - '3'
  reference_answer: $2^4 = 16$ is less than 24, and $2^5 = 32$ is enough room.
  difficulty: 2
- key: comparison-sort-bound-do-2
  concept: comparison-sort-bound
  kind: check
  dimension: application
  format: sort
  prompt: Does counting the orders rule out the claim "This always sorts them"?
  groups:
    Ruled out:
    - 3 items, 2 comparisons
    - 5 items, 6 comparisons
    Not ruled out:
    - 3 items, 3 comparisons
    - 4 items, 5 comparisons
    - 5 items, 7 comparisons
  reference_answer: 'Compare $2^k$ with $n!$: 4 is less than 6, and 64 is less than 120.'
  difficulty: 2
- key: comparison-sort-bound-solve-3
  concept: comparison-sort-bound
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: How many comparisons do 6 items need? Find the wrong line and fix it.
  lines:
  - 6 items can stand in 720 orders.
  - Each comparison has two outcomes.
  - 9 comparisons are enough, as $2^9 = 512$.
  - So in the worst case you need at least 10.
  wrong: 2
  fix: 9 comparisons are too few, as $2^9 = 512$.
  decoys:
  - 9 comparisons are enough, as 9 is more than 6.
  - 10 comparisons are too few, as $2^{10} = 1024$.
  reference_answer: 512 is less than 720, but 1024 is not.
  difficulty: 2
- key: sorting-without-comparing-do-1
  concept: sorting-without-comparing
  kind: check
  dimension: application
  format: blanks
  prompt: Counting sort for the list [3, 1, 3, 0, 3, 1]. How often does each value occur?
  code: true
  text: |-
    counts[0] = {{1}}
    counts[1] = {{2}}
    counts[2] = {{0}}
    counts[3] = {{3}}
  decoys:
  - '6'
  - '4'
  reference_answer: 'Now write one 0, two 1s and three 3s: [0, 1, 1, 3, 3, 3].'
  difficulty: 2
- key: sorting-without-comparing-do-2
  concept: sorting-without-comparing
  kind: check
  dimension: application
  format: order
  prompt: Radix sort, beginning with the last digit. Put the stages in order.
  items:
  - 215, 321, 125, 311
  - 321, 311, 215, 125
  - 311, 215, 321, 125
  - 125, 215, 311, 321
  reference_answer: Sorted by the last digit, then by the middle one, then by the first. Equal digits keep their
    order.
  difficulty: 2
- key: sorting-without-comparing-solve-3
  concept: sorting-without-comparing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should sort whole numbers from 0 to k - 1. Find the wrong line and fix it.
  code: true
  lines:
  - 'def counting_sort(xs, k):'
  - '    counts = [0] * k'
  - '    for x in xs:'
  - '        counts[x] = 1'
  - '    out = []'
  - '    for v in range(k):'
  - '        out += [v] * counts[v]'
  - '    return out'
  wrong: 3
  fix: '        counts[x] += 1'
  decoys:
  - '        counts[x] += x'
  - '        counts[x] = x'
  reference_answer: With = 1, a value that occurs three times would come out only once.
  difficulty: 2
---

## Too many orders, too few answers {#comparison-sort-bound}
<!-- locator: Idea 1 -->
<!-- concept: comparison-sort-bound -->
<!-- level: beginner -->

Ana, Ben and Cleo have different heights. You want them in order, but you may only ask: "Who of these two is taller?"

There are 6 possible orders.

One question has two answers. So it can tell apart 2 cases. Two questions: 2 times 2, so 4 cases. Three questions: 8 cases.

With 6 orders, two questions cannot always be enough, however clever you are. You may need three.

Notice what happened. We did not test any method. We counted, and ruled out *all* methods at once, even those nobody has invented yet.

<!-- level: intermediate -->

Draw a sorting method as a **decision tree**: each comparison is a fork with two branches, and each leaf is a final order. With at most $k$ comparisons there are at most $2^k$ leaves. All $n!$ orders need their own leaf, so

$$2^k \ge n! \quad\text{or}\quad k \ge \log_2(n!)$$

- $n = 3$: 6 orders, at least 3 comparisons
- $n = 4$: 24 orders, at least 5
- $n = 5$: 120 orders, at least 7
- $n = 10$: 3,628,800 orders, at least 22

For large $n$, $\log_2(n!)$ is about $n \log_2 n - 1.44n$. So in the worst case, every sort that only compares needs on the order of $n \log n$ comparisons. Merge sort reaches that order, so there is not much left to gain.

<!-- level: advanced -->

A **lower bound** says "no method can do better". It does not promise that some method does as well. For 12 items the bound is 29, but it is known that 30 comparisons are needed.

Read the conditions with care. The bound is about the worst case, and about comparisons with two outcomes. On a list that is already in order, some methods finish after $n - 1$ comparisons. That is no contradiction. A similar bound of order $n \log n$ holds for the average over all orders.

Above all, the bound holds for methods that learn about the items *only* by comparing them. A method that looks into the items, at their digits for example, plays by other rules. An impossibility proof is often a good signpost: it tells you which assumption you have to give up.


## Pigeonholes {#sorting-without-comparing}
<!-- locator: Idea 2 -->
<!-- concept: sorting-without-comparing -->
<!-- level: beginner -->

A school has 300 cards, one per child, with ages from 6 to 11. Sort them by age!

Put up six boxes, one for each age. Take a card, read the age, drop it into its box. At the end, empty the boxes from left to right. Done.

You never asked "is this child older than that one?" You looked at each card once.

What about house numbers with two digits? Sort into ten boxes by the *last* digit, and collect. Then sort by the *first* digit, and collect again. Now all are in order.

<!-- level: intermediate -->

**Counting sort** needs keys that are whole numbers from 0 to $k - 1$. It counts how often each occurs:

```python
def counting_sort(xs, k):
    counts = [0] * k
    for x in xs:
        counts[x] += 1
    out = []
    for v in range(k):
        out += [v] * counts[v]
    return out
```

The work is about $n + k$ steps, with no comparison between items.

**Radix sort** goes digit by digit, starting with the last. Take 32, 17, 12, 37:

1. By the last digit: 32, 12, 17, 37
2. By the first digit: 12, 17, 32, 37

Each pass must be **stable**: cards that go into the same box keep their order. In step 2, 32 and 37 share a box, and they come out right only because step 1 had already ordered them.

<!-- level: advanced -->

This does not break the lower bound. The bound is about comparing, and here a key is used as an *address*.

There is a price. Counting sort needs a box for every possible key. To sort five numbers below a billion, it would set up a billion counters. Radix sort avoids this, but needs one pass for each digit. And $n$ different keys need at least about $\log_2 n$ bits each, so "linear time" hides an assumption: that keys are short, and that the machine handles a whole digit in one step.

In practice the numbers decide. Radix sort can be excellent for many short keys, such as 32-bit integers. For general objects, long texts or an unusual order, a comparison sort is more flexible, as it only needs an answer to "which comes first?".


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Lower bound for comparison-based sorting](https://opendatastructures.org/ods-python/11_1_Comparison_Based_Sorti.html), in Open Data Structures by Pat Morin.
- [Counting sort and radix sort](https://opendatastructures.org/ods-python/11_2_Counting_Sort_Radix_So.html), in the same open textbook.
