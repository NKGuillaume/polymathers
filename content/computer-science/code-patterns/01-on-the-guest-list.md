---
slug: on-the-guest-list
title: On the guest list
objectives:
- Tell from the question whether a set can replace comparing every pair
- Rebuild the walk that checks first and stores second, and say why it misses nothing
- Choose between a set and a sort, and give the reason
concepts:
- seen-set
- check-before-store
- set-or-sort
exercises:
- key: seen-set-do-1-recognise
  concept: seen-set
  kind: check
  dimension: comprehension
  format: choice
  prompt: At a raffle, numbers are drawn and read out. A number that was drawn before may not win again. So far 80
    numbers have been drawn, and now comes 412. What do you need, so that you can decide at once?
  options:
  - text: The number that was drawn just before 412
    note: This finds a repeat only if 412 comes twice in a row. It may have been drawn 50 numbers ago.
  - text: The count of all draws so far, which is 80
    note: It says how many numbers were drawn. It does not say whether 412 was one of them.
  - text: A list of the 80 numbers drawn so far
    correct: true
  reference_answer: The question is again "has this one been here before?". You look for 412 once and need not go
    through all the draws again. In code, this list is a set.
  difficulty: 1
- key: seen-set-do-2-reason
  concept: seen-set
  kind: check
  dimension: application
  format: blanks
  prompt: Five guests with five different names arrive. Ana has no list and compares each new guest with every guest
    before. Ben keeps a list and looks at it once for each guest. Count the work.
  text: |-
    Ana compares guest 2 with 1 person, guest 3 with {{2}} people and guest 5 with {{4}} people.
    Together that makes {{10}} comparisons.
    Ben looks at the list {{5}} times.
  decoys:
  - '3'
  - '20'
  replies:
  - piece: '3'
    gap: 1
    note: Guest 3 is not compared with themselves. Who came before them?
  - piece: '5'
    gap: 2
    note: Five guests are there now, but nobody is compared with themselves.
  - piece: '20'
    gap: 3
    note: This counts each pair twice, once from each side.
  reference_answer: '0 + 1 + 2 + 3 + 4 = 10 comparisons, against 5 looks. With more guests the gap grows quickly:
    100 guests need 4,950 comparisons or 100 looks.'
  difficulty: 2
- key: seen-set-do-3-rebuild
  concept: seen-set
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return `True` if any name comes twice, otherwise `False`.

    Example: `came_twice(["Lea", "Tom", "Lea"])` returns `True`.

    Put the blocks in order. Two blocks are mistakes. Leave them out.
  code: true
  items:
  - |-
    def came_twice(names):
        seen = set()
  - '    for name in names:'
  - |2-
            if name in seen:
                return True
            seen.add(name)
  - '    return False'
  decoys:
  - |2-
        for name in names:
            seen = set()
  - |2-
            if name in seen:
                return True
            else:
                return False
  replies:
  - piece: |2-
          for name in names:
              seen = set()
    note: This makes a new, empty set for each guest, so everybody before is forgotten. `came_twice(["Lea", "Lea"])`
      returns `False`.
  - piece: |2-
              if name in seen:
                  return True
              else:
                  return False
    note: With this `else`, the function gives its answer after the very first guest. `came_twice(["Lea", "Tom", "Tom"])`
      returns `False`.
  reference_answer: Start with an empty set, ask once for each name, and say `False` only when the loop has read all
    names.
  difficulty: 2
- key: seen-set-do-4-recognise
  concept: seen-set
  kind: check
  dimension: comprehension
  format: choice
  prompt: A car park writes down the number plate of each car that comes in. For which question must it remember all
    plates of the day?
  options:
  - text: Did this car come in earlier today?
    correct: true
  - text: How many cars have come in today?
    note: For that one number is enough. Add 1 for each car.
  - text: Is this plate the same as the one just before it?
    note: For that only the last plate matters. All older ones can be forgotten.
  reference_answer: A repeat can lie far back, so every plate counts. The other two questions need one number or one
    plate.
  difficulty: 2
- key: check-before-store-do-1-reason
  concept: check-before-store
  kind: check
  dimension: comprehension
  format: choice
  prompt: A helper at the door may let nobody in twice. For each guest, they first write the name on the list, and
    then look whether the name is on it. Lea, Tom and Ali arrive, one after another. The list was empty at the start.
    Who gets in?
  options:
  - text: All three, since the names are all different
    note: They are different, but each name is on the list before the helper looks. So each one is found.
  - text: Only Lea, since the list was empty then
    note: It was empty when Lea came. But the helper writes "Lea" first and then looks.
  - text: Nobody
    correct: true
  reference_answer: The helper always finds the line that they wrote a moment ago. If they look first and write second,
    all three get in.
  difficulty: 1
