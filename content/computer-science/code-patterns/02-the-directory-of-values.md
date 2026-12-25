---
slug: the-directory-of-values
title: The directory of values
objectives:
- Turn the search for a partner into one lookup of an exact value
- Choose what is the key and what is the value in a dictionary
- Design a key that is equal exactly for items that belong together
concepts:
- complement-lookup
- value-to-position-map
- group-by-key
exercises:
- key: complement-lookup-do-1-recognise
  concept: complement-lookup
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You want to spend exactly 80 dollars on two items. On your list are the prices that you have seen so far:
    12, 40 and 52. Now you see an item for 28 dollars. What do you look for on the list?'
  options:
  - text: 52, and it is there
    correct: true
  - text: 28, and it is not there
    note: That asks for the same price again. But 28 + 28 makes 56, not 80.
  - text: Any price below 52, such as 12 or 40
    note: 12 + 28 is 40, and 40 + 28 is 68. Both leave money over, and you want to spend exactly 80.
  reference_answer: 'The first price fixes the second: 80 - 28 = 52. One exact look at the list is enough.'
  difficulty: 1
- key: complement-lookup-do-2-reason
  concept: complement-lookup
  kind: check
  dimension: application
  format: blanks
  prompt: Do two of the prices 10, 35, 20, 15 add up to exactly 50? Each price is looked at once. First you look for
    its missing partner among the prices stored so far. If it is not there, you store the price. Finish the trace.
  text: |-
    10 needs 40, which is not stored. Store 10.
    35 needs {{15}}, which is not stored yet. Store 35.
    20 needs {{30}}, which is not stored. Store 20.
    15 needs {{35}}, which is {{stored}}. So the answer is yes.
  decoys:
  - '85'
  - '10'
  - not stored
  replies:
  - piece: '85'
    gap: 1
    note: That is 35 + 50. How much is missing from 35 to 50?
  - piece: '10'
    gap: 3
    note: 10 is stored, but 15 and 10 make only 25.
  - piece: not stored
    gap: 4
    note: 'Look at the second line: this price was stored there.'
  reference_answer: The pair 35 and 15 is found from its later member. When 15 comes, 35 is waiting in the store.
  difficulty: 2
- key: complement-lookup-do-3-rebuild
  concept: complement-lookup
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return `True` if two items use up a voucher exactly, otherwise `False`.

    Example: `uses_it_up([10, 35, 15], 50)` returns `True`.

    Put the blocks in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def uses_it_up(prices, voucher):
        seen = set()
  - '    for price in prices:'
  - '        missing = voucher - price'
  - |2-
            if missing in seen:
                return True
  - '        seen.add(price)'
  - '    return False'
  decoys:
  - '        missing = price - voucher'
  - '        seen.add(missing)'
  replies:
  - piece: '        missing = price - voucher'
    note: This is negative for each price below 50, and no price is negative. `uses_it_up([20, 30], 50)` returns `False`.
  - piece: '        seen.add(missing)'
    note: You store what you would like to see, not what you saw. `uses_it_up([30, 30], 50)` returns `True`, but two
      items for 30 cost 60.
  - piece: '        seen.add(price)'
    before: |2-
              if missing in seen:
                  return True
    note: The price is stored before the check, so an item can be its own partner. `uses_it_up([25], 50)` returns
      `True`, although there is only one item.
  reference_answer: 'For each price: work out the partner, look for it, then store the price. One walk is enough.'
  difficulty: 3
- key: complement-lookup-do-4-recognise
  concept: complement-lookup
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You know how to find two prices that add up to exactly 50: look up the missing amount. Now the two prices
    may cost 50 or less together. You hold an item for 35. Is one lookup still enough?'
  options:
  - text: Yes, you still look for an item that costs 15
    note: An item for 10 would fit too, and a lookup of 15 does not find it.
  - text: Yes, if you look for 50 in place of 15
    note: 'A second item for 50 can never fit beside the lamp: together they cost 85.'
  - text: No, because many prices would now fit
    correct: true
  reference_answer: A lookup answers "is this exact value there?". If a whole range of partners fits, you need another
    way, such as the smallest price so far or a sorted list.
  difficulty: 3
- key: value-to-position-map-do-1-recognise
  concept: value-to-position-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: You walk along numbered shelves. Each shelf holds one item with a price. Later a friend will name a shelf
    and want to know at once what the item on it costs. How do you write your directory?
  options:
  - text: By price, and beside each price the shelf
    note: That answers the opposite question. To find shelf 12, you would have to read all the entries.
  - text: By shelf number, and beside it the price
    correct: true
  - text: Only the prices, from the lowest to the highest
    note: Then nothing says which shelf a price belongs to.
  reference_answer: 'What you will know comes first: this time it is the shelf. In a dictionary, the shelf is the
    key and the price is the value.'
  difficulty: 1
