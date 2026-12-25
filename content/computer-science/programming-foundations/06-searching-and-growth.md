---
slug: searching-and-growth
title: Searching, and how work grows
objectives:
- Carry out a binary search and say why the data must be sorted
- Compare two algorithms by their growth, not their speed on one machine
concepts:
- binary-search
- big-o
exercises:
- key: binary-search-recall-1
  concept: binary-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does binary search do at each step?
  options:
  - text: Checks the middle and drops one half
    correct: true
  - text: Checks the first item and moves on by one
    note: That is linear search.
  - text: Sorts one half of the list
    note: It never moves items. The list must already be sorted.
  reference_answer: One comparison with the middle item rules out half of what is left.
  difficulty: 1
- key: binary-search-recall-2
  concept: binary-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You run binary search on an unsorted list. What happens?
  options:
  - text: It may miss an item that is there
    correct: true
  - text: Python reports an error
    note: Nothing checks the order, so there is no error to warn you.
  - text: It works, but more slowly
    note: It may discard the half that holds the target, so the answer itself can be wrong.
  reference_answer: The halving logic relies on order. Without it, the search can throw away the half that contains
    the target.
  difficulty: 1
- key: binary-search-apply-1
  concept: binary-search
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    You search this list for 31 with the method above. Which value is checked second?

    `[3, 8, 14, 20, 27, 31, 45]`
  options:
  - text: '31'
    correct: true
  - text: '20'
    note: 20 is the middle of the whole list, so it is checked first.
  - text: '27'
    note: 27 is the first item in the remaining half, but the search checks the middle one.
  reference_answer: The middle is 20, which is too small. The right half is [27, 31, 45], and its middle is 31.
  difficulty: 2
- key: binary-search-apply-2
  concept: binary-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: At most how many items does binary search check in a sorted list of 1,000 items?
  answer: 10
  tolerance: 0
  reference_answer: Halving 1,000 again and again leaves 500, 250, 125, 62, 31, 15, 7, 3, 1. The first check and
    nine more make 10. In general $2^{10} = 1024$ is the first power of 2 above 1,000.
  difficulty: 3
- key: big-o-recall-1
  concept: big-o
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does Big O describe?
  options:
  - text: How work grows with input size
    correct: true
  - text: How many seconds a program takes
    note: Seconds depend on the machine. Big O leaves the machine out.
  - text: How long the code is
    note: Short code can do a great deal of work, and long code very little.
  reference_answer: Big O keeps the shape of the growth and drops constant factors.
  difficulty: 1
- key: big-o-recall-2
  concept: big-o
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these grows most slowly as $n$ gets large?
  options:
  - text: $O(\log n)$
    correct: true
  - text: $O(n)$
    note: This doubles when the input doubles, while a logarithm goes up by only one step.
  - text: $O(n^2)$
    note: This goes up four times when the input doubles. It is the fastest-growing one here.
  reference_answer: A logarithm rises by a fixed step each time the input doubles.
  difficulty: 1
- key: big-o-apply-1
  concept: big-o
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An $O(n^2)$ program takes 3 seconds on 1,000 items. Roughly how many seconds will it take on 4,000 items?
  answer: 48
  tolerance: 0.5
  unit: seconds
  reference_answer: 'The input is 4 times larger, so the work is about $4^2 = 16$ times larger: 3 × 16 = 48 seconds.'
  difficulty: 2
- key: big-o-apply-2
  concept: big-o
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What is the growth of this function, where `items` is a list of length $n$?

    ```python
    def has_repeat(items):
        for i in range(len(items)):
            if items[i] in items[i + 1:]:
                return True
        return False
    ```
  options:
  - text: $O(n^2)$
    correct: true
  - text: $O(n)$
    note: 'There is one visible loop, but `in` on a list searches it item by item: a loop inside the loop.'
  - text: $O(\log n)$
    note: Nothing is halved here. In the worst case every pair is compared.
  reference_answer: Searching the rest of the list takes up to $n$ steps, and it is done up to $n$ times. A set
    would bring this down to $O(n)$.
  difficulty: 3
- key: big-o-connect-1
  concept: big-o
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You must check 100,000 names against a list of 100,000 members that never changes. Which plan does the
    least work?
  options:
  - text: Put the members in a dictionary, then look up each name
    correct: true
  - text: Search the member list from the start for each name
    note: That is up to 100,000 × 100,000 steps, or ten billion.
  - text: Sort the member list again before each binary search
    note: The searches are quick, but the data never changes, so sorting it 100,000 times is wasted work.
  reference_answer: 'Building the dictionary takes one pass, and each lookup is about constant time: roughly 200,000
    steps in all. Sorting once and then using binary search would also be good.'
  difficulty: 3
