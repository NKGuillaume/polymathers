---
slug: three-checks-for-a-broken-game
title: Three checks for a broken game
objectives:
- Find a bug without reading all the code
- Choose between units, energy and momentum
- Work out on paper what should have come out
concepts:
- energy-conservation
- momentum-conservation
exercises:
- key: take-stock
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg, 2 m up, at 2 m/s to the left.'
  - 'Energy: 20 J of height and 2 J of motion, so 22 J. The direction doesn’t matter.'
  - 'Momentum: 1 × (−2) = −2 kg·m/s. Here it does.'
  parts:
  - kind: number
    ask: All the energy of the two together, in J?
    right: 78
    reply: 'Height 60, motion 16 and 2: 78 J.'
    slips:
    - t: 76
      note: That’s Blob alone. The crate moves as well.
    - t: 18
      note: That’s the motion. Blob is up in the air, too.
    - t: 74
      note: Energy has no direction. Nothing gets a minus for going left.
  - kind: number
    ask: All their momentum together, in kg·m/s?
    right: 6
    reply: 8 − 2 = 6.
    slips:
    - t: 10
      note: The crate goes to the left, so it counts as minus.
    - t: 8
      note: That’s Blob alone.
    - t: -6
      note: Right size. Which way does the bigger part go?
  prompt: Blob (2 kg) flies to the right at 4 m/s, 3 m above the ice. Below it, a crate (1 kg) slides to the left
    at 2 m/s. Right is plus, heights count from the ice, g = 10 m/s².
  reference_answer: 'Energy: 60 + 16 + 2 = 78 J. Momentum: 2 × 4 − 1 × 2 = 6 kg·m/s.'
  difficulty: 2
- key: take-stock-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg, 2 m up, at 2 m/s to the left.'
  - 'Energy: 20 J of height and 2 J of motion, so 22 J. The direction doesn’t matter.'
  - 'Momentum: 1 × (−2) = −2 kg·m/s. Here it does.'
  parts:
  - kind: number
    ask: All the energy of the two together, in J?
    right: 76
    reply: 'Height 50, motion 18 and 8: 76 J.'
    slips:
    - t: 68
      note: That’s Blob alone. The crate moves as well.
    - t: 26
      note: That’s the motion. Blob is up in the air, too.
    - t: 60
      note: Energy has no direction. Nothing gets a minus for going left.
  - kind: number
    ask: All their momentum together, in kg·m/s?
    right: -2
    reply: 6 − 8 = −2.
    slips:
    - t: 14
      note: The crate goes to the left, so it counts as minus.
    - t: 6
      note: That’s Blob alone.
    - t: 2
      note: Right size. Which way does the bigger part go?
  prompt: Blob (1 kg) flies to the right at 6 m/s, 5 m above the ice. Below it, a crate (4 kg) slides to the left
    at 2 m/s. Right is plus, heights count from the ice, g = 10 m/s².
  reference_answer: 'Energy: 50 + 18 + 8 = 76 J. Momentum: 1 × 6 − 4 × 2 = −2 kg·m/s.'
  difficulty: 2
  case_of: take-stock
- key: take-stock-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 1 kg, 2 m up, at 2 m/s to the left.'
  - 'Energy: 20 J of height and 2 J of motion, so 22 J. The direction doesn’t matter.'
  - 'Momentum: 1 × (−2) = −2 kg·m/s. Here it does.'
  parts:
  - kind: number
    ask: All the energy of the two together, in J?
    right: 83
    reply: 'Height 40, motion 18 and 25: 83 J.'
    slips:
    - t: 58
      note: That’s Blob alone. The crate moves as well.
    - t: 43
      note: That’s the motion. Blob is up in the air, too.
    - t: 33
      note: Energy has no direction. Nothing gets a minus for going left.
  - kind: number
    ask: All their momentum together, in kg·m/s?
    right: 2
    reply: 12 − 10 = 2.
    slips:
    - t: 22
      note: The crate goes to the left, so it counts as minus.
    - t: 12
      note: That’s Blob alone.
    - t: -2
      note: Right size. Which way does the bigger part go?
  prompt: Blob (4 kg) flies to the right at 3 m/s, 1 m above the ice. Below it, a crate (2 kg) slides to the left
    at 5 m/s. Right is plus, heights count from the ice, g = 10 m/s².
  reference_answer: 'Energy: 40 + 18 + 25 = 83 J. Momentum: 4 × 3 − 2 × 5 = 2 kg·m/s.'
  difficulty: 2
  case_of: take-stock
