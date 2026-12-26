---
slug: mixed-practice-interview
title: Mixed practice interview
objectives:
- Begin a task when nobody has told you which idea it needs
- Drop an idea that fails, and take along what it has taught you
concepts:
- first-two-minutes
- dropping-an-idea
exercises:
- key: first-two-minutes-recall-1
  concept: first-two-minutes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Mia has read out a task. What do you do before you choose an idea?
  typed: true
  text: Say the task {{back}}, and solve one small {{example}} by hand.
  decoys:
  - code
  - line
  accept:
  - - Back
  - - Example
    - case
    - input
  reference_answer: Two minutes are enough for this, and then you know what is asked.
  difficulty: 1
- key: first-two-minutes-recall-2
  concept: first-two-minutes
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You solve a small example by hand. Where do you find the clue for the right idea?
  typed: true
  text: In the {{question}} that you ask {{again}} and again.
  decoys:
  - answer
  - once
  accept:
  - - Question
  - - Again
    - over
  reference_answer: A good idea answers exactly this question fast.
  difficulty: 1
- key: first-two-minutes-apply-1
  concept: first-two-minutes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Tram lines stop in this order: 5, 3, 8, 3, 5, 8, 8. Which line came back soonest?'
  answer: 8
  tolerance: 0
  reference_answer: The last two trams are both line 8, so the gap is only 1. Line 3 came back after 2 trams.
  difficulty: 2
- key: dropping-an-idea-recall-1
  concept: dropping-an-idea
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A small example breaks your idea. What do you say to drop it cleanly?
  typed: true
  text: Say what {{broke}} it, say what is still {{true}}, and name the next idea.
  decoys:
  - wrote
  - new
  accept:
  - - Broke
    - breaks
    - has broken
  - - 'True'
    - right
    - correct
    - valid
  reference_answer: So Mia can follow, and you keep what you have learned.
  difficulty: 1
- key: dropping-an-idea-recall-2
  concept: dropping-an-idea
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Your code gives a wrong answer. You do the example by hand with the idea itself, and there it is right.
    What do you do?
  typed: true
  text: Keep the {{idea}}, and repair the {{code}}.
  decoys:
  - example
  - question
  accept:
  - - Idea
    - plan
  - - Code
    - program
  reference_answer: If the idea itself had been wrong by hand, you would have to drop it.
  difficulty: 1
- key: dropping-an-idea-apply-1
  concept: dropping-an-idea
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Things of 5, 4, 3, 3 and 3 kg. The heaviest one goes next, always into the lighter bag. How heavy is the
    heavier bag at the end?
  answer: 10
  tolerance: 0
  unit: kg
  reference_answer: 5 and 4, then 5 and 7, then 8 and 7, then 8 and 10. But 5 + 4 = 3 + 3 + 3, so 9 and 9 is possible.
    This example breaks the idea too.
  difficulty: 2
- key: first-two-minutes-connect-1
  concept: first-two-minutes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: In the first two minutes, you solved a small example by hand. Later, your idea gives another answer for
    it. What was the example good for?
  options:
  - text: It breaks the idea before you write any code
    correct: true
  - text: It would have proved the idea, if the answers had been equal
    note: One example can break an idea, but it cannot prove one.
  - text: For nothing, because now you need a new example as well
    note: The same example also tests your next idea.
  reference_answer: The two minutes give you a test. The test tells you when to turn round.
  difficulty: 3
- key: first-two-minutes-do-1
  concept: first-two-minutes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Task 1 of 3. Mia: "Everybody uses the same door. A list names who goes through it, in order: Ana, Ben,
    Ana, Cem. In the morning, the house is empty. Who is inside at the end?" Say it back.'
  text: |-
    In: a list of {{names}}, in the order of the door
    The first time, somebody comes in. The next time, the same person goes {{out}}
    For this list, {{Ben and Cem}} are inside at the end
  decoys:
  - in again
  - all three
  - times
  replies:
  - piece: in again
    gap: 2
    note: This person is inside already. Which way is left?
  - piece: all three
    gap: 3
    note: Ana went through the door twice.
  - piece: times
    gap: 1
    note: No clock is mentioned. Only the order counts.
  reference_answer: Now you know what is asked, and you have a first example.
  difficulty: 2
