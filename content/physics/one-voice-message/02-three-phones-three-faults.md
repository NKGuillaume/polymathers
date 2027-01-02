---
slug: three-phones-three-faults
title: Three phones, three faults
objectives:
- Find out from a few numbers what’s wrong with a phone
- Say which result would prove you wrong before you repair anything
- Decide what to hand over to an AI, and what to answer for yourself
concepts:
- claim-and-evidence
exercises:
- key: dies-by-noon
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - battery      12 Wh left of 15
  - it takes     2 W
  - map app      1.8 W, all night
  - screen       off most of the day
  solved:
  - 'A smaller case: a battery holds 10 Wh, and the phone takes 2 W. That’s 5 hours.'
  - If it dies after 3, either it holds less, or more is taken.
  - Measure both, and you know which one.
  parts:
  - kind: number
    ask: 'Line 1 and line 2: how many hours should it last?'
    right: 6
    slips:
    - t: 7.5
      note: 15 Wh is what it held when it was new.
    - t: 24
      note: Divide, don’t multiply.
    reply: 12 ÷ 2.
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Something takes far too much power
    wrong:
    - t: The battery is finished
      note: It still holds 12 of 15 Wh.
    - t: The charger doesn’t fill it
      note: At 6 am it was at 100%.
    - t: The screen is too bright
      note: It’s off most of the time, says line 4.
    reply: 2 W with the screen off is 10 times too much.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Line 1 clears the battery. Line 2 shows the trouble. Which line shows who it is?
    isLog: true
    reply: One app, all the time.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without the app, it still takes 2 W
    wrong:
    - t: Without the app, it takes 0.2 W
      note: That’s what you expect.
    - t: With a new battery, it lasts 7.5 hours
      note: 'That speaks for you: still far too short.'
    reply: Then something else is eating the power.
  prompt: 'Phone 1 dies by noon. It was charged at 6 am. Its owner says: “The battery is finished, I want a new
    one.”'
  reference_answer: A new battery would have got them from 6 hours to 7.5. Removing the app brings it to 60 hours
    with the screen off.
  difficulty: 4
- key: dies-by-noon-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - battery       3 Wh left of 15
  - it takes      0.5 W
  - last year     0.5 W
  - age           5 years
  solved:
  - 'A smaller case: a battery holds 10 Wh, and the phone takes 2 W. That’s 5 hours.'
  - If it dies after 3, either it holds less, or more is taken.
  - Measure both, and you know which one.
  parts:
  - kind: number
    ask: 'Line 1 and line 2: how many hours should it last?'
    right: 6
    slips:
    - t: 30
      note: 15 Wh is what it held when it was new.
    - t: 1.5
      note: Divide 3 by 0.5.
    reply: 3 ÷ 0.5.
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The battery holds only a fifth
    wrong:
    - t: An app takes too much power
      note: 0.5 W is normal for a phone in use.
    - t: The phone is used too much
      note: It’s used as much as it was last year.
    - t: The charger is too weak
      note: It fills it to 100%.
    reply: 3 of 15 Wh.
  - kind: line
    ask: 'Your evidence: tap the line that clears the apps.'
    right: 3
    miss: Line 1 shows the trouble. Which line compares today’s watts with those of before?
    isLog: true
    reply: Same watts as when it was new.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a new battery, it still dies by noon
    wrong:
    - t: With a new battery, it lasts for 30 hours
      note: That’s what you expect.
    - t: With no apps at all, it still dies early
      note: That speaks for you.
    reply: Then it wasn’t the battery.
  prompt: 'Phone 1 dies by noon. This time the numbers are different. The owner says: “It must be some app.”'
  reference_answer: Same trouble, other cause. That’s why you measure before you buy.
  difficulty: 4
  case_of: dies-by-noon
