---
slug: final-one-whole-round
title: 'Final: one whole round'
objectives:
- Take one larger task through all five steps of a round
- Judge your finished solution with evidence, before somebody else does
concepts:
- running-a-whole-round
- judging-your-own-solution
exercises:
- key: running-a-whole-round-recall-1
  concept: running-a-whole-round
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What are the five steps of a round?
  typed: true
  text: Say it back, {{shrink}} it to a small example, write the {{slow}} version, swap the repeated question, and
    show that it works.
  decoys:
  - share
  - fast
  accept:
  - - Shrink
  - - Slow
    - simple
    - slow but right
  reference_answer: Each step gives the next one something to stand on.
  difficulty: 1
- key: running-a-whole-round-recall-2
  concept: running-a-whole-round
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you say aloud at each step of the round?
  typed: true
  text: What you have {{decided}}, and {{why}}.
  decoys:
  - typed
  - when
  accept:
  - - Decided
    - chosen
    - decide
  - - Why
    - the reason
    - your reason
    - the reason why
  reference_answer: Mia cannot see your thoughts. A reason also gives Mia the chance to correct you.
  difficulty: 1
- key: running-a-whole-round-apply-1
  concept: running-a-whole-round
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 300 groups ask for the hall. The slow version compares each request with all earlier ones. How many pairs
    does it compare?
  answer: 44850
  tolerance: 0
  unit: pairs
  reference_answer: 300 x 299 / 2 = 44,850. For 300 requests, this is still fast. If this was hard, go back to "Limits
    are clues".
  difficulty: 2
- key: judging-your-own-solution-recall-1
  concept: judging-your-own-solution
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes an answer about your own code evidence, and not only a feeling?
  typed: true
  text: You can {{show}} it. For example, you {{trace}} a small example by hand.
  decoys:
  - hope
  - like
  accept:
  - - Show
    - prove
    - demonstrate
  - - Trace
    - walk through
    - go through
    - work through
  reference_answer: '"It looks right" cannot be checked by anybody.'
  difficulty: 1
- key: judging-your-own-solution-recall-2
  concept: judging-your-own-solution
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You judge your finished code. Which four questions do you ask?
  typed: true
  text: Is it right? What about the {{edges}}? What does it {{cost}}? Is it clear?
  decoys:
  - colours
  - mean
  accept:
  - - Edges
    - edge cases
    - edge case
    - special cases
  - - Cost
  reference_answer: Four short answers, each with something to show.
  difficulty: 1
- key: judging-your-own-solution-apply-1
  concept: judging-your-own-solution
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your code finds the longest booking. You want evidence that it is right. What do you do?
  options:
  - text: Work out a small list by hand, and trace the code with it
    correct: true
  - text: Read the code once more, slowly, from the top to the bottom
    note: You read what you meant to write. No result is compared with anything.
  - text: Ask Mia if it looks right
    note: Then Mia judges your code, and not you.
  reference_answer: Two results that were found in two ways, and they agree. If this was hard, go back to "Show
    that it works".
  difficulty: 2
- key: running-a-whole-round-connect-1
  concept: running-a-whole-round
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Your last check shows: for an empty list, the code stops with an error. Three minutes are left. What
    do you do?'
  options:
  - text: Say it, and ask what should come out
    correct: true
  - text: Start again with the slow version
    note: The code is right apart from one case. Three minutes are not enough for a new start.
  - text: Say nothing, because Mia did not ask about it
    note: Then Mia finds it, and does not know that you had seen it.
  reference_answer: 'The end of the round leads back to step 1: what goes in, and what comes out?'
  difficulty: 3
- key: running-a-whole-round-do-1
  concept: running-a-whole-round
  kind: check
  dimension: application
  format: sort
  prompt: 'Stage 1, say it back. Mia: "A sports hall has one court. Groups ask for whole hours, such as 9 to 11.
    If the court is taken, they go on a waiting list. Write the program." Which questions change the code?'
  groups:
    Changes the code:
    - May one group end at 11 and the next begin at 11?
    - Who comes first on the waiting list?
    Changes nothing:
    - How old is the hall?
    - Which sport do the groups play?
  replies:
  - piece: May one group end at 11 and the next begin at 11?
    note: This decides between `<` and `<=`. The lesson for this is "Say it back".
  - piece: Who comes first on the waiting list?
    note: This decides the order of the list. The lesson for this is "Say it back".
  - piece: How old is the hall?
    note: 'Try both: an old hall and a new one. Does one line change? The lesson for this is "Say it back".'
  - piece: Which sport do the groups play?
    note: Each group needs the whole court, whatever it plays. The lesson for this is "Say it back".
  reference_answer: 'Mia says: yes, 11 to 11 is fine. And whoever asked first comes first.'
  difficulty: 2
