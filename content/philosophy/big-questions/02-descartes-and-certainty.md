---
slug: descartes-and-certainty
title: Descartes and certainty
objectives:
- Tell “I could be wrong” apart from “I have a reason to doubt it”
- Say what survives when everything that can be doubted is thrown out
concepts:
- scepticism
exercises:
- key: which-doubt-hits
  concept: scepticism
  kind: check
  dimension: application
  format: sort
  groups:
    My senses sometimes err:
    - That tower far away is round
    I might be dreaming:
    - I’m sitting at my desk right now
    - There’s a cup in my hand
    A mighty demon deceives me:
    - 2 + 3 = 5
  replies:
  - piece: There’s a cup in my hand
    note: It’s near and clear, so your eyes alone rarely fail. But you’ve held cups in dreams.
  - piece: 2 + 3 = 5
    note: Descartes says that even in a dream, 2 and 3 make 5.
  prompt: Descartes uses stronger and stronger doubts. Which is the weakest one that already hits each belief?
  reference_answer: Far things fool your eyes. A dream can fake a whole room. For sums, he needs the demon.
  difficulty: 2
- key: which-doubt-hits-2
  concept: scepticism
  kind: check
  dimension: application
  format: sort
  groups:
    My senses sometimes err:
    - The straw in my glass is bent
    - A tiny dot on the horizon is a ship
    I might be dreaming:
    - I’m wearing shoes
    A mighty demon deceives me:
    - A square has four sides
  replies:
  - piece: I’m wearing shoes
    note: You feel them on your feet. But in a dream, you would as well.
  - piece: The straw in my glass is bent
    note: Water bends the light. Your eyes err, and you’re wide awake.
  prompt: Once more. Which is the weakest doubt that already hits each belief?
  reference_answer: Start with the gentlest doubt, and go on only if it doesn’t reach.
  difficulty: 2
  case_of: which-doubt-hits
- key: doubt-or-reason
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Two questions: is an error possible? And does anything speak for one?'
  - “Possible” is cheap. Nearly everything is possible.
  - 'Smaller case: a coin could land on its edge. Possible, yes. A reason to expect it, no.'
  parts:
  - kind: choice
    ask: What have you got?
    right:
    - An error is possible, nothing more
    wrong:
    - t: A reason to think it’s open
      note: What speaks for it? You remember the click.
    - t: Proof that the door is really locked
      note: Memory can fail. But that’s true of every memory.
    reply: You could be wrong. Nothing suggests that you are.
  - kind: choice
    ask: What would be a real reason to doubt?
    right:
    - The key is still in the lock at home
    wrong:
    - t: Any door in the world can break some day
      note: So can everything. That says nothing about yours.
    - t: You think of it again and again
      note: Thinking of it more often doesn’t make it likelier.
    reply: Now something speaks for an error.
  prompt: 'You locked the door, and you remember the click. On the bus you think: “What if it’s open?”'
  reference_answer: “I could be wrong” holds for nearly everything. “I have a reason to doubt it” is a claim you
    have to back up.
  difficulty: 2
- key: doubt-or-reason-2
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Two questions: is an error possible? And does anything speak for one?'
  - “Possible” is cheap. Nearly everything is possible.
  - 'Smaller case: a coin could land on its edge. Possible, yes. A reason to expect it, no.'
  parts:
  - kind: choice
    ask: What has the visitor got?
    right:
    - An error is possible, nothing more
    wrong:
    - t: A reason to think it’s the wrong shelf
      note: Which fact about shelf 12 did they name?
    - t: Proof that Juno is wrong
      note: They haven’t looked.
    reply: True of every computer, and every librarian.
  - kind: choice
    ask: What would be a real reason to doubt?
    right:
    - Juno was wrong about shelf 12 yesterday
    wrong:
    - t: Juno is only a program, and programs make mistakes
      note: That alone doesn’t tell you how often it errs.
    - t: Nobody can be certain of anything
      note: Then you could never look for a book.
    reply: Now it’s about this answer.
  prompt: 'Juno says a book is on shelf 12. A visitor says: “Computers can be wrong. I won’t go and look.”'
  reference_answer: A doubt that fits every answer helps with none. Look for one that’s about this case.
  difficulty: 2
  case_of: doubt-or-reason
