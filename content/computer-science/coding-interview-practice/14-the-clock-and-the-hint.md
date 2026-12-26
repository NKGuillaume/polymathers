---
slug: the-clock-and-the-hint
title: The clock and the hint
objectives:
- Decide from clear signs whether to follow an idea or to leave it
- Say what a hint points at, and use it without giving away your part
concepts:
- when-to-change-course
- using-a-hint
exercises:
- key: when-to-change-course-recall-1
  concept: when-to-change-course
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When do you decide how long you will follow an idea, and what are you waiting for?
  typed: true
  text: Decide {{before}} you begin. Choose a {{sign}} that will make you stop.
  decoys:
  - after
  - hint
  accept:
  - - Before
  - - Sign
    - signal
    - limit
  reference_answer: Later, the minutes that you have already spent talk you into going on.
  difficulty: 1
- key: when-to-change-course-recall-2
  concept: when-to-change-course
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have an answer that is right but slow, and nothing better comes. What do you do?
  typed: true
  text: First write down the {{slow}} answer. Then use the time that is {{left}} to look for a better one.
  decoys:
  - clever
  - lost
  accept:
  - - Slow
    - slow but right
    - right
    - working
  - - Left
    - remaining
    - left over
  reference_answer: Now something works, whatever happens in the rest of the round.
  difficulty: 1
- key: when-to-change-course-apply-1
  concept: when-to-change-course
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Minute 25 of 35. You have half of a clever solution, and you do not know how it ends. The slow one is
    not written yet, and it takes about 6 minutes. What now?
  options:
  - text: Write the slow one, and say how the clever one would go
    correct: true
  - text: Finish the clever one, because half of it is there already
    note: The half is no reason. Nobody knows how long the other half takes.
  - text: Make the clever half neat, so that it is easy to read
    note: Half of a solution returns nothing, however neat it is.
  reference_answer: After 6 minutes something works, and there are 4 left to test it.
  difficulty: 2
- key: using-a-hint-recall-1
  concept: using-a-hint
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Mia gives you a hint. What do you do with it?
  typed: true
  text: A hint points at one {{part}} of your solution. Try it on a small {{example}}, and then go on yourself.
  decoys:
  - mistake
  - team
  accept:
  - - Part
    - place
    - step
    - spot
    - point
    - piece
  - - Example
    - input
    - list
    - case
  reference_answer: It does not contain the solution. The last step is still yours.
  difficulty: 1
- key: using-a-hint-recall-2
  concept: using-a-hint
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Mia says something, and you do not know if it is a hint.
  typed: true
  text: A hint is not {{blame}}. If you are not sure what it points at, {{ask}}.
  decoys:
  - help
  - wait
  accept:
  - - Blame
    - criticism
    - a criticism
    - a bad sign
    - a complaint
    - a punishment
  - - Ask
    - ask her
    - ask Mia
    - just ask
    - ask back
  reference_answer: '"Do you mean the reading for each question?" is a good reply. It also shows what you have understood.'
  difficulty: 1
- key: using-a-hint-apply-1
  concept: using-a-hint
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'For each of 10,000 orders, your code searches a long list for the customer with the right number. The
    interviewer asks: "Could you know at once where the customer stands?" What does this point at?'
  options:
  - text: 'The search: store the customers by their number'
    correct: true
  - text: 'The number of orders: read only some of them'
    note: Every order needs its customer. The question is about the customers.
  - text: 'An edge case: a customer without any order'
    note: The question is about knowing the place at once, and not about a missing order.
  reference_answer: The search comes again for each order. A dictionary from number to customer answers it in one
    look.
  difficulty: 2
- key: using-a-hint-connect-1
  concept: using-a-hint
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Your slow answer is written. You wanted to look for a better one for five minutes, and three are over.
    Now Mia asks: "Must you read all heights for each question?" What do you do?'
  options:
  - text: Try it on the small example now
    correct: true
  - text: Finish your five minutes first, then think about it
    note: The five minutes were a limit for searching without anything new. The hint is something new.
  - text: Stop, because a slow answer is written
    note: The slow answer is saved so that you *can* look on. And now you know where.
  reference_answer: Your own sign tells you when to stop. A hint tells you where to look next.
  difficulty: 3
