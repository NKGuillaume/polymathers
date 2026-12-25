---
slug: last-and-first
title: Last in, first out
objectives:
- Use a stack to match brackets or undo steps
- Choose a queue when order of arrival matters
concepts:
- stacks
- queues
exercises:
- key: stacks-recall-1
  concept: stacks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You push 1, 2 and 3 onto an empty stack. What does the first pop return?
  options:
  - text: '3'
    correct: true
  - text: '1'
    note: That is the oldest item. It would come first from a queue.
  - text: '2'
    note: The middle item comes out only after 3 has been removed.
  reference_answer: Last in, first out.
  difficulty: 1
- key: stacks-recall-2
  concept: stacks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which feature is a natural fit for a stack?
  options:
  - text: Undoing the latest change first
    correct: true
  - text: Serving customers in order of arrival
    note: 'That is first in, first out: a queue.'
  - text: Finding a phone number by its name
    note: That calls for a lookup by key, such as a dictionary.
  reference_answer: Undo goes backwards in time, from the newest to the oldest.
  difficulty: 1
- key: stacks-apply-1
  concept: stacks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    s = []
    for ch in "abc":
        s.append(ch)
    s.pop()
    s.append("d")
    print("".join(s))
    ```
  options:
  - text: abd
    correct: true
  - text: abcd
    note: The `pop` removed "c" before "d" was added.
  - text: dab
    note: '`append` adds at the end, not at the front.'
  reference_answer: After the loop the stack is a, b, c. The pop takes c off, and d goes on top of b.
  difficulty: 2
- key: queues-recall-1
  concept: queues
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a queue, where is an item added and where is one taken?
  options:
  - text: Added at the back, taken from the front
    correct: true
  - text: Added at the front, taken from the front
    note: 'That is a stack: the newest comes out first.'
  - text: Added and taken wherever there is room
    note: The fixed ends are just what keeps the order.
  reference_answer: This way the item that has waited longest comes out first.
  difficulty: 1
- key: queues-recall-2
  concept: queues
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is `deque` better than a list for a long queue?
  options:
  - text: Taking from the front does not move the rest
    correct: true
  - text: It sorts the items as soon as they arrive
    note: It keeps the order of arrival. It does not sort.
  - text: It can hold items that are not all the same type
    note: A list can do that as well.
  reference_answer: '`popleft()` is O(1), and `pop(0)` on a list is O(n).'
  difficulty: 1
- key: queues-apply-1
  concept: queues
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    from collections import deque
    q = deque([1, 2])
    q.append(3)
    q.popleft()
    q.append(q.popleft())
    print(list(q))
    ```
  options:
  - text: '[3, 2]'
    correct: true
  - text: '[2, 3]'
    note: The last step takes 2 from the front and puts it at the back.
  - text: '[1, 3]'
    note: 1 was removed by the first `popleft`.
  reference_answer: It starts as 1, 2, 3. The 1 leaves, and then 2 moves from the front to the back.
  difficulty: 2
- key: queues-connect-1
  concept: queues
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A help desk uses a stack for its messages, and some customers never get an answer. Why, and what helps?
  options:
  - text: New messages cover the old ones; use a queue
    correct: true
  - text: The stack is too slow; use a sorted list
    note: Pushing and popping are fast. The order is the problem.
  - text: The stack loses messages; keep two copies
    note: Nothing is lost. The old messages are still at the bottom.
  reference_answer: With a stack, the newest always comes first. A queue serves the one that has waited longest.
  difficulty: 3
- key: stacks-do-1
  concept: stacks
  kind: check
  dimension: application
  format: order
  prompt: Put the lines in order so that the program adds the two items on top of a stack. It should print 5.
  code: true
  items:
  - s = []
  - 'for n in [1, 2, 3]:'
  - '    s.append(n)'
  - top = s.pop()
  - print(top + s[-1])
  reference_answer: 3 went in last, so it comes out first. After that, 2 lies on top.
  difficulty: 2
- key: stacks-do-2
  concept: stacks
  kind: check
  dimension: application
  format: sort
  prompt: Stack or queue?
  groups:
    Stack:
    - The undo button
    - The back button of a browser
    - A pile of plates
    Queue:
    - Jobs waiting for a printer
    - People at a bus stop
  reference_answer: 'Ask which one goes next: the newest, or the one that has waited longest.'
  difficulty: 2
