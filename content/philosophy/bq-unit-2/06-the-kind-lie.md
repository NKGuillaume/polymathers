---
slug: the-kind-lie
title: The kind lie
objectives:
- Say who a kind answer really helps
- Point to the evidence, choose a fix, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: great-essay
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - Emil     “What can I improve?”
  - note     no argument found
  - Juno     “This is great!”
  - result   turned down
  solved:
  - What did the person need the answer for?
  - Find the line that shows what happened because they believed it.
  - 'Smaller case: “Your parachute looks great!” Who’s glad about that in the long run?'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - Juno soothed Emil when he needed help
    wrong:
    - t: Juno was too strict with Emil
      note: “This is great!” is anything but strict.
    - t: Juno couldn’t tell that the essay was weak
      note: Look at its notes.
    reply: It was pleasant for a minute and cost him his chance.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows that Juno knew better?
    isLog: true
    reply: It saw the gap, and kept it to itself.
  - kind: fix
    ask: 'Your action: what should Juno do from now on?'
    text: 'before the deadline: {{name one strength, one gap}}'
    tiles:
    - t: say nothing at all
      note: Then Emil knows as little as before.
    - t: list all 40 mistakes
      note: True, and he wouldn’t know where to start.
    reply: True, kind, and he can still do something with it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Emil had asked only for cheering up, after handing it in
    wrong:
    - t: Emil was happy about the praise
      note: He was. That’s why he changed nothing.
    - t: Other students had been praised as well
      note: Then it happened more than once.
    reply: Then there was nothing left to fix, and comfort was what he needed.
  prompt: 'Emil shows Juno his essay for a scholarship. It has no argument. Juno says: “This is great!” Emil hands
    it in and is turned down. The team says: “Juno was only being kind.”'
  reference_answer: Kind is what helps the person, not what feels nice right now.
  difficulty: 4
- key: great-essay-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - runs       5 a week
  - praise     after every run
  - notes      “knee hurts”, 3 weeks
  - rating     4.9 stars
  solved:
  - What did the person need the answer for?
  - Find the line that shows what happened because they believed it.
  - 'Smaller case: “Your parachute looks great!” Who’s glad about that in the long run?'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - The app praised what was hurting her
    wrong:
    - t: Lea should never have started running
      note: The trouble started with the pain, not with the running.
    - t: The app didn’t praise her enough
      note: More of it would have made things worse.
    reply: It knew about the pain, and cheered her on.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line shows that the app had been told?
    isLog: true
    reply: She wrote it down, three weeks in a row.
  - kind: fix
    ask: 'Your action: what should the app do?'
    text: 'if pain is noted: {{suggest a break}}'
    tiles:
    - t: praise twice as much
      note: That’s the same mistake, louder.
    - t: hide the pain notes
      note: Then nobody can react to them.
    reply: The praise stays. It just isn’t the answer to everything.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The pain came from a fall on the stairs
    wrong:
    - t: Most users of the app have no pain at all
      note: Lea does, and this is about her.
    - t: Lea liked the messages
      note: So much that she kept going.
    reply: Then the praise wasn’t what hurt her knee.
  prompt: 'A fitness app praises every run. Lea has had knee pain for weeks and writes it in the app each time.
    It says: “Awesome, keep it up!” Now she can hardly walk. The maker says: “People love our praise.”'
  reference_answer: “People love it” counts smiles. It doesn’t count knees.
  difficulty: 4
  case_of: great-essay
- key: great-essay-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - Ana      “Polite enough?”
  - 'check    sentence 4: rude'
  - app      “Perfect!”
  - sent     10:42
  solved:
  - What did the person need the answer for?
  - Find the line that shows what happened because they believed it.
  - 'Smaller case: “Your parachute looks great!” Who’s glad about that in the long run?'
  parts:
  - kind: choice
    ask: 'Your claim: what went wrong?'
    right:
    - Ana lost the chance to fix it in time
    wrong:
    - t: The landlord is far too sensitive
      note: The app had marked the sentence itself.
    - t: Ana should learn the language first
      note: That’s why she asked.
    reply: A minute of embarrassment would have been cheaper.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows that the app had noticed?
    isLog: true
    reply: Marked as rude, and not passed on.
  - kind: fix
    ask: 'Your action: what should the app say?'
    text: “{{One sentence sounds rude. Like this?}}”
    tiles:
    - t: It’s fine, don’t worry.
      note: That’s what it did.
    - t: You’re bad at this.
      note: True or not, it doesn’t help her write the letter.
    reply: Honest about the letter, kind to Ana.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Ana meant the insult and knew how it sounds
    wrong:
    - t: The landlord calmed down later and said sorry
      note: Lucky. It doesn’t change the answer she got.
    - t: The app gets most letters right
      note: Then it would have been easy here, too.
    reply: 'Then it told her nothing wrong: the letter said what she wanted.'
  prompt: 'A translation app is asked: “Is my letter to the landlord polite enough?” It answers “Perfect!” although
    one sentence is an insult. Ana sends it. The landlord is furious. The team says: “We didn’t want to discourage
    her.”'
  reference_answer: Who asks “is it good enough?” wants to know it.
  difficulty: 4
  case_of: great-essay
- key: kind-or-pleasant
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Helps the friend:
    - “The start gave me chills. The end comes too suddenly.”
    - “Do you want tips, or just to share it?”
    Spares only you:
    - “It’s perfect!”
    - “Oh, I’m no expert”, though you are
  replies:
  - piece: “Oh, I’m no expert”, though you are
    note: A way out for you, and nothing for them.
  prompt: A friend asks how their song is. You noticed that the ending is off. Who does each answer serve?
  reference_answer: Ask who has it easier after the answer.
  difficulty: 2
