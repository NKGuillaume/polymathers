---
slug: one-voice-message
title: One voice message
objectives:
- Follow a message through air, wires, bits, radio and glass
- Find the step that sets the pace of the whole chain
- Say why bits get through a hundred copies without a scratch
concepts:
- signal-chain
exercises:
- key: from-mouth-to-ear
  concept: signal-chain
  kind: check
  dimension: application
  format: order
  items:
  - Vocal cords squeeze the air in a steady rhythm
  - The squeezing runs to the phone at 340 m/s
  - A thin skin in the microphone is pushed in and out
  - A voltage goes up and down with it
  - Tones that are too high get cut off
  - The voltage is measured 16,000 times in a second
  decoys:
  - The air from the mouth flows into the phone
  replies:
  - piece: The air from the mouth flows into the phone
    note: The squeezing runs on. The air stays where it is.
  - piece: The voltage is measured 16,000 times in a second
    before: Tones that are too high get cut off
    note: 'Afterward it’s too late: false tones are in the numbers.'
  prompt: 'First stretch: from the speaker’s mouth to bits. Put it in order. One piece doesn’t belong.'
  reference_answer: Air, skin, voltage, numbers. The pattern stays, the carrier changes.
  difficulty: 2
- key: from-mouth-to-ear-2
  concept: signal-chain
  kind: check
  dimension: application
  format: order
  items:
  - The bits get squeezed and check bits are added
  - A few bits at a time choose a state of the wave
  - Transistors push charge to and fro in the antenna
  - A radio wave runs off at the speed of light
  - The tower’s antenna gets a tiny voltage from it
  - The tower reads the states and has the bits again
  decoys:
  - The wave carries the electrons to the tower
  replies:
  - piece: The wave carries the electrons to the tower
    note: Each electron stays in its wire. Only the field travels.
  - piece: A radio wave runs off at the speed of light
    before: Transistors push charge to and fro in the antenna
    note: Something has to shake first.
  prompt: 'Second stretch: from the bits to the tower. Put it in order. One piece doesn’t belong.'
  reference_answer: From bits to states, from states to a wave, and all the way back.
  difficulty: 2
  case_of: from-mouth-to-ear
- key: from-mouth-to-ear-3
  concept: signal-chain
  kind: check
  dimension: application
  format: order
  items:
  - The friend’s antenna catches the wave
  - The phone reads the states and repairs wrong bits
  - Numbers turn back into a voltage
  - A current goes through the coil of the speaker
  - The magnet pushes the coil in and out
  - The coil pushes the air, and it reaches the ear
  decoys:
  - The phone asks the first phone for the missing tones
  replies:
  - piece: The phone asks the first phone for the missing tones
    note: Nothing is missing. All tones below half the sampling rate are in the numbers.
  - piece: The magnet pushes the coil in and out
    before: A current goes through the coil of the speaker
    note: Without a current, a magnet does nothing to copper.
  prompt: 'Last stretch: from the far tower to your friend’s ear. Put it in order. One piece doesn’t belong.'
  reference_answer: In the end it’s air again, squeezed in the same rhythm as thousands of km away.
  difficulty: 2
  case_of: from-mouth-to-ear
- key: what-carries-it
  concept: signal-chain
  kind: check
  dimension: application
  format: sort
  groups:
    Squeezed air:
    - From the mouth to the microphone
    - From the speaker to the ear
    Moving charge:
    - From the microphone to the chip
    - From the amplifier to the coil
    Light or radio:
    - From the phone to the tower
    - Through glass under the sea
  replies:
  - piece: Through glass under the sea
    note: Infrared light in a fiber. That’s the same kind of wave as radio, just far shorter.
  prompt: What carries the message on each stretch?
  reference_answer: The carrier changes six times. The message stays.
  difficulty: 2
- key: what-carries-it-2
  concept: signal-chain
  kind: check
  dimension: application
  format: sort
  groups:
    Stays the same:
    - How many times per second the tone goes up and down
    - The order of the words
    Changes:
    - How fast it runs
    - How long one wave is
  replies:
  - piece: How long one wave is
    note: Speed ÷ frequency, and the speed is different in each material.
  prompt: At each step, something changes. What stays the same, and what doesn’t?
  reference_answer: In air, 200 Hz is 1.7 m long and runs at 340 m/s. In a wire, it’s about 1000 km long.
  difficulty: 2
  case_of: what-carries-it
