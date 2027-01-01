---
slug: resampling
title: 'Resampling: what if the sample were different?'
objectives:
- See how far off one sample could be
- Say what no redrawing can fix
concepts:
- resampling
exercises:
- key: draw-the-cards
  concept: resampling
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Treat the drawn cards as a new sample.
  - Values may come up twice or never. Add what was drawn, and divide by how many cards you drew.
  - 'Smaller case: 2, 4, 9 average 5. Drawn 2, 2, 9: the average is 13 ÷ 3, about 4.3.'
  parts:
  - kind: number
    ask: The average of your sample, in days?
    right: 6
    reply: 2 + 4 + 6 + 12 = 24, and 24 ÷ 4 = 6.
    slips:
    - t: 24
      note: That’s the sum. Share it over 4.
    - t: 5.5
      note: That’s the redrawn one.
  - kind: number
    ask: And the average of the redrawn cards?
    right: 5.5
    reply: 4 + 4 + 12 + 2 = 22, and 22 ÷ 4 = 5.5.
    slips:
    - t: 6
      note: Cards came up more than once. Add up what was drawn.
    - t: 22
      note: That’s the sum. Share it over 4.
  - kind: choice
    ask: Why put each card back?
    right:
    - So that the average can change
    wrong:
    - t: So that no card gets lost
      note: It’s not about tidiness. Draw all cards without putting any back. What average do you get?
    - t: So that 4 counts more than the others
      note: Any card can come up twice. Next time it’s another one.
    reply: Without putting back you’d draw all cards, and get the same average every time.
  prompt: 'Your sample, days until the first watering: 2, 4, 6, 12 days. Each value is on a card. You draw 4 times
    and put the card back each time: 4, 4, 12, 2.'
  reference_answer: First average 6, redrawn 5.5. 4 came up 2 times, 6 never did.
  difficulty: 2
- key: draw-the-cards-2
  concept: resampling
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Treat the drawn cards as a new sample.
  - Values may come up twice or never. Add what was drawn, and divide by how many cards you drew.
  - 'Smaller case: 2, 4, 9 average 5. Drawn 2, 2, 9: the average is 13 ÷ 3, about 4.3.'
  parts:
  - kind: number
    ask: The average of your sample, in minutes?
    right: 6
    reply: 1 + 3 + 5 + 7 + 14 = 30, and 30 ÷ 5 = 6.
    slips:
    - t: 30
      note: That’s the sum. Share it over 5.
    - t: 7
      note: That’s the redrawn one.
  - kind: number
    ask: And the average of the redrawn cards?
    right: 7
    reply: 3 + 14 + 14 + 1 + 3 = 35, and 35 ÷ 5 = 7.
    slips:
    - t: 6
      note: Cards came up more than once. Add up what was drawn.
    - t: 35
      note: That’s the sum. Share it over 5.
  - kind: choice
    ask: Why put each card back?
    right:
    - So that the average can change
    wrong:
    - t: So that no card gets lost
      note: It’s not about tidiness. Draw all cards without putting any back. What average do you get?
    - t: So that 3 counts more than the others
      note: Any card can come up twice. Next time it’s another one.
    reply: Without putting back you’d draw all cards, and get the same average every time.
  prompt: 'Your sample, minutes in the app: 1, 3, 5, 7, 14 minutes. Each value is on a card. You draw 5 times and
    put the card back each time: 3, 14, 14, 1, 3.'
  reference_answer: First average 6, redrawn 7. 3 came up 2 times, 5 and 7 never did.
  difficulty: 2
  case_of: draw-the-cards