- key: what-survives
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  code:
  - I have two hands
  - The sun rose today
  - I am thinking right now
  - I slept 8 hours
  solved:
  - Throw a line out if a demon could make you believe it although it’s false.
  - To be fooled, somebody has to be there.
  - 'Smaller case: “I see a red light.” The light may be fake. That it seems red to you isn’t.'
  parts:
  - kind: line
    ask: Tap the line that survives.
    right: 3
    miss: Could the demon make you think this, and it’s false?
    isLog: true
    reply: Even to be fooled, you have to think.
  - kind: choice
    ask: Why can’t the demon fake this one?
    right:
    - Being fooled is already thinking
    wrong:
    - t: The demon isn’t strong enough for that
      note: We’ve assumed that it can fake anything you see or count.
    - t: You’re very sure of it
      note: You’re sure of your hands as well.
    reply: Whoever doubts is thinking, and so exists.
  prompt: A mighty demon feeds you false experiences. You write down four thoughts. Only one can’t be false while
    you think it.
  reference_answer: “I am, I exist” is true whenever you think it. That’s what Descartes finds in his second meditation.
  difficulty: 2
- key: what-survives-2
  concept: scepticism
  kind: check
  dimension: application
  format: steps
  code:
  - This room is cold
  - It seems cold to me
  - The window is open
  - Winter has begun
  solved:
  - Throw a line out if a demon could make you believe it although it’s false.
  - To be fooled, somebody has to be there.
  - 'Smaller case: “I see a red light.” The light may be fake. That it seems red to you isn’t.'
  parts:
  - kind: line
    ask: Tap the line that survives.
    right: 2
    miss: Three of them are about the world. Could it be otherwise?
    isLog: true
    reply: Whatever the room is like, it seems cold to you.
  - kind: choice
    ask: How is that different from “the room is cold”?
    right:
    - It’s only about how it seems to me
    wrong:
    - t: It’s about a colder room
      note: It isn’t about the room at all.
    - t: It’s just a shorter way to say it
      note: The room can be warm while you shiver with fever.
    reply: You gave up the room, and kept the seeming.
  prompt: Same demon. Four more thoughts.
  reference_answer: The demon can fake a cold room. To do that, it has to make it seem cold.
  difficulty: 2
  case_of: what-survives
- key: certainty-recall-1
  concept: scepticism
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Descartes throws out everything he can doubt. What’s left?
  reference_answer: Doubting is thinking, and thinking needs a thinker.
  difficulty: 1
  text: Even if I’m fooled about everything, {{I}} have to be there to be fooled. So “I am” is true whenever I {{think}}
    it. The {{world}} around me doesn’t get that far.
  decoys:
  - the demon
  - see
  - number 2
- key: certainty-recall-2
  concept: scepticism
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put Descartes’s doubts in order, from the gentlest to the strongest.
  reference_answer: Each step takes away more than the one before.
  difficulty: 1
  items:
  - My eyes err about things far away
  - I might be dreaming this room
  - A mighty demon fakes even my sums
- key: certainty-recall-3
  concept: scepticism
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Is it a reason to doubt, or only a possible error?
  reference_answer: A reason is about this case.
  difficulty: 2
  groups:
    A reason to doubt:
    - The scale shows 3 kg with nothing on it
    - Two witnesses tell it differently
    Only possible:
    - Somewhere a scale is surely broken
    - Memories have failed people before
  replies:
  - piece: Memories have failed people before
    note: True, and it speaks against every memory equally.
- key: certainty-apply-1
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “You can’t be certain that the medicine works, so taking it is just faith.” Which mistake is in there?
  reference_answer: Between certain and groundless lies nearly everything we know.
  difficulty: 2
  options:
  - text: It treats “not certain” as “no reason”
    correct: true
  - text: It assumes that the medicine doesn’t work
    note: It doesn’t say that.
  - text: It asks for too little evidence
    note: It asks for certainty, and that’s more than anyone can give.
- key: certainty-apply-2
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: By Descartes’s strict test, which of these must go?
  reference_answer: A dream could fake the laptop.
  difficulty: 2
  options:
  - text: “There’s a laptop in front of me”
    correct: true
  - text: “I’m having a doubt”
    note: To doubt is to think. That stays.
  - text: “It seems to me that I see a laptop”
    note: Only the seeming is claimed. That stays.
