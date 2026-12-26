---
slug: say-what-it-costs
title: Say what it costs
objectives:
- Give the cost of your code together with a reason that can be checked
- Say whether you mean the average, the worst case, or many steps together
concepts:
- cost-with-a-reason
- which-case-you-mean
exercises:
- key: cost-with-a-reason-recall-1
  concept: cost-with-a-reason
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What belongs to a cost with a reason?
  typed: true
  text: Say what you {{count}}, how {{often}} it happens at most, and why.
  decoys:
  - like
  - fast
  accept:
  - - Count
    - are counting
  - - Often
    - many times
  reference_answer: Then the other person can check your cost, and not only hear it.
  difficulty: 1
- key: cost-with-a-reason-recall-2
  concept: cost-with-a-reason
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In the code with the line of guests, a `while` stands inside a `for`. Why is the time still O(n)?
  typed: true
  text: Each guest joins once and leaves at most {{once}}. So all the rounds {{together}} make at most 2n moves.
  decoys:
  - twice
  - alone
  accept:
  - - Once
    - one time
    - 1 time
  - - Together
    - in total
    - combined
    - taken together
    - in all
    - altogether
    - added up
  reference_answer: One round can be long, but then many guests leave, and they never come back.
  difficulty: 1
- key: cost-with-a-reason-apply-1
  concept: cost-with-a-reason
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 500 guests come to the shop. Joining the line is one move, and leaving it is one move. Nobody comes twice.
    How many moves can there be at most?
  answer: 1000
  tolerance: 0
  unit: moves
  reference_answer: 'Each guest makes at most two moves, however the arrivals are spread: 500 x 2 = 1,000.'
  difficulty: 2
- key: which-case-you-mean-recall-1
  concept: which-case-you-mean
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you say the cost of a dictionary lookup exactly?
  typed: true
  text: It takes one look on {{average}}. At {{worst}}, it reads all n keys.
  decoys:
  - best
  - last
  accept:
  - - Average
    - the average
  - - Worst
    - the worst
  reference_answer: Without these words, the other person must ask which one you mean.
  difficulty: 1
- key: which-case-you-mean-recall-2
  concept: which-case-you-mean
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A single `append` to a list can be slow. Why, and why is that no problem?
  typed: true
  text: It may have to {{copy}} the whole list. But this is {{rare}}, so n appends take about n steps together.
  decoys:
  - sort
  - wrong
  accept:
  - - Copy
    - move
    - recopy
  - - Rare
    - seldom
    - uncommon
    - infrequent
  reference_answer: The rare slow step is shared among many quick ones. This holds for every input.
  difficulty: 1
- key: which-case-you-mean-apply-1
  concept: which-case-you-mean
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list has 1,000 names in no order. You look for a name that is **not** in it, one name after the other.
    How many names do you read?
  answer: 1000
  tolerance: 0
  unit: names
  reference_answer: Only the end of the list tells you that the name is missing. The average of 500 is for names
    that are there.
  difficulty: 2
- key: which-case-you-mean-connect-1
  concept: which-case-you-mean
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Sam says: "Each of the n names goes into the set once and is looked up once, so O(n)." Mia asks: "Always?"
    What is the best reply?'
  options:
  - text: '"On average. At worst, a look reads up to n names."'
    correct: true
  - text: '"Yes, because each name is handled only once."'
    note: That counts how often. But a single look can cost more than one step.
  - text: '"No, because a set needs n log n steps."'
    note: That is the cost of sorting. A set does not sort its names.
  reference_answer: The reason says how often, and the case says what one look costs. The full sentence needs both.
  difficulty: 3
- key: cost-with-a-reason-do-1
  concept: cost-with-a-reason
  kind: check
  dimension: application
  format: blanks
  prompt: Guests stand in a line. A `while` loop takes out those whose time is over. Complete Sam's reason for the
    cost.
  text: |-
    I count the moves: each guest {{joins}} the line once.
    Each guest leaves it at most {{once}}.
    So n guests make at most {{2n}} moves, and the time is O(n).
  decoys:
  - n squared
  - every round
  replies:
  - piece: n squared
    gap: 3
    note: That would fit if each guest could move in every round. Nobody comes back.
  - piece: every round
    gap: 2
    note: Who has left is gone. The loop can take out a guest only one time.
  reference_answer: What, how often, how many in all. The Big O is the last word and not the first.
  difficulty: 2
