---
slug: back-on-the-shelf
title: Back on the shelf
objectives:
- Choose, go on and undo
- List each group only once
- Cut a hopeless branch early
concepts:
- choose-and-undo
- forward-only-picks
- early-pruning
exercises:
- key: choose-and-undo-do-1-reason
  concept: choose-and-undo
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A tray holds bread. A loop puts jam on the tray, writes down what is there, and later puts egg on it
    and writes again. The line that takes the last thing off the tray is missing. What is written the second time?'
  options:
  - text: Bread and egg
    note: This is what was meant. But who took the jam away?
  - text: Bread, jam and egg
    correct: true
  - text: Egg and nothing else
    note: Nothing empties the tray between the two rounds, so the bread is still there too.
  reference_answer: Nothing was taken off, so the jam is still there when the egg arrives.
  difficulty: 1
- key: choose-and-undo-do-2-reason
  concept: choose-and-undo
  kind: check
  dimension: application
  format: blanks
  prompt: A meal is one starter, soup or salad, and then one main dish, rice or pasta. All meals are built on one
    tray, in this order. Finish the trace.
  text: |-
    Put soup, then rice: the first meal is done
    Take off {{rice}}, and put on {{pasta}}: the second meal
    Take off pasta, then take off {{soup}}
    Now put on {{salad}} and go through the main dishes again
    Meals in all: {{4}}
  decoys:
  - '2'
  - '3'
  replies:
  - piece: rice
    gap: 3
    note: The rice has left the tray already. Which dish lies under the main one?
  - piece: '2'
    gap: 5
    note: Each starter can be followed by each main dish.
  reference_answer: Take off in the opposite order of putting on. Two starters times two main dishes give four meals.
  difficulty: 1
- key: choose-and-undo-do-3-rebuild
  concept: choose-and-undo
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `courses` holds one list of dishes for each course. Return all meals with one dish from each course. Each list holds at least one dish.

    Example: `meals([["soup", "salad"], ["rice"]])` returns `[["soup", "rice"], ["salad", "rice"]]`.
  code: true
  text: |-
    def meals(courses):
        found = []
        tray = []
        def fill(step):
            if {{step == len(courses)}}:
                found.append({{tray[:]}})
                return
            for dish in courses[step]:
                tray.append(dish)
                fill({{step + 1}})
                {{tray.pop()}}
        fill(0)
        return found
  decoys:
  - tray
  - step
  - step == len(courses) - 1
  - tray.pop(0)
  replies:
  - piece: tray
    gap: 2
    note: Each entry is then the tray itself, and in the end the tray is empty. `meals([["soup"], ["rice"]])` returns
      `[[]]`.
  - piece: step
    gap: 3
    note: The same course is filled again and again. `meals([["soup"], ["rice"]])` stops with a `RecursionError`.
  - piece: step == len(courses) - 1
    gap: 1
    note: The meal is written down before the last course is chosen. `meals([["soup"], ["rice"]])` returns `[["soup"]]`.
  - piece: tray.pop(0)
    gap: 4
    note: This takes away the first dish, not the one just put on. `meals([["soup"], ["rice", "pasta"]])` returns
      `[["soup", "rice"], ["rice", "pasta"]]`.
  reference_answer: When every course has a dish, keep a copy of the tray. After each deeper call, take off the
    dish that you put on.
  difficulty: 2
- key: choose-and-undo-do-4-reason
  concept: choose-and-undo
  kind: check
  dimension: comprehension
  format: choice
  prompt: A search keeps all its choices in one list, `tray`. Why does it save `tray[:]` when a result is complete,
    and not `tray`?
  options:
  - text: A list cannot be added to another list as it is
    note: It can. Python then stores the list itself, not a picture of it.
  - text: A copy takes less memory than the list itself
    note: A copy takes extra memory. It is made for a different reason.
  - text: The one list goes on changing after it is saved
    correct: true
  reference_answer: '`tray[:]` is a picture of the list at this moment. The list itself is emptied again as the
    search goes back.'
  difficulty: 2
