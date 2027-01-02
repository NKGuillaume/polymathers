---
slug: false-tones
title: False tones
objectives:
- Say which false tone comes up when a sound is sampled too slowly
- Tell a real tone from one that the recording made up
- Put the filter in the right place
concepts:
- false-tones
exercises:
- key: which-false-tone
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 samples in a second and a tone of 90 Hz. Half of 100 is 50, so 90 is too high.'
  - 'Take the distance to 100: 100 − 90 = 10.'
  - You hear 10 Hz. Nobody played that.
  parts:
  - kind: number
    ask: Up to which tone, in Hz, is the recorder right?
    right: 4000
    slips:
    - t: 8000
      note: Half of it.
    - t: 7000
      note: That’s the whistle.
    reply: 8000 ÷ 2.
  - kind: number
    ask: Which tone is in the recording instead, in Hz?
    right: 1000
    slips:
    - t: 3000
      note: Take the distance to 8000, not to 4000.
    - t: 7000
      note: It’s above 4000. It can’t be there as it is.
    reply: 8000 − 7000.
  prompt: A recorder takes 8000 samples in a second. Somebody forgot to cut off high tones. A whistle has 7000 Hz.
  reference_answer: From a shrill whistle comes a comfortable 1000 Hz, and it looks completely real.
  difficulty: 2
- key: which-false-tone-2
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 samples in a second and a tone of 90 Hz. Half of 100 is 50, so 90 is too high.'
  - 'Take the distance to 100: 100 − 90 = 10.'
  - You hear 10 Hz. Nobody played that.
  parts:
  - kind: number
    ask: At how many Hz does the tone of 5000 show up?
    right: 3000
    slips:
    - t: 5000
      note: It’s above 4000.
    - t: 1000
      note: Take the distance to 8000, not to 4000.
    reply: 8000 − 5000.
  - kind: choice
    ask: Can you tell the two apart in the recording?
    right:
    - No, they’re one tone now
    wrong:
    - t: Yes, the false one is quieter
      note: It’s as loud as it was.
    - t: Yes, the false one sounds rough
      note: It’s a clean tone.
    reply: Same numbers, so there’s nothing left to tell apart.
  prompt: 'Same recorder, 8000 samples in a second. Now there are two tones in the air: 3000 Hz and 5000 Hz.'
  reference_answer: Once it’s in the numbers, nobody can get it out. So the filter has to come before.
  difficulty: 2
  case_of: which-false-tone
- key: which-false-tone-3
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 100 samples in a second and a tone of 90 Hz. Half of 100 is 50, so 90 is too high.'
  - 'Take the distance to 100: 100 − 90 = 10.'
  - You hear 10 Hz. Nobody played that.
  parts:
  - kind: number
    ask: At which Hz does the recorded tone stop climbing?
    right: 5000
    slips:
    - t: 10000
      note: Half of it.
    reply: Half of 10,000.
  - kind: number
    ask: The real tone is at 9000 Hz. What do you hear, in Hz?
    right: 1000
    slips:
    - t: 4000
      note: Take the distance to 10,000.
    - t: 9000
      note: That’s too high for this recorder.
    reply: 10,000 − 9000.
  prompt: A recorder takes 10,000 samples in a second. A tone climbs slowly from 0 to 10,000 Hz.
  reference_answer: The recorded tone climbs, turns around at 5000 and comes back down. That’s how engineers test
    a recorder.
  difficulty: 2
  case_of: which-false-tone
