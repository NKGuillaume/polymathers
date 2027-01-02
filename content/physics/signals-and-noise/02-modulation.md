---
slug: modulation
title: Modulation
objectives:
- Say how a slow message rides on a fast wave
- Tell which kind of carrying survives a crack or a fading signal
- Work out how many bits one state of the wave carries
concepts:
- modulation
exercises:
- key: states-and-bits
  concept: modulation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 heights, high and low. That’s one yes-or-no: 1 bit.'
  - '4 heights answer two yes-or-no questions: 2 bits. 8 heights: 3 bits.'
  - Each time the number doubles, you get just one bit more.
  parts:
  - kind: number
    ask: How many bits does each height tell you?
    right: 2
    slips:
    - t: 4
      note: 2 heights are 1 bit. 2 × 2 are 2 bits.
    reply: '00, 01, 10, 11: four heights.'
  - kind: number
    ask: How many bits arrive in a second?
    right: 2000
    slips:
    - t: 4000
      note: Each of them is worth 2 bits.
    - t: 1000
      note: Each of them brings more than one bit.
    reply: 1000 × 2.
  prompt: A sender can give its wave one of 4 heights. It changes the height 1000 times in a second.
  reference_answer: More heights, more bits for each change.
  difficulty: 2
- key: states-and-bits-2
  concept: modulation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 heights, high and low. That’s one yes-or-no: 1 bit.'
  - '4 heights answer two yes-or-no questions: 2 bits. 8 heights: 3 bits.'
  - Each time the number doubles, you get just one bit more.
  parts:
  - kind: number
    ask: How many bits is a state worth when you’re close?
    right: 8
    slips:
    - t: 64
      note: Count how often you have to double 1 to get 256.
    - t: 256
      note: That’s the number of states.
    reply: 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 256.
  - kind: number
    ask: How many times slower is it far away?
    right: 4
    slips:
    - t: 64
      note: Compare the bits, not the states.
    reply: 8 bits against 2 bits.
  prompt: Close to the router, your Wi-Fi uses 256 different states of the wave. Far away, it uses only 4. It changes
    the state equally often in both places.
  reference_answer: 64 times fewer states, but only 4 times slower.
  difficulty: 2
  case_of: states-and-bits
- key: states-and-bits-3
  concept: modulation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 heights, high and low. That’s one yes-or-no: 1 bit.'
  - '4 heights answer two yes-or-no questions: 2 bits. 8 heights: 3 bits.'
  - Each time the number doubles, you get just one bit more.
  parts:
  - kind: number
    ask: How many bits more is each height worth?
    right: 1
    slips:
    - t: 16
      note: Those are the new heights, not bits.
    - t: 2
      note: Doubling once is one bit.
    reply: From 4 to 5.
  - kind: choice
    ask: What does it cost?
    right:
    - The heights lie closer together
    wrong:
    - t: The wave runs more slowly
      note: Its speed stays.
    - t: The wave needs a longer antenna
      note: The frequency stays.
    reply: So a smaller disturbance is enough to mix up two of them.
  prompt: A sender goes from 16 heights to 32, but the loudest one may not get any louder.
  reference_answer: One more bit, and only half the distance between neighbors. Noise decides whether that’s a good
    deal.
  difficulty: 2
  case_of: states-and-bits
- key: a-place-for-everyone
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a carrier at 100 kHz and a tone of 2 kHz on top.'
  - 'Changing the height makes two new waves: 98 and 102 kHz.'
  - So the station needs 4 kHz of room, not just one number.
  parts:
  - kind: number
    ask: How many kHz wide is its place?
    right: 10
    slips:
    - t: 5
      note: On both sides.
    - t: 600
      note: That’s where it is, not how wide.
    reply: 595 to 605.
  - kind: number
    ask: How many such stations fit between 600 and 700 kHz, side by side?
    right: 10
    slips:
    - t: 20
      note: Each takes 10 kHz.
    - t: 100
      note: Each of them needs room.
    reply: 100 ÷ 10.
  prompt: An AM station sends at 600 kHz. Its music goes up to 5 kHz. The station takes up 5 kHz on each side.
  reference_answer: A carrier that changes isn’t a single tone anymore. It takes up room.
  difficulty: 2
