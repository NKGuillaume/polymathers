---
slug: totals-from-both-ends
title: Totals from both ends
objectives:
- Build a running result from the left or from the right in one walk
- Combine both directions to answer a question about all other items
- Say when subtracting or dividing is not possible, so that two walks are needed
concepts:
- prefix-accumulation
- suffix-accumulation
- two-pass-combination
exercises:
- key: prefix-accumulation-do-1-recognise
  concept: prefix-accumulation
  kind: check
  dimension: comprehension
  format: choice
  prompt: On a long walk, you write beside each day how far you went before it. Beside day 4 stands 50 km. On day
    4 you walk 9 km. What do you write beside day 5?
  options:
  - text: 50 km, as on the day before
    note: The 9 km of day 4 also lie before day 5, and they are not in the 50.
  - text: 59 km, after a single addition
    correct: true
  - text: You cannot tell without the days 1 to 3
    note: These three days are in the 50 km already. You need not add them again.
  reference_answer: 'Each number builds on the one before it: 50 + 9 = 59. That is why a running total needs only
    one step for each line.'
  difficulty: 1
- key: prefix-accumulation-do-2-reason
  concept: prefix-accumulation
  kind: check
  dimension: application
  format: blanks
  prompt: A receipt has the prices 4, 7, 2, 5. Beside each price you write the total of all prices before it. You
    keep a running total that starts at 0. Finish the trace.
  text: |-
    Price 4: write {{0}}. The running total becomes 4.
    Price 7: write {{4}}. The running total becomes 11.
    Price 2: write {{11}}. The running total becomes 13.
    Price 5: write {{13}}. The running total becomes 18.
  decoys:
  - '9'
  - '18'
  replies:
  - piece: '4'
    gap: 1
    note: That is the price of this line. What came before it?
  - piece: '9'
    gap: 3
    note: That is 7 + 2. The 2 is the line itself, and the 4 is missing.
  - piece: '18'
    gap: 4
    note: This counts the 5 too. You write before you add.
  reference_answer: Write first, add second. So the price itself is never in the number beside it.
  difficulty: 2
- key: prefix-accumulation-do-3-rebuild
  concept: prefix-accumulation
  kind: check
  dimension: application
  format: order
  prompt: |-
    For each cost, return the total of all costs before it.

    Example: `before_each([4, 7, 2])` returns `[0, 4, 11]`.

    Put the lines in order. Two lines are mistakes. Leave them out.
  code: true
  items:
  - |-
    def before_each(costs):
        result = []
  - '    running = 0'
  - '    for cost in costs:'
  - '        result.append(running)'
  - '        running += cost'
  - '    return result'
  decoys:
  - '    running = costs[0]'
  - '        running = cost'
  replies:
  - piece: '    running = costs[0]'
    note: Nothing stands before the first cost, but this counts it at once. `before_each([5, 3])` returns `[5, 10]`.
  - piece: '        running = cost'
    note: This keeps only the last cost and forgets those before. `before_each([2, 5, 4])` returns `[0, 2, 5]`.
  - piece: '        running += cost'
    before: '        result.append(running)'
    note: The cost is added before the total is written, so it is counted for its own line. `before_each([5, 3])`
      returns `[5, 8]`.
  reference_answer: Before the first line nothing was spent, so the total starts at 0. Write it down, then add the
    cost.
  difficulty: 2
- key: prefix-accumulation-do-4-recognise
  concept: prefix-accumulation
  kind: check
  dimension: comprehension
  format: choice
  prompt: You read a list of numbers once from left to right and keep one running value. Which value can you NOT write
    beside each number in this way?
  options:
  - text: The largest number so far
    note: Compare the largest value until now with the new number. That is all you need.
  - text: How many numbers were above 10 so far
    note: Keep a counter, and add 1 when a number above 10 comes.
  - text: The largest number still to come
    correct: true
  reference_answer: A walk from the left knows only what came before. For what is still to come, walk from the other
    end.
  difficulty: 2
- key: suffix-accumulation-do-1-recognise
  concept: suffix-accumulation
  kind: check
  dimension: comprehension
  format: choice
  prompt: Beside each line of a receipt you write how much is spent below it. You work from the bottom to the top.
    Beside line 6 you have written 30 dollars. Line 6 itself costs 8 dollars, and line 5 costs 12. What do you write
    beside line 5?
  options:
  - text: 38 dollars
    correct: true
  - text: 42 dollars
    note: That is 30 + 12. But the price of line 5 is not below line 5. The price of line 6 is.
  - text: 30 dollars
    note: That is what lies below line 6. Below line 5 there is also line 6 itself.
  reference_answer: 30 + 8 = 38. The running total takes in the line that you have just left, and then you go one
    line up.
  difficulty: 1