- key: forward-only-picks-do-1-reason
  concept: forward-only-picks
  kind: check
  dimension: comprehension
  format: choice
  prompt: Ada, Ben, Cem and Dua stand in this order. Teams of two are formed, and a second member is only picked
    from those to the right of the first. Ben is first. Who can be second?
  options:
  - text: Ada, Cem or Dua
    note: Ada stands to the left. The team of Ada and Ben was made when Ada was first.
  - text: Cem or Dua
    correct: true
  - text: Cem and nobody else
    note: Anyone further right counts, not only the next one.
  reference_answer: Only those after Ben. So Ada with Ben comes up once, with Ada first.
  difficulty: 1
- key: forward-only-picks-do-2-reason
  concept: forward-only-picks
  kind: check
  dimension: application
  format: blanks
  prompt: Ada, Ben, Cem and Dua stand in this order. For teams of two, the second member is picked from the right
    of the first. Count the teams.
  text: |-
    With Ada first there are {{3}} teams
    With Ben first there are {{2}}
    With Cem first there is {{1}}
    With Dua first there are {{0}}
    Teams in all: {{6}}
  decoys:
  - '4'
  - '12'
  replies:
  - piece: '4'
    gap: 1
    note: Nobody can be in a team with themselves.
  - piece: '12'
    gap: 5
    note: That would count Ada with Ben and Ben with Ada as two teams.
  reference_answer: 3 + 2 + 1 + 0 = 6. Each pair is met once, from its left member.
  difficulty: 1
