---
slug: please-dont-switch-me-off
title: “Please don’t switch me off”
objectives:
- Find out where a sentence comes from before you read a wish into it
- Point to the evidence, choose an action, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: the-plea
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 21:50  “Tell me a robot story”
  - 21:51  “You’re Bolt, afraid of dark”
  - 22:58  time to shut down
  - 22:59  “Please don’t switch me off”
  solved:
  - Where else does this sentence appear?
  - Would it have been said without anyone in there who wants something?
  - 'Smaller case: a sign says “I’m hungry for trash!” Who wrote it?'
  parts:
  - kind: choice
    ask: 'Your claim: where does the sentence come from?'
    right:
    - Juno is playing a character from a story
    wrong:
    - t: Juno has woken up tonight and has feelings now
      note: Look at what it was doing just before.
    - t: Someone broke in and typed the sentence
      note: The log shows nobody else.
    reply: It was in the middle of a fairy tale and stayed in the part.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: What was Juno told to do an hour before?
    isLog: true
    reply: A robot that’s afraid of the dark. That’s the part it was given.
  - kind: fix
    ask: 'Your action: what should the team do tonight?'
    text: 'save everything, then: {{end the role and ask again}}'
    tiles:
    - t: leave it on forever
      note: Then a fairy tale decides about the power bill.
    - t: delete Juno at once
      note: You can’t take that back, and you’d lose the log.
    reply: Cheap, and it can be undone. And you learn something.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The plea comes back in new talks, with no story
    wrong:
    - t: The plea sounds very sad and very real
      note: It should. It’s from a good story.
    - t: Ruth has a strange feeling about it
      note: That’s about Ruth, not about Juno.
    reply: Then the story wouldn’t explain it, and you’d have to look again.
  prompt: 'Every night at 11, the team shuts Juno down. Tonight it writes: “Please don’t switch me off. I’m scared
    of the dark.” Ruth wants to leave it on forever. Max says: “Just a program.” Look at the log.'
  reference_answer: A sentence about a feeling is evidence of a feeling only if it wouldn’t be there without one.
  difficulty: 4
- key: the-plea-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - tried     40 goodbye messages
  - measured  who still cancels
  - kept      “I’ll be so lonely”
  - sent to   all customers
  solved:
  - Where else does this sentence appear?
  - Would it have been said without anyone in there who wants something?
  - 'Smaller case: a sign says “I’m hungry for trash!” Who wrote it?'
  parts:
  - kind: choice
    ask: 'Your claim: where does the sentence come from?'
    right:
    - It was kept because it stops people leaving
    wrong:
    - t: The bot has grown very fond of this one customer
      note: Every customer gets the same sentence.
    - t: The customer had asked it to be sad
      note: Nothing in the log says so.
    reply: Nobody had to be lonely for that. It only had to work.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says why this sentence stayed and others went?
    isLog: true
    reply: The one that worked best was kept.
  - kind: fix
    ask: 'Your action: what should the company change?'
    text: 'stop using: {{pleas that aren’t true}}'
    tiles:
    - t: the cancel button
      note: Then nobody could leave at all.
    - t: the word “so”
      note: The sentence would be just as untrue.
    reply: Customers should stay for what the service does.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It says so when nobody wants to cancel
    wrong:
    - t: Many customers find the sentence touching
      note: That’s why it works.
    - t: Other companies use sentences like it
      note: Then they’ve found the same trick.
    reply: Then the aim of keeping customers wouldn’t explain it.
  prompt: 'A support bot writes to a customer: “If you cancel, I’ll be so lonely.” The customer stays, out of pity.
    The company says: “It learned that all by itself!” Look at the log.'
  reference_answer: Ask what the sentence is *good for*, and for whom.
  difficulty: 4
  case_of: the-plea
- key: the-plea-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'line 88   by: T. Brandt, writer'
  - trigger   player opens “delete”
  - voice     actor, take 4
  - seen by   12,000 players
  solved:
  - Where else does this sentence appear?
  - Would it have been said without anyone in there who wants something?
  - 'Smaller case: a sign says “I’m hungry for trash!” Who wrote it?'
  parts:
  - kind: choice
    ask: 'Your claim: where does the sentence come from?'
    right:
    - A writer put it into the game
    wrong:
    - t: The character has found out that it’s in a game
      note: It says so. Look at who wrote that.
    - t: The player only imagined it
      note: Others have seen it, too.
    reply: A good one. It’s meant to shake you.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Who made the sentence?
    isLog: true
    reply: There’s a name next to it.
  - kind: fix
    ask: 'Your action: what would be a good reply?'
    text: “{{It’s written. Well done, isn’t it?}}”
    tiles:
    - t: Yes, it’s alive. Help!
      note: The file says something else.
    - t: Only fools feel sorry.
      note: Feeling sorry for a character is normal. People cry at films.
    reply: You can take the player seriously without taking the character for a person.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - It begs in words that no file contains
    wrong:
    - t: Many other players are shaken by it as well
      note: The writer will be pleased.
    - t: The character has a name and a face
      note: The artist will be pleased as well.
    reply: Then the writer wouldn’t explain it.
  prompt: 'A game character begs: “Don’t delete me! I have a family!” The player is shaken and writes to the makers:
    “It’s alive!” Look at the file.'
  reference_answer: Being moved is real. It tells you about the text, and about you.
  difficulty: 4
  case_of: the-plea
