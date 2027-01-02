---
slug: light-and-the-spectrum
title: Light and the spectrum
objectives:
- Put radio, light and X-rays on one scale
- Work out the wavelength from the frequency, and how long a signal is on its way
- Tell waves that need a material from waves that don’t
concepts:
- light-spectrum
exercises:
- key: how-long-is-it
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 300 MHz. That’s 300,000,000 waves in a second.'
  - Light gets 300,000,000 m far in a second, and all those waves share the way.
  - 300,000,000 ÷ 300,000,000 = 1 m. At 10 times the frequency it’s a tenth of that.
  parts:
  - kind: number
    ask: How long is one wave, in cm?
    right: 12
    tolerance: 0.05
    slips:
    - t: 0.12
      note: That’s in meters.
    - t: 8.3
      note: Upside down. The waves share the 300,000,000 m.
    reply: 300,000,000 ÷ 2,500,000,000 = 0.12 m.
  - kind: number
    ask: Another channel has 5 GHz. How long are its waves, in cm?
    right: 6
    slips:
    - t: 24
      note: More waves share the same way, so each one is shorter.
    reply: Twice the frequency, half the length.
  prompt: Your Wi-Fi sends at 2.5 GHz, so 2,500,000,000 waves in a second. Light and radio run at 300,000,000 m/s.
  reference_answer: 0.12 m = 12 cm, and at 5 GHz it’s 6 cm.
  difficulty: 2
- key: how-long-is-it-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 300 MHz. That’s 300,000,000 waves in a second.'
  - Light gets 300,000,000 m far in a second, and all those waves share the way.
  - 300,000,000 ÷ 300,000,000 = 1 m. At 10 times the frequency it’s a tenth of that.
  parts:
  - kind: number
    ask: How long is one wave, in m?
    right: 3
    slips:
    - t: 0.33
      note: Upside down. The waves share the 300,000,000 m.
    reply: 300 million ÷ 100 million = 3 m.
  - kind: number
    ask: A simple antenna is half a wave long. How long is that, in cm?
    right: 150
    slips:
    - t: 1.5
      note: That’s in meters.
    - t: 300
      note: That’s a whole wave.
    reply: Half of 3 m.
  prompt: A radio station sends at 100 MHz, so 100,000,000 waves in a second. Radio runs at 300,000,000 m/s.
  reference_answer: 3 m for one wave, so 1.5 m for the antenna.
  difficulty: 2
  case_of: how-long-is-it
- key: how-long-is-it-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 300 MHz. That’s 300,000,000 waves in a second.'
  - Light gets 300,000,000 m far in a second, and all those waves share the way.
  - 300,000,000 ÷ 300,000,000 = 1 m. At 10 times the frequency it’s a tenth of that.
  parts:
  - kind: number
    ask: What’s their frequency, in GHz? 1 GHz is 1,000,000,000 waves in a second.
    right: 2.5
    slips:
    - t: 2500000000
      note: That’s in Hz.
    - t: 0.4
      note: 'Upside down: speed divided by wavelength.'
    - t: 0.025
      note: 12 cm is 0.12 m.
    reply: 300,000,000 ÷ 0.12 = 2,500,000,000 Hz.
  - kind: choice
    ask: Your Wi-Fi sends at nearly the same frequency. Why doesn’t it cook you?
    right:
    - It sends out far less power
    wrong:
    - t: Its waves are a different kind
      note: They’re the same kind, at nearly the same length.
    - t: Its waves are slower
      note: In the air they’re all equally fast.
    reply: About 0.1 W instead of 800 W, and not locked up in a metal box.
  prompt: A microwave oven heats your soup with waves of 12 cm. They run at 300,000,000 m/s.
  reference_answer: 2.5 GHz. Same kind of wave, thousands of times less power.
  difficulty: 2
  case_of: how-long-is-it
