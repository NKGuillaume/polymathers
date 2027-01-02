---
slug: a-tone-nobody-played
title: A tone nobody played
objectives:
- Tell a false tone, a real hum and plain noise apart by one test
- Put the fix where the trouble gets in
- Say which result would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: the-tone-in-the-flute
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 24,000 samples    tone at 3000 Hz
  - 32,000 samples    tone at 11,000 Hz
  - without flute     tone is still there
  - door sensor       sends at 21,000 Hz
  solved:
  - 'A smaller case: a tone at 1000 Hz with 8000 samples, and at 3000 Hz with 10,000.'
  - 'It moved with the rate, so the recorder made it up: 8000 − 1000 = 10,000 − 3000 = 7000 Hz.'
  - Then look for something in the room that really makes 7000 Hz.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The recorder turned an inaudible tone into it
    wrong:
    - t: Somebody in the room whistled
      note: A whistle would stay at 3000 Hz at any rate.
    - t: The flute is broken
      note: It’s there without the flute as well.
    - t: The microphone hisses
      note: A hiss isn’t a single tone.
    reply: Something at 21,000 Hz is too high for ears, but not for a microphone.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is the trouble. Lines 3 and 4 tell you who it may be. Which line shows that the tone isn’t real?
    isLog: true
    reply: 'New rate, new tone: 32,000 − 11,000 = 24,000 − 3000.'
  - kind: fix
    ask: 'Your fix: what belongs into the recorder?'
    text: 'before the sampler: {{a filter at 12,000 Hz}}'
    tiles:
    - t: a filter at 21,000 Hz
      note: The 21,000 Hz would just make it through. Half the rate is 12,000.
    - t: a louder microphone
      note: Then the false tone gets louder, too.
    reply: Everything above half of 24,000 has to go before sampling.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the filter, the tone stays at 3000 Hz
    wrong:
    - t: With the filter, the tone is gone
      note: That’s what you expect.
    - t: With 30,000 samples, it’s at 9000 Hz
      note: 'That speaks for you: 30,000 − 21,000.'
    reply: Then it’s really in the room.
  prompt: 'A flute player writes: “There’s a tone of 3000 Hz in my recording. I never played it! Somebody must have
    whistled.”'
  reference_answer: The sensor for the automatic door sends at 21,000 Hz. Nobody hears it, but the recorder mirrors
    it down to 3000.
  difficulty: 4
- key: the-tone-in-the-flute-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 24,000 samples           hum at 60 Hz
  - 32,000 samples           hum at 60 Hz
  - empty room               hum at 60 Hz
  - cable away from charger  no hum
  solved:
  - 'A smaller case: a tone at 1000 Hz with 8000 samples, and at 3000 Hz with 10,000.'
  - 'It moved with the rate, so the recorder made it up: 8000 − 1000 = 10,000 − 3000 = 7000 Hz.'
  - Then look for something in the room that really makes 7000 Hz.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The cable picks up the current in the wall
    wrong:
    - t: The recorder makes up the tone
      note: A false one would move with the rate.
    - t: The podcaster hums without noticing it
      note: It’s there in the empty room as well.
    - t: Too few bits
      note: That would hiss, not hum.
    reply: 60 Hz is the pace of the wall current.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Lines 1 and 2 show that it isn’t a false tone. Line 3 takes the voice out of it. Which line shows where
      it comes from?
    isLog: true
    reply: Away from the charger, it’s gone.
  - kind: fix
    ask: 'Your fix: what should they do?'
    text: 'before recording: {{move the cable away}}'
    tiles:
    - t: take more samples
      note: The hum is caught correctly. It stays.
    - t: filter out all high tones
      note: 60 Hz is as low as it gets.
    reply: Then the changing field doesn’t reach the cable.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the charger unplugged, it still hums
    wrong:
    - t: With the charger unplugged, it’s silent
      note: That’s what you expect.
    - t: Right next to the charger, it hums louder
      note: That speaks for you.
    reply: Then the hum comes from somewhere else.
  prompt: 'A podcaster writes: “There’s a deep hum under my voice. Your recorder makes up tones!”'
  reference_answer: 'The tone is real: a changing field makes a voltage in the cable. So the fix is in the room,
    not in the recorder.'
  difficulty: 4
  case_of: the-tone-in-the-flute
