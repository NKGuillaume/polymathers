---
slug: inspect-and-keep
title: Inspect and keep
objectives:
- Change a list in place with a reader and a writer
- Say what is true left of the writer after every step
- Shorten a list without skipping items or moving them again and again
concepts:
- read-and-write-pointers
- write-boundary-rule
- in-place-filtering
exercises:
- key: read-and-write-pointers-do-1-recognise
  concept: read-and-write-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: Jars stand at the places 1 to 10. The full ones are moved together on the left, in the same order. Ana inspects
    the jar at place 7, and it is full. Two of the six jars before it were empty. At which place does Ben put this
    jar?
  options:
  - text: At place 5
    correct: true
  - text: At place 7, where Ana has found it
    note: Then the gaps of the two empty jars stay on the shelf.
  - text: At place 4, since four jars were full
    note: The four full jars stand at the places 1 to 4. Place 4 is taken.
  reference_answer: Four of the six jars were kept, so the next free place is 5. Ana is ahead by the number of jars
    that were left out. In code, the two places are `read` and `write`.
  difficulty: 1
- key: read-and-write-pointers-do-2-reason
  concept: read-and-write-pointers
  kind: check
  dimension: application
  format: blanks
  prompt: The list 6, 0, 0, 2, 7 should keep only the numbers above 0. `read` visits every place. A keeper is copied
    to the place `write`, and then `write` goes up by 1. Both start at 0. Finish the trace.
  text: |-
    read 0: the 6 is copied to place 0, and write becomes 1.
    read 1 and 2: both numbers are 0, so nothing is written.
    read 3: the 2 is copied to place {{1}}, and write becomes {{2}}.
    read 4: the 7 is copied next, and write becomes {{3}}.
    Now the whole list is {{6, 2, 7, 2, 7}}.
  decoys:
  - 6, 2, 7
  - 6, 2, 7, 0, 0
  - '4'
  replies:
  - piece: 6, 2, 7
    gap: 4
    note: Those are the keepers. But nothing has made the list shorter.
  - piece: 6, 2, 7, 0, 0
    gap: 4
    note: Nobody writes a zero. What stood at the places 3 and 4 before?
  - piece: '4'
    gap: 3
    note: 4 is the place of the reader. The writer has put down three numbers.
  reference_answer: 'The first three places hold the answer. The 2 and the 7 at the end are leftovers: they were copied,
    not moved.'
  difficulty: 2
