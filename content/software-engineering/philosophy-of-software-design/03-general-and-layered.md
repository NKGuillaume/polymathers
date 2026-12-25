---
slug: general-and-layered
title: General parts, clear layers
objectives:
- Shape an interface by the task and not by one caller
- Recognise layers that add nothing
concepts:
- general-purpose-interfaces
- layers-of-abstraction
exercises:
- key: general-purpose-interfaces-recall-1
  concept: general-purpose-interfaces
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should be general in a "somewhat general" module?
  options:
  - text: The interface
    correct: true
  - text: The number of features
    note: Features should cover today's needs and not imagined ones.
  - text: The names, such as `data` or `process`
    note: Vague names make things harder to understand.
  reference_answer: General shape, present needs.
  difficulty: 1
- key: general-purpose-interfaces-recall-2
  concept: general-purpose-interfaces
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What often happens to an interface when it is made more general?
  options:
  - text: It gets smaller
    correct: true
  - text: It needs one method for each caller
    note: That is the special-purpose way.
  - text: It has to be written in another language
    note: The language makes no difference here.
  reference_answer: A few general operations replace many special ones.
  difficulty: 1
- key: general-purpose-interfaces-apply-1
  concept: general-purpose-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A calendar class has `move_to_monday()`, `move_to_tuesday()` and `move_one_day()`. What is the better
    interface?
  options:
  - text: '`move_to(date)`'
    correct: true
  - text: Seven methods, one for each weekday
    note: This makes the special-purpose design complete, not better.
  - text: '`do(action_name)`, with the action as text'
    note: The callers must now know a list of secret words.
  reference_answer: One general operation covers all the cases.
  difficulty: 2
- key: layers-of-abstraction-recall-1
  concept: layers-of-abstraction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should a layer offer in comparison with the one below?
  options:
  - text: A different abstraction
    correct: true
  - text: The same methods with other names
    note: Then it adds cost, and nothing else.
  - text: As many methods as possible
    note: More to learn is not a benefit.
  reference_answer: If two neighbours think in the same terms, one of them may be unnecessary.
  difficulty: 1
- key: layers-of-abstraction-recall-2
  concept: layers-of-abstraction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a pass-through method?
  options:
  - text: One that only calls another like it
    correct: true
  - text: One that is called from many places
    note: That may be a very useful method.
  - text: One that passes a test every time
    note: Passing tests has nothing to do with it.
  reference_answer: It adds something to learn, and does no work.
  difficulty: 1
- key: layers-of-abstraction-apply-1
  concept: layers-of-abstraction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A `UserService` has 12 methods. Each one just calls the method of the same name in `UserStore`. What should
    you consider first?
  options:
  - text: Letting the callers use `UserStore` directly
    correct: true
  - text: Adding a `UserManager` on top of both
    note: That would be one more person who passes the call on.
  - text: Renaming the 12 methods so that they differ
    note: The names would change, and the layer would still do nothing.
  reference_answer: A layer that does nothing can go. It can come back when it has a job.
  difficulty: 2
- key: layers-of-abstraction-connect-1
  concept: layers-of-abstraction
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a text editor, why should the text class not have a method `backspace()`?
  options:
  - text: Keys belong to the layer of the user interface
    correct: true
  - text: Deleting text should not be possible there
    note: It should, as `delete(start, end)`.
  - text: Backspace is needed too rarely for a method
    note: It is one of the most used keys.
  reference_answer: A method made for one key mixes two layers. A general `delete` keeps each layer in its own terms.
  difficulty: 3
- key: general-purpose-interfaces-do-1
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: sort
  prompt: A class that holds text. Is the method general or special?
  groups:
    General:
    - insert(position, text)
    - delete(start, end)
    Special:
    - delete_selected_word()
    - backspace(cursor)
  reference_answer: The two general methods are enough to build both special ones.
  difficulty: 2
- key: general-purpose-interfaces-do-2
  concept: general-purpose-interfaces
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the idea.
  text: The {{interface}} should be general. The {{features}} should cover only today's needs. The result is often
    {{simpler}} than a special-purpose design.
  decoys:
  - colours
  - slower
  reference_answer: General in shape, modest in what it does.
  difficulty: 2
