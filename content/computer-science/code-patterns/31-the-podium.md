---
slug: the-podium
title: The podium
objectives:
- Keep only the best k items while many go by
- Choose what a heap entry must hold
- Say when a small heap beats a full sort
concepts:
- bounded-heap
- heap-entries
- heap-or-sort
exercises:
- key: bounded-heap-do-1-reason
  concept: bounded-heap
  kind: check
  dimension: comprehension
  format: choice
  prompt: A podium for the three longest jumps holds 9, 8 and 5. Somebody jumps 7. What happens?
  options:
  - text: The 9 steps down, because it is on top
    note: The podium keeps the longest jumps. Who is the weakest on it?
  - text: The 5 steps down, and the 7 steps up
    correct: true
  - text: Nothing, because 7 is less than 9
    note: The newcomer need not beat the winner. Whom must it beat?
  reference_answer: The newcomer only has to beat the weakest of the three. 7 is more than 5.
  difficulty: 1
- key: bounded-heap-do-2-reason
  concept: bounded-heap
  kind: check
  dimension: application
  format: blanks
  prompt: A min-heap keeps the 2 largest of the values 4, 7, 5, 9, 3. After each push, one value leaves if there
    are three. Finish the trace.
  text: |-
    4 and 7 are pushed. Nobody leaves
    5 is pushed, and {{4}} leaves
    9 is pushed, and {{5}} leaves
    3 is pushed, and {{3}} leaves
    The heap holds 7 and {{9}}
  decoys:
  - '7'
  - '8'
  replies:
  - piece: '9'
    gap: 2
    note: A min-heap gives away the smallest value. Which one is that among 5, 7 and 9?
  - piece: '7'
    gap: 3
    note: The new value may be the smallest itself. Compare 3, 7 and 9.
  reference_answer: The smallest of the three leaves each time. The 3 is too weak and goes at once.
  difficulty: 1
- key: bounded-heap-do-3-rebuild
  concept: bounded-heap
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the k-th largest of the numbers in `scores`. Here `places` is k, and there are at least that many scores.

    Example: `kth_best([5, 8, 3, 9, 6], 3)` returns `6`.
  code: true
  text: |-
    import heapq

    def kth_best(scores, places):
        podium = []
        for score in scores:
            heapq.heappush(podium, score)
            if {{len(podium) > places}}:
                {{heapq.heappop(podium)}}
        return {{podium[0]}}
  decoys:
  - len(podium) >= places
  - podium.pop()
  - podium[-1]
  replies:
  - piece: len(podium) >= places
    gap: 1
    note: This removes a score as soon as the podium is full, so one place stays empty. `kth_best([2, 1], 1)` stops
      with an `IndexError`.
  - piece: podium[-1]
    gap: 3
    note: The last entry of the list is not the smallest. Only the first place is promised. `kth_best([5, 8, 3,
      9, 6], 3)` returns `9`.
  - piece: podium.pop()
    gap: 2
    note: This takes away the last entry of the list. It need not be the smallest. `kth_best([2, 1], 1)` returns
      `1`.
  reference_answer: After the loop, exactly the best `places` scores are in the heap. The weakest of them is the
    one asked for, and it is on top.
  difficulty: 2
- key: bounded-heap-do-4-reason
  concept: bounded-heap
  kind: check
  dimension: comprehension
  format: choice
  prompt: You want the 100 **largest** of many values. Why does the heap have the **smallest** of its values on
    top?
  options:
  - text: The value on top is the next one that may have to leave
    correct: true
  - text: The result must be given from small to large
    note: The order of the result is a separate matter. Which value do you compare with each newcomer?
  - text: A heap with the largest on top would need more memory
    note: Both kinds of heap hold the same number of values. Think about which value you need to find quickly.
  reference_answer: Each newcomer is compared with the weakest of the best 100. So that one must be easy to find.
  difficulty: 2
- key: heap-entries-do-1-reason
  concept: heap-entries
  kind: check
  dimension: comprehension
  format: choice
  prompt: A min-heap holds the entries (3, "Ben"), (1, "Cy") and (3, "Ana"). You pop two entries. Which ones come
    out, in this order?
  options:
  - text: Cy, then Ana
    correct: true
  - text: Cy, then Ben
    note: Both have a 3. What does Python compare next?
  - text: Ana, then Ben
    note: The names count only if the numbers are equal. Which number is the smallest?
  reference_answer: 1 is the smallest number. Ana and Ben both have a 3, so the names decide, and "Ana" comes first.
  difficulty: 1