- key: read-and-write-pointers-do-3-rebuild
  concept: read-and-write-pointers
  kind: check
  dimension: application
  format: order
  prompt: |-
    Each number says how full a jar is. Move the jars that are not empty to the left, in the same order, inside the list `row`. Then return this part of the list.

    Example: `full_jars([3, 0, 4, 0, 5])` returns `[3, 4, 5]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def full_jars(row):
        write = 0
  - '    for read in range(len(row)):'
  - '        if row[read] > 0:'
  - '            row[write] = row[read]'
  - '            write += 1'
  - '    return row[:write]'
  decoys:
  - '            row[read] = row[write]'
  - '            write = read'
  replies:
  - piece: '            row[read] = row[write]'
    note: 'This copies the other way: an old value lands on the keeper. `full_jars([0, 4])` returns `[0]`, and the
      4 is lost.'
  - piece: '            write = read'
    note: The writer jumps to the reader and does not count the keepers. `full_jars([4, 5])` returns `[5]`.
  - piece: '            write += 1'
    before: '            row[write] = row[read]'
    note: The writer moves before the jar is put down, so place 0 is never filled. `full_jars([4])` stops with an
      `IndexError`.
  reference_answer: Look, copy, move the writer. The reader moves in every round, the writer only after a keeper.
  difficulty: 2
- key: read-and-write-pointers-do-4-reason
  concept: read-and-write-pointers
  kind: check
  dimension: comprehension
  format: choice
  prompt: The names `row` and `shelf` stand for the same list. A function builds a new list `kept` with the full jars
    only and then says `row = kept`. What does `shelf` show now?
  options:
  - text: The new list, without the empty jars
    note: '`row = kept` changes what the name `row` stands for. It does not touch the old list.'
  - text: The old list, with the empty jars in it
    correct: true
  - text: An empty list, because the jars have moved
    note: The jars were copied into the new list. The old list has lost nothing.
  reference_answer: If everybody should see the change, write into the list itself. That is what the writer does.
  difficulty: 2
- key: write-boundary-rule-do-1-recognise
  concept: write-boundary-rule
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Sorted price labels lie in a row: 1, 1, 4, 4, 6, 9. Ben keeps one of each price, side by side on the left.
    Ana calls out one label after another. The last call was the 6, and Ben is done with it. An invisible line runs
    just in front of the next free place. What stands on the left of this line now?'
  options:
  - text: 1, 1, 4, 4, 6
    note: These are all labels called so far. Ben has left out the second 1 and the second 4.
  - text: 1, 4, 6
    correct: true
  - text: 1, 4, 6, 9
    note: The 9 has not been called yet. Left of the line there is only what is finished.
  reference_answer: Left of the line stands one of each price called so far. This is true after every step, and that
    is why you can rely on it in the next one.
  difficulty: 1
- key: write-boundary-rule-do-2-reason
  concept: write-boundary-rule
  kind: check
  dimension: application
  format: blanks
  prompt: The sorted list 2, 2, 3, 5, 5 should keep one of each number. The first 2 is kept, so `write` is 1. Each
    next number is compared with the last keeper. If it is different, it is copied to the place `write`. Finish the
    trace.
  text: |-
    read 1: the 2 is equal to the last keeper, so it is left out.
    read 2: the 3 is compared with {{2}}. It is copied to place {{1}}.
    read 3: the 5 is compared with {{3}}. It is copied to the next place.
    read 4: the 5 is equal to the last keeper, so it is left out.
    Left of write now stand {{2, 3, 5}}.
  decoys:
  - '0'
  - '5'
  - 2, 3, 5, 5
  replies:
  - piece: '0'
    gap: 2
    note: Place 0 holds the 2, which is finished. The writer stands one place further.
  - piece: '5'
    note: The numbers are compared with the last keeper. Which one was that at this moment?
  - piece: 2, 3, 5, 5
    gap: 4
    note: That includes a leftover. After three keepers `write` is 3.
  - piece: '2'
    gap: 3
    note: The 3 has been kept since then.
  reference_answer: After each step the part left of `write` holds each number read so far once. That is the rule
    that the code relies on.
  difficulty: 2
- key: write-boundary-rule-do-3-rebuild
  concept: write-boundary-rule
  kind: check
  dimension: application
  format: order
  prompt: |-
    The list `prices` is sorted. Keep one of each price, inside the list, and return the part with the keepers.

    Example: `one_of_each([2, 2, 3, 3, 3, 5])` returns `[2, 3, 5]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def one_of_each(prices):
        write = 0
  - '    for price in prices:'
  - '        if write == 0 or price != prices[write - 1]:'
  - '            prices[write] = price'
  - '            write += 1'
  - '    return prices[:write]'
  decoys:
  - '        if write == 0 or price != prices[write]:'
  - '        if price not in prices:'
  replies:
  - piece: '        if write == 0 or price != prices[write]:'
    note: Place `write` is the free place. Here the 5 itself still stands there, so it looks like a repeat. `one_of_each([4,
      5])` returns `[4]`.
  - piece: '        if price not in prices:'
    note: Every price is in the list, because it was read from there. `one_of_each([4, 4])` returns `[]`.
  - piece: '            write += 1'
    before: '            prices[write] = price'
    note: The writer leaves place 0 before anything is put there. `one_of_each([4])` stops with an `IndexError`.
  reference_answer: The last keeper stands at `write - 1`, and the next free place is `write`. The first price is
    always kept.
  difficulty: 3
- key: write-boundary-rule-do-4-reason
  concept: write-boundary-rule
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A function keeps a number only if it differs from the last number kept. The first number is always kept.
    The list is not sorted: 3, 5, 3, 3. What does the function keep?'
  options:
  - text: 3, 5, 3
    correct: true
  - text: 3, 5
    note: The third number is compared with the last keeper only, and that is the 5.
  - text: 3, 5, 3, 3
    note: The last 3 is compared with the 3 before it, which was kept.
  reference_answer: The rule sees only the last keeper. So equal numbers must stand side by side, as in a sorted list.
    For other lists, remember the kept values in a set.
  difficulty: 2
- key: in-place-filtering-do-1-recognise
  concept: in-place-filtering
  kind: check
  dimension: comprehension
  format: choice
  prompt: The books A, B, C, D, E and F stand side by side. B and D must go, and the others should stand without gaps,
    in the same order. Each book that stays goes straight to its final place. How is F moved?
  options:
  - text: Twice, by one place each time
    note: That is how it goes if you push all the later books after each removal. Here F goes straight to its final
      place.
  - text: Once, by one place
    note: Two books in front of F have gone, B and D. So there are two places to fill.
  - text: Once, by two places
    correct: true
  reference_answer: A, C and E stand before F, so F belongs at place 4. It stood at place 6. One move is enough, however
    many books have gone.
  difficulty: 1