- key: certainty-distinguish-1
  concept: scepticism
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which question does each person answer?
  reference_answer: The first kind fits anything. The second kind can be checked.
  difficulty: 3
  groups:
    Could it be wrong?:
    - “Maybe we’re all in a simulation”
    - “A perfect forgery can’t be ruled out”
    Is there evidence that it’s wrong?:
    - “The signature uses a pen from 2020, the date says 1990”
    - “The photo has two different shadows”
  replies:
  - piece: “A perfect forgery can’t be ruled out”
    note: You could say that of every painting in the world.
- key: certainty-transfer-1
  concept: scepticism
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A team won’t launch a website until someone proves that it has no bugs at all. What would be a better
    rule?
  reference_answer: Ask for the evidence the stakes call for, not for certainty.
  difficulty: 3
  options:
  - text: Launch when the tests that matter pass
    correct: true
  - text: Launch right away, since proof is impossible
    note: No proof isn’t a license to skip the checks.
  - text: Wait until everyone feels certain
    note: Feeling certain isn’t evidence either.
- key: certainty-connect-1
  concept: scepticism
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line goes too far. Fix it, so that the rest still holds.
  reference_answer: From “not certain” it doesn’t follow that there’s no reason.
  difficulty: 3
  lines:
  - My senses have fooled me now and then
  - So I can’t be certain of what I see
  - So I have no reason to believe what I see
  - I should check when much depends on it
  wrong: 2
  fix: But I can still have good reasons for what I see
  decoys:
  - So everything I see is false
  - So I should close my eyes
  replies:
  - piece: So everything I see is false
    note: Now and then isn’t always.
  - piece: So I should close my eyes
    note: Then you’d have even less to go on.
---

## The strongest doubt there is {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: scepticism -->
<!-- short -->

Last time, one broken link was enough to lose knowledge. In 1641, René Descartes went further: he threw out **everything** that could possibly be false, to see what stays.

<!-- figure: 1 -->

### Turn up the doubt
<!-- figure: 2 -->

### The one it can’t fake
<!-- figure: 3 -->

<!-- task: which-doubt-hits -->

<!-- task: what-survives -->

## Doubt as a tool {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: scepticism -->
<!-- short -->

### Back at the library
<!-- figure: 4 -->

<!-- task: doubt-or-reason -->

### Tell a friend
Nearly everything could be false. That you’re thinking can’t be, while you think it. But “could be false” is no reason to believe that it is.

Next puzzle: the sun has come up every day so far. What **makes** you think that it will tomorrow?

## What Descartes was after {#full-1}
<!-- locator: Full text -->

Descartes compared it to clearing out a basket of apples. If some might be rotten, you tip them all out and put back only the sound ones. So he used the strongest doubts he could find, one after another.

**The senses** have fooled us about things that are small or far away. **Dreams** can fake a whole room. But even in a dream, he says, two and three make five. So he imagines a mighty, cunning deceiver who makes him go wrong even there.

Then comes the turn. Let the deceiver do what it can: as long as I think that I’m something, it can’t bring it about that I’m nothing. The famous short form, “I think, therefore I am”, is from other books of his. In the *Meditations* he writes that “I am, I exist” is true each time he says it or thinks it.

## Did it work? {#full-2}
<!-- locator: Full text -->

From this one point, Descartes tried to win back the world. He argued that there’s a God who is no deceiver, and so what we see clearly and distinctly is true. Critics in his own time already saw a **circle**: he seems to rely on clear ideas to prove God, and on God to trust clear ideas.

A second worry: does “I think” show a lasting *I*, or only that there’s thinking going on? That question comes back in unit 3.

Most philosophers today don’t demand certainty for knowledge. But the method stays useful. Ask which of your beliefs rest on which others, and what would be left if one of them went.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Descartes’ Epistemology](https://plato.stanford.edu/entries/descartes-epistemology/) follows the doubts, the turn and the circle step by step.
- [Skepticism](https://plato.stanford.edu/entries/skepticism/) sorts the kinds of doubt and the answers to them.
