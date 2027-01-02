---
slug: atoms-have-energy-steps
title: Atoms have energy steps
objectives:
- Work out which colors an atom can give off
- Say what a gas is from the lines in its light
- Predict which photons an atom can swallow
concepts:
- energy-steps
exercises:
- key: which-colors
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: steps at 0 and 2 eV. Only one fall is possible: 2 eV. So there’s one color.'
  - 'With a third step at 5: 5 to 2 is 3, 5 to 0 is 5, and 2 to 0 is 2. Three colors.'
  - Nothing in between can come out.
  parts:
  - kind: number
    ask: How many different photons can it send?
    right: 3
    slips:
    - t: 2
      note: 3 to 2, 3 to 0, and 2 to 0.
    - t: 6
      note: Only falls send light. Climbing takes some.
    reply: 3.0 − 2.0, 3.0 − 0 and 2.0 − 0.
  - kind: number
    ask: What’s the smallest one, in eV?
    right: 1
    slips:
    - t: 2
      note: From 3.0 to 2.0 it’s less.
    - t: 3
      note: That’s the biggest.
    reply: From 3.0 to 2.0.
  prompt: An atom has steps at 0, 2.0 and 3.0 eV. Its electron can only stand on a step. When it falls, it sends
    one photon with the difference.
  reference_answer: '1, 2 and 3 eV: one in the infrared, one orange-red, one violet.'
  difficulty: 2
- key: which-colors-2
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: steps at 0 and 2 eV. Only one fall is possible: 2 eV. So there’s one color.'
  - 'With a third step at 5: 5 to 2 is 3, 5 to 0 is 5, and 2 to 0 is 2. Three colors.'
  - Nothing in between can come out.
  parts:
  - kind: number
    ask: The electron falls from −1.5 to −3.4. How many eV does the photon have?
    right: 1.9
    slips:
    - t: 4.9
      note: 'Subtract: how far is it from one to the other?'
    - t: -1.9
      note: The photon takes energy along, so it’s a plus.
    reply: 3.4 − 1.5.
  - kind: choice
    ask: Visible light goes from 1.7 to 3.1 eV. What do you see?
    right:
    - Red light
    wrong:
    - t: Blue light
      note: Blue would be about 2.8 eV.
    - t: Nothing, it’s infrared
      note: Infrared is below 1.7.
    reply: 1.9 eV is just above the lower end.
  prompt: In hydrogen, steps lie at −3.4 eV, −1.5 eV and −0.85 eV. Below zero, because the electron is bound.
  reference_answer: This red line is in the light of nearly every star. It’s the red in pictures of glowing gas
    clouds.
  difficulty: 2
  case_of: which-colors
- key: which-colors-3
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: steps at 0 and 2 eV. Only one fall is possible: 2 eV. So there’s one color.'
  - 'With a third step at 5: 5 to 2 is 3, 5 to 0 is 5, and 2 to 0 is 2. Three colors.'
  - Nothing in between can come out.
  parts:
  - kind: choice
    ask: In how many ways can it get down to 0?
    right:
    - 'In two: with a stop or not'
    wrong:
    - t: 'In one: directly to 0'
      note: It may stop on the step in between.
    - t: In endlessly many, it slides
      note: It can only stand on steps.
    reply: 5 to 0, or 5 to 3 to 0.
  - kind: number
    ask: With a stop at 3, it sends two photons. How many eV do they have together?
    right: 5
    slips:
    - t: 2
      note: That’s only the first one.
    - t: 8
      note: 2 and 3.
    reply: 2 + 3.
  prompt: An electron sits on a step of 5 eV. Below it, there are steps at 3 eV and at 0.
  reference_answer: Whichever way it takes, the sum is the same. Energy doesn’t get lost.
  difficulty: 2
  case_of: which-colors
