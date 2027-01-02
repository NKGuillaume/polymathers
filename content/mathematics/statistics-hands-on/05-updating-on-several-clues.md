---
slug: updating-on-several-clues
title: Updating on several clues
objectives:
- Update a hunch on one clue after another
- Measure how strong a clue is
- Count linked clues only once
concepts:
- updating-on-clues
- linked-clues
exercises:
- key: two-clues-in-a-row
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Keep the other side as it is.
  - Each separate clue multiplies.
  - 'At the end: one side, divided by both together.'
  - 'Smaller case: 1 : 4. One clue, 4 times as likely with a bot, makes it 4 : 4. That’s 50%.'
  parts:
  - kind: number
    ask: 'After the first clue: how many bots for every 20 people?'
    right: 10
    reply: '1 × 10 = 10, so 10 : 20.'
    slips:
    - t: 11
      note: '“10 times as likely” means: multiply.'
    - t: 80
      note: One clue at a time. Start from 1.
  - kind: number
    ask: 'After both clues: how many for every 20?'
    right: 80
    reply: '10 × 8 = 80, so 80 : 20.'
    slips:
    - t: 18
      note: The second clue multiplies what the first one left.
    - t: 8
      note: The first clue still counts.
  - kind: number
    ask: So the chance, in %?
    right: 80
    reply: 80 of 100 is 80%.
    slips:
    - t: 400
      note: 'Divide by everybody: 80 + 20.'
  prompt: 'A sign-up looks odd. Before any clue: 1 bot for every 20 people. Two separate clues turn up. One is 10
    times as likely for a bot, the other 8 times.'
  reference_answer: '1 : 20 becomes 10 : 20, then 80 : 20. 80 of 100 is 80%.'
  difficulty: 2
- key: two-clues-in-a-row-2
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Keep the other side as it is.
  - Each separate clue multiplies.
  - 'At the end: one side, divided by both together.'
  - 'Smaller case: 1 : 4. One clue, 4 times as likely with a bot, makes it 4 : 4. That’s 50%.'
  parts:
  - kind: number
    ask: 'After the first clue: how many fakes for every 27 real ones?'
    right: 3
    reply: '1 × 3 = 3, so 3 : 27.'
    slips:
    - t: 4
      note: '“3 times as likely” means: multiply.'
    - t: 9
      note: One clue at a time. Start from 1.
  - kind: number
    ask: 'After both clues: how many for every 27?'
    right: 9
    reply: '3 × 3 = 9, so 9 : 27.'
    slips:
    - t: 6
      note: The second clue multiplies what the first one left.
    - t: 3
      note: The first clue still counts.
  - kind: number
    ask: So the chance, in %?
    right: 25
    reply: 9 of 36 is 25%.
    slips:
    - t: 9
      note: That’s the count. What share of 9 + 27 is it?
  prompt: 'A review looks odd. Before any clue: 1 fake for every 27 real ones. Two separate clues turn up. One is
    3 times as likely for a fake, the other 3 times.'
  reference_answer: '1 : 27 becomes 3 : 27, then 9 : 27. 9 of 36 is 25%.'
  difficulty: 2
  case_of: two-clues-in-a-row
- key: two-clues-in-a-row-3
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Keep the other side as it is.
  - Each separate clue multiplies.
  - 'At the end: one side, divided by both together.'
  - 'Smaller case: 1 : 4. One clue, 4 times as likely with a bot, makes it 4 : 4. That’s 50%.'
  parts:
  - kind: number
    ask: 'After the first clue: how many frauds for every 30 honest ones?'
    right: 10
    reply: '2 × 5 = 10, so 10 : 30.'
    slips:
    - t: 7
      note: '“5 times as likely” means: multiply.'
    - t: 15
      note: One clue at a time. Start from 2.
  - kind: number
    ask: 'After both clues: how many for every 30?'
    right: 30
    reply: '10 × 3 = 30, so 30 : 30.'
    slips:
    - t: 13
      note: Multiply again, don’t add.
    - t: 16
      note: The second clue multiplies what the first one left.
    - t: 6
      note: The first clue still counts.
  - kind: number
    ask: So the chance, in %?
    right: 50
    reply: 30 of 60 is 50%.
    slips:
    - t: 30
      note: That’s the count. What share of 30 + 30 is it?
    - t: 100
      note: 'Divide by everybody: 30 + 30.'
  prompt: 'An order looks odd. Before any clue: 2 frauds for every 30 honest ones. Two separate clues turn up. One
    is 5 times as likely for a fraud, the other 3 times.'
  reference_answer: '2 : 30 becomes 10 : 30, then 30 : 30. 30 of 60 is 50%.'
  difficulty: 2
  case_of: two-clues-in-a-row