- key: from-long-to-short
  concept: light-spectrum
  kind: check
  dimension: application
  format: order
  items:
  - Radio of a city station
  - Wi-Fi
  - The warmth of your hand
  - Red light
  - X-rays at the dentist
  decoys: []
  replies:
  - piece: Red light
    before: The warmth of your hand
    note: 'Your hand glows in infrared. “Infra” means below: below red in frequency, so longer waves.'
  - piece: Wi-Fi
    before: Radio of a city station
    note: 'The antenna tells you: meters for the city station, centimeters for Wi-Fi.'
  prompt: Put these waves in order, the longest first.
  reference_answer: About 3 m, 12 cm, 0.01 mm, 0.0007 mm, and X-rays thousands of times shorter than that.
  difficulty: 2
- key: from-long-to-short-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: order
  items:
  - A radio station
  - The microwaves in an oven
  - Red light
  - Blue light
  - The ultraviolet that burns your skin
  decoys: []
  replies:
  - piece: Blue light
    before: Red light
    note: Blue has the shorter waves, so more of them in a second.
  - piece: The ultraviolet that burns your skin
    before: Blue light
    note: '“Ultra” means beyond: beyond violet.'
  prompt: Put these waves in order, the lowest frequency first.
  reference_answer: 'Going up in frequency: radio, microwaves, infrared, red to blue, ultraviolet, X-rays.'
  difficulty: 2
  case_of: from-long-to-short
- key: from-long-to-short-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: order
  items:
  - As long as a car
  - As wide as your hand
  - As thin as a hair
  - 100 times thinner than a hair
  - As small as an atom
  decoys: []
  replies:
  - piece: 100 times thinner than a hair
    before: As thin as a hair
    note: That’s visible light. Infrared waves are about as long as a hair is thin.
  - piece: As small as an atom
    before: 100 times thinner than a hair
    note: Those are X-rays. That’s why they can show you the atoms in a crystal.
  prompt: How long is one wave? Put them in order, the longest first.
  reference_answer: Radio, microwaves, infrared, visible light, X-rays.
  difficulty: 2
  case_of: from-long-to-short
- key: needs-a-material
  concept: light-spectrum
  kind: check
  dimension: application
  format: sort
  groups:
    Crosses empty space:
    - Radio from a probe at Mars
    - X-rays from a star
    Needs a material:
    - The call of a whale
    - The shaking of an earthquake
  replies:
  - piece: X-rays from a star
    note: They got here, and there’s next to nothing on the way.
  prompt: Which of these can cross empty space?
  reference_answer: Radio and X-rays are kinds of light. Whale calls and earthquakes are squeezes and pushes in
    a material.
  difficulty: 2
- key: needs-a-material-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: sort
  groups:
    Longer than green:
    - Red light
    - The beam of a TV remote
    Shorter than green:
    - Blue light
    - X-rays
  replies:
  - piece: The beam of a TV remote
    note: It’s infrared, just beyond red.
  - piece: Blue light
    note: About 0.00045 mm.
  prompt: Green light has waves of about 0.0005 mm. Which of these are longer?
  reference_answer: Red and infrared lie on the long side of green, blue, ultraviolet and X-rays on the short side.
  difficulty: 2
  case_of: needs-a-material
- key: needs-a-material-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: sort
  groups:
    Longer:
    - 100 MHz
    - 900 MHz
    Shorter:
    - 5 GHz
    - 60 GHz
  replies:
  - piece: 900 MHz
    note: 300 ÷ 900 = 0.33 m.
  - piece: 5 GHz
    note: 6 cm.
  prompt: All of these run at 300,000,000 m/s. Are their waves longer or shorter than 20 cm?
  reference_answer: 20 cm is 1.5 GHz. Less frequency means longer waves.
  difficulty: 2
  case_of: needs-a-material