- key: jump-lands-wrong
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'x = 200            # px, start'
  - 'side, t = 4, 1     # m/s, s'
  - land = x + side * t
  - 'print(land)        # 204'
  solved:
  - 'A smaller one: start at 100 px, and walk 2 m. 1 m is 50 px.'
  - 100 + 2 is pixels plus meters, so 102 has no meaning.
  - '2 m are 100 px: 100 + 100 = 200.'
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: Blob has just as much energy as it should. Only the spot on the screen is wrong.
    - t: Add up the momentum
      note: Nothing crashes here. Look at what gets added to what.
    reply: 'Pixels plus meters: that sum has no meaning.'
    inOrder:
    - Check the units of each line
    - Add up the energy
    - Add up the momentum
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 only hold what you know. Where do px and m meet?
    reply: x is in px, and side × t is in meters.
  - kind: fix
    ask: Fix it.
    text: land = x + {{side * t * 50}}
    tiles:
    - t: side * t / 50
      note: Now the jump covers less than a tenth of a pixel.
    - t: (side + t) * 50
      note: m/s plus s is another sum without a meaning.
    reply: '200 px + 200 px: Blob lands at 400.'
    typed:
    - land = x + 50 * side * t
    - land = side * t * 50 + x
    - land = x + 4 * 50
    slips:
    - t: land = (x + side * t) * 50
      note: Now the start gets multiplied as well, and it’s in px already.
  prompt: 'A player writes: “I jump to the right and land almost where I started!” In this game, places on the screen
    are in pixels (px), and 1 m is 50 px.'
  reference_answer: Turn everything into one unit before you add. 4 m are 200 px, so Blob lands at 400 px.
  difficulty: 3
- key: jump-lands-wrong-2
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'push, t = 300, 0.1   # N, s'
  - 'mass = 5             # kg'
  - 'up = push * t        # m/s?'
  - 'print(up)            # 30.0'
  solved:
  - 'A smaller one: start at 100 px, and walk 2 m. 1 m is 50 px.'
  - 100 + 2 is pixels plus meters, so 102 has no meaning.
  - '2 m are 100 px: 100 + 100 = 200.'
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: Legs add energy in every jump, so a big total proves nothing.
    - t: Add up the momentum
      note: The ground pushes from outside, so Blob’s momentum may change.
    reply: N × s is the same as kg·m/s. That’s a momentum, and `up` should be a velocity.
    inOrder:
    - Check the units of each line
    - Add up the energy
    - Add up the momentum
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are given. Which line says m/s and isn’t?
    reply: It gives a momentum and calls it a velocity.
  - kind: fix
    ask: Fix it.
    text: up = push * t / {{mass}}
    tiles:
    - t: '10'
      note: 3 m/s, for every blob. Who would notice how heavy it is?
    - t: t
      note: Then the time cancels, and 300 N are left. That’s a force.
    reply: Now a heavier blob leaves the ground more slowly.
    typed:
    - up = t * push / mass
    - up = push / mass * t
    slips:
    - t: up = push / mass
      note: That’s the acceleration. Now the time is missing.
  prompt: 'A tester writes: “The heavy blob jumps like a rocket and lands outside the map!” Its legs push with 300
    N more than it weighs, for 0.1 s.'
  reference_answer: 'Push × time is a momentum. Divided by the mass it’s a velocity: 30 ÷ 5 = 6 m/s.'
  difficulty: 3
  case_of: jump-lands-wrong
