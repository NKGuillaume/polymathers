---
slug: waiting-for-someone-taller
title: Waiting for someone taller
objectives:
- Recognise questions about the next greater or smaller item
- Keep only the open questions on a stack that stays in order
- Explain why all pops together take linear time
concepts:
- next-greater-item
- monotonic-stack
- amortised-pops
exercises:
- key: next-greater-item-do-1-reason
  concept: next-greater-item
  kind: check
  dimension: comprehension
  format: choice
  prompt: Five runners finish in this order. The numbers on their shirts are 21, 15, 12, 18 and 30. The runner with
    15 looks for the first runner after them with a higher number. Which number is it?
  options:
  - text: '18'
    correct: true
  - text: '30'
    note: It is higher, but another higher number comes in before it.
  - text: '21'
    note: It is higher, but this runner came in earlier.
  reference_answer: 12 is lower, and then comes 18. Only later runners count, and the first match ends the search.
  difficulty: 1
- key: next-greater-item-do-2-reason
  concept: next-greater-item
  kind: check
  dimension: application
  format: blanks
  prompt: The prices of five days are 30, 20, 25, 40, 50. For each day, look for the next day with a higher price.
    Finish the answers.
  text: |-
    For 30 the next higher price is {{40}}
    For 20 the next higher price is {{25}}
    For 25 it is the same as for 30.
    For 40 the next higher price is {{50}}
    For 50 the next higher price is {{none}}
  decoys:
  - '20'
  - '30'
  replies:
  - piece: '40'
    gap: 2
    note: 40 is higher than 20, but another higher price comes first.
  - piece: '20'
    gap: 1
    note: 20 is the next price, but it is lower than 30.
  - piece: '30'
    gap: 4
    note: Only later prices count, and 30 is lower than 50.
  reference_answer: Two days, the ones with 30 and with 25, get their answer from the same price. One new price can
    settle several questions.
  difficulty: 2
- key: next-greater-item-do-3-rebuild
  concept: next-greater-item
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    For each height, return the first later height that is greater, or `None` if there is none. This is the direct way with two loops.

    Example: `next_taller([160, 155, 170, 165])` returns `[170, 170, None, None]`.
  code: true
  text: |-
    def next_taller(heights):
        answers = []
        for i in range(len(heights)):
            answer = None
            for later in heights[{{i + 1}}:]:
                if {{later > heights[i]}}:
                    answer = later
                    {{break}}
            answers.append(answer)
        return answers
  decoys:
  - i - 1
  - later >= heights[i]
  - continue
  replies:
  - piece: i - 1
    gap: 1
    note: This also looks at an item that comes earlier. `next_taller([5, 3])` returns `[None, 5]`.
  - piece: later >= heights[i]
    gap: 2
    note: An equal height is not greater. `next_taller([4, 4])` returns `[4, None]`.
  - piece: continue
    gap: 3
    note: The search goes on after the first hit, and the last one wins. `next_taller([1, 2, 3])` returns `[3, 3,
      None]`.
  reference_answer: Each item looks only at what comes after it and stops at the first hit. If the inner loop finds
    nothing, `None` stays.
  difficulty: 2
- key: next-greater-item-do-4-recognise
  concept: next-greater-item
  kind: check
  dimension: comprehension
  format: choice
  prompt: You have the temperature of each day of a month. Which question asks for the next greater item?
  options:
  - text: 'For each week: how warm was its warmest day?'
    note: That is one maximum for each block of days. No day looks for a later one.
  - text: 'For each day: how long is it until a warmer day?'
    correct: true
  - text: 'For all days: which two differ by exactly 10 degrees?'
    note: The two days can lie anywhere. That is a search for a partner, with a dictionary.
  reference_answer: The clue is "for each item, the next one that is greater". The answer may be the value, its place
    or, as here, the distance.
  difficulty: 2
- key: monotonic-stack-do-1-reason
  concept: monotonic-stack
  kind: check
  dimension: comprehension
  format: choice
  prompt: In a line of guests wait 190, 176, 171 and 168, in this order. Each of them waits for the first taller guest.
    Now a guest of 173 cm arrives. How many guests get their answer?
  options:
  - text: One
    note: The 168 gets its answer. Then ask the next one, the 171.
  - text: Two
    correct: true
  - text: Three
    note: The 168 and the 171 leave. Is 173 taller than 176?
  reference_answer: The 168 and the 171 step aside. The 176 stops the search. The line is then 190, 176, 173.
  difficulty: 1