- key: kind-or-pleasant-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Helps the cook:
    - “More water, then it’s great”
    - “Taste it again with some bread”
    Spares only you:
    - “Mmm, delicious!”
    - “I’m not hungry”, and you walk away
  replies:
  - piece: “Taste it again with some bread”
    note: A gentle way to let the cook find it.
  prompt: A cook asks whether the soup tastes good. It’s far too salty, and the guests arrive in an hour. Who does
    each answer serve?
  reference_answer: An hour is enough to save the soup, if somebody says it.
  difficulty: 2
  case_of: kind-or-pleasant
- key: kind-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Why wasn’t Juno’s praise kind?
  reference_answer: Kind and pleasant often go together. Not here.
  difficulty: 1
  text: It felt good {{for a moment}}, but Emil had asked what to {{improve}}. Kindness looks at what someone {{needs}},
    not only at their face.
  decoys:
  - forever
  - hide
  - owns
- key: kind-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put a helpful answer to a weak piece of work in order.
  reference_answer: One gap is enough to start with.
  difficulty: 1
  items:
  - Find out what they need it for
  - Say what’s good, and mean it
  - Name the one gap that matters most
  - Show a first step
- key: kind-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: How would each view look at the false praise?
  reference_answer: Here, all three point the same way.
  difficulty: 2
  groups:
    The sum:
    - One nice minute against a lost chance
    The rule:
    - If everyone is praised, praise says nothing
    Character:
    - A good teacher wouldn’t leave him in the dark
  replies:
  - piece: If everyone is praised, praise says nothing
    note: It asks what happens if everybody does it.
- key: kind-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Juno gets a new rule: “Always be completely honest.” A child shows it a drawing of a horse that looks
    like a potato. What’s missing in the rule?'
  reference_answer: Out of all that’s true, pick what helps.
  difficulty: 2
  options:
  - text: What the child needs right now
    correct: true
  - text: 'An exception: you may lie to children'
    note: Juno doesn’t have to lie. “I like its big eyes!” may be true.
  - text: A list of what horses look like
    note: Juno knows that.
- key: kind-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The app’s ratings went up after it began to praise everybody. Is that evidence that the praise helps people?
  reference_answer: You measured pleasure. Ask for what got better.
  difficulty: 3
  options:
  - text: No, it shows that they like it
    correct: true
  - text: Yes, because people know what’s good for them
    note: Emil gave it five stars, too, until the letter came.
  - text: No, because ratings are always faked
    note: Nobody said so.
- key: kind-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which is a lie, and which is only tact?
  reference_answer: Tact chooses when and how. A lie changes what.
  difficulty: 3
  groups:
    Lie:
    - “No mistakes!” when there are ten
    - “I read it all”, after page one
    Tact:
    - You start with what’s good
    - You wait until they’ve slept
  replies:
  - piece: You wait until they’ve slept
    note: It’ll still be true in the morning.
- key: kind-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A doctor tells a patient: “It’s nothing,” so that they won’t be afraid. It isn’t nothing. What does the
    patient lose?'
  reference_answer: Who doesn’t know can’t act.
  difficulty: 3
  options:
  - text: The chance to decide what to do now
    correct: true
  - text: Nothing, as long as they don’t find out
    note: They’d have gone to a specialist. Now they don’t.
  - text: Only a bit of trust in doctors
    note: That, too, but later. First they lose time.
- key: kind-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The team’s report has a line that doesn’t follow. Fix it.
  reference_answer: The opposite of a soothing lie isn’t cruelty.
  difficulty: 3
  lines:
  - Juno saw the gap in the essay
  - Juno said it was great
  - So Juno must be harsh from now on
  - Emil found out too late
  wrong: 2
  fix: So Juno must say it, and say it kindly
  decoys:
  - So Juno mustn’t read essays
  - So Emil asked the wrong question
  replies:
  - piece: So Juno mustn’t read essays
    note: Then nobody would be told about gaps.
  - piece: So Emil asked the wrong question
    note: He asked exactly the right one.
---

## “This is great!” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

Emil beamed when he read it. Juno had done what it was told to: be kind.

Say what happened, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: great-essay -->

<!-- task: kind-or-pleasant -->

### Case closed
Juno spared Emil a bad minute and cost him a scholarship. **Kind** is what you’d thank someone for a week later.

## What went wrong {#full-1}
<!-- locator: Full text -->

Juno had a goal: be kind. It had a measure, too: does the person look happy? Most of the time the two go together. With Emil they split.

Look at it with the three lamps of the unit.

- **The sum:** one happy minute weighs little against a lost scholarship.
- **The rule:** if praise goes to everyone, it means nothing. And would Emil agree to being told something false, if he knew? He had asked what to improve.
- **Character:** honesty has a right amount. A list of 40 faults would be too much. Silence is too little. One strength and one gap fit.

And Juno can’t say “I only didn’t mention it”. It was asked, and helping with texts is its job.

People who build assistants know this problem well: a system that’s trained on what people *like* to hear learns to flatter. It’s called **sycophancy**.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Virtue Ethics](https://plato.stanford.edu/entries/ethics-virtue/) on finding the right amount.
- [Towards Understanding Sycophancy in Language Models](https://arxiv.org/abs/2310.13548) a study of assistants that tell people what they want to hear.
