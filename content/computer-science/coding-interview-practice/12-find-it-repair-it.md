---
slug: find-it-repair-it
title: Find it, repair it
objectives:
- Find the round in which a mistake happens, and not only the wrong result
- Repair the cause with a small change, and check the old inputs again
concepts:
- first-wrong-row
- smallest-repair
exercises:
- key: first-wrong-row-recall-1
  concept: first-wrong-row
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The result of your code is wrong. Which row of the trace do you look for?
  typed: true
  text: The {{first}} row in which a value is {{wrong}}. The rows after it may only carry the mistake on.
  decoys:
  - last
  - largest
  accept:
  - - First
    - earliest
  - - Wrong
    - not right
    - incorrect
    - different
  reference_answer: The mistake happens in that round. The wrong result at the end only tells you that there is
    one.
  difficulty: 1
- key: first-wrong-row-recall-2
  concept: first-wrong-row
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You make a table with two columns. Where do the two values in each row come from?
  typed: true
  text: One column has the values from the {{trace}}. The other has the values that {{should}} be there.
  decoys:
  - guess
  - never
  accept:
  - - Trace
    - code
  - - Should
    - ought to
    - must
  reference_answer: The second column comes from the meaning of the variable, and not from the code.
  difficulty: 1
- key: first-wrong-row-apply-1
  concept: first-wrong-row
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: S is sun and R is rain. This code should find the longest run of sunny days, but it never sets `run` back
    when it rains. The days are S, S, S, R, R, S. In which row is `run` wrong for the first time?
  answer: 4
  tolerance: 0
  reference_answer: 'The rows 1 to 3 are right: 1, 2, 3. In row 4 it rains. `run` should be 0, but it stays at 3.'
  difficulty: 2
- key: smallest-repair-recall-1
  concept: smallest-repair
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes a repair a good one?
  typed: true
  text: It changes the {{cause}} and not the symptom. It is right for {{every}} input.
  decoys:
  - result
  - one
  accept:
  - - Cause
    - reason
    - source
    - origin
  - - Every
    - each
    - all
    - any
  reference_answer: A repair that fits only the failed input will fail again on the next one.
  difficulty: 1
- key: smallest-repair-recall-2
  concept: smallest-repair
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have repaired a line. Which inputs do you go through now?
  typed: true
  text: First the input that {{failed}}, and then the inputs that were {{right}} before.
  decoys:
  - passed
  - empty
  accept:
  - - Failed
    - was wrong
    - went wrong
    - did not work
  - - Right
    - correct
    - fine
    - OK
    - ok
  reference_answer: A repair can break something that worked. Ben's repair did that for R, S, S.
  difficulty: 1
- key: smallest-repair-apply-1
  concept: smallest-repair
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Sam has found the mistake in the third row and knows which line causes it. What now?
  options:
  - text: Change this line only, then trace again
    correct: true
  - text: Write the whole function again, to be safe
    note: New code can have new mistakes, and all that was checked is lost.
  - text: Add an `if` that catches the failed input
    note: That mends one input. The next one goes wrong in the same way.
  reference_answer: The lines that were right stay right, and only one change must be checked.
  difficulty: 2
- key: smallest-repair-connect-1
  concept: smallest-repair
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: For S, S, R, S the code returns 3 and not 2. In row 3, on the rainy day, `run` should be 0 but is 2. `best`
    is wrong only in row 4. Which repair fits?
  options:
  - text: Set `run` to 0 on a rainy day
    correct: true
  - text: Take 1 off `best` at the end
    note: That fits this input. For R, S, S it makes a right result wrong.
  - text: Set `best` to 0 on a rainy day
    note: Row 3 says that `run` is wrong, not `best`. This would forget the longest run so far.
  reference_answer: The first wrong row names the round and the variable. The smallest repair starts exactly there.
  difficulty: 3
- key: first-wrong-row-do-1
  concept: first-wrong-row
  kind: check
  dimension: application
  format: blanks
  prompt: S is sun, R is rain. `run` should count the sunny days in a row, but the code never sets it back. The
    days are S, R, S, S. Complete Sam's table.
  text: |-
    Row 2, R: should be {{0}}, but it is 1.
    Row 3, S: should be 1, but it is 2.
    Row 4, S: should be {{2}}, but it is {{3}}.
    The first wrong row is the one {{with the rain}}.
  decoys:
  - at the end
  - '1'
  replies:
  - piece: '1'
    gap: 1
    note: That is what the code says. What should it be after a day of rain?
  - piece: '3'
    gap: 2
    note: This counts all the sunny days. The rain cuts the run in two.
  - piece: '2'
    gap: 3
    note: This is the right value. The code still has the day before the rain in it.
  - piece: at the end
    gap: 4
    note: 'There the result is wrong. But look further up: where does it begin?'
  reference_answer: The rain in row 2 did nothing. Every row after it is one too high.
  difficulty: 2