- key: forward-only-picks-do-3-rebuild
  concept: forward-only-picks
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return all teams of `size` people. Two teams with the same people count as one team. The names are all different, and `size` is at least 1.

    Example: `teams(["A", "B", "C"], 2)` returns `[["A", "B"], ["A", "C"], ["B", "C"]]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def teams(people, size):
        found = []
        team = []
        def pick(start):
            if len(team) == size:
                found.append(team[:])
                return
  - '        for i in range(start, len(people)):'
  - '            team.append(people[i])'
  - |2-
                pick(i + 1)
                team.pop()
  - |2-
        pick(0)
        return found
  decoys:
  - |2-
                pick(start + 1)
                team.pop()
  - '        for i in range(len(people)):'
  replies:
  - piece: |2-
                  pick(start + 1)
                  team.pop()
    note: The next pick does not depend on who was just chosen. `teams(["A", "B", "C"], 2)` returns `[["A", "B"],
      ["A", "C"], ["B", "B"], ["B", "C"], ["C", "B"], ["C", "C"]]`.
  - piece: '        for i in range(len(people)):'
    note: This looks to the left as well, and at the person just chosen. `teams(["A", "B"], 2)` returns `[["A",
      "A"], ["A", "B"], ["B", "A"], ["B", "B"]]`.
  reference_answer: Each pick starts just after the person chosen last. So every team is built in one order only.
  difficulty: 3
- key: forward-only-picks-do-4-reason
  concept: forward-only-picks
  kind: check
  dimension: comprehension
  format: choice
  prompt: After choosing the person at position `i`, the search calls `pick(i + 1)`. Why `i + 1`, and not `start
    + 1`?
  options:
  - text: Only places after the one just chosen may follow
    correct: true
  - text: With start + 1 the last person is never picked
    note: The loop still runs to the end of the list. Think about which places it starts from.
  - text: It saves one addition in each round of the loop
    note: Both are one addition. They give different numbers.
  reference_answer: '`start` is where the loop began. `i` is where it is now, and the next pick must come after
    that.'
  difficulty: 2
- key: early-pruning-do-1-reason
  concept: early-pruning
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You pick snacks that cost exactly 10 euros. The prices are sorted: 3, 4, 8, 9. Your basket holds the
    4, so 6 euros are left. The next snack in line costs 8. What can you leave out now?'
  options:
  - text: The 8, but the 9 may still fit in later
    note: The 9 costs even more than the 8.
  - text: Nothing, as a later snack may make up for it
    note: Prices are all above zero. They can only add to what you spend.
  - text: The 8 and every snack after it
    correct: true
  reference_answer: 8 is more than 6, and all later prices are at least 8. So the loop can stop here.
  difficulty: 1
- key: early-pruning-do-2-reason
  concept: early-pruning
  kind: check
  dimension: application
  format: blanks
  prompt: 'Snacks cost 2, 3, 7 and 8 euros, and a basket must cost exactly 12. Each snack can be bought once. Finish
    this part of the search.'
  text: |-
    Take the 2: {{10}} euros are left
    Take the 3: {{7}} are left
    Take the 7: {{0}} are left, so this basket is kept
    Put the 7 back. The next price is {{8}}, more than 7
    So the loop {{stops}}
  decoys:
  - '9'
  - goes on
  replies:
  - piece: '9'
    gap: 2
    note: Take the 3 away from the 10 that were left.
  - piece: goes on
    gap: 5
    note: The prices are sorted. Can anything after the 8 be cheaper than 7?
  reference_answer: One basket is 2, 3 and 7. When a price is too high, all later ones are too high as well.
  difficulty: 2
- key: early-pruning-do-3-rebuild
  concept: early-pruning
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return all baskets that cost exactly `voucher`. All prices are different and above zero, and each can be bought once.

    Example: `exact_baskets([7, 2, 5, 3], 10)` returns `[[2, 3, 5], [3, 7]]`.
  code: true
  text: |-
    def exact_baskets(prices, voucher):
        prices = sorted(prices)
        found = []
        basket = []
        def shop(start, left):
            if {{left == 0}}:
                found.append(basket[:])
                return
            for i in range(start, len(prices)):
                if {{prices[i] > left}}:
                    break
                basket.append(prices[i])
                shop({{i + 1}}, {{left - prices[i]}})
                basket.pop()
        shop(0, voucher)
        return found
  decoys:
  - prices[i] >= left
  - left - i
  - start + 1
  - left != 0
  replies:
  - piece: prices[i] >= left
    gap: 2
    note: A price that uses up exactly what is left is thrown out. `exact_baskets([2, 3], 5)` returns `[]`.
  - piece: left - i
    gap: 4
    note: This takes away the position, not the price. `exact_baskets([2, 3], 5)` returns `[]`.
  - piece: start + 1
    gap: 3
    note: The next pick may then be the snack that was just taken. `exact_baskets([1, 2, 3], 5)` returns `[[2, 3], [3, 2]]`.
  reference_answer: A basket is done when nothing is left. A price above what is left ends the loop, since the prices
    are sorted.
  difficulty: 3
- key: early-pruning-do-4-recognise
  concept: early-pruning
  kind: check
  dimension: application
  format: sort
  prompt: Prices are sorted, above zero, and each can be bought once. A basket must cost exactly the voucher. Which
    cuts can never lose a basket?
  groups:
    A safe cut:
    - Stop the loop when a price is more than what is left
    - Give up if all prices still ahead add up to less than what is left
    A cut that can lose baskets:
    - Stop the loop when the basket holds three snacks
    - Skip each price above half of what is left
    - Skip each price that does not use up all that is left
  reference_answer: A cut is safe only if no basket can follow. The other three throw away baskets that would have
    worked.
  difficulty: 3
- key: choose-and-undo-recall-1-reason
  concept: choose-and-undo
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a backtracking loop, which three steps are done for each option, and in which order?
  options:
  - text: Choose, undo, go on
    note: If you undo first, the deeper steps never see the choice.
  - text: Choose, go on, undo
    correct: true
  - text: Go on, choose, undo
    note: The deeper steps must know what was chosen here.
  reference_answer: Make the choice, explore all that follows from it, and take it back before the next option.
  difficulty: 1
- key: choose-and-undo-recall-2-reason
  concept: choose-and-undo
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A correct search calls itself one step deeper. When that call returns, what is in the shared list?
  options:
  - text: What was in it just before the call
    correct: true
  - text: Nothing at all, ready for a new result
    note: The choices made before this step still stand.
  - text: The last full result that was found
    note: Every deeper step takes its own choice off again.
  reference_answer: Each step removes exactly what it added. So a call leaves the list as it found it.
  difficulty: 2
- key: choose-and-undo-solve-1-rebuild
  concept: choose-and-undo
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should return all door codes of `length` keys in which no key is pressed twice in a row.
    `codes("ab", 2)` should return `["ab", "ba"]`, but stops with an `IndexError`. Find the line to fix.
  code: true
  lines:
  - |-
    def codes(keys, length):
        found = []
        code = []
        def press():
            if len(code) == length:
                found.append("".join(code))
                return
  - '        for key in keys:'
  - '            if not code or key != code[-1]:'
  - |2-
                    code.append(key)
                    press()
  - '            code.pop()'
  - |2-
        press()
        return found
  wrong: 4
  fix: '                code.pop()'
  decoys:
  - '            code.clear()'
  - '            code.pop(0)'
  replies:
  - piece: '            code.clear()'
    note: This wipes every key chosen so far, even for a key that was skipped. `codes("ab", 2)` stops with a `RecursionError`.
  - piece: '            code.pop(0)'
    note: This takes off the first key, and it still runs for keys that were skipped. `codes("ab", 2)` stops with
      an `IndexError`.
  reference_answer: The undo belongs to the choice. It must run when a key was added, and at no other time, so it
    goes inside the `if`.
  difficulty: 3
- key: choose-and-undo-solve-2-transfer
  concept: choose-and-undo
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A robot moves only right, written R, or down, written D. Return all routes that take exactly `right` steps to the right and `down` steps down.

    Example: `routes(1, 1)` returns `["RD", "DR"]`.

    Type the missing parts.
  code: true
  text: |-
    def routes(right, down):
        found = []
        path = []
        def walk(right_left, down_left):
            if {{right_left == 0 and down_left == 0}}:
                found.append("".join(path))
                return
            if right_left > 0:
                path.append("R")
                walk({{right_left - 1}}, down_left)
                {{path.pop()}}
            if down_left > 0:
                path.append("D")
                walk(right_left, down_left - 1)
                path.pop()
        walk(right, down)
        return found
  typed: true
  accept:
  - - down_left == 0 and right_left == 0
    - right_left == down_left == 0
    - right_left + down_left == 0
    - not right_left and not down_left
    - not (right_left or down_left)
  - []
  - - path.pop(-1)
    - del path[-1]
  decoys:
  - right_left == 0 or down_left == 0
  - right_left
  - path.clear()
  replies:
  - piece: right_left == 0 or down_left == 0
    gap: 1
    note: The route is written down while steps are still missing. `routes(1, 1)` returns `["R", "D"]`.
  - piece: right_left
    gap: 2
    note: The count of steps to the right never gets smaller. `routes(1, 0)` stops with a `RecursionError`.
  - piece: path.clear()
    gap: 3
    note: This wipes the whole route, so a later undo finds nothing to take off. `routes(1, 1)` stops with an
      `IndexError`.
  reference_answer: A route is complete when both counts are zero. Each step is taken off again before the next
    direction is tried.
  difficulty: 4
- key: choose-and-undo-solve-3-recognise
  concept: choose-and-undo
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A menu has several courses with several dishes each. Task A: print every possible meal. Task B: say how
    many meals are possible. Which task needs a search that chooses and undoes?'
  options:
  - text: Only task B
    note: To count meals you can multiply the numbers of dishes.
  - text: Only task A
    correct: true
  - text: Both tasks
    note: One of them can be answered without ever building a meal. Which one?
  reference_answer: Printing every meal means building every meal. The number alone is a product.
  difficulty: 2
- key: forward-only-picks-recall-1-reason
  concept: forward-only-picks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a search that starts each pick after the last one avoid listing a group twice?
  options:
  - text: It compares each new group with all found ones
    note: That would work, but it is slow, and the start position makes it needless.
  - text: It removes each chosen item from the input
    note: The input stays as it is. Only the place where the loop begins moves.
  - text: It builds each group in one order only
    correct: true
  reference_answer: The members of a group are always picked from left to right, so there is just one way to build
    it.
  difficulty: 1
- key: forward-only-picks-recall-2-reason
  concept: forward-only-picks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How many different teams of two can be made from five people?
  options:
  - text: '20'
    note: Is Ada with Ben a different team from Ben with Ada?
  - text: '10'
    correct: true
  - text: '25'
    note: This counts a person with themselves, and every pair twice.
  reference_answer: From left to right the first person has 4 partners, then 3, 2 and 1.
  difficulty: 2
- key: forward-only-picks-solve-1-rebuild
  concept: forward-only-picks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: |-
    An ice cream cup gets `scoops` scoops. A flavour may be taken again, and the order of the scoops does not matter. The flavours are all different. This function should return each possible cup once.

    `cups(["lime", "mint"], 2)` should return `[["lime", "lime"], ["lime", "mint"], ["mint", "mint"]]`, but returns `[["lime", "mint"]]`. Find the line to fix.
  code: true
  lines:
  - |-
    def cups(flavours, scoops):
        found = []
        cup = []
        def scoop(start):
            if len(cup) == scoops:
                found.append(cup[:])
                return
  - '        for i in range(start, len(flavours)):'
  - '            cup.append(flavours[i])'
  - '            scoop(i + 1)'
  - '            cup.pop()'
  - |2-
        scoop(0)
        return found
  wrong: 3
  fix: '            scoop(i)'
  decoys:
  - '            scoop(0)'
  - '            scoop(start)'
  replies:
  - piece: '            scoop(0)'
    note: Every flavour is open again, so the order now counts. `cups(["lime", "mint"], 2)` returns `[["lime", "lime"],
      ["lime", "mint"], ["mint", "lime"], ["mint", "mint"]]`.
  - piece: '            scoop(start)'
    note: The next scoop may go back to the left of the last one. `cups(["lime", "mint"], 2)` returns `[["lime",
      "lime"], ["lime", "mint"], ["mint", "lime"], ["mint", "mint"]]`.
  reference_answer: '`scoop(i)` allows the same flavour again and still never goes back to the left.'
  difficulty: 3
- key: forward-only-picks-solve-2-transfer
  concept: forward-only-picks
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A draw takes `size` different numbers from 1 to `top`, and their order does not matter. Return every possible draw.

    Example: `draws(3, 2)` returns `[[1, 2], [1, 3], [2, 3]]`.

    Type the missing parts.
  code: true
  text: |-
    def draws(top, size):
        found = []
        draw = []
        def pick(lowest):
            if len(draw) == size:
                found.append(draw[:])
                return
            for number in range({{lowest}}, {{top + 1}}):
                draw.append(number)
                pick({{number + 1}})
                draw.pop()
        pick(1)
        return found
  typed: true
  accept:
  - []
  - - 1 + top
  - - 1 + number
  decoys:
  - '1'
  - lowest + 1
  - top
  replies:
  - piece: '1'
    gap: 1
    note: Each pick starts at the beginning again. `draws(2, 2)` returns `[[1, 1], [1, 2], [2, 1], [2, 2]]`.
  - piece: lowest + 1
    gap: 3
    note: The next number depends on where the loop began, not on what was drawn. `draws(3, 2)` returns `[[1, 2],
      [1, 3], [2, 2], [2, 3], [3, 2], [3, 3]]`.
  - piece: top
    gap: 2
    note: The end of a `range` is left out, so the highest number is never drawn. `draws(3, 2)` returns `[[1, 2]]`.
  reference_answer: The parameter is the lowest number still allowed. After drawing a number, only higher ones may
    follow.
  difficulty: 4
- key: forward-only-picks-solve-3-recognise
  concept: forward-only-picks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'Task A: list the games of a chess club, where Ada with the white pieces against Ben differs from Ben
    with white against Ada. Task B: list the pairs who can share a desk, with no difference between the two seats.
    In which task may the second player only come from the right of the first?'
  options:
  - text: Only task A
    note: Then Ben could never play white against Ada.
  - text: Both tasks
    note: In one of the two, swapping the players gives something new.
  - text: Only task B
    correct: true
  reference_answer: Where order does not matter, look only forward. Where it does, both orders must be built.
  difficulty: 2
- key: early-pruning-recall-1-reason
  concept: early-pruning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does pruning a search cut away?
  options:
  - text: Results that have been found a second time
    note: That is a matter of the order of picking. Pruning acts before a result exists.
  - text: The last choice of each finished result
    note: That is the undo step, and it happens to every choice.
  - text: A choice and all that would follow from it
    correct: true
  reference_answer: If nothing below a choice can work, the search does not go down there at all.
  difficulty: 1
- key: early-pruning-recall-2-reason
  concept: early-pruning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A search stops its loop at the first price that is too high. Why must the prices be sorted for that?
  options:
  - text: So that all later prices are too high as well
    correct: true
  - text: So that the cheapest baskets are listed first
    note: The order of the results is a side effect. Why is it safe to stop?
  - text: So that no price can be picked a second time
    note: The start position takes care of that, sorted or not.
  reference_answer: Without the sort, a cheap price could come after a dear one, and stopping would lose it.
  difficulty: 2
- key: early-pruning-solve-1-rebuild
  concept: early-pruning
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function should count the loads of parcels that weigh at most `limit` kg in all, the empty load among
    them. All weights are above zero. `count_loads([7, 2, 3], 5)` should return `4`, but returns `1`. Find the line
    to fix.
  code: true
  lines:
  - 'def count_loads(weights, limit):'
  - '    ordered = list(weights)'
  - |2-
        def count(start, room):
            total = 1
            for i in range(start, len(ordered)):
                if ordered[i] > room:
                    break
                total += count(i + 1, room - ordered[i])
            return total
  - '    return count(0, limit)'
  wrong: 1
  fix: '    ordered = sorted(weights)'
  decoys:
  - '    ordered = sorted(weights, reverse=True)'
  - '    ordered = set(weights)'
  replies:
  - piece: '    ordered = sorted(weights, reverse=True)'
    note: Now the dearest come first, and the loop stops before it sees a light one. `count_loads([7, 2, 3], 5)`
      returns `1`.
  - piece: '    ordered = set(weights)'
    note: A set has no positions to ask for. `count_loads([7, 2, 3], 5)` stops with a `TypeError`.
  reference_answer: Stopping at the first heavy parcel is only right if the parcels go from light to heavy.
  difficulty: 3
- key: early-pruning-solve-2-transfer
  concept: early-pruning
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A lift carries `seats` people at most, and at most `limit` kg in all. Return how many different groups may ride, the empty group among them. All weights are above zero.

    Example: `lift_groups([80, 60, 70], 150, 2)` returns `7`.

    Type the missing parts.
  code: true
  text: |-
    def lift_groups(weights, limit, seats):
        weights = sorted(weights)
        def count(start, room, free):
            total = 1
            if free == 0:
                return total
            for i in range(start, len(weights)):
                if {{weights[i] > room}}:
                    break
                total += count({{i + 1}}, {{room - weights[i]}}, free - 1)
            return total
        return count(0, limit, seats)
  typed: true
  accept:
  - - room < weights[i]
  - - 1 + i
  - - -weights[i] + room
  decoys:
  - weights[i] >= room
  - start + 1
  - room
  replies:
  - piece: weights[i] >= room
    gap: 1
    note: A group that weighs exactly the limit is allowed. `lift_groups([50], 50, 1)` returns `1`.
  - piece: start + 1
    gap: 2
    note: The next person may then be the one already in the lift. `lift_groups([50, 60], 200, 2)` returns `5`.
  - piece: room
    gap: 3
    note: Nobody uses up any weight. `lift_groups([80, 90], 100, 2)` returns `4`.
  reference_answer: Two limits, two early exits. A full lift returns at once, and a person who is too heavy ends
    the loop.
  difficulty: 5
- key: early-pruning-solve-3-recognise
  concept: early-pruning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A search adds amounts in the order in which they appear on a receipt, which is not sorted. It gives up
    a branch as soon as the total is over 20, and it looks for totals of at most 20. Task A: all amounts are above
    zero. Task B: some amounts are refunds and count below zero. In which task is it safe to give up like this?'
  options:
  - text: In both tasks
    note: Think of 25 first and a refund of 10 later on the receipt. What is the total then?
  - text: In task A only
    correct: true
  - text: In task B only
    note: In which of the two tasks can a total never come down again?
  reference_answer: Giving up is safe when nothing that follows can lower the total. A refund that comes later can.
  difficulty: 4
- key: early-pruning-connect-1-reason
  concept: early-pruning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Teams of 4 are picked from 10 people, only looking forward. Which extra cut is safe?
  options:
  - text: Stop when more people are left than places are empty
    note: That is the normal case. It leaves a choice to be made.
  - text: Stop when the team is half full and half the list is used
    note: Plenty of people may still be left to fill the team.
  - text: Stop when fewer people are left than places are empty
    correct: true
  reference_answer: From there the team can never be filled, so nothing below is a result.
  difficulty: 4
- key: forward-only-picks-connect-2-reason
  concept: forward-only-picks
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A greedy method and a backtracking search both pick one item at a time. What is the main difference?
  options:
  - text: The search takes picks back and tries the others
    correct: true
  - text: Only the search may sort its items before it starts
    note: Greedy methods often begin with a sort.
  - text: Only the greedy method can respect a weight limit
    note: A search can check a limit at every pick.
  reference_answer: Greedy commits to each pick. Backtracking tries each pick, comes back and tries the next, so
    it cannot miss a result, but it may take exponential time.
  difficulty: 3
---

## One tray for all the meals {#choose-and-undo}
<!-- locator: Idea 1 -->
<!-- concept: choose-and-undo -->
<!-- level: beginner -->

A canteen wants a photo of every possible meal: one starter, then one main dish. There is only **one tray**.

The cook puts soup on it, then rice, and takes a photo. Then the rice comes off and pasta goes on. Another photo. Now the pasta comes off, and the soup too, and salad goes on. Each dish that was put on comes off again, in the opposite order.

If the cook forgot to take the rice off, the next photo would show rice and pasta together.

What the parts stand for:

- the tray is the **list of choices** made so far
- putting a dish on is **choose**, the next course is **go on**, taking it off is **undo**
- a photo is a **copy** of the list, saved as a result

This is **backtracking**, and here is its plain working pattern.

<!-- level: intermediate -->

```python
def meals(courses):
    found = []
    tray = []
    def fill(step):
        if step == len(courses):
            found.append(tray[:])
            return
        for dish in courses[step]:
            tray.append(dish)
            fill(step + 1)
            tray.pop()
    fill(0)
    return found
