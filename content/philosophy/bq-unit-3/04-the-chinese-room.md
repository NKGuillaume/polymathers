---
slug: the-chinese-room
title: The Chinese Room
objectives:
- Say which premise the Chinese Room attacks
- Compare Searle’s answer with the best reply to it
concepts:
- chinese-room
exercises:
- key: be-the-room
  concept: chinese-room
  kind: check
  dimension: application
  format: steps
  code:
  - if ○ ◇    write □
  - if ◇ ○    write △ △
  - if ◇ ◇    write ○ □
  - if □      write ◇
  solved:
  - Only follow the rule. Don’t guess at a meaning.
  - Look for the first rule whose left side fits.
  - 'Smaller case: rule “if ○, write △”. You get ○. You write △.'
  parts:
  - kind: line
    ask: Tap the rule that fits.
    right: 2
    miss: Compare the signs one by one, from left to right.
    isLog: true
    reply: ◇ ○ fits rule 2.
  - kind: choice
    ask: You pass △ △ outside. They’re delighted. What did you say to them?
    right:
    - I can’t know that from the rules
    wrong:
    - t: Something friendly, since they’re delighted
      note: You only guess that from their faces.
    - t: The same as what was on the slip
      note: The signs are different.
    reply: You did everything right and don’t know what it was about.
  - kind: choice
    ask: What would you need in order to know?
    right:
    - What the signs stand for
    wrong:
    - t: A rule book with many more rules in it
      note: More signs for signs.
    - t: More practice, so that you get faster
      note: Then you’d be fast, and know just as little.
    reply: That link to the world isn’t in the book.
  prompt: 'You’re sitting in the room. A slip comes in: ◇ ○. You have a rule book and no dictionary. Use the first
    rule that fits.'
  reference_answer: 'That’s how Searle describes a computer: perfect with signs, no idea what they’re about.'
  difficulty: 2
- key: be-the-room-2
  concept: chinese-room
  kind: check
  dimension: application
  format: steps
  code:
  - if ○ ◇    write □
  - if ◇ ○    write △ △
  - if ◇ ◇    write ○ □
  - if □      write ◇
  solved:
  - Only follow the rule. Don’t guess at a meaning.
  - Look for the first rule whose left side fits.
  - 'Smaller case: rule “if ○, write △”. You get ○. You write △.'
  parts:
  - kind: line
    ask: Tap the rule that fits.
    right: 4
    miss: Look for the rule whose left side is just □.
    isLog: true
    reply: Just one sign, rule 4.
  - kind: choice
    ask: Out goes ◇. Outside, somebody starts to cry. What did you do to them?
    right:
    - I can’t know that from the rules
    wrong:
    - t: I insulted them, since they’re crying
      note: Or you wrote “she’s safe”.
    - t: Nothing, since ◇ is only a shape
      note: To them, it’s a word.
    reply: For them it means something. For you it’s a shape.
  - kind: choice
    ask: 'Then somebody tells you: ◇ means “it’s a girl”. What has changed?'
    right:
    - One sign is now tied to the world for me
    wrong:
    - t: The rule book has become longer by a page
      note: Not by one line.
    - t: My answers outside have become better
      note: They were perfect before.
    reply: Same slips, same answers, and now you know what one of them says.
  prompt: 'Next slip: □. The same book. Use the first rule that fits.'
  reference_answer: From outside, nothing changed. From inside, everything did. That’s Searle’s point.
  difficulty: 2
  case_of: be-the-room
- key: the-reply
  concept: chinese-room
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What exactly doesn’t understand, says Searle? And what does, says the reply?
  - Look for the part they see differently.
  - 'Smaller case: no single ant knows how to build the nest.'
  parts:
  - kind: choice
    ask: What does the reply grant to Searle?
    right:
    - The person in the room understands nothing
    wrong:
    - t: No room can ever understand anything
      note: That’s what they dispute.
    - t: The answers of the room are not really that good
      note: Both sides take them to be perfect.
    reply: No single nerve cell in your head understands English, either.
  - kind: choice
    ask: 'Searle answers: “Then I’ll learn the whole book by heart and throw away the room.” What’s he after?'
    right:
    - Now I’m the whole system and still don’t get it
    wrong:
    - t: Now I’ve learned the language after all
      note: He says that he still doesn’t know what a single sign means.
    - t: Now the answers outside get worse
      note: They stay perfect.
    reply: No room left, no understanding, he says.
  - kind: choice
    ask: What can the critics still say?
    right:
    - There may be two minds in one head then
    wrong:
    - t: Nobody can learn such a thick book by heart
      note: Hardly anybody. But that’s just about memory.
    - t: Then the book must have been wrong
      note: It gave perfect answers.
    reply: One speaks English and knows nothing about the other. Strange, yes. Impossible?
  prompt: 'Critics say: “Of course *you* don’t understand the language in there. But you’re only one part. You *with*
    the book, the slips and the notes: the whole system understands it.”'
  reference_answer: 'They part over this: can a whole understand something that none of its parts understands?'
  difficulty: 2