- key: stacks-solve-3
  concept: stacks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: This checks brackets. Fill the gaps so that it prints True for "([])" and False for "(]".
  code: true
  text: |-
    pairs = {")": "(", "]": "["}
    def ok(text):
        stack = []
        for ch in text:
            if ch in "([": stack.{{append}}(ch)
            elif not stack or stack.{{pop}}() != {{pairs[ch]}}: return False
        return stack == []
    print(ok("([])"), ok("(]"))
  decoys:
  - clear
  - sort
  - ch
  - pairs
  reference_answer: An opening bracket is pushed. A closing one must fit the bracket that was opened last, which
    is on top.
  difficulty: 3
- key: queues-do-1
  concept: queues
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the program prints Ana.
  code: true
  text: |-
    from collections import {{deque}}
    line = deque()
    line.append("Ana")
    line.append("Ben")
    print(line.{{popleft}}())
  decoys:
  - queue
  - pop
  - clear
  reference_answer: '`popleft` takes from the front, and Ana came first. A plain `pop` would give Ben.'
  difficulty: 2
- key: queues-do-2
  concept: queues
  kind: check
  dimension: application
  format: order
  prompt: A shop handles its orders with a queue. Orders A and B come in, A first, before anything is packed. Put
    the events in order.
  items:
  - Order A joins the queue
  - Order B joins the queue, behind A
  - Order A is taken out and packed
  - Order B is taken out and packed
  - The queue is empty
  reference_answer: First in, first out.
  difficulty: 2
- key: queues-solve-3
  concept: queues
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The jobs should come out in the order in which they arrived: 1, 2, 3. Find the line to fix.'
  code: true
  lines:
  - from collections import deque
  - jobs = deque()
  - 'for n in [1, 2, 3]: jobs.append(n)'
  - 'while jobs:'
  - '    print(jobs.pop())'
  wrong: 4
  fix: '    print(jobs.popleft())'
  decoys:
  - '    print(jobs.clear())'
  - '    print(jobs[0])'
  reference_answer: '`pop` takes the newest job, which makes it a stack. `popleft` takes the oldest.'
  difficulty: 2
- key: stacks-distinguish-1
  concept: stacks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'One `deque` can be used from either end. Fill the gaps so that the program prints `3 1 2`: first the
    newest item, then the oldest.'
  code: true
  text: |-
    from collections import deque
    items = deque()
    for n in [1, 2, 3]:
        items.append(n)
    newest = items.{{pop}}()
    oldest = items.{{popleft}}()
    print(newest, oldest, items.pop())
  decoys:
  - append
  - peek
  replies:
  - piece: append
    note: '`append` adds an item and needs one to add. It takes nothing out.'
  - piece: peek
    note: A `deque` has no `peek`. To look without taking, use `items[-1]` or `items[0]`.
  reference_answer: Taking the newest item is what a stack does, from the same end where items are added. Taking
    the oldest is what a queue does, from the other end.
  difficulty: 3
- key: stacks-transfer-1
  concept: stacks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A file tool shortens paths: `..` means go back out of the last folder. Fill the gaps so that it prints
    `music/jazz`.'
  code: true
  text: |-
    stack = []
    for part in "music/rock/../jazz".split("/"):
        if part == "..":
            stack.{{pop}}()
        else:
            stack.{{append}}({{part}})
    print("/".join(stack))
  decoys:
  - clear
  - '".."'
  - insert
  replies:
  - piece: clear
    note: '`clear` leaves every folder at once, but `..` leaves only one.'
  - piece: '".."'
    note: This stores the two dots and not the folder name.
  - piece: insert
    note: '`insert` also needs a position. Adding on top of a stack is `append`.'
  reference_answer: The folder to leave is always the one entered last, so the open folders form a stack.
  difficulty: 3
- key: queues-distinguish-1
  concept: queues
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Which job needs a plain queue, rather than a stack or a heap?
  options:
  - text: A repair shop takes the most urgent bike next
    note: Urgency decides here, not arrival. That is work for a heap.
  - text: An editor takes back your newest change first
    note: The newest goes first, which is a stack.
  - text: A game keeps only its ten highest scores
    note: The smallest of the ten has to be found again and again, which suits a heap.
  - text: A chat server passes messages on as they came
    correct: true
  reference_answer: A queue serves in order of arrival and nothing else. "Newest first" means a stack, and "most
    urgent" or "best" means a heap.
  difficulty: 3
