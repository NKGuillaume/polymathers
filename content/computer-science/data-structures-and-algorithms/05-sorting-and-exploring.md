---
slug: sorting-and-exploring
title: Sorting and exploring
objectives:
- Merge two sorted lists and explain why merge sort is O(n log n)
- Find the fewest steps between two points of a graph
concepts:
- merge-sort
- breadth-first-search
exercises:
- key: merge-sort-recall-1
  concept: merge-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the base case of merge sort?
  options:
  - text: A list with at most one item
    correct: true
  - text: A list that is found to be sorted
    note: The basic version does not check this. It splits until one item is left.
  - text: A list with two equal halves
    note: Equal halves still have to be sorted and merged.
  reference_answer: One item is always in order, so nothing is left to do.
  difficulty: 1
- key: merge-sort-recall-2
  concept: merge-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When you merge two sorted lists, what do you compare at each step?
  options:
  - text: The first remaining item of each list
    correct: true
  - text: Every item of one list with the other
    note: That would be much more work, and is not needed since both are in order.
  - text: The last item of each with the first
    note: The smallest remaining item can only be at a front.
  reference_answer: The smaller of the two fronts is the next item of the result.
  difficulty: 1
- key: merge-sort-apply-1
  concept: merge-sort
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You split a list of 16 items in half again and again until each piece has one item. How many rounds of
    splitting is that?
  answer: 4
  tolerance: 0
  reference_answer: '16, 8, 4, 2, 1: four halvings. So there are also four rounds of merging.'
  difficulty: 2
- key: breadth-first-search-recall-1
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which nodes does breadth-first search visit first?
  options:
  - text: Those with the fewest steps from the start
    correct: true
  - text: Those with the most links to other nodes
    note: The number of links plays no part in the order.
  - text: Those at the end of the first long path
    note: That would be depth-first search.
  reference_answer: 'It goes outwards ring by ring: one step, then two, then three.'
  difficulty: 1
- key: breadth-first-search-recall-2
  concept: breadth-first-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the search keep a record of the nodes it has seen?
  options:
  - text: To avoid going round in circles
    correct: true
  - text: To print the nodes in sorted order
    note: The record is for checking, not for sorting.
  - text: To make the graph smaller each time
    note: The graph itself does not change.
  reference_answer: Without the record, two linked nodes would keep adding each other.
  difficulty: 1
- key: breadth-first-search-apply-1
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a social network, Ana knows Ben and Cleo. Ben knows Dev, Cleo knows Dev, and Dev knows Eli. How many
    steps is it from Ana to Eli?
  answer: 3
  tolerance: 0
  reference_answer: 'Ana, Ben (or Cleo), Dev, Eli: three links. There is no shorter way.'
  difficulty: 2
- key: breadth-first-search-connect-1
  concept: breadth-first-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You replace the queue in a breadth-first search with a heap ordered by distance. What can it now handle?
  options:
  - text: Roads of different lengths
    correct: true
  - text: Graphs that contain circles
    note: The record of seen nodes takes care of circles, with a queue as well.
  - text: Graphs that are not connected
    note: No change of queue can reach a node without a path.
  reference_answer: Taking the nearest node next is the idea behind Dijkstra's algorithm.
  difficulty: 3
- key: merge-sort-do-1
  concept: merge-sort
  kind: check
  dimension: application
  format: order
  prompt: Merge the sorted piles 1, 4 and 2, 3. Put the steps in order.
  items:
  - Compare 1 and 2, take 1
  - Compare 4 and 2, take 2
  - Compare 4 and 3, take 3
  - One pile is empty, so take the 4
  reference_answer: Only the front items are ever compared.
  difficulty: 2
