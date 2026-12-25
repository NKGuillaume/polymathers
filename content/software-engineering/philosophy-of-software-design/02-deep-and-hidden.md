---
slug: deep-and-hidden
title: Deep modules, hidden decisions
objectives:
- Compare modules by what they offer and what they cost to use
- Find design decisions that have leaked
concepts:
- deep-modules
- information-hiding
exercises:
- key: deep-modules-recall-1
  concept: deep-modules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a module deep?
  options:
  - text: Much function behind a simple interface
    correct: true
  - text: Many lines of code in one file
    note: Size alone is not depth.
  - text: Many small functions that call each other
    note: Each of them adds something to learn.
  reference_answer: Little to learn, and much gained.
  difficulty: 1
- key: deep-modules-recall-2
  concept: deep-modules
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What belongs to an interface?
  options:
  - text: All that a user must know to use it
    correct: true
  - text: Only the names and types of parameters
    note: Order of calls, side effects and limits count as well.
  - text: The code inside the function
    note: That is the implementation.
  reference_answer: A rule that the compiler does not check is still a part of the interface.
  difficulty: 1
- key: deep-modules-apply-1
  concept: deep-modules
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which function is the shallowest?
  options:
  - text: '`def get_first(xs): return xs[0]`'
    correct: true
  - text: '`def sort(xs)`, which sorts any list'
    note: One simple call hides a clever algorithm.
  - text: '`def save(document)`, which handles all errors'
    note: The caller learns one name and is spared a lot.
  reference_answer: '`get_first(xs)` tells you nothing that `xs[0]` does not.'
  difficulty: 2
- key: information-hiding-recall-1
  concept: information-hiding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should a module hide?
  options:
  - text: Design decisions that others need not know
    correct: true
  - text: Everything, including what it promises
    note: Its promises are just what users need.
  - text: Its name and its author
    note: These have nothing to do with the design.
  reference_answer: Then the decision can change without anybody noticing.
  difficulty: 1
- key: information-hiding-recall-2
  concept: information-hiding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is information leakage?
  options:
  - text: One decision shows up in several modules
    correct: true
  - text: Private data being stolen by an attacker
    note: That is a security problem with a similar name.
  - text: A program that uses more and more memory
    note: That is a memory leak.
  reference_answer: If the decision changes, all of these modules have to change.
  difficulty: 1
- key: information-hiding-apply-1
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: One class writes a log file, and another reads it. Both contain the exact column order. What is the best
    improvement?
  options:
  - text: One class that both reads and writes the format
    correct: true
  - text: A comment in each class that shows the columns
    note: Now four places know the order.
  - text: Private fields in both of the classes
    note: The knowledge would still be in two places.
  reference_answer: Put the decision in one home. Split by knowledge, not by the order of events.
  difficulty: 2
- key: information-hiding-connect-1
  concept: information-hiding
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: How does hiding a decision make a module deeper?
  options:
  - text: The interface shrinks, and the work inside stays
    correct: true
  - text: The module gets longer, and length is depth
    note: Depth is about benefit against cost, not length.
  - text: It does not, as the two ideas are unrelated
    note: What is hidden no longer has to be learned.
  reference_answer: Less to learn, for the same benefit.
  difficulty: 3
- key: deep-modules-do-1
  concept: deep-modules
  kind: check
  dimension: application
  format: sort
  prompt: Deep or shallow?
  groups:
    Deep:
    - Five file calls hide disks, caches and permissions
    - sort(list) hides a clever algorithm
    Shallow:
    - add_one(x) returns x + 1
    - A class with 20 settings that writes one line
  reference_answer: Compare what you must learn with what you get.
  difficulty: 2
- key: deep-modules-do-2
  concept: deep-modules
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the comparison.
  text: 'The {{interface}} is the cost: what users have to learn. The {{function}} it provides is the benefit. A
    deep module has a {{small}} cost and a large benefit.'
  decoys:
  - hidden
  - author
  reference_answer: A small door to a large room.
  difficulty: 2