- key: general-purpose-interfaces-solve-3
  concept: general-purpose-interfaces
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The methods of a timer class. One is made for a single screen. Find it and replace it with a general one.
  code: true
  lines:
  - 'def start(self): ...'
  - 'def stop(self): ...'
  - 'def show_red_after_10_minutes(self): ...'
  - 'def reset(self): ...'
  wrong: 2
  fix: 'def elapsed_seconds(self): ...'
  decoys:
  - 'def show_red_after_20_minutes(self): ...'
  - 'def update_kitchen_screen(self): ...'
  reference_answer: The screen can now choose its own colour and limit, and the timer knows nothing about screens.
  difficulty: 2
- key: layers-of-abstraction-do-1
  concept: layers-of-abstraction
  kind: check
  dimension: application
  format: order
  prompt: Order the layers of a file system from the one nearest the user to the one nearest the machine.
  items:
  - Files with names
  - Blocks held in a cache
  - Sectors on the disk
  reference_answer: Each layer thinks in other terms. That is what makes it worth having.
  difficulty: 2
- key: layers-of-abstraction-do-2
  concept: layers-of-abstraction
  kind: check
  dimension: application
  format: sort
  prompt: Does the layer earn its place?
  groups:
    Earns its place:
    - It turns a click into the right command
    - It looks at a request and chooses who handles it
    Adds nothing:
    - Each method calls a method with the same name
  reference_answer: A layer should change the way of thinking, or do some work of its own.
  difficulty: 2
- key: layers-of-abstraction-solve-3
  concept: layers-of-abstraction
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the diagnosis.
  text: A method that only calls another with the same parameters is a {{pass-through method}}. It adds something
    to {{learn}}, but does no {{work}}.
  decoys:
  - dispatcher
  - harm
  reference_answer: A dispatcher also calls other methods, but it decides which one. That is work.
  difficulty: 2
- key: general-purpose-interfaces-distinguish-1
  concept: general-purpose-interfaces
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A playlist screen has two buttons, to move a song up or down. Nothing else is planned. Sort the proposed
    methods.
  groups:
    General, for today:
    - '`move(song, position)`'
    - '`position_of(song)`'
    Made for one caller:
    - '`on_up_arrow(song)`'
    - '`move_down_button(song)`'
    Feature nobody needs:
    - '`shuffle(seed)`'
    - '`export_as_pdf()`'
  replies:
  - piece: '`move(song, position)`'
    note: Both buttons can be built from it, and it knows nothing about buttons.
  - piece: '`position_of(song)`'
    note: A plain question that both buttons need, with no screen in it.
  - piece: '`on_up_arrow(song)`'
    note: The playlist now knows about an arrow on a screen.
  - piece: '`move_down_button(song)`'
    note: Named after a button, so no other caller can sensibly use it.
  - piece: '`shuffle(seed)`'
    note: A new feature. A general shape does not mean extra features.
  - piece: '`export_as_pdf()`'
    note: Nothing planned asks for it.
  reference_answer: Make the shape general, and keep the features to what is needed now.
  difficulty: 3
- key: general-purpose-interfaces-transfer-1
  concept: general-purpose-interfaces
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A library system needs two things: the desk lists loans due today, and a mail job lists loans due in
    three days. Nothing else is planned. Which interface fits best?'
  options:
  - text: '`loans_due(date)`'
    correct: true
  - text: '`due_for_desk()` and `due_for_mail()`'
    note: One method for each caller, and a third caller would need a third.
  - text: '`search(table, filter, sort, join)`'
    note: Far more than is needed, and each caller has to build the query.
  reference_answer: One operation covers both needs, and each caller picks the date.
  difficulty: 3