- key: in-place-filtering-do-2-reason
  concept: in-place-filtering
  kind: check
  dimension: application
  format: blanks
  prompt: A program walks through the list 4, 0, 0, 7 from left to right, place by place, and deletes each 0 at once.
    After a deletion the later numbers move one place to the left. Finish the trace.
  text: |-
    place 0: the 4 stays.
    place 1: a 0 is deleted. The list is now {{4, 0, 7}}.
    place 2: here the program finds the {{7}}, which stays.
    A 0 is left in the list. It stands at place {{1}}, and nobody looked at it.
  decoys:
  - 4, 7
  - '0'
  - '2'
  replies:
  - piece: 4, 7
    gap: 1
    note: One deletion removes one number. There were two zeros.
  - piece: '0'
    gap: 2
    note: The list has only three numbers now. Count its places from 0.
  - piece: '2'
    gap: 3
    note: It stood there before the deletion. Then the later numbers moved to the left.
  reference_answer: The deletion moved the second 0 to a place that the walk had already passed.
  difficulty: 2
- key: in-place-filtering-do-3-rebuild
  concept: in-place-filtering
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Remove all amounts below `least` from the list itself, so that everybody who uses this list sees the change. Return the same list.

    Example: `keep_large([5, 1, 8, 4], 4)` returns `[5, 8, 4]`.
  code: true
  text: |-
    def keep_large(amounts, least):
        write = 0
        for amount in amounts:
            if {{amount >= least}}:
                amounts[write] = {{amount}}
                write += 1
        del {{amounts[write:]}}
        return amounts
  decoys:
  - amount < least
  - amounts[:write]
  - amounts[write]
  replies:
  - piece: amount < least
    gap: 1
    note: This keeps the amounts that should go. `keep_large([5, 1, 8], 4)` returns `[1]`.
  - piece: amounts[:write]
    gap: 3
    note: This cuts off the keepers and leaves the rest. `keep_large([5, 1, 8], 4)` returns `[8]`.
  - piece: amounts[write]
    gap: 3
    note: This removes one leftover only. `keep_large([1, 2, 9], 5)` returns `[9, 9]`.
  reference_answer: The keepers fill the places before `write`. One cut removes all leftovers from `write` on.
  difficulty: 3
- key: in-place-filtering-do-4-reason
  concept: in-place-filtering
  kind: check
  dimension: comprehension
  format: choice
  prompt: A Python list has 10,000 entries, and half of them must go. A program deletes them one by one with `del
    row[i]`. Why is this a lot of work?
  options:
  - text: Each deletion moves all later entries
    correct: true
  - text: Each deletion makes a copy of the whole list
    note: '`del` works on the same list. But look at the entries behind the gap.'
  - text: Each deletion sorts the rest of the list again
    note: The rest keeps its order, and nothing is compared.
  reference_answer: 'So n deletions can take O(n²) time. A writer copies each keeper once, and one cut removes the
    rest: O(n).'
  difficulty: 2
- key: read-and-write-pointers-recall-1-reason
  concept: read-and-write-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A reader and a writer go through one list to keep some of the items. When does the writer move one place
    on?
  options:
  - text: In every round, just like the reader
    note: Then it would leave a gap for each item that is thrown away.
  - text: When the reader finds an item to throw away
    note: Then nothing has been written, and the free place is still free.
  - text: After it has put down a keeper
    correct: true
  reference_answer: So `write` always counts the keepers so far.
  difficulty: 1
- key: read-and-write-pointers-recall-2-reason
  concept: read-and-write-pointers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A reader and a writer start at place 0 of the same list. The writer copies keepers to the left part. Can
    it overwrite an item that has not been read yet?
  options:
  - text: Yes, if there are more keepers than items to throw away
    note: Even if every item is kept, the writer moves only once in each round of the reader.
  - text: No, because the writer is never ahead of the reader
    correct: true
  - text: No, because Python protects a list while a loop reads it
    note: Python lets you write into the list. The safety comes from the two places.
  reference_answer: The reader moves in every round, the writer in some of them. So each place that is overwritten
    has been read.
  difficulty: 2
