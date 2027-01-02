---
slug: noise-and-the-speed-limit
title: Noise and the speed limit
objectives:
- Say how much louder than the noise a signal has to be for one more bit
- Work out the speed limit of a channel from its width and its noise
- Decide between more power, more room and less noise
concepts:
- noise-and-the-speed-limit
exercises:
- key: louder-than-the-hiss
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: signal 3, noise 1. Together that’s 4, and 4 is 2 × 2.'
  - So 2 bits for each wave.
  - 'Signal 7, noise 1: 8 = 2 × 2 × 2, so 3 bits.'
  parts:
  - kind: number
    ask: How many bits is each wave worth, at most?
    right: 4
    slips:
    - t: 15
      note: That’s how much louder it is.
    - t: 16
      note: That’s the number. Count the doublings.
    reply: 16 = 2 × 2 × 2 × 2.
  - kind: number
    ask: A microwave oven turns on. Now there are 5 units of noise. How many bits are left?
    right: 2
    slips:
    - t: 3
      note: 15 ÷ 5 is 3. And 1 + 3?
    - t: 4
      note: The noise has changed.
    reply: 1 + 3 = 4 = 2 × 2.
  prompt: 'On a table, your phone gets 15 units of signal and 1 unit of noise. The rule: take 1 + signal ÷ noise,
    and count how often 1 has to double to get there.'
  reference_answer: The signal is the same as before. Only the noise grew, and half of the speed is gone.
  difficulty: 2
- key: louder-than-the-hiss-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: signal 3, noise 1. Together that’s 4, and 4 is 2 × 2.'
  - So 2 bits for each wave.
  - 'Signal 7, noise 1: 8 = 2 × 2 × 2, so 3 bits.'
  parts:
  - kind: number
    ask: How many bits is a wave worth far away?
    right: 2
    slips:
    - t: 3
      note: 1 + 3 = 4. Count the doublings.
    reply: 4 = 2 × 2.
  - kind: number
    ask: How many times as fast is it two steps closer?
    right: 2
    slips:
    - t: 5
      note: The signal is 5 times as strong, but what counts is the bits.
    - t: 4
      note: That’s the bits up close.
    reply: 4 bits instead of 2.
  prompt: 'Far from the router, your laptop gets 3 units of signal and 1 of noise. Two steps closer, it’s 15 and
    1. The rule: take 1 + signal ÷ noise, and count the doublings.'
  reference_answer: 5 times the signal, twice the speed.
  difficulty: 2
  case_of: louder-than-the-hiss
- key: louder-than-the-hiss-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: signal 3, noise 1. Together that’s 4, and 4 is 2 × 2.'
  - So 2 bits for each wave.
  - 'Signal 7, noise 1: 8 = 2 × 2 × 2, so 3 bits.'
  parts:
  - kind: number
    ask: How many bits is that?
    right: 10
    slips:
    - t: 1024
      note: Count how often you have to double 1.
    - t: 512
      note: Halve it again and again, and count.
    reply: 1024 is 10 doublings.
  - kind: number
    ask: 'The speaker talks twice as loud: 2047 units. How many bits now?'
    right: 11
    slips:
    - t: 20
      note: 1 + 2047 = 2048. That’s one more doubling.
    - t: 10
      note: 2048 is one doubling more.
    reply: 2048 = 2 × 1024.
  prompt: 'In a quiet hall, a microphone gets 1023 units of voice and 1 of hiss. The rule: take 1 + signal ÷ noise,
    and count the doublings.'
  reference_answer: Twice the power, and it’s just one bit more.
  difficulty: 2
  case_of: louder-than-the-hiss
- key: speed-limit
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 MHz wide, signal 7 times the noise. 1 + 7 = 8, so 3 bits.'
  - 1 million × 3 = 3 million bits in a second.
  - 'Twice as wide with the same ratio: 6 million.'
  parts:
  - kind: number
    ask: How many bits is each wave worth?
    right: 8
    slips:
    - t: 255
      note: 1 + 255 = 256. Count the doublings.
    reply: 256 = 2 multiplied 8 times.
  - kind: number
    ask: What’s the limit, in megabits per second?
    right: 160
    slips:
    - t: 20
      note: Each of the waves carries more than one bit.
    - t: 5100
      note: Times the bits, not times 255.
    reply: 20 × 8.
  prompt: 'A Wi-Fi channel is 20 MHz wide. Your laptop gets 255 times as much signal as noise. The limit: width
    × doublings of 1 + signal ÷ noise.'
  reference_answer: No trick in the world gets more through this channel. A real router gets close.
  difficulty: 2
