---
slug: canceling-sound
title: Canceling sound
objectives:
- Build the copy that cancels a sound
- Work out how late a copy may be before it makes things worse
- Say which sounds earbuds can cancel and which they can’t
concepts:
- sound-canceling
exercises:
- key: make-the-copy
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - moment   0    1    2    3
  - noise    3   -1   -4    2
  solved:
  - 'A smaller one: the noise goes 2, −1. The copy that cancels it goes −2, 1.'
  - A copy that is too weak plays −1 instead of −2. Then 2 − 1 = 1 is left.
  - A copy that is too strong plays −5. Then 2 − 5 = −3 is left, and that’s more than the noise had.
  parts:
  - kind: number
    ask: What must the loudspeaker play at moment 2?
    right: 4
    slips:
    - t: -4
      note: 'That doubles the noise: −8.'
    - t: 0
      note: Then the noise stays at −4.
    reply: −4 + 4 = 0.
  - kind: number
    ask: At moment 0 it plays only −2. What’s left at your ear?
    right: 1
    slips:
    - t: -5
      note: 3 and −2. Keep the signs.
    - t: 5
      note: 'The copy pulls the other way: 3 − 2.'
    reply: 3 − 2 = 1. Weak copies still help.
  prompt: The microphone in an earbud hears the noise at four moments. The loudspeaker has to cancel it.
  reference_answer: 'Same height, other sign: −3, 1, 4, −2. If it’s a bit weak, a bit is left.'
  difficulty: 2
- key: make-the-copy-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the noise goes 2, −1. The copy that cancels it goes −2, 1.'
  - A copy that is too weak plays −1 instead of −2. Then 2 − 1 = 1 is left.
  - A copy that is too strong plays −5. Then 2 − 5 = −3 is left, and that’s more than the noise had.
  parts:
  - kind: number
    ask: The noise is at 2. What’s left at your ear?
    right: -2
    slips:
    - t: 0
      note: That would be a copy of −2. This one is at −4.
    - t: 6
      note: The copy is turned over.
    reply: 2 − 4 = −2.
  - kind: number
    ask: How many percent of the noise’s height is that?
    right: 100
    slips:
    - t: 50
      note: 2 of 2.
    - t: 200
      note: That’s the copy, not what’s left.
    reply: −2 is as far from 0 as 2. Nothing gained.
  prompt: 'An earbud plays a copy that is turned over, as it should be, but too strong: twice as high as the noise.'
  reference_answer: Twice the copy leaves the noise as high as before, only upside down.
  difficulty: 2
  case_of: make-the-copy
- key: make-the-copy-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: the noise goes 2, −1. The copy that cancels it goes −2, 1.'
  - A copy that is too weak plays −1 instead of −2. Then 2 − 1 = 1 is left.
  - A copy that is too strong plays −5. Then 2 − 5 = −3 is left, and that’s more than the noise had.
  parts:
  - kind: number
    ask: What did the loudspeaker play?
    right: -4
    slips:
    - t: 4
      note: Then you’d hear 9.
    - t: -6
      note: Then −1 would be left.
    reply: 5 − 4 = 1.
  - kind: number
    ask: How many percent of the noise’s energy is left? Energy goes with height × height.
    right: 4
    slips:
    - t: 20
      note: That’s the height. The energy counts it twice.
    reply: A fifth of the height is a 25th of the energy.
  prompt: An earbud gets most of it right. The noise is at 5, and at your ear 1 is left.
  reference_answer: 1 − 5 = −4. A fifth of the height leaves only 4% of the energy.
  difficulty: 2
  case_of: make-the-copy
- key: how-late-is-too-late
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a hum of 50 Hz. One wave takes 1 ÷ 50 = 0.02 s, so 20 ms.'
  - 'A copy that is 2 ms late is late by 2 of 20: 10% of a wave.'
  - Up to a sixth of a wave, about 17%, it still helps. From there to half a wave, it makes things worse.
  parts:
  - kind: number
    ask: How long does one wave of the hum take, in ms?
    right: 10
    slips:
    - t: 100
      note: That’s how many come in a second.
    - t: 0.01
      note: That’s in seconds.
    reply: 1 ÷ 100 = 0.01 s = 10 ms.
  - kind: number
    ask: How many percent of a wave is the copy late?
    right: 5
    slips:
    - t: 20
      note: 'Upside down: 0.5 of 10.'
    - t: 50
      note: 0.5 ms isn’t half a wave. One wave takes 10 ms.
    reply: 0.5 of 10 ms.
  - kind: choice
    ask: What does the copy do?
    right:
    - It makes the hum quieter
    wrong:
    - t: It makes the hum louder
      note: For that it has to be more than a sixth late.
    reply: 5% is well below a sixth.
  prompt: The chip in an earbud needs 0.5 ms for its copy. The plane hums at 100 Hz.
  reference_answer: 0.5 of 10 ms is 5% of a wave. That’s close to being on time.
  difficulty: 2