- key: real-or-made-up
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 1000 samples you see 200 Hz, and at 1500 samples still 200 Hz.'
  - It hasn’t moved, so it was really there.
  - 'If it had gone to 700 Hz, it would be a false one: 1500 − 800.'
  parts:
  - kind: choice
    ask: Was there a tone of 2000 Hz in the room?
    right:
    - No, the recorder made it up
    wrong:
    - t: Yes, and it has become faster
      note: It jumped exactly when you changed the rate.
    - t: Yes, one of the two is real
      note: A real one would stay where it is.
    reply: Real tones don’t care how often you look.
  - kind: number
    ask: 'The real one is the same both times: 8000 − 2000 and 10,000 − 4000. How many Hz?'
    right: 6000
    slips:
    - t: 2000
      note: That’s the false one.
    - t: 12000
      note: Subtract.
    reply: Both give 6000.
  prompt: In a recording with 8000 samples in a second, you find a tone of 2000 Hz. You record again, with 10,000.
    Now it’s at 4000 Hz.
  reference_answer: One change of rate gives away the liar, and two rates tell you who it really is.
  difficulty: 2
- key: real-or-made-up-2
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 1000 samples you see 200 Hz, and at 1500 samples still 200 Hz.'
  - It hasn’t moved, so it was really there.
  - 'If it had gone to 700 Hz, it would be a false one: 1500 − 800.'
  parts:
  - kind: choice
    ask: What is it?
    right:
    - A real hum
    wrong:
    - t: A false tone
      note: It would have moved.
    - t: A rounding error
      note: That hisses, it doesn’t hum.
    reply: '50 Hz: that’s the current in the wall.'
  - kind: choice
    ask: What helps?
    right:
    - Keep the cable away from the wall plug
    wrong:
    - t: Take even more samples
      note: It’s been caught correctly.
    - t: A filter that cuts off high tones
      note: 50 Hz is low.
    reply: A changing field makes a voltage in the cable.
  prompt: A hum of 50 Hz is in a recording with 8000 samples in a second. With 44,100 samples, it’s still at 50
    Hz.
  reference_answer: Real trouble gets fixed in the room, false trouble in the recorder.
  difficulty: 2
  case_of: real-or-made-up
- key: real-or-made-up-3
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: at 1000 samples you see 200 Hz, and at 1500 samples still 200 Hz.'
  - It hasn’t moved, so it was really there.
  - 'If it had gone to 700 Hz, it would be a false one: 1500 − 800.'
  parts:
  - kind: choice
    ask: The melody goes up, and the tone goes down. What’s that?
    right:
    - A false tone
    wrong:
    - t: A real tone
      note: A real one would go up with the others.
    - t: An echo
      note: An echo has the same tones.
    reply: 'It’s mirrored: closer to the rate means lower.'
  - kind: choice
    ask: Why does it go down?
    right:
    - The gap to the sampling rate gets smaller
    wrong:
    - t: It gets tired toward the end
      note: Tones don’t.
    - t: The recorder gets slower
      note: Its rate stays.
    reply: 8000 − 6500 = 1500, and 8000 − 6600 = 1400.
  prompt: You only have one recorder with one rate. You want to know whether a tone of 1500 Hz is real. You play
    the same melody again, each tone a bit higher.
  reference_answer: A tone that runs the wrong way is a mirror image.
  difficulty: 2
  case_of: real-or-made-up
- key: safe-or-false
  concept: false-tones
  kind: check
  dimension: application
  format: sort
  groups:
    It gets it right:
    - 440 Hz
    - 7000 Hz
    It makes up another one:
    - 9000 Hz
    - 15,000 Hz
  replies:
  - piece: 7000 Hz
    note: Just below 8000. That’s enough.
  prompt: A recorder takes 16,000 samples in a second, without a filter. Which tones does it get right?
  reference_answer: Half of 16,000 is 8000. 9000 turns into 7000, and 15,000 into 1000.
  difficulty: 2
- key: safe-or-false-2
  concept: false-tones
  kind: check
  dimension: application
  format: sort
  groups:
    Really there:
    - A tone that stays when you change the rate
    - A hum that you also hear without the recorder
    Made up by sampling:
    - A tone that jumps when you change the rate
    - A tone that falls while everybody sings higher
  replies:
  - piece: A tone that falls while everybody sings higher
    note: Mirrored at half the rate.
  prompt: Real or made up?
  reference_answer: What’s real doesn’t care how you look at it.
  difficulty: 2
  case_of: safe-or-false