- key: a-clue-for-the-other-side
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Whose clue is it?
  - Multiply the side that shows it more often.
  - Then take the share.
  - 'Smaller case: 1 : 1, and the clue fits people 3 times as well. 1 : 3, so a bot is 1 of 4.'
  parts:
  - kind: choice
    ask: What does this clue do to the chance?
    right:
    - It goes down
    wrong:
    - t: It goes up
      note: Which side shows this clue more often?
    - t: It goes to 0
      note: It’s only more likely for the others, not impossible here.
    reply: The clue speaks for the people.
    inOrder:
    - It goes up
    - It goes down
    - It goes to 0
  - kind: number
    ask: How many people now, for every 3 bots?
    right: 12
    reply: 2 × 6 = 12.
    slips:
    - t: 8
      note: '“Times as likely” means: multiply.'
    - t: 2
      note: That was before the clue.
    - t: 18
      note: This clue multiplies the other side.
  - kind: number
    ask: So the chance now, in %?
    right: 20
    reply: 3 of 15 is 20%.
    slips:
    - t: 60
      note: That was before this clue.
    - t: 80
      note: That’s the chance for the people.
  prompt: A sign-up looks odd. So far it’s 3 bots for every 2 people. Now comes a clue that is 6 times as likely
    for the people.
  reference_answer: 'This clue multiplies the other side: 3 : 12. 3 of 15 is 20%, down from 60%.'
  difficulty: 2
- key: a-clue-for-the-other-side-2
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Whose clue is it?
  - Multiply the side that shows it more often.
  - Then take the share.
  - 'Smaller case: 1 : 1, and the clue fits people 3 times as well. 1 : 3, so a bot is 1 of 4.'
  parts:
  - kind: choice
    ask: What does this clue do to the chance?
    right:
    - It goes down
    wrong:
    - t: It goes up
      note: Which side shows this clue more often?
    - t: It goes to 0
      note: It’s only more likely for the others, not impossible here.
    reply: The clue speaks for the real ones.
    inOrder:
    - It goes up
    - It goes down
    - It goes to 0
  - kind: number
    ask: How many real ones now, for every 4 fakes?
    right: 4
    reply: 1 × 4 = 4.
    slips:
    - t: 5
      note: '“Times as likely” means: multiply.'
    - t: 1
      note: That was before the clue.
    - t: 16
      note: This clue multiplies the other side.
  - kind: number
    ask: So the chance now, in %?
    right: 50
    reply: 4 of 8 is 50%.
    slips:
    - t: 80
      note: That was before this clue.
  prompt: A review looks odd. So far it’s 4 fakes for every 1 real one. Now comes a clue that is 4 times as likely
    for the real ones.
  reference_answer: 'This clue multiplies the other side: 4 : 4. 4 of 8 is 50%, down from 80%.'
  difficulty: 2
  case_of: a-clue-for-the-other-side
