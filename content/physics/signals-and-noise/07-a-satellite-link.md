---
slug: a-satellite-link
title: 'Checkpoint: a satellite link'
objectives:
- Choose the right idea for a new problem
- Follow a message from a sensor in orbit to a dish on the ground
- 'Say what limits a link: the signal or the noise'
concepts:
- radio-waves
- modulation
- sampling-a-signal
- false-tones
- noise-and-the-speed-limit
- claim-and-evidence
exercises:
- key: down-from-orbit
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: from 500 km up, 16 units arrive. From 1000 km up, it’s twice as far.'
  - 16 ÷ 4 = 4 units.
  - At the horizon it’s farther than overhead, so less arrives.
  parts:
  - kind: number
    ask: How many units does the dish get then?
    right: 4
    slips:
    - t: 12
      note: Three times as far, in two directions.
    - t: 108
      note: Less arrives from farther away.
    reply: 36 ÷ 9.
  - kind: choice
    ask: Why is it even less in heavy rain?
    right:
    - Drops soak up part of it
    wrong:
    - t: Rain makes the satellite fly higher
      note: 600 km up there’s no rain.
    - t: Waves run slower when it’s wet
      note: Hardly, and that wouldn’t make them weaker.
    reply: Waves of a few cm or less get caught by drops.
  prompt: A small weather satellite passes straight overhead, 600 km up. Your dish gets 36 units. Near the horizon,
    the satellite is 1800 km away.
  reference_answer: 36 overhead, 4 at the horizon. The engineers plan for the horizon.
  difficulty: 2
- key: down-from-orbit-2
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: from 500 km up, 16 units arrive. From 1000 km up, it’s twice as far.'
  - 16 ÷ 4 = 4 units.
  - At the horizon it’s farther than overhead, so less arrives.
  parts:
  - kind: number
    ask: How long is the antenna, in cm?
    right: 5
    slips:
    - t: 20
      note: That’s the whole wave.
    - t: 80
      note: A quarter, not 4 times.
    reply: 300 ÷ 1500 = 0.2 m, and a quarter of 20 cm.
  - kind: choice
    ask: Under deck, in the steel hull, the call is dead at once. Why?
    right:
    - The free charge in the steel stops the wave
    wrong:
    - t: Under deck, it’s too far to the satellite
      note: 2 m more, out of hundreds of kilometers.
    - t: Steel is magnetic and pulls the wave in
      note: A hull of aluminum does the same.
    reply: Dead at once means blocked, not thin.
  prompt: A sailor’s satellite phone has an antenna that’s a quarter of a wave long. It works at 1.5 GHz. Radio
    runs at 300,000,000 m/s.
  reference_answer: 'On deck with a clear view: that’s the rule for each satellite phone.'
  difficulty: 2
  case_of: down-from-orbit
- key: down-from-orbit-3
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: from 500 km up, 16 units arrive. From 1000 km up, it’s twice as far.'
  - 16 ÷ 4 = 4 units.
  - At the horizon it’s farther than overhead, so less arrives.
  parts:
  - kind: choice
    ask: Which of them sends out radio?
    right:
    - The one with 0.01 A
    wrong:
    - t: The one with 5 A
      note: A steady current only has a steady field.
    - t: Both, with the same strength
      note: What counts is the change.
    reply: Shaken charge sends. Drifting charge doesn’t.
  - kind: number
    ask: How long are its waves, in cm? Radio runs at 300,000,000 m/s.
    right: 15
    slips:
    - t: 0.15
      note: That’s in meters.
    - t: 6.7
      note: Upside down.
    reply: 300,000,000 ÷ 2,000,000,000 = 0.15 m.
  prompt: In a satellite, one wire has a steady current of 5 A. In another one, only 0.01 A goes to and fro, 2 billion
    times in a second.
  reference_answer: 15 cm, so its antenna is just a few centimeters long.
  difficulty: 2
  case_of: down-from-orbit