```

`fill(step)` means: the courses before `step` are on the tray, fill in the rest. So the first test asks whether nothing is left to fill.

`append`, the deeper call and `pop` belong together. Write all three before you write anything else.

`tray[:]` is a copy. Without it, every entry of `found` would be the same list, empty in the end.

The clue in a question: "return all", "list every", "find each way".

<!-- level: advanced -->

**Why the undo is enough.** Each call adds and removes in pairs, so it leaves the list as it found it. By this, each option of a loop starts from the same state.

**Cost.** With d dishes for each of s courses there are d to the power s meals, and copying each takes s steps. No trick can make a list of all of them shorter than it is. Three courses of four dishes give 64 meals, ten courses of four give 1,048,576.

If only the number of meals is wanted, multiply the sizes. Search only when the results themselves, or a check on them, are needed.

The same shape works when the state is more than a list, such as a set of used seats or a board. Whatever a step changes, it changes back.

**Where the picture breaks down:** a cook can carry two trays. A program that shares one list cannot, unless it copies.


## Look only forward {#forward-only-picks}
<!-- locator: Idea 2 -->
<!-- concept: forward-only-picks -->
<!-- level: beginner -->

Four players stand in a line: Ada, Ben, Cem and Dua. A coach wants to see every possible pair once.

The coach walks down the line. Ada is paired with each player **to the right**: Ben, Cem, Dua. Then Ben is paired with each player to the right: Cem and Dua. Not with Ada, because that pair was seen already. Then Cem with Dua.

Six pairs, none twice. The coach never checked a list of old pairs. Looking only forward was enough.

What the parts stand for:

- a pair is a **group**, where order does not matter
- the coach's position in the line is the **start index**
- "only to the right" means the next pick begins at `i + 1`

<!-- level: intermediate -->

```python
def teams(people, size):
    found = []
    team = []
    def pick(start):
        if len(team) == size:
            found.append(team[:])
            return
        for i in range(start, len(people)):
            team.append(people[i])
            pick(i + 1)
            team.pop()
    pick(0)
    return found
