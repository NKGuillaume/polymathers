---
slug: in-a-concert-hall
title: 'Checkpoint: a concert hall'
objectives:
- Choose the right idea for a new problem
- Say what a wave, a sum of waves or a recipe of tones will do
- Judge a claim by what was measured
concepts:
- wave-speed
- pitch-and-loudness
- adding-waves
- sound-canceling
- pure-tones
- light-spectrum
- claim-and-evidence
exercises:
- key: the-last-row
  concept: wave-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: organ pipe and balcony. 30 tops of the tone lie between them, 2 m apart.'
  - So the balcony is 30 × 2 = 60 m away.
  - '340 m in a second: 60 ÷ 340 is about 0.18 s.'
  parts:
  - kind: number
    ask: How far back is the last row, in m?
    right: 68
    slips:
    - t: 1445
      note: You multiplied 17 by 85. First work out how long one wave is.
    - t: 5780
      note: One wave is 340 ÷ 85 m, not 340 m.
    reply: 340 ÷ 85 = 4 m, and 17 × 4 = 68 m.
  prompt: The organ holds a tone of 85 Hz. Right now, exactly 17 of its waves lie between the pipe and the last
    row. Sound runs at 340 m/s in the hall.
  reference_answer: '4 m for each wave, 17 of them: 68 m.'
  difficulty: 2
- key: the-last-row-2
  concept: wave-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: organ pipe and balcony. 30 tops of the tone lie between them, 2 m apart.'
  - So the balcony is 30 × 2 = 60 m away.
  - '340 m in a second: 60 ÷ 340 is about 0.18 s.'
  parts:
  - kind: number
    ask: How far away is the door, in m?
    right: 50
    slips:
    - t: 4250
      note: You multiplied 25 by 170. First work out how long one wave is.
    - t: 12.5
      note: One wave is 340 ÷ 170 = 2 m.
    reply: 2 m for each wave, 25 of them.
  prompt: A cellist plays 170 Hz. Between the cello and the exit door, exactly 25 waves fit. Sound runs at 340 m/s
    in the hall.
  reference_answer: 340 ÷ 170 = 2 m, and 25 × 2 = 50 m.
  difficulty: 2
  case_of: the-last-row
- key: the-last-row-3
  concept: wave-speed
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: organ pipe and balcony. 30 tops of the tone lie between them, 2 m apart.'
  - So the balcony is 30 × 2 = 60 m away.
  - '340 m in a second: 60 ÷ 340 is about 0.18 s.'
  parts:
  - kind: number
    ask: At which frequency does it sound now, in Hz?
    right: 110
    slips:
    - t: 990
      note: Divide. How many waves of 3 m fit into 330 m?
    - t: 113
      note: That was at 340 m/s.
    reply: 330 ÷ 3 = 110 Hz. In the warm hall it was a bit higher, so the organ is out of tune.
  prompt: The heating fails, and in the cold hall sound runs at only 330 m/s. An organ pipe makes waves of 3 m,
    warm or cold.
  reference_answer: The pipe fixes the length of the wave here. With a slower sound, fewer of them come in a second.
  difficulty: 2
  case_of: the-last-row
- key: the-tuner-app
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the app shows 6 tops in 12 ms.'
  - 6 ÷ 0.012 = 500 in one second.
  - 'Three octaves down: 500, 250, 125, 62.5.'
  parts:
  - kind: number
    ask: Which note is it, in Hz?
    right: 440
    slips:
    - t: 1100
      note: 50 ms is a 20th of a second.
    - t: 0.44
      note: That’s in a thousandth of a second.
    reply: 22 ÷ 0.05 = 440 Hz.
  - kind: number
    ask: The double bass plays the same note three octaves lower. Where is that, in Hz?
    right: 55
    slips:
    - t: 146.7
      note: Not a third. Halve it three times.
    - t: 110
      note: That’s two octaves.
    reply: 440, 220, 110, 55.
  prompt: Before the concert, the oboe gives its note to all. A tuner app shows 22 tops in 50 ms.
  reference_answer: 440 Hz, and 55 Hz for the bass.
  difficulty: 2