- key: heap-entries-do-2-reason
  concept: heap-entries
  kind: check
  dimension: application
  format: blanks
  prompt: 'You want the 2 nearest cafés: Luna is 4 minutes away, Nord 9 and Oslo 2. A min-heap stores each distance
    with a minus. Finish the trace.'
  text: |-
    Luna is stored as {{-4}}
    Nord is stored as -9 and Oslo as -2
    Now there are three. On top is {{-9}}
    So {{Nord}} leaves
    Left are Luna and {{Oslo}}
  decoys:
  - '4'
  - '-2'
  replies:
  - piece: '4'
    gap: 1
    note: Without the minus, the nearest café would be on top and would leave.
  - piece: '-2'
    gap: 2
    note: Which is smaller, -9 or -2? Think of a thermometer.
  - piece: Oslo
    gap: 3
    note: Oslo is the nearest. Which café belongs to the number on top?
  reference_answer: -9 is the smallest number, so the farthest café is on top and leaves.
  difficulty: 2
- key: heap-entries-do-3-rebuild
  concept: heap-entries
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return the `how_many` words that occur most often, in alphabetical order. If two words occur equally often, the one later in the alphabet is kept.

    Example: `most_common_words(["tea", "milk", "tea", "jam", "jam", "tea"], 2)` returns `["jam", "tea"]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    import heapq
    from collections import Counter

    def most_common_words(words, how_many):
  - '    heap = []'
  - '    for word, count in Counter(words).items():'
  - '        heapq.heappush(heap, (count, word))'
  - |2-
            if len(heap) > how_many:
                heapq.heappop(heap)
  - '    return sorted(word for count, word in heap)'
  decoys:
  - '        heapq.heappush(heap, (word, count))'
  - '        heapq.heappush(heap, (-count, word))'
  replies:
  - piece: '        heapq.heappush(heap, (word, count))'
    note: Now the alphabet decides who stays, and the counts come out in the end. `most_common_words(["b", "b",
      "a"], 1)` returns `[2]`.
  - piece: '        heapq.heappush(heap, (-count, word))'
    note: The minus puts the most frequent word on top, so it leaves first. `most_common_words(["a", "a", "b"],
      1)` returns `["b"]`.
  reference_answer: The count stands in front, because it decides who stays. Without a minus, the rarest word is
    on top and leaves.
  difficulty: 3
- key: heap-entries-do-4-reason
  concept: heap-entries
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program pushes entries of the form (priority, order), and each order is a dictionary. It has run well
    for weeks. Today it stops with a TypeError inside `heappush`. What is the likely reason?
  options:
  - text: The heap grew too large to compare its entries
    note: A large heap gets a little slower, but its size raises no TypeError.
  - text: A priority was a negative number for the first time
    note: Negative numbers can be compared like all others.
  - text: Two orders had the same priority for the first time
    correct: true
  reference_answer: With equal priorities, Python compares the second parts. Two dictionaries have no order, so
    it gives up. A counter between the two solves this.
  difficulty: 3
- key: heap-or-sort-do-1-reason
  concept: heap-or-sort
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has a million orders and needs the three largest. Somebody sorts all of them. Which work was wasted?
  options:
  - text: Putting the other 999,997 orders in the right order
    correct: true
  - text: Looking at the other 999,997 orders
    note: Each order could be one of the three largest. So each must be looked at once.
  - text: Comparing the three largest with one another
    note: This may be needed to list them in order, and it is hardly any work.
  reference_answer: Every order must be seen once. But nobody asked for the order of those that drop out.
  difficulty: 1
- key: heap-or-sort-do-2-reason
  concept: heap-or-sort
  kind: check
  dimension: application
  format: blanks
  prompt: A program looks for the best 8 of 1,000,000 values. 2 × 2 × 2 is 8, and 2 multiplied by itself 20 times
    is about a million. Fill in the comparison.
  text: |-
    Steps for one value in a heap of 8: about {{3}}
    Steps for one value if all are sorted: about {{20}}
    Values held in the heap at the end: {{8}}
    Values held in memory for the sort: {{1,000,000}}
  decoys:
  - 500,000
  - '1'
  replies:
  - piece: 500,000
    gap: 2
    note: How often can you halve a million before 1 is left? That is the number of steps.
  - piece: '20'
    gap: 3
    note: 20 is a number of steps. How many values does the podium have places for?
  reference_answer: log₂ 8 = 3, and log₂ of a million is about 20. The heap keeps 8 values, and the sort needs all.
  difficulty: 2
- key: heap-or-sort-do-3-rebuild
  concept: heap-or-sort
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the `how_many` smallest numbers in `values`, from small to large. There are at least that many. Do not sort the list, and leave `values` as it was.

    Example: `smallest([6, 2, 9, 4], 2)` returns `[2, 4]`.
  code: true
  text: |-
    import heapq

    def smallest(values, how_many):
        heap = list(values)
        {{heapq.heapify(heap)}}
        return [{{heapq.heappop(heap)}} for _ in range({{how_many}})]
  decoys:
  - heap.reverse()
  - heap.pop()
  - len(heap)
  replies:
  - piece: heap.pop()
    gap: 2
    note: This takes the last entry of the list, and only the first is promised to be the smallest. `smallest([1,
      2, 3], 1)` returns `[3]`.
  - piece: len(heap)
    gap: 3
    note: Then all numbers come out, not only the ones asked for. `smallest([5, 4, 3, 2, 1], 2)` returns `[1, 2,
      3, 4, 5]`.
  - piece: heap.reverse()
    gap: 1
    note: Turning the list around does not make it a heap. `smallest([6, 2, 9, 4], 2)` returns `[4, 2]`.
  reference_answer: '`heapify` brings the smallest to the top in O(n) time. Each pop returns the next one.'
  difficulty: 2
- key: heap-or-sort-do-4-recognise
  concept: heap-or-sort
  kind: check
  dimension: application
  format: sort
  prompt: Which tool fits best?
  groups:
    A heap with k entries:
    - The 10 strongest of a billion readings
    - Keep the 100 best round scores on screen while a game runs
    A full sort:
    - Print all runners in the order of their times
    - Give each of 500 pupils a rank
    One pass, best so far:
    - Find the single highest temperature of the year
  reference_answer: 'A few of many: a heap. All in order: a sort. Only one: a single pass.'
  difficulty: 2
- key: bounded-heap-recall-1-reason
  concept: bounded-heap
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A heap keeps the k largest values while many go by. Which value sits on top?
  options:
  - text: The largest value seen so far
    note: To decide about a newcomer, you never need the largest one.
  - text: The value that was pushed most recently
    note: A heap orders by size, not by time.
  - text: The smallest of the k kept values
    correct: true
  reference_answer: It is the k-th best so far, and the first to leave when a better value comes.
  difficulty: 1
- key: bounded-heap-recall-2-reason
  concept: bounded-heap
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program pushes each of a billion values onto a heap. After a push, it pops if the heap holds more than
    10. What is the largest size that the heap reaches?
  options:
  - text: 11, however many values there are
    correct: true
  - text: 30, because log₂ of a billion is 30
    note: The logarithm tells how many levels a heap has, not how many values it holds.
  - text: A billion, as each value is pushed
    note: What happens after each push when the heap is too full?
  reference_answer: One value is pushed and one is popped. So there are never more than k + 1.
  difficulty: 2
- key: bounded-heap-solve-1-rebuild
  concept: bounded-heap
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the `places` highest scores, the highest first. There are at least that many
    scores. `heapreplace` pops the smallest and pushes the new value. `top_scores([4, 9, 2, 7], 2)` should return `[9, 7]`, but returns `[9, 2]`. Find the line to fix.
  code: true
  lines:
  - |-
    import heapq

    def top_scores(scores, places):
  - |2-
        podium = scores[:places]
        heapq.heapify(podium)
  - '    for score in scores[places:]:'
  - '        if score < podium[0]:'
  - '            heapq.heapreplace(podium, score)'
  - '    return sorted(podium, reverse=True)'
  wrong: 3
  fix: '        if score > podium[0]:'
  decoys:
  - '        if score > podium[-1]:'
  - '        if score != podium[0]:'
  replies:
  - piece: '        if score > podium[-1]:'
    note: The last entry can be larger than the weakest one, so good scores are turned away. `top_scores([3, 5,
      4], 2)` returns `[5, 3]`.
  - piece: '        if score != podium[0]:'
    note: This lets a lower score in too. `top_scores([2, 1], 1)` returns `[1]`.
  reference_answer: The top of the heap is the weakest score on the podium. Only a higher score may take its place.
  difficulty: 3
- key: bounded-heap-solve-2-transfer
  concept: bounded-heap
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Scores arrive one at a time. After each score, from the one that fills the last place on, a screen shows the score that a newcomer must beat: the weakest of the best `places` scores so far. Return the list of numbers that the screen shows.

    Example: `score_to_beat([4, 9, 2, 7], 2)` returns `[4, 4, 7]`.

    Type the missing parts.
  code: true
  text: |-
    import heapq

    def score_to_beat(scores, places):
        podium = []
        shown = []
        for score in scores:
            {{heapq.heappush(podium, score)}}
            if len(podium) > places:
                {{heapq.heappop(podium)}}
            if len(podium) == places:
                shown.append({{podium[0]}})
        return shown
  typed: true
  accept:
  - []
  - - podium.remove(min(podium)) or heapq.heapify(podium)
  - - min(podium)
  decoys:
  - podium.pop()
  - max(podium)
  replies:
  - piece: heapq.heappop(podium)
    gap: 1
    note: This takes a score away and adds none, and the podium is still empty. `score_to_beat([1], 1)` stops with
      an `IndexError`.
  - piece: podium.pop()
    gap: 2
    note: This removes the last entry of the list, which need not be the weakest. `score_to_beat([3, 1, 2], 1)`
      returns `[3, 1, 1]`.
  - piece: max(podium)
    gap: 3
    note: This is the best score of all. A newcomer needs less to get a place. `score_to_beat([4, 9, 2, 7], 2)`
      returns `[9, 9, 9]`.
  reference_answer: The heap is right after every step, not only at the end. So the program can answer at any time.
  difficulty: 4
- key: bounded-heap-solve-3-recognise
  concept: bounded-heap
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Task A: a radio telescope sends readings day and night, and you must always know the 50 strongest. Task
    B: a list of 50 readings must be printed from strong to weak. Which task calls for a heap with a fixed size?'
  options:
  - text: Only task B
    note: Here every reading is printed, so nothing can be thrown away. What does a heap of fixed size do?
  - text: Only task A
    correct: true
  - text: Both of them
    note: Both speak of 50 readings. But in which task do most readings drop out?
  reference_answer: In task A most readings can be forgotten at once. In task B all 50 stay, and only their order
    is asked for, so you sort.
  difficulty: 2
- key: heap-entries-recall-1-reason
  concept: heap-entries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A heap holds pairs. When does the second part of a pair matter for the order?
  options:
  - text: Always, because both parts are added
    note: Pairs are not added up. They are compared part by part.
  - text: When the first parts are equal
    correct: true
  - text: Never, it is only carried along
    note: That is often true, but not if there is a tie.
  reference_answer: 'Pairs are compared like words in a dictionary: the first part decides, and only a tie goes
    on to the next.'
  difficulty: 1
- key: heap-entries-recall-2-reason
  concept: heap-entries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You want to keep the k **smallest** numbers with `heapq`. What do you push?
  options:
  - text: Each number with a minus sign
    correct: true
  - text: Each number as it is
    note: Then the smallest number is on top and leaves first.
  - text: Only numbers smaller than k
    note: k says how many numbers you keep, not how large they are.
  reference_answer: The largest of the kept numbers must leave first. With a minus it becomes the smallest and comes
    to the top.
  difficulty: 2
- key: heap-entries-solve-1-rebuild
  concept: heap-entries
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return the names of the `how_many` nearest cafés, in alphabetical order. All distances
    are different. `nearest([["Luna", 4], ["Nord", 9], ["Oslo", 2]], 2)` should return `["Luna", "Oslo"]`, but returns
    `["Luna", "Nord"]`. Find the line to fix.
  code: true
  lines:
  - |-
    import heapq

    def nearest(cafes, how_many):
  - '    heap = []'
  - '    for name, distance in cafes:'
  - '        heapq.heappush(heap, (distance, name))'
  - '        if len(heap) > how_many:'
  - '            heapq.heappop(heap)'
  - '    return sorted(name for number, name in heap)'
  wrong: 3
  fix: '        heapq.heappush(heap, (-distance, name))'
  decoys:
  - '        heapq.heappush(heap, (name, -distance))'
  - '        heapq.heappush(heap, (abs(distance), name))'
  replies:
  - piece: '        heapq.heappush(heap, (name, -distance))'
    note: Now the alphabet decides, and numbers come out instead of names. `nearest([["A", 2], ["B", 1]], 1)` returns
      `[-1]`.
  - piece: '        heapq.heappush(heap, (abs(distance), name))'
    note: A distance is never negative, so `abs` changes nothing. The nearest café still leaves first. `nearest([["A",
      1], ["B", 2]], 1)` returns `["B"]`.
  reference_answer: The farthest café must be on top, because it leaves first. A minus in front of the distance
    does that.
  difficulty: 3
- key: heap-entries-solve-2-transfer
  concept: heap-entries
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Return the `how_many` numbers in `values` that lie closest to `target`, from small to large. No two values are equally far from the target.

    Example: `closest_to([10, 14, 3, 21], 11, 2)` returns `[10, 14]`.

    Type the missing parts.
  code: true
  text: |-
    import heapq

    def closest_to(values, target, how_many):
        heap = []
        for value in values:
            heapq.heappush(heap, ({{-abs(value - target)}}, value))
            if {{len(heap) > how_many}}:
                heapq.heappop(heap)
        return sorted({{value for distance, value in heap}})
  typed: true
  accept:
  - - -abs(target - value)
  - - how_many < len(heap)
    - len(heap) >= how_many + 1
  - - value for _, value in heap
    - entry[1] for entry in heap
    - '[value for distance, value in heap]'
    - '[value for _, value in heap]'
    - '[entry[1] for entry in heap]'
  decoys:
  - abs(value - target)
  - len(heap) == how_many
  - distance for distance, value in heap
  replies:
  - piece: abs(value - target)
    gap: 1
    note: Without the minus, the closest value is on top and leaves. `closest_to([1, 9], 2, 1)` returns `[9]`.
  - piece: len(heap) == how_many
    gap: 2
    note: This removes a value as soon as the heap is full. `closest_to([4], 9, 1)` returns `[]`.
  - piece: distance for distance, value in heap
    gap: 3
    note: This returns the distances, with their minus. `closest_to([4], 9, 1)` returns `[-5]`.
  reference_answer: '"Close" is a small distance, so the farthest value must leave first. The entry holds the distance
    with a minus, and the value behind it.'
  difficulty: 4
- key: heap-entries-solve-3-recognise
  concept: heap-entries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Heap A keeps the 5 **longest** films. Heap B keeps the 5 tasks with the **earliest** due day. Both use
    Python's min-heap and pop when there are six. Which number goes in front?
  options:
  - text: 'A: minutes. B: the day'
    note: In heap B, which task would be on top and leave first?
  - text: 'A: minutes with a minus. B: the day'
    note: 'Turn it round: in heap A the shortest film must leave first. Which number brings it to the top?'
  - text: 'A: minutes. B: the day with a minus'
    correct: true
  reference_answer: In A the shortest film leaves, and it has the smallest number already. In B the latest task
    must leave, and the minus makes its number the smallest.
  difficulty: 3
- key: heap-or-sort-recall-1-reason
  concept: heap-or-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How long does it take to find the k largest of n values with a heap that never holds more than k + 1?
  options:
  - text: O(k log n)
    note: Each of the n values must be looked at. So n cannot stand only in the logarithm.
  - text: O(n log n)
    note: That is the cost of a full sort. How many levels does a heap of k entries have?
  - text: O(n log k)
    correct: true
  reference_answer: n values, and for each at most a push and a pop on a heap with about log k levels.
  difficulty: 2
- key: heap-or-sort-recall-2-reason
  concept: heap-or-sort
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is it better to sort than to use a heap with k entries?
  options:
  - text: When nearly all values are needed in order
    correct: true
  - text: When values keep coming all the time
    note: After each new value the sorted list would have to be repaired.
  - text: When there are far too many values for the memory
    note: A sort needs all values. A heap needs only k of them.
  reference_answer: If k is close to n, the heap is as large as the list and saves nothing. The sort is simpler.
  difficulty: 1
- key: heap-or-sort-solve-1-rebuild
  concept: heap-or-sort
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You buy the `how_many` cheapest books. This function should return what they cost together. There are
    at least that many prices. `cheapest_total([7, 3, 5], 2)` should return `8`, but returns `6`. Find the line
    to fix.
  code: true
  lines:
  - |-
    import heapq

    def cheapest_total(prices, how_many):
  - '    heap = list(prices)'
  - '    heapq.heapify(heap)'
  - '    total = 0'
  - '    for _ in range(how_many):'
  - '        total += heap[0]'
  - '    return total'
  wrong: 5
  fix: '        total += heapq.heappop(heap)'
  decoys:
  - '        total += heap.pop()'
  - '        total += heapq.heappop(prices)'
  replies:
  - piece: '        total += heap.pop()'
    note: This takes the last entry of the list, not the smallest. `cheapest_total([1, 2, 3], 1)` returns `3`.
  - piece: '        total += heapq.heappop(prices)'
    note: '`prices` was never made into a heap. Its first entry can be any price. `cheapest_total([5, 1, 4], 1)`
      returns `5`.'
  reference_answer: '`heap[0]` only looks at the smallest price. `heappop` also takes it away, so that the next
    one can come to the top.'
  difficulty: 2
- key: heap-or-sort-solve-2-transfer
  concept: heap-or-sort
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You tie ropes together until there is one. Tying two ropes costs as many cents as they are long together, and the new rope is as long as both. The cheapest plan always takes the two shortest. Return the total cost.

    Example: `tying_cost([4, 3, 2])` returns `14`.

    Type the missing parts.
  code: true
  text: |-
    import heapq

    def tying_cost(ropes):
        heap = list(ropes)
        heapq.heapify(heap)
        cost = 0
        while {{len(heap) > 1}}:
            first = heapq.heappop(heap)
            second = heapq.heappop(heap)
            heapq.heappush(heap, {{first + second}})
            cost = {{cost + first + second}}
        return cost
  typed: true
  accept:
  - - 1 < len(heap)
    - len(heap) >= 2
    - len(heap) != 0 and len(heap) != 1
  - - second + first
  - - cost + second + first
    - first + second + cost
    - cost + (first + second)
  decoys:
  - heap
  - max(first, second)
  - cost + 1
  replies:
  - piece: heap
    gap: 1
    note: One rope is left at the end, so the heap never gets empty. The second pop finds nothing. `tying_cost([5])`
      stops with an `IndexError`.
  - piece: first + second
    gap: 3
    note: This keeps only the cost of the last knot. `tying_cost([4, 3, 2])` returns `9`.
  - piece: max(first, second)
    gap: 2
    note: The new rope is as long as both together. `tying_cost([4, 3, 2])` returns `12`.
  reference_answer: Each new rope goes back among the others, and it may be needed again soon. A sorted list would
    have to be repaired each time, but a heap takes it in O(log n).
  difficulty: 5
- key: heap-or-sort-solve-3-recognise
  concept: heap-or-sort
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Game A shows the 100 best round scores again after every finished round. Game B prints a list of all players
    with their ranks once a night. What do you use?
  options:
  - text: A sort for both, because both need an order
    note: Game A gets new scores all the time. What would you have to do after each one?
  - text: A heap of 100 for A, and a sort for B
    correct: true
  - text: A heap of 100 for both, because it is faster
    note: Game B lists all players. What happens to number 101 in a heap of 100?
  reference_answer: In A few are needed and scores keep coming. In B everybody appears on the list, so nothing may
    be thrown away.
  difficulty: 3
- key: heap-or-sort-connect-1-recognise
  concept: heap-or-sort
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'You want the k most frequent of n words. A lesson before used buckets: one bucket for each count from
    1 to n. Now you know a heap of size k. What can the heap do that the buckets cannot?'
  options:
  - text: It can rank values that are not small counts
    correct: true
  - text: It needs fewer steps for each word it reads
    note: 'Buckets need no comparisons: O(n) in all. The heap needs O(n log k).'
  - text: It can count the words without a dictionary
    note: Both ways need the counts first.
  reference_answer: Buckets need a small range of whole numbers, and a count fits that. A price or a distance does
    not, but a heap can compare them.
  difficulty: 3
- key: bounded-heap-connect-2-reason
  concept: bounded-heap
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A list of a million numbers is **already sorted** from small to large. You need the k-th largest. What
    is the best way?
  options:
  - text: Push all numbers through a heap of size k
    note: That is O(n log k). Do you have to look at every number?
  - text: Use binary search for the k-th largest
    note: Binary search finds the place of a value. Here you know the place already.
  - text: Read the number that is k places from the end
    correct: true
  reference_answer: 'The order is there already, so the place says it all: O(1). First look at what the input gives
    you, then choose the pattern.'
  difficulty: 3
---

## Watch the weakest on the podium {#bounded-heap}
<!-- locator: Idea 1 -->
<!-- concept: bounded-heap -->
<!-- level: beginner -->

A long jump contest has one podium with three places. Many athletes jump, one after another. After each jump the podium must be right.

The podium holds 5, 6 and 8 metres. Now somebody jumps 7. Whom does the judge look at? Not the winner. Only at **the weakest on the podium**, the 5. Since 7 is more than 5, the 5 steps down and the 7 steps up.

The next athlete jumps 4. The weakest on the podium is 6 now. 4 is less, so nothing changes.

Nobody ever sorts all the athletes. Those who are off the podium can go home, because they never come back.

What the parts stand for:

- the podium is a **heap** with at most k entries
- the weakest on it sits on top of the heap, where you see it at once
- the athletes are the values, and they may come one at a time

It sounds upside down: to keep the **largest** values, you use a heap with the **smallest** on top.

<!-- level: intermediate -->

Python's `heapq`, known from Data Structures and Algorithms, keeps the smallest item at index 0. Push each value, and if there are more than k, pop one. The pop takes the smallest.

```python
import heapq