- key: draw-the-cards-3
  concept: resampling
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Treat the drawn cards as a new sample.
  - Values may come up twice or never. Add what was drawn, and divide by how many cards you drew.
  - 'Smaller case: 2, 4, 9 average 5. Drawn 2, 2, 9: the average is 13 ÷ 3, about 4.3.'
  parts:
  - kind: number
    ask: The average of your sample, in plants?
    right: 6
    reply: 2 + 5 + 11 = 18, and 18 ÷ 3 = 6.
    slips:
    - t: 18
      note: That’s the sum. Share it over 3.
    - t: 7
      note: That’s the redrawn one.
  - kind: number
    ask: And the average of the redrawn cards?
    right: 7
    reply: 5 + 5 + 11 = 21, and 21 ÷ 3 = 7.
    slips:
    - t: 6
      note: Cards came up more than once. Add up what was drawn.
    - t: 21
      note: That’s the sum. Share it over 3.
  - kind: choice
    ask: Why put each card back?
    right:
    - So that the average can change
    wrong:
    - t: So that no card gets lost
      note: It’s not about tidiness. Draw all cards without putting any back. What average do you get?
    - t: So that 5 counts more than the others
      note: Any card can come up twice. Next time it’s another one.
    reply: Without putting back you’d draw all cards, and get the same average every time.
  prompt: 'Your sample, plants per user: 2, 5, 11 plants. Each value is on a card. You draw 3 times and put the
    card back each time: 5, 5, 11.'
  reference_answer: First average 6, redrawn 7. 5 came up 2 times, 2 never did.
  difficulty: 2
  case_of: draw-the-cards
- key: cut-the-ends
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 95% stay, 5% go. Where do they go?
  - Half of the 5% at the bottom, half at the top. Then look whether your goal lies in between.
  - 'Smaller case: 200 averages. 5% is 10, so 5 go at the bottom and 5 at the top.'
  parts:
  - kind: number
    ask: You want the middle 95%. How many averages do you cut off at each end?
    right: 25
    reply: '5% of 1,000 is 50, half at each end: 25.'
    slips:
    - t: 50
      note: That’s both ends together.
    - t: 5
      note: 5%, not 5 averages.
  - kind: choice
    ask: What’s left runs from 11 to 19. You promise 20 minutes on average. Does your sample support that?
    right:
    - Yes, all of the middle is below 20
    wrong:
    - t: No, 19 is far too close to 20
      note: Close, but still inside. Only 25 of 1,000 redraws came out above 19.
    - t: It can’t tell you, since it’s one sample
      note: That’s what the redraws are for.
    reply: Nearly every redraw keeps the promise.
  prompt: Average time to answer, in minutes. You redraw your sample 1,000 times and sort the 1,000 averages from
    small to large.
  reference_answer: Cut 25 off each end. The middle 95% runs from 11 to 19.
  difficulty: 3
- key: cut-the-ends-2
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 95% stay, 5% go. Where do they go?
  - Half of the 5% at the bottom, half at the top. Then look whether your goal lies in between.
  - 'Smaller case: 200 averages. 5% is 10, so 5 go at the bottom and 5 at the top.'
  parts:
  - kind: number
    ask: You want the middle 95%. How many averages do you cut off at each end?
    right: 50
    reply: '5% of 2,000 is 100, half at each end: 50.'
    slips:
    - t: 100
      note: That’s both ends together.
    - t: 5
      note: 5%, not 5 averages.
  - kind: choice
    ask: 'What’s left runs from 24 to 38. Your friend says: “It’s at least 30 days.” Does your sample support that?'
    right:
    - It can’t say, 30 lies inside
    wrong:
    - t: Yes, since 38 is clearly above 30
      note: And 24 is below it. Both are possible.
    - t: No, since 24 is below 30
      note: And 38 is above it. Both are possible.
    reply: Some redraws say more than 30, some say less.
  prompt: Average days that users stay. You redraw your sample 2,000 times and sort the 2,000 averages from small
    to large.
  reference_answer: Cut 50 off each end. The middle 95% runs from 24 to 38.
  difficulty: 3
  case_of: cut-the-ends