- key: bits-from-above
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 8 states are 3 bits. 1000 changes in a second: 3000 bits.'
  - If rain forces it down to 2 states, 1000 bits are left.
  - Nothing has to be slower. Each change just says less.
  parts:
  - kind: number
    ask: How many megabits come down each second while it’s overhead?
    right: 30
    slips:
    - t: 320
      note: 64 states are 6 bits.
    - t: 5
      note: Each change is worth more than one bit.
    reply: 5 × 6.
  - kind: number
    ask: And while it’s rising?
    right: 10
    slips:
    - t: 20
      note: 4 states are 2 bits.
    - t: 5
      note: 2 bits for each change.
    reply: 5 × 2.
  prompt: It rises, and its wave can take on only 4 different states. Overhead it’s 64. Either way, there’s a new
    state 5 million times each second.
  reference_answer: 'It changes over on its own while it flies past: 2, 4, 6 bits, and back again.'
  difficulty: 2
- key: bits-from-above-2
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 8 states are 3 bits. 1000 changes in a second: 3000 bits.'
  - If rain forces it down to 2 states, 1000 bits are left.
  - Nothing has to be slower. Each change just says less.
  parts:
  - kind: choice
    ask: What’s that bad for?
    right:
    - For exactly what carries the message
    wrong:
    - t: For the frequency of the wave
      note: Dust makes it weaker, not faster.
    - t: For nothing, the wave is still there
      note: Weak looks like off.
    reply: On and off is in the height, and dust changes the height.
  - kind: choice
    ask: What would be safer?
    right:
    - Switch between two frequencies
    wrong:
    - t: Turn it on and off twice as fast
      note: The flicker still hits the height.
    - t: Use 16 different heights
      note: Then it gets mixed up even more.
    reply: A weaker wave still has its frequency.
  prompt: A rover sends only by turning its wave on and off. Dust on the antenna makes its signal flicker.
  reference_answer: Put the message where the trouble isn’t.
  difficulty: 2
  case_of: bits-from-above
- key: bits-from-above-3
  concept: modulation
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 8 states are 3 bits. 1000 changes in a second: 3000 bits.'
  - If rain forces it down to 2 states, 1000 bits are left.
  - Nothing has to be slower. Each change just says less.
  parts:
  - kind: number
    ask: How many MHz are free between them?
    right: 10
    slips:
    - t: 30
      note: Each of them takes 10 of it.
    - t: 20
      note: 10 from one, 10 from the other.
    reply: 2010 to 2020.
  - kind: choice
    ask: The first wants to double its speed, with just as many states. What happens?
    right:
    - It fills up the free gap
    wrong:
    - t: Nothing, its frequency stays at 2000 MHz
      note: Faster changes need more room.
    - t: It pushes the other one up to 2040 MHz
      note: Nobody moves. They’d just lie on top of each other.
    reply: 'Twice as fast: 20 MHz on each side. It would reach up to 2020, right where the other one begins.'
  prompt: Your dish sees a weather satellite at 2000 MHz. Beside it flies a TV satellite at 2030 MHz. Left and right
    of these numbers, each one fills another 10 MHz.
  reference_answer: Just enough. That’s why frequencies get handed out with a gap.
  difficulty: 2
  case_of: bits-from-above
- key: a-sensor-in-orbit
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: something wobbles up to 20 times in a second. You need more than 40 samples.'
  - 'With 50 samples and 2 bytes each: 100 bytes in a second.'
  - 'An orbit of 90 minutes is 5400 s: 540,000 bytes.'
  parts:
  - kind: choice
    ask: Is that often enough?
    right:
    - Yes, it has to be more than 180
    wrong:
    - t: No, it should be 2000, to be safe
      note: That fills the memory for nothing.
    - t: Yes, anything above 90 is enough
      note: More than two for each wave.
    reply: 2 × 90 = 180.
  - kind: number
    ask: How many kB does it save in 100 s?
    right: 40
    slips:
    - t: 20
      note: 2 bytes for each sample.
    - t: 320
      note: They’re bytes already.
    reply: 200 × 2 × 100 = 40,000 bytes.
  prompt: A sensor feels how the satellite trembles, up to 90 Hz. Each sample has 2 bytes. The engineers take 200
    samples in a second.
  reference_answer: 'Often enough, and not more than that: memory up there is scarce.'
  difficulty: 2
