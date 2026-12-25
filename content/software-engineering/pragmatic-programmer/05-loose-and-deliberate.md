---
slug: loose-and-deliberate
title: Loose parts, clear reasons
objectives:
- Spot code that knows too much about other parts
- Tell working code from code that happens to work
concepts:
- decoupling
- deliberate-programming
exercises:
- key: decoupling-recall-1
  concept: decoupling
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "tell, don't ask" mean?
  options:
  - text: Let the object that has the data do the work
    correct: true
  - text: Never call a function that returns something
    note: Returning values is fine. The point is where decisions are made.
  - text: Document each call for the next reader
    note: That is useful, but it is something else.
  reference_answer: Otherwise your code takes on knowledge that belongs to another part.
  difficulty: 1
- key: decoupling-recall-2
  concept: decoupling
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the problem with `a.b.c.d.run()`?
  options:
  - text: It depends on the inside of several parts
    correct: true
  - text: It is too slow because of the dots
    note: The cost in time is tiny.
  - text: It cannot be tested in any language
    note: It can be, but with a lot of setup.
  reference_answer: If any link in the chain changes, this line breaks.
  difficulty: 1
- key: decoupling-apply-1
  concept: decoupling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Twelve places in the code read `user.address.country.taxRate`. Tax now depends on the region too. What
    would have limited the work?
  options:
  - text: One method, such as `user.taxRate()`
    correct: true
  - text: A shorter name for the field `taxRate`
    note: Twelve places would still know the way to it.
  - text: A copy of the rate in each of the twelve places
    note: Then twelve copies must be kept right as well.
  reference_answer: With one method, the path is known in just one place.
  difficulty: 2
- key: deliberate-programming-recall-1
  concept: deliberate-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is "programming by coincidence"?
  options:
  - text: Relying on code without knowing why it works
    correct: true
  - text: Two people writing the same code by chance
    note: That is a different kind of coincidence.
  - text: Writing code that uses random numbers
    note: Such code can be fully understood.
  reference_answer: It works until the lucky conditions change.
  difficulty: 1
- key: deliberate-programming-recall-2
  concept: deliberate-programming
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you do when code works by surprise?
  options:
  - text: Find out why, then go on
    correct: true
  - text: Go on quickly before it stops working
    note: It may stop later, when it is harder to trace.
  - text: Delete it, since surprises are always wrong
    note: It may be right. You just do not know yet.
  reference_answer: Understanding turns luck into something that you can rely on.
  difficulty: 1
- key: deliberate-programming-apply-1
  concept: deliberate-programming
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your code reads files in a folder and relies on them arriving in alphabetical order. The documentation
    says nothing about order. What should you do?
  options:
  - text: Sort the list in your own code
    correct: true
  - text: Nothing, as it has always been in order
    note: On another system the order may be different.
  - text: Add a comment that says the order is alphabetical
    note: The comment does not make it true.
  reference_answer: Do not rely on what nobody promised. Make it so yourself.
  difficulty: 2
- key: deliberate-programming-connect-1
  concept: deliberate-programming
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A module works only because another one happens to run first and fills a global list. Which two problems
    does it have?
  options:
  - text: Hidden coupling, and an unstated assumption
    correct: true
  - text: Too many tests, and too many comments
    note: Nothing suggests either. A test would have helped.
  - text: Slow code, and too little memory
    note: Neither has anything to do with the order of running.
  reference_answer: The dependence is real but invisible, and it works by luck.
  difficulty: 3
- key: decoupling-do-1
  concept: decoupling
  kind: check
  dimension: application
  format: sort
  prompt: Does the code reach into another part's insides?
  groups:
    Reaches inside:
    - order.customer.wallet.cards[0].charge(20)
    - Reading another module's private list
    Asks politely:
    - order.pay(20)
    - customer.send_receipt()
  reference_answer: The polite versions go on working when the insides change.
  difficulty: 2
- key: decoupling-do-2
  concept: decoupling
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the rule.
  text: Tell, don't {{ask}}. The part that holds the {{data}} should do the work. Then a change to its insides breaks
    {{nothing}} outside.
  decoys:
  - answer
  - screen
  - everything
  reference_answer: The cashier asks you to pay, and does not search your pockets.
  difficulty: 2
