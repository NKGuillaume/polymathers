---
slug: without-an-editor
title: Without an editor
objectives:
- Write a solution as calls to helpers, and say what each helper takes and gives back
- Find a missing return, a wrong name and a loop that goes too far, with your eyes only
concepts:
- outline-with-helpers
- slips-without-an-editor
exercises:
- key: outline-with-helpers-recall-1
  concept: outline-with-helpers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have only a whiteboard. In which order do you write an outline and its helpers?
  typed: true
  text: First come the {{names}} of the helpers. Their {{bodies}} come later, one by one.
  decoys:
  - results
  - tests
  accept:
  - - Names
    - calls
  - - Bodies
    - body
    - code
    - contents
    - details
  reference_answer: The calls show the whole plan. Then you can fill in one helper at a time.
  difficulty: 1
- key: outline-with-helpers-recall-2
  concept: outline-with-helpers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Sam leaves a helper unwritten for now. What must Sam be able to say about it?
  typed: true
  text: What it {{takes}}, and what it {{gives back}}.
  decoys:
  - imports
  - prints
  accept:
  - - Takes
    - gets
    - needs
    - receives
    - is given
    - expects
  - - Gives back
    - returns
    - Returns
    - gives
    - hands back
  reference_answer: That is the contract of the helper. The rest of the code needs nothing more.
  difficulty: 1
- key: outline-with-helpers-apply-1
  concept: outline-with-helpers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Each line is a city and its temperature, such as "Rome 31". Return the names of the three warmest cities.
    Which outline is right?
  options:
  - text: Read lines, put warmest first, take three, take names
    correct: true
  - text: Read lines, take three, put warmest first, take names
    note: This keeps the first three lines, and they need not be the warmest.
  - text: Read and sort everything, then do the rest
    note: '"The rest" is not a name. Nobody can see the plan or object to it.'
  reference_answer: Each helper needs what the one before it gives back. You can take the first three only after
    the order is right.
  difficulty: 2
- key: slips-without-an-editor-recall-1
  concept: slips-without-an-editor
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You check your code on paper for slips. Complete two of the checks.
  typed: true
  text: Every way out needs a {{return}}. Every {{name}} is spelled the same everywhere.
  decoys:
  - comment
  - loop
  accept:
  - - Return
    - return statement
    - result
  - - Name
    - variable
    - variable name
  reference_answer: A first run would show most of these. On paper, only your eyes can.
  difficulty: 1
- key: slips-without-an-editor-recall-2
  concept: slips-without-an-editor
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The list `delays` has 4 items. A loop says `for i in range(len(delays) + 1)`. Compare the last round with
    the list.
  typed: true
  text: In the last round, `i` is {{4}}. But the last place in the list is {{3}}.
  decoys:
  - '5'
  - '2'
  reference_answer: Places start at 0, so 4 items have the places 0 to 3. `range(len(delays))` stops at the right
    place.
  difficulty: 1