- key: first-two-minutes-do-2
  concept: first-two-minutes
  kind: check
  dimension: application
  format: choice
  prompt: 'Task 1 goes on. A wrong program thinks: "Whoever went through the door more than once has left." Which
    small example shows the mistake?'
  options:
  - text: Ana, Ben, Ana, Ana
    correct: true
  - text: Ana, Ben, Ana, Cem
    note: Ana went in and out, so Ana has left. The wrong program says the same.
  - text: Ana, Ben, Cem, Dina
    note: Nobody comes twice. Both answers are the same.
  reference_answer: After three times, Ana is inside again. The wrong program says that Ana has left.
  difficulty: 2
- key: first-two-minutes-do-3
  concept: first-two-minutes
  kind: check
  dimension: application
  format: order
  prompt: Task 1 goes on. Which question did you ask again and again? Choose an idea that answers it. `inside(['Ana',
    'Ben', 'Ana', 'Cem'])` returns `['Ben', 'Cem']`. Put the lines in order. Two lines are left over.
  code: true
  items:
  - 'def inside(names):'
  - '    here = {}'
  - '    for name in names:'
  - '        if name in here: del here[name]'
  - '        else: here[name] = True'
  - '    return list(here)'
  decoys:
  - '        if here: del here[name]'
  - '    return list(names)'
  replies:
  - piece: '        if here: del here[name]'
    note: This only asks if anybody is inside, and not if this person is. For ['Ana', 'Ben'] the code stops with
      a `KeyError`.
  - piece: '    return list(names)'
    note: This gives back the whole list from the door. For `['Ana', 'Ana']` it returns `['Ana', 'Ana']`, but nobody
      is inside.
  reference_answer: '"Is this person inside now?" is asked at each name. A dictionary or a set answers it in one
    look.'
  difficulty: 2
- key: first-two-minutes-do-4
  concept: first-two-minutes
  kind: check
  dimension: application
  format: sort
  prompt: 'Task 2 of 3. Mia: "A chess club holds a tournament. A win is 1 point, a draw is half a point. How would
    you build this program?" Sam has Player, Game and Tournament. A game knows its two players and its result. The
    tournament holds all games. Who answers?'
  groups:
    Game:
    - Who had the white pieces?
    - Did these two draw?
    Tournament:
    - Who has the most points?
    - How many games ended in a draw?
  replies:
  - piece: Who had the white pieces?
    note: In the next game, the same player may have black.
  - piece: Did these two draw?
    note: This is about one result.
  - piece: Who has the most points?
    note: One game knows only one result. Who holds all of them?
  - piece: How many games ended in a draw?
    note: One game knows only about itself.
  reference_answer: Ask which facts the answer needs, and who holds them.
  difficulty: 2
- key: first-two-minutes-do-5
  concept: first-two-minutes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Task 2 goes on. `points([[''Ana'', ''Ben'', ''Ana''], [''Ana'', ''Cem'', None]], ''Ana'')` returns `1.5`:
    one win and one draw. The third entry is the winner, and `None` means a draw. Complete the code.'
  code: true
  text: |-
    class Game:
        def __init__(self, white, black, winner):
            self.players = [white, black]
            self.winner = winner
        def points_for(self, name):
            if name not in self.players: return {{0}}
            if self.winner is None: return {{0.5}}
            return 1 if self.winner == {{name}} else 0
    def points(games, name):
        return sum(Game(*g).points_for(name) for g in games)
  decoys:
  - '1'
  - white
  replies:
  - piece: '1'
    gap: 1
    note: Who did not play gets nothing. For `[['Ana', 'Ben', 'Ana']]` and 'Cem' this returns `1`.
  - piece: '1'
    gap: 2
    note: That is for a win. For `[['Ana', 'Cem', None]]` and 'Ana' this returns `1`.
  - piece: white
    gap: 3
    note: This name exists only inside `__init__`. The code stops with a `NameError`.
  reference_answer: Each game answers for itself, because it holds the players and the result. The sum needs all
    games.
  difficulty: 2
