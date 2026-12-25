---
slug: rows-and-chains
title: Rows and chains
objectives:
- Explain why an array finds a position at once but inserts slowly
- Link a node into a chain without losing the rest
concepts:
- contiguous-arrays
- linked-lists
exercises:
- key: contiguous-arrays-recall-1
  concept: contiguous-arrays
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can an array jump straight to item 500?
  options:
  - text: Its place in memory can be computed
    correct: true
  - text: It keeps a sorted copy of its items
    note: An array need not be sorted, and it keeps no second copy.
  - text: It checks the items at great speed
    note: It does not check the items before it at all.
  reference_answer: Start plus 500 times the item size gives the address in one step.
  difficulty: 1
- key: contiguous-arrays-recall-2
  concept: contiguous-arrays
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes `a.insert(0, x)` slow for a long list?
  options:
  - text: All the other items have to move along
    correct: true
  - text: Python has to sort the list once more
    note: Inserting does not sort anything.
  - text: The list must first be searched for `x`
    note: Nothing is searched. The position is given.
  reference_answer: There is no gap at the front, so one has to be made.
  difficulty: 1
- key: contiguous-arrays-apply-1
  concept: contiguous-arrays
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program adds 100,000 readings to a list and only then needs the newest one first. Which way is fastest?
  options:
  - text: Append each one, then reverse once
    correct: true
  - text: Insert each reading at position 0
    note: Each insert moves all earlier readings, so the work grows with the square of the count.
  - text: Append each one, then sort by value
    note: Sorting by value gives another order, and costs more than one reversal.
  reference_answer: Appends are O(1) on average, and one reversal is O(n).
  difficulty: 2
- key: linked-lists-recall-1
  concept: linked-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does each node of a linked list hold?
  options:
  - text: A value and a link to the next node
    correct: true
  - text: A value and its position number
    note: Positions are not stored. You count them by walking.
  - text: A copy of all the values behind it
    note: It only refers to one node, which refers to the next.
  reference_answer: Follow the links from the head and you meet every value.
  difficulty: 1
- key: linked-lists-recall-2
  concept: linked-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How do you reach the 50th item of a linked list?
  options:
  - text: Walk from the head, link by link
    correct: true
  - text: Compute its address in one step
    note: That works for arrays, where the items lie side by side.
  - text: Halve the list again and again
    note: Halving needs a way to jump to the middle, which a chain lacks.
  reference_answer: Without positions in memory to compute, you have to follow the links.
  difficulty: 1
- key: linked-lists-apply-1
  concept: linked-lists
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You hold the node "b" and want "x" right after it. Which two steps, in this order?
  options:
  - text: '`x.next = b.next`, then `b.next = x`'
    correct: true
  - text: '`b.next = x`, then `x.next = b.next`'
    note: After the first step, `b.next` is `x`. So `x` would point to itself, and the rest is lost.
  - text: '`x.next = b`, then `b.next = x`'
    note: Now `b` and `x` point to each other, and the rest is lost.
  reference_answer: Save the way to the rest of the chain before you change the old link.
  difficulty: 2
- key: linked-lists-connect-1
  concept: linked-lists
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A music player shows song number `i` very often, and rarely changes the playlist. Array or linked list,
    and why?
  options:
  - text: An array, since it jumps to song `i` at once
    correct: true
  - text: A linked list, since a change is cheap there
    note: Changes are rare here. The frequent step would need a walk each time.
  - text: Either one, since both hold the same songs
    note: They hold the same songs, but the frequent step costs very different amounts.
  reference_answer: Choose by the operation that you do most.
  difficulty: 3
- key: contiguous-arrays-do-1
  concept: contiguous-arrays
  kind: check
  dimension: application
  format: sort
  prompt: A Python list `a` holds a million items. What does each step cost, on average?
  groups:
    The same for any length:
    - '`a[500]`'
    - '`a[-1]`'
    - '`a.append(7)`'
    More for a longer list:
    - '`a.insert(0, 7)`'
    - '`a.pop(0)`'
    - '`7 in a`'
  reference_answer: Jumping to a place and adding at the end are cheap. Moving everybody along, or checking one
    by one, is not.
  difficulty: 2
- key: contiguous-arrays-do-2
  concept: contiguous-arrays
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the program prints [9, 1, 2, 3].
  code: true
  text: |-
    a = [1, 2, 3]
    a.{{insert}}({{0}}, 9)
    print(a)
  decoys:
  - append
  - '1'
  - '3'
  reference_answer: Position 0 is the front. The 1, 2 and 3 all move one place along.
  difficulty: 2