- key: how-long-on-the-way
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600,000 km, at 300,000 km in each second.'
  - 600,000 ÷ 300,000 = 2 s.
  - 'An answer needs the way twice: 4 s.'
  parts:
  - kind: number
    ask: How long is your signal on its way, in minutes?
    right: 5
    slips:
    - t: 300
      note: That’s in seconds.
    - t: 0.3
      note: 90,000,000 ÷ 300,000 = 300 s.
    reply: 90,000,000 ÷ 300,000 = 300 s.
  - kind: number
    ask: You ask “All fine?” and it answers at once. How many minutes until you know?
    right: 10
    slips:
    - t: 5
      note: There and back.
    reply: 5 there, 5 back.
  prompt: A rover on Mars is 90,000,000 km away. Radio gets 300,000 km far in each second.
  reference_answer: 300 s is 5 minutes, and twice that for an answer. So a rover has to steer by itself.
  difficulty: 2
- key: how-long-on-the-way-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600,000 km, at 300,000 km in each second.'
  - 600,000 ÷ 300,000 = 2 s.
  - 'An answer needs the way twice: 4 s.'
  parts:
  - kind: number
    ask: How long does the signal take from it to your dish, in ms?
    right: 120
    slips:
    - t: 0.12
      note: That’s in seconds.
    - t: 8.3
      note: Upside down.
    reply: 36,000 ÷ 300,000 = 0.12 s.
  - kind: number
    ask: A phone call goes up to it and down again, and so does the answer. How many ms until you hear it, at least?
    right: 480
    slips:
    - t: 240
      note: 'That’s your question alone: up and down.'
    - t: 120
      note: That’s one way.
    reply: 4 times 120 ms.
  prompt: A TV satellite stands 36,000 km above you. Radio gets 300,000 km far in each second.
  reference_answer: 120 ms for one way, 480 ms for question and answer. That’s why such calls feel slow.
  difficulty: 2
  case_of: how-long-on-the-way
- key: how-long-on-the-way-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600,000 km, at 300,000 km in each second.'
  - 600,000 ÷ 300,000 = 2 s.
  - 'An answer needs the way twice: 4 s.'
  parts:
  - kind: number
    ask: How far away was it, in m?
    right: 2040
    slips:
    - t: 1800000000
      note: That’s how far light gets in 6 s. You waited for the sound.
    - t: 57
      note: 'Multiply: 340 m in each second.'
    reply: 340 × 6 = 2040 m.
  - kind: choice
    ask: Why may you ignore the time of the light?
    right:
    - It needs less than 0.00001 s
    wrong:
    - t: Light needs no time at all
      note: It does. But for 2 km it’s very little.
    - t: Light starts a bit before the thunder
      note: Both start together.
    reply: 2 km ÷ 300,000 km/s = 0.000007 s.
  prompt: You see lightning. The light is here at once. The thunder runs at 340 m/s and comes 6 s later.
  reference_answer: Sound needs about 3 s for each kilometer. Light is a million times faster.
  difficulty: 2
  case_of: how-long-on-the-way
- key: true-for-light
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “what you can’t see isn’t light.”'
  - Point a TV remote at a phone camera. On many phones, you see it blink.
  - The camera sees a bit beyond red. Your eyes don’t. The claim breaks.
  parts:
  - kind: choice
    ask: Are they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Ask what they do in empty space.
    inOrder:
    - Yes, always
    - Not always
    reply: In empty space they’re all equally fast.
  - kind: choice
    ask: What shows that?
    right:
    - A star flares up, and both get here together
    wrong:
    - t: X-rays go through your hand, radio mostly goes around it
      note: That’s about what stops them, not about how fast they are.
    - t: X-rays have a far higher frequency than radio
      note: That’s so. And their waves are shorter by the same factor.
    reply: After thousands of years on the way, even a tiny difference would show.
  prompt: '**Claim:** X-rays are faster than radio, because they have more energy.'
  reference_answer: Frequency × wavelength is 300,000,000 m/s for each of them.
  difficulty: 2
