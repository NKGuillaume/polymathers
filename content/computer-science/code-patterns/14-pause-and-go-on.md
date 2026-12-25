---
slug: pause-and-go-on
title: Pause and go on
objectives:
- Save state on a stack, and take it back when the inner work is done
- Work out a calculation in postfix order with a stack
- Put the two numbers on the correct sides of a sign
concepts:
- stack-with-saved-state
- postfix-evaluation
- operand-order
exercises:
- key: stack-with-saved-state-do-1-reason
  concept: stack-with-saved-state
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You are working out a sum inside a sum inside a sum. Two slips lie on the desk: "30 so far" at the bottom
    and "12 so far" on top of it. The innermost sum is finished, and its result is 5. What is the next number that
    you work out?'
  options:
  - text: 30 + 5 = 35
    note: The 30 lies at the bottom. Its turn comes when the middle sum is finished.
  - text: 30 + 12 + 5 = 47
    note: The middle sum may have more lines. The 30 has to wait until all of them are added.
  - text: 12 + 5 = 17
    correct: true
  reference_answer: The slip on top belongs to the sum that was paused last. You go on there, and the slip with the
    30 stays on the desk.
  difficulty: 1
- key: stack-with-saved-state-do-2-reason
  concept: stack-with-saved-state
  kind: check
  dimension: application
  format: blanks
  prompt: Offers lie on a pile. Beside each offer you note the lowest price in the pile at the moment when it is laid
    down. Finish the trace.
  text: |-
    The offer 12 comes. The note beside it is 12.
    The offer 15 comes. The note beside it is {{12}}
    The offer 6 comes. The note beside it is {{6}}
    The top offer is taken away. Now the offer {{15}} is on top, and its note still says 12.
    The top offer is taken away again. The number of offers left is {{1}}
  decoys:
  - '2'
  replies:
  - piece: '15'
    gap: 1
    note: Under the 15 lies a cheaper offer.
  - piece: '12'
    gap: 3
    note: The 12 lies at the bottom. Which offer came just before the 6?
  - piece: '2'
    gap: 4
    note: Three offers came, and two were taken away.
  reference_answer: The note beside the 15 was written before the 6 came. So it is right again as soon as the 6 is
    gone.
  difficulty: 2