- key: a-sensor-in-orbit-2
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: something wobbles up to 20 times in a second. You need more than 40 samples.'
  - 'With 50 samples and 2 bytes each: 100 bytes in a second.'
  - 'An orbit of 90 minutes is 5400 s: 540,000 bytes.'
  parts:
  - kind: number
    ask: How many steps of brightness are there?
    right: 16
    slips:
    - t: 4
      note: Each bit doubles the steps.
    - t: 8
      note: 2 × 2 × 2 × 2.
    reply: 2 × 2 × 2 × 2.
  - kind: choice
    ask: What do they need?
    right:
    - More bits for each dot
    wrong:
    - t: More dots for each picture
      note: The cloud is big enough. It’s just barely brighter.
    - t: More pictures each day
      note: Each of them would have the same coarse steps.
    reply: Thin cloud and snow fall on the same step.
  prompt: A camera in orbit saves the brightness of each dot with 4 bits. Scientists can’t see thin clouds over
    snow.
  reference_answer: With 12 bits, there are 4096 steps, and the cloud shows.
  difficulty: 2
  case_of: a-sensor-in-orbit
- key: a-sensor-in-orbit-3
  concept: sampling-a-signal
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: something wobbles up to 20 times in a second. You need more than 40 samples.'
  - 'With 50 samples and 2 bytes each: 100 bytes in a second.'
  - 'An orbit of 90 minutes is 5400 s: 540,000 bytes.'
  parts:
  - kind: choice
    ask: What’s wrong with the plan?
    right:
    - Too few samples
    wrong:
    - t: Too few bits
      note: 65,536 steps are plenty for a voice.
    - t: Too many bits, they cancel out
      note: They don’t.
    reply: It must be more than 8000.
  - kind: number
    ask: They go for 10,000 samples. How many kilobits in a second is that?
    right: 160
    slips:
    - t: 112
      note: That’s the old plan.
    - t: 20
      note: That’s in kilobytes.
    reply: 10,000 × 16 = 160,000.
  prompt: 'A satellite sends astronauts’ voices. The plan: tones up to 4000 Hz, 7000 samples in a second, 16 bits.'
  reference_answer: Check the highest tone first, then the bits.
  difficulty: 2
  case_of: a-sensor-in-orbit
- key: a-slow-wobble
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 samples in a second, and something shakes 9 times in a second.'
  - '10 − 9 = 1: in the data, it’s a calm swing, once in a second.'
  - Measure at 11 samples, and it’s 2. It moved, so it’s false.
  parts:
  - kind: choice
    ask: What’s your suspicion?
    right:
    - It’s the wheel, seen too slowly
    wrong:
    - t: The satellite really swings
      note: Possible. But 50 − 48 = 2 is a strange coincidence.
    - t: The sensor hisses
      note: A hiss has no even beat.
    reply: 50 − 48 = 2.
  - kind: number
    ask: You switch to 60 samples. Where must the swing be, if you’re right?
    right: 12
    slips:
    - t: 2
      note: That’s for a real swing.
    - t: 10
      note: The wheel turns 48 times, not 50.
    reply: 60 − 48.
  prompt: The data shows that the satellite slowly swings, 2 times in a second. The sensor takes 50 samples in a
    second. A small wheel in there turns 48 times in a second.
  reference_answer: If it stays at 2, the satellite is really swinging. If it jumps to 12, it was the wheel.
  difficulty: 2
- key: a-slow-wobble-2
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 samples in a second, and something shakes 9 times in a second.'
  - '10 − 9 = 1: in the data, it’s a calm swing, once in a second.'
  - Measure at 11 samples, and it’s 2. It moved, so it’s false.
  parts:
  - kind: number
    ask: At how many Hz will the shaking be in the data?
    right: 200
    slips:
    - t: 800
      note: Half of 1000 is 500. 800 is too high.
    - t: 300
      note: Take the distance to 1000, not to 500.
    reply: 1000 − 800.
  - kind: choice
    ask: What do you say to the idea?
    right:
    - On the ground, it’s too late
    wrong:
    - t: Good, that saves weight
      note: You can’t take it out anymore.
    - t: Good, as long as the filter is strong
      note: It would take out the real 200 Hz as well.
    reply: In the data, it looks like a real 200 Hz.
  prompt: 'Before launch, somebody suggests: “Skip the filter on board. We’ll filter on the ground.” The sensor
    takes 1000 samples in a second, and motors shake at 800 Hz.'
  reference_answer: This filter has to fly along.
  difficulty: 2
  case_of: a-slow-wobble