- key: slips-without-an-editor-apply-1
  concept: slips-without-an-editor
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    def longest(delays):
        best = 0
        for delay in delays:
            if delay > best:
                best = delay

    print(longest([3, 8]))
    ```
  options:
  - text: '`None`'
    correct: true
  - text: '`8`'
    note: '`best` is 8 at the end, but no line hands it back.'
  - text: '`Error`'
    note: Python does not complain about a missing `return`. That is why you must look for it.
  reference_answer: A function without a `return` gives back `None`.
  difficulty: 2
- key: slips-without-an-editor-connect-1
  concept: slips-without-an-editor
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In Sam's outline, `late = keep_late(trains)` comes before `late = longest_first(late)`. On the first run,
    `longest_first` stops, because `late` is `None`. What is the best guess?
  options:
  - text: '`keep_late` has no `return`'
    correct: true
  - text: '`longest_first` has a wrong body, because it stops there'
    note: It only got a bad value. The helper before it was supposed to return a list.
  - text: The two calls stand in the wrong order
    note: Then `longest_first` would have no list at all yet. Keeping first and sorting then is fine.
  reference_answer: The outline tells you who hands over what. `None` came from the helper that ran before.
  difficulty: 3
- key: outline-with-helpers-do-1
  concept: outline-with-helpers
  kind: check
  dimension: application
  format: blanks
  prompt: Each train is a name and a delay. `late_names([("Ulm", 3), ("Linz", 12)])` returns `['Linz']`, the trains
    over 5 minutes late. The helpers are ready. Complete the outline.
  code: true
  text: |-
    def late_names(trains):
        late = {{keep_late(trains)}}
        return {{names_of(late)}}
    def keep_late(trains):
        return [t for t in trains if t[1] > 5]
    def names_of(trains):
        return [t[0] for t in trains]
  decoys:
  - names_of(trains)
  - keep_late(late)
  replies:
  - piece: names_of(trains)
    gap: 2
    note: This forgets what the first line has kept. For `[("Ulm", 3), ("Linz", 12)]` it returns `['Ulm', 'Linz']`.
  - piece: keep_late(late)
    gap: 2
    note: This keeps the late trains twice and never takes the names. For `[("Ulm", 3), ("Linz", 12)]` it returns
      `[('Linz', 12)]`.
  reference_answer: The first helper needs the delays. After `names_of`, they are gone, so it comes last.
  difficulty: 2
- key: outline-with-helpers-do-2
  concept: outline-with-helpers
  kind: check
  dimension: application
  format: sort
  prompt: You read an outline. Which helpers have one clear job?
  groups:
    One clear job:
    - '`keep_late(trains)`'
    - '`names_of(trains)`'
    - '`longest_first(trains)`'
    Two jobs, or unclear:
    - '`read_and_sort(lines)`'
    - '`do_the_rest(trains)`'
    - '`handle(data)`'
  replies:
  - piece: '`keep_late(trains)`'
    note: 'You know what comes back: only the late trains.'
  - piece: '`names_of(trains)`'
    note: Trains go in, and their names come out.
  - piece: '`longest_first(trains)`'
    note: The name says what the list looks like afterwards.
  - piece: '`read_and_sort(lines)`'
    note: 'The "and" gives it away: these are two jobs.'
  - piece: '`do_the_rest(trains)`'
    note: What is the rest? Only the writer knows.
  - piece: '`handle(data)`'
    note: Every function handles some data. The name says nothing.
  reference_answer: If you can guess what comes back, the name does its work.
  difficulty: 2
- key: outline-with-helpers-do-3
  concept: outline-with-helpers
  kind: check
  dimension: application
  format: choice
  prompt: Sam has not written `longest_first(trains)` yet and wants to go on. What does Mia need to hear about it?
  options:
  - text: What it takes and what it gives back
    correct: true
  - text: How many lines it will have
    note: That does not tell her if it fits between the other helpers.
  - text: Which sorting method Python uses inside
    note: This is inner detail. The other helpers do not depend on it.
  reference_answer: With its contract, a helper can wait. Everything around it can already be checked.
  difficulty: 2
- key: outline-with-helpers-solve-4
  concept: outline-with-helpers
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Return the names of the three students with the best average mark. Put the lines of the outline in order.
    One line is left over.
  items:
  - '`averages = average_of_each(marks)`'
  - '`ranked = best_first(averages)`'
  - '`top = first_three(ranked)`'
  - '`return names_of(top)`'
  decoys:
  - '`top = first_three(averages)`'
  replies:
  - piece: '`top = first_three(averages)`'
    note: These are the first three in the list, and not the best three.
  - piece: '`top = first_three(ranked)`'
    before: '`ranked = best_first(averages)`'
    note: '`ranked` does not exist yet at that point.'
  - piece: '`ranked = best_first(averages)`'
    before: '`averages = average_of_each(marks)`'
    note: Which averages? They have to be worked out first.
  reference_answer: Look at what each line needs. It must have been made by a line above it.
  difficulty: 2
- key: outline-with-helpers-solve-5
  concept: outline-with-helpers
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Sam goes on in two ways. Is it an outline, or an easier version of the task?
  groups:
    An outline:
    - The whole report as four calls, bodies later
    - '`late = keep_late(trains)`, not yet written'
    An easier version:
    - First for one train, then for a list
    - First without the order, then with it
  replies:
  - piece: The whole report as four calls, bodies later
    note: Nothing of the task is missing. Only the details wait.
  - piece: '`late = keep_late(trains)`, not yet written'
    note: The step has its place and its name already.
  - piece: First for one train, then for a list
    note: The long list is dropped for now. That is one demand less.
  - piece: First without the order, then with it
    note: The order is dropped and will come back.
  reference_answer: An outline holds the full task without its details. An easier version is complete, but for a
    smaller task.
  difficulty: 3
- key: outline-with-helpers-solve-6
  concept: outline-with-helpers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You must write a report of ten pages by Friday. Which start is most like an outline?
  options:
  - text: One line for each part that says what the part shows
    correct: true
  - text: The first page in its final form, then the second
    note: If the plan changes on page 6, the first pages were for nothing.
  - text: A list of good sentences that you want to use
    note: Sentences are details. Nobody can see from them how the report goes.
  reference_answer: You see the whole on half a page, and a wrong part costs one line.
  difficulty: 3
- key: slips-without-an-editor-do-1
  concept: slips-without-an-editor
  kind: check
  dimension: application
  format: fix
  prompt: '`longest([4, 0, 9, 2])` must return `9`, but it returns `None`. Find the line and repair it.'
  code: true
  lines:
  - 'def longest(delays):'
  - '    best = 0'
  - '    for delay in delays:'
  - '        if delay > best:'
  - '            best = delay'
  - '    best'
  wrong: 5
  fix: '    return best'
  decoys:
  - '    print(best)'
  - '    return delay'
  replies:
  - piece: '    print(best)'
    note: This shows the 9 on the screen, but hands nothing back. For `[4, 0, 9, 2]` the function still returns
      `None`.
  - piece: '    return delay'
    note: This is the last delay, not the longest. For `[4, 0, 9, 2]` it returns `2`.
  reference_answer: A line with only a name does nothing. The word `return` hands the value back.
  difficulty: 2
- key: slips-without-an-editor-do-2
  concept: slips-without-an-editor
  kind: check
  dimension: application
  format: fix
  prompt: There is at least one delay. `average([4, 8])` must return `6.0`, but it stops with a `TypeError`. Find
    the line and repair it.
  code: true
  lines:
  - 'def average(delays):'
  - '    total = 0'
  - '    for delay in delays:'
  - '        total = total + delays'
  - '    return total / len(delays)'
  wrong: 3
  fix: '        total = total + delay'
  decoys:
  - '        total = delay'
  - '        total = total + 1'
  replies:
  - piece: '        total = delay'
    note: This forgets the delays before. For `[4, 8]` it returns `4.0`.
  - piece: '        total = total + 1'
    note: This counts the delays and does not add them up. For `[4, 8]` it returns `1.0`.
  reference_answer: '`delays` is the whole list, and `delay` is one item of it. One letter makes the difference.'
  difficulty: 2
- key: slips-without-an-editor-do-3
  concept: slips-without-an-editor
  kind: check
  dimension: application
  format: sort
  prompt: Which check finds each slip?
  groups:
    Check the names:
    - The code adds to `total` but returns `totl`
    - '`delays` stands where `delay` is meant'
    Check the first and last round:
    - A loop asks for place 5 in a list of 5
    - A loop never reads the last item
    Check each way out:
    - The function ends without a result
    - The `return` stands inside the loop
  replies:
  - piece: The code adds to `total` but returns `totl`
    note: Compare the spelling of each name with the line that made it.
  - piece: '`delays` stands where `delay` is meant'
    note: Both names exist, so ask for each one what it holds.
  - piece: A loop asks for place 5 in a list of 5
    note: The last place is 4. Look at the last round.
  - piece: A loop never reads the last item
    note: Work out the last value of the loop.
  - piece: The function ends without a result
    note: Follow the code to its last line. Is anything handed back?
  - piece: The `return` stands inside the loop
    note: This way out comes too early.
  reference_answer: Three short readings, each with one question, find more than one long reading.
  difficulty: 2
- key: slips-without-an-editor-solve-4
  concept: slips-without-an-editor
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The function counts the days that are followed by a warmer day. `warmer_next([6, 7, 5])` must return `1`,
    but it stops with an `IndexError`. Find the line and repair it.
  code: true
  lines:
  - 'def warmer_next(temps):'
  - '    count = 0'
  - '    for i in range(len(temps)):'
  - '        if temps[i + 1] > temps[i]:'
  - '            count = count + 1'
  - '    return count'
  wrong: 2
  fix: '    for i in range(len(temps) - 1):'
  decoys:
  - '    for i in range(len(temps) - 2):'
  - '    for i in range(1, len(temps) - 1):'
  replies:
  - piece: '    for i in range(len(temps) - 2):'
    note: This stops one day too early. For `[5, 6, 7]` it returns `1`, but there are 2 such days.
  - piece: '    for i in range(1, len(temps) - 1):'
    note: This leaves out the first day. For `[6, 7, 5]` it returns `0`.
  reference_answer: The code looks at `i + 1`, so `i` must stop one place before the last one.
  difficulty: 2
- key: slips-without-an-editor-solve-5
  concept: slips-without-an-editor
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A slip of the hand, or a wrong idea?
  groups:
    A slip:
    - The last line has no `return`
    - One line says `delya`, all others `delay`
    A wrong idea:
    - It counts trains, but the task asks for minutes
    - It compares neighbours, but the list has no order
  replies:
  - piece: The last line has no `return`
    note: The idea is fine. A word is missing.
  - piece: One line says `delya`, all others `delay`
    note: Two letters are swapped. The plan does not change.
  - piece: It counts trains, but the task asks for minutes
    note: Even without any slip, this answers another question.
  - piece: It compares neighbours, but the list has no order
    note: The code may run perfectly and still be wrong.
  reference_answer: Reading for slips finds the first kind. For the second kind, work through a small example.
  difficulty: 3
- key: slips-without-an-editor-solve-6
  concept: slips-without-an-editor
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You send an invitation to 200 guests. It has dates, names and a map. Which last check finds the most slips?
  options:
  - text: Read once only for dates, then once only for names
    correct: true
  - text: Read it all once more from the top, as fast as you can
    note: You then read what you meant to write, and skip over the slips.
  - text: Ask whether the text sounds friendly
    note: That is about the idea of the text. A wrong date sounds friendly too.
  reference_answer: One question for each reading keeps your eyes on the small things.
  difficulty: 3
---

## Names first, bodies later {#outline-with-helpers}
<!-- locator: Idea 1 -->
<!-- concept: outline-with-helpers -->
<!-- level: beginner -->

Mia shows lines such as "Linz 12". That is a train and its delay in minutes. "Return the names of all trains that are more than 5 minutes late, the longest delay first."

There is only a whiteboard. Sam does not begin with the details. Sam writes four calls: read the trains, keep the late ones, put the longest delay first, take the names.

For each name, Sam says what it takes and what it gives back. Now the whole plan can be seen, and Mia can object. Then Sam writes each helper, one at a time.

If you draw a face, you begin with the outline and add the eyes later. But a sketch may stay rough, and code must be exact in the end.

<!-- level: intermediate -->

The lines look like "Linz 12": a train and its delay in minutes. Return the names of all trains more than 5 minutes late, the longest delay first. Sam writes this on the whiteboard:

```python
def late_report(lines):
    trains = read_trains(lines)
    late = keep_late(trains)
    late = longest_first(late)
    return names_of(late)