- key: the-tone-in-the-flute-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - big file     48,000 samples, fine
  - small file   8000 samples
  - small file   new tone at 1000 Hz
  - filter       none
  solved:
  - 'A smaller case: a tone at 1000 Hz with 8000 samples, and at 3000 Hz with 10,000.'
  - 'It moved with the rate, so the recorder made it up: 8000 − 1000 = 10,000 − 3000 = 7000 Hz.'
  - Then look for something in the room that really makes 7000 Hz.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Samples were left out without a filter
    wrong:
    - t: The bird sang differently
      note: It’s the same recording.
    - t: The microphone was too cheap
      note: The big file is fine.
    - t: The file was shrunk too slowly
      note: How long it takes doesn’t matter.
    reply: Leaving out samples is sampling again.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Line 1 says that the recording was good. Lines 2 and 3 show what has changed. Which line shows what was
      forgotten?
    isLog: true
    reply: Above 4000 Hz, everything gets mirrored.
  - kind: fix
    ask: 'Your fix: what comes before leaving out samples?'
    text: 'first: {{cut off all above 4000 Hz}}'
    tiles:
    - t: cut off all below 4000 Hz
      note: Then the false tones are the only thing left.
    - t: make the file louder
      note: Loud or quiet, it gets mirrored.
    reply: Half of the new rate.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The tone is in the big file as well
    wrong:
    - t: The big file has a 7000 Hz tone in its place
      note: 'That speaks for you: 8000 − 7000 = 1000.'
    - t: With the filter first, the tone is gone
      note: That’s what you expect.
    reply: Then it was recorded, not made by shrinking.
  prompt: 'A birdwatcher writes: “The recording was fine. Then I shrank the file, and now there’s a strange tone
    in the bird’s song.”'
  reference_answer: The bird sings up to 7000 Hz. With only 8000 samples, 7000 turns into 1000.
  difficulty: 4
  case_of: the-tone-in-the-flute
- key: signal-or-noise
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - front row         voice 63, hiss 1
  - back row          voice 3, hiss 1
  - back, turned up   voice 30, hiss 10
  solved:
  - 'A smaller case: a recording is hard to understand. Turned up, the hiss gets louder as well.'
  - So it isn’t the volume, it’s the ratio.
  - 'Either more voice: go closer. Or less hiss: find out what makes it.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Too little voice gets to the microphone
    wrong:
    - t: The recorder is broken
      note: In the front row, it works.
    - t: The recorder takes too few samples
      note: High tones would be missing. But it hisses.
    - t: The hiss gets louder in the back
      note: It’s 1 unit in both places.
    reply: Farther away, the voice is spread thinner. The hiss stays.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 shows how good it can be. Line 3 is about volume. Which line shows that only the voice is smaller
      in the back?
    isLog: true
    reply: Voice 3 instead of 63, and the same hiss.
  - kind: number
    ask: In front, it’s 63 to 1, so 6 bits for each wave. How many is it in the back?
    right: 2
    slips:
    - t: 3
      note: 1 + 3 = 4. Count the doublings.
    - t: 6
      note: That’s in the front.
    reply: 4 = 2 × 2.
  prompt: 'A teacher writes: “From the back row, my recorder only hears hiss. I turned it up all the way. Is it
    broken?”'
  reference_answer: Turning it up makes both louder. Put a microphone on the teacher.
  difficulty: 4
- key: signal-or-noise-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - morning, channel 1   signal 63, noise 1
  - evening, channel 1   signal 63, noise 21
  - evening, channel 11  signal 63, noise 1
  solved:
  - 'A smaller case: a recording is hard to understand. Turned up, the hiss gets louder as well.'
  - So it isn’t the volume, it’s the ratio.
  - 'Either more voice: go closer. Or less hiss: find out what makes it.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Somebody disturbs the channel in the evening
    wrong:
    - t: The router is too weak
      note: The signal is as strong as in the morning.
    - t: The laptop moves farther away
      note: Then the signal would be smaller.
    - t: The router gets tired
      note: Routers don’t.
    reply: Same signal, more noise.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Line 1 is how it should be. Line 3 tells you the fix. Which line shows what has changed?
    isLog: true
    reply: The noise went up from 1 to 21, the signal stayed.
  - kind: number
    ask: In the morning, 63 to 1 gives 6 bits. In the evening, it’s 63 to 21. How many bits?
    right: 2
    slips:
    - t: 3
      note: 63 ÷ 21 = 3, and 1 + 3 = 4.
    - t: 6
      note: The noise has grown.
    reply: 4 = 2 × 2.
  prompt: 'A gamer writes: “Every evening at 7, my Wi-Fi gets slow. My router is too weak!”'
  reference_answer: A third of the speed is left, with the same router. Another channel, and it’s back.
  difficulty: 4
  case_of: signal-or-noise