- key: first-two-minutes-solve-6
  concept: first-two-minutes
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'Mia: "Each guest at a hotel has a room and a day of leaving. Every morning, tell me who leaves next."
    Put your first steps in order.'
  items:
  - Say back what goes in and what comes out
  - Make up a list of four guests
  - Find by hand who leaves next, morning by morning
  - Notice the question that you asked each time
  - Name an idea that answers this question fast
  decoys:
  - Write a class for each noun in the text
  replies:
  - piece: Write a class for each noun in the text
    note: You do not know yet what is asked, so you do not know which classes help.
  - piece: Name an idea that answers this question fast
    before: Notice the question that you asked each time
    note: Which question should the idea answer?
  reference_answer: The question is "Who leaves first?", again and again. Now a heap comes to mind.
  difficulty: 2
- key: first-two-minutes-solve-7
  concept: first-two-minutes
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You have solved a small example by hand. This is the question that you asked again and again. Which idea
    does it point at?
  groups:
    A tree of beginnings:
    - Which street names start with these letters?
    - Does any word go on after "sta"?
    A heap:
    - Which open place has the lowest price now?
    - Which patient is the most urgent now?
    A set:
    - Is this teacher taken at 9?
    - Was this letter tried here before?
  replies:
  - piece: Which street names start with these letters?
    note: The letters lead down one path, and all names below it fit.
  - piece: Does any word go on after "sta"?
    note: This asks about beginnings, and not about whole words.
  - piece: Which open place has the lowest price now?
    note: The smallest one, again and again, while new ones come in.
  - piece: Which patient is the most urgent now?
    note: The first one by urgency, again and again, while new ones come in.
  - piece: Is this teacher taken at 9?
    note: Yes or no, for one exact entry.
  - piece: Was this letter tried here before?
    note: Yes or no, for one exact entry.
  reference_answer: '"Begins with", "the smallest now", "is it there": three questions, three ideas.'
  difficulty: 3
- key: first-two-minutes-solve-8
  concept: first-two-minutes
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A friend calls: "My printer does not work! What shall I do?" What do you do in the first two minutes?'
  options:
  - text: Say back what should happen, and print one page
    correct: true
  - text: Name the most common cause, and order a new part
    note: You do not know yet what happens. Perhaps only the paper is empty.
  - text: Have everything taken out and set up again from the start
    note: That takes an hour, and it does not tell you what was wrong.
  reference_answer: Say it back, try one small case, and watch. Only then look for a cause.
  difficulty: 3
- key: dropping-an-idea-do-1
  concept: dropping-an-idea
  kind: check
  dimension: application
  format: blanks
  prompt: 'Task 3 of 3. Mia: "One swim costs 4 euros. A pass costs 7 euros and is good for 3 days in a row. Ana
    swims on days 1, 3, 4 and 5. What must Ana pay at least?" First idea: go from the first day on, and buy a pass
    whenever it covers two swims or more.'
  text: |-
    On day 1, the idea buys a pass. It covers days 1 and {{3}}
    On day 4, it buys another one, so Ana pays {{14}} euros
    By hand: one single swim on day 1, then a pass from day 3 on. That is {{11}} euros
    So the idea is {{broken}}
  decoys:
  - '2'
  - proved
  - '7'
  replies:
  - piece: '2'
    gap: 1
    note: Day 2 is covered, but Ana does not swim then.
  - piece: '7'
    gap: 2
    note: That is only one pass. Days 4 and 5 are not covered yet.
  - piece: proved
    gap: 4
    note: The example has just shown a cheaper way.
  reference_answer: One small example, solved by hand, was enough.
  difficulty: 2
- key: dropping-an-idea-do-2
  concept: dropping-an-idea
  kind: check
  dimension: application
  format: order
  prompt: Task 3 goes on. You drop the idea. Say first what broke it, then what is still true, then what comes next,
    and then how you test it.
  items:
  - For days 1, 3, 4 and 5, it pays 14, but 11 is possible
  - 'Still true: each swim needs a single ticket or a pass'
  - So for each swim, I compare both and keep the lower price
  - I try this on days 1, 3, 4 and 5 again
  decoys:
  - For these days, I buy one single ticket first
  replies:
  - piece: For these days, I buy one single ticket first
    note: This patch repairs only this example. For days 1, 2 and 3, it makes Ana pay too much.
  reference_answer: The example that broke the first idea is also the first test for the next one.
  difficulty: 2