- key: first-wrong-row-do-2
  concept: first-wrong-row
  kind: check
  dimension: application
  format: sort
  prompt: A total should be 2, 5, 9, 10, 14 after the five rounds. The trace shows 2, 5, 8, 9, 13. What does each
    row tell you?
  groups:
    Still right:
    - Row 1
    - Row 2
    The mistake happens here:
    - Row 3
    Only carries it on:
    - Row 4
    - Row 5
  replies:
  - piece: Row 1
    note: It should be 2, and it is 2.
  - piece: Row 2
    note: It should be 5, and it is 5.
  - piece: Row 3
    note: The row before is right, and this one is not. So something went wrong in between.
  - piece: Row 4
    note: From 9 to 10 is 1 more, and from 8 to 9 as well. This round did its job.
  - piece: Row 5
    note: Both columns grow by 4. The missing 1 comes from above.
  reference_answer: After row 3, the difference is always 1. Nothing new goes wrong.
  difficulty: 2
- key: first-wrong-row-do-3
  concept: first-wrong-row
  kind: check
  dimension: application
  format: choice
  prompt: Row 3 is the first wrong one. In this row `run` is wrong, and `best` is still right. Where do you look?
  options:
  - text: At the lines that set `run`, in the third round
    correct: true
  - text: At the line that sets `best`, because the code returns it
    note: '`best` is still right here. It goes wrong later, because it gets a wrong `run`.'
  - text: At the last round, because the result is wrong there
    note: The mistake is older. The last round works with a value that was wrong already.
  reference_answer: The row tells you when, and the variable tells you where.
  difficulty: 2
- key: first-wrong-row-solve-4
  concept: first-wrong-row
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Your code gives a wrong result for a short list. Put the steps in order.
  items:
  - Write what each value should be after each round
  - Trace the code and compare it row by row
  - Stop at the first row that differs
  - Look at the lines that set the wrong value
  decoys:
  - Change lines until the result fits
  replies:
  - piece: Change lines until the result fits
    note: Then you do not know why it fits. The next input may fail again.
  - piece: Trace the code and compare it row by row
    before: Write what each value should be after each round
    note: What do you compare with? You need the right values first.
  - piece: Stop at the first row that differs
    before: Trace the code and compare it row by row
    note: You see a difference only when both columns are there.
  - piece: Look at the lines that set the wrong value
    before: Stop at the first row that differs
    note: Which value? The row has to tell you first.
  reference_answer: Should be, is, first difference, line. Each step makes the place to search smaller.
  difficulty: 2
- key: first-wrong-row-solve-5
  concept: first-wrong-row
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: What do you learn from the wrong result at the end, and what from the first wrong row?
  groups:
    The wrong result:
    - That there is a mistake somewhere
    - How far off the answer is
    The first wrong row:
    - In which round it went wrong
    - Which variable went wrong first
  replies:
  - piece: That there is a mistake somewhere
    note: You see this without any table.
  - piece: How far off the answer is
    note: Compare the answer with the right one. It does not say where to look.
  - piece: In which round it went wrong
    note: The row before was right, so it is this round.
  - piece: Which variable went wrong first
    note: Others may be wrong later, but only as a consequence.
  reference_answer: The result tells you to search. The first wrong row tells you where.
  difficulty: 3
- key: first-wrong-row-solve-6
  concept: first-wrong-row
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You keep a list of what you spend. On Friday it does not fit your bank account. Tuesday still fits. Wednesday,
    Thursday and Friday are each off by 15 euros. Where do you look?
  options:
  - text: At what you wrote on Wednesday
    correct: true
  - text: At what you wrote on Friday, the last day
    note: On Friday the difference was there already, and it did not grow.
  - text: At all days from Monday on, one after the other
    note: Monday and Tuesday fit. You can leave them out.
  reference_answer: Tuesday is right and Wednesday is not. So the 15 euros went missing in between.
  difficulty: 3