- key: value-to-position-map-do-2-reason
  concept: value-to-position-map
  kind: check
  dimension: application
  format: blanks
  prompt: 'Which two of the prices 20, 5, 30, 45 add up to 50? The places are counted from 0. A directory notes for
    each price its place, written as price: place. Finish the trace.'
  text: |-
    Place 0: 20 needs 30, which is not in the directory. Write 20: 0.
    Place 1: 5 needs {{45}}, which is not in the directory. Write {{5: 1}}.
    Place 2: 30 needs {{20}}, which is in the directory at place 0.
    The two places are {{0 and 2}}.
  decoys:
  - '1: 5'
  - 20 and 30
  replies:
  - piece: '1: 5'
    gap: 2
    note: 'That is place: price. The directory is searched by price, so the price comes first.'
  - piece: 20 and 30
    gap: 4
    note: Those are the prices. Where do they stand?
  reference_answer: The directory gives the earlier place, and the walk itself knows the current one. The last price
    is never read.
  difficulty: 2
- key: value-to-position-map-do-3-rebuild
  concept: value-to-position-map
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the places of two prices that add up to the voucher, the earlier place first. Return an empty list if there are none.

    Example: `places([20, 5, 30, 45], 50)` returns `[0, 2]`.

    Put the lines in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def places(prices, voucher):
        place_of = {}
  - |2-
        for i, price in enumerate(prices):
            missing = voucher - price
  - '        if missing in place_of:'
  - '            return [place_of[missing], i]'
  - '        place_of[price] = i'
  - '    return []'
  decoys:
  - '            return [missing, i]'
  - '        place_of[i] = price'
  replies:
  - piece: '            return [missing, i]'
    note: The first number is a price and not a place. `places([20, 30], 50)` returns `[20, 1]`.
  - piece: '        place_of[i] = price'
    note: Key and value are the wrong way round, so the search for a price meets only place numbers. `places([20,
      30], 50)` returns `[]`.
  - piece: '        place_of[price] = i'
    before: '        if missing in place_of:'
    note: 'The price is stored before the check and finds its own place. `places([25], 50)` returns `[0, 0]`: one
      item used twice.'
  reference_answer: The key is the price, because prices are what you search for. The value is the place, because
    that is what you return.
  difficulty: 3
- key: value-to-position-map-do-4-reason
  concept: value-to-position-map
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The prices are 10, 10, 40 and the voucher is 50. A dictionary from price to place first gets 10: 0, and
    then 10: 1 replaces it. You want any one pair of places that fits. Is that a problem?'
  options:
  - text: 'Yes: without place 0, the price 40 finds no partner'
    note: 40 looks for the price 10, and the dictionary still has that key.
  - text: 'No: the dictionary keeps both places for the key 10'
    note: A key has one value. The second store replaced the first.
  - text: 'No: both places hold a 10, and either of them fits'
    correct: true
  reference_answer: The function returns places 1 and 2. If you needed the first place, or all pairs, you would have
    to store something else.
  difficulty: 3
- key: group-by-key-do-1-recognise
  concept: group-by-key
  kind: check
  dimension: comprehension
  format: choice
  prompt: Boxes belong together if they hold the same parts, each equally often. You label each box with all of its
    parts in alphabetical order, and each label gets one page in a list. Box A holds nut, bolt and nut. Box B holds
    bolt and nut. Do they land on the same page?
  options:
  - text: No, their labels are different
    correct: true
  - text: Yes, since both hold only nuts and bolts
    note: Box A has two nuts and box B has one. The label names every part, so it shows this.
  - text: Yes, since the order of the parts does not matter
    note: The order does not matter, and sorting takes it away. But one nut more is still there after sorting.
  reference_answer: The labels are "bolt, nut, nut" and "bolt, nut". A good label is equal for boxes that belong together,
    and different for all others.
  difficulty: 1
- key: group-by-key-do-2-reason
  concept: group-by-key
  kind: check
  dimension: application
  format: blanks
  prompt: Box E holds cap and nut. Box F holds nut and cap. Box G holds nut. The key of a box is its parts in alphabetical
    order. Finish the trace.
  text: |-
    Box E has the key "cap, nut". It is new, so E starts a group.
    Box F has the key "{{cap, nut}}". This key is {{already there}}, so F joins a group.
    Box G has the key "{{nut}}". It is new, so G starts a group.
    In the end there are {{2}} groups.
  decoys:
  - nut, cap
  - new
  - '3'
  replies:
  - piece: nut, cap
    gap: 1
    note: That is the order in the box. In the alphabet, cap comes before nut.
  - piece: new
    gap: 2
    note: E has made this key already.
  - piece: '3'
    gap: 4
    note: E and F share a key, so they share a group.
  reference_answer: Sorting gives E and F the same key. G has a key of its own, so there are two groups.
  difficulty: 2
