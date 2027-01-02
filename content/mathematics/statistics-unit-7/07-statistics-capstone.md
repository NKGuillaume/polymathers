---
slug: statistics-capstone
title: 'Capstone: Did the new page really win?'
objectives:
- Decide whether a test result can be trusted and is worth it
- Write it to your team in three honest sentences
concepts:
- stopping-early
- confidence-intervals
- expected-value
- claim-and-evidence
exercises:
- key: before-you-believe-it
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - 'plan: 14 days, 20,000 visitors'
  - a coin decides who sees which page
  - looked at it every morning
  - 'day 6: p = 4%, test stopped'
  - 'result: new page wins'
  solved:
  - Compare the plan with what was done.
  - Who got which page, and who decided when it was over?
  - 'Smaller case: you throw a dice until you get a six, and say: always a six.'
  parts:
  - kind: line
    ask: Which line would stop you?
    right: 4
    miss: That’s fine in itself. Where did they leave the plan?
    reply: Day 6, in place of day 14.
    isLog: true
  - kind: choice
    ask: What does it do to the result?
    right:
    - A lucky morning counts as a win
    wrong:
    - t: It makes the gain smaller
      note: More likely it looks larger than it is.
    - t: It does nothing, since 4% is 4%
      note: Not if you look each day and stop at the first good one.
    reply: Six looks, six chances for luck.
  - kind: choice
    ask: So what do you do?
    right:
    - Run it to day 14, then decide
    wrong:
    - t: Take the win before it’s gone
      note: If it can be gone so fast, it wasn’t one.
    - t: Stop, and never test again
      note: The page may well be good.
    reply: As agreed.
  prompt: “The new page won!” Before you look at the result, look at how it was done.
  reference_answer: They stopped on the first good morning. Finish the 14 days.
  difficulty: 4
- key: before-you-believe-it-2
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - 'plan: one question, sign-ups'
  - a coin decides who sees which page
  - 'sign-ups: no difference'
  - 12 other numbers looked at
  - 'scrolling up, p = 4%: “a win!”'
  solved:
  - Compare the plan with what was called a win.
  - Who got which page, and who decided when it was over?
  - 'Smaller case: ten horses, and you bet after the race.'
  parts:
  - kind: line
    ask: Which line would stop you?
    right: 5
    miss: That’s fine in itself. Where do they call something a win that they hadn’t asked?
    reply: A new question, after the fact.
    isLog: true
  - kind: choice
    ask: What does it do to the result?
    right:
    - Among 12 numbers, luck finds one
    wrong:
    - t: Scrolling proves more sign-ups
      note: Sign-ups show no difference.
    - t: It does nothing, since p is always p
      note: Not if you have 12 tries.
    reply: 12 chances at 5% each.
  - kind: choice
    ask: So what do you do?
    right:
    - 'Report: no gain in sign-ups'
    wrong:
    - t: Report only the win in scrolling
      note: Then nobody learns that it failed.
    - t: Look at 12 more numbers
      note: Then luck gets 12 more chances.
    reply: That was the question.
  prompt: “The new page won!” Before you look at the result, look at how it was done.
  reference_answer: The question was sign-ups, and there’s no difference. Test scrolling again, if it matters.
  difficulty: 4
  case_of: before-you-believe-it
- key: before-you-believe-it-3
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - 'plan: 14 days, as agreed'
  - 'old page: visitors in March'
  - 'new page: visitors in April'
  - 'April: a TV show praised Sprout'
  - 'result: new page wins'
  solved:
  - Were both pages seen by the same kind of people?
  - Who got which page, and who decided when it was over?
  - 'Smaller case: you try the new shoes downhill and the old ones uphill.'
  parts:
  - kind: line
    ask: Which line would stop you?
    right: 3
    miss: Compare when each page was shown. Which line shows that it was another month?
    reply: Different months, different people.
    isLog: true
  - kind: choice
    ask: What does it do to the result?
    right:
    - The TV show may be the winner
    wrong:
    - t: It makes the gain smaller
      note: More likely it’s the other way around.
    - t: It does nothing, both had 14 days
      note: But not the same 14 days.
    reply: It was there for only one of the pages.
  - kind: choice
    ask: So what do you do?
    right:
    - Test again, with a coin per visitor
    wrong:
    - t: Subtract a bit from April for the TV show
      note: How much? Nobody knows.
    - t: Wait until May and add that
      note: Then there are three different months.
    reply: Then the TV show reaches both pages alike.
  prompt: “The new page won!” Before you look at the result, look at how it was done.
  reference_answer: March against April compares months, not pages. Toss a coin for each visitor.
  difficulty: 4
  case_of: before-you-believe-it