- key: contiguous-arrays-solve-3
  concept: contiguous-arrays
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should print [25, 16, 9, 4, 1]. It prints the opposite order, and moves all the items at every step.
    Find the line to fix.
  code: true
  lines:
  - out = []
  - 'for n in range(1, 6):'
  - '    out.insert(0, n * n)'
  - out.reverse()
  - print(out)
  wrong: 2
  fix: '    out.append(n * n)'
  decoys:
  - '    out = [n * n] + out'
  - '    out.insert(1, n * n)'
  reference_answer: Each insert at the front moved all the items, and `reverse` then turned the order round again.
    Append is cheap, and one `reverse` at the end is enough.
  difficulty: 2
- key: linked-lists-do-1
  concept: linked-lists
  kind: check
  dimension: application
  format: blanks
  prompt: 'A short chain: "a" leads to "b". Fill the gaps so that the program prints a, then b.'
  code: true
  text: |-
    class Node:
        def __init__(self, value, next):
            self.value = value
            self.next = next
    head = Node("a", Node("b", {{None}}))
    node = head
    while node:
        print(node.{{value}})
        node = node.{{next}}
  decoys:
  - head
  - self
  - '1'
  reference_answer: '`None` marks the end of the chain. The loop prints a value, then follows the link.'
  difficulty: 2
- key: linked-lists-do-2
  concept: linked-lists
  kind: check
  dimension: application
  format: order
  prompt: The chain is A, then C. Put B between them, without losing C.
  items:
  - Make a new node B
  - Let B point to the node after A, which is C
  - Let A point to B
  reference_answer: If A pointed to B first, nothing would lead to C any more.
  difficulty: 2
- key: linked-lists-solve-3
  concept: linked-lists
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should print x, y and z, but it stops after y. Find the line to fix.
  code: true
  lines:
  - 'class Node: value = None; next = None'
  - x = Node(); y = Node(); z = Node()
  - x.value = "x"; y.value = "y"; z.value = "z"
  - x.next = y
  - z.next = y
  - node = x
  - 'while node: print(node.value); node = node.next'
  wrong: 4
  fix: y.next = z
  decoys:
  - x.next = z
  - z.next = x
  reference_answer: The arrow has to go from "y" to "z". Written the other way round, nothing leads to "z".
  difficulty: 3
- key: contiguous-arrays-distinguish-1
  concept: contiguous-arrays
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A list holds one temperature per minute, so index 90 is minute 90. Which questions can be answered by
    computing a place, and which need a look through the items?
  groups:
    Jump straight to it:
    - The reading at minute 90
    - The latest reading
    Look through the items:
    - The first minute above 40 degrees
    - Whether any reading was 0
    - The highest reading of all
  replies:
  - piece: The reading at minute 90
    note: The position is given, so its place in memory is one sum.
  - piece: The latest reading
    note: The length is known, so the last position is known too.
  - piece: The first minute above 40 degrees
    note: The question is about values. No sum says where such a value sits.
  - piece: Whether any reading was 0
    note: Nothing points to a value. Each item may have to be checked.
  - piece: The highest reading of all
    note: The readings are in order of time, not of size, so all of them must be seen.
  reference_answer: An array jumps to a position at once. It knows nothing about where a value is, so searching
    by value means checking items one by one.
  difficulty: 3
- key: contiguous-arrays-transfer-1
  concept: contiguous-arrays
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A small picture is stored as one long list of pixels, row after row. Fill the gap so that the program
    prints `9`, the pixel in row 2, column 1. Rows and columns start at 0.
  code: true
  text: |-
    width = 4
    pixels = list(range(12))
    row, col = 2, 1
    print(pixels[{{row * width + col}}])
  decoys:
  - row + col
  - col * width + row
  - row * col
  replies:
  - piece: row + col
    note: This moves one pixel for each row. A whole row is `width` pixels long.
  - piece: col * width + row
    note: Rows and columns have changed places. The rows are what lie one after another.
  - piece: row * col
    note: This gives 2, which is still in the first row.
  reference_answer: Skip `row` full rows of `width` pixels, then move `col` pixels along. The place is computed,
    so reading any pixel takes the same time.
  difficulty: 3
- key: linked-lists-distinguish-1
  concept: linked-lists
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which structure fits each job better?
  groups:
    Linked list:
    - Add right after a node you already hold
    - Drop the first item again and again
    Array:
    - Read item number 7,000 very often
    - Binary search through sorted data
  replies:
  - piece: Add right after a node you already hold
    note: Two links change. An array would have to move every later item.
  - piece: Drop the first item again and again
    note: The head just moves to the next node. A plain array would shift everything each time.
  - piece: Read item number 7,000 very often
    note: A linked list walks 7,000 links to get there. An array computes the place.
  - piece: Binary search through sorted data
    note: Binary search jumps to the middle, which a linked list can only reach by walking.
  reference_answer: A linked list is good at changing the links next to a node you already hold. An array is good
    at going to a position.
  difficulty: 3
