---
slug: trees-and-heaps
title: Trees and heaps
objectives:
- Insert into a binary search tree and find a key
- Use a heap whenever you keep needing the smallest item
concepts:
- binary-search-trees
- heaps
exercises:
- key: binary-search-trees-recall-1
  concept: binary-search-trees
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a binary search tree with 40 at the top, where is 55?
  options:
  - text: Somewhere in the right branch
    correct: true
  - text: Somewhere in the left branch
    note: Only keys smaller than 40 go there.
  - text: In either one, by order of arrival
    note: Arrival shapes the tree, but larger keys always go right.
  reference_answer: Larger keys are on the right, at every node.
  difficulty: 1
- key: binary-search-trees-recall-2
  concept: binary-search-trees
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a search in a binary search tree slow?
  options:
  - text: A tree that has grown into a long chain
    correct: true
  - text: A tree whose keys are very large numbers
    note: The size of a number hardly changes the cost of comparing.
  - text: A tree with equal numbers on both sides
    note: That is the good case. It keeps the tree flat.
  reference_answer: The cost follows the height, and in a chain the height is the number of keys.
  difficulty: 1
- key: binary-search-trees-apply-1
  concept: binary-search-trees
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You insert 50, 30, 70, 60 and 80 in this order. Which keys do you compare with while searching for 60?
  options:
  - text: 50, then 70, then 60
    correct: true
  - text: 50, then 30, then 70, then 60
    note: 60 is larger than 50, so the left branch with 30 is never visited.
  - text: 50, then 70, then 80, then 60
    note: 60 is smaller than 70, so you go left there, not to 80.
  reference_answer: Right at 50, left at 70, and there is 60.
  difficulty: 2
- key: heaps-recall-1
  concept: heaps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a min-heap promise?
  options:
  - text: The smallest item is at the top
    correct: true
  - text: All the items are in sorted order
    note: Only the top is certain. The rest is loosely ordered.
  - text: The oldest item is at the top
    note: That is a queue. A heap goes by value.
  reference_answer: It promises just enough to hand out the next smallest quickly.
  difficulty: 1
- key: heaps-recall-2
  concept: heaps
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How is a heap usually stored?
  options:
  - text: In a list, with positions as links
    correct: true
  - text: In a chain, with each node linking on
    note: Children are found from the index, so no links are needed.
  - text: In a hash table, with keys as slots
    note: Hashing would lose the order between parents and children.
  reference_answer: The children of index `i` are at `2*i + 1` and `2*i + 2`.
  difficulty: 1
