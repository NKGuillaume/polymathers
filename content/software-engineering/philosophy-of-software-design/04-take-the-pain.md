---
slug: take-the-pain
title: Take the pain yourself
objectives:
- Decide who should handle a complication
- Redefine an operation so that an error disappears
concepts:
- pulling-complexity-down
- defining-errors-away
exercises:
- key: pulling-complexity-down-recall-1
  concept: pulling-complexity-down
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What matters more, if you must choose?
  options:
  - text: A simple interface
    correct: true
  - text: A simple implementation
    note: It is written once, but used many times.
  - text: A short list of authors
    note: This has nothing to do with the design.
  reference_answer: Few people write a module, and many use it.
  difficulty: 1
- key: pulling-complexity-down-recall-2
  concept: pulling-complexity-down
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are settings often a bad sign?
  options:
  - text: They hand a hard decision to the user
    correct: true
  - text: They make a program slower to start
    note: This is hardly ever the point.
  - text: They cannot be documented
    note: They can. The user still has to decide.
  reference_answer: Often the module could find a good value by itself.
  difficulty: 1
- key: pulling-complexity-down-apply-1
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A library asks every caller to choose a buffer size. Few know what to choose. What is the best change?
  options:
  - text: Choose a good size inside, and allow an override
    correct: true
  - text: Explain the choice in a longer manual
    note: Every user would still have to learn it.
  - text: Raise an error if the size is a poor one
    note: Now they are also punished for not knowing.
  reference_answer: The author solves it once. Experts can still step in.
  difficulty: 2
- key: defining-errors-away-recall-1
  concept: defining-errors-away
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "define errors out of existence" mean?
  options:
  - text: Choose a meaning in which the case is normal
    correct: true
  - text: Catch every error and say nothing
    note: That hides errors that somebody may need to know about.
  - text: Write code that never makes a mistake
    note: Nobody can. The point is the definition of the operation.
  reference_answer: Turning off a lamp that is off is not an error.
  difficulty: 1
- key: defining-errors-away-recall-2
  concept: defining-errors-away
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does Python return for `[1, 2, 3][1:10]`?
  options:
  - text: '`[2, 3]`'
    correct: true
  - text: An error, since index 10 is missing
    note: A single index would raise one. A slice does not.
  - text: An empty list, as a safe default
    note: It gives all the elements that do exist.
  reference_answer: The slice means "those elements in the range that exist", so nothing can go wrong.
  difficulty: 1
- key: defining-errors-away-apply-1
  concept: defining-errors-away
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '`unsubscribe(email)` raises an error if the address is not on the list. Callers all catch it and ignore
    it. What is the better definition?'
  options:
  - text: '"Afterwards, this address is not on the list"'
    correct: true
  - text: '"Raises a more detailed error with a code"'
    note: The callers would ignore this one as well.
  - text: '"Must be called only after a check"'
    note: Each caller now needs a check, and the list may change in between.
  reference_answer: What callers want is the end state. With this meaning, there is nothing to catch.
  difficulty: 2
- key: defining-errors-away-connect-1
  concept: defining-errors-away
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why is defining errors away a case of pulling complexity down?
  options:
  - text: One choice inside removes work from every caller
    correct: true
  - text: It moves error handling up to the user
    note: That is the opposite direction.
  - text: It makes the inside of the module empty
    note: The inside may well become a little more complex.
  reference_answer: The author thinks once, and all the callers have one case less.
  difficulty: 3
- key: pulling-complexity-down-do-1
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: sort
  prompt: Who carries the burden?
  groups:
    The module:
    - It measures the network and chooses the waiting time
    - It has a good default for each setting
    Every user:
    - They must pick a buffer size
    - They must call three functions in the right order
  reference_answer: One author can take trouble once, and spare all the users.
  difficulty: 2
- key: pulling-complexity-down-do-2
  concept: pulling-complexity-down
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the reasoning.
  text: A module is written {{once}} and used {{many times}}. So a simple {{interface}} matters more than simple
    code inside.
  decoys:
  - in a hurry
  - manual
  reference_answer: The maker takes the trouble, and all the others are spared.
  difficulty: 2