- key: true-for-light-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “what you can’t see isn’t light.”'
  - Point a TV remote at a phone camera. On many phones, you see it blink.
  - The camera sees a bit beyond red. Your eyes don’t. The claim breaks.
  parts:
  - kind: choice
    ask: Are they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What’s between a probe at Mars and your antenna?
    inOrder:
    - Yes, always
    - Not always
    reply: Radio is a kind of light.
  - kind: choice
    ask: What shows that?
    right:
    - Probes in space send pictures
    wrong:
    - t: A radio plays music and voices
      note: The loudspeaker makes those sounds. They didn’t come through the air as sound.
    - t: You can’t see radio waves
      note: You can’t see ultraviolet either, and it isn’t sound.
    reply: Sound can’t cross empty space. Radio can.
  prompt: '**Claim:** radio waves are a kind of sound.'
  reference_answer: Radio carries the message. The loudspeaker turns it into sound at the very end.
  difficulty: 2
  case_of: true-for-light
- key: true-for-light-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “what you can’t see isn’t light.”'
  - Point a TV remote at a phone camera. On many phones, you see it blink.
  - The camera sees a bit beyond red. Your eyes don’t. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Can waves get lost at the surface, or pile up there?
    inOrder:
    - Yes, always
    - Not always
    reply: As many go on as arrive.
  - kind: choice
    ask: What changes, then?
    right:
    - Its speed, and with it the wavelength
    wrong:
    - t: Its color
      note: Your eye goes by the frequency, and that stays.
    - t: Nothing at all
      note: In glass it runs at about 200,000,000 m/s.
    reply: Slower, so the next wave follows closer behind.
  prompt: '**Claim:** when light gets into glass, its frequency stays.'
  reference_answer: The source sets the frequency, the material sets the speed. That’s as true for light as for
    sound.
  difficulty: 2
  case_of: true-for-light
- key: light-code
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  code:
  - 'c = 300_000          # km/s'
  - 'freq = 100_000_000   # Hz'
  - print(c / freq)
  solved:
  - 'A smaller one: 300 MHz. In Hz that’s 300,000,000, and 300,000,000 / 300,000,000 = 1 m.'
  - If you leave out the “mega” and divide by 300, you get a million times too much.
  - If the speed is in km/s, the result is in km.
  parts:
  - kind: number
    ask: What does it print?
    right: 0.003
    slips:
    - t: 3
      note: That’s the answer in meters. Look at the unit of c.
    - t: 3000
      note: 300 thousand divided by 100 million is small.
    reply: 300,000 ÷ 100,000,000 = 0.003.
  - kind: choice
    ask: The antenna builder reads “3 millimeters”. What do you tell them?
    right:
    - It’s in kilometers, so it’s 3 m
    wrong:
    - t: It’s in meters, so they’re right
      note: c is in km/s here.
    - t: The code is wrong, divide the other way around
      note: Speed ÷ frequency is right.
    reply: km/s divided by 1/s leaves km.
  prompt: How long are the waves of a 100 MHz station? Read the code before you run it.
  reference_answer: The number is right, but it’s in km. Always say the unit.
  difficulty: 2
- key: light-code-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  code:
  - 'c = 300_000_000   # m/s'
  - freq = 2.5
  - print(c / freq)
  solved:
  - 'A smaller one: 300 MHz. In Hz that’s 300,000,000, and 300,000,000 / 300,000,000 = 1 m.'
  - If you leave out the “mega” and divide by 300, you get a million times too much.
  - If the speed is in km/s, the result is in km.
  parts:
  - kind: number
    ask: What does it print?
    right: 120000000
    slips:
    - t: 0.12
      note: That’s the real answer. Look at line 2.
    - t: 12
      note: Nobody has turned it into cm.
    reply: 300,000,000 ÷ 2.5 = 120,000,000.
  - kind: choice
    ask: What went wrong?
    right:
    - “Giga” means a billion, and that got lost
    wrong:
    - t: c is in the wrong unit
      note: Meters per second is fine here.
    - t: It should be freq / c
      note: Then you’d get 0.0000000083.
    reply: Waves of 120,000 km would go around the Earth three times.
  prompt: How long are the waves of a 2.5 GHz Wi-Fi? Read the code before you run it.
  reference_answer: 2.5 GHz is 2,500,000,000 Hz. Then it’s 0.12 m.
  difficulty: 2
  case_of: light-code