- key: is-the-gain-real
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First both shares, then the lead, then give or take.
  - All visitors are both groups together. Compare the low end with what was agreed.
  - 'Smaller case: 5,000 per page make 10,000. Root 100, so give or take 2 points.'
  parts:
  - kind: number
    ask: By how many points is the new page ahead?
    right: 5
    reply: 15% − 10% = 5.
    slips:
    - t: 250
      note: Those are people. Turn both into %.
  - kind: number
    ask: What’s the low end of the range, in points?
    right: 3
    reply: 200 ÷ √10,000 = 2, and 5 − 2 = 3.
    slips:
    - t: 7
      note: That’s the high end.
    - t: 2
      note: That’s the give or take. Subtract it.
  - kind: choice
    ask: What do you decide?
    right:
    - Switch, even the low end is enough
    wrong:
    - t: Wait, 5 points could be luck
      note: The range starts at 3.
    - t: Switch, since the gain is 5 for sure
      note: Right decision, wrong reason. It could be 3 or 7.
    reply: 3 is more than 2.
  prompt: 'The test ran as agreed. Old page: 500 of 5,000 sign up. New page: 750 of 5,000. Give or take 200 ÷ √(all
    visitors) points. It was agreed: switch only if the gain is 2 or more, **even at the low end**.'
  reference_answer: '5 points, give or take 2: from 3 to 7.'
  difficulty: 4
- key: is-the-gain-real-2
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First both shares, then the lead, then give or take.
  - All visitors are both groups together. Compare the low end with what was agreed.
  - 'Smaller case: 5,000 per page make 10,000. Root 100, so give or take 2 points.'
  parts:
  - kind: number
    ask: By how many points is the new page ahead?
    right: 3
    reply: 23% − 20% = 3.
    slips:
    - t: 150
      note: Those are people. Turn both into %.
  - kind: number
    ask: What’s the low end of the range, in points?
    right: 1
    reply: 200 ÷ √10,000 = 2, and 3 − 2 = 1.
    slips:
    - t: 5
      note: That’s the high end.
    - t: 2
      note: That’s the give or take. Subtract it.
  - kind: choice
    ask: What do you decide?
    right:
    - Don’t switch yet, 1 isn’t enough
    wrong:
    - t: Switch, since 3 is more than 2
      note: 'Agreed was: the low end. That’s 1.'
    - t: Throw the page away
      note: It’s ahead. Just not enough yet to be sure.
    reply: More visitors would narrow the range.
  prompt: 'The test ran as agreed. Old page: 1,000 of 5,000 sign up. New page: 1,150 of 5,000. Give or take 200
    ÷ √(all visitors) points. It was agreed: switch only if the gain is 2 or more, **even at the low end**.'
  reference_answer: '3 points, give or take 2: from 1 to 5.'
  difficulty: 4
  case_of: is-the-gain-real
