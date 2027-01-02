---
slug: light-comes-in-packets
title: Light comes in packets
objectives:
- Predict whether light of a color can knock electrons loose
- Tell apart what brighter light changes and what bluer light changes
- Work out how much energy an electron has left
concepts:
- light-packets
exercises:
- key: enough-or-not
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a packet brings 3 units, and an electron needs 2 to get out.'
  - It gets out and keeps 1.
  - With packets of 1.5, none gets out. Two small packets practically never hit the same electron at once.
  parts:
  - kind: number
    ask: How many eV does the electron have left once it’s out?
    right: 0.7
    slips:
    - t: 4.9
      note: Getting out costs something.
    - t: 2.8
      note: It has to pay 2.1 to get out.
    reply: 2.8 − 2.1.
  - kind: choice
    ask: You make the blue light 10 times as bright. What changes?
    right:
    - 10 times as many electrons, each with 0.7 eV
    wrong:
    - t: Just as many electrons, each with 7 eV
      note: Each still gets only one photon.
    - t: 10 times as many electrons, each with 7 eV
      note: More photons, but each brings the same.
    reply: Brighter means more photons, not bigger ones.
  prompt: In a metal called cesium, an electron needs 2.1 eV to get out. Light comes in packets, called photons.
    In blue light, each one brings 2.8 eV. One electron takes one photon. (An eV is what an electron gets from 1
    volt.)
  reference_answer: The color decides what each electron gets. The brightness decides how many get it.
  difficulty: 2
- key: enough-or-not-2
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a packet brings 3 units, and an electron needs 2 to get out.'
  - It gets out and keeps 1.
  - With packets of 1.5, none gets out. Two small packets practically never hit the same electron at once.
  parts:
  - kind: number
    ask: How many eV is each photon short?
    right: 0.3
    slips:
    - t: 3.9
      note: Subtract.
    reply: 2.1 − 1.8.
  - kind: choice
    ask: You wait for an hour. How many electrons get out?
    right:
    - None
    wrong:
    - t: A few, they save up energy
      note: What they get turns into warmth at once.
    - t: Very many, the lamp is bright
      note: Many photons, but each one is too small.
    reply: An electron can’t save up photons.
  prompt: A very bright red lamp shines on cesium. Each red photon brings 1.8 eV. An electron needs 2.1 eV to get
    out.
  reference_answer: If light were only a wave, it would just have to shake for long enough. It doesn’t work that
    way.
  difficulty: 2
  case_of: enough-or-not
- key: enough-or-not-3
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: a packet brings 3 units, and an electron needs 2 to get out.'
  - It gets out and keeps 1.
  - With packets of 1.5, none gets out. Two small packets practically never hit the same electron at once.
  parts:
  - kind: choice
    ask: Which of them can the camera see?
    right:
    - Only the remote control
    wrong:
    - t: Both of them, infrared is infrared
      note: 0.1 is far below 1.1.
    - t: Neither, infrared is invisible
      note: For your eye. The chip only needs 1.1 eV.
    reply: 1.3 is enough, 0.1 isn’t.
  - kind: number
    ask: How many eV are left over from a photon of the remote?
    right: 0.2
    slips:
    - t: 1.3
      note: 1.1 of it is used up.
    reply: 1.3 − 1.1.
  prompt: A camera chip is made of silicon. There, 1.1 eV is enough to set an electron free. Infrared from a remote
    control brings 1.3 eV, the glow of your hand only 0.1 eV.
  reference_answer: That’s why many phone cameras show a remote blinking. To see warm hands, you need a different
    chip.
  difficulty: 2
  case_of: enough-or-not