- key: group-by-key-do-3-rebuild
  concept: group-by-key
  kind: check
  dimension: application
  format: order
  prompt: |-
    Each box has a name and a list of parts, in any order. Put the names of boxes with the same parts into one list.

    Example: `same_parts({"A": ["nut", "bolt"], "B": ["cap"], "C": ["bolt", "nut"]})` returns `[["A", "C"], ["B"]]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def same_parts(boxes):
        groups = {}
  - '    for name, parts in boxes.items():'
  - '        key = tuple(sorted(parts))'
  - |2-
            if key not in groups:
                groups[key] = []
  - '        groups[key].append(name)'
  - '    return list(groups.values())'
  decoys:
  - '        key = tuple(parts)'
  - '        groups[key] = [name]'
  replies:
  - piece: '        key = tuple(parts)'
    note: 'The order of the parts still counts here. `same_parts({"A": ["nut", "bolt"], "B": ["bolt", "nut"]})` returns
      `[["A"], ["B"]]`: two groups for the same parts.'
  - piece: '        groups[key] = [name]'
    note: 'This replaces the list, so earlier boxes are lost. `same_parts({"A": ["cap"], "B": ["cap"]})` returns `[["B"]]`.'
  - piece: '        groups[key].append(name)'
    before: |2-
              if key not in groups:
                  groups[key] = []
    note: 'The first box finds no list for its key. `same_parts({"A": ["cap"]})` stops with a `KeyError`.'
  reference_answer: First the key, then an empty list if the key is new, then the name goes into the list. Each box
    is handled once.
  difficulty: 3
- key: group-by-key-do-4-recognise
  concept: group-by-key
  kind: check
  dimension: comprehension
  format: choice
  prompt: You group boxes in a dictionary by their sorted parts. Now you want boxes that differ in at most one part,
    such as "cap, nut" and "bolt, cap". Does this key bring them together?
  options:
  - text: Yes, they share a group because both hold a cap
    note: The whole key has to be equal. One common part is not enough.
  - text: No, their keys are different, so they never meet
    correct: true
  - text: Yes, similar keys lie side by side in a dictionary
    note: A dictionary does not place similar keys together. It only finds a key that is equal.
  reference_answer: 'A key finds exact matches only. For those it is cheap: you make one key for each box and never
    compare two boxes.'
  difficulty: 2
- key: complement-lookup-recall-1-recognise
  concept: complement-lookup
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which task can you solve by looking up a missing partner?
  options:
  - text: Find the two largest numbers in a long list
    note: A number does not tell you what the other one must be. Keep the two largest so far instead.
  - text: Find two numbers that add up to exactly 90
    correct: true
  - text: Find two numbers with a sum above 90
    note: Many partners would fit, so there is no single value to look up.
  reference_answer: The clue is an exact condition on two items. Then one item fixes the value of the other.
  difficulty: 1
- key: complement-lookup-recall-2-reason
  concept: complement-lookup
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for two numbers with an exact sum in one walk. For each number you look for its partner among the
    earlier numbers only. Why is no pair missed?
  options:
  - text: The later number finds the earlier one
    correct: true
  - text: The partner always stands before the number
    note: For the earlier number of a pair, it stands after. So why is that no problem?
  - text: The walk starts again whenever nothing is found
    note: There is one walk only. Each number is read once.
  reference_answer: 'Each pair is checked once: at the moment its later member is read.'
  difficulty: 2
- key: complement-lookup-solve-1-recognise
  concept: complement-lookup
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Problem A: find two songs that fill exactly 10 minutes. Problem B: find two floors whose numbers differ
    by exactly 5. What do the two problems share?'
  options:
  - text: Both need the items sorted by size first
    note: Sorting is one possible way, but neither problem needs it. Compare what you know once you hold one item.
  - text: Both ask for the pair with the best total
    note: There is no best here. A pair fits or it does not, and B has no total at all.
  - text: One item fixes the value of its partner
    correct: true
  reference_answer: A song of 4 minutes needs one of 6. Floor 7 needs floor 2 or floor 12. In both you can look the
    partner up.
  difficulty: 2
- key: complement-lookup-solve-2-transfer
  concept: complement-lookup
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Return `True` if two of the floors lie exactly `gap` apart. `gap` is at least 1.

    Example: `exactly_apart([9, 2, 5], 4)` returns `True`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - gap + floor in seen
    - (floor + gap) in seen
    - (gap + floor) in seen
  - - seen |= {floor}
    - seen.update({floor})
    - seen.update([floor])
    - seen = seen | {floor}
  - []
  text: |-
    def exactly_apart(floors, gap):
        seen = set()
        for floor in floors:
            if floor - gap in seen or {{floor + gap in seen}}:
                return True
            {{seen.add(floor)}}
        return {{False}}
  decoys:
  - gap - floor in seen
  - seen.add(gap)
  - 'True'
  replies:
  - piece: gap - floor in seen
    gap: 1
    note: This is the partner for a sum. Here the difference counts. `exactly_apart([9, 5], 4)` returns `False`.
  - piece: seen.add(gap)
    gap: 2
    note: The set should remember the floors. `exactly_apart([5, 9], 4)` returns `False`.
  - piece: 'True'
    gap: 3
    note: The loop ended without a pair. `exactly_apart([5], 4)` returns `True`, although there is only one floor.
  reference_answer: The partner can lie below or above, so there are two values to look up. With a sum there is only
    one.
  difficulty: 3
- key: complement-lookup-solve-3-rebuild
  concept: complement-lookup
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return two weights that make up the load, the earlier one first, or `None`. `pair_for([6,
    1, 4], 12)` should return `None`, but returns `(6, 6)`. Find the line to fix.
  code: true
  lines:
  - 'def pair_for(weights, load):'
  - '    seen = set()'
  - '    for weight in weights:'
  - '        missing = load - weight'
  - '        if missing in weights:'
  - '            return (missing, weight)'
  - '        seen.add(weight)'
  - '    return None'
  wrong: 4
  fix: '        if missing in seen:'
  decoys:
  - '        if weight in seen:'
  - '        if missing not in seen:'
  replies:
  - piece: '        if weight in seen:'
    note: This asks whether the same weight came before. `pair_for([5, 9], 14)` returns `None`.
  - piece: '        if missing not in seen:'
    note: Now a partner is reported when it is not there. `pair_for([5, 9], 14)` returns `(9, 5)` at the first weight.
  reference_answer: '`weights` holds the current weight too, so 6 was its own partner. `seen` holds only the weights
    before it.'
  difficulty: 3
- key: complement-lookup-solve-4-reason
  concept: complement-lookup
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You look for two of 1,000 prices that add up to a target. No pair fits. If you compared every pair once,
    how many pairs would that be?
  answer: 499500
  tolerance: 0
  unit: pairs
  reference_answer: 1,000 × 999 / 2 = 499,500. If you look up the missing partner in a set, 1,000 lookups are enough.
  difficulty: 3
- key: value-to-position-map-recall-1-rebuild
  concept: value-to-position-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want to look up a price and get the place where it stands. How do you store it in the dictionary `d`?
  options:
  - text: '`d[price] = place`'
    correct: true
  - text: '`d[place] = price`'
    note: Then you can look up a place and get a price. That is what the list itself does already.
  - text: '`d.add(price)`'
    note: A dictionary has no `add`. That belongs to a set, and a set would not know the place.
  reference_answer: What you know is the key. What you want to know is the value.
  difficulty: 1
- key: value-to-position-map-recall-2-recognise
  concept: value-to-position-map
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for a value among the items seen so far. When is a set not enough, so that you need a dictionary?
  options:
  - text: When there are more than a few thousand items
    note: A lookup in a set stays quick with many items, just as in a dictionary.
  - text: When the same value can come more than once
    note: A set can tell you about a repeat. It only cannot say where the first one was.
  - text: When you must also say where the value was
    correct: true
  reference_answer: A set answers "is it there?". A dictionary also answers "where?", "how many?" or "which ones?".
  difficulty: 1
- key: value-to-position-map-solve-1-transfer
  concept: value-to-position-map
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A badge must not be scanned again too soon. Return `True` if any badge comes back at most `gap` places later.

    Example: `too_soon(["A", "B", "A"], 2)` returns `True`, and `too_soon(["A", "B", "A"], 1)` returns `False`. The A comes back 2 places later.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - abs(i - last[badge])
    - abs(last[badge] - i)
    - -last[badge] + i
    - i - last.get(badge)
  - - badges[i]
  - []
  - []
  text: |-
    def too_soon(badges, gap):
        last = {}
        for i, badge in enumerate(badges):
            if badge in last and {{i - last[badge]}} <= gap:
                return True
            last[{{badge}}] = {{i}}
        return {{False}}
  decoys:
  - last[badge] - i
  - 'True'
  replies:
  - piece: last[badge] - i
    gap: 1
    note: The earlier place is the smaller number, so this is negative and always below the gap. `too_soon(["A", "B",
      "A"], 1)` returns `True`.
  - piece: i
    gap: 2
    note: The badge is what you search for, so it must be the key. With the place as the key, `too_soon(["A", "A"],
      1)` returns `False`.
  - piece: 'True'
    gap: 4
    note: The loop found no badge that came back too soon. `too_soon(["A", "B"], 1)` returns `True`.
  reference_answer: 'Each scan replaces the older place of its badge. That is safe: the latest place is always the
    nearest one.'
  difficulty: 4
- key: value-to-position-map-solve-2-rebuild
  concept: value-to-position-map
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the largest distance between two equal stamps in a row of stamps, or 0 if none
    are equal. `widest(["A", "B", "A", "C"])` should return `2`, but returns `3`. Find the line to fix.
  code: true
  lines:
  - 'def widest(stamps):'
  - '    first = {}'
  - '    best = 0'
  - '    for i, stamp in enumerate(stamps):'
  - '        if stamp not in first:'
  - '            first[stamp] = i'
  - '        best = max(best, i)'
  - '    return best'
  wrong: 6
  fix: '        best = max(best, i - first[stamp])'
  decoys:
  - '        best = max(best, first[stamp])'
  - '        best = i - first[stamp]'
  replies:
  - piece: '        best = max(best, first[stamp])'
    note: This is the place of the first stamp, not a distance. `widest(["A", "A"])` returns `0`.
  - piece: '        best = i - first[stamp]'
    note: Each step throws the best distance away. `widest(["A", "A", "B"])` returns `0`, because B stands alone.
  reference_answer: The distance runs from the first place of this stamp to the current one. For the largest distance
    you keep the first place and never replace it.
  difficulty: 4
- key: value-to-position-map-solve-3-reason
  concept: value-to-position-map
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You must return the places of two prices that add up to a target, as they stand in the original list. A
    colleague sorts the list first and then works with the places in the sorted list. What is wrong?
  options:
  - text: Sorting can remove one of two equal prices
    note: A sort keeps every item. It changes only their order.
  - text: Sorting moves the prices to new places
    correct: true
  - text: Sorting makes it impossible to find the pair
    note: The pair can still be found. But look at what the function has to return.
  reference_answer: They could sort pairs of price and place, or use a dictionary from price to place and leave the
    list alone.
  difficulty: 3
- key: group-by-key-recall-1-recognise
  concept: group-by-key
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You group items in a dictionary. What must be true of the key?
  options:
  - text: It is different for every single item in the list
    note: Then every item is alone in its group.
  - text: It is the place of the item in the original list
    note: No two items share a place, so no two would share a group.
  - text: It is the same inside a group, and only there
    correct: true
  reference_answer: Ask what the members of one group have in common. That is the key.
  difficulty: 1
- key: group-by-key-recall-2-reason
  concept: group-by-key
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You group 10,000 boxes of 5 parts each in a dictionary, by their sorted parts. What work does the grouping
    never do?
  options:
  - text: Compare boxes with each other
    correct: true
  - text: Sort the parts inside each box
    note: 'This happens once for each box: 10,000 small sorts.'
  - text: Look up a key for each box
    note: Each box needs one lookup to find its group.
  reference_answer: All pairs would be about 50 million comparisons. The key makes them unnecessary.
  difficulty: 2
- key: group-by-key-solve-1-rebuild
  concept: group-by-key
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    Put runners who needed the same number of full minutes into one list. The times are in seconds.

    Example: `by_minute([("Ana", 210), ("Ben", 195), ("Cy", 250)])` returns `{3: ["Ana", "Ben"], 4: ["Cy"]}`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - int(seconds / 60)
    - int(seconds // 60)
  - - list()
  - []
  text: |-
    def by_minute(runners):
        groups = {}
        for name, seconds in runners:
            key = {{seconds // 60}}
            if key not in groups:
                groups[key] = {{[]}}
            groups[key].append({{name}})
        return groups
  decoys:
  - seconds % 60
  - seconds / 60
  - '{}'
  replies:
  - piece: seconds % 60
    gap: 1
    note: '`%` gives the seconds left over, not the minutes. `by_minute([("Ana", 210), ("Ben", 195)])` returns `{30:
      ["Ana"], 15: ["Ben"]}`.'
  - piece: seconds / 60
    gap: 1
    note: '`/` keeps the fraction, so each runner gets a key of their own. `by_minute([("Ana", 210), ("Ben", 195)])`
      returns `{3.5: ["Ana"], 3.25: ["Ben"]}`.'
  - piece: '{}'
    gap: 2
    note: '`{}` is a dictionary and has no `append`. `by_minute([("Ana", 210)])` stops with an `AttributeError`.'
  reference_answer: 210 and 195 seconds are both 3 full minutes. `//` divides and drops the rest, so both runners
    get the key 3.
  difficulty: 2
