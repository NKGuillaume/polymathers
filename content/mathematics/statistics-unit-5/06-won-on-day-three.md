---
slug: won-on-day-three
title: Won on day three, gone by day fourteen
objectives:
- Find out how many chances luck had
- Write rules that don’t let luck in
concepts:
- claim-and-evidence
exercises:
- key: gone-by-day-fourteen
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'plan: 14 days, 8,000 visitors'
  - day 3    +8 points   p = 4%
  - day 3    “we have a winner!”
  - day 9    +2 points   p = 46%
  - day 14   0 points    p = 95%
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: a runner leads after 100 of 1,500 meters. Nobody hands out medals there.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - They cheered at a lucky moment
    wrong:
    - t: The button wore off after a few days
      note: Possible. But on day 3, luck alone often looks like this.
    - t: Somebody broke the button
      note: Nothing here says so. It’s as good as the old one.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line calls the result too early?
    reply: The plan said day 14.
    isLog: true
  - kind: number
    ask: Visitors come evenly. How many had been there by day 3? Round to a whole number.
    right: 1714
    reply: 8,000 ÷ 14 × 3 ≈ 1,714. Less than a quarter of what was planned.
    slips:
    - t: 8000
      note: That’s all 14 days.
    - t: 571
      note: That’s one day.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - New people, and again it fades after day 3
    wrong:
    - t: The button wins on day 3 of another test
      note: Luck does that every now and then.
    - t: The team is sure that it worked
      note: Being sure isn’t data.
    reply: Then it isn’t luck. The button really wears off.
  prompt: The new button “won” on day three, and the team celebrated. By day fourteen, the win is gone.
  reference_answer: On day 3, with 1,714 of 8,000 visitors, luck had a good moment. The plan said day 14, and there
    it’s 0.
  difficulty: 4
- key: gone-by-day-fourteen-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 40 subject lines tested
  - 'limit for luck: 5% each'
  - 'line 17: +6 points, p = 3%'
  - '38 lines: no difference'
  - '1 line: clearly worse'
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: ten people throw a dice. Somebody gets a six and calls it talent.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - With 40 tries, luck wins somewhere
    wrong:
    - t: Line 17 was sent at the wrong time
      note: First ask whether it ever was better.
    - t: The AI calculated wrongly
      note: The numbers can all be right.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line says how many tries there were?
    reply: 40 chances.
    isLog: true
  - kind: number
    ask: How many lucky results do you expect among 40 lines that do nothing?
    right: 2
    reply: 5% of 40 is 2. One up, one down, just as luck does it.
    slips:
    - t: 5
      note: 5% of 40.
    - t: 1
      note: Two results came below 5% here, one up, one down.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Line 17 wins again, tested alone
    wrong:
    - t: Line 17 is still at 3%
      note: Same data, same luck.
    - t: Another line wins with 40 new ones
      note: That’s what luck does.
    reply: Then it’s really better.
  prompt: An AI tested subject lines. Line 17 “won” clearly, and everybody got it. It opens no better than the old
    one.
  reference_answer: 40 tries, and about 2 lucky ones to be expected. Line 17 was one of them.
  difficulty: 4
  case_of: gone-by-day-fourteen
- key: gone-by-day-fourteen-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'first study: 24 people'
  - 'fewer colds: 41 points'
  - p = 4%
  - 'later studies: 3,000 people'
  - 'fewer colds: 0 to 2 points'
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: you ask 3 people, all 3 say yes. 100%! You ask 300, and it’s 51%.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - The small study was lucky, and loud
    wrong:
    - t: The juice got weaker over the years
      note: Nothing here says so. Look at who was asked.
    - t: The later studies were sloppy
      note: With 3,000 people, they’re much more exact.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line says how small the first study was?
    reply: 24 people.
    isLog: true
  - kind: number
    ask: How many times as many people were in the later studies?
    right: 125
    reply: 3,000 ÷ 24 = 125.
    slips:
    - t: 2976
      note: That’s how many more.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A large new study shows 30 points
    wrong:
    - t: Another study with 24 people wins
      note: Small ones are often loud.
    - t: People like the juice
      note: Liking isn’t fewer colds.
    reply: Then the three later ones missed something.
  prompt: 'A drugstore praises a juice: “Tested, fewer colds!” Three later studies find nothing.'
  reference_answer: With 24 people, only a huge, lucky result can ring. 3,000 people show 0 to 2 points.
  difficulty: 4
  case_of: gone-by-day-fourteen
