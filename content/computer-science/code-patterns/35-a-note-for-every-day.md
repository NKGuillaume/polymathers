---
slug: a-note-for-every-day
title: A note for every day
objectives:
- Say in one sentence what a table entry means
- Set the start cases and fill in a working order
- Keep only the entries that are still needed
concepts:
- entry-meaning
- start-cases-and-order
- keep-the-last-values
exercises:
- key: entry-meaning-do-1-reason
  concept: entry-meaning
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A stall earns 5, 8, 2 and 4 euros on four days, if it opens. It may not open two days in a row. The notes
    say 5, 8, 8, 12, where each note is the most money from the days up to that one. What does the third note, 8,
    say?'
  options:
  - text: The third day alone earns 8 euros
    note: The third day earns 2. A note speaks about more than its own day.
  - text: Three days can bring 8 at most
    correct: true
  - text: The most with day three open is 8
    note: With day three open you get 5 and 2. What is that together?
  reference_answer: A note is the best result for all days so far, open on the last one or not.
  difficulty: 1
- key: entry-meaning-do-2-reason
  concept: entry-meaning
  kind: check
  dimension: application
  format: blanks
  prompt: 'A stall earns 6, 7, 5 and 9 euros, and may not open two days in a row. Each note is the most money from
    the days so far. Fill in the notes.'
  text: |-
    After day 1: {{6}}
    After day 2: {{7}}
    After day 3, the larger of 7 and 6 + 5: {{11}}
    After day 4, the larger of 11 and 7 + 9: {{16}}
  decoys:
  - '13'
  - '20'
  replies:
  - piece: '13'
    gap: 2
    note: Days 1 and 2 are neighbours, so only one of them can be open.
  - piece: '20'
    gap: 4
    note: Day 4 can be added to the note from two days before it, not to the one from yesterday.
  reference_answer: Each day you compare two cases. Closed keeps yesterday's note. Open adds today to the note from
    two days back.
  difficulty: 2
- key: entry-meaning-do-3-rebuild
  concept: entry-meaning
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `pay` holds what each day would earn, all amounts above zero. Return the most money if no two days in a row are worked. The list `best` starts with two zeros, for the time before the first day.

    Example: `most_money([6, 7, 5, 9])` returns `16`.
  code: true
  text: |-
    def most_money(pay):
        best = [0, 0]
        for amount in pay:
            skip = {{best[-1]}}
            work = {{best[-2]}} + amount
            best.append({{max(skip, work)}})
        return best[-1]
  decoys:
  - best[0]
  - skip + work
  replies:
  - piece: best[-1]
    gap: 2
    note: This works two days in a row. `most_money([5, 8])` returns `13`.
  - piece: best[-2]
    gap: 1
    note: Skipping today keeps yesterday's note, not the one before. `most_money([9, 1])` returns `1`.
  - piece: skip + work
    gap: 3
    note: These are two plans for the same days. You pick one of them. `most_money([5, 8])` returns `13`.
  reference_answer: '`best[-1]` is yesterday''s note and `best[-2]` the one before. Keep the better of skipping
    and working.'
  difficulty: 3
- key: entry-meaning-do-4-reason
  concept: entry-meaning
  kind: check
  dimension: comprehension
  format: choice
  prompt: You are about to build a table `best` over a list of days. Which sentence about `best[i]` is clear enough
    to build on?
  options:
  - text: A good value that is found near day number i
    note: Nobody could check whether a number is right with this sentence.
  - text: The money that day number i brings if it is worked
    note: That is the input again. A table entry holds the answer to a smaller question.
  - text: The most money that the first i days can bring
    correct: true
  reference_answer: It names which days count and what is measured. So any entry can be checked by hand.
  difficulty: 2
- key: start-cases-and-order-do-1-reason
  concept: start-cases-and-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: A path is laid with slabs 1 m and 3 m long. In how many ways can a path of 4 m be laid, if the order of
    the slabs matters?
  options:
  - text: Two ways
    note: Where can the long slab go? Try it first and last.
  - text: Three ways
    correct: true
  - text: Four ways
    note: List the paths with four short slabs and with one long one.
  reference_answer: '1111, 13 and 31. Those are the 2 ways that end in a short slab and the 1 way that ends in
    a long one.'
  difficulty: 1