- key: deep-modules-solve-3
  concept: deep-modules
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Does it belong to the interface or to the implementation of a function that saves a file?
  groups:
    Interface:
    - It must be called before the program ends
    - It replaces a file with the same name
    Implementation:
    - It writes in blocks of 4096 bytes
    - It uses a loop inside
  reference_answer: If a caller has to know it, it is part of the interface, whether or not it is in the signature.
  difficulty: 2
- key: information-hiding-do-1
  concept: information-hiding
  kind: check
  dimension: application
  format: sort
  prompt: Hidden or leaked?
  groups:
    Hidden:
    - Only one class knows the file format
    - Callers do not know that results are cached
    Leaked:
    - Reader and writer both know the column order
    - Callers must know that the list is kept sorted
  reference_answer: 'Ask: if this decision changes, who will notice?'
  difficulty: 2
- key: information-hiding-do-2
  concept: information-hiding
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the advice.
  text: Split a program by {{knowledge}}, not by the {{order of events}}. If reading and writing use the same format,
    they belong {{together}}.
  decoys:
  - number of lines
  - apart
  reference_answer: Splitting by time often puts one decision into several classes.
  difficulty: 2
- key: information-hiding-solve-3
  concept: information-hiding
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The design of a small shop system. Find the choice that leaks a decision, and fix it.
  lines:
  - The class Orders keeps the orders.
  - It can add, find and cancel an order.
  - It returns its inner dictionary, so that callers can search it.
  - Other classes do not know how orders are stored.
  wrong: 2
  fix: It returns the orders that match a search.
  decoys:
  - It returns a copy of its dictionary, and explains the keys.
  - It makes its dictionary public.
  reference_answer: With the dictionary outside, nobody can change the way orders are stored any more.
  difficulty: 2
- key: deep-modules-distinguish-1
  concept: deep-modules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Depth is not the same as size. Deep or shallow?
  groups:
    Deep:
    - '`compress(data)`, with 900 lines behind it'
    - '`local_time(t, city)`, 20 lines of tricky rules'
    Shallow:
    - 300 lines, and 40 settings the caller must fill in
    - '`size_of(xs)`, which only returns `len(xs)`'
  replies:
  - piece: '`compress(data)`, with 900 lines behind it'
    note: One simple call, and a lot of work done for you.
  - piece: '`local_time(t, city)`, 20 lines of tricky rules'
    note: Little code, but it spares you rules that are hard to get right.
  - piece: 300 lines, and 40 settings the caller must fill in
    note: It is big, but the caller has almost as much to learn as it does.
  - piece: '`size_of(xs)`, which only returns `len(xs)`'
    note: A new name to learn, and nothing gained.
  reference_answer: Compare what the caller must learn with what the caller gets, not the line counts.
  difficulty: 3
- key: deep-modules-transfer-1
  concept: deep-modules
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A heating library holds a room at one temperature. All three designs do it equally well, and no caller
    ever needs values other than the built-in ones. Which module is deepest?
  options:
  - text: '`keep_at(degrees)`'
    correct: true
  - text: '`read_temp()`, `heater(on)`, `wait(secs)`'
    note: The caller has to write the control loop, which is the hard part.
  - text: '`keep_at(degrees, poll, margin, rest)`'
    note: Three values that nobody needs to change still have to be chosen.
  reference_answer: The smallest interface that still does the whole job.
  difficulty: 3
- key: information-hiding-distinguish-1
  concept: information-hiding
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Every class here marks its field private. Which ones really hide how the data is stored?
  groups:
    Really hidden:
    - '`add(x)` and `total()`; the list never leaves'
    - '`is_open(day)`; callers never see the hours'
    Private, but leaked:
    - '`get_rows()` returns the private list'
    - '`get_date_text()`, which callers split at `-`'
  replies:
  - piece: '`add(x)` and `total()`; the list never leaves'
    note: Callers cannot tell that there is a list.
  - piece: '`is_open(day)`; callers never see the hours'
    note: The hours can be stored in any way at all.
  - piece: '`get_rows()` returns the private list'
    note: Every caller now depends on it being a list of rows.
  - piece: '`get_date_text()`, which callers split at `-`'
    note: Callers know the exact text format, so it cannot change.
  reference_answer: A private field hides nothing if the decision about it still shows in the interface.
  difficulty: 3
