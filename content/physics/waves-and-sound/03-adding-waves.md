---
slug: adding-waves
title: Adding waves
objectives:
- Add two waves height by height, with their signs
- Say whether two equal tones help or cancel each other at a given spot
- Say what happens to two waves after they have crossed
concepts:
- adding-waves
exercises:
- key: add-the-heights
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - moment   0    1    2    3
  - A        2    0   -2    0
  - B        1    3   -1   -3
  solved:
  - 'A smaller one: at one moment, A is at 4 and B is at −1.'
  - 'Put them on top of each other, each with its sign: 4 + (−1) = 3.'
  - 'Never mix moments: the top of A and the top of B only add if they come at the same time.'
  parts:
  - kind: number
    ask: How high is the water at moment 2?
    right: -3
    slips:
    - t: -1
      note: 'Both are below zero there: −2 and −1.'
    - t: 3
      note: Keep the signs.
    reply: −2 + (−1) = −3.
  - kind: number
    ask: What’s the highest it gets at any moment?
    right: 3
    slips:
    - t: 5
      note: That’s the top of A plus the top of B. They come at different moments.
    - t: 2
      note: B is there, too.
    reply: 2 + 1 = 3, and a moment later 0 + 3 = 3.
  prompt: Two waves reach the same spot. The log shows their heights at four moments.
  reference_answer: 'Add up each moment on its own: 3, 3, −3, −3.'
  difficulty: 2
- key: add-the-heights-2
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - moment   0    1    2
  - A        4    1   -3
  - B       -4    2    3
  solved:
  - 'A smaller one: at one moment, A is at 4 and B is at −1.'
  - 'Put them on top of each other, each with its sign: 4 + (−1) = 3.'
  - 'Never mix moments: the top of A and the top of B only add if they come at the same time.'
  parts:
  - kind: number
    ask: How high is the water at moment 0?
    right: 0
    slips:
    - t: 8
      note: 'B is below zero: −4.'
    - t: 4
      note: B is there, too, and it pulls down.
    reply: 4 + (−4) = 0. Two waves, and the water is flat.
  - kind: number
    ask: And at moment 1?
    right: 3
    slips:
    - t: 1
      note: That’s A alone.
    - t: -1
      note: Both are above zero there.
    reply: 1 + 2 = 3.
  prompt: Two waves reach the same spot. The log shows their heights at three moments.
  reference_answer: 0, then 3, then 0. They cancel at two moments and help each other at one.
  difficulty: 2
  case_of: add-the-heights
- key: add-the-heights-3
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - moment   0    1    2
  - A        2   -1    3
  - both     5   -3    0
  solved:
  - 'A smaller one: at one moment, A is at 4 and B is at −1.'
  - 'Put them on top of each other, each with its sign: 4 + (−1) = 3.'
  - 'Never mix moments: the top of A and the top of B only add if they come at the same time.'
  parts:
  - kind: number
    ask: How high was B at moment 1?
    right: -2
    slips:
    - t: -4
      note: −1 and what gives −3?
    - t: 2
      note: −1 + 2 would be 1.
    reply: −1 + (−2) = −3.
  - kind: number
    ask: How high was B at moment 2?
    right: -3
    slips:
    - t: 0
      note: Together they were at 0. A alone was at 3.
    - t: 3
      note: Then they’d be at 6.
    reply: 3 + (−3) = 0.
  prompt: You measured A alone, and then both together. What did B do?
  reference_answer: 'Take A away from both: 3, −2, −3.'
  difficulty: 2
  case_of: add-the-heights
- key: where-you-stand
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: waves of 1 m. One way is 2 m long, the other one 2.5 m.'
  - The difference is 0.5 m. That’s half a wave.
  - So when a top comes from one side, a dip comes from the other. They cancel.
  parts:
  - kind: number
    ask: How many waves longer is the way from the right one?
    right: 0.5
    slips:
    - t: 1
      note: 1 is the difference in meters. One wave is 2 m.
    - t: 2
      note: 'Upside down: 1 m is how much of a 2 m wave?'
    reply: 1 m is half of a 2 m wave.
  - kind: choice
    ask: What do you hear there?
    right:
    - Almost nothing
    wrong:
    - t: Twice the height
      note: For that, top has to meet top.
    - t: Just one of the two
      note: Both get there. The question is how they add up.
    reply: Tops from the left meet dips from the right.
  prompt: Two loudspeakers play the same tone in step. Its waves are 2 m long. You stand 5 m from the left one and
    6 m from the right one.
  reference_answer: 6 − 5 = 1 m is half a wave, so they cancel.
  difficulty: 2