- key: start-cases-and-order-do-2-reason
  concept: start-cases-and-order
  kind: check
  dimension: application
  format: blanks
  prompt: Slabs are 1 m and 3 m long. A path of m metres ends in one of them, so ways(m) = ways(m - 1) + ways(m
    - 3). Fill in the table.
  text: |-
    For 0, 1 and 2 m there is {{1}} way each
    3 m: {{2}} ways
    4 m: {{3}} ways
    5 m: {{4}} ways
    6 m: {{6}} ways
  decoys:
  - '5'
  - '8'
  replies:
  - piece: '5'
    gap: 5
    note: Add the entry for 5 m and the entry for 3 m.
  - piece: '8'
    gap: 5
    note: The second entry to add is three back, not two back.
  reference_answer: Each entry is the one before it plus the one three before it.
  difficulty: 1
- key: start-cases-and-order-do-3-rebuild
  concept: start-cases-and-order
  kind: check
  dimension: application
  format: order
  prompt: |-
    Return in how many ways a path of `length` metres can be laid with slabs of 1 m and 3 m. The order of the slabs matters, and a path of 0 m can be laid in one way.

    Example: `path_ways(5)` returns `4`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - 'def path_ways(length):'
  - '    count = [1] * (length + 1)'
  - '    for metre in range(3, length + 1):'
  - '        count[metre] = count[metre - 1] + count[metre - 3]'
  - '    return count[length]'
  decoys:
  - '    count = [0] * (length + 1)'
  - '    for metre in range(length, 2, -1):'
  replies:
  - piece: '    count = [0] * (length + 1)'
    note: With nothing to start from, all sums are zero. `path_ways(5)` returns `0`.
  - piece: '    for metre in range(length, 2, -1):'
    note: Long paths are now worked out before the shorter ones they read. `path_ways(5)` returns `2`.
  reference_answer: Set the start cases, then fill from short to long, so that each entry reads finished ones.
  difficulty: 3
- key: start-cases-and-order-do-4-reason
  concept: start-cases-and-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: Why does the loop for the slab paths go from short paths to long ones?
  options:
  - text: Each entry reads shorter ones, which must be done
    correct: true
  - text: Python can fill a list from the front and nowhere else
    note: Any position of an existing list can be set at any time.
  - text: Short paths take more time, so they should come first
    note: Each entry is one sum. The order is about what depends on what.
  reference_answer: An entry that is read before it is worked out gives a wrong sum.
  difficulty: 2
- key: keep-the-last-values-do-1-reason
  concept: keep-the-last-values
  kind: check
  dimension: comprehension
  format: choice
  prompt: The rule is ways(m) = ways(m - 1) + ways(m - 3), filled from small to large. How many of the latest entries
    must you keep?
  options:
  - text: Three
    correct: true
  - text: Two
    note: The entry two back is not read now. Is it read one step later?
  - text: All of them
    note: How far back does the rule ever look?
  reference_answer: The entry two back is not read now, but in the next step it is three back. So three are needed.
  difficulty: 2
- key: keep-the-last-values-do-2-reason
  concept: keep-the-last-values
  kind: check
  dimension: application
  format: blanks
  prompt: A stall earns 3, 8, 6 and 7 euros and may not open two days in a row. Only two numbers are kept, the note
    before the last one and the last one. Both start at 0. Fill in the last note after each day.
  text: |-
    Day 1: the last note is {{3}}
    Day 2: it is {{8}}
    Day 3: the larger of 8 and 3 + 6, so {{9}}
    Day 4: the larger of 9 and 8 + 7, so {{15}}
  decoys:
  - '14'
  - '24'
  replies:
  - piece: '14'
    gap: 3
    note: Days 2 and 3 are neighbours, so their money cannot be added.
  - piece: '24'
    gap: 4
    note: Day 4 is added to the note before the last one, and only the larger result is kept.
  reference_answer: Each step needs just the last note and the one before it.
  difficulty: 1
- key: keep-the-last-values-do-3-rebuild
  concept: keep-the-last-values
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Return the most money if no two days in a row are worked, keeping two numbers instead of a table. All amounts are above zero.

    Example: `most_money([3, 8, 6, 7])` returns `15`.
  code: true
  text: |-
    def most_money(pay):
        before, last = {{0, 0}}
        for amount in pay:
            before, last = {{last}}, {{max(last, before + amount)}}
        return last
  decoys:
  - before
  - max(last, last + amount)
  - 1, 1
  replies:
  - piece: before
    gap: 2
    note: The old value never moves on, so it stays 0. `most_money([5, 1, 5])` returns `5`.
  - piece: max(last, last + amount)
    gap: 3
    note: Now neighbouring days are added. `most_money([5, 8])` returns `13`.
  - piece: 1, 1
    gap: 1
    note: Before the first day there is no money yet. `most_money([5])` returns `6`.
  reference_answer: The last note becomes the one before, and the new note takes its place. Both happen in one line,
    so the old values are read first.
  difficulty: 3