- key: how-late-is-too-late-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a hum of 50 Hz. One wave takes 1 ÷ 50 = 0.02 s, so 20 ms.'
  - 'A copy that is 2 ms late is late by 2 of 20: 10% of a wave.'
  - Up to a sixth of a wave, about 17%, it still helps. From there to half a wave, it makes things worse.
  parts:
  - kind: number
    ask: How long does one wave of the whistle take, in ms?
    right: 0.5
    slips:
    - t: 2000
      note: That’s how many come in a second.
    - t: 0.0005
      note: That’s in seconds.
    reply: 1 ÷ 2000 = 0.0005 s = 0.5 ms.
  - kind: number
    ask: How many percent of a wave is the copy late?
    right: 50
    slips:
    - t: 25
      note: 0.25 ms, but of a wave of 0.5 ms.
    - t: 200
      note: 'Upside down: 0.25 of 0.5.'
    reply: Half a wave.
  - kind: choice
    ask: What does the copy do?
    right:
    - It makes the whistle louder
    wrong:
    - t: It makes the whistle quieter
      note: 'Turned over and half a wave late: now top meets top again.'
    reply: 'Turned over, and late by half a wave: that’s in step again. Twice the height.'
  prompt: A chip needs 0.25 ms for its copy. A kettle whistles at 2000 Hz.
  reference_answer: Half a wave late undoes the turning over.
  difficulty: 2
  case_of: how-late-is-too-late
- key: how-late-is-too-late-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a hum of 50 Hz. One wave takes 1 ÷ 50 = 0.02 s, so 20 ms.'
  - 'A copy that is 2 ms late is late by 2 of 20: 10% of a wave.'
  - Up to a sixth of a wave, about 17%, it still helps. From there to half a wave, it makes things worse.
  parts:
  - kind: number
    ask: How long does one wave of the beep take, in ms?
    right: 2
    slips:
    - t: 500
      note: That’s how many come in a second.
    - t: 0.002
      note: That’s in seconds.
    reply: 1 ÷ 500 = 0.002 s = 2 ms.
  - kind: number
    ask: How many percent of a wave is the copy late?
    right: 25
    slips:
    - t: 50
      note: 0.5 ms, but of a wave of 2 ms.
    - t: 4
      note: 'Upside down: 0.5 of 2.'
    reply: A quarter of a wave.
  - kind: choice
    ask: What does the copy do?
    right:
    - It makes the beep louder
    wrong:
    - t: It makes the beep quieter
      note: A quarter is more than a sixth.
    reply: A quarter off gives 1.4 times the height.
  prompt: A chip needs 0.5 ms for its copy. A machine beeps at 500 Hz.
  reference_answer: A quarter of a wave is more than a sixth, so it’s better to switch it off.
  difficulty: 2
  case_of: how-late-is-too-late
- key: which-noise
  concept: sound-canceling
  kind: check
  dimension: application
  format: sort
  groups:
    They cancel it well:
    - The hum of a plane at 120 Hz
    - The rumble of a bus
    They can’t do much:
    - Somebody claps once
    - A whistle at 4000 Hz
  replies:
  - piece: Somebody claps once
    note: By the time the copy comes, the clap is over.
  - piece: A whistle at 4000 Hz
    note: One wave takes 0.25 ms. The copy is always late.
  prompt: Your earbuds are on. Which of these can they cancel well?
  reference_answer: Long waves that repeat leave the chip time. A clap is over before the copy is ready.
  difficulty: 2
- key: which-noise-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: sort
  groups:
    It gets quieter:
    - 100 Hz
    - 400 Hz
    It gets louder:
    - 1500 Hz
    - 2500 Hz
  replies:
  - piece: 1500 Hz
    note: One wave takes 0.67 ms, so 0.2 ms is 30% of it.
  - piece: 400 Hz
    note: One wave takes 2.5 ms, so 0.2 ms is 8% of it.
  prompt: A chip is always late by 0.2 ms. What does it do to a steady tone?
  reference_answer: A sixth of a wave is the limit. 0.2 ms is a sixth of a wave at about 830 Hz.
  difficulty: 2
  case_of: which-noise