- key: information-hiding-transfer-1
  concept: information-hiding
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: '`receipt` must work with any cart that has a `total()` method, however that cart stores its items. Fill
    the gaps.'
  code: true
  text: |-
    class Cart:
        def __init__(self): self._rows = []
        def add(self, name, cents):
            self._rows.append((name, cents))
        def total(self):
            return {{sum(c for _, c in self._rows)}}

    def receipt(cart):
        return "Total: " + str({{cart.total()}})
  decoys:
  - self._rows
  - sum(r[1] for r in cart._rows)
  replies:
  - piece: self._rows
    note: That hands out the stored rows, not an amount.
  - piece: sum(r[1] for r in cart._rows)
    note: It gives the right sum for this class, but it depends on the rows inside.
  reference_answer: Cart adds up its own rows, so only Cart knows their shape.
  difficulty: 3
---

## A small door to a large room {#deep-modules}
<!-- locator: Idea 1 -->
<!-- concept: deep-modules -->
<!-- level: beginner -->

To drive a car you need a wheel and a few pedals. Behind them are thousands of parts. Small surface, large depth. That is a **deep** module.

Now think of a remote control with 60 buttons that only turns on a lamp. A large surface, and hardly anything behind it. That is a **shallow** module.

What you must learn is the cost. What it does for you is the benefit. Look for things with little to learn and much to gain.

<!-- level: intermediate -->

The **interface** is everything that a user must know: names and parameters, but also order of calls, side effects and limits. The **implementation** is everything behind it.

The file calls of Unix are the standard example: `open`, `read`, `write`, `lseek`, `close`. Five calls hide disks, folders, permissions, caching and much more.

A shallow example:

`def add_null_value(key): data[key] = None`

It is as long to call as to write, and one more name to learn.

<!-- level: advanced -->

This goes against the advice to keep every function very short. Splitting has a price: each piece adds an interface, and if two pieces can only be understood together, the reader has to jump back and forth. Length alone is a poor reason to split. The better question is whether the piece has a clear task of its own.

Robert Martin's *Clean Code* argues for very small functions, and the second edition of Ousterhout's book discusses the difference. Depth is also not the same as size: a large module with a large interface is just large.


## Keep it to yourself {#information-hiding}
<!-- locator: Idea 2 -->
<!-- concept: information-hiding -->
<!-- level: beginner -->

At a restaurant you order soup. Which pot is it cooked in? You do not know, and it does not matter. So the cook can buy a new pot tomorrow, and nobody has to print new menus.

If the menu said "soup from the blue pot", a new pot would mean a new menu.

A module should be like the kitchen: it keeps its **decisions** to itself.

<!-- level: intermediate -->

**Information hiding** means that each module contains some design decisions that do not show in its interface: a file format, a data structure, a way of retrying.

**Leakage** is the opposite: one decision is reflected in several modules. If the file format changes, both the reader and the writer must change.

A common source is **temporal decomposition**, when the code is split by the order of events: one class reads the file, another changes it, a third writes it. Two of them know the format. Splitting by *knowledge* would put reading and writing together.

<!-- level: advanced -->

The idea goes back to a paper by David Parnas in 1972. He compared two ways to split the same program: by the steps of processing, and by decisions likely to change. The second was far easier to modify.

Marking a field `private` does not hide a decision. If there is a getter and a setter for it, everybody still knows that it exists and what type it has. On the other hand, hide only what users do not need. If a setting affects the performance they rely on, hiding it creates obscurity instead of simplicity.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, chapters 4 and 5, on deep modules and on information hiding.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout.
