---
slug: checkpoint-sleep-study
title: 'Checkpoint: A sleep study'
objectives:
- Choose the right tool when nobody names it
- Write a result so that nobody misreads it
concepts:
- resampling
- confidence-intervals
- confidence-level
- hypothesis-tests
- shuffle-test
- p-values
- claim-and-evidence
exercises:
- key: ten-nights
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - A redraw is a new sample from the same people.
  - Average what was drawn. 95% stay, and half of the rest goes at each end.
  - 'Smaller case: 6, 8, 10. Redraw 6, 6, 9? Impossible, there’s no 9. Redraw 6, 6, 10: about 7.3.'
  parts:
  - kind: number
    ask: 'One redraw: 6, 6, 9, 8. Its average, in hours?'
    right: 7.25
    reply: 29 ÷ 4 = 7.25.
    slips:
    - t: 29
      note: That’s the sum. Share it over 4.
    - t: 7.5
      note: That’s the average of your real people.
  - kind: number
    ask: You want the middle 95% of all averages. How many go at the bottom?
    right: 50
    reply: 2.5% of 2,000.
    slips:
    - t: 100
      note: That’s both ends.
  - kind: choice
    ask: 6.5 to 8.5 hours is left. All 4 were students. What do you write?
    right:
    - 6.5 to 8.5 hours, for students like these
    wrong:
    - t: 6.5 to 8.5 hours, for everybody in the country
      note: No redraw turns students into nurses on night shift.
    - t: Nothing, since there are too few people
      note: The range says how unsure it is. That’s worth something.
    reply: The bag holds only students.
  prompt: 4 people slept 6, 7, 8, 9 hours. You redraw them 2,000 times, putting each one back.
  reference_answer: This redraw averages 7.25. 50 redraws go at each end, so 6.5 to 8.5 hours is left.
  difficulty: 3
- key: ten-nights-2
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - A redraw is a new sample from the same people.
  - Average what was drawn. 95% stay, and half of the rest goes at each end.
  - 'Smaller case: 6, 8, 10. Redraw 6, 6, 9? Impossible, there’s no 9. Redraw 6, 6, 10: about 7.3.'
  parts:
  - kind: number
    ask: 'One redraw: 10, 10, 5, 7, 6. Its average, in hours?'
    right: 7.6
    reply: 38 ÷ 5 = 7.6.
    slips:
    - t: 38
      note: That’s the sum. Share it over 5.
    - t: 7
      note: That’s the average of your real people.
  - kind: number
    ask: You want the middle 95% of all averages. How many go at the bottom?
    right: 25
    reply: 2.5% of 1,000.
    slips:
    - t: 50
      note: That’s both ends.
  - kind: choice
    ask: 5.8 to 8.4 hours is left. All 5 were students. What do you write?
    right:
    - 5.8 to 8.4 hours, for students like these
    wrong:
    - t: 5.8 to 8.4 hours, for everybody in the country
      note: No redraw turns students into nurses on night shift.
    - t: Nothing, since there are too few people
      note: The range says how unsure it is. That’s worth something.
    reply: The bag holds only students.
  prompt: 5 people slept 5, 6, 7, 7, 10 hours. You redraw them 1,000 times, putting each one back.
  reference_answer: This redraw averages 7.6. 25 redraws go at each end, so 5.8 to 8.4 hours is left.
  difficulty: 3
  case_of: ten-nights
- key: ten-nights-3
  concept: resampling
  kind: check
  dimension: application
  format: steps
  solved:
  - A redraw is a new sample from the same people.
  - Average what was drawn. 95% stay, and half of the rest goes at each end.
  - 'Smaller case: 6, 8, 10. Redraw 6, 6, 9? Impossible, there’s no 9. Redraw 6, 6, 10: about 7.3.'
  parts:
  - kind: number
    ask: 'One redraw: 10, 10, 7. Its average, in hours?'
    right: 9
    reply: 27 ÷ 3 = 9.
    slips:
    - t: 27
      note: That’s the sum. Share it over 3.
    - t: 7
      note: That’s the average of your real people.
  - kind: number
    ask: You want the middle 95% of all averages. How many go at the bottom?
    right: 10
    reply: 2.5% of 400.
    slips:
    - t: 20
      note: That’s both ends.
  - kind: choice
    ask: 4 to 10 hours is left. All 3 were students. What do you write?
    right:
    - 4 to 10 hours, for students like these
    wrong:
    - t: 4 to 10 hours, for everybody in the country
      note: No redraw turns students into nurses on night shift.
    - t: Nothing, since there are too few people
      note: The range says how unsure it is. That’s worth something.
    reply: The bag holds only students.
  prompt: 3 people slept 4, 7, 10 hours. You redraw them 400 times, putting each one back.
  reference_answer: This redraw averages 9. 10 redraws go at each end, so 4 to 10 hours is left.
  difficulty: 3
  case_of: ten-nights