- key: where-you-stand-2
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: waves of 1 m. One way is 2 m long, the other one 2.5 m.'
  - The difference is 0.5 m. That’s half a wave.
  - So when a top comes from one side, a dip comes from the other. They cancel.
  parts:
  - kind: number
    ask: How many waves longer is the longer way?
    right: 2
    slips:
    - t: 1
      note: 1 is the difference in meters. Each wave is 0.5 m.
    - t: 0.5
      note: That’s the length of one wave. How many fit into 1 m?
    reply: 1 ÷ 0.5 = 2.
  - kind: choice
    ask: What do you hear there?
    right:
    - About twice the height
    wrong:
    - t: Almost nothing
      note: For that, it has to be half a wave off, or one and a half.
    - t: Just one of the two
      note: Both get there. The question is how they add up.
    reply: Two whole waves off is in step again.
  prompt: Two loudspeakers play the same tone in step. Its waves are 0.5 m long. You stand 3 m from one and 4 m
    from the other.
  reference_answer: 4 − 3 = 1 m is 2 whole waves. Top meets top.
  difficulty: 2
  case_of: where-you-stand
- key: where-you-stand-3
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: waves of 1 m. One way is 2 m long, the other one 2.5 m.'
  - The difference is 0.5 m. That’s half a wave.
  - So when a top comes from one side, a dip comes from the other. They cancel.
  parts:
  - kind: number
    ask: How many waves longer is the longer way?
    right: 1.5
    slips:
    - t: 6
      note: That’s in meters. One wave is 4 m.
    - t: 0.67
      note: 'Upside down: how many 4 m fit into 6 m?'
    reply: 6 ÷ 4 = 1.5.
  - kind: choice
    ask: What do you hear there?
    right:
    - Less than from the near one alone
    wrong:
    - t: More than from both, one after the other
      note: Top meets dip here.
    - t: Exactly as much as from the near one
      note: The far one gets there, too, and it pulls the other way.
    reply: 'One and a half waves off: top meets dip. The far one is weaker by now, so a little is left.'
  prompt: Two loudspeakers play the same tone in step. Its waves are 4 m long. You stand 7 m from one and 13 m from
    the other.
  reference_answer: 13 − 7 = 6 m is one and a half waves. They work against each other.
  difficulty: 2
  case_of: where-you-stand
- key: help-or-cancel
  concept: adding-waves
  kind: check
  dimension: application
  format: sort
  groups:
    They help each other:
    - One wave late
    - Two waves late
    They cancel:
    - Half a wave late
    - One and a half waves late
  replies:
  - piece: One and a half waves late
    note: Forget the whole one. Half a wave is left.
  - piece: One wave late
    note: Top meets top again.
  prompt: Two equal waves meet. One is late by this much. What happens?
  reference_answer: Whole waves don’t matter, a wave looks the same after each of them. What counts is what’s left
    over.
  difficulty: 2
- key: help-or-cancel-2
  concept: adding-waves
  kind: check
  dimension: application
  format: sort
  groups:
    They help each other:
    - 10 ms later
    - 30 ms later
    They cancel:
    - 5 ms later
    - 15 ms later
  replies:
  - piece: 15 ms later
    note: One whole wave, and half a wave on top.
  - piece: 30 ms later
    note: 3 whole waves.
  prompt: A tone of 100 Hz needs 10 ms for one wave. An equal tone starts later. What happens?
  reference_answer: 5 ms is half a wave, 10 ms a whole one.
  difficulty: 2
  case_of: help-or-cancel
- key: help-or-cancel-3
  concept: adding-waves
  kind: check
  dimension: application
  format: sort
  groups:
    Farther from 0 than each of them:
    - 2 and 3
    - −4 and −1
    Closer to 0 than the bigger one:
    - 5 and −4
    - −3 and 2
  replies:
  - piece: −4 and −1
    note: 'Together −5: deeper than each.'
  - piece: 5 and −4
    note: Together 1. Two big waves, and almost flat.
  prompt: Two waves at one spot and one moment. Where does the water stand?
  reference_answer: Equal signs help each other, different signs work against each other.
  difficulty: 2
  case_of: help-or-cancel
