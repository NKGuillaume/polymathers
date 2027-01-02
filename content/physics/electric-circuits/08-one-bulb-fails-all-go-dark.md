---
slug: one-bulb-fails-all-go-dark
title: One bulb fails, all go dark
objectives:
- Say from a few measurements where a string of lights is broken
- Fix the cause without making it worse for the others
- Say which result would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: the-dark-string
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - plug         120 V
  - lamps 1-11   0 V each
  - lamp 12      120 V
  - lamps 13-24  0 V each
  solved:
  - 'A smaller case: three lamps on 9 V, all dark. You read 0 V, 9 V, 0 V.'
  - 'No current flows, so good lamps show 0 V. The 9 V wait at the gap: lamp 2.'
  - Change only lamp 2. If it’s still dark with a new one, the gap was somewhere else.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Lamp 12 is open, and all are in one loop
    wrong:
    - t: All 24 lamps burned out at the same moment
      note: Good lamps show 0 V, too, when no current flows.
    - t: The plug gives too little for so many lamps
      note: Line 1 says 120 V. That’s all of it.
    - t: The lamps beside 12 took all of its current
      note: No current flows anywhere.
    reply: One gap is enough to stop them all.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 shows that the plug is fine. Line 2 fits good lamps and bad ones. Where are the 120 V?
    isLog: true
    reply: All the volts wait at lamp 12.
  - kind: fix
    ask: 'Your fix: what do you do with lamp 12?'
    text: 'lamp 12: {{put in a new one}}'
    tiles:
    - t: bridge it with foil
      note: Then the others share its volts and burn out sooner. And foil can start a fire.
    - t: take it out
      note: Then the gap is still there.
    reply: The loop is closed again, and each lamp gets its 5 V.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a new lamp 12, it’s still dark
    wrong:
    - t: With a new lamp 12, all are on
      note: That’s what you expect.
    - t: The old lamp 12 doesn’t work elsewhere, either
      note: That speaks for you.
    reply: Then there’s a second gap, or the holder of lamp 12 is the trouble.
  prompt: 'A neighbor calls: “My whole string of 24 lights is dark. I checked the plug, it’s fine. Should I throw
    it away?”'
  reference_answer: One loop, one gap, and all 120 V wait there. A new lamp for a few cents saves the string.
  difficulty: 4
- key: the-dark-string-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - new          24 lamps, 5 V each
  - April        lamp 12 out, foil put in
  - May          lamps 3, 7, 20 out, foil
  - today        20 lamps, 6 V each
  solved:
  - 'A smaller case: three lamps on 9 V, all dark. You read 0 V, 9 V, 0 V.'
  - 'No current flows, so good lamps show 0 V. The 9 V wait at the gap: lamp 2.'
  - Change only lamp 2. If it’s still dark with a new one, the gap was somewhere else.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Too few lamps share the 120 V
    wrong:
    - t: The foil uses up too much current
      note: Foil has nearly no ohms. That’s the trouble, but not in this way.
    - t: The new lamps are of bad quality
      note: Nobody put in any new ones.
    - t: The plug gives more than it did in spring
      note: 'It’s 120 V: 20 × 6 V.'
    reply: Each bridge leaves its share to the others.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 2 and 3 say what was done. Which line shows what it does to the lamps that are left?
    isLog: true
    reply: 6 V instead of 5 V on each lamp.
  - kind: fix
    ask: 'Your fix: how many working lamps belong in this string?'
    text: lamps = {{24}}
    tiles:
    - t: '20'
      note: 'That’s what it is now: 6 V each.'
    - t: '16'
      note: Then each gets 7.5 V. They’d burn out within days.
    reply: 120 ÷ 24 = 5 V, as it was made.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With all 24 in place, they still burn out each month
    wrong:
    - t: With only 16 lamps in place, they burn out even faster
      note: That speaks for you.
    - t: With all 24 in place, they last for a year
      note: That’s what you expect.
    reply: Then it isn’t the volts for each lamp.
  prompt: 'A neighbor calls: “Since spring I fix my lights myself, with a bit of foil. Now one lamp after another
    burns out!”'
  reference_answer: A bridge closes the loop, but the same 120 V are now shared by fewer. Each repair made the next
    one sooner.
  difficulty: 4
  case_of: the-dark-string