- key: cost-with-a-reason-do-2
  concept: cost-with-a-reason
  kind: check
  dimension: application
  format: fix
  prompt: Sam gives a reason for O(n). One line proves nothing. Find it and repair it.
  lines:
  - There are n guests, and I count the moves.
  - A `deque` is quick, so the moves are few.
  - That makes at most 2n moves.
  - So the time is O(n).
  wrong: 1
  fix: Each guest joins once and leaves at most once.
  decoys:
  - There is only one `for` loop in the code.
  - A test with 100 guests was over at once.
  replies:
  - piece: There is only one `for` loop in the code.
    note: There is a `while` in it as well. You have to say why it does not run too often.
  - piece: A test with 100 guests was over at once.
    note: 100 guests are quick with n squared steps too.
  reference_answer: A quick tool can still be used too often. The reason must say how often.
  difficulty: 2
- key: cost-with-a-reason-do-3
  concept: cost-with-a-reason
  kind: check
  dimension: application
  format: order
  prompt: Each guest stays 10 minutes. `most_inside([0, 4, 8, 12, 30])` returns `3`, the most guests at one time.
    Instead of a line, two places in the sorted list mark who is inside. Put the lines in order. Two lines are left
    over.
  code: true
  items:
  - 'def most_inside(times):'
  - '    first = most = 0'
  - '    for last in range(len(times)):'
  - '        while times[first] < times[last] - 10:'
  - '            first = first + 1'
  - '        most = max(most, last - first + 1)'
  - '    return most'
  decoys:
  - '        while times[first] < times[last]:'
  - '        most = last - first + 1'
  replies:
  - piece: '        while times[first] < times[last]:'
    note: This sends everybody away who came earlier. For `[0, 4, 8, 12, 30]` it returns `1`.
  - piece: '        most = last - first + 1'
    note: This keeps only the last count. For `[0, 4, 8, 12, 30]` it returns `1`.
  reference_answer: '`first` only moves forward, at most n times in all. So this is O(n), although a loop stands
    inside a loop.'
  difficulty: 2
- key: cost-with-a-reason-solve-4
  concept: cost-with-a-reason
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '`seen` is a list. For each of n names, the code asks `if name in seen` and then appends the name. Sam
    says: "One loop, so O(n)." What is wrong?'
  options:
  - text: '`in` reads the list, so one round can take n looks'
    correct: true
  - text: Nothing, because the code has only one `for`
    note: Count the looks and not the word `for`. What does Python do for `in`?
  - text: '`append` copies the whole list in every round'
    note: That happens only now and then. All appends together take about n steps.
  reference_answer: The loop is hidden in one word. With a set, `in` takes one look on average.
  difficulty: 2
- key: cost-with-a-reason-solve-5
  concept: cost-with-a-reason
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Does the sentence give a reason, or only a claim?
  groups:
    A reason:
    - Each name is read once, so n looks
    - Each round halves the rest, so log n rounds
    Only a claim:
    - It is O(n), because the code is efficient
    - It uses a set, so it is fast
  replies:
  - piece: Each name is read once, so n looks
    note: 'You can check it: what is counted, and how often.'
  - piece: Each round halves the rest, so log n rounds
    note: You can check whether the rest is really halved.
  - piece: It is O(n), because the code is efficient
    note: '"Efficient" says the same thing once more, in another word.'
  - piece: It uses a set, so it is fast
    note: How often is it used? With a loop inside a loop, a set does not help.
  reference_answer: A reason can turn out to be wrong. A claim leaves nothing to check.
  difficulty: 3
- key: cost-with-a-reason-solve-6
  concept: cost-with-a-reason
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You offer to clean the windows of a house and say what you will charge. Which sentence is a cost with
    a reason?
  options:
  - text: '"12 windows, 10 minutes each, so 2 hours."'
    correct: true
  - text: '"2 hours, because I work fast."'
    note: Fast compared with what? Nobody can check this.
  - text: '"2 hours, as in the house next door."'
    note: That house may have had more windows, or fewer.
  reference_answer: What, how many, how long each. If there are 14 windows, everybody can see what changes.
  difficulty: 3