- key: running-a-whole-round-do-2
  concept: running-a-whole-round
  kind: check
  dimension: application
  format: sort
  prompt: 'Stage 1 goes on: the classes. A booking knows its group, its start and its end. The hall holds all bookings
    and the waiting list. Who answers?'
  groups:
    Booking:
    - How many hours does this group play?
    - Does this one go on after 18:00?
    Hall:
    - Is the court free from 9 to 11?
    - Which group waits the longest?
  replies:
  - piece: How many hours does this group play?
    note: 'End minus start: both facts are in one place. The lesson for this is "From a story to classes".'
  - piece: Does this one go on after 18:00?
    note: The end alone answers this. The lesson for this is "From a story to classes".
  - piece: Is the court free from 9 to 11?
    note: One booking does not know the others. The lesson for this is "From a story to classes".
  - piece: Which group waits the longest?
    note: Who holds the waiting list? The lesson for this is "From a story to classes".
  reference_answer: Each question goes to the class that holds the facts for the answer.
  difficulty: 2
- key: running-a-whole-round-do-3
  concept: running-a-whole-round
  kind: check
  dimension: application
  format: choice
  prompt: Stage 2, shrink it. By mistake, some code says that two bookings clash only if they begin at the same
    hour. Which example shows this?
  options:
  - text: 9 to 11 and 10 to 12
    correct: true
  - text: 9 to 11 and 9 to 10
    note: They begin at the same hour, so the wrong code finds this clash too. The lesson for this is "Shrink it".
  - text: 9 to 11 and 11 to 12
    note: They do not clash, and the wrong code says so too. The lesson for this is "Shrink it".
  reference_answer: They share the hour from 10 to 11, but the wrong code finds no clash.
  difficulty: 2
- key: running-a-whole-round-do-4
  concept: running-a-whole-round
  kind: check
  dimension: application
  format: order
  prompt: Stage 3, the slow version. Is the court free? Look at every booking. `is_free([[9, 11], [14, 16]], 11,
    14)` returns `True`. Put the lines in order. Two lines are left over.
  code: true
  items:
  - 'def is_free(booked, start, end):'
  - '    for a, b in booked:'
  - '        if start < b and a < end:'
  - '            return False'
  - '    return True'
  decoys:
  - '        if start <= b and a <= end:'
  - '        if a <= start < b:'
  replies:
  - piece: '        if start <= b and a <= end:'
    note: Then two groups may not meet at 11. For `[[9, 11]]`, 11 and 14 this returns `False`. The lesson for this
      is "Say it back".
  - piece: '        if a <= start < b:'
    note: This looks only at the start. For `[[9, 11]]`, 8 and 10 this returns `True`. The lesson for this is "Shrink
      it".
  reference_answer: Two bookings clash if each one begins before the other one ends.
  difficulty: 2
- key: running-a-whole-round-do-5
  concept: running-a-whole-round
  kind: check
  dimension: application
  format: order
  prompt: 'Stage 4, swap. Again and again, the slow version asks: "Is this hour taken?" A set answers in one look.
    `accept([[''Judo'', 9, 11], [''Yoga'', 10, 12], [''Chess'', 11, 12]])` returns `[''Judo'', ''Chess'']`. Put
    the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def accept(requests):'
  - '    taken, names = set(), []'
  - '    for name, start, end in requests:'
  - '        hours = set(range(start, end))'
  - '        free = not hours & taken'
  - '        if free: taken, names = taken | hours, names + [name]'
  - '    return names'
  decoys:
  - '        hours = {start, end}'
  - '        free = not taken'
  replies:
  - piece: '        hours = {start, end}'
    note: The end is no hour of play, and the hours between are missing. For `[['Judo', 9, 11], ['Chess', 11, 12]]`
      this returns `['Judo']`. The lesson for this is "No choice twice".
  - piece: '        free = not taken'
    note: This asks if the whole day is free. For `[['Judo', 9, 11], ['Chess', 11, 12]]` this returns `['Judo']`.
      The lesson for this is "No choice twice".
  reference_answer: Each request looks only at its own hours, and no longer at all other bookings.
  difficulty: 2