- key: cut-the-ends-3
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 95% stay, 5% go. Where do they go?
  - Half of the 5% at the bottom, half at the top. Then look whether your goal lies in between.
  - 'Smaller case: 200 averages. 5% is 10, so 5 go at the bottom and 5 at the top.'
  parts:
  - kind: number
    ask: You want the middle 95%. How many averages do you cut off at each end?
    right: 5
    reply: '5% of 200 is 10, half at each end: 5.'
    slips:
    - t: 10
      note: That’s both ends together.
  - kind: choice
    ask: What’s left runs from 3.1 to 3.6. The shop wants 4 stars or more. Does your sample support that?
    right:
    - No, even the top end is below 4
    wrong:
    - t: Yes, 3.6 is nearly 4
      note: Nearly isn’t 4, and 3.6 is the friendly end.
    - t: It can’t say, since it’s one sample
      note: 4 lies clearly outside.
    reply: Hardly any redraw gets near 4.
  prompt: Average rating of a plant pot, out of 5 stars. You redraw your sample 200 times and sort the 200 averages
    from small to large.
  reference_answer: Cut 5 off each end. The middle 95% runs from 3.1 to 3.6.
  difficulty: 3
  case_of: cut-the-ends
- key: what-it-cannot-see
  concept: resampling
  kind: check
  dimension: application
  format: sort
  groups:
    Redrawing shows it:
    - How far the average could be off by luck
    - That one long wait moves everything
    Redrawing is blind to it:
    - Users who left before you asked
    - A clock that runs 5 minutes late
  replies:
  - piece: Users who left before you asked
    note: Nobody in your sample can stand in for them.
  - piece: A clock that runs 5 minutes late
    note: Every redraw is 5 minutes off, too.
  prompt: What can you learn by redrawing your own sample?
  reference_answer: Redrawing shows how much luck there is in your sample. It only knows the people you have.
  difficulty: 2
- key: what-it-cannot-see-2
  concept: resampling
  kind: check
  dimension: application
  format: sort
  groups:
    Redrawing shows it:
    - How wobbly the median is
    - How much 20 answers can tell you
    Redrawing is blind to it:
    - People who never open emails
    - A question that everybody misread
  replies:
  - piece: A question that everybody misread
    note: You redraw the same wrong answers.
  prompt: What can you learn by redrawing your own sample?
  reference_answer: Redrawing shows how much luck there is in your sample. It only knows the people you have.
  difficulty: 2
  case_of: what-it-cannot-see
- key: what-it-cannot-see-3
  concept: resampling
  kind: check
  dimension: application
  format: sort
  groups:
    Redrawing shows it:
    - Whether two outliers carry the result
    Redrawing is blind to it:
    - Winter, if you measured in June
    - Plants nobody reported as dead
  replies:
  - piece: Winter, if you measured in June
    note: There’s no winter day in your sample.
  - piece: Whether two outliers carry the result
    note: Some redraws miss them both. Then you see it.
  prompt: What can you learn by redrawing your own sample?
  reference_answer: Redrawing shows how much luck there is in your sample. It only knows the people you have.
  difficulty: 2
  case_of: what-it-cannot-see
- key: redraw-or-ask
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'What’s new after more redraws: people, or only pictures of the same people?'
  - Redraws make the picture of your uncertainty smoother. New people make the uncertainty smaller.
  - 'Smaller case: 3 people, redrawn a million times, are still 3 people.'
  parts:
  - kind: choice
    ask: What does that change?
    right:
    - Hardly anything, it’s still 20 users
    wrong:
    - t: The range gets 1,000 times shorter
      note: Then you could learn anything from 20 people. Too good to be true.
    - t: The average gets closer to the truth
      note: It circles around the average of your 20 users.
    reply: More pictures of the same 20 people.
  - kind: number
    ask: Instead, you ask more users until the range is half as wide. How many do you need in all?
    right: 80
    reply: 4 × 20 = 80.
    slips:
    - t: 40
      note: Half the error takes 4 times as many, not twice.
    - t: 60
      note: That’s how many more you need. In all?
  - kind: choice
    ask: What would make the range shorter?
    right:
    - 60 more users
    wrong:
    - t: A faster computer
      note: It redraws the same users, only faster.
    - t: Leaving out the largest value
      note: That hides uncertainty. It doesn’t remove it.
    reply: Only new people bring something new.
  prompt: 'You asked 20 users and redrew 1,000 times. Your range is wide. Your friend says: “Do a million redraws!”'
  reference_answer: Redraws cost nothing and tell you nothing new after a few thousand. For half the range, ask
    80 users.
  difficulty: 3
