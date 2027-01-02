---
slug: entropy
title: Entropy
objectives:
- Count in how many ways something can happen
- Say why heat and milk spread out, and never come back together
- Find the price that’s paid where things get sorted
concepts:
- entropy
exercises:
- key: count-the-ways
  concept: entropy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 coins. HH, HT, TH, TT: that’s 4 ways.'
  - One of each comes up in 2 of them, both heads in only 1.
  - So “one of each” comes twice as often. Nobody pushes the coins that way.
  parts:
  - kind: number
    ask: In how many different ways can they land?
    right: 16
    slips:
    - t: 8
      note: 'Each coin doubles the number: 2 × 2 × 2 × 2.'
    - t: 4
      note: That’s the coins.
    reply: 2 × 2 × 2 × 2.
  - kind: number
    ask: In how many of them are all 4 heads?
    right: 1
    slips:
    - t: 4
      note: Each coin has to be heads. That leaves no choice.
    reply: HHHH, nothing else.
  - kind: number
    ask: In how many are exactly 2 heads? Write them down.
    right: 6
    slips:
    - t: 2
      note: HHTT and TTHH aren’t the only ones.
    - t: 4
      note: Look for HTHT, HTTH, THHT, THTH as well.
    reply: HHTT, HTHT, HTTH, THHT, THTH, TTHH.
  prompt: You toss 4 coins. Each can land on heads or tails.
  reference_answer: Half and half comes 6 times as often as all heads, just because there are more ways.
  difficulty: 2
- key: count-the-ways-2
  concept: entropy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 coins. HH, HT, TH, TT: that’s 4 ways.'
  - One of each comes up in 2 of them, both heads in only 1.
  - So “one of each” comes twice as often. Nobody pushes the coins that way.
  parts:
  - kind: number
    ask: How many ways are there in all?
    right: 1024
    slips:
    - t: 20
      note: Each ball doubles the number.
    - t: 100
      note: 2 × 2 × 2 and so on, 10 times.
    reply: 2 multiplied 10 times.
  - kind: choice
    ask: You look once in a second. About how often are all 10 on the left?
    right:
    - About once in 17 minutes
    wrong:
    - t: About once in 10 seconds
      note: 1 way out of 1024.
    - t: Never, it’s forbidden
      note: Nothing forbids it. It’s only rare.
    reply: 1024 s is about 17 minutes.
  prompt: In a box, 10 balls bounce around freely. Each is in the left half or in the right half, one as likely
    as the other.
  reference_answer: With 10 balls it’s rare. With 100, you’d wait far longer than the universe is old.
  difficulty: 2
  case_of: count-the-ways
- key: count-the-ways-3
  concept: entropy
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'A smaller one: 2 coins. HH, HT, TH, TT: that’s 4 ways.'
  - One of each comes up in 2 of them, both heads in only 1.
  - So “one of each” comes twice as often. Nobody pushes the coins that way.
  parts:
  - kind: number
    ask: In how many orders can they lie?
    right: 6
    slips:
    - t: 3
      note: ABC, ACB, BAC and so on.
    - t: 9
      note: The second card has only 2 places left.
    reply: 3 × 2 × 1.
  - kind: choice
    ask: With 52 cards, sorted comes up practically never. Why?
    right:
    - There are far too many other orders
    wrong:
    - t: Shuffling pushes the cards apart
      note: Each order is as likely as any other.
    - t: Sorted cards stick together
      note: They don’t.
    reply: Sorted is one order among an unbelievable number.
  prompt: 'You shuffle a deck of 3 cards: A, B, C.'
  reference_answer: Each single order is as likely as “sorted”. But “a mess” is nearly all of them.
  difficulty: 2
  case_of: count-the-ways