- key: which-case-you-mean-do-1
  concept: which-case-you-mean
  kind: check
  dimension: application
  format: blanks
  prompt: A list has 1,000 names in no order. You look for one name from the start. It is in the list, and each
    place is equally likely. Complete the notes.
  text: |-
    At best: {{1}} look.
    On average: about {{500}} looks.
    At worst: {{1,000}} looks.
  decoys:
  - '10'
  - '0'
  replies:
  - piece: '10'
    gap: 2
    note: 10 looks are enough if the list is sorted and you halve it.
  - piece: '0'
    gap: 1
    note: You need at least one look to know that you have found it.
  - piece: '500'
    gap: 3
    note: Half of the list is usual. But the name can also stand at the very end.
  reference_answer: One list and one search, but three numbers. So always say which one you mean.
  difficulty: 2
- key: which-case-you-mean-do-2
  concept: which-case-you-mean
  kind: check
  dimension: application
  format: sort
  prompt: Which case does each sentence talk about?
  groups:
    On average:
    - A dictionary lookup usually takes one look
    - A name is mostly found after half of the list
    At worst:
    - No search here ever needs more than n looks
    - All keys share a slot, so a lookup reads them all
    Spread over many:
    - All n appends together take about n steps
    - One append copies all, many others copy nothing
  replies:
  - piece: A dictionary lookup usually takes one look
    note: '"Usually" means that there are exceptions.'
  - piece: A name is mostly found after half of the list
    note: Sometimes sooner, sometimes later. This is the middle.
  - piece: No search here ever needs more than n looks
    note: '"Ever" makes it a promise for all inputs.'
  - piece: All keys share a slot, so a lookup reads them all
    note: This is the most unlucky case for a dictionary.
  - piece: All n appends together take about n steps
    note: This speaks about the total, not about one step.
  - piece: One append copies all, many others copy nothing
    note: One slow step is shared among many quick ones.
  reference_answer: Listen for the words "usually", "never more than" and "together".
  difficulty: 2
- key: which-case-you-mean-do-3
  concept: which-case-you-mean
  kind: check
  dimension: application
  format: choice
  prompt: 'Ben says: "`append` is O(1)." Mia has measured one single `append` that took very long. Who is right?'
  options:
  - text: 'Both: a single one can be slow, but n together are not'
    correct: true
  - text: 'Mia: `append` is O(n), so n appends take n squared'
    note: The slow ones are rare. Together, n appends take about n steps.
  - text: 'Ben: every `append` takes the same time'
    note: Now and then, Python has to copy the list to a larger place.
  reference_answer: 'Ben should say: "O(1), spread over many appends."'
  difficulty: 2
- key: which-case-you-mean-solve-4
  concept: which-case-you-mean
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Sam looks up n guests in a dictionary and gives the cost. One line promises too much. Find it and repair
    it.
  lines:
  - I look up each of the n guests once.
  - On average, a lookup takes one look.
  - So the time is O(n) for every input.
  - At worst, all keys share a slot, and it is O(n²).
  wrong: 2
  fix: So the time is O(n) on average.
  decoys:
  - So the time is O(1) on average.
  - So the time is O(n) at worst.
  replies:
  - piece: So the time is O(1) on average.
    note: That is one lookup. There are n of them.
  - piece: So the time is O(n) at worst.
    note: 'The next line says what happens at worst: each lookup may read n keys.'
  reference_answer: The average in the second line must stay in the result. It does not turn into "always".
  difficulty: 2
- key: which-case-you-mean-solve-5
  concept: which-case-you-mean
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: A stranger picks the worst possible input for your code. Which promise still holds?
  options:
  - text: n appends to a list take about n steps together
    correct: true
  - text: n dictionary lookups take about n steps together
    note: This is an average. If all keys share a slot, it is n squared.
  - text: A name is found after half of the list
    note: The stranger puts each name at the very end.
  reference_answer: '"Spread over many steps" holds for every input. "On average" needs inputs without bad luck.'
  difficulty: 3
- key: which-case-you-mean-solve-6
  concept: which-case-you-mean
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'An ambulance takes 8 minutes on average. The town promises: "Never more than 15 minutes." Which number
    tells you if this is true?'
  options:
  - text: The longest time that can happen
    correct: true
  - text: The average, because it is far below 15
    note: 8 on average can hide a trip of 30 minutes.
  - text: The time that comes most often
    note: That is what usually happens. The promise says "never".
  reference_answer: '"Never" is about the worst case. An average cannot prove it.'
  difficulty: 3
---

## A price with a receipt {#cost-with-a-reason}
<!-- locator: Idea 1 -->
<!-- concept: cost-with-a-reason -->
<!-- level: beginner -->