- key: dies-by-noon-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - good days     0.4 W, at the office
  - bad days      2 W, in the cellar
  - cellar        signal nearly as weak as noise
  - apps          the same on both
  solved:
  - 'A smaller case: a battery holds 10 Wh, and the phone takes 2 W. That’s 5 hours.'
  - If it dies after 3, either it holds less, or more is taken.
  - Measure both, and you know which one.
  parts:
  - kind: number
    ask: On bad days it takes 2 W from 12 Wh. How many hours does it last?
    right: 6
    slips:
    - t: 24
      note: Divide, don’t multiply.
    - t: 14
      note: 12 ÷ 2.
    reply: 12 ÷ 2.
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Far from the tower, it has to shout
    wrong:
    - t: The battery is broken
      note: On good days it lasts until night.
    - t: An app runs wild
      note: The same apps run on good days.
    - t: It’s the cold
      note: Both days had 20 degrees.
    reply: 'Weak signal: the phone sends with full power.'
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Lines 1 and 2 show that it takes more on some days. Which line shows what’s different on those?
    isLog: true
    reply: In the cellar, hardly any signal gets through.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - In flight mode in the cellar, it still takes 2 W
    wrong:
    - t: In flight mode in the cellar, it takes 0.3 W
      note: That’s what you expect.
    - t: On the roof, it takes 0.4 W
      note: That speaks for you.
    reply: Then it isn’t the radio.
  prompt: 'Phone 1 dies by noon, but only on some days. The owner says: “It’s haunted.”'
  reference_answer: In a dead spot, a phone never stops searching, at full power. Flight mode or Wi-Fi saves the
    day.
  difficulty: 4
  case_of: dies-by-noon
- key: hums-in-your-ear
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - rate 16,000     hum at 60 Hz
  - rate 44,100     hum at 60 Hz
  - on battery      no hum
  - phone beside it no hum
  solved:
  - 'A smaller case: a hum at 60 Hz that goes away when you unplug the lamp.'
  - 60 Hz is the pace of the wall current. So it’s real, and it comes from outside.
  - Only then look for the spot where it gets in.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The cable picks up the wall current
    wrong:
    - t: The sampler makes a false tone
      note: It stays at 60 Hz when the rate changes.
    - t: The speaker is torn
      note: The hum is in the file already.
    - t: The air conditioner hums in the room
      note: Another phone beside it doesn’t hear it.
    reply: 60 Hz, and only with the charger.
  - kind: line
    ask: 'Your evidence: tap the line that rules out a false tone.'
    right: 2
    miss: Line 1 is the trouble. Lines 3 and 4 tell you where it comes from. Which line has another rate?
    isLog: true
    reply: A false one would have moved.
  - kind: fix
    ask: 'Your fix: what should they do while recording?'
    text: 'while recording: {{unplug the charger}}'
    tiles:
    - t: use a higher rate
      note: The hum is caught correctly. It stays.
    - t: turn up the volume
      note: Then the hum gets louder as well.
    reply: No changing field at the cable, no hum.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On battery, it still hums
    wrong:
    - t: On battery, it’s silent
      note: That’s what you expect.
    - t: With another bad charger, it hums, too
      note: That speaks for you.
    reply: Then it gets in somewhere else.
  prompt: 'Phone 2 hums in recordings. Its owner says: “The sampler makes false tones.”'
  reference_answer: A field that changes 60 times in a second makes a voltage in any loop of wire. Good chargers
    and short loops keep it small.
  difficulty: 4