- key: a-clue-for-the-other-side-3
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Whose clue is it?
  - Multiply the side that shows it more often.
  - Then take the share.
  - 'Smaller case: 1 : 1, and the clue fits people 3 times as well. 1 : 3, so a bot is 1 of 4.'
  parts:
  - kind: choice
    ask: What does this clue do to the chance?
    right:
    - It goes down
    wrong:
    - t: It goes up
      note: Which side shows this clue more often?
    - t: It goes to 0
      note: It’s only more likely for the others, not impossible here.
    reply: The clue speaks for the honest ones.
    inOrder:
    - It goes up
    - It goes down
    - It goes to 0
  - kind: number
    ask: How many honest ones now, for every 3 frauds?
    right: 9
    reply: 1 × 9 = 9.
    slips:
    - t: 10
      note: '“Times as likely” means: multiply.'
    - t: 1
      note: That was before the clue.
    - t: 27
      note: This clue multiplies the other side.
  - kind: number
    ask: So the chance now, in %?
    right: 25
    reply: 3 of 12 is 25%.
    slips:
    - t: 75
      note: That’s the chance for the honest ones.
  prompt: An order looks odd. So far it’s 3 frauds for every 1 honest one. Now comes a clue that is 9 times as likely
    for the honest ones.
  reference_answer: 'This clue multiplies the other side: 3 : 9. 3 of 12 is 25%, down from 75%.'
  difficulty: 2
  case_of: a-clue-for-the-other-side
- key: how-strong-is-it
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Compare how often each side shows it.
  - Divide the two shares.
  - Multiply the bots’ side, then take the share.
  - 'Smaller case: 80% of bots show it, and 20% of people. 80 ÷ 20 = 4, so the bots’ side times 4.'
  parts:
  - kind: number
    ask: How many times as likely is the clue for a bot?
    right: 6
    reply: 60 ÷ 10 = 6.
    slips:
    - t: 50
      note: That’s the gap. “Times as likely” asks you to divide.
    - t: 60
      note: That’s how often bots show it. Compare it with people.
  - kind: number
    ask: Somebody shows the clue. Chance that it’s a bot, in %?
    right: 50
    reply: '6 : 6, so 6 of 12.'
    slips:
    - t: 60
      note: That’s how often a bot shows it. Turn it round.
  prompt: '60% of bots type an address in one second, and so do 10% of people. Before the clue: 1 bot for every
    6 people.'
  reference_answer: '60 ÷ 10 = 6. 6 : 6 is 50%.'
  difficulty: 2
- key: how-strong-is-it-2
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Compare how often each side shows it.
  - Divide the two shares.
  - Multiply the bots’ side, then take the share.
  - 'Smaller case: 80% of bots show it, and 20% of people. 80 ÷ 20 = 4, so the bots’ side times 4.'
  parts:
  - kind: number
    ask: How many times as likely is the clue for a bot?
    right: 1
    reply: 40 ÷ 40 = 1. Equally likely.
    slips:
    - t: 0
      note: That’s the gap. “Times as likely” asks you to divide.
    - t: 40
      note: That’s how often bots show it. Compare it with people.
  - kind: number
    ask: Somebody shows the clue. Chance that it’s a bot, in %?
    right: 25
    reply: '1 : 3, so 1 of 4. The same as before: both show it equally often.'
    slips:
    - t: 40
      note: That’s how often a bot shows it. Turn it round.
  prompt: '40% of bots sign up at night, and so do 40% of people. Before the clue: 1 bot for every 3 people.'
  reference_answer: '40 ÷ 40 = 1. 1 : 3 is 25%. The clue changed nothing.'
  difficulty: 2
  case_of: how-strong-is-it
- key: how-strong-is-it-3
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Compare how often each side shows it.
  - Divide the two shares.
  - Multiply the bots’ side, then take the share.
  - 'Smaller case: 80% of bots show it, and 20% of people. 80 ÷ 20 = 4, so the bots’ side times 4.'
  parts:
  - kind: number
    ask: How many times as likely is the clue for a bot?
    right: 3
    reply: 90 ÷ 30 = 3.
    slips:
    - t: 60
      note: That’s the gap. “Times as likely” asks you to divide.
    - t: 90
      note: That’s how often bots show it. Compare it with people.
  - kind: number
    ask: Somebody shows the clue. Chance that it’s a bot, in %?
    right: 25
    reply: '3 : 9, so 3 of 12.'
    slips:
    - t: 90
      note: That’s how often a bot shows it. Turn it round.
    - t: 10
      note: That was before the clue.
  prompt: '90% of bots leave the name empty, and so do 30% of people. Before the clue: 1 bot for every 9 people.'
  reference_answer: '90 ÷ 30 = 3. 3 : 9 is 25%.'
  difficulty: 2
  case_of: how-strong-is-it