- key: running-a-whole-round-solve-6
  concept: running-a-whole-round
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The hall gets more courts. How many groups play at most at the same time? `busiest([[9, 11], [11, 12]])`
    should be `1`, but it returns `2`. All bookings end by 22:00. Find the line and repair it.
  code: true
  lines:
  - 'def busiest(bookings):'
  - '    change = [0] * 25'
  - '    for start, end in bookings:'
  - '        change[start] += 1'
  - '        change[end + 1] -= 1'
  - '    return max(sum(change[:h]) for h in range(25))'
  wrong: 4
  fix: '        change[end] -= 1'
  decoys:
  - '        change[end - 1] -= 1'
  - '        change[end] = -1'
  replies:
  - piece: '        change[end - 1] -= 1'
    note: Then each group leaves an hour too early. For `[[9, 11], [10, 12]]` this returns `1`, and right is 2.
      The lesson for this is "Sums for a whole block".
  - piece: '        change[end] = -1'
    note: This writes over the other changes at this hour. For `[[9, 11], [9, 11], [11, 12], [11, 12]]` this returns
      `3`, and right is 2. The lesson for this is "Sums for a whole block".
  reference_answer: A group from 9 to 11 is gone at 11. So the mark for leaving belongs exactly there.
  difficulty: 2
- key: running-a-whole-round-solve-7
  concept: running-a-whole-round
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You hear these sentences in a round. To which step do they belong?
  groups:
    Say it back:
    - So hours go in, and the names come out
    - I take it that 11 to 11 is no clash
    Slow version:
    - I compare each request with all earlier ones
    - I try every pair first, because that is surely right
    Show it:
    - With one request, the loop runs once
    - Each hour goes into the set once, so I count hours
  replies:
  - piece: So hours go in, and the names come out
    note: This is about what the task asks. The lesson for this is "Say it back".
  - piece: I take it that 11 to 11 is no clash
    note: This settles the task, before any plan. The lesson for this is "Say it back".
  - piece: I compare each request with all earlier ones
    note: This is a plan, and not yet a fast one. The lesson for this is "Slow first, then swap".
  - piece: I try every pair first, because that is surely right
    note: Right comes before fast. The lesson for this is "Slow first, then swap".
  - piece: With one request, the loop runs once
    note: This checks finished code at an edge. The lesson for this is "Show that it works".
  - piece: Each hour goes into the set once, so I count hours
    note: This gives the cost with its reason. The lesson for this is "Say what it costs".
  reference_answer: What is asked, a first plan, and the evidence at the end.
  difficulty: 3
- key: running-a-whole-round-solve-8
  concept: running-a-whole-round
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: On Saturday, you will cook for 30 people, and the dish is new to you. Use the five steps of a round. Put
    them in order.
  items:
  - Ask the host what the guests cannot eat, and when they come
  - Choose the dish, and work out the amounts for two people
  - Cook it for two, just as the recipe says
  - Find a faster way for the step that you repeat all the time
  - Cook it for two in the new way, and compare the taste
  decoys:
  - Buy everything for 30 people before you begin
  replies:
  - piece: Buy everything for 30 people before you begin
    note: You have not tried the dish yet. The lesson for this is "Shrink it".
  - piece: Find a faster way for the step that you repeat all the time
    before: Cook it for two, just as the recipe says
    note: You notice the slow step only while you cook. The lesson for this is "Slow first, then swap".
  reference_answer: Say it back, shrink it, slow version, swap, show it.
  difficulty: 3
- key: judging-your-own-solution-do-1
  concept: judging-your-own-solution
  kind: check
  dimension: application
  format: fix
  prompt: Stage 5, show it. Some hours are free again. The first group on the waiting list that fits may have them.
    `next_group([['Judo', 3], ['Dance', 2]], 2)` should be `'Dance'`, but it returns `None`. Find the line and repair
    it.
  code: true
  lines:
  - 'def next_group(waiting, free_hours):'
  - '    for name, hours in waiting:'
  - '        if hours < free_hours:'
  - '            return name'
  - '    return None'
  wrong: 2
  fix: '        if hours <= free_hours:'
  decoys:
  - '        if hours == free_hours:'
  - '        if hours >= free_hours:'
  replies:
  - piece: '        if hours == free_hours:'
    note: A shorter group fits too. For `[['Yoga', 1]]` and 2 this returns `None`. The lesson for this is "Shrink
      it".
  - piece: '        if hours >= free_hours:'
    note: Now the groups that are too long may come in. For `[['Judo', 3], ['Dance', 2]]` and 2 this returns `'Judo'`.
      The lesson for this is "Find it, repair it".
  reference_answer: 2 hours fit into 2 hours. An example where both are equal finds this mistake at once.
  difficulty: 2