- key: hums-in-your-ear-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - rate 16,000      whistle at 3000 Hz
  - rate 25,000      whistle at 6000 Hz
  - filter           off since the update
  - motion sensor    sends at 19,000 Hz
  solved:
  - 'A smaller case: a hum at 60 Hz that goes away when you unplug the lamp.'
  - 60 Hz is the pace of the wall current. So it’s real, and it comes from outside.
  - Only then look for the spot where it gets in.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - A tone that’s too high gets mirrored
    wrong:
    - t: The neighbor’s charger hums
      note: That would be at 60 Hz and would stay there.
    - t: The microphone hisses
      note: A hiss isn’t a single tone.
    - t: The speaker is torn
      note: The tone is in the file.
    reply: Since the update, nothing cuts it off.
  - kind: number
    ask: The real tone is at 19,000 Hz. Where should it show up at 16,000 samples, in Hz?
    right: 3000
    slips:
    - t: 19000
      note: That’s above half of 16,000.
    - t: 11000
      note: 19,000 − 16,000.
    reply: '19,000 − 16,000: one whole wave more per sample doesn’t show.'
  - kind: line
    ask: 'Your evidence: tap the line that shows that the tone isn’t real.'
    right: 2
    miss: Line 1 is the trouble. Lines 3 and 4 tell you who it is. Which line has another rate?
    isLog: true
    reply: 25,000 − 19,000 = 6000. It has moved.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the filter back on, it still whistles
    wrong:
    - t: With the filter back on, it’s silent
      note: That’s what you expect.
    - t: At 20,000 samples, it’s at 1000 Hz
      note: 'That speaks for you: 20,000 − 19,000.'
    reply: Then it’s a real 3000 Hz.
  prompt: 'Phone 2 whistles in recordings. Its owner says: “The neighbor’s charger disturbs it.”'
  reference_answer: The update switched off the filter in front of the sampler. Nobody hears 19,000 Hz, but the
    sampler does.
  difficulty: 4
  case_of: hums-in-your-ear
- key: hums-in-your-ear-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - speaker, loud       rattles
  - earphones, loud     clean
  - speaker, quiet      clean
  - battery             90%
  solved:
  - 'A smaller case: a hum at 60 Hz that goes away when you unplug the lamp.'
  - 60 Hz is the pace of the wall current. So it’s real, and it comes from outside.
  - Only then look for the spot where it gets in.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The coil of the speaker touches something
    wrong:
    - t: The songs are damaged
      note: Through earphones, they’re clean.
    - t: The battery is too weak
      note: It’s at 90%.
    - t: Too few samples
      note: Then it would be dull, and quiet as well.
    reply: Loud means a big push and a long way.
  - kind: line
    ask: 'Your evidence: tap the line that clears the songs.'
    right: 2
    miss: Line 1 is the trouble. Which line has the same song, but another speaker?
    isLog: true
    reply: Same file, and it’s clean.
  - kind: number
    ask: The coil moves 0.2 mm at half the current. How far at full current, in mm?
    right: 0.4
    slips:
    - t: 0.2
      note: Twice the current, twice the push.
    - t: 0.8
      note: Twice, not 4 times.
    reply: 'Twice the current: twice the force.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a new speaker, it still rattles
    wrong:
    - t: With a new speaker, it’s clean
      note: That’s what you expect.
    - t: After a tap on the speaker, it’s different
      note: That speaks for you.
    reply: Then it isn’t the speaker.
  prompt: 'Phone 2 rattles when it plays music, but only when it’s loud. Its owner says: “The songs are damaged.”'
  reference_answer: A grain of dirt in the gap of the magnet. At low volume, the coil doesn’t get that far.
  difficulty: 4
  case_of: hums-in-your-ear