- key: evening-tea
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far does an average of this many stray?
  - Standard deviation by the root, 2 steps to each side. Then hold your need next to both ends.
  - 'Smaller case: 16 people, 10 minutes, standard deviation 8. 8 ÷ 4 = 2: from 6 to 14.'
  parts:
  - kind: number
    ask: The lower end of the 95% range, in minutes?
    right: 6
    reply: 12 − 2 × 3 = 6.
    slips:
    - t: 9
      note: 2 steps, not 1.
    - t: -24
      note: Averages stray less. Divide by the root first.
  - kind: number
    ask: And the upper end?
    right: 18
    reply: 12 + 2 × 3 = 18.
    slips:
    - t: 15
      note: 2 steps, not 1.
  - kind: choice
    ask: Is the tea worth it?
    right:
    - Still open, 10 lies inside
    wrong:
    - t: Yes, since 12 is more than 10
      note: 6 fits as well.
    - t: No, since 6 is less than 10
      note: 18 fits as well.
    reply: At one end yes, at the other no.
  prompt: 36 people sleep with and without an evening tea. They gain 12 minutes on average, standard deviation 18.
    It’s worth it to you from 10 minutes on.
  reference_answer: '18 ÷ 6 = 3. The range: 6 to 18 minutes.'
  difficulty: 3
- key: evening-tea-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far does an average of this many stray?
  - Standard deviation by the root, 2 steps to each side. Then hold your need next to both ends.
  - 'Smaller case: 16 people, 10 minutes, standard deviation 8. 8 ÷ 4 = 2: from 6 to 14.'
  parts:
  - kind: number
    ask: The lower end of the 95% range, in minutes?
    right: 14
    reply: 20 − 2 × 3 = 14.
    slips:
    - t: 17
      note: 2 steps, not 1.
    - t: -40
      note: Averages stray less. Divide by the root first.
  - kind: number
    ask: And the upper end?
    right: 26
    reply: 20 + 2 × 3 = 26.
    slips:
    - t: 23
      note: 2 steps, not 1.
  - kind: choice
    ask: Is the tea worth it?
    right:
    - Yes, even at the lower end
    wrong:
    - t: Still open, the range is wide
      note: Wide, but all of it lies above 10.
    - t: No, 14 is hardly more than 10
      note: More than 10 is all you asked for.
    reply: All of it lies above 10.
  prompt: 100 people sleep with and without an evening tea. They gain 20 minutes on average, standard deviation
    30. It’s worth it to you from 10 minutes on.
  reference_answer: '30 ÷ 10 = 3. The range: 14 to 26 minutes.'
  difficulty: 3
  case_of: evening-tea
- key: evening-tea-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - How far does an average of this many stray?
  - Standard deviation by the root, 2 steps to each side. Then hold your need next to both ends.
  - 'Smaller case: 16 people, 10 minutes, standard deviation 8. 8 ÷ 4 = 2: from 6 to 14.'
  parts:
  - kind: number
    ask: The lower end of the 95% range, in minutes?
    right: 1
    reply: 3 − 2 × 1 = 1.
    slips:
    - t: 2
      note: 2 steps, not 1.
    - t: -13
      note: Averages stray less. Divide by the root first.
  - kind: number
    ask: And the upper end?
    right: 5
    reply: 3 + 2 × 1 = 5.
    slips:
    - t: 4
      note: 2 steps, not 1.
  - kind: choice
    ask: Is the tea worth it?
    right:
    - No, not even at the upper end
    wrong:
    - t: Yes, since zero lies outside
      note: It does something. But you wanted 10.
    - t: Still open, so ask more people
      note: 5 is the most that fits. More people won’t make it 10.
    reply: All of it lies below 10.
  prompt: 64 people sleep with and without an evening tea. They gain 3 minutes on average, standard deviation 8.
    It’s worth it to you from 10 minutes on.
  reference_answer: '8 ÷ 8 = 1. The range: 1 to 5 minutes.'
  difficulty: 3
  case_of: evening-tea