- key: judging-your-own-solution-do-2
  concept: judging-your-own-solution
  kind: check
  dimension: application
  format: fix
  prompt: Stage 5 goes on. An hour costs 20 euros, and from 18:00 on 30 euros. `price(16, 20)` is right with `100`,
    but `price(19, 20)` should be `30`, and it returns `60`. Find the line and repair it.
  code: true
  lines:
  - 'def price(start, end):'
  - '    day = max(0, min(end, 18) - start)'
  - '    late = max(0, end - 18)'
  - '    return 20 * day + 30 * late'
  wrong: 2
  fix: '    late = max(0, end - max(start, 18))'
  decoys:
  - '    late = end - max(start, 18)'
  - '    late = max(0, end - start)'
  replies:
  - piece: '    late = end - max(start, 18)'
    note: Before 18:00, this is less than zero. For `price(9, 11)` this returns `-170`, and right is 40. The lesson
      for this is "Shrink it".
  - piece: '    late = max(0, end - start)'
    note: Then the hours before 18:00 are paid twice. For `price(16, 20)` this returns `160`. The lesson for this
      is "Find it, repair it".
  reference_answer: 'Three edges: all before 18, all after 18, and across it. The first test had tried only one
    of them.'
  difficulty: 2
- key: judging-your-own-solution-do-3
  concept: judging-your-own-solution
  kind: check
  dimension: application
  format: blanks
  prompt: Stage 5 ends with the cost. There are n requests, and each one asks for at most 15 hours. Judge `accept`
    from stage 4, with its set of taken hours.
  text: |-
    For each request, you look at no more than {{15}} hours
    So the set needs about n looks, times 15 at most, which is {{O(n)}}
    The slow version compared {{pairs}} of requests, about n x n / 2 of them
  decoys:
  - O(n²)
  - n
  - hours
  replies:
  - piece: O(n²)
    gap: 2
    note: Is a request still compared with all the others? The lesson for this is "Say what it costs".
  - piece: n
    gap: 1
    note: How many hours does one request have at most? The lesson for this is "Say what it costs".
  - piece: hours
    gap: 3
    note: The slow version knows no single hours. The lesson for this is "Slow first, then swap".
  reference_answer: What you count, how often, and why. If 15 could grow without a limit, it would need its own
    letter.
  difficulty: 2
- key: judging-your-own-solution-solve-4
  concept: judging-your-own-solution
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Judge this code: `def longest(bookings): return max(b - a for a, b in bookings)`. It should return the
    length of the longest booking.'
  text: |-
    Right? For 9 to 11 and 10 to 14, it returns {{4}}, as by hand
    Edges? For an empty list, it {{stops with an error}}
    Cost? It looks at each booking {{once}}
  decoys:
  - '5'
  - returns 0
  - twice
  replies:
  - piece: '5'
    gap: 1
    note: From 9 to 14 there are two bookings, and not one.
  - piece: returns 0
    gap: 2
    note: '`max` has nothing to choose from. What does Python do then?'
  - piece: twice
    gap: 3
    note: There is one loop, and it takes each booking one time.
  reference_answer: Right, one open edge, and O(n). So ask Mia what an empty list should return.
  difficulty: 2
- key: judging-your-own-solution-solve-5
  concept: judging-your-own-solution
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Sam says why the code is right. What is evidence, and what is only a feeling?
  groups:
    Evidence:
    - I traced 9 to 11 and 11 to 12, and both are in
    - 'An empty list gives an empty list: the loop never runs'
    A feeling:
    - I have written such loops many times
    - The code is short, and it looks tidy
  replies:
  - piece: I traced 9 to 11 and 11 to 12, and both are in
    note: Mia can do the same trace and compare.
  - piece: 'An empty list gives an empty list: the loop never runs'
    note: Mia can follow this reason in the code.
  - piece: I have written such loops many times
    note: This is about Sam, and not about this loop.
  - piece: The code is short, and it looks tidy
    note: Wrong code can be short and tidy as well.
  reference_answer: 'Ask: could Mia check this sentence?'
  difficulty: 3
- key: judging-your-own-solution-solve-6
  concept: judging-your-own-solution
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You have packed for a long trip. How do you judge if everything is in the suitcase?
  options:
  - text: I go through my list, and touch each thing
    correct: true
  - text: The suitcase is full, so it must all be in there
    note: Full of what? The weight says nothing about the passport.
  - text: I have packed many times, and nothing was ever missing
    note: That was another trip. It shows nothing about this suitcase.
  reference_answer: Each thing on the list gets its own check, and you can show it.
  difficulty: 3