- key: stack-with-saved-state-do-3-rebuild
  concept: stack-with-saved-state
  kind: check
  dimension: application
  format: order
  prompt: |-
    A move is a price that goes on the pile, or `"back"`, which takes the top price away. After each move, note the lowest price in the pile, or `None` if the pile is empty. Return all notes.

    Example: `lowest_after([30, 20, 25, "back", "back"])` returns `[30, 20, 20, 20, 30]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def lowest_after(moves):
        pile, answers = [], []
  - '    for move in moves:'
  - |2-
            if move == "back":
                pile.pop()
  - |2-
            else:
                lowest = min(move, pile[-1][1]) if pile else move
                pile.append((move, lowest))
  - '        answers.append(pile[-1][1] if pile else None)'
  - '    return answers'
  decoys:
  - |2-
            else:
                pile.append((move, move))
  - '        answers.append(pile[-1][0] if pile else None)'
  replies:
  - piece: |2-
              else:
                  pile.append((move, move))
    note: This notes only the new price and forgets what lies below. `lowest_after([2, 5])` returns `[2, 5]`.
  - piece: '        answers.append(pile[-1][0] if pile else None)'
    note: This gives the top price itself and not the note beside it. `lowest_after([2, 5])` returns `[2, 5]`.
  reference_answer: Each price is stored together with the lowest price at that moment. After a "back", the pair on
    top has the right answer ready.
  difficulty: 3
- key: stack-with-saved-state-do-4-reason
  concept: stack-with-saved-state
  kind: check
  dimension: comprehension
  format: choice
  prompt: A developer keeps the lowest price of the pile in one variable. It gets smaller when a cheaper offer comes,
    and a "back" does not change it. After which moves is it wrong?
  options:
  - text: 25, 10, back
    correct: true
  - text: 10, 25, back
    note: The 25 leaves, and the lowest price is still 10. The variable says 10 too.
  - text: 10, 10, back
    note: One 10 leaves, and the other one is still there. The variable is right.
  reference_answer: After the "back" only the 25 is left, but the variable still says 10. The old state was overwritten,
    and nobody saved it.
  difficulty: 2
- key: postfix-evaluation-do-1-reason
  concept: postfix-evaluation
  kind: check
  dimension: comprehension
  format: choice
  prompt: In the card game, number cards go on the pile. A sign card takes the two top cards and lays down the result.
    The cards 5, 1, 2 and + have been played. What lies on the pile?
  options:
  - text: Only 8
    note: The + takes two cards. The 5 lies below them and stays.
  - text: 5 and 3
    correct: true
  - text: 5, 1, 2 and 3
    note: The two cards that were added leave the pile.
  reference_answer: The + takes the 2 and the 1 and lays down 3. The 5 still waits for a sign of its own.
  difficulty: 1
- key: postfix-evaluation-do-2-reason
  concept: postfix-evaluation
  kind: check
  dimension: application
  format: blanks
  prompt: The cards 4, 3, 2, ×, + are played. Numbers go on the pile. A sign takes the two top cards and lays down
    the result. Finish the trace.
  text: |-
    After three cards the pile is 4, 3, 2 with the 2 on top.
    The × takes {{3 and 2}} and lays down {{6}}
    The + takes the last two cards and lays down {{10}}
    In school writing this is {{4 + 3 × 2}}
  decoys:
  - 4 and 3
  - '14'
  - (4 + 3) × 2
  replies:
  - piece: 4 and 3
    gap: 1
    note: A sign takes the cards from the top. The 4 lies at the bottom.
  - piece: '14'
    gap: 3
    note: That is (4 + 3) × 2. Which sign was played first?
  - piece: (4 + 3) × 2
    gap: 4
    note: Then the + would have to work before the ×. Here the × is played first.
  reference_answer: The 4 came first, but it has to wait until the product is finished.
  difficulty: 2
- key: postfix-evaluation-do-3-rebuild
  concept: postfix-evaluation
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Work out the cards. Every card is a number, `"+"` or `"*"`, and the row of cards is valid.

    Example: `work_out([5, 2, 1, "+", "*", 4, "+"])` returns `19`.
  code: true
  text: |-
    def work_out(cards):
        pile = []
        for card in cards:
            if card == "+":
                pile.append({{pile.pop() + pile.pop()}})
            elif card == "*":
                pile.append({{pile.pop() * pile.pop()}})
            else:
                {{pile.append(card)}}
        return pile[0]
  decoys:
  - pile[-1] + pile[-2]
  - pile = [card]
  replies:
  - piece: pile[-1] + pile[-2]
    gap: 1
    note: The two cards are added, but they stay on the pile. `work_out([1, 2, "+"])` returns `1`, the card at the
      bottom.
  - piece: pile = [card]
    gap: 3
    note: This throws away the numbers that were waiting. `work_out([1, 2, "+"])` stops with an `IndexError`.
  reference_answer: A sign takes two cards off and puts one back. A number is only put down.
  difficulty: 2
- key: postfix-evaluation-do-4-reason
  concept: postfix-evaluation
  kind: check
  dimension: comprehension
  format: choice
  prompt: Number cards go on the pile, and a sign takes two cards and lays down one. Which row of cards cannot be
    played to the end?
  options:
  - text: 3, 4, +, 5, +
    note: After 3 + 4 the pile holds 7. Then the 5 comes, and the last + finds two cards.
  - text: 3, +, 4, 5, +
    correct: true
  - text: 3, 4, 5, +, +
    note: The first + makes 9 out of 4 and 5. The second one finds 3 and 9.
  reference_answer: When the first + comes, only the 3 lies on the pile. All three rows have the same cards, so counting
    numbers and signs is not enough.
  difficulty: 2
- key: operand-order-do-1-reason
  concept: operand-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: A friend reads out "twelve, three, divided by". You lay 12 on the table and 3 on top of it. Then you take
    up both cards, the top one first. Which calculation did your friend mean?
  options:
  - text: 12 ÷ 3 = 4
    correct: true
  - text: 3 ÷ 12 = 0.25
    note: That is the order in which the cards come to your hand. In which order were they read out?
  - text: 12 × 3 = 36
    note: The numbers are right, but the sign that was read out is another one.
  reference_answer: The 3 comes to your hand first, but it was read out last. So it belongs to the right of the sign.
  difficulty: 1
- key: operand-order-do-2-reason
  concept: operand-order
  kind: check
  dimension: application
  format: blanks
  prompt: The cards 10, 6, 4, -, ÷ are played. The card that is taken first goes to the right of the sign. Finish
    the trace.
  text: |-
    After three cards the pile is 10, 6, 4 with the 4 on top.
    The minus takes the {{4}} first. The card for the left side is the {{6}}
    The result {{2}} goes on the pile.
    For the ÷ the card on the left side is the {{10}} and the result is {{5}}
  decoys:
  - '-2'
  - '0.2'
  replies:
  - piece: '-2'
    gap: 3
    note: That is 4 - 6. The card that is taken first goes to the right.
  - piece: '0.2'
    gap: 5
    note: That is 2 ÷ 10. Which of the two cards lay deeper in the pile?
  reference_answer: 6 - 4 = 2, and then 10 ÷ 2 = 5. In school writing this is 10 ÷ (6 - 4).
  difficulty: 2
- key: operand-order-do-3-rebuild
  concept: operand-order
  kind: check
  dimension: application
  format: fix
  prompt: This function should work out cards with numbers and `"-"`. `work_out([20, 5, "-"])` should return `15`,
    but returns `-15`. The names `left` and `right` say on which side of the minus a number stands. Find the line
    to fix.
  code: true
  lines:
  - 'def work_out(cards):'
  - '    pile = []'
  - '    for card in cards:'
  - '        if card == "-":'
  - '            left, right = pile.pop(), pile.pop()'
  - '            card = left - right'
  - '        pile.append(card)'
  - '    return pile[0]'
  wrong: 4
  fix: '            right, left = pile.pop(), pile.pop()'
  decoys:
  - '            right, left = pile.pop(), pile[-1]'
  - '            left, right = pile.pop(0), pile.pop()'
  replies:
  - piece: '            right, left = pile.pop(), pile[-1]'
    note: The left card is read, but it stays on the pile. `work_out([9, 4, "-"])` returns `9`.
  - piece: '            left, right = pile.pop(0), pile.pop()'
    note: This takes one card from the bottom, but that card has to wait. `work_out([9, 4, 1, "-", "-"])` returns
      `-4`.
  reference_answer: The first `pop` gives the card that was played last. It stands on the right of the minus.
  difficulty: 2
- key: operand-order-do-4-reason
  concept: operand-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: A developer may have mixed up the two sides of the minus in a card program. Which test shows it?
  options:
  - text: 8, 8, -
    note: The result is 0 on both sides. The mistake stays hidden.
  - text: 3, 8, +
    note: For a sum the order does not matter, and the minus is not tested at all.
  - text: 3, 8, -
    correct: true
  reference_answer: The right result is 3 - 8 = -5. The wrong program gives 5. You need two different numbers and
    a sign for which the order counts.
  difficulty: 2
- key: stack-with-saved-state-recall-1-recognise
  concept: stack-with-saved-state
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does it help to save a note beside each item on a stack?
  options:
  - text: When an old state must come back after a pop
    correct: true
  - text: When the items on the stack have to be sorted
    note: A stack keeps the order in which the items came.
  - text: When the oldest item has to leave first
    note: That is a queue. On a stack the newest item leaves first.
  reference_answer: The note was right when the item was pushed. When the item is on top again, the same items lie
    below it, so the note is right again.
  difficulty: 1
- key: stack-with-saved-state-recall-2-reason
  concept: stack-with-saved-state
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Each item on a stack is stored with the lowest value at the moment of its push. Later, other items come
    and go above it. Why is its note still right when it is on top again?
  options:
  - text: Its note is updated each time an item comes
    note: No note is ever changed. Why is that not needed?
  - text: The items above it were all larger than it
    note: They may have been smaller. They are gone now, so they do not count.
  - text: Nothing below it has changed in the meantime
    correct: true
  reference_answer: On a stack you can only change the top. The items under a stored item stay as they are, so a fact
    about them stays true.
  difficulty: 2
- key: stack-with-saved-state-solve-1-transfer
  concept: stack-with-saved-state
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A shopping list has packs inside packs. Each line is a pair:

    - `("item", 5)` adds 5 dollars to the present sum.
    - `("open", 0)` begins a pack, with a sum of its own.
    - `("close", 3)` ends this pack. You buy the pack 3 times, so 3 times its sum is added to the sum around it.

    Return the sum of the whole list. Example: `list_total([("item", 4), ("open", 0), ("item", 2), ("item", 1), ("close", 3)])` returns `13`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - paused += [total]
    - paused.extend([total])
    - paused = paused + [total]
  - - total *= 0
    - total -= total
  - - paused.pop() + total * number
    - number * total + paused.pop()
    - total * number + paused.pop()
    - paused.pop() + (number * total)
    - paused.pop() + (total * number)
    - (number * total) + paused.pop()
    - (total * number) + paused.pop()
  text: |-
    def list_total(lines):
        total, paused = 0, []
        for kind, number in lines:
            if kind == "item":
                total += number
            elif kind == "open":
                {{paused.append(total)}}
                {{total = 0}}
            else:
                total = {{paused.pop() + number * total}}
        return total
  decoys:
  - paused.append(number)
  - total = number
  - (paused.pop() + total) * number
  replies:
  - piece: paused.append(number)
    gap: 1
    note: 'This saves the number of the line and not the sum so far. `list_total([("item", 5), ("open", 0), ("item",
      2), ("close", 1)])` returns `2`: the 5 is lost.'
  - piece: total = number
    gap: 2
    note: A new pack begins with an empty sum. `list_total([("open", 1), ("item", 2), ("close", 1)])` returns `3`.
  - piece: (paused.pop() + total) * number
    gap: 3
    note: Only the pack is bought several times, and not what came before it. `list_total([("item", 5), ("open", 0),
      ("item", 2), ("close", 3)])` returns `21`.
  reference_answer: At "open" the sum so far goes on the stack, and a new sum begins. At "close" the finished pack
    is added to the sum that was paused last.
  difficulty: 4
- key: stack-with-saved-state-solve-2-rebuild
  concept: stack-with-saved-state
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Boxes are stacked on a trolley. A move is the weight of a new box, or `"back"`, which takes the top box
    away. After each move the function should note the weight of the heaviest box on the trolley, or 0 if it is empty.
    `heaviest_after([8, 3, "back"])` should return `[8, 8, 8]`, but returns `[8, 3, 8]`. Find the line to fix.
  code: true
  lines:
  - 'def heaviest_after(moves):'
  - '    pile, answers = [(0, 0)], []'
  - '    for move in moves:'
  - |2-
            if move == "back":
                pile.pop()
  - |2-
            else:
                pile.append((move, move))
  - '        answers.append(pile[-1][1])'
  - '    return answers'
  wrong: 4
  fix: |2-
            else:
                pile.append((move, max(move, pile[-1][1])))
  decoys:
  - |2-
            else:
                pile.append((move, max(move, pile[-1][0])))
  - |2-
            else:
                pile.append((move, pile[-1][1]))
  replies:
  - piece: |2-
              else:
                  pile.append((move, max(move, pile[-1][0])))
    note: 'This looks at the weight of the box below, and not at its note. `heaviest_after([9, 2, 4])` returns `[9,
      9, 4]`: the 9 at the bottom is forgotten.'
  - piece: |2-
              else:
                  pile.append((move, pile[-1][1]))
    note: The new box itself does not count here. `heaviest_after([5])` returns `[0]`.
  reference_answer: The note must cover the new box and all boxes below it. The note of the box below already covers
    the rest.
  difficulty: 3
- key: stack-with-saved-state-solve-3-reason
  concept: stack-with-saved-state
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You store one extra number beside each item when you push it on a stack. It must still be right whenever
    this item is on top again. Which number fits?
  options:
  - text: The number of items that will be pushed after it
    note: Nobody knows that at the moment of the push.
  - text: The sum of the item and all items below it
    correct: true
  - text: The lowest value that the stack has ever held
    note: After the push, a lower value may come and go. Then the number is out of date.
  reference_answer: The number may depend only on the item and what lies below it, because this part cannot change
    while the item is on the stack.
  difficulty: 3
- key: postfix-evaluation-recall-1-rebuild
  concept: postfix-evaluation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Cards in postfix order are worked out with a stack. What does a sign such as + do?
  options:
  - text: It goes on the stack and waits for two values
    note: Only numbers wait on the stack. The two values are there already.
  - text: It adds up all the values on the stack
    note: Values further down belong to calculations that are paused.
  - text: It takes two values off and pushes the result
    correct: true
  reference_answer: The two values that were finished last are on top. The result takes their place and may become
    part of the next step.
  difficulty: 1
- key: postfix-evaluation-recall-2-reason
  concept: postfix-evaluation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You have worked out a valid row of postfix cards with a stack. What lies on the stack at the end?
  options:
  - text: One value, the result
    correct: true
  - text: Nothing, as each sign takes two values
    note: Each sign also puts one value back.
  - text: As many values as there were signs
    note: Each sign makes the stack one value shorter. A valid row has one number more than signs.
  reference_answer: n numbers and n - 1 signs leave exactly one value. If more are left, a sign is missing.
  difficulty: 1
- key: postfix-evaluation-solve-1-rebuild
  concept: postfix-evaluation
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return `True` if the cards can be played to the end: each sign finds two values on the pile, and one value is left at the end. Cards are numbers, `"+"` and `"*"`. You need no pile here, only its height.

    Example: `playable([1, 2, "+", "+", 3])` returns `False`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def playable(cards):
        height = 0
  - '    for card in cards:'
  - '        height += -1 if card in ("+", "*") else 1'
  - |2-
            if height < 1:
                return False
  - '    return height == 1'
  decoys:
  - |2-
            if height < 0:
                return False
  - '    return height >= 1'
  replies:
  - piece: |2-
              if height < 0:
                  return False
    note: With the height 0 after a sign, that sign has found only one value. `playable([1, "+", 2])` returns `True`.
  - piece: '    return height >= 1'
    note: Two values are left, and a sign is missing. `playable([1, 2])` returns `True`.
  reference_answer: A number makes the pile one higher. A sign takes two and gives one, so it makes the pile one lower.
    If the height falls below 1, a sign found fewer than two values.
  difficulty: 3
- key: postfix-evaluation-solve-2-transfer
  concept: postfix-evaluation
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: A travel plan is a list of prices and words. `"and"` stands for doing the last two parts, so their prices
    are added. `"or"` stands for choosing between the last two parts, and the cheaper one is taken. `plan_price([4,
    9, 2, "or", "and"])` should return `6`, but returns `4`. Find the line to fix.
  code: true
  lines:
  - |-
    def plan_price(plan):
        pile = []
  - '    for step in plan:'
  - |2-
            if step == "and":
                step = pile.pop() + pile.pop()
  - |2-
            elif step == "or":
                step = min(pile)
  - '        pile.append(step)'
  - '    return pile[-1]'
  wrong: 3
  fix: |2-
            elif step == "or":
                step = min(pile.pop(), pile.pop())
  decoys:
  - |2-
            elif step == "or":
                step = min(pile.pop(), pile[-1])
  - |2-
            elif step == "or":
                step = max(pile.pop(), pile.pop())
  replies:
  - piece: |2-
              elif step == "or":
                  step = min(pile.pop(), pile[-1])
    note: Only one of the two parts leaves the pile. `plan_price([1, 5, 2, "or", "and"])` returns `7`.
  - piece: |2-
              elif step == "or":
                  step = max(pile.pop(), pile.pop())
    note: This takes the dearer part. `plan_price([3, 5, "or"])` returns `5`.
  reference_answer: Like every sign, "or" takes the two last parts off the pile and puts one result back. The parts
    below are paused and must not be touched.
  difficulty: 3
- key: postfix-evaluation-solve-3-reason
  concept: postfix-evaluation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Work out these cards in postfix order: 2, 3, +, 4, 1, +, ×. Each sign takes the last two values and puts
    back the result. What is the result?'
  answer: 25
  tolerance: 0
  reference_answer: '2 + 3 = 5 waits on the stack while 4 + 1 = 5 is worked out. Then 5 × 5 = 25. In school writing:
    (2 + 3) × (4 + 1).'
  difficulty: 2
- key: operand-order-recall-1-rebuild
  concept: operand-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A minus sign comes in a row of postfix cards. You take two values off the stack. Where does the first one
    go?
  options:
  - text: To the left of the minus
    note: The first value you take is the one that was pushed last. Where was it in the row of cards?
  - text: To the right of the minus
    correct: true
  - text: It does not matter where
    note: That is true for + and ×. Compare 9 - 2 with 2 - 9.
  reference_answer: The stack turns the order around. The value that was pushed last is taken first, and it stands
    on the right.
  difficulty: 1
- key: operand-order-recall-2-reason
  concept: operand-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a program with swapped operands often pass its first tests?
  options:
  - text: For small numbers both orders give the same result
    note: 5 - 3 and 3 - 5 are small numbers. Are the results equal?
  - text: For + and × both orders give the same result
    correct: true
  - text: For short rows of cards the stack is not used
    note: Even the row 5, 3, - goes through the stack.
  reference_answer: Only a sign such as - or ÷ with two different values shows the mistake.
  difficulty: 1
- key: operand-order-solve-1-transfer
  concept: operand-order
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A program builds a text from steps. A normal step is a piece of text. `"join"` takes the last two texts and joins them, the earlier one first. `"swap"` takes the last two texts and puts them back in the other order.

    Example: `build_text(["note", "foot", "swap", "join"])` returns `"footnote"`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - '"".join([first, second])'
    - '"".join((first, second))'
    - (first + second)
  - - (second, first)
    - '[second] + [first]'
    - second, first
  - - pile += [step]
    - pile.extend([step])
    - pile = pile + [step]
  text: |-
    def build_text(steps):
        pile = []
        for step in steps:
            if step in ("join", "swap"):
                second, first = pile.pop(), pile.pop()
                if step == "join":
                    pile.append({{first + second}})
                else:
                    pile += {{[second, first]}}
            else:
                {{pile.append(step)}}
        return pile[0]
  decoys:
  - second + first
  - '[first, second]'
  - pile.append(first)
  replies:
  - piece: second + first
    gap: 1
    note: This puts the later text in front. `build_text(["a", "b", "join"])` returns `"ba"`.
  - piece: '[first, second]'
    gap: 2
    note: This puts both texts back as they were. `build_text(["a", "b", "swap", "join"])` returns `"ab"`.
  - piece: pile.append(first)
    gap: 3
    note: There is no `first` yet when a normal step comes. `build_text(["a"])` stops with an `UnboundLocalError`.
  reference_answer: The text on top came second. To join, it goes behind the other one. To swap, it goes back first,
    so that the earlier text ends on top.
  difficulty: 4
- key: operand-order-solve-2-rebuild
  concept: operand-order
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Work out the cards. Every card is a number, `"-"` or `"*"`, and the row of cards is valid.

    Example: `work_out([2, 9, 4, "-", "*"])` returns `10`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def work_out(cards):
        pile = []
  - '    for card in cards:'
  - |2-
            if card in ("-", "*"):
                right = pile.pop()
                left = pile.pop()
  - '            pile.append(left - right if card == "-" else left * right)'
  - |2-
            else:
                pile.append(card)
  - '    return pile[0]'
  decoys:
  - |2-
            if card in ("-", "*"):
                left = pile.pop()
                right = pile.pop()
  - '            pile = [left - right if card == "-" else left * right]'
  replies:
  - piece: |2-
              if card in ("-", "*"):
                  left = pile.pop()
                  right = pile.pop()
    note: The first card taken is the last one played, so it is not the left one. `work_out([9, 4, "-"])` returns
      `-5`.
  - piece: '            pile = [left - right if card == "-" else left * right]'
    note: This throws away the values that are still waiting. `work_out([2, 9, 4, "-", "*"])` stops with an `IndexError`.
  reference_answer: The first `pop` gives the right side. The result goes on top of the values that are still waiting.
  difficulty: 3
- key: operand-order-solve-3-reason
  concept: operand-order
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A task says: "Work out the cards. Cut the result of a division towards zero." A developer writes `left
    // right` in Python. For which cards is the result wrong?'
  options:
  - text: -7, 2, ÷
    correct: true
  - text: 7, 2, ÷
    note: '`7 // 2` is 3, and 3.5 cut towards zero is 3 as well.'
  - text: -8, 2, ÷
    note: This division has no rest, so nothing is rounded. Both ways give -4.
  reference_answer: -7 ÷ 2 is -3.5. Cut towards zero, that is -3. But `//` rounds down and gives -4. So the slip needs
    a negative result with a rest.
  difficulty: 3
