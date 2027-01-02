---
slug: checkpoint-bag-scanner
title: 'Checkpoint: An airport bag scanner'
objectives:
- Spot where luck gets its chances
- Say what an alarm is worth
concepts:
- false-alarms
- statistical-power
- many-tests
- stopping-early
- real-among-winners
- claim-and-evidence
exercises:
- key: knives-in-bags
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Knives and harmless bags are two piles.
  - Share of each pile on its own. Then think about the knob.
  - 'Smaller case: 100 bags, 10 with a knife, 9 found: 10% missed. 9 of 90 harmless ones: 10% false alarms.'
  parts:
  - kind: number
    ask: What share of the knives gets through, in %?
    right: 8
    reply: 4 of 50 is 8%.
    slips:
    - t: 92
      note: That’s what it found.
    - t: 4
      note: That’s the count. Out of 50.
  - kind: number
    ask: At what share of harmless bags does it ring, in %?
    right: 10
    reply: 95 of 950 is 10%.
    slips:
    - t: 95
      note: That’s the count. Out of 950.
  - kind: choice
    ask: The airport sets it to ring more easily. What happens?
    right:
    - Fewer knives missed, more false alarms
    wrong:
    - t: Fewer knives missed, fewer false alarms
      note: The knob trades. It doesn’t give presents.
    - t: More knives missed, longer queues
      note: It rings more easily. So fewer are missed.
    reply: More ringing, for knives and for water bottles.
  prompt: On a test day, 1,000 bags go through the scanner. 50 of them hold a hidden test knife. It rings at 46
    of these, and at 95 harmless bags.
  reference_answer: 'Missed: 4 of 50 is 8%. False alarms: 95 of 950 is 10%.'
  difficulty: 3
- key: knives-in-bags-2
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Knives and harmless bags are two piles.
  - Share of each pile on its own. Then think about the knob.
  - 'Smaller case: 100 bags, 10 with a knife, 9 found: 10% missed. 9 of 90 harmless ones: 10% false alarms.'
  parts:
  - kind: number
    ask: What share of the knives gets through, in %?
    right: 15
    reply: 30 of 200 is 15%.
    slips:
    - t: 85
      note: That’s what it found.
    - t: 30
      note: That’s the count. Out of 200.
  - kind: number
    ask: At what share of harmless bags does it ring, in %?
    right: 4
    reply: 20 of 500 is 4%.
    slips:
    - t: 20
      note: That’s the count. Out of 500.
  - kind: choice
    ask: The airport sets it to ring more easily. What happens?
    right:
    - Longer queues, fewer knives missed
    wrong:
    - t: Shorter queues, fewer knives missed
      note: More alarms mean more bags to open.
    - t: Nothing, a knife is a knife
      note: The scanner sees shadows, not knives.
    reply: Each alarm means opening a bag.
  prompt: On a test day, 700 bags go through the scanner. 200 of them hold a hidden test knife. It rings at 170
    of these, and at 20 harmless bags.
  reference_answer: 'Missed: 30 of 200 is 15%. False alarms: 20 of 500 is 4%.'
  difficulty: 3
  case_of: knives-in-bags
- key: knives-in-bags-3
  concept: false-alarms
  kind: check
  dimension: application
  format: steps
  solved:
  - Knives and harmless bags are two piles.
  - Share of each pile on its own. Then think about the knob.
  - 'Smaller case: 100 bags, 10 with a knife, 9 found: 10% missed. 9 of 90 harmless ones: 10% false alarms.'
  parts:
  - kind: number
    ask: What share of the knives gets through, in %?
    right: 25
    reply: 10 of 40 is 25%.
    slips:
    - t: 75
      note: That’s what it found.
    - t: 10
      note: That’s the count. Out of 40.
  - kind: number
    ask: At what share of harmless bags does it ring, in %?
    right: 3
    reply: 12 of 400 is 3%.
    slips:
    - t: 12
      note: That’s the count. Out of 400.
  - kind: choice
    ask: The airport sets it to ring more easily. What happens?
    right:
    - Both bars move, in opposite ways
    wrong:
    - t: Only the false alarms change
      note: It also rings at more knives.
    - t: Only the missed knives change
      note: It also rings at more harmless bags.
    reply: Fewer misses, more false alarms.
  prompt: On a test day, 440 bags go through the scanner. 40 of them hold a hidden test knife. It rings at 30 of
    these, and at 12 harmless bags.
  reference_answer: 'Missed: 10 of 40 is 25%. False alarms: 12 of 400 is 3%.'
  difficulty: 3
  case_of: knives-in-bags