- key: count-the-photons
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 units of energy in packets of 2. That’s 5 packets.'
  - In packets of 4, it’s only 2 and a half.
  - 'Same energy, bluer light: fewer, bigger packets.'
  parts:
  - kind: number
    ask: How many billion does the ultraviolet lamp send in that moment?
    right: 3
    slips:
    - t: 12
      note: Each of its photons costs twice as much.
    - t: 6
      note: Same energy, but bigger packets.
    reply: 6 × 2 ÷ 4.
  - kind: choice
    ask: Cesium needs 2.1 eV. Which lamp frees electrons?
    right:
    - The ultraviolet one
    wrong:
    - t: The red one, it sends more photons
      note: 2 eV aren’t enough, no matter how many.
    - t: Both, they give equally much energy
      note: What counts is the energy of each single photon.
    reply: 4 is more than 2.1.
  prompt: Two lamps give equally much energy in each second. The red one sends photons of 2 eV, the ultraviolet
    one photons of 4 eV. The red one sends 6 billion in a tiny moment.
  reference_answer: Half as many photons, but each one is enough.
  difficulty: 2
- key: count-the-photons-2
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 units of energy in packets of 2. That’s 5 packets.'
  - In packets of 4, it’s only 2 and a half.
  - 'Same energy, bluer light: fewer, bigger packets.'
  parts:
  - kind: number
    ask: How many eV of a green photon become heat?
    right: 1.3
    slips:
    - t: 1.1
      note: That’s what’s used.
    - t: 3.5
      note: Subtract.
    reply: 2.4 − 1.1.
  - kind: number
    ask: How many electrons does one green photon free?
    right: 1
    slips:
    - t: 2
      note: One photon, one electron. The rest becomes heat.
    reply: One for one.
  prompt: A solar cell of silicon needs 1.1 eV to free an electron. Whatever a photon brings on top becomes heat.
    A green photon brings 2.4 eV.
  reference_answer: More than half of a green photon is lost as heat. And photons below 1.1 eV just go through.
    So a simple cell gets at most about a third of the Sun’s energy.
  difficulty: 2
  case_of: count-the-photons
- key: count-the-photons-3
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 10 units of energy in packets of 2. That’s 5 packets.'
  - In packets of 4, it’s only 2 and a half.
  - 'Same energy, bluer light: fewer, bigger packets.'
  parts:
  - kind: choice
    ask: 20 photons jump by about 4 or 5. What do you see in the dark photo?
    right:
    - Grain, neighboring dots differ a lot
    wrong:
    - t: Nothing, 20 photons are too few
      note: They’re enough for a dark gray.
    - t: A blue tint, as the photons get bigger
      note: Less light means fewer, not bigger ones.
    reply: 4.5 out of 20 is more than a fifth.
  - kind: choice
    ask: By day it’s 20,000, and they jump by about 141. And now?
    right:
    - The picture is smooth
    wrong:
    - t: It’s even grainier, 141 is more
      note: 141 out of 20,000 is less than one percent.
    - t: It’s just as grainy
      note: Compare the shares.
    reply: 0.7% is invisible.
  prompt: At night, your phone’s camera gets only 20 photons for a dot, by day 20,000. The number jumps up and down
    by chance, by about its square root.
  reference_answer: Grain in dark photos isn’t a bad chip. It’s light itself, coming in packets.
  difficulty: 2
  case_of: count-the-photons
- key: brighter-or-bluer
  concept: light-packets
  kind: check
  dimension: application
  format: sort
  groups:
    Take bluer light:
    - Each electron should fly out faster
    - So far, none comes out at all
    Take brighter light:
    - More electrons should come out
    - The current should double
  replies:
  - piece: So far, none comes out at all
    note: Each photon is too small. More of them won’t help.
  prompt: Light knocks electrons out of a metal. What do you have to change?
  reference_answer: 'Bluer: each gets more. Brighter: more get some.'
  difficulty: 2
