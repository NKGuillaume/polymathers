---
slug: radio-waves
title: Radio waves
objectives:
- Say what has to happen in a wire so that it sends radio
- Work out how much power is left at twice or ten times the distance
- Choose a frequency by what stands in the way
concepts:
- radio-waves
exercises:
- key: spread-thin
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: at 1 km, 12 units of power fall on your antenna.'
  - 'At 2 km, the same power is spread over a surface twice as wide and twice as high: 4 times as big.'
  - So 12 ÷ 4 = 3 units.
  parts:
  - kind: number
    ask: How many billionths does it catch at 2 km?
    right: 20
    slips:
    - t: 40
      note: It spreads sideways, and also up and down.
    - t: 80
      note: It gets thinner on the way.
    reply: 80 ÷ 4.
  - kind: number
    ask: And at 4 km?
    right: 5
    slips:
    - t: 20
      note: That’s at 2 km.
    - t: 10
      note: Twice as far again means divided by 4 again.
    reply: 80 ÷ 16, because 4 × 4 = 16.
  prompt: A tower stands in open country. At 1 km, your phone catches 80 billionths of a watt.
  reference_answer: Twice as far is a quarter, 4 times as far is a sixteenth.
  difficulty: 2
- key: spread-thin-2
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: at 1 km, 12 units of power fall on your antenna.'
  - 'At 2 km, the same power is spread over a surface twice as wide and twice as high: 4 times as big.'
  - So 12 ÷ 4 = 3 units.
  parts:
  - kind: number
    ask: How many times as far is that?
    right: 3
    slips:
    - t: 6
      note: 'Divide: 9 by 3.'
    reply: 9 ÷ 3.
  - kind: number
    ask: How many times as much power must it send?
    right: 9
    slips:
    - t: 3
      note: It gets spread in two directions.
    - t: 27
      note: 'Two directions, not three: it’s a surface.'
    reply: 3 × 3.
  prompt: A walkie-talkie works up to 3 km in open country. You want it to work up to 9 km, with the same one on
    the other side.
  reference_answer: 3 times as far costs 9 times the power, and the battery notices.
  difficulty: 2
  case_of: spread-thin
- key: spread-thin-3
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: at 1 km, 12 units of power fall on your antenna.'
  - 'At 2 km, the same power is spread over a surface twice as wide and twice as high: 4 times as big.'
  - So 12 ÷ 4 = 3 units.
  parts:
  - kind: number
    ask: A solar panel gives 250 W near the Earth. How many watts does it give at Jupiter?
    right: 10
    slips:
    - t: 50
      note: Divide by 5 twice.
    - t: 1250
      note: Farther out there’s less.
    reply: 250 ÷ 25.
  - kind: choice
    ask: Why is it the same rule for sunlight and for radio?
    right:
    - Both spread over a growing surface
    wrong:
    - t: Both get tired on a long way
      note: In empty space nothing takes anything from them.
    - t: Both are slowed down by the planets
      note: They keep their speed.
    reply: Nothing gets lost. It just gets thinner.
  prompt: A probe at Jupiter is about 5 times as far from the Sun as the Earth is. For its antenna and its solar
    cells, the same rule holds.
  reference_answer: The surface grows with distance × distance.
  difficulty: 2
  case_of: spread-thin
- key: how-long-an-antenna
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 MHz. 300,000,000 ÷ 300,000,000 = 1 m for a wave.'
  - Half of it is 0.5 m. That’s a good antenna.
  - 'Ten times the frequency: a tenth of the length.'
  parts:
  - kind: number
    ask: How long is one wave, in cm?
    right: 40
    slips:
    - t: 0.4
      note: That’s in meters.
    - t: 2.5
      note: Upside down.
    reply: 300 ÷ 750 = 0.4 m.
  - kind: number
    ask: How long is the antenna, in cm?
    right: 10
    slips:
    - t: 160
      note: A quarter of it, not 4 times.
    - t: 20
      note: That’s half of it.
    reply: 40 ÷ 4.
  prompt: A phone sends at 750 MHz. Radio runs at 300,000,000 m/s. An antenna in a phone is about a quarter of a
    wave long.
  reference_answer: 10 cm fit into a phone. In many phones, the metal frame is the antenna.
  difficulty: 2