- key: check-before-store-do-2-reason
  concept: check-before-store
  kind: check
  dimension: application
  format: blanks
  prompt: A function reads the names Lea, Tom, Ali, Tom, Lea. For each name it first looks in a set and then stores
    the name. It returns the first name that it finds there. Finish the trace.
  text: |-
    Lea: not in the set, so it is stored. The set holds 1 name.
    Tom: not in the set, so it is stored. The set holds 2 names.
    Ali: not in the set, so it is stored. The set holds {{3}} names.
    Tom: this name is {{found}}, so the function returns {{Tom}}.
    Lea: this name is {{never read}}.
  decoys:
  - '2'
  - stored again
  - Lea
  replies:
  - piece: '2'
    gap: 1
    note: That was the number before Ali was stored.
  - piece: stored again
    gap: 2
    note: The search is over as soon as a name is in the set. Only new names are stored.
  - piece: Lea
    gap: 3
    note: Lea comes back too, but later. The second Tom stands before the second Lea.
  reference_answer: Look first, store second. At the first hit the function ends, so the rest of the list no longer
    matters.
  difficulty: 2
- key: check-before-store-do-3-rebuild
  concept: check-before-store
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the first name that is read a second time, or `None` if no name comes back.

    Example: `first_back(["Lea", "Tom", "Tom", "Lea"])` returns `"Tom"`.

    Put the lines in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def first_back(names):
        seen = set()
  - '    for name in names:'
  - '        if name in seen:'
  - '            return name'
  - '        seen.add(name)'
  - '    return None'
  decoys:
  - '        if name in names:'
  - |2-
            else:
                return None
  replies:
  - piece: '        if name in names:'
    note: Every name is in `names`, also the first one. `first_back(["Lea", "Tom"])` returns `"Lea"`. Ask what came
      before.
  - piece: |2-
              else:
                  return None
    note: This gives up after the first name, and nothing is stored. `first_back(["Lea", "Tom", "Tom"])` returns `None`.
  - piece: '        seen.add(name)'
    before: '        if name in seen:'
    note: The name is stored before the check, so it finds itself. `first_back(["Lea", "Tom"])` returns `"Lea"`, although
      nobody comes back.
  reference_answer: Check, then store, and give up only after the loop. At each check the set holds exactly the names
    before this one.
  difficulty: 3
- key: check-before-store-do-4-reason
  concept: check-before-store
  kind: check
  dimension: comprehension
  format: choice
  prompt: A function looks each name up in a set first and stores it second. The list has two equal names, at place
    2 and at place 7, and no other repeat. Why can the function not miss them?
  options:
  - text: When it reads place 2, it sees that the name comes again
    note: At place 2 the set knows only what came before. Place 7 has not been read yet.
  - text: When it reads place 7, the name from place 2 is stored
    correct: true
  - text: When it has read all names, it compares the first and the last
    note: It never looks back at the list. All it has is the set, once for each name.
  reference_answer: Whatever pair you take, its later member meets the earlier one in the set. This argument holds
    for every list.
  difficulty: 3
- key: set-or-sort-do-1-recognise
  concept: set-or-sort
  kind: check
  dimension: comprehension
  format: choice
  prompt: For a month, signed cards arrive by post, a few each day. As soon as a second card from the same person
    arrives, a bell must ring. You have plenty of paper. What do you do?
  options:
  - text: Sort all the cards at the end of the month
    note: Then you find the repeat, but perhaps weeks too late. The bell should ring on the same day.
  - text: Compare each card with the one before it
    note: Tom may sign on day 2 and again on day 12. The cards in between hide the repeat.
  - text: Look for each name on a list, then add it
    correct: true
  reference_answer: You can sort only what is there already. If the items come one by one and each needs an answer
    at once, you need the list, which is a set in code.
  difficulty: 1