- key: the-bill
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600 J leave something at 300 degrees. It loses 600 ÷ 300 = 2.'
  - They go into something at 200 degrees. It gains 600 ÷ 200 = 3.
  - 'In all: +1. So it happens by itself. The other way around it would be −1.'
  parts:
  - kind: number
    ask: How much entropy does the stove lose?
    right: 3
    slips:
    - t: 4
      note: The stove is at 400.
    reply: 1200 ÷ 400.
  - kind: number
    ask: How much does the room gain?
    right: 4
    slips:
    - t: 3
      note: The room is at 300.
    reply: 1200 ÷ 300.
  - kind: choice
    ask: Could the 1200 J flow back by themselves?
    right:
    - No, then the sum would fall by 1
    wrong:
    - t: Yes, energy would still be conserved
      note: It would. But that’s not the only rule.
    - t: Yes, if you wait for long enough
      note: Longer than the universe is old, by far.
    reply: +3 and −4.
  prompt: When heat flows, entropy changes by heat ÷ temperature, counted from the coldest possible point. A stove
    at 400 degrees on that scale gives 1200 J to a room at 300.
  reference_answer: Energy allows both directions. Entropy allows only one.
  difficulty: 2
- key: the-bill-2
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600 J leave something at 300 degrees. It loses 600 ÷ 300 = 2.'
  - They go into something at 200 degrees. It gains 600 ÷ 200 = 3.
  - 'In all: +1. So it happens by itself. The other way around it would be −1.'
  parts:
  - kind: number
    ask: How much entropy does the inside lose?
    right: 1.2
    slips:
    - t: 1
      note: The inside is at 250.
    reply: 300 ÷ 250.
  - kind: number
    ask: Without power from the plug, how much would the kitchen gain?
    right: 1
    slips:
    - t: 1.2
      note: The kitchen is at 300.
    reply: 300 ÷ 300.
  - kind: choice
    ask: So what does the fridge have to do?
    right:
    - Make extra heat
    wrong:
    - t: Get even colder inside
      note: Then it loses even more.
    - t: Just work more slowly
      note: The bill is the same.
    reply: From 360 J on, the kitchen gains at least 1.2.
  prompt: A fridge takes 300 J out of its inside, at 250 degrees from the coldest point. It pushes them into the
    kitchen at 300 degrees.
  reference_answer: At least 60 J more have to come from the plug. Sorting costs something, always.
  difficulty: 2
  case_of: the-bill
- key: the-bill-3
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'A smaller one: 600 J leave something at 300 degrees. It loses 600 ÷ 300 = 2.'
  - They go into something at 200 degrees. It gains 600 ÷ 200 = 3.
  - 'In all: +1. So it happens by itself. The other way around it would be −1.'
  parts:
  - kind: number
    ask: How much entropy is made?
    right: 0.01
    slips:
    - t: 100
      note: Heat ÷ temperature, not the other way around.
    - t: 0
      note: Before, it was 0. Afterward it isn’t.
    reply: 3 ÷ 300.
  - kind: choice
    ask: Why can’t warm hands start to move by themselves?
    right:
    - Then entropy would fall
    wrong:
    - t: Then energy would get lost
      note: 3 J of heat would be 3 J of motion.
    - t: Then hands would be too heavy
      note: Energy would be enough.
    reply: Trembling atoms would all have to push the same way by chance.
  prompt: You rub your hands. 3 J of motion become heat, at 300 degrees from the coldest point. Motion itself has
    no entropy.
  reference_answer: Motion turns into heat all the time. The way back is never free.
  difficulty: 2
  case_of: the-bill
- key: more-or-fewer-ways
  concept: entropy
  kind: check
  dimension: application
  format: sort
  groups:
    More ways:
    - Milk spread all over the coffee
    - A room after a week with no tidying
    Fewer ways:
    - Milk as a drop in one place
    - Every sock in its own drawer
  replies:
  - piece: Every sock in its own drawer
    note: Only one place is right for each sock. But the floor has many.
  prompt: In which state are there more ways for the parts to lie?
  reference_answer: 'Many ways: it gets there by itself. Few ways: somebody has to do something.'
  difficulty: 2
- key: more-or-fewer-ways-2
  concept: entropy
  kind: check
  dimension: application
  format: sort
  groups:
    By itself:
    - Perfume fills the room
    - An ice cube melts in a glass
    Somebody pays:
    - A fridge makes ice
    - Salt is taken out of seawater
  replies:
  - piece: A fridge makes ice
    note: The power company sends you the bill.
  prompt: Does this happen by itself, or does somebody pay?
  reference_answer: Spreading is free, sorting costs.
  difficulty: 2
  case_of: more-or-fewer-ways