- key: suffix-accumulation-do-2-reason
  concept: suffix-accumulation
  kind: check
  dimension: application
  format: blanks
  prompt: The costs are 4, 7, 2, 5, at the places 0 to 3. For each place you want the total of all costs after it.
    You walk from the right with a running total that starts at 0. Finish the trace.
  text: |-
    Place 3: write {{0}}. The running total becomes 5.
    Place 2: write {{5}}. The running total becomes 7.
    Place 1: write {{7}}. The running total becomes 14.
    Place 0: write {{14}}. The running total becomes 18.
  decoys:
  - '2'
  - '9'
  - '18'
  replies:
  - piece: '2'
    gap: 2
    note: That is the cost at place 2 itself. Which cost lies after it?
  - piece: '9'
    gap: 3
    note: 'That is 7 + 2: place 1 itself is counted, and place 3 is missing.'
  - piece: '18'
    gap: 4
    note: This counts all four costs, also the one at place 0.
  reference_answer: From left to right the result reads 14, 7, 5, 0. Each place got what lies behind it.
  difficulty: 2
- key: suffix-accumulation-do-3-rebuild
  concept: suffix-accumulation
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    For each cost, return the total of all costs after it. The loop walks from the last place to place 0.

    Example: `after_each([4, 7, 2])` returns `[9, 2, 0]`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def after_each(costs):
        result = [0] * len(costs)
        running = 0
        for i in range({{len(costs) - 1, -1, -1}}):
            result[i] = {{running}}
            running += {{costs[i]}}
        return result
  decoys:
  - len(costs) - 1, 0, -1
  - len(costs), -1, -1
  - i
  replies:
  - piece: len(costs) - 1, 0, -1
    gap: 1
    note: The end of a `range` is left out, so place 0 is never visited and keeps its 0. `after_each([5, 3])` returns
      `[0, 0]`.
  - piece: len(costs), -1, -1
    gap: 1
    note: Two costs have the places 0 and 1. There is no place 2. `after_each([5, 3])` stops with an `IndexError`.
  - piece: i
    gap: 3
    note: '`i` is the place, not the cost. `after_each([5, 3])` returns `[1, 0]`.'
  reference_answer: The walk starts at the last place and stops before -1, so place 0 is the last one that is visited.
  difficulty: 3
- key: suffix-accumulation-do-4-reason
  concept: suffix-accumulation
  kind: check
  dimension: comprehension
  format: choice
  prompt: You know the total of a receipt and, beside each line, the total above it. So you can find the total below
    a line by subtracting. For which question does this trick NOT work?
  options:
  - text: How many lines stand below each line?
    note: Take the number of all lines, minus the lines above, minus 1.
  - text: What is the largest price below?
    correct: true
  - text: What do the lines below each line cost?
    note: Take the whole total, minus the total above, minus the line itself.
  reference_answer: 'A sum can be undone by subtracting. A maximum cannot: if 9 is the largest of all and also the
    largest above, you learn nothing about below. Then walk from the right.'
  difficulty: 3
- key: two-pass-combination-do-1-recognise
  concept: two-pass-combination
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'For each line of a receipt you want the cost of all other lines. Line 3 costs 5 dollars. A friend has added
    this 5 to the running total before writing it down. So "above line 3" says 11. "Below line 3" correctly says 9.
    The friend adds: 11 + 9 = 20. Is this the cost of all other lines?'
  options:
  - text: No, it is 5 dollars too low
    note: The 5 is in the sum, although it should not be. That makes the sum too high.
  - text: No, it is 5 dollars too high
    correct: true
  - text: Yes, since it is the sum of both notes
    note: The sum is right only if neither note contains the line itself. Here the 11 contains the 5 of line 3.
  reference_answer: Above line 3 there are really 6 dollars, and 6 + 9 = 15. The line itself may be in neither of
    the two notes.
  difficulty: 1
- key: two-pass-combination-do-2-reason
  concept: two-pass-combination
  kind: check
  dimension: application
  format: blanks
  prompt: 'The factors are 2, 5, 3. Each place should get the product of all other factors. After a first walk from
    the left, the result holds 1, 2, 10: the product of everything before each place. Now walk from the right, with
    a number `right` that starts at 1. Finish the trace.'
  text: |-
    Place 2: 10 × 1 = {{10}}. Then right becomes 1 × 3 = 3.
    Place 1: 2 × {{3}} = 6. Then right becomes 3 × 5 = {{15}}.
    Place 0: 1 × 15 = 15. Then right becomes 30.
    The result is {{15, 6, 10}}.
  decoys:
  - '30'
  - '5'
  - 10, 6, 15
  replies:
  - piece: '30'
    gap: 1
    note: That is the product of all three. The 3 at this place must stay out, and right is still 1.
  - piece: '5'
    gap: 2
    note: 5 is the factor at place 1 itself. What lies to its right?
  - piece: 10, 6, 15
    gap: 4
    note: That is the order in which the places were finished. The walk went from right to left.
  reference_answer: 'Check it: 5 × 3 = 15, 2 × 3 = 6 and 2 × 5 = 10. Each factor is missing in its own place.'
  difficulty: 2