- key: which-noise-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: sort
  groups:
    Less than the noise:
    - Copy −3
    - Copy −5
    More than the noise:
    - Copy 1
    - Copy −9
  replies:
  - piece: Copy −5
    note: 4 − 5 = −1. A bit too strong still helps.
  - piece: Copy −9
    note: 4 − 9 = −5. Far too strong.
  prompt: The noise is at 4. The copy is on time, but not always equally strong. What’s left at your ear?
  reference_answer: Only between 0 and −8 does a copy help.
  difficulty: 2
  case_of: which-noise
- key: true-for-copies
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the stronger the copy, the quieter it gets.”'
  - 'Try it with a noise of 2: a copy of −2 leaves 0, a copy of −4 leaves −2.'
  - So stronger helps only up to a point, and then it turns around. The claim breaks.
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Where do the noise and the copy meet?
    inOrder:
    - Yes, always
    - Not always
    reply: Only at your eardrum.
  - kind: choice
    ask: What shows that?
    right:
    - Your neighbor hears it as before
    wrong:
    - t: You hear the plane less
      note: Right, but the claim is about the space around you.
    - t: The plane doesn’t fly any slower
      note: The noise of a plane has nothing to do with your earbuds.
    reply: The copy is tiny, and it’s on time only at your ear.
  prompt: '**Claim:** canceling earbuds make it quiet around you, too.'
  reference_answer: The two waves add up where they meet. That’s planned for one spot, your eardrum.
  difficulty: 2
- key: true-for-copies-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the stronger the copy, the quieter it gets.”'
  - 'Try it with a noise of 2: a copy of −2 leaves 0, a copy of −4 leaves −2.'
  - So stronger helps only up to a point, and then it turns around. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Try a noise of 4 and a copy of −3.
    inOrder:
    - Yes, always
    - Not always
    reply: 4 − 3 = 1 is a lot less than 4.
  - kind: choice
    ask: What shows that?
    right:
    - With a copy of 3, only 1 is left
    wrong:
    - t: At twice the height, the noise comes back
      note: That shows how a copy gets useless. The claim says any mistake is enough.
    - t: With no copy at all, the noise stays
      note: Then there’s nothing to judge.
    reply: And a quarter of the height is only a 16th of the energy.
  prompt: '**Claim:** a copy that isn’t exactly as high as the noise is useless.'
  reference_answer: A rough copy helps a lot. That’s why cheap earbuds work at all.
  difficulty: 2
  case_of: true-for-copies
- key: true-for-copies-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “the stronger the copy, the quieter it gets.”'
  - 'Try it with a noise of 2: a copy of −2 leaves 0, a copy of −4 leaves −2.'
  - So stronger helps only up to a point, and then it turns around. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Draw the hum, and shift it by one whole wave. What do you see?
    inOrder:
    - Yes, always
    - Not always
    reply: Shifted by one wave, it looks the same.
  - kind: choice
    ask: What makes it true?
    right:
    - Each wave of the hum is like the last
    wrong:
    - t: A late copy is weaker, so it does less harm
      note: It’s as strong as before.
    - t: The chip is so fast that it can’t be late
      note: Here it is late, by a whole wave.
    reply: So for a steady hum, a chip can even guess what comes next. For a clap it can’t.
  prompt: '**Claim:** a steady hum is canceled just as well by a copy that comes exactly one wave too late.'
  reference_answer: A whole wave late is in step again, as long as the sound repeats.
  difficulty: 2
  case_of: true-for-copies
- key: cancel-code
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  code:
  - mic = 4
  - speaker = mic
  - print(mic + speaker)
  solved:
  - 'A smaller one: noise = 6, and the copy is -1 * noise = -6. Together 0.'
  - With a gain of -0.5 the copy is -3, and 3 is left.
  - With a gain of 1 the copy is 6, and together it’s 12. The sign is everything.
  parts:
  - kind: number
    ask: What does it print?
    right: 8
    slips:
    - t: 0
      note: For that, the copy would have to be −4.
    - t: 4
      note: The loudspeaker plays, too.
    reply: 4 + 4 = 8.
  - kind: choice
    ask: What does the passenger hear?
    right:
    - The plane, twice as high
    wrong:
    - t: Silence, as it should be
      note: The copy has the same sign as the noise.
    - t: The plane as before
      note: Something is added.
    reply: Line 2 forgot to turn the copy over.
  prompt: An earbud is switched on. Read the code before you run it.
  reference_answer: speaker should be -mic. Then 4 − 4 = 0.
  difficulty: 2
