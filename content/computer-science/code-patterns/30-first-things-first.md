---
slug: first-things-first
title: First things first
objectives:
- Check whether an order respects all needs
- Build such an order by counting open needs
- Show that a circle of needs blocks the rest
concepts:
- topological-order
- incoming-edge-counts
- dependency-cycles
exercises:
- key: topological-order-do-1-reason
  concept: topological-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: You paint a wall. "Paint" needs "clean" and "tape". "Remove tape" needs "paint". Which order respects all
    the needs?
  options:
  - text: clean, paint, tape, remove tape
    note: Look at the needs of "paint". Is everything done when its turn comes?
  - text: clean, tape, remove tape, paint
    note: '"Remove tape" needs "paint". What stands at the end here?'
  - text: tape, clean, paint, remove tape
    correct: true
  reference_answer: '"Paint" stands behind both of its needs, and "remove tape" stands behind "paint". "Clean" and
    "tape" could also change places.'
  difficulty: 1
- key: topological-order-do-2-reason
  concept: topological-order
  kind: check
  dimension: application
  format: blanks
  prompt: Task D needs B and C. B needs A, and C needs A. A needs nothing. Somebody proposes the order A, C, D, B.
    Test it from left to right.
  text: |-
    A: needs nothing. Done: A
    C: needs {{A}}, which is done. Done: A, C
    D: needs B and C. Still missing is {{B}}
    So the order is {{not good}}
    A good order would be A, C, B, {{D}}
  decoys:
  - C
  - good
  replies:
  - piece: C
    gap: 2
    note: C has just been done. Which other need does D have?
  - piece: good
    gap: 3
    note: One need that comes too late is enough to spoil the order.
  reference_answer: D stands in front of B, although it needs B. If the two change places, every need is met.
  difficulty: 1