- key: the-dark-string-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - all 24 lamps               0 V each
  - desk lamp, same plug       dark
  - string, plug in the hall   on
  - string bought              last week
  solved:
  - 'A smaller case: three lamps on 9 V, all dark. You read 0 V, 9 V, 0 V.'
  - 'No current flows, so good lamps show 0 V. The 9 V wait at the gap: lamp 2.'
  - Change only lamp 2. If it’s still dark with a new one, the gap was somewhere else.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The plug doesn’t give any volts
    wrong:
    - t: The string has a gap somewhere
      note: Then it would stay dark at any plug.
    - t: The string is too long for a house
      note: It works at the other plug.
    - t: The desk lamp took all the current
      note: That one is dark as well.
    reply: Everything at this plug is dark.
  - kind: line
    ask: 'Your evidence: tap the line that clears the string.'
    right: 3
    miss: Line 2 speaks against the plug. Which line says that the string itself is fine?
    isLog: true
    reply: At another plug it shines.
  - kind: fix
    ask: 'Your fix: what do you switch back on?'
    text: 'switch on: {{the fuse of this room}}'
    tiles:
    - t: lamp 1 of the string
      note: Lamps in one loop don’t have their own switch.
    - t: the desk lamp
      note: It’s dark for the same reason.
    reply: A fuse sits in series with the whole room.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the fuse on, only the desk lamp works
    wrong:
    - t: With the fuse on, both work
      note: That’s what you expect.
    - t: With the fuse off, both are dark
      note: That speaks for you.
    reply: Then the string has a trouble of its own, at least sometimes.
  prompt: 'A neighbor calls: “Last week’s new string is dark. I want my money back!”'
  reference_answer: '0 V everywhere means: no gap with volts waiting. So look in front of the string, not in it.
    And if the fuse goes again, find out why.'
  difficulty: 4
  case_of: the-dark-string
- key: why-the-others-go-on
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - source       12 V
  - lamp 5       12 V, dark
  - the others   12 V each, as before
  - in all       20 lamps
  solved:
  - 'A smaller case: two lamps, one is dark, the other one shines as before.'
  - So the second one doesn’t need the first. Each has its own way.
  - In one loop, both would be dark.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The lamps hang side by side
    wrong:
    - t: It’s one loop, and lamp 5 is only weak
      note: In one loop, a dead lamp stops them all. And a weak one would show some volts.
    - t: The others share the volts of lamp 5 now
      note: They’d show more than 12 V.
    - t: Lamp 5 will go on again when it’s warm
      note: Nothing in the list says so.
    reply: Each one has its own way to the 12 V.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 2 shows that lamp 5 is out. Which line says that the others don’t care?
    isLog: true
    reply: Just their 12 V, as on the first day.
  - kind: number
    ask: Each lamp takes 0.1 A. How many amps do the 19 others take in all?
    right: 1.9
    slips:
    - t: 2
      note: That was with lamp 5.
    - t: 0.1
      note: That’s for each.
    reply: 19 × 0.1 = 1.9 A.
  prompt: The neighbor bought another string. Lamp 5 is dark, all others shine. “Is this one broken, too? Will the
    others die soon?”
  reference_answer: 'Side by side: one is out, and nobody else notices. Put in a new lamp 5, and that’s it.'
  difficulty: 4
- key: why-the-others-go-on-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - lamps 1-25          on
  - lamps 26-50         dark
  - lamp 33             120 V
  - lamps 26-32, 34-50  0 V each
  solved:
  - 'A smaller case: two lamps, one is dark, the other one shines as before.'
  - So the second one doesn’t need the first. Each has its own way.
  - In one loop, both would be dark.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Two loops hang side by side
    wrong:
    - t: The current gets tired after 25 lamps
      note: In one loop, the current is the same everywhere.
    - t: All 50 lamps are in one loop
      note: Then a gap would stop all of them.
    - t: Each lamp has its own way
      note: Then only number 33 would be dark.
    reply: One loop has a gap, and the other one doesn’t notice.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show which half is dark. Which line shows where its loop is open?
    isLog: true
    reply: All 120 V of the second loop wait at lamp 33.
  - kind: number
    ask: How many volts does each lamp in the good half take?
    right: 4.8
    slips:
    - t: 2.4
      note: Only 25 of them share the 120 V.
    - t: 120
      note: They share them.
    reply: 120 ÷ 25 = 4.8 V.
  prompt: The neighbor has a long string with 50 lights. “Half of it is dark, and the other half shines. How can
    that be?”
  reference_answer: 25 in one loop, and two such loops side by side. A new lamp 33 brings back its half.
  difficulty: 4
  case_of: why-the-others-go-on
