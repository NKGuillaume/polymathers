---
slug: is-there-anything-faster
title: Is there anything faster?
objectives:
- Give a reason why no solution can need fewer steps
- Name the fact that decides between two right solutions, and where the choice flips
concepts:
- cost-floor
- choosing-between-right-answers
exercises:
- key: cost-floor-recall-1
  concept: cost-floor
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What does a floor tell you about a task?
  typed: true
  text: No solution can need {{fewer}} steps. But a floor does not say that somebody has {{reached}} it.
  decoys:
  - more
  - missed
  accept:
  - - Fewer
    - less
  - - Reached
    - met
    - achieved
    - found
    - hit
    - attained
  reference_answer: A floor says what is impossible. Whether some code gets down to it is another question.
  difficulty: 1
- key: cost-floor-recall-2
  concept: cost-floor
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You look for the largest of n numbers in no order. Why must you read them all?
  typed: true
  text: An unread number could be the {{largest}}. If the list is {{sorted}}, this reason falls away.
  decoys:
  - smallest
  - long
  accept:
  - - Largest
    - biggest
    - greatest
    - highest
    - maximum
    - max
    - answer
  - - Sorted
    - ordered
    - in order
  reference_answer: Without an order, each place can hold the largest number. With an order, you know where it stands.
  difficulty: 1
- key: cost-floor-apply-1
  concept: cost-floor
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A list of 100,000 numbers is sorted from the smallest to the largest. You must return the largest. What
    is the floor now?
  options:
  - text: 1 look
    correct: true
  - text: 100,000 looks
    note: That is the floor without an order. Here you know where the largest number stands.
  - text: About 17 looks
    note: Halving finds a number whose place you do not know. The place of the largest is known.
  reference_answer: The largest number stands at the end. A promise about the input can lower the floor.
  difficulty: 2
- key: choosing-between-right-answers-recall-1
  concept: choosing-between-right-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You can scan a list for each search, or sort it once and then halve it. What do you have to know before
    you choose?
  typed: true
  text: I must know how many {{searches}} will come. If there is only one, I {{scan}}.
  decoys:
  - names
  - sort
  accept:
  - - Searches
    - lookups
    - look-ups
    - questions
    - queries
    - search requests
  - - Scan
    - scan it
    - read it once
    - read the list
  reference_answer: One scan is cheaper than sorting. With many searches, the sort is paid back.
  difficulty: 1
- key: choosing-between-right-answers-recall-2
  concept: choosing-between-right-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: 'A million names: a scan takes 1 million looks, and sorting takes about 20 million steps.'
  typed: true
  text: Sorting pays for itself after about {{20}} searches. Besides the steps, compare how much {{memory}} each
    plan needs.
  decoys:
  - 1,000,000
  - names
  accept:
  - []
  - - Memory
    - space
    - storage
    - extra memory
    - room
  reference_answer: 20 scans cost 20 million looks, as much as the sort. A plan has two prices, steps and memory.
  difficulty: 1
- key: choosing-between-right-answers-apply-1
  concept: choosing-between-right-answers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You get a million numbers and must find the two that are closest together. Set or sorted list?
  options:
  - text: Sorted, because close numbers become neighbours
    correct: true
  - text: A set, because it takes fewer steps to build
    note: It does, but it only answers "Is exactly this number there?"
  - text: Either one, because both show equal numbers
    note: Equal numbers may not exist. You need the closest ones.
  reference_answer: Here the question decides, and not the number of searches. Close numbers need an order.
  difficulty: 2
- key: choosing-between-right-answers-connect-1
  concept: choosing-between-right-answers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'One name must be found, once, in a list of a million names in no order. Ben says: "I sort first. Then
    20 looks are enough." What is right?'
  options:
  - text: Sorting reads every name too, so one scan is cheaper
    correct: true
  - text: Ben is right, because 20 looks are fewer than a million
    note: The sort comes before the 20 looks, and it costs about 20 million steps.
  - text: Ben gets wrong answers, because 20 is below the floor
    note: The answer is right. But the sort counts as well, and with it Ben is far above the floor.
  reference_answer: Without an order, the name can stand in any place, so a million looks is the floor. One scan
    meets it.
  difficulty: 3