- key: the-tuner-app-2
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the app shows 6 tops in 12 ms.'
  - 6 ÷ 0.012 = 500 in one second.
  - 'Three octaves down: 500, 250, 125, 62.5.'
  parts:
  - kind: number
    ask: Which frequency is it, in Hz?
    right: 4000
    slips:
    - t: 1600
      note: 20 ms is a 50th of a second.
    - t: 4
      note: That’s in a thousandth of a second.
    reply: 80 ÷ 0.02 = 4000 Hz.
  - kind: number
    ask: How many octaves above a note of 500 Hz is that?
    right: 3
    slips:
    - t: 8
      note: 8 times as often. How many doublings are that?
    - t: 7
      note: Count doublings, not steps of 500.
    reply: 500, 1000, 2000, 4000.
  prompt: The triangle rings at the very end. A tuner app shows 80 tops in 20 ms.
  reference_answer: 4000 Hz, three octaves above 500 Hz.
  difficulty: 2
  case_of: the-tuner-app
- key: the-tuner-app-3
  concept: pitch-and-loudness
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: the app shows 6 tops in 12 ms.'
  - 6 ÷ 0.012 = 500 in one second.
  - 'Three octaves down: 500, 250, 125, 62.5.'
  parts:
  - kind: number
    ask: How many times the energy do they send into the hall?
    right: 9
    slips:
    - t: 3
      note: Height counts twice.
    - t: 6
      note: Times, not plus.
    reply: 3 × 3.
  - kind: number
    ask: By how many octaves did the note go up?
    right: 0
    slips:
    - t: 3
      note: Taller isn’t higher in pitch.
    - t: 1
      note: Nobody changed the note.
    reply: Same note, only louder.
  prompt: The conductor asks for more. The violins now make waves 3 times as high on the app’s screen, at the same
    note.
  reference_answer: 9 times the energy, and not a single octave.
  difficulty: 2
  case_of: the-tuner-app
- key: the-dead-seat
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 2 m longer by way of the wall, and waves of 4 m.'
  - '2 of 4 m is half a wave: top meets dip.'
  - With waves of 2 m it’s a whole wave, and top meets top.
  parts:
  - kind: number
    ask: By how many waves does the wall’s sound come late?
    right: 1.5
    slips:
    - t: 0.5
      note: 21.5 − 20 is 1.5 m.
    - t: 21.5
      note: Only the difference counts.
    reply: 1.5 m, at 1 m for each wave.
  - kind: choice
    ask: The clarinet plays one octave higher. How’s that in seat 14?
    right:
    - 'Loud: 3 whole waves late'
    wrong:
    - t: 'Gone as well: still one and a half waves late'
      note: One octave up, and the waves are half as long.
    - t: 'Gone: the seat swallows every note'
      note: What counts is how many waves fit into 1.5 m.
    reply: 'Waves of 0.5 m: 1.5 m is 3 of them.'
  prompt: In seat 14, one note of the clarinet nearly disappears. Straight from the stage it’s 20 m, by way of the
    side wall it’s 21.5 m. The note has waves of 1 m.
  reference_answer: A seat is dead for some notes only. The next one may be extra loud there.
  difficulty: 2
- key: the-dead-seat-2
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 2 m longer by way of the wall, and waves of 4 m.'
  - '2 of 4 m is half a wave: top meets dip.'
  - With waves of 2 m it’s a whole wave, and top meets top.
  parts:
  - kind: number
    ask: By how many waves does the ceiling’s sound come late?
    right: 2
    slips:
    - t: 6
      note: That’s in meters.
    - t: 0.5
      note: 'Upside down: how many 3 m fit into 6 m?'
    reply: 6 m, at 3 m for each wave.
  - kind: choice
    ask: The horn now plays waves of 4 m. How’s that in seat 30?
    right:
    - 'Weak: one and a half waves late'
    wrong:
    - t: 'Loud again: the seat likes the horn'
      note: What counts is how many waves fit into 6 m.
    - t: 'Loud again: two whole waves late'
      note: 6 ÷ 4 isn’t 2.
    reply: 6 ÷ 4 = 1.5.
  prompt: In seat 30, one note of the horn is oddly loud. Straight from the stage it’s 24 m, by way of the ceiling
    it’s 30 m. The note has waves of 3 m.
  reference_answer: Two whole waves are in step, one and a half are not.
  difficulty: 2
  case_of: the-dead-seat