- key: monotonic-stack-do-2-reason
  concept: monotonic-stack
  kind: check
  dimension: application
  format: blanks
  prompt: The values 7, 4, 6, 9 come one after another. The stack holds the values that still wait for a greater one,
    with the top on the right. Finish the trace.
  text: |-
    After 7 and 4 the stack holds 7, 4.
    The 6 comes. The 4 leaves with the answer 6, and the stack holds {{7, 6}}
    The 9 comes. The number of values that leave now is {{two}}
    Then the stack holds {{9}}
    The list ends, so the answer for the 9 is {{none}}
  decoys:
  - 7, 4, 6
  - one
  - 7, 9
  replies:
  - piece: 7, 4, 6
    gap: 1
    note: The 4 has its answer and is gone. In this stack no value may be greater than the one below it.
  - piece: one
    gap: 2
    note: After the 6 has left, the 7 is on top. Is it smaller than 9?
  - piece: 7, 9
    gap: 3
    note: The 7 is smaller than 9, so it gets its answer.
  reference_answer: The 6 leaves before the 7, because it is on top. Both get the answer 9.
  difficulty: 2
- key: monotonic-stack-do-3-rebuild
  concept: monotonic-stack
  kind: check
  dimension: application
  format: order
  prompt: |-
    For each height, return the first later height that is greater, or `None`. Each height goes on the stack only once.

    Example: `next_taller([160, 155, 170, 165])` returns `[170, 170, None, None]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def next_taller(heights):
        answers = [None] * len(heights)
        waiting = []
  - '    for place, height in enumerate(heights):'
  - |2-
            while waiting and heights[waiting[-1]] < height:
                answers[waiting.pop()] = height
  - '        waiting.append(place)'
  - '    return answers'
  decoys:
  - |2-
            if waiting and heights[waiting[-1]] < height:
                answers[waiting.pop()] = height
  - '        waiting.append(height)'
  replies:
  - piece: |2-
              if waiting and heights[waiting[-1]] < height:
                  answers[waiting.pop()] = height
    note: Only one question is answered in each round. `next_taller([2, 1, 3])` returns `[None, 3, None]`, but the
      3 is also the answer for the 2.
  - piece: '        waiting.append(height)'
    note: The stack must hold places, because the loop uses them to look into `heights`. `next_taller([3, 1])` stops
      with an `IndexError`.
  - piece: '        waiting.append(place)'
    before: |2-
              while waiting and heights[waiting[-1]] < height:
                  answers[waiting.pop()] = height
    note: Now the new height lies on top and is compared with itself. It is not smaller, so the loop never runs. `next_taller([1,
      2])` returns `[None, None]`.
  reference_answer: First the new height answers all open questions that it can answer. Then its own place goes on
    the stack.
  difficulty: 3
- key: monotonic-stack-do-4-reason
  concept: monotonic-stack
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program looks for the next greater value. Its stack holds the values that are still waiting. Which stack
    can never appear? The top is on the right.
  options:
  - text: 9, 5, 8
    correct: true
  - text: 9, 8, 5
    note: The values fall. None of them has met a greater one yet.
  - text: 9, 9, 5
    note: Equal values may wait side by side, because an equal value is not greater.
  reference_answer: When the 8 came, the 5 was smaller and had to leave. So a greater value never lies above a smaller
    one.
  difficulty: 2
- key: amortised-pops-do-1-reason
  concept: amortised-pops
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'At a cloakroom each visitor pays 2 coins when they hand in a coat: one for hanging it up, and one for giving
    it back later. 30 coats have been hung up, and 25 of them have been given back, all at once. Each of these jobs
    took one coin out of the box. How many coins are left?'
  options:
  - text: '35'
    note: That is 60 - 25. Hanging up the 30 coats took coins out of the box too.
  - text: '0'
    note: Five coats still hang there. Was their second coin used?
  - text: '5'
    correct: true
  reference_answer: '60 - 30 - 25 = 5: one coin for each coat that is still there. The big rush at the end was paid
    for in advance.'
  difficulty: 1
- key: amortised-pops-do-2-reason
  concept: amortised-pops
  kind: check
  dimension: application
  format: blanks
  prompt: A stack looks for the next greater value in the list 5, 3, 1, 6, 2. Each value is pushed once, and it is
    popped when a greater one comes. Count the moves.
  text: |-
    The first three values are only pushed.
    When the 6 comes, the number of pops is {{3}}
    The 2 is only pushed. In the whole run there are {{5}} pushes.
    Pushes and pops together: {{8}} moves.
    For a list of 5 values there can never be more than {{10}} moves.
  decoys:
  - '25'
  - '2'
  - '4'
  replies:
  - piece: '25'
    gap: 4
    note: That is 5 × 5, as if every value could be popped once for each new one. How often can one value leave?
  - piece: '2'
    gap: 1
    note: The 1, the 3 and the 5 are all smaller than 6.
  - piece: '4'
    gap: 2
    note: Every value goes on the stack once, also the 6 and the 2.
  reference_answer: Two values, the 6 and the 2, are still on the stack. They were pushed and never popped, so 10
    - 2 = 8.
  difficulty: 2
- key: amortised-pops-do-3-rebuild
  concept: amortised-pops
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    This function counts how many values join the stack and how many leave it, while each value waits for a greater one.

    Example: `count_moves([3, 2, 1, 4])` returns `[4, 3]`.
  code: true
  text: |-
    def count_moves(values):
        waiting = []
        joined = left = 0
        for value in values:
            {{while}} waiting and waiting[-1] < value:
                waiting.pop()
                {{left += 1}}
            waiting.append(value)
            {{joined += 1}}
        return [joined, left]
  decoys:
  - if
  - left = 1
  - joined = len(waiting)
  replies:
  - piece: if
    gap: 1
    note: Then at most one value leaves in each round. `count_moves([2, 1, 3])` returns `[3, 1]`, but the 1 and the
      2 both leave.
  - piece: left = 1
    gap: 2
    note: This forgets the values that left before. `count_moves([2, 1, 3])` returns `[3, 1]`.
  - piece: joined = len(waiting)
    gap: 3
    note: This counts only what is on the stack now. `count_moves([1, 2])` returns `[1, 1]`, but two values have joined.
  reference_answer: '`joined` grows once in each round. `left` can grow several times in one round, but over the whole
    run it is never larger than `joined`.'
  difficulty: 2
- key: amortised-pops-do-4-reason
  concept: amortised-pops
  kind: check
  dimension: comprehension
  format: choice
  prompt: A stack holds all values that still wait for a greater one. For which list does it need the most memory?
  options:
  - text: 6, 5, 4, 3, 2, 1
    correct: true
  - text: 1, 2, 3, 4, 5, 6
    note: Each new value pops the one before it. The stack never holds more than one value.
  - text: 6, 1, 5, 2, 4, 3
    note: The 1 and the 2 leave soon. At most four values wait at the same time.
  reference_answer: When the values fall, nobody gets an answer. All six wait until the end. So the extra memory is
    O(n) in the worst case.
  difficulty: 2
- key: next-greater-item-recall-1-recognise
  concept: next-greater-item
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which words in a question point to the "next greater item"?
  options:
  - text: For each item, the largest one in the whole list
    note: That is one number, the same for all items.
  - text: For the whole list, the longest part that keeps rising
    note: That asks for one stretch, and not for an answer for each item.
  - text: For each item, the first later one that is larger
    correct: true
  reference_answer: Each item has a question of its own, and the first match ends it. The match may be larger, smaller,
    warmer or cheaper.
  difficulty: 1
- key: next-greater-item-recall-2-reason
  concept: next-greater-item
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You look for the next greater value of each item with two loops. For which lists does this take the most
    steps?
  options:
  - text: For lists in which the values rise
    note: Then each item finds its answer at the very next place.
  - text: For lists in which the values fall
    correct: true
  - text: For lists in which all values differ
    note: That alone says nothing. 1, 2, 3 is fast and 3, 2, 1 is slow.
  reference_answer: 'If the values fall, no item finds an answer, and each one looks at everything after it: about
    n²/2 steps.'
  difficulty: 2
- key: next-greater-item-solve-1-transfer
  concept: next-greater-item
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A shop writes down the price of a phone each day. For each day, return how many days you have to wait until the price is higher, or 0 if that never happens.

    Example: `days_to_wait([50, 45, 40, 60])` returns `[3, 2, 1, 0]`.

    Type the missing parts. The list `open_days` holds the days that still wait.
  code: true
  typed: true
  accept:
  - - price > prices[open_days[-1]]
    - not prices[open_days[-1]] >= price
    - not price <= prices[open_days[-1]]
    - (prices[open_days[-1]] < price)
  - - open_days.pop(-1)
  - - -earlier + day
    - (day - earlier)
    - abs(day - earlier)
    - abs(earlier - day)
  text: |-
    def days_to_wait(prices):
        waits = [0] * len(prices)
        open_days = []
        for day, price in enumerate(prices):
            while open_days and {{prices[open_days[-1]] < price}}:
                earlier = {{open_days.pop()}}
                waits[earlier] = {{day - earlier}}
            open_days.append(day)
        return waits
  decoys:
  - open_days[-1] < price
  - open_days.pop(0)
  - price - prices[earlier]
  replies:
  - piece: open_days[-1] < price
    gap: 1
    note: This compares the number of a day with a price. `days_to_wait([5, 4])` returns `[1, 0]`, but the price never
      rises.
  - piece: open_days.pop(0)
    gap: 2
    note: This closes the oldest question and not the newest one. `days_to_wait([9, 5, 7])` returns `[2, 1, 0]`.
  - piece: price - prices[earlier]
    gap: 3
    note: This is the difference between the prices and not between the days. `days_to_wait([10, 20])` returns `[10,
      0]`.
  reference_answer: The stack holds days and not prices, because the answer is a distance between two days. A day
    that never leaves the stack keeps its 0.
  difficulty: 4
- key: next-greater-item-solve-2-recognise
  concept: next-greater-item
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: for each car in a queue, find the first car behind it that is longer. Task B: for each score in
    a list of games, find how many games it takes until a higher score comes. What do the two tasks share?'
  options:
  - text: Each new item settles exactly one open question
    note: Think of three low scores and then one high score.
  - text: The items may be sorted before the search
    note: Sorting destroys the order, and both tasks ask what comes later.
  - text: A new item can settle many open questions
    correct: true
  reference_answer: In both tasks, items wait for the first later item that is larger. So keep the open questions
    on a stack, and let each new item answer what it can.
  difficulty: 3
- key: next-greater-item-solve-3-reason
  concept: next-greater-item
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The heights 12, 9, 11, 10, 15 stand in a list at the places 0 to 4. For the height 9, 11 is the next greater
    one. For how many of the five heights is 15 the next greater one?
  answer: 3
  tolerance: 0
  unit: heights
  reference_answer: 12, 11 and 10 get the answer 15. The 9 has its answer earlier, and 15 itself has none.
  difficulty: 2
- key: monotonic-stack-recall-1-reason
  concept: monotonic-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A stack holds the values that still wait for a greater one. In which order do they lie, from bottom to top?
  options:
  - text: They never rise
    correct: true
  - text: They never fall
    note: Then a greater value would lie above a smaller one. What would have happened to the smaller one?
  - text: They have no fixed order
    note: Each new value pops all smaller ones first. What does that leave?
  reference_answer: A greater value pops all smaller ones before it is pushed. So each value is at most as large as
    the one below it.
  difficulty: 1
- key: monotonic-stack-recall-2-reason
  concept: monotonic-stack
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A new value is compared with the top of the stack, and the top is not smaller. Why does the program not
    look further down?
  options:
  - text: All values below have found their answers already
    note: Then they would not be on the stack. They are still waiting.
  - text: All values below are at least as large as the top
    correct: true
  - text: All values below are smaller than the new value
    note: Then they would get their answer now. Think of the order in the stack.
  reference_answer: If the new value is not greater than the top, it is not greater than anything below it either.
  difficulty: 1
- key: monotonic-stack-solve-1-transfer
  concept: monotonic-stack
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: |-
    Houses stand in a row, and the sea is behind the last one. A house has a view of the sea if every house after it is lower. Return the places of all houses with a view.

    Example: `sea_view([4, 2, 3, 1])` returns `[0, 2, 3]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def sea_view(floors):
        view = []
  - '    for place, height in enumerate(floors):'
  - |2-
            while view and floors[view[-1]] <= height:
                view.pop()
  - '        view.append(place)'
  - '    return view'
  decoys:
  - |2-
            while view and floors[view[-1]] < height:
                view.pop()
  - |2-
            if view and floors[view[-1]] <= height:
                view.pop()
  replies:
  - piece: |2-
              while view and floors[view[-1]] < height:
                  view.pop()
    note: A house of the same height blocks the view too. `sea_view([3, 3])` returns `[0, 1]`.
  - piece: |2-
              if view and floors[view[-1]] <= height:
                  view.pop()
    note: One high house can block the view of several others. `sea_view([2, 1, 3])` returns `[0, 2]`.
  reference_answer: A new house takes the view from all houses before it that are not higher. What is left on the
    stack at the end has a free view.
  difficulty: 3