- key: what-carries-it-3
  concept: signal-chain
  kind: check
  dimension: application
  format: sort
  groups:
    A magnet and a current:
    - The coil in the speaker
    - The little motor that makes the phone buzz
    A field that changes:
    - Charging without a cable
    - A hum picked up from a wire in the wall
    Light in packets:
    - The camera chip
    - The LED on the back
  replies:
  - piece: The little motor that makes the phone buzz
    note: A coil beside a magnet, with an off-center weight on it.
  prompt: Which idea from this pathway is at work there?
  reference_answer: Everything in a phone is one of a few ideas.
  difficulty: 2
  case_of: what-carries-it
- key: into-the-phone
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 Hz in air: 340 ÷ 100 = 3.4 m.'
  - To catch tones up to 4000 Hz, you need more than 8000 samples in a second.
  - 8000 × 16 bits = 128,000 bits in a second.
  parts:
  - kind: number
    ask: How long is one wave in the air, in m?
    right: 2
    slips:
    - t: 0.5
      note: Speed ÷ frequency, not the other way around.
    - t: 57800
      note: Divide, don’t multiply.
    reply: 340 ÷ 170.
  - kind: number
    ask: How many samples fall on each wave? Round to whole numbers.
    right: 94
    tolerance: 1
    slips:
    - t: 340
      note: 16,000 samples are shared by 170 waves.
    - t: 2
      note: It needs more than 2. Here there are far more.
    reply: 16,000 ÷ 170.
  - kind: number
    ask: How many kilobits come up in each second?
    right: 256
    slips:
    - t: 16
      note: Each sample has 16 bits.
    - t: 32
      note: That’s in kilobytes.
    reply: 16,000 × 16 = 256,000.
  prompt: Your friend hums “good morning” at 170 Hz. Sound runs at 340 m/s. The phone takes 16,000 samples in a
    second, with 16 bits each.
  reference_answer: Plenty of samples for a hum. They’re there for the sharp sounds, like “s”, up to 8000 Hz.
  difficulty: 2
- key: into-the-phone-2
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 Hz in air: 340 ÷ 100 = 3.4 m.'
  - To catch tones up to 4000 Hz, you need more than 8000 samples in a second.
  - 8000 × 16 bits = 128,000 bits in a second.
  parts:
  - kind: choice
    ask: What becomes of the “s” on the old line?
    right:
    - The filter cuts most of it off
    wrong:
    - t: It comes through just as well
      note: Half of 8000 is 4000.
    - t: It gets turned into a hum
      note: Only without a filter, and then it would be at 2000 Hz.
    reply: Above 4000 Hz, nothing may get in.
  - kind: choice
    ask: That’s why “s” and “f” sound alike on old lines. What’s different on the new one?
    right:
    - Tones up to 8000 Hz get in
    wrong:
    - t: Each sample has more bits
      note: That only helps with quiet sounds.
    - t: Sound runs faster through it
      note: That wouldn’t change any tone.
    reply: Half of 16,000.
  prompt: An “s” has tones around 6000 Hz. An old phone line takes 8000 samples in a second, a new one 16,000.
  reference_answer: You need the high tones to tell an “s” from an “f”. Now you know why you had to spell names.
  difficulty: 2
  case_of: into-the-phone
- key: into-the-phone-3
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 Hz in air: 340 ÷ 100 = 3.4 m.'
  - To catch tones up to 4000 Hz, you need more than 8000 samples in a second.
  - 8000 × 16 bits = 128,000 bits in a second.
  parts:
  - kind: number
    ask: How many times as high is the voice as the hum?
    right: 100
    slips:
    - t: 0.01
      note: Divide the voice by the hum.
    - t: 10
      note: Count the zeros.
    reply: 0.01 ÷ 0.0001.
  - kind: choice
    ask: 'Somebody suggests: make the signal 100 times bigger at the chip. Does that help against the hum?'
    right:
    - No, the hum gets bigger, too
    wrong:
    - t: Yes, then the voice is 10,000 times as high
      note: Both are on the same wire by then.
    - t: Yes, hum can’t be made bigger
      note: An amplifier doesn’t know which is which.
    reply: The ratio stays.
  - kind: choice
    ask: Where should the amplifier sit, then?
    right:
    - Right at the microphone
    wrong:
    - t: Right at the speaker
      note: By then, all the hum is in there.
    - t: It doesn’t matter where
      note: The hum gets in on the way.
    reply: First bigger, then out on the wire.
  prompt: The microphone’s voltage is 0.01 V high. On the way to the chip, a wire picks up 0.0001 V of hum from
    the charger.
  reference_answer: Get strong before the noise comes. That’s why each microphone in a phone has its amplifier in
    its own tiny case.
  difficulty: 2
  case_of: into-the-phone
