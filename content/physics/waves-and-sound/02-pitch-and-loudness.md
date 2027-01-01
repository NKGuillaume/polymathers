---
slug: pitch-and-loudness
title: Pitch and loudness
objectives:
- Tell from a wave whether a tone got higher or louder
- Count octaves, and say what twice the height costs in energy
- Follow a sound from the string to the ear, and say where it stops
concepts:
- pitch-and-loudness
exercises:
- key: read-two-traces
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'A: 4 crests in 10 ms, height 3'
  - 'B: 8 crests in 10 ms, height 1'
  solved:
  - 'A smaller one: 3 crests in 5 ms. That’s 3 crests in 0.005 s.'
  - '3 ÷ 0.005 = 600 crests in one second: 600 Hz.'
  - More crests in the same time is a higher tone. Taller crests are a louder one.
  parts:
  - kind: number
    ask: What’s the frequency of A, in Hz?
    right: 400
    slips:
    - t: 4
      note: That’s in 10 ms. A whole second is 100 times as long.
    - t: 40
      note: 10 ms is 0.01 s, so there are 100 of them in a second.
    reply: 4 ÷ 0.01 = 400 Hz.
  - kind: choice
    ask: How does B sound next to A?
    right:
    - Higher and quieter
    wrong:
    - t: Lower and louder
      note: B has more crests, and they’re not as tall.
    - t: Higher and louder
      note: Look at the height of B.
    reply: Twice as many crests, a third of the height.
  prompt: A microphone draws two tones. Compare them.
  reference_answer: 'A: 4 ÷ 0.01 = 400 Hz. B has more crests, so it’s higher. They’re smaller, so it’s quieter.'
  difficulty: 2
- key: read-two-traces-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'A: 5 crests in 20 ms, height 1'
  - 'B: 5 crests in 20 ms, height 2'
  solved:
  - 'A smaller one: 3 crests in 5 ms. That’s 3 crests in 0.005 s.'
  - '3 ÷ 0.005 = 600 crests in one second: 600 Hz.'
  - More crests in the same time is a higher tone. Taller crests are a louder one.
  parts:
  - kind: number
    ask: What’s the frequency of A, in Hz?
    right: 250
    slips:
    - t: 5
      note: That’s in 20 ms. Asked is a whole second.
    - t: 100
      note: 5 crests, not 2. And 20 ms is 0.02 s.
    reply: 5 ÷ 0.02 = 250 Hz.
  - kind: choice
    ask: How does B sound next to A?
    right:
    - Louder, at the same pitch
    wrong:
    - t: Higher, and just as loud
      note: 'Count the crests: 5 and 5.'
    - t: Louder and higher
      note: Only one of the two numbers is different.
    reply: Same number of crests, twice the height.
  prompt: A microphone draws two tones. Compare them.
  reference_answer: Both have 5 ÷ 0.02 = 250 Hz. Only the height is different.
  difficulty: 2
  case_of: read-two-traces
- key: read-two-traces-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'A: 6 crests in 10 ms, height 2'
  - 'B: 6 crests in 20 ms, height 2'
  solved:
  - 'A smaller one: 3 crests in 5 ms. That’s 3 crests in 0.005 s.'
  - '3 ÷ 0.005 = 600 crests in one second: 600 Hz.'
  - More crests in the same time is a higher tone. Taller crests are a louder one.
  parts:
  - kind: number
    ask: What’s the frequency of B, in Hz?
    right: 300
    slips:
    - t: 600
      note: That’s A. B took 20 ms for its 6 crests.
    - t: 6
      note: That’s in 20 ms. Asked is a whole second.
    reply: 6 ÷ 0.02 = 300 Hz.
  - kind: choice
    ask: What’s different about B?
    right:
    - 'Only the pitch: it’s lower'
    wrong:
    - t: 'Only the loudness: it’s quieter'
      note: Both are 2 high.
    - t: Nothing, both have 6 crests
      note: But B took twice the time for them.
    reply: 300 Hz instead of 600 Hz.
  prompt: A microphone draws two tones. Compare them.
  reference_answer: A has 600 Hz, B has 300 Hz. 6 crests mean nothing until you know in which time.
  difficulty: 2
  case_of: read-two-traces
