---
slug: random-assignment
title: Random assignment
objectives:
- Say what a coin does that careful choosing can’t
- Spot what spoils a draw
concepts:
- random-assignment
exercises:
- key: alike-or-not
  concept: random-assignment
  kind: check
  dimension: application
  format: sort
  groups:
    Alike, apart from luck:
    - A coin for each user
    Different from the start:
    - Morning visitors get A, evening visitors B
    - Whoever wants the new page gets it
  replies:
  - piece: Morning visitors get A, evening visitors B
    note: People at 7 a.m. and at 11 p.m. aren’t the same.
  prompt: Two groups are to be compared. How do they differ before the start?
  reference_answer: If chance decides one by one, nothing can sneak in. As soon as people, places or times decide,
    something may come along.
  difficulty: 2
- key: alike-or-not-2
  concept: random-assignment
  kind: check
  dimension: application
  format: sort
  groups:
    Alike, apart from luck:
    - Lots for each pot of plants
    Different from the start:
    - Left shelf A, right shelf B
    - Strong plants get the new soil
  replies:
  - piece: Left shelf A, right shelf B
    note: One of the shelves is closer to the window.
  prompt: Two groups are to be compared. How do they differ before the start?
  reference_answer: If chance decides one by one, nothing can sneak in. As soon as people, places or times decide,
    something may come along.
  difficulty: 2
  case_of: alike-or-not
- key: alike-or-not-3
  concept: random-assignment
  kind: check
  dimension: application
  format: sort
  groups:
    Alike, apart from luck:
    - A computer draws a number per patient
    Different from the start:
    - The doctor picks who gets the new pill
    - Clinic North A, Clinic South B
  replies:
  - piece: Clinic North A, Clinic South B
    note: The clinics differ in doctors, food and patients.
  prompt: Two groups are to be compared. How do they differ before the start?
  reference_answer: If chance decides one by one, nothing can sneak in. As soon as people, places or times decide,
    something may come along.
  difficulty: 2
  case_of: alike-or-not
- key: the-coin-evens-out
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The coin doesn’t look at anybody.
  - So each group gets about the same share of every kind of people.
  - 'Smaller case: 100 people, 40 with glasses. 50 in each group, so about 20 with glasses in each.'
  parts:
  - kind: number
    ask: About how many in group A are fans?
    right: 150
    reply: 300 of 1,000 is 30%, so 150 of 500.
    slips:
    - t: 300
      note: That’s in both groups together.
  - kind: choice
    ask: By luck, that strays by about 7. You get 156. What do you think?
    right:
    - That’s the usual luck
    wrong:
    - t: The coin is bent
      note: 156 is only 6 away.
    - t: The groups can’t be compared now
      note: They’re nearly alike. And the test takes luck into account.
    reply: 6 away, and 7 is normal.
  - kind: choice
    ask: What about traits that nobody thought of?
    right:
    - They’re spread evenly as well
    wrong:
    - t: They all end up in one group
      note: The coin doesn’t know them, so it can’t favor them.
    - t: You have to find and count them
      note: 'That’s the beauty of it: you don’t.'
    reply: The coin treats all traits alike, known or not.
  prompt: '1,000 users, 300 of them are fans. Nobody knows who. A coin puts half of them into group A: 500 people.'
  reference_answer: '30% of 500: about 150 in each group.'
  difficulty: 2
- key: the-coin-evens-out-2
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The coin doesn’t look at anybody.
  - So each group gets about the same share of every kind of people.
  - 'Smaller case: 100 people, 40 with glasses. 50 in each group, so about 20 with glasses in each.'
  parts:
  - kind: number
    ask: About how many in group A water at night?
    right: 200
    reply: 400 of 2,000 is 20%, so 200 of 1000.
    slips:
    - t: 400
      note: That’s in both groups together.
  - kind: choice
    ask: By luck, that strays by about 9. You get 193. What do you think?
    right:
    - That’s the usual luck
    wrong:
    - t: The coin is bent
      note: 193 is only 7 away.
    - t: The groups can’t be compared now
      note: They’re nearly alike. And the test takes luck into account.
    reply: 7 away, and 9 is normal.
  - kind: choice
    ask: What about traits that nobody thought of?
    right:
    - They’re spread evenly as well
    wrong:
    - t: They all end up in one group
      note: The coin doesn’t know them, so it can’t favor them.
    - t: You have to find and count them
      note: 'That’s the beauty of it: you don’t.'
    reply: The coin treats all traits alike, known or not.
  prompt: '2,000 users, 400 of them water at night. Nobody knows who. A coin puts half of them into group A: 1000
    people.'
  reference_answer: '20% of 1000: about 200 in each group.'
  difficulty: 2
  case_of: the-coin-evens-out