- key: the-dead-seat-3
  concept: adding-waves
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 2 m longer by way of the wall, and waves of 4 m.'
  - '2 of 4 m is half a wave: top meets dip.'
  - With waves of 2 m it’s a whole wave, and top meets top.
  parts:
  - kind: number
    ask: Where is the eardrum now?
    right: 4
    slips:
    - t: 8
      note: 'The flute pulls: −2.'
    - t: 5
      note: All three are there.
    reply: 5 − 2 + 1 = 4.
  - kind: number
    ask: The drum stops, the other two go on as they were. Where is it then?
    right: -1
    slips:
    - t: 1
      note: The flute is still at −2.
    - t: 9
      note: 'Take the drum away: 4 − 5.'
    reply: −2 + 1 = −1.
  prompt: 'At one moment, three sounds push on the same eardrum in the front row: the drum with 5, the flute with
    −2, the harp with 1.'
  reference_answer: 'One eardrum, one position: the sum of all that arrives.'
  difficulty: 2
  case_of: the-dead-seat
- key: the-humming-fan
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a fan with 40 Hz. One wave takes 25 ms.'
  - A turned-over copy that’s late by half of that, 12.5 ms, doubles the hum.
  - Up to a sixth, about 4 ms, the copy still helps.
  parts:
  - kind: number
    ask: How many ms does one wave of the hum take?
    right: 20
    slips:
    - t: 50
      note: That’s how many come in a second.
    - t: 0.02
      note: That’s in seconds.
    reply: 1 ÷ 50 = 0.02 s.
  - kind: choice
    ask: What do people hear in seat 5?
    right:
    - The hum, twice as high
    wrong:
    - t: Silence
      note: Turned over, but it also comes 10 of 20 ms late.
    - t: The hum, half as high
      note: Half a wave late undoes the turning over.
    reply: Half a wave late, and top meets top.
  prompt: The fan in the ceiling hums at 50 Hz. A technician plays its upside-down copy from a box at the sound
    desk. But from there, it needs 10 ms to seat 5.
  reference_answer: For seat 5, the technician should play the hum as it is, not turned over. And in other seats
    that would be wrong again.
  difficulty: 2
- key: the-humming-fan-2
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a fan with 40 Hz. One wave takes 25 ms.'
  - A turned-over copy that’s late by half of that, 12.5 ms, doubles the hum.
  - Up to a sixth, about 4 ms, the copy still helps.
  parts:
  - kind: number
    ask: What’s left of the hum?
    right: 2
    slips:
    - t: 10
      note: The copy is turned over.
    - t: -2
      note: The fan is stronger.
    reply: 6 − 4 = 2.
  - kind: number
    ask: How many percent of its energy are left, rounded to whole numbers?
    right: 11
    slips:
    - t: 33
      note: That’s the height. Energy counts it twice.
    - t: 67
      note: 2 of 6 are left, not 4.
    reply: A third of the height is a ninth of the energy.
  prompt: The fan in the ceiling hums with a height of 6. The technician’s box plays an upside-down copy in time,
    but it only gets up to 4.
  reference_answer: 2 of 6 is a third, and a third × a third is about 11%.
  difficulty: 2
  case_of: the-humming-fan