- key: monotonic-stack-solve-2-rebuild
  concept: monotonic-stack
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: For each price, this function should return the next later price that is lower, or `None`. `next_lower([5,
    3, 4, 2])` should return `[3, 2, 2, None]`, but returns `[None, 4, None, None]`. Find the line to fix.
  code: true
  lines:
  - 'def next_lower(prices):'
  - '    answers, waiting = [None] * len(prices), []'
  - '    for day, price in enumerate(prices):'
  - '        while waiting and prices[waiting[-1]] < price:'
  - '            answers[waiting.pop()] = price'
  - '        waiting.append(day)'
  - '    return answers'
  wrong: 3
  fix: '        while waiting and prices[waiting[-1]] > price:'
  decoys:
  - '        while waiting and prices[waiting[-1]] >= price:'
  - '        while waiting and waiting[-1] > price:'
  replies:
  - piece: '        while waiting and prices[waiting[-1]] >= price:'
    note: An equal price is not lower. `next_lower([4, 4])` returns `[4, None]`.
  - piece: '        while waiting and waiting[-1] > price:'
    note: This compares a day with a price. `next_lower([5, 3])` returns `[None, None]`.
  reference_answer: A price waits for a lower one now, so it leaves when it is greater than the new price. The stack
    then rises from bottom to top.
  difficulty: 2