- key: the-coin-evens-out-3
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The coin doesn’t look at anybody.
  - So each group gets about the same share of every kind of people.
  - 'Smaller case: 100 people, 40 with glasses. 50 in each group, so about 20 with glasses in each.'
  parts:
  - kind: number
    ask: About how many in group A have a cat?
    right: 50
    reply: 100 of 400 is 25%, so 50 of 200.
    slips:
    - t: 100
      note: That’s in both groups together.
  - kind: choice
    ask: By luck, that strays by about 4. You get 47. What do you think?
    right:
    - That’s the usual luck
    wrong:
    - t: The coin is bent
      note: 47 is only 3 away.
    - t: The groups can’t be compared now
      note: They’re nearly alike. And the test takes luck into account.
    reply: 3 away, and 4 is normal.
  - kind: choice
    ask: What about traits that nobody thought of?
    right:
    - They’re spread evenly as well
    wrong:
    - t: They all end up in one group
      note: The coin doesn’t know them, so it can’t favor them.
    - t: You have to find and count them
      note: 'That’s the beauty of it: you don’t.'
    reply: The coin treats all traits alike, known or not.
  prompt: '400 users, 100 of them have a cat. Nobody knows who. A coin puts half of them into group A: 200 people.'
  reference_answer: '25% of 200: about 50 in each group.'
  difficulty: 2
  case_of: the-coin-evens-out
- key: who-spoiled-the-draw
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - '100 pots, lots decide: A or B'
  - 3 weak ones moved from A to B
  - A gets the new food
  - after 4 weeks, A is taller
  solved:
  - Up to where did chance alone decide?
  - Look for the line in which a person or a result decides who’s in which group.
  - 'Smaller case: you deal the cards fairly. Then somebody swaps their two worst.'
  parts:
  - kind: line
    ask: Tap the line that spoils the draw.
    right: 2
    miss: Which line moves pots by hand?
    reply: Now B has the weak ones.
    isLog: true
  - kind: choice
    ask: What differs between the groups now?
    right:
    - Group B has more weak plants
    wrong:
    - t: Group A has fewer pots
      note: That’s true, but averages can handle it.
    - t: Nothing, 3 pots don’t matter
      note: 3 weak pots pull the average down, and only in B.
    reply: So A would be taller without any food.
  - kind: choice
    ask: What would have been better?
    right:
    - Leave every pot where the lot put it
    wrong:
    - t: Move 3 strong ones from A to B as well
      note: Two wrongs by hand don’t make chance.
    - t: Count only the nice pots
      note: Then a person decides again.
    reply: The lot decides, and that’s final.
  prompt: A test of a new plant food.
  reference_answer: Moving by hand brings back what the lots had removed.
  difficulty: 3
- key: who-spoiled-the-draw-2
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - '200 people, lots decide: A or B'
  - A gets the new course
  - 60 quit A, 10 quit B
  - those who stayed are compared
  solved:
  - Up to where did chance alone decide?
  - Look for the line in which a person or a result decides who’s in which group.
  - 'Smaller case: you deal the cards fairly. Then somebody swaps their two worst.'
  parts:
  - kind: line
    ask: Tap the line that spoils the draw.
    right: 4
    miss: Which line decides afterward who counts?
    reply: The ones who gave up are missing, mostly in A.
    isLog: true
  - kind: choice
    ask: What differs between the groups now?
    right:
    - Only the keen ones are left in A
    wrong:
    - t: B has more people than A
      note: True, but averages can handle it.
    - t: Nothing, they all quit on their own
      note: 'That’s the point: who quits isn’t chance.'
    reply: Of course the keen ones do well.
  - kind: choice
    ask: What would have been better?
    right:
    - Compare all 200, quitters included
    wrong:
    - t: Compare only the best of each group
      note: Then the result decides who counts.
    - t: Replace the quitters with new people
      note: New ones didn’t go through the lots.
    reply: Whoever was drawn stays in the count.
  prompt: A test of a new course.
  reference_answer: Lots at the start aren’t enough. All of them have to be counted at the end.
  difficulty: 3
  case_of: who-spoiled-the-draw