- key: more-or-fewer-ways-3
  concept: entropy
  kind: check
  dimension: application
  format: sort
  groups:
    Forward:
    - An egg falls and breaks
    - Smoke spreads under the ceiling
    Backward:
    - Splinters become a cup
    - Ripples run together and throw out a stone
  replies:
  - piece: Ripples run together and throw out a stone
    note: Each drop would have to push at exactly the right moment.
  prompt: You see three short films. Which ones are running backward?
  reference_answer: No rule of motion forbids the backward film. But each atom would have to move just right.
  difficulty: 2
  case_of: more-or-fewer-ways
- key: milk-in-coffee
  concept: entropy
  kind: check
  dimension: application
  format: order
  items:
  - All the milk is in one drop
  - Each tiny piece gets pushed around at random
  - Some pieces leave the drop by chance
  - There are more places outside than inside
  - In the end it’s everywhere, evenly
  decoys:
  - The milk looks for more room
  replies:
  - piece: The milk looks for more room
    note: It doesn’t want anything. It’s pushed around.
  - piece: In the end it’s everywhere, evenly
    before: Some pieces leave the drop by chance
    note: They have to get out first.
  prompt: Milk drips into coffee. Why does it spread? One piece doesn’t belong.
  reference_answer: Nobody pulls it apart. Chance and numbers are enough.
  difficulty: 2
- key: milk-in-coffee-2
  concept: entropy
  kind: check
  dimension: application
  format: order
  items:
  - In the pan, atoms tremble hard
  - At the edge, they push slower ones in the air
  - Those get faster, the others slower
  - The energy is spread over more and more atoms
  - Everything trembles about equally hard
  decoys:
  - The cold flows into the pan
  replies:
  - piece: The cold flows into the pan
    note: Only energy moves, and it goes out.
  - piece: The energy is spread over more and more atoms
    before: At the edge, they push slower ones in the air
    note: Somebody has to pass it on.
  prompt: How does a hot pan share its energy? One piece doesn’t belong.
  reference_answer: Spread over more atoms, the energy can lie in far more ways.
  difficulty: 2
  case_of: milk-in-coffee
- key: milk-in-coffee-3
  concept: entropy
  kind: check
  dimension: application
  format: order
  items:
  - 5 heads
  - 6 heads
  - 8 heads
  - 10 heads
  decoys:
  - 11 heads
  replies:
  - piece: 11 heads
    note: There are only 10 coins.
  - piece: 6 heads
    before: 5 heads
    note: 5 has the most ways.
  prompt: Put these in order by how likely they are, the most likely first. You toss 10 coins. One piece doesn’t
    belong.
  reference_answer: 252 ways, 210, 45, and just 1.
  difficulty: 2
  case_of: milk-in-coffee
- key: true-for-entropy
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if something gets tidier, the rule is broken.”'
  - Tidy your desk. You’ve eaten, breathed, and given off heat.
  - Add up all of it, and there’s more entropy than before. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does a freezer do with water?
    inOrder:
    - Yes, always
    - Not always
    reply: It makes ice, and ice has less entropy than water.
  - kind: choice
    ask: What’s the right way to say it?
    right:
    - In all, it doesn’t get smaller
    wrong:
    - t: In cold places, it doesn’t get smaller
      note: In the freezer it does.
    - t: In living things, it doesn’t get smaller
      note: A tree builds itself from gas and water.
    reply: Somewhere else, more is made.
  prompt: '**Claim:** entropy can’t get smaller anywhere.'
  reference_answer: 'Look at all that takes part: the freezer’s back is warm.'
  difficulty: 2
