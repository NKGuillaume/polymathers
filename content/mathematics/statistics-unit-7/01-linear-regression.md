---
slug: linear-regression
title: Linear regression
objectives:
- 'Read a line: its start, its steps and its misses'
- Say where a line stops knowing
concepts:
- linear-regression
exercises:
- key: read-the-line
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First number: where the line starts. Second number: how much each step adds.'
  - Put your number in for the step, multiply first, then add.
  - 'Smaller case: 2 + 3 × 4 is 2 + 12 = 14. With one step more it’s 17.'
  parts:
  - kind: number
    ask: What does the line say for 10 posters?
    right: 50
    reply: 20 + 3 × 10 = 50.
    slips:
    - t: 30
      note: Each step counts 3.
  - kind: number
    ask: It was 56. How far off was the line, in sign-ups?
    right: 6
    reply: 56 − 50 = 6.
    slips:
    - t: 56
      note: That’s what happened. Compare it with the line.
  - kind: choice
    ask: What does the second number of the line tell you?
    right:
    - About 3 more sign-ups per poster
    wrong:
    - t: 3 sign-ups without any poster
      note: Without posters, the line says 20.
    - t: 3 posters are needed for one sign-up
      note: 'The other way around: one poster goes with 3 sign-ups.'
    reply: One poster more, and the line goes up by 3.
  prompt: 'Sprout hangs up posters in different neighborhoods. Line: sign-ups = 20 + 3 × posters. In Oakwood, there
    are 10 posters, and 56 people sign up.'
  reference_answer: The line says 20 + 3 × 10 = 50. It was 56.
  difficulty: 2
- key: read-the-line-2
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First number: where the line starts. Second number: how much each step adds.'
  - Put your number in for the step, multiply first, then add.
  - 'Smaller case: 2 + 3 × 4 is 2 + 12 = 14. With one step more it’s 17.'
  parts:
  - kind: number
    ask: What does the line say for 20 degrees?
    right: 95
    reply: 15 + 4 × 20 = 95.
    slips:
    - t: 80
      note: Don’t forget the 15 at the start.
    - t: 35
      note: Each step counts 4.
  - kind: number
    ask: It was 88. How far off was the line, in bikes?
    right: 7
    reply: 95 − 88 = 7.
    slips:
    - t: 88
      note: That’s what happened. Compare it with the line.
  - kind: choice
    ask: What does the second number of the line tell you?
    right:
    - About 4 more bikes per degree
    wrong:
    - t: 4 bikes are out at 0 degrees
      note: At 0, the line says 15.
    - t: For 4 more degrees, one bike goes out
      note: The other way around.
    reply: One degree more, and the line goes up by 4.
  prompt: 'A bike rental: bikes out = 15 + 4 × degrees above freezing. At 20 degrees, 88 bikes are out.'
  reference_answer: The line says 15 + 4 × 20 = 95. It was 88.
  difficulty: 2
  case_of: read-the-line
- key: read-the-line-3
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First number: where the line starts. Second number: how much each step adds.'
  - Put your number in for the step, multiply first, then add.
  - 'Smaller case: 2 + 3 × 4 is 2 + 12 = 14. With one step more it’s 17.'
  parts:
  - kind: number
    ask: What does the line say for 60 guests?
    right: 150
    reply: 30 + 2 × 60 = 150.
    slips:
    - t: 120
      note: Don’t forget the 30 at the start.
    - t: 90
      note: Each step counts 2.
  - kind: number
    ask: It was 141. How far off was the line, in cups?
    right: 9
    reply: 150 − 141 = 9.
    slips:
    - t: 141
      note: That’s what happened. Compare it with the line.
  - kind: choice
    ask: What does the second number of the line tell you?
    right:
    - About 2 more cups per guest
    wrong:
    - t: 2 cups are sold on an empty day
      note: On an empty day, the line says 30.
    - t: Every guest drinks exactly 2 cups
      note: On average. Some drink none, some drink five.
    reply: One guest more, and the line goes up by 2.
  prompt: 'A café: cups = 30 + 2 × guests at the lake. With 60 guests, 141 cups are sold.'
  reference_answer: The line says 30 + 2 × 60 = 150. It was 141.
  difficulty: 2
  case_of: read-the-line