- key: safe-or-false-3
  concept: false-tones
  kind: check
  dimension: application
  format: sort
  groups:
    Sampled too slowly:
    - A wheel in a film turns backward
    - A fan under a flickering lamp stands still
    Something else:
    - A wheel in the mud spins without moving on
    - A fan stops because someone pulled the plug
  replies:
  - piece: A fan under a flickering lamp stands still
    note: Each flash catches it in the same place.
  prompt: Where do you see the same trick with pictures?
  reference_answer: Film takes 24 pictures in a second. A wheel that nearly makes it to the next spoke seems to
    roll back.
  difficulty: 2
  case_of: safe-or-false
- key: filter-first
  concept: false-tones
  kind: check
  dimension: application
  format: order
  items:
  - Microphone
  - 'Filter: nothing above 4000 Hz'
  - 'Sampler: 8000 in a second'
  - Rounding to steps
  - Memory
  decoys:
  - 'Filter: nothing below 4000 Hz'
  replies:
  - piece: 'Filter: nothing below 4000 Hz'
    note: That would throw away the whole voice.
  - piece: 'Sampler: 8000 in a second'
    before: 'Filter: nothing above 4000 Hz'
    note: Then false tones have already got in.
  prompt: You build a recorder for speech. In which order do the parts come? One piece doesn’t belong.
  reference_answer: Filter first. Once a false tone is in the numbers, it can’t be told from a real one.
  difficulty: 2
- key: filter-first-2
  concept: false-tones
  kind: check
  dimension: application
  format: order
  items:
  - Take the 48,000 samples of each second
  - Cut off all tones above 4000 Hz
  - Keep only each sixth sample
  - Save it with its new rate
  decoys:
  - Play the song more slowly
  replies:
  - piece: Play the song more slowly
    note: Then it’s a different song.
  - piece: Keep only each sixth sample
    before: Cut off all tones above 4000 Hz
    note: Cymbals would already have turned into false tones.
  prompt: A song at 48,000 samples in a second should be turned into one with 8000. In which order? One piece doesn’t
    belong.
  reference_answer: Leaving out samples is sampling as well. So filter before you leave any out.
  difficulty: 2
  case_of: filter-first
- key: filter-first-3
  concept: false-tones
  kind: check
  dimension: application
  format: order
  items:
  - Note how high it is
  - Record again at another rate
  - See whether it has moved
  - Work out the real tone from both
  - Cut it off before the sampler
  decoys:
  - Cut it out of the finished recording
  replies:
  - piece: Cut it out of the finished recording
    note: At that height there may be something real as well, and you’d cut it out, too.
  - piece: See whether it has moved
    before: Record again at another rate
    note: Moved compared with what?
  prompt: You find a strange tone in a recording. In which order do you get to the bottom of it? One piece doesn’t
    belong.
  reference_answer: The second rate is the whole trick.
  difficulty: 2
  case_of: filter-first
- key: true-for-false-tones
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “false tones are always quieter than real ones.”'
  - The samples of 7000 Hz are exactly those of 1000 Hz, equally high.
  - 'The claim breaks: you can’t tell by loudness.'
  parts:
  - kind: choice
    ask: Is it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: The sampler still measures some height each time.
    inOrder:
    - Yes, always
    - Not always
    reply: It shows up as another tone.
  - kind: choice
    ask: When is it really just missing?
    right:
    - If a filter cuts it off before
    wrong:
    - t: If it’s loud enough
      note: Loud false tones are even worse.
    - t: If it’s above 20,000 Hz
      note: Your ear misses it. The recorder doesn’t.
    reply: Then nothing of it gets to the sampler.
  prompt: '**Claim:** a tone that’s too high for a recorder is just missing from the recording.'
  reference_answer: Missing would be harmless. Made up is worse, because you believe it.
  difficulty: 2