- key: jump-lands-wrong-3
  concept: unit-checking
  kind: check
  dimension: application
  format: steps
  code:
  - 'up = 8            # m/s'
  - 'g = 10            # m/s²'
  - 'top = up / g      # m?'
  - 'print(top)        # 0.8'
  solved:
  - 'A smaller one: start at 100 px, and walk 2 m. 1 m is 50 px.'
  - 100 + 2 is pixels plus meters, so 102 has no meaning.
  - '2 m are 100 px: 100 + 100 = 200.'
  parts:
  - kind: choice
    ask: Which check finds it without any numbers?
    right:
    - Check the units of each line
    wrong:
    - t: Add up the energy
      note: Energy gives you the right height, but only with numbers. Look at line 3 instead.
    - t: Add up the momentum
      note: The Earth pulls from outside all the time, so the momentum changes anyway.
    reply: m/s ÷ m/s² leaves seconds. A height is in meters.
    inOrder:
    - Check the units of each line
    - Add up the energy
    - Add up the momentum
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Cancel the units in line 3. What’s left?
    reply: It gives the time to the top, and calls it a height.
  - kind: fix
    ask: Fix it.
    text: top = {{up * up / (2 * g)}}
    tiles:
    - t: up * up / g
      note: The units fit now, but it’s twice too high. Units don’t see a 2.
    - t: up * g
      note: m²/s³ isn’t a height either.
    reply: 8 × 8 ÷ 20 = 3.2 m. The coin moves up there.
    typed:
    - top = up**2 / (2 * g)
    - top = up * up / 2 / g
    - top = up / 2 * up / g
    slips: []
  prompt: 'A tester writes: “The coin should hang at the top of the jump. Blob flies far above it and lands without
    it.”'
  reference_answer: A speed divided by g is a time. The height is up × up ÷ (2 × g) = 3.2 m.
  difficulty: 3
  case_of: jump-lands-wrong
- key: spring-gains-energy
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'def let_go(store, motion):'
  - '    return store, motion + store'
  - 'pad, blob = let_go(20, 0)   # J'
  - 'print(pad + blob)           # 40'
  solved:
  - 'A smaller one: a pad holds 5 J and gives them all to a ball.'
  - 'Before: 5 + 0. After: 0 + 5. Still 5 J.'
  - If the code ends with more, some line hands out joules without taking them from anybody.
  parts:
  - kind: number
    ask: 'By hand: what should the two have together afterward, in J?'
    right: 20
    reply: The pad gives 20 J, the blob gets 20 J. Still 20.
    slips:
    - t: 40
      note: That’s what the game says. Who gave the other 20 J?
    - t: 0
      note: Energy doesn’t disappear. The blob has it now.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 3 puts 20 J in. Line 4 only adds up. What comes back out of the pad?
    reply: The blob gets the 20 J, and the pad keeps them as well.
  - kind: fix
    ask: Fix it.
    text: '    return {{0}}, motion + store'
    tiles:
    - t: store / 2
      note: The pad would still keep 10 J that it gave away.
    - t: -store
      note: 'Now 20 J disappear: pad −20, blob 20.'
    reply: Pad 0 J, blob 20 J. Now every bounce gets up to 1 m, and never higher.
    typed:
    - '    return store - store, motion + store'
    slips:
    - t: '    return store - motion, store'
      note: Then the pad still keeps its 20 J.
  prompt: 'A tester writes: “I dropped a blob onto the spring pad and left the room. First it bounced up to 1 m,
    then 2 m, then 4 m!” When it first lands, all of its 20 J go into the pad. Then the pad lets go.'
  reference_answer: What one thing gives, it can’t keep. Once the pad is empty, the total stays at 20 J.
  difficulty: 3
- key: spring-gains-energy-2
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'k = 800                      # N/m'
  - 'length, squeeze = 0.5, 0.25  # m'
  - 'store = k * length**2 / 2    # J'
  - 'print(store)                 # 100.0'
  solved:
  - 'A smaller one: a pad holds 5 J and gives them all to a ball.'
  - 'Before: 5 + 0. After: 0 + 5. Still 5 J.'
  - If the code ends with more, some line hands out joules without taking them from anybody.
  parts:
  - kind: number
    ask: 'By hand: how much energy does the fall bring, in J?'
    right: 25
    reply: 2 × 10 × 1.25 = 25 J.
    slips:
    - t: 100
      note: That’s what the game stores. Start from mass × g × height.
    - t: 2.5
      note: You left out g.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Lines 1 and 2 are what you measured. Which line picks the wrong one?
    reply: It uses how long the spring is, not how far it’s squeezed.
  - kind: fix
    ask: Fix it.
    text: 'store = k * {{squeeze**2}} / 2    # J'
    tiles:
    - t: squeeze
      note: 'The units don’t fit now: N/m × m is a force.'
    - t: (length + squeeze)**2
      note: Even more. How far did the spring give way?
    reply: '800 × 0.25 × 0.25 ÷ 2 = 25 J: what the fall brought.'
    typed:
    - store = k * squeeze * squeeze / 2
    - store = k * squeeze**2 / 2
    - store = k / 2 * squeeze**2
    slips: []
  prompt: 'A tester writes: “Blob falls 1.25 m onto the pad, and the pad shoots it 5 m up!” Blob has 2 kg. The spring
    (k = 800 N/m) is 0.5 m long, and Blob squeezes it by 0.25 m. Take g = 10 m/s².'
  reference_answer: A spring stores ½ × k × squeeze × squeeze. That gives 25 J, just what the fall brought.
  difficulty: 3
  case_of: spring-gains-energy