- key: decoupling-solve-3
  concept: decoupling
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Order these from the tightest coupling to the loosest.
  items:
  - Changing another object's private fields
  - Calling a method of a particular class
  - Sending an event that anybody may listen to
  reference_answer: 'Looser is not always better: with events it is harder to see who does what.'
  difficulty: 2
- key: deliberate-programming-do-1
  concept: deliberate-programming
  kind: check
  dimension: application
  format: sort
  prompt: On purpose, or by coincidence?
  groups:
    On purpose:
    - I sort the list because the order is not guaranteed
    - I can explain each line
    By coincidence:
    - I added a second save, and then it worked
    - It has always arrived in the right order so far
  reference_answer: If you cannot say why, you cannot say when it will stop.
  difficulty: 2
- key: deliberate-programming-do-2
  concept: deliberate-programming
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the advice.
  text: Rely only on what is {{documented}}. Write your {{assumptions}} down, or check them. If something works
    by surprise, find out {{why}}.
  decoys:
  - popular
  - passwords
  - who did it
  reference_answer: The surprise is a sign that you are missing something.
  difficulty: 2
- key: deliberate-programming-solve-3
  concept: deliberate-programming
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A programmer explains a piece of code. Find the line that rests on luck, and fix it.
  lines:
  - We read the settings at the start.
  - Then we wait 2 seconds, and the server is usually ready.
  - Then we send the first request.
  - If it is refused, we log the reason and stop.
  wrong: 1
  fix: Then we ask the server until it says that it is ready.
  decoys:
  - Then we wait 5 seconds, and it is nearly always ready.
  - Then we send the request twice.
  reference_answer: '"Usually" is the clue. Check for the condition that you need.'
  difficulty: 2
- key: decoupling-distinguish-1
  concept: decoupling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Counting dots is not the test. Does the line depend on the insides of other parts?
  groups:
    Reaches inside:
    - '`app.db.pool.links[0].send(q)`'
    - '`car.engine.pump.valve.open()`'
    Just a pipeline:
    - '`text.strip().lower().split()`'
    - '`name.title().replace(" ", "")`'
  replies:
  - piece: '`app.db.pool.links[0].send(q)`'
    note: It relies on a database, a pool, a list and which entry counts.
  - piece: '`car.engine.pump.valve.open()`'
    note: Any change to how a car is built can break it.
  - piece: '`text.strip().lower().split()`'
    note: Each step gives an ordinary string or list. Nothing private is exposed.
  - piece: '`name.title().replace(" ", "")`'
    note: Every call is part of the public string type.
  reference_answer: Long chains of the same well-known types are fine. Walking through other objects is not.
  difficulty: 3
- key: decoupling-transfer-1
  concept: decoupling
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: '`warn` should use only methods of the car, so that cars without a tank, such as electric ones, can work
    too. Fix the line.'
  code: true
  lines:
  - 'class Car:'
  - '    def __init__(self, tank): self.tank = tank'
  - '    def low(self): return self.tank.is_low()'
  - 'def warn(car): return car.tank.ml < 500'
  wrong: 3
  fix: 'def warn(car): return car.low()'
  decoys:
  - 'def warn(car): return car.tank.is_low()'
  - 'def warn(car): return car.is_low()'
  replies:
  - piece: 'def warn(car): return car.tank.is_low()'
    note: Better than reading the number, but it still needs the car to have a tank.
  - piece: 'def warn(car): return car.is_low()'
    note: A car has no method of that name, so this fails.
  reference_answer: The car answers for itself, and how it stores its fuel or charge is its own business.
  difficulty: 3
- key: deliberate-programming-distinguish-1
  concept: deliberate-programming
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In Python 3.7 or later, what can your code rely on?
  groups:
    Documented:
    - A dict keeps the order keys were added
    - '`sorted` keeps equal items in their old order'
    Only luck:
    - A set of words loops in the same order each run
    - '`os.listdir` gives names in alphabetical order'
  replies:
  - piece: A dict keeps the order keys were added
    note: The language promises this since version 3.7.
  - piece: '`sorted` keeps equal items in their old order'
    note: The documentation promises a stable sort.
  - piece: A set of words loops in the same order each run
    note: A set has no promised order, and for strings it can differ between runs.
  - piece: '`os.listdir` gives names in alphabetical order'
    note: The documentation says that the order is arbitrary.
  reference_answer: Something you have seen happen is not something you have been promised.
  difficulty: 3