- key: true-for-false-tones-2
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “false tones are always quieter than real ones.”'
  - The samples of 7000 Hz are exactly those of 1000 Hz, equally high.
  - 'The claim breaks: you can’t tell by loudness.'
  parts:
  - kind: choice
    ask: Can you?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does a false 1000 Hz differ in from a real 1000 Hz?
    inOrder:
    - Yes, always
    - Not always
    reply: In nothing at all.
  - kind: choice
    ask: So where does the filter go?
    right:
    - Between microphone and sampler
    wrong:
    - t: Between sampler and memory
      note: There, it’s only numbers already.
    - t: Behind the loudspeaker
      note: That’s the very end.
    reply: There, 7000 Hz is still 7000 Hz.
  prompt: '**Claim:** with a good filter after the sampler, you can get rid of false tones.'
  reference_answer: Some mistakes can only be prevented, not repaired.
  difficulty: 2
  case_of: true-for-false-tones
- key: true-for-false-tones-3
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “false tones are always quieter than real ones.”'
  - The samples of 7000 Hz are exactly those of 1000 Hz, equally high.
  - 'The claim breaks: you can’t tell by loudness.'
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Where would a false one be after changing the rate?
    inOrder:
    - Yes, always
    - Not always
    reply: Somewhere else, nearly every time.
  - kind: choice
    ask: Why only “most likely”?
    right:
    - Some pairs of rates hide it
    wrong:
    - t: Because real tones jump as well
      note: They don’t.
    - t: Because rates can’t be changed
      note: They can.
    reply: At 8000 and 16,000, a tone of 17,000 is at 1000 both times.
  prompt: '**Claim:** if a tone stays where it is at two different rates, it’s most likely real.'
  reference_answer: Choose rates that aren’t multiples of each other, like 8000 and 9000.
  difficulty: 2
  case_of: true-for-false-tones
- key: false-tone-code
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  code:
  - rate, tone = 8000, 6000
  - print(min(tone, rate - tone))
  solved:
  - 'A smaller one: tone 90, rate 100. 90 % 100 = 90.'
  - 100 − 90 = 10. The smaller one of 90 and 10 is 10.
  - For a tone below half the rate, the tone itself is the smaller one.
  parts:
  - kind: number
    ask: What does it print?
    right: 2000
    slips:
    - t: 6000
      note: min takes the smaller one.
    - t: 8000
      note: That’s the rate.
    reply: The smaller one of 6000 and 2000.
  - kind: number
    ask: And for a tone of 3000?
    right: 3000
    slips:
    - t: 5000
      note: min takes the smaller one.
    reply: '3000 and 5000: the real one is smaller.'
  prompt: Which tone does the recorder hear? Read the code before you run it.
  reference_answer: Below half the rate, it’s true. Above, it’s mirrored.
  difficulty: 2
- key: false-tone-code-2
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  code:
  - from math import cos, pi
  - 'def sample(waves):'
  - '    return [round(cos(2*pi*waves*n/8), 6) for n in range(8)]'
  - print(sample(2) == sample(10))
  solved:
  - 'A smaller one: tone 90, rate 100. 90 % 100 = 90.'
  - 100 − 90 = 10. The smaller one of 90 and 10 is 10.
  - For a tone below half the rate, the tone itself is the smaller one.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: 'Compare the numbers: each one is the same.'
    - t: '[0, 1, 0, -1]'
      note: Two lists are compared. What comes out is yes or no.
    reply: Tones with 2 and 10 waves give the same samples.
  - kind: choice
    ask: What does that mean for the recorder?
    right:
    - It can’t tell 2 from 10
    wrong:
    - t: It hears both, one after the other
      note: It only has one list of numbers.
    - t: It takes the higher one
      note: The curve it draws is the slower one.
    reply: Same numbers, same sound.
  prompt: Two tones get sampled 8 times in a millisecond. Read the code before you run it.
  reference_answer: 10 − 8 = 2. Each tone has endless doubles, and only one is below half the rate.
  difficulty: 2
  case_of: false-tone-code