- key: monotonic-stack-solve-3-transfer
  concept: monotonic-stack
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    For each price, return the last earlier price that was higher, or `None` if there was none.

    Example: `last_higher([8, 3, 5, 9, 2])` returns `[None, 8, 8, None, 9]`.

    Type the missing parts. Prices that can never be an answer again leave the stack. What is on top afterwards is the answer.
  code: true
  typed: true
  accept:
  - - price >= stack[-1]
    - not stack[-1] > price
    - not price < stack[-1]
    - (stack[-1] <= price)
  - - stack[len(stack) - 1]
  - - stack += [price]
    - stack.extend([price])
    - stack = stack + [price]
  text: |-
    def last_higher(prices):
        stack, answers = [], []
        for price in prices:
            while stack and {{stack[-1] <= price}}:
                stack.pop()
            answers.append({{stack[-1]}} if stack else None)
            {{stack.append(price)}}
        return answers
  decoys:
  - stack[-1] < price
  - stack[0]
  - answers.append(price)
  replies:
  - piece: stack[-1] < price
    gap: 1
    note: An equal price stays on top and is taken for a higher one. `last_higher([4, 4])` returns `[None, 4]`.
  - piece: stack[0]
    gap: 2
    note: This is the oldest price and not the last one. `last_higher([9, 7, 5])` returns `[None, 9, 9]`.
  - piece: answers.append(price)
    gap: 3
    note: The price belongs on the stack and not among the answers. `last_higher([5])` returns `[None, 5]`.
  reference_answer: An earlier price that is not higher than the new one is hidden behind it for all later days. So
    it can go. Here the stack may hold values, because no distance is asked for.
  difficulty: 4