- key: the-reply-2
  concept: chinese-room
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What exactly doesn’t understand, says Searle? And what does, says the reply?
  - Look for the part they see differently.
  - 'Smaller case: no single ant knows how to build the nest.'
  parts:
  - kind: choice
    ask: Which gap does this reply try to close?
    right:
    - The link from the sign to the thing
    wrong:
    - t: The speed at which it gives its answers
      note: Speed was never the trouble.
    - t: The number of rules in the book
      note: It adds eyes, not rules.
    reply: Just what you were missing in the room.
  - kind: choice
    ask: 'Searle answers: “The camera only sends more signs into the room.” What’s he saying?'
    right:
    - Pictures are only numbers to me in there
    wrong:
    - t: Cameras today don’t work well enough for it
      note: A better one would send more numbers.
    - t: Robots must never have eyes
      note: He isn’t forbidding anything.
    reply: In the room, the camera’s picture arrives as another slip of paper.
  - kind: choice
    ask: What would be a fair question to ask Searle?
    right:
    - “What do *your* eyes send to your brain?”
    wrong:
    - t: “Have you ever built a robot yourself, John?”
      note: You don’t have to in order to be right.
    - t: “What does the robot look like?”
      note: That doesn’t touch the argument.
    reply: 'Signals, too. So what’s different in our case? He says: the brain’s own causal powers.'
  prompt: 'Other critics say: “Put the computer into a robot with eyes and hands. Then the sign for “apple” is tied
    to real apples.”'
  reference_answer: Each reply names what might be missing. Ask whether it’s really missing, or only hard to see
    from inside.
  difficulty: 2
  case_of: the-reply
- key: sign-or-sense
  concept: chinese-room
  kind: check
  dimension: application
  format: sort
  groups:
    Only the sign:
    - You copy a word in an alphabet you can’t read
    - You win at a card game by a chart you don’t understand
    What it means:
    - You see “hot” and blow on your soup
    - You laugh at a pun
  replies:
  - piece: You win at a card game by a chart you don’t understand
    note: The chart wins. You do what it says.
  prompt: Does the person here handle the sign, or know what it means?
  reference_answer: Ask whether anything outside the signs comes into play.
  difficulty: 2
- key: sign-or-sense-2
  concept: chinese-room
  kind: check
  dimension: application
  format: sort
  groups:
    Only the sign:
    - the shortest line from node 12 to node 40
    - the code R7 on the map
    What it means:
    - “There’s a wedding there today, go around”
    - “That’s where my school used to be”
  replies:
  - piece: the shortest line from node 12 to node 40
    note: Nodes and lengths. No street, no town.
  prompt: A navigation app and a taxi driver take the same turn. Which are about the sign, which about what it means?
  reference_answer: Searle grants that both arrive.
  difficulty: 2
  case_of: sign-or-sense
- key: room-recall-1
  concept: chinese-room
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Put Searle’s argument together.
  reference_answer: 1980, in “Minds, Brains, and Programs”.
  difficulty: 1
  text: A program follows rules for {{signs}}. Following rules for signs isn’t enough to know what they {{mean}}.
    So running a program isn’t enough for {{understanding}}.
  decoys:
  - cost
  - speed
  - people
- key: room-recall-2
  concept: chinese-room
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which part of the story stands for which part of a computer?
  reference_answer: The story swaps a computer for a person so that you can ask yourself what you’d understand.
  difficulty: 1
  groups:
    Program:
    - the rule book
    Processor:
    - the person who looks up rules
    Input and output:
    - the slips through the slot
- key: room-recall-3
  concept: chinese-room
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Who says what? Put the argument in order.
  reference_answer: Neither side has given up since 1980.
  difficulty: 2
  items:
  - 'Searle: I follow the rules and understand nothing'
  - 'Critics: you’re only a part, the whole understands'
  - 'Searle: then I’ll learn it all by heart'
  - 'Critics: then there’s a second system in your head'