- key: keep-the-last-values-do-4-recognise
  concept: keep-the-last-values
  kind: check
  dimension: application
  format: sort
  prompt: Which of these questions can be answered while keeping only a few numbers, and which need the whole table?
  groups:
    A few numbers are enough:
    - The most money with no two days in a row
    - The number of paths with 1 m and 3 m slabs
    - The length of the longest rise in visitor numbers
    The whole table is needed:
    - Which days to work to earn that most money
    - The path counts for many lengths, asked one by one later
  reference_answer: A single number as the answer needs only what the next step reads. The way back, or later questions,
    need the old entries.
  difficulty: 3
- key: entry-meaning-recall-1-reason
  concept: entry-meaning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the first thing to settle when you plan a table?
  options:
  - text: What one entry of the table stands for
    correct: true
  - text: How few variables can replace the table
    note: That is the last step, once the table works.
  - text: In which direction the loop should run
    note: You cannot know this before you know what an entry reads.
  reference_answer: The meaning comes first. The rule, the start cases and the order all follow from it.
  difficulty: 1
- key: entry-meaning-recall-2-reason
  concept: entry-meaning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You know what an entry means. Where does the rule that fills it come from?
  options:
  - text: From the largest number that the input holds
    note: One large value says nothing about how smaller answers combine.
  - text: From what can happen at the last step
    correct: true
  - text: From sorting the input before the table is built
    note: Here the order of the days matters, so sorting would destroy it.
  reference_answer: Ask what can happen at the end. Each option leaves a smaller problem, which is an earlier entry.
  difficulty: 2
- key: entry-meaning-solve-1-rebuild
  concept: entry-meaning
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A rise is a row of neighbouring days in which each day has more visitors than the one before. `ending[i]`
    is the length of the rise that ends on day `i`. There is at least one day. `longest_rise([1, 2, 3, 1])` should
    return `3`, but returns `1`. Find the line to fix.
  code: true
  lines:
  - |-
    def longest_rise(visitors):
        ending = [1] * len(visitors)
  - '    for day in range(1, len(visitors)):'
  - '        if visitors[day] > visitors[day - 1]:'
  - '            ending[day] = ending[day - 1] + 1'
  - '    return ending[-1]'
  wrong: 4
  fix: '    return max(ending)'
  decoys:
  - '    return sum(ending)'
  - '    return len(ending)'
  replies:
  - piece: '    return sum(ending)'
    note: The entries count overlapping rises, so adding them means nothing. `longest_rise([1, 2])` returns `3`.
  - piece: '    return len(ending)'
    note: This is the number of days. `longest_rise([2, 1])` returns `2`.
  reference_answer: An entry speaks about rises that end on one day. The longest rise can end on any day, so take
    the largest entry.
  difficulty: 3
- key: entry-meaning-solve-2-transfer
  concept: entry-meaning
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    A row of stepping stones each has a toll. You start on the first stone and must end on the last, moving 1 or 2 stones forward each time. You pay the toll of each stone you stand on. `cost[i]` is the cheapest total to stand on stone `i`. Tolls are not negative, and there is at least one stone.

    Example: `cheapest_crossing([1, 9, 1])` returns `2`.

    Type the missing parts.
  code: true
  text: |-
    def cheapest_crossing(tolls):
        cost = [tolls[0]]
        for stone in range(1, len(tolls)):
            reach = cost[stone - 1]
            if stone >= 2:
                reach = min(reach, cost[{{stone - 2}}])
            cost.append({{reach + tolls[stone]}})
        return cost[{{-1}}]
  typed: true
  accept:
  - []
  - - tolls[stone] + reach
  - - len(tolls) - 1
    - len(cost) - 1
  decoys:
  - stone - 1
  - reach
  - '0'
  replies:
  - piece: stone - 1
    gap: 1
    note: Both numbers to choose from are then the same, so no stone is ever jumped over. `cheapest_crossing([1,
      9, 1])` returns `11`.
  - piece: reach
    gap: 2
    note: The toll of the stone you land on is missing. `cheapest_crossing([3, 4])` returns `3`.
  - piece: '0'
    gap: 3
    note: This is the cost of the first stone, not of the last. `cheapest_crossing([3, 4])` returns `3`.
  reference_answer: You arrive from one of the two stones before. Take the cheaper of them and add the toll of this
    stone.
  difficulty: 4
