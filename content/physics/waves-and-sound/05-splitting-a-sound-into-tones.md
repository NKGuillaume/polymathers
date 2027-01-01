---
slug: splitting-a-sound-into-tones
title: Splitting a sound into tones
objectives:
- Build a sound from pure tones, and read its recipe
- Measure how much of a tone is in a sound
- Take one tone out and leave the rest as it was
concepts:
- pure-tones
exercises:
- key: find-the-stranger
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - tone     height
  - ' 60 Hz   4'
  - 220 Hz   3
  - 440 Hz   2
  - 660 Hz   1
  solved:
  - 'A smaller one: 100, 200, 260 and 300 Hz.'
  - 'A string sounds at its lowest tone and at 2, 3, 4 times that. Here: 100, 200, 300.'
  - 260 isn’t 100 times a whole number. So it comes from something else.
  parts:
  - kind: number
    ask: One tone isn’t from the violin. Which one, in Hz?
    right: 60
    slips:
    - t: 220
      note: The others are 2 and 3 times that one.
    - t: 660
      note: 3 × 220.
    - t: 440
      note: 2 × 220.
    reply: 220, 440, 660 belong together. 60 doesn’t.
  - kind: choice
    ask: You take that tone out. What happens to the violin?
    right:
    - It sounds as before
    wrong:
    - t: It sounds thinner
      note: All three of its tones are still there.
    - t: It sounds higher
      note: Its lowest tone is still 220 Hz.
    reply: The sum loses one part. The others don’t notice.
  prompt: A recording of a violin, split into its tones. A string sounds at its lowest tone and at 2, 3, 4 times
    that.
  reference_answer: The hum comes from the power socket. Take it out, and the violin is clean.
  difficulty: 2
- key: find-the-stranger-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - tone      height
  - ' 300 Hz   5'
  - ' 600 Hz   2'
  - ' 900 Hz   1'
  - 1000 Hz   3
  solved:
  - 'A smaller one: 100, 200, 260 and 300 Hz.'
  - 'A string sounds at its lowest tone and at 2, 3, 4 times that. Here: 100, 200, 300.'
  - 260 isn’t 100 times a whole number. So it comes from something else.
  parts:
  - kind: number
    ask: One tone isn’t from the flute. Which one, in Hz?
    right: 1000
    slips:
    - t: 900
      note: 3 × 300.
    - t: 600
      note: 2 × 300.
    - t: 300
      note: The others are 2 and 3 times that one.
    reply: 300, 600, 900 belong together. 1000 doesn’t.
  - kind: choice
    ask: You cut everything above 950 Hz. What does that do?
    right:
    - The stranger is gone, and the flute stays
    wrong:
    - t: The flute loses its highest tone
      note: Its highest one here is at 900 Hz.
    - t: Nothing at all
      note: 1000 Hz is above the cut.
    reply: Here one clean cut is enough.
  prompt: A recording of a flute, split into its tones. It sounds at its lowest tone and at 2, 3, 4 times that.
  reference_answer: 300, 600 and 900 are 1, 2 and 3 times 300. The 1000 Hz comes from somewhere else.
  difficulty: 2
  case_of: find-the-stranger
- key: find-the-stranger-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - tone     height
  - ' 50 Hz   4'
  - 100 Hz   3
  - 150 Hz   2
  - 200 Hz   1
  solved:
  - 'A smaller one: 100, 200, 260 and 300 Hz.'
  - 'A string sounds at its lowest tone and at 2, 3, 4 times that. Here: 100, 200, 300.'
  - 260 isn’t 100 times a whole number. So it comes from something else.
  parts:
  - kind: number
    ask: How many of these tones are not from the bass?
    right: 0
    slips:
    - t: 1
      note: Divide each one by 50.
    - t: 2
      note: Divide each one by 50.
    reply: 1, 2, 3 and 4 times 50 Hz.
  - kind: choice
    ask: Somebody takes out the 50 Hz, because it “must be hum”. What happens?
    right:
    - The bass itself is damaged
    wrong:
    - t: The bass gets cleaner
      note: The 50 Hz is its own lowest tone.
    - t: Nothing, nobody hears 50 Hz
      note: You do. It’s a deep hum.
    reply: A hum and a bass can share a tone. Then you can’t take out just one of them.
  prompt: A recording of a bass string, split into its tones. It sounds at its lowest tone and at 2, 3, 4 times
    that.
  reference_answer: All four belong to the bass. A tone at 50 Hz isn’t always hum.
  difficulty: 2
  case_of: find-the-stranger