- key: why-the-others-go-on-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - lamp 9        dark
  - lamp 9        0 V
  - the others    5.2 V each
  - in one loop   24 lamps
  solved:
  - 'A smaller case: two lamps, one is dark, the other one shines as before.'
  - So the second one doesn’t need the first. Each has its own way.
  - In one loop, both would be dark.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A bridge in lamp 9 closed the loop
    wrong:
    - t: The lamps hang side by side after all
      note: Then the others would have 120 V each.
    - t: The charge jumps over the gap
      note: A gap would show 120 V. Lamp 9 shows 0 V.
    - t: Lamp 9 has no gap, it’s only dirty
      note: Then it would take its 5 V and be warm.
    reply: When its wire burns out, a tiny second wire inside takes over.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 3 says what it does to the others. Which line says that lamp 9 is no gap?
    isLog: true
    reply: '0 V while current flows: almost no ohms. So there’s a way through.'
  - kind: number
    ask: How many volts would each lamp get if 4 of the 24 were out?
    right: 6
    slips:
    - t: 5
      note: That’s with all 24.
    - t: 30
      note: 120 V, shared by the 20 that are left.
    reply: 120 ÷ 20 = 6 V.
  prompt: The neighbor bought a string that says “stays lit when a bulb fails”. Lamp 9 is dark, the rest shines.
    All 24 are in one loop on 120 V. “So is that magic?”
  reference_answer: It’s the foil trick, built in. Handy, but each dead lamp makes life harder for the rest. So
    change it soon.
  difficulty: 4
  case_of: why-the-others-go-on
- key: which-measurement
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - all 24 lamps           0 V each
  - lamp 7, other string   on
  - wire from 7 to 8       120 V
  - string bought          3 years ago
  solved:
  - 'A smaller case: you think the switch is broken, not the lamp. “Lamp works elsewhere” clears the lamp, but there
    could be a third cause.'
  - “3 V across the closed switch” points right at it.
  - Look for the line that only your suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Line 1 says that the gap isn’t in a lamp, but not where it is. Line 2 clears only lamp 7.
    isLog: true
    reply: All 120 V wait on a piece of wire that should show 0 V.
  - kind: choice
    ask: Which test would settle it?
    right:
    - Join 7 and 8 with another wire
    wrong:
    - t: Put new lamps into all 24 holders
      note: All of them showed 0 V. None of them is the gap.
    - t: Plug it in again and wait for an hour
      note: A cut wire doesn’t heal.
    reply: If it shines, you were right. Unplug it while you work on it.
  prompt: 'You claim: **“The gap is in the wire between lamp 7 and lamp 8.”**'
  reference_answer: 0 V at all lamps, 120 V along a wire. So not every gap is a lamp.
  difficulty: 3
- key: which-measurement-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - just plugged in          on
  - after 20 minutes         dark
  - hair dryer, 1 minute     dark
  - cold again               on
  solved:
  - 'A smaller case: you think the switch is broken, not the lamp. “Lamp works elsewhere” clears the lamp, but there
    could be a third cause.'
  - “3 V across the closed switch” points right at it.
  - Look for the line that only your suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Line 2 could also come from the time alone, or from a bump. Which line has warmth and nothing else?
    isLog: true
    reply: Warm after 1 minute, and dark after 1 minute.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - With a fan on it, it still goes dark after 20 min
    wrong:
    - t: With a fan on it, it stays on all evening
      note: That speaks for you.
    - t: In the summer, it goes dark even sooner
      note: That speaks for you as well.
    reply: Then it isn’t the warmth.
  prompt: 'You claim: **“One lamp loses contact when it gets warm.”**'
  reference_answer: Warmth and time came together in line 2. The hair dryer splits them.
  difficulty: 3
  case_of: which-measurement