- key: linked-lists-transfer-1
  concept: linked-lists
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A train is engine, mail wagon, coal wagon. Uncouple the mail wagon, so that the program prints `engine`
    and then `coal`.
  code: true
  text: |-
    class Wagon:
        def __init__(self, name, next=None):
            self.name = name
            self.next = next

    engine = Wagon("engine", Wagon("mail", Wagon("coal")))
    engine.next = {{engine.next.next}}
    wagon = engine
    while wagon:
        print(wagon.name)
        wagon = wagon.next
  decoys:
  - engine.next
  - engine
  - None
  replies:
  - piece: engine.next
    note: This gives the link the value it already has, so the mail wagon stays.
  - piece: engine
    note: The engine would point to itself, and the loop would print it for ever.
  - piece: None
    note: This cuts the train after the engine, so the coal wagon is lost too.
  reference_answer: Point the wagon before at the wagon after. Nothing points to the mail wagon from the train any
    more.
  difficulty: 3
---

## Numbered seats in a row {#contiguous-arrays}
<!-- locator: Idea 1 -->
<!-- concept: contiguous-arrays -->
<!-- level: beginner -->

Think of a row of cinema seats with numbers. "Seat 40" is easy to find. You go straight to it, and you do not check seats 1 to 39.

Now somebody wants to sit at the very front, and nobody may leave a gap. Everyone has to stand up and move one seat along.

An **array** is a row like this. Going to a position is instant. Squeezing something in at the front is slow, since all the others must move. Adding at the end is easy: just take the next seat.

<!-- level: intermediate -->

An **array** keeps its items side by side in memory. The place of item `i` is worked out with one sum: start + `i` × size. So reading `a[i]` takes O(1) time, whatever the length.

A Python list is an array of references. Its usual costs:

- `a[i]`: O(1)
- `a.append(x)`: O(1) on average
- `a.insert(0, x)` and `a.pop(0)`: O(n), since every other item moves
- `x in a`: O(n), since it checks one by one

```python
a = [10, 20, 30]
a.insert(0, 5)
print(a[1])  # 10
```

<!-- level: advanced -->

Why "on average" for `append`? When the reserved space is full, the array is copied to a larger one. That single step costs O(n). But if the space grows by a constant *factor* each time, the copies become rare enough that n appends cost O(n) in total. This is called **amortised** O(1). Growing by a fixed *amount* would give O(n²) in total.

Side-by-side storage also suits the processor cache, which loads neighbouring bytes together. So for small sizes, moving items in an array often beats a structure that looks better in Big O terms. Measure before you switch.


## A treasure hunt {#linked-lists}
<!-- locator: Idea 2 -->
<!-- concept: linked-lists -->
<!-- level: beginner -->

In a treasure hunt, each note tells you where the next note is. Note 1 says "look under the bench". There you find note 2, and so on.

To find note 7, you must follow all the notes before it. There is no short cut.

But adding a note is easy. Write a new one, let it point to the next place, and change the note before it. No other note has to move.

A **linked list** works like this. Each piece holds a value, and knows where the next piece is.

<!-- level: intermediate -->

Each piece is a **node** with a `value` and a `next`. The last node's `next` is `None`. The program keeps a reference to the first node, the **head**.

```python
class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

head = Node("a", Node("c"))
new = Node("b")
new.next = head.next
head.next = new
print(head.next.value, head.next.next.value)  # b c
```

The order of the last two assignments matters. If you change `head.next` first, the only reference to "c" is lost.

Adding or removing after a node you hold is O(1). Reaching item `i` is O(n).

<!-- level: advanced -->

The O(1) insert is often oversold. If you must first walk to the place, the whole operation is O(n), just as with an array, and the walk is slow in practice since nodes are scattered in memory. Linked lists pay off when you already hold the node.

A classic use is an LRU cache: a hash table finds the node, and a **doubly linked** list, with links both ways, moves it to the front in O(1).

In languages without automatic memory management, there is one more question: who frees a node, and when?


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Array-Based Lists](https://opendatastructures.org/ods-python/2_Array_Based_Lists.html), in Open Data Structures.
- [How are lists implemented in CPython?](https://docs.python.org/3/faq/design.html), in the Python FAQ.