- key: slow-in-the-garden
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - sofa          signal 255, noise 1, 160 Mbit
  - garden        signal 3, noise 1, 40 Mbit
  - new phone     garden, 40 Mbit
  - wall          steel and concrete
  solved:
  - 'A smaller case: 15 to 1 near the router, 3 to 1 in the yard.'
  - '4 bits against 2: half the speed. So that’s the signal.'
  - If the signal were the same and the noise bigger, you’d look for what disturbs.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Too little signal gets through the wall
    wrong:
    - t: The phone is too old
      note: Right beside the router, it’s fast.
    - t: Somebody disturbs it in the garden
      note: The noise is just as small out there.
    - t: The line into the house is slow
      note: On the sofa, 160 Mbit get through.
    reply: 255 down to 3, with the same noise.
  - kind: number
    ask: On the sofa, it’s 255 to 1, so 8 bits for each wave. How many is it in the garden?
    right: 2
    slips:
    - t: 3
      note: 1 + 3 = 4. Count the doublings.
    - t: 8
      note: That’s on the sofa.
    reply: 4 = 2 × 2.
  - kind: line
    ask: 'Your evidence: tap the line that clears the phone.'
    right: 3
    miss: Lines 1 and 2 show that it’s slow outside. Which line has another phone?
    isLog: true
    reply: The new phone is just as slow there.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With a router in the garden, it’s still slow
    wrong:
    - t: With a router in the garden, it’s fast
      note: That’s what you expect.
    - t: In the cellar, it’s even slower
      note: That speaks for you.
    reply: Then it isn’t the signal.
  prompt: 'Phone 3 is fast on the sofa and slow in the garden. Its owner says: “The phone is too old for the garden.”'
  reference_answer: A quarter of the bits for each wave, so a quarter of the speed. A second router at the window
    helps, a new phone doesn’t.
  difficulty: 4
- key: slow-in-the-garden-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - afternoon    signal 63, noise 1
  - dinner       signal 63, noise 21
  - phone        31 degrees
  - sofa, dinner fast
  solved:
  - 'A smaller case: 15 to 1 near the router, 3 to 1 in the yard.'
  - '4 bits against 2: half the speed. So that’s the signal.'
  - If the signal were the same and the noise bigger, you’d look for what disturbs.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The microwave oven makes noise
    wrong:
    - t: The kitchen is too far away
      note: In the afternoon it’s just as far, and it’s fast.
    - t: Everybody in the house watches videos
      note: Then it would be slow on the sofa as well.
    - t: The phone is too warm
      note: 31 degrees is nothing.
    reply: 2.45 GHz, right beside the Wi-Fi.
  - kind: number
    ask: At dinner, it’s 63 to 21. How many bits for each wave?
    right: 2
    slips:
    - t: 6
      note: That’s at 63 to 1.
    - t: 3
      note: 1 + 3 = 4. Count the doublings.
    reply: 63 ÷ 21 = 3, and 1 + 3 = 4.
  - kind: line
    ask: 'Your evidence: tap the line that shows what has changed.'
    right: 2
    miss: Line 1 is the good case. Which line has the same signal, but more noise?
    isLog: true
    reply: The signal is the same. The noise isn’t.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the oven off at dinner, it’s still slow
    wrong:
    - t: With the oven off at dinner, it’s fast
      note: That’s what you expect.
    - t: On 5 GHz, it’s fast at dinner as well
      note: That speaks for you.
    reply: Then something else makes the noise.
  prompt: 'Phone 3 is slow in the kitchen, but only at dinner time. Its owner says: “The kitchen is too far from
    the router.”'
  reference_answer: 'Change to 5 GHz: the oven doesn’t disturb up there. Same symptom as in the garden, but here
    it’s the noise.'
  difficulty: 4
  case_of: slow-in-the-garden