- key: two-pass-combination-do-3-rebuild
  concept: two-pass-combination
  kind: check
  dimension: application
  format: order
  prompt: |-
    For each factor, return the product of all other factors.

    Example: `without_each([2, 5, 3])` returns `[15, 6, 10]`.

    The first piece holds the whole walk from the left. Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def without_each(factors):
        result = []
        left = 1
        for factor in factors:
            result.append(left)
            left *= factor
  - '    right = 1'
  - '    for i in range(len(factors) - 1, -1, -1):'
  - '        result[i] *= right'
  - '        right *= factors[i]'
  - '    return result'
  decoys:
  - '        result[i] = right'
  - '    right = 0'
  replies:
  - piece: '        result[i] = right'
    note: This replaces the product from the left, so only the right side is left. `without_each([4, 6, 5])` returns
      `[30, 5, 1]`.
  - piece: '    right = 0'
    note: Anything times 0 is 0, and `right` can never leave it. `without_each([4, 6])` returns `[0, 0]`.
  - piece: '        right *= factors[i]'
    before: '        result[i] *= right'
    note: The factor joins `right` before it is used, so it is counted at its own place. `without_each([4, 6])` returns
      `[24, 24]`.
  reference_answer: The second walk multiplies what is already in the list by the product from the right. Then the
    factor of this place joins `right`.
  difficulty: 4
- key: two-pass-combination-do-4-reason
  concept: two-pass-combination
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Somebody has a shorter idea for "the product of all other factors": multiply all factors once, and then
    divide by each factor. For which list does this fail?'
  options:
  - text: 3, 0, 5
    correct: true
  - text: 1, 1, 1
    note: The product is 1, and 1 divided by 1 is 1. That is right for each place.
  - text: 2, -4, 5
    note: The product is -40. Divided by 2, -4 and 5 it gives -20, 10 and -8, and these are right.
  reference_answer: At the 0 you would have to divide 0 by 0. But the right answer there is 3 × 5 = 15. Two walks
    need no division.
  difficulty: 2
- key: prefix-accumulation-recall-1-rebuild
  concept: prefix-accumulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You keep a running product of all numbers before each place. Which value does it start with?
  options:
  - text: '`0`, as with a running sum'
    note: Zero times anything is zero, so every result would be 0.
  - text: the first number in the whole list
    note: Then the first place would count itself. Nothing comes before it.
  - text: '`1`, because it changes no product'
    correct: true
  reference_answer: 'The start value stands for "no items yet": 0 for a sum, 1 for a product.'
  difficulty: 1
- key: prefix-accumulation-recall-2-reason
  concept: prefix-accumulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: For each of n places you want the sum of all numbers before it. What does a running total save?
  options:
  - text: About n additions in place of about n²/2
    correct: true
  - text: It needs about n additions in place of about 2n
    note: Adding up again for each place costs far more. For place 1,000 alone it is about 1,000 numbers.
  - text: It needs no addition at all, only lookups
    note: Each new number still has to be added once.
  reference_answer: Each sum is built from the one before with a single step.
  difficulty: 2