- key: a-slow-wobble-3
  concept: false-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 samples in a second, and something shakes 9 times in a second.'
  - '10 − 9 = 1: in the data, it’s a calm swing, once in a second.'
  - Measure at 11 samples, and it’s 2. It moved, so it’s false.
  parts:
  - kind: choice
    ask: What do you know about the fan?
    right:
    - Between two pictures, it gets back to the same look
    wrong:
    - t: It’s turned off
      note: Where does the wind come from?
    - t: It turns too slowly to be seen
      note: Then you’d see it creep.
    reply: Full turns, or one blade further.
  - kind: choice
    ask: How do they see that it’s turning?
    right:
    - Film it at another rate
    wrong:
    - t: Film it for longer
      note: It stands still for longer.
    - t: Film it from farther away
      note: Same rate, same trick.
    reply: Then it’s no longer in step.
  prompt: An astronaut films a fan with 30 pictures in a second. In the film, it stands perfectly still. They feel
    the wind on their face.
  reference_answer: 'Standing still is a false tone, too: one of 0 Hz.'
  difficulty: 2
  case_of: a-slow-wobble
- key: how-much-gets-through
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 5 MHz wide, signal 3, noise 1. 1 + 3 = 4, so 2 bits.'
  - 5 × 2 = 10 megabits.
  - 'With noise 3, it’s 1 + 1 = 2, so 1 bit: 5 megabits.'
  parts:
  - kind: number
    ask: How many megabits in a second get through, at most?
    right: 150
    slips:
    - t: 930
      note: Times the doublings, not times 31.
    - t: 180
      note: 62 ÷ 2 = 31, and 1 + 31 = 32.
    reply: 32 is 5 doublings, and 30 × 5.
  - kind: number
    ask: It snows on the dish, and only 6 units get through. How many megabits are left?
    right: 60
    slips:
    - t: 90
      note: 6 ÷ 2 = 3, and 1 + 3 = 4.
    - t: 15
      note: A tenth of the signal isn’t a tenth of the speed.
    reply: 2 doublings, 30 × 2.
  prompt: 'Your dish gets 62 units of signal from a TV satellite, and 2 of noise. Its channel is 30 MHz wide. The
    limit: width × doublings of 1 + signal ÷ noise.'
  reference_answer: A tenth of the signal still gives 40% of the speed. Sweep the snow off anyway.
  difficulty: 2
- key: how-much-gets-through-2
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 5 MHz wide, signal 3, noise 1. 1 + 3 = 4, so 2 bits.'
  - 5 × 2 = 10 megabits.
  - 'With noise 3, it’s 1 + 1 = 2, so 1 bit: 5 megabits.'
  parts:
  - kind: choice
    ask: How much does that help?
    right:
    - The speed nearly doubles
    wrong:
    - t: It’s only one bit more, so hardly at all
      note: That holds for strong signals.
    - t: Not at all, it’s still below the noise
      note: Something gets through even there.
    reply: From 0.01 to 0.02, there’s still no whole doubling, and each bit of power counts.
  - kind: choice
    ask: And for a TV satellite with 1000 times the noise?
    right:
    - About a tenth faster
    wrong:
    - t: Twice as fast as well
      note: 10 bits become 11.
    - t: Slower, the dish catches more noise
      note: Hardly. And the signal grows.
    reply: 11 instead of 10.
  prompt: An old probe is so far out that its signal is only 0.01 times the noise. It sends just a few bits in a
    second. The team can double the size of the dish, which doubles the signal.
  reference_answer: 'Weak signals: power pays. Strong signals: go for width.'
  difficulty: 2
  case_of: how-much-gets-through