- key: redraw-or-ask-2
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'What’s new after more redraws: people, or only pictures of the same people?'
  - Redraws make the picture of your uncertainty smoother. New people make the uncertainty smaller.
  - 'Smaller case: 3 people, redrawn a million times, are still 3 people.'
  parts:
  - kind: choice
    ask: What does that change?
    right:
    - You still know 50 customers
    wrong:
    - t: Your survey is now as good as one with 10,050
      note: The extra ones are copies of your 50.
    - t: The 50 answers are wrong now
      note: They’re as good as before.
    reply: Copies aren’t customers.
  - kind: number
    ask: The margin of a share from 100 people is 10 points. What is it with 400 real ones?
    right: 5
    reply: 100 ÷ 20 = 5.
    slips:
    - t: 2.5
      note: 4 times as many people halve the margin.
  - kind: choice
    ask: What would make the range shorter?
    right:
    - 350 more real customers
    wrong:
    - t: 10,000 more created ones
      note: Copies again.
    - t: Rounding the results
      note: Rounding doesn’t teach you anything.
    reply: Real ones bring their own answers.
  prompt: 'An AI says: “I created 10,000 extra customers from your 50, so now you have 10,050.”'
  reference_answer: Redraws show how sure 50 answers can make you. They don’t turn 50 into 10,050.
  difficulty: 3
  case_of: redraw-or-ask
- key: redraw-or-ask-3
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'What’s new after more redraws: people, or only pictures of the same people?'
  - Redraws make the picture of your uncertainty smoother. New people make the uncertainty smaller.
  - 'Smaller case: 3 people, redrawn a million times, are still 3 people.'
  parts:
  - kind: choice
    ask: What does that change?
    right:
    - Tomorrow’s range looks the same
    wrong:
    - t: Tomorrow’s range will be shorter
      note: The nine plants don’t change overnight.
    - t: Tomorrow’s range will be in another place
      note: With 5,000 redraws, it hardly moves.
    reply: Same nine plants, same range.
  - kind: number
    ask: The range is 8 cm wide. With 36 plants, about how wide would it be, in cm?
    right: 4
    reply: 8 ÷ 2 = 4.
    slips:
    - t: 2
      note: 4 times as many plants, and the root of 4 is 2.
    - t: 8
      note: New plants do change something.
  - kind: choice
    ask: What would make the range shorter?
    right:
    - 27 more plants
    wrong:
    - t: Measuring in millimeters
      note: Finer numbers, the same nine plants.
    - t: Redrawing 100,000 times
      note: Still nine plants.
    reply: 4 × 9 = 36.
  prompt: 'Nine plants, redrawn 5,000 times: the range for average growth runs from 2 to 10 cm. Your friend wants
    to redraw again tonight.'
  reference_answer: Redrawing tonight is free and useless. Four times as many plants halve the range.
  difficulty: 3
  case_of: redraw-or-ask
- key: resample-recall-1
  concept: resampling
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: I draw from my own sample and {{put back}} each value. Some come up {{twice}}, some never. The {{spread}}
    of the averages shows how far off I could be.
  decoys:
  - keep
  - sorted
  - largest
  prompt: “You only have one sample, so you can’t know how far off it is!” Finish your answer.
  reference_answer: Redrawing with putting back imitates new samples.
  difficulty: 1
- key: resample-recall-2
  concept: resampling
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  groups:
    Possible:
    - 5, 5, 1
    - 9, 9, 9
    Not possible:
    - 1, 5, 7
    - 1, 9
  replies:
  - piece: 9, 9, 9
    note: Rare, but each draw can be a 9.
  - piece: 1, 9
    note: Three values, so three draws.
  prompt: You have the values 1, 5 and 9. Which draws can be a redraw of this sample?
  reference_answer: Same number of draws, only values from the sample, repeats allowed.
  difficulty: 3