- key: how-strong-is-it-4
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Compare how often each side shows it.
  - Divide the two shares.
  - Multiply the bots’ side, then take the share.
  - 'Smaller case: 80% of bots show it, and 20% of people. 80 ÷ 20 = 4, so the bots’ side times 4.'
  parts:
  - kind: number
    ask: How many times as likely is the clue for a bot?
    right: 4
    reply: 80 ÷ 20 = 4.
    slips:
    - t: 60
      note: That’s the gap. “Times as likely” asks you to divide.
    - t: 80
      note: That’s how often bots show it. Compare it with people.
  - kind: number
    ask: Somebody shows the clue. Chance that it’s a bot, in %?
    right: 80
    reply: '4 : 1, so 4 of 5.'
    slips:
    - t: 50
      note: That was before the clue.
  prompt: '80% of bots use a new email address, and so do 20% of people. Before the clue: 1 bot for every 1 person.'
  reference_answer: '80 ÷ 20 = 4. 4 : 1 is 80%.'
  difficulty: 2
  case_of: how-strong-is-it
- key: one-clue-or-two
  concept: linked-clues
  kind: check
  dimension: application
  format: sort
  groups:
    Two clues:
    - Typed in one second, address doesn’t exist
    - Signs up 50 times, never moves the mouse
    One clue, twice:
    - Flagged by alarm A, flagged by a copy of A
    - Typed in one second, typed very fast
  replies:
  - piece: Typed in one second, typed very fast
    note: The same fact in other words.
  - piece: Typed in one second, address doesn’t exist
    note: A fast typist can have a real address. These are two facts.
  prompt: Both point to “bot”. Do they count as two separate clues?
  reference_answer: 'Ask: would a real person who shows one nearly always show the other, too? Then it’s one clue,
    said twice.'
  difficulty: 2
- key: one-clue-or-two-2
  concept: linked-clues
  kind: check
  dimension: application
  format: sort
  groups:
    Two clues:
    - Name has 40 letters, comes from a server farm
    - Never scrolls, address doesn’t exist
    One clue, twice:
    - Two lists name it, one copied from the other
    - No first name, no last name, because the form was skipped
  replies:
  - piece: Two lists name it, one copied from the other
    note: The second list knows nothing of its own.
  - piece: No first name, no last name, because the form was skipped
    note: One skipped form leaves both empty.
  prompt: Both point to “bot”. Do they count as two separate clues?
  reference_answer: 'Ask: would a real person who shows one nearly always show the other, too? Then it’s one clue,
    said twice.'
  difficulty: 2
  case_of: one-clue-or-two
- key: one-clue-or-two-3
  concept: linked-clues
  kind: check
  dimension: application
  format: sort
  groups:
    Two clues:
    - Password is “aaaa”, clicks every link at once
    - Arrives at 3:00 sharp, writes in no known language
    One clue, twice:
    - You saw it, and your friend heard it from you
    - It’s in the report, and in a summary of the report
  replies:
  - piece: You saw it, and your friend heard it from you
    note: Your friend only repeats you.
  - piece: Password is “aaaa”, clicks every link at once
    note: Plenty of people have bad passwords and click one link at a time.
  prompt: Both point to “bot”. Do they count as two separate clues?
  reference_answer: 'Ask: would a real person who shows one nearly always show the other, too? Then it’s one clue,
    said twice.'
  difficulty: 2
  case_of: one-clue-or-two