- key: when-to-change-course-do-1
  concept: when-to-change-course
  kind: check
  dimension: application
  format: sort
  prompt: You follow an idea. Which facts say "go on", and which say "change course"?
  groups:
    Go on:
    - The small example works, two lines are missing
    - Each minute brings a new fact
    Change course:
    - Five minutes have brought nothing new
    - A small example breaks the idea
    - Each test needs one more special case
  replies:
  - piece: The small example works, two lines are missing
    note: The idea has passed a test, and the end can be seen.
  - piece: Each minute brings a new fact
    note: That is progress, even if you are not done.
  - piece: Five minutes have brought nothing new
    note: This is the bus that does not come.
  - piece: A small example breaks the idea
    note: Then you need not wait for the five minutes.
  - piece: Each test needs one more special case
    note: The idea does not fit the task, and you are patching it.
  reference_answer: These are facts that you can see. "It feels nearly done" is not one of them.
  difficulty: 2
- key: when-to-change-course-do-2
  concept: when-to-change-course
  kind: check
  dimension: application
  format: numeric
  prompt: The round has 45 minutes. Your slow answer takes 10 minutes to write and 6 minutes to test. At which minute
    must you begin with it at the latest?
  answer: 29
  tolerance: 0
  reference_answer: 45 - 6 - 10 = 29. Work backwards from the end, and you know how long you can look for something
    better.
  difficulty: 2
- key: when-to-change-course-do-3
  concept: when-to-change-course
  kind: check
  dimension: application
  format: order
  prompt: Minute 12. You have a slow answer in your head and no better idea. Put the steps in order.
  items:
  - Say what the slow answer is and what it costs
  - Write it down
  - Test it on a small example
  - Look for a better idea in the time that is left
  decoys:
  - Think in silence until something better comes
  replies:
  - piece: Think in silence until something better comes
    note: Nothing may come, and then nothing is written. Nobody can help you either.
  - piece: Look for a better idea in the time that is left
    before: Write it down
    note: First save what you have. Then the search costs you nothing.
  - piece: Write it down
    before: Say what the slow answer is and what it costs
    note: Say it first. The other person may know that the slow one is good enough.
  - piece: Test it on a small example
    before: Write it down
    note: This tests what you have written, so it must be there.
  reference_answer: Say, write, test, look on. From the third step on, something works.
  difficulty: 2
- key: when-to-change-course-solve-4
  concept: when-to-change-course
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Minute 12 of 35. Sam makes a plan for the rest of the round. One line is a mistake. Find it and repair
    it.
  lines:
  - I have a slow answer, and it is right.
  - Five minutes have brought nothing new.
  - I look for a better idea until minute 35.
  - I say aloud what I am doing.
  wrong: 2
  fix: I write the slow answer, and then I look on.
  decoys:
  - I write half of a new idea, to show something.
  - I ask Mia to tell me the fast solution.
  replies:
  - piece: I write half of a new idea, to show something.
    note: Half of an idea returns nothing. The slow answer returns the right thing.
  - piece: I ask Mia to tell me the fast solution.
    note: You can ask questions, but the solution is your part.
  reference_answer: If nothing better comes, Sam's first plan ends with an empty board.
  difficulty: 2
- key: when-to-change-course-solve-5
  concept: when-to-change-course
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: You gave your idea five minutes. After two, a small example shows that it gives a wrong result. You cannot
    see how to save it. What now?
  options:
  - text: Leave it now, because the example is a sign too
    correct: true
  - text: Go on for three more minutes, as you had planned
    note: Five minutes were the limit for an idea that may still work. This one does not.
  - text: Add an `if` for this example, and go on
    note: That hides one case. The next example may break it again.
  reference_answer: The clock is only one sign. A small example that breaks the idea is a stronger one.
  difficulty: 3
- key: when-to-change-course-solve-6
  concept: when-to-change-course
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You have searched your flat for the key for 20 minutes. A neighbour has a second key, but leaves in 10
    minutes. What do you do?
  options:
  - text: Get the second key now, and search later
    correct: true
  - text: Search on, because 20 minutes were for nothing otherwise
    note: They are gone in any case. Only the next 10 minutes count.
  - text: Search for 10 more minutes, then go to the neighbour
    note: Then the neighbour has left, and you may have no key at all.
  reference_answer: First save what surely works. After that, you can search without hurry.
  difficulty: 3
- key: using-a-hint-do-1
  concept: using-a-hint
  kind: check
  dimension: application
  format: sort
  prompt: Sam reads a list of heights again for each question. What does each hint point at?
  groups:
    Repeated work:
    - What do you read again each time?
    - Could you note something down?
    An edge case:
    - What if there is only one guest?
    - What if nobody is taller?
    The cost:
    - What if there are a million guests?
    - Which part takes the most steps?
  replies:
  - piece: What do you read again each time?
    note: '"Again" is the word to listen for.'
  - piece: Could you note something down?
    note: A note helps if the same question comes back.
  - piece: What if there is only one guest?
    note: This is the shortest list that makes sense.
  - piece: What if nobody is taller?
    note: The answer is 0. Does the code get that right?
  - piece: What if there are a million guests?
    note: The code still works. But how long does it take?
  - piece: Which part takes the most steps?
    note: That is the part where a better idea helps most.
  reference_answer: 'Ask of each hint: which part of my solution does it look at?'
  difficulty: 2