- key: the-new-scanner
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What could this test have noticed?
  - Square the gain, divide 40,000 by it, compare with what you have.
  - 'Smaller case: gain 20: 40,000 ÷ 400 = 100 per scanner.'
  parts:
  - kind: number
    ask: How many test bags does each scanner need?
    right: 400
    reply: 40,000 ÷ 100 = 400.
    slips:
    - t: 4000
      note: Square the gain.
  - kind: choice
    ask: With 80 bags each, no difference shows. What do you say?
    right:
    - Too few bags to tell
    wrong:
    - t: The new one is no better
      note: With 80 in place of 400, 10 points mostly stay hidden.
    - t: The new one is worse
      note: Nothing was shown in either direction.
    reply: A fifth of what it takes.
  - kind: choice
    ask: How could you need fewer bags?
    right:
    - Look for a larger gain only
    wrong:
    - t: Send each bag through twice
      note: The same bag says the same thing twice.
    - t: Test at night
      note: The time doesn’t change luck.
    reply: Twice the gain takes a quarter of the bags.
  prompt: The old scanner finds 50% of knives, the new one supposedly 60%. You want to check that. Near 50%, you
    need 40,000 ÷ gain² test bags per scanner. You have 80.
  reference_answer: 'Gain 10: 400 per scanner.'
  difficulty: 3
- key: the-new-scanner-2
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What could this test have noticed?
  - Square the gain, divide 40,000 by it, compare with what you have.
  - 'Smaller case: gain 20: 40,000 ÷ 400 = 100 per scanner.'
  parts:
  - kind: number
    ask: How many test bags does each scanner need?
    right: 100
    reply: 40,000 ÷ 400 = 100.
    slips:
    - t: 2000
      note: Square the gain.
  - kind: choice
    ask: With 500 bags each, no difference shows. What do you say?
    right:
    - 20 points would have shown
    wrong:
    - t: Too few bags to tell
      note: 500 is five times what it takes.
    - t: Both find exactly as many knives
      note: A few points could still be hiding.
    reply: So the promise of 20 points is probably wrong.
  - kind: choice
    ask: How could you need fewer bags?
    right:
    - Look for a larger gain only
    wrong:
    - t: Send each bag through twice
      note: The same bag says the same thing twice.
    - t: Use smaller knives
      note: That makes it harder, not surer.
    reply: Twice the gain takes a quarter of the bags.
  prompt: The old scanner finds 45% of knives, the new one supposedly 65%. You want to check that. Near 50%, you
    need 40,000 ÷ gain² test bags per scanner. You have 500.
  reference_answer: 'Gain 20: 100 per scanner.'
  difficulty: 3
  case_of: the-new-scanner