- key: two-tones-one-sound
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - fast     1   -1    1   -1
  solved:
  - 'A smaller one: 2 parts of slow and 1 part of fast.'
  - 'At moment 1, slow is at 1 and fast at −1: 2 × 1 + 1 × (−1) = 1.'
  - Backward it’s easiest at moment 0. Slow is at 0 there, so all you see is fast.
  parts:
  - kind: number
    ask: How high is it at moment 1?
    right: 1
    slips:
    - t: 5
      note: Fast is at −1 there.
    - t: 0
      note: 3 parts of one, 2 parts of the other.
    reply: 3 × 1 + 2 × (−1) = 1.
  - kind: number
    ask: And at moment 3?
    right: -5
    slips:
    - t: -1
      note: Both are at −1 there.
    - t: 5
      note: Keep the signs.
    reply: 3 × (−1) + 2 × (−1) = −5.
  prompt: Two pure tones are in the table. A sound is made from 3 parts of slow and 2 parts of fast.
  reference_answer: 2, 1, 2, −5. It looks like neither of them, and it’s made of nothing else.
  difficulty: 2
- key: two-tones-one-sound-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - fast     1   -1    1   -1
  - sound    2    3    2   -7
  solved:
  - 'A smaller one: 2 parts of slow and 1 part of fast.'
  - 'At moment 1, slow is at 1 and fast at −1: 2 × 1 + 1 × (−1) = 1.'
  - Backward it’s easiest at moment 0. Slow is at 0 there, so all you see is fast.
  parts:
  - kind: number
    ask: Parts of fast? Look at moment 0.
    right: 2
    slips:
    - t: 0
      note: Slow is at 0 there. Fast is at 1.
    reply: 'At moment 0 there’s nothing but fast: 2 × 1.'
  - kind: number
    ask: Parts of slow? Look at moment 1.
    right: 5
    slips:
    - t: 3
      note: Fast pulls down by 2 there.
    - t: 1
      note: 3 is what’s left after fast has pulled by 2.
    reply: 5 − 2 = 3.
  prompt: You hear a sound made from slow and fast. How many parts of each?
  reference_answer: '5 parts of slow and 2 of fast. Check moment 3: −5 − 2 = −7.'
  difficulty: 2
  case_of: two-tones-one-sound
- key: two-tones-one-sound-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - fast     1   -1    1   -1
  - sound   -1    5   -1   -3
  solved:
  - 'A smaller one: 2 parts of slow and 1 part of fast.'
  - 'At moment 1, slow is at 1 and fast at −1: 2 × 1 + 1 × (−1) = 1.'
  - Backward it’s easiest at moment 0. Slow is at 0 there, so all you see is fast.
  parts:
  - kind: number
    ask: Parts of fast? Look at moment 0.
    right: -1
    slips:
    - t: 1
      note: Fast is at 1 there, the sound is at −1.
    reply: −1 × 1. Fast is in it upside down.
  - kind: number
    ask: Parts of slow? Look at moment 1.
    right: 4
    slips:
    - t: 5
      note: 'Fast lifts it by 1 there: −1 × −1.'
    - t: 6
      note: −1 part of fast gives +1 there, so take it away.
    reply: 4 + 1 = 5.
  prompt: You hear a sound made from slow and fast. How many parts of each?
  reference_answer: '4 parts of slow, −1 part of fast. Check moment 3: −4 + 1 = −3.'
  difficulty: 2
  case_of: two-tones-one-sound
