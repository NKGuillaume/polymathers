---
slug: hcw-memory-leaks
title: Memory leaks
objectives:
- Recognize a leak from the way memory use grows
- Find the line that keeps data nobody needs
concepts:
- hcw-leak
exercises:
- key: when-is-it-full
  concept: hcw-leak
  kind: check
  dimension: application
  format: steps
  solved:
  - How much is kept per request, and how much per hour?
  - Free room ÷ growth per hour = hours until it’s full.
  - 'Smaller case: 100 MB free, 20 MB more each hour: 5 hours.'
  parts:
  - kind: number
    ask: By how many MB does memory use grow each hour?
    right: 600
    slips:
    - t: 302
      note: Each of the 300 requests keeps 2 MB. Multiply.
    reply: 300 × 2.
  - kind: number
    ask: After how many hours is it full?
    right: 10
    slips:
    - t: 20
      note: That’s with 1 MB per request.
    reply: 6,000 ÷ 600.
  - kind: choice
    ask: Somebody suggests twice as much memory. What does that change?
    right:
    - It takes twice as long to fill up
    wrong:
    - t: The leak is repaired
      note: Each request still keeps 2 MB.
    - t: Nothing at all
      note: There’s twice as much room. What does that buy?
    reply: You’ve bought time. The leak is still there.
  prompt: A server has 6,000 MB of free memory. Each request takes a block of 2 MB, and the program forgets to give
    it back. There are 300 requests an hour.
  reference_answer: 600 MB an hour, so it’s full after 10 hours.
  difficulty: 2
- key: when-is-it-full-2
  concept: hcw-leak
  kind: check
  dimension: application
  format: steps
  solved:
  - How much is kept per request, and how much per hour?
  - Free room ÷ growth per hour = hours until it’s full.
  - 'Smaller case: 100 MB free, 20 MB more each hour: 5 hours.'
  parts:
  - kind: number
    ask: By how many MB does memory use grow each hour?
    right: 400
    slips:
    - t: 104
      note: Each of the 100 photos keeps 4 MB. Multiply.
    reply: 100 × 4.
  - kind: number
    ask: After how many hours is it full?
    right: 3
    slips:
    - t: 12
      note: That’s with 1 MB per photo.
    reply: 1,200 ÷ 400.
  - kind: choice
    ask: The app is closed and opened again every evening. What does that change?
    right:
    - It starts again from empty
    wrong:
    - t: The leak is repaired
      note: Tomorrow each photo will keep 4 MB again.
    - t: Nothing at all
      note: What happens to a program’s memory when it ends?
    reply: When a program ends, the system takes all its memory back. That hides the leak, and doesn’t repair it.
  prompt: A phone has 1,200 MB of free memory. Each photo you look at takes 4 MB, and the app forgets to give it
    back. You look at 100 photos an hour.
  reference_answer: 400 MB an hour, so it’s full after 3 hours.
  difficulty: 2
  case_of: when-is-it-full
- key: what-went-wrong
  concept: hcw-leak
  kind: check
  dimension: application
  format: sort
  groups:
    Leak:
    - Taken, used, never given back
    - The only pointer to the block is overwritten
    Wrong memory:
    - Given back, then read once more
    - Given back twice
    Fine:
    - Taken, used, given back once
  replies:
  - piece: The only pointer to the block is overwritten
    note: Nobody knows its address any more, so nobody can give it back.
  - piece: Given back twice
    note: By then it may belong to somebody else.
  prompt: In C, you take a block with `malloc` and give it back with `free`. What happens in each case?
  reference_answer: Give each block back exactly once, and only after its last use.
  difficulty: 2
- key: what-went-wrong-2
  concept: hcw-leak
  kind: check
  dimension: application
  format: sort
  groups:
    Leak:
    - A book is lent and never returned
    - The card that says who has it is lost
    Wrong memory:
    - You return a book and still write notes in it
    - Somebody hands in the same book twice
    Fine:
    - Lent, read, returned once
  replies:
  - piece: The card that says who has it is lost
    note: The book is out there, but nobody can ask for it.
  - piece: You return a book and still write notes in it
    note: Your notes end up in somebody else’s reading.
  prompt: A library lends books. Compare it with blocks of memory. What happens in each case?
  reference_answer: Return each one exactly once, and only when you’ve finished.
  difficulty: 2
  case_of: what-went-wrong