- key: postfix-evaluation-connect-1-recognise
  concept: postfix-evaluation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program checks nested brackets with a stack. Another one works out postfix cards with a stack. What do
    the two have in common?
  options:
  - text: The stack has to be empty at the very end
    note: 'For the brackets that is right. For the cards, one value is left: the result.'
  - text: The stack holds only the signs of the input
    note: With the cards, the signs never go on the stack. The numbers do.
  - text: The newest open thing is always needed first
    correct: true
  reference_answer: In both cases something is left open and picked up later, and what was left last is picked up
    first. This is why a stack fits.
  difficulty: 2
- key: stack-with-saved-state-connect-1-reason
  concept: stack-with-saved-state
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A stack can always tell its lowest value, because each item stores the lowest value at the moment of its
    push. A window over a list drops its oldest item at each step. Why does the same trick fail for the window?
  options:
  - text: The stored value may come from an item that has left
    correct: true
  - text: The window would need more than one pass over the list
    note: It still reads each item once. Look at which item leaves first.
  - text: The lowest value of a window can never change
    note: It changes often, for example when the lowest item leaves.
  reference_answer: On a stack, everything below an item is still there when the item is on top. In a window, the
    older items leave first, and the stored value may be one of them.
  difficulty: 4
- key: stack-with-saved-state-distinguish-1
  concept: stack-with-saved-state
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Beside the pile of offers, a second stack holds the lowest prices. After `"back"`, its top is removed if it equals
    the removed offer. One version pushes a new price there if it is `<=` the top, another only if it is `<`. The moves are
    9, 4, 4, back.
  text: 'The number of offers left is {{2}}.

    With `<=`, the top of the second stack is {{4}}.

    With `<`, the top is {{9}}, which is wrong.'
  decoys:
  - '3'
  - '5'
  replies:
  - piece: '3'
    gap: 1
    note: Three offers were made and `back` took one of them away.
  - piece: '5'
    gap: 2
    note: The second stack only ever holds prices that were offered.
  reference_answer: With `<`, the two equal offers share one note, and removing either of them takes it away. Each equal lowest
    price needs a note of its own.
  difficulty: 3