- key: prefix-accumulation-solve-1-transfer
  concept: prefix-accumulation
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A jumper trains every day. Return the places of all days on which the jump was longer than on every day before. The first day always counts. All jumps are longer than 0.

    Example: `record_days([31, 28, 35, 35, 40])` returns `[0, 2, 4]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - best < jump
  - []
  - - max(jump, best)
    - jump if jump > best else best
    - best if best > jump else jump
  text: |-
    def record_days(jumps):
        days = []
        best = 0
        for i, jump in enumerate(jumps):
            if {{jump > best}}:
                days.append({{i}})
            best = {{max(best, jump)}}
        return days
  decoys:
  - jump >= best
  - jump
  - best + jump
  replies:
  - piece: jump >= best
    gap: 1
    note: An equal jump is not longer. `record_days([30, 30])` returns `[0, 1]`.
  - piece: jump
    gap: 2
    note: The function should return the places of the days, not the lengths. `record_days([30, 40])` returns `[30,
      40]`.
  - piece: best + jump
    gap: 3
    note: This adds all jumps up, and from the third day on the sum is too high to beat. `record_days([30, 40, 50])`
      returns `[0, 1]`.
  reference_answer: The running value is the longest jump so far. Ask first and update second, or no jump could ever
    beat the best.
  difficulty: 3
- key: prefix-accumulation-solve-2-rebuild
  concept: prefix-accumulation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: An account starts with some money. This function should return the balance after each change. `balances(50,
    [10, -5, 20])` should return `[60, 55, 75]`, but returns `[60, 45, 70]`. Find the line to fix.
  code: true
  lines:
  - 'def balances(start, changes):'
  - '    balance = start'
  - '    result = []'
  - '    for change in changes:'
  - '        balance = start + change'
  - '        result.append(balance)'
  - '    return result'
  wrong: 4
  fix: '        balance += change'
  decoys:
  - '        balance = change'
  - '        balance += start'
  replies:
  - piece: '        balance = change'
    note: This forgets all the money that was there. `balances(50, [10, -5])` returns `[10, -5]`.
  - piece: '        balance += start'
    note: The change plays no part here. `balances(50, [10, -5])` returns `[100, 150]`.
  reference_answer: Each balance builds on the one before it, not on the start. Here the change comes first and the
    note second, because the current change must count.
  difficulty: 2
- key: prefix-accumulation-solve-3-recognise
  concept: prefix-accumulation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Problem A: for each stop of a bus, how many people are on board? You know who gets on and off at each stop.
    Problem B: for each day, what was the lowest temperature of the year until then? What do the two problems share?'
  options:
  - text: Each answer needs all the later items
    note: Nobody who gets on later matters for this stop, and neither does the weather of next week.
  - text: Each answer is a sum of all earlier items
    note: That fits A, but the lowest temperature is not a sum.
  - text: Each follows from the answer before it
    correct: true
  reference_answer: Both keep one running value from the left. In A it is a sum, in B a minimum.
  difficulty: 2
- key: suffix-accumulation-recall-1-rebuild
  concept: suffix-accumulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which places does `for i in range(2, -1, -1)` visit, in this order?
  options:
  - text: 2, 1
    note: The end is -1, and only the end itself is left out. Place 0 comes before it.
  - text: 2, 1, 0
    correct: true
  - text: 2, 1, 0, -1
    note: The second number is where the range stops, and it is not visited.
  reference_answer: Start at 2, step by -1, stop before -1. So a list with three items is read from the back.
  difficulty: 1
- key: suffix-accumulation-recall-2-reason
  concept: suffix-accumulation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: For each place you want the largest number to its right. Why do you walk from right to left?
  options:
  - text: A list is quicker to read from its end
    note: Both directions take the same time. The question is what you know when you arrive.
  - text: The largest numbers stand at the end
    note: The numbers can be in any order.
  - text: Each answer can use the one just found
    correct: true
  reference_answer: When you reach a place, you have seen everything to its right.
  difficulty: 1
- key: suffix-accumulation-solve-1-transfer
  concept: suffix-accumulation
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You know the prices of a ticket for the next days. For each day, return the cheapest price from that day on, with the day itself included.

    Example: `cheapest_from([70, 55, 90, 60])` returns `[55, 55, 60, 60]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - min(prices[i], best)
    - prices[i] if prices[i] < best else best
    - best if best < prices[i] else prices[i]
  - - min(best, prices[i])
    - min(prices[i], best)
  text: |-
    def cheapest_from(prices):
        result = [0] * len(prices)
        best = float("inf")
        for i in range(len(prices) - 1, {{-1}}, -1):
            best = {{min(best, prices[i])}}
            result[i] = {{best}}
        return result
  decoys:
  - '0'
  - max(best, prices[i])
  - prices[i]
  replies:
  - piece: '0'
    gap: 1
    note: The end of the range is left out, so day 0 keeps its first value. `cheapest_from([5, 8])` returns `[0, 8]`.
  - piece: max(best, prices[i])
    gap: 2
    note: 'This looks for the highest price. `cheapest_from([5, 8])` returns `[inf, inf]`: nothing is larger than
      infinity.'
  - piece: prices[i]
    gap: 3
    note: This is the price of the day, although a cheaper day follows. `cheapest_from([9, 6])` returns `[9, 6]`.
  reference_answer: The day itself is included, so update first and write second. `float("inf")` is larger than every
    price, so the last day always wins against it.
  difficulty: 3