- key: binary-search-do-1
  concept: binary-search
  kind: check
  dimension: application
  format: order
  prompt: You look for 70 in a sorted list from 1 to 100. Put the steps in order.
  items:
  - Look at the middle, 50
  - 70 is bigger, so forget the left half
  - Look at the middle of what is left, 75
  - 70 is smaller, so forget the right part
  - Keep halving until you land on 70
  reference_answer: Every look throws away half of what is left.
  difficulty: 2
- key: binary-search-do-2
  concept: binary-search
  kind: check
  dimension: application
  format: sort
  prompt: Can binary search be used on each of these?
  groups:
    'Yes':
    - Names in alphabetical order
    - Page numbers in a book
    - Prices from low to high
    'No':
    - A shuffled pack of cards
    - Songs in the order you added them
  reference_answer: It works only when the list is in order of the thing you search by. Otherwise the middle tells
    you nothing.
  difficulty: 2
- key: binary-search-solve-3
  concept: binary-search
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The search should drop the left half when the middle is too small. It gets stuck instead. Find the line
    to fix.
  code: true
  lines:
  - 'while low <= high:'
  - '    mid = (low + high) // 2'
  - '    if items[mid] == target:'
  - '        return mid'
  - '    if items[mid] < target:'
  - '        low = mid'
  - '    else:'
  - '        high = mid - 1'
  wrong: 5
  fix: '        low = mid + 1'
  decoys:
  - '        low = mid - 1'
  - '        high = mid + 1'
  reference_answer: '`mid` has already been checked, so skip past it. With `low = mid`, the range can stop shrinking
    and the loop never ends.'
  difficulty: 2
- key: big-o-do-1
  concept: big-o
  kind: check
  dimension: application
  format: sort
  prompt: You double the amount of data. How much more work is each job?
  groups:
    About the same:
    - Opening a locker by its number
    One more step:
    - Binary search in a sorted list
    About double:
    - Reading every name on a list
  reference_answer: These are $O(1)$, $O(\log n)$ and $O(n)$.
  difficulty: 2
- key: big-o-do-2
  concept: big-o
  kind: check
  dimension: application
  format: order
  prompt: Put these in order, from the slowest growing to the fastest growing.
  items:
  - $O(1)$
  - $O(\log n)$
  - $O(n)$
  - $O(n^2)$
  reference_answer: Constant, one more step per doubling, double, then four times as much.
  difficulty: 2
- key: big-o-solve-3
  concept: big-o
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the reasoning about a loop inside a loop.
  text: The outer loop runs n times. For each turn, the inner loop runs {{n times}}. Together that is {{$O(n^2)$}}.
    Double the data and the work grows {{four times}}.
  decoys:
  - once
  - $O(n)$
  - two times
  reference_answer: n turns of n steps is n × n. Doubling n gives 2 × 2 = 4 times the work.
  difficulty: 2
- key: binary-search-distinguish-1
  concept: binary-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In which case is checking the items one by one the better choice than sorting and then using binary search?
  options:
  - text: An unsorted list, searched only once
    correct: true
  - text: A sorted list, searched only once
    note: The list is already sorted, so binary search costs nothing extra and checks far fewer items.
  - text: An unsorted list, searched all day
    note: One sort is paid once and then every later search is short.
  - text: A sorted list, searched all day
    note: This is where binary search is at its best.
  reference_answer: Binary search needs sorted data, and sorting costs more than one pass. It pays off only when
    the same data is searched many times.
  difficulty: 3
- key: big-o-distinguish-1
  concept: big-o
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Here `items` has length $n$. How does the work of each piece grow?
  groups:
    $O(1)$:
    - '`items[len(items) // 2]`'
    $O(n)$:
    - '`max(items) - min(items)`'
    - '`for x in items: print(x)`, twice in a row'
    $O(n^2)$:
    - '`[x for x in items if items.count(x) > 1]`'
    - '`for a in items: for b in items: print(a, b)`'
  replies:
  - piece: '`items[len(items) // 2]`'
    note: The length is stored and an index is computed, so the size of the list does not matter.
  - piece: '`max(items) - min(items)`'
    note: Each of the two looks at every item once. Two passes are still $O(n)$.
  - piece: '`for x in items: print(x)`, twice in a row'
    note: The second loop starts after the first ends, so the work is $n + n$, not $n \times n$.
  - piece: '`[x for x in items if items.count(x) > 1]`'
    note: '`count` walks the whole list, and it is called once for every item.'
  - piece: '`for a in items: for b in items: print(a, b)`'
    note: For every `a` the inner loop runs through all items again.
  reference_answer: Loops one after another add up and stay $O(n)$. A loop inside a loop multiplies, also when the
    inner loop is hidden in a call such as `count`.
  difficulty: 3