- key: postfix-evaluation-distinguish-1
  concept: postfix-evaluation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: The cards 8, 2, 3, +, × are played, one at a time. A sign takes the two cards that were put down last. Put the piles
    in the order in which they appear, with the top on the right. One pile never appears.
  items:
  - The pile holds 8
  - The pile holds 8 2
  - The pile holds 8 2 3
  - The pile holds 8 5
  - The pile holds 40
  decoys:
  - The pile holds 3 10
  replies:
  - piece: The pile holds 3 10
    note: This comes from adding 8 and 2, the two oldest cards. A sign takes the two newest.
  reference_answer: 8, then 8 2, then 8 2 3, then 8 5 after the +, then 40 after the ×. The 8 waits at the bottom until the
    sum above it is finished.
  difficulty: 3
- key: operand-order-distinguish-1
  concept: operand-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A program takes `left = pile.pop()` first and `right = pile.pop()` second, then works out `left - right` or `left
    * right`. What does it get for the cards 20, 2, 3, ×, -? Give the program's result, not the right one.
  answer: -14
  tolerance: 0
  unit: ''
  reference_answer: 'The × takes 3 and 2 and gives 6, which is right in either order. The - then takes 6 as `left` and 20
    as `right`: 6 - 20 = -14. The right result is 14. Only the minus shows the mistake.'
  difficulty: 3