```

None of the helpers exists yet. This is an **outline**: the whole solution as calls to helpers with clear names. The bodies come later, one by one.

For each helper, Sam says what it takes and what it gives back: "`keep_late` takes a list of trains and returns those over 5 minutes." With this, a helper can wait.

A face is drawn like that too: the outline first, then the eyes. But a sketch may stay rough. Code must run.

<!-- level: advanced -->

Which helper do you write first? Take the one that holds the idea of the task. If time runs out, `names_of` can stay a name, because everybody can see how it goes. Ask Mia: "Shall I write this one out?"

Two warnings:

- **A name with "and" in it** often hides two jobs. `read_and_sort` cannot be used by somebody who only wants to read.
- **Too many helpers** hide the plan as well. A helper that only adds 1 is not worth a name.

An outline can turn out wrong. Suppose the report must also show the minutes. Then `names_of` comes too early, and you see this in four lines, before you have written forty.

It helps your memory too: you hold one helper in mind at a time.


## One kind of slip at a time {#slips-without-an-editor}
<!-- locator: Idea 2 -->
<!-- concept: slips-without-an-editor -->
<!-- level: beginner -->

Sam has written this on paper:

```python
def longest(delays):
    best = 0
    for i in range(len(delays) + 1):
        if delays[i] > best:
            best = delay[i]