- key: entry-meaning-solve-3-recognise
  concept: entry-meaning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'All daily amounts are above zero, there are at least two days, and no two days in a row are worked. Table
    A: the most from the first i days. Table B: the most from the first i days if day i is worked. Where does each
    hold the final answer?'
  options:
  - text: 'A: the last entry. B: the last entry'
    note: In table B the last day is worked. Must the best plan work on the last day?
  - text: 'A: the largest entry. B: the last entry'
    note: Table B's last entry forces the last day. Which other day might end a best plan?
  - text: 'A: the last. B: the larger of the last two'
    correct: true
  reference_answer: A best plan works on the last day or the one before, else one more day could be added. In A the
    last entry covers both cases.
  difficulty: 4
- key: start-cases-and-order-recall-1-reason
  concept: start-cases-and-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a start case?
  options:
  - text: The first value that stands in the input
    note: It may appear in one, but that is not what makes it a start case.
  - text: The entry that the loop works out first
    note: That entry comes from the rule. What must be there before it?
  - text: An entry you set directly, without the rule
    correct: true
  reference_answer: The rule builds on smaller entries. At the bottom there are none, so you set those by hand.
  difficulty: 1
- key: start-cases-and-order-recall-2-reason
  concept: start-cases-and-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In which order may the entries of a table be filled?
  options:
  - text: Any order in which what an entry reads is ready
    correct: true
  - text: Only from the lowest position to the highest one
    note: That is common, but some tables read later positions.
  - text: Only in the order in which the input is given
    note: A table can run against the input and still work.
  reference_answer: The one rule is that an entry is filled after all the entries it reads.
  difficulty: 2
- key: start-cases-and-order-solve-1-rebuild
  concept: start-cases-and-order
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A child climbs stairs, taking 1, 2 or 3 steps at a time. This function should return in how many ways
    `steps` steps can be climbed. `steps` is 0 or more, and 0 steps count as one way. `stair_ways(3)` should return
    `4`, but returns `3`. Find the line to fix.
  code: true
  lines:
  - 'def stair_ways(steps):'
  - '    count = [1, 1, 1]'
  - '    for step in range(3, steps + 1):'
  - '        count.append(count[step - 1] + count[step - 2] + count[step - 3])'
  - '    return count[steps]'
  wrong: 1
  fix: '    count = [1, 1, 2]'
  decoys:
  - '    count = [0, 1, 2]'
  - '    count = [1, 2, 3]'
  replies:
  - piece: '    count = [0, 1, 2]'
    note: With no steps there is one way, to stay where you are. `stair_ways(3)` returns `3`.
  - piece: '    count = [1, 2, 3]'
    note: Each entry stands one place too early. `stair_ways(1)` returns `2`.
  reference_answer: Two steps can be climbed as 1 and 1, or as 2. So the third start case is 2.
  difficulty: 3
- key: start-cases-and-order-solve-2-transfer
  concept: start-cases-and-order
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    Day `i` offers a job that pays `pay[i]`. If you take it, you must then rest for `rest[i]` days. Return the most you can earn. Here `best[day]` is the most from that day to the end, so the loop runs backwards.

    Example: `most_pay([5, 4, 3], [2, 0, 0])` returns `7`.

    Type the missing parts.
  code: true
  text: |-
    def most_pay(pay, rest):
        best = [0] * (len(pay) + 1)
        for day in range({{len(pay) - 1}}, -1, -1):
            after = min(len(pay), {{day + rest[day] + 1}})
            best[day] = max({{best[day + 1]}}, pay[day] + best[after])
        return best[0]
  typed: true
  accept:
  - []
  - - day + 1 + rest[day]
    - rest[day] + day + 1
    - rest[day] + 1 + day
  - - best[1 + day]
  decoys:
  - len(pay)
  - day + rest[day]
  - best[day - 1]
  replies:
  - piece: len(pay)
    gap: 1
    note: There is no job with that number, only the extra zero in `best`. `most_pay([4], [0])` stops with an `IndexError`.
  - piece: day + rest[day]
    gap: 2
    note: With no rest, a job then reads its own unfinished entry. `most_pay([9, 1], [1, 0])` returns `9`, and `most_pay([1,
      9], [0, 0])` returns `9`.
  - piece: best[day - 1]
    gap: 3
    note: That entry is not filled yet when the loop goes backwards. `most_pay([1, 9], [1, 0])` returns `1`.
  reference_answer: From each day you skip the job, or take it and jump past the rest days. Both read later entries,
    so later days are filled first.
  difficulty: 5