- key: the-humming-fan-3
  concept: sound-canceling
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a fan with 40 Hz. One wave takes 25 ms.'
  - A turned-over copy that’s late by half of that, 12.5 ms, doubles the hum.
  - Up to a sixth, about 4 ms, the copy still helps.
  parts:
  - kind: number
    ask: By how many percent of a wave is it late for the whine?
    right: 50
    slips:
    - t: 10
      note: That’s for the hum.
    - t: 5
      note: One wave of the whine takes 2 ms.
    reply: 1 of 2 ms.
  - kind: choice
    ask: What does the box do?
    right:
    - It weakens the hum and doubles the whine
    wrong:
    - t: It weakens both of them
      note: Half a wave late is as bad as it gets.
    - t: It doubles the hum and weakens the whine
      note: For the hum, it’s late by only 10% of a wave.
    reply: 10% late is fine, 50% is the worst there is.
  prompt: In the recording room, a copy is always late by 1 ms. It should cancel the hum of the lights at 100 Hz
    and the whine of a monitor at 500 Hz.
  reference_answer: One delay, two tones, two results. Let the box handle only the deep ones.
  difficulty: 2
  case_of: the-humming-fan
- key: the-recorded-piano
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a recording has 90, 130, 180 and 270 Hz.'
  - 90, 180 and 270 are 1, 2 and 3 times 90. 130 isn’t.
  - So 130 came from outside, and you can take it out on its own.
  parts:
  - kind: number
    ask: Which of the tones came from the lights, in Hz?
    right: 120
    slips:
    - t: 200
      note: 400, 600 and 800 are 2, 3 and 4 times that one.
    - t: 800
      note: 4 × 200.
    reply: The rest are 1, 2, 3 and 4 times 200.
  - kind: number
    ask: The engineer takes it out. How many tones does the piano have left?
    right: 4
    slips:
    - t: 3
      note: 200, 400, 600 and 800.
    - t: 5
      note: One is gone.
    reply: All of its own.
  prompt: The recording of a piano note has tones at 120, 200, 400, 600 and 800 Hz. A piano string sounds at its
    lowest tone and at whole number times that.
  reference_answer: Only 120 Hz doesn’t fit. Without it, the piano is complete.
  difficulty: 2
- key: the-recorded-piano-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a recording has 90, 130, 180 and 270 Hz.'
  - 90, 180 and 270 are 1, 2 and 3 times 90. 130 isn’t.
  - So 130 came from outside, and you can take it out on its own.
  parts:
  - kind: number
    ask: What does she get?
    right: 16
    slips:
    - t: -2
      note: −9 × −1 is plus 9.
    - t: 0
      note: Multiply first, then add.
    reply: 0 + 7 + 0 + 9.
  - kind: number
    ask: How high is the beep in the recording?
    right: 8
    slips:
    - t: 16
      note: A height of 1 gives 2 already.
    - t: 7
      note: Something else is mixed in there.
    reply: 16 ÷ 2.
  prompt: An engineer looks for a faint beep in a recording. She multiplies four moments of the recording, 1, 7,
    1, −9, by the beep 0, 1, 0, −1, and adds up. A beep of height 1 would give 2.
  reference_answer: The beep has a height of 8. The rest of the recording canceled itself in the sum.
  difficulty: 2
  case_of: the-recorded-piano
- key: the-recorded-piano-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a recording has 90, 130, 180 and 270 Hz.'
  - 90, 180 and 270 are 1, 2 and 3 times 90. 130 isn’t.
  - So 130 came from outside, and you can take it out on its own.
  parts:
  - kind: number
    ask: How high is the sum at this moment?
    right: 4
    slips:
    - t: 8
      note: The high one is at −1.
    - t: 0
      note: 6 parts of one, 2 of the other.
    reply: 6 − 2 = 4.
  - kind: number
    ask: A bit later the low one is at −1 and the high one is at −1, too. How high is it now?
    right: -8
    slips:
    - t: -4
      note: Both pull down.
    - t: 8
      note: Keep the signs.
    reply: −6 − 2 = −8.
  prompt: An engineer builds the sound of a bell out of two tones. At one moment the low one is at 1 and the high
    one at −1. She takes 6 parts of low and 2 parts of high.
  reference_answer: Any bell is such a sum. Change the parts, and it’s another bell.
  difficulty: 2
  case_of: the-recorded-piano