- key: forty-labs
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - The percentage is a promise about many ranges.
  - How many of them miss? And what has to change for fewer to miss?
  - 'Smaller case: 10 ranges at 90%: about 1 misses, in the best of labs.'
  parts:
  - kind: number
    ask: About how many ranges miss the truth?
    right: 2
    reply: 5% of 40.
    slips:
    - t: 38
      note: Those catch it.
  - kind: choice
    ask: 3 ranges lie apart from all the others. A reporter asks for the names of these labs. What do you say?
    right:
    - That happens to careful labs, too
    wrong:
    - t: Here are the names, they worked badly
      note: About 2 were to be expected.
    - t: No range is wrong, they’re all at 95%
      note: The percentage is about all of them together. Some miss.
    reply: Misses are part of the recipe.
  - kind: choice
    ask: The labs want fewer misses, with the same number of people. What does that cost?
    right:
    - Longer ranges
    wrong:
    - t: Shorter ranges
      note: Shorter ones miss more often.
    - t: Nothing, just work more carefully
      note: Luck doesn’t care how careful you are.
    reply: Surer means longer.
  prompt: 40 sleep labs measure how long people sleep, each with its own people and a 95% range. All of them work
    carefully.
  reference_answer: About 2 of 40 ranges miss the truth, and nobody can tell which.
  difficulty: 3
- key: forty-labs-2
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - The percentage is a promise about many ranges.
  - How many of them miss? And what has to change for fewer to miss?
  - 'Smaller case: 10 ranges at 90%: about 1 misses, in the best of labs.'
  parts:
  - kind: number
    ask: About how many ranges miss the truth?
    right: 1
    reply: 1% of 100.
    slips:
    - t: 99
      note: Those catch it.
  - kind: choice
    ask: 1 ranges lie apart from all the others. A reporter asks for the names of these labs. What do you say?
    right:
    - That happens to careful labs, too
    wrong:
    - t: Here are the names, they worked badly
      note: About 1 were to be expected.
    - t: No range is wrong, they’re all at 99%
      note: The percentage is about all of them together. Some miss.
    reply: Misses are part of the recipe.
  - kind: choice
    ask: The labs want fewer misses, with the same number of people. What does that cost?
    right:
    - Longer ranges
    wrong:
    - t: Shorter ranges
      note: Shorter ones miss more often.
    - t: Nothing, just work more carefully
      note: Luck doesn’t care how careful you are.
    reply: Surer means longer.
  prompt: 100 sleep labs measure how long people sleep, each with its own people and a 99% range. All of them work
    carefully.
  reference_answer: About 1 of 100 ranges miss the truth, and nobody can tell which.
  difficulty: 3
  case_of: forty-labs
- key: forty-labs-3
  concept: confidence-level
  kind: check
  dimension: application
  format: steps
  solved:
  - The percentage is a promise about many ranges.
  - How many of them miss? And what has to change for fewer to miss?
  - 'Smaller case: 10 ranges at 90%: about 1 misses, in the best of labs.'
  parts:
  - kind: number
    ask: About how many ranges miss the truth?
    right: 6
    reply: 10% of 60.
    slips:
    - t: 54
      note: Those catch it.
  - kind: choice
    ask: 5 ranges lie apart from all the others. A reporter asks for the names of these labs. What do you say?
    right:
    - That happens to careful labs, too
    wrong:
    - t: Here are the names, they worked badly
      note: About 6 were to be expected.
    - t: No range is wrong, they’re all at 90%
      note: The percentage is about all of them together. Some miss.
    reply: Misses are part of the recipe.
  - kind: choice
    ask: The labs want fewer misses, with the same number of people. What does that cost?
    right:
    - Longer ranges
    wrong:
    - t: Shorter ranges
      note: Shorter ones miss more often.
    - t: Nothing, just work more carefully
      note: Luck doesn’t care how careful you are.
    reply: Surer means longer.
  prompt: 60 sleep labs measure how long people sleep, each with its own people and a 90% range. All of them work
    carefully.
  reference_answer: About 6 of 60 ranges miss the truth, and nobody can tell which.
  difficulty: 3
  case_of: forty-labs