- key: spring-gains-energy-3
  concept: energy-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'fall = 20             # J'
  - springs = [fall, fall]
  - 'up = sum(springs)     # J'
  - 'print(up)             # 40'
  solved:
  - 'A smaller one: a pad holds 5 J and gives them all to a ball.'
  - 'Before: 5 + 0. After: 0 + 5. Still 5 J.'
  - If the code ends with more, some line hands out joules without taking them from anybody.
  parts:
  - kind: number
    ask: 'By hand: how much energy does the fall bring, in J?'
    right: 20
    reply: 2 × 10 × 1 = 20 J.
    slips:
    - t: 40
      note: That’s what the game gives back. Start from mass × g × height.
    - t: 2
      note: You left out g.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Adding up in line 3 is fine. Was the energy there to hand out?
    reply: Each spring gets all 20 J, as if two blobs had landed.
  - kind: fix
    ask: Fix it.
    text: springs = [{{fall / 2, fall / 2}}]
    tiles:
    - t: fall, fall / 2
      note: One spring still gets everything, and the other one gets something on top.
    - t: fall * 2, fall * 2
      note: Now each spring gets twice what the fall brought.
    reply: 10 J for each spring. Together they give back 20 J, and that’s 1 m up.
    typed:
    - springs = [0.5 * fall, 0.5 * fall]
    slips: []
  prompt: 'A tester writes: “I fall 1 m onto the wide pad, and it throws me back up 2 m!” The wide pad has two equal
    springs side by side. Blob has 2 kg. Take g = 10 m/s².'
  reference_answer: Two springs share what the fall brings. Nobody may hand out the same joules twice.
  difficulty: 3
  case_of: spring-gains-energy
- key: crash-makes-motion
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'push = 6               # kg·m/s'
  - 'crate = 0 + push / 1   # m/s'
  - 'blob = 4 + push / 3    # m/s'
  - 'print(3 * blob + 1 * crate)  # 24.0'
  solved:
  - 'A smaller one: 1 kg at 2 m/s hits 1 kg at rest. In all: 2 kg·m/s.'
  - If the crate gets 2, the other one has to lose 2.
  - So what one line adds, another one has to take away.
  parts:
  - kind: number
    ask: 'By hand: the total momentum before the crash, in kg·m/s?'
    right: 12
    reply: 3 × 4 + 1 × 0 = 12.
    slips:
    - t: 16
      note: The crate stands still, so it brings nothing.
    - t: 24
      note: That’s what the game has afterward.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The crate gets pushed forward, and that’s right. What does it do to Blob?
    reply: The crate pushes Blob back. This line pushes it forward.
  prompt: 'A player writes: “I bumped into a crate, and it made me **faster**!” On smooth ice, Blob (3 kg, 4 m/s)
    hit a crate (1 kg) that stood still. In line 1, `push` is the momentum that the crate gets.'
  reference_answer: What the crate gains, Blob has to lose. 6 + 6 = 12 kg·m/s, as before.
  difficulty: 3