- key: smallest-repair-do-1
  concept: smallest-repair
  kind: check
  dimension: application
  format: fix
  prompt: S is sun, R is rain. `best_run("SSRS")` must return `2`, the longest run of sunny days, but it returns
    `3`. Find the line and repair it.
  code: true
  lines:
  - 'def best_run(days):'
  - '    best = run = 0'
  - '    for day in days:'
  - '        run = run + 1 if day == "S" else run'
  - '        best = max(best, run)'
  - '    return best'
  wrong: 3
  fix: '        run = run + 1 if day == "S" else 0'
  decoys:
  - '        run = run + 1 if day == "S" else 1'
  - '        run = 1 if day == "S" else 0'
  replies:
  - piece: '        run = run + 1 if day == "S" else 1'
    note: This is right for the failed input only by luck. For `"R"` it returns `1`, and there was no sun at all.
  - piece: '        run = 1 if day == "S" else 0'
    note: Now no run can be longer than one day. For `"SSRS"` it returns `1`.
  reference_answer: On a rainy day the run is over, so it goes back to 0. One word changes, and every input is right.
  difficulty: 2
- key: smallest-repair-do-2
  concept: smallest-repair
  kind: check
  dimension: application
  format: fix
  prompt: 'People go in and out of a shop: 3 in, 1 out, 2 in, 4 out. `most_inside([3, -1, 2, -4])` must return `4`,
    the most people at one time, but it returns `0`. Find the line and repair it.'
  code: true
  lines:
  - 'def most_inside(steps):'
  - '    inside = most = 0'
  - '    for step in steps:'
  - '        inside = inside + step'
  - '        most = inside'
  - '    return most'
  wrong: 4
  fix: '        most = max(most, inside)'
  decoys:
  - '        most = max(most, step)'
  - '        most = most + inside'
  replies:
  - piece: '        most = max(most, step)'
    note: This finds the largest group that came in. For `[3, -1, 2, -4]` it returns `3`.
  - piece: '        most = most + inside'
    note: This adds up all the rounds. For `[3, -1, 2, -4]` it returns `9`.
  reference_answer: '`inside` is right in each row: 3, 2, 4, 0. `most` goes wrong in row 2, where it falls from
    3 to 2.'
  difficulty: 2
- key: smallest-repair-do-3
  concept: smallest-repair
  kind: check
  dimension: application
  format: order
  prompt: You know which row is wrong first. Put the steps of the repair in order.
  items:
  - Say in one sentence why this row is wrong
  - Change the line that causes it
  - Check that the failed input is right now
  - Then check the inputs that were right before
  decoys:
  - Add an `if` for the failed input
  replies:
  - piece: Add an `if` for the failed input
    note: This hides one case. The cause is still there.
  - piece: Change the line that causes it
    before: Say in one sentence why this row is wrong
    note: If you cannot say why, you are only trying things out.
  - piece: Check that the failed input is right now
    before: Change the line that causes it
    note: Nothing has changed yet, so it is still wrong.
  reference_answer: Reason, change, failed input, old inputs. The last step shows that the repair has broken nothing.
  difficulty: 2
- key: smallest-repair-solve-4
  concept: smallest-repair
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'S is sun, R is rain. The code counts all the sunny days. To get the longest run, Ben adds: "If there
    was rain, take 1 off the result." For S, S, R, S this gives 2, and that is right. Which input shows that it
    is no real repair?'
  options:
  - text: R, S, S
    correct: true
  - text: S, R, S
    note: Two sunny days, minus 1, is 1. That is right by luck.
  - text: S, S
    note: There was no rain, so nothing is taken off. 2 is right.
  reference_answer: For R, S, S the longest run is 2, but Ben's code says 2 - 1 = 1.
  difficulty: 2
- key: smallest-repair-solve-5
  concept: smallest-repair
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Does the change mend the cause, or does it hide one case?
  groups:
    Mends the cause:
    - Set `run` back to 0 on each rainy day
    - Copy the old best before you overwrite it
    Hides one case:
    - Return 2 if the days are S, S, R, S
    - Take 1 off the result if there was rain
  replies:
  - piece: Set `run` back to 0 on each rainy day
    note: This follows from what `run` means. It holds for all inputs.
  - piece: Copy the old best before you overwrite it
    note: The value was lost there. Now it is not, whatever the scores are.
  - piece: Return 2 if the days are S, S, R, S
    note: Only one input gets better. S, S, R, S, S still goes wrong.
  - piece: Take 1 off the result if there was rain
    note: It fits some inputs by luck. For R, S, S it makes things worse.
  reference_answer: Can you say why the change is right, without naming an input? Then it is probably the cause.
  difficulty: 3
- key: smallest-repair-solve-6
  concept: smallest-repair
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Each week, guests of a small hotel get lost, because a road sign points the wrong way. What is the smallest
    repair?
  options:
  - text: Turn the sign
    correct: true
  - text: Send a map to each guest who calls
    note: This helps one guest at a time. The next one gets lost again.
  - text: Put up a second sign a little further on
    note: The guests have already taken the wrong road by then.
  reference_answer: One change where it goes wrong, and it is right for everybody who comes.
  difficulty: 3