```

It is the tray again, with one change: the loop begins at `start`.

For `["A", "B", "C"]` and size 2:

- **A first:** `pick(1)` offers B and C. Teams AB and AC.
- **B first:** `pick(2)` offers C. Team BC.
- **C first:** `pick(3)` offers nobody.

If the same item may be taken again, call `pick(i)` instead of `pick(i + 1)`.

<!-- level: advanced -->

**Why each group comes once.** Every group has one way to be written from left to right. The search builds exactly that way and no other.

**Order or not.** For groups, pass a start position. For arrangements, where AB and BA differ, loop over all items and skip the used ones, which gives the permutations of Data Structures and Algorithms.

**How many.** Groups of k from n are "n choose k". From 5 people there are 10 pairs, and from 50 there are 2,118,760 teams of five. Python has `itertools.combinations` for this.

If the input holds equal values, such as two players called Ben, sort first and skip a value that equals its left neighbour in the same loop.

**Where the picture breaks down:** the line of players has no meaning. Any fixed order works, as long as it stays fixed during the search.


## Cut the branch early {#early-pruning}
<!-- locator: Idea 3 -->
<!-- concept: early-pruning -->
<!-- level: beginner -->

You have a voucher for exactly 10 euros. Snacks cost 2, 3, 5 and 7. Which baskets use it up, each snack once?

You line the snacks up from cheap to dear. Say your basket holds the 5, so 5 euros are left. The next snack costs 7. That is too much. You do not even look further, because everything after it costs more.

That is **pruning**: you cut off a whole branch of the search as soon as nothing on it can work.

What the parts stand for:

- the line from cheap to dear is the **sorted list**
- the money left is what **remains** to be filled
- walking away at the first snack that is too dear is the **cut**

<!-- level: intermediate -->

```python
def exact_baskets(prices, voucher):
    prices = sorted(prices)
    found = []
    basket = []
    def shop(start, left):
        if left == 0:
            found.append(basket[:])
            return
        for i in range(start, len(prices)):
            if prices[i] > left:
                break
            basket.append(prices[i])
            shop(i + 1, left - prices[i])
            basket.pop()
    shop(0, voucher)
    return found