- key: topological-order-do-3-rebuild
  concept: topological-order
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return True if `plan` is a good order: every task stands behind all its needs. The plan holds each task exactly once. The dictionary `needs` holds each task as a key, with the list of tasks that must be done before it.

    Examples: `respects({"eat": ["cook"], "cook": ["shop"], "shop": []}, ["shop", "cook", "eat"])` returns `True`, and `respects({"eat": ["cook"], "cook": ["shop"], "shop": []}, ["cook", "shop", "eat"])` returns `False`.
  code: true
  text: |-
    def respects(needs, plan):
        done = set()
        for task in plan:
            for need in {{needs[task]}}:
                if {{need not in done}}:
                    return False
            done.add({{task}})
        return True
  decoys:
  - need in done
  - done
  replies:
  - piece: need in done
    gap: 2
    note: 'This turns the order down when a need has been met. `respects({"A": [], "B": ["A"]}, ["A", "B"])` returns
      `False`.'
  - piece: done
    gap: 1
    note: 'This goes through the finished tasks and never asks for the needs. `respects({"A": ["B"], "B": []}, ["A",
      "B"])` returns `True`.'
  reference_answer: When a task has its turn, all its needs must be in the set. Only after that is the task itself
    done.
  difficulty: 2
- key: topological-order-do-4-reason
  concept: topological-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: Two programs get the same tasks and needs. One returns A, B, C, D and the other one A, C, B, D. Both orders
    respect all the needs. A test compares the result with the fixed list A, B, C, D. What do you say about the test?
  options:
  - text: It is fine, because a set of needs has one right order
    note: B and C can change places here. When is there only one order?
  - text: It is too strict, because both results are right
    correct: true
  - text: It is too weak, because it does not count the tasks
    note: A comparison with a full list also sees a missing task. The problem lies elsewhere.
  reference_answer: Often there are several good orders. The test should check that each task stands behind its needs,
    or the task must say which order it wants.
  difficulty: 2
- key: incoming-edge-counts-do-1-reason
  concept: incoming-edge-counts
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'On a card stands how many needs of a task are still open. The card of "bake" says 3: it needs dough, a
    hot oven and a clean tin. The oven is hot now, and the dough is ready. What stands on the card, and is "bake"
    ready?'
  options:
  - text: 1, and it is ready
    note: One need is still open. Which number must stand on the card of a ready task?
  - text: 0, and it is ready
    note: Two needs are done, but the card began with 3.
  - text: 1, and it is not ready
    correct: true
  reference_answer: 'Each need that is done takes 1 away: 3, 2, 1. Only at 0 may the task begin.'
  difficulty: 1
- key: incoming-edge-counts-do-2-reason
  concept: incoming-edge-counts
  kind: check
  dimension: application
  format: blanks
  prompt: B needs A. C needs A and B. D needs C. A program counts the open needs of each task and takes the tasks
    whose count is 0. Finish the trace.
  text: |-
    Start: A 0, B 1, C {{2}}, D 1
    Take A: B falls to {{0}} and C falls to {{1}}
    Take B: C falls to 0
    Take {{C}}: D falls to 0
    Take D. The order is A, B, C, D
  decoys:
  - '3'
  - D
  replies:
  - piece: '3'
    gap: 1
    note: 'Count only the tasks that C itself needs: A and B.'
  - piece: D
    gap: 4
    note: D still has an open need at this moment. Which task has just reached 0?
  reference_answer: C waits for two tasks. After A one need is left, and after B none.
  difficulty: 2
- key: incoming-edge-counts-do-3-rebuild
  concept: incoming-edge-counts
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return a good order for the tasks. If several tasks are ready, always take the first in the alphabet. The needs form no circle. The dictionary `needs` holds each task as a key, with the list of tasks that must be done before it.

    Example: `task_order({"pour": ["boil", "leaves"], "boil": ["fill"], "leaves": [], "fill": []})` returns `["fill", "boil", "leaves", "pour"]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def task_order(needs):
        left = {task: len(needs[task]) for task in needs}
        order = []
  - '    ready = [task for task in needs if left[task] == 0]'
  - |2-
        while ready:
            task = min(ready)
            ready.remove(task)
            order.append(task)
  - |2-
            for later in needs:
                if task in needs[later]:
                    left[later] -= 1
  - |2-
                    if left[later] == 0:
                        ready.append(later)
  - '    return order'
  decoys:
  - '    ready = list(needs)'
  - '                ready.append(later)'
  replies:
  - piece: '    ready = list(needs)'
    note: 'This puts all tasks on the pile at once, whatever they need. `task_order({"A": ["B"], "B": []})` returns
      `["A", "B", "A"]`.'
  - piece: '                ready.append(later)'
    note: 'Now a task is added each time one of its needs is done. C has two needs. `task_order({"A": [], "B": ["A"],
      "C": ["A", "B"]})` returns `["A", "B", "C", "C"]`.'
  reference_answer: Take a ready task, lower the count of everybody who needs it, and add those who reach 0.
  difficulty: 3
- key: incoming-edge-counts-do-4-reason
  concept: incoming-edge-counts
  kind: check
  dimension: comprehension
  format: choice
  prompt: At some moment, five tasks are ready. A program that builds an order takes one of them. Can it be a mistake
    to take this one and not another?
  options:
  - text: No, a ready task has no open needs, so it may come next
    correct: true
  - text: Yes, it must first take the task that most others wait for
    note: This can matter if several people work at once. For a good order alone, what must be true of the next task?
  - text: Yes, it must first take the task that was ready first
    note: That is what a queue does. But a stack would give a good order, too.
  reference_answer: Taking a ready task breaks no rule, and it does not make another ready task unready. So every
    choice leads to a good order, if there is one.
  difficulty: 2
- key: dependency-cycles-do-1-reason
  concept: dependency-cycles
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Three friends want to order food. Ana orders only after Ben has ordered, and Ben only after Cy. Cy needs
    nobody. Now Cy says: "I order only after Ana." What happens?'
  options:
  - text: Cy orders last, and all is well
    note: For that, Ana must order before Cy. Whom does Ana wait for?
  - text: Nobody can order any more
    correct: true
  - text: Ben can still order first
    note: Ben waits for Cy, and Cy waits now, too.
  reference_answer: Ana waits for Ben, Ben for Cy and Cy for Ana. The three form a circle, and nobody can be first.
  difficulty: 1
- key: dependency-cycles-do-2-reason
  concept: dependency-cycles
  kind: check
  dimension: application
  format: blanks
  prompt: B needs D. C needs B. D needs C. E needs D. A needs nothing. A program takes tasks with no open needs, as
    long as there are any. Finish the trace.
  text: |-
    Start: only {{A}} has the count 0
    After this task, the number of ready tasks is {{0}}
    The number of tasks left over is {{4}}
    The circle is made of B, D and {{C}}
    Left over, but not in the circle: {{E}}
  decoys:
  - '1'
  - '3'
  replies:
  - piece: '1'
    gap: 2
    note: Does any other task need A? If not, no count changes.
  - piece: '3'
    gap: 3
    note: That is the size of the circle. Who else can never begin?
  - piece: E
    gap: 4
    note: Does any task of the circle wait for E?
  - piece: A
    gap: 5
    note: A has been done. Which other task is not in the ring?
  reference_answer: B, C and D wait for each other. E waits for D, which never gets done, so E is left over as well.
  difficulty: 2
- key: dependency-cycles-do-3-rebuild
  concept: dependency-cycles
  kind: check
  dimension: application
  format: fix
  prompt: 'This function should return True if all tasks can be done in some order, and False if a circle blocks them.
    `can_finish({"A": [], "B": ["C"], "C": ["B"]})` should return `False`, but returns `True`. Find the line to fix.
    The dictionary `needs` holds each task as a key, with the list of tasks that must be done before it.'
  code: true
  lines:
  - |-
    def can_finish(needs):
        left = {task: len(needs[task]) for task in needs}
  - |2-
        ready = [task for task in needs if left[task] == 0]
        done = 0
  - |2-
        while ready:
            task = ready.pop()
  - '        done += 1'
  - |2-
            for later in needs:
                if task in needs[later]:
                    left[later] -= 1
  - |2-
                    if left[later] == 0:
                        ready.append(later)
  - '    return len(ready) == 0'
  wrong: 6
  fix: '    return done == len(needs)'
  decoys:
  - '    return done > 0'
  - '    return done == len(left) - 1'
  replies:
  - piece: '    return done > 0'
    note: 'One finished task is not enough. B and C are still waiting. `can_finish({"A": [], "B": ["C"], "C": ["B"]})`
      returns `True`.'
  - piece: '    return done == len(left) - 1'
    note: 'No task may be left over, not even one. `can_finish({"A": []})` returns `False`.'
  reference_answer: The loop ends when no task is ready, so the pile is always empty then. Only the number of finished
    tasks shows whether some are left over.
  difficulty: 3
- key: dependency-cycles-do-4-reason
  concept: dependency-cycles
  kind: check
  dimension: comprehension
  format: choice
  prompt: A program orders 100 tasks by counting open needs. It stops after 90, and 10 tasks are left over. What do
    you know about these 10?
  options:
  - text: All 10 of them form one large circle of needs
    note: A task can also be left over because it waits for a task in a circle.
  - text: At least one circle is among them, but not all need be in it
    correct: true
  - text: They need nothing, so the program has skipped them
    note: A task without needs starts with the count 0 and is taken for sure.
  reference_answer: Each leftover task has an open need that is left over too. If you follow these needs, some task
    must come again. Others only wait behind the circle.
  difficulty: 3
- key: topological-order-recall-1-reason
  concept: topological-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is a row of tasks a topological order?
  options:
  - text: When each task comes after everything it needs
    correct: true
  - text: When the tasks with the most needs come last
    note: A task with one need can still have to wait for a task with three needs.
  - text: When each task needs the one directly before it
    note: That is one special case. Two tasks that have nothing to do with each other may also stand side by side.
  reference_answer: The rule speaks only of a task and its needs. Tasks that do not depend on each other may stand
    in any order.
  difficulty: 1
- key: topological-order-recall-2-reason
  concept: topological-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You test whether an order of tasks respects all needs. C needs B, and B needs A. Why is it enough to test
    the direct needs of each task?
  options:
  - text: A may stand behind C, because C does not name it
    note: Then A would stand behind B too, or B behind C. Does that respect the needs?
  - text: A is always the first task in every order
    note: Other tasks without needs may stand before A.
  - text: A was tested already, when B had its turn
    correct: true
  reference_answer: If B stands behind A and C stands behind B, then C stands behind A. The direct needs carry the
    others with them.
  difficulty: 2
- key: topological-order-solve-1-transfer
  concept: topological-order
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    You want to take one course, `goal`. Return how many courses you must pass in all to get there, with `goal` itself. The dictionary `needs` holds each course as a key, with the list of courses that must be passed before it. The needs form no circle.

    Example: `courses_for({"Art": [], "Maths": [], "Physics": ["Maths"], "Rockets": ["Physics", "Maths"]}, "Rockets")` returns `3`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - []
  - []
  - []
  text: |-
    def courses_for(needs, goal):
        wanted = {goal}
        waiting = [goal]
        while waiting:
            course = waiting.pop()
            for need in {{needs[course]}}:
                if need not in wanted:
                    wanted.add({{need}})
                    waiting.append(need)
        return {{len(wanted)}}
  decoys:
  - needs[goal]
  - course
  - len(needs)
  replies:
  - piece: needs[goal]
    gap: 1
    note: 'This looks only at the direct needs of the goal. `courses_for({"A": ["B"], "B": ["C"], "C": []}, "A")`
      returns `2`.'
  - piece: course
    gap: 2
    note: 'This course is in the set already. The need is the one that is missing. `courses_for({"A": ["B"], "B":
      []}, "A")` returns `1`.'
  - piece: len(needs)
    gap: 3
    note: 'This counts all the courses there are, also those that B does not need. `courses_for({"A": ["B"], "B":
      []}, "B")` returns `2`.'
  reference_answer: This is a search that follows the needs backwards from the goal. The set makes sure that a course
    needed twice is counted once.
  difficulty: 3
- key: topological-order-solve-2-reason
  concept: topological-order
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: There are four tasks. B needs A, and D needs C. There are no other needs. How many different orders respect
    all the needs?
  answer: 6
  tolerance: 0
  reference_answer: Choose the 2 of 4 places for A and B. A takes the first of them, and C and D get the other two
    in their order. There are 6 ways to choose 2 of 4 places.
  difficulty: 3
- key: topological-order-solve-3-recognise
  concept: topological-order
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Task A: a spreadsheet must recalculate its cells, and some cells use the results of others. Task B: a computer
    installs programs, and some of them need others first. Which clue do the two share?'
  options:
  - text: Some items must be finished before others can start
    correct: true
  - text: All items have a number that they can be sorted by
    note: 'Nobody gives you such a number. You only know pairs: this one before that one.'
  - text: The items lie in a grid with four neighbours each
    note: Cells of a spreadsheet lie in a grid, but a formula may use any other cell. The place says nothing about
      the needs.
  reference_answer: Pairs of "this before that" are the links of a graph. An order that respects all of them is asked
    for.
  difficulty: 2
- key: incoming-edge-counts-recall-1-reason
  concept: incoming-edge-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program orders tasks by counting. What does the count of a task tell you while the program runs?
  options:
  - text: How many tasks are waiting for this one
    note: This is the other direction. It says whose counts fall when this task is done.
  - text: At which place it will stand in the order
    note: The place becomes clear only when the task is taken.
  - text: How many of its needs are not done yet
    correct: true
  reference_answer: The count begins with the number of needs and falls by 1 for each need that is done. At 0 the
    task is ready.
  difficulty: 1
- key: incoming-edge-counts-recall-2-reason
  concept: incoming-edge-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: 'A program orders tasks by counting open needs. It also builds a list for each task: who waits for it. What
    is this list for?'
  options:
  - text: It remembers which tasks are in the order already
    note: The list of the order does that. Who waits for a task does not change.
  - text: It finds the counts that must fall when a task is done
    correct: true
  - text: It tells the program at which task it has to begin
    note: 'The counts do that: it begins with the tasks at 0.'
  reference_answer: 'The needs are given in the direction "who do I need?". After a task is done, the program asks
    the other way round: "who needs me?".'
  difficulty: 2
- key: incoming-edge-counts-solve-1-rebuild
  concept: incoming-edge-counts
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    You may take any number of courses in one term, but only courses whose needs were passed in **earlier** terms. Return the smallest number of terms for all courses. The needs form no circle. The dictionary `needs` holds each course as a key, with the list of courses that must be passed before it.

    Example: `terms({"A": [], "B": ["A"], "C": ["A"], "D": ["B", "C"], "E": []})` returns `3`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def terms(needs):
        left = {course: len(needs[course]) for course in needs}
        ready = [course for course in needs if left[course] == 0]
        count = 0
  - |2-
        while ready:
            count += 1
  - '        next_term = []'
  - |2-
            for course in ready:
                for later in needs:
                    if course in needs[later]:
                        left[later] -= 1
                        if left[later] == 0:
                            next_term.append(later)
  - '        ready = next_term'
  - '    return count'
  decoys:
  - '        next_term = ready'
  - |2-
        while ready:
            count += len(ready)
  replies:
  - piece: '        next_term = ready'
    note: 'This is only a second name for the same list. So the list of ready courses never gets empty. For `terms({"A":
      [], "B": []})` the loop `never ends`.'
  - piece: |2-
          while ready:
              count += len(ready)
    note: 'This counts the courses. Those of one term are taken together. `terms({"A": [], "B": []})` returns `2`.'
  reference_answer: All ready courses go into the same term. What becomes ready in this term has to wait for the next
    one, like the next floor of a building.
  difficulty: 4
- key: incoming-edge-counts-solve-2-transfer
  concept: incoming-edge-counts
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A task can start as soon as all its needs are finished, and any number of tasks can run at the same time. `hours[t]` is how long task `t` takes. Return after how many hours everything is finished. The needs form no circle. The dictionary `needs` holds each task as a key, with the list of tasks that must be done before it.

    Example: `finish_time({"cut": [], "cook": ["cut"], "lay": [], "eat": ["cook", "lay"]}, {"cut": 2, "cook": 5, "lay": 1, "eat": 3})` returns `10`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - hours[task] + start[task]
  - - max(finished, end)
  - - max(finished, start[later])
  text: |-
    def finish_time(needs, hours):
        left = {task: len(needs[task]) for task in needs}
        ready = [task for task in needs if left[task] == 0]
        start = {task: 0 for task in needs}
        end = 0
        while ready:
            task = ready.pop()
            finished = {{start[task] + hours[task]}}
            end = {{max(end, finished)}}
            for later in needs:
                if task in needs[later]:
                    start[later] = {{max(start[later], finished)}}
                    left[later] -= 1
                    if left[later] == 0:
                        ready.append(later)
        return end
  decoys:
  - hours[task]
  - finished
  replies:
  - piece: hours[task]
    gap: 1
    note: 'This forgets how late the task could begin. `finish_time({"A": [], "B": ["A"]}, {"A": 2, "B": 3})` returns
      `3`.'
  - piece: finished
    gap: 3
    note: 'Then the need that is looked at last decides, and not the slowest one. `finish_time({"A": [], "B": [],
      "C": ["A", "B"]}, {"A": 1, "B": 5, "C": 1})` returns `5`.'
  - piece: finished
    gap: 2
    note: 'This keeps the end of the task that was taken last. Another one may run longer. `finish_time({"A": [],
      "B": []}, {"A": 4, "B": 6})` returns `4`.'
  reference_answer: A task waits for the slowest of its needs. When its count is 0, all its needs have reported, so
    its start time is final.
  difficulty: 5
- key: incoming-edge-counts-solve-3-rebuild
  concept: incoming-edge-counts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This function should return a good order. Of all ready tasks, it takes the one that has been ready longest.
    Tasks that are ready from the start come in the order of the dictionary. The needs form no circle. `queue_order({"A":
    [], "B": ["A", "C"], "C": ["A"]})` should return `["A", "C", "B"]`, but returns `["A", "B", "C", "B"]`. Find the
    line to fix. The dictionary `needs` holds each task as a key, with the list of tasks that must be done before
    it.'
  code: true
  lines:
  - |-
    def queue_order(needs):
        left = {task: len(needs[task]) for task in needs}
  - '    order = [task for task in needs if left[task] == 0]'
  - '    for task in order:'
  - '        for later in needs:'
  - |2-
                if task in needs[later]:
                    left[later] -= 1
  - '                if left[later] >= 0:'
  - '                    order.append(later)'
  - '    return order'
  wrong: 5
  fix: '                if left[later] == 0:'
  decoys:
  - '                if left[later] == 1:'
  - '                if later not in order:'
  replies:
  - piece: '                if left[later] == 1:'
    note: 'The count of B falls from 1 to 0, so it is never seen at 1. `queue_order({"A": [], "B": ["A"]})` returns
      `["A"]`.'
  - piece: '                if later not in order:'
    note: 'This stops repeats, but B joins after its first need already. `queue_order({"A": [], "B": ["A", "C"], "C":
      ["A"]})` returns `["A", "B", "C"]`.'
  reference_answer: A task may join only at the moment when its count becomes 0. Here the list `order` is the queue
    at the same time.
  difficulty: 3
- key: dependency-cycles-recall-1-reason
  concept: dependency-cycles
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A program takes tasks whose open needs are 0 and lowers the counts of the others. How does it notice that
    the needs contain a circle?
  options:
  - text: Some count falls below 0 while it is running
    note: Each count falls once for each of its needs. It can reach 0, but it does not go below.
  - text: The same task gets ready for the second time
    note: A task in a circle does not get ready even once.
  - text: It runs out of ready tasks before all are done
    correct: true
  reference_answer: Each task in a circle keeps at least one open need. So the program stops early, and the number
    of finished tasks is too small.
  difficulty: 1
- key: dependency-cycles-recall-2-reason
  concept: dependency-cycles
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: The needs of some tasks form a circle. Which tasks can never be done?
  options:
  - text: Those in the circle and all that depend on them
    correct: true
  - text: Only those in the circle itself
    note: What about a task that needs one of them? Will its count ever reach 0?
  - text: All the tasks, wherever they stand
    note: A task that has nothing to do with the circle can be done as usual.
  reference_answer: A task behind the circle has a need that is never met. So it is left over too, although it is
    not to blame.
  difficulty: 2
- key: dependency-cycles-solve-1-transfer
  concept: dependency-cycles
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Each door in a castle has a list of doors that must be opened before it. Doors whose list is done can be opened. Return a sorted list of the doors that can **never** be opened.

    Example: `shut_for_ever({"hall": [], "tower": ["cellar"], "cellar": ["tower"], "roof": ["tower", "hall"]})` returns `["cellar", "roof", "tower"]`.

    Type the missing parts.
  code: true
  typed: true
  accept:
  - - set(before[door]) <= opened
    - opened >= set(before[door])
    - set(before[door]).issubset(opened)
    - opened.issuperset(before[door])
    - all([d in opened for d in before[door]])
    - not any(d not in opened for d in before[door])
    - all(x in opened for x in before[door])
  - - opened.update([door])
    - opened.update({door})
    - opened |= {door}
  - - sorted(d for d in before if d not in opened)
    - sorted(door for door in before if door not in opened)
    - sorted([d for d in before if d not in opened])
    - sorted([door for door in before if door not in opened])
  text: |-
    def shut_for_ever(before):
        opened = set()
        changed = True
        while changed:
            changed = False
            for door in before:
                if door not in opened and {{all(d in opened for d in before[door])}}:
                    {{opened.add(door)}}
                    changed = True
        return {{sorted(set(before) - opened)}}
  decoys:
  - any(d in opened for d in before[door])
  - opened.update(before[door])
  - sorted(opened)
  replies:
  - piece: any(d in opened for d in before[door])
    gap: 1
    note: 'For an empty list `any` gives False, so no door is ever the first. `shut_for_ever({"A": []})` returns `["A"]`.'
  - piece: opened.update(before[door])
    gap: 2
    note: 'This opens the doors that were open already, and not the new one. So door A looks new in every round. For
      `shut_for_ever({"A": []})` the loop `never ends`.'
  - piece: sorted(opened)
    gap: 3
    note: 'These are the doors that can be opened. `shut_for_ever({"A": []})` returns `["A"]`.'
  reference_answer: The loop goes round as long as something new opens. What is still shut then waits for a circle.
    This version is slower than counting, but it is short.
  difficulty: 4
- key: dependency-cycles-solve-2-rebuild
  concept: dependency-cycles
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Some tasks are left over because of a circle, so **every** task in `needs` has at least one need, and all needs are tasks in `needs`. Start at the task `start` and always go to its first need. Return the tasks of the circle that you run into, in the order of the walk, beginning with the first one that you meet twice. The dictionary `needs` holds each task as a key, with the list of tasks that must be done before it.

    Example: `find_circle({"A": ["B"], "B": ["C"], "C": ["D"], "D": ["B"]}, "A")` returns `["B", "C", "D"]`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - |-
    def find_circle(needs, start):
        way = []
  - '    task = start'
  - '    while task not in way:'
  - '        way.append(task)'
  - '        task = needs[task][0]'
  - '    return way[way.index(task):]'
  decoys:
  - '    return way'
  - '    while task != start:'
  replies:
  - piece: '    return way'
    note: 'The start need not be in the circle. `find_circle({"A": ["B"], "B": ["B"]}, "A")` returns `["A", "B"]`,
      but A only leads to it.'
  - piece: '    while task != start:'
    note: 'At the beginning, `task` is the start, so this loop never runs. The way is empty, and `index` finds nothing.
      `find_circle({"A": ["A"]}, "A")` stops with a `ValueError`.'
  reference_answer: The walk never gets stuck, because every task has a need. So some task must come again. Everything
    before its first visit is only the way to the circle.
  difficulty: 4
- key: dependency-cycles-solve-3-reason
  concept: dependency-cycles
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A colleague searches for circles with a depth-first search along the needs. It reports a circle whenever
    it comes to a task that it has visited before. D needs B and C, and both of them need A. What happens?
  options:
  - text: It reports no circle, and that is right
    note: The search goes from D over B to A, and later from D over C to A. What does it see at A the second time?
  - text: It reports a circle, although there is none
    correct: true
  - text: It reports a circle, and that is right
    note: 'Follow the needs from A: it needs nothing. So no way leads back to a task that you came from.'
  reference_answer: A is visited over B and again over C, but these are two ways to the same task. Only a task whose
    own call is still open closes a circle.
  difficulty: 3
- key: incoming-edge-counts-connect-1-recognise
  concept: incoming-edge-counts
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A breadth-first search on a grid adds a square to the queue as soon as **one** neighbour has reached it.
    When does a program that orders tasks by open needs add a task?
  options:
  - text: When the first of its needs is done
    note: Then the task would stand in the order before its other needs.
  - text: When the last of its needs is done
    correct: true
  - text: When all other tasks are done
    note: Then only one task could follow. Tasks further on also wait for this one.
  reference_answer: Both use a queue and add each item once. In the grid one way is enough. Here every need must be
    met, and the count tells you when that is so.
  difficulty: 2
- key: dependency-cycles-connect-1-reason
  concept: dependency-cycles
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In a chain of nodes, each node has one next node. In a graph of needs, a task can have several needs. Which
    tool finds a circle in both?
  options:
  - text: Following links and noticing an item that is still open
    correct: true
  - text: A slow and a fast pointer that start at the same place
    note: They need exactly one next step. With several needs, the two could take different ways.
  - text: Counting the links and comparing them with the items
    note: Four tasks can have five needs without any circle, if one task needs several others.
  reference_answer: If you come back to an item that lies on your present way, the way has closed. In a chain a set
    of seen nodes does this, because there is only one way.
  difficulty: 3
- key: topological-order-distinguish-1
  concept: topological-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: Put the five tasks in an order that respects all needs. B needs D. C needs B and D. A needs C. E needs
    A.
  items:
  - D
  - B
  - C
  - A
  - E
  replies:
  - piece: B
    before: D
    note: B needs D, so D comes first.
  - piece: C
    before: B
    note: C needs B, so B comes first.
  - piece: A
    before: C
    note: A comes first in the alphabet, but it needs C.
  - piece: E
    before: A
    note: E needs A.
  reference_answer: D needs nothing, and everything else depends on it. The needs form one chain, D, B, C, A, E,
    so this is the only good order. The letters play no part.
  difficulty: 3
- key: incoming-edge-counts-distinguish-1
  concept: incoming-edge-counts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: B needs A. C needs A. D needs A, B and C. E needs A. A needs nothing. A program counts for each task how
    many of its needs are still open. Do not mix this up with the number of tasks that wait for it.
  text: 'Count of A at the start: {{0}}

    Count of D at the start: {{3}}

    Tasks that wait for A: {{4}}

    Count of D after A is done: {{2}}'
  decoys:
  - '1'
  - '5'
  replies:
  - piece: '1'
    gap: 4
    note: B and C are still open.
  - piece: '5'
    gap: 3
    note: A does not wait for itself. B, C, D and E wait for it.
  - piece: '4'
    gap: 1
    note: Four tasks wait for A, but A itself needs nothing.
  reference_answer: The count belongs to the task that waits. The list of waiting tasks says which counts fall.
  difficulty: 3
- key: dependency-cycles-distinguish-1
  concept: dependency-cycles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Each set of needs is about the tasks A, B, C and D. A task that is not said to need anything needs nothing.
    In which set can some task never be done?
  options:
  - text: B needs A and D. C needs B. D needs C.
    correct: true
  - text: D needs B and C. B needs A. C needs A.
    note: Two ways lead from D to A. A needs nothing, so work can start there.
  - text: D needs A, B and C. C needs B. B needs A.
    note: 'There are many needs, but all lead towards A: the order A, B, C, D works.'
  - text: A needs B. B needs C. C needs D.
    note: This is a line. D needs nothing, so D, C, B, A works.
  reference_answer: A circle means that following the needs brings you back to a task. Two ways that meet again
    are not a circle.
  difficulty: 3
---

## A good order puts every need first {#topological-order}
<!-- locator: Idea 1 -->
<!-- concept: topological-order -->
<!-- level: beginner -->

Mika plans a course of study. Some courses need others first:

- Statistics needs Maths.
- Data Science needs Statistics and Programming.
- Maths and Programming need nothing.

Mika writes the courses in a row and takes one after another. When is such a row a good plan? **When each course stands behind everything it needs.**

Maths, Statistics, Programming, Data Science is a good plan. Programming, Maths, Statistics, Data Science is a good plan too. Nothing says whether Maths or Programming comes first, so Mika may choose.

Statistics, Maths, Programming, Data Science is no good plan. Statistics stands before Maths.

Note that Data Science never asks for Maths directly. It still comes after Maths in every good plan, because Statistics lies between them.

What the parts stand for:

- a course is a **node**
- "Statistics needs Maths" is a **link with a direction**, from Maths to Statistics
- a good plan is a **topological order**

<!-- level: intermediate -->

In code, a dictionary holds the needs of each course:

```python
needs = {
    "Maths": [],
    "Statistics": ["Maths"],
    "Programming": [],
    "Data Science": ["Statistics", "Programming"],
}
```

To test a plan, go through it once and remember what is done:

```python
def is_good_plan(needs, plan):
    done = set()
    for course in plan:
        for need in needs[course]:
            if need not in done:
                return False
        done.add(course)
    return len(done) == len(needs)