- key: crash-makes-motion-2
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'a, b = 0, 4        # m/s'
  - a = (a + b) / 2
  - b = (a + b) / 2
  - 'print(2 * a + 2 * b)  # 10.0'
  solved:
  - 'A smaller one: 1 kg at 2 m/s hits 1 kg at rest. In all: 2 kg·m/s.'
  - If the crate gets 2, the other one has to lose 2.
  - So what one line adds, another one has to take away.
  parts:
  - kind: number
    ask: 'By hand: the total momentum before the crash, in kg·m/s?'
    right: 8
    reply: 2 × 0 + 2 × 4 = 8.
    slips:
    - t: 16
      note: That’s the energy, in joules. Momentum is mass × velocity.
    - t: 10
      note: That’s what the game has afterward.
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: 'Line 2 is right: 2 m/s. What is `a` by the time it’s used again?'
    reply: Line 2 has changed `a`. Line 3 mixes the new a with the old b.
  prompt: 'A tester writes: “Two magnets snap together on the ice, and then they slide on too fast.” Each one has
    2 kg. Magnet a stood still, magnet b came at 4 m/s. Stuck together, they should share one velocity.'
  reference_answer: Work the shared velocity out once, from the old numbers, and give it to both.
  difficulty: 3
  case_of: crash-makes-motion
- key: crash-makes-motion-3
  concept: momentum-conservation
  kind: check
  dimension: application
  format: steps
  code:
  - 'def pick_up(m, v, c):'
  - '    return m + c, v'
  - m, v = pick_up(4, 5, 1)
  - 'print(m * v)          # 25'
  solved:
  - 'A smaller one: 1 kg at 2 m/s hits 1 kg at rest. In all: 2 kg·m/s.'
  - If the crate gets 2, the other one has to lose 2.
  - So what one line adds, another one has to take away.
  parts:
  - kind: number
    ask: 'By hand: the total momentum before it picks up the bar, in kg·m/s?'
    right: 20
    reply: 4 × 5 + 1 × 0 = 20.
    slips:
    - t: 25
      note: The bar lay still, so it brings nothing.
    - t: 50
      note: That’s the energy, in joules.
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: Line 3 puts in what you know, and line 4 multiplies. What comes back from `pick_up`?
    reply: 'More mass and the same velocity: that’s momentum from nothing.'
  prompt: 'A player writes: “I slide over the ice and pick up gold bars, and they don’t slow me down one bit!” Blob
    has 4 kg and slides at 5 m/s. The bar has 1 kg and lay still. In the code, m is Blob’s mass and c is the mass
    of the bar.'
  reference_answer: 'The same momentum for more mass means less velocity: 20 ÷ 5 = 4 m/s.'
  difficulty: 3
  case_of: crash-makes-motion
- key: which-check-first
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Units:
    - '`pull = mass + g`'
    - '`heat = rub + way`'
    Energy:
    - An empty swing goes higher and higher
    Momentum:
    - A crate at rest on smooth ice bursts, and all its pieces fly to the right
  replies:
  - piece: A crate at rest on smooth ice bursts, and all its pieces fly to the right
    note: It stood still, so the momentum of the pieces has to add up to 0.
  - piece: An empty swing goes higher and higher
    note: Nobody pushes it. Who pays for the height?
  prompt: You haven’t seen any code yet, only these. Which check do you start with?
  reference_answer: 'Two kinds of things in one sum: units. Higher without a push: energy. A crash or a burst: momentum.'
  difficulty: 2
- key: which-check-first-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Units:
    - '`energy = force / way`'
    Energy:
    - A stone that is let go at 2 m bounces back to 3 m
    - A marble climbs out of the bowl where it was let go
    Momentum:
    - Blob kicks a crate away on ice and isn’t slowed down at all
  replies:
  - piece: Blob kicks a crate away on ice and isn’t slowed down at all
    note: The crate has gained momentum. Somebody has to have lost it.
  prompt: You haven’t seen any code yet, only these. Which check do you start with?
  reference_answer: Force × way is an energy, force ÷ way isn’t. Coming back higher needs a giver. A kick works
    on both.
  difficulty: 2
  case_of: which-check-first
- key: which-check-first-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Units:
    - '`seconds = way * way`'
    Energy:
    - A wagon left alone rolls up a hill and over the top
    Momentum:
    - On smooth ice, a spring pushes two resting carts apart, and only one of them moves
    - Two blobs meet head-on, equally heavy and fast, stick, and slide off to the left
  replies:
  - piece: Two blobs meet head-on, equally heavy and fast, stick, and slide off to the left
    note: Their total was 0. Where does the motion to the left come from?
  prompt: You haven’t seen any code yet, only these. Which check do you start with?
  reference_answer: If two things push each other, compare the total before and after. If one thing climbs for free,
    look at the energy.
  difficulty: 2
  case_of: which-check-first