- key: using-a-hint-do-2
  concept: using-a-hint
  kind: check
  dimension: application
  format: order
  prompt: 'Mia asks: "What if the heights stood in order?" Put the parts of a good reply in order.'
  items:
  - Say in your own words what the hint points at
  - Try it on your small example
  - Say what the example shows, and if it helps
  - Change your plan and go on yourself
  decoys:
  - Ask Mia how the rest of the solution goes
  replies:
  - piece: Ask Mia how the rest of the solution goes
    note: The hint has shown you a place. The way from there is your part.
  - piece: Change your plan and go on yourself
    before: Try it on your small example
    note: You do not know yet if the hint helps.
  - piece: Try it on your small example
    before: Say in your own words what the hint points at
    note: If you have misunderstood the hint, you try the wrong thing.
  - piece: Say what the example shows, and if it helps
    before: Try it on your small example
    note: What should it show? Try it first.
  reference_answer: Understand, try, judge, go on. Mia can hear each step.
  difficulty: 2
- key: using-a-hint-do-3
  concept: using-a-hint
  kind: check
  dimension: application
  format: blanks
  prompt: 'The heights are now in order: 150, 160, 165, 172, 180. The question is: "How many guests are taller than
    163 cm?" Complete the notes.'
  text: |-
    The first height above 163 is {{165}}.
    Before it stand {{2}} heights.
    So {{3}} guests are taller.
  decoys:
  - '160'
  - '5'
  replies:
  - piece: '160'
    gap: 1
    note: 160 is below 163. Look for the first one that is above.
  - piece: '3'
    gap: 2
    note: These are the taller ones. Count those that stand before 165.
  - piece: '2'
    gap: 3
    note: These two are not taller. Take them away from all 5.
  - piece: '5'
    gap: 3
    note: That is everybody. Two of them are not taller.
  reference_answer: 5 - 2 = 3. In order, one place answers the whole question, and halving finds it.
  difficulty: 2
- key: using-a-hint-solve-4
  concept: using-a-hint
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The heights are in order. `taller([150, 160, 165, 172, 180], 163)` must return `3`, but it returns `2`.
    Find the line and repair it.
  code: true
  lines:
  - 'def taller(heights, x):'
  - '    low, high = 0, len(heights)'
  - '    while low < high:'
  - '        mid = (low + high) // 2'
  - '        if heights[mid] > x: high = mid'
  - '        else: low = mid + 1'
  - '    return low'
  wrong: 6
  fix: '    return len(heights) - low'
  decoys:
  - '    return len(heights) - low - 1'
  - '    return high - low'
  replies:
  - piece: '    return len(heights) - low - 1'
    note: The first taller guest counts too. For `[150, 160, 165, 172, 180]` and 163 this returns `2`.
  - piece: '    return high - low'
    note: At the end, `low` and `high` are equal. For `[150, 160, 165, 172, 180]` and 163 this returns `0`.
  reference_answer: '`low` is the place of the first taller guest, so it counts those who are not taller. The others
    are the rest of the list.'
  difficulty: 2
- key: using-a-hint-solve-5
  concept: using-a-hint
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Your own sign to stop, or a hint from the other person?
  groups:
    Your own sign:
    - Five minutes without a new fact
    - My small example gives a wrong result
    A hint:
    - '"Must you read all of them each time?"'
    - '"What if they stood in order?"'
  replies:
  - piece: Five minutes without a new fact
    note: You chose this limit yourself, before you began.
  - piece: My small example gives a wrong result
    note: You see this without any help.
  - piece: '"Must you read all of them each time?"'
    note: 'It points at one part of your code: the reading.'
  - piece: '"What if they stood in order?"'
    note: It points at something that you could try.
  reference_answer: Your sign says that it is time to leave an idea. A hint says where the next one may be.
  difficulty: 3