- key: start-cases-and-order-solve-3-recognise
  concept: start-cases-and-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: In a table, `best[day]` is the most money from that day to the last one. In which direction must the loop
    fill it?
  options:
  - text: From the first day to the last, as days happen
    note: An entry here reads about the days after it. Are those ready?
  - text: From the last day to the first one
    correct: true
  - text: Either way, since a list can be read anywhere
    note: Reading is allowed, but the entry read must already hold its value.
  reference_answer: The meaning says which entries are read. "From this day on" reads later days, so fill those
    first.
  difficulty: 2
- key: keep-the-last-values-recall-1-reason
  concept: keep-the-last-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When can a table be replaced by a few variables?
  options:
  - text: When the input has been sorted before the loop
    note: Sorting says nothing about how far back the rule looks.
  - text: When each entry reads only a few of the latest ones
    correct: true
  - text: When the whole table has under a hundred entries
    note: Size does not matter. Which old entries are still read?
  reference_answer: What the rule will never read again can be forgotten.
  difficulty: 1
- key: keep-the-last-values-recall-2-reason
  concept: keep-the-last-values
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You keep only the last two values instead of the table. What do you give up?
  options:
  - text: Some of the exactness of the final result
    note: The sums are the same ones, in the same order.
  - text: The linear running time of the one loop
    note: The loop still does a fixed amount of work for each day.
  - text: A way back to the choices behind the result
    correct: true
  reference_answer: To say which days were worked, you walk back through the old entries. Without them you cannot.
  difficulty: 2
- key: keep-the-last-values-solve-1-rebuild
  concept: keep-the-last-values
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: |-
    Return the number of paths of `length` metres made of 1 m and 3 m slabs, keeping three numbers only. They are the counts for the three latest lengths, and lengths below 0 count 0.

    Example: `path_ways(5)` returns `4`.

    Put the pieces in order. Two pieces are mistakes. Leave them out.
  code: true
  items:
  - 'def path_ways(length):'
  - '    three, two, one = 0, 0, 1'
  - '    for _ in range(length):'
  - '        three, two, one = two, one, one + three'
  - '    return one'
  decoys:
  - '        three, two, one = one, two, one + three'
  - '    three, two, one = 1, 1, 1'
  replies:
  - piece: '        three, two, one = one, two, one + three'
    note: The values do not move along one place each step. `path_ways(5)` returns `8`.
  - piece: '    three, two, one = 1, 1, 1'
    note: A path cannot have a length below zero, so those counts are 0. `path_ways(5)` returns `9`.
  reference_answer: '`one` is the newest count and `three` the oldest. Each step moves all of them along by one.'
  difficulty: 3
- key: keep-the-last-values-solve-2-transfer
  concept: keep-the-last-values
  kind: end_check
  stage: transfer
  dimension: application
  format: blanks
  prompt: |-
    `changes` holds the gain or loss of each day, and there is at least one day. Return the largest total of a run of neighbouring days. A run has at least one day. `ending` is the best total of a run that ends today.

    Example: `best_run([4, -6, 3, 2])` returns `5`.

    Type the missing parts.
  code: true
  text: |-
    def best_run(changes):
        ending = best = {{changes[0]}}
        for change in changes[1:]:
            ending = max(change, {{ending + change}})
            best = {{max(best, ending)}}
        return best
  typed: true
  accept:
  - []
  - - change + ending
  - - max(ending, best)
  decoys:
  - '0'
  - best + change
  - max(best, change)
  replies:
  - piece: '0'
    gap: 1
    note: An empty run is not allowed, so 0 may be too high. `best_run([-3, -2])` returns `0`.
  - piece: best + change
    gap: 2
    note: The best run so far may have ended long ago. `best_run([5, -1, 5])` returns `10`.
  - piece: max(best, change)
    gap: 3
    note: This compares with today alone and forgets the run. `best_run([2, 3])` returns `3`.
  reference_answer: A run that ends today either starts today or extends yesterday's run. The answer is the best
    ending seen.
  difficulty: 4