- key: the-new-scanner-3
  concept: statistical-power
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What could this test have noticed?
  - Square the gain, divide 40,000 by it, compare with what you have.
  - 'Smaller case: gain 20: 40,000 ÷ 400 = 100 per scanner.'
  parts:
  - kind: number
    ask: How many test bags does each scanner need?
    right: 2500
    reply: 40,000 ÷ 16 = 2,500.
    slips:
    - t: 10000
      note: Square the gain.
  - kind: choice
    ask: With 300 bags each, no difference shows. What do you say?
    right:
    - Too few bags to tell
    wrong:
    - t: The 4 points aren’t true
      note: 300 in place of 2,500. You couldn’t have seen them.
    - t: The 4 points are proven
      note: Nothing was shown.
    reply: About an eighth of what it takes.
  - kind: choice
    ask: How could you need fewer bags?
    right:
    - Look for a larger gain only
    wrong:
    - t: Send each bag through twice
      note: The same bag says the same thing twice.
    - t: Ask the maker
      note: They’d say yes.
    reply: Twice the gain takes a quarter of the bags.
  prompt: The old scanner finds 52% of knives, the new one supposedly 56%. You want to check that. Near 50%, you
    need 40,000 ÷ gain² test bags per scanner. You have 300.
  reference_answer: 'Gain 4: 2,500 per scanner.'
  difficulty: 3
  case_of: the-new-scanner
- key: the-worst-lane
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - lane 2    p = 4%
  - lane 5    p = 0.3%
  - lane 8    p = 2%
  - the rest   above 10%
  solved:
  - Many lanes, many chances for luck.
  - Share the 5% among the lanes. Then compare.
  - 'Smaller case: 2 lanes: 2.5% each. p = 3% doesn’t count.'
  parts:
  - kind: number
    ask: From which p-value on does a single lane count, in %?
    right: 0.5
    reply: 5 ÷ 10 = 0.5.
    slips:
    - t: 5
      note: That’s for all lanes together.
  - kind: line
    ask: Which lane counts?
    right: 2
    miss: Compare each one with the stricter limit.
    reply: The only one below the limit.
    isLog: true
  - kind: choice
    ask: What happens to this lane?
    right:
    - Measure it again, on its own
    wrong:
    - t: Close it today, it’s clearly worse
      note: One test, and the best of ten. Check first.
    - t: Nothing, it’s only one lane
      note: 0.3% is below the limit. Worth a look.
    reply: If it’s really worse, it’ll show again.
  prompt: 'The airport compares 10 lanes with the average: is one of them worse? It agreed on 5% for all lanes together.'
  reference_answer: 5 ÷ 10 = 0.5% per lane.
  difficulty: 3
- key: the-worst-lane-2
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - lane 3    p = 1%
  - lane 11   p = 3%
  - lane 16   p = 0.9%
  - the rest   above 5%
  solved:
  - Many lanes, many chances for luck.
  - Share the 5% among the lanes. Then compare.
  - 'Smaller case: 2 lanes: 2.5% each. p = 3% doesn’t count.'
  parts:
  - kind: number
    ask: From which p-value on does a single lane count, in %?
    right: 0.25
    reply: 5 ÷ 20 = 0.25.
    slips:
    - t: 5
      note: That’s for all lanes together.
  - kind: number
    ask: How many lanes count?
    right: 0
    reply: None of them is below 0.25%.
    slips:
    - t: 3
      note: They’re below 5%. But that’s for all lanes together.
    - t: 1
      note: 0.9% is above 0.25%.
  - kind: choice
    ask: The boss wants to replace the worst lane. Your answer?
    right:
    - No lane stands out from luck
    wrong:
    - t: Replace lane 16, it has the lowest p
      note: In 20 lanes, 0.9% comes up by luck quite often.
    - t: Replace all three below 5%
      note: Among 20 lanes, about one is there by luck.
    reply: With 20 lanes, somebody always has to be last.
  prompt: 'The airport compares 20 lanes with the average: is one of them worse? It agreed on 5% for all lanes together.'
  reference_answer: 5 ÷ 20 = 0.25% per lane.
  difficulty: 3
  case_of: the-worst-lane