- key: slow-in-the-garden-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - Wi-Fi at the router   signal 255, noise 1
  - phone gets            10 Mbit
  - laptop, by cable      10 Mbit
  - line into the house   10 Mbit, says the bill
  solved:
  - 'A smaller case: 15 to 1 near the router, 3 to 1 in the yard.'
  - '4 bits against 2: half the speed. So that’s the signal.'
  - If the signal were the same and the noise bigger, you’d look for what disturbs.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The line into the house is the bottleneck
    wrong:
    - t: The Wi-Fi is too weak
      note: It allows 160 Mbit.
    - t: The phone is broken
      note: The laptop on a cable is just as slow.
    - t: There’s too much noise
      note: 255 to 1 is excellent.
    reply: 10 is less than 160.
  - kind: number
    ask: What gets through a chain of 160 and 10 Mbit, in Mbit per second?
    right: 10
    slips:
    - t: 170
      note: They come one after another.
    - t: 160
      note: The slower one sets the pace.
    reply: The slowest stretch.
  - kind: line
    ask: 'Your evidence: tap the line that clears the Wi-Fi.'
    right: 3
    miss: Line 1 says what the radio can do. Which line has no radio in it at all?
    isLog: true
    reply: Without any Wi-Fi, it’s still 10.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - By cable, the laptop gets 160
    wrong:
    - t: By cable, the laptop gets 10
      note: That’s what was measured, and it speaks for you.
    - t: With a stronger router, it’s still 10
      note: That speaks for you.
    reply: Then the line would be fine.
  prompt: 'Phone 3 is slow everywhere, even right beside the router. Its owner says: “The Wi-Fi is too weak, I’m
    buying a stronger router.”'
  reference_answer: A stronger router would have cost 200 dollars and changed nothing. Find the slowest stretch
    first.
  difficulty: 4
  case_of: slow-in-the-garden
- key: before-you-repair
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: order
  items:
  - Ask what happens, and when it doesn’t
  - Measure the good case and the bad one
  - Say what you think it is
  - Say what would prove you wrong
  - Run that one test
  - Repair it, then measure again
  decoys:
  - Replace the battery, just in case
  replies:
  - piece: Replace the battery, just in case
    note: Then you don’t know what it was, and the customer pays for a guess.
  - piece: Repair it, then measure again
    before: Run that one test
    note: If your claim is wrong, you’ll repair the wrong thing.
  prompt: 'A phone is brought to you: “It’s broken.” In which order do you go about it? One piece doesn’t belong.'
  reference_answer: The test comes before the repair. Otherwise you repair what wasn’t broken.
  difficulty: 2
- key: before-you-repair-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: order
  items:
  - Write down all three, with numbers
  - Ask if one cause could explain all of them
  - Test that cause first
  - If one is left over, look at it on its own
  - Measure all three again at the end
  decoys:
  - Change three parts at once
  replies:
  - piece: Change three parts at once
    note: If it works then, you don’t know which one it was.
  - piece: Test that cause first
    before: Ask if one cause could explain all of them
    note: Which cause?
  prompt: A phone gets hot, hums and is slow, all at once. In which order do you go about it? One piece doesn’t
    belong.
  reference_answer: One cause is often behind several troubles. A bad charger, for example, makes heat and hum.
  difficulty: 2
  case_of: before-you-repair
- key: before-you-repair-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: order
  items:
  - The phone hums with its charger
  - 'The same phone, with another charger: no hum'
  - 'Another phone, with the first charger: hum'
  - So the hum goes along with the charger
  decoys:
  - The charger is black, and so is the phone
  replies:
  - piece: The charger is black, and so is the phone
    note: True, and no help at all.
  - piece: So the hum goes along with the charger
    before: 'Another phone, with the first charger: hum'
    note: You need both swaps before you can say that.
  prompt: You think it’s the charger. In which order do you show it? One piece doesn’t belong.
  reference_answer: 'Swapped crosswise: the trouble follows the guilty one.'
  difficulty: 2
  case_of: before-you-repair
- key: who-answers-for-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to the AI:
    - Sort 5000 lines of a log by watts
    - List what could cause a hum at 60 Hz
    Keep it yourself:
    - Say which test decides
    - Tell the customer that it’s repaired
  replies:
  - piece: Sort 5000 lines of a log by watts
    note: Check the top three by hand. If they’re right, you can trust the rest a lot more.
  - piece: Say which test decides
    note: The AI doesn’t see the phone. You do.
  - piece: Tell the customer that it’s repaired
    note: Somebody has to answer for it, and an AI can’t.
  prompt: Three phones should be done by tonight, and an AI can help. Your name is on the bill. What do you hand
    over, and what do you keep?
  reference_answer: Hand over what you can check cheaply against a number you know. Keep the measuring, the decision,
    and the word you give to the customer. If it goes wrong, they’ll ask you.
  difficulty: 2