- key: dropping-an-idea-do-3
  concept: dropping-an-idea
  kind: check
  dimension: application
  format: fix
  prompt: Task 3 goes on. `best[k]` is the lowest price for the first k swims, and `early` counts the swims that
    a pass up to this day does not cover. `least([1, 4, 9])` should be `12`, but it returns `7`. Find the line and
    repair it.
  code: true
  lines:
  - 'def least(days):'
  - '    best = [0]'
  - '    for i, day in enumerate(days):'
  - '        early = max(0, i - 2)'
  - '        best.append(min(best[i] + 4, best[early] + 7))'
  - '    return best[-1]'
  wrong: 3
  fix: '        early = sum(d <= day - 3 for d in days)'
  decoys:
  - '        early = sum(d < day - 3 for d in days)'
  - '        early = sum(d < day for d in days)'
  replies:
  - piece: '        early = sum(d < day - 3 for d in days)'
    note: Then a pass covers 4 days. For `[1, 4]` this returns `7`, and right is 8.
  - piece: '        early = sum(d < day for d in days)'
    note: Then a pass covers only one day. For `[1, 2, 3]` this returns `12`, and right is 7.
  reference_answer: A pass is good for three days, and not for three swims. The idea was right, and only this line
    was wrong.
  difficulty: 2
- key: dropping-an-idea-solve-4
  concept: dropping-an-idea
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You have some weights and a pair of scales. Can some of the weights make exactly `goal` kg? The idea "always
    take the heaviest that still fits" fails for `can_make([5, 4, 4], 8)`, which should return `True`. Complete
    the code for the next idea.
  code: true
  text: |-
    def can_make(weights, goal):
        sums = set({{[0]}})
        for kg in weights:
            sums = sums | {s + {{kg}} for s in sums}
        return {{goal in sums}}
  decoys:
  - '[]'
  - goal
  - sum(weights) == goal
  replies:
  - piece: '[]'
    gap: 1
    note: Without the empty pair of scales, there is nothing to add to. For `[5, 4, 4]` and 8 this returns `False`.
  - piece: goal
    gap: 2
    note: Each round must add the next weight. For `[5]` and 8 this returns `True`.
  - piece: sum(weights) == goal
    gap: 3
    note: You need not use all weights. For `[5, 4, 4]` and 8 this returns `False`.
  reference_answer: The 5 is not needed at all. The set holds the sums with it and without it.
  difficulty: 2
- key: dropping-an-idea-solve-5
  concept: dropping-an-idea
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Something is wrong. Do you drop the idea, or repair the code?
  groups:
    Drop the idea:
    - By hand, the idea itself gives a wrong answer
    - The idea says 14 euros, and by hand you find 11
    Repair the code:
    - By hand, the idea is right, but the code says 0
    - The code stops with an error at the last name
  replies:
  - piece: By hand, the idea itself gives a wrong answer
    note: Better code would only give the same wrong answer faster.
  - piece: The idea says 14 euros, and by hand you find 11
    note: One better answer is enough to break it.
  - piece: By hand, the idea is right, but the code says 0
    note: The code does not do what the idea says.
  - piece: The code stops with an error at the last name
    note: This says nothing about the idea. Look at the end of the loop.
  reference_answer: Test the idea by hand, without the code. Then you know which of the two is wrong.
  difficulty: 3
- key: dropping-an-idea-solve-6
  concept: dropping-an-idea
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Four friends want to carry a sofa up the stairs. First they try the narrow bend with an empty box of the
    same length. It does not fit. What do you tell the others?
  options:
  - text: Too tight. The door is wide, so let us try the balcony
    correct: true
  - text: Let us try the sofa anyway, because we are here already
    note: The box has the same length. The sofa will not fit either.
  - text: I do not know what to do now, so somebody else should decide
    note: Then nobody learns why it failed, or what still works.
  reference_answer: What broke it, what is still true, and what comes next.
  difficulty: 3
---

## Smell first, then cook {#first-two-minutes}
<!-- locator: Idea 1 -->
<!-- concept: first-two-minutes -->
<!-- level: beginner -->

Mia: "A screen shows which tram lines stop here: 4, 7, 2, 7, 4. Which line came back soonest?"

