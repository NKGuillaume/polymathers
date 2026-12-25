---
slug: nested-boxes
title: Nested boxes
objectives:
- Recognise questions in which the last opened thing closes first
- Match pairs with a stack, and stop at the first closing sign that does not fit
- Explain why the stack must be empty at the end
concepts:
- matching-pairs-stack
- closing-order-check
- leftover-openers
exercises:
- key: matching-pairs-stack-do-1-reason
  concept: matching-pairs-stack
  kind: check
  dimension: comprehension
  format: choice
  prompt: You open a suitcase. In it you open a washbag, and you close the washbag again. Then you open a shoe box,
    which also lies in the suitcase. A box may close only when everything in it is closed. What closes next?
  options:
  - text: The suitcase
    note: Something in it is still open. Which box did you open last?
  - text: The shoe box
    correct: true
  - text: The washbag
    note: It is closed already, so its note has left the pile.
  reference_answer: The pile holds the notes suitcase and shoe box. The one on top closes next. The note for the washbag
    came and went in between.
  difficulty: 1
- key: matching-pairs-stack-do-2-reason
  concept: matching-pairs-stack
  kind: check
  dimension: application
  format: blanks
  prompt: The signs of the text ([])[ come one after another. Opening signs go on a stack, and closing signs take
    one off. The top of the stack is on the right. Finish the trace.
  text: |-
    ( comes: the stack holds (
    [ comes: the stack holds {{( [}}
    ] comes: {{[}} leaves the stack.
    ) comes: {{(}} leaves the stack. Now the stack is {{empty}}.
    [ comes: the stack holds [ and the text ends.
  decoys:
  - '[ ('
  - ( [ ]
  replies:
  - piece: '[ ('
    gap: 1
    note: The top is on the right. Which sign came last?
  - piece: ( [ ]
    gap: 1
    note: The ] has not come yet. And a closing sign never goes on the stack.
  - piece: (
    gap: 2
    note: The ( lies below. Which sign is on top when the ] comes?
  reference_answer: The last [ has no partner, so the text is not nested correctly. At the fourth sign everything
    was still in order.
  difficulty: 2
- key: matching-pairs-stack-do-3-rebuild
  concept: matching-pairs-stack
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return `True` if every bracket in `text` is closed in the right order. The text holds only brackets.

    Example: `lids_fit("([]{})")` returns `True`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    PARTNER = {")": "(", "]": "[", "}": "{"}
    def lids_fit(text):
        open_boxes = []
  - '    for sign in text:'
  - |2-
            if sign not in PARTNER:
                open_boxes.append(sign)
  - |2-
            elif not open_boxes or open_boxes.pop() != PARTNER[sign]:
                return False
  - '    return not open_boxes'
  decoys:
  - '    return True'
  - |2-
            elif open_boxes.pop() != PARTNER[sign]:
                return False
  replies:
  - piece: '    return True'
    note: A box that is never closed is not noticed. `lids_fit("(")` returns `True`.
  - piece: |2-
              elif open_boxes.pop() != PARTNER[sign]:
                  return False
    note: There may be no open box at all. `lids_fit(")")` stops with an `IndexError`.
  reference_answer: Opening signs go on the stack. Each closing sign takes off the top and compares it with the partner
    it needs. At the end nothing may be left.
  difficulty: 2
- key: matching-pairs-stack-do-4-recognise
  concept: matching-pairs-stack
  kind: check
  dimension: comprehension
  format: choice
  prompt: For which question do you need a pile of notes?
  options:
  - text: Does a text have as many opening quotes as closing ones?
    note: Two numbers are enough for that. The question does not ask about the order.
  - text: Does any user name come twice in a list of new accounts?
    note: Nothing opens or closes here. A set of names seen is enough.
  - text: Is every tag of a web page closed inside the tag around it?
    correct: true
  reference_answer: The clue is that things lie inside each other. Then the one opened last must close first, and
    you must know which one that is.
  difficulty: 2
- key: closing-order-check-do-1-reason
  concept: closing-order-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Three folders are opened inside each other: first the letters, in them the bills, and in the bills the
    photos. They are closed in this order: photos, letters, bills. Where does the order go wrong?'
  options:
  - text: At the second one, the letters
    correct: true
  - text: At the first one, the photos
    note: The photos were opened last, so they may close first.
  - text: Nowhere, as each folder is closed once
    note: The numbers are right. But which folder was still open inside the letters?
  reference_answer: After the photos, the bills lie on top of the pile. The letters come too early, and nothing later
    can repair this.
  difficulty: 1
- key: closing-order-check-do-2-reason
  concept: closing-order-check
  kind: check
  dimension: application
  format: blanks
  prompt: Is the text [(]) nested correctly? A stack holds the opening signs. The places are 0 to 3. Finish the trace.
  text: |-
    Place 0: the sign [ goes on the stack.
    Place 1: the sign ( goes on the stack.
    Place 2: the sign ] comes. It needs {{[}} but the top is {{(}}
    The check stops at place {{2}} and the answer is {{no}}.
  decoys:
  - '3'
  - 'yes'
  - )
  replies:
  - piece: '3'
    gap: 3
    note: That is the last sign. The misfit shows one place earlier.
  - piece: 'yes'
    gap: 4
    note: There is one of each sign, but the order is wrong.
  - piece: )
    gap: 1
    note: That sign has not come yet. Which opening sign belongs to ]?
  reference_answer: The ( was opened inside the [ and had to close first. The last sign is never read.
  difficulty: 2
- key: closing-order-check-do-3-rebuild
  concept: closing-order-check
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the place of the first closing sign that does not fit. If there is none, return -1. Opening signs that are never closed do not matter here.

    Example: `first_misfit("([)]")` returns `2`.
  code: true
  text: |-
    PARTNER = {")": "(", "]": "["}
    def first_misfit(text):
        open_boxes = []
        for place, sign in enumerate(text):
            if sign not in PARTNER:
                open_boxes.append(sign)
            elif {{not open_boxes}} or open_boxes.pop() != {{PARTNER[sign]}}:
                return {{place}}
        return -1
  decoys:
  - open_boxes
  - sign
  replies:
  - piece: open_boxes
    gap: 1
    note: This is true when something IS open, so each correct closing sign counts as a misfit. `first_misfit("()")`
      returns `1`.
  - piece: sign
    gap: 2
    note: The stack holds opening signs, and `sign` is a closing one. They are never equal. `first_misfit("()")` returns
      `1`.
  - piece: sign
    gap: 3
    note: The question asks for the place and not for the sign. `first_misfit(")")` returns `")"`.
  reference_answer: First ask whether anything is open. Only then may you take off the top and compare it with the
    partner of the closing sign.
  difficulty: 3
- key: closing-order-check-do-4-reason
  concept: closing-order-check
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program has one counter for ( and one for [. An opening sign adds 1, and a closing sign takes 1 away.
    The program says "correct" if no counter ever falls below 0 and both are 0 at the end. For which text is this
    answer wrong?
  options:
  - text: '`()[()]`'
    note: It is nested correctly, so "correct" is the right answer.
  - text: '`()([)]`'
    correct: true
  - text: '`()[(]`'
    note: One ( stays open, so its counter ends at 1. The program notices that.
  reference_answer: In `([)]` both counters go up to 1 and back to 0. The counters know how many boxes are open, but
    not which one was opened last.
  difficulty: 3
- key: leftover-openers-do-1-reason
  concept: leftover-openers
  kind: check
  dimension: comprehension
  format: choice
  prompt: You open a trunk. In it you open a bag, close the bag, and open a tin. Then you have no lids left. Which
    lids do you have to fetch, in the order in which you will use them?
  options:
  - text: For the trunk, then for the tin
    note: The tin lies in the trunk. What has to be closed before the trunk?
  - text: For the tin, then for the trunk
    correct: true
  - text: For the tin, the bag and the trunk
    note: The bag has its lid already. Its note is not on the pile any more.
  reference_answer: The pile holds trunk and tin, with the tin on top. From the top down, it gives the order of the
    lids that are missing.
  difficulty: 1
- key: leftover-openers-do-2-reason
  concept: leftover-openers
  kind: check
  dimension: application
  format: blanks
  prompt: In the text ()(() the places are 0 to 4. The place of each ( goes on a stack. Each ) takes off the top.
    Finish the trace.
  text: |-
    Place 0 goes on the stack, and the ) at place 1 takes it off.
    The next two signs are both ( and so the stack holds {{2, 3}}
    The ) at place 4 takes off {{3}}
    At the end the stack holds {{2}}
    Is every bracket closed? {{no}}
  decoys:
  - 0, 2, 3
  - '4'
  - 'yes'
  replies:
  - piece: 0, 2, 3
    gap: 1
    note: The bracket at place 0 is closed. Its place has left the stack.
  - piece: '4'
    gap: 2
    note: That is the place of the closing sign. It is never put on the stack.
  - piece: 'yes'
    gap: 4
    note: Then the stack would have to be empty.
  reference_answer: 'The bracket at place 2 has no partner. The stack gives more than a yes or no: it says where the
    problem is.'
  difficulty: 2
- key: leftover-openers-do-3-rebuild
  concept: leftover-openers
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the places of all `(` that are never closed. A `)` with no partner is ignored. The text holds only these two signs.

    Example: `still_open("(()(")` returns `[0, 3]`.
  code: true
  text: |-
    def still_open(text):
        places = []
        for place, sign in enumerate(text):
            if sign == "(":
                {{places.append(place)}}
            elif {{places}}:
                {{places.pop()}}
        return places
  decoys:
  - places.append(sign)
  - sign
  - places.pop(0)
  replies:
  - piece: places.append(sign)
    gap: 1
    note: This stores the bracket and not its place. `still_open("(")` returns `["("]`.
  - piece: sign
    gap: 2
    note: A sign always counts as true, so something is taken off an empty stack. `still_open(")")` stops with an
      `IndexError`.
  - piece: places.pop(0)
    gap: 3
    note: This closes the bracket that was opened first. `still_open("(()")` returns `[1]`, but the one at place 0
      is still open.
  reference_answer: Each closing sign closes the bracket that was opened last, so the top leaves. What is left at
    the end has no partner.
  difficulty: 2
- key: leftover-openers-do-4-reason
  concept: leftover-openers
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program checks the brackets of a long file while it is being downloaded. Half of the file is here. There
    was no misfit so far, and the stack holds 3 signs. What can the program say?
  options:
  - text: Nothing is wrong so far, but the end decides
    correct: true
  - text: The file is broken, as the stack is not empty
    note: Three boxes are open now. Can their lids still come in the second half?
  - text: The file is correct, as no closing sign was wrong
    note: If the second half has no more closing signs, three boxes stay open.
  reference_answer: A misfit counts at once. Signs that are left on the stack count only when nothing more can come.
  difficulty: 2
- key: matching-pairs-stack-recall-1-recognise
  concept: matching-pairs-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which clue in a question speaks for matching pairs with a stack?
  options:
  - text: There are as many ends as there are starts
    note: Equal numbers can be checked with a counter. What does the counter not know?
  - text: Each thing in the list has exactly one partner
    note: Two equal cards in a list are partners too, but a set finds them.
  - text: Things open and close inside each other
    correct: true
  reference_answer: Inside each other means that the last one opened must close first. Last in, first out is what
    a stack does.
  difficulty: 1
- key: matching-pairs-stack-recall-2-rebuild
  concept: matching-pairs-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You check brackets with a stack. What happens when a closing sign comes?
  options:
  - text: The top is taken off and compared with its partner
    correct: true
  - text: It goes on the stack and waits there for its partner
    note: Its partner came before it. Only opening signs have to wait.
  - text: The stack is searched from the bottom for its partner
    note: If the partner is not on top, the order is wrong. So no search is needed.
  reference_answer: Only the top can be the right partner. Everything else on the stack was opened earlier and has
    to close later.
  difficulty: 1
- key: matching-pairs-stack-solve-1-transfer
  concept: matching-pairs-stack
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A computer writes a log. `"start:pay"` means that the job `pay` begins, and `"end:pay"` means that it ends. A job may start other jobs, and it may end only after all of these have ended. Return `True` if the log follows this rule and every job has ended.

    Example: `log_fits(["start:a", "start:b", "end:a", "end:b"])` returns `False`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - running += [job]
    - running.extend([job])
    - running = running + [job]
  - - job != running.pop()
    - not running.pop() == job
    - not job == running.pop()
    - running.pop(-1) != job
  - - running == []
    - '[] == running'
    - len(running) == 0
    - not len(running)
    - len(running) < 1
    - not bool(running)
    - (not running)
  text: |-
    def log_fits(log):
        running = []
        for entry in log:
            what, job = entry.split(":")
            if what == "start":
                {{running.append(job)}}
            elif not running or {{running.pop() != job}}:
                return False
        return {{not running}}
  decoys:
  - running.append(entry)
  - running[-1] != job
  - 'True'
  replies:
  - piece: running.append(entry)
    gap: 1
    note: This stores "start:a", which is never equal to the job "a". `log_fits(["start:a", "end:a"])` returns `False`.
  - piece: running[-1] != job
    gap: 2
    note: This looks at the top but leaves it there, so the job never ends. `log_fits(["start:a", "end:a"])` returns
      `False`.
  - piece: 'True'
    gap: 3
    note: A job that never ends is not noticed. `log_fits(["start:a"])` returns `True`.
  reference_answer: Jobs inside jobs are boxes inside boxes. Here the names themselves must be equal, so no dictionary
    of partners is needed.
  difficulty: 3
- key: matching-pairs-stack-solve-2-rebuild
  concept: matching-pairs-stack
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return `True` if every bracket is closed in the right order. `well_nested("(<>)")`
    should return `True`, but returns `False`. Find the line to fix.
  code: true
  lines:
  - 'def well_nested(text):'
  - '    waiting, partner = [], {">": "<", ")": "("}'
  - '    for sign in text:'
  - '        if sign not in partner:'
  - '            waiting.append(sign)'
  - '        elif not waiting or waiting.pop(0) != partner[sign]:'
  - '            return False'
  - '    return not waiting'
  wrong: 5
  fix: '        elif not waiting or waiting.pop() != partner[sign]:'
  decoys:
  - '        elif not waiting or waiting[-1] != partner[sign]:'
  - '        elif not waiting or waiting.pop() == partner[sign]:'
  replies:
  - piece: '        elif not waiting or waiting[-1] != partner[sign]:'
    note: The partner is compared, but it stays on the stack. `well_nested("()")` returns `False`.
  - piece: '        elif not waiting or waiting.pop() == partner[sign]:'
    note: Now a sign that fits counts as a mistake. `well_nested("()")` returns `False`.
  reference_answer: '`pop(0)` takes the oldest sign, as in a queue at a shop. The partner of a closing sign is the
    newest one, and `pop()` takes that.'
  difficulty: 2
- key: matching-pairs-stack-solve-3-reason
  concept: matching-pairs-stack
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program checks the text `([[]()])` with a stack. Opening signs go on, and each closing sign takes one
    off. How many signs lie on the stack at most at the same time?
  answer: 3
  tolerance: 0
  unit: signs
  reference_answer: After `([[` there are 3. Then the stack goes to 2, to 3 again, and back to 0. The largest height
    is the depth of the nesting.
  difficulty: 2
- key: closing-order-check-recall-1-reason
  concept: closing-order-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a program that checks nested brackets ask "is the stack empty?" before it takes off the top?
  options:
  - text: An empty stack means that the text is correct
    note: That is true only at the end of the text. In the middle, a closing sign has just come.
  - text: The test makes the program faster for long texts
    note: It is one more test for each closing sign. What would `pop` do without it?
  - text: A closing sign may come when nothing is open
    correct: true
  reference_answer: For the text `)` there is nothing to take off. Without the test, Python stops with an `IndexError`.
  difficulty: 1
- key: closing-order-check-recall-2-reason
  concept: closing-order-check
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A closing sign does not fit the top of the stack. Why may the check stop at once?
  options:
  - text: The rest of the text must hold more mistakes
    note: The rest may look fine by itself. Think of the sign on top.
  - text: The sign on top can no longer close in time
    correct: true
  - text: The partner of the closing sign does not exist
    note: It may lie further down on the stack. Even then the order is wrong.
  reference_answer: The sign on top was opened later, so it had to close before this one. Whatever follows comes too
    late.
  difficulty: 2
- key: closing-order-check-solve-1-transfer
  concept: closing-order-check
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Cards are laid in a row, one by one. If a new card is the same as the last card that still lies there, both are taken away. Otherwise the new card stays at the end of the row. Return the cards that are left.

    Example: `left_on_table(["a", "b", "b", "a", "c"])` returns `["c"]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - row and card == row[-1]
    - len(row) > 0 and row[-1] == card
    - len(row) > 0 and card == row[-1]
    - row != [] and row[-1] == card
    - row[-1:] == [card]
    - '[card] == row[-1:]'
    - len(row) and row[-1] == card
    - row and card == row[len(row) - 1]
    - row and row[len(row) - 1] == card
  - - row.pop(-1)
    - del row[-1]
    - row = row[:-1]
    - row.pop(len(row) - 1)
  - - row += [card]
    - row.extend([card])
    - row = row + [card]
  text: |-
    def left_on_table(cards):
        row = []
        for card in cards:
            if {{row and row[-1] == card}}:
                {{row.pop()}}
            else:
                {{row.append(card)}}
        return row
  decoys:
  - row[-1] == card
  - card in row
  - row.remove(card)
  replies:
  - piece: row[-1] == card
    gap: 1
    note: The row may be empty. `left_on_table(["a"])` stops with an `IndexError`.
  - piece: card in row
    gap: 1
    note: This looks at the whole row and not only at the last card. `left_on_table(["a", "b", "a"])` returns `["a"]`,
      but no two equal cards meet.
  - piece: row.remove(card)
    gap: 2
    note: This takes away the first equal card and not the last one. `left_on_table(["a", "b", "a", "a"])` returns
      `["b", "a"]`, in the wrong order.
  reference_answer: 'The row is a stack: only its last card matters. When a pair goes, the card below becomes the
    last one again and may meet its partner next.'
  difficulty: 4
- key: closing-order-check-solve-2-rebuild
  concept: closing-order-check
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    The text holds only `(` and `)` and is nested correctly. Return a pair `(start, end)` with the places of each bracket and its partner, in the order in which the brackets close.

    Example: `find_pairs("(()())")` returns `[(1, 2), (3, 4), (0, 5)]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def find_pairs(text):
        waiting, pairs = [], []
  - '    for place, sign in enumerate(text):'
  - |2-
            if sign == "(":
                waiting.append(place)
  - |2-
            else:
                pairs.append((waiting.pop(), place))
  - '    return pairs'
  decoys:
  - |2-
            else:
                pairs.append((waiting[0], place))
  - |2-
            if sign == "(":
                waiting.append(sign)
  replies:
  - piece: |2-
              else:
                  pairs.append((waiting[0], place))
    note: This always takes the oldest place, and it never leaves the stack. `find_pairs("()()")` returns `[(0, 1),
      (0, 3)]`.
  - piece: |2-
              if sign == "(":
                  waiting.append(sign)
    note: The stack must hold places, or the pair cannot name the start. `find_pairs("()")` returns `[("(", 1)]`.
  reference_answer: The stack holds the places of the brackets that wait for a partner. The closing sign belongs to
    the newest of them.
  difficulty: 3
- key: closing-order-check-solve-3-reason
  concept: closing-order-check
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A settings file holds `{"names": ["Ana", "Ben"}`. A program checks its brackets from left to right with
    a stack. When does it notice that something is wrong?'
  options:
  - text: At the end, because the stack is not empty
    note: The check stops earlier. Which sign lies on top when the `}` comes?
  - text: At the `[`, because it has no partner
    note: When the `[` is read, its partner may still come. The program cannot know that yet.
  - text: At the `}`, because a `[` lies on top
    correct: true
  reference_answer: 'The `}` needs a `{`, but the top is a `[`. The missing sign belongs before the `}`: the place
    where a mistake shows is not always the place where it was made.'
  difficulty: 3
- key: leftover-openers-recall-1-reason
  concept: leftover-openers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program reads all brackets of a text, and no closing sign was wrong. Why does it look at the stack once
    more?
  options:
  - text: Some opening signs may never have been closed
    correct: true
  - text: Some closing signs may never have been read
    note: All signs were read. What can still lie on the stack?
  - text: Some closing signs may lie on the stack
    note: Closing signs never go on the stack.
  reference_answer: A missing closing sign causes no misfit. It leaves its partner on the stack, and this shows only
    at the end.
  difficulty: 1
- key: leftover-openers-recall-2-rebuild
  concept: leftover-openers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The list `stack` holds the opening signs that wait. What does a function return at the end if it checks
    whether all of them were closed?
  options:
  - text: '`True`'
    note: Then `((` would count as correct.
  - text: '`not stack`'
    correct: true
  - text: '`stack`'
    note: This is a list. It counts as true exactly when something is still open.
  reference_answer: An empty list counts as false, so `not stack` is `True` exactly when nothing is left. `len(stack)
    == 0` says the same.
  difficulty: 1
- key: leftover-openers-solve-1-transfer
  concept: leftover-openers
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    An editor helps while you type. The text so far has no misfit, but some brackets may still be open. Return the signs that close all of them, in the right order.

    Example: `closing_text("[()(")` returns `")]"`.

    Type the missing parts. The stack `waiting` holds the closing signs that will be needed.
  code: true
  typed: true
  accept:
  - - waiting += [CLOSER[sign]]
    - waiting.extend([CLOSER[sign]])
    - waiting = waiting + [CLOSER[sign]]
    - waiting.append(CLOSER.get(sign))
  - - waiting.pop(-1)
    - del waiting[-1]
    - waiting = waiting[:-1]
  - - waiting[::-1]
    - list(reversed(waiting))
  text: |-
    CLOSER = {"(": ")", "[": "]"}
    def closing_text(text):
        waiting = []
        for sign in text:
            if sign in CLOSER:
                {{waiting.append(CLOSER[sign])}}
            else:
                {{waiting.pop()}}
        return "".join({{reversed(waiting)}})
  decoys:
  - waiting.append(sign)
  - waiting.pop(0)
  - waiting
  replies:
  - piece: waiting.append(sign)
    gap: 1
    note: This stores the opening sign. `closing_text("(")` returns `"("`.
  - piece: waiting.pop(0)
    gap: 2
    note: This removes the sign that is needed last. `closing_text("[()")` returns `")"`, but the [ is still open.
  - piece: waiting
    gap: 3
    note: This reads the stack from the bottom up. `closing_text("([")` returns `")]"`, and the first of these signs
      does not fit.
  reference_answer: What was opened last has to close first, so the stack is read from the top down. That is the list
    from its end to its start.
  difficulty: 4
- key: leftover-openers-solve-2-transfer
  concept: leftover-openers
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: This function should return the smallest number of brackets that must be added to make the text correct.
    The text holds only `(` and `)`. With one kind of bracket, a counter is enough. `brackets_to_add("(()")` should
    return `1`, but returns `0`. Find the line to fix.
  code: true
  lines:
  - 'def brackets_to_add(text):'
  - '    waiting = extra = 0'
  - '    for sign in text:'
  - '        waiting += 1 if sign == "(" else -1'
  - '        if waiting < 0:'
  - '            waiting, extra = 0, extra + 1'
  - '    return extra'
  wrong: 6
  fix: '    return extra + waiting'
  decoys:
  - '    return waiting'
  - '    return abs(extra - waiting)'
  replies:
  - piece: '    return waiting'
    note: This forgets the closing signs without a partner. `brackets_to_add(")")` returns `0`.
  - piece: '    return abs(extra - waiting)'
    note: One sign too many and one too few do not cancel out, because the order is wrong. `brackets_to_add(")(")`
      returns `0`.
  reference_answer: '`extra` counts the closing signs with no partner, and `waiting` counts what is still open at
    the end. Each of them needs one more sign.'
  difficulty: 3
- key: leftover-openers-solve-3-reason
  concept: leftover-openers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A stack holds the opening signs that still wait for a partner. The top is on the right. What does it hold
    after the text `[(())[](`?
  options:
  - text: '`[`, `[` and `(`'
    note: The second `[` is closed at once. Has it left the stack?
  - text: '`[` and `(`'
    correct: true
  - text: nothing
    note: Three pairs are closed. Which signs have no partner?
  reference_answer: All pairs in between come and go. The first `[` and the last `(` are left. To close them, you
    need `)` and then `]`.
  difficulty: 2
- key: matching-pairs-stack-connect-1-recognise
  concept: matching-pairs-stack
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: What does a program have to remember while it reads?
  groups:
    One counter:
    - Is every ( closed, if there is only one kind of bracket?
    - Are there ever more than 50 people in a room, from a list of who comes and goes?
    A stack:
    - Are ( and [ closed in the right order?
    - Which step does "undo" take back next?
    A set:
    - Does any ticket number come twice?
  replies:
  - piece: Is every ( closed, if there is only one kind of bracket?
    note: All open signs are the same, so it is enough to know how many there are.
  - piece: Are there ever more than 50 people in a room, from a list of who comes and goes?
    note: It does not matter who leaves. The number of people is enough.
  - piece: Are ( and [ closed in the right order?
    note: You need to know which sign was opened last.
  - piece: Which step does "undo" take back next?
    note: It is the newest step that is still there. Last in, first out.
  - piece: Does any ticket number come twice?
    note: You ask whether a number was there before, no matter when.
  reference_answer: 'Ask what the next step needs to know: only how many, which one came last, or whether something
    was there at all.'
  difficulty: 2
- key: leftover-openers-connect-1-reason
  concept: leftover-openers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Program A checks brackets with a stack. Program B slides a window over a list and drops its oldest item
    whenever a rule is broken. Both take items out of what they remember. Why can A not use the window of B?
  options:
  - text: A has to give up its newest item first
    correct: true
  - text: A has to read every sign more than once
    note: Both programs read the list only once.
  - text: A has to remember more items than B
    note: Both can remember up to n items. Look at which one leaves.
  reference_answer: 'A window loses its oldest item, first in, first out. Nested pairs need the opposite: last in,
    first out.'
  difficulty: 3
- key: matching-pairs-stack-distinguish-1
  concept: matching-pairs-stack
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A stack takes the newest opening sign at each closing sign. A faulty version uses a queue and takes the oldest one.
    Compare them on the texts `([])` and `()[]`.
  text: 'In `([])`, the first closing sign is `]`. The stack gives it {{[}}, and the queue gives it {{(}}.

    For `([])` the queue version answers {{False}}.

    For `()[]` the queue version answers {{True}}.'
  decoys:
  - '{'
  replies:
  - piece: '{'
    gap: 1
    note: There is no curly bracket in either text.
  - piece: '{'
    gap: 2
    note: The queue gives the oldest sign, which is the `(`.
  - piece: '['
    gap: 2
    note: '`[` is the newest sign. A queue gives the oldest one first.'
  reference_answer: Stack and queue agree only while at most one box is open. As soon as boxes are inside each other, the
    newest one has to close first.
  difficulty: 3
- key: closing-order-check-distinguish-1
  concept: closing-order-check
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'One program keeps a counter for each kind of bracket: no counter may fall below 0, and all must end at 0. Another
    program uses a stack. What do they say about each text?'
  groups:
    Both say yes:
    - ([])[]
    - '[()()]'
    Only the counters say yes:
    - ([)]
    - '[(])'
    Both say no:
    - )(
    - '[[]'
  replies:
  - piece: ([])[]
    note: Every pair closes inside the one around it.
  - piece: '[()()]'
    note: The two round pairs close before the square one.
  - piece: ([)]
    note: Each count is right, but the ) comes while [ is still open.
  - piece: '[(])'
    note: Each count is right, but the ] comes while ( is still open.
  - piece: )(
    note: The round counter falls below 0, and the stack is empty at the ).
  - piece: '[[]'
    note: One [ is left over, in the count and on the stack.
  reference_answer: Counters see how many of each kind are open, not which was opened last. That matters only when two kinds
    cross each other.
  difficulty: 3
- key: leftover-openers-distinguish-1
  concept: leftover-openers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: How many brackets must be added, at the least, to make the text `))((()` correct? Every `(` needs a later `)` of
    its own.
  answer: 4
  tolerance: 0
  unit: brackets
  reference_answer: The first two `)` have no partner, so each needs a `(`. At the end two `(` still wait, and each needs
    a `)`. That is 4, although the text holds as many `(` as `)`.
  difficulty: 3
---

## The last opened box closes first {#matching-pairs-stack}
<!-- locator: Idea 1 -->
<!-- concept: matching-pairs-stack -->
<!-- level: beginner -->

You pack for a move. You open a big carton. Into the carton you put a tin and take off its lid. Into the tin you put a small jar, and it is open too.

Your rule is: a box may be closed only when everything in it is closed. So you close the jar, then the tin, and then the carton. The carton was opened first, and it closes last.

To keep track, you lay a note on a pile for each box that you open: carton, tin, jar. When you close a box, you take its note away. The note **on top** always names the box that has to close next.

What the parts stand for:

- opening a box is an **opening bracket** such as `(` or `[`
- closing a box is a **closing bracket** such as `)` or `]`
- the pile of notes is a **stack**

The clue in a question: things open and close **inside each other**.

<!-- level: intermediate -->

The pile of notes becomes a list, and the end of the list is the top.

```python
PARTNER = {")": "(", "]": "[", "}": "{"}

def lids_fit(text):
    open_boxes = []
    for sign in text:
        if sign not in PARTNER:
            open_boxes.append(sign)
        elif not open_boxes or open_boxes.pop() != PARTNER[sign]:
            return False
    return not open_boxes
```

`PARTNER` says which opening sign each closing sign needs. For the text `([]{})`:

- `(` and `[` go on the stack
- `]` needs a `[`. The top is a `[`, so it goes. `(` is left.
- `{` goes on, and `}` takes it off again
- `)` needs a `(`. The top is a `(`, so it goes.

The stack is empty at the end, so the answer is `True`.

Only opening signs go on the stack. A closing sign never does: it takes something away.

<!-- level: advanced -->

Why is it enough to look at the top? In a text that is nested correctly and not empty, some opening bracket stands **directly** before its partner. Cross out this pair. The rest is nested correctly too, so you can repeat this until nothing is left. The stack does the same work in one pass: each pop crosses out one pair.

Each sign causes one append or one pop, so the time is O(n). The memory is O(n) in the worst case, for example for `((((`.

With only one kind of bracket, all notes on the pile say the same. Then their number is enough, and a counter with O(1) memory replaces the stack. With two kinds you need to know *which* one is on top.

Real source code needs one more step. A bracket inside a string or a comment does not count, so a compiler first cuts the text into tokens.


## Compare each lid with the top {#closing-order-check}
<!-- locator: Idea 2 -->
<!-- concept: closing-order-check -->
<!-- level: beginner -->

On the table stands an open carton, and in it an open tin. A friend hands you the lids one by one. The first lid is the one for the **carton**.

The number of lids is right: two boxes, two lids. But this lid comes too early, because the tin in the carton is still open.

So counting lids is not enough. With each lid in your hand, you look at one box only: the one you opened **last**.

- The lid fits. Close the box and take its note off the pile.
- The lid does not fit. The order is wrong, and you can stop. No later lid can repair it.
- No box is open at all. This lid is one too many, and you can stop here too.

What it stands for: the lid is the closing bracket, and the box opened last is the top of the stack.

<!-- level: intermediate -->

The three cases of the lid all sit in one line of code:

```python
elif not open_boxes or open_boxes.pop() != PARTNER[sign]:
    return False
```

For the text `([)]`:

- `(` and `[` go on the stack
- `)` needs a `(`, but the top is a `[`. They do not fit: `False`.

The last sign is never read. Counting would miss this mistake, because there is one of each sign.

The order of the two tests matters. For the text `)` the stack is empty. `not open_boxes` is true, and Python does not even look at the part after `or`. If you write the `pop` first, or leave the first test out, the program stops with an `IndexError`: pop from empty list.

If you store the place of the sign as well, the program can say *where* the text goes wrong, and not only that it does.

<!-- level: advanced -->

Why is it safe to stop at the first misfit? Say the top is a `[`, and a `)` comes. If this `)` belongs to a `(` further down, then the `[` was opened inside that pair and has to close before the `)`. It did not. All signs that follow come even later, so none of them can help.

One counter for each kind does not see this. For `([)]` every counter goes up to 1 and back to 0, and none falls below 0.

The place where the check fails is where the mistake is **noticed**. It need not be where somebody made it. In `[(1, 2]` the check fails at the `]`, but the `)` is what is missing, and it belongs further to the left. Python 3 names both signs for this reason: "closing parenthesis ']' does not match opening parenthesis '('".

The same check works for the start and end tags of XML, where a tag that was opened last must be closed first.


## An empty pile at the end {#leftover-openers}
<!-- locator: Idea 3 -->
<!-- concept: leftover-openers -->
<!-- level: beginner -->

In the evening every lid has found its box. No lid was wrong, and none was left over. You want to load the car, and then you see a trunk that still stands open.

While you worked, nothing looked wrong. A lid that does not fit is noticed at once. A lid that is **missing** is noticed only when no more lids come.

So there is one last check at the end: look at the pile of notes.

- The pile is empty. Every box is closed.
- There are notes on the pile. Each of them names a box that is still open.

The pile also tells you what to do. Read it from the top down, and you know which lids you need, and in which order.

What it stands for: after the last bracket, the stack must be **empty**. What is left on it are the opening brackets without a partner.

<!-- level: intermediate -->

The last look at the pile is the line `return not open_boxes`. An empty list counts as false in Python, so `not` turns it into `True`. For `(()` nothing goes wrong in the loop, but one `(` is left, and the result is `False`.

If you put the **places** on the stack, you learn which brackets have no partner. This version has one kind of bracket and ignores a `)` with no partner:

```python
def still_open(text):
    places = []
    for place, sign in enumerate(text):
        if sign == "(":
            places.append(place)
        elif places:
            places.pop()
    return places
```

For the text `(()(`:

- the places 0 and 1 go on
- the `)` at place 2 takes off the 1
- place 3 goes on

The result is `[0, 3]`. The brackets at these two places are still open.

<!-- level: advanced -->

There are two kinds of failure, and they show up at different times:

- a closing sign that does not fit, or has no partner: at once
- an opening sign without a partner: only when the text ends

So a program that reads from a network cannot say "correct" before it knows that nothing more will come. Until then it can only say "no mistake so far".

The empty text is correct. The loop does not run, and the stack is empty.

With one kind of bracket, the stack also tells you the smallest repair by adding signs. Each `(` that is left needs one `)`, and each `)` without a partner needs one `(`. No added sign can serve two of them.

**Where the picture breaks down:** in a real room you see an open box at any time, and you can close boxes in any order you like. The program sees one sign at a time and remembers only the pile. Its rule about the order comes from the text and not from the boxes.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Using lists as stacks](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks) in the Python tutorial.
- [Open Data Structures](https://opendatastructures.org/ods-python/1_2_Interfaces.html) by Pat Morin, section 1.2, on stacks and other interfaces.
- On LeetCode: Valid Parentheses.