- key: amortised-pops-recall-1-reason
  concept: amortised-pops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A `while` loop with a `pop` stands inside a `for` loop over n items. Each item is pushed once. How many
    pops can there be in the whole run?
  options:
  - text: At most n in each round, so n² in all
    note: An item that has been popped is gone. How often can the same item be popped?
  - text: At most n
    correct: true
  - text: Exactly one in each round, so n
    note: A round can have no pop at all, or many. Count over the whole run.
  reference_answer: Nothing can be popped more often than it was pushed. n pushes allow at most n pops.
  difficulty: 1
- key: amortised-pops-recall-2-reason
  concept: amortised-pops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "amortised O(1)" say about a step of an algorithm?
  options:
  - text: Over a whole run, the average per step is constant
    correct: true
  - text: Each single step takes the same constant time
    note: One step may be expensive. The bound is for all of them together.
  - text: On lucky input, the average per step is constant
    note: The bound holds for every input. Luck plays no part in it.
  reference_answer: Cheap steps pay for the rare expensive ones. The total for n steps is O(n), whatever the input
    is.
  difficulty: 2
- key: amortised-pops-solve-1-transfer
  concept: amortised-pops
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: |-
    People sit around a table. Each one looks for the first taller person in one direction, and after the last seat comes the first seat again. Return the height that each one finds, or `None`.

    Example: `taller_around([6, 2, 4])` returns `[None, 4, 6]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def taller_around(heights):
        answers = [None] * len(heights)
        waiting = []
  - |2-
        for step in range(2 * len(heights)):
            seat = step % len(heights)
  - |2-
            while waiting and heights[waiting[-1]] < heights[seat]:
                answers[waiting.pop()] = heights[seat]
  - '        waiting.append(seat)'
  - '    return answers'
  decoys:
  - |2-
        for step in range(len(heights)):
            seat = step % len(heights)
  - '        waiting.append(step)'
  replies:
  - piece: |2-
          for step in range(len(heights)):
              seat = step % len(heights)
    note: One round never comes back to the first seat. `taller_around([3, 1, 2])` returns `[None, 2, None]`, but
      the 2 finds the 3.
  - piece: '        waiting.append(step)'
    note: In the second round, `step` is larger than any seat. `taller_around([2, 1])` stops with an `IndexError`.
  reference_answer: 'Two rounds are enough: in the second one, everybody at the end of the list meets the people at
    its start. Each seat is pushed twice and popped at most twice, so the time is still O(n).'
  difficulty: 4
- key: amortised-pops-solve-2-rebuild
  concept: amortised-pops
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Guests wait in a line for the first taller guest. For each new guest, this function should return how many
    people leave the line. `leavers([2, 1, 3])` should return `[0, 0, 2]`, but returns `[0, 0, 1]`. Find the line
    to fix.
  code: true
  lines:
  - 'def leavers(heights):'
  - '    waiting, counts = [], []'
  - '    for height in heights:'
  - '        before = len(waiting)'
  - |2-
            if waiting and waiting[-1] < height:
                waiting.pop()
  - '        counts.append(before - len(waiting))'
  - '        waiting.append(height)'
  - '    return counts'
  wrong: 4
  fix: |2-
            while waiting and waiting[-1] < height:
                waiting.pop()
  decoys:
  - |2-
            while waiting and waiting[0] < height:
                waiting.pop()
  - |2-
            while waiting and waiting[-1] <= height:
                waiting.pop()
  replies:
  - piece: |2-
              while waiting and waiting[0] < height:
                  waiting.pop()
    note: This asks the first one in the line, who is the tallest. `leavers([5, 1, 3])` returns `[0, 0, 0]`, but the
      1 has to leave.
  - piece: |2-
              while waiting and waiting[-1] <= height:
                  waiting.pop()
    note: A guest of the same height is not taller. `leavers([4, 4])` returns `[0, 1]`.
  reference_answer: One guest can send many people away. The counts add up to at most the number of guests, because
    nobody leaves twice.
  difficulty: 3
- key: amortised-pops-solve-3-reason
  concept: amortised-pops
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program looks for the next greater value in a list of 1,000 values. Each value is pushed on a stack once
    and popped when its answer comes. At the end, 40 values are still on the stack. How many pushes and pops were
    there in all?
  answer: 1960
  tolerance: 0
  unit: moves
  reference_answer: '1,000 pushes, and 1,000 - 40 = 960 pops. You need not know the values: each one that is not on
    the stack any more was popped exactly once.'
  difficulty: 3
- key: amortised-pops-solve-4-reason
  concept: amortised-pops
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer says: "There is a loop inside a loop, so the stack solution takes O(n²) time, just like the
    two plain loops." What is wrong with this?'
  options:
  - text: The inner loop runs at most once in each round
    note: It can run many times in one round. What limits all rounds together?
  - text: The inner loop takes no time, as a pop is cheap
    note: A pop is cheap, but n² cheap steps would still be slow. Why are there not that many?
  - text: The inner loop does not start again from the beginning
    correct: true
  reference_answer: The inner loop goes on where the last one stopped. What it has popped is gone, so all rounds together
    make at most n pops. The plain loops read the same items again and again.
  difficulty: 2
- key: monotonic-stack-connect-1-recognise
  concept: monotonic-stack
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: Which tool fits each question best?
  groups:
    A stack that stays in order:
    - For each day, the next colder day
    - For each tower, the last higher one to its left
    One variable on a walk:
    - For each day, the highest price after it
    A window:
    - The longest run of days with at most 30 mm of rain in all
  replies:
  - piece: For each day, the next colder day
    note: Each day waits for the first later one that is smaller.
  - piece: For each tower, the last higher one to its left
    note: Towers that are hidden behind a new one leave the stack. The top is the answer.
  - piece: For each day, the highest price after it
    note: Walk from right to left and remember the highest price so far. Nothing has to wait.
  - piece: The longest run of days with at most 30 mm of rain in all
    note: You look for one stretch of neighbours that keeps a rule.
  reference_answer: '"The next one that is ..." needs a stack. "The highest one of all later ones" needs only the
    best so far.'
  difficulty: 3
- key: amortised-pops-connect-1-reason
  concept: amortised-pops
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Program A finds the longest window that keeps a rule. Program B finds the next greater item with a stack.
    Both have a `while` inside a `for`, and both take O(n) time. What is the reason in both cases?
  options:
  - text: Each item comes in once and goes out at most once
    correct: true
  - text: Each item is compared with its two neighbours only
    note: An item may meet many others before it leaves.
  - text: Each item goes out in the same order as it came in
    note: That is true for the window. A stack gives back the newest item first.
  reference_answer: 'The window drops its oldest item and the stack its newest one. For the cost, only the number
    of moves counts: at most 2n in both programs.'
  difficulty: 3
- key: next-greater-item-distinguish-1
  concept: next-greater-item
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The values are 6, 2, 4, 9, 5, in this order. Three questions sound alike. Finish the answers.
  text: 'For the 2, the next greater value to its right is {{4}}.

    For the 2, the largest value to its right is {{9}}.

    For the 4, the nearest greater value to its left is {{6}}.'
  decoys:
  - '5'
  replies:
  - piece: '5'
    gap: 1
    note: 5 is greater than 2, but the 4 comes before it.
  - piece: '5'
    gap: 2
    note: 9 stands to the right of the 2 as well and is larger.
  - piece: '9'
    gap: 3
    note: The 9 stands to the right of the 4.
  reference_answer: '"Next" stops at the first larger value, "largest" reads all of them, and "to the left" looks the other
    way. The same list gives three different answers.'
  difficulty: 3
- key: monotonic-stack-distinguish-1
  concept: monotonic-stack
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: This time each value waits for the next SMALLER one, so a new value pops all larger values before it is pushed.
    The values 3, 6, 8, 5 arrive. Put the stacks after each arrival in order, with the top on the right. One stack never appears.
  items:
  - The stack holds 3
  - The stack holds 3, 6
  - The stack holds 3, 6, 8
  - The stack holds 3, 5
  decoys:
  - The stack holds 3, 6, 8, 5
  replies:
  - piece: The stack holds 3, 6, 8, 5
    note: The 8 and the 6 are larger than 5, so they have their answer and leave before the 5 is pushed.
  reference_answer: 3, then 3, 6, then 3, 6, 8. The 5 pops the 8 and the 6, which leaves 3, 5. The stack rises from bottom
    to top, the other way round from the stack for the next greater value.
  difficulty: 3
- key: amortised-pops-distinguish-1
  concept: amortised-pops
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A stack looks for the next greater value. The list has 1,000 values: 999, 998 and so on down to 1, and then 5,000.
    Two bounds are easy to mix up: the work of one round and the work of the whole run.'
  text: 'The last round pops {{999}} values.

    Pushes and pops of the whole run add up to {{1,999}}.

    One value can be popped {{once}} at most.'
  decoys:
  - 1,000
  - 999,000
  - 999 times
  replies:
  - piece: 1,000
    gap: 1
    note: 5,000 itself has just arrived. It pops the 999 values that wait and is then pushed.
  - piece: 999,000
    gap: 2
    note: Not every round pops 999. The first 999 rounds pop nothing.
  - piece: 999 times
    gap: 3
    note: A popped value has left the stack for good and is never pushed again.
  reference_answer: One round can cost O(n). All rounds together still cost O(n), because a value that was popped never comes
    back.
  difficulty: 3
---

## The first taller person after me {#next-greater-item}
<!-- locator: Idea 1 -->
<!-- concept: next-greater-item -->
<!-- level: beginner -->

Guests arrive one after another for a group photo and stand in a line. Each of them wants to know the same thing: who is the **first person after me** who is taller than I am?

Three guests are there. Ana is 160 cm tall, Ben 155 and Cleo 170.

- When Ben arrives, Ana gets no answer. Ben is shorter.
- When Cleo arrives, Ana and Ben both get their answer: Cleo.
- Cleo has no answer yet. Perhaps somebody taller comes later, and perhaps nobody does.

For Ana, a second tall guest after Cleo would change nothing. The first one counts, not the tallest.

What the parts stand for:

- the guests in the order in which they arrive are a **list**
- the answer is the **next greater item**
- "nobody" is an answer too, and the program needs a value for it

The clue in a question: for each item, the **next** one that is larger, warmer or dearer.

<!-- level: intermediate -->

The direct way lets each guest look at everybody who comes later, and stop at the first taller one:

```python
def next_taller(heights):
    answers = []
    for i in range(len(heights)):
        answer = None
        for later in heights[i + 1:]:
            if later > heights[i]:
                answer = later
                break
        answers.append(answer)
    return answers
