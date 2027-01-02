---
slug: sampling-a-signal
title: Sampling
objectives:
- Say how often you have to measure a sound so that nothing is lost
- Work out how much room a recording takes
- Tell apart too few measurements and too coarse ones
concepts:
- sampling-a-signal
exercises:
- key: often-enough
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the highest tone has 50 waves in a second.'
  - 'Each wave has a top and a bottom, so you need more than 2 measurements for each: more than 100 in a second.'
  - At 120 you’re on the safe side.
  parts:
  - kind: number
    ask: More than how many measurements in a second does it need at the very least?
    right: 6800
    slips:
    - t: 3400
      note: That’s one for each wave. You need more than two.
    - t: 1700
      note: Twice as many, not half.
    reply: 2 × 3400.
  - kind: choice
    ask: Is 8000 enough?
    right:
    - Yes, with some room to spare
    wrong:
    - t: No, it has to be 10 times as many
      note: More than two for each wave is enough.
    - t: Only if the speaker talks slowly
      note: It depends on the highest tone, not on the pace.
    reply: 8000 is more than 6800.
  prompt: A phone call carries tones up to 3400 Hz. It’s measured 8000 times in a second.
  reference_answer: The bit to spare makes it easier to cut off everything above.
  difficulty: 2
- key: often-enough-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the highest tone has 50 waves in a second.'
  - 'Each wave has a top and a bottom, so you need more than 2 measurements for each: more than 100 in a second.'
  - At 120 you’re on the safe side.
  parts:
  - kind: number
    ask: More than how many measurements in a second would it need?
    right: 300
    slips:
    - t: 150
      note: More than two for each wave.
    - t: 75
      note: Twice, not half.
    reply: 2 × 150.
  - kind: number
    ask: Up to which tone, in Hz, is the device good enough?
    right: 125
    slips:
    - t: 250
      note: Half of it.
    - t: 500
      note: Half of it, not twice.
    reply: Half of 250.
  prompt: A doctor wants to record a heart. What matters in its curve has tones up to 150 Hz. The device measures
    250 times in a second.
  reference_answer: Above 125 Hz, this device can’t be trusted. The doctor needs a faster one.
  difficulty: 2
  case_of: often-enough
- key: often-enough-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the highest tone has 50 waves in a second.'
  - 'Each wave has a top and a bottom, so you need more than 2 measurements for each: more than 100 in a second.'
  - At 120 you’re on the safe side.
  parts:
  - kind: number
    ask: Up to which tone, in Hz, is that good enough?
    right: 22050
    slips:
    - t: 44100
      note: Half of it.
    - t: 20000
      note: That’s what the ear can do. The device can do a bit more.
    reply: 44,100 ÷ 2.
  - kind: choice
    ask: An ad praises 192,000 measurements in a second “for finer music”. What do you say?
    right:
    - Nobody hears what it adds
    wrong:
    - t: It’s true, the curve gets smoother
      note: Below 20,000 Hz, it was already complete.
    - t: It’s worse, it skips tones
      note: It doesn’t skip any. But they were all there before.
    reply: It adds tones above 22,050 Hz.
  prompt: Music is measured 44,100 times in a second. People hear tones up to about 20,000 Hz.
  reference_answer: Bats might enjoy it.
  difficulty: 2
  case_of: often-enough
- key: how-much-room
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1000 measurements in a second with 8 bits each.'
  - 1000 × 8 = 8000 bits in a second. That’s 1000 bytes, because 8 bits are a byte.
  - 'In a minute: 60 × 1000 = 60,000 bytes.'
  parts:
  - kind: number
    ask: How many bits is that in a second?
    right: 64000
    slips:
    - t: 8000
      note: Each measurement has 8 of them.
    - t: 1000
      note: Times, not divided by.
    reply: 8000 × 8.
  - kind: number
    ask: How many kilobytes is a voice message of 10 s? 8 bits are a byte.
    right: 80
    slips:
    - t: 640
      note: That’s in kilobits.
    - t: 8
      note: That’s one second.
    reply: 64,000 ÷ 8 = 8000 bytes, times 10.
  prompt: A call is measured 8000 times in a second, with 8 bits each time.
  reference_answer: 80 kB without any tricks. In truth, your phone squeezes it to a tenth of that.
  difficulty: 2