- key: who-answers-for-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to the AI:
    - Let it work out the hours for each app
    - Let it draft the letter to the customer
    Keep it yourself:
    - Measure the battery yourself
    - Decide if a new one is worth the money
  replies:
  - piece: Measure the battery yourself
    note: “95% sure” isn’t a measurement. Wh and W are.
  - piece: Let it work out the hours for each app
    note: 'Watt-hours ÷ watts: you can check one of them in your head.'
  - piece: Decide if a new one is worth the money
    note: That depends on the customer, not on the log.
  prompt: 'An AI reads your measurements and writes: “95% sure: the battery.” What do you do with it?'
  reference_answer: Hand over what you can check cheaply against a number you know. Keep the measuring, the decision,
    and the word you give to the customer. If it goes wrong, they’ll ask you.
  difficulty: 2
  case_of: who-answers-for-it
- key: who-answers-for-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Hand it to the AI:
    - Turn 200 readings into a table
    - Find the data sheet of a part
    Keep it yourself:
    - Listen to how the phone rattles
    - Say what would prove the claim wrong
  replies:
  - piece: Say what would prove the claim wrong
    note: That’s the step in which you learn to think. Don’t give it away.
  - piece: Find the data sheet of a part
    note: 'Look at the part number: is it the same? That’s checked quickly.'
  - piece: Listen to how the phone rattles
    note: It has to be in your hand for that.
  prompt: You’re training somebody new in the shop, and there’s an AI for the boring parts. Which jobs may the AI
    have?
  reference_answer: Hand over what you can check cheaply against a number you know. Keep the measuring, the decision,
    and the word you give to the customer. If it goes wrong, they’ll ask you.
  difficulty: 2
  case_of: who-answers-for-it
- key: phones-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A phone that’s fast on the sofa is slow in the garden. The noise is the same in both places.
  reference_answer: Measure both, where it’s good and where it’s bad.
  difficulty: 1
  text: So the {{signal}} is the trouble. A new phone would be {{just as slow}} out there. A router {{closer by}}
    helps.
  decoys:
  - noise
  - faster
  - with more bits
- key: phones-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: You have a suspicion about a broken phone. In which order do you go on?
  reference_answer: Try to knock down your own claim first. If it stands, repair.
  difficulty: 1
  items:
  - Say what you think it is
  - Say which result would prove you wrong
  - Look for exactly that result
  - Repair it only if the suspicion holds
- key: phones-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A battery holds 9 Wh. In the background, an app takes 0.6 W, all the rest 0.3 W. How many hours longer
    does the phone last without the app?
  reference_answer: 9 ÷ 0.9 = 10 h, and 9 ÷ 0.3 = 30 h.
  difficulty: 3
  answer: 20
  tolerance: 0
  unit: h
- key: phones-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You claim that a whistle at 2000 Hz is really a tone of 20,000 Hz. The phone takes 22,000 samples in a
    second. At how many Hz must it be with 24,000 samples, if you’re right?
  reference_answer: 24,000 − 20,000.
  difficulty: 3
  answer: 4000
  tolerance: 0
  unit: Hz
- key: phones-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A phone is slow. Which clue points to the radio, and which to something else?
  reference_answer: Take the radio out of the chain. If it’s still slow, it wasn’t the radio.
  difficulty: 3
  groups:
    The radio:
    - It’s fast as soon as you stand beside the router
    - It’s slow only while the oven is on
    Something else:
    - It’s slow in flight mode, too, when opening a photo
    - By cable, it’s just as slow
  replies:
  - piece: By cable, it’s just as slow
    note: Then no radio is in the chain at all.