- key: smaller-squares
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - 'For each point: what does the line say, and how far off is it?'
  - Square each miss, then add them up. The smaller total wins.
  - 'Smaller case: misses of 1, 1 and 1 make 3. One miss of 3 makes 9. Squares punish large misses.'
  parts:
  - kind: number
    ask: 'Line A: what do the squares of its misses add up to?'
    right: 4
    reply: 1² + 1² + 1² + 1² = 4.
    slips: []
  - kind: number
    ask: And line B?
    right: 14
    reply: 1² + 2² + 0² + 3² = 14.
    slips:
    - t: 6
      note: Those are the plain misses. Square each one first.
  - kind: choice
    ask: Which line do you take, and why?
    right:
    - A, its squares are smaller
    wrong:
    - t: B, it hits one point exactly
      note: One hit doesn’t make up for the others.
    - t: A, it goes through all points
      note: It hits none of them. It’s just never far off.
    reply: A misses every point by 1. B misses one by 3.
  prompt: 'Posters, and sign-ups after one day. You measured: 3 at 1, 2 at 2, 4 at 4, 7 at 5. Two lines are up for
    choice. Line A: 1 + 1 × posters. Line B: 4, always.'
  reference_answer: 'A: 1² + 1² + 1² + 1² = 4. B: 1² + 2² + 0² + 3² = 14.'
  difficulty: 3
- key: smaller-squares-2
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - 'For each point: what does the line say, and how far off is it?'
  - Square each miss, then add them up. The smaller total wins.
  - 'Smaller case: misses of 1, 1 and 1 make 3. One miss of 3 makes 9. Squares punish large misses.'
  parts:
  - kind: number
    ask: 'Line A: what do the squares of its misses add up to?'
    right: 8
    reply: 0² + 2² + 0² + 2² = 8.
    slips:
    - t: 4
      note: Those are the plain misses. Square each one first.
  - kind: number
    ask: And line B?
    right: 4
    reply: 1² + 1² + 1² + 1² = 4.
    slips: []
  - kind: choice
    ask: Which line do you take, and why?
    right:
    - B, its squares are smaller
    wrong:
    - t: A, it hits two points exactly
      note: And misses one by 2 and one by 2. Squares count all of them.
    - t: B, it never misses
      note: It misses all four, each by 1.
    reply: Four misses of 1 are better than two of 2, if you square.
  prompt: 'Hours of practice, and songs somebody can play. You measured: 2 at 1, 6 at 2, 6 at 3, 10 at 4. Two lines
    are up for choice. Line A: 2 × hours. Line B: 1 + 2 × hours.'
  reference_answer: 'A: 0² + 2² + 0² + 2² = 8. B: 1² + 1² + 1² + 1² = 4.'
  difficulty: 3
  case_of: smaller-squares
- key: smaller-squares-3
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - 'For each point: what does the line say, and how far off is it?'
  - Square each miss, then add them up. The smaller total wins.
  - 'Smaller case: misses of 1, 1 and 1 make 3. One miss of 3 makes 9. Squares punish large misses.'
  parts:
  - kind: number
    ask: 'Line A: what do the squares of its misses add up to?'
    right: 4
    reply: 1² + 1² + 1² + 1² = 4.
    slips: []
  - kind: number
    ask: And line B?
    right: 8
    reply: 2² + 0² + 2² + 0² = 8.
    slips:
    - t: 4
      note: Those are the plain misses. Square each one first.
  - kind: choice
    ask: Which line do you take, and why?
    right:
    - A, its squares are smaller
    wrong:
    - t: B, it hits two points exactly
      note: And misses two by 2. That makes 8.
    - t: Neither, both are off
      note: Every line is off. Take the one that’s off less.
    reply: 4 against 8.
  prompt: 'Degrees, and ice creams sold in an hour. You measured: 11 at 10, 19 at 20, 31 at 30, 39 at 40. Two lines
    are up for choice. Line A: as many as degrees. Line B: one fewer than degrees.'
  reference_answer: 'A: 1² + 1² + 1² + 1² = 4. B: 2² + 0² + 2² + 0² = 8.'
  difficulty: 3
  case_of: smaller-squares
- key: how-far-does-it-reach
  concept: linear-regression
  kind: check
  dimension: application
  format: sort
  groups:
    The line may answer:
    - 8 posters
    - 5 posters
    The line has no idea:
    - 200 posters
  replies:
  - piece: 200 posters
    note: At some point, everybody has seen them.
  prompt: The line for posters was made from neighborhoods with 2 to 12 posters. Which questions may it answer?
  reference_answer: A line knows only the stretch it has **seen**. Beyond that, it just goes on straight, and the
    world doesn’t have to.
  difficulty: 2
- key: how-far-does-it-reach-2
  concept: linear-regression
  kind: check
  dimension: application
  format: sort
  groups:
    The line may answer:
    - A child of 9
    The line has no idea:
    - An adult of 30
    - A newborn baby
  replies:
  - piece: An adult of 30
    note: The line would make them over 8 feet tall.
  prompt: A line for children’s height was made from ages 4 to 12. Which questions may it answer?
  reference_answer: A line knows only the stretch it has **seen**. Beyond that, it just goes on straight, and the
    world doesn’t have to.
  difficulty: 2
  case_of: how-far-does-it-reach