- key: heaps-apply-1
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    import heapq
    h = [4, 9, 2, 7]
    heapq.heapify(h)
    heapq.heappop(h)
    heapq.heappush(h, 5)
    print(heapq.heappop(h))
    ```
  options:
  - text: '4'
    correct: true
  - text: '2'
    note: 2 was the smallest, but the first pop already removed it.
  - text: '5'
    note: 5 was added last, but a heap goes by value, and 4 is smaller.
  reference_answer: The first pop removes 2. Of 4, 5, 7 and 9, the smallest is 4.
  difficulty: 2
- key: heaps-connect-1
  concept: heaps
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program must print all bookings between 3 pm and 5 pm, again and again, while bookings are added. Heap
    or balanced search tree?
  options:
  - text: A search tree, as it can walk a range in order
    correct: true
  - text: A heap, as it always knows the smallest booking
    note: That gives only the very first booking, not a range.
  - text: A heap, as its list of items is always sorted
    note: Only the top is certain. The rest is loosely ordered.
  reference_answer: A tree goes down to 3 pm and reads on until 5 pm. A heap only knows its top.
  difficulty: 3
- key: binary-search-trees-do-1
  concept: binary-search-trees
  kind: check
  dimension: application
  format: sort
  prompt: The tree has 50 at the top. Where does each number go?
  groups:
    Left branch:
    - '12'
    - '49'
    - '30'
    Right branch:
    - '51'
    - '99'
  reference_answer: Smaller to the left, larger to the right. How much smaller does not matter.
  difficulty: 2
- key: binary-search-trees-do-2
  concept: binary-search-trees
  kind: check
  dimension: application
  format: order
  prompt: The tree has 40 at the top. On its right is 60, and to the left of 60 is 45. Put the search for 45 in
    order.
  items:
  - 'Compare 45 with 40: it is larger'
  - Go right, to 60
  - 'Compare 45 with 60: it is smaller'
  - Go left, to 45
  - 'Compare 45 with 45: found'
  reference_answer: Each comparison rules out a whole branch.
  difficulty: 2
- key: binary-search-trees-solve-3
  concept: binary-search-trees
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: This looks for a key in a binary search tree. Fill the gaps so that it prints True False.
  code: true
  text: |-
    tree = {"key": 8, "left": {"key": 3, "left": None, "right": None}, "right": None}
    def has(node, key):
        if node is None: return {{False}}
        if key == node["key"]: return {{True}}
        side = "left" if key {{<}} node["key"] else "right"
        return has(node[side], key)
    print(has(tree, 3), has(tree, 9))
  decoys:
  - '>'
  - node
  - key
  reference_answer: An empty branch means that the key is not there. Smaller keys are on the left.
  difficulty: 3
- key: heaps-do-1
  concept: heaps
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the program prints 2, the smallest number.
  code: true
  text: |-
    import heapq
    h = []
    for n in [7, 2, 5]:
        heapq.{{heappush}}(h, n)
    print(heapq.{{heappop}}(h))
  decoys:
  - append
  - popleft
  - sort
  reference_answer: '`heappush` keeps the smallest item at the top, and `heappop` takes it off.'
  difficulty: 2
- key: heaps-do-2
  concept: heaps
  kind: check
  dimension: application
  format: sort
  prompt: Which task is a good fit for a heap?
  groups:
    Good fit:
    - Always treat the most urgent patient next
    - Keep only the 10 best scores
    Poor fit:
    - Look up a customer by e-mail address
    - Serve people in the order in which they came
  reference_answer: A heap is for "who is next by value?". Lookups want a hash table, and order of arrival wants
    a queue.
  difficulty: 2
- key: heaps-solve-3
  concept: heaps
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The most urgent task has the smallest number, so "fire" should be printed. Find the line to fix.
  code: true
  lines:
  - import heapq
  - tasks = []
  - heapq.heappush(tasks, (3, "tidy up"))
  - heapq.heappush(tasks, (1, "fire"))
  - heapq.heappush(tasks, (2, "phone"))
  - urgent = tasks.pop()
  - print(urgent[1])
  wrong: 5
  fix: urgent = heapq.heappop(tasks)
  decoys:
  - urgent = tasks[2]
  - urgent = max(tasks)
  reference_answer: '`tasks.pop()` takes the last item of the list, which can be any of the larger ones. `heappop`
    takes the top.'
  difficulty: 3
- key: binary-search-trees-distinguish-1
  concept: binary-search-trees
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is each statement true of a binary search tree or of a min-heap?
  groups:
    Binary search tree:
    - Everything in the left branch is smaller
    - Left, node, right gives sorted order
    - A search for 37 follows one path down
    Min-heap:
    - A parent is never larger than its children
    - The smallest item is always at the top
  replies:
  - piece: Everything in the left branch is smaller
    note: A heap says nothing about left against right.
  - piece: Left, node, right gives sorted order
    note: This works because of the left and right rule, which a heap does not have.
  - piece: A search for 37 follows one path down
    note: In a heap, 37 may be under either child, so both sides may need a look.
  - piece: A parent is never larger than its children
    note: In a search tree the left child is smaller than its parent.
  - piece: The smallest item is always at the top
    note: In a search tree the smallest sits at the far left, not at the top.
  reference_answer: A search tree orders left against right. A heap only orders parent against child.
  difficulty: 3
- key: binary-search-trees-transfer-1
  concept: binary-search-trees
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Ferry departure hours are kept in a binary search tree. Fill the gaps so that it prints `14`, the first
    departure at hour 13 or later.
  code: true
  text: |-
    def node(key, left=None, right=None):
        return {"key": key, "left": left, "right": right}

    tree = node(12, node(9), node(17, node(14), node(20)))

    def next_ferry(at, hour):
        best = None
        while at:
            if at["key"] >= hour:
                best = at["key"]
                at = at[{{"left"}}]
            else:
                at = at[{{"right"}}]
        return {{best}}

    print(next_ferry(tree, 13))
  decoys:
  - '"key"'
  - at
  - hour
  replies:
  - piece: '"key"'
    note: That gives a number, not the next node to visit.
  - piece: at
    note: The loop ends when `at` is `None`, so returning it gives nothing.
  - piece: hour
    note: That is the hour asked about, not a departure.
  reference_answer: A departure that is late enough is remembered, and the search then goes left for an earlier
    one. One that is too early sends the search right.
  difficulty: 3
- key: heaps-distinguish-1
  concept: heaps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: |-
    What does this print?

    ```python
    import heapq
    h = []
    for n in [5, 1, 8, 3]:
        heapq.heappush(h, n)
    print(h)
    ```
  options:
  - text: '`[1, 3, 5, 8]`'
    note: That is a fully sorted list. A heap does less work than sorting.
  - text: '`[5, 1, 8, 3]`'
    note: That is the order of arrival. Each push moves a smaller item up.
  - text: '`[1, 3, 8, 5]`'
    correct: true
  - text: '`[8, 5, 3, 1]`'
    note: This would put the largest on top. `heapq` keeps the smallest there.
  reference_answer: A heap is not a sorted list. It only promises that no parent is larger than its children, so
    8 may stand before 5.
  difficulty: 3
- key: heaps-transfer-1
  concept: heaps
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Ropes are tied together two at a time, and each knot job costs the combined length. Always tie the two
    shortest. Fill the gaps so that the total cost printed is `29`.
  code: true
  text: |-
    import heapq
    ropes = [4, 3, 2, 6]
    heapq.heapify(ropes)
    total = 0
    while len(ropes) > 1:
        a = heapq.heappop(ropes)
        b = heapq.{{heappop}}(ropes)
        joined = {{a + b}}
        total = total + joined
        heapq.{{heappush}}(ropes, joined)
    print(total)
  decoys:
  - max(a, b)
  - a * b
  - heapify
  replies:
  - piece: max(a, b)
    note: Tying ropes adds their lengths. This loses one of them.
  - piece: a * b
    note: The new rope is as long as both together, not their product.
  - piece: heapify
    note: '`heapify` only rearranges a list. It takes one argument and adds or removes nothing.'
  reference_answer: The two shortest ropes are needed at every step, and the new rope goes back among the others.
    A heap does both cheaply.
  difficulty: 3
---

## Left for smaller, right for larger {#binary-search-trees}
<!-- locator: Idea 1 -->
<!-- concept: binary-search-trees -->
<!-- level: beginner -->

You play a game: guess my number. At each try I say "smaller" or "larger". You never go back to numbers that are already ruled out.

A **binary search tree** has this game built in. At the top is one number. Everything smaller is on the left. Everything larger is on the right. Each branch is made in the same way.

To find 25, start at the top. Is 25 smaller than 40? Go left. Is it larger than 20? Go right. A few steps, and you are there, or you know it is not in the tree.

<!-- level: intermediate -->

Each node has a key and up to two children. All keys in the left branch are smaller, and all in the right branch are larger.

```python
def insert(node, key):
    if node is None:
        return {"key": key, "left": None, "right": None}
    side = "left" if key < node["key"] else "right"
    node[side] = insert(node[side], key)
    return node