- key: using-a-hint-solve-6
  concept: using-a-hint
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A colleague reads your code and writes: "What happens if two people press the button at the same time?"
    What do you do?'
  options:
  - text: Go through this case step by step, then answer
    correct: true
  - text: Answer "Good point" and leave the code as it is
    note: Then the hint is lost. Nobody knows what happens in this case.
  - text: Write the whole page again from the start
    note: The question points at one case. The rest of the page may be fine.
  reference_answer: Say which part it points at, try it, and say what you found. It may even turn out that all is
    well.
  difficulty: 3
---

## Decide before you wait {#when-to-change-course}
<!-- locator: Idea 1 -->
<!-- concept: when-to-change-course -->
<!-- level: beginner -->

The task: there is a list of heights, and many questions such as "How many guests are taller than 163 cm?" Sam's plan reads all heights for each question. It is right, but slow.

12 of the 35 minutes are over. For five minutes, Sam has looked for something better, and nothing new has come.

So Sam says: "I write the slow answer now, so that something works. Then I look on." That is **changing course**.

It is like waiting for a bus. Decide before you wait how long you will wait. If you decide later, you think: "Now I have waited so long already." But a bus may still come. An idea that brings nothing new seldom does.

<!-- level: intermediate -->

A list has the heights of all guests. Many questions follow: "How many are taller than x?" Sam's plan reads all heights each time. It is right, but slow. Minute 12 of 35, and no better idea.

**Before you follow an idea, decide which sign will make you stop.** Good signs:

- Five minutes have brought nothing new.
- A small example breaks the idea.
- Each test needs one more special case.

Then **save the slow answer first**: say it, write it, test it. After that, look on. Five minutes is only an example. Choose your own number, but before you begin.

With a bus, too, you decide before you wait how long you will wait. But a bus may still come. An idea without progress seldom does.

<!-- level: advanced -->

Why is it so hard to stop? Because of the minutes that you have already spent. But they are gone, whatever you do next. Ask only: "What is the best use of the minutes that are left?"

Work backwards from the end. If the slow version takes 8 minutes to write and 5 to test, you must begin at minute 22 of 35. That is your latest moment, and not your goal.

The opposite mistake exists too: a new idea every minute, and none is tried. Give each idea one small example before you leave it.

Keep what you have learned. "Sorting alone was not enough, but it put the tall ones side by side" may help the next idea.


## A hint points somewhere {#using-a-hint}
<!-- locator: Idea 2 -->
<!-- concept: using-a-hint -->
<!-- level: beginner -->

Sam reads all heights for each question. Mia asks: "What if the heights stood in order?"

Sam could think: "She does not like my code." But a hint is not blame. It **points at one part** of the solution. Which part? The reading, which Sam does again for each question.

Sam says: "You mean the reading. Let me try." In order, the heights are 150, 160, 165, 172, 180. For 163, the taller ones are the last three. They all stand together! So Sam needs only the place where they begin.

It is like climbing with a guide who says: "Look to your left." You still climb yourself. But a guide knows your way. Mia may only be curious, so ask if you are not sure.

<!-- level: intermediate -->

The heights are 180, 150, 172, 165, 160, and Sam reads them all for each question. Mia: "What if they stood in order?"

**A hint points at one part of your solution.** Use it in four steps:

1. **Say it in your own words:** "You mean the reading for each question."
2. **Try it on a small example:** 150, 160, 165, 172, 180. Two are not taller than 163.
3. **Say if it helps:** "Yes. The taller ones stand together: 5 - 2 = 3."
4. **Go on yourself:** "So I sort once, and find the place by halving."

A hint is not blame, and it is not the solution.

A guide says "look to your left", and you still climb yourself. But a guide knows your way. Mia may only be curious, so ask if you are not sure.

<!-- level: advanced -->

Many hints have the same few targets:

- **"What do you do again and again?"** Repeated work: store or sort something.
- **"What if there is only one guest?"** An edge case: go through your list.
- **"How long can the list be?"** The cost: is your plan fast enough?
- **"Can you show me on an example?"** Perhaps there is a mistake in your code. Trace it.

What if a hint does not help? Say what you tried, and why it does not help. Then Mia knows where you stand, and can point better.

Do not take each question for a hint. "Why did you choose a list?" may only ask for your reason.

Needing a hint is not failing. Nodding and going on as before is a lost chance.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sunk cost](https://en.wikipedia.org/wiki/Sunk_cost), on Wikipedia: why people go on with something only because they have already put time into it.
- [Timeboxing](https://en.wikipedia.org/wiki/Timeboxing), on Wikipedia: giving a job a fixed amount of time before you begin.
- The lessons "Choices against the clock" and "Signals and practice" in [System Design Interview](/pathways/system-design-interview): a plan for the minutes of another kind of round, and what the other person can see.