```

- **Maths:** no needs. Done: Maths.
- **Statistics:** needs Maths, which is done.
- **Programming:** no needs.
- **Data Science:** needs Statistics and Programming, and both are done. The plan is good.

It is enough to test the **direct** needs. Maths was tested when Statistics had its turn.

The last line makes sure that no course is missing.

The clue for this pattern is the word "before": tasks, some of them must come before others, and an order is asked for.

<!-- level: advanced -->

A topological order exists exactly when the links form no circle. Such a graph is called a directed acyclic graph, or DAG. If there is a circle, each task in it would have to stand before itself.

The number of good orders varies a lot. Four tasks without any needs have 4! = 24 orders. Four tasks in one chain have a single one. The order is unique exactly when each task in it needs the one directly before it.

So a test should not compare your order with one fixed list. It should check the rule, as `is_good_plan` does. If a task wants one certain order, it must say how to choose, for example "of all possible tasks, take the first in the alphabet".

Why not sort with a comparison? A sort needs an answer for any two tasks. Here many pairs have none: neither Maths nor Programming comes first.

The same idea orders the steps of a build tool, the cells of a spreadsheet and the packages of an installation.


## Count the needs that are still open {#incoming-edge-counts}
<!-- locator: Idea 2 -->
<!-- concept: incoming-edge-counts -->
<!-- level: beginner -->

Now Mika has to **find** a good plan. Each course gets a card, and on the card stands one number: how many of its needs are still open.

- Maths: 0. Programming: 0.
- Statistics: 1.
- Data Science: 2.

Every card with a 0 goes on the pile "ready". Mika takes a card from this pile, say Maths, and passes the course. Then every course that needs Maths has one open need less. The number on the card of Statistics falls from 1 to 0, and the card goes on the pile.

Data Science goes from 2 to 1 when Statistics is passed. It has to wait for Programming too. At 0 it is ready.

Mika never compares two whole plans. One question is enough each time: **which card has reached 0?**

What the parts stand for:

- the number on the card is the count of **incoming links**
- the pile "ready" is a queue
- passing a course takes its outgoing links away

<!-- level: intermediate -->

For each course the program needs its count, and the list of courses that wait for it.

```python
from collections import deque