- key: how-long-an-antenna-2
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 MHz. 300,000,000 ÷ 300,000,000 = 1 m for a wave.'
  - Half of it is 0.5 m. That’s a good antenna.
  - 'Ten times the frequency: a tenth of the length.'
  parts:
  - kind: number
    ask: How long would one of those radio waves be, in km?
    right: 300
    slips:
    - t: 300000
      note: Divide by the 1000 waves.
    - t: 0.34
      note: That’s its length as sound. Radio is a million times faster.
    reply: 300,000 ÷ 1000.
  - kind: choice
    ask: A good antenna is half a wave long. What’s the trouble?
    right:
    - It would have to be 150 km long
    wrong:
    - t: It would have to be thinner than a hair
      note: Low frequency means long waves.
    - t: It would send only to the right
      note: Its direction isn’t the trouble.
    reply: Nobody can build that.
  prompt: Someone wants to send a voice directly as radio, without any tricks. A voice has about 1000 waves in a
    second. Radio runs at 300,000 km/s.
  reference_answer: Voices need a fast wave that carries them. That’s the next lesson.
  difficulty: 2
  case_of: how-long-an-antenna
- key: how-long-an-antenna-3
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 300 MHz. 300,000,000 ÷ 300,000,000 = 1 m for a wave.'
  - Half of it is 0.5 m. That’s a good antenna.
  - 'Ten times the frequency: a tenth of the length.'
  parts:
  - kind: number
    ask: How long are the waves of the longer one, in cm?
    right: 12
    slips:
    - t: 3
      note: The antenna is half of a wave.
    reply: 2 × 6.
  - kind: number
    ask: The longer one works at 2.5 GHz. At how many GHz does the shorter one work?
    right: 5
    slips:
    - t: 1.25
      note: Shorter waves come more often.
    - t: 7.5
      note: 'Half as long: twice as often.'
    reply: Half the length, twice the frequency.
  prompt: 'A Wi-Fi box has two antennas: one is 6 cm long, the other 3 cm. Each is half a wave long.'
  reference_answer: You can read the frequency off the antenna, like the tone off a flute.
  difficulty: 2
  case_of: how-long-an-antenna
- key: what-gets-through
  concept: radio-waves
  kind: check
  dimension: application
  format: sort
  groups:
    A low band, 700 MHz:
    - A village in the hills
    - A cellar with thick walls
    A high band, 28 GHz:
    - A full stadium, each seat in sight of an antenna
    - A beam from roof to roof
  replies:
  - piece: A full stadium, each seat in sight of an antenna
    note: Nothing in the way, and 50,000 people who all want to send videos.
  prompt: Long waves bend around things and get through walls better. Short ones carry more, but get stuck easily.
    Which band would you take?
  reference_answer: 'Low: far and around corners. High: a lot of data, but only when you can see the antenna.'
  difficulty: 2
- key: what-gets-through-2
  concept: radio-waves
  kind: check
  dimension: application
  format: sort
  groups:
    It sends:
    - A spark when you pull out a plug
    - A wire with a current that goes back and forth
    It doesn’t:
    - A battery that lies on the table
    - A wire with a steady current
  replies:
  - piece: A spark when you pull out a plug
    note: The current stops at once. You can hear it as a crack in an old radio.
  - piece: A wire with a steady current
    note: It has a magnetic field, but a steady one.
  prompt: Does this send out radio waves?
  reference_answer: Only charge that speeds up, slows down or turns around sends a wave.
  difficulty: 2
  case_of: what-gets-through
- key: what-gets-through-3
  concept: radio-waves
  kind: check
  dimension: application
  format: sort
  groups:
    Much weaker:
    - A beam with waves of 1 cm
    - Sunlight on its screen
    Hardly weaker:
    - A city station with waves of 3 m
    - A station far away with waves of 300 m
  replies:
  - piece: A beam with waves of 1 cm
    note: Your hand is 10 waves wide.
  prompt: You hold your hand in the way. What gets weaker at the phone?
  reference_answer: Waves much longer than your hand hardly notice it. Much shorter ones throw a shadow.
  difficulty: 2
  case_of: what-gets-through
- key: birth-of-a-wave
  concept: radio-waves
  kind: check
  dimension: application
  format: order
  items:
  - A chip pushes electrons up and down in the tower’s wire
  - The electric and the magnetic field around it change
  - The change runs off at the speed of light
  - It reaches the metal in your phone
  - Electrons there get pushed up and down as well
  decoys:
  - Electrons fly from the tower to the phone
  replies:
  - piece: Electrons fly from the tower to the phone
    note: Each of them stays in its wire.
  - piece: It reaches the metal in your phone
    before: The change runs off at the speed of light
    note: It has to get on its way first.
  prompt: How does a signal get from the tower into your phone? One piece doesn’t belong.
  reference_answer: Shaking here makes shaking there. In between, it’s only fields.
  difficulty: 2