- key: count-octaves
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up from 50 Hz. One octave is 2 × 50 = 100 Hz.'
  - 'The next octave doubles that again: 200 Hz. Not 150.'
  - 'So from 50 to 400 it’s 50, 100, 200, 400: 3 steps, 3 octaves.'
  parts:
  - kind: number
    ask: Which frequency is two octaves up, in Hz?
    right: 440
    slips:
    - t: 330
      note: You added 110 twice. Each octave doubles what’s there by now.
    - t: 220
      note: That’s one octave.
    reply: 110, 220, 440.
  - kind: number
    ask: How many octaves is it from 110 Hz to 880 Hz?
    right: 3
    slips:
    - t: 8
      note: It’s 8 times the frequency. How often do you have to double for that?
    - t: 7
      note: You counted steps of 110 Hz. Count doublings.
    reply: 110, 220, 440, 880.
  prompt: The A string of a guitar swings 110 times in a second. One octave up means twice the frequency.
  reference_answer: 'Each octave doubles: 110, 220, 440, 880.'
  difficulty: 2
- key: count-octaves-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up from 50 Hz. One octave is 2 × 50 = 100 Hz.'
  - 'The next octave doubles that again: 200 Hz. Not 150.'
  - 'So from 50 to 400 it’s 50, 100, 200, 400: 3 steps, 3 octaves.'
  parts:
  - kind: number
    ask: How many octaves lie between them?
    right: 9
    slips:
    - t: 512
      note: It’s 512 times the frequency. How often do you double for that?
    - t: 10
      note: You counted the tones, not the steps between them.
    reply: 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192.
  - kind: number
    ask: Which frequency is one octave below the highest pipe, in Hz?
    right: 4096
    slips:
    - t: 8176
      note: An octave isn’t 16 Hz everywhere. It’s half of what you have.
    reply: Half of 8192.
  prompt: The longest pipe of an organ sounds at 16 Hz, the shortest one at 8192 Hz. One octave up means twice the
    frequency.
  reference_answer: 9 doublings, and one octave down is half.
  difficulty: 2
  case_of: count-octaves
- key: count-octaves-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: up from 50 Hz. One octave is 2 × 50 = 100 Hz.'
  - 'The next octave doubles that again: 200 Hz. Not 150.'
  - 'So from 50 to 400 it’s 50, 100, 200, 400: 3 steps, 3 octaves.'
  parts:
  - kind: number
    ask: At which frequency do you hear it now, in Hz?
    right: 240
    slips:
    - t: 60
      note: Twice the speed squeezes the crests together, so more of them come in a second.
    - t: 120
      note: As many crests, but in half the time.
    reply: 'All crests come in half the time: 2 × 120.'
  - kind: number
    ask: Your friend shouts, and the trace is 3 times as high. How many octaves does that add?
    right: 0
    slips:
    - t: 3
      note: Taller crests, but just as many.
    - t: 1.5
      note: Height isn’t pitch. Count the crests.
    reply: Louder isn’t higher.
  prompt: You play a voice message at twice the speed. Your friend’s voice was at 120 Hz. One octave up means twice
    the frequency.
  reference_answer: Twice the speed is one octave up. Shouting changes the height of the wave, not its pitch.
  difficulty: 2
  case_of: count-octaves
- key: what-height-costs
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wave gets 5 times as high.'
  - Everything moves 5 times as far, and 5 times as fast. Energy goes with speed × speed.
  - So it takes 5 × 5 = 25 times the energy in each second.
  parts:
  - kind: number
    ask: Now it swings by 2 mm. How many times the energy does it send out?
    right: 4
    slips:
    - t: 2
      note: It moves twice as far in the same time, so twice as fast. And speed counts twice.
    reply: 2 × 2 = 4.
  - kind: number
    ask: And at 3 mm, how many times the first energy?
    right: 9
    slips:
    - t: 3
      note: 'The height counts twice: 3 × 3.'
    - t: 6
      note: Times, not plus.
    reply: 3 × 3 = 9.
  prompt: The cone of a loudspeaker swings out and in by 1 mm. You turn it up.
  reference_answer: 'Energy goes with height × height: 4 times, then 9 times.'
  difficulty: 2