- key: brighter-or-bluer-2
  concept: light-packets
  kind: check
  dimension: application
  format: sort
  groups:
    Only ultraviolet or more:
    - Burn your skin, 3.5 eV and up
    - Free an electron from zinc, 4 eV
    Visible is enough:
    - Free an electron from cesium, 2.1 eV
    - Free an electron in silicon, 1.1 eV
  replies:
  - piece: Burn your skin, 3.5 eV and up
    note: It takes one big enough hit to break a molecule.
  prompt: Ultraviolet photons bring 4 eV, visible ones 1.7 to 3.1, infrared ones less than 1.7. Which photon can
    do it?
  reference_answer: No red lamp gives you sunburn, however bright. It only gets hot.
  difficulty: 2
  case_of: brighter-or-bluer
- key: brighter-or-bluer-3
  concept: light-packets
  kind: check
  dimension: application
  format: sort
  groups:
    Shows the wave:
    - Two beams cancel each other in some places
    - Light bends around a fine wire
    Shows the packets:
    - Dim blue light frees electrons at once
    - In the dark, a camera counts single hits
  replies:
  - piece: Dim blue light frees electrons at once
    note: A weak wave would have to shake for a long time first.
  prompt: 'Light as a wave, or light as packets: what shows which?'
  reference_answer: Light does both. It travels like a wave and arrives in packets.
  difficulty: 2
  case_of: brighter-or-bluer
- key: photon-to-picture
  concept: light-packets
  kind: check
  dimension: application
  format: order
  items:
  - A photon hits the silicon
  - It disappears and sets one electron free
  - A tiny trap collects the electrons
  - Their charge is measured
  - The number says how bright the dot is
  decoys:
  - The photon gets stored in the silicon
  replies:
  - piece: The photon gets stored in the silicon
    note: It’s gone. Only its energy is still there.
  - piece: Their charge is measured
    before: A tiny trap collects the electrons
    note: Collect first, then count.
  prompt: How does light become a dot in your photo? One piece doesn’t belong.
  reference_answer: Your camera counts electrons, and each one is a photon that arrived.
  difficulty: 2
- key: photon-to-picture-2
  concept: light-packets
  kind: check
  dimension: application
  format: order
  items:
  - Infrared
  - Red
  - Green
  - Blue
  - Ultraviolet
  decoys:
  - Bright white
  replies:
  - piece: Bright white
    note: White is a mixture, and bright only means many photons.
  - piece: Blue
    before: Red
    note: Blue has the higher frequency.
  prompt: Put the colors in order, the smallest photons first. One piece doesn’t belong.
  reference_answer: Higher frequency, bigger photons.
  difficulty: 2
  case_of: photon-to-picture
- key: photon-to-picture-3
  concept: light-packets
  kind: check
  dimension: application
  format: order
  items:
  - Light on metal knocks electrons out
  - Bright red light doesn’t do it, dim blue light does
  - A wave alone can’t explain that
  - 'Einstein says: light arrives in packets'
  - Careful measurements prove him right
  decoys:
  - Somebody sees a packet under a microscope
  replies:
  - piece: Somebody sees a packet under a microscope
    note: Nobody has seen one. They were counted.
  - piece: 'Einstein says: light arrives in packets'
    before: A wave alone can’t explain that
    note: First came the riddle.
  prompt: How did people find out that light comes in packets? One piece doesn’t belong.
  reference_answer: 1905 was the idea, 1915 the proof, 1921 the Nobel Prize.
  difficulty: 2
  case_of: photon-to-picture
- key: true-for-packets
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “brighter light has bigger photons.”'
  - A photon’s energy goes with the frequency, so with the color.
  - Brighter light of the same color has more photons, all equally big. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Each electron takes one photon at a time.
    inOrder:
    - Yes, always
    - Not always
    reply: Ten small coins don’t help if the machine only takes one.
  - kind: choice
    ask: What does help?
    right:
    - Light of a higher frequency
    wrong:
    - t: Light that shines for longer
      note: Nothing gets saved up.
    - t: A bigger piece of metal
      note: Each electron in it needs as much as before.
    reply: Then each single photon is big enough.
  prompt: '**Claim:** if red light is too weak to free electrons, you just need a stronger red lamp.'
  reference_answer: More isn’t bigger.
  difficulty: 2