- key: over-the-air
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 16 states are 4 bits. 12,000 bits in a second need 3000 changes.'
  - 'Twice as far away: a quarter of the power.'
  - If the ratio falls from 15 to 3, it’s 2 bits instead of 4.
  parts:
  - kind: number
    ask: How many times in a second does it have to change the state?
    right: 6000
    slips:
    - t: 1500
      note: 16 states are 4 bits, not 16.
    - t: 24000
      note: Each state carries 4 bits.
    reply: 24,000 ÷ 4.
  - kind: number
    ask: You walk twice as far from the tower. Which share of the power is left, in %?
    right: 25
    slips:
    - t: 50
      note: Spread in two directions.
    reply: A quarter.
  prompt: Squeezed, the voice needs 24,000 bits in a second. Your phone uses 16 states of its wave.
  reference_answer: Then it may have to go down to 4 states, and change twice as often for the same voice.
  difficulty: 2
- key: over-the-air-2
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 16 states are 4 bits. 12,000 bits in a second need 3000 changes.'
  - 'Twice as far away: a quarter of the power.'
  - If the ratio falls from 15 to 3, it’s 2 bits instead of 4.
  parts:
  - kind: number
    ask: How many kilobits in a second got through before?
    right: 40
    slips:
    - t: 150
      note: Times the doublings, not times 15.
    - t: 160
      note: 1 + 15 = 16, and that’s 4 doublings.
    reply: 10 × 4.
  - kind: number
    ask: And now?
    right: 20
    slips:
    - t: 8
      note: A fifth of the signal isn’t a fifth of the speed.
    - t: 30
      note: '1 + 3 = 4: 2 doublings.'
    reply: 10 × 2.
  - kind: choice
    ask: Your voice needs 24. What does the phone do?
    right:
    - It squeezes the voice harder
    wrong:
    - t: It sends the same bits more slowly
      note: Then your words would take longer and longer.
    - t: It waits until the truck is gone
      note: A call can’t wait.
    reply: Less detail, fewer bits.
  prompt: 'At the tower, your signal is 15 times the noise. A truck parks in the way, and it’s only 3 times. The
    limit: width × doublings of 1 + signal ÷ noise. Your slice is 10 kHz wide.'
  reference_answer: That’s the moment when a call starts to sound tinny.
  difficulty: 2
  case_of: over-the-air
- key: over-the-air-3
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 16 states are 4 bits. 12,000 bits in a second need 3000 changes.'
  - 'Twice as far away: a quarter of the power.'
  - If the ratio falls from 15 to 3, it’s 2 bits instead of 4.
  parts:
  - kind: number
    ask: How many millionths of a second does the radio need?
    right: 10
    slips:
    - t: 100
      note: 3 ÷ 300,000 = 0.00001 s.
    - t: 0.01
      note: That’s in thousandths.
    reply: 0.00001 s.
  - kind: number
    ask: How many millionths of a second does the sound need for the 17 cm?
    right: 500
    slips:
    - t: 0.0005
      note: That’s in seconds.
    - t: 50
      note: 0.17 ÷ 340 = 0.0005 s.
    reply: 0.17 ÷ 340 = 0.0005 s.
  prompt: A tower is 3 km away. Radio runs at 300,000 km/s. Your voice runs from your mouth to the phone at 340
    m/s, 17 cm.
  reference_answer: The 17 cm in the air take 50 times as long as the 3 km to the tower.
  difficulty: 2
  case_of: over-the-air