- key: the-new-bed
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with “the bed makes no difference”.
  - Expected number, then the distance in steps of luck.
  - 'Smaller case: 20% of 25, so 5 expected, strays by 2. 6 seen: half a step.'
  parts:
  - kind: number
    ask: If the bed makes no difference, how many do you expect?
    right: 10
    reply: 10% of 100 is 10.
    slips:
    - t: 19
      note: That’s what you saw.
  - kind: number
    ask: How many steps of luck away is your result?
    right: 3
    reply: 9 ÷ 3 = 3.
    slips:
    - t: 9
      note: Divide by 3.
  - kind: choice
    ask: What do you write?
    right:
    - Luck explains it badly
    wrong:
    - t: Luck explains it well
      note: More than 2 steps away.
    - t: The bed does it, that’s proven
      note: A test like this proves nothing for good.
    reply: More than 2 steps is rare for luck.
  prompt: Usually, 10% of people walk in their sleep. 100 people sleep in a new bed, and 19 of them do. Luck strays
    by about 3.
  reference_answer: 'Expected 10, seen 19: 3 steps away.'
  difficulty: 3
- key: the-new-bed-2
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with “the bed makes no difference”.
  - Expected number, then the distance in steps of luck.
  - 'Smaller case: 20% of 25, so 5 expected, strays by 2. 6 seen: half a step.'
  parts:
  - kind: number
    ask: If the bed makes no difference, how many do you expect?
    right: 81
    reply: 36% of 225 is 81.
    slips:
    - t: 90
      note: That’s what you saw.
  - kind: number
    ask: How many steps of luck away is your result?
    right: 1.25
    reply: 9 ÷ 7.2 = 1.25.
    slips:
    - t: 9
      note: Divide by 7.2.
  - kind: choice
    ask: What do you write?
    right:
    - Luck explains it well
    wrong:
    - t: Luck explains it badly
      note: Less than 2 steps away.
    - t: The bed does nothing, that’s proven
      note: A test like this proves nothing for good.
    reply: Less than 2 steps is everyday luck. Whether the bed does something stays open.
  prompt: Usually, 36% of people remember a dream. 225 people sleep in a new bed, and 90 of them do. Luck strays
    by about 7.2.
  reference_answer: 'Expected 81, seen 90: 1.25 steps away.'
  difficulty: 3
  case_of: the-new-bed
- key: the-new-bed-3
  concept: hypothesis-tests
  kind: check
  dimension: application
  format: steps
  solved:
  - Start with “the bed makes no difference”.
  - Expected number, then the distance in steps of luck.
  - 'Smaller case: 20% of 25, so 5 expected, strays by 2. 6 seen: half a step.'
  parts:
  - kind: number
    ask: If the bed makes no difference, how many do you expect?
    right: 16
    reply: 25% of 64 is 16.
    slips:
    - t: 30
      note: That’s what you saw.
  - kind: number
    ask: How many steps of luck away is your result?
    right: 4
    reply: 14 ÷ 3.5 = 4.
    slips:
    - t: 14
      note: Divide by 3.5.
  - kind: choice
    ask: What do you write?
    right:
    - Luck explains it badly
    wrong:
    - t: Luck explains it well
      note: More than 2 steps away.
    - t: The bed does it, that’s proven
      note: A test like this proves nothing for good.
    reply: More than 2 steps is rare for luck.
  prompt: Usually, 25% of people snore. 64 people sleep in a new bed, and 30 of them do. Luck strays by about 3.5.
  reference_answer: 'Expected 16, seen 30: 4 steps away.'
  difficulty: 3
  case_of: the-new-bed
- key: phone-in-the-kitchen
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - How often do meaningless labels go that far?
  - 'Count both directions. And check who gave out the labels: chance, or the people themselves?'
  - 'Smaller case: 500 shuffles, 4 up and 6 down: 10 of 500 is 2%.'
  parts:
  - kind: number
    ask: How often does shuffling go at least that far, in either direction, in %?
    right: 1.6
    reply: 9 + 7 = 16, of 1,000.
    slips:
    - t: 0.9
      note: That’s one direction.
  - kind: choice
    ask: What may you say?
    right:
    - More than luck, and the phone is the reason
    wrong:
    - t: More than luck, but the reason is open
      note: Lots gave out the labels. Apart from the phone, the groups differ only by luck.
    - t: Just luck
      note: 1.6% is rare.
    reply: Chance gave out the labels, and luck is a poor explanation.
  prompt: 'Lights out with the phone in the kitchen or next to the bed: lots decided who did what. You shuffle the
    labels 1,000 times. 9 shuffles go at least as far up as the real groups, 7 at least as far down.'
  reference_answer: 16 of 1,000 is 1.6%.
  difficulty: 3