- key: what-height-costs-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wave gets 5 times as high.'
  - Everything moves 5 times as far, and 5 times as fast. Energy goes with speed × speed.
  - So it takes 5 × 5 = 25 times the energy in each second.
  parts:
  - kind: number
    ask: How many percent of the height are left?
    right: 20
    slips:
    - t: 80
      note: That’s what the pillow took away.
    reply: 1 of 5.
  - kind: number
    ask: How many percent of the energy are left?
    right: 4
    slips:
    - t: 20
      note: That’s the height. The energy goes with height × height.
    reply: 1 of 5 × 5 = 25. That’s 4%.
  prompt: Your alarm makes waves of height 5. You press a pillow on the phone, and they’re only 1 high.
  reference_answer: A fifth of the height is a 25th of the energy.
  difficulty: 2
  case_of: what-height-costs
- key: what-height-costs-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a wave gets 5 times as high.'
  - Everything moves 5 times as far, and 5 times as fast. Energy goes with speed × speed.
  - So it takes 5 × 5 = 25 times the energy in each second.
  parts:
  - kind: number
    ask: You pay for 100 times the energy. How many times as high are the waves?
    right: 10
    slips:
    - t: 100
      note: Which number times itself is 100?
    - t: 50
      note: Not half. Which number times itself is 100?
    reply: 10 × 10 = 100.
  - kind: number
    ask: You pay for 25 times the energy. How many times as high are they?
    right: 5
    slips:
    - t: 25
      note: Which number times itself is 25?
    reply: 5 × 5 = 25.
  prompt: At a concert you want higher waves, and every bit of energy costs money.
  reference_answer: 'Turn height × height around: 100 is 10 × 10, and 25 is 5 × 5.'
  difficulty: 2
  case_of: what-height-costs
- key: higher-or-louder
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: sort
  groups:
    Another pitch:
    - You hold the string down, so that less of it swings
    - You play the recording at double speed
    Another loudness:
    - You pluck the same string harder
    - You walk away from the loudspeaker
  replies:
  - piece: You walk away from the loudspeaker
    note: The crests are smaller here, but just as many arrive.
  - piece: You hold the string down, so that less of it swings
    note: A shorter string swings more often.
  prompt: What happens to the tone?
  reference_answer: Pitch changes when the crests come more often or less often. Loudness changes when they get
    taller or smaller.
  difficulty: 2
- key: higher-or-louder-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: sort
  groups:
    It goes up:
    - Tighten the string
    - Take a shorter flute
    It stays:
    - Hit the same key harder
    - Move closer to the piano
  replies:
  - piece: Hit the same key harder
    note: The string swings farther, but just as often.
  prompt: You do this to an instrument. What happens to its pitch?
  reference_answer: Tighter or shorter means more swings in a second. Harder or closer means taller waves.
  difficulty: 2
  case_of: higher-or-louder
- key: higher-or-louder-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: sort
  groups:
    Higher than A:
    - 8 crests in 10 ms
    - 3 crests in 5 ms
    Lower than A:
    - 5 crests in 20 ms
    - 9 crests in 20 ms
  replies:
  - piece: 9 crests in 20 ms
    note: 4.5 in 10 ms. That’s 450 Hz.
  - piece: 3 crests in 5 ms
    note: 6 in 10 ms. That’s 600 Hz.
  prompt: Tone A has 500 Hz. Are these higher?
  reference_answer: 500 Hz is 5 crests in 10 ms. Bring each one to 10 ms and compare.
  difficulty: 2
  case_of: higher-or-louder
- key: from-string-to-ear
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: order
  items:
  - The string swings
  - It pushes the air beside it
  - A squeeze runs through the air
  - The eardrum moves in and out
  - You hear a tone
  decoys:
  - Air flows from the string to your ear
  replies:
  - piece: Air flows from the string to your ear
    note: That would be wind. The air stays, only the squeeze moves on.
  - piece: The eardrum moves in and out
    before: A squeeze runs through the air
    note: First the squeeze has to get there.
  prompt: You pluck a string. Build the chain from the string to what you hear. One piece doesn’t belong.
  reference_answer: Something swings, the air passes the squeeze on, the eardrum swings along.
  difficulty: 2