- key: group-by-key-solve-2-rebuild
  concept: group-by-key
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should list the players of each team. `by_team([("Ana", "red"), ("Ben", "red")])` should
    return `{"red": ["Ana", "Ben"]}`, but returns `{"red": ["Ben"]}`. Find the line to fix.'
  code: true
  lines:
  - 'def by_team(players):'
  - '    groups = {}'
  - '    for name, team in players:'
  - '        if name not in groups:'
  - '            groups[team] = []'
  - '        groups[team].append(name)'
  - '    return groups'
  wrong: 3
  fix: '        if team not in groups:'
  decoys:
  - '        if team in groups:'
  - '        if not groups:'
  replies:
  - piece: '        if team in groups:'
    note: The list is missing exactly when the team is new. `by_team([("Ana", "red")])` stops with a `KeyError`.
  - piece: '        if not groups:'
    note: Only the very first team gets a list. `by_team([("Ana", "red"), ("Ben", "blue")])` stops with a `KeyError`
      at the second team.
  reference_answer: The key is the team. A name is never a key here, so the old test was always true and emptied the
    list each time.
  difficulty: 3
- key: group-by-key-solve-3-transfer
  concept: group-by-key
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A tune is a list of notes, written as numbers. Two tunes have the same shape if one is the other moved up or down. The key says how far each note lies above the first note of its tune.

    Example: `shapes({"A": [1, 3], "B": [4, 6], "C": [5, 6]})` returns `{(0, 2): ["A", "B"], (0, 1): ["C"]}`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - -notes[0] + note
  - - not key in groups
    - not (key in groups)
    - key not in groups.keys()
  - []
  - []
  text: |-
    def shapes(tunes):
        groups = {}
        for name, notes in tunes.items():
            key = tuple({{note - notes[0]}} for note in notes)
            if {{key not in groups}}:
                groups[key] = []
            groups[{{key}}].append({{name}})
        return groups
  decoys:
  - notes[0] - note
  - note
  - key in groups
  replies:
  - piece: notes[0] - note
    gap: 1
    note: 'This is the other way round: the key should say how far a note lies above the first one. `shapes({"A":
      [1, 3]})` returns `{(0, -2): ["A"]}`.'
  - piece: note
    gap: 1
    note: 'The height is still in the key, so A and B do not meet. `shapes({"A": [1, 3], "B": [4, 6]})` returns `{(1,
      3): ["A"], (4, 6): ["B"]}`.'
  - piece: key in groups
    gap: 2
    note: 'A new key needs an empty list. `shapes({"A": [1, 3]})` stops with a `KeyError`.'
  reference_answer: Taking away the first note removes the height and leaves the shape. Tunes with the same shape
    then have the same key.
  difficulty: 4
- key: group-by-key-solve-4-recognise
  concept: group-by-key
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Each photo has a time like "2026-03-05 18:20". You want one group for each day. What do you use as the key?
  options:
  - text: The whole text, "2026-03-05 18:20"
    note: Two photos of the same day would share a group only if they were taken in the same minute.
  - text: The first 10 characters, "2026-03-05"
    correct: true
  - text: The hour, which is "18" in this example
    note: Then all evening photos of the whole year end up in one group.
  reference_answer: Keep in the key what the group has in common, and leave out what may differ inside a group.
  difficulty: 2
- key: complement-lookup-connect-1-reason
  concept: complement-lookup
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Program A finds out whether an item comes twice in a list. Program B finds out whether two items have the
    sum 50. Both walk once through the list and keep a set of the items so far. What is different?
  options:
  - text: Which values they store in the set
    note: Both store each item as it is.
  - text: Which value they look up
    correct: true
  - text: Whether they check or store first
    note: Both check first. Otherwise an item would find itself, in A always and in B if it is 25.
  reference_answer: 'A looks for x itself, and B looks for 50 - x. A repeat is the simplest partner: the same value
    again.'
  difficulty: 3
- key: group-by-key-connect-1-transfer
  concept: group-by-key
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A long list of words is in no special order. You want the first word that is made of the same letters as
    an earlier word, like "salt" after "last". What do you keep while you walk?
  options:
  - text: A set of the sorted letters of each word
    correct: true
  - text: A set of the words, exactly as they are written
    note: '"salt" and "last" are different words, so the set would not find a match.'
  - text: A sorted copy of the whole word list
    note: In the alphabet, "last" and "salt" are far apart. You would also lose track of which word came first.
  reference_answer: It joins two ideas. The sorted letters are a key that is equal for matching words, and the set
    remembers the keys you have seen.
  difficulty: 3
- key: complement-lookup-distinguish-1
  concept: complement-lookup
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You walk once through a list of different positive whole numbers. You hold one number and look for an earlier partner.
    For which rules does the number in your hand fix the exact value of the partner, so that one lookup in a set is enough?
  groups:
    One lookup:
    - The two add up to 100
    - The two multiply to 360
    - The two average exactly 50
    Many values fit:
    - The two add up to more than 100
    - The two differ by at most 3
  replies:
  - piece: The two add up to 100
    note: Holding 35, the partner is 65.
  - piece: The two multiply to 360
    note: Holding 8, the partner is 45.
  - piece: The two average exactly 50
    note: Holding 35, the partner is 65.
  - piece: The two add up to more than 100
    note: Holding 35, every number above 65 would do.
  - piece: The two differ by at most 3
    note: Holding 35, any of several numbers near it would do.
  reference_answer: A lookup answers about one exact value. An equation gives that value. A range leaves many, and you cannot
    look them all up as one.
  difficulty: 3
- key: value-to-position-map-distinguish-1
  concept: value-to-position-map
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'Codes are read at places 0 to 5: Q, R, Q, S, T, Q. One dictionary stores the place of every code each time. A second
    one stores a place only when the code is new. Later, at place 8, Q is read again.'
  text: 'The first dictionary holds {{5}} for Q, the second holds {{0}}.

    The distance back from place 8 is {{3}} in the first and {{8}} in the second.'
  decoys:
  - '2'
  replies:
  - piece: '2'
    gap: 1
    note: Place 2 was replaced when Q came again at place 5.
  - piece: '2'
    gap: 2
    note: The second dictionary keeps the first place. Place 2 is the second Q.
  reference_answer: Storing every time keeps the latest place and so the shortest distance back. Storing only new codes keeps
    the first place and the longest distance.
  difficulty: 3
- key: group-by-key-distinguish-1
  concept: group-by-key
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two ways to make the key of a word: its letters in order, `tuple(sorted(word))`, or its set of letters, `frozenset(word)`.
    Words with equal keys share a group. Where does each pair of words end up?'
  groups:
    Same under both keys:
    - tea and eat
    - pots and stop
    Same only under the set key:
    - aab and abb
    - noon and on
    Different under both:
    - ab and abc
    - pit and pat
  replies:
  - piece: tea and eat
    note: Both have the sorted letters a, e, t and the set a, e, t.
  - piece: pots and stop
    note: The same four letters, each once.
  - piece: aab and abb
    note: The sets are both a, b. Sorted, they are a a b and a b b.
  - piece: noon and on
    note: The sets are both n, o. The counts differ.
  - piece: ab and abc
    note: Only abc holds a c.
  - piece: pit and pat
    note: One holds an i, the other an a.
  reference_answer: A set of letters forgets how often each one comes. The sorted letters keep that, so they group only words
    made of exactly the same tiles.
  difficulty: 3
---

## The missing price {#complement-lookup}
<!-- locator: Idea 1 -->
<!-- concept: complement-lookup -->
<!-- level: beginner -->

You have a voucher for 50 dollars. You want to use it up with exactly two items. You pick up a lamp for 35.

You need not try every other item beside the lamp. You know what is missing: 50 - 35 = 15. So you ask one question: "Did I see something for 15?"

To answer it, you keep a **directory** of all the prices you have seen. You look for the missing price in it. If it is not there, you write down 35 and walk on.

What the parts stand for:

- the walk through the shop is one loop over the prices
- the directory is a set
- the missing price is `voucher - price`

The clue: two items must fit together *exactly*, so the first one tells you what the second one must be.

<!-- level: intermediate -->

With the voucher, each price names its partner. Two problems with the same clue:

- Do two prices add up to exactly 50? The partner of 35 is 15.
- Do two floors lie exactly 4 apart? The partners of floor 7 are 3 and 11.

In both, one item fixes the **exact value** of the other. So a search becomes a lookup. Walk once and keep the values seen so far. For 10, 35, 20, 15:

- 10 needs 40. Not seen. Store 10.
- 35 needs 15. Not seen. Store 35.
- 20 needs 30. Not seen. Store 20.
- 15 needs 35. Seen, so the answer is yes.

At 35, the partner 15 had not come yet. That is no problem: when 15 comes, 35 is stored.

As with repeats, check first and store second. If 25 were stored first, it would find itself and "make" 50 alone.

<!-- level: advanced -->

Why does one walk find a pair if there is one? Take any two places i and j, with i before j, whose prices add up to the target. At place j, the price from place i is stored, and it is exactly the missing amount. So the check at j says yes. No pair needs to be looked at from both sides.

The cost is O(n) time on average and O(n) memory. All pairs would be n(n - 1)/2: for 1,000 prices, 499,500.

What the pattern needs:

- **An exact partner.** For "at most 50" there are many possible partners, and a lookup of one value misses them. For 35, a lookup of 15 finds nothing in {10}, although 45 would be fine. Sorting helps there.
- **Exact arithmetic.** In Python, `0.3 - 0.1` is not equal to `0.2`. Store prices in cents, as whole numbers.
- It does *not* need sorted input, and negative numbers do no harm.


## Not only whether, but where {#value-to-position-map}
<!-- locator: Idea 2 -->
<!-- concept: value-to-position-map -->
<!-- level: beginner -->

You found out that an item for 15 dollars exists. Your friend asks: "Which shelf was it on?"

If your directory holds only prices, you have to walk through the shop again. So write the shelf beside each price:

- 10: shelf 0
- 35: shelf 1
- 20: shelf 2

Now one look gives both answers. Yes, there was a 35, and it is on shelf 1.

Notice the direction. You look up by *price* and get a *shelf*. A telephone directory works the same way: you know the name and want the number. The thing you know comes first.

In code, this directory is a **dictionary**. What you know is the **key**, and what you want is the **value**.

<!-- level: intermediate -->

The directory now says where each price was seen. A set becomes a dictionary from value to place:

```python
def places(prices, voucher):
    place_of = {}
    for i, price in enumerate(prices):
        missing = voucher - price
        if missing in place_of:
            return [place_of[missing], i]
        place_of[price] = i
    return []