Sam does not name an idea yet. First, Sam **says it back**: "A list of lines goes in. The one with the shortest gap comes out."

Then Sam solves the **small example by hand**. Line 7 comes back after 2 trams, line 4 after 4. The answer is 7.

Again and again, Sam asked: "When was this line here last?" That is the **clue**. A dictionary can answer it.

It is like jars without labels in a kitchen: smell first, then cook. But an example can be tested as often as you like.

**Now you:** three tasks follow, and nobody names the idea. Try each one on paper first.

<!-- level: intermediate -->

Mia: "Tram lines stop here in this order: 4, 7, 2, 7, 4. Which line came back soonest?"

**Before you choose an idea, do three things:**

1. **Say it back.** In: a list of lines. Out: the line with the shortest gap.
2. **Solve one small example by hand.** Line 7 comes back after 2 trams, line 4 after 4. The answer is 7.
3. **Find the clue:** which question did you ask again and again? "When was this line here last?"

Only now name an idea: a dictionary with each line's last place.

Jars without labels are like this: smell first, then cook. But an example can be tested as often as you like.

**Now you:** three tasks follow, and nobody names the idea. Try each one on paper first.

<!-- level: advanced -->

**Clues in the question you repeat:**

- "Have I seen this?" or "When last?": a set or a dictionary.
- "What is the smallest one now?": a heap.
- "Which words begin like this?": a tree of beginnings.
- "What is the best for the rest?": stored answers.
- "Who knows this?": the task is about classes.

**Two minutes are not lost.** Whoever starts with an idea often solves another task.

**If two ideas fit,** say both, with one reason against each. Then take the simpler one.

**If no clue shows,** your example may be too small, or too tidy. Add a repeat or a tie.

**Now you:** three tasks follow, and nobody names the idea. Try each one on paper first.


## The road is closed {#dropping-an-idea}
<!-- locator: Idea 2 -->
<!-- concept: dropping-an-idea -->
<!-- level: beginner -->

Mia: "Things of 3, 3, 2, 2 and 2 kg go into two bags. Can both bags be equally heavy?"

Sam's idea: take the heaviest thing next, and put it into the lighter bag. That ends with 7 and 5, so the idea says no. But by hand, Sam finds 3 + 3 = 2 + 2 + 2. **The idea is broken.**

Sam says: "My idea says no, but 6 and 6 is possible, so I drop it. One thing stays true: each bag must get half, so 6 kg. Next, I collect all sums that one bag can reach."

You turn round at a closed road, and you tell the others in the car. But a closed road is certain. An idea may only look closed.

<!-- level: intermediate -->

Things of 3, 3, 2, 2 and 2 kg go into two bags. Can both be equally heavy? The idea "heaviest next, into the lighter bag" ends with 7 and 5. By hand, 3 + 3 = 2 + 2 + 2. **Drop an idea in three sentences:**

1. **What broke it:** "It says no, but 6 and 6 is possible."
2. **What is still true:** "Each bag must get half."
3. **What comes next:** "I collect all sums that one bag can reach."

```python
def equal_bags(things):
    sums = {0}
    for kg in things:
        sums |= {s + kg
                 for s in sums}
    return sum(things) / 2 in sums
```

**Idea or code?** Do the example by hand with the idea itself. If the answer is wrong, drop the idea. If it is right, repair the code.

You also turn round at a closed road, and tell the others. But an idea may only look closed.

<!-- level: advanced -->

**One example is enough to break an idea.** No number of good examples proves it. So look for the example that hurts: ties, repeats, one very large value.

**Do not patch.** "Heaviest first, but swap two things at the end" repairs this example, and the next one breaks it again. Two patches are a sign to drop it.

**What does the new idea cost?** For n things and a total of T kg, there are at most T + 1 sums. So the time is O(n x T). With large weights, this can still be slow.

**A dropped idea is not lost time.** Mia hears how you test yourself. What Mia cannot judge is silence, or an idea that you defend against your own example.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It), on Wikipedia: George Polya's book on understanding a problem before you make a plan.
- [Partition problem](https://en.wikipedia.org/wiki/Partition_problem), on Wikipedia: more about the task with the two bags.
- The lesson "Practice: arrays and strings" in this pathway goes through one task in six steps. "Straight to the slot" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains the dictionary.