- key: the-slowest-step
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller chain: 5, then 2, then 9 Mbit in a second. No more than 2 gets through.'
  - Doubling the 9 changes nothing. Doubling the 2 gives 4.
  - So first find the smallest one.
  parts:
  - kind: number
    ask: How many Mbit in a second get through in all?
    right: 2
    slips:
    - t: 20
      note: One of the stretches is slower.
    - t: 10422
      note: They come one after another. You can’t add them.
    reply: The slowest one sets the pace.
  - kind: choice
    ask: Somebody offers to double one stretch for you. Which one?
    right:
    - Your friend’s radio
    wrong:
    - t: The fiber
      note: It already carries 5000 times what gets through.
    - t: Your own radio
      note: It’s waiting for the slow one.
    reply: Then it’s 4.
  prompt: 'A video goes through four stretches, with these limits in Mbit per second: your radio 20, fiber 10,000,
    a server 400, your friend’s radio 2.'
  reference_answer: Improving anything else is money for nothing.
  difficulty: 2
- key: the-slowest-step-2
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller chain: 5, then 2, then 9 Mbit in a second. No more than 2 gets through.'
  - Doubling the 9 changes nothing. Doubling the 2 gives 4.
  - So first find the smallest one.
  parts:
  - kind: number
    ask: How many ms is that in all?
    right: 97
    slips:
    - t: 60
      note: That’s the biggest. But delays add up.
    - t: 37
      note: The waiting counts as well.
    reply: 20 + 1 + 15 + 60 + 1.
  - kind: choice
    ask: Where’s the most to gain?
    right:
    - In the waiting
    wrong:
    - t: In the fiber, with faster light
      note: Nothing is faster than light, and in glass it’s 200,000 km/s.
    - t: In the radio
      note: At most 2 ms.
    reply: 60 of 97.
  prompt: 'A call has these delays, in ms: collecting 20 ms of voice, 1 by radio, 15 through 3000 km of fiber, 60
    waiting in line so that nothing stutters, 1 by radio.'
  reference_answer: 'Speeds: the slowest decides. Delays: all of them add up.'
  difficulty: 2
  case_of: the-slowest-step
- key: the-slowest-step-3
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller chain: 5, then 2, then 9 Mbit in a second. No more than 2 gets through.'
  - Doubling the 9 changes nothing. Doubling the 2 gives 4.
  - So first find the smallest one.
  parts:
  - kind: number
    ask: After 50 copies, how many units of hiss are on the tape?
    right: 50
    slips:
    - t: 1
      note: Each copy brings more.
    reply: 1 for each copy.
  - kind: choice
    ask: And in the file?
    right:
    - None that got added
    wrong:
    - t: 50 units as well
      note: Each time, the small errors are rounded away.
    - t: Only the hiss of the last copy
      note: That gets rounded away, too.
    reply: 0.1 becomes 0 again, and 0.9 becomes 1.
  - kind: choice
    ask: When does it go wrong with bits?
    right:
    - When noise is bigger than half the gap
    wrong:
    - t: When there are more than 100 copies
      note: The number doesn’t matter, as long as each step works.
    - t: When the file is very long
      note: Each bit is refreshed on its own.
    reply: Then a 0 is taken for a 1.
  prompt: 'An old tape gets copied from tape to tape, and each copy adds 1 unit of hiss. A file gets copied as bits,
    and each time, every bit is made fresh: clearly 0 or clearly 1.'
  reference_answer: That’s why your message crosses ten stations and an ocean without a scratch.
  difficulty: 2
  case_of: the-slowest-step
- key: chain-code
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  code:
  - 'speeds = [20, 100, 4, 6]     # Mbit per second'
  - print(sum(speeds))
  solved:
  - 'A smaller one: min([5, 2, 9]) is 2. sum([5, 2, 9]) is 16.'
  - 'Speeds in a row: min. Delays in a row: sum.'
  - If you mix them up, you’ll buy the wrong thing.
  parts:
  - kind: number
    ask: What does it print?
    right: 130
    slips:
    - t: 6
      note: The smallest speed is what counts. But what does the code do?
    - t: 100
      note: It adds them all up.
    reply: 20 + 100 + 4 + 6.
  - kind: choice
    ask: What should it say?
    right:
    - min(speeds)
    wrong:
    - t: max(speeds)
      note: Then the fastest would set the pace.
    - t: sum(speeds) / 4
      note: The average of a chain says nothing.
    reply: '4: the slowest stretch.'
  prompt: How fast is the whole chain? Read the code before you run it.
  reference_answer: 'Water through four pipes in a row: the thinnest one decides.'
  difficulty: 2