- key: false-tone-code-3
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  code:
  - 'samples = list(range(8000))   # one second'
  - kept = samples[::2]
  - print(len(kept))
  solved:
  - 'A smaller one: tone 90, rate 100. 90 % 100 = 90.'
  - 100 − 90 = 10. The smaller one of 90 and 10 is 10.
  - For a tone below half the rate, the tone itself is the smaller one.
  parts:
  - kind: number
    ask: What does it print?
    right: 4000
    slips:
    - t: 16000
      note: Fewer samples, not more.
    - t: 8000
      note: Each second one is left out.
    reply: 8000 / 2.
  - kind: number
    ask: There’s a tone of 3000 Hz in it. At how many Hz is it now?
    right: 1000
    slips:
    - t: 3000
      note: Half of 4000 is 2000. So 3000 is too high now.
    - t: 500
      note: Take the distance to 4000.
    reply: 4000 − 3000.
  prompt: To save room, somebody keeps only each second sample. Before, there were 8000 in a second. Read the code
    before you run it.
  reference_answer: The tone was fine before. Leaving out samples broke it, because nobody filtered first.
  difficulty: 2
  case_of: false-tone-code
- key: false-recall-1
  concept: false-tones
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A recorder takes 8000 samples in a second. Somebody blows a whistle of 7500 Hz, and there’s no filter.
  reference_answer: 8000 − 7500.
  difficulty: 1
  text: Half the rate is {{4000 Hz}}, so the whistle is {{too high}}. In the recording, there’s a tone of {{500
    Hz}}.
  decoys:
  - 8000 Hz
  - low enough
  - 7500 Hz
- key: false-recall-2
  concept: false-tones
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 12,000 samples in a second, and a tone of 10,000 Hz. Which tone, in Hz, is in the recording?
  reference_answer: 12,000 − 10,000.
  difficulty: 1
  answer: 2000
  tolerance: 0
  unit: Hz
- key: false-recall-3
  concept: false-tones
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You want to keep false tones out of your recordings.
  reference_answer: Prevent it. You can’t repair it.
  difficulty: 1
  text: The filter goes {{before}} the sampler and takes out everything above {{half the rate}}. Afterward, false
    tones look {{just like}} real ones.
  decoys:
  - after
  - twice the rate
  - quieter than
- key: false-apply-1
  concept: false-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tone shows up at 1000 Hz with 9000 samples in a second, and at 2000 Hz with 10,000. How many Hz does
    it really have?
  reference_answer: 9000 − 1000 = 8000, and 10,000 − 2000 = 8000.
  difficulty: 3
  answer: 8000
  tolerance: 0
  unit: Hz
- key: false-apply-2
  concept: false-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A camera takes 24 pictures in a second. A wheel with one mark turns 23 times in a second. How many times
    in a second does it seem to turn backward?
  reference_answer: 24 − 23. In each picture, the mark is a bit behind.
  difficulty: 3
  answer: 1
  tolerance: 0
- key: false-distinguish-1
  concept: false-tones
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A recording has a hiss, a hum or a tone in it that doesn’t belong. What points to a false tone?
  reference_answer: False tones depend on the recorder, real ones on the room.
  difficulty: 3
  groups:
    Points to a false tone:
    - It moves when the rate changes
    - It falls while the singer goes up
    Points to something real:
    - It gets louder near the fridge
    - It’s there with every recorder at the same height
  replies:
  - piece: It’s there with every recorder at the same height
    note: Different recorders would make different false tones.