- key: count-it-once
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First pretend: multiply twice.'
  - What does each alarm look at?
  - The same thing counts once.
  - 'Smaller case: two newspapers copy one report. That’s one report, so multiply once.'
  parts:
  - kind: number
    ask: 'If the two were separate clues: the chance of a bot, in %?'
    right: 90
    reply: 1 × 9 × 9 = 81, and 81 of 90 is 90%.
    slips:
    - t: 50
      note: That’s one clue. Here, pretend that both count.
  - kind: choice
    ask: Why don’t they count twice?
    right:
    - The copy repeats the first alarm
    wrong:
    - t: Two alarms can never both count
      note: They can, if they look at different things.
    - t: The second alarm must be broken by now
      note: It works. It just repeats the first.
    reply: One clue, said twice.
  - kind: number
    ask: So what is the chance really, in %?
    right: 50
    reply: '9 : 9, so 50%.'
    slips:
    - t: 90
      note: That counts the same clue twice.
    - t: 10
      note: One clue is left, and it does count.
  prompt: 'Two alarms watch your app, and the second is a copy of the first. Before: 1 bot for every 9 people. Each
    alarm goes off 9 times as often for a bot. Both go off.'
  reference_answer: 'Separate alarms would give 81 : 9. The copy repeats the first alarm. So it counts once: 9 :
    9, which is 50%.'
  difficulty: 2
- key: count-it-once-2
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First pretend: multiply twice.'
  - What does each alarm look at?
  - The same thing counts once.
  - 'Smaller case: two newspapers copy one report. That’s one report, so multiply once.'
  parts:
  - kind: number
    ask: 'If the two were separate clues: the chance of a bot, in %?'
    right: 50
    reply: 1 × 4 × 4 = 16, and 16 of 32 is 50%.
    slips:
    - t: 20
      note: That’s one clue. Here, pretend that both count.
  - kind: choice
    ask: Why don’t they count twice?
    right:
    - Both look at the same typing
    wrong:
    - t: Two alarms can never both count
      note: They can, if they look at different things.
    - t: The second alarm must be broken by now
      note: It works. It just repeats the first.
    reply: One clue, said twice.
  - kind: number
    ask: So what is the chance really, in %?
    right: 20
    reply: '4 : 16, so 20%.'
    slips:
    - t: 50
      note: That counts the same clue twice.
  prompt: 'Two alarms watch your app. Both check only how fast somebody types. Before: 1 bot for every 16 people.
    Each alarm goes off 4 times as often for a bot. Both go off.'
  reference_answer: 'Separate alarms would give 16 : 16. Both look at the same typing. So it counts once: 4 : 16,
    which is 20%.'
  difficulty: 2
  case_of: count-it-once
- key: count-it-once-3
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - 'First pretend: multiply twice.'
  - What does each alarm look at?
  - The same thing counts once.
  - 'Smaller case: two newspapers copy one report. That’s one report, so multiply once.'
  parts:
  - kind: number
    ask: 'If the two were separate clues: the chance of a bot, in %?'
    right: 90
    reply: 1 × 6 × 6 = 36, and 36 of 40 is 90%.
    slips:
    - t: 60
      note: That’s one clue. Here, pretend that both count.
    - t: 75
      note: Two clues multiply, they don’t add.
  - kind: choice
    ask: Why don’t they count twice?
    right:
    - Both read the same list
    wrong:
    - t: Two alarms can never both count
      note: They can, if they look at different things.
    - t: The second alarm must be broken by now
      note: It works. It just repeats the first.
    reply: One clue, said twice.
  - kind: number
    ask: So what is the chance really, in %?
    right: 60
    reply: '6 : 4, so 60%.'
    slips:
    - t: 90
      note: That counts the same clue twice.
    - t: 20
      note: One clue is left, and it does count.
  prompt: 'Two alarms watch your app. Both ask the same list of known bots. Before: 1 bot for every 4 people. Each
    alarm goes off 6 times as often for a bot. Both go off.'
  reference_answer: 'Separate alarms would give 36 : 4. Both read the same list. So it counts once: 6 : 4, which
    is 60%.'
  difficulty: 2
  case_of: count-it-once
