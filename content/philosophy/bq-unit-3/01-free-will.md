---
slug: free-will
title: Free will
objectives:
- Tell two meanings of “free” apart
- Say which fact about a case makes someone more or less responsible
concepts:
- free-will
exercises:
- key: two-kinds-of-free
  concept: free-will
  kind: check
  dimension: application
  format: sort
  groups:
    She was forced or not herself:
    - “They threatened her son”
    - “She was sleepwalking”
    Everything has a cause:
    - “Her genes and her past led to it”
    - “Her brain did it before she knew”
  replies:
  - piece: “Her brain did it before she knew”
    note: If that counts, it counts for everything anybody does.
  prompt: Someone says “she wasn’t free”. What do they mean?
  reference_answer: The first kind applies to some actions. The second applies to every one.
  difficulty: 2
- key: two-kinds-of-free-2
  concept: free-will
  kind: check
  dimension: application
  format: sort
  groups:
    Forced or not myself:
    - “The pills made me confused”
    - “He had a knife”
    Everything has a cause:
    - “That’s how I was raised”
    - “The atoms in my head moved that way”
  replies:
  - piece: “That’s how I was raised”
    note: Everyone was raised somehow. Alone, it excuses either nobody or everybody.
  prompt: “I had no choice!” Which kind of “not free” is it?
  reference_answer: 'Ask: would this excuse work for every action of every person?'
  difficulty: 2
  case_of: two-kinds-of-free
- key: which-fact-excuses
  concept: free-will
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What did they want? Did anyone stand in the way? Could a reason have stopped them?
  - Change one of these facts and see whether your verdict moves.
  - 'Smaller case: you step on a foot because someone pushed you. Or because you were angry.'
  parts:
  - kind: choice
    ask: In which version is Lou most responsible?
    right:
    - 'Version 1: new shoes'
    wrong:
    - t: 'Version 2: the sister'
      note: Lou would never have done it without the threat.
    - t: 'Version 3: the dream'
      note: No reason in the world could have reached Lou.
    reply: Lou wanted it, nobody forced it, and “that’s theft” could have stopped it.
  - kind: choice
    ask: All three have causes. So what makes the difference?
    right:
    - What kind of cause it was
    wrong:
    - t: Whether there was a cause at all
      note: Wanting shoes has causes, too.
    - t: How much money was in the till
      note: It’s $100 each time.
    reply: Through Lou’s own wishes and reasons, or past them.
  prompt: 'Lou takes $100 from a till. Three versions. 1: Lou wants new shoes. 2: a man outside holds Lou’s sister.
    3: Lou is asleep and walks in a dream.'
  reference_answer: 'Compatibilists say: free doesn’t mean *uncaused*. It means caused in the right way, through
    you.'
  difficulty: 2
- key: which-fact-excuses-2
  concept: free-will
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What did they want? Did anyone stand in the way? Could a reason have stopped them?
  - Change one of these facts and see whether your verdict moves.
  - 'Smaller case: you step on a foot because someone pushed you. Or because you were angry.'
  parts:
  - kind: choice
    ask: In which versions is the driver responsible?
    right:
    - Versions 2 and 3
    wrong:
    - t: Only version 2
      note: In version 3, a good reason was there, and the driver ignored it.
    - t: All three, since a light was missed
      note: In version 1, nothing the driver knew or chose led to it.
    reply: Each time there was a moment when a reason could have worked.
  - kind: choice
    ask: What did you look for?
    right:
    - A moment when they could have listened to reasons
    wrong:
    - t: A moment when nothing at all caused what they were doing
      note: Nobody has ever found one.
    - t: How badly the crash ended for the other drivers
      note: That’s the same in all three.
    reply: It doesn’t have to be the last second.
  prompt: 'A driver misses a red light. Version 1: a heart attack that nobody could foresee. Version 2: reading
    a message. Version 3: a heart attack, after the doctor had said “don’t drive”.'
  reference_answer: Responsibility can sit earlier than the act itself.
  difficulty: 2
  case_of: which-fact-excuses