- key: cost-floor-do-1
  concept: cost-floor
  kind: check
  dimension: application
  format: order
  prompt: Sam proves that every number must be read to find the largest one. Put the steps in order.
  items:
  - Suppose some code leaves one number unread
  - Make that number larger than all the others
  - The code sees no change and gives its old answer
  - The old answer is now wrong
  - So every number must be read
  replies:
  - piece: So every number must be read
    before: The old answer is now wrong
    note: This is what you want to show. First you need the case in which the code fails.
  - piece: The code sees no change and gives its old answer
    before: Make that number larger than all the others
    note: Which change? Something has to be different first.
  - piece: The old answer is now wrong
    before: The code sees no change and gives its old answer
    note: Say first what the code does. Then you can say that it is wrong.
  reference_answer: The code cannot notice what it never reads. That is why this works for any code, and not only
    for yours.
  difficulty: 2
- key: cost-floor-do-2
  concept: cost-floor
  kind: check
  dimension: application
  format: sort
  prompt: Must every right solution read all n items, or can it leave some unread?
  groups:
    Must read all:
    - The sum of n numbers
    - The largest number, in no order
    - How many of the n names are "Ana", in no order
    Can leave some unread:
    - The largest number in a sorted list
    - One name in a sorted list
    - The first item of a list
  replies:
  - piece: The sum of n numbers
    note: Change one unread number, and the sum changes.
  - piece: The largest number, in no order
    note: An unread number could be larger than all the others.
  - piece: How many of the n names are "Ana", in no order
    note: An unread name could be one more Ana.
  - piece: The largest number in a sorted list
    note: It stands at the end.
  - piece: One name in a sorted list
    note: Halving rules out many names without a look at them.
  - piece: The first item of a list
    note: You know its place, so one look is enough.
  reference_answer: Ask what happens if an unread item changes. If the answer can change, the item must be read.
  difficulty: 2
- key: cost-floor-do-3
  concept: cost-floor
  kind: check
  dimension: application
  format: fix
  prompt: Sam explains why one walk is the best for the largest of n numbers. One line gives no reason. Find it
    and repair it.
  lines:
  - The numbers are in no order.
  - My code takes n steps, so nothing is faster.
  - That makes n looks for any solution.
  - My code takes n looks, so it meets the floor.
  wrong: 1
  fix: Each number could be the largest, so all must be read.
  decoys:
  - I found nothing faster, so nothing is faster.
  - Sorting takes longer, so nothing is faster.
  replies:
  - piece: I found nothing faster, so nothing is faster.
    note: Somebody else may find it. A floor must hold for code that you have never seen.
  - piece: Sorting takes longer, so nothing is faster.
    note: This compares two solutions. There could be a third.
  reference_answer: A floor comes from the task. The cost of your own code says nothing about other code.
  difficulty: 2
- key: cost-floor-solve-4
  concept: cost-floor
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A function must return a list with every pair of 12 names, each pair once. At least how many entries must
    any solution write?
  answer: 66
  tolerance: 0
  unit: entries
  reference_answer: '12 x 11 / 2 = 66. Here the floor comes from the output: each entry takes at least one step.'
  difficulty: 2
- key: cost-floor-solve-5
  concept: cost-floor
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Is it about the floor of the task, or about the cost of one solution?
  groups:
    The floor:
    - Every solution must read each price
    - No code can do it in fewer than n steps
    One solution:
    - Two loops take about n squared steps
    - With a set, I read the list once
  replies:
  - piece: Every solution must read each price
    note: '"Every solution" means also those that nobody has written yet.'
  - piece: No code can do it in fewer than n steps
    note: This says what is impossible for all code.
  - piece: Two loops take about n squared steps
    note: Other code for the same task may need fewer.
  - piece: With a set, I read the list once
    note: '"I" is one solution. It says nothing about the others.'
  reference_answer: A floor holds for all solutions at once. A cost belongs to one of them.
  difficulty: 3
- key: cost-floor-solve-6
  concept: cost-floor
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Eight sealed letters each hold an offer for your bike. You want the highest offer. A friend opens seven
    and says: "Enough." What is right?'
  options:
  - text: The eighth offer could be the highest, so open it
    correct: true
  - text: 'Seven are enough: the eighth is hardly ever the highest'
    note: '"Hardly ever" is not "never". Then the answer is a guess.'
  - text: Put the seven in order first, then you can be sure
    note: The order of the seven says nothing about the letter that is still closed.
  reference_answer: Each letter could hold the highest offer. So eight letters mean at least eight looks.
  difficulty: 3