- key: speed-limit-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 MHz wide, signal 7 times the noise. 1 + 7 = 8, so 3 bits.'
  - 1 million × 3 = 3 million bits in a second.
  - 'Twice as wide with the same ratio: 6 million.'
  parts:
  - kind: number
    ask: What’s the limit, in bits per second?
    right: 30000
    slips:
    - t: 3000
      note: Each wave is worth 10 bits.
    - t: 3069000
      note: Times the bits, not times 1023.
    reply: 3000 × 10.
  - kind: choice
    ask: In the 1990s, modems got stuck at about 33,600 bits in a second. Why?
    right:
    - The line was at its limit
    wrong:
    - t: Nobody could build better chips
      note: Chips got better, the lines stayed.
    - t: Phones weren’t digital at home
      note: The line hissed the same with any device.
    reply: A bit less noise than here, and the limit is right there.
  prompt: 'An old phone line lets through 3000 Hz. The signal is 1023 times the noise. The limit: width × doublings
    of 1 + signal ÷ noise.'
  reference_answer: For more, the line itself had to change. DSL uses far more width of the same wire.
  difficulty: 2
  case_of: speed-limit
- key: speed-limit-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 1 MHz wide, signal 7 times the noise. 1 + 7 = 8, so 3 bits.'
  - 1 million × 3 = 3 million bits in a second.
  - 'Twice as wide with the same ratio: 6 million.'
  parts:
  - kind: number
    ask: How many bits is each wave worth, at most?
    right: 1
    slips:
    - t: 0
      note: 1 + 1 = 2. That’s one doubling.
    - t: 2
      note: That’s the number. Count the doublings.
    reply: 2 is one doubling.
  - kind: number
    ask: What’s the limit, in megabits per second?
    right: 2
    slips:
    - t: 1
      note: 2 million waves, 1 bit each.
    - t: 0
      note: Something still gets through!
    reply: 2 × 1.
  prompt: 'A probe far out in space: its signal on Earth is only as strong as the noise. Its channel is 2 MHz wide.'
  reference_answer: As loud as the noise, and still 2 megabits in a second. Even below the noise, something gets
    through, only more slowly.
  difficulty: 2
  case_of: speed-limit
- key: what-helps-most
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: sort
  groups:
    More signal:
    - Go closer to the router
    - Point the dish exactly at the satellite
    Less noise:
    - Turn off the microwave oven
    - Cool the receiver of a big radio dish
    More width:
    - Use two channels at once
  replies:
  - piece: Cool the receiver of a big radio dish
    note: Warm electrons tremble, and that hisses.
  prompt: What does each of these change?
  reference_answer: Only these three knobs exist. All the rest is about how close you get to the limit.
  difficulty: 2
- key: what-helps-most-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: sort
  groups:
    Signal:
    - Your friend’s voice at a party
    - The Wi-Fi of your own router
    Noise:
    - All the other voices at the party
    - The Wi-Fi of the neighbor on your channel
  replies:
  - piece: The Wi-Fi of the neighbor on your channel
    note: For them it’s the signal, and yours is the noise.
  prompt: Is it signal or noise for the person who listens?
  reference_answer: Noise is whatever you don’t want and can’t foresee. To somebody else it may be the message.
  difficulty: 2
  case_of: what-helps-most
- key: what-helps-most-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: sort
  groups:
    More than 4 bits:
    - Signal 100, noise 2
    - Signal 31, noise 1
    Less than 4 bits:
    - Signal 1000, noise 200
    - Signal 3, noise 1
  replies:
  - piece: Signal 1000, noise 200
    note: A strong signal. But the noise is strong, too.
  prompt: The ratio of signal to noise is given. Is there more or less than 4 bits in each wave? 4 bits need a ratio
    of 15.
  reference_answer: Only the ratio counts. 1000 to 200 is only 5.
  difficulty: 2
  case_of: what-helps-most
- key: from-hiss-to-mistake
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: order
  items:
  - The sender chooses one of 16 heights
  - Hiss is added on the way
  - The height lands closer to its neighbor
  - The receiver picks the nearest height
  - It writes down the wrong 4 bits
  decoys:
  - The receiver gets tired
  replies:
  - piece: The receiver gets tired
    note: It picks the nearest height, every time.
  - piece: The height lands closer to its neighbor
    before: Hiss is added on the way
    note: The hiss is what moves it.
  prompt: How does a hiss turn a bit around? One piece doesn’t belong.
  reference_answer: The receiver does nothing wrong. It just can’t know.
  difficulty: 2