- key: phone-in-the-kitchen-2
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - How often do meaningless labels go that far?
  - 'Count both directions. And check who gave out the labels: chance, or the people themselves?'
  - 'Smaller case: 500 shuffles, 4 up and 6 down: 10 of 500 is 2%.'
  parts:
  - kind: number
    ask: How often does shuffling go at least that far, in either direction, in %?
    right: 1.5
    reply: 12 + 18 = 30, of 2,000.
    slips:
    - t: 0.6
      note: That’s one direction.
  - kind: choice
    ask: What may you say?
    right:
    - More than luck, but the reason is open
    wrong:
    - t: More than luck, and the phone is the reason
      note: Calm people may choose the kitchen, and sleep well anyway.
    - t: Just luck
      note: 1.5% is rare.
    reply: Whoever chooses the kitchen may be different from the start.
  prompt: 'Lights out with the phone in the kitchen or next to the bed: people chose for themselves. You shuffle
    the labels 2,000 times. 12 shuffles go at least as far up as the real groups, 18 at least as far down.'
  reference_answer: 30 of 2,000 is 1.5%.
  difficulty: 3
  case_of: phone-in-the-kitchen
- key: phone-in-the-kitchen-3
  concept: shuffle-test
  kind: check
  dimension: application
  format: steps
  solved:
  - How often do meaningless labels go that far?
  - 'Count both directions. And check who gave out the labels: chance, or the people themselves?'
  - 'Smaller case: 500 shuffles, 4 up and 6 down: 10 of 500 is 2%.'
  parts:
  - kind: number
    ask: How often does shuffling go at least that far, in either direction, in %?
    right: 23
    reply: 61 + 54 = 115, of 500.
    slips:
    - t: 12.2
      note: That’s one direction.
  - kind: choice
    ask: What may you say?
    right:
    - Luck could explain this
    wrong:
    - t: The phone makes no difference
      note: That wasn’t shown. Luck just can’t be ruled out.
    - t: The phone is the reason
      note: Luck does this in nearly every fourth shuffle.
    reply: 23% is often.
  prompt: 'Lights out with the phone in the kitchen or next to the bed: lots decided who did what. You shuffle the
    labels 500 times. 61 shuffles go at least as far up as the real groups, 54 at least as far down.'
  reference_answer: 115 of 500 is 23%.
  difficulty: 3
  case_of: phone-in-the-kitchen
- key: sleep-headlines
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p starts from “only luck”.
  - So it can’t say how likely luck is, how large the effect is, or why.
  - 'Smaller case: p = 0.5 on 4 people says: luck does this all the time. Nothing else.'
  parts:
  - kind: choice
    ask: What does p = 0.03 say?
    right:
    - If milk did nothing, 3 of 100 such studies would look like this
    wrong:
    - t: In 97% of people, milk works
      note: People aren’t in there.
    - t: With 97%, milk works
      note: p starts from “milk does nothing”.
    reply: That’s all p says.
  - kind: choice
    ask: The editor wants to print it. What do you tell them?
    right:
    - “Luck explains it badly”, and how many minutes
    wrong:
    - t: “97% certain”, but in smaller letters
      note: Small letters don’t make it true.
    - t: “Milk does nothing”
      note: The study doesn’t say that either.
    reply: What readers want to know is how much.
  prompt: 'Headline: “97% certain: warm milk helps you sleep!” In the study, it says p = 0.03.'
  reference_answer: p = 0.03 isn’t 97% certainty. And the number of minutes is missing.
  difficulty: 3
- key: sleep-headlines-2
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p starts from “only luck”.
  - So it can’t say how likely luck is, how large the effect is, or why.
  - 'Smaller case: p = 0.5 on 4 people says: luck does this all the time. Nothing else.'
  parts:
  - kind: choice
    ask: What does p = 0.001 say?
    right:
    - If light did nothing, this would come up in 1 of 1,000 studies
    wrong:
    - t: The effect is large
      note: It’s 40 seconds.
    - t: 1 in 1,000 people sleeps badly
      note: People aren’t in there.
    reply: That’s all p says.
  - kind: choice
    ask: The editor wants to print it. What do you tell them?
    right:
    - “Real, and only 40 seconds”
    wrong:
    - t: “Huge, as the tiny p shows”
      note: With 50,000 people, tiny effects get a tiny p.
    - t: “Nothing there”
      note: Something is there. It’s just tiny.
    reply: Sure isn’t the same as large.
  prompt: 'Headline: “Huge effect! Blue light robs us of sleep.” In the study: 50,000 people, 40 seconds less, p
    = 0.001.'
  reference_answer: A tiny p from 50,000 people. The effect itself is 40 seconds.
  difficulty: 3
  case_of: sleep-headlines