- key: a-place-for-everyone-2
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a carrier at 100 kHz and a tone of 2 kHz on top.'
  - 'Changing the height makes two new waves: 98 and 102 kHz.'
  - So the station needs 4 kHz of room, not just one number.
  parts:
  - kind: number
    ask: How many MHz of room does the video need, sent the same way?
    right: 4
    slips:
    - t: 4000
      note: That’s in kHz.
    - t: 0.004
      note: Times 1000, not divided by.
    reply: 4000 kHz.
  - kind: choice
    ask: Why don’t you find video at 1 MHz?
    right:
    - The whole band isn’t wide enough
    wrong:
    - t: Waves that long can’t carry pictures
      note: They can, but slowly.
    - t: Waves that long are too slow
      note: All radio is equally fast.
    reply: Around 1 MHz, there isn’t even 4 MHz of room below it.
  prompt: You want to send a video instead of a voice. It changes 1000 times as fast as a voice does, and a voice
    needs 4 kHz of room.
  reference_answer: Fast messages need room, and there’s only room at high frequencies.
  difficulty: 2
  case_of: a-place-for-everyone
- key: a-place-for-everyone-3
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a carrier at 100 kHz and a tone of 2 kHz on top.'
  - 'Changing the height makes two new waves: 98 and 102 kHz.'
  - So the station needs 4 kHz of room, not just one number.
  parts:
  - kind: number
    ask: Up to how many kHz does the first one reach?
    right: 805
    slips:
    - t: 810
      note: 5 on each side, not 10.
    - t: 800
      note: It takes room on both sides.
    reply: 800 + 5.
  - kind: choice
    ask: What do you hear between them?
    right:
    - Both at once
    wrong:
    - t: Nothing, there’s a gap
      note: The second one begins at 801.
    - t: Only the stronger one
      note: Waves add up.
    reply: From 801 to 805, they lie on top of each other.
  prompt: Two stations send at 800 and 806 kHz. Each of them takes up 5 kHz on each side.
  reference_answer: That’s why somebody has to hand out the places. In each country, there’s an office for it.
  difficulty: 2
  case_of: a-place-for-everyone
- key: height-or-frequency
  concept: modulation
  kind: check
  dimension: application
  format: sort
  groups:
    AM is hit hard:
    - Lightning adds a crack to the wave
    - You drive under a bridge, and the wave gets weaker
    FM is hit hard:
    - The sender’s clock drifts and its frequency slips
    - A fast car shifts the frequency a lot
  replies:
  - piece: You drive under a bridge, and the wave gets weaker
    note: The height gets smaller, and for AM that is the message.
  prompt: AM carries the message in the height of the wave, FM in its frequency. Which one is hit?
  reference_answer: Whatever changes the height hurts AM. Whatever shifts the frequency hurts FM.
  difficulty: 2
- key: height-or-frequency-2
  concept: modulation
  kind: check
  dimension: application
  format: sort
  groups:
    The carrier:
    - A drum that beats evenly all day
    - The steady light of a flashlight
    The message:
    - Louder and softer beats, as agreed
    - Long and short flashes, as agreed
  replies:
  - piece: The steady light of a flashlight
    note: As long as it only shines, it says no more than “here I am”.
  prompt: What’s the carrier, and what’s the message?
  reference_answer: Something even carries it, and the changes say something.
  difficulty: 2
  case_of: height-or-frequency
- key: height-or-frequency-3
  concept: modulation
  kind: check
  dimension: application
  format: sort
  groups:
    Its height:
    - Crests high, high, low, low, all equally far apart
    - It’s there, gone, there, gone
    Its frequency:
    - Crests close, close, wide, wide, all equally high
    - It wobbles between 99 and 101 MHz
  replies:
  - piece: It’s there, gone, there, gone
    note: Height 1 and height 0.
  prompt: You see a wave on a screen. What has been changed?
  reference_answer: 'Same distances: AM. Same heights: FM. On and off is the simplest AM of all.'
  difficulty: 2
  case_of: height-or-frequency
- key: voice-on-board
  concept: modulation
  kind: check
  dimension: application
  format: order
  items:
  - A microphone turns the voice into a slow voltage
  - The sender makes a fast, even wave
  - The voltage sets how high that wave is
  - The antenna sends it out
  - The receiver follows the tops of the wave
  - A loudspeaker turns them into sound
  decoys:
  - The voice speeds up to 1,000,000 Hz
  replies:
  - piece: The voice speeds up to 1,000,000 Hz
    note: The voice stays slow. The carrier is fast.
  - piece: The antenna sends it out
    before: The voltage sets how high that wave is
    note: Then there’s nothing on board yet.
  prompt: How does a voice get across by AM radio? One piece doesn’t belong.
  reference_answer: The slow shape rides on the tops of the fast wave.
  difficulty: 2