- key: how-much-room-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1000 measurements in a second with 8 bits each.'
  - 1000 × 8 = 8000 bits in a second. That’s 1000 bytes, because 8 bits are a byte.
  - 'In a minute: 60 × 1000 = 60,000 bytes.'
  parts:
  - kind: number
    ask: How many kilobits is that in a second?
    right: 1600
    slips:
    - t: 800
      note: There are two ears.
    - t: 50
      note: Times 16 bits, times 2 ears.
    reply: 50,000 × 16 × 2 = 1,600,000 bits.
  - kind: number
    ask: How many megabytes is that in 10 s?
    right: 2
    slips:
    - t: 16
      note: That’s in megabits. 8 bits are a byte.
    - t: 0.2
      note: That’s one second.
    reply: 16,000,000 bits ÷ 8.
  prompt: A game records sound 50,000 times in a second, with 16 bits each, for two ears.
  reference_answer: 12 MB for each minute. That’s why music gets squeezed.
  difficulty: 2
  case_of: how-much-room
- key: how-much-room-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1000 measurements in a second with 8 bits each.'
  - 1000 × 8 = 8000 bits in a second. That’s 1000 bytes, because 8 bits are a byte.
  - 'In a minute: 60 × 1000 = 60,000 bytes.'
  parts:
  - kind: number
    ask: How many bytes does it save in an hour?
    right: 120
    slips:
    - t: 60
      note: 2 bytes each time.
    - t: 7200
      note: Once a minute, not once a second.
    reply: 60 × 2.
  - kind: choice
    ask: The greenhouse warms up and cools down over hours. Would once a second be better?
    right:
    - No, it only needs more room
    wrong:
    - t: Yes, then you’d see more
      note: Nothing happens in there within a second.
    - t: No, then the temperature would be wrong
      note: It would be right, 60 times over.
    reply: Slow things need few measurements.
  prompt: A thermometer in a greenhouse measures once a minute, with 2 bytes each time.
  reference_answer: How often to measure depends on how fast the thing can change.
  difficulty: 2
  case_of: how-much-room
- key: often-or-fine
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: sort
  groups:
    More often:
    - High tones are missing
    - A fast blink isn’t in the curve at all
    More bits:
    - Quiet spots sound grainy
    - The curve moves in coarse steps
  replies:
  - piece: Quiet spots sound grainy
    note: A whisper is only a few steps high there.
  prompt: 'A recording isn’t good. What would help: measure more often, or with more bits?'
  reference_answer: How often decides how high the tones may be. How many bits decides how small a difference still
    counts.
  difficulty: 2
- key: often-or-fine-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: sort
  groups:
    Often enough:
    - The tide at a pier
    - The temperature of your room
    Far too slow:
    - A guitar string
    - The wings of a fly
  replies:
  - piece: The wings of a fly
    note: They beat about 200 times in a second.
  prompt: Is once in a second often enough?
  reference_answer: More than two measurements for each up and down. The tide takes half a day for one.
  difficulty: 2
  case_of: often-or-fine
- key: often-or-fine-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: sort
  groups:
    A smooth curve:
    - The voltage from a microphone
    - The pressure of the air at your ear
    A row of numbers:
    - A song on your phone
    - A table of temperatures, one for each hour
  replies:
  - piece: A song on your phone
    note: 44,100 numbers for each second and ear.
  prompt: One is a curve you can measure as finely as you like, the other is a row of numbers. Which is which?
  reference_answer: Sampling goes from left to right, a loudspeaker goes back.
  difficulty: 2
  case_of: often-or-fine
- key: curve-to-numbers
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: order
  items:
  - The air pushes on the microphone
  - A smooth voltage comes up
  - Everything too high is cut off
  - The height is measured at even times
  - Each height is rounded and written as bits
  decoys:
  - The chip asks the speaker to wait
  replies:
  - piece: The chip asks the speaker to wait
    note: 8000 times in a second, it’s fast enough.
  - piece: The height is measured at even times
    before: Everything too high is cut off
    note: Afterward it’s too late. You’ll see why in the next lesson.
  prompt: How does your voice become a row of bits? One piece doesn’t belong.
  reference_answer: First cut off what’s too fast, then measure.
  difficulty: 2
- key: curve-to-numbers-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: order
  items:
  - The phone reads the next number
  - A voltage of that height comes up
  - Steps get smoothed into a curve
  - The curve drives a current through a coil
  - The loudspeaker pushes the air
  decoys:
  - The missing points are made up by chance
  replies:
  - piece: The missing points are made up by chance
    note: There’s only one curve that fits. Nothing is made up.
  - piece: Steps get smoothed into a curve
    before: A voltage of that height comes up
    note: There has to be a step first.
  prompt: And how does a row of numbers become sound again? One piece doesn’t belong.
  reference_answer: 'The smoothing isn’t a guess: only one smooth curve without tones that are too high fits all
    the points.'
  difficulty: 2
  case_of: curve-to-numbers
