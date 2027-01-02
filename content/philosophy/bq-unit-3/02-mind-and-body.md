---
slug: mind-and-body
title: Mind and body
objectives:
- Say what each of three views means by “pain”
- Work out what each view says about an octopus or a chip
concepts:
- mind-body
exercises:
- key: who-says-it
  concept: mind-body
  kind: check
  dimension: application
  format: sort
  groups:
    Something apart from the body:
    - “You could know all about the brain and still miss the pain”
    A state of the brain:
    - “Pain just is certain nerve cells firing”
    What it does:
    - “Pain is whatever warns of damage and makes you pull back”
  replies:
  - piece: “Pain is whatever warns of damage and makes you pull back”
    note: It doesn’t say what it’s made of, only what it does.
  prompt: Three views on what pain is. Who says what?
  reference_answer: Apart, made of it, or a job it does.
  difficulty: 2
- key: who-says-it-2
  concept: mind-body
  kind: check
  dimension: application
  format: sort
  groups:
    Something apart from the body:
    - “It could go on without any brain”
    A state of the brain:
    - “It’s these links between these cells”
    What it does:
    - “It’s whatever stores what happened and brings it back”
  replies:
  - piece: “It’s whatever stores what happened and brings it back”
    note: By that, a good notebook is at least on the way.
  prompt: Three views on what a memory is. Who says what?
  reference_answer: Same three answers, another example.
  difficulty: 2
  case_of: who-says-it
- key: what-does-it-predict
  concept: mind-body
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Don’t ask who’s right. Ask: if this view is true, what follows here?'
  - Look at what the view ties pain to.
  - 'Smaller case: “A clock is whatever tells the time.” Is a sundial a clock?'
  parts:
  - kind: choice
    ask: “Pain is *exactly* our kind of nerve cells firing in our kind of brain.” What follows?
    right:
    - The octopus has no pain in that sense
    wrong:
    - t: The octopus has pain, since it pulls back
      note: This view doesn’t ask what it does.
    - t: Nobody has pain, not even we do
      note: We have that kind of brain.
    reply: It has other cells, wired another way.
  - kind: choice
    ask: “Pain is whatever does this job.” What follows?
    right:
    - The octopus has pain
    wrong:
    - t: The octopus only acts as if
      note: For this view, doing the job *is* it.
    - t: We’d have to ask its cells
      note: The view doesn’t care what it’s made of.
    reply: 'It warns, protects and teaches: that’s the job.'
  prompt: An octopus has a nervous system very different from ours. It pulls back from heat, protects the sore spot,
    and avoids that corner from then on.
  reference_answer: The same animal, two answers, and the cause is what each one means by “pain”.
  difficulty: 2
- key: what-does-it-predict-2
  concept: mind-body
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Don’t ask who’s right. Ask: if this view is true, what follows here?'
  - Look at what the view ties pain to.
  - 'Smaller case: “A clock is whatever tells the time.” Is a sundial a clock?'
  parts:
  - kind: choice
    ask: “Pain is whatever does this job.” What must this view say?
    right:
    - If it does the whole job, it’s in pain
    wrong:
    - t: Metal can’t be in pain
      note: This view may not look at the material.
    - t: It’s in pain only if it screams out loud
      note: Octopuses don’t scream, either.
    reply: Some take that as a strength of this view, others as its weak point.
  - kind: choice
    ask: What could its defender still say?
    right:
    - “The hand does only a small part of the job”
    wrong:
    - t: “Engineers surely aren’t allowed to build that”
      note: It’s built already, in the story.
    - t: “Metal is colder than skin is”
      note: Material again.
    reply: Pain also worries you, distracts you, makes you beg. The role may be larger than it seems.
  prompt: In the far future, an engineer builds a hand from metal. It pulls back from heat, protects the dented
    spot, and avoids that corner from then on.
  reference_answer: If you say what it’s for, you have to spell out the whole job.
  difficulty: 2
  case_of: what-does-it-predict