- key: cancel-code-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  code:
  - noise = 4
  - gain = -0.5
  - print(noise + gain * noise)
  solved:
  - 'A smaller one: noise = 6, and the copy is -1 * noise = -6. Together 0.'
  - With a gain of -0.5 the copy is -3, and 3 is left.
  - With a gain of 1 the copy is 6, and together it’s 12. The sign is everything.
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 4
      note: That’s the noise alone.
    - t: 6
      note: The gain is below zero.
    reply: 4 − 2 = 2. Half is left.
  - kind: choice
    ask: Now you set the gain to -2. What do you hear?
    right:
    - As much as without the earbuds
    wrong:
    - t: Nothing at all
      note: That’s at a gain of -1.
    - t: Half as much as without them
      note: That’s at -0.5, or at -1.5.
    reply: 4 − 8 = −4. As far from 0 as before.
  prompt: An earbud has a gain that you can set. Read the code before you run it.
  reference_answer: At −1 it’s silent. At −2 you’re back where you began.
  difficulty: 2
  case_of: cancel-code
- key: cancel-code-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  code:
  - noise = [3, 0, -3, 0]
  - copy = [-3, 0, 3, 0]
  - late = copy[2:] + copy[:2]
  - print(noise[0] + late[0])
  solved:
  - 'A smaller one: noise = 6, and the copy is -1 * noise = -6. Together 0.'
  - With a gain of -0.5 the copy is -3, and 3 is left.
  - With a gain of 1 the copy is 6, and together it’s 12. The sign is everything.
  parts:
  - kind: number
    ask: What does it print?
    right: 6
    slips:
    - t: 0
      note: That would be a copy on time. Look at what late starts with.
    - t: -6
      note: 'late starts with the last two of copy: 3, 0.'
    reply: late is [3, 0, -3, 0]. So 3 + 3 = 6.
  - kind: choice
    ask: One wave is 4 moments long. What’s the delay?
    right:
    - Half a wave
    wrong:
    - t: A whole wave
      note: Then it would be in place again, and print 0.
    - t: A quarter of a wave
      note: That’s 1 moment.
    reply: Half a wave late, and the minus is gone.
  prompt: The copy is turned over, but it comes late by 2 moments. Read the code before you run it.
  reference_answer: Turned over and half a wave late is the noise itself.
  difficulty: 2
  case_of: cancel-code
- key: cancel-recall-1
  concept: sound-canceling
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: At your eardrum, the noise is at 5. The earbud wants silence there.
  reference_answer: 5 − 5 = 0, 5 + 5 = 10, 5 − 4 = 1.
  difficulty: 1
  text: It has to play {{−5}}. If it forgets the minus, you get {{10}}. If it plays −4, then {{1}} is left.
  decoys:
  - '5'
  - '0'
  - '9'
- key: cancel-recall-2
  concept: sound-canceling
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: The microphone hears a noise at −7. What does the loudspeaker have to play to cancel it?
  reference_answer: −7 + 7 = 0.
  difficulty: 1
  answer: 7
  tolerance: 0
- key: cancel-recall-3
  concept: sound-canceling
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A hum of 100 Hz. The turned-over copy comes 5 ms late.
  reference_answer: 1 ÷ 100 s = 10 ms. Half a wave late, and top meets top again.
  difficulty: 1
  text: One wave takes {{10 ms}}, so the copy is late by {{half a wave}}. It makes the hum {{louder}}.
  decoys:
  - 100 ms
  - a whole wave
  - quieter
- key: cancel-apply-1
  concept: sound-canceling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A hum has 250 Hz. At which delay does a turned-over copy make it as loud as it can get? In ms, the shortest
    one.
  reference_answer: One wave takes 4 ms. At half a wave, 2 ms, top meets top.
  difficulty: 2
  answer: 2
  tolerance: 0
  unit: ms
- key: cancel-apply-2
  concept: sound-canceling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A chip is 0.5 ms late. You want it to be late by at most a tenth of a wave. Up to which frequency does
    that work, in Hz?
  reference_answer: 'Then a wave has to take at least 5 ms: 1 ÷ 0.005 = 200 Hz.'
  difficulty: 3
  answer: 200
  tolerance: 0
  unit: Hz