- key: read-and-write-pointers-solve-1-rebuild
  concept: read-and-write-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    Remove one name from the list, inside the list, and return the part with the names that stay.

    Example: `without(["Ana", "Ben", "Cy", "Ben"], "Ben")` returns `["Ana", "Cy"]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - gone != name
    - not name == gone
  - []
  - - write = write + 1
    - write = 1 + write
  text: |-
    def without(names, gone):
        write = {{0}}
        for name in names:
            if {{name != gone}}:
                names[write] = {{name}}
                {{write += 1}}
        return names[:write]
  decoys:
  - '1'
  - name == gone
  - gone
  replies:
  - piece: '1'
    gap: 1
    note: The first free place is place 0. Here Ana goes to place 1, so the Ben at place 0 stays. `without(["Ben",
      "Ana", "Cy"], "Ben")` returns `["Ben", "Ana", "Cy"]`.
  - piece: name == gone
    gap: 2
    note: This keeps the name that should go. `without(["Ana", "Ben"], "Ben")` returns `["Ben"]`.
  - piece: gone
    gap: 3
    note: The keeper should be written, not the name to remove. `without(["Ana", "Ben"], "Ben")` returns `["Ben"]`.
  reference_answer: 'The loop may read the list while the writer changes it: the writer only touches places that were
    read already.'
  difficulty: 2
- key: read-and-write-pointers-solve-2-transfer
  concept: read-and-write-pointers
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A row of seats is a list with a name for each seat, and `"-"` for an empty one. Everybody moves up to the left in the same order, so that all empty seats are at the end. Change the list itself and return it.

    Example: `move_up(["Ana", "-", "Ben", "-", "Cy"])` returns `["Ana", "Ben", "Cy", "-", "-"]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - []
  - []
  text: |-
    def move_up(seats):
        write = 0
        for read in range(len(seats)):
            if seats[read] != "-":
                seats[write] = {{seats[read]}}
                write += 1
        while write < {{len(seats)}}:
            seats[write] = {{"-"}}
            write += 1
        return seats
  decoys:
  - seats[write]
  - read
  replies:
  - piece: seats[write]
    gap: 1
    note: This copies a seat to itself. `move_up(["-", "Ana"])` returns `["-", "-"]`, and Ana has disappeared.
  - piece: read
    gap: 2
    note: After the loop `read` is the last place, so this stops one seat too early. `move_up(["-", "Ana"])` returns
      `["Ana", "Ana"]`.
  - piece: seats[write]
    gap: 3
    note: The leftover stays where it is. `move_up(["-", "Ana"])` returns `["Ana", "Ana"]`.
  reference_answer: First the usual walk with a reader and a writer. Then the leftovers behind the writer are replaced
    by empty seats, up to the end of the list.
  difficulty: 3
- key: read-and-write-pointers-solve-3-recognise
  concept: read-and-write-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: throw all cancelled orders out of a list that three parts of the program share. Task B: say how
    many orders in the list are cancelled. Which task calls for a reader and a writer?'
  options:
  - text: Only B, because it has to look at every order
    note: Both tasks look at every order. What happens to the list in B?
  - text: Both, because each has to tell two kinds of orders apart
    note: B only counts. Nothing in the list moves, so there is nothing to write.
  - text: Only A, because the shared list itself must change
    correct: true
  reference_answer: The clue is a list that has to change in place, with some items that stay. For a count, one number
    is enough.
  difficulty: 2
- key: write-boundary-rule-recall-1-reason
  concept: write-boundary-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A writer filters a list in place. What is true of the part left of the writer, after every single step?
  options:
  - text: It is the right answer for all items read so far
    correct: true
  - text: It holds all items that have not been read yet
    note: Those stand to the right of the reader.
  - text: It is the same as the start of the original list
    note: Only if no item has been thrown away yet.
  reference_answer: Such a sentence, true after every step, is called a loop invariant. When all items are read, it
    says that the result is right.
  difficulty: 1
- key: write-boundary-rule-recall-2-rebuild
  concept: write-boundary-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A writer keeps items in the list `row`. The next free place is `write`, and at least one item was kept.
    Where is the last keeper?
  options:
  - text: '`row[write]`'
    note: That is the free place. An old value still stands there.
  - text: '`row[write - 1]`'
    correct: true
  - text: '`row[-1]`'
    note: That is the last entry of the whole list, and the reader may not have reached it yet.
  reference_answer: The keepers fill the places 0 to `write - 1`.
  difficulty: 1
- key: write-boundary-rule-solve-1-rebuild
  concept: write-boundary-rule
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The list `stamps` is sorted. This function should keep each stamp at most twice. `at_most_two([4, 4, 4,
    7, 7])` should return `[4, 4, 7, 7]`, but returns `[4, 4, 7]`. Find the line to fix.
  code: true
  lines:
  - 'def at_most_two(stamps):'
  - '    write = 0'
  - '    for stamp in stamps:'
  - '        if write < 2 or stamp != stamps[write - 1]:'
  - '            stamps[write] = stamp'
  - '            write += 1'
  - '    return stamps[:write]'
  wrong: 3
  fix: '        if write < 2 or stamp != stamps[write - 2]:'
  decoys:
  - '        if write < 2 or stamp != stamps[write]:'
  - '        if write < 2 and stamp != stamps[write - 2]:'
  replies:
  - piece: '        if write < 2 or stamp != stamps[write]:'
    note: Place `write` is the free place. For the 3, the 3 itself still stands there. `at_most_two([1, 2, 3])` returns
      `[1, 2]`.
  - piece: '        if write < 2 and stamp != stamps[write - 2]:'
    note: With `and`, never more than two stamps are kept, and at the start this looks at the end of the list. `at_most_two([1,
      2])` returns `[2]`.
  reference_answer: A stamp is one too many if the keeper two places back is equal to it. In sorted order the keeper
    between them is then equal too.
  difficulty: 4