- key: voice-on-board-2
  concept: modulation
  kind: check
  dimension: application
  format: order
  items:
  - Your photo is a row of bits
  - Four of them together name one of 16 states
  - The chip gives the wave that state
  - The receiver measures the state
  - It looks up which four bits that means
  decoys:
  - The receiver counts how many waves are missing
  replies:
  - piece: The receiver counts how many waves are missing
    note: It measures how the wave looks, not what’s missing.
  - piece: The receiver measures the state
    before: The chip gives the wave that state
    note: Nothing to measure yet.
  prompt: How do bits get across by Wi-Fi? One piece doesn’t belong.
  reference_answer: Both sides need the same list.
  difficulty: 2
  case_of: voice-on-board
- key: voice-on-board-3
  concept: modulation
  kind: check
  dimension: application
  format: order
  items:
  - The signal gets weaker
  - Neighboring states get mixed up
  - Some packets arrive broken
  - The router goes over to fewer states
  - Fewer bits come with each state, but they’re right
  decoys:
  - The router makes its waves longer
  replies:
  - piece: The router makes its waves longer
    note: It keeps its channel.
  - piece: The router goes over to fewer states
    before: Some packets arrive broken
    note: Without trouble, there’s no reason to.
  prompt: You walk away from the router while you watch a video. In which order? One piece doesn’t belong.
  reference_answer: Slower, but right. That’s why the bars fall before the connection breaks.
  difficulty: 2
  case_of: voice-on-board
- key: true-for-modulation
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a stronger carrier carries more bits.”'
  - An even wave, however strong, says nothing. Bits come from changes.
  - Strength only helps to tell the changes apart. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: What would you learn in the second minute that you didn’t know after the first?
    inOrder:
    - Yes, always
    - Not always
    reply: You already know what comes next.
  - kind: choice
    ask: And if it stops all of a sudden?
    right:
    - Then the stopping is a message
    wrong:
    - t: Then there’s still no message
      note: 'You have learned something: something has changed.'
    - t: Then the message was in it before
      note: Before, it was always the same.
    reply: Any change you couldn’t foresee tells you something.
  prompt: '**Claim:** an even wave that never changes carries no message.'
  reference_answer: Without a surprise, there’s no message.
  difficulty: 2
- key: true-for-modulation-2
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a stronger carrier carries more bits.”'
  - An even wave, however strong, says nothing. Bits come from changes.
  - Strength only helps to tell the changes apart. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What happens to an even wave as soon as you change its height?
    inOrder:
    - Yes, always
    - Not always
    reply: Each change brings in neighbors.
  - kind: choice
    ask: You know this from taking sounds apart. What do you find in a tone that gets louder and softer?
    right:
    - Several pure tones side by side
    wrong:
    - t: Just the one tone
      note: A pure tone never changes its height.
    - t: No tone at all
      note: Together, they make up what you hear.
    reply: The faster the change, the farther apart they are.
  prompt: '**Claim:** a station at 100 MHz needs only the one frequency 100 MHz.'
  reference_answer: More message in a second needs more room. You can’t get around that.
  difficulty: 2
  case_of: true-for-modulation
- key: true-for-modulation-3
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a stronger carrier carries more bits.”'
  - An even wave, however strong, says nothing. Bits come from changes.
  - Strength only helps to tell the changes apart. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: How fast is each radio wave?
    inOrder:
    - Yes, always
    - Not always
    reply: All of them run at the speed of light.
  - kind: choice
    ask: What’s the real reason?
    right:
    - Noise mostly changes the height
    wrong:
    - t: FM has the louder singers
      note: The same song sounds better on FM.
    - t: FM waves are longer
      note: They’re shorter, 3 m instead of 300 m.
    reply: FM cuts off all heights and looks only at the frequency. And it takes more room.
  prompt: '**Claim:** FM always sounds better than AM because its waves are faster.'
  reference_answer: The message sits where the noise does little.
  difficulty: 2
  case_of: true-for-modulation
- key: modulation-code
  concept: modulation
  kind: check
  dimension: application
  format: steps
  code:
  - carrier = [1, -1, 1, -1]
  - voice = [0.5, 0.5, -0.5, -0.5]
  - print([c * (1 + v) for c, v in zip(carrier, voice)])
  solved:
  - 'A smaller one: carrier [1, -1], voice 0.5. Height: 1 + 0.5 = 1.5.'
  - So the wave is [1.5, -1.5].
  - 'Later, you take the tops and subtract 1: that gives back 0.5.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[1.5, -1.5, 0.5, -0.5]'
    wrong:
    - t: '[1.5, -0.5, 0.5, -1.5]'
      note: It’s times the carrier, not plus.
    - t: '[0.5, -0.5, -0.5, 0.5]'
      note: The 1 is added to the voice first.
    reply: Heights 1.5, 1.5, 0.5, 0.5, times the carrier.
  - kind: choice
    ask: What goes wrong with a voice of −2?
    right:
    - The height turns negative
    wrong:
    - t: The frequency gets too high
      note: It stays.
    - t: The wave gets too loud
      note: 1 − 2 = −1. Look at the sign.
    reply: Then the tops no longer show the voice. It sounds torn.
  prompt: AM in three lines. The carrier goes up and down, the voice sets its height. Read the code before you run
    it.
  reference_answer: 'Too loud a voice for the carrier: that’s why a talker shouldn’t shout.'
  difficulty: 2