---

## Five steps, one round {#running-a-whole-round}
<!-- locator: Idea 1 -->
<!-- concept: running-a-whole-round -->
<!-- level: beginner -->

Mia: "Here is the water level of a river, hour by hour: 4, 2, 5, 3, 7. What is the largest rise from an earlier hour to a later one?" Sam takes five steps:

1. **Say it back:** a list goes in, one number comes out.
2. **Shrink it:** by hand, from 2 to 7, so 5.
3. **Slow version:** try every pair of hours. It is right.
4. **Swap:** the repeated question is "What was the lowest level before?" So Sam keeps this number.
5. **Show it:** a walk through the example, and the cost.

At each step, Sam says **what** was decided and **why**.

A driving test needs all your skills at once, too. But here you may try again.

**Now you:** a larger task, in five stages.

<!-- level: intermediate -->

Mia: "Water levels of a river, hour by hour: 4, 2, 5, 3, 7. What is the largest rise from an earlier hour to a later one?" At each step, **say what you decided and why**:

1. **Say it back.** A list goes in, one number comes out.
2. **Shrink it.** By hand: from 2 to 7, so 5.
3. **Slow version.** Try every pair. Surely right.
4. **Swap** the repeated question: "What was the lowest level before?"
5. **Show** that it works, and what it costs.

```python
def largest_rise(levels):
    lowest, best = levels[0], 0
    for level in levels:
        rise = level - lowest
        best = max(best, rise)
        lowest = min(lowest, level)
    return best
```

A driving test needs all your skills at once, too. But here you may try again.

**Now you:** a larger task follows, in five stages.

<!-- level: advanced -->

**The steps are not a one-way street.** If the small example breaks your plan, go back to step 2 or 3, and say so.

**Where the minutes go.** Of 35 minutes, perhaps 5 go to steps 1 and 2, and 10 to steps 3 and 4 as a plan. 15 go to writing, and 5 to step 5. This is only an example.

**If the swap does not come,** write the slow version and test it. Something that works beats half of something clever.

**What a larger task changes:** it has parts. First find the classes or functions, then take one part through all five steps. Name the parts that you leave for later.

**Now you:** a larger task follows, in five stages.


## Four questions at the end {#judging-your-own-solution}
<!-- locator: Idea 2 -->
<!-- concept: judging-your-own-solution -->
<!-- level: beginner -->

Sam's code for the river gives 5. Sam does not say: "I think it is fine." Sam asks four questions, and answers each with something that can be **shown**:

- **Is it right?** The walk through 4, 2, 5, 3, 7 gives 5, as by hand.
- **What about the edges?** One level gives 0. An empty list stops with an error! Sam tells Mia.
- **What does it cost?** One look at each hour.
- **Is it clear?** `lowest` and `best` say what they hold.

This is **evidence**. "It looks right" is only a feeling.

It is like marking your own exam with the key beside it. But the key knows only the answers. Only you know where you guessed.

<!-- level: intermediate -->

The code for the river is written. Now Sam asks **four questions, and answers each with evidence: something that you can show**.

- **Is it right?** The trace of 4, 2, 5, 3, 7 gives 5, as by hand.
- **What about the edges?** One level gives 0. An empty list stops with an `IndexError`, so ask Mia what should happen then.
- **What does it cost?** One look at each of n hours: O(n).
- **Is it clear?** `lowest` and `best` say what they hold.

"It looks right" or "I have done this often" is a **feeling**. It shows nothing.

You can mark your own exam with the key beside it. But the key knows only the answers, and only you know where you guessed.

<!-- level: advanced -->

**Say your doubts first.** "I am not sure about equal levels, so let me trace 3, 3" is stronger than hoping that nobody notices.

**A found gap is not a failure.** Name it, say what you would do, and do it if there is time. If not, say what is missing.

**What next?** Have one sentence ready: "With more time, I would accept new levels one by one, and keep `lowest` between the calls."

**After the round,** write down one step that went well and one lesson to repeat. The replies in the five stages name lessons for this.

**Your own practice:** take any lesson of this pathway, change the task a little, and go through the five steps aloud.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It), on Wikipedia: looking back at a solution is a step of its own there, too.
- [Think Python](https://allendowney.github.io/ThinkPython/chap15.html) by Allen Downey, chapter 15: classes and methods, if stage 1 was hard.
- You have reached the end of this pathway. For other rounds, go on with [System Design Interview](/pathways/system-design-interview) and [Behavioral Interview Preparation](/pathways/behavioral-interview-preparation).