- key: what-is-left-out
  concept: mind-body
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the person know? What’s new to them?
  - 'Ask: is it a new *fact*, or a new *way* to know it?'
  - 'Smaller case: you’ve read everything about cinnamon. Then you taste it.'
  parts:
  - kind: choice
    ask: “She learns something new.” What does that seem to show?
    right:
    - Science’s full story left something out
    wrong:
    - t: Mary hadn’t read enough about light and the eye
      note: In the story she knows all of it.
    - t: Tomatoes aren’t really red
      note: The story isn’t about tomatoes.
    reply: How red *looks*. Frank Jackson used the story to argue for that.
  - kind: choice
    ask: What could someone reply who thinks that it’s all the brain?
    right:
    - She gains a skill, not a new fact
    wrong:
    - t: She already had something red in her room
      note: The story rules that out.
    - t: Nobody can know that much
      note: Maybe. But it’s a thought experiment.
    reply: She can now recognize red and imagine it. That’s a *knowing how*. Jackson himself later changed his mind.
  prompt: 'Mary knows everything science can say about colors: the light, the eye, the brain. But she’s lived in
    a black and white room all her life. Today she walks out and sees a red tomato.'
  reference_answer: One story, two readings. They part over what it is that Mary gains.
  difficulty: 2
- key: what-is-left-out-2
  concept: mind-body
  kind: check
  dimension: application
  format: steps
  solved:
  - What does the person know? What’s new to them?
  - 'Ask: is it a new *fact*, or a new *way* to know it?'
  - 'Smaller case: you’ve read everything about cinnamon. Then you taste it.'
  parts:
  - kind: choice
    ask: What’s the question getting at?
    right:
    - Facts from outside may miss the inside
    wrong:
    - t: Bats are far too rare to be studied well
      note: There are more than a thousand kinds.
    - t: Bats have no inner life at all
      note: Nagel assumes that they do.
    reply: “What it’s like” is the part he means.
  - kind: choice
    ask: What does it *not* show by itself?
    right:
    - That a bat’s mind is no part of its body
    wrong:
    - t: That it’s hard for us to imagine being a bat
      note: That it does show.
    - t: That humans don’t fly by sound
      note: That’s simply true.
    reply: Something can be hard to know from outside and still be the brain.
  prompt: 'You know every bone and nerve of a bat. You know how it finds its way with sound. Thomas Nagel asks:
    do you now know what it’s *like* to be a bat?'
  reference_answer: “We can’t see how” and “it isn’t so” are two claims.
  difficulty: 2
  case_of: what-is-left-out
- key: mind-recall-1
  concept: mind-body
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Finish the three answers to “What’s pain?”
  reference_answer: They’re called dualism, identity theory and functionalism.
  difficulty: 1
  text: 'It’s something {{apart from}} the body. Or it’s a certain {{state}} of the brain. Or it’s whatever plays
    a certain {{role}}: it warns, hurts and makes you pull back.'
  decoys:
  - price
  - louder than
  - drawing
- key: mind-recall-2
  concept: mind-body
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Say what each of these could be made of.
  reference_answer: Functionalists say that minds are like the second kind.
  difficulty: 1
  groups:
    Only one material:
    - gold
    - water
    Anything that does the job:
    - a mousetrap
    - a clock
  replies:
  - piece: a mousetrap
    note: 'Wood, plastic, wire: what counts is that it catches mice.'
- key: mind-recall-3
  concept: mind-body
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: How do you find out what someone means by “it can’t think, it’s only a machine”? Put it in order.
  reference_answer: 'The animal is the test case: not human, and not a machine.'
  difficulty: 2
  items:
  - Ask what they mean by “think”
  - See whether it’s about material or job
  - Apply it to an animal
  - See whether they still like the answer
- key: mind-apply-1
  concept: mind-body
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A tablet takes away pain by blocking nerve cells. Who should be surprised most?
  reference_answer: 'They can still answer: the brain is the door the pain comes through. But then how does it get
    through?'
  difficulty: 2
  options:
  - text: Who thinks that the mind is fully apart
    correct: true
  - text: Who thinks that pain is a brain state
    note: Just what they’d expect.
  - text: Who thinks that pain is a role
    note: Block the signal and the role isn’t played.