- key: curve-to-numbers-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: order
  items:
  - Find out how fast the ground can shake
  - Take the fastest shaking that matters
  - Measure more than twice as often
  - Choose how small a shaking should still count
  - Take enough bits for that
  decoys:
  - Measure as often as the chip can
  replies:
  - piece: Measure as often as the chip can
    note: That fills your memory with numbers that tell you nothing new.
  - piece: Measure more than twice as often
    before: Take the fastest shaking that matters
    note: Twice as often as what?
  prompt: You build a device for earthquakes. In which order do you decide? One piece doesn’t belong.
  reference_answer: First how often, then how fine.
  difficulty: 2
  case_of: curve-to-numbers
- key: true-for-sampling
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “more measurements are always better.”'
  - Once you have more than two for the highest tone, the curve is complete.
  - After that, you only fill the memory. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Ask how fast the curve can move between them.
    inOrder:
    - Yes, always
    - Not always
    reply: If there are no tones that are too high, there’s only one curve that fits.
  - kind: choice
    ask: What does it take for that?
    right:
    - More than two for each wave of the highest tone
    wrong:
    - t: An endless number of measurements
      note: Two and a bit are enough.
    - t: A very quiet room
      note: Noise is a trouble of its own.
    reply: Then the curve has no time to do anything in secret.
  prompt: '**Claim:** between two measurements, something always gets lost.'
  reference_answer: That sounds like magic, but it has been proven. All of digital sound rests on it.
  difficulty: 2
- key: true-for-sampling-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “more measurements are always better.”'
  - Once you have more than two for the highest tone, the curve is complete.
  - After that, you only fill the memory. The claim breaks.
  parts:
  - kind: choice
    ask: Can you?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: 'What do more bits change: how often, or how finely?'
    inOrder:
    - Yes, always
    - Not always
    reply: Only how finely you measure.
  - kind: choice
    ask: You go from 8 to 16 bits. What do you gain?
    right:
    - Much finer steps
    wrong:
    - t: Twice as many steps
      note: Each bit doubles them, 8 times over.
    - t: Twice as many seconds
      note: It takes twice as much room.
    reply: 65,536 steps instead of 256.
  prompt: '**Claim:** if you measure with twice as many bits, you can record tones that are twice as high.'
  reference_answer: Often and fine are two different knobs.
  difficulty: 2
  case_of: true-for-sampling
- key: true-for-sampling-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “more measurements are always better.”'
  - Once you have more than two for the highest tone, the curve is complete.
  - After that, you only fill the memory. The claim breaks.
  parts:
  - kind: choice
    ask: Are they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What if you always hit the wave just as it crosses zero?
    inOrder:
    - Yes, always
    - Not always
    reply: Then you’d measure 0, 0, 0, 0.
  - kind: choice
    ask: So what’s the rule?
    right:
    - More than two
    wrong:
    - t: Exactly three
      note: 2.1 are enough.
    - t: At least ten
      note: That’s more than you need.
    reply: Just a bit more, and you can’t miss it forever.
  prompt: '**Claim:** exactly two measurements for each wave are enough.'
  reference_answer: The rule says “more than twice”, and the “more” matters.
  difficulty: 2
  case_of: true-for-sampling
- key: sampling-code
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  code:
  - samples = [0] * 160_000
  - rate = 8000
  - print(len(samples) / rate)
  solved:
  - 'A smaller one: 300 samples, 100 in a second. That’s 300 / 100 = 3 s.'
  - With 2 bytes each, it’s 600 bytes.
  - 'Always ask: is it bits or bytes, for each second or in all?'
  parts:
  - kind: number
    ask: What does it print?
    right: 20
    slips:
    - t: 8000
      note: That’s how many there are in each second.
    - t: 160000
      note: They’re divided by the rate.
    reply: 160,000 / 8000.
  - kind: choice
    ask: A player thinks the rate is 16,000. What do you hear?
    right:
    - It’s over in 10 s and too high
    wrong:
    - t: It takes 40 s and is too low
      note: It takes more of them in each second.
    - t: It takes 20 s, as before
      note: 160,000 ÷ 16,000 = 10.
    reply: Twice as fast, and every tone an octave up.
  prompt: How long is this recording? Read the code before you run it.
  reference_answer: The numbers alone don’t say how fast they belong. The rate has to come along.
  difficulty: 2