- key: from-string-to-ear-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: order
  items:
  - The voltage goes up and down
  - The cone moves out and in
  - The air is squeezed in step with it
  - The thin skin in the microphone moves
  decoys:
  - The air in front of the cone shoots across
  replies:
  - piece: The air in front of the cone shoots across
    note: The air only swings back and forth. What crosses the room is the squeeze.
  - piece: The air is squeezed in step with it
    before: The cone moves out and in
    note: The cone has to move first.
  prompt: A loudspeaker plays into a microphone. Build the chain. One piece doesn’t belong.
  reference_answer: Each link copies the up and down of the one before it. That’s why it still sounds like you.
  difficulty: 2
  case_of: from-string-to-ear
- key: from-string-to-ear-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: order
  items:
  - The pump takes air out of the jar
  - There is less air for the bell to push
  - Weaker squeezes reach the glass
  - You see the bell swing, but hear nothing
  decoys:
  - The bell stops swinging
  replies:
  - piece: The bell stops swinging
    note: You can still see it swing. What’s missing is the air.
  - piece: Weaker squeezes reach the glass
    before: There is less air for the bell to push
    note: The squeezes get weaker because there’s less air.
  prompt: A bell rings inside a glass jar, and a pump takes the air out. Build the chain. One piece doesn’t belong.
  reference_answer: No air, nobody to pass the squeeze on. The bell itself goes on swinging.
  difficulty: 2
  case_of: from-string-to-ear
- key: sound-code
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  code:
  - wave = [0, 3, 0, -3]
  - new = [2 * h for h in wave]
  - print(max(new))
  solved:
  - A sound in a computer is a list of heights, such as [0, 1, 0, -1].
  - 'Times 3 for each of them: [0, 3, 0, -3]. Same swing, taller, so it’s louder.'
  - 'The list written down twice: [0, 1, 0, -1, 0, 1, 0, -1]. Same swing, equally tall, but it goes on for longer.'
  parts:
  - kind: number
    ask: What does it print?
    right: 6
    slips:
    - t: 3
      note: That’s the old top. Line 2 changes each height.
    - t: 8
      note: That counts numbers. max takes the highest one.
    reply: 'Each height is doubled: [0, 6, 0, -6].'
  - kind: choice
    ask: What do you hear?
    right:
    - The same tone, louder
    wrong:
    - t: A tone one octave higher
      note: It has as many ups and downs as before.
    - t: The same tone, twice as long
      note: The list still has 4 heights.
    reply: Taller, and just as often.
  prompt: A sound is a list of heights here. Read the code before you run it.
  reference_answer: Multiplying the heights changes the loudness, never the pitch.
  difficulty: 2
- key: sound-code-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  code:
  - wave = [0, 3, 0, -3]
  - new = wave * 2
  - print(len(new))
  solved:
  - A sound in a computer is a list of heights, such as [0, 1, 0, -1].
  - 'Times 3 for each of them: [0, 3, 0, -3]. Same swing, taller, so it’s louder.'
  - 'The list written down twice: [0, 1, 0, -1, 0, 1, 0, -1]. Same swing, equally tall, but it goes on for longer.'
  parts:
  - kind: number
    ask: What does it print?
    right: 8
    slips:
    - t: 4
      note: For a list, * 2 does something.
    - t: 6
      note: len counts the heights.
    reply: 'wave * 2 writes the list down twice: 8 heights.'
  - kind: choice
    ask: What do they hear instead?
    right:
    - The same tone, twice as long
    wrong:
    - t: The same tone, twice as loud
      note: The heights still go up to 3 only.
    - t: A tone one octave higher
      note: The ups and downs follow each other as before.
    reply: For lists, * 2 repeats. To make it louder, multiply each height.
  prompt: Somebody wants this sound twice as loud. Read the code before you run it.
  reference_answer: A list times 2 is the list twice in a row.
  difficulty: 2
  case_of: sound-code