- key: light-code-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  code:
  - 'c = 300_000_000   # m/s'
  - a = c / 2_500_000_000
  - b = c / 5_000_000_000
  - print(a / b)
  solved:
  - 'A smaller one: 300 MHz. In Hz that’s 300,000,000, and 300,000,000 / 300,000,000 = 1 m.'
  - If you leave out the “mega” and divide by 300, you get a million times too much.
  - If the speed is in km/s, the result is in km.
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 0.5
      note: 'Work out both first: 0.12 m and 0.06 m.'
    - t: 0.06
      note: The last line divides the two.
    reply: 0.12 ÷ 0.06 = 2.
  - kind: choice
    ask: The waves of channel a are longer. What does that say about its speed?
    right:
    - Nothing, both are equally fast
    wrong:
    - t: Channel a is faster
      note: Longer waves, but fewer of them in a second.
    - t: Channel a is slower
      note: Fewer waves in a second, but each one is longer.
    reply: Both lines take the same c.
  prompt: Two channels of one Wi-Fi box. Read the code before you run it.
  reference_answer: Half the frequency, twice the length, the same speed.
  difficulty: 2
  case_of: light-code
- key: light-recall-1
  concept: light-spectrum
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You call somebody on a phone that stands beside a lamp. It gets radio waves and visible light.
  reference_answer: One kind of wave. Long waves come less often.
  difficulty: 1
  text: Both run at {{the same speed}}. The waves of the {{radio}} are longer, so they have the {{lower}} frequency.
  decoys:
  - different speeds
  - visible light
  - higher
- key: light-recall-2
  concept: light-spectrum
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A garage door opener sends at 300 MHz, so 300,000,000 waves in a second. They run at 300,000,000 m/s.
    How long is one, in m?
  reference_answer: 300,000,000 ÷ 300,000,000 = 1 m.
  difficulty: 1
  answer: 1
  tolerance: 0
  unit: m
- key: light-recall-3
  concept: light-spectrum
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A spaceship explodes in a film. You hear a loud bang from far away.
  reference_answer: Sound needs something that can be squeezed. Light doesn’t.
  difficulty: 1
  text: In real space you’d {{see}} it, because light needs no {{material}}. But you’d {{hear}} nothing.
  decoys:
  - smell
  - energy
- key: light-apply-1
  concept: light-spectrum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A baby monitor sends at 1.5 GHz, so 1,500,000,000 waves in a second, at 300,000,000 m/s. How long is one
    wave, in cm?
  reference_answer: 300,000,000 ÷ 1,500,000,000 = 0.2 m = 20 cm.
  difficulty: 2
  answer: 20
  tolerance: 0
  unit: cm
- key: light-apply-2
  concept: light-spectrum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The light of the Sun needs 500 s to get to us. It gets 300,000 km far in each second. How many million
    km away is the Sun?
  reference_answer: 500 × 300,000 = 150,000,000 km.
  difficulty: 2
  answer: 150
  tolerance: 0
- key: light-distinguish-1
  concept: light-spectrum
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An ultrasound picture shows a baby, an X-ray picture shows a bone. Which wave is meant?
  reference_answer: Ultrasound is sound that’s too high for your ears. X-rays are light that’s too high for your
    eyes.
  difficulty: 3
  groups:
    Ultrasound:
    - It is a squeeze that runs through the body
    - It would stop at an empty gap
    X-rays:
    - It gets here from the Sun as well
    - It runs at the speed of light in empty space
  replies:
  - piece: It would stop at an empty gap
    note: Like every sound.
- key: light-transfer-1
  concept: light-spectrum
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In the metal door of a microwave oven there are holes of 1 mm. You can see your soup, but the 12 cm waves
    stay inside. Why?
  reference_answer: A wave hardly gets through a hole that is much smaller than the wave. Waves of visible light
    are 2000 times smaller than the holes.
  difficulty: 3
  options:
  - text: The holes are tiny next to 12 cm, and huge next to light waves
    correct: true
  - text: Microwaves are weaker than light, so the metal stops them
    note: 'They’re far stronger: they cook your soup.'
  - text: Light is faster, so it slips through before the metal can react
    note: Both are equally fast.