- key: the-update-in-code
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  code:
  - bots, people = 1, 99
  - bots = bots + 10 + 10
  - share = bots / (bots + people)
  - 'print(round(share * 100))   # 18'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 1 : 1, then 3 : 1. That’s 3 of 4 in all, so 75%, not 300%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 2
    miss: 'By hand: 1 : 99, then 10 : 99, then 100 : 99. Which line gets something else?'
    reply: Line 2 adds.
  - kind: fix
    ask: Fix it.
    text: bots = bots {{* 10 * 10}}
    tiles:
    - t: '* (10 + 10)'
      note: 'That adds the clues first: 20 instead of 100.'
    - t: '* 10'
      note: That’s only one of the two clues.
    reply: 100 of 199 is about 50%.
    typed:
    - bots = bots * 100
    - bots = 1 * 10 * 10
    - bots = 10 * 10 * bots
    slips:
    - t: bots = 10 * 2
      note: Two clues of 10 make 100, not 20.
  - kind: choice
    ask: Why multiply?
    right:
    - Each clue shows up 10 times as often for a bot
    wrong:
    - t: Multiplying always gives a larger number than adding
      note: With numbers below 1 it gives less. That’s no reason.
    - t: There are two clues
      note: Two things can be added, too. What does “times as likely” mean?
    reply: Ten times as often, and then ten times as often again.
  prompt: 1 bot for every 99 people. Two separate clues, each 10 times as likely for a bot. The code says 18%.
  reference_answer: '“10 times as likely” multiplies the bots’ side, once per clue: 1 × 10 × 10 = 100. 100 : 99
    is about 50%.'
  difficulty: 2
- key: the-update-in-code-2
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  code:
  - bots, people = 3, 7
  - bots = bots * 7
  - share = bots / people
  - 'print(round(share * 100))   # 300'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 1 : 1, then 3 : 1. That’s 3 of 4 in all, so 75%, not 300%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: Can a chance be 300%? Which line makes it?
    reply: Line 3 compares the two sides with each other.
  - kind: fix
    ask: Fix it.
    text: share = bots / {{(bots + people)}}
    tiles:
    - t: (people + 3)
      note: 3 was the bots’ side before the clue. Now it’s 21.
    - t: '100'
      note: That gives 21%. The two sides don’t add up to 100.
    reply: 21 of 28 is 75%.
    typed:
    - share = bots / (people + bots)
    - share = 21 / (21 + 7)
    - share = 21 / 28
    slips:
    - t: share = bots / people / 3
      note: That hides it for this case only.
  - kind: choice
    ask: What does 300% really say?
    right:
    - There are 3 times as many bots as people
    wrong:
    - t: 3 of every 100 are bots
      note: '21 : 7 is far more than that.'
    - t: The clue is 3 times as likely for a bot as for a person
      note: The clue is 7 times as likely.
    reply: True, but it isn’t a chance.
  prompt: 3 bots for every 7 people. One clue, 7 times as likely for a bot. The code says 300%.
  reference_answer: 'The update is right: 21 : 7. A chance divides by everybody, so 21 ÷ 28 = 75%.'
  difficulty: 2
  case_of: the-update-in-code
- key: the-update-in-code-3
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  code:
  - bots, people = 4, 4
  - bots = bots * 1
  - share = bots / (bots + people)
  - 'print(round(share * 100))   # 50'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: 1 : 1, then 3 : 1. That’s 3 of 4 in all, so 75%, not 300%.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - A clue that both show equally often says nothing
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 50% is always right when you’re unsure
      note: Then no clue would ever matter.
    reply: 50% before, 50% after.
  prompt: '4 bots for every 4 people. A clue is equally common on both sides. A tester says: “There was a clue,
    and the number didn’t move. That’s a mistake!”'
  reference_answer: Only a clue that one side shows more often can change your mind. This one is equally likely
    on both sides, so nothing moves.
  difficulty: 2
  case_of: the-update-in-code