- key: queues-transfer-1
  concept: queues
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A processor shares its time. Each program runs for at most 2 units, and if it is not done it joins the
    back of the queue. The queue starts as A (needs 3 units), B (needs 2), C (needs 5). Put the turns in order.
    Two pieces are not needed.
  items:
  - A runs 2 units, 1 is left
  - B runs 2 units and is done
  - C runs 2 units, 3 are left
  - A runs 1 unit and is done
  - C runs 2 units, 1 is left
  - C runs 1 unit and is done
  decoys:
  - A runs 3 units and is done
  - C runs 5 units and is done
  replies:
  - piece: A runs 3 units and is done
    note: A turn is at most 2 units, so A cannot finish in one.
  - piece: C runs 5 units and is done
    note: C gets at most 2 units before it has to queue again.
  - piece: A runs 1 unit and is done
    before: C runs 2 units, 3 are left
    note: A went to the back of the queue, behind C, which was already waiting.
  - piece: A runs 1 unit and is done
    before: B runs 2 units and is done
    note: B was waiting before A joined the queue again.
  reference_answer: Always take the program at the front. An unfinished one goes behind everybody who is already
    waiting.
  difficulty: 3
---

## A pile of plates {#stacks}
<!-- locator: Idea 1 -->
<!-- concept: stacks -->
<!-- level: beginner -->

Think of a pile of clean plates. You put a new plate on top. When you need one, you take it from the top.

So the last plate you put down is the first one you pick up. Nobody pulls a plate out from the bottom.

A **stack** is a pile like this. It has two moves: **push** puts something on top, and **pop** takes the top thing off.

The undo button works this way. Your last change is the first one to be undone.

<!-- level: intermediate -->

A stack is **LIFO**: last in, first out. In Python a list does the job, with the top at its end:

```python
stack = []
stack.append("a")
stack.append("b")
print(stack.pop())  # b
print(stack[-1])  # a
```

Both moves are O(1). Popping an empty stack is an error, so check first.

A classic use is matching brackets. Push each opening bracket. At a closing bracket, pop, and see whether the two fit. At the end the stack must be empty. "(]" fails at the pop, and "((" fails at the end.

<!-- level: advanced -->

The call stack that you know from recursion is a stack too. That is why any recursive function can be rewritten with a loop and a stack of its own. This helps when the depth is large: Python stops at about 1,000 nested calls by default, while a list may grow far beyond that.

Stacks are also how many virtual machines calculate. CPython's bytecode pushes values and pops them for each operation. The same limits that make a stack simple, no access to the middle, make programs that use one easy to reason about.


## The line at the bakery {#queues}
<!-- locator: Idea 2 -->
<!-- concept: queues -->
<!-- level: beginner -->

At the bakery, people stand in a line. New people join at the back. The person at the front is served next.

The first to come is the first to be served. That is fair, and nobody waits for ever.

A **queue** works the same way. You add at one end, and take from the other.

A printer does this with its jobs. Three documents are sent, and they come out in the order in which they were sent.

<!-- level: intermediate -->

A queue is **FIFO**: first in, first out. Adding is called **enqueue**, and taking is called **dequeue**.

Do not use a plain list and `pop(0)`: it moves all the other items, which is O(n). Python has `deque` (say "deck") for this, and it is O(1) at both ends:

```python
from collections import deque
q = deque()
q.append("Ana")
q.append("Ben")
print(q.popleft())  # Ana
print(len(q))  # 1
```

Queues let a fast producer and a slower worker run side by side, as long as the worker keeps up *on average*.

<!-- level: advanced -->

An array can hold a queue without moving anything, if its two ends wrap around: a **ring buffer**. It keeps the index of the front and the count, and calculates positions modulo the capacity. Audio and network drivers use it because its size is fixed.

With a fixed size there has to be a decision for the case when it is full: block the producer, drop the newest, or drop the oldest. An unbounded queue only hides that question until memory runs out. `deque(maxlen=3)` silently drops from the other end, which is handy for "the last 3 items" and dangerous for orders.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [collections.deque](https://docs.python.org/3/library/collections.html), in the Python documentation.
- [Array-Based Lists](https://opendatastructures.org/ods-python/2_Array_Based_Lists.html), in Open Data Structures.