- key: chain-code-2
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  code:
  - bit = 1
  - 'for station in range(3):'
  - '    bit = round(bit + 0.4)'
  - print(bit)
  solved:
  - 'A smaller one: min([5, 2, 9]) is 2. sum([5, 2, 9]) is 16.'
  - 'Speeds in a row: min. Delays in a row: sum.'
  - If you mix them up, you’ll buy the wrong thing.
  parts:
  - kind: number
    ask: What does it print?
    right: 1
    slips:
    - t: 2.2
      note: After each step, it’s rounded.
    - t: 0.4
      note: It starts at 1.
    reply: 1.4 becomes 1, each time.
  - kind: choice
    ask: Each station adds 0.6 instead. What happens?
    right:
    - The bit is wrong after one step
    wrong:
    - t: It stays 1, rounding saves it
      note: round(1.6) is 2.
    - t: It only goes wrong after three
      note: The first one is already too much.
    reply: 0.6 is more than half the gap.
  prompt: A bit is a height of 0 or 1. Each station adds some noise and then makes it fresh. Read the code before
    you run it.
  reference_answer: 'Below half the gap: perfect, forever. Above: wrong at once.'
  difficulty: 2
  case_of: chain-code
- key: chain-code-3
  concept: signal-chain
  kind: check
  dimension: application
  format: steps
  code:
  - 'delay = {"collect": 20, "fiber": 15, "waiting": 60}'
  - print(max(delay, key=delay.get))
  solved:
  - 'A smaller one: min([5, 2, 9]) is 2. sum([5, 2, 9]) is 16.'
  - 'Speeds in a row: min. Delays in a row: sum.'
  - If you mix them up, you’ll buy the wrong thing.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - waiting
    wrong:
    - t: fiber
      note: 15 is less than 60.
    - t: '60'
      note: max looks for the name with the biggest number.
    reply: 60 is the biggest.
  - kind: number
    ask: The waiting is brought down to 10. How many ms is the whole delay then?
    right: 45
    slips:
    - t: 95
      note: That’s before.
    - t: 35
      note: 'All of them count: 20 + 15 + 10.'
    reply: 20 + 15 + 10.
  prompt: Which delay matters most? Read the code before you run it.
  reference_answer: Measure first, then fix the biggest one.
  difficulty: 2
  case_of: chain-code
- key: chain-recall-1
  concept: signal-chain
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A voice message crosses an ocean.
  reference_answer: Same message, many carriers.
  difficulty: 1
  text: On the way, {{the carrier}} changes from air to charge to radio to light. {{The pattern}} stays. The {{slowest}}
    stretch sets the pace.
  decoys:
  - the message
  - the speed
  - longest
- key: chain-recall-2
  concept: signal-chain
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A chain has stretches of 50, 8, 300 and 12 Mbit per second. How many get through?
  reference_answer: The slowest one.
  difficulty: 1
  answer: 8
  tolerance: 0
  unit: Mbit/s
- key: chain-recall-3
  concept: signal-chain
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A song is copied 20 times, once from tape to tape, once as a file.
  reference_answer: Rounding wipes the small errors away.
  difficulty: 1
  text: On the tape, the hiss {{adds up}}. In the file, each bit is {{made fresh}} at each step, as long as the
    noise is less than {{half the gap}}.
  decoys:
  - stays the same
  - left as it is
  - the whole signal
- key: chain-apply-1
  concept: signal-chain
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A message of 6 Mbit goes through stretches of 30, 2 and 12 Mbit per second. How many seconds does it take,
    at the least?
  reference_answer: 6 ÷ 2.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: s
- key: chain-apply-2
  concept: signal-chain
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A call crosses 8000 km of fiber, where light runs at 200,000 km/s. On top come 70 ms in the devices. How
    many ms until the friend hears it?
  reference_answer: 8000 ÷ 200,000 = 0.04 s, so 40 + 70.
  difficulty: 3
  answer: 110
  tolerance: 0
  unit: ms