- key: in-and-out
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: steps at 0 and 2 eV. A photon of 2 eV gets swallowed.'
  - One of 1.9 doesn’t fit, one of 2.1 doesn’t either.
  - So gas is clear for most colors, and dark for a few.
  parts:
  - kind: number
    ask: Which photons get swallowed, in eV?
    right: 2.1
    slips:
    - t: 1.1
      note: Nobody stands on 2.1. All of them are at the bottom.
    - t: 3.2
      note: The light only goes up to 3.1.
    reply: From 0 to 2.1.
  - kind: choice
    ask: What does the rainbow look like behind the gas?
    right:
    - One dark line in the yellow
    wrong:
    - t: Only one bright yellow line
      note: The other colors get through.
    - t: All colors a bit darker
      note: Only photons that fit get caught.
    reply: 2.1 eV is yellow. It’s missing.
  prompt: 'Cold gas: its electrons stand on the lowest step, at 0. The next steps lie at 2.1 and 3.2 eV. White light
    goes through, with all photons from 1.7 to 3.1 eV.'
  reference_answer: Swallowed photons come out again, but in all directions. So they’re missing in yours.
  difficulty: 2
- key: in-and-out-2
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: steps at 0 and 2 eV. A photon of 2 eV gets swallowed.'
  - One of 1.9 doesn’t fit, one of 2.1 doesn’t either.
  - So gas is clear for most colors, and dark for a few.
  parts:
  - kind: choice
    ask: Is gas A in the lamp?
    right:
    - Most likely, both lines fit
    wrong:
    - t: No, there’s an extra line at 2.8
      note: That may come from another gas.
    - t: You can’t tell from lines
      note: Lines are like a fingerprint.
    reply: 2.0 and 2.3 are both there.
  - kind: choice
    ask: Is gas B in it?
    right:
    - No, its line at 1.8 is missing
    wrong:
    - t: Yes, its line at 2.8 is there
      note: One match isn’t enough. Where’s 1.8?
    - t: Yes, something has to make the 2.8
      note: Maybe a third gas.
    reply: All of its lines would have to be there.
  prompt: In the light of a lamp, you find lines at 2.0, 2.3 and 2.8 eV. Gas A has lines at 2.0 and 2.3. Gas B has
    one at 2.8 and one at 1.8.
  reference_answer: Somebody else makes the 2.8. One line is a hint, a whole pattern is a proof.
  difficulty: 2
  case_of: in-and-out
- key: in-and-out-3
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: steps at 0 and 2 eV. A photon of 2 eV gets swallowed.'
  - One of 1.9 doesn’t fit, one of 2.1 doesn’t either.
  - So gas is clear for most colors, and dark for a few.
  parts:
  - kind: choice
    ask: What happens?
    right:
    - The electron flies off
    wrong:
    - t: It climbs to a step at +1.4
      note: Above 0, there are no steps.
    - t: Nothing, 15 fits no step
      note: Above 13.6, anything fits.
    reply: More than 13.6 is enough to get free.
  - kind: number
    ask: How many eV does it have left?
    right: 1.4
    slips:
    - t: 28.6
      note: Getting free costs 13.6.
    - t: 15
      note: 13.6 of it gets used.
    reply: 15 − 13.6.
  prompt: An electron stands on the lowest step, at −13.6 eV. At 0 it’s free. A photon of 15 eV hits.
  reference_answer: Bound electrons have steps. Free ones can have any energy.
  difficulty: 2
  case_of: in-and-out
- key: lines-or-rainbow
  concept: energy-steps
  kind: check
  dimension: application
  format: sort
  groups:
    All colors:
    - A glowing piece of iron
    - The hot, dense inside of the Sun
    A few lines:
    - A neon sign
    - A gas flame with a bit of salt in it
  replies:
  - piece: A gas flame with a bit of salt in it
    note: Salt contains sodium, and it gives off a strong yellow.
  prompt: You look at light through a prism. All colors, or just a few lines?
  reference_answer: In a thin gas, each atom is on its own, with its own steps. Packed together, the steps smear
    into bands.
  difficulty: 2
- key: lines-or-rainbow-2
  concept: energy-steps
  kind: check
  dimension: application
  format: sort
  groups:
    An electron falls down a step:
    - A neon tube glows
    - A laser pointer sends red light
    An electron climbs a step:
    - Cold gas swallows one color
    - A leaf swallows red light
  replies:
  - piece: A leaf swallows red light
    note: And blue. The green is left over, so you see it.
  prompt: What makes each of these?
  reference_answer: 'Down: a photon comes out. Up: a photon goes in.'
  difficulty: 2
  case_of: lines-or-rainbow