def best_jumps(jumps, places):
    podium = []
    for jump in jumps:
        heapq.heappush(podium, jump)
        if len(podium) > places:
            heapq.heappop(podium)
    return sorted(podium, reverse=True)
```

`best_jumps([5, 8, 3, 9, 6], 3)` step by step:

- **5, 8, 3:** all three find a place.
- **9:** now there are four. The smallest, 3, leaves.
- **6:** four again. The smallest, 5, leaves.
- **End:** 6, 8 and 9 are left, so the result is [9, 8, 6].

A new value that is too weak is pushed and popped at once. That is fine, and it saves an extra test.

At the end, `podium[0]` is the k-th best value. If only this one is asked for, you need no sort at all.

The clue in a question: "the k largest", "the top 10", "the k-th best", most of all when k is small or the values arrive one by one.

<!-- level: advanced -->

**Why it is right.** After each step the heap holds the k largest values seen so far. A value that is popped has at least k values that are as large or larger. Later values can only add to them, so it never belongs to the best k again.

**Cost.** Each of the n values causes at most one push and one pop on a heap of k + 1 entries. That is O(n log k) time and O(k) memory. The number of values does not matter for the memory, so the values may come from a file or a network.

If the heap is full, `heapq.heappushpop(podium, jump)` does both steps in one. It is a little faster, because the heap is repaired only once.

If k is larger than the number of values, the loop never pops, and all of them are returned. Decide whether that is what the caller wants.

Another way is **quickselect**. It finds the k-th largest in O(n) time on average, but it needs all values in memory and changes their order.

**Where the picture breaks down:** a podium shows who is first, second and third. The heap does not. It only promises that the weakest is on top.


## The number first, the name behind {#heap-entries}
<!-- locator: Idea 2 -->
<!-- concept: heap-entries -->
<!-- level: beginner -->

You look for the two cafés that are nearest to you. A heap of two shall keep them. What do you write on the card of each café?

First idea: the distance and the name, such as "4, Luna". The number stands in front, because the cards are ordered by it. The name comes along, so that you know later whose card it is.

But which card must be easy to find? The one that leaves next. This time you keep the **nearest** cafés, so the **farthest** of them has to leave. It must be on top.

Python's heap always has the smallest on top. So use a trick: write a **minus** in front of the distance. Now -9 is smaller than -4, and the farthest café comes to the top.

What the parts stand for:

- a card is an **entry**, a pair of a number and a name
- the number in front decides the order
- the minus sign turns the order around

So ask before you write a card: who should leave first? That one needs the smallest number.

<!-- level: intermediate -->

```python
import heapq