- key: lights-and-radios
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a radio mic at 750 MHz.'
  - 300,000,000 ÷ 750,000,000 = 0.4 m.
  - Over 30 m, radio needs a ten-millionth of a second. Sound needs 0.09 s.
  parts:
  - kind: number
    ask: How long is one of its waves, in cm?
    right: 50
    slips:
    - t: 2
      note: Upside down. The waves share the 300,000,000 m.
    - t: 0.5
      note: That’s in meters.
    reply: 300 ÷ 600 = 0.5 m.
  - kind: choice
    ask: You listen at home, 3000 km away, by radio. A visitor sits 34 m from the stage. Who hears the note first?
    right:
    - You do, at home
    wrong:
    - t: The visitor, who is much closer
      note: Sound needs 0.1 s for 34 m.
    - t: Both at the same moment
      note: Work out both times.
    reply: 3,000,000 m ÷ 300,000,000 = 0.01 s. Sound needs 0.1 s for 34 m.
  prompt: The singer’s wireless microphone sends at 600 MHz, so 600,000,000 waves in a second. Radio runs at 300,000,000
    m/s.
  reference_answer: 50 cm. And radio beats sound by so much that the far listener is first.
  difficulty: 2
- key: lights-and-radios-2
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a radio mic at 750 MHz.'
  - 300,000,000 ÷ 750,000,000 = 0.4 m.
  - Over 30 m, radio needs a ten-millionth of a second. Sound needs 0.09 s.
  parts:
  - kind: choice
    ask: Which of the two has the longer waves?
    right:
    - The warmth
    wrong:
    - t: The visible light
      note: Infrared lies beyond red, on the long side.
    - t: Both are equally long
      note: They’re the same kind of wave, but not equally long.
    reply: That’s why you can’t see it.
  - kind: choice
    ask: Smoke drifts through the beam. Which one gets to the dancer faster?
    right:
    - Neither, they’re equally fast
    wrong:
    - t: The light, because its waves are shorter
      note: Shorter, but more of them in a second.
    - t: The warmth, because its waves are longer
      note: Longer, but fewer of them in a second.
    reply: In air, all of them run at nearly 300,000,000 m/s.
  prompt: The spotlights give off visible light and also a lot of warmth, as infrared. A dancer feels both.
  reference_answer: 'Light and infrared: one kind of wave, one speed, two lengths.'
  difficulty: 2
  case_of: lights-and-radios
- key: lights-and-radios-3
  concept: light-spectrum
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: a radio mic at 750 MHz.'
  - 300,000,000 ÷ 750,000,000 = 0.4 m.
  - Over 30 m, radio needs a ten-millionth of a second. Sound needs 0.09 s.
  parts:
  - kind: number
    ask: How many trillion of them come in a second? 1 trillion is 1,000,000,000,000.
    right: 30
    slips:
    - t: 3
      note: 0.01 mm is 0.00001 m.
    - t: 30000000000000
      note: That’s the number itself. How many trillion?
    reply: 300,000,000 ÷ 0.00001 = 30,000,000,000,000.
  - kind: choice
    ask: All spotlights go out. What does the camera see?
    right:
    - The dancers, as before
    wrong:
    - t: Nothing, there’s no light to throw back
      note: Warm skin sends out its own.
    - t: Only the spotlights, since they’re hot
      note: They’re warm, and so are the dancers.
    reply: They glow by themselves, only in infrared.
  prompt: A camera over the stage sees the dancers’ warmth. It catches waves of 0.01 mm. They run at 300,000,000
    m/s.
  reference_answer: 30 trillion waves in a second. Your eyes can’t see them, a heat camera can.
  difficulty: 2
  case_of: lights-and-radios