- key: the-list-that-grows
  concept: hcw-leak
  kind: check
  dimension: application
  format: steps
  code:
  - seen = {}
  - 'def answer(url):'
  - '    page = build(url)'
  - '    seen[url] = page'
  - '    return page'
  solved:
  - Which line is carried out for each request, and adds something that stays?
  - A garbage collector removes only what nobody can reach any more. Can the program still reach `seen`?
  - 'Smaller case: a diary that gets a page every day and never loses one.'
  parts:
  - kind: line
    ask: Tap the line that keeps more and more.
    right: 4
    miss: Which line adds something for each request and never takes anything away?
    reply: '`seen` lives as long as the server does, and so does everything in it.'
  - kind: choice
    ask: Why doesn’t the garbage collector remove the old pages?
    right:
    - The program can still reach them
    wrong:
    - t: It runs only when the program ends
      note: It runs all the time. But what may it remove?
    - t: They’re too large for it
      note: Size doesn’t matter to it.
    reply: They’re in `seen`, and `seen` is in use. It can’t know that you’ll never look.
  - kind: fix
    ask: Repair it. Keep the last 1,000 pages at most.
    text: 'if len(seen) > 1000: {{seen.pop(oldest)}}'
    tiles:
    - t: seen.copy()
      note: Now there are two of them.
    - t: del page
      note: That removes a name. The page is still in `seen`.
    reply: Whatever keeps things needs a rule for what goes.
  prompt: This Python server gets slower every day and is out of memory after two weeks. Python has a garbage collector,
    so nobody calls `free`.
  reference_answer: A collector removes what can’t be reached. It can’t remove what you’ve only forgotten.
  difficulty: 2