- key: set-or-sort-do-2-reason
  concept: set-or-sort
  kind: check
  dimension: application
  format: blanks
  prompt: You look for a repeat in 6, 2, 9, 4, 9 by sorting first. Finish the trace.
  text: |-
    Sorted, the numbers are 2, 4, 6, 9, 9.
    Compare 2 with 4: different. Compare 4 with {{6}}: different.
    Compare 6 with 9: different. Compare 9 with {{9}}: equal, so there is a repeat.
    Five numbers have {{4}} pairs of neighbours.
  decoys:
  - '2'
  - '5'
  replies:
  - piece: '2'
    gap: 1
    note: 2 stands on the other side of 4, and that pair was compared already. The walk goes on to the right.
  - piece: '5'
    gap: 3
    note: The first number has no neighbour on its left, so there is one pair fewer than numbers.
  reference_answer: After sorting, equal numbers stand side by side. n numbers have n - 1 pairs of neighbours.
  difficulty: 2
- key: set-or-sort-do-3-rebuild
  concept: set-or-sort
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return `True` if a name comes twice. This version sorts and uses no set.

    Example: `came_twice(["Tom", "Lea", "Tom"])` returns `True`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def came_twice(names):
        line = {{sorted(names)}}
        for i in range({{1, len(line)}}):
            if line[i] == {{line[i - 1]}}:
                return True
        return False
  decoys:
  - names
  - 0, len(line)
  - line[i + 1]
  replies:
  - piece: names
    gap: 1
    note: Without sorting, equal names can stand apart, and neighbours never meet. `came_twice(["Lea", "Tom", "Lea"])`
      returns `False`.
  - piece: 0, len(line)
    gap: 2
    note: 'At place 0 the left neighbour is `line[-1]`, and in Python that is the last item. `came_twice(["Lea"])`
      returns `True`: one name is compared with itself.'
  - piece: line[i + 1]
    gap: 3
    note: At the last place there is no right neighbour. `came_twice(["Lea", "Tom"])` stops with an `IndexError`.
  reference_answer: Each place from 1 on is compared with its left neighbour. In sorted order, a repeat always shows
    up in such a pair.
  difficulty: 3
- key: set-or-sort-do-4-reason
  concept: set-or-sort
  kind: check
  dimension: comprehension
  format: choice
  prompt: A small device holds a million readings in one list. Little memory is free, and nobody needs the order of
    the readings any more. Has any reading come twice?
  options:
  - text: Sort the list in place, then compare neighbours
    correct: true
  - text: Store each reading in a set, because a set is always better
    note: With no repeat, the set ends up with a million entries. That can take more memory than the list itself.
  - text: Compare every pair, because that needs no memory
    note: It needs none, but a million readings make about 500 billion pairs.
  reference_answer: Time is not the only cost. If memory is short and the order may change, sorting is a good choice.
  difficulty: 3
- key: seen-set-recall-1-recognise
  concept: seen-set
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question does a set answer quickly?
  options:
  - text: Which value was put in first?
    note: A Python set does not keep the order in which things were added.
  - text: Is this value in there?
    correct: true
  - text: How often was this value put in?
    note: A set holds each value once. For "how often" you need counts.
  reference_answer: A set knows whether a value is in it, and nothing more.
  difficulty: 1
- key: seen-set-recall-2-reason
  concept: seen-set
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for a repeat among n items and keep the seen items in a set. No item comes twice. What does it
    cost?
  options:
  - text: About n × n lookups, and no extra memory
    note: That is the cost of comparing every pair. The set replaces those comparisons.
  - text: About n lookups, and memory for n items
    correct: true
  - text: About n lookups, and memory for one item
    note: Any earlier item could come back, so the set has to hold all of them.
  reference_answer: Each item is looked up once and stored once. You pay with memory and save time.
  difficulty: 1
- key: seen-set-solve-1-recognise
  concept: seen-set
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Problem A: a shop has a list of order numbers and wants to know whether one was sent twice. Problem B:
    a browser has a list of opened pages and wants the first page that was opened again. What do the two problems
    share?'
  options:
  - text: Both ask whether an equal item came earlier
    correct: true
  - text: Both need their items sorted from small to large
    note: Nothing has to be sorted. For B, sorting would even lose which page came first.
  - text: Both ask how many different items there are
    note: That count could tell you about A, but it cannot name the page in B.
  reference_answer: '"Earlier" and "equal" are the clue. One walk with a set of the items so far solves both.'
  difficulty: 2