- key: mind-apply-2
  concept: mind-body
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '“A computer can’t be sad: it has no hormones.” Which view is the speaker using?'
  reference_answer: Name the view, and you can ask for its reasons.
  difficulty: 2
  options:
  - text: Feelings are a certain body state
    correct: true
  - text: Feelings are whatever does their job
    note: Then another material could do it, too.
  - text: Feelings are apart from any body
    note: Then hormones wouldn’t matter.
- key: mind-distinguish-1
  concept: mind-body
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: About how it works, or about what it’s like?
  reference_answer: The first can be measured. How the second fits in is the hard part of the problem.
  difficulty: 3
  groups:
    How it works:
    - which cells fire when you’re afraid
    - how fast a signal runs to the brain
    What it’s like:
    - how fear feels
    - how coffee tastes to you
  replies:
  - piece: how fear feels
    note: You can measure its traces. The feeling is what you have.
- key: mind-transfer-1
  concept: mind-body
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A company says: “Our bot understands you, because it was built like a brain.” A rival says: “Ours understands
    you, because it does everything that understanding does.” Where do they differ?'
  reference_answer: 'Ask both: how would you notice if it *didn’t* understand?'
  difficulty: 3
  options:
  - text: On whether build or job makes understanding
    correct: true
  - text: On whether the bots understand
    note: Each claims it for its own bot.
  - text: On which bot is faster
    note: Nobody mentioned speed.
- key: mind-connect-1
  concept: mind-body
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One step is too quick. Fix it.
  reference_answer: Imagining shows what you can think, not what there is. Descartes, from unit 1, made a much more
    careful version of this step.
  difficulty: 3
  lines:
  - I can imagine a mind without a body
  - So minds exist without bodies
  - Brain injuries change who people are
  wrong: 1
  fix: So the idea at least makes sense to me
  decoys:
  - So bodies don’t exist, either
  - So line 3 has to be false
  replies:
  - piece: So bodies don’t exist, either
    note: Even further off.
  - piece: So line 3 has to be false
    note: It’s well documented.
---

## Stubbed toe {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: mind-body -->
<!-- short -->

Somebody asks Juno: “Does it hurt when you crash?” Before anyone can answer that, we have to know what hurting *is*. Let’s begin with your own toe.

<!-- figure: 1 -->

### Chip by chip
<!-- figure: 2 -->

### Same behavior, three answers
<!-- figure: 3 -->

<!-- task: who-says-it -->

<!-- task: what-does-it-predict -->

## What’s left over? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: mind-body -->
<!-- short -->

### A hit on the head
<!-- figure: 4 -->

<!-- task: what-is-left-out -->

### Tell a friend
“Can it feel?” is two questions. What do you mean by **feel**: a certain stuff, a certain job, or something extra? And does *it* have that?

Next puzzle: in 1950, somebody was tired of all this and said: let’s just **talk** to the machine.

## Where the three come from {#full-1}
<!-- locator: Full text -->

**Dualism.** Descartes could doubt that he had a body, but not that he was thinking. He concluded that the two must be different things. Princess Elisabeth of Bohemia wrote to him at once and asked the question that has stayed: how can something with no place and no weight move an arm?

**Identity theory.** In the 1950s, philosophers proposed: just as lightning *is* an electric discharge, pain *is* a brain process. No second thing, no puzzle about how they touch.

**Functionalism.** Hilary Putnam and others objected: then an octopus could never be hungry, as its brain is different. Maybe hunger is like “mousetrap”: defined by what it does. This view has shaped how many people think about computers and minds.

## The hard part {#full-2}
<!-- locator: Full text -->

Suppose that one day we can explain everything a brain *does*: how it tells colors apart, stores a name, moves a hand. David Chalmers asks: and why does it **feel** like anything to be one?

He calls that the hard problem. Some think that it shows something missing in physics. Others think that it’ll disappear once we know more, as the puzzle of what makes things alive did.

Nobody has settled it. So be careful with anyone who tells you with certainty that a machine feels, or that it never could.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dualism](https://plato.stanford.edu/entries/dualism/) on the first view and its troubles.
- [Functionalism](https://plato.stanford.edu/entries/functionalism/) on the third.
- [Qualia: The Knowledge Argument](https://plato.stanford.edu/entries/qualia-knowledge/) on Mary and the tomato.