- key: the-worst-lane-3
  concept: many-tests
  kind: check
  dimension: application
  format: steps
  code:
  - lane A    p = 30%
  - lane B    p = 62%
  - lane C    p = 2%
  - lane D    p = 1%
  solved:
  - Many lanes, many chances for luck.
  - Share the 5% among the lanes. Then compare.
  - 'Smaller case: 2 lanes: 2.5% each. p = 3% doesn’t count.'
  parts:
  - kind: number
    ask: From which p-value on does a single lane count, in %?
    right: 1.25
    reply: 5 ÷ 4 = 1.25.
    slips:
    - t: 5
      note: That’s for all lanes together.
  - kind: line
    ask: Which lane counts?
    right: 4
    miss: Compare each one with the stricter limit.
    reply: The only one below the limit.
    isLog: true
  - kind: choice
    ask: What happens to this lane?
    right:
    - Measure it again, on its own
    wrong:
    - t: Close both C and D today
      note: C is above the limit. And D needs a second look first.
    - t: Nothing, 1% is a lot
      note: It’s below 1.25%.
    reply: If it’s really worse, it’ll show again.
  prompt: 'The airport compares 4 lanes with the average: is one of them worse? It agreed on 5% for all lanes together.'
  reference_answer: 5 ÷ 4 = 1.25% per lane.
  difficulty: 3
  case_of: the-worst-lane
- key: trial-at-gate-nine
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - day 6    faster by 9 s   p = 3%
  - day 6    “order 40 belts!”
  - day 20   faster by 2 s   p = 37%
  - day 30   faster by 1 s   p = 64%
  solved:
  - Which day was agreed?
  - Look only at that line, and count how many looks there were.
  - 'Smaller case: plan: 10 days. Day 2 is at 3%, day 10 at 60%. Day 10 counts.'
  parts:
  - kind: line
    ask: Where does somebody call it too early?
    right: 2
    miss: Look for the decision before the agreed day.
    reply: That wasn’t the agreed day.
    isLog: true
  - kind: choice
    ask: What does the agreed day say?
    right:
    - Luck can explain the second
    wrong:
    - t: The belt is faster by 9 seconds
      note: On day 6. It melted afterward.
    - t: The belt gets slower each day
      note: The belt stays the same. Luck evens out.
    reply: 64% is everyday luck.
  - kind: number
    ask: A belt costs \$7,000. What would the order from day 6 have cost, in \$?
    right: 280000
    reply: 40 × 7,000 = 280,000, for 1 second that may be luck.
    slips:
    - t: 7000
      note: He wanted 40.
  prompt: 'Gate 9 tries a faster belt. Agreed: 30 days, then decide. The manager looks every day.'
  reference_answer: 'The agreed day counts: p = 64%.'
  difficulty: 3
- key: trial-at-gate-nine-2
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - week 2   −4 min   p = 2%
  - week 3   “put it up everywhere!”
  - week 8   −3 min   p = 3%
  - week 12  −3 min   p = 0.4%
  solved:
  - Which day was agreed?
  - Look only at that line, and count how many looks there were.
  - 'Smaller case: plan: 10 days. Day 2 is at 3%, day 10 at 60%. Day 10 counts.'
  parts:
  - kind: line
    ask: Where does somebody call it too early?
    right: 2
    miss: Look for the decision before the agreed day.
    reply: That wasn’t the agreed day.
    isLog: true
  - kind: choice
    ask: What does the agreed day say?
    right:
    - Luck explains it badly
    wrong:
    - t: Luck can explain it
      note: 0.4% is rare, and it’s the agreed week.
    - t: It doesn’t count, somebody peeked
      note: Peeking does no harm if you still decide on the agreed day.
    reply: 0.4% on the agreed week.
  - kind: number
    ask: How many weeks too early was the call?
    right: 9
    reply: 12 − 3 = 9. This time it went well.
    slips:
    - t: 3
      note: 'That’s when it came. Agreed: 12.'
  prompt: 'A new sign is to shorten queues. Agreed: 12 weeks. Somebody looks every week.'
  reference_answer: 'The agreed day counts: p = 0.4%.'
  difficulty: 3
  case_of: trial-at-gate-nine