- key: write-boundary-rule-solve-2-transfer
  concept: write-boundary-rule
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A log holds rows of day and reading. Rows of the same day stand next to each other. Keep only the last reading of each day, inside the list, and return the part with the keepers.

    Example: `last_of_day([("Mon", 3), ("Mon", 5), ("Tue", 2)])` returns `[("Mon", 5), ("Tue", 2)]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - -1 + write
  - []
  - - write = write - 1
    - write = -1 + write
  - - day, reading
  text: |-
    def last_of_day(rows):
        write = 0
        for day, reading in rows:
            if write > 0 and rows[{{write - 1}}][0] == {{day}}:
                {{write -= 1}}
            rows[write] = {{(day, reading)}}
            write += 1
        return rows[:write]
  decoys:
  - write
  - reading
  - write += 1
  replies:
  - piece: write
    gap: 1
    note: The last keeper stands one place before `write`. Here the row of Tuesday is compared with itself. `last_of_day([("Mon",
      3), ("Tue", 5)])` returns `[("Tue", 5)]`.
  - piece: reading
    gap: 2
    note: The first entry of a row is the day, and a day never equals a reading. `last_of_day([("Mon", 3), ("Mon",
      5)])` returns `[("Mon", 3), ("Mon", 5)]`.
  - piece: write += 1
    gap: 3
    note: The newer row has to replace the last keeper, so the writer must go back. `last_of_day([("Mon", 3), ("Mon",
      5), ("Tue", 2)])` stops with an `IndexError`.
  reference_answer: Left of the writer stands the latest reading of each day so far. If the day comes again, the writer
    goes one step back, and the newer row replaces the last keeper.
  difficulty: 4
- key: write-boundary-rule-solve-3-reason
  concept: write-boundary-rule
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A writer keeps one of each number in the sorted list 4, 4, 4, 6, 6, 9. The list is not cut at the end. What
    does the whole list hold afterwards?
  options:
  - text: 4, 6, 9, 4, 4, 6
    note: The numbers that were left out are not collected anywhere. What stood at the last three places before?
  - text: 4, 6, 9, 6, 6, 9
    correct: true
  - text: 4, 6, 9
    note: That is the part left of the writer. Nothing has made the list shorter.
  reference_answer: The writer changed only the places 0, 1 and 2. The other three keep their old numbers.
  difficulty: 3
- key: write-boundary-rule-solve-4-reason
  concept: write-boundary-rule
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The writer stands at place 5 and the reader at place 9. A developer says: "Be careful with the places 5
    to 8. They hold items that we still need." Is that right?'
  options:
  - text: No, they were read, and the keepers were copied
    correct: true
  - text: Yes, those items have not been inspected yet
    note: The reader has passed them. Items that were not inspected stand from place 9 on.
  - text: Yes, those are the items that will be kept
    note: The keepers stand at the places 0 to 4.
  reference_answer: 'The list has three parts: finished, left over, and not yet read. Only the middle part may be
    overwritten, and that is where the writer writes.'
  difficulty: 3
- key: in-place-filtering-recall-1-rebuild
  concept: in-place-filtering
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A writer has moved all keepers to the front of `row`. The list has other users, and they should see only
    the keepers. Which line cuts off the rest?
  options:
  - text: '`row = row[:write]`'
    note: This makes a new list for the name `row`. The other users still hold the long one.
  - text: '`del row[write]`'
    note: This removes a single entry. All the others behind it stay.
  - text: '`del row[write:]`'
    correct: true
  reference_answer: A slice after `del` removes a whole stretch from the list itself.
  difficulty: 1
- key: in-place-filtering-recall-2-reason
  concept: in-place-filtering
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program walks forward through a list by place and deletes items on the way. Why can it miss an item?
  options:
  - text: The next item moves to the place just left
    correct: true
  - text: The deleted item is still counted by the list
    note: The list gets shorter at once. What happens to the items behind the gap?
  - text: The list puts the later items in a new order
    note: Their order stays the same. But their places change.
  reference_answer: After a deletion at place i, a new item stands at place i, but the walk goes on to i + 1.
  difficulty: 1
- key: in-place-filtering-solve-1-rebuild
  concept: in-place-filtering
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should delete all empty words from the list itself. `remove_blanks(["a", "", "", "b"])` should
    return `["a", "b"]`, but stops with an `IndexError`. Find the line to fix.
  code: true
  lines:
  - 'def remove_blanks(words):'
  - '    for i in range(len(words)):'
  - '        if words[i] == "":'
  - '            del words[i]'
  - '    return words'
  wrong: 1
  fix: '    for i in range(len(words) - 1, -1, -1):'
  decoys:
  - '    for i in range(len(words) - 1):'
  - '    for i in range(len(words), -1, -1):'
  replies:
  - piece: '    for i in range(len(words) - 1):'
    note: This only leaves out the last place. After the first deletion a word moves to the left and is missed. `remove_blanks(["",
      ""])` returns `[""]`.
  - piece: '    for i in range(len(words), -1, -1):'
    note: The direction is right, but the first place is one too far. `remove_blanks(["a"])` stops with an `IndexError`.
  reference_answer: From right to left, a deletion moves only words that were inspected already. It is right, but
    each deletion still moves all later words. For long lists a writer is quicker.
  difficulty: 4
- key: in-place-filtering-solve-2-transfer
  concept: in-place-filtering
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A bag of numbers has no order that matters. Remove every number equal to `bad` from the list itself, without moving all later numbers each time. The last number fills the gap. For the comparison, the result is returned sorted.

    Example: `throw_out([3, 8, 3, 5], 3)` returns `[5, 8]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - bag[len(bag) - 1]
  - - bag.pop(-1)
    - bag.pop(len(bag) - 1)
    - del bag[-1]
    - del bag[len(bag) - 1]
    - bag = bag[:-1]
    - del bag[-1:]
  - - i = i + 1
    - i = 1 + i
  text: |-
    def throw_out(bag, bad):
        i = 0
        while i < len(bag):
            if bag[i] == bad:
                bag[i] = {{bag[-1]}}
                {{bag.pop()}}
            else:
                {{i += 1}}
        return sorted(bag)
  decoys:
  - bad
  - bag.pop(0)
  - i += 2
  replies:
  - piece: bad
    gap: 1
    note: This puts the unwanted number back into the gap. `throw_out([7, 3, 5], 3)` returns `[7]`, and the 5 is lost.
  - piece: bag.pop(0)
    gap: 2
    note: The last number was copied, so the last place must go, not the first. `throw_out([5, 3, 7], 3)` returns
      `[7, 7]`.
  - piece: i += 2
    gap: 3
    note: This skips every second number. `throw_out([5, 3], 3)` returns `[3, 5]`.
  reference_answer: After a swap, `i` stays, because a number that was not inspected now stands there. Each removal
    takes O(1), but the order is lost.
  difficulty: 4