- key: true-for-two
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “two waves together are at least as high as one alone.”'
  - 'Try heights with different signs: 3 and −3.'
  - Together they’re 0, lower than each of them. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Think of a spot where one way is half a wave longer.
    inOrder:
    - Yes, always
    - Not always
    reply: On average it’s louder. But not in every spot.
  - kind: choice
    ask: What shows that?
    right:
    - One step to the side, the tone almost disappears
    wrong:
    - t: Two choirs are louder than one
      note: That speaks for the claim. And two choirs never sing exactly in step.
    - t: Behind a thick wall you hear neither of them
      note: Then one alone would be just as quiet. It says nothing about two.
    reply: At such a spot, top meets dip. Switch one off, and it gets louder.
  prompt: '**Claim:** two equal loudspeakers are louder than one, wherever you stand.'
  reference_answer: Where one way is half a wave longer, two are quieter than one.
  difficulty: 2
- key: true-for-two-2
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “two waves together are at least as high as one alone.”'
  - 'Try heights with different signs: 3 and −3.'
  - Together they’re 0, lower than each of them. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Look at the other spots, too.
    inOrder:
    - Yes, always
    - Not always
    reply: It’s just somewhere else.
  - kind: choice
    ask: What shows that?
    right:
    - Where they help, the energy is 4 times one
    wrong:
    - t: In the quiet spots you hear nothing at all
      note: Right, but where did it go? Look at the loud spots.
    - t: Loudspeakers get warm when they play
      note: They do that one at a time as well.
    reply: Twice the height is 4 times the energy. The quiet spots pay for it.
  prompt: '**Claim:** where two waves cancel, their energy is lost.'
  reference_answer: Adding waves moves the energy around. None gets lost.
  difficulty: 2
  case_of: true-for-two
- key: true-for-two-3
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “two waves together are at least as high as one alone.”'
  - 'Try heights with different signs: 3 and −3.'
  - Together they’re 0, lower than each of them. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Watch two bumps cross on a rope. You can’t tell that they met.
    inOrder:
    - Yes, always
    - Not always
    reply: They run on as if nothing had happened.
  - kind: choice
    ask: What makes it true?
    right:
    - The heights only add up while both are there
    wrong:
    - t: The two bounce off each other and turn back
      note: 'Make one big and one small: the big one comes out on the far side.'
    - t: The bigger one swallows the smaller one
      note: Then only one would come out.
    reply: Once one has left, its height is gone from the sum.
  prompt: '**Claim:** after two waves on a rope have crossed, each one looks as it did before.'
  reference_answer: Adding doesn’t change the two waves. That’s why you can follow one voice in a crowd.
  difficulty: 2
  case_of: true-for-two
- key: adding-code
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  code:
  - a = [2, 0, -2]
  - b = [-1, 3, 0]
  - print(max(a) + max(b))
  solved:
  - 'A smaller one: a = [1, 5] and b = [4, 0].'
  - 'Added height by height: [5, 5]. So the top is 5.'
  - The top of a plus the top of b is 5 + 4 = 9. But they come at different moments.
  parts:
  - kind: number
    ask: What does it print?
    right: 5
    slips:
    - t: 3
      note: That’s the right answer, but line 3 works it out another way.
    - t: 2
      note: Two tops are added there.
    reply: 2 + 3 = 5. Added moment by moment it’s [1, 3, -2], so the real top is 3.
  - kind: choice
    ask: Why is that too high?
    right:
    - The two tops don’t come at the same moment
    wrong:
    - t: One list has to be turned upside down first
      note: Then you’d cancel them on purpose. Here they just meet.
    - t: Heights have to be multiplied, not added
      note: Two waves of height 1 would stay at 1 then.
    reply: Add first, then look for the top.
  prompt: How high does the water get? Read the code before you run it.
  reference_answer: '[2 − 1, 0 + 3, −2 + 0] = [1, 3, −2]. The top is 3.'
  difficulty: 2