- key: suffix-accumulation-solve-2-rebuild
  concept: suffix-accumulation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A playlist has songs with a length in minutes. For each song, this function should return how many minutes
    are left after it. `minutes_left([3, 4, 5])` should return `[9, 5, 0]`, but returns `[0, 3, 7]`. Find the line
    to fix.
  code: true
  lines:
  - 'def minutes_left(songs):'
  - '    result = [0] * len(songs)'
  - '    running = 0'
  - '    for i in range(len(songs)):'
  - '        result[i] = running'
  - '        running += songs[i]'
  - '    return result'
  wrong: 3
  fix: '    for i in range(len(songs) - 1, -1, -1):'
  decoys:
  - '    for i in range(len(songs) - 1, 0, -1):'
  - '    for i in range(len(songs), 0, -1):'
  replies:
  - piece: '    for i in range(len(songs) - 1, 0, -1):'
    note: The first song is never visited and keeps its 0. `minutes_left([2, 6])` returns `[0, 0]`.
  - piece: '    for i in range(len(songs), 0, -1):'
    note: This starts one place behind the last song. `minutes_left([2, 6])` stops with an `IndexError`.
  reference_answer: From the left, `running` holds the minutes that have passed. From the right, it holds the minutes
    that are still to come.
  difficulty: 3
- key: suffix-accumulation-solve-3-reason
  concept: suffix-accumulation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: The numbers are 9, 2, 7, 4. For each number you want the largest number to its right. You walk from the
    right and keep the largest number seen so far. Type the numbers.
  typed: true
  accept:
  - - four
    - Four
    - FOUR
  - - seven
    - Seven
    - SEVEN
  - - nine
    - Nine
    - NINE
  text: |-
    Nothing stands to the right of 4.
    The largest number to the right of 7 is {{4}}.
    The largest number to the right of 2 is {{7}}.
    When the walk ends, after the first number, the largest number seen is {{9}}.
  decoys:
  - '2'
  replies:
  - piece: '2'
    gap: 2
    note: That is the number itself. Only what stands to its right counts.
  reference_answer: To the right of 9 the largest is 7. Then 9 itself is read and becomes the largest.
  difficulty: 3
- key: two-pass-combination-recall-1-reason
  concept: two-pass-combination
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: For each place, a program computes the product of all other numbers with one walk from the left and one
    from the right. Both walks write into the same result list. What extra memory does it need beside this list?
  options:
  - text: One or two single numbers
    correct: true
  - text: A second list for the products from the right
    note: 'That works too, but one running number is enough: it is used right away.'
  - text: A set with all the numbers of the list
    note: Nothing is looked up here. The places tell the program what to read.
  reference_answer: The first walk leaves the left products in the result list. The second multiplies them in place.
  difficulty: 2
- key: two-pass-combination-recall-2-recognise
  concept: two-pass-combination
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which question calls for one walk from the left and one from the right?
  options:
  - text: For each item, what is the largest item so far?
    note: Only what came before matters, so one walk from the left is enough.
  - text: For each item, is there a larger one on both sides?
    correct: true
  - text: What is the largest item in the whole list?
    note: That is one answer for the whole list. One walk with one number finds it.
  reference_answer: One walk brings the largest item on the left, the other brings the largest on the right. Then
    compare both with the item.
  difficulty: 2