def nearest(cafes, how_many):
    heap = []
    for name, distance in cafes:
        heapq.heappush(heap, (-distance, name))
        if len(heap) > how_many:
            heapq.heappop(heap)
    return sorted(name for minus_distance, name in heap)
```

With Luna 4, Nord 9 and Oslo 2, and two places:

- **Luna:** the entry is (-4, "Luna").
- **Nord:** the entry is (-9, "Nord"). It goes to the top, because -9 is smaller than -4.
- **Oslo:** (-2, "Oslo") makes three. The top one, Nord, leaves.

Two rules cover most tasks:

- **Keep the k largest:** store the number as it is.
- **Keep the k smallest:** store the number with a minus.

If two numbers are equal, Python compares the second part of the pair. For names this means the alphabet. So a tie is decided by the name, whether you want it or not.

Do not forget to turn the sign back if you return the distance.

<!-- level: advanced -->

Ties can also crash a program. If the second part is a dictionary, two equal numbers lead to a comparison of two dictionaries, and Python raises a TypeError. The usual way out is a counter in the middle: `(priority, count, task)`. The count is different for each entry, so the third part is never compared. It also keeps equal priorities in the order of arrival.

The number in front need not be the real distance. To find the points nearest to a place, push the squared distance: taking the root would not change the order, and whole numbers stay exact.

The minus trick works for numbers only. For words in reverse order you need a small class with its own `__lt__`, or a sort with `reverse=True`.

`heapq.nsmallest(k, items, key=...)` does all this in one call. In an interview you should still be able to say what it does inside, because the follow-up question is often "and if the items keep coming?".

**Where the picture breaks down:** if the distance to a café changes, you cannot simply rewrite its card. The heap would not notice. Push a new entry and skip the old one when it comes up.


## Do not tidy what you throw away {#heap-or-sort}
<!-- locator: Idea 3 -->
<!-- concept: heap-or-sort -->
<!-- level: beginner -->

You have a thousand letters on the table and need the five oldest. You could put all thousand in order and take the first five. That works, but 995 letters end up perfectly sorted for nobody.

With a podium of five, you compare each new letter with the weakest of the five. Most letters go straight into the box.

But there are other cases:

- You need **all** the letters in order. Then sort. The podium would be as large as the pile.
- You need only the **one** oldest. Then you need no podium. Go through the pile once and keep the best so far.
- New letters **keep coming**. Then a sorted pile is out of date at once. A podium stays right with every letter.

What the parts stand for:

- the number of letters is **n**, and the number you need is **k**
- tidying is a **sort**, and the podium is a **heap** with k entries

Ask two things: how many do I need, and are more still coming?

<!-- level: intermediate -->

Compare the ways for n values, of which you need the best k:

- **Full sort:** O(n log n) time, and all n values in memory.
- **Heap of k:** O(n log k) time, and k values in memory.
- **One pass:** O(n) time, but only for k = 1.

With a million values and k = 8, a new entry passes at most 3 levels of a heap of 8, since log₂ 8 = 3. For a million values, log₂ is about 20.

There is a third use of a heap. Turn the **whole** list into a heap, and pop only as often as you need:

```python
import heapq