- key: merge-sort-do-2
  concept: merge-sort
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the list is split into two halves. The program should print [8, 3] [5, 1].
  code: true
  text: |-
    xs = [8, 3, 5, 1]
    mid = len(xs) {{//}} 2
    left = xs[{{:mid}}]
    right = xs[{{mid:}}]
    print(left, right)
  decoys:
  - /
  - mid
  - '0'
  reference_answer: '`//` gives a whole number, which an index has to be. The first half stops before `mid`, and
    the second starts there.'
  difficulty: 2
- key: merge-sort-solve-3
  concept: merge-sort
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This merges two sorted lists. It should print [1, 2, 3, 9], but the 9 is missing. Find the line to fix.
  code: true
  lines:
  - 'def merge(a, b):'
  - '    out = []'
  - '    while a and b:'
  - '        out.append(a.pop(0) if a[0] <= b[0] else b.pop(0))'
  - '    return out'
  - print(merge([1, 9], [2, 3]))
  wrong: 4
  fix: '    return out + a + b'
  decoys:
  - '    return out + a[1:] + b'
  - '    return a + b + out'
  reference_answer: When one list is empty, the rest of the other is still waiting. (`pop(0)` keeps this short.
    For long lists, use indexes instead.)
  difficulty: 3
- key: breadth-first-search-do-1
  concept: breadth-first-search
  kind: check
  dimension: application
  format: order
  prompt: A links to B and C. B links to D. Put the nodes in the order of a breadth-first search from A, if B is
    queued before C.
  items:
  - A
  - B
  - C
  - D
  reference_answer: First the start, then everything one step away, then everything two steps away.
  difficulty: 2
- key: breadth-first-search-do-2
  concept: breadth-first-search
  kind: check
  dimension: application
  format: sort
  prompt: Breadth-first or depth-first?
  groups:
    Breadth-first:
    - Uses a queue
    - Finds the fewest steps
    - Goes outwards ring by ring
    Depth-first:
    - Uses a stack
    - Follows one path to its end
  reference_answer: The only change in the code is which waiting node is taken next.
  difficulty: 2
- key: breadth-first-search-solve-3
  concept: breadth-first-search
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: This prints the nodes ring by ring. Fill the gaps so that it prints A B C D.
  code: true
  text: |-
    from collections import deque
    graph = {"A": ["B", "C"], "B": ["A", "D"], "C": ["D"], "D": []}
    q = deque(["A"])
    seen = {"A"}
    while q:
        node = q.{{popleft}}()
        print(node, end=" ")
        for n in graph[node]:
            if n not in {{seen}}: seen.{{add}}(n); q.append(n)
  decoys:
  - pop
  - graph
  - remove
  reference_answer: The queue gives the node that has waited longest. The record of seen nodes stops A and B from
    calling each other for ever.
  difficulty: 3
- key: merge-sort-distinguish-1
  concept: merge-sort
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Both halve a problem. Is each statement about merge sort or about binary search?
  groups:
    Merge sort:
    - Works on both halves
    - Accepts items in any order
    - Takes about n log n steps
    Binary search:
    - Throws one half away
    - Needs sorted input
    - Takes about log n steps
  replies:
  - piece: Works on both halves
    note: Every item has to end up in the result, so no half can be dropped.
  - piece: Accepts items in any order
    note: Sorting is what it is for. Searching by halves fails on a shuffled list.
  - piece: Takes about n log n steps
    note: There are about log n levels, and each one handles all n items.
  - piece: Throws one half away
    note: One comparison shows which half cannot hold the target.
  - piece: Needs sorted input
    note: Without order, the middle item says nothing about either half.
  - piece: Takes about log n steps
    note: Only one item is checked for each halving.
  reference_answer: Binary search needs sorted data and throws one half away. Merge sort makes sorted data and has
    to work on both halves.
  difficulty: 3
- key: merge-sort-transfer-1
  concept: merge-sort
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Two servers each keep a log sorted by time, with 500 and 700 lines. You merge them into one. What is the
    largest number of time comparisons this can need?
  answer: 1199
  tolerance: 0
  unit: comparisons
  reference_answer: 'Each comparison writes one line. The last line needs no comparison, since one log is empty
    by then: 1,200 - 1.'
  difficulty: 3
- key: breadth-first-search-distinguish-1
  concept: breadth-first-search
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In this graph A links to B and C, B links to D, and C links to E. Which visiting order from A is breadth-first
    and could never be depth-first?
  options:
  - text: A, B, D, C, E
    note: This runs down to D before it looks at C. That is depth-first.
  - text: A, C, E, B, D
    note: This follows C to its end first, which is depth-first too.
  - text: A, B, D, E, C
    note: E is reached only through C, so it cannot come before C in either search.
  - text: A, B, C, D, E
    correct: true
  reference_answer: Breadth-first finishes all nodes one step away before any node two steps away. Depth-first follows
    B to D, or C to E, before going back.
  difficulty: 3
---

## Two sorted piles make one {#merge-sort}
<!-- locator: Idea 1 -->
<!-- concept: merge-sort -->
<!-- level: beginner -->

You have two piles of exam papers. Each pile is already in order by name.

To make one pile, look only at the two top papers. Take the one that comes first. Look again. Take again. You never have to search inside a pile.

But where do sorted piles come from? Split a messy pile in two, and split again, until each pile has one paper. One paper is always in order! Then join the small piles, two at a time, until there is only one.

That is **merge sort**.

<!-- level: intermediate -->

Merge sort is recursive. The base case is a list with 0 or 1 items.

```python
def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]

def merge_sort(xs):
    if len(xs) <= 1:
        return xs
    mid = len(xs) // 2
    return merge(merge_sort(xs[:mid]), merge_sort(xs[mid:]))

print(merge_sort([5, 2, 9, 1]))  # [1, 2, 5, 9]
```

Halving n items takes about log₂ n levels, and each level merges n items. Together: O(n log n).

<!-- level: advanced -->

No sort that works only by comparing items can beat O(n log n) in the worst case. There are n! possible orders, and each comparison at best halves what is left. Counting sort and radix sort avoid the limit by using the digits of the keys.

The `<=` makes the sort **stable**: equal items keep their order. So you can sort by name, then by city, and people in one city stay sorted by name.

Merge sort needs O(n) extra memory. Quicksort usually needs far less and is fast in practice, but has an O(n²) worst case. Python's built-in sort is stable, never worse than O(n log n), and makes use of runs that are already in order. In daily work, use the built-in one.


## Ripples on a pond {#breadth-first-search}
<!-- locator: Idea 2 -->
<!-- concept: breadth-first-search -->
<!-- level: beginner -->

Drop a stone into a pond. The ring grows evenly: first the near water moves, then the water further out.

Now think of a map of metro stations. Which stations can I reach in one stop? And in two? And in three? If you ask in this order, the first time you meet the goal, you have the way with the fewest stops.

One more rule: put a tick on each station you have seen. Otherwise you go round in circles for ever.

This is **breadth-first search**.

<!-- level: intermediate -->

A **graph** has **nodes** and **edges** that link them. A dictionary of lists stores it well: each node with its neighbours. Breadth-first search (BFS) needs a queue, and a record of the nodes it has seen.

```python
from collections import deque

def steps(graph, start, goal):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()
        if node == goal:
            return dist[node]
        for n in graph[node]:
            if n not in dist:
                dist[n] = dist[node] + 1
                q.append(n)

g = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": ["E"], "E": []}
print(steps(g, "A", "E"))  # 3
```

It looks at each node and each edge at most once: O(nodes + edges).

<!-- level: advanced -->

Swap the queue for a stack, and you get **depth-first search**: follow one path to its end, then back up. It finds *a* path, not the shortest. But it is the natural tool for detecting cycles and for putting tasks in an order that respects their dependencies.

BFS counts steps. If edges have different lengths, fewest steps and shortest distance are not the same. **Dijkstra's algorithm** then replaces the queue with a priority queue, and always goes on from the node nearest to the start. It needs edge lengths that are not negative.

Mark a node when it is *added* to the queue, not when it is taken out. Otherwise the same node can be queued many times.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sorting Algorithms](https://opendatastructures.org/ods-python/11_Sorting_Algorithms.html), in Open Data Structures.
- [Graphs](https://opendatastructures.org/ods-python/12_Graphs.html), in Open Data Structures.