- key: cancel-distinguish-1
  concept: sound-canceling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two ways to quiet: foam plugs that block the sound, and earbuds that add a copy. Which one is meant?'
  reference_answer: Foam lets less in, whatever it is. A copy has to know what’s coming.
  difficulty: 3
  groups:
    Foam plugs:
    - They work without a battery
    - They help with a clap as well
    The copy:
    - It needs a microphone
    - It is best at a steady, deep hum
  replies:
  - piece: They help with a clap as well
    note: A plug doesn’t have to know when the clap comes.
- key: cancel-transfer-1
  concept: sound-canceling
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At the top of a tall tower hangs a huge weight on ropes. In a storm the tower sways, and the weight keeps
    it calm. How must it swing?
  reference_answer: 'The same trick: an equal rhythm, turned over.'
  difficulty: 3
  options:
  - text: It pushes left whenever the tower moves to the right
    correct: true
  - text: It pushes right whenever the tower moves to the right
    note: Then it would add to the sway.
  - text: It hangs still, and its mass alone holds the tower
    note: Mass alone doesn’t stop a slow sway. It has to push back at the right moment.
- key: cancel-connect-1
  concept: sound-canceling
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: This earbud should leave 0. It leaves 12. Fix the wrong line.
  reference_answer: 'The copy needs the other sign: 6 − 6 = 0.'
  difficulty: 3
  code: true
  lines:
  - noise = 6
  - copy = noise
  - left = noise + copy
  - print(left)
  wrong: 1
  fix: copy = -noise
  decoys:
  - copy = noise - 1
  - copy = 1 / noise
  replies:
  - piece: copy = noise - 1
    note: That leaves 11.
  - piece: copy = 1 / noise
    note: Small, but still with the same sign. That leaves a bit more than 6.
---

## Silence from two noises {#copy}
<!-- locator: Idea 1 -->
<!-- concept: sound-canceling -->
<!-- short -->

The plane hums. You press a button on your earbud, and the hum is gone. The plug didn’t get any thicker. Instead, a tiny loudspeaker started to play.

<!-- figure: 1 -->

<!-- task: make-the-copy -->

### Turned over, but late

<!-- figure: 2 -->

<!-- figure: 3 -->

## How late is too late? {#late}
<!-- locator: Idea 2 -->
<!-- concept: sound-canceling -->
<!-- short -->

The chip has to hear the noise, turn it over and play it. That takes time.

<!-- figure: 4 -->

<!-- task: how-late-is-too-late -->

<!-- task: which-noise -->

<!-- task: true-for-copies -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: sound-canceling -->
<!-- short -->

<!-- task: cancel-code -->

### Tell a friend
To cancel a sound, play its upside-down copy: equally high and on time. Late by more than a sixth of a wave, and it gets louder. Deep hums have long waves, so they leave the chip time.

Next puzzle: the plane hums, and your friend talks. Both are in one line on the chip’s screen. How can it cancel the hum and keep the voice?

## The upside-down copy {#full-copy}
<!-- locator: Full text -->

Sounds add up at your eardrum. So if the noise pushes it in by 3, and a loudspeaker pulls it out by 3 at the same moment, it stays where it is. You hear nothing. That’s all there is to it: a microphone hears the noise, a chip turns it over, a loudspeaker plays it.

The copy needs three things:

- the **other sign**, so that push meets pull,
- the **same height**, or some of the noise is left,
- the **right moment**, or the signs stop matching.

## Why a late copy hurts {#full-late}
<!-- locator: Full text -->

Turned over and half a wave late, the copy is in step with the noise again. Then it doubles it. In between there’s a limit: at exactly a sixth of a wave late, what you hear is as high as the noise alone. So below a sixth the copy helps, and above it you’d better switch it off.

A delay of 0.5 ms is 5% of a wave at 100 Hz, but half a wave at 1000 Hz. So the same earbud cancels a hum and would double a whistle. Real ones simply leave the high tones alone. The foam around them does that job: it blocks high tones well.

## Where it works, and where not {#full-limits}
<!-- locator: Full text -->

It works at **one spot**, your eardrum. The person beside you gets nothing from it. To quiet a whole room, you’d need the right copy at every place in it at once.

It works best for sounds that **repeat**. A hum looks the same one wave later, so the chip can even guess what comes next. A clap or a word can’t be guessed.

And the energy doesn’t vanish. The loudspeaker does work on the air, and the sound is pushed back where it came from or ends up as a tiny bit of heat.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Sound Interference and Resonance](https://openstax.org/books/college-physics-2e/pages/17-5-sound-interference-and-resonance-standing-waves-in-air-columns) in College Physics 2e by OpenStax, a free textbook.