- key: measure-one-tone
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - sound    0    3    0   -3
  solved:
  - 'A smaller one: the sound [0, 6, 0, −6], tested with [0, 1, 0, −1].'
  - 'Multiply moment by moment: 0, 6, 0, 6. Add up: 12.'
  - The tone tested with itself gives 0 + 1 + 0 + 1 = 2. So 12 ÷ 2 = 6 parts.
  parts:
  - kind: number
    ask: What’s the sum?
    right: 6
    slips:
    - t: 0
      note: −3 × −1 is plus 3.
    - t: 3
      note: Two moments count.
    reply: 0 + 3 + 0 + 3 = 6.
  - kind: number
    ask: So how many parts of slow are in it?
    right: 3
    slips:
    - t: 6
      note: One part gives 2.
    - t: 12
      note: Divide by 2.
    reply: 6 ÷ 2 = 3.
  prompt: How much of the slow tone is in this sound? Multiply the two moment by moment and add up. One part of
    slow would give 2.
  reference_answer: The sound is 3 × slow, and the test says so.
  difficulty: 2
- key: measure-one-tone-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - sound    5   -5    5   -5
  solved:
  - 'A smaller one: the sound [0, 6, 0, −6], tested with [0, 1, 0, −1].'
  - 'Multiply moment by moment: 0, 6, 0, 6. Add up: 12.'
  - The tone tested with itself gives 0 + 1 + 0 + 1 = 2. So 12 ÷ 2 = 6 parts.
  parts:
  - kind: number
    ask: What’s the sum?
    right: 0
    slips:
    - t: -10
      note: −5 × −1 is plus 5.
    - t: 10
      note: 5 × 0 is 0, and −5 × 1 is −5.
    reply: 0 − 5 + 0 + 5 = 0.
  - kind: choice
    ask: What does that tell you?
    right:
    - There’s no slow tone in it
    wrong:
    - t: The sound is silent
      note: It goes up to 5.
    - t: The sound has as much slow as fast
      note: Then the sum wouldn’t be 0.
    reply: It’s 5 parts of fast. The test for slow doesn’t see them.
  prompt: How much of the slow tone is in this sound? Multiply the two moment by moment and add up. One part of
    slow would give 2.
  reference_answer: Another tone cancels itself in the test. That’s what makes the test so good.
  difficulty: 2
  case_of: measure-one-tone
- key: measure-one-tone-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - moment   0    1    2    3
  - slow     0    1    0   -1
  - sound    2    3    2   -7
  solved:
  - 'A smaller one: the sound [0, 6, 0, −6], tested with [0, 1, 0, −1].'
  - 'Multiply moment by moment: 0, 6, 0, 6. Add up: 12.'
  - The tone tested with itself gives 0 + 1 + 0 + 1 = 2. So 12 ÷ 2 = 6 parts.
  parts:
  - kind: number
    ask: What’s the sum?
    right: 10
    slips:
    - t: -4
      note: −7 × −1 is plus 7.
    - t: 4
      note: 3 and 7, both plus.
    reply: 0 + 3 + 0 + 7 = 10.
  - kind: number
    ask: So how many parts of slow are in it?
    right: 5
    slips:
    - t: 10
      note: One part gives 2.
    - t: 3
      note: That’s what you see at moment 1. There the fast tone is mixed in.
    reply: 10 ÷ 2 = 5.
  prompt: How much of the slow tone is in this sound? Multiply the two moment by moment and add up. One part of
    slow would give 2.
  reference_answer: 5 parts, though you can see that nowhere in the sound. The fast tone cancels itself.
  difficulty: 2
  case_of: measure-one-tone
- key: which-tones-fit
  concept: pure-tones
  kind: check
  dimension: application
  format: sort
  groups:
    'Yes':
    - 400 Hz
    - 1000 Hz
    'No':
    - 300 Hz
    - 500 Hz
  replies:
  - piece: 1000 Hz
    note: 5 × 200.
  - piece: 300 Hz
    note: One and a half times 200.
  prompt: A string has its lowest tone at 200 Hz. It also sounds at 2, 3, 4 and more times that. Can this tone come
    from it?
  reference_answer: Divide by 200. Only whole numbers fit.
  difficulty: 2