- key: sound-code-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  code:
  - freq = 440
  - freq = freq + freq
  - freq = freq + freq
  - print(freq)
  solved:
  - A sound in a computer is a list of heights, such as [0, 1, 0, -1].
  - 'Times 3 for each of them: [0, 3, 0, -3]. Same swing, taller, so it’s louder.'
  - 'The list written down twice: [0, 1, 0, -1, 0, 1, 0, -1]. Same swing, equally tall, but it goes on for longer.'
  parts:
  - kind: number
    ask: What does it print?
    right: 1760
    slips:
    - t: 1320
      note: Line 3 adds what freq is by then, not 440.
    - t: 880
      note: One line more.
    reply: 440, 880, 1760.
  - kind: choice
    ask: How far up is that?
    right:
    - 2 octaves
    wrong:
    - t: 3 octaves
      note: 440 to 880 is the first one.
    - t: 4 octaves
      note: It’s 4 times the frequency. How many doublings are that?
    reply: Two doublings.
  prompt: Two steps up from 440 Hz. Read the code before you run it.
  reference_answer: Adding a number to itself doubles it. Two doublings are 2 octaves.
  difficulty: 2
  case_of: sound-code
- key: pitch-recall-1
  concept: pitch-and-loudness
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two traces, both 10 ms long. The first one has 3 tall crests, the second one has 9 small ones.
  reference_answer: More crests in the same time is a higher pitch. Smaller crests are quieter.
  difficulty: 1
  text: The second tone sounds {{higher}}, because of the number of crests. It sounds {{quieter}}, because of their
    {{height}}.
  decoys:
  - lower
  - louder
  - speed
- key: pitch-recall-2
  concept: pitch-and-loudness
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A singer slides from 330 Hz exactly one octave up. Where does the slide end, in Hz?
  reference_answer: One octave is twice the frequency.
  difficulty: 1
  answer: 660
  tolerance: 0
  unit: Hz
- key: pitch-recall-3
  concept: pitch-and-loudness
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: An astronaut’s phone rings outside the space station, with nothing around it.
  reference_answer: Sound needs something that can be squeezed. In empty space there’s nothing.
  difficulty: 1
  text: The loudspeaker {{moves}}, but there’s no {{air}} that could pass it on. So nobody hears it, {{however loud}}
    it’s set.
  decoys:
  - stands still
  - light
  - unless it’s loud
- key: pitch-apply-1
  concept: pitch-and-loudness
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: On a trace you count 11 crests in 25 ms. What’s the frequency, in Hz?
  reference_answer: 11 ÷ 0.025 = 440 Hz.
  difficulty: 2
  answer: 440
  tolerance: 0
  unit: Hz
- key: pitch-apply-2
  concept: pitch-and-loudness
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You turn a tone up until its waves are 4 times as high. How many times the energy does the loudspeaker
    send out?
  reference_answer: 4 × 4 = 16.
  difficulty: 2
  answer: 16
  tolerance: 0
- key: pitch-distinguish-1
  concept: pitch-and-loudness
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Four notes about a tone. Which ones are about its pitch?
  reference_answer: How often is the pitch, how far is the loudness.
  difficulty: 3
  groups:
    Its pitch:
    - The crests are 2 ms apart
    - The string swings 300 times in a second
    Its loudness:
    - The crests reach up to 5
    - The cone moves by 1 mm
  replies:
  - piece: The crests are 2 ms apart
    note: That gives you 500 crests in a second.
- key: pitch-transfer-1
  concept: pitch-and-loudness
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A child sits on a swing. You give it a harder push than before. What does the swing do?
  reference_answer: 'Like a string that is plucked harder: farther, not more often.'
  difficulty: 3
  options:
  - text: It goes farther, about as often as before
    correct: true
  - text: It goes back and forth more often, about as far as before
    note: 'Try it: each round still takes about the same time.'
  - text: It goes farther, and clearly more often as well
    note: Farther, yes. But it’s also faster on the way, so the round takes about the same time.