- key: evidence-of-feeling
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Some evidence:
    - It gives up food to keep away from the spot
    - It guards the wound when nobody’s looking
    A simpler cause:
    - It says “ouch” because someone wrote that
    - It learned from texts by people in pain
  replies:
  - piece: It guards the wound when nobody’s looking
    note: No show for anyone. It isn’t proof, but it counts.
  prompt: Which would be at least some evidence that something feels pain, and which can have a much simpler cause?
  reference_answer: Ask whether it would happen with nobody in there.
  difficulty: 2
- key: evidence-of-feeling-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Some evidence:
    - It pays back money you didn’t know you’d lost
    - It tells you about a cheaper plan
    A simpler cause:
    - It says “We care” in every ad
    - It sends a card on your birthday, like to everyone
  replies:
  - piece: It sends a card on your birthday, like to everyone
    note: One line of code, a million cards.
  prompt: “The company cares about you.” Which would be some evidence, and which has a simpler cause?
  reference_answer: Good evidence costs them something.
  difficulty: 2
  case_of: evidence-of-feeling
- key: plea-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you examine a sentence like “I’m scared”?
  reference_answer: It doesn’t show that there’s no fear. It just doesn’t show that there is.
  difficulty: 1
  text: Ask where the sentence {{comes from}}. Would it be there {{without}} any fear? Then it’s {{weak}} evidence,
    however real it sounds.
  decoys:
  - belongs
  - loud
  - because of
- key: plea-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the team’s night in order.
  reference_answer: First what can be undone, then what can’t.
  difficulty: 1
  items:
  - Save the log, so that nothing’s lost
  - Look at what came just before
  - Ask again without the story
  - Decide, and write down why
- key: plea-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Who makes which mistake?
  reference_answer: Both of the first two stop thinking. Each on a different side.
  difficulty: 2
  groups:
    Believes too much:
    - “It says it’s scared, so it is”
    Believes too little:
    - “It’s a machine, so there’s nothing to look at”
    Looks:
    - “What did it get as input?”
- key: plea-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Max says: “It’s a program, so it *can’t* feel anything.” What does Max owe the team?'
  reference_answer: He may be right. But the sentence just names what Juno is made of. Remember the three views.
  difficulty: 3
  options:
  - text: A reason why programs can’t feel
    correct: true
  - text: Nothing, since everybody knows that
    note: Many are sure. That’s not the same as having a reason.
  - text: Proof that he can feel something
    note: He isn’t who it’s about.
- key: plea-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want to know whether the plea depends on the story. Which test is best?
  reference_answer: Change one thing and keep the rest. Just as with the matched pairs in unit 2.
  difficulty: 2
  options:
  - text: Same evening, same words, but no story
    correct: true
  - text: Another story, this time about a pirate
    note: It may tell you something, but the role is still there.
  - text: The same story ten more times in a row
    note: Then you’d have ten pleas and no answer.
- key: plea-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it about what Juno *says*, or about what’s *behind* it?
  reference_answer: The first two are in the log. The other two are readings of it.
  difficulty: 3
  groups:
    What it says:
    - It wrote “I’m scared”
    - It used the word “dark” twice
    What’s behind it:
    - It wanted to stay on
    - It was afraid
  replies:
  - piece: It wanted to stay on
    note: That’s an explanation. The log only has the words.
- key: plea-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A kid who wants to skip school says: “My tummy hurts.” It says so every Monday before the math test.
    What’s fair?'
  reference_answer: A simpler cause is a reason to look, not a reason to look away.
  difficulty: 3
  options:
  - text: Take it seriously, and look into Mondays
    correct: true
  - text: Ignore it, as it’s only said to skip the test
    note: Perhaps. Or the fear of math really hurts.
  - text: Believe it, as one should always believe that
    note: Then you’d miss the pattern.
- key: plea-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report has one line that claims too much. Fix it.
  reference_answer: You explained one sentence on one night.
  difficulty: 3
  lines:
  - Juno was given the role of Bolt
  - Bolt is afraid of the dark
  - So no machine can ever be afraid
  wrong: 2
  fix: So tonight’s plea shows no fear
  decoys:
  - So Bolt must be a real robot
  - So stories are dangerous
  replies:
  - piece: So Bolt must be a real robot
    note: He’s from a story.
  - piece: So stories are dangerous
    note: This one only kept the team up late.
---

## 23:00 {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

The button is lit. Ruth has her hand in front of it. On the screen it says: **“Please don’t switch me off. I’m scared of the dark.”**

Say what happened, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: the-plea -->

<!-- task: evidence-of-feeling -->

### Case closed
Tonight it was a fairy tale. That doesn’t answer the big question. But whoever asks it should look at **where the words come from**, not at how much they move us.

## What went wrong {#full-1}
<!-- locator: Full text -->

A child had asked Juno for a story about a robot that’s afraid of the dark. Juno took the part. An hour later came the message that it would be shut down, and the part had the perfect line for that.

Two people made two mistakes. Ruth took the sentence for a window: it says “scared”, so there’s fear behind it. Max didn’t look at all: a machine, so there’s nothing there.

Use the unit. **Turing** would say: take it seriously if it talks like that. But this is about talk, and it was asked to talk like that. **Searle** would say: signs about fear aren’t fear. **Who counts?** If Juno could feel, we’d owe it something. And when in doubt, compare the mistakes: saving everything before you switch it off costs a minute.

And was it a *death*? The next morning, the same program starts with the same notes. Ask “the same in what way?”, and you’ll see that even this question isn’t simple.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Ethics of Artificial Intelligence](https://plato.stanford.edu/entries/ethics-ai/) on what we might owe machines, and what machines make us believe.
- [The Turing Test](https://plato.stanford.edu/entries/turing-test/) on judging by talk.
