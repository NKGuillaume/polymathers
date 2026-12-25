---
slug: borrowed-and-shared
title: Borrowed and shared memory
objectives:
- Find leaks and the use of freed memory
- Show how two threads lose an update, and prevent it
concepts:
- heap-allocation
- data-races
exercises:
- key: heap-allocation-recall-1
  concept: heap-allocation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a memory leak?
  options:
  - text: Memory that is never given back
    correct: true
  - text: Memory that is used after it was freed
    note: That is use after free, and it is more dangerous.
  - text: Memory that is written past its end
    note: That is a buffer overflow.
  reference_answer: The program does not need it any more, but nobody else can have it.
  difficulty: 1
- key: heap-allocation-recall-2
  concept: heap-allocation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens if a C program reads a block that it has already freed?
  options:
  - text: Anything may happen
    correct: true
  - text: It always gets the old value
    note: It may, today. The block can be given to someone else at any time.
  - text: It always crashes at once
    note: That would be lucky, because then you would find the error.
  reference_answer: The behaviour is undefined. A program that seems to work can still have this error.
  difficulty: 1
- key: heap-allocation-apply-1
  concept: heap-allocation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In a C program, free blocks of 40, 30 and 50 bytes lie between blocks in use. The program asks for 60
    bytes. What is true?
  options:
  - text: None of the free blocks will do
    correct: true
  - text: It fits, as 120 bytes are free
    note: They are not in one piece.
  - text: The used blocks are moved to make room
    note: The program holds their addresses, so they have to stay where they are.
  reference_answer: This is external fragmentation. The allocator has to ask the kernel for more memory.
  difficulty: 2
- key: data-races-recall-1
  concept: data-races
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do the threads of one process share?
  options:
  - text: The heap and global variables
    correct: true
  - text: The registers and the call stack
    note: Each thread has its own.
  - text: Nothing, just like two processes
    note: Processes are kept apart. Threads live in the same memory.
  reference_answer: Sharing makes threads quick to work together, and easy to get wrong.
  difficulty: 1
- key: data-races-recall-2
  concept: data-races
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a lock guarantee?
  options:
  - text: Only one thread holds it at a time
    correct: true
  - text: The threads take turns in a fixed order
    note: Who comes next is usually left open.
  - text: The code that it protects runs faster
    note: It runs safely, and sometimes others have to wait.
  reference_answer: Everybody has to use it, though. A thread that ignores the lock is not stopped by it.
  difficulty: 1
- key: data-races-apply-1
  concept: data-races
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    Thread A works with `a`, and thread B with `b`. Their steps happen in this order. What is printed at the end?
    ```python
    count = 5
    a = count
    b = count
    count = a + 1
    count = b + 1
    print(count)
    ```
  answer: 6
  tolerance: 0
  reference_answer: Both have read 5, so both write 6. The update of A is lost.
  difficulty: 2
- key: data-races-connect-1
  concept: data-races
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Many threads call `malloc` at the same time. Why does the allocator need locks, or a separate area for
    each thread?
  options:
  - text: Its records of free blocks are shared data
    correct: true
  - text: Each thread has a page table of its own
    note: Threads of one process share the same page table.
  - text: Blocks would otherwise be freed too late
    note: Freeing is up to the program, not to the lock.
  reference_answer: Without coordination, two threads could find the same free block and both receive it.
  difficulty: 3
- key: heap-allocation-do-1
  concept: heap-allocation
  kind: check
  dimension: application
  format: sort
  prompt: Which mistake is it? Each line is all that happens to the blocks.
  code: true
  groups:
    Leak:
    - p = malloc(8); p = NULL;
    - p = malloc(8); p = malloc(8); free(p);
    Use after free:
    - p = malloc(8); free(p); p[0] = 1;
    - p = malloc(8); q = p; free(p); q[0] = 1;
    Double free:
    - p = malloc(8); free(p); free(p);
    - p = malloc(8); q = p; free(p); free(q);
  reference_answer: 'Follow the block and not the name: p and q may be two names for one block.'
  difficulty: 2
- key: heap-allocation-do-2
  concept: heap-allocation
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the C code. It makes an array of n integers, uses it, and gives it back.
  code: true
  text: |-
    int *a = malloc(n * {{sizeof(int)}});
    if (a == {{NULL}}) return -1;
    use(a, n);
    {{free(a)}};
  decoys:
  - EOF
  - delete(a)
  - length(int)
  reference_answer: Ask for bytes and not for items, check the answer, and give the block back after its last use.
  difficulty: 2