---

## Leave a note, then go on {#stack-with-saved-state}
<!-- locator: Idea 1 -->
<!-- concept: stack-with-saved-state -->
<!-- level: beginner -->

You add up what a party will cost. So far you have 40 dollars. The next line of your plan says "cake", and the cake has a sum of its own: flour, eggs and cream.

You write "40" on a slip and lay it on the desk. Then you begin again at 0 and work out the cake: 18 dollars. Now you take the slip back and go on where you stopped: 40 + 18 = 58.

It can go deeper. Perhaps the cream has a sum of its own too. Then a second slip goes on top of the first. When a small sum is finished, the slip **on top** is the one you need.

What the parts stand for:

- a slip is **saved state**: all that you need to go on later
- the pile of slips is a **stack**
- taking a slip back is a **pop**

The clue: something is interrupted, and later it goes on **exactly as it was**.

<!-- level: intermediate -->

A slip can hold any state, for example the lowest price so far. Offers for a bike lie on a pile. You want to know the lowest price in the pile at any moment, also after the top offer is gone. So each offer keeps a second number beside it: the lowest price in the pile when it was laid down.

```python
def lowest_after(moves):
    pile, answers = [], []
    for move in moves:
        if move == "back":
            pile.pop()
        else:
            lowest = min(move, pile[-1][1]) if pile else move
            pile.append((move, lowest))
        answers.append(pile[-1][1] if pile else None)
    return answers
```