- key: seen-set-solve-2-rebuild
  concept: seen-set
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should count how many visits were made by somebody who had been there before. `returning(["Ana",
    "Ben", "Ana", "Ana"])` should return `2`, but returns `1`. Find the line to fix.
  code: true
  lines:
  - 'def returning(visitors):'
  - '    seen = set()'
  - '    back = 0'
  - '    for name in visitors:'
  - '        if name in seen:'
  - '            back += 1'
  - '        seen = {name}'
  - '    return back'
  wrong: 6
  fix: '        seen.add(name)'
  decoys:
  - '        seen = set(name)'
  - '        seen.remove(name)'
  replies:
  - piece: '        seen = set(name)'
    note: '`set("Ana")` holds the letters A, n and a, not the name. `returning(["Ana", "Ana"])` returns `0`.'
  - piece: '        seen.remove(name)'
    note: The name is not in the set yet, so there is nothing to remove. `returning(["Ana", "Ben"])` stops with a
      `KeyError`.
  reference_answer: '`seen = {name}` starts a new set each time and forgets everybody else. `add` keeps the old names.'
  difficulty: 3
- key: seen-set-solve-3-transfer
  concept: seen-set
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A robot starts at place 0 on a line. Each move is a number of steps, and a negative number goes to the left. Return the first place where the robot stops a second time, or `None` if it never does. The start counts as a stop.

    Example: `back_again([2, 3, -4, 4])` returns `5`. The robot stops at 0, 2, 5, 1 and 5.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - []
  - - seen |= {place}
    - seen.update({place})
    - seen.update([place])
    - seen = seen | {place}
  text: |-
    def back_again(moves):
        place = 0
        seen = {place}
        for move in moves:
            place += move
            if {{place in seen}}:
                return {{place}}
            {{seen.add(place)}}
        return None
  decoys:
  - move in seen
  - move
  - seen.add(move)
  replies:
  - piece: move in seen
    gap: 1
    note: This looks for the number of steps, but the set holds places. `back_again([1, 1])` returns `2`, although
      the robot stops at 0, 1 and 2.
  - piece: move
    gap: 2
    note: The robot is at a place that it knows. The move only says how it got there. `back_again([2, 3, -4, 4])`
      returns `4`.
  - piece: seen.add(move)
    gap: 3
    note: Now the set remembers moves instead of places. `back_again([2, 3, -4, 4])` returns `None`.
  reference_answer: The items to remember are the places, not the moves. The start is already in the set, so coming
    home counts too.
  difficulty: 4
- key: seen-set-solve-4-recognise
  concept: seen-set
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A program reads a long list once, from start to end. What does it have to remember to answer each question?
    Sort the questions.
  groups:
    All items so far:
    - Did this card number come up before?
    - Which song is the first to be played again?
    One value:
    - What is the highest temperature so far?
    - Do two equal words stand side by side?
    - How many lines were read?
  replies:
  - piece: Which song is the first to be played again?
    note: The repeat can go back to any earlier song, not only to the last one.
  - piece: Do two equal words stand side by side?
    note: Side by side means that only the word just before matters.
  - piece: What is the highest temperature so far?
    note: 'A new reading is compared with one number: the highest until now.'
  reference_answer: If any earlier item can matter, remember all of them. If one number or the last item is enough,
    a set is wasted.
  difficulty: 3
- key: check-before-store-recall-1-reason
  concept: check-before-store
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for repeats with a set. Why does each item have to be looked up before it is stored?
  options:
  - text: Otherwise the set would hold the item twice
    note: A set never holds an equal item twice, in whatever order you work.
  - text: Otherwise the lookup would take longer
    note: One more item in the set does not make a lookup noticeably slower. The answer itself would be wrong.
  - text: Otherwise each item would find itself
    correct: true
  reference_answer: At the moment of the lookup, the set should hold only what came before.
  difficulty: 1
- key: check-before-store-recall-2-rebuild
  concept: check-before-store
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A function should return `True` if any item of `items` comes twice. `seen` is a set. Which lines belong
    inside the loop `for x in items:`?
  options:
  - text: '`if x in seen: return True` and then `seen.add(x)`'
    correct: true
  - text: '`seen.add(x)` and then `if x in seen: return True`'
    note: The first item is stored and then found at once. Every list with one item would give `True`.
  - text: '`if x not in seen: return True` and then `seen.add(x)`'
    note: The first item is not in the empty set, so the function would return `True` right away.
  reference_answer: Check, then store. `return False` comes after the loop.
  difficulty: 1