- key: true-for-packets-2
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “brighter light has bigger photons.”'
  - A photon’s energy goes with the frequency, so with the color.
  - Brighter light of the same color has more photons, all equally big. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: You can’t even see ultraviolet.
    inOrder:
    - Yes, always
    - Not always
    reply: A weak UV lamp burns you, a strong red one doesn’t.
  - kind: choice
    ask: What makes the difference?
    right:
    - What each single photon can break
    wrong:
    - t: How many photons come in a second
      note: The red lamp has far more of them.
    - t: How fast the photons are
      note: All light is equally fast.
    reply: Molecules in your skin need about 3.5 eV.
  prompt: '**Claim:** ultraviolet is more dangerous than red light because it’s brighter.'
  reference_answer: The radio waves of your phone bring less than a hundred-thousandth of an eV for each photon.
    They can warm you a tiny bit, but not break anything.
  difficulty: 2
  case_of: true-for-packets
- key: true-for-packets-3
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “brighter light has bigger photons.”'
  - A photon’s energy goes with the frequency, so with the color.
  - Brighter light of the same color has more photons, all equally big. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Red has about 430 trillion waves in a second and 1.8 eV.
    inOrder:
    - Yes, always
    - Not always
    reply: 860 trillion, that’s ultraviolet, has 3.6 eV.
  - kind: choice
    ask: And twice the wavelength?
    right:
    - Half the energy
    wrong:
    - t: Twice the energy
      note: Longer waves come less often.
    - t: The same energy
      note: Wavelength and frequency go together.
    reply: Longer wave, lower frequency, smaller photon.
  prompt: '**Claim:** twice the frequency means twice the energy for each photon.'
  reference_answer: Energy = frequency × a fixed number. It’s called Planck’s constant, and it’s tiny.
  difficulty: 2
  case_of: true-for-packets
- key: photon-code
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  code:
  - 'photons = [1.8, 2.5, 3.0]      # eV'
  - needed = 2.0
  - print([p - needed for p in photons if p > needed])
  solved:
  - 'A smaller one: photons [1, 3], and 2 are needed. Only 3 is enough: 3 − 2 = 1.'
  - Photons that are too small don’t count at all, not even together.
  - So never add up the photons first.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[0.5, 1.0]'
    wrong:
    - t: '[2.5, 3.0]'
      note: 2.0 gets subtracted.
    - t: '[-0.2, 0.5, 1.0]'
      note: Only photons above 2.0 count.
    reply: 1.8 isn’t enough. 2.5 and 3.0 leave 0.5 and 1.0.
  - kind: choice
    ask: You add a hundred more photons of 1.8. What changes?
    right:
    - Nothing
    wrong:
    - t: A hundred electrons come out
      note: Each one is too small.
    - t: One electron comes out with a lot of energy
      note: Photons don’t add up.
    reply: Not one of them is enough.
  prompt: Each electron takes one photon. Read the code before you run it.
  reference_answer: Too small is too small, a hundred times over.
  difficulty: 2
- key: photon-code-2
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  code:
  - nanometers = 400
  - print(1240 / nanometers)
  solved:
  - 'A smaller one: photons [1, 3], and 2 are needed. Only 3 is enough: 3 − 2 = 1.'
  - Photons that are too small don’t count at all, not even together.
  - So never add up the photons first.
  parts:
  - kind: number
    ask: What does it print?
    right: 3.1
    slips:
    - t: 1.55
      note: 'Look at the wavelength: it’s 400, not 800.'
    - t: 0.32
      note: Upside down.
    reply: 1240 ÷ 400.
  - kind: number
    ask: And for 800 nm, just beyond red?
    right: 1.55
    slips:
    - t: 6.2
      note: Longer waves have smaller photons.
    reply: Twice the wavelength, half the energy.
  prompt: A photon’s energy in eV is 1240 divided by its wavelength in nanometers. Read the code before you run
    it.
  reference_answer: 'Violet 3.1 eV, infrared 1.55 eV: in between lies everything you can see.'
  difficulty: 2
  case_of: photon-code