- key: two-pass-combination-solve-1-transfer
  concept: two-pass-combination
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A row of parcels is cut at one point into a left and a right part. Return the smallest possible difference between the two weights. One part may be empty.

    Example: `fairest_cut([2, 6, 5, 1])` returns `2`. The cut is between 6 and 5.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - right = right - weight
    - right += -weight
    - right = sum(weights) - left
  - - abs(right - left)
    - max(left - right, right - left)
    - max(right - left, left - right)
  - []
  text: |-
    def fairest_cut(weights):
        left = 0
        right = sum(weights)
        best = right
        for weight in weights:
            left += weight
            {{right -= weight}}
            best = min(best, {{abs(left - right)}})
        return {{best}}
  decoys:
  - right -= left
  - left - right
  - right
  replies:
  - piece: right -= left
    gap: 1
    note: '`left` is the sum of all parcels so far. Most of them were taken from the right side already. `fairest_cut([3,
      1, 4])` returns `2`.'
  - piece: left - right
    gap: 2
    note: If the right side is heavier, this is negative and looks like a small difference. `fairest_cut([1, 9])`
      returns `-8`.
  - piece: right
    gap: 3
    note: At the end nothing is left on the right side, so this is 0 for every list. `fairest_cut([2, 9])` returns
      `0`.
  reference_answer: A sum can be undone. So the right side starts as the whole total and loses one parcel at each
    step. One walk is enough here.
  difficulty: 4
- key: two-pass-combination-solve-2-rebuild
  concept: two-pass-combination
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The list `before` holds, for each cost, the total of all costs before it. This function should add what
    lies after each cost, so that each place gets the total of all other costs. `add_after([0, 4, 11], [4, 7, 2])`
    should return `[9, 6, 11]`, but returns `[7, 6, 11]`. Find the line to fix.
  code: true
  lines:
  - 'def add_after(before, costs):'
  - '    result = before[:]'
  - '    after = 0'
  - '    for i in range(len(costs) - 1, -1, -1):'
  - '        result[i] += after'
  - '        after = costs[i]'
  - '    return result'
  wrong: 5
  fix: '        after += costs[i]'
  decoys:
  - '        after += result[i]'
  - '        after += before[i]'
  replies:
  - piece: '        after += result[i]'
    note: The result already holds sums from the left, so costs are counted several times. `add_after([0, 3, 4], [3,
      1, 2])` returns `[11, 7, 4]`.
  - piece: '        after += before[i]'
    note: '`before` holds totals from the left, not costs. `add_after([0, 3, 4], [3, 1, 2])` returns `[7, 7, 4]`.'
  reference_answer: '`after` must hold the total of all costs to the right. The old line kept only the direct neighbour.'
  difficulty: 4
- key: two-pass-combination-solve-3-transfer
  concept: two-pass-combination
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    People stand in a row. For each person, return the height of the tallest other person. Somebody who is alone gets 0.

    Example: `tallest_other([160, 185, 170])` returns `[185, 170, 185]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - - max(best, result[i])
    - best if best > result[i] else result[i]
    - result[i] if result[i] > best else best
  - - max(heights[i], best)
    - heights[i] if heights[i] > best else best
    - best if best > heights[i] else heights[i]
  text: |-
    def tallest_other(heights):
        result = []
        best = 0
        for height in heights:
            result.append(best)
            best = max(best, height)
        best = {{0}}
        for i in range(len(heights) - 1, -1, -1):
            result[i] = {{max(result[i], best)}}
            best = {{max(best, heights[i])}}
        return result
  decoys:
  - best
  - heights[i]
  - result[i]
  replies:
  - piece: best
    gap: 1
    note: Without a new start, `best` still knows everybody from the first walk. `tallest_other([170, 160])` returns
      `[170, 170]`.
  - piece: heights[i]
    gap: 2
    note: This is the height of the person themselves. `tallest_other([170, 160])` returns `[170, 160]`.
  - piece: result[i]
    gap: 3
    note: '`result[i]` is the tallest other person, not this one. So the next place does not learn about this person.
      `tallest_other([150, 160, 170])` returns `[160, 160, 160]`.'
  reference_answer: The first walk knows the tallest on the left, the second the tallest on the right. The larger
    of the two is the answer. Another way is to remember the two tallest people of the whole row.
  difficulty: 5
- key: two-pass-combination-solve-4-reason
  concept: two-pass-combination
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program replaces each number in 4, 0, 5, 2 by the product of all the other numbers. Which number stands
    at the place of the 0 afterwards?
  answer: 40
  tolerance: 0
  reference_answer: 4 × 5 × 2 = 40. At all other places the 0 is among the other numbers, so they become 0.
  difficulty: 2
- key: prefix-accumulation-connect-1-transfer
  concept: prefix-accumulation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop has a list with one customer name for each sale. For each sale you want to know how many different
    customers came before it. What do you keep while you walk?
  options:
  - text: A running total that grows by 1 with each sale
    note: That counts sales. A customer who comes three times would count three times.
  - text: A set of the names so far, and write its size first
    correct: true
  - text: A set of the names so far, and write its size afterwards
    note: Then a new customer is already counted at their own first sale. You want what came before.
  reference_answer: 'It joins two ideas: a running result from the left, and a set as the thing that runs along. As
    always, the order of the two steps decides whether the current item counts.'
  difficulty: 4
- key: two-pass-combination-connect-1-recognise
  concept: two-pass-combination
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: For each day in a list you want an answer. From which side do you have to walk to build it with a running
    value?
  groups:
    From the left:
    - The highest price up to this day
    - The number of rainy days before this day
    From the right:
    - The highest price still to come
    - The lowest price from this day on
    From both sides:
    - Is there a higher price both before and after it?
    - The highest price before it, minus the highest after it
  replies:
  - piece: The highest price still to come
    note: When you walk from the left, you have not seen these days yet.
  - piece: Is there a higher price both before and after it?
    note: Two facts are needed here, and they lie on different sides of the day.
  - piece: The lowest price from this day on
    note: '"From this day on" means the day itself and everything later. Where do you know that?'
  reference_answer: 'Ask which items may play a part: those before, those after, or both.'
  difficulty: 3