```

For the heights 160, 155, 170, 165:

- 160 looks at 155 and then at 170: the answer is 170
- 155 looks at 170: the answer is 170
- 170 looks at 165 and finds nobody: `None`
- 165 has nobody after it: `None`

This is correct, but it can be slow. If the heights only fall, nobody finds an answer, and everybody looks at all later guests. For 4 guests that makes 3 + 2 + 1 = 6 looks. For 10,000 guests it makes 49,995,000.

There is waste in it: 160 and 155 both look at the same 170. Turn the work around. Let the guest who **arrives** answer all open questions at once.

<!-- level: advanced -->

Settle four points before you write code:

- **Direction.** The next item to the right, or the last one to the left?
- **Comparison.** Strictly greater, or at least as great? This matters when values repeat.
- **Result.** The value, its place, or the distance to it?
- **No answer.** `None`, -1, 0, or the length of the list?

If you store the **place** of the next greater item, you can work out the other two: the value is `heights[place]`, and the distance is `place - i`.

Near misses sound alike. "The largest value after each item" is another question. It needs only one variable, on a walk from right to left. "The next *smaller* item" is the same question with the comparison turned around.

The direct way takes O(n²) time in the worst case, when the values fall. When each item has its answer right beside it, it needs only n - 1 looks. So a test with rising values hides the problem. For long lists, the slice `heights[i + 1:]` is a second weak point: it copies the rest of the list each time.


## The line that is still waiting {#monotonic-stack}
<!-- locator: Idea 2 -->
<!-- concept: monotonic-stack -->
<!-- level: beginner -->

The photographer keeps only those guests in the line who have no answer yet. Who has an answer steps aside.

At the moment the line is 180, 172, 165, in the order of arrival. The heights fall from the first to the last. That is always so: if a taller guest stood behind a shorter one, the shorter one would have had an answer and would be gone.

Now a guest of 175 cm arrives. The photographer starts with the **last** one in the line.

- 165 is shorter than 175. It has its answer and steps aside.
- 172 is shorter too, and steps aside.
- 180 is not shorter. Stop. Everybody further to the front is taller still, so nobody else has to be asked.

Then the 175 joins the line: 180, 175.

What it stands for: the line is a **stack**, because guests join and leave only at its end. Its values stay in order, so it is called a **monotonic stack**.

<!-- level: intermediate -->

In code, the line holds the **places** of the guests who are waiting. A place gives you the height, and it says where the answer belongs.

```python
def next_taller(heights):
    answers = [None] * len(heights)
    waiting = []
    for place, height in enumerate(heights):
        while waiting and heights[waiting[-1]] < height:
            answers[waiting.pop()] = height
        waiting.append(place)
    return answers