- key: trouble-in-the-hall
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - one alone    bass height 5
  - both         bass height 0
  - swap 2 wires on the left   height 10
  solved:
  - 'A smaller case: a singer sounds dull in row 9 only.'
  - The microphone is the same for all rows, so it’s not the microphone.
  - What’s different in row 9? Change only that, and listen again.
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - One of the two is wired the wrong way around
    wrong:
    - t: Both loudspeakers are too weak
      note: Line 1 says that each of them is loud alone.
    - t: The aisle is too far from the stage
      note: Each one alone gets there.
    - t: Bass can’t get through the middle of a hall
      note: Line 1 says that it can.
    reply: Then one pushes while the other pulls.
  - kind: line
    ask: Tap the line that backs you up best.
    right: 3
    miss: Each one alone is fine, so it’s about the two together. Which line changes just that?
    isLog: true
    reply: With two wires swapped, the bass is back.
  - kind: number
    ask: Each one alone gives a height of 5 there. What should you measure with both wired correctly?
    right: 10
    slips:
    - t: 0
      note: That’s with one of them turned around.
    - t: 5
      note: That’s one alone.
    reply: 5 + 5.
  prompt: 'The hall gets new loudspeakers, one on each side. In the middle aisle, the bass is gone. The installer
    says: “The loudspeakers are too weak.”'
  reference_answer: 'Two equal ways, and still they cancel: so one of them has the wrong sign.'
  difficulty: 4
- key: trouble-in-the-hall-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - concert             whine 2
  - break, nobody plays whine 2
  - break, monitor off  whine 0
  - concert, other mic  whine 2
  solved:
  - 'A smaller case: a singer sounds dull in row 9 only.'
  - The microphone is the same for all rows, so it’s not the microphone.
  - What’s different in row 9? Change only that, and listen again.
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - Something else whines
    wrong:
    - t: The violins were out of tune
      note: Then it would be gone when they don’t play.
    - t: The microphone invents the whine
      note: With the monitor off, the same microphone hears nothing.
    - t: The recording was too loud
      note: Loudness doesn’t add a tone at 1000 Hz.
    reply: It’s there even when nobody plays.
  - kind: line
    ask: Tap the line that backs you up best.
    right: 2
    miss: The violins were silent in one of the lines. What did you hear?
    isLog: true
    reply: No violins, and still a whine.
  - kind: number
    ask: The whine is 2 high, the music 8. You take out the 1000 Hz completely. How high is the whine now?
    right: 0
    slips:
    - t: 6
      note: You take out that one tone, not a bit of everything.
    - t: 1
      note: Completely means all of it.
    reply: And the music stays at 8, apart from its own bit at 1000 Hz.
  prompt: 'A recording from last night has a whine at 1000 Hz. The technician says: “That’s the violins.”'
  reference_answer: Line 2 clears the violins, line 3 finds the cause.
  difficulty: 4
  case_of: trouble-in-the-hall
- key: trouble-in-the-hall-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - row 2              clear
  - row 20             muddled
  - row 20, louder     still muddled
  - row 20, cloth on back wall   clear
  solved:
  - 'A smaller case: a singer sounds dull in row 9 only.'
  - The microphone is the same for all rows, so it’s not the microphone.
  - What’s different in row 9? Change only that, and listen again.
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - An echo from the back wall covers the speech
    wrong:
    - t: The speaker mumbles
      note: Then row 2 wouldn’t understand it either.
    - t: Row 20 is too far away for sound
      note: With a curtain it works, at the same distance.
    - t: The microphone is broken
      note: Row 2 hears it through the same microphone.
    reply: The same words come a second time, and late.
  - kind: line
    ask: Tap the line that backs you up best.
    right: 4
    miss: Row 2 is fine, so it isn’t the speaker. Which line changes only the wall?
    isLog: true
    reply: Cloth swallows the echo, and now it’s clear.
  - kind: number
    ask: The wall is 17 m behind row 20. By how many ms does the echo come late? Sound runs at 340 m/s.
    right: 100
    slips:
    - t: 50
      note: There and back.
    - t: 0.1
      note: That’s in seconds.
    reply: 34 m ÷ 340 m/s = 0.1 s.
  prompt: 'In row 20 the speech is hard to follow. The manager says: “The speaker mumbles.”'
  reference_answer: Same speaker, same row, same microphone. Only the wall is different in line 4.
  difficulty: 4
  case_of: trouble-in-the-hall