- key: adding-code-2
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  code:
  - a = [3, -3]
  - b = [-3, 3]
  - both = [x + y for x, y in zip(a, b)]
  - print(max(both))
  solved:
  - 'A smaller one: a = [1, 5] and b = [4, 0].'
  - 'Added height by height: [5, 5]. So the top is 5.'
  - The top of a plus the top of b is 5 + 4 = 9. But they come at different moments.
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 3
      note: That’s a alone. Line 3 adds b.
    - t: 6
      note: b has the other sign each time.
    reply: '3 − 3, −3 + 3: nothing but zeros.'
  - kind: choice
    ask: You switch b off. What happens?
    right:
    - You hear a tone again
    wrong:
    - t: It stays silent
      note: b was what made it silent.
    - t: The tone gets twice as loud as a
      note: 'a alone is a alone: height 3.'
    reply: Two sounds made silence, and one of them makes a tone.
  prompt: Two waves at one spot. Read the code before you run it.
  reference_answer: Each height meets its opposite. Without b, a is back.
  difficulty: 2
  case_of: adding-code
- key: adding-code-3
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  code:
  - a = [1, 4, 1]
  - b = [2, 0, 2]
  - print(len(a + b))
  solved:
  - 'A smaller one: a = [1, 5] and b = [4, 0].'
  - 'Added height by height: [5, 5]. So the top is 5.'
  - The top of a plus the top of b is 5 + 4 = 9. But they come at different moments.
  parts:
  - kind: number
    ask: What does it print?
    right: 6
    slips:
    - t: 3
      note: For lists, + does something else than for numbers.
    - t: 4
      note: len counts. It doesn’t look for the top.
    reply: 'a + b hangs one list behind the other: 6 heights.'
  - kind: choice
    ask: What do they hear?
    right:
    - First a, and then b
    wrong:
    - t: Both at the same time
      note: Then there would be only 3 heights.
    - t: Only a
      note: b is still there, at the end.
    reply: For lists, + means “and then”.
  prompt: Somebody wants to play two sounds at once. Read the code before you run it.
  reference_answer: To play both at once, add them height by height.
  difficulty: 2
  case_of: adding-code
- key: add-recall-1
  concept: adding-waves
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: At one moment, a wave is 4 above the calm water. Another one is 3 below it at the same spot.
  reference_answer: 4 + (−3) = 1. Half a wave later, −3 has become 3, and 4 + 3 = 7.
  difficulty: 1
  text: Now the water stands at {{1}}. If the second wave came half a wave later, it would be at {{3}} by itself,
    and both together at {{7}}.
  decoys:
  - −7
  - −3
  - '12'
- key: add-recall-2
  concept: adding-waves
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At your ear, one sound is at −5 and another one at 2. Where is the air, all in all?
  reference_answer: −5 + 2 = −3.
  difficulty: 1
  answer: -3
  tolerance: 0
- key: add-recall-3
  concept: adding-waves
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two loudspeakers play the same tone, with waves of 1 m. One is 3 m away from you, the other one 3.5 m.
  reference_answer: 0.5 m of a 1 m wave is half. Top meets dip.
  difficulty: 1
  text: The ways differ by {{half a wave}}. So a top from one meets a {{dip}} from the other, and it’s almost {{silent}}.
  decoys:
  - a whole wave
  - top
  - twice as loud
- key: add-apply-1
  concept: adding-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Two loudspeakers play the same tone in step, with waves of 0.8 m. You’re 10 m from the near one. How far
    away must the other one be at least, so that they cancel where you are? In m.
  reference_answer: Half a wave is 0.4 m, so 10.4 m.
  difficulty: 2
  answer: 10.4
  tolerance: 0
  unit: m
- key: add-apply-2
  concept: adding-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Three waves meet at one buoy. At this moment, they’re at 3, −1 and 4. How high is the water?
  reference_answer: 3 − 1 + 4 = 6.
  difficulty: 2
  answer: 6
  tolerance: 0
- key: add-distinguish-1
  concept: adding-waves
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two equal loudspeakers hum in a hall, and you walk around. What changes as you walk?
  reference_answer: The source sets the frequency, the air sets the speed. Only the two ways change with your spot.
  difficulty: 3
  groups:
    Changes:
    - How loud the two are together
    - How many waves one way is longer
    Stays:
    - The frequency of the hum
    - The speed of the sound
  replies:
  - piece: The frequency of the hum
    note: The loudspeakers send out as many waves as before.