- key: false-transfer-1
  concept: false-tones
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A thermometer in a fridge saves one value every 20 minutes. The cooling turns on and off every 21 minutes.
    What does the curve show?
  reference_answer: 'Nearly one cycle for each look: you creep through it in 420 minutes.'
  difficulty: 3
  options:
  - text: A slow wave that takes hours
    correct: true
  - text: An even line, nothing happens
    note: Each value is a bit further along in the cycle.
  - text: The true ups and downs every 21 minutes
    note: One value in 20 minutes is far too few.
- key: false-transfer-2
  concept: false-tones
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A striped shirt shows strange, wide bands on video. What helps?
  reference_answer: The stripes are finer than the camera’s dots. A filter has to come first.
  difficulty: 3
  options:
  - text: Blur the picture a little before the sensor
    correct: true
  - text: Blur the finished video a little
    note: The bands are already in there.
  - text: Make the video brighter
    note: Bands stay bands.
- key: false-connect-1
  concept: false-tones
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 'A tone of 7000 Hz, 8000 samples in a second: you should hear 1000. For a tone of 1000 it should stay
    1000. The code prints 1000 and 7000. Fix the wrong line.'
  reference_answer: Below half the rate, the tone itself is the right one.
  difficulty: 3
  code: true
  lines:
  - rate = 8000
  - 'def heard(tone):'
  - '    return rate - tone'
  - print(heard(7000), heard(1000))
  wrong: 2
  fix: '    return min(tone, rate - tone)'
  decoys:
  - '    return max(tone, rate - tone)'
  - '    return rate / 2 - tone'
  replies:
  - piece: '    return max(tone, rate - tone)'
    note: Then you’d get 7000 both times.
  - piece: '    return rate / 2 - tone'
    note: 7000 would become −3000.
---

## A tone that nobody played {#mirror}
<!-- locator: Idea 1 -->
<!-- concept: false-tones -->
<!-- short -->

Sampling works perfectly, as long as no tone is too high. But what if one is?

<!-- figure: 1 -->

### Make the real tone higher

<!-- figure: 2 -->

### Same dots

<!-- figure: 3 -->

<!-- task: which-false-tone -->

<!-- task: safe-or-false -->

## Real or made up? {#test}
<!-- locator: Idea 2 -->
<!-- concept: false-tones -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: real-or-made-up -->

<!-- task: filter-first -->

<!-- task: true-for-false-tones -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: false-tones -->
<!-- short -->

<!-- task: false-tone-code -->

### Tell a friend
Sample a tone too slowly, and it doesn’t go missing. It comes back as a wrong one, and nobody can tell it from a real one. Change the rate: false tones move, real ones stay. And the filter always comes before the sampler.

Next puzzle: now your voice is a clean row of bits. The air adds a hiss to it. How many bits still get through?

## The mirror at half the rate {#full-mirror-rule}
<!-- locator: Full text -->

With 8000 samples in a second, 4000 Hz works like a mirror. 4100 becomes 3900, 5000 becomes 3000, 7000 becomes 1000, and 8000 becomes 0: each sample hits the wave in the same place.

And it goes on like that. 9000 becomes 1000, because one whole wave more between two samples doesn’t show. 15,000 becomes 1000 as well. Each tone you hear could have come from endlessly many.

**rate − tone** works from half the rate up to the full rate. Above that, take away the rate until you’re below it, then go on as usual.

## You have seen it before {#full-everywhere}
<!-- locator: Full text -->

- In films, wagon wheels roll backward. 24 pictures in a second are too few for the spokes.
- Under LED lamps that flicker, a drill can seem to stand still. In workshops, that’s dangerous.
- Fine stripes on a shirt make wide bands on video. The dots on the sensor are the samples.
- Look at a shop’s sales each Monday, and a weekly rhythm becomes invisible.

Whenever you look at regular times at something that repeats, ask: could I be seeing a false slow version?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Sampling Theorem](https://www.dspguide.com/ch3/2.htm) and [Digital-to-Analog Conversion](https://www.dspguide.com/ch3/3.htm) in The Scientist and Engineer’s Guide to Digital Signal Processing by Steven W. Smith, free to read.