- key: the-list-that-grows-2
  concept: hcw-leak
  kind: check
  dimension: application
  format: steps
  code:
  - const all = []
  - onMessage(message => {
  - '  all.push(message)'
  - '  draw(message)'
  - '})'
  solved:
  - Which line is carried out for each request, and adds something that stays?
  - A garbage collector removes only what nobody can reach any more. Can the program still reach `seen`?
  - 'Smaller case: a diary that gets a page every day and never loses one.'
  parts:
  - kind: line
    ask: Tap the line that keeps more and more.
    right: 3
    miss: Which line adds something for each message and never takes anything away?
    reply: '`all` lives as long as the page does, and so does everything in it.'
  - kind: choice
    ask: Why doesn’t the garbage collector remove the old messages?
    right:
    - The program can still reach them
    wrong:
    - t: It runs only when the page is closed
      note: It runs all the time. But what may it remove?
    - t: They’re too small for it
      note: Size doesn’t matter to it.
    reply: They’re in `all`, and `all` is in use. It can’t know that you’ll never look.
  - kind: fix
    ask: Repair it. Keep the last 500 messages at most.
    text: if (all.length > 500) {{all.shift()}}
    tiles:
    - t: all.slice()
      note: That makes a copy. `all` stays as long as it was.
    - t: all.push()
      note: That adds.
    reply: '`shift` takes away the first one, which is the oldest.'
  prompt: This chat app gets slower the longer it’s open. JavaScript has a garbage collector, so nobody calls `free`.
  reference_answer: A collector removes what can’t be reached. It can’t remove what you’ve only forgotten.
  difficulty: 2
  case_of: the-list-that-grows
- key: leak-recall-1
  concept: hcw-leak
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Finish the explanation.
  reference_answer: Forgotten isn’t the same as out of reach.
  difficulty: 1
  text: A leak is memory that nobody {{needs}} any more, but that was never {{given back}}. A garbage collector
    removes only what the program can no longer {{reach}}.
  decoys:
  - reads
  - copied
  - print
- key: leak-recall-2
  concept: hcw-leak
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A program keeps 5 MB too many per hour. How many MB is that after 4 days?
  reference_answer: 4 × 24 = 96 hours, and 96 × 5 = 480.
  difficulty: 1
  answer: 480
  tolerance: 0
  unit: MB
- key: leak-apply-1
  concept: hcw-leak
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Memory use of three servers over a week. A: rises all week. B: rises in the morning and falls at night.
    C: jumps to a high value and stays there. Which one most likely leaks?'
  reference_answer: A leak shows in the growth, and not in the size.
  difficulty: 3
  options:
  - text: A, which never comes down
    correct: true
  - text: B, since it goes up every day
    note: At night it’s all given back.
  - text: C, since it uses the most
    note: A lot isn’t a leak. Does it grow?
- key: leak-apply-2
  concept: hcw-leak
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This C function runs for each request. Memory use grows by 1,000 bytes each time. Find the line that leaves
    without tidying up, and repair it.
  reference_answer: The early exit skipped `free`. Leaks often sit on the path for errors, which nobody tests.
  difficulty: 3
  code: true
  lines:
  - char *b = malloc(1000);
  - if (!fill(b)) return -1;
  - send(b);
  - free(b);
  - return 0;
  wrong: 1
  fix: if (!fill(b)) { free(b); return -1; }
  decoys:
  - if (!fill(b)) free(b);
  - if (!b) return -1;
  replies:
  - piece: if (!fill(b)) free(b);
    note: Then it goes on, and sends a block it has just given back.
  - piece: if (!b) return -1;
    note: A useful check, but the early exit no longer looks at `fill`.
- key: leak-distinguish-1
  concept: hcw-leak
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Program A gives a block back and goes on using it. Program B never gives it back. Which one can show another
    customer’s data?
  reference_answer: A leak makes a program slow. Using a block after giving it back makes it wrong, and sometimes
    open to attack.
  difficulty: 3
  options:
  - text: A, since the block may be reused
    correct: true
  - text: B, since the block stays around
    note: It stays, but it still belongs to B.
  - text: Both, since both handle memory badly
    note: B only wastes it. Who owns A’s block now?
- key: leak-transfer-1
  concept: hcw-leak
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: You pay for monthly subscriptions. Which ones are like a memory leak?
  reference_answer: Expensive isn’t a leak. Forgotten is.
  difficulty: 3
  groups:
    Like a leak:
    - A gym you stopped going to last year
    - A trial you forgot to cancel
    Not a leak:
    - A large streaming package you use daily
    - A newspaper you cancelled in time
  replies:
  - piece: A large streaming package you use daily
    note: It costs a lot, but you need it.
---

## Full by Monday {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: hcw-leak -->
<!-- short -->

<!-- figure: 1 -->

### Same work, more memory
<!-- figure: 2 -->

### Still within reach
<!-- figure: 3 -->

<!-- task: when-is-it-full -->

<!-- task: what-went-wrong -->

## Who’s holding on? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: hcw-leak -->
<!-- short -->

### A restart every night
<!-- figure: 4 -->

<!-- task: the-list-that-grows -->

### Tell a friend
A house doesn’t get full because you buy a lot. It gets full because nothing ever leaves.

Next puzzle: what if you follow an address to a block that was given back long ago?

## How a leak comes about {#full-1}
<!-- locator: Full text -->

Data that has to outlive a call goes on the heap. In C, you ask for a block with `malloc` and give it back with `free`:

```c
int *a = malloc(100 * sizeof(int));
if (a == NULL) return -1;
/* use a[0] to a[99] */
free(a);
```

Each block is given back exactly once, after its last use. If you forget, it stays taken until the program ends. If you give it back too early or twice, you touch memory that may belong to somebody else by then.

Many languages have a garbage collector. It looks for everything the program can still reach, and removes the rest. That prevents most mistakes of this kind, but not all leaks. What’s on a list that is still in use counts as needed.

## Finding one {#full-2}
<!-- locator: Full text -->

**Look at the growth.** Draw memory use over a day with steady traffic. If it goes up and never comes down, suspect a leak. A high but level line isn’t one.

**Compare two pictures.** Tools take a picture of all objects, a heap snapshot. Take one early and one late, and see which kind has grown.

**Typical places:** a cache without a limit, a list of everything that ever happened, a handler that is never removed, an early `return` before the `free`.

There’s a second way to lose room, without any leak. If blocks of different sizes come and go, the free space ends up in small pieces, and a large block no longer fits anywhere. That’s called fragmentation.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management) on MDN: what a garbage collector can reach.
- [tracemalloc](https://docs.python.org/3/library/tracemalloc.html) in the Python documentation: compare two snapshots.