def in_order(node):
    if node is None:
        return []
    return in_order(node["left"]) + [node["key"]] + in_order(node["right"])

root = None
for k in [40, 20, 60, 25]:
    root = insert(root, k)
print(in_order(root))  # [20, 25, 40, 60]
```

Visiting left, node, right gives the keys in order. A search costs O(h), where h is the height.

<!-- level: advanced -->

The height decides everything. A bushy tree with n keys has a height near log₂ n, about 20 levels for a million keys. But insert 1, 2, 3, 4 in that order, and each goes to the right: the tree is a chain, and a search costs O(n).

**Balanced** trees, such as red-black and AVL trees, repair their shape after each change and guarantee O(log n). Library versions are nearly always balanced.

Compared with a hash table, a tree is slower for single lookups. But it answers ordered questions: the smallest key, the next key, everything between two keys. On disk, wide trees with many keys per node win, since each step costs a page read.


## Always know the smallest {#heaps}
<!-- locator: Idea 2 -->
<!-- concept: heaps -->
<!-- level: beginner -->

In a hospital, the most urgent patient goes next. It does not matter who came first. It also does not matter who is 5th or 20th in line. The staff only need to know: who is next?

So there is no need to sort everybody. That would be wasted work.

A **heap** does just this. The smallest item is always on top. Take it, and the heap quickly brings the next smallest to the top. The rest is only roughly in order.

<!-- level: intermediate -->

In a **min-heap**, no parent is larger than its children. It is stored in a plain list: the children of index `i` are at `2*i + 1` and `2*i + 2`.

```python
import heapq
h = []
for n in [5, 1, 8, 3]:
    heapq.heappush(h, n)
print(h[0])  # 1
print(heapq.heappop(h))  # 1
print(heapq.heappop(h))  # 3
```

- See the smallest: O(1).
- Push or pop: O(log n), as an item moves along one path only.

A **priority queue** is the job: "give me the most urgent". A heap is the usual way to do that job. With tuples such as `(2, "email")`, the smallest first number comes first.

<!-- level: advanced -->

Building a heap from n items with `heapify` is O(n), not O(n log n), since most items sit near the bottom and hardly move.

To keep the 10 largest of a billion values, use a *min*-heap of size 10: compare each new value with the smallest of the ten, and replace that if the new one is larger. This needs memory for 10 items only.

Heaps are weak at everything else. Finding any other item is O(n). To change the priority of an entry, programs often mark the old one as void and push a new one. Equal priorities have no fixed order, so add a counter if the order of arrival matters.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Binary Trees](https://opendatastructures.org/ods-python/6_Binary_Trees.html), in Open Data Structures.
- [heapq](https://docs.python.org/3/library/heapq.html), in the Python documentation.