- key: lines-or-rainbow-3
  concept: energy-steps
  kind: check
  dimension: application
  format: sort
  groups:
    Gets swallowed:
    - 2 eV
    - 5 eV
    Goes through:
    - 3 eV
    - 4 eV
  replies:
  - piece: 3 eV
    note: It fits between 2 and 5, but the electron is at 0.
  prompt: An atom has its steps at 0, 2 and 5 eV. The electron is on the lowest one. Which photon gets swallowed?
  reference_answer: From the bottom, only 2 and 5 fit. 3 eV would fit from 2 to 5, but nobody’s there.
  difficulty: 2
  case_of: lines-or-rainbow
- key: neon-glows
  concept: energy-steps
  kind: check
  dimension: application
  format: order
  items:
  - A high voltage pulls electrons through the tube
  - One hits a neon atom
  - An electron in the atom gets lifted up a step
  - It falls back down
  - A photon takes the difference along
  decoys:
  - The glass of the tube is heated until it glows
  replies:
  - piece: The glass of the tube is heated until it glows
    note: The tube stays nearly cool. The gas shines, not the glass.
  - piece: It falls back down
    before: An electron in the atom gets lifted up a step
    note: It has to be up first.
  prompt: How does a neon tube make its red light? One piece doesn’t belong.
  reference_answer: The size of the step decides the color.
  difficulty: 2
- key: neon-glows-2
  concept: energy-steps
  kind: check
  dimension: application
  format: order
  items:
  - Light comes out of the hot inside
  - Cooler gas outside swallows a few colors
  - On Earth, a prism spreads the light out
  - You see dark lines
  - You compare them with gases in the lab
  decoys:
  - A probe brings back a piece of the star
  replies:
  - piece: A probe brings back a piece of the star
    note: Nobody has ever been there. Light is enough.
  - piece: You see dark lines
    before: On Earth, a prism spreads the light out
    note: In the mixture, you don’t notice them.
  prompt: How do you find out what a star is made of? One piece doesn’t belong.
  reference_answer: In 1868, a line was found in the Sun’s light that fit no known gas. It was helium, found on
    Earth only later.
  difficulty: 2
  case_of: neon-glows
- key: neon-glows-3
  concept: energy-steps
  kind: check
  dimension: application
  format: order
  items:
  - Radio waves shine on cesium atoms
  - Only at just the right frequency do they change their step
  - The clock counts how many do
  - It corrects the frequency until it’s the most
  - 'It counts 9,192,631,770 waves: one second'
  decoys:
  - A pendulum gives the beat
  replies:
  - piece: A pendulum gives the beat
    note: No two pendulums are alike. Atoms are.
  - piece: The clock counts how many do
    before: Only at just the right frequency do they change their step
    note: They have to change first, then you can count.
  prompt: How does an atomic clock keep its time? One piece doesn’t belong.
  reference_answer: Each cesium atom has the same step, anywhere in the universe. No clock could ask for more.
  difficulty: 2
  case_of: neon-glows
- key: true-for-steps
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hotter neon tube gives off other colors.”'
  - The steps belong to the atom. Heat doesn’t move them.
  - More electrons fall, so it’s brighter, with the same lines. The claim breaks.
  parts:
  - kind: choice
    ask: Can it?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What would the light look like through a prism?
    inOrder:
    - Yes, always
    - Not always
    reply: Then you’d see all colors, not a few lines.
  - kind: choice
    ask: What’s a better picture than a slope?
    right:
    - A ladder with uneven steps
    wrong:
    - t: A slide with a smooth floor
      note: That’s a slope as well.
    - t: A lake that’s sometimes higher
      note: It can have any height, too.
    reply: Standing between two rungs isn’t possible.
  prompt: '**Claim:** an electron can have any energy in an atom, just as a ball can lie anywhere on a slope.'
  reference_answer: The lines tell you that there are only certain steps.
  difficulty: 2