- key: clues-recall-1
  concept: updating-on-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: You {{added}} the clues. Each separate clue {{multiplies}} the bots’ side, so it’s {{100}} to 10.
  decoys:
  - forgot
  - '20'
  - halves
  prompt: 'It’s 1 bot to 10 people. Two separate clues each fit bots 10 times as well. A colleague says: “20 to
    10, so 67%.” Finish your answer.'
  reference_answer: 'Each clue multiplies: 1, then 10, then 100. So 100 to 10.'
  difficulty: 1
- key: clues-recall-2
  concept: updating-on-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 90
  tolerance: 0
  unit: '%'
  prompt: It’s 9 bots for every 1 person. What is the chance of a bot, in %?
  reference_answer: 9 of 10 is 90%.
  difficulty: 1
- key: clues-apply-1
  concept: updating-on-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: 1 bot for every 49 people. Two separate clues, each 7 times as likely for a bot. What is the chance of
    a bot after both, in %?
  reference_answer: '1 × 7 × 7 = 49, so 49 : 49. That’s 50%.'
  difficulty: 2
- key: clues-distinguish-1
  concept: updating-on-clues
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  items:
  - 90% of bots, 10% of people
  - 90% of bots, 45% of people
  - 30% of bots, 30% of people
  - 10% of bots, 50% of people
  prompt: Order the clues from the strongest sign of a bot to the strongest sign of a person.
  reference_answer: 'Divide: 90 ÷ 10 = 9, 90 ÷ 45 = 2, 30 ÷ 30 = 1, 10 ÷ 50 = one fifth. How often bots show it
    isn’t enough.'
  difficulty: 3
- key: clues-transfer-1
  concept: updating-on-clues
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: 'You lost your keys: 3 times out of 4 they’re in your coat, otherwise in your bag. You shake the coat
    and hear nothing. Silence is 9 times as likely if they’re in the bag. What is the chance that they’re in the
    coat now, in %?'
  reference_answer: '3 : 1 for the coat becomes 3 : 9. 3 of 12 is 25%.'
  difficulty: 3
- key: copy-recall-1
  concept: linked-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: That’s {{one}} clue, because both apps repeat {{the station}}. If it’s wrong, {{both are}}.
  decoys:
  - two
  - each other
  - one is
  prompt: Two apps say “rain”. Both take their data from one weather station. A friend multiplies twice. Finish
    your answer.
  reference_answer: 'One station, one clue: if it’s wrong, both apps are.'
  difficulty: 1
- key: copy-recall-2
  concept: linked-clues
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 1
  tolerance: 0
  unit: clue
  prompt: One witness tells five friends. All five tell you. How many clues do you have?
  reference_answer: One person saw it. The other five only repeat it.
  difficulty: 1
- key: copy-apply-1
  concept: linked-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: 1 fake for every 5 real reviews. Two alarms go off, each 5 times as often for a fake. The second one is
    a copy of the first. What is the chance of a fake, in %?
  reference_answer: 'The copy adds nothing. 1 × 5 : 5 is 50%.'
  difficulty: 2
- key: copy-distinguish-1
  concept: linked-clues
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Something new:
    - A second friend ate there, too
    - You see a long line at the door
    Nothing new:
    - Your friend praises it again
    - Your friend’s brother repeats it
  replies:
  - piece: Your friend’s brother repeats it
    note: He knows it only from your friend.
  - piece: A second friend ate there, too
    note: That’s another meal, and another opinion.
  prompt: You’re not sure whether a café is good. What tells you something new after a friend praised it?
  reference_answer: New is what your friend’s words don’t already contain.
  difficulty: 3