- key: how-much-gets-through-3
  concept: noise-and-the-speed-limit
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 5 MHz wide, signal 3, noise 1. 1 + 3 = 4, so 2 bits.'
  - 5 × 2 = 10 megabits.
  - 'With noise 3, it’s 1 + 1 = 2, so 1 bit: 5 megabits.'
  parts:
  - kind: number
    ask: How many bits for each wave was it before?
    right: 1
    slips:
    - t: 0
      note: 1 + 1 = 2.
    - t: 2
      note: Count the doublings of 2.
    reply: 1 + 1 = 2, one doubling.
  - kind: number
    ask: And how many is it now?
    right: 3
    slips:
    - t: 7
      note: 1 + 7 = 8. Count the doublings.
    - t: 4
      note: 1 + 14 ÷ 2.
    reply: 8 = 2 × 2 × 2.
  prompt: A ground station cools its receiver with liquid helium. The signal stays at 14 units, the noise falls
    from 14 to 2.
  reference_answer: Three times the speed, and up in space nobody had to change a thing.
  difficulty: 2
  case_of: how-much-gets-through
- key: the-picture-breaks-up
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - last week   signal 63, noise 1
  - today       signal 7, noise 1
  - sky         clear
  - next hut    signal 63, noise 1
  solved:
  - 'A smaller case: the picture breaks up only when it rains. Signal 20 instead of 60, noise the same.'
  - So the signal is the trouble. Rain soaks it up.
  - If the noise had changed, you’d look for a new machine nearby.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The dish has been turned a little
    wrong:
    - t: The satellite is broken
      note: The hut next door is fine.
    - t: It’s the weather
      note: The sky is clear, and the neighbor has the same one.
    - t: Somebody disturbs the channel
      note: The noise is the same as before.
    reply: A storm was there last night.
  - kind: line
    ask: 'Your evidence: tap the line that clears the satellite.'
    right: 4
    miss: Lines 1 and 2 show that there’s too little signal. Which line shows that the satellite still sends as
      before?
    isLog: true
    reply: Same satellite, full signal next door.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Pointed exactly, it still gets only 7
    wrong:
    - t: Pointed exactly, it gets 63 again
      note: That’s what you expect.
    - t: Turned further away, it gets 2
      note: That speaks for you.
    reply: Then something else swallows the signal.
  prompt: 'A hut in the mountains writes: “Since yesterday, our satellite internet is slow. The satellite must be
    broken.”'
  reference_answer: '63 down to 7 with the same noise: 3 bits instead of 6, so half the speed.'
  difficulty: 3
- key: the-picture-breaks-up-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - night             signal 40, noise 1
  - noon              signal 40, noise 40
  - noon, other city  signal 40, noise 1
  - new radar         runs 8 am to 6 pm
  solved:
  - 'A smaller case: the picture breaks up only when it rains. Signal 20 instead of 60, noise the same.'
  - So the signal is the trouble. Rain soaks it up.
  - If the noise had changed, you’d look for a new machine nearby.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Something at the airport disturbs at noon
    wrong:
    - t: The sun blinds the satellite
      note: Other stations get a fine picture at noon.
    - t: The signal is weaker at noon
      note: 40 at noon, 40 at night.
    - t: The satellite is farther away at noon
      note: Then the signal would be weaker.
    reply: More noise, and only there.
  - kind: line
    ask: 'Your evidence: tap the line that shows what has changed at noon.'
    right: 2
    miss: Line 1 is the good case. Line 3 clears the satellite. Which line has more noise?
    isLog: true
    reply: '40 to 40: nearly drowned.'
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the new radar off, the noise stays at 40
    wrong:
    - t: With the new radar off, the noise falls to 1
      note: That’s what you expect.
    - t: At night, with the radar on, there are stripes
      note: That speaks for you.
    reply: Then the radar has an alibi.
  prompt: 'An airport writes: “At noon our weather picture is full of stripes. At night it’s fine. Is the sun too
    bright for the satellite?”'
  reference_answer: Same signal, 40 times the noise. They should look for what runs only by day.
  difficulty: 3
  case_of: the-picture-breaks-up