- key: true-for-entropy-2
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if something gets tidier, the rule is broken.”'
  - Tidy your desk. You’ve eaten, breathed, and given off heat.
  - Add up all of it, and there’s more entropy than before. The claim breaks.
  parts:
  - kind: choice
    ask: Do they?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What does a sock want?
    inOrder:
    - Yes, always
    - Not always
    reply: Nothing at all.
  - kind: choice
    ask: What’s the real reason?
    right:
    - There are more messy ways
    wrong:
    - t: Messy things are heavier
      note: They weigh the same.
    - t: Messy things have less energy
      note: Not noticeably.
    reply: Move things without looking, and you nearly always land in one of the many.
  prompt: '**Claim:** your room gets messy because things want disorder.'
  reference_answer: It’s just counting. That’s what makes this rule so strong.
  difficulty: 2
  case_of: true-for-entropy
- key: true-for-entropy-3
  concept: entropy
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if something gets tidier, the rule is broken.”'
  - Tidy your desk. You’ve eaten, breathed, and given off heat.
  - Add up all of it, and there’s more entropy than before. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: How many ways are there for “all in the left half”?
    inOrder:
    - Yes, always
    - Not always
    reply: Next to none, among unbelievably many.
  - kind: choice
    ask: Why “in practice” and not “by law”?
    right:
    - It’s allowed, but rare
    wrong:
    - t: It happens about once a year
      note: Not once in the age of the universe.
    - t: It depends on the weather
      note: It depends on the count.
    reply: With 10 atoms, you’d see it. With as many as in a room, never.
  prompt: '**Claim:** in a closed room with lots of air, all of it stays spread out in practice.'
  reference_answer: Most laws say “never”. This one says “so rarely that you can bet on it”.
  difficulty: 2
  case_of: true-for-entropy
- key: entropy-code
  concept: entropy
  kind: check
  dimension: application
  format: steps
  code:
  - from math import comb
  - print(comb(4, 4), comb(4, 2))
  solved:
  - 'A smaller one: comb(2, 1) asks in how many ways you can choose 1 of 2. That’s 2.'
  - 2 ** 2 = 4 ways in all. So 2 / 4 = 0.5.
  - 'comb(n, n) is always 1: all of them, in just one way.'
  parts:
  - kind: choice
    ask: What does it print?
    right:
    - 1 6
    wrong:
    - t: 1 4
      note: 'Count the ways for 2 of 4: HHTT, HTHT, HTTH, THHT, THTH, TTHH.'
    - t: 4 2
      note: Those are the numbers that go in.
    reply: 4 of 4 in one way, 2 of 4 in six ways.
  - kind: number
    ask: There are 16 ways in all. What share of them has 2 heads, in %?
    right: 37.5
    tolerance: 0.6
    slips:
    - t: 60
      note: 6 out of 16.
    - t: 50
      note: Half and half, but not in half of all cases.
    reply: 6 ÷ 16.
  prompt: comb(n, k) says in how many ways k of n coins can be heads. Read the code before you run it.
  reference_answer: Even the most common case isn’t most of them. But close to half is.
  difficulty: 2
- key: entropy-code-2
  concept: entropy
  kind: check
  dimension: application
  format: steps
  code:
  - coins = 10
  - seconds = 2 ** coins
  - print(round(seconds / 60), "minutes")
  solved:
  - 'A smaller one: comb(2, 1) asks in how many ways you can choose 1 of 2. That’s 2.'
  - 2 ** 2 = 4 ways in all. So 2 / 4 = 0.5.
  - 'comb(n, n) is always 1: all of them, in just one way.'
  parts:
  - kind: number
    ask: What does it print?
    right: 17
    slips:
    - t: 1024
      note: That’s in seconds. It’s divided by 60.
    - t: 20
      note: 2 ** 10, not 2 × 10. Then ÷ 60.
    reply: 1024 ÷ 60 is about 17.
  - kind: choice
    ask: And with 20 coins instead of 10?
    right:
    - About 1000 times as long
    wrong:
    - t: About twice as long
      note: 10 more coins double it 10 times.
    - t: About 20 times as long
      note: Each coin doubles it.
    reply: '2 multiplied 10 more times: 1024.'
  prompt: How long until all coins show heads? One toss of all in a second. Read the code before you run it.
  reference_answer: '10 coins: a quarter of an hour. 20 coins: 12 days. 100 coins: forget it.'
  difficulty: 2
  case_of: entropy-code