- key: trial-at-gate-nine-3
  concept: stopping-early
  kind: check
  dimension: application
  format: steps
  code:
  - 10 bags   dogs ahead by 3
  - 10 bags   “dogs win, stop!”
  - 30 bags   dogs ahead by 1
  - 50 bags   even       p = 100%
  solved:
  - Which day was agreed?
  - Look only at that line, and count how many looks there were.
  - 'Smaller case: plan: 10 days. Day 2 is at 3%, day 10 at 60%. Day 10 counts.'
  parts:
  - kind: line
    ask: Where does somebody call it too early?
    right: 2
    miss: Look for the decision before the agreed day.
    reply: That wasn’t the agreed day.
    isLog: true
  - kind: choice
    ask: What does the agreed day say?
    right:
    - No difference showed
    wrong:
    - t: Dogs are better
      note: After 10 bags. After 50 it’s even.
    - t: Scanners are better
      note: It’s even after 50.
    reply: Even, after all bags.
  - kind: number
    ask: After what share of the bags did somebody call “stop”, in %?
    right: 20
    reply: 10 of 50 is 20%.
    slips:
    - t: 10
      note: That’s the number of bags. Out of 50.
  prompt: 'Dogs or scanners? Agreed: 50 test bags. Somebody counts after each ten.'
  reference_answer: 'The agreed day counts: p = 100%.'
  difficulty: 3
  case_of: trial-at-gate-nine
- key: it-rings
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Nearly all bags are harmless. What does that mean for the alarms?
  - Count right alarms and false ones. Then the share.
  - 'Smaller case: 100 bags, 2 bad, both found. 10% of 98 is about 10 false. 2 of 12 alarms are right.'
  parts:
  - kind: number
    ask: How many false alarms a day?
    right: 200
    reply: 2% of 10,000 is 200.
    slips:
    - t: 2
      note: 'Only harmless bags can ring falsely: 10,000.'
  - kind: number
    ask: It rings. What’s the chance that something forbidden is inside, in %? Round to one decimal.
    right: 4.3
    reply: 9 of 209 is 4.3%.
    slips:
    - t: 98
      note: The 2% are of harmless bags, not of alarms.
    - t: 90
      note: That’s how many forbidden ones are found.
  - kind: choice
    ask: What do you do when it rings?
    right:
    - Look inside, calmly
    wrong:
    - t: Call the police at once
      note: More than 95 of 100 alarms are false.
    - t: Ignore it, it’s nearly always false
      note: Then you’d miss the real ones as well.
    reply: Most alarms are false. Looking inside is the second test.
  prompt: 10,010 bags a day, 10 of them with something forbidden. The scanner finds 90% of these, and rings falsely
    at 2% of the others.
  reference_answer: 9 + 200 alarms, 4.3% of them right.
  difficulty: 4
- key: it-rings-2
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Nearly all bags are harmless. What does that mean for the alarms?
  - Count right alarms and false ones. Then the share.
  - 'Smaller case: 100 bags, 2 bad, both found. 10% of 98 is about 10 false. 2 of 12 alarms are right.'
  parts:
  - kind: number
    ask: How many false alarms a day?
    right: 250
    reply: 5% of 5,000 is 250.
    slips:
    - t: 251
      note: 'Only harmless bags can ring falsely: 5,000.'
  - kind: number
    ask: It rings. What’s the chance that something forbidden is inside, in %? Round to one decimal.
    right: 7.1
    reply: 19 of 269 is 7.1%.
    slips:
    - t: 95
      note: That’s how many forbidden ones are found.
  - kind: choice
    ask: What do you do when it rings?
    right:
    - Look inside, calmly
    wrong:
    - t: Arrest the person
      note: About 93 of 100 alarms are false.
    - t: Switch the scanner off
      note: 19 of 20 forbidden things would get through.
    reply: An alarm is a reason to look, not a verdict.
  prompt: 5,020 bags a day, 20 of them with something forbidden. The scanner finds 95% of these, and rings falsely
    at 5% of the others.
  reference_answer: 19 + 250 alarms, 7.1% of them right.
  difficulty: 4
  case_of: it-rings