- key: in-place-filtering-solve-3-recognise
  concept: in-place-filtering
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Some items of a list should go. Do you change the list itself, or do you build a new one?
  groups:
    Change the list itself:
    - The list takes up most of the memory
    - Other parts of the program hold the list and must see the change
    Build a new list:
    - The full list is still needed for a report
    - The caller does not expect that their list changes
  replies:
  - piece: The list takes up most of the memory
    note: A new list needs room beside the old one.
  - piece: Other parts of the program hold the list and must see the change
    note: They would go on with the old list.
  - piece: The full list is still needed for a report
    note: After a change in place, the items that were thrown out are gone.
  - piece: The caller does not expect that their list changes
    note: A change in place reaches everybody who holds the list, also the caller.
  reference_answer: If there is no reason to change the list itself, a new list is the safer choice, and in Python
    it is one short line.
  difficulty: 2
- key: read-and-write-pointers-connect-1-recognise
  concept: read-and-write-pointers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Pattern A looks for two numbers with a given total in a sorted list. Pattern B removes items from a list
    in place. Both keep two places in one list. How do the places move?
  options:
  - text: In both towards each other, until the two places meet
    note: In B, both begin at the front, and one of them runs ahead.
  - text: In both in the same direction, with one of them ahead
    note: In A, one begins at the front and the other at the end.
  - text: In A towards each other, in B in the same direction
    correct: true
  reference_answer: Ask what the two places mean. In A they are the ends of what is still possible. In B one marks
    what was read, and the other what is finished.
  difficulty: 2
- key: write-boundary-rule-connect-1-transfer
  concept: write-boundary-rule
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A list of names is in no order. You want to keep the first of each name, inside the list and in the old
    order. A reader and a writer go through it. What do you have to add?
  options:
  - text: A comparison with the last name kept
    note: That finds only repeats that stand side by side. In "Ana, Ben, Ana" it keeps Ana twice.
  - text: A set of the names kept so far
    correct: true
  - text: A second writer that starts at the end
    note: The names thrown away need no place. The question is how you know that a name was kept before.
  reference_answer: The set answers "did I keep this?", and the writer puts the name down. In a sorted list one look
    at the last keeper replaces the set.
  difficulty: 3