- key: which-measurement-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - lamps 1, 2, 3, 5    2 V each
  - lamp 4              4 V
  - battery             12 V
  - lamp 4              looks like the others
  solved:
  - 'A smaller case: you think the switch is broken, not the lamp. “Lamp works elsewhere” clears the lamp, but there
    could be a third cause.'
  - “3 V across the closed switch” points right at it.
  - Look for the line that only your suspect can explain.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 2
    miss: In one loop, all get the same current. So how do you see who has more ohms?
    isLog: true
    reply: 'Same current, twice the volts: twice the ohms.'
  - kind: number
    ask: A right lamp has 20 Ω. How many does lamp 4 have?
    right: 40
    slips:
    - t: 10
      note: More volts at the same current is more ohms.
    - t: 20
      note: Then it would show 2 V.
    reply: Twice the volts, twice the ohms.
  prompt: 'You claim: **“The new lamp 4 is the wrong kind, it has too many ohms.”**'
  reference_answer: 'In one loop, the volts tell you the ohms. Four lamps with 2 V and one with 4 V: that’s 12 V.'
  difficulty: 3
  case_of: which-measurement
- key: string-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A dark garden string on 24 V. At nine of its ten lamps you read 0 V, at the tenth one 24 V.
  reference_answer: Claim, evidence, and what would prove you wrong.
  difficulty: 1
  text: Your {{claim}} is that the tenth one is the gap. The {{24 V}} across it are your evidence. If a new lamp
    {{changes nothing}}, you were wrong.
  decoys:
  - fix
  - 0 V
  - shines
- key: string-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A lamp in a hall doesn’t work. In which order do you look for the gap with a voltmeter?
  reference_answer: First the source, then the parts, then one change, then the test.
  difficulty: 1
  items:
  - Measure at the plug
  - Measure across each part of the loop
  - Change the part that has all the volts
  - Switch on, and measure once more
- key: string-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A string of 60 lamps hangs in one loop on 120 V. A bridge was put across 20 dead ones. How many volts
    does each of the others get?
  reference_answer: 120 ÷ 40 = 3 V. New it was 2 V.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: V
- key: string-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You see a string with one dead lamp. What do you conclude?
  reference_answer: 'One way or many ways: a dead lamp tells you which.'
  difficulty: 3
  groups:
    All in one loop:
    - Every lamp is dark
    - The dead lamp shows all the volts
    Side by side:
    - Only that one is dark
    - All the others have as many volts as before
  replies:
  - piece: The dead lamp shows all the volts
    note: In a dark loop, the volts wait at the gap.
- key: string-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A web page needs three servers, one after another: first login, then prices, then pictures. The prices
    server is down. What do you see, and what does it remind you of?'
  reference_answer: What’s in a row fails together. If the page asked all three side by side, only the prices would
    be missing.
  difficulty: 3
  options:
  - text: No page at all, like one loop with a gap
    correct: true
  - text: A page without prices, like lamps side by side
    note: Only if the page asks each of them on its own.
  - text: A slower page, like a loop with more ohms
    note: Down isn’t slow. It’s a gap.
- key: string-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “The fuse keeps going because the heater and the kettle run together.” Which results speak
    for you, which against?'
  reference_answer: If each alone is fine and both together aren’t, the sum is the cause.
  difficulty: 3
  groups:
    For you:
    - With only one of them, it holds all day
    - 'Both together: it goes within a minute'
    Against you:
    - It goes with the kettle alone as well
    - It goes at night, when all is off
  replies:
  - piece: It goes at night, when all is off
    note: Then something else draws the current.
---

## One bulb, and all are dark {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The neighbors know that you own a voltmeter. So now they call you about everything that should shine and doesn’t.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. “12 V” beside a lamp means: that’s the voltage from one of its ends to the other.

Measuring at a plug is for trained people only. Here it’s on paper.

<!-- task: the-dark-string -->

<!-- task: why-the-others-go-on -->

<!-- task: which-measurement -->

### Case closed
A dead lamp takes the others with it only if they’re in one loop. And the voltmeter shows you the gap, because that’s where the volts wait.

Every quick repair has a price somewhere. Ask who pays it.

## How to find a gap {#full-incident}
<!-- locator: Full text -->

1. **Start at the source.** No volts at the plug, and the string isn’t to blame.
2. **Measure across each part.** In a dark loop, good parts show 0 V. The gap shows all the volts.
3. **Change one thing,** the one that you suspect.
4. **Measure again.** In a healthy loop of equal lamps, each takes its fair share.

If more than one lamp is open, you’ll read odd numbers. Then change one and start over.

**Three ways to build a string.** In one loop: cheap, each lamp gets a small voltage, and one gap stops them all. Side by side: each lamp on its own, but it takes more wire. Two or more loops side by side: that’s what most long strings do. So often only half of them is dark.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Resistors in Series and Parallel](https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel) and [Voltmeters and Ammeters](https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters) in College Physics 2e by OpenStax, a free textbook.