- key: check-before-store-solve-1-rebuild
  concept: check-before-store
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return `True` if all seats in a list of bookings are different. `no_clash(["A1", "B2",
    "B2"])` should return `False`, but returns `True`. Find the line to fix.
  code: true
  lines:
  - 'def no_clash(seats):'
  - '    seen = set()'
  - '    for seat in seats:'
  - '        if seat in seen:'
  - '            return False'
  - '        seen.add(seat)'
  - '        return True'
  wrong: 6
  fix: '    return True'
  decoys:
  - '    return False'
  - '        return seat'
  replies:
  - piece: '    return False'
    note: After the loop no clash was found, and now the answer is the wrong one. `no_clash(["A1", "B2"])` returns
      `False`.
  - piece: '        return seat'
    note: This still ends the function after the first seat. `no_clash(["A1", "B2"])` returns `"A1"`.
  reference_answer: One bad pair is enough for `False`. For `True` you must have read all seats, so this line belongs
    after the loop.
  difficulty: 3
- key: check-before-store-solve-2-reason
  concept: check-before-store
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A function reads the codes 5, 9, 2, 9, 5, 2 from left to right. It looks each code up in a set and returns
    at the first hit. Codes without a hit are stored. How many codes are in the set when it returns?
  answer: 3
  tolerance: 0
  unit: codes
  reference_answer: 5, 9 and 2 are stored. The second 9 is a hit, so the function returns 9 and stores nothing more.
  difficulty: 2
- key: check-before-store-solve-3-transfer
  concept: check-before-store
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Books arrive one by one. A shelf may never hold two equal books. If the next book is already on the current shelf, a new shelf is started. Return how many shelves are used. There is at least one book.

    Example: `shelves_needed(["A", "B", "A", "C", "C"])` returns `3`. The shelves are A B, then A C, then C.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - '{book}'
  - - shelf |= {book}
    - shelf.update({book})
    - shelf.update([book])
    - shelf = shelf | {book}
  text: |-
    def shelves_needed(books):
        shelf = set()
        count = 1
        for book in books:
            if {{book in shelf}}:
                count += 1
                shelf = {{set()}}
            {{shelf.add(book)}}
        return count
  decoys:
  - book not in shelf
  - '{}'
  - shelf.remove(book)
  replies:
  - piece: book not in shelf
    gap: 1
    note: Then a new shelf starts whenever a book does fit. `shelves_needed(["A", "B"])` returns `3`.
  - piece: '{}'
    gap: 2
    note: '`{}` is an empty dictionary and has no `add`. `shelves_needed(["A", "A"])` stops with an `AttributeError`.'
  - piece: shelf.remove(book)
    gap: 3
    note: The book is not on the shelf yet, so it cannot be taken off. `shelves_needed(["A"])` stops with a `KeyError`.
  reference_answer: Check first, then store. The set means "what is on this shelf", so a new shelf starts with a new
    set. The book is stored in both cases.
  difficulty: 4
- key: set-or-sort-recall-1-reason
  concept: set-or-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for a repeat among n items. How does sorting them compare with using a set?
  options:
  - text: Sorting takes fewer steps, because you compare only neighbours
    note: 'The comparisons are few, but the sort itself comes first: about n log n steps.'
  - text: Sorting takes about as long as comparing every pair
    note: Every pair means about n²/2 steps. A sort needs about n log n, and that is far less for large n.
  - text: Sorting takes more steps, but it needs no set
    correct: true
  reference_answer: 'Set: about n steps and memory for up to n items. Sort: about n log n steps, and the original
    order is lost if you sort in place.'
  difficulty: 2
- key: set-or-sort-recall-2-recognise
  concept: set-or-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In which situation can you NOT sort first and then look for repeats?
  options:
  - text: The items are words and not numbers
    note: Words can be sorted too, by the alphabet.
  - text: Each item must be judged as it arrives
    correct: true
  - text: The list contains more than two equal items
    note: They all stand side by side after sorting. The first equal pair is enough.
  reference_answer: A sort needs all items at once. A set works with whatever has come so far.
  difficulty: 1
- key: set-or-sort-solve-1-rebuild
  concept: set-or-sort
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should count the extra copies in a list of card numbers: three equal cards count as two extra
    copies. `extra_copies([7, 4, 9, 7])` should return `1`, but returns `0`. Find the line to fix.'
  code: true
  lines:
  - 'def extra_copies(cards):'
  - '    line = sorted(cards)'
  - '    extra = 0'
  - '    for i in range(1, len(line)):'
  - '        if line[i] == line[0]:'
  - '            extra += 1'
  - '    return extra'
  wrong: 4
  fix: '        if line[i] == line[i - 1]:'
  decoys:
  - '        if line[i] != line[i - 1]:'
  - '        if line[i] == cards[i]:'
  replies:
  - piece: '        if line[i] != line[i - 1]:'
    note: This counts the places where a new number begins. `extra_copies([4, 6])` returns `1`, although nothing is
      there twice.
  - piece: '        if line[i] == cards[i]:'
    note: This compares the sorted list with the old one, at the same place. `extra_copies([4, 6])` returns `1`.
  reference_answer: Each card is compared with its left neighbour. The old line compared every card with the first
    one, so only copies of the smallest card were found.
  difficulty: 3