- key: read-and-write-pointers-distinguish-1
  concept: read-and-write-pointers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Jars 3, 0, 4, 5 stand in a row, and 0 means empty. A helper does not use a reader and a writer. For each empty jar,
    they take it away and put the last jar of the row into the gap. What stands in the row at the end?
  options:
  - text: 3, 4, 5
    note: A reader and a writer give this. Here the last jar jumps forward into the gap.
  - text: 5, 4, 3
    note: Only the gap is filled. The jar with 3 never moves.
  - text: 3, 5, 4
    correct: true
  reference_answer: Filling a gap with the last jar is one move per empty jar, but the order is lost. A reader and a writer
    keep the order.
  difficulty: 3
- key: write-boundary-rule-distinguish-1
  concept: write-boundary-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A writer keeps one of each number in the sorted list 2, 2, 2, 5, 7, 7, inside the list. The reader has just finished
    the first four numbers. Which sentences are true at this moment?
  groups:
    'True':
    - Left of write stand 2 and 5
    - write is 2
    - The place at write still holds a 2
    'False':
    - write equals the count of numbers read
    - From write on, all numbers are unread
  replies:
  - piece: Left of write stand 2 and 5
    note: These are the different numbers read so far.
  - piece: write is 2
    note: 'Two numbers have been kept: 2 and 5.'
  - piece: The place at write still holds a 2
    note: That is the third 2 of the list. Nothing has been written there.
  - piece: write equals the count of numbers read
    note: Four numbers were read and only two were kept.
  - piece: From write on, all numbers are unread
    note: Places 2 and 3 are at or after write, and both have been read.
  reference_answer: Only the part left of the writer is promised. From the writer to the reader lie old values, and behind
    the reader lie unread ones.
  difficulty: 3
- key: in-place-filtering-distinguish-1
  concept: in-place-filtering
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: The list A, B, C, D, E, F, G, H must lose A and C. A program deletes them one at a time, A first. After each deletion,
    every later entry moves one place to the left. How many moves of an entry happen in all?
  answer: 12
  tolerance: 0
  unit: moves
  reference_answer: 'Deleting A moves 7 entries. C then stands at place 1, and deleting it moves 5 entries: 12 moves. A reader
    and a writer would write each of the 6 keepers once.'
  difficulty: 3
---

## Two jobs, one shelf {#read-and-write-pointers}
<!-- locator: Idea 1 -->
<!-- concept: read-and-write-pointers -->
<!-- level: beginner -->

Jars stand in a row on a shelf. The empty ones must go. The full ones must end up side by side on the left, in the same order. There is no second shelf.

Ana and Ben share the work:

- **Ana inspects.** She walks past every jar, one place at a time.
- **Ben keeps.** He stands at the first place that is free for a keeper. When Ana finds a full jar, Ben puts it there and takes one step.

When a jar is empty, only Ana moves on.

What the parts stand for:

- the shelf is one list
- Ana is a number called `read`, and Ben is a number called `write`
- putting a jar down is `row[write] = row[read]`

The clue: the list itself must change, and **some items stay while others go**.

<!-- level: intermediate -->

Ana is the **reader** and Ben is the **writer**. Both are places in the same list.

```python
def full_jars(row):
    write = 0
    for read in range(len(row)):
        if row[read] > 0:
            row[write] = row[read]
            write += 1
    return row[:write]
```

For the row 3, 0, 4, 0, 5:

- read 0: 3 is full. It goes to place 0. `write` becomes 1.
- read 1: 0 is empty. Nothing is written.
- read 2: 4 goes to place 1. `write` becomes 2.
- read 3: empty.
- read 4: 5 goes to place 2. `write` becomes 3.

The row is now 3, 4, 5, 0, 5. The first three places hold the answer. What follows is left over from before.

A typical slip is to raise `write` before the jar is put down. Then place 0 is never filled.

<!-- level: advanced -->

Can the writer destroy a value that the reader still needs? No. In each round the reader moves one place, and the writer moves one place or none. So `write <= read` when a value is put down. The writer only overwrites places that have been read, or the current one with its own value.

The cost is O(n) time and O(1) extra memory, apart from the slice at the end.

In Python, `[x for x in row if x > 0]` is shorter, and it is often the better choice. It builds a **new** list. That matters in two cases:

- **Memory.** Old and new list exist at the same time.
- **Aliases.** If another part of the program holds the same list, it does not see the new one. An assignment such as `row = kept` moves a name and leaves the old list as it is.

Writing into the list changes it for everybody who holds it. That can be what you want, or a nasty surprise. So a function should say in its name or description that it changes its input.


## What is finished stays finished {#write-boundary-rule}
<!-- locator: Idea 2 -->
<!-- concept: write-boundary-rule -->
<!-- level: beginner -->