- key: sleep-headlines-3
  concept: p-values
  kind: check
  dimension: application
  format: steps
  solved:
  - p starts from “only luck”.
  - So it can’t say how likely luck is, how large the effect is, or why.
  - 'Smaller case: p = 0.5 on 4 people says: luck does this all the time. Nothing else.'
  parts:
  - kind: choice
    ask: What does p = 0.2 say?
    right:
    - If naps did nothing, this would come up in 1 of 5 studies
    wrong:
    - t: Naps do nothing
      note: That’s what p starts from. It doesn’t prove it.
    - t: Naps help 20% of people
      note: People aren’t in there.
    reply: That’s all p says.
  - kind: choice
    ask: The editor wants to print it. What do you tell them?
    right:
    - “24 people are too few to tell”
    wrong:
    - t: '“Proven: naps help after all”'
      note: Luck does this in 1 of 5 studies.
    - t: '“Proven: naps don’t help”'
      note: 18 minutes more, and nobody can say whether it’s luck.
    reply: Not shown isn’t the same as shown not to be.
  prompt: 'Headline: “Proven: naps don’t help.” In the study: 24 people, 18 minutes more sleep, p = 0.2.'
  reference_answer: With 24 people, 18 minutes can be luck, or not. Nothing is proven.
  difficulty: 3
  case_of: sleep-headlines
- key: the-sleep-pill
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 50 people, by lot
  - fell asleep 5 minutes sooner
  - 'range: −9 to 19 minutes'
  - “falls asleep 5 minutes sooner!”
  - 'price: $24'
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: a hair tonic: 2 mm longer, range from 5 mm shorter to 9 mm longer.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - The box leaves out the range
    wrong:
    - t: The customers take it the wrong way
      note: Perhaps. But did it ever work?
    - t: 5 minutes is a lie
      note: It was measured. It’s just not all.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else would fit?
    reply: Even 9 minutes later fits.
    isLog: true
  - kind: number
    ask: Worst case, how many minutes later do people fall asleep?
    right: 9
    reply: −9 sooner means 9 later.
    slips:
    - t: 5
      note: That’s what was measured, and sooner.
    - t: 19
      note: That’s the best case.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - 2,000 people fall asleep 4 to 6 minutes sooner
    wrong:
    - t: The pill sells well
      note: Selling isn’t sleeping.
    - t: The same 50 people are asked again a month later
      note: Still 50 people.
    reply: Then it works, if only by 5 minutes.
  prompt: 'A drugstore put a sleeping pill in every window. Customers say that it does nothing. The study on the
    box:'
  reference_answer: 5 minutes was the middle of −9 to 19. From 50 people, nobody can say that it works.
  difficulty: 4
- key: the-sleep-pill-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 16 guests, by lot
  - slept 25 minutes longer
  - 'range: −20 to 70 minutes'
  - “25 minutes! Buy 300!”
  - 300 × $400 = $120,000
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: 4 guests, 10 minutes longer. With 4 guests, one bad night changes everything.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - They paid for what 16 guests can’t show
    wrong:
    - t: The guests have got used to the mattresses
      note: Hotel guests change every night.
    - t: 300 mattresses were too few
      note: Every room has one.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else would fit?
    reply: From 20 minutes less to 70 more.
    isLog: true
  - kind: number
    ask: A test night costs \$50 per guest. What would 48 more guests have cost, in \$?
    right: 2400
    reply: 48 × 50 = 2,400, against $120,000 for the mattresses.
    slips:
    - t: 120000
      note: That’s what the mattresses cost.
    - t: 50
      note: That’s one guest.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - 500 guests sleep 20 to 30 minutes longer
    wrong:
    - t: The mattress has won a prize
      note: A prize isn’t sleep.
    - t: One guest slept 3 hours longer than ever before
      note: One guest isn’t the average.
    reply: Then the mattresses help, and something else spoils the sleep.
  prompt: 'A hotel bought new mattresses for all rooms. Guests sleep as before. The test back then:'
  reference_answer: The range went from −20 to 70. 48 more guests would have cost far less than $120,000.
  difficulty: 4
  case_of: the-sleep-pill