```

The idea is right. But there are three **slips**. The loop goes one step too far. In the last line, `delay` should be `delays`. And nothing is returned.

A first run would show all three. On paper, nobody tells you.

So Sam reads the code three times, each time for one kind of slip. Good proofreaders do this too: once for the numbers, once for the names. But this finds only slips. It does not find a wrong idea.

<!-- level: intermediate -->

This is on paper, and the idea is right. But three things are wrong:

```python
def longest(delays):
    best = 0
    for i in range(len(delays) + 1):
        if delays[i] > best:
            best = delay[i]
```

**Slips** are small mistakes of the hand that an editor or a first run would show. On paper, read once for each kind:

- **Ways out:** does each one return something? Here nothing is returned.
- **Names:** is each name spelled the same everywhere? `delay` does not exist.
- **First and last round:** for 4 delays, `i` goes up to 4. But the last place is 3.

You find more if you look for one thing at a time, as a proofreader does. But a list of slips does not find a wrong idea. That needs an example.

<!-- level: advanced -->

Python hides some slips even when the code runs:

- **No `return`:** the function gives back `None`, without an error. The error comes later, somewhere else.
- **`return` one step too far in:** the loop stops after the first round.
- **Place -1:** `delays[i - 1]` for `i = 0` is the last item, not an error.

Can you avoid slips? Partly. `for delay in delays` has no place numbers, so it cannot go too far. Short functions have fewer ways out.

Make your own list: for two weeks, write down the slips that you make on paper.

If you find one, say so: "I forgot the return." That is better than hoping that nobody sees it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Top-down and bottom-up design](https://en.wikipedia.org/wiki/Top-down_and_bottom-up_design), on Wikipedia: starting with the whole and filling in the parts.
- [Off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error), on Wikipedia: loops that go one step too far, and a fence that needs one more post.
- The lesson "Words that help" in [A Philosophy of Software Design](/pathways/philosophy-of-software-design) is about good names. "Memory that lasts" in [Mind and Behaviour](/pathways/mind-and-behaviour) explains why you can hold only a few things in mind at once.