def plan(needs):
    left = {course: len(needs[course]) for course in needs}
    waiting_for = {course: [] for course in needs}
    for course in needs:
        for need in needs[course]:
            waiting_for[need].append(course)
    ready = deque(c for c in needs if left[c] == 0)
    order = []
    while ready:
        course = ready.popleft()
        order.append(course)
        for later in waiting_for[course]:
            left[later] -= 1
            if left[later] == 0:
                ready.append(later)
    return order
```

- **Start:** Maths and Programming are ready.
- **Take Maths:** Statistics falls to 0 and joins.
- **Take Programming:** Data Science falls from 2 to 1.
- **Take Statistics:** Data Science falls to 0 and joins.
- **Take Data Science.** The order is complete.

`waiting_for` is `needs` turned around. Without it, you would have to search all lists after each course.

A course joins the queue exactly once, at the moment when its count **becomes** 0.

<!-- level: advanced -->

This is **Kahn's algorithm**. Why is the order right? A course joins the queue only when all its needs have been taken out and written down. So each need stands before it.

**Cost:** each course joins and leaves the queue once, and each need is subtracted once. The time is O(courses + needs), and the memory is the same for the turned lists.

The queue is not essential. Every ready course is a safe choice, so a stack or a set gives a good order too. A heap gives the first one in the alphabet at each step, at the price of a factor log n.

If you take the ready courses in rounds, like floors in a building, you get the smallest number of terms, as long as you may take any number of courses in one term. A course in round k has a chain of k - 1 courses before it.

A second way uses depth-first search. It writes a task down when all tasks behind it are finished, and turns the list around at the end.


## If nothing is ready, there is a circle {#dependency-cycles}
<!-- locator: Idea 3 -->
<!-- concept: dependency-cycles -->
<!-- level: beginner -->

The next plan of study has a mistake in it:

- Drawing needs nothing.
- Physics needs Labs.
- Labs needs Safety.
- Safety needs Physics.
- Robotics needs Physics.

Mika fills in the cards. Drawing has a 0, and all the others have a 1. Mika passes Drawing. No card changes. Now the pile "ready" is empty, but four cards are left.

Physics waits for Labs, Labs for Safety, and Safety for Physics. Each of them waits for the next one, and nobody can be first. No order in the world solves this.

So Mika needs no special search for circles. Count at the end: 1 course passed, and 5 are on the list. **If cards are left over, there is a circle.**

What the parts stand for:

- the ring Physics, Labs, Safety is a **cycle** of needs
- Robotics is not in the ring, but it waits behind it
- the test is one comparison: how many were done, and how many there are

<!-- level: intermediate -->

The loop from before stays as it is. Only the last line changes.

```python
    return order if len(order) == len(needs) else []