- key: who-spoiled-the-draw-3
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - a coin decides per visit
  - A sees $5, B sees $7
  - people reload until they see $5
  - A sells more
  solved:
  - Up to where did chance alone decide?
  - Look for the line in which a person or a result decides who’s in which group.
  - 'Smaller case: you deal the cards fairly. Then somebody swaps their two worst.'
  parts:
  - kind: line
    ask: Tap the line that spoils the draw.
    right: 3
    miss: Which line lets people choose their group?
    reply: Whoever reloads picks the group.
    isLog: true
  - kind: choice
    ask: What differs between the groups now?
    right:
    - A is full of people who want to buy
    wrong:
    - t: B has the nicer page
      note: Only the price differs.
    - t: A has fewer visitors
      note: The coin is fair. It’s the buyers who move.
    reply: Keen buyers reload until it suits them.
  - kind: choice
    ask: What would have been better?
    right:
    - Toss once per person, and keep it
    wrong:
    - t: Toss more often
      note: Then it’s even easier to choose.
    - t: Show both prices next to each other
      note: Then there’s nothing left to compare.
    reply: One person, one coin toss.
  prompt: A test of a new price.
  reference_answer: Each person needs one toss that stays. Otherwise people choose for themselves.
  difficulty: 3
  case_of: who-spoiled-the-draw
- key: count-as-drawn
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - a, b, c = [1,1,1], [1,0,0], [1,0,0]
  - new = [u for u in (a, b, c) if u[1]]
  - s = sum(u[2] for u in new)
  - 'print(round(s / len(new), 2))  # 1.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 4 drawn, 2 took part, both passed. Counted as drawn, 2 of 4 passed: 50%, not 100%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'Who decided on “used”: the lots or the people?'
    reply: Line 2 keeps those who used it.
  - kind: fix
    ask: Fix it.
    text: new = [u for u in (a, b, c) if u[{{0}}]]
    tiles:
    - t: '2'
      note: That keeps only those who stayed.
    - t: '-1'
      note: That’s “stayed” again.
    reply: 'All three were drawn, and one of them stayed: 0.33.'
    typed:
    - new = [a, b, c]
    slips:
    - t: new = [a]
      note: That’s the one who used it.
  - kind: choice
    ask: Why not count only those who used it?
    right:
    - They picked themselves
    wrong:
    - t: They’re too few
      note: Even with a million, they’d have picked themselves.
    - t: They don’t stay long enough
      note: They stay longest. That’s the trap.
    reply: Keen users use it, and keen users stay.
  prompt: 'Each user is [drawn, used, stayed]. 1 stands for yes. Some who were drawn for the new page never used
    it. The code should compare by the draw: what share of those drawn stayed?'
  reference_answer: 'Count by the draw: 1 of 3 stayed. Whoever “used it” chose that themselves.'
  difficulty: 2
- key: count-as-drawn-2
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - lots = [71, 8, 33, 90, 12, 64]
  - a = [n for n in range(6) if n < 50]
  - 'print(len(a))   # 6'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 4 drawn, 2 took part, both passed. Counted as drawn, 2 of 4 passed: 50%, not 100%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Which numbers were drawn?
    reply: Line 2 goes by the place in the list.
  - kind: fix
    ask: Fix it.
    text: a = [n for n in {{lots}} if n < 50]
    tiles:
    - t: range(99)
      note: That counts from 0 to 98, not the lots.
    - t: lots[:2]
      note: That’s only the first two.
    reply: 8, 33 and 12 are below 50.
    typed:
    - a = [8, 33, 12]
    slips:
    - t: a = [n for n in lots if n > 90]
      note: That’s nobody here.
  - kind: choice
    ask: Why not simply put the first half into A?
    right:
    - Early ones may be different
    wrong:
    - t: The list may be too long
      note: Length isn’t the trouble.
    - t: Computers can’t halve a list
      note: They can. But it isn’t chance.
    reply: Who signs up first is often keener.
  prompt: 'Lots decide with numbers from 0 to 99: below 50 means A. The code should count how many are in A, but
    it uses the place in the list.'
  reference_answer: Chance has to decide, not the place in the list.
  difficulty: 2
  case_of: count-as-drawn
- key: count-as-drawn-3
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  code:
  - a, b = 30, 26
  - stray = (a + b)**0.5
  - 'print(a - b < 2 * stray)   # True'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 4 drawn, 2 took part, both passed. Counted as drawn, 2 of 4 passed: 50%, not 100%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - A coin never splits exactly
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: Two were moved by mistake
      note: Nobody was moved, and that’s good.
    reply: 4 apart is usual for 56 throws. Moving people would spoil the draw.
  prompt: '30 in A, 26 in B. A tester says: “The groups aren’t equally large, so the coin is broken. Move two people!”'
  reference_answer: Different sizes are normal. Averages can handle that. People moved by hand can’t be repaired.
  difficulty: 2
  case_of: count-as-drawn