- key: rules-for-next-time
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  one question per test
  - 2  work out the number of visitors
  - 3  stop as soon as p is below 5%
  - 4  watch for errors every day
  solved:
  - Which rule makes the end depend on a good moment?
  - Fix number, day and question before the start.
  - 'Smaller case: a race has a finish line, and it’s there before the start.'
  parts:
  - kind: line
    ask: Which rule lets luck in?
    right: 3
    miss: Which rule waits for a good moment?
    reply: With rule 3, every lucky morning is a win.
    isLog: true
  - kind: fix
    ask: Your new rule.
    text: 3  {{look on day 14, then decide}}
    tiles:
    - t: stop as soon as p is below 4%
      note: A little stricter, and still any morning counts.
    - t: go on until p is below 5%
      note: Then you always win at some point.
    reply: The day is fixed. Luck can’t choose it.
    typed: []
    slips: []
  - kind: order
    ask: Put the next test in order.
    right:
    - Work out how many visitors you need
    - Write down the day of the decision
    - Run the test, watch for errors
    - Decide on that day
    wrong: []
    slips: []
    reply: Number, day, run, decide.
  prompt: The team wants rules so that this doesn’t happen again. One of them lets luck in.
  reference_answer: Fix the day before the start. Look in between only for errors.
  difficulty: 4
- key: rules-for-next-time-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  test 40 lines against the old one
  - 2  5,000 people per line
  - 3  send out whatever is below 5%
  - 4  write down all 40 results
  solved:
  - Which rule makes the end depend on a good moment?
  - Fix number, day and question before the start.
  - 'Smaller case: ten people throw a dice. Whoever gets a six has to throw once more.'
  parts:
  - kind: line
    ask: Which rule lets luck in?
    right: 3
    miss: Which rule hands out prizes for luck?
    reply: With 40 lines, about 2 are below 5% by luck.
    isLog: true
  - kind: fix
    ask: Your new rule.
    text: 3  {{test the best line again, alone}}
    tiles:
    - t: send out the two best lines
      note: Two lucky ones, perhaps.
    - t: only tell us about the winners
      note: Then nobody can see how many tries there were.
    reply: Luck rarely wins twice.
    typed: []
    slips: []
  - kind: order
    ask: Put the next test in order.
    right:
    - Test all 40 lines once
    - Pick the best one
    - Test it alone with new people
    - Send it out if it wins again
    wrong: []
    slips: []
    reply: Search first, then check.
  prompt: An AI is to test subject lines from now on. One rule lets luck in.
  reference_answer: Searching is fine. But the winner has to win again, alone.
  difficulty: 4
  case_of: rules-for-next-time