For the moves 30, 20, 25, back, back:

- 30 comes: store (30, 30)
- 20 comes: store (20, 20)
- 25 comes: store (25, 20). The lowest price is 20.
- back: (20, 20) is on top. The lowest price is still 20.
- back: (30, 30) is on top. The lowest price is 30 again.

A single variable `lowest` would have forgotten the 30 when the 20 came.

<!-- level: advanced -->

Why is the saved number still right after many moves? As long as an item lies on the stack, **nothing below it can change**. The lowest price of the item and all below it is therefore fixed at the moment of the push. When the item is on top again, exactly these items are left.

This holds for every fact that depends only on the item and what lies below it: the minimum, the maximum, the sum, the number of items. Each push needs one comparison, so every operation takes O(1) time. The price is O(n) extra memory.

A second stack that holds only new lowest prices can save memory. It must also store a price that is **equal** to the lowest. Otherwise the first of two equal prices takes the note away with it.

A function call works in the same way. Its local variables stay in a frame on the call stack while the inner call runs, and they are there again when it returns.


## Numbers wait, signs work {#postfix-evaluation}
<!-- locator: Idea 2 -->
<!-- concept: postfix-evaluation -->
<!-- level: beginner -->

You play a card game with a pile. There are two rules:

- A **number card** goes on top of the pile.
- A **sign card** never goes on the pile. It takes the two top cards, works them out, and lays the result on the pile as a new card.