```

For the prices 20, 5, 30, 45 and a voucher of 50:

- i = 0: 20 needs 30. Not there. Now `{20: 0}`.
- i = 1: 5 needs 45. Not there. Now `{20: 0, 5: 1}`.
- i = 2: 30 needs 20. It is there, at place 0. Return `[0, 2]`.

The steps are the ones you know. Only the store line is new: `place_of[price] = i`. The key is what you will search for later. The value is what you want back.

A typical slip is `place_of[i] = price`. Then `missing in place_of` compares a price with place numbers.

<!-- level: advanced -->

A dictionary has one value for each key. If a price comes twice, the later place replaces the earlier one. Does that lose an answer? Not if *any* pair will do, because both places hold the same price. Two equal prices can also be partners: with 25, 25 and a voucher of 50, the second 25 finds the first before it is stored itself.

But decide on purpose which place you keep:

- **The latest**, if you want the shortest distance back. "Did this badge come back within 3 scans?" needs the last scan only, because every older one is further away.
- **The first**, if you want the longest distance. Then store only if the key is new.
- **All of them**, if you must report every pair. Then the value is a list, and there can be up to n(n - 1)/2 pairs to report.

Could you sort first to save memory? Sorting moves the items, so their places are gone. You would have to sort pairs of price and place.


## One page for each label {#group-by-key}
<!-- locator: Idea 3 -->
<!-- concept: group-by-key -->
<!-- level: beginner -->

You sort boxes of parts. One box holds a nut and a bolt. Another holds a bolt and a nut. They belong together, but how do you see it without comparing every box with every other?

Give each box a **label**: its parts in alphabetical order. Both labels now say "bolt, nut".

Your directory gets one page for each label. On the page you list the boxes. A new box comes: make its label, open the page, add the box. If there is no such page yet, start an empty one.

You never compare two boxes. Boxes that belong together meet on the same page.

In code, the directory is a dictionary. The label is the key, and the value is a list.

<!-- level: intermediate -->

In this directory, each page is a list of items. The skill is to choose the **key**: a label that is equal exactly when two items belong together.

```python
key = tuple(sorted(parts))
if key not in groups:
    groups[key] = []