- key: choosing-between-right-answers-do-1
  concept: choosing-between-right-answers
  kind: check
  dimension: application
  format: numeric
  prompt: A list has 1,000 names. A scan reads all of them. Sorting takes about 10,000 steps, and then a search
    takes 10 looks. From which search on is sorting first cheaper in all?
  answer: 11
  tolerance: 0
  reference_answer: 10 scans cost 10,000, but sorting and 10 searches cost 10,100. With 11 it is 11,000 against
    10,110.
  difficulty: 2
- key: choosing-between-right-answers-do-2
  concept: choosing-between-right-answers
  kind: check
  dimension: application
  format: sort
  prompt: You look for names in a long list. Which plan does each fact speak for?
  groups:
    Scan each time:
    - There is only one search
    - A completely new list comes before each search
    Sort first:
    - The list stays the same for 10,000 searches
    - 500 people search the same list every day
  replies:
  - piece: There is only one search
    note: The sort would never be paid back.
  - piece: A completely new list comes before each search
    note: You would have to sort again for each search.
  - piece: The list stays the same for 10,000 searches
    note: You sort once, and 10,000 searches profit.
  - piece: 500 people search the same list every day
    note: Many searches share the cost of one sort.
  reference_answer: Ask how many searches share one sort. If it is only one, scan.
  difficulty: 2
- key: choosing-between-right-answers-do-3
  concept: choosing-between-right-answers
  kind: check
  dimension: application
  format: blanks
  prompt: A list has a million names. A scan takes 1 million looks, and sorting takes 20 million steps. Complete
    what Sam says.
  text: |-
    Both plans are {{right}}, so I compare their costs.
    For 2 searches I {{scan}}.
    For 100 searches I {{sort first}}.
    The choice flips at about {{20}} searches.
  decoys:
  - equal
  - '2'
  replies:
  - piece: equal
    gap: 1
    note: Then there would be nothing to compare.
  - piece: sort first
    gap: 2
    note: That takes 20 million steps. Two scans take 2 million.
  - piece: scan
    gap: 3
    note: That takes 100 million looks. Sorting takes 20 million steps, and then each search is short.
  - piece: '2'
    gap: 4
    note: Two scans take 2 million looks. The sort is still ten times as expensive.
  reference_answer: Not "it depends", but on what, and where it flips.
  difficulty: 2
- key: choosing-between-right-answers-solve-4
  concept: choosing-between-right-answers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'The question is now: which name comes a second time first? `first_repeat(["Di", "Bo", "Di", "Bo"])` must
    return `''Di''`, but it returns `''Bo''`. Find the line and repair it.'
  code: true
  lines:
  - 'def first_repeat(names):'
  - '    seen = set()'
  - '    for name in sorted(names):'
  - '        if name in seen:'
  - '            return name'
  - '        seen.add(name)'
  - '    return None'
  wrong: 2
  fix: '    for name in names:'
  decoys:
  - '    for name in set(names):'
  - '    for name in names[1:]:'
  replies:
  - piece: '    for name in set(names):'
    note: A set holds each name only once, so nothing repeats. For `["Di", "Bo", "Di", "Bo"]` this returns `None`.
  - piece: '    for name in names[1:]:'
    note: The first name is never noted. For `["Di", "Bo", "Di", "Bo"]` this returns `'Bo'`.
  reference_answer: For "Does any name repeat?", sorting is right too. For "Which one first?", the old order is
    needed. The question decides.
  difficulty: 2
- key: choosing-between-right-answers-solve-5
  concept: choosing-between-right-answers
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Two plans for each task. Are both right, so that the cost decides? Or is one of them wrong?
  groups:
    Both are right:
    - 'Find a name: scan the list, or sort and halve'
    - Does a name repeat? Use a set, or sort
    One is wrong:
    - 'Largest number, no order: read all, or half of them'
    - 'Closest two, no order: all pairs, or only neighbours'
  replies:
  - piece: 'Find a name: scan the list, or sort and halve'
    note: Both find the name. They differ in steps.
  - piece: Does a name repeat? Use a set, or sort
    note: Both find each repeat. They differ in steps and memory.
  - piece: 'Largest number, no order: read all, or half of them'
    note: The largest may stand in the other half.
  - piece: 'Closest two, no order: all pairs, or only neighbours'
    note: Without an order, the closest two can stand far apart in the list.
  reference_answer: First ask if a plan is right. Only then does its cost matter.
  difficulty: 3
- key: choosing-between-right-answers-solve-6
  concept: choosing-between-right-answers
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A shop prints posters. Way A costs 4 euros for each poster. Way B costs 90 euros once, and then 1 euro
    for each poster. From how many posters on is way B cheaper?
  answer: 31
  tolerance: 0
  unit: posters
  reference_answer: Each poster saves 3 euros, so 30 posters pay back the 90 euros. With 30, both ways cost 120.
    From 31 on, way B is cheaper.
  difficulty: 3