- key: modulation-code-2
  concept: modulation
  kind: check
  dimension: application
  format: steps
  code:
  - table = ["00", "01", "10", "11"]
  - got = [2.1, 0.9]
  - print(*[table[round(h)] for h in got])
  solved:
  - 'A smaller one: carrier [1, -1], voice 0.5. Height: 1 + 0.5 = 1.5.'
  - So the wave is [1.5, -1.5].
  - 'Later, you take the tops and subtract 1: that gives back 0.5.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 10 01
    wrong:
    - t: 01 10
      note: Look at which place 2.1 comes closest to.
    - t: 2 1
      note: Those are the heights. The table turns them into bits.
    reply: round(2.1) is 2, round(0.9) is 1.
  - kind: choice
    ask: Noise turns 2.1 into 2.6. What happens?
    right:
    - It reads 11, and that’s wrong
    wrong:
    - t: It reads 10, like before
      note: round(2.6) is 3.
    - t: It notices the mistake
      note: It can’t see that. 3 is an allowed height.
    reply: 0.5 is the most that two neighbors can take.
  prompt: The receiver gets heights and turns each one into 2 bits. Read the code before you run it.
  reference_answer: 'One step between heights: each may be off by less than half a step.'
  difficulty: 2
  case_of: modulation-code
- key: modulation-code-3
  concept: modulation
  kind: check
  dimension: application
  format: steps
  code:
  - states, bits = 64, 0
  - 'while states > 1:'
  - '    states = states / 2'
  - '    bits = bits + 1'
  - print(bits)
  solved:
  - 'A smaller one: carrier [1, -1], voice 0.5. Height: 1 + 0.5 = 1.5.'
  - So the wave is [1.5, -1.5].
  - 'Later, you take the tops and subtract 1: that gives back 0.5.'
  parts:
  - kind: number
    ask: What does it print?
    right: 6
    slips:
    - t: 64
      note: That’s how many states there are.
    - t: 32
      note: It’s halved again and again, until 1 is left.
    reply: '64, 32, 16, 8, 4, 2, 1: halved 6 times.'
  - kind: number
    ask: And what for 1024 states?
    right: 10
    slips:
    - t: 96
      note: 16 times as many states are only 4 bits more.
    - t: 512
      note: Halve it until 1 is left.
    reply: 4 bits more, because 2 × 2 × 2 × 2 = 16.
  prompt: How many bits is a state worth? Read the code before you run it.
  reference_answer: Bits count the doublings.
  difficulty: 2
  case_of: modulation-code
- key: modul-recall-1
  concept: modulation
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A radio station plays a song.
  reference_answer: A fast carrier, a slow message.
  difficulty: 1
  text: The fast wave, {{the carrier}}, would be there without the song as well. The song changes {{its height}}
    or its frequency, and the receiver reads off {{the changes}}.
  decoys:
  - the noise
  - its speed
  - the color
- key: modul-recall-2
  concept: modulation
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: How many bits is each state worth if a sender uses 16 different ones?
  reference_answer: 2 × 2 × 2 × 2 = 16.
  difficulty: 1
  answer: 4
  tolerance: 0
  unit: bits
- key: modul-recall-3
  concept: modulation
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: In a thunderstorm you hear cracks on AM, but hardly any on FM.
  reference_answer: Put the message where the noise does little.
  difficulty: 1
  text: Lightning mostly adds to the {{height}} of the wave. On AM, that’s where the {{message}} is. FM looks at
    the {{frequency}}.
  decoys:
  - length of the antenna
  - battery
  - loudness
- key: modul-apply-1
  concept: modulation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A garage remote changes its wave 500 times in a second between 2 states. The code has 40 bits. How many
    ms does it take to send it?
  reference_answer: '1 bit for each change: 40 ÷ 500 = 0.08 s.'
  difficulty: 2
  answer: 80
  tolerance: 0
  unit: ms