- key: which-tones-fit-2
  concept: pure-tones
  kind: check
  dimension: application
  format: sort
  groups:
    Keep:
    - 400 Hz
    - 3000 Hz
    Cut:
    - The hum at 50 Hz
    - The hiss at 9000 Hz
  replies:
  - piece: The hiss at 9000 Hz
    note: You’d miss it in music. In a call it only disturbs.
  prompt: A phone call only needs the tones of a voice, from 300 to 3400 Hz. Keep or cut?
  reference_answer: Cut what’s outside, and the noise there goes with it. The voice sounds thinner, but you understand
    it.
  difficulty: 2
  case_of: which-tones-fit
- key: which-tones-fit-3
  concept: pure-tones
  kind: check
  dimension: application
  format: sort
  groups:
    Equal:
    - Their lowest tone
    - How fast the sound gets to you
    Different:
    - How strong the tone at 880 Hz is
    - The shape of the line on the screen
  replies:
  - piece: The shape of the line on the screen
    note: Another recipe gives another sum.
  prompt: A flute and a violin both play a note of 440 Hz, equally loud. What’s equal, what isn’t?
  reference_answer: Same lowest tone, so the same pitch. The recipe of the higher tones makes the flute a flute.
  difficulty: 2
  case_of: which-tones-fit
- key: true-for-recipes
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if a sound looks like a zigzag, there are no smooth waves in it.”'
  - Add three smooth waves, and the sum already has steep sides.
  - So you can’t tell from the shape. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: Close your eyes. Can you tell a flute from a violin?
    inOrder:
    - Yes, always
    - Not always
    reply: The same lowest tone, another recipe.
  - kind: choice
    ask: What shows that?
    right:
    - You can hear which one plays
    wrong:
    - t: Both of them can play a 440 Hz
      note: That’s about the note, not about the recipe.
    - t: The violin is usually played louder
      note: More of everything would be the same recipe.
    reply: If the recipes were equal, so would be the sound.
  prompt: '**Claim:** two instruments that play the same note are made of the same tones, equally strong.'
  reference_answer: The lowest tone sets the note. The others make it sound like a flute or a violin.
  difficulty: 2
- key: true-for-recipes-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if a sound looks like a zigzag, there are no smooth waves in it.”'
  - Add three smooth waves, and the sum already has steep sides.
  - So you can’t tell from the shape. The claim breaks.
  parts:
  - kind: choice
    ask: Is that so?
    right:
    - Not always
    wrong:
    - t: Yes, always
      note: What if an instrument has a tone there as well?
    inOrder:
    - Yes, always
    - Not always
    reply: The filter can’t tell whose 100 Hz it is.
  - kind: choice
    ask: What shows that?
    right:
    - A bass plays a tone at 100 Hz, too
    wrong:
    - t: The hum is louder than the music
      note: Loud or quiet, it’s at one frequency. That’s what makes it easy.
    - t: The hum has a tone at 200 Hz as well
      note: Then you take that out, too. The question is what else you lose.
    reply: Take out 100 Hz, and a piece of the bass goes with it.
  prompt: '**Claim:** you can always take a hum of 100 Hz out of the music and lose nothing else.'
  reference_answer: Taking out a tone takes it out for everybody who plays it.
  difficulty: 2
  case_of: true-for-recipes
- key: true-for-recipes-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Take another claim: “if a sound looks like a zigzag, there are no smooth waves in it.”'
  - Add three smooth waves, and the sum already has steep sides.
  - So you can’t tell from the shape. The claim breaks.
  parts:
  - kind: choice
    ask: Does it hold?
    right:
    - Yes, always
    wrong:
    - t: Not always
      note: Add the same waves twice. Do you get two different sums?
    inOrder:
    - Yes, always
    - Not always
    reply: Equal parts, equal sum.
  - kind: choice
    ask: What makes it true?
    right:
    - The sound is nothing but the sum of its tones
    wrong:
    - t: There are only very few sounds in the world
      note: There are as many as there are recipes.
    - t: Tones can’t be measured one by one
      note: They can. That’s the test with multiplying and adding.
    reply: That’s why a phone can send the recipe and not the sound.
  prompt: '**Claim:** if two sounds have the same recipe, with the same heights and the same starts, they’re the
    same sound.'
  reference_answer: The recipe is the sound, written in another way. Nothing is lost.
  difficulty: 2
  case_of: true-for-recipes