groups[key].append(name)
```

- Box A holds nut, bolt. Its key is `("bolt", "nut")`. The key is new, so start an empty list and add A.
- Box B holds cap. Its key is `("cap",)`. Start a list and add B.
- Box C holds bolt, nut. Its key is `("bolt", "nut")` again. Add C beside A.

The key is a tuple, because a list cannot be a dictionary key.

Two questions test a key. Do two items that belong together always get the same key? Do two items that do *not* belong together always get different ones? "Number of parts" fails the second test.

<!-- level: advanced -->

With n boxes of k parts each, making the keys by sorting takes O(n k log k) time. Finding the page takes time too, because a tuple of k parts must be read to compute its hash: O(k). So the sort is the larger part. The groups hold every box once, and the keys take up to O(n k) memory.

If there are only a few kinds of part, a tuple of counts is also a key, and it needs no sorting. For words from the 26 letters a to z, that is a tuple of 26 numbers.

Why must a key not be a list? A dictionary finds a key by its hash. If the key could change afterwards, it would sit in the wrong place. So Python refuses lists, sets and dictionaries as keys, with a `TypeError`.

**Where the picture breaks down:** in a printed directory, similar names stand near each other, so you can browse. A dictionary has no such neighbours. It finds only a key that is equal. "Boxes that differ in at most one part" needs another method.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dictionaries](https://docs.python.org/3/tutorial/datastructures.html#dictionaries), in the Python tutorial.
- [Hash tables](https://opendatastructures.org/ods-python/5_Hash_Tables.html), in Open Data Structures.
- [Why floating-point numbers surprise](https://docs.python.org/3/tutorial/floatingpoint.html), in the Python tutorial.
- On LeetCode: Two Sum, and Group Anagrams for the last idea.