- key: modul-apply-2
  concept: modulation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A sender changes its wave 2,000,000 times in a second and uses 64 states. How many megabits does it send
    in a second?
  reference_answer: '64 states are 6 bits: 2 million × 6.'
  difficulty: 3
  answer: 12
  tolerance: 0
  unit: Mbit
- key: modul-distinguish-1
  concept: modulation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your Wi-Fi is slow. Which change brings more states, which brings more room?
  reference_answer: Less trouble lets the states lie closer together. A wider channel lets the wave change more
    often.
  difficulty: 3
  groups:
    More states:
    - Go closer to the router
    - Take the microwave oven off the same table
    More room:
    - Use a channel that is twice as wide
    - Use two channels at the same time
  replies:
  - piece: Take the microwave oven off the same table
    note: It makes noise near 2.5 GHz. Less noise, more states.
- key: modul-transfer-1
  concept: modulation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Two people on two hills have only a steady fire and a blanket. How do they send a word?
  reference_answer: The fire is the carrier, the blanket does the modulation.
  difficulty: 3
  options:
  - text: Cover the fire in an agreed rhythm
    correct: true
  - text: Make the fire as big as they can
    note: Bigger says no more than “here I am”.
  - text: Let the fire burn for the whole night
    note: Nothing changes, so nothing is said.
- key: modul-transfer-2
  concept: modulation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A teacher gives grades by color: first 4 colors, then 64. From the last row, students mix them up. What’s
    most like a router far away?'
  reference_answer: 'Fewer, clearly different ones: less is said each time, but it’s right.'
  difficulty: 3
  options:
  - text: Going back to 4 colors
    correct: true
  - text: Showing each color for a shorter time
    note: That makes it even harder.
  - text: Printing the cards on thicker paper
    note: The colors stay just as close to each other.
- key: modul-connect-1
  concept: modulation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A wave changes 1000 times in a second with 8 states. It sends 3000 bits in a second. The code prints 8000.
    Fix the wrong line.
  reference_answer: 8 = 2 × 2 × 2, so 3 bits. log2 counts the doublings.
  difficulty: 3
  code: true
  lines:
  - import math
  - changes, states = 1000, 8
  - bits = states
  - print(changes * bits)
  wrong: 2
  fix: bits = round(math.log2(states))
  decoys:
  - bits = states / 2
  - bits = states ** 2
  replies:
  - piece: bits = states / 2
    note: That gives 4, and for 16 states 8. Each doubling adds just one.
  - piece: bits = states ** 2
    note: 8 states aren’t worth 64 bits.
---

## How does a voice get on board? {#carrier}
<!-- locator: Idea 1 -->
<!-- concept: modulation -->
<!-- short -->

A voice as radio would need an antenna of 150 km. Yours has 10 cm, and it can only send fast waves. They go by 750 million times in a second and all look the same.

<!-- figure: 1 -->

### Make the voice louder

<!-- figure: 2 -->

### Height or frequency?

<!-- figure: 3 -->

<!-- task: voice-on-board -->

<!-- task: height-or-frequency -->

## Bits on a wave {#states}
<!-- locator: Idea 2 -->
<!-- concept: modulation -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: states-and-bits -->

<!-- task: a-place-for-everyone -->

<!-- task: true-for-modulation -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: modulation -->
<!-- short -->

<!-- task: modulation-code -->

### Tell a friend
A fast, even wave says nothing. The message is in how you change it: its height (AM) or its frequency (FM). For bits, each state of the wave stands for a few of them, and each doubling of the states brings one more.

Next puzzle: your voice is a smooth curve. Bits are numbers. How do you turn a curve into numbers without losing any of it?

## Why a message takes up room {#full-room}
<!-- locator: Full text -->

Take a carrier of 600,000 waves in a second, and let a tone of 5,000 change its height. If you take the result apart into pure tones, you find three: 595,000, 600,000 and 605,000.

So a station never has just one frequency. It has a band, and the faster the message changes, the wider the band is. This width is called **bandwidth**, and that’s where the word for fast internet comes from.

Low down there isn’t much room. All of AM radio fits into 1.2 MHz. A single Wi-Fi channel takes 20 MHz or more.

## More than height {#full-phase}
<!-- locator: Full text -->

Your phone changes two things at once: the height of the wave, and how far it’s shifted. Each pair of height and shift is one state. Drawn as dots, 16 of them make a square of 4 by 4.

Near the tower, phones use 256 states or more, so 8 bits each. Far away, it’s 4 states with 2 bits. The phone tries out all the time what still works. You see it as the bars on your screen.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum) in College Physics 2e by OpenStax, a free textbook, shows how AM and FM work.