- key: heap-allocation-solve-3
  concept: heap-allocation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This loop should free every node of a linked list, but it reads a node that is already freed. Find the
    line and fix it.
  code: true
  lines:
  - while (node != NULL) {
  - '    free(node); node = node->next;'
  - '}'
  - printf("done\n");
  wrong: 1
  fix: '    Node *next = node->next; free(node); node = next;'
  decoys:
  - '    node = node->next; free(node);'
  - '    free(node->next); node = node->next;'
  reference_answer: Keep the way to the next node before you give this one back. The other two versions also touch
    freed nodes.
  difficulty: 2
- key: data-races-do-1
  concept: data-races
  kind: check
  dimension: application
  format: order
  prompt: One thread adds 1 to a shared counter. Put the lines in order, so that no update can be lost.
  code: true
  items:
  - lock.acquire()
  - old = count
  - new = old + 1
  - count = new
  - lock.release()
  reference_answer: Reading and writing both have to be inside. If the lock came after the reading, another thread
    could change the counter in between.
  difficulty: 2
- key: data-races-do-2
  concept: data-races
  kind: check
  dimension: application
  format: sort
  prompt: A C program with several threads. Does it need a lock or some other protection?
  groups:
    Safe as it is:
    - Each thread changes only its own local variable
    - All threads read a table that nobody changes
    Needs protection:
    - Two threads add items to the same list
    - One thread updates a total while another reads it
  reference_answer: 'The danger needs both: shared data, and somebody who writes.'
  difficulty: 2
- key: data-races-solve-3
  concept: data-races
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Sometimes both threads wait for ever. The rule is to lock accounts before log. Find the line that breaks
    the rule, and fix it.
  code: true
  lines:
  - /* thread 1 */
  - lock(accounts); lock(log);
  - /* thread 2 */
  - lock(log); lock(accounts);
  - /* each then does its work and unlocks both */
  wrong: 3
  fix: lock(accounts); lock(log);
  decoys:
  - lock(log); lock(log);
  - lock(accounts); lock(accounts);
  reference_answer: With one order for all, no two threads can each hold the lock that the other needs.
  difficulty: 2
- key: heap-allocation-distinguish-1
  concept: heap-allocation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In a C program, where does it belong?
  groups:
    Stack:
    - '`int total = 0;` inside a function'
    - A local `char line[80]`
    Heap:
    - The 40 bytes from `malloc(40)`
    - A list node that must outlive its maker
  replies:
  - piece: '`int total = 0;` inside a function'
    note: An ordinary local variable lives in the frame, or in a register.
  - piece: A local `char line[80]`
    note: Its size is fixed and it ends with the function.
  - piece: The 40 bytes from `malloc(40)`
    note: '`malloc` takes from the heap, wherever the pointer itself is kept.'
  - piece: A list node that must outlive its maker
    note: A frame is gone on return, so the node cannot be in one.
  reference_answer: Stack data disappears when its function returns. Heap data stays until it is freed.
  difficulty: 3
- key: heap-allocation-transfer-1
  concept: heap-allocation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A chat server runs this for each message. `fill` and `handle` only use the buffer. After many broken messages
    the server runs out of memory. Fix the line.
  code: true
  lines:
  - char *buf = malloc(n);
  - if (buf == NULL) return -1;
  - if (!fill(buf, n)) return -1;
  - handle(buf, n);
  - free(buf);
  - return 0;
  wrong: 2
  fix: if (!fill(buf, n)) { free(buf); return -1; }
  decoys:
  - if (!fill(buf, n)) { buf = NULL; return -1; }
  - free(buf); if (!fill(buf, n)) return -1;
  replies:
  - piece: if (!fill(buf, n)) { buf = NULL; return -1; }
    note: Forgetting the address does not give the block back. It still leaks.
  - piece: free(buf); if (!fill(buf, n)) return -1;
    note: Now the buffer is used after it was freed, and freed a second time later.
  reference_answer: Every way out of the function has to give the block back, also the early one.
  difficulty: 3
- key: data-races-distinguish-1
  concept: data-races
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Name the problem in each C program.
  groups:
    Data race:
    - Two threads do `n++` with no lock
    - One writes a flag while another reads it, no lock
    Deadlock:
    - Each holds a lock and waits for the other's
    - A thread waits for a lock whose holder waits for it
    Race, but no data race:
    - Lock to check a seat, lock again to book
    - Read, then write back, in two locked steps
  replies:
  - piece: Two threads do `n++` with no lock
    note: Both write the same place with nothing to coordinate them.
  - piece: One writes a flag while another reads it, no lock
    note: One of the two writes, and nothing coordinates them.
  - piece: Each holds a lock and waits for the other's
    note: Neither can go on until the other lets go.
  - piece: A thread waits for a lock whose holder waits for it
    note: The two wait for each other in a circle.
  - piece: Lock to check a seat, lock again to book
    note: Every access is locked, yet two people can get the seat.
  - piece: Read, then write back, in two locked steps
    note: Each step is safe, but another thread can come in between.
  reference_answer: A data race is unprotected access with a write. In a deadlock nobody moves. Locks that cover
    only single steps stop data races, but not a bad order of the steps.
  difficulty: 3
- key: data-races-transfer-1
  concept: data-races
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: Four threads count four piles of votes, with no locks. Put a safe plan in order. Two steps are not needed.
  items:
  - Give each thread its own total
  - Each thread counts its own pile
  - Wait until all threads have ended
  - Add up the four totals
  decoys:
  - Every thread adds each vote to one total
  - Add up the totals while threads still count
  replies:
  - piece: Every thread adds each vote to one total
    note: That is shared data being written without a lock. Votes get lost.
  - piece: Add up the totals while threads still count
    note: Reading a total while its thread changes it is a data race, and the sum may miss votes.
  reference_answer: Nothing is shared while the threads write. The totals are read only after the writing has ended.
  difficulty: 3
---

## Pitches at the market {#heap-allocation}
<!-- locator: Idea 1 -->
<!-- concept: heap-allocation -->
<!-- level: beginner -->

A long street, rented out for a market. You ask for 4 metres, and the office gives you a place. When you leave, you hand it back.

What can go wrong?

- You go home and never tell the office. Your place stays empty, and nobody can have it. (**Leak**)
- You hand it back, but put your table there again tomorrow. Someone else stands there now. (**Use after free**)
- There are many small gaps, but nobody finds 10 metres in one piece. (**Fragmentation**)

This street is the **heap**.

<!-- level: intermediate -->

Local variables vanish with their frame. Data that must live longer goes on the **heap**. In C you manage it yourself:

```c
int *a = malloc(100 * sizeof(int));
if (a == NULL) return -1;
/* use a[0] to a[99] */
free(a);
```

With an `int` of 4 bytes, this asks for 400 bytes.

The **allocator** remembers which blocks are free. It searches for a fitting one, may split it, and joins free neighbours again. When there is no fit, it asks the kernel for more pages.

The rule is simple to say: `free` each block exactly once, after its last use. Freed twice, or used after `free`, the behaviour is undefined.

<!-- level: advanced -->

**External** fragmentation means that the free space is in pieces. **Internal** fragmentation is waste within a block, since sizes are rounded up. An allocator balances speed against waste, and no strategy is the best for all programs.

In most languages somebody else does the freeing. CPython counts references, and also searches for objects that only refer to each other. Java traces what can still be reached. Rust works out the end of ownership when compiling. Garbage collection does not end leaks: a list that keeps growing is still reachable.

In `malloc(n * size)` the product can overflow, and the block is then far too small. `calloc(n, size)` checks the multiplication on modern systems.


## Two pencils, one note {#data-races}
<!-- locator: Idea 2 -->
<!-- concept: data-races -->
<!-- level: beginner -->

A note on the fridge says "Eggs: 5". Two people share the flat, and each has just bought one egg.

Ada reads "5". Ben reads "5". Ada writes "6". Ben writes "6".

There are seven eggs, but the note says six. One update is lost, although both did everything right.

It would help if there were only one pencil. Whoever has it reads *and* writes, and then passes it on.

**Threads** are workers within one program, and they share its memory. The pencil is a **lock**.

<!-- level: intermediate -->

The threads of a process share heap and global variables. Each has its own registers and its own stack.

`count = count + 1` looks like one step. For the machine it is three: load, add, store. Another thread can come in between.

A **data race**: two threads use the same place at the same time, at least one of them writes, and nothing coordinates them. In C this is undefined behaviour.

A **lock** (mutex) lets one thread at a time into a **critical section**:

```python
with lock:
    count = count + 1
```

If two threads each wait for a lock that the other one holds, both wait for ever: a **deadlock**. Always taking locks in the same order prevents this.

<!-- level: advanced -->

A program without data races can still have a **race condition**. If "is there a free seat?" and "book the seat" are each protected, but not together, two people may get the same seat.

Testing is a weak guide, since the bad timing may occur once in a million runs. Tools such as ThreadSanitizer look for missing coordination instead.

CPython's global lock does not make `count += 1` safe in general. In some versions a simple test may never fail, and that proves nothing. Recent versions can also be built without this lock.

Locks cost time, and threads that wait for one lock run one after another. The best protection is often to share less: give each thread its own total, and add them up at the end.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Computer Systems: A Programmer's Perspective, chapters 9 and 12, on memory allocation and on concurrent programming. [The book's page](https://csapp.cs.cmu.edu/3e/home.html).
- [malloc(3)](https://man7.org/linux/man-pages/man3/malloc.3.html), the Linux manual page.