- key: prefix-accumulation-distinguish-1
  concept: prefix-accumulation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: For each place, a program writes the largest number up to and including that place. It keeps a running value that
    starts at 0, as a sum would, and takes `max` of it and each number. For which list is the output wrong?
  options:
  - text: 3, -2, 9
    note: The first number is above 0, so it replaces the start value at once. The output 3, 3, 9 is right.
  - text: 0, 4, 4
    note: The start value equals the first number. The output 0, 4, 4 is right.
  - text: -5, -2, -9
    correct: true
  reference_answer: All three numbers are below 0, so the start value 0 wins every time and the program writes 0, 0, 0. A
    maximum needs a start below every number.
  difficulty: 3
- key: suffix-accumulation-distinguish-1
  concept: suffix-accumulation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The costs are 6, 1, 3. Two functions walk from the last cost to the first with a running total that starts at 0.
    One writes the total and then adds the cost. The other adds the cost and then writes.
  text: 'Writing first, the three places read {{4, 3, 0}}.

    Adding first, they read {{10, 4, 3}}.'
  decoys:
  - 0, 6, 7
  - 6, 7, 10
  replies:
  - piece: 0, 6, 7
    gap: 1
    note: These are the totals above each place, from a walk that starts at the first cost.
  - piece: 6, 7, 10
    gap: 2
    note: This walk starts at the first cost. The walk here starts at the last one.
  reference_answer: Writing first leaves the place's own cost out and gives what comes after it. Adding first gives the total
    from that place on.
  difficulty: 3
- key: two-pass-combination-distinguish-1
  concept: two-pass-combination
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Each place should get the product of all other factors in 2, 5, 3. The walk from the left is right and leaves 1,
    2, 10. The walk from the right multiplies `right` by the factor first, and only then multiplies `right` into the place.
    Which number ends up at place 0?
  answer: 30
  tolerance: 0
  unit: ''
  reference_answer: '`right` is 3, then 15, then 30, so place 0 gets 1 × 30 = 30 and not 15. The walk took in the factor of
    the place itself. Use `right` first, then multiply.'
  difficulty: 3
---

## All that came before {#prefix-accumulation}
<!-- locator: Idea 1 -->
<!-- concept: prefix-accumulation -->
<!-- level: beginner -->

You have a long receipt. For each line you want to know how much was spent *before* it.

You could add up all lines above, again and again. For line 40 that is 39 numbers, and for line 41 it is 40 numbers, nearly all the same as before.

Better: keep a **running total**. Start with 0. At each line, first write the total beside it, and then add the price of the line. Now go to the next line.

For the prices 4, 7, 2, 5 you write 0, 4, 11, 13. At the end your total is 18.

Look at the first number. Nothing stands before the first line, so it gets 0.

The clue in the question: "everything before", "so far" or "up to here", asked for *every* place.

<!-- level: intermediate -->

The running total on the receipt is one variable that moves from left to right. A result that covers everything up to a place is called a **prefix** result.

```python
def before_each(costs):
    result = []
    running = 0
    for cost in costs:
        result.append(running)
        running += cost
    return result
```

For 4, 7, 2, 5:

- cost 4: write 0, then `running` is 4
- cost 7: write 4, then `running` is 11
- cost 2: write 11, then `running` is 13
- cost 5: write 13, then `running` is 18

The order of the two lines decides what you get. Write first, and the current cost is **left out**. Add first, and it is **counted**: 4, 11, 13, 18.

It works with more than sums. The largest item so far, the number of items so far or a product are built in the same way: old result, one new item, new result.

<!-- level: advanced -->

Adding up again for each line takes 0 + 1 + ... + (n - 1) = n(n - 1)/2 additions, which is O(n²). The running total needs one addition for each line, O(n). The result list has n entries. If you need each value only once, while you walk, you do not even need the list.

What must an operation offer? You must be able to get the result for i + 1 items from the result for i items and the next item. Sum, product, minimum, maximum and "all different so far" can do this, the last one with a set as its state.

The start value is the result for *no* items. It must change nothing: 0 for a sum, 1 for a product. For a maximum it must be smaller than every item, such as `float("-inf")`. If you start with 0, a list of negative numbers gives a wrong maximum.

In Python, `itertools.accumulate` gives the running results with the current item counted.


## What is still to come? {#suffix-accumulation}
<!-- locator: Idea 2 -->
<!-- concept: suffix-accumulation -->
<!-- level: beginner -->

Now you want to know, for each line of the receipt, how much is spent *below* it.