- key: how-far-does-it-reach-3
  concept: linear-regression
  kind: check
  dimension: application
  format: sort
  groups:
    The line may answer:
    - A day with 12 degrees
    - A day with 23 degrees
    The line has no idea:
    - A heat wave with 42 degrees
  replies:
  - piece: A heat wave with 42 degrees
    note: Who rides a bike in that? The line doesn’t know.
  prompt: A line for bikes was made from days with 5 to 25 degrees. Which questions may it answer?
  reference_answer: A line knows only the stretch it has **seen**. Beyond that, it just goes on straight, and the
    world doesn’t have to.
  difficulty: 2
  case_of: how-far-does-it-reach
- key: what-the-slope-says
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - The line saw two things going together. It didn’t see why.
  - Who decides the first number? If it isn’t chance, something else may be behind both.
  - 'Smaller case: taller children read better. Stretching a child doesn’t help. They’re older.'
  parts:
  - kind: choice
    ask: What may you say?
    right:
    - More posters went with more sign-ups
    wrong:
    - t: 10 more posters bring 30 more sign-ups
      note: Perhaps the fans brought them, not the posters.
    - t: Posters bring nothing at all
      note: You don’t know that either.
    reply: The line saw both going up together.
  - kind: choice
    ask: How would you find out whether it’s the cause?
    right:
    - Lots decide where posters hang
    wrong:
    - t: Add 50 more neighborhoods to the line
      note: With the same habit, you get the same mix-up.
    - t: Draw the line more carefully
      note: It’s drawn well. It just doesn’t know why.
    reply: Lots don’t look at where the fans live.
  prompt: Sign-ups = 20 + 3 × posters. Sprout had hung up most posters **where it already had many fans**. “So 10
    more posters bring 30 sign-ups, anywhere!”
  reference_answer: The line predicts. Whether posters cause it, only a test with lots can say.
  difficulty: 3
- key: what-the-slope-says-2
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - The line saw two things going together. It didn’t see why.
  - Who decides the first number? If it isn’t chance, something else may be behind both.
  - 'Smaller case: taller children read better. Stretching a child doesn’t help. They’re older.'
  parts:
  - kind: choice
    ask: What may you say?
    right:
    - More tutoring went with lower grades
    wrong:
    - t: Each hour of tutoring costs 2 points
      note: Perhaps weak pupils simply get more hours.
    - t: Tutoring raises grades
      note: The line doesn’t show that either.
    reply: Who gets many hours? Those who struggle.
  - kind: choice
    ask: How would you find out whether it’s the cause?
    right:
    - Lots decide who gets tutoring first
    wrong:
    - t: Ask the best pupils what they think about it
      note: They hardly had any.
    - t: Leave out pupils with many hours
      note: Then you leave out those it’s about.
    reply: Then weak and strong pupils are in both groups.
  prompt: 'A school’s line: grade = 90 − 2 × hours of tutoring. “So tutoring makes grades worse!”'
  reference_answer: Weak pupils get more tutoring. The line goes down without tutoring doing harm.
  difficulty: 3
  case_of: what-the-slope-says
- key: what-the-slope-says-3
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - The line saw two things going together. It didn’t see why.
  - Who decides the first number? If it isn’t chance, something else may be behind both.
  - 'Smaller case: taller children read better. Stretching a child doesn’t help. They’re older.'
  parts:
  - kind: choice
    ask: What may you say?
    right:
    - Tea drinkers slept well more often
    wrong:
    - t: Two cups more give one more good night
      note: Perhaps calm people drink tea and sleep well.
    - t: Tea has nothing to do with sleep
      note: You don’t know that either.
    reply: That’s what was seen.
  - kind: choice
    ask: How would you find out whether it’s the cause?
    right:
    - Lots decide who drinks tea
    wrong:
    - t: Ask only people who love tea
      note: Then there’s nobody to compare with.
    - t: Ask how well they like the tea
      note: Liking isn’t sleeping.
    reply: Then calm people are in both groups.
  prompt: Nights of good sleep = 2 + 0.5 × cups of tea a week. “Drink more tea and you’ll sleep better!”
  reference_answer: A line shows what goes together. For causes, you need lots.
  difficulty: 3
  case_of: what-the-slope-says