- key: it-rings-3
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Nearly all bags are harmless. What does that mean for the alarms?
  - Count right alarms and false ones. Then the share.
  - 'Smaller case: 100 bags, 2 bad, both found. 10% of 98 is about 10 false. 2 of 12 alarms are right.'
  parts:
  - kind: number
    ask: How many false alarms a day?
    right: 80
    reply: 4% of 2,000 is 80.
    slips:
    - t: 84
      note: 'Only harmless bags can ring falsely: 2,000.'
  - kind: number
    ask: It rings. What’s the chance that something forbidden is inside, in %? Round to one decimal.
    right: 50
    reply: 80 of 160 is 50%.
    slips:
    - t: 96
      note: The 4% are of harmless bags, not of alarms.
    - t: 80
      note: That’s how many forbidden ones are found.
  - kind: choice
    ask: What do you do when it rings?
    right:
    - Look inside, every second time there’s something
    wrong:
    - t: Arrest the person, the scanner has found something
      note: Half of the alarms are false.
    - t: Let them go on, it’s probably wrong
      note: In half of the cases, it’s right.
    reply: More forbidden things, so more right alarms.
  prompt: 2,100 bags a day, 100 of them with something forbidden. The scanner finds 80% of these, and rings falsely
    at 4% of the others.
  reference_answer: 80 + 80 alarms, 50% of them right.
  difficulty: 4
  case_of: it-rings
- key: the-miracle-scanner
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - tested at 25 airports
  - 'best airport: 30% more finds'
  - 'there: p = 3%'
  - “30% more finds, proven!”
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: ten children throw three balls. The best one hits three times, and is on the poster.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - They show you the luckiest airport
    wrong:
    - t: Your airport uses it the wrong way
      note: Perhaps. But look at how many were tested.
    - t: The maker made up the numbers
      note: They don’t have to. 25 tries are enough.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line says how many tries there were?
    reply: 25 chances for luck.
    isLog: true
  - kind: number
    ask: How many of 25 airports do you expect below 4% by luck alone?
    right: 1
    reply: 4% of 25 is 1. And that’s the one in the leaflet.
    slips:
    - t: 25
      note: 4% of 25.
    - t: 4
      note: That’s the percentage.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - All 25 airports together show more finds
    wrong:
    - t: The best airport prints its numbers once more
      note: Printing them again isn’t testing again.
    - t: Another airport buys one
      note: Buying isn’t finding.
    reply: Then it’s better, and you have another problem.
  prompt: 'A maker sells a “miracle scanner”. At your airport, it’s no better than the old one. The leaflet says:'
  reference_answer: The best of 25, at p = 3%, is what luck does. Ask for the other 24.
  difficulty: 4
- key: the-miracle-scanner-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 8 people took the course
  - 'next morning: 20 bags each'
  - 'knives found: 60%, before 30%'
  - 'since then: 900 bags each'
  - 'knives found: 31%'
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: after one lesson somebody hits the bull’s eye. Wait for lesson ten.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - One morning with few bags proves little
    wrong:
    - t: People forgot everything in a year
      note: Possible. But did they ever know it?
    - t: The bags have got more difficult
      note: Nothing here says so.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line says how little was tested at first?
    reply: 20 bags each.
    isLog: true
  - kind: number
    ask: How many bags did all 8 check that morning?
    right: 160
    reply: 8 × 20 = 160. Since then, it was 7,200.
    slips:
    - t: 20
      note: That’s per person.
    - t: 7200
      note: That’s what came afterward.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Each new course shows 60% first, later 31%
    wrong:
    - t: The 8 people liked the training
      note: Liking isn’t finding.
    - t: Another 8 get to 50% on their first morning
      note: Small groups swing.
    reply: Then it works at first, and it’s forgotten.
  prompt: 'Security staff took a one-day course. The boss wrote: “They find twice as many knives now!” Today nobody
    can see a difference. His notes:'
  reference_answer: 160 bags on the first morning, 7,200 since. Trust the large number.
  difficulty: 4
  case_of: the-miracle-scanner