- key: pitch-transfer-2
  concept: pitch-and-loudness
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A radio signal is a wave, too. Behind a hill, its waves are only a tenth as high. How many percent of
    the energy still get there?
  reference_answer: 'A tenth × a tenth = a hundredth: 1%.'
  difficulty: 3
  answer: 1
  tolerance: 0
  unit: '%'
- key: pitch-connect-1
  concept: pitch-and-loudness
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Three octaves up from 220 Hz is 1760 Hz. This code says 660. Fix the wrong line.
  reference_answer: 'Each octave doubles: 220 × 2 × 2 × 2 = 1760.'
  difficulty: 3
  code: true
  lines:
  - freq = 220
  - octaves = 3
  - high = freq * octaves
  - print(high)
  wrong: 2
  fix: high = freq * 2 ** octaves
  decoys:
  - high = freq + 2 * octaves
  - high = freq ** octaves
  replies:
  - piece: high = freq + 2 * octaves
    note: That’s 226 Hz, a hair higher.
  - piece: high = freq ** octaves
    note: That’s over 10 million. Double it 3 times.
---

## What a microphone draws {#trace}
<!-- locator: Idea 1 -->
<!-- concept: pitch-and-loudness -->
<!-- short -->

A microphone draws the sound of your voice: up when the air is pushed together, down when it’s pulled apart. Two things about that line decide what you hear.

<!-- figure: 1 -->

### The other knob

<!-- figure: 2 -->

### One word for each
How **often** it swings is the **pitch**. How **far** it swings is the **loudness**.

<!-- task: read-two-traces -->

<!-- task: higher-or-louder -->

<!-- task: what-height-costs -->

## Octaves double {#octaves}
<!-- locator: Idea 2 -->
<!-- concept: pitch-and-loudness -->
<!-- short -->

<!-- figure: 3 -->

<!-- task: count-octaves -->

## From the string to your ear {#chain}
<!-- locator: Idea 3 -->
<!-- concept: pitch-and-loudness -->
<!-- short -->

### A bell without a sound

<!-- figure: 4 -->

<!-- task: from-string-to-ear -->

### Read it before you run it

<!-- task: sound-code -->

### Tell a friend
How often it swings is the pitch, how far it swings is the loudness. One octave up is twice the frequency. Twice the height takes 4 times the energy. And without air there’s nothing to hear.

Next puzzle: two people talk at once, and your ear has only one eardrum. What does it do?

## Two things you can change {#full-two}
<!-- locator: Full text -->

Hang a string in front of a microphone and pluck it. The line that comes out has two numbers that matter.

- **Frequency**, how many swings in a second. You hear it as **pitch**. People hear from about 20 Hz to 20,000 Hz, and the top goes down with age.
- **Height**, how far the air is pushed from its rest. You hear it as **loudness**. Books call it the amplitude.

They don’t depend on each other. Pluck harder, and the string swings farther, but just as often. Hold it down so that less of it swings, and it swings more often.

## Octaves {#full-octaves}
<!-- locator: Full text -->

Two tones an octave apart sound like the same note, one high and one low. The higher one has exactly **twice** the frequency. So going up by octaves means doubling: 110, 220, 440, 880 Hz. The step from 110 to 220 sounds as big as the step from 440 to 880, though it’s 110 Hz in one case and 440 Hz in the other.

## What twice the height costs {#full-energy}
<!-- locator: Full text -->

If the air swings twice as far in the same time, it’s also twice as fast. Kinetic energy goes with speed × speed. So twice the height takes 4 times the energy, and 10 times the height takes 100 times.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

How loud a sound *seems* isn’t a simple number. Your ear squeezes the scale: a sound needs about 10 times the energy to seem twice as loud. That’s why people measure it in decibels, where each step of 10 dB means 10 times the energy. Your ear is also weak at the very low and the very high end. So a deep tone can have tall waves and still seem quiet.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sound](https://openstax.org/books/college-physics-2e/pages/17-1-sound) and [Sound Intensity and Sound Level](https://openstax.org/books/college-physics-2e/pages/17-3-sound-intensity-and-sound-level) in College Physics 2e by OpenStax, a free textbook.