Now the shelf holds price labels in order: 2, 2, 3, 3, 3, 5. Ben should keep one of each.

Ana calls out a label. Has Ben got it already? He need not search all his keepers. The labels are in order, so equal ones come one after another. He looks only at the **last label he has kept**.

- Same price: he leaves it.
- Different price: he puts it down beside the last one.

At every moment there is an invisible line on the shelf, just in front of Ben's free place. Left of this line everything is finished: one of each price called so far. Ben never goes back behind the line.

If you know what is true left of the line, you know what the next step must do.

<!-- level: intermediate -->

Say in one sentence what is true left of the writer:

> `prices[:write]` holds each price that was read so far exactly once, in order.

This sentence tells you how to write the code. The last keeper stands at `write - 1`, so that is the one to compare with. The next free place is `write`.

```python
write = 0
for price in prices:
    if write == 0 or price != prices[write - 1]:
        prices[write] = price
        write += 1
```

For 2, 2, 3, 3, 3, 5 the finished part grows like this: 2, then 2, 3, then 2, 3, 5. The repeats change nothing.

`write == 0` covers the first price. Nothing has been kept yet, so there is nothing to compare with. Without this test, `prices[write - 1]` would be `prices[-1]`, the last entry of the list. Python would not complain.

A typical slip is to compare with `prices[write]`. That is the free place, and what stands there is an old value.

<!-- level: advanced -->

A sentence that is true before and after each round is called a **loop invariant**. To prove the loop right, check three moments:

- **Start.** `prices[:0]` is empty, and nothing was read. True.
- **Step.** Suppose it is true, and the next price p is read. The list is sorted, so p is at least as large as every price before. If p was kept before, it must be the last keeper. So one comparison decides, and both branches keep the sentence true.
- **End.** Everything was read, so `prices[:write]` is the answer.

Change the sentence, and the code follows. "Each price at most twice": a third copy is one that equals the keeper *two* places back, `prices[write - 2]`.

The step relied on the order. For 3, 5, 3 the last 3 is compared with 5 and stays. On unsorted input you need a set of the values kept, as in the search for repeats. The writer stays the same.


## Cut off the rest {#in-place-filtering}
<!-- locator: Idea 3 -->
<!-- concept: in-place-filtering -->
<!-- level: beginner -->

Books stand close together on a shelf, and ten of them must go. You could take one out and push all the books behind it to the left. Then the next one, and push again. That is a lot of pushing.

There is a second problem. After each push another book stands in front of you. If you simply step on, you pass it without a look.

Ana and Ben do it better. Each book that stays is moved **once**, straight to its final place.

At the end, old books still stand behind Ben. They were copied or not wanted. So cut off everything from Ben's place on.

In a list this last cut is `del row[write:]`. Now the list is as short as it should be.

<!-- level: intermediate -->

Look at what goes wrong with deletion during a forward walk. Remove the zeros from 4, 0, 0, 7:

- place 0: 4 stays.
- place 1: 0 is deleted. The list is now 4, 0, 7. The second zero has moved to place 1.
- place 2: here stands 7. The second zero was never inspected.

With a reader and a writer, no item moves before it was read:

```python
def keep_large(amounts, least):
    write = 0
    for amount in amounts:
        if amount >= least:
            amounts[write] = amount
            write += 1
    del amounts[write:]
    return amounts
```

`del amounts[write:]` cuts the leftovers off the *same* list. Everybody who holds this list sees the short version. `amounts = amounts[:write]` would make a new list and leave the old one as it is.

<!-- level: advanced -->

`del row[i]` in a Python list moves every later item one place, so it takes O(n) time. Up to n deletions make O(n²). With a reader and a writer each keeper is written once, and one cut at the end removes the rest: O(n).

There are other ways, each with its price:

- **Walk from right to left and delete.** This is correct, because only items that were inspected move. It is still O(n²).
- **Swap with the last.** Put the last item into the hole and drop the last place. Each removal takes O(1), but the order is lost.
- **`row[:] = [x for x in row if keep(x)]`.** It changes the same list and is easy to read. For a moment it needs memory for the keepers.

**Where the picture breaks down:** Ben *moves* a jar, so its old place is empty. The code *copies* a value, or for objects a reference to it, and the old place keeps it. That is why leftovers stand behind the writer, and why the cut at the end is needed.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The del statement](https://docs.python.org/3/tutorial/datastructures.html#the-del-statement), in the Python tutorial.
- [Time complexity of Python types](https://docs.python.org/3/builtins/time-complexity.html), in the Python documentation.
- [How do I remove multiple items from a list](https://docs.python.org/3/faq/programming.html#how-do-you-remove-multiple-items-from-a-list), in the Python FAQ.
- On LeetCode: Remove Duplicates from Sorted Array.