- key: true-for-steps-2
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hotter neon tube gives off other colors.”'
  - The steps belong to the atom. Heat doesn’t move them.
  - More electrons fall, so it’s brighter, with the same lines. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: What would we see in distant stars if it didn’t?
    inOrder:
    - Yes, always
    - Not always
    reply: The same pattern of lines, everywhere we look.
  - kind: choice
    ask: In distant galaxies, all lines are shifted toward red by the same factor. Did the atoms change?
    right:
    - No, their waves got stretched
    wrong:
    - t: Yes, old atoms have smaller steps
      note: Then the pattern would change, not just stretch.
    - t: Yes, there it’s a different gas
      note: No other gas has this pattern.
    reply: Same pattern, only longer waves.
  prompt: '**Claim:** all hydrogen atoms in the universe have the same steps.'
  reference_answer: That’s how we know that the universe is growing.
  difficulty: 2
  case_of: true-for-steps
- key: true-for-steps-3
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “a hotter neon tube gives off other colors.”'
  - The steps belong to the atom. Heat doesn’t move them.
  - More electrons fall, so it’s brighter, with the same lines. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Many red LEDs are clear as glass when they’re off.
    inOrder:
    - Yes, always
    - Not always
    reply: The light is red from the start.
  - kind: choice
    ask: What sets its color?
    right:
    - How far the electron falls
    wrong:
    - t: How many volts you put on it
      note: More volts, more current, the same color.
    - t: How hot it gets
      note: It stays cool. A glowing wire is another story.
    reply: In each material, that gap has a certain size.
  prompt: '**Claim:** an LED glows red because it has a red cover.'
  reference_answer: In an LED, electrons fall at the border between n and p. A gap of 1.9 eV is red, one of 2.8
    eV is blue.
  difficulty: 2
  case_of: true-for-steps