- key: birth-of-a-wave-2
  concept: radio-waves
  kind: check
  dimension: application
  format: order
  items:
  - The tower gets farther away
  - Its power is spread over a bigger surface
  - Your antenna catches less of it
  - The signal is no stronger than the hiss
  - The phone can no longer tell the message
  decoys:
  - The wave stops in the air
  replies:
  - piece: The wave stops in the air
    note: It runs on and on. It only gets thinner.
  - piece: The signal is no stronger than the hiss
    before: Your antenna catches less of it
    note: First there has to be less of it.
  prompt: You drive out of town, and the call drops. In which order does it happen? One piece doesn’t belong.
  reference_answer: The signal is never at zero. It drowns.
  difficulty: 2
  case_of: birth-of-a-wave
- key: birth-of-a-wave-3
  concept: radio-waves
  kind: check
  dimension: application
  format: order
  items:
  - Waves of all stations shake the antenna
  - Each makes a tiny voltage, all at once
  - A circuit swings along with only one of them
  - That one gets made bigger
  - You hear the station
  decoys:
  - The antenna turns off the other stations
  replies:
  - piece: The antenna turns off the other stations
    note: They keep on sending. And they arrive as well.
  - piece: That one gets made bigger
    before: A circuit swings along with only one of them
    note: Otherwise you’d make all of them bigger.
  prompt: A radio picks one station out of many. In which order? One piece doesn’t belong.
  reference_answer: All stations are in your antenna, all the time. Choosing comes afterward.
  difficulty: 2
  case_of: birth-of-a-wave
- key: true-for-radio
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer antenna is always better.”'
  - An antenna of half a wave swings along best. A much longer one partly works against itself.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Add up all the power on the whole surface around the tower.
    inOrder:
    - Yes, always
    - Not always
    reply: It’s all still there, spread out more thinly.
  - kind: choice
    ask: When does some of it really get lost?
    right:
    - When rain or walls soak it up
    wrong:
    - t: When it has run for long enough
      note: Light from other galaxies is still on its way.
    - t: When nobody is listening
      note: The wave doesn’t know that.
    reply: Then it becomes a bit of heat.
  prompt: '**Claim:** where the power is down to a quarter, three quarters got lost in the air.'
  reference_answer: Getting thinner and getting lost are two different things. In town, both happen.
  difficulty: 2
- key: true-for-radio-2
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer antenna is always better.”'
  - An antenna of half a wave swings along best. A much longer one partly works against itself.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Think of a flashlight with a steady current.
    inOrder:
    - Yes, always
    - Not always
    reply: Steady drifting makes a steady field.
  - kind: choice
    ask: What does it take?
    right:
    - A current that changes
    wrong:
    - t: A current of at least one amp
      note: A thousandth is enough if it changes fast.
    - t: A wire that isn’t covered
      note: Fields go through plastic.
    reply: The faster it changes, the more runs off.
  prompt: '**Claim:** wherever a current flows, a radio wave runs off.'
  reference_answer: A changing electric field makes a magnetic one, and that makes an electric one again. So it
    runs off by itself.
  difficulty: 2
  case_of: true-for-radio
- key: true-for-radio-3
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a longer antenna is always better.”'
  - An antenna of half a wave swings along best. A much longer one partly works against itself.
  - One case against it is enough. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold, for every distance?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Compare 1 km and 2 km, then 5 km and 10 km.
    inOrder:
    - Yes, always
    - Not always
    reply: Twice as far, 4 times the surface.
  - kind: choice
    ask: In town it’s often less than a quarter. Why?
    right:
    - Houses soak up and scatter some of it
    wrong:
    - t: In town, the waves are longer
      note: The tower sets that, not the town.
    - t: In town, people talk more loudly
      note: The phone sends just as much.
    reply: The rule only counts the spreading.
  prompt: '**Claim:** in open country, twice the distance leaves a quarter of the power.'
  reference_answer: Distance × distance is the best case. Walls come on top.
  difficulty: 2
  case_of: true-for-radio
- key: radio-code
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  code:
  - at_1_km, km = 100, 5
  - left = at_1_km / km
  - print(left)
  solved:
  - 'A smaller one: 90 at 1 km. At 3 km: 90 / 3 ** 2 = 10.'
  - “** 2” means times itself.
  - If you divide only by 3, you get 30. That’s too much.
  parts:
  - kind: number
    ask: What does it print?
    right: 20
    slips:
    - t: 4
      note: That’s what it should be. Look at line 2.
    - t: 100
      note: It’s divided by something.
    reply: 100 / 5 = 20.
  - kind: choice
    ask: What’s missing?
    right:
    - Divide by the distance twice
    wrong:
    - t: Multiply by the distance
      note: Then you’d have more, farther away.
    - t: Divide by 2
      note: The number has nothing to do with the 5 km.
    reply: 100 / 5 ** 2 = 4.
  prompt: How much is left at 5 km? Read the code before you run it.
  reference_answer: The power spreads sideways and upward. So it’s 4, not 20.
  difficulty: 2