- key: tone-code
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - sound = [0, 4, 0, -4]
  - tone = [0, 1, 0, -1]
  - pairs = zip(sound, tone)
  - print(sum(s * t for s, t in pairs))
  solved:
  - 'A test, by hand: [0, 2, 0, -2] with [0, 1, 0, -1].'
  - 'Products: 0, 2, 0, 2. Their sum is 4, and the tone with itself gives 2.'
  - '4 ÷ 2 = 2 parts. To take it out, take away 2 × tone at each moment: nothing is left.'
  parts:
  - kind: number
    ask: What does it print?
    right: 8
    slips:
    - t: 0
      note: −4 × −1 is plus 4.
    - t: 4
      note: There are two products of 4.
    reply: 0 + 4 + 0 + 4 = 8.
  - kind: choice
    ask: One part of this tone gives 2. So what’s in the sound?
    right:
    - 4 parts of this tone
    wrong:
    - t: 8 parts of this tone
      note: Divide by what one part gives.
    - t: 2 parts of this tone
      note: 2 is what one part gives.
    reply: 8 ÷ 2 = 4.
  prompt: A test for one tone. Read the code before you run it.
  reference_answer: The sound is 4 × tone.
  difficulty: 2
- key: tone-code-2
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - sound = [0, 4, 0, -4]
  - tone = [1, -1, 1, -1]
  - pairs = zip(sound, tone)
  - print(sum(s * t for s, t in pairs))
  solved:
  - 'A test, by hand: [0, 2, 0, -2] with [0, 1, 0, -1].'
  - 'Products: 0, 2, 0, 2. Their sum is 4, and the tone with itself gives 2.'
  - '4 ÷ 2 = 2 parts. To take it out, take away 2 × tone at each moment: nothing is left.'
  parts:
  - kind: number
    ask: What does it print?
    right: 0
    slips:
    - t: 8
      note: 4 × −1 is −4, and −4 × −1 is 4.
    - t: -8
      note: −4 × −1 is plus 4.
    reply: 0 − 4 + 0 + 4 = 0.
  - kind: choice
    ask: What does that tell you?
    right:
    - This tone isn’t in the sound
    wrong:
    - t: The sound is silent
      note: It goes up to 4.
    - t: The code is broken, a sum can’t be 0
      note: 'It can: plus and minus cancel.'
    reply: Half of the products are plus, the other half minus.
  prompt: The same sound, another tone. Read the code before you run it.
  reference_answer: Every tone but its own gives 0.
  difficulty: 2
  case_of: tone-code
- key: tone-code-3
  concept: pure-tones
  kind: check
  dimension: application
  format: steps
  code:
  - sound = [2, 3, 2, -7]
  - tone = [0, 1, 0, -1]
  - pairs = zip(sound, tone)
  - clean = [s - 5 * t for s, t in pairs]
  - print(max(clean))
  solved:
  - 'A test, by hand: [0, 2, 0, -2] with [0, 1, 0, -1].'
  - 'Products: 0, 2, 0, 2. Their sum is 4, and the tone with itself gives 2.'
  - '4 ÷ 2 = 2 parts. To take it out, take away 2 × tone at each moment: nothing is left.'
  parts:
  - kind: number
    ask: What does it print?
    right: 2
    slips:
    - t: 3
      note: That’s the top before line 4 takes the tone out.
    - t: -2
      note: max takes the highest one.
    reply: '[2, 3 − 5, 2, −7 + 5] = [2, −2, 2, −2].'
  - kind: choice
    ask: What is left?
    right:
    - Only the other tone
    wrong:
    - t: Nothing
      note: 2, −2, 2, −2 is a fast swing.
    - t: The same tone, but weaker
      note: The list swings twice as often now.
    reply: 2 parts of the fast tone, and no trace of the slow one.
  prompt: 5 parts of this tone are in the sound. Read the code before you run it.
  reference_answer: Take away 5 × tone at each moment, and the rest is clean.
  difficulty: 2
  case_of: tone-code