- key: from-hiss-to-mistake-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: order
  items:
  - The phone adds a few check bits
  - All of them go through the noise
  - Some arrive flipped
  - The check bits don’t fit anymore
  - The receiver works out which ones were wrong
  decoys:
  - The receiver leaves out all ones
  replies:
  - piece: The receiver leaves out all ones
    note: Then half of the message would be gone.
  - piece: The check bits don’t fit anymore
    before: Some arrive flipped
    note: Without a mistake, they’d fit.
  prompt: How do bits get across a noisy channel without any mistakes? One piece doesn’t belong.
  reference_answer: A few extra bits, and mistakes can be repaired. That’s how you get close to the limit.
  difficulty: 2
  case_of: from-hiss-to-mistake
- key: from-hiss-to-mistake-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: order
  items:
  - Measure signal and noise where you sit
  - Measure both right beside the router
  - See which of them has changed
  - 'Change that one: move closer, or turn off what disturbs'
  - Measure again
  decoys:
  - Buy the most expensive plan
  replies:
  - piece: Buy the most expensive plan
    note: The line into the house isn’t the trouble if the air is.
  - piece: See which of them has changed
    before: Measure both right beside the router
    note: Changed compared with what?
  prompt: Your video stutters. In which order do you look for the cause? One piece doesn’t belong.
  reference_answer: First find out which of the two limits you.
  difficulty: 2
  case_of: from-hiss-to-mistake
- key: true-for-noise
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “below the noise, nothing gets through.”'
  - 'Signal 1, noise 3: 1 + 1/3 is 1.33. That’s a bit less than half a doubling.'
  - So nearly half a bit for each wave. Little, but not nothing. The claim breaks.
  parts:
  - kind: choice
    ask: Does it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Try a signal of 1000 times the noise, then 2000 times.
    inOrder:
    - Yes, always
    - Not always
    reply: 10 bits become 11.
  - kind: choice
    ask: When does twice the power help a lot?
    right:
    - When the signal is far below the noise
    wrong:
    - t: When the signal is already very strong
      note: Then it’s just one bit more out of many.
    - t: When the channel is very wide
      note: Then it helps more, but only because the signal is spread thin.
    reply: From 0.01 to 0.02, the speed nearly doubles as well.
  prompt: '**Claim:** twice the power makes the internet twice as fast.'
  reference_answer: At the tower, power is wasted. Far out, it counts.
  difficulty: 2
- key: true-for-noise-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “below the noise, nothing gets through.”'
  - 'Signal 1, noise 3: 1 + 1/3 is 1.33. That’s a bit less than half a doubling.'
  - So nearly half a bit for each wave. Little, but not nothing. The claim breaks.
  parts:
  - kind: choice
    ask: Do you?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What happens to the hiss?
    inOrder:
    - Yes, always
    - Not always
    reply: It gets louder by the same factor.
  - kind: choice
    ask: What would really help?
    right:
    - Going closer to the speaker
    wrong:
    - t: A bigger loudspeaker
      note: It makes both louder.
    - t: Recording for longer
      note: The hiss goes on for just as long.
    reply: 'More voice, same hiss: the ratio gets better.'
  prompt: '**Claim:** if you make the whole recording louder, you hear more of what’s in it.'
  reference_answer: Only the ratio counts. That’s why the microphone goes near the mouth.
  difficulty: 2
  case_of: true-for-noise
- key: true-for-noise-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “below the noise, nothing gets through.”'
  - 'Signal 1, noise 3: 1 + 1/3 is 1.33. That’s a bit less than half a doubling.'
  - So nearly half a bit for each wave. Little, but not nothing. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Width × bits for each wave. What changes?
    inOrder:
    - Yes, always
    - Not always
    reply: Only the width.
  - kind: choice
    ask: With the same power, a wider channel catches more noise. What follows?
    right:
    - A bit less than twice the speed
    wrong:
    - t: Exactly twice the speed
      note: The ratio gets worse.
    - t: Even less speed than before
      note: 'Ratio 1000 becomes 500: 9 bits instead of 10, but twice as often.'
    reply: 2 × 9 = 18 instead of 10.
  prompt: '**Claim:** with the same ratio of signal to noise, twice the width gives twice the speed.'
  reference_answer: Twice the power gave 10%, twice the width gives about 80%. That’s why everybody fights for width.
  difficulty: 2
  case_of: true-for-noise