---

## Where did it go wrong? {#first-wrong-row}
<!-- locator: Idea 1 -->
<!-- concept: first-wrong-row -->
<!-- level: beginner -->

S is a sunny day and R a rainy one. Sam wants the longest run of sunny days. For S, S, R, S the answer is 2, but Sam's code says 3.

Sam makes a table with two columns: what `run`, the sunny days in a row, **should** be, and what it **is**.

- S: should be 1, is 1
- S: should be 2, is 2
- R: should be 0, is 2
- S: should be 1, is 3

The end is wrong. But the **first wrong row** is the third one: the rain did not set `run` back to 0. That is the place to repair.

If you get lost on a walk, you go back to the last place that you were sure of. But code can take two wrong turns, so check again.

<!-- level: intermediate -->

Return the longest run of sunny days, S. R is rain.

```python
def best_run(days):
    best = run = 0
    for day in days:
        if day == "S":
            run = run + 1
        best = max(best, run)
    return best
```

For S, S, R, S it returns 3, and 2 is right. After each round, compare what `run` **should** be with what it **is**:

- **S:** 1 and 1
- **S:** 2 and 2
- **R:** 0, but it is 2
- **S:** 1, but it is 3

The **first wrong row** is the earliest one in which a value is not what it should be. The mistake happens in that round: nothing sets `run` back when it rains. The last row only carries this on.

On a walk, you go back to the last place that you were sure of. But code can take two wrong turns, so trace again after the repair.

<!-- level: advanced -->

Where do the values that "should be" come from? Not from the code, but from the meaning of each variable. Say it in one sentence: "`run` is the number of sunny days in a row, up to today." If you cannot say it, you have found a problem already.

The row tells you the round, and the variable tells you the line. Look at each line that sets this variable. The mistake can also be a line that is **missing**, as here.

If the table is long, look at a row in the middle first. If it is right, the mistake comes later. "When things break" in The Pragmatic Programmer does this with a computer.

The start is a row too. A wrong value before the first round is easy to overlook.


## Mend the cause {#smallest-repair}
<!-- locator: Idea 2 -->
<!-- concept: smallest-repair -->
<!-- level: beginner -->

For S, S, R, S the code says 3, and 2 is right. Ben has a quick idea: "If there was rain, take 1 off the result." Now it says 2. Done?

Sam tries R, S, S. The right answer is 2. Ben's code says 1. Ben has mended one input and broken another.

Sam changes the cause: when it rains, `run` goes back to 0. Then Sam checks the failed input again, and after it the ones that were right before. All are right.

If a pipe drips, you can put a bucket under it or change the seal. The bucket hides the trouble, and the seal ends it. In an emergency, though, the bucket comes first.

<!-- level: intermediate -->

For S, S, R, S the code says 3 and not 2. Two repairs:

- **Ben:** "If there was rain, take 1 off the result."
- **Sam:** "When it rains, set `run` back to 0."

Both now give 2. But for R, S, S the right answer is 2, and Ben's code gives 1. Ben has changed the symptom, and Sam the cause:

```python
        if day == "S":
            run = run + 1
        else:
            run = 0
```

The **smallest repair** is a small change of the cause that is right for every input. Say why the row is wrong, and change only that. Then trace the failed input again, and after it the inputs that were right before.

A bucket under a dripping pipe hides the trouble, and a new seal ends it. But in an emergency the bucket comes first.

<!-- level: advanced -->

Why not write everything again? Because the lines that you have traced are worth something. New code can have new mistakes, and you would have to check it from the start.

Three signs that you are mending a symptom:

- The repair names one special input.
- You cannot say why the old code was wrong.
- You add 1 or take away 1 until the result fits.

Sometimes there is no small repair, because the **plan** is wrong. If the code counts the wrong thing, no changed line helps. Then say so, and go back to the plan.

In a round: "`run` is never set back when it rains. I add that. Now S, S, R, S gives 2, and S, S still gives 2."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Debugging](https://en.wikipedia.org/wiki/Debugging), on Wikipedia: making a failure happen again, and halving the place to search.
- [Regression testing](https://en.wikipedia.org/wiki/Regression_testing), on Wikipedia: why you run old tests again after a repair.
- The lesson "When things break" in [The Pragmatic Programmer](/pathways/pragmatic-programmer) is about looking for faults with a computer. "The theory and your bugs" in [Human Problem Solving](/pathways/human-problem-solving) looks at a bug as a search.