- key: where-they-disagree
  concept: free-will
  kind: check
  dimension: application
  format: steps
  code:
  - all acts have causes      both yes
  - we act on our wishes      both yes
  - that is enough for free   no / yes
  - threats take freedom      both yes
  solved:
  - Which lines do both accept?
  - They part over one meaning. Which word is it?
  - 'Smaller case: “Is a hot dog a sandwich?” They agree on the bread and the sausage.'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 3
    miss: Both accept the causes. What do they answer differently?
    isLog: true
    reply: It’s about what “free” should mean.
  - kind: choice
    ask: Which question brings them forward?
    right:
    - “What do we need free will for?”
    wrong:
    - t: “What happened in your childhood?”
      note: More causes, and both accept causes.
    - t: “Who of you two is cleverer?”
      note: That won’t settle a meaning.
    reply: If it’s for blame and praise, you can ask what blame needs.
  prompt: 'Ada: “Nobody is free.” Ben: “Of course we are.” Numbered lines show what each one thinks.'
  reference_answer: 'Much of the argument is over a word. Not all of it: what blame needs is a real question.'
  difficulty: 2
- key: where-they-disagree-2
  concept: free-will
  kind: check
  dimension: application
  format: steps
  code:
  - replay ends the same      both yes
  - wishes have causes        both yes
  - I acted on my wish        both yes
  - so blame can be fair      no / yes
  solved:
  - Which lines do both accept?
  - They part over one meaning. Which word is it?
  - 'Smaller case: “Is a hot dog a sandwich?” They agree on the bread and the sausage.'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 4
    miss: Both expect the same replay. What do they conclude?
    isLog: true
    reply: Same replay, different verdict.
  - kind: choice
    ask: Which finding would change nothing for either?
    right:
    - A new gene that affects choices
    wrong:
    - t: Blame helps nobody and only hurts
      note: Then Dee might give up blame, for another reason.
    - t: People can’t act on their wishes at all
      note: That would hit Dee’s view at the root.
    reply: Just one more cause. Both expect causes already.
  prompt: 'Cai: “If you rewound the world, you’d do exactly the same. So blame is unfair.” Dee: “I’d do the same
    because I’d want the same. So it was me.”'
  reference_answer: They don’t wait for a discovery. They weigh the same replay differently.
  difficulty: 2
  case_of: where-they-disagree
- key: free-recall-1
  concept: free-will
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Finish the two meanings of “free”.
  reference_answer: Many arguments about free will jump from one to the other.
  difficulty: 1
  text: 'One says: free means I could have done {{otherwise}}, with the very same past. The other says: free means
    I did what I {{wanted}}, nobody {{forced}} me, and reasons could have reached me.'
  decoys:
  - paid
  - less
  - noticed
- key: free-recall-2
  concept: free-will
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Could a good reason have stopped them?
  reference_answer: Being open to reasons is what we look for when we blame someone.
  difficulty: 1
  groups:
    'Yes':
    - Someone who cheats to win
    - Someone who’s lazy today
    'No':
    - Someone having a seizure
    - Someone talking in their sleep
  replies:
  - piece: Someone who’s lazy today
    note: “There’s cake!” might do it.
- key: free-recall-3
  concept: free-will
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put them in order, from least to most free in the everyday sense.
  reference_answer: The more it runs through your own wishes and reasons, the freer.
  difficulty: 2
  items:
  - You’re carried out of the room
  - You leave because someone threatens you
  - You leave because a friend nags you
  - You leave because you feel like a walk
- key: free-apply-1
  concept: free-will
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A man steals to buy drugs. He’s addicted and hates it. What makes this hard to judge?
  reference_answer: 'The philosopher Harry Frankfurt asks: does he *want* to want it?'
  difficulty: 3
  options:
  - text: He acts on a wish that he wishes he didn’t have
    correct: true
  - text: His addiction has a cause, unlike other people’s wishes
    note: Every wish has causes.
  - text: Stealing isn’t wrong if you’re ill
    note: Whether it’s wrong and how much he’s to blame are two things.