- key: show-it-and-test-it
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'bounce  1: up to 1 m'
  - pad     20 J before, 20 J after
  - blob    0 J before, 20 J after
  - keys    none pressed
  solved:
  - 'A smaller case: “the lamp is bright because two switches are on.”'
  - 'The line “switch 1: on, switch 2: on” backs it up. The line “lamp: bright” only repeats it.'
  - Turn one off. If it’s just as bright, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: 'Line 3 is right: the blob should get 20 J. Line 1 is right as well. Which line is too good to be true?'
    reply: It gave 20 J, so it should have 0 left.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With the pad emptied each time, the bounces still get higher
    wrong:
    - t: With the pad emptied each time, every bounce gets to 1 m
      note: That’s what you expect if you’re right.
    - t: With a second blob on a second pad, both get higher
      note: If you’re right, every pad does it.
    reply: Then the extra joules would come from somewhere else.
  prompt: '**Claim:** the pad gives its energy away and keeps it as well.'
  reference_answer: A pad that gave 20 J has to be empty. If emptying it doesn’t help, the claim is wrong.
  difficulty: 3
- key: show-it-and-test-it-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - push    12 kg·m/s in every jump
  - blob A  1 kg, leaves at 12 m/s
  - blob B  4 kg, leaves at 12 m/s
  - ground  flat and hard
  solved:
  - 'A smaller case: “the lamp is bright because two switches are on.”'
  - 'The line “switch 1: on, switch 2: on” backs it up. The line “lamp: bright” only repeats it.'
  - Turn one off. If it’s just as bright, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 3
    miss: 1 kg with 12 kg·m/s does leave at 12 m/s. So line 2 is the same in a good game.
    reply: 12 ÷ 4 = 3, so blob B should leave at 3 m/s.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With the mass in the rule, blob B still leaves at 12 m/s
    wrong:
    - t: With the mass in the rule, blob A still leaves at 12 m/s
      note: 'It should: 12 ÷ 1 = 12.'
    - t: With the mass in the rule, blob B jumps less high
      note: That’s what you expect if you’re right.
    reply: Then the mass wasn’t what was missing.
  prompt: '**Claim:** the push of the legs isn’t shared out over the mass.'
  reference_answer: For 1 kg the bug can’t be seen. Look at a case where the mass makes a difference.
  difficulty: 3
  case_of: show-it-and-test-it
- key: show-it-and-test-it-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - before  Blob 4 m/s, crate 0 m/s
  - after   Blob 6 m/s, crate 6 m/s
  - ice     smooth, nothing rubs
  - sound   a loud bang
  solved:
  - 'A smaller case: “the lamp is bright because two switches are on.”'
  - 'The line “switch 1: on, switch 2: on” backs it up. The line “lamp: bright” only repeats it.'
  - Turn one off. If it’s just as bright, the claim was wrong.
  parts:
  - kind: line
    ask: Which line backs it up?
    right: 2
    miss: Lines 1 and 3 are the same in a good game. Look for a number that can’t be.
    reply: Blob ran into something and got faster.
    isLog: true
  - kind: choice
    ask: What would prove it wrong?
    right:
    - With a minus in that line, Blob still gets faster
    wrong:
    - t: With a minus in that line, Blob slows down
      note: That’s what you expect if you’re right.
    - t: With a heavier crate, the crate gets less speed
      note: It should, in any game.
    reply: Then the push wouldn’t be what’s wrong.
  prompt: '**Claim:** in a crash, the crate pushes Blob the wrong way.'
  reference_answer: A crate in the way can only slow Blob down. Turn the push around, and see whether that helps.
  difficulty: 3
  case_of: show-it-and-test-it