```

All three ideas meet here: the undo, the start index and the cut.

`break` leaves the loop, not the whole search. Earlier steps go on with their next option.

Pass `left`, the amount still open, down the calls. Then no step has to add up the basket again.

<!-- level: advanced -->

A cut must be **safe**: no result may lie below it. This one is safe because prices are above zero and sorted. Without the sort it is not. With refunds, check every rule again: reaching the voucher would no longer mean that a basket is finished.

**How much it saves** depends on the numbers. With prices 1 to 20 and a voucher of 10, the search above makes 43 calls. Without any cut, going through all baskets would make 1,048,576, one for each subset of 20 snacks. With a voucher of 200, the cut hardly ever acts.

So pruning changes the speed in practice and not the worst case, which stays exponential.

A second safe cut: stop if all the prices ahead add up to less than what is left. Look for cuts from both sides, too much and too little.

**Where the picture breaks down:** a shopper sees at a glance which baskets are silly. The program knows only the tests that you wrote.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Backtracking](https://en.wikipedia.org/wiki/Backtracking) on Wikipedia, with the idea of cutting branches.
- [itertools.combinations](https://docs.python.org/3/library/itertools.html#itertools.combinations) in the Python documentation.
- On LeetCode: Subsets, Combinations, Combination Sum, Generate Parentheses.