- key: tuba-tube
  concept: wave-speed
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tuba has a tube of 5.5 m. Its lowest note has waves exactly twice as long as the tube. Air in the tube
    carries sound at 341 m/s. Which frequency is that, in Hz?
  reference_answer: 2 × 5.5 = 11 m, and 341 ÷ 11 = 31 Hz.
  difficulty: 3
  answer: 31
  tolerance: 0
  unit: Hz
- key: through-the-floor
  concept: wave-speed
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The bass drum shakes the wooden floor, and the floor carries the note to your feet much faster than the
    air does to your ears. How do the two notes compare?
  reference_answer: Another material, another speed, but never another frequency.
  difficulty: 3
  options:
  - text: Your feet get it earlier, at the same frequency
    correct: true
  - text: Your feet get it earlier, and at a higher frequency
    note: The drum sets how often. The wood only sets how fast.
  - text: Both arrive together, because it’s one drum
    note: The wood is faster.
- key: choir-doubles
  concept: pitch-and-loudness
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The choir wants waves twice as high in the hall. All singers sing exactly as before, but there are more
    of them, and the energies add up. How many choirs of the same size does that take in all?
  reference_answer: Twice the height is 4 times the energy.
  difficulty: 3
  answer: 4
  tolerance: 0
- key: slow-tape
  concept: pitch-and-loudness
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: An old tape of the concert runs at half speed. What happens to the music, besides getting slower?
  reference_answer: Half the frequency is one octave down.
  difficulty: 3
  options:
  - text: Every note sounds one octave lower
    correct: true
  - text: Every note gets half as loud
    note: The tops on the tape are as high as before.
  - text: Every note sounds just as it did
    note: Half as many tops pass by in a second.
- key: harp-and-wall
  concept: adding-waves
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A harp note gets to a seat straight away, and once more from a wall 1.2 m later. It’s the longest wave
    that cancels itself there. How long is it, in m?
  reference_answer: Half a wave has to be 1.2 m.
  difficulty: 3
  answer: 2.4
  tolerance: 0
  unit: m
- key: two-tuning-forks
  concept: adding-waves
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: Two forks play 440 Hz and 441 Hz at once. The sound swells up and dies down once in every second. Why?
  reference_answer: In one second, one fork is a whole wave ahead. So once they’re in step, once they cancel.
  difficulty: 3
  options:
  - text: They drift in and out of step
    correct: true
  - text: One of them gets tired and picks up again
    note: Alone, each of them sounds steady.
  - text: The air can’t carry two notes at once
    note: It carries a whole orchestra.
- key: stage-monitor
  concept: sound-canceling
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: At the singer’s ear, the crowd’s murmur stands at −3. The little loudspeaker in the ear wants 0 there,
    but plays 2. What’s left?
  reference_answer: −3 + 2 = −1. A bit too weak, but it helps.
  difficulty: 3
  answer: -1
  tolerance: 0
- key: quiet-for-all
  concept: sound-canceling
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The owner wants a single big loudspeaker that cancels the street noise in all 800 seats. What’s the trouble?
  reference_answer: To each seat, noise and copy have ways of different length. In some seats they’d help each other.
  difficulty: 3
  options:
  - text: The copy can be in time in a few seats only
    correct: true
  - text: A loudspeaker can’t play a copy of street noise
    note: It can. In one spot it even works.
  - text: The copy would have to be 800 times as strong
    note: As strong as the noise is enough. But where and when?
- key: organ-recipe
  concept: pure-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The organist pulls a stop called “Third”. For a key of 130 Hz, it adds a pipe of 650 Hz. How many times
    as often as the key’s own note does that pipe swing?
  reference_answer: 650 ÷ 130 = 5.
  difficulty: 3
  answer: 5
  tolerance: 0