- key: the-picture-breaks-up-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 20 samples   1 wobble in a second
  - 25 samples   6 wobbles in a second
  - pump         19 beats in a second
  - filter       none
  solved:
  - 'A smaller case: the picture breaks up only when it rains. Signal 20 instead of 60, noise the same.'
  - So the signal is the trouble. Rain soaks it up.
  - If the noise had changed, you’d look for a new machine nearby.
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - The wobble was made up by sampling
    wrong:
    - t: It really wobbles
      note: Then it would do so at any rate.
    - t: A piece of space junk hit it
      note: Then it would do so at any rate.
    - t: The sensor is too coarse
      note: Coarse makes steps, not an even beat.
    reply: The pump beats 19 times in a second.
  - kind: line
    ask: 'Your evidence: tap the line that gives it away.'
    right: 2
    miss: Line 1 is what they see. Lines 3 and 4 tell you who it is. Which line shows that it isn’t real?
    isLog: true
    reply: Another rate, another wobble.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - With the pump off, it still wobbles
    wrong:
    - t: With the pump off, it’s calm
      note: That’s what you expect.
    - t: With 30 samples, it wobbles 11 times
      note: 'That speaks for you: 30 − 19.'
    reply: Then it isn’t the pump.
  prompt: 'A student team writes: “Our little satellite wobbles once in a second, just like that! Should we switch
    on its thrusters?”'
  reference_answer: 20 − 19 = 1 and 25 − 19 = 6. Switching on the thrusters would have made a real wobble out of
    a false one.
  difficulty: 3
  case_of: the-picture-breaks-up
- key: drone-in-a-field
  concept: radio-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A drone loses its remote at 600 m. How many times as much power would the remote need for 2400 m, over
    open fields?
  reference_answer: '4 times as far: 4 × 4.'
  difficulty: 3
  answer: 16
  tolerance: 0
- key: tunnel-radio
  concept: radio-waves
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: In a tunnel, the city station is gone at once. Yet in some tunnels it plays on. What did somebody put
    in there?
  reference_answer: The wave can’t get in, so it’s led in by wire.
  difficulty: 3
  options:
  - text: A cable that sends it out again
    correct: true
  - text: Lamps that make the radio waves brighter
    note: Lamps send light, not this station.
  - text: Smooth walls that let the waves through
    note: Meters of rock stay meters of rock.
- key: car-key
  concept: modulation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A car key sends 128 bits by turning its wave on and off, 4000 times in a second, one bit each time. How
    many ms does that take?
  reference_answer: 128 ÷ 4000 = 0.032 s.
  difficulty: 3
  answer: 32
  tolerance: 0
  unit: ms
- key: lighthouse
  concept: modulation
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Each lighthouse on a coast blinks in its own rhythm. What is the light here, and what is the rhythm?
  reference_answer: Carrier and modulation, 2000 years before radio.
  difficulty: 3
  options:
  - text: The light carries, the rhythm is the message
    correct: true
  - text: The light is the message, the rhythm carries
    note: Steady light would only say “a light”.
  - text: Both are noise for the captain
    note: The captain looks up the rhythm and knows where they are.
- key: whale-song
  concept: sampling-a-signal
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A blue whale’s calls lie below 100 Hz. A buoy saves 250 samples in a second with 2 bytes each. How many
    kB is that in an hour?
  reference_answer: 250 × 2 × 3600 = 1,800,000 bytes.
  difficulty: 3
  answer: 1800
  tolerance: 0
  unit: kB
- key: steps-of-the-scale
  concept: sampling-a-signal
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A kitchen scale shows whole grams. You want to weigh 0.3 g of spice. Which trouble is that?
  reference_answer: 'Smaller than half a step: it gets rounded to 0.'
  difficulty: 3
  options:
  - text: Steps that are too coarse
    correct: true
  - text: Measurements that are too rare
    note: The spice doesn’t change.
  - text: A false weight from a wrong rate
    note: Nothing repeats here.