- key: the-miracle-scanner-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'plan: 8 weeks'
  - looked at p every evening
  - 'stopped in week 2: p = 4.8%'
  - 'saved: 6 minutes'
  solved:
  - How many chances did luck get here? Count looks, questions and tries.
  - Compare the day they stopped with the day that was agreed.
  - 'Smaller case: best of one, best of three, best of five, until you’re ahead.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - They stopped on a lucky evening
    wrong:
    - t: Passengers can’t read a clock
      note: Perhaps 6 minutes never were there.
    - t: The app broke in week 3
      note: Nobody looked in week 3.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line doesn’t fit the plan?
    reply: Week 2 of 8.
    isLog: true
  - kind: number
    ask: How many evenings had they looked by the end of week 2?
    right: 14
    reply: 2 × 7 = 14 chances for a lucky evening.
    slips:
    - t: 2
      note: That’s weeks.
    - t: 1
      note: Every evening.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - A full 8 weeks also show 6 minutes
    wrong:
    - t: Somebody saved 20 minutes once
      note: One passenger isn’t the average.
    - t: p was even lower on another evening
      note: One more lucky evening.
    reply: Then it works, and passengers just don’t notice.
  prompt: 'A queue app “saves 6 minutes”. Passengers don’t notice. The maker’s notes:'
  reference_answer: 14 looks, and a stop at 4.8%. One look was agreed, after 8 weeks.
  difficulty: 4
  case_of: the-miracle-scanner
- key: bags-alarm-1
  concept: false-alarms
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 12
  tolerance: 0
  unit: knives
  prompt: The scanner misses 1 of 25 knives. Out of 300 knives, how many get through?
  reference_answer: 4% of 300.
  difficulty: 2
- key: bags-alarm-2
  concept: false-alarms
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How many more knives get through then?
    correct: true
  - text: Why not from Sunday on?
    note: The day doesn’t matter.
  - text: Will the queues at the gate get longer?
    note: Fewer alarms make them shorter. Look at the other mistake.
  prompt: 'To please passengers, an airport promises: “Half as many false alarms from Monday on.” Same machines.
    What do you ask?'
  reference_answer: With the same machines, somebody pays for it.
  difficulty: 3
- key: bags-power-1
  concept: statistical-power
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1250
  tolerance: 0
  unit: bags
  prompt: 'A gain of 8 points near 50%: 40,000 ÷ gain² per scanner. How many test bags do both scanners need together?'
  reference_answer: 625 each.
  difficulty: 2
- key: bags-power-2
  concept: statistical-power
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    More often:
    - 500 test bags in place of 50
    - A scanner that’s very weak
    Less often:
    - Agreeing on 1% for luck
  replies:
  - piece: A scanner that’s very weak
    note: Large differences stand out early.
  prompt: An inspector tests the scanners. What makes the test find a weak scanner more often?
  reference_answer: More bags, larger differences.
  difficulty: 3
- key: bags-many-1
  concept: many-tests
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 3
  tolerance: 0
  unit: airports
  prompt: 30 airports test a new dog food for sniffer dogs. It does nothing. Each test rings falsely in 10% of cases.
    How many airports report a success?
  reference_answer: 10% of 30.
  difficulty: 2
- key: bags-many-2
  concept: many-tests
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How many groups did you look at?
    correct: true
  - text: Then we need more rain
    note: First find out whether it’s more than luck.
  - text: Rain makes knives shine
    note: A story can be found for anything.
  prompt: “On Thursdays, in lane 4, with rain, we find more knives!” What do you think?
  reference_answer: Weekday, lane and weather make many small groups.
  difficulty: 3
- key: bags-stop-1
  concept: stopping-early
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - Say which difference would matter
  - Work out how many bags that takes
  - Run all of them, whatever it looks like
  - Decide on the last day
  prompt: You’re in charge of a fair trial of two scanners. Put the steps in order.
  reference_answer: Number and day first, verdict last.
  difficulty: 2