- key: is-the-gain-real-3
  concept: confidence-intervals
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - First both shares, then the lead, then give or take.
  - All visitors are both groups together. Compare the low end with what was agreed.
  - 'Smaller case: 5,000 per page make 10,000. Root 100, so give or take 2 points.'
  parts:
  - kind: number
    ask: By how many points is the new page ahead?
    right: 1
    reply: 16% − 15% = 1.
    slips:
    - t: 200
      note: Those are people. Turn both into %.
  - kind: number
    ask: What’s the low end of the range, in points?
    right: 0
    reply: 200 ÷ √40,000 = 1, and 1 − 1 = 0.
    slips:
    - t: 2
      note: That’s the high end.
    - t: 1
      note: That’s the give or take. Subtract it.
  - kind: choice
    ask: What do you decide?
    right:
    - Keep the old page
    wrong:
    - t: Switch, it’s ahead
      note: By 1 point. It could be 0 as well.
    - t: Test again until it wins
      note: Then you always win at some point.
    reply: With 40,000 visitors, you’d have seen a large gain.
  prompt: 'The test ran as agreed. Old page: 3,000 of 20,000 sign up. New page: 3,200 of 20,000. Give or take 200
    ÷ √(all visitors) points. It was agreed: switch only if the gain is 1 or more, **even at the low end**.'
  reference_answer: '1 points, give or take 1: from 0 to 2.'
  difficulty: 4
  case_of: is-the-gain-real
- key: is-it-worth-it
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Calculate with the low end. Then you won’t be disappointed.
  - Share of the visitors, times what one sign-up is worth. Then compare with the cost.
  - 'Smaller case: 1% of 1,000 is 10. At \$5 each, that’s \$50.'
  parts:
  - kind: number
    ask: How many more sign-ups a month is that, at the low end?
    right: 300
    reply: 3% of 10,000 is 300.
    slips:
    - t: 3
      note: Those are points. Take that share of all visitors.
  - kind: number
    ask: What are those worth a month, in $?
    right: 1200
    reply: 300 × 4 = 1,200.
    slips:
    - t: 300
      note: Those are sign-ups. Multiply by what one is worth.
  - kind: choice
    ask: What do you tell the team?
    right:
    - Worth it, even at the low end
    wrong:
    - t: Not worth it, it costs money
      note: It brings more than twice as much.
    - t: Nobody can say, it’s only a range
      note: 'You can: even the worst end is enough.'
    reply: 1,200 against 500.
  prompt: The gain is **at least** 3 points. Sprout has 10,000 visitors a month, and a sign-up is worth \$4. Running
    the new page costs \$500 a month.
  reference_answer: 300 × \$4 = \$1,200 a month, against \$500.
  difficulty: 3
- key: is-it-worth-it-2
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Calculate with the low end. Then you won’t be disappointed.
  - Share of the visitors, times what one sign-up is worth. Then compare with the cost.
  - 'Smaller case: 1% of 1,000 is 10. At \$5 each, that’s \$50.'
  parts:
  - kind: number
    ask: How many more sign-ups a month is that, at the low end?
    right: 80
    reply: 1% of 8,000 is 80.
    slips:
    - t: 1
      note: Those are points. Take that share of all visitors.
  - kind: number
    ask: What are those worth a month, in $?
    right: 400
    reply: 80 × 5 = 400.
    slips:
    - t: 80
      note: Those are sign-ups. Multiply by what one is worth.
  - kind: choice
    ask: What do you tell the team?
    right:
    - At the low end, it loses money
    wrong:
    - t: Worth it, a win is a win
      note: It costs \$900 and may bring only \$400.
    - t: It loses money for sure
      note: With 3 points, it would bring $1,200.
    reply: 400 against 900. Ask whether you’d take the risk.
  prompt: The gain is **at least** 1 point. Sprout has 8,000 visitors a month, and a sign-up is worth \$5. Running
    the new page costs \$900 a month.
  reference_answer: 80 × \$5 = \$400 a month, against \$900.
  difficulty: 3
  case_of: is-it-worth-it