Turn the work around. Start at the **last** line. Below it is nothing, so write 0. Then add its price to your running total and go one line *up*.

For the prices 4, 7, 2, 5, from the bottom:

- beside 5 write 0
- beside 2 write 5
- beside 7 write 7
- beside 4 write 14

Read from the top, the column says 14, 7, 5, 0.

It is the same method as before. Only the direction is new. You walk towards the start, because each number builds on the one *below* it.

<!-- level: intermediate -->

Walking up the receipt gives a **suffix** result: what lies to the right of each place.

```python
def after_each(costs):
    result = [0] * len(costs)
    running = 0
    for i in range(len(costs) - 1, -1, -1):
        result[i] = running
        running += costs[i]
    return result
```

For 4, 7, 2, 5:

- i = 3: write 0, then `running` is 5
- i = 2: write 5, then `running` is 7
- i = 1: write 7, then `running` is 14
- i = 0: write 14, then `running` is 18

The `range` has three parts. It **starts** at the last place, `len(costs) - 1`. It **stops before** -1, so place 0 is still visited. It **steps** by -1. With 0 as the second part, the first line would be forgotten.

The list is created first with zeros, so that each place can be filled from the back.

<!-- level: advanced -->

For sums there is a shortcut. What lies below a line is the total, minus what lies above, minus the line itself. For 7 in 4, 7, 2, 5 that is 18 - 4 - 7 = 7. So one walk from the left is enough once the total is known.

The shortcut needs an operation that can be **undone**. A sum can be undone by subtracting. A maximum cannot. If the largest item of the whole list is 9 and the largest item above is 9, you do not know what is below. Then you need the walk from the right.

Look at the invariant: at the start of each round, `running` holds the result of all places *after* i. It is true for the last place, where nothing follows. Each round adds place i and then moves to i - 1. So every place gets exactly what lies behind it.

The cost is the same as from the left: O(n) time, and O(n) memory for the results.


## Both sides at once {#two-pass-combination}
<!-- locator: Idea 3 -->
<!-- concept: two-pass-combination -->
<!-- level: beginner -->

For each line of the receipt you want the cost of *all other* lines.

You have two notes beside each line: what lies above it, and what lies below it. Together that is everything except the line itself. So add the two notes.

For the prices 4, 7, 2, 5:

- above: 0, 4, 11, 13
- below: 14, 7, 5, 0
- together: 14, 11, 16, 13

Check the first line: 7 + 2 + 5 = 14. That is right.

You do not need two columns on paper. Walk down once and write what lies above. Walk up once and add what lies below to the *same* number.

With products it works in the same way, but you multiply. Your running number then starts with 1.

<!-- level: intermediate -->

Two walks over the receipt fill one list. Here each place gets the **product** of all other factors:

```python
def without_each(factors):
    result = []
    left = 1
    for factor in factors:
        result.append(left)
        left *= factor
    right = 1
    for i in range(len(factors) - 1, -1, -1):
        result[i] *= right
        right *= factors[i]
    return result
```

For 2, 5, 3, the first walk writes 1, 2, 10. The second walk goes backwards:

- i = 2: 10 × 1 = 10, then `right` is 3
- i = 1: 2 × 3 = 6, then `right` is 15
- i = 0: 1 × 15 = 15, then `right` is 30

The result is 15, 6, 10.

Note `*=` in the second walk. The place already holds the left product, and `=` would throw it away. As before, use `right` first and multiply afterwards. Otherwise the factor of the place itself gets in.

<!-- level: advanced -->

Every other place lies either left of i or right of i, and no place lies on both sides. So the two parts cover all others exactly once, and place i is in neither.

The time is O(n) for two walks. Beyond the result list you need two numbers, `left` and `right`: O(1) extra memory. Two separate lists would also be right, with O(n) extra.

Why not divide the whole product by each factor? With a 0 in the list, the whole product is 0, and `0 / 0` raises a `ZeroDivisionError`. Two walks need no special case. For 3, 0, 5 they give 0, 15, 0. With two zeros, every result is 0. In Python, `/` also gives a `float`, which cannot hold every large whole number exactly.

**Where the picture breaks down:** on a receipt you can subtract a line from the total, so two walks look like too much work. They pay off when nothing can be undone: with zeros in a product, or when you need the largest item on the left and the largest on the right.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [accumulate](https://docs.python.org/3/library/itertools.html#itertools.accumulate), in the Python documentation: running totals, products and maxima.
- [The range function](https://docs.python.org/3/tutorial/controlflow.html#the-range-function), in the Python tutorial: start, stop and step.
- On LeetCode: Product of Array Except Self.