- key: same-note-blind
  concept: pure-tones
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: 'A blind test for the jury: behind a curtain sits either a trumpet or an oboe. Pitch and loudness are
    fixed. What can the jury still go by?'
  reference_answer: Another recipe of higher tones, so another color of sound.
  difficulty: 3
  options:
  - text: How strong its higher tones are
    correct: true
  - text: How long the sound takes to the jury
    note: In the same air, equally long.
  - text: Where the written note lies
    note: That’s the pitch, and it’s fixed.
- key: wireless-length
  concept: light-spectrum
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The hall’s lamps are switched by radio with waves of 75 cm, at 300,000,000 m/s. Which frequency is that,
    in MHz? 1 MHz is 1,000,000 waves in a second.
  reference_answer: 300,000,000 ÷ 0.75 = 400,000,000 Hz.
  difficulty: 3
  answer: 400
  tolerance: 0
  unit: MHz
- key: curtain-and-mic
  concept: light-spectrum
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: A thick curtain falls in front of the stage. You can’t see the singer, but the wireless microphone still
    works. Why?
  reference_answer: Cloth swallows visible light. Waves of half a meter hardly notice it.
  difficulty: 3
  options:
  - text: Its long waves get through cloth
    correct: true
  - text: Its waves are sound, and sound gets through cloth
    note: They’re radio. They’d even cross empty space.
  - text: Its waves are faster than light, so they slip through
    note: Radio and light are equally fast.
- key: predict-the-seat
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'You claim: “Seat 8 is dead because the wall’s sound comes half a wave late.” The note has waves of 1.6
    m. So you move the chair. How much longer must the way by the wall get at least, so that the two are in step
    again? In m.'
  reference_answer: 'Half a wave more: 0.8 m. That’s a number you can go and test.'
  difficulty: 3
  answer: 0.8
  tolerance: 0
  unit: m
- key: the-cold-flute
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: “My flute plays too low because the hall is cold.” Which result speaks against that?
  reference_answer: If it’s still low in the warmth, the cold isn’t the cause.
  difficulty: 3
  options:
  - text: In a warm hall it plays just as low
    correct: true
  - text: In a cold church it plays too low as well
    note: That fits the claim.
  - text: The other flutes play too low in this hall, too
    note: 'That fits the claim as well: they’re cold, too.'
---

## A night in the concert hall {#hall}
<!-- locator: Idea 1 -->
<!-- concept: wave-speed -->
<!-- short -->

You run the sound in a concert hall tonight: organ, choir, loudspeakers, radio microphones and a humming fan.

Seven new problems, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back in another form.

<!-- task: the-last-row -->

<!-- task: the-dead-seat -->

<!-- task: the-tuner-app -->

<!-- task: the-recorded-piano -->

<!-- task: lights-and-radios -->

<!-- task: the-humming-fan -->

<!-- task: trouble-in-the-hall -->

### Unit done
You found a dead seat, cleaned a recording and judged three complaints, all with one question: which simple waves is this made of?

Next puzzle: all of this runs on a battery. What does a battery push around, and why does one broken lamp switch off a whole string of them?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **Speed = frequency × wavelength.** The source sets the frequency, the material sets the speed. In another material, only the frequency stays.
- **Pitch** is how often, **loudness** is how far. One octave up is twice the frequency. Twice the height takes 4 times the energy.
- **Waves add up**, height by height and with their signs. In step they help each other, half a wave off they cancel. Then each one runs on.
- **Canceling a sound** takes its upside-down copy, equally high and on time. Late by more than a sixth of a wave, it gets louder.
- **Any sound is a sum of pure tones.** Multiply by a tone and add up, and you see how much of it is in there. Take the whole wave away to remove it.
- **Radio, light and X-rays** are one kind of wave. They need no material, and run at 300,000,000 m/s in empty space.
- **Claim, evidence, fix, test.** Change one thing, and compare each sound with itself.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Waves](https://openstax.org/books/college-physics-2e/pages/16-introduction-to-oscillatory-motion-and-waves) in College Physics 2e by OpenStax, a free textbook with many more problems.