- key: sampling-code-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  code:
  - from math import sin, pi
  - tone, rate = 1000, 4000
  - wave = [sin(2*pi*tone*n/rate) for n in range(4)]
  - print([round(h) for h in wave])
  solved:
  - 'A smaller one: 300 samples, 100 in a second. That’s 300 / 100 = 3 s.'
  - With 2 bytes each, it’s 600 bytes.
  - 'Always ask: is it bits or bytes, for each second or in all?'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[0, 1, 0, -1]'
    wrong:
    - t: '[0, 1, 2, 3]'
      note: Those are the numbers n.
    - t: '[1, 1, 1, 1]'
      note: Each step is a quarter of a wave further.
    reply: Start, top, middle, bottom.
  - kind: choice
    ask: And at 2000 measurements in a second?
    right:
    - Zeros only
    wrong:
    - t: The same, just shorter
      note: Now each step is half a wave.
    - t: Ones only
      note: It hits the wave where it crosses zero.
    reply: 'Exactly two for each wave: you miss every top.'
  prompt: A tone of 1000 Hz, measured 4000 times in a second. Read the code before you run it.
  reference_answer: At exactly twice, it can go wrong. So always a bit more.
  difficulty: 2
  case_of: sampling-code
- key: sampling-code-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  code:
  - heights = [0.1, 1.2, 2.9, 2.4]
  - print([round(h) for h in heights])
  solved:
  - 'A smaller one: 300 samples, 100 in a second. That’s 300 / 100 = 3 s.'
  - With 2 bytes each, it’s 600 bytes.
  - 'Always ask: is it bits or bytes, for each second or in all?'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[0, 1, 3, 2]'
    wrong:
    - t: '[0.1, 1.2, 2.9, 2.4]'
      note: round makes whole numbers.
    - t: '[0, 1, 2, 2]'
      note: 2.9 is closest to 3.
    reply: Each height goes to the nearest step.
  - kind: number
    ask: How far off is the 2.4, at most, after rounding? Say it in steps.
    right: 0.4
    slips:
    - t: 0.6
      note: It goes to 2.
    - t: 2.4
      note: Compare 2.4 and 2.
    reply: 2.4 and 2.
  prompt: A curve is measured with only 2 bits, so 4 steps. Read the code before you run it.
  reference_answer: Each height is off by up to half a step. With more bits, the steps get smaller.
  difficulty: 2
  case_of: sampling-code
- key: sampl-recall-1
  concept: sampling-a-signal
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You want to record a flute. Its highest tone has 5000 waves in a second.
  reference_answer: More than two for each wave. Bits are for how fine.
  difficulty: 1
  text: You have to measure {{more than}} 10,000 times in a second. Then the curve is {{complete}}. To catch very
    soft sounds as well, you take more {{bits}}.
  decoys:
  - exactly
  - nearly complete
  - measurements
- key: sampl-recall-2
  concept: sampling-a-signal
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A recorder measures 32,000 times in a second. Below which frequency must all tones be, in Hz, so that
    it gets them right?
  reference_answer: Half of 32,000.
  difficulty: 1
  answer: 16000
  tolerance: 0
  unit: Hz
- key: sampl-recall-3
  concept: sampling-a-signal
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'A recording sounds dull: all cymbals are missing. Another one hisses in quiet spots.'
  reference_answer: 'How often: high tones. How fine: quiet tones.'
  difficulty: 1
  text: The first was measured {{too rarely}}. The second has {{too few}} bits for each height, so the steps are
    {{too coarse}}.
  decoys:
  - too often
  - too many
  - too fine
- key: sampl-apply-1
  concept: sampling-a-signal
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A smartwatch measures your pulse 50 times in a second, with 2 bytes each. How many kilobytes is that in
    10 minutes?
  reference_answer: 50 × 2 × 600 = 60,000 bytes.
  difficulty: 3
  answer: 60
  tolerance: 0
  unit: kB
- key: sampl-apply-2
  concept: sampling-a-signal
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each step should be at most 0.01 V, and the curve goes from 0 to 2.56 V. How many bits do you need?
  reference_answer: 2.56 ÷ 0.01 = 256 steps, and that’s 8 doublings.
  difficulty: 3
  answer: 8
  tolerance: 0
  unit: bits