- key: the-sleep-pill-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'trial: 2 classes, by lot'
  - 'grades: 3 points better'
  - 'range: −4 to 10 points'
  - “3 points better, do it!”
  - 'buses: new timetable, $50,000'
  solved:
  - Which number did they decide on, and which one did they leave out?
  - Look at both ends of the range. Would the decision be the same at each of them?
  - 'Smaller case: two football teams in new shoes: one goal more on average, range −2 to 4.'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - Worse grades would have fitted as well
    wrong:
    - t: The pupils stay up later now than before
      note: Perhaps. But did the trial ever show a gain?
    - t: The buses are to blame
      note: Nothing here measures that.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says what else would fit?
    reply: From 4 points worse to 10 better.
    isLog: true
  - kind: number
    ask: How far does the range go to each side of the 3, in points?
    right: 7
    reply: 3 − 7 = −4 and 3 + 7 = 10.
    slips:
    - t: 14
      note: That’s all of it, from end to end.
    - t: 4
      note: From 3 down to −4.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - 40 classes show 2 to 4 points
    wrong:
    - t: The pupils like the new time
      note: Good to know. But it’s about grades.
    - t: One class gets better next year
      note: One class isn’t enough.
    reply: Then it helps, and something else pulled the grades down.
  prompt: 'A school starts an hour later now. Grades are as before. The report that led to it:'
  reference_answer: 3 was the middle of −4 to 10. Two classes were too few for $50,000.
  difficulty: 4
  case_of: the-sleep-pill
- key: sleep-redraw-1
  concept: resampling
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How unsure a wrong average is
    correct: true
  - text: The true sleep time, since 10,000 is a lot
    note: Every redraw is an hour too high.
  - text: That the tracker is wrong
    note: The bag doesn’t know that.
  prompt: Five people wore a sleep tracker that shows an hour too much. You redraw them 10,000 times. What does
    the range show?
  reference_answer: Every value in the bag is an hour too high.
  difficulty: 3
- key: sleep-redraw-2
  concept: resampling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 300
  tolerance: 0
  unit: averages
  prompt: You redraw 30 people 6,000 times. To keep the middle 90% of the averages, how many do you cut off at the
    top?
  reference_answer: '10% go, half of it at the top: 5% of 6,000.'
  difficulty: 2
- key: sleep-interval-1
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 400
  tolerance: 0
  unit: people
  prompt: You want to know average sleep to within 6 minutes. The standard deviation is 60 minutes. How many people
    do you need? The range goes 2 steps to each side.
  reference_answer: One step has to be 3. 60 ÷ 3 = 20, and 20 × 20 = 400.
  difficulty: 2
- key: sleep-interval-2
  concept: confidence-intervals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Fits:
    - The average is 7 hours
    - Some people sleep 4 hours
    Doesn’t fit:
    - The average is 8 hours
  replies:
  - piece: Some people sleep 4 hours
    note: Single people may be far outside.
  prompt: 'Average sleep: between 6.8 and 7.4 hours. What fits, and what doesn’t?'
  reference_answer: The range is about the average.
  difficulty: 3
- key: sleep-level-1
  concept: confidence-level
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 73
  tolerance: 0
  unit: '%'
  prompt: Three labs measure separately, each with a 90% range. What’s the chance that all three catch the truth,
    in %? Round to whole percent.
  reference_answer: 0.9 × 0.9 × 0.9 = 0.729.
  difficulty: 2
- key: sleep-level-2
  concept: confidence-level
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Then their ranges are longer than they say
    correct: true
  - text: They’re the most careful lab in the world
    note: At 95%, about 25 of 500 miss, however good the lab.
  - text: Then the next ones will all miss
    note: Nothing catches up.
  prompt: 'A lab boasts: “In 20 years, not one of our 500 ranges at 95% has missed.” What do you think?'
  reference_answer: About 25 misses were to be expected.
  difficulty: 3
- key: sleep-nothing-1
  concept: hypothesis-tests
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - 'Choose one question: minutes of sleep'
  - Agree how rare luck has to be
  - Draw lots for who gets a blanket
  - Compare with what luck does
  prompt: Does a weighted blanket help? Put your steps in order.
  reference_answer: Question and rule before the result.
  difficulty: 2