def smallest(values, how_many):
    heap = list(values)
    heapq.heapify(heap)
    return [heapq.heappop(heap) for _ in range(how_many)]
```

`heapify` takes O(n) time, and each pop O(log n). This is good when all values are in memory already.

A heap really shines when **new values come back in**. Take the two smallest, combine them, and put the result back. A sorted list would have to be repaired after each step.

<!-- level: advanced -->

Counting steps does not tell the whole story. Python's `sorted` runs in fast C code and profits from parts that are in order already. For a few thousand values, a full sort is often faster than a loop with `heappush`. The heap wins on memory, on streams, and when n is large and k small. Measure before you claim a gain.

How `heapq.nlargest` decides shows the same trade: for k = 1 it calls `max`, and if k is as large as the list or larger, it simply sorts.

If the values are whole numbers in a small range, such as counts from 0 to n, buckets need no comparisons at all. They give the most frequent items in O(n) time.

In an interview, name the simple way first: "I could sort, in O(n log n)." Then say what the task leaves out: "but I only need k of them, so a heap of size k takes O(n log k) and keeps only k in memory." This shows that you know why, not only how.

**Where the picture breaks down:** for a person, five letters are much easier to handle than a thousand. For a computer, the gain from log n to log k is a factor of perhaps 3 to 7.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [heapq](https://docs.python.org/3/library/heapq.html) in the Python documentation, with `nlargest` and `nsmallest`.
- [Heap](https://en.wikipedia.org/wiki/Heap_(data_structure)) on Wikipedia, with the cost of each step.
- On LeetCode: Kth Largest Element in an Array, Top K Frequent Elements, K Closest Points to Origin.