- key: noise-code
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  code:
  - from math import log2
  - 'width, signal, noise = 10, 31, 1    # MHz, units'
  - print(width * log2(1 + signal / noise))
  solved:
  - 'A smaller one: log2(1 + 7) = log2(8) = 3.'
  - 'Width 2 MHz: 2 * 3 = 6 megabits.'
  - If someone forgets the “1 +”, a signal as strong as the noise gives 0.
  parts:
  - kind: number
    ask: What does it print?
    right: 50
    slips:
    - t: 310
      note: log2(32) counts the doublings. It isn’t 31.
    - t: 5
      note: Times the width.
    reply: 1 + 31 = 32, that’s 5 doublings. 10 × 5.
  - kind: number
    ask: The noise goes up from 1 to 31 units. What does it print now?
    right: 10
    slips:
    - t: 0
      note: 1 + 1 = 2, that’s one doubling.
    - t: 50
      note: The ratio is 1 now.
    reply: log2(2) = 1, and 10 × 1.
  prompt: The speed limit in one line. Read the code before you run it.
  reference_answer: 31 times as much noise, and a fifth of the speed is still there.
  difficulty: 2
- key: noise-code-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  code:
  - from math import log2
  - ratios = [3, 7, 15, 31]
  - print([round(log2(1 + r)) for r in ratios])
  solved:
  - 'A smaller one: log2(1 + 7) = log2(8) = 3.'
  - 'Width 2 MHz: 2 * 3 = 6 megabits.'
  - If someone forgets the “1 +”, a signal as strong as the noise gives 0.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[2, 3, 4, 5]'
    wrong:
    - t: '[2, 4, 8, 16]'
      note: The ratio nearly doubles. The bits don’t.
    - t: '[3, 7, 15, 31]'
      note: Those are the ratios. log2 turns them into bits.
    reply: log2 of 4, 8, 16 and 32.
  - kind: choice
    ask: What does each doubling bring?
    right:
    - 'The same: one bit more'
    wrong:
    - t: Each time more than before
      note: '2, 3, 4, 5: always 1.'
    - t: Nothing after the third one
      note: It goes on.
    reply: So each new bit costs twice as much as the last one.
  prompt: Power doubles again and again. Read the code before you run it.
  reference_answer: The first bits are cheap, the last ones cost a fortune.
  difficulty: 2
  case_of: noise-code
- key: noise-code-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  code:
  - sent = 1
  - 'got = [1, 0, 1]      # noise flipped one'
  - print(1 if sum(got) > 1 else 0)
  solved:
  - 'A smaller one: log2(1 + 7) = log2(8) = 3.'
  - 'Width 2 MHz: 2 * 3 = 6 megabits.'
  - If someone forgets the “1 +”, a signal as strong as the noise gives 0.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '1'
    wrong:
    - t: '0'
      note: Two of the three are 1.
    - t: '2'
      note: That’s the sum. Is it more than 1?
    reply: 1 + 0 + 1 = 2, and that’s more than 1.
  - kind: choice
    ask: What does this trick cost?
    right:
    - Two thirds of the speed
    wrong:
    - t: Nothing, the bit is right
      note: It takes three times as long.
    - t: A third of the speed
      note: Three sent for one that counts.
    reply: One bit for three. Good codes get by with far less.
  prompt: A bit is sent 3 times, and the receiver goes with the majority. Read the code before you run it.
  reference_answer: One mistake in three gets repaired. Two in three would win the vote.
  difficulty: 2
  case_of: noise-code
- key: noise-recall-1
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You have a good signal. Your provider offers to double the power of the tower.
  reference_answer: One doubling of power, one bit.
  difficulty: 1
  text: For each wave, you’d get just {{one more bit}}. Twice the {{width}} would bring far more. Both count against
    the same {{noise}}.
  decoys:
  - twice the bits
  - distance
  - battery
- key: noise-recall-2
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: The signal is 63 times as strong as the noise. How many bits is each wave worth, at most?
  reference_answer: 64 = 2 × 2 × 2 × 2 × 2 × 2.
  difficulty: 1
  answer: 6
  tolerance: 0
  unit: bits
- key: noise-recall-3
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two people record the same talk. One sits in the front, one in the back, and turns the volume up.
  reference_answer: Turning it up changes nothing about the ratio.
  difficulty: 1
  text: In the back, voice and hiss get {{louder together}}. In the front, only {{the voice}} is stronger. What
    counts is {{the ratio}}.
  decoys:
  - quieter together
  - the hiss
  - the volume
- key: noise-apply-1
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A channel is 100 MHz wide, and the signal is 127 times the noise. What’s the limit in megabits per second?
  reference_answer: 128 is 7 doublings, and 100 × 7 = 700.
  difficulty: 3
  answer: 700
  tolerance: 0
  unit: Mbit/s
- key: noise-apply-2
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You get 3 bits for each wave now. The signal is 7 times the noise. How many times as strong as the noise
    must it be for 5 bits?
  reference_answer: 2 × 2 × 2 × 2 × 2 = 32, minus the 1.
  difficulty: 3
  answer: 31
  tolerance: 0