Guests come to a shop, and each stays 10 minutes. Sam's code keeps a line of the guests inside. A new guest joins at the back. Guests whose time is over leave at the front.

Ben says: "It costs O(n)." Mia asks: "Why?" Ben has no answer.

Sam says: "I count the moves. Each guest **joins once and leaves at most once**. So n guests make at most 2n moves. That is O(n)."

Now Mia can check each step, and she can object.

A cost without a reason is a price without a receipt. With the receipt, you see where the sum comes from. But a receipt is exact to the cent, and O(n) leaves out the 2.

<!-- level: intermediate -->

Each guest stays 10 minutes. What is the largest number of guests at one time? `times` is sorted.

```python
from collections import deque

def most_inside(times):
    line, most = deque(), 0
    for now in times:
        line.append(now)
        while line[0] < now - 10:
            line.popleft()
        most = max(most, len(line))
    return most
```

"A loop inside a loop, so n squared" is wrong here. Look at the guests, not at the loops: each one joins the line once and leaves at most once. So all rounds together make at most 2n moves, and the time is O(n).

That is a **cost with a reason**: what you count, how often it happens at most, and why. The Big O comes last.

It is a price with its receipt. But a receipt is exact, and Big O leaves out the 2.

<!-- level: advanced -->

Three sentences sound like reasons and prove nothing:

- **"There is only one loop."** One line can hide a loop. `name in names` reads a list, `names[1:]` copies it, and `sorted` does more than read it.
- **"It was fast when I tried it."** A small test says nothing about large inputs.
- **"I use a set, and sets are fast."** How often do you use it?

A pattern that helps: "For each name, I do one look into the set, so n looks."

Then say the memory in the same way: "The line holds each guest at most once, so up to n guests." "Everybody leaves only once" in Code Patterns has the full argument for such loops.


## Usually, or always? {#which-case-you-mean}
<!-- locator: Idea 2 -->
<!-- concept: which-case-you-mean -->
<!-- level: beginner -->

Sam looks up a name in a dictionary and says: "That is one step." Mia asks: "Always?"

Not quite. Usually it is one look. But if all names land in the same slot, Python has to go through all of them. That hardly ever happens by chance.

So Sam says it more exactly: "One look **on average**, and n looks **at worst**."

An `append` to a list is different. One may have to copy the whole list, but that is rare. So many appends **together** are always cheap.

Your way to work takes 20 minutes on average, and an hour in heavy snow. If you must not be late, the hour counts.

But snow comes by luck. A bad input can also be sent on purpose, by somebody who wants your program to be slow.

<!-- level: intermediate -->

"It costs O(1)" is only half a sentence. Say **which case you mean**:

- **On average:** a dictionary lookup takes one look.
- **At worst:** if all n keys land in one slot, it reads n keys.
- **Spread over many steps:** one `append` may have to copy the whole list. But that is rare. So n appends take about n steps **together**.

The last two are easy to mix up with the first. The average needs luck: with bad keys, n lookups cost n squared. The appends need no luck. Their total holds for every input.

The way to work takes 20 minutes, except in heavy snow. But snow comes by chance, and a worst case can be sent on purpose.

<!-- level: advanced -->

Which case should you name? Usually the worst one, because it is a promise. If the average is much better, as with a dictionary, say both.

Ask what the cost is for:

- **A nightly report:** the total counts. One slow step in it does not matter.
- **A brake, or a picture in a game:** each single step has a limit. Then "spread over many steps" is not enough.
- **Input from strangers:** think of the worst case. Python makes it hard to choose bad text keys, because it mixes a secret number into them at each start.

An average needs a "for which inputs". A name is found after half of the list on average, if it is there and each place is equally likely.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Best, worst and average case](https://en.wikipedia.org/wiki/Best,_worst_and_average_case), on Wikipedia: the three cases, with examples.
- [Amortized analysis](https://en.wikipedia.org/wiki/Amortized_analysis), on Wikipedia: sharing the cost of a rare slow step.
- [Time complexity of built-in types](https://docs.python.org/3/builtins/time-complexity.html), in the Python documentation: average and worst cases for lists, sets and dictionaries.
- The lesson "Waiting for someone taller" in [Code Patterns](/pathways/code-patterns) shows why a loop inside a loop can still be quick. "Straight to the slot" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains dictionaries.