- key: sampl-distinguish-1
  concept: sampling-a-signal
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your friend changes one thing about a recorder. Which change makes high tones possible, which makes quiet
    tones clearer?
  reference_answer: 'Often: high. Fine: quiet.'
  difficulty: 3
  groups:
    Higher tones:
    - From 8000 to 16,000 measurements in a second
    - A microphone that can follow faster shaking
    Quieter tones:
    - From 8 to 16 bits for each height
    - Steps of 0.001 V instead of 0.1 V
  replies:
  - piece: A microphone that can follow faster shaking
    note: What the microphone swallows, nobody can measure.
- key: sampl-transfer-1
  concept: sampling-a-signal
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A security camera takes one picture each minute. A thief needs 40 seconds. What follows?
  reference_answer: Whatever is faster than your measuring can slip through.
  difficulty: 3
  options:
  - text: The thief may be in no picture at all
    correct: true
  - text: The thief is in at least one picture
    note: 40 s fit between two pictures.
  - text: The pictures will be blurred
    note: Each picture is as sharp as before.
- key: sampl-transfer-2
  concept: sampling-a-signal
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You check a plant once a week. It droops and recovers every 3 days. What should you do?
  reference_answer: One up and down takes 3 days, so at most 1.5 days may lie between two looks.
  difficulty: 3
  options:
  - text: Look at it every day
    correct: true
  - text: Look more closely, with a magnifying glass
    note: That’s more bits, not more often.
  - text: Look twice a week
    note: 3.5 days are still longer than one up and down.
- key: sampl-connect-1
  concept: sampling-a-signal
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A call has 8000 samples in a second, 8 bits each. How many kilobytes is a minute? It should be 480. The
    code prints 3840. Fix the wrong line.
  reference_answer: 3,840,000 bits are 480,000 bytes, so 480 kB.
  difficulty: 3
  code: true
  lines:
  - rate, bits, seconds = 8000, 8, 60
  - total = rate * bits * seconds
  - kilobytes = total / 1000
  - print(kilobytes)
  wrong: 2
  fix: kilobytes = total / 8 / 1000
  decoys:
  - kilobytes = total * 8 / 1000
  - kilobytes = total / 60 / 1000
  replies:
  - piece: kilobytes = total * 8 / 1000
    note: Bits to bytes gets smaller, not bigger.
  - piece: kilobytes = total / 60 / 1000
    note: Then you’re back at one second, and still in bits.
---

## What happens between the dots? {#often}
<!-- locator: Idea 1 -->
<!-- concept: sampling-a-signal -->
<!-- short -->

Your voice is a smooth curve. Your phone can only store numbers. So it measures the height, waits for an eighth of a millisecond, and measures again.

<!-- figure: 1 -->

### Measure more often

<!-- figure: 2 -->

### Secrets in the gap?

<!-- figure: 3 -->

<!-- task: often-enough -->

<!-- task: curve-to-numbers -->

## How fine? {#fine}
<!-- locator: Idea 2 -->
<!-- concept: sampling-a-signal -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: often-or-fine -->

<!-- task: how-much-room -->

<!-- task: true-for-sampling -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: sampling-a-signal -->
<!-- short -->

<!-- task: sampling-code -->

### Tell a friend
Measure a sound more than twice for each wave of its highest tone, and nothing is lost, not even in the gaps. More bits make quiet tones clearer. More samples only help with higher tones.

Next puzzle: a tone is too high, and nobody has cut it off. Does the recording just miss it? Worse. It makes up a new one.

## Why nothing gets lost {#full-proof}
<!-- locator: Full text -->

You know that each sound is made of pure tones. Say they all lie below 4000 Hz, and you take 8000 samples in a second.

Could a second curve go through the same dots? The difference between the two would be zero at each dot. To get up and back to zero between two dots, it would need at least half a wave in 1/8000 s. That’s a tone of 4000 Hz or more. But there are none that high. So the difference is zero everywhere, and there’s only one curve.

Harry Nyquist had the idea in 1928, Claude Shannon proved it in 1949.

## How many bits? {#full-bits}
<!-- locator: Full text -->

Each bit doubles the steps and halves the rounding error. Half the height is a quarter of the power, and that’s about 6 dB. So each bit makes the hiss from rounding 6 dB quieter.

- 8 bits: 256 steps, the hiss is about 50 dB below the loudest tone. Enough for a call.
- 16 bits: 65,536 steps, about 98 dB. Enough for a concert.
- 24 bits: for recording, so nobody has to set the volume exactly.

The microphone and the room hiss as well. Bits below that hiss only measure noise.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Sampling Theorem](https://www.dspguide.com/ch3/2.htm) in The Scientist and Engineer’s Guide to Digital Signal Processing by Steven W. Smith, free to read.