- key: rules-for-next-time-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 1  draw lots for who gets the juice
  - 2  take as many people as show up
  - 3  count the colds of one winter
  - 4  print the range with the result
  solved:
  - Which rule makes the end depend on a good moment?
  - Fix number, day and question before the start.
  - 'Smaller case: to weigh a feather, you need fine scales, not good luck.'
  parts:
  - kind: line
    ask: Which rule lets luck in?
    right: 2
    miss: Which rule makes the study too small?
    reply: Then it’s 24 people again.
    isLog: true
  - kind: fix
    ask: Your new rule.
    text: 2  {{ask enough people to see 5 points}}
    tiles:
    - t: ask until the juice wins
      note: That’s stopping at a lucky moment.
    - t: ask 24 people, like last time
      note: With 24, only luck rings.
    reply: First the size that matters, then the number of people.
    typed: []
    slips: []
  - kind: order
    ask: Put the next test in order.
    right:
    - Say how many fewer colds would matter
    - Work out how many people that takes
    - Draw lots and wait for one winter
    - Print result and range
    wrong: []
    slips: []
    reply: What matters, how many, run, report.
  prompt: A drugstore wants rules for its studies. One of them lets luck in.
  reference_answer: Decide on the number of people by what you want to see, not by who shows up.
  difficulty: 4
  case_of: rules-for-next-time
- key: melt-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: On day 3, only {{few}} visitors had come. We stopped at a {{lucky}} moment. With {{more}} visitors, the
    truth shows.
  decoys:
  - all
  - planned
  - fewer
  prompt: “The win just melted away, strange!” Explain it to your team.
  reference_answer: An early win is mostly luck on few visitors.
  difficulty: 1
- key: melt-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  groups:
    Many looks:
    - Stopped on the first good morning
    Many questions:
    - Best of 30 versions
    Few people:
    - Only 15 had been tested
  replies:
  - piece: Best of 30 versions
    note: 30 tries, one lucky.
  prompt: A win is gone when tested again. What had given luck its chance?
  reference_answer: Many looks, many questions, few people.
  difficulty: 3
- key: melt-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: A test needs 6,000 visitors and gets 500 a day. The team stops on day 3. What share of the plan is that,
    in %?
  reference_answer: 1,500 of 6,000.
  difficulty: 2
- key: melt-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Luck at first:
    - The first test had 20 people
    Really changed:
    - It fades the same way in each new test
  replies:
  - piece: It fades the same way in each new test
    note: Luck doesn’t repeat a pattern.
  prompt: An effect shrinks when you test it again. What points to luck, and what to a real change?
  reference_answer: Luck was there only the first time.
  difficulty: 3
- key: melt-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: A good average, but not the best
    correct: true
  - text: The best, since 5 games show who’s good
    note: 5 games are day 3.
  - text: The worst, to make up for it
    note: Luck doesn’t pay back.
  prompt: After 5 games, a new player has the best average in the league. What do you expect at the end of the season?
  reference_answer: Few games, large swings.
  difficulty: 3
- key: melt-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  items:
  - Was this the day you had agreed on?
  - How many other things did you test?
  - How large is the gain, and its range?
  - Will it win again with new people?
  prompt: 'Your friend runs to you: “We have a winner!” Put your questions in order.'
  reference_answer: Agreed? How many? Then size, then again.
  difficulty: 2
---

## Cake on day three {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The new button was ahead by 8 points, and there was cake. On day fourteen, the lead is zero. The cake is gone, too.

What happened? Say it, show the line, and say what would change your mind.

<!-- task: gone-by-day-fourteen -->

<!-- task: rules-for-next-time -->

### Case closed
Luck needs **chances**: many looks, many questions, or few people. Whoever takes those away from it can have cake on day fourteen.

## Where did the win go? {#full-1}
<!-- locator: Full text -->

The plan was 14 days and 8,000 visitors. On day 3, with about 1,700 visitors, the new button was 8 points ahead, and p was at 4%. Somebody called out “We have a winner!”

With few visitors, the lead swings wildly. Whoever looks every morning sees a lucky moment sooner or later. Nine days later, luck had evened out. Nothing was paid back. Many new visitors simply outnumbered the lucky first ones.

Most vanished wins have one of three reasons. There were many looks, many questions, or few people. Each gives luck more chances.

The claim could be wrong. Perhaps people click on a new button because it’s new, and get used to it. You could tell by testing with new people: if the lead fades in the same way again, it wasn’t luck.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How not to run an A/B test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) by Evan Miller, on exactly this mistake.