- key: resample-apply-1
  concept: resampling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 100
  tolerance: 0
  unit: averages
  prompt: You sort 4,000 redrawn averages and want the middle 95%. How many do you cut off at the bottom?
  reference_answer: 2.5% of 4,000 is 100.
  difficulty: 2
- key: resample-apply-2
  concept: resampling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5.5
  tolerance: 0
  unit: ''
  prompt: Your sample is 3, 3, 6, 8. One redraw gives 8, 3, 8, 3. What’s its average?
  reference_answer: 22 ÷ 4 = 5.5.
  difficulty: 2
- key: resample-distinguish-1
  concept: resampling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Redraw your sample:
    - You want to know how far off it could be
    Ask more people:
    - You want to be less far off
    Ask other people:
    - A group was left out
  replies:
  - piece: You want to be less far off
    note: Redraws only show the error.
  prompt: Your result may be off. What helps against what?
  reference_answer: Redraws measure luck. They don’t remove it, and they can’t see who’s missing.
  difficulty: 3
- key: resample-transfer-1
  concept: resampling
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: She redraws the 12 and looks at the spread
    correct: true
  - text: She can’t say anything, 12 is far too few
    note: 12 fossils carry information, and its limits can be seen.
  - text: Exactly sure, since there are no others
    note: There were thousands of animals. 12 were found.
  prompt: A scientist has 12 fossils of an animal, and no more will ever be found. How sure can she be about its
    average size?
  reference_answer: 'That’s what redrawing is for: one sample that you can’t repeat.'
  difficulty: 3
- key: resample-connect-1
  concept: resampling
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - deck = [2, 4, 7]
  - picks = [1, 1, 2]
  - again = [deck[i] for i in {*picks}]
  - print(sum(again) / 3)
  wrong: 2
  fix: again = [deck[i] for i in picks]
  decoys:
  - again = [i for i in picks]
  - again = deck
  replies:
  - piece: again = deck
    note: That’s the old sample.
  prompt: 'deck is your sample, and picks holds the positions of the drawn cards. The code should print the average
    of the redrawn sample: 5.0. Fix the wrong line.'
  reference_answer: 'Take the value at each drawn position, repeats included: 4, 4 and 7.'
  difficulty: 3
---

## One sample, no money {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: resampling -->
<!-- short -->

Ten users, six days on average. Your friend has no time for a second survey.

<!-- figure: 1 -->

### Draw from your own ten
<!-- figure: 2 -->

### What’s not in the bag
<!-- figure: 3 -->

<!-- task: draw-the-cards -->

<!-- task: cut-the-ends -->

## A million redraws? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: resampling -->
<!-- short -->

<!-- task: what-it-cannot-see -->

<!-- task: redraw-or-ask -->

### Tell a friend
One sample is enough to see how shaky it is: draw from it again and again, and put back. But whoever isn’t in the bag will **never** come out of it.

Next puzzle: “60% want it!” Your friend starts building. What would you write **next to** the 60%?

## New samples out of an old one {#full-1}
<!-- locator: Full text -->

You have ten values and want to know how far off their average could be. If you could ask ten new people a thousand times, you’d simply look. You can’t.

So let your sample play the part of the whole world. Draw a value, write it down, **put it back**. Do that ten times. Now you have a new sample of ten, and in it some of your people appear twice and some not at all. Take the average. Repeat a thousand times, and the averages spread out.

Cut off 2.5% at each end. What’s left is a good picture of where the result could have landed by luck. This is called the **bootstrap**, and it works for averages, medians, shares and much more.

## Where it stops working {#full-2}
<!-- locator: Full text -->

The bag holds only people you asked. If unhappy users had left, no redraw brings them back. If the clock was wrong, every redraw is wrong.

Very small samples are a problem, too. With 5 values, the redraws can’t show what a sixth would have looked like, and the range usually comes out too short. And rare huge values that aren’t in the sample don’t show up either.

More redraws only make the picture smoother. A few thousand are enough.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Seeing Theory: Frequentist Inference](https://seeing-theory.brown.edu/frequentist-inference/) from Brown University, with a bootstrap to play with.
- [Introduction to Probability and Statistics](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials) the class notes of MIT’s free course 18.05.