```

For the plan above:

- **Start:** the counts are Drawing 0, Physics 1, Labs 1, Safety 1, Robotics 1. Only Drawing is ready.
- **Take Drawing:** nobody waits for it. The queue is empty.
- **End:** `order` has 1 course, but there are 5. The result is [].

Two things are easy to mix up:

- **The leftover tasks are not all in the circle.** Robotics is left over too, because its need, Physics, never gets done. To find the circle itself, start at a leftover task and follow open needs until a task comes again.
- **An empty result can have two reasons.** If there are no tasks at all, the right order is also []. If the caller must know the difference, return None or raise an error for a circle.

A task that needs itself is the smallest circle. Its count is 1 and never falls.

<!-- level: advanced -->

Why does a leftover prove a circle? Suppose that some tasks are left and none is ready. Each of them has an open need, and this need is left over too. So follow the open needs from one task to the next. This walk never gets stuck, but there is only a finite number of tasks. So some task comes twice, and the way between the two visits is a circle.

The other direction is simple. The first task of a circle that is taken out would need the one before it in the circle, and that one is not done yet. So no task of a circle ever becomes ready.

Depth-first search finds circles too, but one mark is not enough. It needs three states: new, in progress, finished. A link to a task that is **in progress** closes a circle. A link to a finished one does not.

**Where the picture breaks down:** a university would break the circle: somebody gives Mika permission to take Physics early. The program cannot decide which need may be dropped. It can only report the circle.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting) on Wikipedia, with Kahn's algorithm and the way with depth-first search.
- [graphlib](https://docs.python.org/3/library/graphlib.html) in the Python documentation, a ready-made class that gives such an order and reports circles.
- On LeetCode: Course Schedule.