- key: regression-recall-1
  concept: linear-regression
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: For each point, take the {{miss}}, square it, and add all of them up. The best line has the {{smallest}}
    total. Big misses count {{extra}}.
  decoys:
  - hit
  - largest
  - less
  prompt: How does a line get its place? Fill in what’s missing.
  reference_answer: Misses, squared, added up, as small as possible.
  difficulty: 1
- key: regression-recall-2
  concept: linear-regression
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 1000
  tolerance: 0
  unit: $
  prompt: 'Line: rent = 400 + 15 × square meters. What does it say for 40 square meters, in $?'
  reference_answer: 400 + 600.
  difficulty: 1
- key: regression-apply-1
  concept: linear-regression
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 7
  tolerance: 0
  unit: minutes
  prompt: Delivery time = 10 + 5 × miles. A pizza for 4 miles took 37 minutes. How many minutes longer than the
    line says?
  reference_answer: 10 + 20 = 30.
  difficulty: 2
- key: regression-apply-2
  concept: linear-regression
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 14
  tolerance: 0
  unit: ''
  prompt: A line misses four points by 1, 2, 0 and 3. What do the squares add up to?
  reference_answer: 1 + 4 + 0 + 9.
  difficulty: 2
- key: regression-distinguish-1
  concept: linear-regression
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Follows:
    - '12 months: about $3,080'
    Doesn’t follow:
    - '120 months: about $12,800'
    - Warranty alone makes the price
  replies:
  - piece: '120 months: about $12,800'
    note: It has only seen up to 24.
  prompt: Price = 2,000 + 90 × months of warranty left, from cars with 3 to 24 months. What follows, and what doesn’t?
  reference_answer: It predicts inside what it has seen. It doesn’t explain.
  difficulty: 3
- key: regression-transfer-1
  concept: linear-regression
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It’s used far outside what it saw
    correct: true
  - text: The records were measured wrongly
    note: They’re right. The line goes too far.
  - text: It should have been drawn through the last point
    note: Then it would hit zero as well.
  prompt: 'World records in the 100 meters fall by a little each decade. A line through them says: one day, 0 seconds.
    What’s wrong?'
  reference_answer: A line doesn’t know where the world ends.
  difficulty: 3
- key: regression-connect-1
  concept: linear-regression
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - posters, signups = 10, 56
  - line = (20 + 3) * posters
  - miss = signups - line
  - print(miss)
  wrong: 1
  fix: line = 20 + 3 * posters
  decoys:
  - line = 20 * 3 + posters
  - line = 3 * posters
  replies:
  - piece: line = 3 * posters
    note: Where did the 20 go?
  prompt: 'The line is 20 + 3 × posters. The code should print by how much it missed at 10 posters, where 56 signed
    up: 6. Fix the wrong line.'
  reference_answer: What happened minus what the line says.
  difficulty: 3
---

## Drag the line {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: linear-regression -->
<!-- short -->

Posters and sign-ups, from four neighborhoods. Where does the line belong?

<!-- figure: 1 -->

### No hit at all
<!-- figure: 2 -->

<!-- task: read-the-line -->

<!-- task: smaller-squares -->

## Where it stops knowing {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: linear-regression -->
<!-- short -->

<!-- figure: 3 -->

<!-- task: how-far-does-it-reach -->

<!-- task: what-the-slope-says -->

### Tell a friend
A line says: start here, and add this much per step. It knows nothing **outside** of what it has seen, and it never knows **why**.

Next puzzle: a line misses a little everywhere. A curve with enough bends hits **every** point. Which one do you take?

## What’s a line good for? {#full-1}
<!-- locator: Full text -->

Sprout hangs up posters and counts sign-ups. Four points, and each is a bit off any line you could draw. So which line?

Take the misses: how far is each point above or below the line? Square them, and add them up. The line with the smallest total wins. Squaring does two things. Misses above and below can’t cancel out, and one large miss counts more than several small ones.

The result has two numbers. In 20 + 3 × posters, 20 is the start, what the line says without posters. 3 is the slope, what each poster adds. With 10 posters, it says 50. If 56 people come, the line was off by 6.

## Where it stops working {#full-2}
<!-- locator: Full text -->

**Outside.** A line made from 1 to 5 posters has no idea what 200 do. It just goes straight on.

**Causes.** If posters were put up where the fans live, the slope mixes posters and fans. The prediction can still be good. But “hang up more, and more will come” doesn’t follow.

**Bends.** If the truth is curved, a line is off in a pattern: too low, too high, too low. Always look at the misses. And because of the squares, a single wild point can pull the whole line over.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The regression equation](https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Prediction](https://openstax.org/books/introductory-statistics-2e/pages/12-5-prediction) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Regression analysis](https://seeing-theory.brown.edu/regression-analysis/) pictures to play with, from Seeing Theory.