- key: bags-stop-2
  concept: stopping-early
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: You only extend when you don’t like the result
    correct: true
  - text: A week is far too short, better take two of them
    note: 'However long: you’d go on until it says yes.'
  - text: Nothing, more data is always good
    note: More data is good if it was agreed. Here it depends on the result.
  prompt: A trial is at 7% on the agreed day. “Let’s add another week, then it’ll surely drop below 5%.” What’s
    wrong with that?
  reference_answer: Nobody would add a week at 4%.
  difficulty: 3
- key: bags-real-1
  concept: real-among-winners
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 19
  tolerance: 0
  unit: alarms
  prompt: An alarm is right in 10% of cases. A second, separate check throws out 9 of 10 false alarms and keeps
    all the right ones. Of 100 alarms, how many are left?
  reference_answer: 10 right ones and 9 of the 90 false ones.
  difficulty: 2
- key: bags-real-2
  concept: real-among-winners
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Often right:
    - A bag the dog has already barked at
    Mostly false:
    - Any bag on a quiet Tuesday
    - A baby’s toy bag
  replies:
  - piece: A bag the dog has already barked at
    note: After the bark, something’s in there much more often.
  prompt: Where is an alarm most likely right?
  reference_answer: Where forbidden things are common.
  difficulty: 3
- key: bags-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: Please send me {{all 25}} results. Then let’s test at {{our}} airport, for as long as we {{agree}} beforehand.
  decoys:
  - the best
  - like
  - your
  prompt: “Best result of 25 airports!” Write back to the maker.
  reference_answer: Ask for all tries, then for a new one.
  difficulty: 1
- key: bags-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Larger studies with one question, fixed before
    correct: true
  - text: Studies that are kept secret until they’re certain
    note: Then nobody can test them again.
  - text: More small studies that bring quick finds
    note: Those are where the vanishing ones come from.
  prompt: A result vanishes as soon as somebody else tests it. This happens with every third find in a field of
    science. What would help most?
  reference_answer: Fewer chances for luck in the first place.
  difficulty: 3
---

## Please put your bag on the belt {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: false-alarms -->
<!-- short -->

Six new problems from an airport, and nobody tells you which idea fits. Miss one, and it comes back with new numbers.

<!-- task: knives-in-bags -->

<!-- task: the-new-scanner -->

<!-- task: the-worst-lane -->

<!-- task: trial-at-gate-nine -->

<!-- task: it-rings -->

<!-- task: the-miracle-scanner -->

### Unit done
You now ask the question that most reports skip: how many **chances** did luck get?

Next puzzle: people with dark mode stay 20% longer. So your friend wants to switch it on for everybody. What’s wrong with that?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Two mistakes:** a false alarm rings though nothing’s there. A miss stays silent though something is. The knob trades one for the other. Only more data lowers both.
- **Power:** how often the test finds an effect that’s there. Near 50%: 40,000 ÷ gain² people per group. Half the gain, 4 times the people. Small tests that ring exaggerate.
- **Many tests:** each one is a chance for luck. 20 tests at 5% ring at least once in 64% of cases. Share out the 5%, or test the winner again.
- **Stopping early:** ten looks turn 5% false wins into about 19%. Fix the day beforehand. Look in between only for errors.
- **Real among winners:** the 5% are of useless ideas, not of winners. If good ideas are rare, many winners are lucky. Luck rarely wins twice.
- **When a win vanishes:** count looks, questions and people.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Statistics Done Wrong](https://www.statisticsdonewrong.com/power.html) a free book by Alex Reinhart about all of these mistakes.
- [Outcomes and the two types of error](https://openstax.org/books/introductory-statistics-2e/pages/9-2-outcomes-and-the-type-i-and-type-ii-errors) in Introductory Statistics 2e by OpenStax, a free textbook.