- key: noise-distinguish-1
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your call is bad. What points to too little signal, what to too much noise?
  reference_answer: One grows with the place, the other one comes with what’s going on around you.
  difficulty: 3
  groups:
    Too little signal:
    - It gets better with each step toward the window
    - All phones are bad in the cellar
    Too much noise:
    - It gets bad as soon as the hair dryer runs
    - It’s bad in a full stadium, right below the antenna
  replies:
  - piece: It’s bad in a full stadium, right below the antenna
    note: The signal is strong. 50,000 other phones are the noise.
- key: noise-transfer-1
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At a loud party, you want to tell somebody a phone number. Which one works best?
  reference_answer: 'Slower and with repeats: less speed, but fewer mistakes.'
  difficulty: 3
  options:
  - text: Say each digit slowly, and then again
    correct: true
  - text: Say it once, and as fast as you can
    note: Each digit drowns on its own.
  - text: Wait until your voice is a bit louder than usual
    note: Twice as loud helps, but only a little.
- key: noise-transfer-2
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A doctor averages 100 heartbeats, so that the noise shrinks to a hundredth of its power. The beat was
    as strong as the noise. How many times as strong as the noise is it now?
  reference_answer: Same beat, a hundredth of the noise. Patience works like power.
  difficulty: 2
  answer: 100
  tolerance: 0
- key: noise-connect-1
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: '20 MHz wide, 15 times as much signal as noise: the limit is 80 megabits. The code prints 300. Fix the
    wrong line.'
  reference_answer: 1 + 15 = 16, 4 doublings, and 20 × 4 = 80.
  difficulty: 3
  code: true
  lines:
  - from math import log2
  - width, ratio = 20, 15
  - bits = ratio
  - print(width * bits)
  wrong: 2
  fix: bits = log2(1 + ratio)
  decoys:
  - bits = 1 + ratio
  - bits = ratio / 2
  replies:
  - piece: bits = 1 + ratio
    note: That’s 16. Count its doublings.
  - piece: bits = ratio / 2
    note: The next ratio, 31, is worth just one bit more, not 8.
---

## Nearest line wins {#hiss}
<!-- locator: Idea 1 -->
<!-- concept: noise-and-the-speed-limit -->
<!-- short -->

In each wire, electrons tremble because they’re warm. That alone makes a hiss. Lightning, ovens and your neighbor’s phone come on top. All of it gets added to your signal.

<!-- figure: 1 -->

<!-- task: from-hiss-to-mistake -->

## How fast can it get? {#limit}
<!-- locator: Idea 2 -->
<!-- concept: noise-and-the-speed-limit -->
<!-- short -->

<!-- figure: 2 -->

### Make the signal stronger

<!-- figure: 3 -->

### So little?

<!-- figure: 4 -->

<!-- task: louder-than-the-hiss -->

<!-- task: speed-limit -->

<!-- task: what-helps-most -->

<!-- task: true-for-noise -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: noise-and-the-speed-limit -->
<!-- short -->

<!-- task: noise-code -->

### Tell a friend
How fast it can go depends on three things: how wide the channel is, how strong the signal is, and how loud the noise is. Each doubling of the power brings just one bit more. So first ask what limits you: the signal or the noise?

Next puzzle: a recording has a tone in it that nobody played. Is it noise, a real tone, or a false one?

## Why doublings? {#full-why}
<!-- locator: Full text -->

If the hiss moves each height by up to one step, heights have to be two steps apart to be told apart. So how many fit depends on how many times the hiss fits into the signal.

Twice as many heights are one bit more. But that means twice the height, and so 4 times the power. Then why does the rule say that twice the power is one bit more? Because each wave has two things you can set, its height and how far it’s shifted. Each of them gains half a bit.

The exact rule is **limit = width × log2(1 + signal ÷ noise)**. log2 just counts the doublings, and it knows halves as well.

## Close to the limit {#full-codes}
<!-- locator: Full text -->

In 1948, Shannon proved that there are ways to get through without mistakes, right up to the limit. But he didn’t say how.

The simple way is to send everything three times. That costs two thirds of the speed. For 50 years, engineers looked for better ways. Today your phone adds cleverly mixed check bits. If some get lost, it works them out from the rest, like a number puzzle. That gets it within a few percent of the limit.

So the next phone can’t be much better per wave. That’s why new networks look for more width, and for more antennas.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Information Theory, Inference, and Learning Algorithms](https://www.inference.org.uk/mackay/itila/) by David MacKay, free to read on screen. Chapter 1 shows how to beat noise with check bits.