- key: steps-code
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  code:
  - steps = [0, 1, 4]
  - print(sorted(hi - lo for hi in steps for lo in steps
  - '             if hi > lo))'
  solved:
  - 'A smaller one: steps [0, 3]. Only 3 − 0 = 3 comes out.'
  - 'The code takes each pair once: a higher one and a lower one.'
  - Steps in between don’t make photons of their own. Only pairs do.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - '[1, 3, 4]'
    wrong:
    - t: '[0, 1, 4]'
      note: Those are the steps. It’s about the differences.
    - t: '[1, 4]'
      note: 4 − 1 is missing.
    reply: 1 − 0, 4 − 1, 4 − 0.
  - kind: number
    ask: With a fourth step at 6, how many photons are there?
    right: 6
    slips:
    - t: 4
      note: The new one can fall to each of the three below it.
    - t: 9
      note: Each pair counts once.
    reply: 6 − 0, 6 − 1, 6 − 4 are new.
  prompt: All photons that an atom can send. Read the code before you run it.
  reference_answer: '3 steps: 3 pairs. 4 steps: 6 pairs. Real atoms have hundreds of lines.'
  difficulty: 2
- key: steps-code-2
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  code:
  - light = {1.9, 2.1, 2.5}
  - 'gases = {"helium": {2.1, 2.5}, "neon": {2.0, 2.5}}'
  - 'for name, lines in gases.items():'
  - '    if all(line in light for line in lines):'
  - '        print(name)'
  solved:
  - 'A smaller one: steps [0, 3]. Only 3 − 0 = 3 comes out.'
  - 'The code takes each pair once: a higher one and a lower one.'
  - Steps in between don’t make photons of their own. Only pairs do.
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - helium
    wrong:
    - t: neon
      note: Its 2.0 isn’t in the light.
    - t: helium neon
      note: Each of them has to have all of its lines in there.
    reply: 2.1 and 2.5 are both in there.
  - kind: choice
    ask: Somebody writes any instead of all. What happens?
    right:
    - Neon would count after one match
    wrong:
    - t: Nothing, it’s the same
      note: Neon’s 2.5 would be enough then.
    - t: Helium would no longer be found
      note: It has even two matches.
    reply: One line isn’t a fingerprint.
  prompt: Which gas is it? Read the code before you run it.
  reference_answer: All lines have to be there. One can be a coincidence.
  difficulty: 2
  case_of: steps-code
- key: steps-code-3
  concept: energy-steps
  kind: check
  dimension: application
  format: steps
  code:
  - 'def step(n):'
  - '    return -13.6 / (n * n)'
  - print(round(step(2) - step(1), 1))
  solved:
  - 'A smaller one: steps [0, 3]. Only 3 − 0 = 3 comes out.'
  - 'The code takes each pair once: a higher one and a lower one.'
  - Steps in between don’t make photons of their own. Only pairs do.
  parts:
  - kind: number
    ask: What does it print?
    right: 10.2
    slips:
    - t: 6.8
      note: 'n × n: 4, not 2.'
    - t: -10.2
      note: Upper minus lower.
    reply: −3.4 − (−13.6).
  - kind: choice
    ask: Visible light ends at 3.1 eV. What do you see?
    right:
    - Nothing, it’s ultraviolet
    wrong:
    - t: Blue light
      note: Blue is about 2.8 eV.
    - t: Red light
      note: Red is about 1.9 eV.
    reply: 10.2 is far above 3.1.
  prompt: For hydrogen, step n lies at −13.6 ÷ (n × n). Read the code before you run it.
  reference_answer: Falls to the lowest step are ultraviolet. What you see of hydrogen are falls to step 2.
  difficulty: 2
  case_of: steps-code
- key: step-recall-1
  concept: energy-steps
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two electrons in the same kind of atom fall from the same step to the same lower one.
  reference_answer: Steps, not a slope.
  difficulty: 1
  text: Both photons have {{the same}} color. Their energy is the {{difference}} of the two steps. A photon of an
    energy in between {{never}} comes out.
  decoys:
  - a slightly different
  - sum
  - sometimes
- key: step-recall-2
  concept: energy-steps
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: An electron falls from a step at 4.7 eV to one at 2.1 eV. How many eV does its photon have?
  reference_answer: 4.7 − 2.1.
  difficulty: 1
  answer: 2.6
  tolerance: 0
  unit: eV
- key: step-recall-3
  concept: energy-steps
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: White light goes through a cool gas. Behind it, a prism shows a rainbow with a few dark lines.
  reference_answer: Swallowing and glowing use the same steps.
  difficulty: 1
  text: The missing photons lifted electrons {{up}} a step. The lines lie where the gas itself would {{glow}}. They
    tell you {{which gas}} it is.
  decoys:
  - down
  - be clear
  - how thick
- key: step-apply-1
  concept: energy-steps
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A laser material has steps at 0, 1.8 and 2.9 eV. The electron gets lifted to 2.9, drops to 1.8 as heat,
    and then sends light. How many eV does its photon have?
  reference_answer: 'From 1.8 to 0: red light.'
  difficulty: 2
  answer: 1.8
  tolerance: 0
  unit: eV
- key: step-apply-2
  concept: energy-steps
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many different photons can an atom with 5 steps send, if all differences are different?
  reference_answer: 4 + 3 + 2 + 1 pairs.
  difficulty: 3
  answer: 10
  tolerance: 0
- key: step-distinguish-1
  concept: energy-steps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You see light from space through a prism. What points to hot, dense matter, what to a thin glowing gas?
  reference_answer: Single atoms make lines. Packed ones make a rainbow.
  difficulty: 3
  groups:
    Hot and dense:
    - All colors without a gap
    - The colors shift toward blue when it gets hotter
    A thin glowing gas:
    - Three bright lines and nothing else
    - The same lines as from a tube in the lab
  replies:
  - piece: The colors shift toward blue when it gets hotter
    note: 'Like iron: red, yellow, white. Lines stay where they are.'
- key: step-transfer-1
  concept: energy-steps
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A piano can play 88 tones, a violin any tone in between. Which one is like an electron in an atom, and
    why?
  reference_answer: Keys, not a slide.
  difficulty: 3
  options:
  - text: The piano, only certain tones are possible
    correct: true
  - text: The violin, it can slide from one tone to the next
    note: An electron can’t stop in between.
  - text: The piano, it has more strings
    note: It’s not about how many.
- key: step-transfer-2
  concept: energy-steps
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A vending machine has snacks for 2 and for 5 dollars and gives no change. Which coin or bill does it take?
    What’s most like a cold gas?
  reference_answer: It has to fit exactly.
  difficulty: 3
  options:
  - text: Exactly 2 or exactly 5, all else falls through
    correct: true
  - text: Anything from 2 dollars up, the rest is lost
    note: Like a photon on metal, but not like an atom with steps.
  - text: All small coins, until it’s enough
    note: Photons aren’t collected.
- key: step-connect-1
  concept: energy-steps
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: An electron falls from −1.5 to −3.4 eV. What’s the wavelength in nm? It should be 653. The code prints
    −653. Fix the wrong line.
  reference_answer: '−1.5 − (−3.4) = 1.9 eV, and 1240 ÷ 1.9 = 653 nm: red.'
  difficulty: 3
  code: true
  lines:
  - upper, lower = -1.5, -3.4
  - photon = lower - upper
  - print(round(1240 / photon))
  wrong: 1
  fix: photon = upper - lower
  decoys:
  - photon = upper + lower
  - photon = lower
  replies:
  - piece: photon = upper + lower
    note: That’s −4.9. You need the difference.
  - piece: photon = lower
    note: The electron doesn’t fall from zero.
---

## A few thin lines {#lines}
<!-- locator: Idea 1 -->
<!-- concept: energy-steps -->
<!-- short -->

You know that light comes in packets. A glowing gas is very picky about them: it sends just a few sizes, always the same ones. What is it about the atoms?

<!-- figure: 1 -->

### Let it fall

<!-- figure: 2 -->

### Nothing in between

<!-- figure: 3 -->

<!-- task: which-colors -->

<!-- task: neon-glows -->

## And upward? {#up}
<!-- locator: Idea 2 -->
<!-- concept: energy-steps -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: lines-or-rainbow -->

<!-- task: in-and-out -->

<!-- task: true-for-steps -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: energy-steps -->
<!-- short -->

<!-- task: steps-code -->

### Tell a friend
In an atom, an electron can only stand on certain steps. If it falls, out comes a photon with exactly the difference. So each gas has its own lines, and from the light of a star you can tell what it’s made of.

Next puzzle: every cesium atom ticks the same, so it makes a perfect clock. Put two of those side by side, and fly one of them around the world. When it comes back, they no longer agree. Which one is wrong?

## Why only certain steps? {#full-why}
<!-- locator: Full text -->

Light is a wave that arrives in packets. In 1924, Louis de Broglie asked: what if electrons are like that, too? They are. An electron in an atom is a wave, bound around the nucleus.

Think of a guitar string. It’s held at both ends, so only certain waves fit: one hump, two humps, three. Nothing in between. An electron that’s held by an atom is the same: only certain waves fit, and each has its own energy.

Set free, it isn’t held anymore. Then any wave is possible, and any energy.

## From steps to your phone {#full-phone}
<!-- locator: Full text -->

Pack many atoms together, as in a crystal, and their steps split up and smear into wide bands. Between two bands, there’s a gap without any steps.

- **Silicon:** a gap of 1.1 eV. Light above that frees an electron: that’s a camera and a solar cell.
- **LED:** electrons fall across the gap. 1.9 eV is red, 2.8 eV is blue.
- **Metal:** no gap. Electrons can take any bit of energy, so they move freely.
- **Glass:** a gap of about 9 eV. Visible light is too small for that, so it just goes through.

So why copper conducts, silicon switches and glass is clear: all of it is steps.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bohr’s Theory of the Hydrogen Atom](https://openstax.org/books/college-physics-2e/pages/30-3-bohrs-theory-of-the-hydrogen-atom) and [Quantization of Energy](https://openstax.org/books/college-physics-2e/pages/29-1-quantization-of-energy) in College Physics 2e by OpenStax, a free textbook.