- key: set-or-sort-solve-2-reason
  concept: set-or-sort
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The guests came in this order: Zoe, Zoe, Ali, Ali. You want the first name that came back. A colleague
    sorts the list and returns the first equal pair of neighbours. What goes wrong?'
  options:
  - text: Nothing, because both names came twice
    note: Both did, but the question asks who was first. Sort the four names by hand and look at the start.
  - text: They return nothing, because sorting drops one Zoe
    note: Sorting keeps all four names. It only moves them.
  - text: They return Ali, but Zoe came back earlier
    correct: true
  reference_answer: Sorting replaces the order of arrival by the order of the alphabet. If the question is about "first",
    use a set and keep the order.
  difficulty: 3
- key: set-or-sort-solve-3-transfer
  concept: set-or-sort
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You know the minutes at which buses arrive, in no special order. Return the shortest time between any two arrivals. There are at least two.

    Example: `shortest_wait([40, 12, 25, 17])` returns `5`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - list(sorted(arrivals))
  - - abs(line[i] - line[i - 1])
    - abs(line[i - 1] - line[i])
    - -line[i - 1] + line[i]
  - []
  text: |-
    def shortest_wait(arrivals):
        line = {{sorted(arrivals)}}
        best = line[1] - line[0]
        for i in range(2, len(line)):
            best = min(best, {{line[i] - line[i - 1]}})
        return {{best}}
  decoys:
  - arrivals
  - line[i] - line[0]
  - line[i - 1] - line[i]
  replies:
  - piece: arrivals
    gap: 1
    note: In the old order, close times need not be neighbours. `shortest_wait([20, 50, 21])` returns `-29`.
  - piece: line[i] - line[0]
    gap: 2
    note: This always measures from the first bus. `shortest_wait([1, 10, 12])` returns `9`. How close are the last
      two?
  - piece: line[i - 1] - line[i]
    gap: 2
    note: The left neighbour is the smaller one, so this is negative. `shortest_wait([5, 9, 12])` returns `-3`.
  reference_answer: In sorted order, the closest pair stands side by side. If another item stood between the two,
    it would be at least as close. A set could only find a wait of 0.
  difficulty: 4
- key: check-before-store-connect-1-reason
  concept: check-before-store
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A developer looks for repeats and replaces the set by a plain list: `seen = []`, `if x in seen` and `seen.append(x)`.
    The results are still right. What changes?'
  options:
  - text: Each check now reads through all stored items
    correct: true
  - text: Nothing, because `in` works the same for both
    note: It means the same, but the work is different. A list has no way to jump to a value.
  - text: Equal items are now found only if they are neighbours
    note: '`x in seen` checks all places of the list, so the distance does not matter.'
  reference_answer: 'With a list, the check is a loop inside your loop. For n different items that is about n²/2 comparisons
    again: the guest list on paper, read from top to bottom.'
  difficulty: 3
- key: set-or-sort-connect-1-recognise
  concept: set-or-sort
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A gate reads badges all day long. An alarm must ring at the moment a badge is used a second time. Would
    you use a set or a sort?
  options:
  - text: A sort, since equal badges then lie side by side
    note: You would have the list of badges only in the evening. The alarm has to ring at once.
  - text: A set, since it answers after each badge
    correct: true
  - text: Either one, since both find every repeat
    note: Both find them in a finished list. Here the list is still growing.
  reference_answer: The set keeps what it knows between two badges. With a sort, you would have to sort again after
    each badge.
  difficulty: 3
- key: seen-set-distinguish-1
  concept: seen-set
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A function should return `True` if any number comes twice. Instead of a set it keeps only the previous number, and
    answers `True` when a number equals the one before it. On which list is its answer wrong?
  options:
  - text: 4, 9, 4, 1
    correct: true
  - text: 4, 4, 9, 1
    note: The two 4s are neighbours, so the previous number is enough. The answer `True` is right.
  - text: 4, 9, 1, 6
    note: No number comes twice here, and no neighbours are equal. The answer `False` is right.
  reference_answer: In 4, 9, 4, 1 the two 4s have a 9 between them. The previous number has forgotten the first 4. A set of
    all earlier numbers has not.
  difficulty: 3