- key: is-it-worth-it-3
  concept: expected-value
  kind: check
  dimension: application
  format: steps
  solved:
  - Calculate with the low end. Then you won’t be disappointed.
  - Share of the visitors, times what one sign-up is worth. Then compare with the cost.
  - 'Smaller case: 1% of 1,000 is 10. At \$5 each, that’s \$50.'
  parts:
  - kind: number
    ask: How many more sign-ups a month is that, at the low end?
    right: 1000
    reply: 2% of 50,000 is 1000.
    slips:
    - t: 2
      note: Those are points. Take that share of all visitors.
  - kind: number
    ask: What are those worth a month, in $?
    right: 3000
    reply: 1000 × 3 = 3,000.
    slips:
    - t: 1000
      note: Those are sign-ups. Multiply by what one is worth.
  - kind: choice
    ask: What do you tell the team?
    right:
    - Worth it, even at the low end
    wrong:
    - t: Not worth it, 2 points is tiny
      note: 2% of 50,000 is a lot.
    - t: Worth it only with 5 points
      note: Even 2 points bring three times the cost.
    reply: 3,000 against 1,000.
  prompt: The gain is **at least** 2 points. Sprout has 50,000 visitors a month, and a sign-up is worth \$3. Running
    the new page costs \$1,000 a month.
  reference_answer: 1000 × \$3 = \$3,000 a month, against \$1,000.
  difficulty: 3
  case_of: is-it-worth-it
- key: who-does-what
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to an AI:
    - Count sign-ups per page
    - Draw a chart of the range
    Keep it with a person:
    - Decide what gain is enough
  replies:
  - piece: Decide what gain is enough
    note: That’s about your money and your users, not about calculating.
  prompt: Who does what? An AI may help with anything you can check **quickly**.
  reference_answer: Hand over what’s quick to check. Keep what decides about people and money. And one person puts
    their name under it.
  difficulty: 2
- key: who-does-what-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to an AI:
    - Write a first draft of the message
    Keep it with a person:
    - Say whether the test was fair
    - Put a name under the decision
  replies:
  - piece: Put a name under the decision
    note: If it goes wrong, somebody has to answer for it. An AI can’t.
  prompt: Who does what? An AI may help with anything you can check **quickly**.
  reference_answer: Hand over what’s quick to check. Keep what decides about people and money. And one person puts
    their name under it.
  difficulty: 2
  case_of: who-does-what
- key: who-does-what-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to an AI:
    - Recalculate the range a second way
    - List what else changed in April
    Keep it with a person:
    - Stop the page if users complain
  replies:
  - piece: List what else changed in April
    note: A list is quickly checked. Which item matters, you decide.
  prompt: Who does what? An AI may help with anything you can check **quickly**.
  reference_answer: Hand over what’s quick to check. Keep what decides about people and money. And one person puts
    their name under it.
  difficulty: 2
  case_of: who-does-what
- key: three-sentences
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - A number, its range, a decision. One sentence each.
  - Cross out every sentence that says more than you saw.
  - 'Smaller case: “5 of 10 like it. It could be 2 or 8. We’ll ask 100 more.”'
  parts:
  - kind: choice
    ask: 'First sentence: what did you see?'
    right:
    - “15% signed up, before it was 10%.”
    wrong:
    - t: “The new page is a really huge success!”
      note: That’s cheering. Nobody can check it.
    - t: “The new page makes users happy.”
      note: You counted sign-ups, not happiness.
    reply: Two numbers that anybody can check.
  - kind: choice
    ask: 'Second sentence: how sure are you?'
    right:
    - “The gain is probably 3 to 7 points.”
    wrong:
    - t: “The gain is exactly 5 points.”
      note: It could be 3 or 7.
    - t: “It’s 95% certain that the gain is 5 points.”
      note: The range belongs to the method, and it’s a range.
    reply: With its range.
  - kind: choice
    ask: 'Third sentence: what now, and what would change your mind?'
    right:
    - “We switch, and go back if it’s below 2 in June.”
    wrong:
    - t: “We switch, and with that it’s settled for good now.”
      note: What if it doesn’t last? Say what would change your mind.
    - t: “Let’s see what everybody feels like doing.”
      note: You agreed on 2 points. They’re there.
    reply: A decision, and what would overturn it.
  prompt: 'Result: 10% signed up on the old page, 15% on the new one. Range: 3 to 7 points. Agreed: switch from
    2. Write to the team.'
  reference_answer: What you saw, how sure, what now.
  difficulty: 4