---

## Nothing can be faster than this {#cost-floor}
<!-- locator: Idea 1 -->
<!-- concept: cost-floor -->
<!-- level: beginner -->

Sam has found the largest of 1,000 numbers with one walk: 1,000 looks. Mia asks: "Is there anything faster?"

Sam says: "No. If I leave out one number, it could be the largest. So I must look at all 1,000." In a sorted list this reason falls away: one look at the end is enough.

That is a **floor**. It is not about Sam's code. It is about every code that anybody could write for this task.

Think of a letter. It cannot arrive before you have written it, however fast the post is. But this only says what is impossible. It does not say that the post is really that fast.

Sam's walk needs 1,000 looks, and the floor is 1,000. So Sam can stop looking for a faster way.

<!-- level: intermediate -->

The task: return the largest of n numbers, in no order. Suppose some code reads only n - 1 of them. Now make the unread number the largest. The code sees no change, and its old answer is wrong.

So every right solution needs at least n looks. That is a **floor**: a number of steps that no solution of the task can go below. One walk meets this floor, so only small savings are left.

A floor belongs to the task as it is given. If the list is sorted, the largest stands at the end, and one look is enough.

A letter cannot arrive before it is written. But that does not make the post fast, and a floor does not say that anybody has reached it.

<!-- level: advanced -->

Three places to look for a floor:

- **Input:** must each item be read? For a sum or a largest value, yes.
- **Output:** a list of all pairs of n names has n(n - 1)/2 entries. Nobody can write it in fewer steps.
- **Order:** sorting by comparing two items at a time needs about n log n comparisons at worst.

There may be a gap between the floor and your code. Comparing all pairs to find a repeat takes about n squared steps, and the floor is n. A gap does not prove that something faster exists. It says that looking is worth it.

In a round: "I read each number once, and each one could be the largest. So n is the best we can do."


## It depends, but on what? {#choosing-between-right-answers}
<!-- locator: Idea 2 -->
<!-- concept: choosing-between-right-answers -->
<!-- level: beginner -->

A list has a million names, in no order. People will ask: "Is this name in it?"

- **Plan A:** read the list for each question. Up to 1 million looks each time.
- **Plan B:** sort the list first, about 20 million steps. Then halve it: 20 looks for each question.

Both plans are right. For 1 question, plan A is far cheaper. For 1,000 questions, plan B is.

So do not say "it depends" and stop. Say **on what**: on the number of questions. The choice flips at about 20.

It is like single tickets or a yearly ticket. That depends on how often you ride. But a ticket has only one price. Code has two: steps and memory.

<!-- level: intermediate -->

A million names, in no order. How do you find a name?

- **Scan:** up to 1 million looks for each search.
- **Sort first:** about 20 million steps once, then 20 looks for each search.

20 scans cost about as much as sorting first. From the 21st search on, sorting wins.

**If both solutions are right, name the fact that decides, and where the choice flips.** Here it is the number of searches. Other facts can decide too:

- **What is asked?** A set finds equal names. A sorted list also finds close ones.
- **How much memory?** A set needs room for all names.

A yearly ticket works the same way. But a ticket has one price, and code has two: steps and memory.

<!-- level: advanced -->

Where does the choice flip in general? With n names and q searches, compare q x n with n log n + q log n. For a long list, the last part is small. So it flips at about q = log n: 10 searches for 1,000 names, 20 for a million, 30 for a billion.

This counts full scans. If the name is usually there, a scan reads only half of the list on average, and the flip comes twice as late.

A third plan: put the names in a set. That takes about n steps, so it wins from the second search on. But it cannot tell you which name comes next in the alphabet.

In a round: "For a few searches I scan. From about 20 on, I sort. How many will there be?"


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Computational complexity](https://en.wikipedia.org/wiki/Computational_complexity), on Wikipedia: lower bounds, and why most tasks must read all of their input.
- [Time complexity of built-in types](https://docs.python.org/3/builtins/time-complexity.html), in the Python documentation: what sorting, sets and dictionaries cost.
- The lesson "Arrange it to find it" in [How Computing Systems Work](/pathways/how-computing-systems-work) compares scanning and sorting for a box of receipts. "On the guest list" in [Code Patterns](/pathways/code-patterns) compares a set and a sort.