- key: tone-recall-1
  concept: pure-tones
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: A flute and a violin play the same note.
  reference_answer: Same lowest tone, same note. The recipe above it makes the instrument.
  difficulty: 1
  text: Their {{lowest tone}} is the same, so the {{pitch}} is the same. But the {{higher tones}} are not equally
    strong, and that’s how you tell them apart.
  decoys:
  - speed
  - loudness
  - lowest tones
- key: tone-recall-2
  concept: pure-tones
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A string has its lowest tone at 150 Hz. It also sounds at whole number times that. Which tone comes third,
    in Hz?
  reference_answer: '1, 2, 3 times 150: 150, 300, 450.'
  difficulty: 1
  answer: 450
  tolerance: 0
  unit: Hz
- key: tone-recall-3
  concept: pure-tones
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'You test a sound for one tone: multiply moment by moment, then add up.'
  reference_answer: Equal signs multiply to plus. That only happens all the time if the two swing together.
  difficulty: 1
  text: If the tone is in it, the products are mostly {{plus}}, and the sum is {{large}}. Any other tone gives as
    much plus as minus, and the sum is {{zero}}.
  decoys:
  - minus
  - small
  - one
- key: tone-apply-1
  concept: pure-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'Two pure tones: [0, 1, 0, −1] and [1, −1, 1, −1]. Take 4 parts of the first and 3 parts of the second.
    How high is the sum at the second moment?'
  reference_answer: 4 × 1 + 3 × (−1) = 1.
  difficulty: 2
  answer: 1
  tolerance: 0
- key: tone-apply-2
  concept: pure-tones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You test the sound [1, 6, 1, −8] for the tone [0, 1, 0, −1]. One part of it would give 2. How many parts
    are in the sound?
  reference_answer: 0 + 6 + 0 + 8 = 14, and 14 ÷ 2 = 7.
  difficulty: 2
  answer: 7
  tolerance: 0
- key: tone-distinguish-1
  concept: pure-tones
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Two ways to get rid of a hum: take out its tone, or turn everything down. Which one is meant?'
  reference_answer: One takes a single part out of the sum, the other makes the whole sum smaller.
  difficulty: 3
  groups:
    Take out its tone:
    - The voice stays as loud as before
    - You need to know the frequency of the hum
    Turn everything down:
    - The voice gets quieter, too
    - It works the same for any noise
  replies:
  - piece: You need to know the frequency of the hum
    note: You can only take out a tone if you know which one.
- key: tone-transfer-1
  concept: pure-tones
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A shop counts its visitors every hour for a year. The line goes up and down, in a muddle of many rhythms.
    How do you find out how strong the weekly rhythm is?
  reference_answer: 'The same test: a wave that swings along gives a large sum, all others cancel themselves.'
  difficulty: 3
  options:
  - text: Multiply the line by a wave of 7 days, and add up
    correct: true
  - text: Take the average of all the hours in the year
    note: The average hides every rhythm.
  - text: Look for the highest hour of the year
    note: One hour can’t show you a rhythm.
- key: tone-transfer-2
  concept: pure-tones
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A photo has fine stripes from the scanner, all equally wide. How would you get rid of them without blurring
    the picture?
  reference_answer: Stripes at equal distances are a pure tone in a picture.
  difficulty: 3
  options:
  - text: Take that one wave out of the picture
    correct: true
  - text: Mix each point with its neighbors
    note: That blurs the stripes, and everything else as well.
  - text: Make the whole picture a bit darker
    note: The stripes are still there, only darker.