- key: radio-code-2
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  code:
  - power, km = 256, 1
  - 'while power / km ** 2 >= 5:'
  - '    km = km * 2'
  - print(km)
  solved:
  - 'A smaller one: 90 at 1 km. At 3 km: 90 / 3 ** 2 = 10.'
  - “** 2” means times itself.
  - If you divide only by 3, you get 30. That’s too much.
  parts:
  - kind: number
    ask: What does it print?
    right: 8
    slips:
    - t: 4
      note: At 4 km it’s 16, that’s still enough.
    - t: 16
      note: At 8 km it’s 4. That’s already less than 5.
    reply: '1 km: 256, 2 km: 64, 4 km: 16, 8 km: 4.'
  - kind: choice
    ask: The tower sends 4 times as much. What does it print then?
    right:
    - '16'
    wrong:
    - t: '32'
      note: 4 times the power gets you twice as far.
    - t: '8'
      note: At 8 km, there’d be 16 now.
    reply: 1024 ÷ 64 = 16 at 8 km, and 4 at 16 km.
  prompt: A loop goes farther and farther away until the phone catches less than 5. Read the code before you run
    it.
  reference_answer: 4 times the power only gets you twice as far.
  difficulty: 2
  case_of: radio-code
- key: radio-code-3
  concept: radio-waves
  kind: check
  dimension: application
  format: steps
  code:
  - c = 300_000_000
  - f = 3_000_000_000
  - print(c / f)
  solved:
  - 'A smaller one: 90 at 1 km. At 3 km: 90 / 3 ** 2 = 10.'
  - “** 2” means times itself.
  - If you divide only by 3, you get 30. That’s too much.
  parts:
  - kind: number
    ask: What does it print?
    right: 0.1
    slips:
    - t: 0.05
      note: That’s what it should be. Is there a half anywhere?
    - t: 10
      note: The other way around.
    reply: 300,000,000 / 3,000,000,000.
  - kind: choice
    ask: The antenna should be half a wave long. What do you change?
    right:
    - print(c / f / 2)
    wrong:
    - t: print(c / f * 2)
      note: That’s two waves long.
    - t: print(f / c)
      note: That’s upside down.
    reply: 0.05 m, so 5 cm.
  prompt: How long is the antenna for 3 GHz? Read the code before you run it.
  reference_answer: The code prints the whole wave. Half of it is 5 cm.
  difficulty: 2
  case_of: radio-code
- key: radio-recall-1
  concept: radio-waves
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A chip pushes electrons up and down in a wire.
  reference_answer: Nothing flies over but the field.
  difficulty: 1
  text: The field around the wire {{changes}}, and the change runs off at the speed of {{light}}. In another wire
    far away, it pushes {{the electrons there}}.
  decoys:
  - stays steady
  - sound
  - the same electrons
- key: radio-recall-2
  concept: radio-waves
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: At 10 km from a tower, you catch 200 units of power. How many at 20 km, in open country?
  reference_answer: 200 ÷ 4.
  difficulty: 1
  answer: 50
  tolerance: 0
  unit: units
- key: radio-recall-3
  concept: radio-waves
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Your neighbor builds a radio with a wire that should be half a wave long. Then they switch to a station
    with twice the frequency.
  reference_answer: Speed stays, frequency up, wavelength down.
  difficulty: 1
  text: The waves are now {{half as long}}, so the wire should be {{shorter}}. They come in just as {{fast}} as
    before.
  decoys:
  - twice as long
  - longer
  - rarely
- key: radio-apply-1
  concept: radio-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A remote control works up to 10 m. A new one sends 4 times as much power. Up to how many meters does it
    work?
  reference_answer: Twice as far costs 4 times the power.
  difficulty: 2
  answer: 20
  tolerance: 0
  unit: m
- key: radio-apply-2
  concept: radio-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A weather station sends at 150 MHz. How long is an antenna of half a wave, in cm?
  reference_answer: 300 ÷ 150 = 2 m, and half of it is 1 m.
  difficulty: 3
  answer: 100
  tolerance: 0
  unit: cm