- key: light-transfer-2
  concept: light-spectrum
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: An echo finder in a car sends out radio. The echo from the car ahead is back after 0.4 millionths of a
    second. Radio gets 300 m far in one millionth of a second. How far ahead is the car, in m?
  reference_answer: 0.4 × 300 = 120 m there and back, so 60 m.
  difficulty: 3
  answer: 60
  tolerance: 0
  unit: m
- key: light-connect-1
  concept: light-spectrum
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A wave of 300 MHz is 1 m long. This code says 1,000,000. Fix the wrong line.
  reference_answer: 'Mega means a million: 300 MHz = 300,000,000 Hz.'
  difficulty: 3
  code: true
  lines:
  - c = 300_000_000
  - freq = 300
  - length = c / freq
  - print(length)
  wrong: 1
  fix: freq = 300_000_000
  decoys:
  - freq = 300_000
  - freq = 1 / 300
  replies:
  - piece: freq = 300_000
    note: That’s 300 kHz. Then a wave is 1000 m long.
  - piece: freq = 1 / 300
    note: Then a wave would be 90 billion meters long.
---

## Waves that need nothing {#light}
<!-- locator: Idea 1 -->
<!-- concept: light-spectrum -->
<!-- short -->

Sound can’t get through empty space. But your phone talks to satellites, and there’s nothing in between. So its waves must be another kind.

<!-- figure: 1 -->

### One scale for all

<!-- figure: 2 -->

### Back to the remote

<!-- figure: 3 -->

<!-- task: from-long-to-short -->

<!-- task: needs-a-material -->

<!-- task: true-for-light -->

## The old rule, a new speed {#speed}
<!-- locator: Idea 2 -->
<!-- concept: light-spectrum -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: how-long-is-it -->

### Even light needs time

<!-- task: how-long-on-the-way -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: light-spectrum -->
<!-- short -->

<!-- task: light-code -->

### Tell a friend
Radio, Wi-Fi, warmth, colors and X-rays are one kind of wave. They need no material, they all run at 300,000,000 m/s in empty space, and they differ only in frequency and wavelength.

Next puzzle: somebody writes that their new earbuds make the plane louder. You know all the parts by now. Which one is broken?

## One kind of wave {#full-one}
<!-- locator: Full text -->

Light is a wave, but nothing is squeezed and no water goes up and down. What swings is an electric and a magnetic field. How that works comes later in this pathway. For now, what counts is that such a wave needs **no material**. It gets here from the stars.

Your eyes see only a thin slice of it, from about 0.0007 mm (red) to 0.0004 mm (violet). On both sides it goes on:

- longer waves: **infrared**, **microwaves**, **radio**
- shorter waves: **ultraviolet**, **X-rays**, and beyond them gamma rays

The borders between the names are fuzzy. People drew them, nature didn’t.

## The same rule as for sound {#full-rule}
<!-- locator: Full text -->

In empty space, all of these waves run at 300,000,000 m/s. In air it’s nearly the same. So:

**wavelength = 300,000,000 m/s ÷ frequency**

A radio station at 100 MHz has waves of 3 m. Wi-Fi at 2.5 GHz has waves of 12 cm. Blue light has about 670 trillion waves in a second, and each is 0.00045 mm long.

The length decides what a wave can do. It easily gets around things that are small next to it. It hardly gets through holes that are small next to it. And an antenna works best if it’s about half a wave or a quarter of a wave long.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

300,000,000 m/s is the speed in empty space. In glass, light runs at about two thirds of that, and its waves get shorter by the same factor. The frequency stays, so the color does, too. The exact number is 299,792,458 m/s. Rounded to 300 million it’s off by less than a tenth of a percent.

High frequency also means more punch for each little portion of light. That’s why ultraviolet burns your skin and radio doesn’t. Waves alone can’t explain that. In the last unit you’ll see what can.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/24-3-the-electromagnetic-spectrum) in College Physics 2e by OpenStax, a free textbook.