- key: big-o-transfer-1
  concept: big-o
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: In a chess league everyone plays everyone else once. With 40 players that is 780 games. About how many
    games are there with 80 players?
  options:
  - text: About 1,560
    note: This doubles the games. Each new player meets all the others, so games grow faster than players.
  - text: About 6,400
    note: This is $80 \times 80$. It counts each game twice and lets people play themselves.
  - text: About 3,160
    correct: true
  - text: About 820
    note: This adds 40 to the old count. Each of the 40 new players brings many games, not one.
  reference_answer: 'The number of pairs is $n(n - 1) / 2$, which grows as $n^2$. Twice the players gives about
    four times the games: 3,160.'
  difficulty: 3
---

## Throw half away {#binary-search}
<!-- locator: Idea 1 -->
<!-- concept: binary-search -->
<!-- level: beginner -->

I am thinking of a number from 1 to 100. You guess 50 and I say "higher". You have just ruled out half of the numbers with one question.

Guess 75, then 87, and so on. You will always have it within 7 guesses.

Binary search does this with a sorted list. Look in the middle. If the target is bigger, forget the left half. If it is smaller, forget the right half. Repeat.

It works only because the list is in order. In a shuffled list, the middle item tells you nothing about the rest.

<!-- level: intermediate -->

Keep two positions, `low` and `high`, that mark where the target could still be:

```python
def find(items, target):
    low, high = 0, len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        if items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

Each pass halves what is left. A million items need at most 20 checks, since $2^{20}$ is just over a million. Checking one by one could take a million.

The list must be sorted. On unsorted data the function still returns something. It is just sometimes wrong, which is worse than an error.

<!-- level: advanced -->

The invariant is: "if the target is in the list, its index is between `low` and `high`". Each update keeps it true, and the interval always shrinks, so when it is empty the target is absent.

The details are easy to get wrong. Writing `low = mid` in place of `mid + 1` can loop for ever once two items remain. In languages with fixed-size integers, `(low + high) / 2` can overflow. That bug sat in Java's standard library for years.

The idea reaches far beyond lists. Whenever a yes or no question flips exactly once along a range, you can binary search it: the first broken version in a history of commits, or the smallest server that copes with a load.

Sorting first costs more than one straight search, so binary search pays off when you search the same data many times.


## What happens when the input doubles? {#big-o}
<!-- locator: Idea 2 -->
<!-- concept: big-o -->
<!-- level: beginner -->

Two people look for a name. One reads the phone book from the first page. The other opens it in the middle and halves it each time.

For ten names, who cares? For ten million, one is done in 24 looks and the other may need all ten million.

Big O asks one question: **if I double the data, what happens to the work?**

- It stays the same: $O(1)$
- It goes up by one step: $O(\log n)$
- It doubles: $O(n)$
- It goes up four times: $O(n^2)$

<!-- level: intermediate -->

Count steps as a function of the input size $n$, then keep only the part that grows fastest. $3n^2 + 10n + 5$ becomes $O(n^2)$. For large $n$ the rest hardly matters.

To read the growth from code:

- A loop over the data is $O(n)$.
- A loop inside a loop, both over the data, is $O(n^2)$.
- Halving the problem each time is $O(\log n)$.
- One loop after another is $O(n) + O(n)$, which is still $O(n)$.

For $n = 1{,}000$ that is about 10 steps for $\log n$, 1,000 for $n$, and 1,000,000 for $n^2$.

Big O does not say which program is faster on small inputs. It says which one will still cope when the input grows.

<!-- level: advanced -->

Formally, $f(n)$ is $O(g(n))$ if there are constants $c$ and $n_0$ with $f(n) \le c\,g(n)$ for all $n \ge n_0$. It is an upper bound, so an $O(n)$ algorithm is also $O(n^2)$. When people mean "grows exactly like this", the precise symbol is $\Theta$.

Always ask: which case? Quicksort is $O(n \log n)$ on average and $O(n^2)$ at worst. **Amortised** cost spreads a rare expensive step over many cheap ones: that is why appending to a Python list counts as $O(1)$, though it sometimes copies everything.

Hidden loops catch experienced programmers. `x in items` is $O(n)$ for a list, so using it inside a loop is $O(n^2)$ although you see only one `for`. And constants do matter in practice: many library sorts switch to simple insertion sort for short stretches.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: practice reading and timing small programs.
- [Open Data Structures](https://opendatastructures.org/) by Pat Morin: a free textbook, with Big O in chapter 1.