- key: room-apply-1
  concept: chinese-room
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The room’s answers are bad, so it doesn’t understand.” Why doesn’t Searle argue like this?
  reference_answer: That’s what makes it strong. Better answers don’t help against it.
  difficulty: 2
  options:
  - text: In his story, the answers are perfect
    correct: true
  - text: In his story, nobody reads the answers
    note: Outside, they take the room for a native speaker.
  - text: He thinks that bad answers show a mind
    note: He doesn’t say that.
- key: room-apply-2
  concept: chinese-room
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A translation app renders a love letter without a mistake. What would Searle say?
  reference_answer: He isn’t against the app. He’s against the word “understands”.
  difficulty: 2
  options:
  - text: Good work, with nobody who knows what love is
    correct: true
  - text: Bad work, since a machine can’t translate
    note: He’d grant that it’s good.
  - text: It understood the letter, as it made no mistake
    note: That’s just the step he denies.
- key: room-distinguish-1
  concept: chinese-room
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: What’s the difference between what Turing and Searle look at?
  reference_answer: 'Turing: what can it do? Searle: is there somebody who gets it?'
  difficulty: 3
  options:
  - text: Turing looks from outside, Searle from inside
    correct: true
  - text: Turing likes machines, Searle doesn’t
    note: It’s about what counts, not what they like.
  - text: Turing tests how it talks, Searle how it plays
    note: Searle’s room talks as well.
- key: room-transfer-1
  concept: chinese-room
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A student solves every equation by “move it over and flip the sign”. Ask the Chinese Room’s question.
  reference_answer: Rules without sense aren’t only found in computers.
  difficulty: 3
  options:
  - text: Do you know why the sign flips?
    correct: true
  - text: Do you always get the right result?
    note: Yes, always. So did the room.
  - text: Could you do it a bit faster?
    note: Speed isn’t what the room is about.
- key: room-connect-1
  concept: chinese-room
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Someone retells the argument. One line goes beyond it. Fix it.
  reference_answer: Searle himself says that we’re a kind of machine, and we think. He’s against “it’s *only* a
    program”.
  difficulty: 3
  lines:
  - The person follows rules for signs
  - The person understands nothing
  - So no machine can ever think
  wrong: 2
  fix: So following rules alone isn’t enough
  decoys:
  - So the person isn’t thinking
  - So the rules must be wrong
  replies:
  - piece: So the person isn’t thinking
    note: They think all the time, just not in that language.
  - piece: So the rules must be wrong
    note: They work perfectly.
---

## A slot in the door {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: chinese-room -->
<!-- short -->

Juno just answered a letter in Korean. Nobody on the team reads Korean. “It understood that,” says Ruth. Take a seat in a room, and close the door.

<!-- figure: 1 -->

### Work through a few slips
<!-- figure: 2 -->

### What changed?
<!-- figure: 3 -->

<!-- task: be-the-room -->

<!-- task: sign-or-sense -->

## The best reply {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: chinese-room -->
<!-- short -->

### Cells and rooms
<!-- figure: 4 -->

<!-- task: the-reply -->

### Tell a friend
Right answers are one thing. Knowing what they’re **about** is another. Whether a program can ever get from the first to the second is the question.

Next puzzle: a machine scans you, takes you apart, and builds you again on Mars. Was that a **journey**?

## The argument in three lines {#full-1}
<!-- locator: Full text -->

1. A program is defined by its rules for signs (its *syntax*).
2. Rules for signs alone don’t give the signs a meaning (*semantics*).
3. So no program is enough for understanding, just because it’s that program.

The room is there to support line 2. Put yourself in it, and you notice that you don’t understand.

Watch what it does **not** say. It doesn’t say that computers are useless: they can be excellent tools. It doesn’t say that no machine can think: for Searle, the brain is a biological machine, and it thinks. He’s against the idea that the *right program* is all it takes.

## And today’s language models? {#full-2}
<!-- locator: Full text -->

They aren’t a book of fixed rules. They’ve learned from enormous amounts of text which words go together. Does that change the argument?

**No,** some say: they still only deal with signs. They know which words come near “apple”, and have never bitten into one.

**Yes,** others say: in order to continue texts that well, they have to build something like a model of the world inside. Then “only signs” is the wrong description.

**Careful,** say many: “understand” may not be one single thing. Explaining, using, picturing, feeling. Then a system could have some of it and not the rest. Ask which one you need for the task at hand.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Chinese Room Argument](https://plato.stanford.edu/entries/chinese-room/) with all the replies and Searle’s answers.