- key: entropy-code-3
  concept: entropy
  kind: check
  dimension: application
  format: steps
  code:
  - heat, hot, cold = 600, 300, 200
  - change = -heat / hot + heat / cold
  - print(change)
  solved:
  - 'A smaller one: comb(2, 1) asks in how many ways you can choose 1 of 2. That’s 2.'
  - 2 ** 2 = 4 ways in all. So 2 / 4 = 0.5.
  - 'comb(n, n) is always 1: all of them, in just one way.'
  parts:
  - kind: number
    ask: What does it print?
    right: 1
    slips:
    - t: 7
      note: One of them loses it.
    - t: -1
      note: The cold one gains more than the hot one loses.
    reply: −2 + 3 = 1.
  - kind: choice
    ask: You swap hot and cold. What does the result tell you?
    right:
    - That won’t happen by itself
    wrong:
    - t: That happens even faster
      note: 'Look at the sign: −1.'
    - t: Energy would get lost
      note: 600 J out, 600 J in.
    reply: −3 + 2 = −1.
  prompt: Heat flows from hot to cold. The code adds up the entropy. Read the code before you run it.
  reference_answer: 'A plus: it happens by itself. A minus: only if somebody pays elsewhere.'
  difficulty: 2
  case_of: entropy-code
- key: entro-recall-1
  concept: entropy
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: You open a bottle of perfume and come back after an hour.
  reference_answer: Counting, not wanting.
  difficulty: 1
  text: The smell is everywhere, because {{far more}} ways lead there. It won’t go back, though nothing {{forbids}}
    it. It’s just {{unbelievably rare}}.
  decoys:
  - hardly any
  - allows
  - against the rules
- key: entro-recall-2
  concept: entropy
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: You toss 3 coins. In how many ways can you get exactly one head?
  reference_answer: HTT, THT, TTH.
  difficulty: 1
  answer: 3
  tolerance: 0
- key: entro-recall-3
  concept: entropy
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Your freezer turns water into ice, and its back gets warm.
  reference_answer: Look at all that takes part.
  difficulty: 1
  text: Inside, entropy gets {{smaller}}. In the kitchen, it gets {{bigger}}, by at least {{as much}}. Your plug
    pays for it.
  decoys:
  - lost
  - smaller again
  - half of it
- key: entro-apply-1
  concept: entropy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 1000 J of heat flow from a cup at 350 degrees, counted from the coldest point, into air at 280. The air
    gains about 3.57. By how much does the entropy grow in all? Round to one decimal.
  reference_answer: 1000 ÷ 350 = 2.86, and 3.57 − 2.86 = 0.71.
  difficulty: 3
  answer: 0.7
  tolerance: 0.06
- key: entro-apply-2
  concept: entropy
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A lock has 3 wheels with 10 digits each. Somebody spins all three at random, once in a second. How many
    seconds does it take on average until it opens?
  reference_answer: 10 × 10 × 10 ways, and only one is right.
  difficulty: 2
  answer: 1000
  tolerance: 0
  unit: s
- key: entro-distinguish-1
  concept: entropy
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these would break energy conservation, and which only the rule about entropy?
  reference_answer: The second kind would be fine for energy. It just never happens.
  difficulty: 3
  groups:
    Breaks energy conservation:
    - A lamp shines forever without a battery
    - A ball bounces higher each time
    Breaks only the rule about entropy:
    - Lukewarm tea splits into hot tea and ice
    - A rolling ball gets faster, and the floor cools down
  replies:
  - piece: A rolling ball gets faster, and the floor cools down
    note: The energy comes from the floor. But heat doesn’t line up by itself.
- key: entro-transfer-1
  concept: entropy
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Somebody types on a keyboard at random. Why do you never find a poem in it?
  reference_answer: Few ways for a poem, unbelievably many for nonsense. Same count, other parts.
  difficulty: 3
  options:
  - text: Nearly all strings are nonsense
    correct: true
  - text: Random typing avoids real words
    note: It avoids nothing. Each string is as likely as any other.
  - text: Poems need more letters than that
    note: You could wait for a short one and still never see it.