- key: phones-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Your bike has been hard to ride since last week. A friend says: “Buy a new chain.” What’s the best next
    step?'
  reference_answer: One quick test that could prove the friend wrong. If both wheels spin freely, it may be the
    chain.
  difficulty: 3
  options:
  - text: Spin each wheel and see which one drags
    correct: true
  - text: Buy the chain, as chains do wear out
    note: You’d pay for a guess.
  - text: Ride it for another week and see
    note: Then you know no more than today.
- key: phones-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “Phone 1 dies early because of its weak signal, not its battery.” Which results speak for
    you, which against?'
  reference_answer: Take the radio away, or make its job easy, and see whether it lasts.
  difficulty: 3
  groups:
    For you:
    - In flight mode, it lasts three times as long
    - In the city, it lasts until night
    Against you:
    - It still holds only 2 of 15 Wh
    - It dies just as early right beside a tower
  replies:
  - piece: It still holds only 2 of 15 Wh
    note: Then the battery is enough to explain it.
- key: phones-connect-2
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'An AI tells you: “Light in fiber is the reason for the delay, 90 ms of 100.” Your friend lives 2000 km
    away, and light runs at 200,000 km/s in glass. What do you say?'
  reference_answer: One division is enough to check it. So the other 90 ms are somewhere else.
  difficulty: 3
  options:
  - text: That’s wrong, it’s only 10 ms
    correct: true
  - text: That’s right, 2000 km is far
    note: 2000 ÷ 200,000 = 0.01 s.
  - text: Nobody can know without measuring
    note: You can estimate it, in one line.
---

## Three phones on your table {#table}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Three phones lie on your table. One dies by noon. One hums. One is slow as soon as its owner leaves the room. Each owner already knows what it is. All three of them are wrong.

There are no hints here about which idea fits. In the lists, “signal” and “noise” are in the same units.

<!-- task: dies-by-noon -->

<!-- task: hums-in-your-ear -->

<!-- task: slow-in-the-garden -->

## Before you repair {#sign}
<!-- locator: Idea 2 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The same trouble can have three different causes. So what’s your way of finding out, for the next phone as well?

<!-- task: before-you-repair -->

### Who answers for it?
An AI can do a lot of this work. It can’t hold the phone, and it can’t give the customer its word.

<!-- task: who-answers-for-it -->

### All three work
One app too many, one field too close, one wall too thick. You found them with a few numbers and one good question: what would prove me wrong?

From a wave on a pond to a clock in orbit: that was this pathway. When something around you hums, gets hot or falls silent, you know where to start.

## Three troubles, and where to look {#full-guide}
<!-- locator: Full text -->

**It dies early.** hours = watt-hours ÷ watts. Measure both. Few Wh: the battery. Many W: an app, the screen, or a phone that has to shout because the tower is far.

**It makes a noise.** Does the tone move when you change the sampling rate? Then it’s false, and a filter is missing. Does it stay at 50 or 60 Hz? Then a field from the wall gets in. Is it only there when it’s loud? Then something touches the coil.

**It’s slow.** Take the radio out of the chain: by cable, is it still slow? Then it’s the line. If not, compare signal and noise in a good place and a bad one. Less signal: go closer. More noise: switch the channel, or turn off what disturbs.

## What to hand over, and what to keep {#full-share}
<!-- locator: Full text -->

Ask two questions about each job. Can you check the result cheaply? And what happens if it’s wrong and nobody notices?

Sorting a long log is easy to check: look at the first three lines. So hand it over. “It’s the battery” isn’t easy to check without measuring. So measure.

Keep the last step as well. You test the phone, compare it with the numbers from before, and then you give it back. If it dies by noon again, they’ll come to you.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Electric Power and Energy](https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy) in College Physics 2e by OpenStax, and [The Scientist and Engineer’s Guide to Digital Signal Processing](https://www.dspguide.com/) by Steven W. Smith, both free to read.