The cards come in this order: 2, 3, 4, +, ×.

After three cards the pile is 2, 3, 4, with the 4 on top. The + takes 3 and 4 and lays down 7. The × takes 2 and 7 and lays down 14. One card is left, and this is the result.

At school you write this as 2 × (3 + 4). The card game needs no brackets, because the order of the cards says it all.

What it stands for: the pile is a **stack**. The way of writing, first the numbers and then the sign, is called **postfix**. The 2 is a calculation on pause: it waits at the bottom until 3 + 4 is finished.

<!-- level: intermediate -->

Each rule of the game becomes one branch of the code:

```python
def work_out(cards):
    pile = []
    for card in cards:
        if card == "+":
            pile.append(pile.pop() + pile.pop())
        elif card == "*":
            pile.append(pile.pop() * pile.pop())
        else:
            pile.append(card)
    return pile[0]
```

For the cards 5, 2, 1, +, *, 4, + the pile looks like this, with the top on the right:

- after 5, 2, 1: the pile is 5, 2, 1
- after +: 5, 3
- after *: 15
- after 4: 15, 4
- after +: 19

In school writing this is 5 × (2 + 1) + 4.

Both cards must **leave** the pile, and the result takes their place. So each sign makes the pile one card shorter. With 4 numbers you need exactly 3 signs to end with one card.