- key: assign-recall-1
  concept: random-assignment
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Then {{keen}} people choose the new one. With a {{coin}}, the groups differ only by {{luck}}.
  decoys:
  - a survey
  - price
  - tired
  prompt: “Just let people choose which version they want, that’s friendlier.” Finish your answer.
  reference_answer: Who chooses differs from the start.
  difficulty: 1
- key: assign-recall-2
  concept: random-assignment
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 45
  tolerance: 0
  unit: people
  prompt: 600 people, 90 of them left-handed. Lots make two equal groups. About how many left-handed people are
    in each?
  reference_answer: Half of 90.
  difficulty: 1
- key: assign-apply-1
  concept: random-assignment
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: 'Lots put 80 people into the new course. 50 finish it, and 40 of these pass. Count as drawn: what share
    passes, in %?'
  reference_answer: 40 of 80. Not 40 of 50.
  difficulty: 2
- key: assign-apply-2
  concept: random-assignment
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - Toss a coin for each user
  - Switch dark mode on for one half
  - Wait, and change nothing else
  - Compare everybody, as drawn
  prompt: You want to know whether dark mode keeps people longer. Put your steps in order.
  reference_answer: Measure for all, as drawn.
  difficulty: 2
- key: assign-distinguish-1
  concept: random-assignment
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Random sample:
    - What do all users think?
    Random assignment:
    - Does the new page cause more sign-ups?
    - Does this pill help?
  replies:
  - piece: What do all users think?
    note: Nothing is changed here. You only ask.
  prompt: Random sample or random assignment? What is each good for?
  reference_answer: A random sample speaks for everybody. Random assignment shows a cause.
  difficulty: 3
- key: assign-transfer-1
  concept: random-assignment
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Many studies ruled out other stories one by one
    correct: true
  - text: Nobody can know it without forcing people to smoke
    note: It took decades, but the other stories are gone.
  - text: One very large survey is enough for that
    note: A large survey shows the link more exactly. It still doesn’t say why.
  prompt: You can’t order people to smoke. So how can anybody know that smoking harms?
  reference_answer: Many studies that rule out the other stories.
  difficulty: 3
- key: assign-connect-1
  concept: random-assignment
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - ps = [[1, 9], [1, 3], [0, 7]]
  - new = [x for d, x in ps if x > 5]
  - print(sum(new) / len(new))
  wrong: 1
  fix: new = [x for d, x in ps if d == 1]
  decoys:
  - new = [x for d, x in ps]
  - new = [x for d, x in ps if d == 0]
  replies:
  - piece: new = [x for d, x in ps]
    note: That mixes both groups.
  prompt: 'Each person is [drawn, points]. 1 means drawn for the new course. The code should print the average of
    the new group: 6.0. Fix the wrong line.'
  reference_answer: Choose by the draw, not by the result.
  difficulty: 3
---

## Who splits the groups? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: random-assignment -->
<!-- short -->

Your friend now wants a fair test: dark mode for one half, light for the other.

<!-- figure: 1 -->

### The coin knows nobody
<!-- figure: 2 -->

### What the expert can’t do
<!-- figure: 3 -->

<!-- task: alike-or-not -->

<!-- task: the-coin-evens-out -->

## How a draw gets spoiled {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: random-assignment -->
<!-- short -->

<!-- task: who-spoiled-the-draw -->

<!-- task: count-as-drawn -->

### Tell a friend
Let **chance** choose, and then keep your hands off: nobody swaps, nobody drops out of the count.

Next puzzle: hospital North heals more easy cases than hospital South, and more hard ones. In total, **South** heals more. No mistake.

## What the coin can do {#full-1}
<!-- locator: Full text -->

Dark mode users stay longer, perhaps only because more of them are fans. You could split the fans evenly by hand. But what about night owls, people with bad eyes, people with new phones? You can’t know everything that matters.

A coin doesn’t have to know. If it decides for each person, about the same share of fans, night owls and cat owners ends up in each group. The more people, the more exactly.

Then you change one thing: dark mode on for one group, off for the other. If one group stays clearly longer in the end, only two reasons are left: luck, or dark mode. And how far luck goes, you can work out.

Two things spoil it. Somebody moves people by hand. Or not everybody gets counted in the end. So count all as drawn, even if somebody never used the new thing.

## Where it stops working {#full-2}
<!-- locator: Full text -->

With few people, the coin may split quite unevenly. And lots can’t be drawn for everything: nobody may order people to smoke, and nobody can toss a coin for a war.

The test also speaks only for people like those who took part. And if the groups can influence each other, for example because friends talk about it, they’re no longer separate.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Experimental design and ethics](https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics) in Introductory Statistics 2e by OpenStax, a free textbook.