- key: three-sentences-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - A number, its range, a decision. One sentence each.
  - Cross out every sentence that says more than you saw.
  - 'Smaller case: “5 of 10 like it. It could be 2 or 8. We’ll ask 100 more.”'
  parts:
  - kind: choice
    ask: 'First sentence: what did you see?'
    right:
    - “23% signed up, before it was 20%.”
    wrong:
    - t: “We nearly won, only a little is missing!”
      note: That’s a feeling, not what you saw.
    - t: “The new page has failed.”
      note: It’s ahead by 3 points.
    reply: Two numbers that anybody can check.
  - kind: choice
    ask: 'Second sentence: how sure are you?'
    right:
    - “The gain could be as small as 1.”
    wrong:
    - t: “The gain is certainly above 2 points.”
      note: The range starts at 1.
    - t: “There’s no gain at all.”
      note: Then 0 would be in the range.
    reply: The low end decides here, so say it.
  - kind: choice
    ask: 'Third sentence: what now, and what would change your mind?'
    right:
    - “We test on, with 40,000 visitors, until May 31.”
    wrong:
    - t: “We test on every day until the new page has clearly won.”
      note: Then you stop at a lucky moment.
    - t: “We switch, 3 is more than 2.”
      note: Agreed was the low end.
    reply: With a number and a day, fixed beforehand.
  prompt: 'Result: 20% on the old page, 23% on the new one. Range: 1 to 5 points. Agreed: switch from 2. Write to
    the team.'
  reference_answer: What you saw, how sure, what now.
  difficulty: 4
  case_of: three-sentences
- key: three-sentences-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  solved:
  - A number, its range, a decision. One sentence each.
  - Cross out every sentence that says more than you saw.
  - 'Smaller case: “5 of 10 like it. It could be 2 or 8. We’ll ask 100 more.”'
  parts:
  - kind: choice
    ask: 'First sentence: what did you see?'
    right:
    - “16% signed up, before it was 15%.”
    wrong:
    - t: “The new page wins by one whole point!”
      note: “Wins” is already a verdict. And it could be 0.
    - t: “Nobody likes the new page.”
      note: 16% signed up.
    reply: Two numbers that anybody can check.
  - kind: choice
    ask: 'Second sentence: how sure are you?'
    right:
    - “That’s between no gain and 2 points.”
    wrong:
    - t: “That proves there’s no gain.”
      note: It could be 2. You just can’t tell.
    - t: “It’s too close, so we know nothing at all.”
      note: You know that it isn’t 5.
    reply: A small range is knowledge, too.
  - kind: choice
    ask: 'Third sentence: what now, and what would change your mind?'
    right:
    - “We keep the old page. A new idea gets a new test.”
    wrong:
    - t: “We switch, it can’t hurt.”
      note: Switching costs time, and it may bring nothing.
    - t: “We test on and look each day until the gain is 2 points.”
      note: Then you stop at a lucky moment.
    reply: Clear, and it says how it goes on.
  prompt: 'Result: 15% on the old page, 16% on the new one. Range: 0 to 2 points. Agreed: switch from 1. Write to
    the team.'
  reference_answer: What you saw, how sure, what now.
  difficulty: 4
  case_of: three-sentences
- key: page-stop-1
  concept: stopping-early
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: We decide on day 14, as agreed
    correct: true
  - text: Yes, right now, before the lead is gone
    note: If it can vanish, it wasn’t real.
  - text: We stop, because it’s unfair
    note: Looking isn’t unfair. Stopping is the trouble.
  prompt: 'Day 4 of 14: the new page is far ahead. Your boss wants to switch right now. What do you answer?'
  reference_answer: Early leads are often luck.
  difficulty: 3
- key: page-stop-2
  concept: stopping-early
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The new page is broken for some users
    correct: true
  - text: The new page is clearly far ahead today
    note: That’s the lucky morning again.
  - text: The new page is behind today
    note: That’s an unlucky morning. Same mistake.
  prompt: You may end a test early for one reason. Which one?
  reference_answer: Errors, not wins.
  difficulty: 3