- key: deliberate-programming-transfer-1
  concept: deliberate-programming
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Tests with a limit of 100 passed. With the limit at 1000, `full` answers False for a count of 1000 read
    from a file. Fix the line.
  code: true
  lines:
  - LIMIT = 1000
  - 'def full(count):'
  - '    return count is LIMIT'
  wrong: 2
  fix: '    return count == LIMIT'
  decoys:
  - '    return count is int(LIMIT)'
  - '    return id(count) == id(LIMIT)'
  replies:
  - piece: '    return count is int(LIMIT)'
    note: '`is` still asks whether both names point at one object, not whether the numbers are equal.'
  - piece: '    return id(count) == id(LIMIT)'
    note: Comparing ids is the same test as `is`, written differently.
  reference_answer: '`is` happened to work because CPython reuses small numbers. Only `==` promises to compare values.'
  difficulty: 3
---

## Do not reach into other people's pockets {#decoupling}
<!-- locator: Idea 1 -->
<!-- concept: decoupling -->
<!-- level: beginner -->

You are paying in a shop. The cashier does not take your wallet out of your pocket, open it and pick out the money. The cashier *asks*, and you pay. How you carry your money is your own business.

Code should do the same. Tell another part what you need. Do not reach inside it.

If you reach inside, your code breaks as soon as they buy a new wallet.

<!-- level: intermediate -->

A chain like this one is a warning sign:

`order.customer.wallet.cards[0].charge(20)`

This line knows that a customer has a wallet, that the wallet has cards, and that the first one counts. A change to any of these breaks it.

Better: `order.pay(20)`. This is **tell, don't ask**: give the object that holds the data the job to do.

Other sources of coupling: global variables, shared databases, and inheritance used only to reuse code.

<!-- level: advanced -->

The rule against long chains is known as the **Law of Demeter**. Counting dots is a poor way to apply it. `names.filter(f).map(g).join(", ")` has many dots, but each step returns the same well-known kind of thing, and nothing private is exposed.

Events loosen things further: the sender does not know who listens. The price is that nobody can read the flow in one place any more, and that errors have no obvious receiver. Loose coupling moves complexity to the connections between parts. It does not make it vanish.


## "It works, but I don't know why" {#deliberate-programming}
<!-- locator: Idea 2 -->
<!-- concept: deliberate-programming -->
<!-- level: beginner -->

You cross a field and nothing happens. You cross it again. Still nothing. Is it safe?

If it is a minefield, you were lucky twice.

Code can be like that. You try things until it runs. It runs! But if you do not know *why* it works, you do not know *when* it will stop.

Before you go on, ask: "Could I explain this to a colleague, line by line?"

<!-- level: intermediate -->

The authors call this **programming by coincidence**. Typical signs:

- calls that you added "just in case", and nobody dares to remove
- code that relies on an order that is not documented
- "it works on my machine"

**Example.** This should open the newest report:

```python
names = os.listdir("reports")
latest = names[-1]
```

It works on your machine, where the names happen to come back in order. But Python's documentation says that the order is arbitrary. On the server, you may get an old report.

If every name begins with its date, like `2026-03-01.csv`, you can say what you mean:

```python
latest = max(names)
```

Now the order of the list does not matter. What the code relies on is the date in the name, and you know it.

Programming **on purpose** means:

- know what you rely on, and rely only on what is documented
- write assumptions down, or test them with an assertion
- when something works by surprise, find out why before you build on it

<!-- level: advanced -->

There is a law for this, named after Hyrum Wright: with enough users, *every* observable behaviour of a system will be relied on by somebody, whatever the documentation promises. From the other side, that is programming by coincidence by the users. Some systems defend themselves. Go visits the entries of a map in a random order, partly so that nobody can come to rely on it.

Code suggested by a tool deserves the same question. It may be plausible, pass the test at hand, and rest on an assumption that nobody has stated.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapters 5 and 7: Bend, or Break, and While You Are Coding.
- [Tips from the book](https://pragprog.com/tips/), listed by the publisher.