- key: dentist-drill
  concept: false-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A dentist’s drill whines at 11,000 Hz. On a cheap toy recorder (16,000 samples, nothing filtered out)
    it sounds far lower. How low, in Hz?
  reference_answer: 16,000 − 11,000.
  difficulty: 3
  answer: 5000
  tolerance: 0
  unit: Hz
- key: tide-table
  concept: false-tones
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Somebody looks at the sea each day at noon. High tide comes about 50 minutes later every day. What do
    they believe?
  reference_answer: One look a day is too few for two tides a day. So they see a slow, false one.
  difficulty: 3
  options:
  - text: The sea rises and falls slowly, over about two weeks
    correct: true
  - text: The sea rises and falls about twice each day
    note: That’s the truth, but with one look a day they can’t see it.
  - text: The sea always stays at the same height at noon
    note: '50 minutes later each day: it shifts.'
- key: hearing-aid
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A hearing aid hears a voice with 30 units and the street with 10. It turns toward the voice, and the street
    falls to 2. How many bits for each wave is the voice worth now?
  reference_answer: 30 ÷ 2 = 15, and 1 + 15 = 16, 4 doublings.
  difficulty: 3
  answer: 4
  tolerance: 0
  unit: bits
- key: more-power-or-width
  concept: noise-and-the-speed-limit
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A city’s network is strong everywhere, 1000 times the noise, but too slow. What should the city pay for?
  reference_answer: 'Strong already: then it’s the width that counts.'
  difficulty: 3
  options:
  - text: A channel that’s twice as wide
    correct: true
  - text: Towers with twice the power
    note: That brings about a tenth.
  - text: Phones with a bigger display
    note: That only shows more clearly how slow it is.
- key: claim-about-echo
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'You claim: “The tone at 700 Hz is a false one of our fan at 9300 Hz.” How many samples in a second must
    the recorder take for that to fit?'
  reference_answer: 9300 + 700.
  difficulty: 3
  answer: 10000
  tolerance: 0
- key: since-the-new-lamp
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: “Since we have the new lamp, the radio buzzes.” Which test settles it best?
  reference_answer: Change only what you suspect.
  difficulty: 3
  options:
  - text: Turn off only the lamp and listen
    correct: true
  - text: Put the radio in another room and listen
    note: Then place and lamp have both changed.
  - text: Buy a second lamp of the same kind
    note: If it buzzes, you still don’t know about the first.
---

## Overhead in ten minutes {#orbit}
<!-- locator: Idea 1 -->
<!-- concept: radio-waves -->
<!-- short -->

A small satellite comes over the horizon. You have ten minutes until it’s gone. In that time, all it has measured in its orbit has to get down to you: as samples, as states of a wave, through rain and noise.

Six new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back in another form.

<!-- task: a-sensor-in-orbit -->

<!-- task: a-slow-wobble -->

<!-- task: bits-from-above -->

<!-- task: down-from-orbit -->

<!-- task: how-much-gets-through -->

<!-- task: the-picture-breaks-up -->

### Unit done
From a trembling sensor to bits on the ground: you know how to get a message across, and you can say what limits it.

Next puzzle: all of this runs on heat, light and atoms. Why does your phone get warm at all, and why does nobody ever see it get colder by itself?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Radio:** charge that’s shaken sends out a wave. Twice as far, a quarter of the power. It’s spread out, not lost.
- **Modulation:** an even wave says nothing. The message changes its height (AM), its frequency (FM) or its state. Twice as many states are one bit more. Faster changes need more room.
- **Sampling:** more than two samples for each wave of the highest tone, and nothing is lost. More bits are for quiet tones.
- **False tones:** too high a tone comes back as rate − tone. Change the rate: false ones move. The filter goes before the sampler.
- **Speed limit:** width × doublings of (1 + signal ÷ noise). Twice the power is one bit more, twice the width nearly twice the speed.
- **Signal or noise?** Measure both, where it’s good and where it’s bad. Then you see which one has changed.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum) in College Physics 2e by OpenStax, and [The Scientist and Engineer’s Guide to Digital Signal Processing](https://www.dspguide.com/) by Steven W. Smith, both free to read.