- key: signal-or-noise-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - roof                   station 2, noise 2
  - roof, with amplifier   station 200, noise 200
  - hill                   station 14, noise 2
  solved:
  - 'A smaller case: a recording is hard to understand. Turned up, the hiss gets louder as well.'
  - So it isn’t the volume, it’s the ratio.
  - 'Either more voice: go closer. Or less hiss: find out what makes it.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The amplifier makes the noise bigger, too
    wrong:
    - t: The amplifier is broken
      note: 'It does just what it should: 100 times.'
    - t: The station is silent at night
      note: 2 units arrive.
    - t: The antenna is too long
      note: On the hill, the same one works.
    reply: '100 times both: the ratio stays.'
  - kind: line
    ask: 'Your evidence: tap the line that shows that the amplifier doesn’t help.'
    right: 2
    miss: Line 1 is how it was before. Line 3 shows what does help. Which line has the amplifier?
    isLog: true
    reply: 200 to 200 is no better than 2 to 2.
  - kind: number
    ask: On the hill, it’s 14 to 2. How many bits for each wave?
    right: 3
    slips:
    - t: 7
      note: 1 + 7 = 8. Count the doublings.
    - t: 14
      note: Divide by the noise first.
    reply: 8 = 2 × 2 × 2.
  prompt: 'A radio fan writes: “I bought an amplifier for my antenna. Now everything’s 100 times as strong, and
    I still can’t understand the station!”'
  reference_answer: An amplifier at the end comes too late. Get more signal before the noise is on it.
  difficulty: 4
  case_of: signal-or-noise
- key: which-test-tells
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - tone is at 2500 Hz
  - tone is there for the whole time
  - at 10,000 samples it’s at 4500 Hz
  - tone is as loud as the voice
  solved:
  - 'A smaller case: “There’s a tone in my recording” fits a real tone and a false one.'
  - “It moved when I changed the rate” fits only the false one.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 3
    miss: Line 1 would be true of any tone. Line 2 is true of many real ones. Which line has only the rate changed?
    isLog: true
    reply: Real tones don’t move.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - Another recorder with another rate has it at 2500 Hz, too
    wrong:
    - t: With a filter before the sampler, it’s gone
      note: That speaks for you.
    - t: With 9000 samples, it’s at yet another place
      note: That speaks for you.
    reply: Two different recorders wouldn’t lie in the same way.
  prompt: 'You claim: **“This tone is a false one.”**'
  reference_answer: Change one thing, the rate, and see whether the tone moves. Nothing else settles it.
  difficulty: 3
- key: which-test-tells-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - workshop   signal 30, noise 30, bad
  - yard       signal 30, noise 2, good
  - phone      two years old
  - battery    80%
  solved:
  - 'A smaller case: “There’s a tone in my recording” fits a real tone and a false one.'
  - “It moved when I changed the rate” fits only the false one.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 2
    miss: Line 1 is only the trouble. Line 3 is the same everywhere. Which line has the same signal, and the call
      is good?
    isLog: true
    reply: Same signal, less noise, good call.
  - kind: choice
    ask: When you walked to the yard, other things changed as well. What’s the cleaner test?
    right:
    - Stay there and turn off the machine
    wrong:
    - t: Call somebody else from the yard
      note: Then even more has changed.
    - t: Turn up the volume in the workshop
      note: That makes both louder.
    reply: 'One change: only the machine.'
  prompt: 'You claim: **“It’s the noise, not the signal, that makes the call bad.”**'
  reference_answer: Two places differ in many ways. One switch differs in one.
  difficulty: 3
  case_of: which-test-tells