- key: free-apply-2
  concept: free-will
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A scientist can predict with 95 out of 100 which button you’ll press. What follows?
  reference_answer: Being predictable and being forced are two things. Those who ask for more than that kind of
    freedom will still worry.
  difficulty: 2
  options:
  - text: Your choices follow a pattern
    correct: true
  - text: You didn’t choose it at all
    note: Your friends can predict your pizza, and you still choose it.
  - text: You can never be blamed for it
    note: Predictable isn’t forced.
- key: free-distinguish-1
  concept: free-will
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “Determinism says that whatever I do, the same thing will happen.” What’s mixed up here?
  reference_answer: 'With fate, your choice makes no difference. With determinism, your choice is one of the causes:
    no studying, no pass.'
  difficulty: 3
  options:
  - text: Determinism with fate
    correct: true
  - text: Determinism with luck
    note: Luck isn’t part of the sentence.
  - text: Causes with reasons
    note: Close, but the sentence is about what my doing changes.
- key: free-transfer-1
  concept: free-will
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A game app sends a push whenever you’re bored, tuned until you can’t put it down. In the everyday sense
    of “free”, what should you ask?
  reference_answer: Persuading gives you a reason. Manipulating works past it.
  difficulty: 3
  options:
  - text: Does it get around my reasons?
    correct: true
  - text: Does the app have a cause?
    note: Everything does.
  - text: Is the app free of charge for me?
    note: Another meaning of “free”. Nice try.
- key: free-connect-1
  concept: free-will
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line jumps too far. Fix it.
  reference_answer: Caused isn’t forced.
  difficulty: 3
  lines:
  - My choice had causes
  - So I was forced to do it
  - I wanted it, and nobody pushed me
  wrong: 1
  fix: But my own wishes were among them
  decoys:
  - So somebody else did it
  - So there was no choice at all
  replies:
  - piece: So somebody else did it
    note: Line 3 says nobody pushed you.
  - piece: So there was no choice at all
    note: That’s the same jump, in other words.
---

## Down to the last atom {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: free-will -->
<!-- short -->

Juno suggested a book, and Ruth took it. “It knew what I’d pick,” she says. “So did I choose at all?” We’ll begin with something simpler than books.

<!-- figure: 1 -->

### Who’s to blame?
<!-- figure: 2 -->

### Caused and excused
<!-- figure: 3 -->

<!-- task: two-kinds-of-free -->

<!-- task: which-fact-excuses -->

## And if it were chance? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: free-will -->
<!-- short -->

### A coin in your head
<!-- figure: 4 -->

<!-- task: where-they-disagree -->

### Tell a friend
Before you argue about whether we’re free, ask: free **in what sense**? Uncaused, or unforced?

Next puzzle: your wishes sit in your brain, and it weighs three pounds. Does it **hurt** in there?

## Three positions {#full-1}
<!-- locator: Full text -->

**Hard determinism.** Everything you do follows from causes that began before you were born. You didn’t choose them. So you’re not free, and nobody really deserves blame. We may still lock up dangerous people, to protect others.

**Libertarianism** (nothing to do with politics). We *are* free in the strong sense: at least sometimes, more than one future is open to us, and we settle which. The hard part: how is that different from chance?

**Compatibilism.** Everything may have causes, and we’re still free, as long as we act on our own wishes and can respond to reasons. The hard part: where do these wishes come from, if not from causes beyond us?

Most philosophers lean toward the third, and that doesn’t settle it.

## What does brain research show? {#full-2}
<!-- locator: Full text -->

In the 1980s, Benjamin Libet measured brain activity that began before people said they’d decided to move a finger. Some took it as the end of free will.

Be careful with that step. The task was to move a finger at some moment, for no reason. That’s far from choosing a job. It’s disputed what the signal means. And that something happens in the brain before you notice it isn’t a surprise: where else would a decision begin?

What it *would* take to threaten everyday freedom: showing that your reasons make no difference to what you do.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Compatibilism](https://plato.stanford.edu/entries/compatibilism/) on the third position and its problems.
- [Arguments for Incompatibilism](https://plato.stanford.edu/entries/incompatibilism-arguments/) on why some say that causes and freedom don’t fit together.