- key: page-range-1
  concept: confidence-intervals
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 2
  tolerance: 0
  unit: points
  prompt: 30% on the old page, 36% on the new one, with 1,250 visitors each. Give or take 200 ÷ √(all visitors).
    What’s the low end, in points?
  reference_answer: Root of 2,500 is 50, so give or take 4. 6 − 4.
  difficulty: 2
- key: page-range-2
  concept: confidence-intervals
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Switch:
    - 3 to 6
    Keep the old one:
    - −1 to 1
    More visitors:
    - 1 to 7
  replies:
  - piece: 1 to 7
    note: It could be 1, and it could be 7.
  prompt: 'Agreed: switch if the gain is at least 2 points, even at the low end. What do these ranges say?'
  reference_answer: Low end above 2, high end below 2, or in between.
  difficulty: 3
- key: page-worth-1
  concept: expected-value
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1200
  tolerance: 0
  unit: $
  prompt: At least 2 points more, 6,000 visitors a month, \$10 per sign-up. What is that worth a month, at the low
    end, in \$?
  reference_answer: 120 sign-ups × $10.
  difficulty: 2
- key: page-worth-2
  concept: expected-value
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It’s real, but not worth it
    correct: true
  - text: Certain is certain, let’s do it
    note: What else could the team do in three months?
  - text: Then it’s certainly luck
    note: Small doesn’t mean luck.
  prompt: A gain is certain, but only 0.1 points. Going over takes your team three months. What do you say?
  reference_answer: Real isn’t the same as worth it.
  difficulty: 3
- key: page-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: 18% signed up, before it was {{14%}}. The gain is probably {{2 to 6}} points. We switch, and {{go back}}
    if complaints double.
  decoys:
  - 5%
  - exactly 4
  - celebrate
  prompt: Your message to the team. Fill in the three sentences.
  reference_answer: Seen, how sure, what now.
  difficulty: 1
- key: page-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  items:
  - Check whether a coin split the visitors
  - Recalculate one number yourself
  - Compare the low end with what was agreed
  - Put your name under the decision
  prompt: 'An AI has evaluated the test and says: “Switch!” Put your work in order.'
  reference_answer: Fair? Right? Enough? Then your name.
  difficulty: 3
---

## Your name goes under it {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: stopping-early -->
<!-- short -->

For months, Sprout has worked on a new sign-up page. Now somebody writes: “It won!” Tomorrow, everybody will see it, or nobody. You decide.

Five steps, in the order you’d do them for real.

### 1. Was the test fair?
<!-- task: before-you-believe-it -->

### 2. How large is the gain?
<!-- task: is-the-gain-real -->

### 3. Is it worth it?
<!-- task: is-it-worth-it -->

### 4. Who does what?
<!-- task: who-does-what -->

### 5. Write to the team
<!-- task: three-sentences -->

### You’ve made it
You began with a deck of cards and dice. Now you can tell a team what’s true, how sure it is, and what would change your mind. **Few people** can do that, and everybody needs it.

Take it with you: next time somebody shows you a number, ask how many **chances** luck had.

## The whole path in one decision {#full-1}
<!-- locator: Full text -->

**Was it fair?** Chance decides who sees which page. The end is fixed beforehand. There is one question. If one of these is missing, don’t calculate any further. No calculation repairs an unfair test.

**How large, and how sure?** A lead alone says little. Give the range: lead, give or take 200 ÷ √(all visitors) points. It’s a rough rule for two groups of equal size, on the safe side. Compare the low end with what you agreed on beforehand.

**Is it worth it?** A gain can be real and still too small. Calculate with the low end, and compare with what it costs.

**Who does what?** An AI counts, draws, recalculates and drafts. You can check all that quickly. What gain is enough, whether the test was fair and whether the page goes live, a person decides, and one person signs.

**Three sentences.** What we saw. How sure we are. What we’re doing, and what would change our minds. If you can’t write the third one, you haven’t decided yet.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How not to run an A/B test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) by Evan Miller.
- [Introduction to Modern Statistics](https://openintro.org/book/ims) a free textbook from OpenIntro, if you want to go on.