- key: totals-recall-a
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: application
  prompt: Nobody presses a key, and nothing drives anything. After a minute, level A went from 50 to 46 J, and level
    B from 50 to 53 J.
  reference_answer: Without a giver, the total may fall, but it can’t grow.
  difficulty: 1
  format: blanks
  text: Level A can be right, because {{rubbing}} turns motion into heat. Level {{B}} has a bug, because nobody
    {{gave}} it the 3 J.
  decoys:
  - the clock
  - A
  - took
- key: totals-recall-b
  concept: energy-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 4
  tolerance: 0
  unit: J
  prompt: A spring (k = 200 N/m) is squeezed by 0.2 m. It stores ½ × k × squeeze × squeeze. How much is that, in
    J?
  reference_answer: ½ × 200 × 0.2 × 0.2 = 4 J.
  difficulty: 1
- key: totals-apply-a
  concept: energy-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 60
  tolerance: 0
  unit: J
  prompt: A game has the bug where a pad gives its energy and keeps it as well. The pad holds 30 J and throws a
    blob up. The blob comes back down and lands on it with all of its energy. How much does the pad hold now, in
    J?
  reference_answer: 'It kept 30 J, and the blob brings 30 J more: 60 J.'
  difficulty: 2
- key: totals-distinguish-a
  concept: energy-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    It stays:
    - The pad throws the blob up
    - The blob falls back down, without air
    It grows:
    - A fan blows the blob upward
    It falls:
    - The blob gets stuck in mud
  replies:
  - piece: The pad throws the blob up
    note: The pad loses what the blob gains.
  prompt: Take a blob and a spring pad together, and count all of their energy. What happens to the total?
  reference_answer: Inside the two, energy only changes places. A fan brings some in, and mud turns some into heat.
  difficulty: 3
- key: totals-transfer-a
  concept: energy-conservation
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: Its count is wrong somewhere
    correct: true
  - text: 20 books were returned during the day
    note: Nobody returned any. That was the point.
  - text: Nothing, without reading the program
    note: A total that should stay and doesn’t is enough to know that something is wrong.
  prompt: A library counts 500 books in the morning. Nobody borrows, returns or buys a book all day. In the evening
    the computer says 520. What do you know?
  reference_answer: It’s the energy check with books. Nobody brought any, so the total may not grow.
  difficulty: 3
- key: crash-recall-a
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: application
  prompt: 'Two crates stick together on smooth ice. Before: 12 kg·m/s and 24 J. After: 12 kg·m/s and 18 J.'
  reference_answer: Without a push from outside, the momentum stays. Some of the motion turns into heat and bending.
  difficulty: 1
  format: blanks
  text: The momentum is {{the same}}, as it has to be. The energy is {{less}}, and for a sticky crash that’s {{fine}}.
  decoys:
  - more
  - a bug
  - twice as big
- key: crash-recall-b
  concept: momentum-conservation
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 0
  tolerance: 0
  unit: kg·m/s
  prompt: A 5 kg crate stands still on smooth ice and bursts into many pieces. You add up the momentum of all the
    pieces, with a minus for those that go left. What must come out, in kg·m/s?
  reference_answer: It was 0 before, and nothing pushed from outside. So it’s 0 afterward.
  difficulty: 1
- key: crash-apply-a
  concept: momentum-conservation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 1
  tolerance: 0
  unit: kg·m/s
  prompt: A blob (3 kg) at 4 m/s hits a crate at rest, on smooth ice. Afterward the game shows the blob at 1 m/s
    and the crate (2 kg) at 5 m/s. How many kg·m/s has the game made from nothing?
  reference_answer: '12 before, 3 + 10 = 13 after: 1 too many.'
  difficulty: 2
- key: crash-distinguish-a
  concept: momentum-conservation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    From outside:
    - The wall behind the crate
    - A fan that blows on the blob
    - Rough ground under both
    Not from outside:
    - The blob’s push on the crate
    - The crate’s push on the blob
  replies:
  - piece: The crate’s push on the blob
    note: Both are in your sum. The blob loses what the crate gains.
  prompt: A blob hits a crate. You add up the momentum of these two. Which pushes come from outside?
  reference_answer: What the two do to each other cancels in the total. Everything else can change it.
  difficulty: 3