- key: layers-of-abstraction-distinguish-1
  concept: layers-of-abstraction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line is the body of a `get(key)` method in an upper layer. Does the layer add something?
  groups:
    Only passes through:
    - '`return store.get(key)`'
    - '`value = db.get(key); return value`'
    Adds something:
    - '`return shards[key % 4].get(key)`'
    - '`return json.loads(store.get(key))`'
  replies:
  - piece: '`return store.get(key)`'
    note: The same call with the same result.
  - piece: '`value = db.get(key); return value`'
    note: An extra variable changes nothing about what the caller sees.
  - piece: '`return shards[key % 4].get(key)`'
    note: It chooses which store to ask. A dispatcher does real work.
  - piece: '`return json.loads(store.get(key))`'
    note: 'Text goes in below and a value comes out above: a different abstraction.'
  reference_answer: Looking alike is not the test. Ask whether the layer decides or translates anything.
  difficulty: 3
- key: layers-of-abstraction-transfer-1
  concept: layers-of-abstraction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A drawing program has a `Canvas` with `draw_line(a, b)` and `draw_text(p, s)`. Which new class earns its
    place?
  options:
  - text: '`Chart`, with `show(sales)`'
    correct: true
  - text: '`Painter`, with the same two methods'
    note: It would pass every call on and add nothing.
  - text: '`Pen`, where `line` calls `draw_line`'
    note: A new name for the same operation is still a pass-through.
  reference_answer: A chart thinks in sales figures and turns them into lines and text. That is a different abstraction.
  difficulty: 3
---

## A knife, not an egg slicer {#general-purpose-interfaces}
<!-- locator: Idea 1 -->
<!-- concept: general-purpose-interfaces -->
<!-- level: beginner -->

An egg slicer does one thing. For tomatoes you need another tool, for cheese a third. Soon the drawer will not close.

A good knife is *more general*, and also *simpler*. One thing to learn, and it covers all these jobs.

The surprise is that an interface for the general case is often smaller than one for a special case.

<!-- level: intermediate -->

Take a text editor. A special-purpose text class might offer `backspace(cursor)`, `delete(cursor)` and `delete_selection(selection)`. Each serves one button.

A **somewhat general-purpose** class offers `insert(position, text)` and `delete(start, end)`. The buttons are built from these. The text class now knows nothing about cursors or keys.

"Somewhat" matters. The *functions* cover today's needs. The *interface* is general enough for other uses.

Ask: what is the simplest interface that covers all my present needs?

<!-- level: advanced -->

This seems to clash with **YAGNI**, "you aren't gonna need it". The difference is in what gets generalised. YAGNI warns against building features for imagined needs. Here the features stay the same, and only their shape becomes more general.

A sign of having gone too far is that the common case needs a lot of extra code, because the interface gives only tiny building blocks. If a simple deletion takes a loop over single characters, the interface is too low. Good libraries sometimes offer both: a general core, and a few convenient calls on top of it.


## Every layer must earn its place {#layers-of-abstraction}
<!-- locator: Idea 2 -->
<!-- concept: layers-of-abstraction -->
<!-- level: beginner -->

You call a company. The first person says: "I'll pass you on." The second says the same. So does the third.

Three people, and none of them helped. You just waited longer.

Now a good front desk: you say "my bill is wrong", and they turn that into the right form for the right office. This layer *changes* something: your words become their process.

In software, each layer should do the same: offer another way of seeing things.

<!-- level: intermediate -->

In a file system, the top layer thinks of files, the next one of blocks in a cache, and the lowest one of the disk. Each has a **different abstraction**.

A **pass-through method** does nothing but call another one with nearly the same signature. It is a warning sign: the two classes have no clear division of work.

Remedies: let callers use the lower class directly, move the work into one of the classes, or join them.

A **pass-through variable** is carried along a chain of functions that do not use it. A shared context object is one way out, though not a perfect one.

<!-- level: advanced -->

Two methods with the same signature are not always wrong. A **dispatcher** looks at a request and chooses who handles it. And several implementations of one interface, such as different disk drivers, are meant to look alike. In both cases each piece adds something.

**Decorators** are doubtful more often. They wrap an object, add a little, and repeat its whole interface. Java's early input streams are the book's example: you must wrap a stream to get buffering, though nearly everybody wants it. The common case should have been the default.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, chapters 6 and 7, on general-purpose modules and on layers.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout.