- key: keep-the-last-values-solve-3-recognise
  concept: keep-the-last-values
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A rule reads: best[i] is the largest of best[j] + bonus(j, i), over every j before i. Can the table be
    replaced by two variables?'
  options:
  - text: Yes, because a maximum compares two values
    note: A maximum can go over many values, one pair at a time. Which values must still be there?
  - text: Yes, if the input list is short enough
    note: The length changes how much is stored, not which entries are read.
  - text: No, because any earlier entry may be read
    correct: true
  reference_answer: The rule looks back without limit, so every entry has to be kept.
  difficulty: 3
- key: keep-the-last-values-connect-1-reason
  concept: keep-the-last-values
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'For the longest rise, `ending[i]` is the length of the rise that ends on day i. Besides the visitor numbers,
    which two numbers are enough to carry along?'
  options:
  - text: The longest rise so far and the number of the day
    note: When today is higher than yesterday, what do you need to add 1 to?
  - text: The rise that ends today and the longest so far
    correct: true
  - text: The two rises that end on the last two days
    note: Where would the longest rise of last week be kept?
  reference_answer: The rule reads only the rise that ends yesterday. The answer is the largest one seen, so keep
    that too.
  difficulty: 3
- key: entry-meaning-connect-2-reason
  concept: entry-meaning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Three days pay 4, 5 and 4, and no two days in a row are worked. Why does the greedy rule "take the best
    paid day first" fail here?'
  options:
  - text: Taking the 5 blocks both fours, which make 8
    correct: true
  - text: It is correct, but slower than filling a table
    note: Work out what the rule earns on these three days.
  - text: Days have an order, so they cannot be picked by pay
    note: Any day can be picked first. The question is what that pick costs.
  reference_answer: A table compares "work today" with "skip today" at every day, so no early pick is locked in.
  difficulty: 3
---

## Say what an entry means {#entry-meaning}
<!-- locator: Idea 1 -->
<!-- concept: entry-meaning -->
<!-- level: beginner -->

A woman has a market stall. She knows what each day would bring: 6, 7, 5, 9 euros. The work is hard, so she never opens two days in a row. Which days should she pick?

She takes a notebook and writes one note under each day. Each note answers the same question: **what is the most I can earn from the days up to here?**

Under day 1 she writes 6. Under day 2 she writes 7. For day 3 there are two ways. Stay closed, and keep 7. Or open, and add 5 to the note from two days back, 6. That makes 11. She writes 11.

The note is useful only because she knows exactly what it says.

What the parts stand for:

- the notebook is the **table**
- a note is an **entry**
- the sentence "the most I can earn from the days up to here" is its **meaning**

<!-- level: intermediate -->

This is **dynamic programming**. Data Structures and Algorithms showed the idea of storing answers. Here you learn to design the table.

Write the meaning as a comment to yourself, before any code: "`best[i]` is the most money from the first `i` days."

Then ask what can happen on the last day:

- **Closed:** you earn `best[i - 1]`.
- **Open:** you earn `pay` of that day plus `best[i - 2]`.

```python
def most_money(pay):
    best = [0, 0]
    for amount in pay:
        skip = best[-1]
        work = best[-2] + amount
        best.append(max(skip, work))
    return best[-1]
```

The two zeros stand for the time before day 1, so the first days need no special test.

`most_money([6, 7, 5, 9])` builds 0, 0, 6, 7, 11, 16.

<!-- level: advanced -->

The same problem allows other meanings, such as "the most money if day i is open". Then the answer sits in a different place, and the rule looks back over several entries. A good meaning gives a short rule and an obvious final answer.

Sometimes the plain meaning is not enough to write a rule. "The longest rise in the first i days" does not say whether today may extend it. "The rise that **ends** on day i" does. So the answer is then the largest entry.

The rule is right for a simple reason. Every plan for i days either opens on day i or does not. Both cases are covered, and in each the earlier days are planned as well as possible.

**Cost:** one entry per day, each in constant time: O(n) time and O(n) memory.

**Where the picture breaks down:** a stall owner knows the days only roughly. A table needs all amounts to be given.