- key: check-before-store-distinguish-1
  concept: check-before-store
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two functions should return the first name that is read a second time, or `None`. One looks in the set and then
    stores. The other stores and then looks. What does each return?
  text: 'Names Bo, Ana, Ana. Looking first returns {{Ana}}. Storing first returns {{Bo}}.

    Names Eve, Cy, Dan. Looking first returns {{None}}. Storing first returns {{Eve}}.'
  decoys:
  - Dan
  - Cy
  replies:
  - piece: Dan
    gap: 3
    note: Dan comes only once, so it is never found by a function that looks first.
  - piece: Cy
    gap: 4
    note: 'Storing first never reaches Cy: it stops at the first name, which finds itself.'
  reference_answer: Storing first makes every name find itself, so it returns the first name of any list. Looking first compares
    a name with earlier names only.
  difficulty: 3
- key: set-or-sort-distinguish-1
  concept: set-or-sort
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'You have two tools for a list of numbers: a set of the items seen so far, and a sorted copy compared neighbour
    by neighbour. In the live tasks the numbers arrive one at a time, and the answer is due at once. In the other tasks the
    whole list is saved. Which tool fits each task?'
  groups:
    Set:
    - 'Live: stop at the first repeated ticket'
    - 'Live: ring when a code comes again'
    Sorted copy:
    - 'Saved: any two ages at most 1 apart?'
    - 'Saved: which two prices are closest?'
  replies:
  - piece: 'Live: stop at the first repeated ticket'
    note: You cannot sort tickets that have not arrived.
  - piece: 'Live: ring when a code comes again'
    note: Each code must be judged as it arrives.
  - piece: 'Saved: any two ages at most 1 apart?'
    note: After sorting, close ages lie side by side. A set finds only equal ones.
  - piece: 'Saved: which two prices are closest?'
    note: The closest two prices are neighbours in sorted order. A set cannot say what is near.
  reference_answer: A set answers during the walk, but only about equal items. Sorting needs the whole list, and then it shows
    which items are close.
  difficulty: 3
---

## The list at the door {#seen-set}
<!-- locator: Idea 1 -->
<!-- concept: seen-set -->
<!-- level: beginner -->

You stand at the door of a party. Nobody may come in twice under the same name. A guest says "Tom".

You could walk through the rooms and ask every guest for their name. With 5 guests that is fine. With 200 it takes all evening.

Instead you keep a **list at the door**. You look for Tom on the list. One look, and you know.

What the parts stand for:

- the guests are the items of a list in your program
- the names at the door are a **set**, which holds each name once
- a look at the names is the test `name in seen`

The clue in the question is "has this one been here before?". When you hear it, think of a set.

<!-- level: intermediate -->

The list at the door saves you from asking everybody inside. Compare two problems:

- Has any guest name been used twice?
- Which is the first web page that somebody opens again?

The stories differ, but the question is the same: **did an equal item come earlier?** That is the clue for a **set** of the items seen so far.

Without a set, you compare each item with all items before it. Five different names take 0 + 1 + 2 + 3 + 4 = 10 comparisons. With a set you ask once for each name: 5 lookups.

Some questions sound similar and need less. "Did the same name come twice *in a row*?" needs only the previous name. "How many guests came?" needs one number. Before you make a set, ask what you must remember.

<!-- level: advanced -->

Comparing all pairs of n items takes n(n - 1)/2 comparisons, so the time grows as O(n²). For 1,000 items without a repeat that is 499,500 comparisons, against 1,000 lookups.

A Python set is a hash table. It computes from the item where to look, so `x in seen` takes O(1) time on average. The whole walk takes O(n) on average and up to O(n) memory. If many items land in the same place, one lookup can take O(n). For ordinary data this is rare.

Two conditions follow from this:

- The items must be **hashable**. Numbers, strings and tuples of these are. A list is not, so turn it into a tuple first.
- "The same" must mean **equal**. A set cannot find a name that is almost the same. If "tom" and "Tom" count as one guest, store `name.lower()` and look that up too.


## First look, then write {#check-before-store}
<!-- locator: Idea 2 -->
<!-- concept: check-before-store -->
<!-- level: beginner -->

Lea comes to the door. The list is empty. There are two ways to work:

- **First look, then write.** Lea is not on the list, so you let them in and write "Lea".
- **First write, then look.** You write "Lea". Then you look, and there is a Lea! You send away the very first guest.

The second helper finds the line that they wrote a moment ago.

So for each guest, the order is: look, then write. The list then holds exactly the guests who came *before* this one, and that is what you want to ask about.

In code, looking is `if name in seen` and writing is `seen.add(name)`.

<!-- level: intermediate -->

At the door you look first and write second. In code:

```python
def first_back(names):
    seen = set()
    for name in names:
        if name in seen:
            return name
        seen.add(name)
    return None
```

Trace it with Lea, Tom, Ali, Tom, Lea:

- Lea: `seen` is empty. Store Lea.
- Tom: `seen` holds Lea. Store Tom.
- Ali: `seen` holds Lea and Tom. Store Ali.
- Tom: found, so return Tom. The last Lea is never read.

`return None` stands outside the loop. Only after *all* names can you say that nobody came back.

Three mistakes are common. If you store before you check, each name finds itself. If you create the set inside the loop, it forgets everybody. If you put `return None` inside the loop, the function gives up after one name.

<!-- level: advanced -->

Why does this never miss a repeat, and never invent one? Use a sentence that is true at the start of each round, a **loop invariant**: `seen` holds exactly the items at places before i.

- It is true at the start: before place 0 there is nothing, and the set is empty.
- Each round keeps it true: after the check, item i is added, and then i moves on by one.

Now take any two equal items at places i and j, with i before j. When the loop reaches j, item i is in the set, so the check says yes. The other way round, a yes at place j means that some earlier item is equal. An item never meets itself, because it is stored after its own check.

The function stops at the smallest j that has an equal partner before it. So it returns the item whose *second* visit comes first. That need not be the item whose first visit came first: in Lea, Tom, Tom, Lea it is Tom.


## No list? Then sort {#set-or-sort}
<!-- locator: Idea 3 -->
<!-- concept: set-or-sort -->
<!-- level: beginner -->

After the party you have a pile of signed cards, one for each guest. Did somebody sign twice?

You can use a list again: read a card, look for the name, write it down. That needs paper for the list.

There is a way without a list. **Sort the cards by name.** Now two cards from Tom lie side by side. Go through the pile once and compare each card with the one before it.

- The list costs paper, and the cards stay in their order.
- The sort costs work, and the old order is gone.

At the door you had no choice. The guests came one by one, and you had to decide at once. You cannot sort guests who are not there yet.

<!-- level: intermediate -->

Sorting the cards puts equal names side by side. In code, compare each item with its left neighbour:

```python
def came_twice(names):
    line = sorted(names)
    for i in range(1, len(line)):
        if line[i] == line[i - 1]:
            return True
    return False
```

For 6, 2, 9, 4, 9 the sorted line is 2, 4, 6, 9, 9. The loop compares 2 with 4, 4 with 6, 6 with 9, and 9 with 9. The last pair is equal.

The loop starts at 1, because place 0 has no left neighbour.

How to choose:

- **Set:** items arrive one by one, or you need the original order. About n steps, memory for up to n items.
- **Sort:** all items are there and the order no longer matters. About n log n steps.
- Sorting also shows items that are *close* to each other. A set only finds equal ones.

<!-- level: advanced -->

A sort takes O(n log n) time, the set O(n) on average. In practice the gap is small. One test with a million different random numbers, in Python 3.12 on one laptop: 0.28 seconds with a set, 0.56 seconds with a sort. Your numbers will differ. In the same test, the table inside the set took about 34 MB and the list 8 MB, without the numbers themselves.

Is a sort free of extra memory? Not quite. `sorted(names)` makes a new list. `names.sort()` changes the list itself, but Python's sort may still need room for up to n/2 references while it merges. Heapsort needs only O(1) extra memory.

Why is comparing neighbours enough? In sorted order, everything between two equal items is equal to them too. So if a repeat exists, some pair of neighbours is equal.

**Where the picture breaks down:** a person at the door reads the list from top to bottom, and a long list takes longer. A set computes where to look. That is why it stays quick as it grows, and why it cannot show you names that are similar.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sets](https://docs.python.org/3/tutorial/datastructures.html#sets), in the Python tutorial.
- [Time complexity](https://docs.python.org/3/builtins/time-complexity.html) of lists, sets and dictionaries, in the Python documentation.
- [Hash tables](https://opendatastructures.org/ods-python/5_Hash_Tables.html), in Open Data Structures.
- On LeetCode: Contains Duplicate.