- key: pulling-complexity-down-solve-3
  concept: pulling-complexity-down
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A library for downloads. Find the line that leaves a hard problem to every caller, and fix it.
  code: true
  lines:
  - 'def download(url):'
  - '    data = try_download(url)'
  - '    if data is None: raise Error("busy, retry in your own code")'
  - '    return data'
  wrong: 2
  fix: '    if data is None: data = retry_with_pauses(url)'
  decoys:
  - '    if data is None: return "busy"'
  - '    if data is None: print("please retry")'
  reference_answer: Retrying is part of the job, and the library knows best how to do it.
  difficulty: 2
- key: defining-errors-away-do-1
  concept: defining-errors-away
  kind: check
  dimension: application
  format: sort
  prompt: What does each meaning do with the odd case?
  groups:
    No error left:
    - '"Make sure the lamp is off"'
    - '"Give me those items in the range that exist"'
    Error remains:
    - '"Switch off a lamp that is on"'
    - '"Give me items 1 to 10, all of which must exist"'
  reference_answer: The outcome is the same. The definition is different.
  difficulty: 2
- key: defining-errors-away-do-2
  concept: defining-errors-away
  kind: check
  dimension: application
  format: blanks
  prompt: Python's slices never complain about the range. Complete the results.
  code: true
  text: |-
    letters = ["a", "b", "c"]
    letters[1:10]  gives  {{["b", "c"]}}
    letters[5:9]   gives  {{[]}}
  decoys:
  - an error
  - '["a"]'
  reference_answer: A slice means "whatever exists in this range", even if that is nothing.
  difficulty: 2
- key: defining-errors-away-solve-3
  concept: defining-errors-away
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Make this function end quietly when there is nothing to do. Find the line and fix it.
  code: true
  lines:
  - 'def unsubscribe(email):'
  - '    members.remove(email)  # error if missing'
  - '    save(members)'
  wrong: 1
  fix: '    members.discard(email)  # fine if missing'
  decoys:
  - '    members.add(email)'
  - '    members.clear()'
  reference_answer: For a Python set, remove raises an error if the item is missing, and discard does not. The promise
    is now "afterwards, it is not there".
  difficulty: 2
- key: pulling-complexity-down-distinguish-1
  concept: pulling-complexity-down
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A file storage library can measure the network. It knows nothing about the law or the company's rules.
    Who should decide?
  groups:
    The library:
    - How long to pause before trying again
    - How large each uploaded piece is
    The application:
    - How many years invoices must be kept
    - Which staff may open a salary file
  replies:
  - piece: How long to pause before trying again
    note: It can watch the failures and timing, which the caller cannot see well.
  - piece: How large each uploaded piece is
    note: It can measure the speed and pick a size.
  - piece: How many years invoices must be kept
    note: That is a legal rule. The library has no way to know it.
  - piece: Which staff may open a salary file
    note: That is company policy, not a technical detail.
  reference_answer: Pull down technical choices the module can make well. Leave policy with those who answer for
    it.
  difficulty: 3
- key: pulling-complexity-down-transfer-1
  concept: pulling-complexity-down
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'Callers pass `read_port` the raw text of a setting: it may be empty, or have spaces or a newline around
    the number. They should need no checks of their own. Fill the gaps.'
  code: true
  text: |-
    def read_port(raw):
        text = {{raw.strip()}}
        return {{int(text) if text else 8080}}
  decoys:
  - raw.rstrip("\n")
  - raw.split()
  - int(text)
  - text or 8080
  replies:
  - piece: raw.rstrip("\n")
    note: Spaces stay, so a setting of only spaces still breaks.
  - piece: raw.split()
    note: This gives a list, which `int` cannot read.
  - piece: int(text)
    note: An empty setting raises an error that each caller must handle.
  - piece: text or 8080
    note: A number that is given comes back as text, so callers must convert it.
  reference_answer: The function takes the messy cases, and every caller gets a number.
  difficulty: 3