## Start cases, then in order {#start-cases-and-order}
<!-- locator: Idea 2 -->
<!-- concept: start-cases-and-order -->
<!-- level: beginner -->

A gardener lays a path with slabs that are 1 m or 3 m long. In how many ways can it be done for 6 m?

The last slab is either short or long. If it is short, the rest is a path of 5 m. If it is long, the rest is 3 m. So the count for 6 is the count for 5 plus the count for 3.

So the gardener writes a card with the counts, shortest path first. The paths of 0, 1 and 2 m can each be laid in just one way, and the gardener writes these down directly. Then come 3 m, 4 m, 5 m and 6 m: 2, 3, 4, 6, each a sum of two numbers that are on the card already.

What the parts stand for:

- the counts written down directly are the **start cases**
- shortest path first is the **fill order**
- "last slab short or long" gives the **rule**

<!-- level: intermediate -->

```python
def path_ways(length):
    count = [1] * (length + 1)
    for metre in range(3, length + 1):
        count[metre] = count[metre - 1] + count[metre - 3]
    return count[length]
```

The list starts full of ones. That gives the start cases for 0, 1 and 2, and the loop overwrites the rest.

Why is there one way for 0 m? Laying nothing is one way to do it. A 3 m path with one long slab reads `count[0]`, and that slab must be counted once.

Check start cases on the smallest inputs: 0, 1, 2, 3.

The order is from short to long, because each entry reads shorter ones. If the meaning were "from here to the end", you would fill from the back.

<!-- level: advanced -->

**Fill order** is any order in which every entry comes after the ones it reads. For one row that is usually left to right or right to left. With two inputs it can be row by row.

The other style, memoisation, lets recursion find the order for you: ask for the big case, and it asks for the small ones. It needs the same start cases, as the base cases of the recursion. Python stops at a depth of about 1000 calls, so long rows are safer as a loop.

A wrong start case rarely crashes. It gives numbers that look fine and are off. So test the smallest inputs against a slow, obvious method.

**Cost:** O(n) additions. The numbers themselves grow fast, and very large ones take longer to add.

**Where the picture breaks down:** a gardener can simply try the slabs on the ground. For 100 m there are far too many ways for that, and only the card helps.


## Keep only what is still needed {#keep-the-last-values}
<!-- locator: Idea 3 -->
<!-- concept: keep-the-last-values -->
<!-- level: beginner -->

The stall owner looks at her notebook. To write today's note she reads only two old ones: yesterday's, and the one before that. She never turns back further.

So she needs no notebook. Two sticky notes are enough. Each evening she moves them on: the old "yesterday" becomes "the day before", and the new number becomes "yesterday".

One thing is lost. With two sticky notes she knows **how much** she can earn, but no longer **which days** to open.

What the parts stand for:

- the two sticky notes are two **variables**
- moving them on is one **assignment**
- the lost pages are the old **entries**

<!-- level: intermediate -->

```python
def most_money(pay):
    before, last = 0, 0
    for amount in pay:
        before, last = last, max(last, before + amount)
    return last
```

For 3, 8, 6, 7 the two numbers go: (0, 3), (3, 8), (8, 9), (9, 15).

The line with two names on each side reads the old values first and only then stores the new ones. Written as two lines, the second would read a value that was just changed.

Do this in two steps: first make the table work, then shrink it.

How many values to keep? As many as the rule looks back. With `count[metre - 3]` it is three.

<!-- level: advanced -->

Memory drops from O(n) to O(1), counting each number as one unit. Time stays O(n).

It works only if the rule looks back a **fixed** distance. A rule over all earlier entries needs them all.

To recover the chosen days, keep the table and walk backwards from the end: if `best[i]` equals `best[i - 1]`, day i can stay closed, and you step back one. Otherwise it is open, and you step back two.

In an interview, offer the table first and then say: "Only the last two entries are read, so I can keep two variables." It shows that you see what the rule depends on.

**Where the picture breaks down:** a person could keep the old notebook at no cost. A program pays for every entry it keeps.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dynamic programming](https://jeffe.cs.illinois.edu/teaching/algorithms/book/03-dynprog.pdf), a chapter of the open textbook Algorithms by Jeff Erickson.
- [Dynamic programming](https://en.wikipedia.org/wiki/Dynamic_programming) on Wikipedia.
- On LeetCode: House Robber, Climbing Stairs, Min Cost Climbing Stairs, Maximum Subarray.