- key: which-test-tells-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - highest tone     3000 Hz, rate 8000
  - room             quiet, hiss 0.01 steps
  - song             200 steps high
  - singer’s sigh    0.4 steps high
  solved:
  - 'A smaller case: “There’s a tone in my recording” fits a real tone and a false one.'
  - “It moved when I changed the rate” fits only the false one.
  - Look for the line where only one suspect is left.
  parts:
  - kind: line
    ask: Which line backs you up best?
    right: 4
    miss: Line 1 is about high tones. Line 2 rules out the room. Line 3 is fine. Which line shows that the steps
      are too coarse?
    isLog: true
    reply: The sigh is smaller than one step.
  - kind: choice
    ask: Which result would speak against you?
    right:
    - With 16 bits, the sigh is still missing
    wrong:
    - t: With 16 bits, the sigh is there
      note: That’s what you expect.
    - t: With 4 bits, the song is missing as well
      note: That speaks for you.
    reply: Then the microphone didn’t even catch it.
  prompt: 'You claim: **“More bits would make this recording better.”**'
  reference_answer: 'Too rare, too coarse, too noisy: three troubles, and each leaves its own trace.'
  difficulty: 3
  case_of: which-test-tells
- key: tone-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You find a tone in your recording and record once more at another rate. Now it’s somewhere else.
  reference_answer: It moved with the rate, so the recorder made it.
  difficulty: 1
  text: So the tone is {{false}}. The fix is {{a filter}}, and it goes {{before the sampler}}.
  decoys:
  - real
  - an amplifier
  - after the sampler
- key: tone-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: A recording sounds wrong. In which order do you track it down?
  reference_answer: One change first, and only then a decision about where to fix it.
  difficulty: 1
  items:
  - Write down what you hear, and at how many Hz
  - Record again and change only the rate
  - 'Decide: did it move or stay?'
  - Fix the recorder if it moved, the room if it stayed
- key: tone-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You claim that a tone of 9500 Hz from a charger ends up in your recording with 12,000 samples in a second.
    At how many Hz do you have to find it, if you’re right?
  reference_answer: 12,000 − 9500.
  difficulty: 2
  answer: 2500
  tolerance: 0
  unit: Hz
- key: tone-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which clue points where?
  reference_answer: What depends on the recorder comes from the recorder.
  difficulty: 3
  groups:
    To the recorder:
    - The tone moves with the rate
    - Quiet spots move in steps
    To the room:
    - The hum is gone when the fridge is off
    - It’s the same with two different recorders
  replies:
  - piece: Quiet spots move in steps
    note: Too few bits for each height.
- key: tone-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In a photo of the night sky, there’s a bright dot that’s not on any map. Which test tells you best whether
    it’s really up there?
  reference_answer: If the dot moves along with the stars, it’s up there. If it stays in the same spot of the picture,
    it’s in the camera.
  difficulty: 3
  options:
  - text: Move the camera a bit and take it again
    correct: true
  - text: Look at the same photo in a larger size
    note: The dot is only bigger then.
  - text: Take it again without moving anything
    note: A fault in the camera would be there again.
- key: tone-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: 'You claim: “My video stutters because of noise, not because of too little signal.” Which results speak
    for you, which against?'
  reference_answer: 'Noise and signal: see which of the two has changed.'
  difficulty: 3
  groups:
    For you:
    - It’s fine again once the oven is off
    - The signal is as strong as on good days
    Against you:
    - One step toward the router, and it’s fine
    - The signal has fallen to a tenth
  replies:
  - piece: One step toward the router, and it’s fine
    note: More signal helped, so there was too little of it. The noise didn’t change.
---

## Something is in there {#incident}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

You answer mail at a company that makes recorders. People hear tones that nobody played, hums and hisses. Some of it is really in the room. Some of it was made up by the recorder.

Say what’s wrong, point to what shows it, fix it, then say what would prove you wrong. In the lists, “samples” means samples in each second.

<!-- task: the-tone-in-the-flute -->

<!-- task: signal-or-noise -->

<!-- task: which-test-tells -->

### Case closed
Change the rate: if the tone moves, the recorder made it up. If it stays, look around the room. And if it’s only hiss, ask which one has changed, the signal or the noise.

## Four troubles, four traces {#full-incident}
<!-- locator: Full text -->

**A false tone** moves when you change the rate. The fix is a filter before the sampler.

**A real disturbance** stays at any rate and goes away when its source is turned off. Hums at 50 or 60 Hz come from the wall current.

**Too few bits** show in quiet spots: they move in steps, or they’re gone.

**Noise** is a hiss without a tone. Turning it up doesn’t help. More signal at the microphone does, and so does less noise.

Whatever gets in before the sampler has to be stopped before it. Afterward, it’s only numbers, and false ones look just like real ones.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Sampling Theorem](https://www.dspguide.com/ch3/2.htm) in The Scientist and Engineer’s Guide to Digital Signal Processing by Steven W. Smith, free to read, with pictures of false tones.