- key: defining-errors-away-distinguish-1
  concept: defining-errors-away
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Three ways of dealing with an error. Which is which?
  groups:
    Defined away:
    - '`clear_alarm()` means: afterwards no alarm is set'
    - A search with no matches returns an empty list
    Masked low down:
    - The network layer resends a lost packet itself
    - A disk driver reads a bad block a second time
    Handled high up:
    - One handler at the top answers every bad request
    - The main loop logs any failed job and goes on
  replies:
  - piece: '`clear_alarm()` means: afterwards no alarm is set'
    note: With no alarm set, the promise already holds. There is no error at all.
  - piece: A search with no matches returns an empty list
    note: No match is an ordinary answer under this meaning.
  - piece: The network layer resends a lost packet itself
    note: Loss still happens, but code above never hears of it.
  - piece: A disk driver reads a bad block a second time
    note: The failure is real, and it is repaired where it occurs.
  - piece: One handler at the top answers every bad request
    note: The errors travel up and are dealt with in one place.
  - piece: The main loop logs any failed job and goes on
    note: Many kinds of failure meet one handler.
  reference_answer: Defining away removes the case. Masking and collecting still have an error to handle.
  difficulty: 3
- key: defining-errors-away-transfer-1
  concept: defining-errors-away
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: '`bare(tag)` should return a tag without its leading `#`, and a tag that has none as it is. No input should
    raise an error. Fix the line.'
  code: true
  lines:
  - 'def bare(tag):'
  - '    return tag[tag.index("#") + 1:]'
  wrong: 1
  fix: '    return tag.removeprefix("#")'
  decoys:
  - '    return tag[1:]'
  - '    return tag.split("#")[1]'
  replies:
  - piece: '    return tag[1:]'
    note: A tag with no `#` loses its first letter.
  - piece: '    return tag.split("#")[1]'
    note: With no `#` there is only one part, so this raises an error.
  reference_answer: 'The meaning is now "the tag without a leading #", which every string can satisfy.'
  difficulty: 3
---

## One suffers, a thousand do not {#pulling-complexity-down}
<!-- locator: Idea 1 -->
<!-- concept: pulling-complexity-down -->
<!-- level: beginner -->

A shelf arrives in 40 pieces with poor instructions. The maker saved an hour. A thousand customers lose two hours each.

It would have been better if the maker had taken the trouble once.

A module has few authors and many users. So if something is difficult, solve it *inside*. Do not pass it on to everybody who uses it.

<!-- level: intermediate -->

The rule: a **simple interface** matters more than a simple implementation.

**Settings** are a typical way to push complexity up. "How often should we retry?" becomes an option, and the user has to decide. Often the module knows more than the user: it can measure response times and work out a good value itself.

Before you add an option, ask: "Will users really know a better value than I can find out here?" If you must have it, give it a good default.

<!-- level: advanced -->

The rule has conditions. Pulling complexity down makes sense if it is closely related to what the module already does, if it simplifies many places above, and if it makes the interface simpler. Pulling *unrelated* knowledge down is leakage in the other direction. The text class should not learn about the backspace key just because this would make the caller shorter.

Policy is another limit. How long to keep customer data is not a technical detail for a storage library to settle. Some decisions belong to those who answer for them, and then a visible setting is honest design.


## The best error is no error {#defining-errors-away}
<!-- locator: Idea 2 -->
<!-- concept: defining-errors-away -->
<!-- level: beginner -->

A light switch: what happens if you switch *off* a lamp that is already off? Nothing. It is not an error. You wanted it off, and it is off.

Imagine if the switch complained: "Error! The lamp is already off." You would have to check before each use.

Many errors in programs are like that. Choose the *meaning* well, and they are gone.

<!-- level: intermediate -->

Compare two meanings of `remove(file)`:

- "Delete this file." If it does not exist, that is an error.
- "Make sure that this file does not exist." If it does not, all is well.

With the second meaning, one error case disappears, and so does the code for it in every caller.

Another example: Python's slices. `[1, 2, 3][1:10]` gives `[2, 3]` and raises no error.

If an error has to remain: handle it low down (**masking**), or handle many kinds at one place high up (**aggregation**).

<!-- level: advanced -->

Exception code is hard to test and rarely runs, so its own errors go unnoticed for a long time. A study of failures in distributed systems by Yuan and others (2014) found that most catastrophic ones came from wrong handling of errors that the software had itself signalled.

The technique can be abused. If a network module swallows every failure, its users lose information that they need. The test is whether a caller would *want* to act on it. And "make sure it is gone" can hide a typing error in the file name. You decide which mistake is more important to notice.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, the chapters on pulling complexity downwards and on defining errors out of existence.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout.