- key: sleep-nothing-2
  concept: hypothesis-tests
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How large an effect they could have missed
    correct: true
  - text: The names of the babies
    note: That wouldn’t change anything.
  - text: Nothing, that’s a clear result for the chair
    note: It’s clear that 12 is few.
  prompt: “We tested 12 babies, and luck can explain everything. So the rocking chair doesn’t help.” What’s missing?
  reference_answer: With 12, even a large effect looks like luck.
  difficulty: 3
- key: sleep-shuffle-1
  concept: shuffle-test
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5
  tolerance: 0
  unit: '%'
  prompt: Three people with earplugs sleep 8, 8 and 9 hours, three without 5, 6 and 7. There are 20 ways to form
    the groups. How often does luck do this or better in favor of earplugs, in %?
  reference_answer: Only 1 of 20 ways gives the earplug group more.
  difficulty: 2
- key: sleep-shuffle-2
  concept: shuffle-test
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Yes, lots decided:
    - 'Lots: who sleeps with a window open'
    No, something else did:
    - Night shift against day shift
    - People with cats against without
  replies:
  - piece: People with cats against without
    note: Cat people differ in other ways, too.
  prompt: Who gave out the labels? Where does a small share of shuffles point to the reason?
  reference_answer: Only if chance gave out the labels.
  difficulty: 3
- key: sleep-pvalue-1
  concept: p-values
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, they say nearly the same
    correct: true
  - text: Yes, one found something and one didn’t
    note: 4 and 6 in 100 are nearly the same.
  - text: Yes, so one of them has a mistake
    note: Two careful studies differ by more than that all the time.
  prompt: Two studies on the same pillow. One has p = 0.04, the other p = 0.06. Do they disagree?
  reference_answer: 5% is a habit, not a cliff.
  difficulty: 3
- key: sleep-pvalue-2
  concept: p-values
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 24
  tolerance: 0
  unit: shuffles
  prompt: 'A report says: “800 shuffles, p = 3%, both directions counted.” How many shuffles went at least as far
    as the real groups?'
  reference_answer: 3% of 800.
  difficulty: 2
- key: sleep-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: It may also be {{5 minutes less}}. Before we pay, let’s test {{more}} people and decide by the {{lower}}
    end.
  decoys:
  - 8 minutes more
  - the same
  - upper
  prompt: “8 minutes more sleep! Let’s buy it.” The range runs from −5 to 21. Write your answer.
  reference_answer: Name the worst case, then what you’d do.
  difficulty: 1
- key: sleep-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 6
  tolerance: 0
  unit: minutes
  prompt: A new pillow brings 8 minutes more sleep on average, and you only buy from 2 minutes on. How many minutes
    may the range go to each side at most, so that you can buy safely?
  reference_answer: 8 − 6 = 2, so the lower end is just enough.
  difficulty: 2
---

## Good night {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: resampling -->
<!-- short -->

Seven new problems from a sleep lab. Nobody tells you which idea fits. Take your time, and sleep on it if you like. Miss one, and it comes back with new numbers.

<!-- task: ten-nights -->

<!-- task: evening-tea -->

<!-- task: forty-labs -->

<!-- task: the-new-bed -->

<!-- task: phone-in-the-kitchen -->

<!-- task: sleep-headlines -->

<!-- task: the-sleep-pill -->

### Unit done
You can now say how sure a result is, and how large. Most headlines can’t do either.

Next puzzle: a test that’s right 95% of the time sends out 100 alarms. How many of them are **false**? It could be nearly all.

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Resampling:** draw from your own sample, put back, repeat. Shows how far off luck could carry you. Can’t bring in people who were missing.
- **Confidence interval:** the values that still fit. Standard deviation by the root of the count, 2 steps to each side. Decide with both ends.
- **95% confident:** the recipe catches the truth 95 times out of 100. You can’t see which ones miss. Surer means longer.
- **Hypothesis test:** assume nothing changed, work out what luck does, compare. “Not shown” isn’t “not there”. Fix question and rule before you look.
- **Shuffle test:** if the labels mean nothing, mix them. Count how often luck goes at least as far. Points to the reason only if chance gave out the labels.
- **p-value:** how often luck alone goes at least that far. Not how likely luck is, not how large the effect is.
- **In a report:** the number, the range, and what you’d do at each end.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Probability and Statistics](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials) the class notes of MIT’s free course 18.05.
- [Seeing Theory: Frequentist Inference](https://seeing-theory.brown.edu/frequentist-inference/) from Brown University, to play with.