- key: add-transfer-1
  concept: adding-waves
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Wi-Fi is a wave as well, and walls throw it back. In one corner your phone has no signal. You move it
    by 6 cm, and it works. What’s the best explanation?
  reference_answer: 'Straight from the box and by way of the wall: half a wave off, and they cancel. 6 cm is about
    half a Wi-Fi wave.'
  difficulty: 3
  options:
  - text: At the old spot, two ways of the signal canceled
    correct: true
  - text: At the new spot, the phone is closer to the box
    note: 6 cm closer to a box 8 m away makes hardly any difference.
  - text: At the old spot, a wall was blocking the signal
    note: A wall that blocks a corner doesn’t end after 6 cm.
- key: add-transfer-2
  concept: adding-waves
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: The Moon lifts the sea by up to 50 cm, the Sun by up to 20 cm. Some days they pull against each other.
    How high does the sea still get then, in cm?
  reference_answer: 50 − 20 = 30 cm. In step, it’s 70 cm.
  difficulty: 3
  answer: 30
  tolerance: 0
  unit: cm
- key: add-connect-1
  concept: adding-waves
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  prompt: Will it be loud or quiet at your seat? Put the steps in order.
  reference_answer: '6 m and 9 m, waves of 2 m: 3 m are 1.5 waves. Half a wave is left, so it’s quiet.'
  difficulty: 3
  items:
  - Measure the way from each loudspeaker
  - Take the difference
  - Divide it by the wavelength
  - Look only at what is more than whole waves
---

## Two sounds, one eardrum {#meet}
<!-- locator: Idea 1 -->
<!-- concept: adding-waves -->
<!-- short -->

You’re in a café. Cups, music and your friend’s voice all get to you, and each ear has one eardrum. At any moment it can only be in one place. Which one?

<!-- figure: 1 -->

### Shift one of them

<!-- figure: 2 -->

### What happened on your walk?

<!-- figure: 3 -->

### Watch the sign

<!-- figure: 4 -->

<!-- task: add-the-heights -->

<!-- task: help-or-cancel -->

## Loud here, quiet there {#spots}
<!-- locator: Idea 2 -->
<!-- concept: adding-waves -->
<!-- short -->

One loudspeaker is usually a bit farther away than the other. So its waves come late. How many waves late? That decides it.

<!-- task: where-you-stand -->

### After they have met

<!-- figure: 5 -->

<!-- task: true-for-two -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: adding-waves -->
<!-- short -->

<!-- task: adding-code -->

### Tell a friend
Waves add up, height by height and with their signs. In step they’re higher, half a wave off they cancel. And then each one runs on.

Next puzzle: if two sounds can make silence, can you make silence on purpose?

## The one rule {#full-rule}
<!-- locator: Full text -->

Where waves meet, the heights **add up**: at each spot, at each moment, each with its sign. Books call this superposition. It holds for water, sound, light and radio, and the rest of this unit is made from it.

Two equal waves give you two extremes:

- **In step:** top meets top. Twice the height, so 4 times the energy.
- **Half a wave off:** top meets dip. Nothing is left.

Everything else lies in between. A quarter of a wave off gives about 1.4 times the height.

## Why it depends on your spot {#full-spot}
<!-- locator: Full text -->

Two loudspeakers play the same tone in step. You stand 5 m from one and 6 m from the other. The wave from the far one needs longer, so it comes late by 1 m. If a wave is 2 m long, that’s half a wave, and they cancel. If a wave is 1 m long, it’s a whole wave, and they help each other.

So take the difference of the two ways, divide it by the wavelength, and look at what is more than whole waves. Near 0 it’s loud, near a half it’s quiet.

## Where did the energy go? {#full-energy}
<!-- locator: Full text -->

In the quiet spots there’s no energy, in the loud spots there’s 4 times as much as from one loudspeaker. Two loudspeakers send out twice as much. So on average it fits: what’s missing in one place is found in the other.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Real rooms have walls that throw the sound back, so there are many more than two ways. The quiet spots get washed out, and it’s rarely quite silent. Music makes it harder still: each tone has its own quiet spots.

And if a wave gets huge, adding isn’t exact anymore. A very loud sound or a wave that’s about to break changes the material it runs through. For voices, music and radio you don’t have to care.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Superposition and Interference](https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference) in College Physics 2e by OpenStax, a free textbook.
- [Wave Interference](https://phet.colorado.edu/en/simulations/wave-interference) by PhET, where you set two sources side by side and look for the quiet spots.