```

For the heights 160, 155, 170, 165:

- 160 and 155 wait. The stack holds the places 0, 1.
- 170 comes. Place 1 gets the answer 170, then place 0 gets it too. Place 2 waits.
- 165 comes. 170 is not smaller, so nobody leaves. The places 2, 3 wait.

At the end, 2 and 3 are still on the stack. Their answers stay `None`.

The loop must be a `while`, because one guest can answer several questions. `waiting` is tested first, because the line may be empty.

<!-- level: advanced -->

Two facts make the method correct.

**The order holds.** Before each push, all values smaller than the new one have been popped. So from bottom to top the values never rise.

**Nobody is missed.** The loop stops at the first value that is not smaller. All values below it are at least as large, so the new item is no answer for them either.

Equal values wait side by side, because the test is `<`. With `<=`, an equal item counts as an answer. That is right for the question "at least as tall".

The same loop answers four questions:

- next greater: pop while the top is smaller. The new item is the answer of what is popped.
- next smaller: pop while the top is greater.
- last greater, to the left: pop while the top is smaller or equal. What is on top **afterwards** is the answer of the new item.
- last smaller, to the left: pop while the top is greater or equal, and look at the top afterwards.


## Everybody leaves only once {#amortised-pops}
<!-- locator: Idea 3 -->
<!-- concept: amortised-pops -->
<!-- level: beginner -->

A very tall guest arrives, and eleven people step aside at once. That is a lot of work for one arrival. It looks as if a few such guests could spoil the evening.

Pay for the work in advance. Everybody who joins the line drops **two coins** into a box: one for joining, and one for stepping aside later.

When the eleven leave, their coins are already in the box. The tall guest pays only two coins for themselves, like everybody else. And nobody needs a third coin, because a guest who has stepped aside never comes back to the line.

So an evening with 40 guests costs at most 80 coins, no matter who arrives when.

What it stands for: a coin is one step of work, a push or a pop. A single item may cause many pops, but **all pops together** are never more than all pushes. This is called **amortised** cost.

<!-- level: intermediate -->

The two coins are the two moves of each place in the code: `append` happens once for each item, and `pop` at most once.

For the heights 3, 2, 1, 4:

- the first three rounds: one push each, no pop
- the last round: three pops and one push

That is 4 pushes and 3 pops: 7 moves, less than 2 × 4 = 8.

Count the comparisons too. A comparison that succeeds leads to a pop, so there are at most n of them. A comparison that fails ends the loop, so there is at most one for each item. Together there are at most 2n.

So the time is O(n), although a `while` stands inside a `for`. For 10,000 falling heights the direct way made 49,995,000 looks. The stack makes 9,999 comparisons.

The memory is O(n) in the worst case. When the heights fall, nobody ever leaves, and all n places lie on the stack.

<!-- level: advanced -->

The coin argument is called the **accounting method**. Its rule is that the box is never empty when somebody has to be paid. Here the box always holds one coin for each item on the stack, so every pop is covered.

The bound holds for every input, not only on average. But it is a bound for the **whole** run. A single round can still take O(n) steps. If each new item has to be handled within a fixed time, for example in a live system, that can matter.

The argument breaks if an item can be pushed again after its pop, or if a round looks at the stack without popping. A loop that searches the whole stack for each new item can take O(n²).

**Where the picture breaks down:** real guests can look around, and a photographer sees the whole line at a glance. The program sees only the top of the stack. It may stop there only because the values are in order. And equal heights stay in line together, although people of the same height might say that their question is settled.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Competitive Programmer's Handbook](https://cses.fi/book/book.pdf) by Antti Laaksonen, chapter 8, on amortised analysis and nearest smaller elements.
- [Time complexity](https://docs.python.org/3/builtins/time-complexity.html) of `append` and `pop` for Python's lists.
- On LeetCode: Daily Temperatures.