- key: radio-distinguish-1
  concept: radio-waves
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Your call is bad. Is the signal just spread thin, or is it blocked?
  reference_answer: Thin changes slowly with distance. Blocked changes within a step.
  difficulty: 3
  groups:
    Spread thin:
    - It gets slowly worse while you drive away from town
    - It’s as bad on the roof as it is in the yard
    Blocked:
    - It’s fine at the window and gone in the cellar
    - It’s gone as soon as the elevator closes
  replies:
  - piece: It’s gone as soon as the elevator closes
    note: 'A metal box: the free charge in it stops the field.'
- key: radio-transfer-1
  concept: radio-waves
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You sit by a campfire and move to twice the distance. How warm does your face feel it?
  reference_answer: Glow from a fire is infrared. It spreads like radio.
  difficulty: 3
  options:
  - text: About a quarter as much heat arrives
    correct: true
  - text: Half as much heat arrives
    note: Spread sideways and up and down.
  - text: Just as much, if there’s no wind
    note: It spreads, wind or not.
- key: radio-transfer-2
  concept: radio-waves
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A garden sprinkler throws water evenly on a ring around it. A ring twice as far out is twice as long.
    Why does radio get thinner faster than this water?
  reference_answer: 'One direction to spread in: a half. Two directions: a quarter.'
  difficulty: 3
  options:
  - text: Radio also spreads up and down
    correct: true
  - text: Water is heavier than radio
    note: That’s not about how it spreads.
  - text: Radio is faster than water
    note: Speed doesn’t thin it out.
- key: radio-connect-1
  concept: radio-waves
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A phone needs at least 2 units. At 1 km there are 128. How far does it reach? The code prints 64, and
    it should be 8. Fix the wrong line.
  reference_answer: 64 times less power is 8 times as far, because 8 × 8 = 64. And “** 0.5” is the square root.
  difficulty: 3
  code: true
  lines:
  - at_1_km, need = 128, 2
  - times = at_1_km / need
  - km = times
  - print(km)
  wrong: 2
  fix: km = times ** 0.5
  decoys:
  - km = times ** 2
  - km = times / 2
  replies:
  - piece: km = times ** 2
    note: That makes it even farther.
  - piece: km = times / 2
    note: Then it works for 4 times, but for nothing else.
---

## How far does it reach? {#spread}
<!-- locator: Idea 1 -->
<!-- concept: radio-waves -->
<!-- short -->

Your phone sends with less than a watt, and a tower miles away can hear it. Then you go a bit farther, and the call is gone. What limits it?

<!-- figure: 1 -->

### Walk away from the tower

<!-- figure: 2 -->

### Where did it go?

<!-- figure: 3 -->

<!-- task: spread-thin -->

## How a wire sends {#antenna}
<!-- locator: Idea 2 -->
<!-- concept: radio-waves -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: birth-of-a-wave -->

<!-- task: how-long-an-antenna -->

<!-- task: what-gets-through -->

<!-- task: true-for-radio -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: radio-waves -->
<!-- short -->

<!-- task: radio-code -->

### Tell a friend
Push charge to and fro in a wire, and the change in its field runs off at the speed of light. Twice as far, a quarter of the power arrives. It isn’t lost, it’s spread out.

Next puzzle: a voice as radio would need an antenna of 150 km. Yours has 10 cm. How does your voice get on board?

## Why a changing field runs off {#full-radio}
<!-- locator: Full text -->

You know from the last unit that a changing magnetic field makes a voltage, so an electric field. The other way around it’s true as well: a changing electric field makes a magnetic one.

So once charge is shaken, the two fields make each other, again and again, a bit farther out each time. That’s a radio wave. And light, and X-rays. They need no air, and the speed comes out as 300,000,000 m/s.

Steady charge has an electric field, a steady current has a magnetic one. But neither of them runs off.

## Low or high? {#full-bands}
<!-- locator: Full text -->

- **Low frequencies** (long waves) bend around hills and get through walls. But there’s not much room down there, so little data fits.
- **High frequencies** (short waves) have a lot of room. But a hand, a leaf or rain is enough to stop them.

So a phone network has both: a few big low-band towers for reach, and many small high-band ones where the crowds are.

**How little is enough?** A phone can still use about a tenth of a trillionth of a watt. What sets the limit isn’t how weak the signal is, but how loud the hiss next to it is. You’ll meet that hiss at the end of this unit.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Production of Electromagnetic Waves](https://openstax.org/books/college-physics-2e/pages/24-2-production-of-electromagnetic-waves) and [Energy in Electromagnetic Waves](https://openstax.org/books/college-physics-2e/pages/24-4-energy-in-electromagnetic-waves) in College Physics 2e by OpenStax, a free textbook.