- key: photon-code-3
  concept: light-packets
  kind: check
  dimension: application
  format: steps
  code:
  - count, each, needed = 5, 1, 2
  - print(count * each > needed)
  solved:
  - 'A smaller one: photons [1, 3], and 2 are needed. Only 3 is enough: 3 − 2 = 1.'
  - Photons that are too small don’t count at all, not even together.
  - So never add up the photons first.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 'True'
    wrong:
    - t: 'False'
      note: That would be right, but look at what’s compared.
    - t: '5'
      note: A comparison gives True or False.
    reply: 5 × 1 is more than 2.
  - kind: choice
    ask: What’s wrong with the code?
    right:
    - It adds up the photons
    wrong:
    - t: It should be less than, not more than
      note: 'Enough means: at least as much.'
    - t: Nothing, 5 eV are enough
      note: Each electron gets only one of them.
    reply: 'Right is: each > needed.'
  prompt: Somebody works out if a lamp frees electrons. 5 photons of 1 eV each hit, 2 eV are needed. Read the code
    before you run it.
  reference_answer: Each electron takes one photon. 1 eV isn’t enough, so it’s False.
  difficulty: 2
  case_of: photon-code
- key: packet-recall-1
  concept: light-packets
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Dim violet light frees electrons from a metal, and a dazzling yellow lamp doesn’t.
  reference_answer: One electron, one photon.
  difficulty: 1
  text: Each violet photon brings {{more}} energy. The yellow lamp sends {{many}} photons, but each of them is {{too
    small}}.
  decoys:
  - less
  - few
  - too fast
- key: packet-recall-2
  concept: light-packets
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: An electron needs 2.3 eV to get out of a metal. A photon brings 3.1 eV. How many eV does the electron
    keep?
  reference_answer: 3.1 − 2.3.
  difficulty: 1
  answer: 0.8
  tolerance: 0
  unit: eV
- key: packet-recall-3
  concept: light-packets
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You turn up a blue lamp that already frees electrons.
  reference_answer: Brightness is the number, color is the size.
  difficulty: 1
  text: Now {{more}} electrons come out. Each has {{as much}} energy as before. To give each one more, you need
    light with a higher {{frequency}}.
  decoys:
  - fewer
  - twice as much
  - brightness
- key: packet-apply-1
  concept: light-packets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A solar cell needs 1.1 eV for each electron. How many of these photons can it use: 0.9 eV, 1.2 eV, 1.8
    eV, 0.5 eV, 2.7 eV?'
  reference_answer: 1.2, 1.8 and 2.7.
  difficulty: 2
  answer: 3
  tolerance: 0
- key: packet-apply-2
  concept: light-packets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A blue LED makes one photon from each electron. Its light has a wavelength of 440 nm, and a photon’s energy
    in eV is 1240 ÷ nanometers. How many volts does the LED need at the least? Round to one decimal.
  reference_answer: 1240 ÷ 440 = 2.8 eV, and an electron gets that from 2.8 V.
  difficulty: 3
  answer: 2.8
  tolerance: 0.06
  unit: V
- key: packet-distinguish-1
  concept: light-packets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You shine light on a metal and measure the current. What tells you about the color, what about the brightness?
  reference_answer: 'How much each one has: color. How many there are: brightness.'
  difficulty: 3
  groups:
    About the color:
    - There’s no current, however long you wait
    - Each electron comes out faster than before
    About the brightness:
    - The current is twice as big as before
    - Twice as many electrons come out each second
  replies:
  - piece: There’s no current, however long you wait
    note: The photons are too small.