A row of cards is broken if a sign finds fewer than two cards, or if more than one card is left at the end.

<!-- level: advanced -->

Postfix is also called **reverse Polish notation**. It needs no brackets and no rule that × comes before +. Each sign applies to the two results that were finished last, so there is only one way to read it.

A row of cards is valid if the height of the pile is at least 1 after every sign and exactly 1 at the end. For this test you need no pile, only its height: a number adds 1, and a sign takes 1 away.

Each card causes at most two pops and one push, so the time is O(n). The memory is O(n) in the worst case, when all numbers come first.

Many programs work like this inside. A compiler turns `2 * (3 + 4)` into steps for a stack, and a simple machine carries them out. The standard interpreter of Python is such a **stack machine**. The module `dis` shows its steps: values are pushed, and a step such as `BINARY_OP` takes two and pushes the result.


## The first card you take is the right one {#operand-order}
<!-- locator: Idea 3 -->
<!-- concept: operand-order -->
<!-- level: beginner -->

A friend reads a calculation to you, one card at a time: "twenty, five, minus". You lay the 20 on the table, and the 5 on top of it.

Now the minus comes, and you take the two cards. The **5** comes into your hand first, because it is on top. Then comes the 20.

If you write them down in the order in which you took them, you get 5 - 20 = -15. But your friend said the 20 first. They meant 20 - 5 = 15.

So remember where each card belongs:

- the card you take **first** goes to the **right** of the sign
- the card you take **second** goes to the **left**

With plus and times you never notice a mix-up: 5 + 20 is the same as 20 + 5. The first minus shows it.

What it stands for: the two numbers beside a sign are its **operands**. A stack gives them back in reverse order.

<!-- level: intermediate -->

In code, names keep the two cards apart. Take them in two lines, the right one first:

```python
if card == "-":
    right = pile.pop()
    left = pile.pop()
    pile.append(left - right)
```

For the cards 9, 4, 1, -, -:

- the pile is 9, 4, 1
- the first minus: `right` is 1, `left` is 4, and 4 - 1 = 3. The pile is 9, 3.
- the second minus: `right` is 3, `left` is 9, and 9 - 3 = 6

The short form `pile.pop() - pile.pop()` is wrong. Python works out the left side first, so the first card taken stands on the left. It would give 1 - 4 = -3 and then -3 - 9 = -12.

Test such a function with a calculation in which the order matters, and with two **different** numbers. 8, 3, + tells you nothing about the order, and neither does 8, 8, -.

<!-- level: advanced -->

An operation for which `a ∘ b` equals `b ∘ a` is called **commutative**. Addition, multiplication, `min` and `max` of numbers are. Subtraction, division, powers and the joining of texts are not. For these the order of the two pops is part of the result.

The Python reference promises that operands are worked out from left to right. Other languages promise less: in C, the order of two calls in `f() - g()` is not specified. Two separate lines are clear everywhere.

Division hides a second trap. Python's `//` rounds **down**, so `-7 // 2` is -4. In C and Java, integer division cuts towards zero and gives -3. If a task asks for that, `int(left / right)` works for numbers of normal size. For very large integers the detour over a float loses digits.

**Where the picture breaks down:** a player sees both cards and can put them in order again. The program gets one card for each `pop`, and nothing on the card says whether it was meant for the left or the right side. Only the order of the pops tells.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Evaluation order](https://docs.python.org/3/reference/expressions.html#evaluation-order) in the Python language reference.
- [The module `dis`](https://docs.python.org/3/library/dis.html) shows the stack steps of a Python function.
- On LeetCode: Min Stack; Evaluate Reverse Polish Notation.