- key: crash-transfer-a
  concept: momentum-conservation
  kind: end_check
  stage: transfer
  dimension: analysis
  format: choice
  options:
  - text: The gun should throw the hero back as well
    correct: true
  - text: Bullets have no momentum, because they’re so light
    note: They’re light, but very fast. Still, where does that momentum come from?
  - text: Robots are too heavy to be moved by anything
    note: A big enough push moves anything.
  prompt: In a film, the hero shoots at a robot. The bullet throws the robot 5 m back through the air, and the hero
    stands there without moving an inch. What’s odd?
  reference_answer: The bullet can’t bring more momentum than the gun gave it, and the gun gave the hero just as
    much backward.
  difficulty: 3
- key: totals-connect-a
  concept: energy-conservation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'pad, blob = 30, 0      # J'
  - blob = blob + pad
  - pad = pad - blob / 2
  - print(pad, blob)
  wrong: 2
  fix: pad = pad - blob
  decoys:
  - pad = pad + blob
  - pad = blob
  replies:
  - piece: pad = blob
    note: Then both have 30 J.
  prompt: A pad holds 30 J and gives all of it to a blob. It should print 0 30. Fix the wrong line.
  reference_answer: The pad loses all 30 J that the blob gains.
  difficulty: 3
---

## Three bug reports {#reports}
<!-- locator: Idea 1 -->
<!-- concept: energy-conservation -->
<!-- short -->

Your physics engine has moved into its first small game. Blob bounces on spring pads, jumps over pits and bumps into crates. Overnight, three reports came in.

<!-- figure: 1 -->

<!-- task: take-stock -->

### Units: does it make sense?

<!-- figure: 2 -->

<!-- task: jump-lands-wrong -->

### Energy: who paid for it?
This is how a pad should work. Watch the last bar.

<!-- figure: 3 -->

<!-- task: spring-gains-energy -->

### Momentum: before and after

<!-- figure: 4 -->

<!-- task: crash-makes-motion -->

## Choose your check {#choose}
<!-- locator: Idea 2 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

<!-- task: which-check-first -->

<!-- task: show-it-and-test-it -->

### Tell a friend
You don’t have to read all the code to find a bug. Do the units of a line fit? Does the energy grow with nobody adding any? Is the momentum the same before and after a crash?

Next: a check can cry wolf when nothing is wrong, and keep quiet when something is. And then all three bugs sit in one level, one hidden behind the other.

## Three questions for broken code {#full-checks}
<!-- locator: Full text -->

Reading a whole program to find one bug takes long. Three questions often take you close to it in a minute. You need the numbers that go in, the numbers that come out, and a piece of paper.

**Units: does this line make sense?** Write the unit next to each name. Only things with the same unit can be added. A place in pixels plus a way in meters is wrong, whatever the numbers are. A line that should give meters and leaves seconds is wrong, too.

**Energy: who paid for it?** Add up height, motion and what the springs store. If nobody pushes, nothing drives and no fuel burns, the total can’t grow. A spring that is squeezed stores ½ × k × squeeze × squeeze, where k says how stiff it is, in N/m.

**Momentum: is it the same before and after?** Add mass × velocity for everything in the crash, with a minus for things that go left. Without a push from outside, the total stays the same, bouncy or sticky.

## Three bugs and how they showed {#full-bugs}
<!-- locator: Full text -->

**The jump.** Blob started at 200 px, jumped 4 m far and landed at 204. The code had added meters to pixels. With 50 px for each meter, the jump covers 200 px and ends at 400.

**The spring.** A blob of 2 kg fell from 1 m onto a pad, so it brought 20 J. The pad gave it 20 J and still kept 20 J. When the blob came back, the pad held 40 J, and the next time 80 J. So the bounces got to 1 m, 2 m and 4 m. If the pad is empty after each bounce, every one gets to 1 m. (Take g = 10 m/s², as in all these sums. 9.8 is closer.)

**The crash.** Blob (3 kg) ran into a crate (1 kg) at 4 m/s. The total before was 12 kg·m/s. Afterward both had 6 m/s, and the total was 24. The crate had pushed Blob forward, not back. With the push turned around, Blob goes on at 2 m/s and the crate gets 6 m/s: 6 + 6 = 12.

Each time, one number on paper was enough to see that something was wrong, and a few lines were enough to find where.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) by PhET, where you crash balls and watch both totals.
- [Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) by PhET, with bars for the energy in a spring.