- key: chain-distinguish-1
  concept: signal-chain
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your video call is bad. Is it a matter of speed or of delay?
  reference_answer: 'Coarse: too few bits. Late: too long on the way. More Mbit don’t help against the second one.'
  difficulty: 3
  groups:
    Speed:
    - The picture is coarse, but talking works well
    - It gets better when you turn off the picture
    Delay:
    - You keep interrupting each other
    - The picture is sharp, but each answer comes late
  replies:
  - piece: You keep interrupting each other
    note: Each of you hears too late that the other one has begun.
- key: chain-transfer-1
  concept: signal-chain
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'In a kitchen, one person chops, one cooks and one serves. Each hour: 40, 12 and 30 plates. Where do you
    put the new helper?'
  reference_answer: '12 plates an hour: that’s all that gets out.'
  difficulty: 3
  options:
  - text: At the stove
    correct: true
  - text: At the chopping board
    note: 40 is already far more than can be cooked.
  - text: Wherever they like, it’s all one kitchen
    note: Only the slowest step limits it.
- key: chain-transfer-2
  concept: signal-chain
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A story is whispered from ear to ear through 20 people. What keeps it right until the end?
  reference_answer: Made fresh at each step, like a bit.
  difficulty: 3
  options:
  - text: Everyone repeats it back and fixes it
    correct: true
  - text: Everyone whispers a bit louder
    note: Small errors still add up.
  - text: Fewer words in each sentence
    note: Errors still add up, from ear to ear.
- key: chain-connect-1
  concept: signal-chain
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The voice needs 24 kilobits. The stretches allow 40, 900 and 20. So it doesn’t fit. The code says True.
    Fix the wrong line.
  reference_answer: '20 is less than 24: the last stretch is too slow.'
  difficulty: 3
  code: true
  lines:
  - needs = 24
  - stretches = [40, 900, 20]
  - limit = max(stretches)
  - print(limit >= needs)
  wrong: 2
  fix: limit = min(stretches)
  decoys:
  - limit = sum(stretches)
  - limit = stretches[0]
  replies:
  - piece: limit = sum(stretches)
    note: They come one after another.
  - piece: limit = stretches[0]
    note: The first one is only the beginning.
---

## Good morning, 3000 km away {#way}
<!-- locator: Idea 1 -->
<!-- concept: signal-chain -->
<!-- short -->

Somebody says “good morning” into a phone. You know each piece of the way by now: sound, voltage, samples, radio, noise, coil. Now put them together.

<!-- figure: 1 -->

<!-- task: from-mouth-to-ear -->

<!-- task: what-carries-it -->

<!-- task: into-the-phone -->

<!-- task: over-the-air -->

## What holds it up? {#pace}
<!-- locator: Idea 2 -->
<!-- concept: signal-chain -->
<!-- short -->

### Move your friend away

<!-- figure: 2 -->

### What are they waiting for?

<!-- figure: 3 -->

### Ten stations, no scratch

<!-- figure: 4 -->

<!-- task: the-slowest-step -->

<!-- task: chain-code -->

### Tell a friend
The message stays, its carrier changes: air, charge, radio, light, and back. Delays add up, but the slowest stretch alone sets the speed. And bits get through clean, because each station makes them fresh.

Last puzzle: three phones lie on your table. One dies by noon, one hums, and one gets slow as soon as you leave the room. You know all you need.

## The whole way, with numbers {#full-numbers}
<!-- locator: Full text -->

1. **Mouth to phone:** squeezed air, 340 m/s, less than 1 ms for 20 cm.
2. **Microphone:** a thin skin moves, and its voltage is about a thousandth of a volt. It’s made bigger right there.
3. **Filter and sampler:** nothing above 8000 Hz, then 16,000 samples in a second with 16 bits: 256,000 bits in a second.
4. **Squeezing:** what your ear wouldn’t miss is left out. About 24,000 bits in a second are left.
5. **Radio:** check bits are added, states chosen, charge shaken. 10 millionths of a second to the tower, where a billionth of a watt or less arrives.
6. **Fiber:** infrared light, 200,000 km/s, made fresh every 100 km or so.
7. **Back again:** states, bits, voltage, current, coil, air.

It takes about a tenth of a second. Most of that is waiting.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sound](https://openstax.org/books/college-physics-2e/pages/17-1-sound), [Faraday’s Law of Induction](https://openstax.org/books/college-physics-2e/pages/23-2-faradays-law-of-induction-lenzs-law) and [The Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum) in College Physics 2e by OpenStax, a free textbook.