- key: tone-connect-1
  concept: pure-tones
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: 3 parts of hum are in the sound. The code should take them out, but the hum is still there. Fix the wrong
    line.
  reference_answer: Take away the hum itself, 3 × h at each moment. Taking away 3 only shifts the line down.
  difficulty: 3
  code: true
  lines:
  - sound = [0, 3, 0, -3]
  - hum = [0, 1, 0, -1]
  - pairs = zip(sound, hum)
  - clean = [s - 3 for s, h in pairs]
  - print(clean)
  wrong: 3
  fix: clean = [s - 3 * h for s, h in pairs]
  decoys:
  - clean = [s / 3 for s, h in pairs]
  - clean = [s + 3 * h for s, h in pairs]
  replies:
  - piece: clean = [s / 3 for s, h in pairs]
    note: That makes everything quieter, the hum and all.
  - piece: clean = [s + 3 * h for s, h in pairs]
    note: That adds 3 more parts of hum.
---

## Any shape from smooth waves {#build}
<!-- locator: Idea 1 -->
<!-- concept: pure-tones -->
<!-- short -->

Your phone hears a voice, a plane and a violin as one single line. Now it should take out the plane. For that it has to know what the line is made of.

<!-- figure: 1 -->

### One note, three sounds

<!-- figure: 2 -->

<!-- task: two-tones-one-sound -->

<!-- task: find-the-stranger -->

<!-- task: which-tones-fit -->

## Measure one tone at a time {#measure}
<!-- locator: Idea 2 -->
<!-- concept: pure-tones -->
<!-- short -->

### Multiply, then add

<!-- figure: 3 -->

<!-- task: measure-one-tone -->

### Take it out

<!-- figure: 4 -->

<!-- task: true-for-recipes -->

## Read it before you run it {#together}
<!-- locator: Idea 3 -->
<!-- concept: pure-tones -->
<!-- short -->

<!-- task: tone-code -->

### Tell a friend
Any sound is a sum of pure tones. To see how much of a tone is in it, multiply the two and add up. To take the tone out, take away the whole wave. The rest stays as it was.

Next puzzle: your phone also catches waves that need no air at all. What swings there?

## A sound is a sum {#full-sum}
<!-- locator: Full text -->

Add a few smooth waves, and the sum can have corners, steps and spikes. It also works the other way around: **any sound can be built from pure tones**. Joseph Fourier found that in 1807, and many people didn’t believe it. The list of tones and their heights is the recipe of the sound. Books call it the spectrum.

A string or a flute that plays a steady note swings at a lowest tone, and at 2, 3, 4 times that. The lowest one gives the note its pitch. The others give it its color: lots of them sound bright, few of them sound soft.

## How you measure one tone {#full-measure}
<!-- locator: Full text -->

Write the sound and the tone below each other. Multiply them moment by moment, and add up.

- If the tone is in the sound, the two are often plus together and minus together. Both give a plus. The sum gets large.
- Any other tone is as often with the sound as against it. Plus and minus cancel.

Divide by what one part of the tone would give, and you know how many parts are in it. In this lesson, each tone begins at a moment you know. A real chip tests each tone twice, with two starts a quarter of a wave apart, so that it never misses one.

If you’ve met vectors: this is the dot product of two long lists.

## Take one out {#full-out}
<!-- locator: Full text -->

Once you know that 3 parts of a hum are in there, take away 3 × the hum at each moment. What’s left is the sum of all the others, exactly as they were. Phones do it in calls, and doctors do it with the lines of a heart.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

A filter can’t tell whose tone it takes out. If the bass plays at 100 Hz as well, a piece of the bass goes along with the hum.

And a recipe takes time. To tell 100 Hz from 101 Hz, you have to listen for about a second. In a tenth of a second you can only tell tones apart that are about 10 Hz from each other. So for a sound that changes quickly, you can’t know both exactly: when it was, and which tone it was.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Discrete Fourier Transform](https://www.dspguide.com/ch8.htm) in The Scientist and Engineer’s Guide to Digital Signal Processing by Steven W. Smith, free to read.
- [Fourier: Making Waves](https://phet.colorado.edu/en/simulations/fourier-making-waves) by PhET, where you build sounds from pure tones and hear them.