- key: packet-transfer-1
  concept: light-packets
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A candy machine takes only a 2-dollar coin, one for each candy. Somebody throws in a hundred 1-dollar
    coins. What happens?
  reference_answer: Like red photons on cesium.
  difficulty: 3
  options:
  - text: Nothing comes out
    correct: true
  - text: 50 candies come out
    note: It doesn’t add up coins.
  - text: One candy comes out, and 98 dollars back
    note: No coin is big enough.
- key: packet-transfer-2
  concept: light-packets
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Old paintings fade in the light. A museum wants to keep its rooms bright. What helps most?
  reference_answer: Only big photons break the molecules of the paint.
  difficulty: 3
  options:
  - text: Glass that holds back violet and ultraviolet
    correct: true
  - text: Lamps that are on for twice as long, but half as bright
    note: That’s just as many photons.
  - text: Lamps with the same light from farther away, but more of them
    note: The same photons arrive.
- key: packet-connect-1
  concept: light-packets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 7 photons of 3 eV hit a metal that needs 2 eV. How much energy do all electrons have together? It should
    be 7. The code prints 19. Fix the wrong line.
  reference_answer: 'Each one pays for itself: 7 × 1 eV.'
  difficulty: 3
  code: true
  lines:
  - count, each, needed = 7, 3, 2
  - left = count * each - needed
  - print(left)
  wrong: 1
  fix: left = count * (each - needed)
  decoys:
  - left = count * each
  - left = count - needed
  replies:
  - piece: left = count * each
    note: Getting out costs each of them 2 eV.
  - piece: left = count - needed
    note: Those are photons minus eV.
---

## Bright red or dim blue? {#color}
<!-- locator: Idea 1 -->
<!-- concept: light-packets -->
<!-- short -->

For a hundred years, all was clear: light is a wave. You’ve seen it yourself, it adds up and cancels. Then somebody shone light on metal, and it didn’t add up anymore.

<!-- figure: 1 -->

### Change the color

<!-- figure: 2 -->

### Why not red?

<!-- figure: 3 -->

<!-- task: enough-or-not -->

<!-- task: photon-to-picture -->

## And if it gets brighter? {#bright}
<!-- locator: Idea 2 -->
<!-- concept: light-packets -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: brighter-or-bluer -->

<!-- task: count-the-photons -->

<!-- task: true-for-packets -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: light-packets -->
<!-- short -->

<!-- task: photon-code -->

### Tell a friend
Light arrives in packets. Blue ones are big, red ones are small. An electron takes one packet, so a dim blue lamp can do what the brightest red one can’t. Brighter only means more packets.

Next puzzle: a red neon sign gives off only certain sizes of packets. Why those, and none in between?

## So is light a wave or not? {#full-both}
<!-- locator: Full text -->

Both, depending on what you ask. While light is on its way, it behaves like a wave: it bends around a wire, and two beams can cancel. When it arrives, it does so in packets: here a hit, there a hit.

Send single photons through two slits, one in each second. Each one makes one dot. After thousands of dots, you see the stripes of a wave. So the wave tells you where a photon is likely to arrive.

Nobody has a simple picture for that. But the rules are exact, and your camera, lasers and solar cells all run on them.

## How big is a photon? {#full-size}
<!-- locator: Full text -->

**energy = h × frequency.** h is Planck’s constant. In handy units: energy in eV = 1240 ÷ wavelength in nanometers.

- A radio photon at 1 GHz: 0.000004 eV
- The warmth of your hand: 0.1 eV
- Red to violet light: 1.7 to 3.1 eV
- Ultraviolet that burns you: from about 3.5 eV
- X-rays: thousands of eV

A reading lamp sends out about 10 billion billion photons in a second. That’s why you never notice the packets.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Photoelectric Effect](https://openstax.org/books/college-physics-2e/pages/29-2-the-photoelectric-effect) and [Photon Energies and the Electromagnetic Spectrum](https://openstax.org/books/college-physics-2e/pages/29-3-photon-energies-and-the-electromagnetic-spectrum) in College Physics 2e by OpenStax, a free textbook.