- key: entro-transfer-2
  concept: entropy
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A sorted stack of papers falls down the stairs. Somebody picks it up without looking. What’s the cheapest
    way to avoid an hour of sorting?
  reference_answer: Sorting costs you something in any case. Numbers only make it cheaper.
  difficulty: 3
  options:
  - text: Write numbers on the pages before
    correct: true
  - text: Drop it again and hope for the best
    note: With 50 pages, you’d wait forever.
  - text: Pick up the pages more slowly
    note: Slow and blind is still blind.
- key: entro-connect-1
  concept: entropy
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 800 J flow from 400 to 200 degrees, counted from the coldest point. Entropy should grow by 2. The code
    prints 6. Fix the wrong line.
  reference_answer: 'Gains 4, loses 2: in all, +2.'
  difficulty: 3
  code: true
  lines:
  - heat, hot, cold = 800, 400, 200
  - loses = heat / hot
  - gains = heat / cold
  - print(gains + loses)
  wrong: 3
  fix: print(gains - loses)
  decoys:
  - print(loses - gains)
  - print(gains * loses)
  replies:
  - piece: print(loses - gains)
    note: That gives −2, as if it couldn’t happen.
  - piece: print(gains * loses)
    note: Entropies add up, they don’t multiply.
---

## How many ways? {#ways}
<!-- locator: Idea 1 -->
<!-- concept: entropy -->
<!-- short -->

Play a film backward: a broken cup jumps together and up onto the table. You know at once that it’s wrong. But no rule about energy is broken. So what is it?

<!-- figure: 1 -->

### Take more coins

<!-- figure: 2 -->

### What makes it so rare?

<!-- figure: 3 -->

<!-- task: count-the-ways -->

<!-- task: more-or-fewer-ways -->

## Why heat spreads {#spread}
<!-- locator: Idea 2 -->
<!-- concept: entropy -->
<!-- short -->

<!-- figure: 4 -->

<!-- task: milk-in-coffee -->

<!-- task: the-bill -->

<!-- task: true-for-entropy -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: entropy -->
<!-- short -->

<!-- task: entropy-code -->

### Tell a friend
Things spread out because there are far more spread-out ways than tidy ones. That’s why heat flows from hot to cold, and a broken cup stays broken. You can sort things, but then you make more mess somewhere else.

Next puzzle: a hot stove glows red, a hotter one white, but none glows ultraviolet enough to burn you. To explain that, somebody had to cut light into pieces.

## Heat divided by temperature {#full-bill}
<!-- locator: Full text -->

Why does the same heat count for more in a cold place? Think of a cough: in a loud station nobody notices it, in a silent library everybody does. In a cold thing, atoms hardly tremble, so a bit more energy adds far more new ways.

So: **change in entropy = heat ÷ temperature**, with the temperature counted from the coldest possible point, −273 degrees Celsius. This scale is called kelvin. A room has about 293.

A power plant lives off this bill. Heat from 800 kelvin loses little entropy. The cold river needs to get only a part of the heat to gain as much. The rest may become electricity, but never all of it.

## What you pay for {#full-pay}
<!-- locator: Full text -->

- A fridge sorts heat. The plug pays, and the kitchen gets warmer.
- A plant builds itself from gas and water. The Sun pays, with light from 5800 kelvin.
- Your computer clears memory. That costs energy as well, at the very least a tiny bit of heat for each bit. Today’s chips are still far above this limit.

Each time something gets tidier, look for who gives off heat.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Entropy and the Second Law of Thermodynamics](https://openstax.org/books/college-physics-2e/pages/15-6-entropy-and-the-second-law-of-thermodynamics-disorder-and-the-unavailability-of-energy) and [Statistical Interpretation of Entropy](https://openstax.org/books/college-physics-2e/pages/15-7-statistical-interpretation-of-entropy-and-the-second-law-of-thermodynamics-the-underlying-explanation) in College Physics 2e by OpenStax, a free textbook.