- key: copy-transfer-1
  concept: linked-clues
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Whether they all have it from one source
    correct: true
  - text: Whether ten is more than half of all sites
    note: Ten copies of one post are still one post.
  - text: Whether the sites look good
    note: Good-looking sites copy from each other, too.
  prompt: Ten websites report the same rumor. What do you check first?
  reference_answer: If all ten copied one post, you have one clue, not ten.
  difficulty: 3
- key: clues-connect-1
  concept: updating-on-clues
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - bots, people = 2, 8
  - bots = bots * 4
  - share = bots / (bots + people)
  - print(round(share * 100, 1))
  wrong: 1
  fix: people = people * 4
  decoys:
  - bots = bots - 4
  - people = people + 4
  replies:
  - piece: people = people + 4
    note: “4 times as likely” multiplies.
  prompt: '2 bots for every 8 people. A clue is 4 times as likely for a person. The code should print the chance
    of a bot: 5.9. Fix the wrong line.'
  reference_answer: 'The clue speaks for people, so it multiplies their side: 2 : 32. 2 of 34 is 5.9%.'
  difficulty: 3
---

## A second clue {#clues}
<!-- locator: Idea 1 -->
<!-- concept: updating-on-clues -->
<!-- short -->

Your bot alarm looks at typing speed. Now you add a second one that checks the email address. How sure are you when both go off?

<!-- figure: 1 -->

### Add one clue at a time
Start with 1 bot for every 99 people, a 1% hunch.

<!-- figure: 2 -->

### The jump in the middle
Back to your guess.

<!-- figure: 3 -->

<!-- task: two-clues-in-a-row -->

<!-- task: a-clue-for-the-other-side -->

<!-- task: how-strong-is-it -->

## Is it really a second clue? {#copies}
<!-- locator: Idea 2 -->
<!-- concept: linked-clues -->
<!-- short -->

### Real people who look like bots
100 real people. 10 type very fast. 10 have an odd address.

<!-- figure: 1 -->

### “Three people told me”
Is Sprout down tonight?

<!-- figure: 2 -->

<!-- task: one-clue-or-two -->

<!-- task: count-it-once -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: updating-on-clues -->
<!-- short -->

### The colleague who can’t be moved
“There are no bots in our app. Zero.”

<!-- figure: 4 -->

<!-- task: the-update-in-code -->

### Tell a friend
Write your hunch as two sides. Each separate clue multiplies one side. A clue that repeats another one counts once.

Next puzzle: you told the boss that both alarms fail only one night in 10,000. Last night, both did.

## Updating step by step {#full-clues}
<!-- locator: Full text -->

Write a hunch as two sides. 1% is **1 : 99**, one bot for every 99 people. People call this the **odds**.

A clue that is 10 times as likely for a bot multiplies the bots’ side by 10: 10 : 99, about 9%. A second, separate clue of the same strength makes it 100 : 99, about 50%. Two good clues took you from 1% to a coin flip. A third one would take you to 1,000 : 99, about 91%.

To go from two sides to a chance, divide one side by both together.

A clue for the other side multiplies the other side. And a clue that both sides show equally often changes nothing, however striking it looks. So what matters isn’t how often a bot shows the clue. It’s how many **times** as often as a person.

## The same clue twice {#full-copies}
<!-- locator: Full text -->

You may multiply only if the clues are separate: if a real person who shows one isn’t more likely to show the other. Two alarms that both measure typing speed are one clue. If one goes off by mistake, so does the other.

It’s the shared cause from the lesson on independence. Three friends who read the same post are one source, not three.

Real clues are often partly linked. Then the second one counts for something, but for less than its full strength.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

If you start at exactly 0, nothing can move you: 0 times 10 is 0, however many clues you see. The same goes for 100%. So leave a little room, even when you feel sure. “1 in 1,000” can learn. “Never” can’t.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Bayes’ rule: odds form](https://www.lesswrong.com/w/bayes-rule-odds-form), a guide that writes odds the same way.
- [The medical test paradox](https://www.3blue1brown.com/lessons/better-bayes) by 3Blue1Brown, a video on the strength of a clue.
