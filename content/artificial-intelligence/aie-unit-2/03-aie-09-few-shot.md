---
slug: aie-09-few-shot
title: Examples in the prompt
objectives:
- Choose examples that teach the pattern you mean
- Spot a pattern that got in by accident
concepts:
- ai-few-shot
exercises:
- key: hidden-pattern
  concept: ai-few-shot
  kind: check
  dimension: application
  format: steps
  code:
  - “LINE TOO LONG”       yes
  - “RUDE STAFF”          yes
  - “Office closes at 5”  no
  - “Where is room 21?”   no
  solved:
  - Look for what all the “yes” cases share that the “no” cases don’t.
  - Then find a case that breaks it.
  parts:
  - kind: choice
    ask: What do all “yes” cases share that you didn’t mean?
    right:
    - They’re all in capital letters
    wrong:
    - t: They all talk about the office
      note: “Office closes at 5” does, too, and it’s a “no”.
    - t: They’re all longer than the others
      note: Count them. They’re the shortest.
    reply: Shouting isn’t complaining. Some complain very quietly.
  - kind: choice
    ask: Which example do you add?
    right:
    - “The line was very long today.”  yes
    wrong:
    - t: “WORST OFFICE EVER”  yes
      note: That’s one more in capital letters.
    - t: “Office opens at 9”  no
      note: A calm “no”. You have these already.
    reply: A quiet complaint. Capital letters can’t explain that one.
  prompt: You show these examples for “Is it a complaint?”
  reference_answer: A good example takes the wrong explanation away.
  difficulty: 2
- key: hidden-pattern-2
  concept: ai-few-shot
  kind: check
  dimension: application
  format: steps
  code:
  - dog on grass
  - dog at the beach
  - dog in the snow
  - cat on a sofa
  - cat in a bed
  solved:
  - Look for what all the “yes” cases share that the “no” cases don’t.
  - Then find a case that breaks it.
  parts:
  - kind: choice
    ask: What do all the dogs share that you didn’t mean?
    right:
    - They’re all outdoors
    wrong:
    - t: They all have four legs
      note: So do the cats. That can’t be what sets them apart.
    - t: They’re all animals
      note: The cats are, too.
    reply: The child might call any animal in a garden a dog.
  - kind: choice
    ask: Which picture do you add?
    right:
    - A dog on a sofa
    wrong:
    - t: A dog in a park
      note: One more outdoors.
    - t: A cat on a chair
      note: One more indoors. That only strengthens the mix-up.
    reply: Now “outdoors” doesn’t work anymore.
  prompt: A child learns “dog” from three pictures, and “cat” from two.
  reference_answer: People learn such patterns, too.
  difficulty: 2
  case_of: hidden-pattern
- key: good-example
  concept: ai-few-shot
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - “Is there a card with my photo?”  not urgent
    - “I smell gas in room 3”  urgent
    Adds nothing new:
    - “My card is gone”  urgent
    - “I lost my card again”  urgent
  replies:
  - piece: “I smell gas in room 3”  urgent
    note: It shows that urgent things don’t need a card.
  - piece: “My card is gone”  urgent
    note: You have five of these.
  prompt: Front Desk sorts messages into “urgent” and “not urgent”. So far, you have five about lost cards, all
    urgent. Which new examples help?
  reference_answer: New word with the old answer, or old word with a new answer.
  difficulty: 2
- key: good-example-2
  concept: ai-few-shot
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - A white one that’s poisonous
    - A brown one that’s edible
    Adds nothing new:
    - A white edible one from another forest
    - A bigger white edible one
  replies:
  - piece: A bigger white edible one
    note: White and edible again. “White means edible” gets even stronger.
  prompt: You teach somebody which mushrooms are edible. So far, you’ve shown five white ones, all edible. Which
    ones help?
  reference_answer: 'The first one could save a life: it looks the same.'
  difficulty: 2
  case_of: good-example
- key: shot-recall-1
  concept: ai-few-shot
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What does a model take from examples?
  reference_answer: Two or three well-chosen ones do more than ten of the same kind.
  difficulty: 1
  text: What they have in {{common}}, even if you didn’t {{mean}} it. So include cases that look {{alike}} but get
    different answers.
  decoys:
  - color
  - see
  - long
- key: shot-recall-2
  concept: ai-few-shot
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which of these can an example show better than a rule?
  reference_answer: If you can say it in one clear line, say it. If not, show it.
  difficulty: 2
  groups:
    Better with an example:
    - The tone of a reply
    - How a tricky case is sorted
    A rule is enough:
    - At most 200 characters
    - Write in Spanish
  replies:
  - piece: The tone of a reply
    note: “Friendly but not silly” means something else to everyone. A sample doesn’t.
- key: shot-apply-1
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: All of your example answers have exactly three sentences. No rule mentions length. What happens with a
    question that only needs one word?
  reference_answer: Length is a pattern, too. Mix it, if you want it mixed.
  difficulty: 2
  options:
  - text: You’ll probably get three sentences
    correct: true
  - text: You’ll get one word, as that’s enough
    note: It could. But it has never seen a short answer from you.
  - text: You’ll get an error, as no rule fits
    note: There’s no error. It just continues.
- key: shot-apply-2
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A test goes wrong: “Card for my dog?” is sorted as urgent. You put exactly this message into the prompt
    as an example. The test passes now. What do you know?'
  reference_answer: A case that’s in the prompt is used up as a test. Take a new one of the same kind.
  difficulty: 3
  options:
  - text: Only that it can copy this one
    correct: true
  - text: That it now understands what “urgent” means
    note: Try it with a cat.
  - text: That the test set is too easy for it
    note: One case moved from the test into the prompt. You learn nothing about the rest.
- key: shot-apply-3
  concept: ai-few-shot
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: '12 examples: 9 urgent, 3 not. You want the same number of both and only *add* examples. How many do you
    need?'
  reference_answer: 9 − 3 more “not urgent” ones. Choose them so that they look like the urgent ones.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: examples
- key: shot-distinguish-1
  concept: ai-few-shot
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: You show ten examples in the prompt. A colleague trains the model with 1,000 examples. What’s the difference?
  reference_answer: Without them, the next request knows nothing about them. You’ll meet training in unit 3.
  difficulty: 3
  options:
  - text: Yours only count for this request
    correct: true
  - text: Yours are forgotten, the others are looked up
    note: Trained examples aren’t looked up. They’ve changed the model itself.
  - text: There’s none besides the number of them
    note: Yours don’t change the model at all.
- key: shot-transfer-1
  concept: ai-few-shot
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A new cashier sees three customers show their ID. All three are young and buy wine. He now asks every
    young person for an ID, also for bread. What’s missing?
  reference_answer: Show the case in which his rule and the right rule say different things.
  difficulty: 4
  options:
  - text: A young customer who buys bread, no ID
    correct: true
  - text: Another young customer with wine, and an ID
    note: That makes the wrong rule even stronger.
  - text: An older customer with wine, and no ID
    note: 'That supports it, too: it was about age, he’ll think.'
- key: shot-connect-1
  concept: ai-few-shot
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One example teaches the wrong thing. Fix it.
  reference_answer: The first two show how to be honest. The third shows that guessing is fine, too.
  difficulty: 3
  lines:
  - '“Fee due?”  answer: “May 8, see notice”'
  - '“Pool hours?”  answer: “Not in notice”'
  - '“Gym fee?”  answer: “Around $20”'
  wrong: 2
  fix: '“Gym fee?”  answer: “Not in notice”'
  decoys:
  - '“Gym fee?”  answer: “Maybe $20”'
  - '“Gym fee?”  answer: “Cheap”'
  replies:
  - piece: '“Gym fee?”  answer: “Maybe $20”'
    note: Still guessed, only shyer.
  - piece: '“Gym fee?”  answer: “Cheap”'
    note: Where does that come from?
---

## Three cards, three times urgent {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-few-shot -->
<!-- short -->

Some things are hard to put into a rule. So you *show* them. Front Desk will carry on with the pattern. But with which one?

<!-- figure: 1 -->

### One example more
<!-- figure: 2 -->

<!-- task: hidden-pattern -->

### Which example is worth it?
The fifth of the same kind doesn’t help. What helps is a case that **looks like** the others and gets **another** answer.

<!-- task: good-example -->

### Tell a friend
Examples teach what they have in common. So before you send them, ask yourself: what else do they have in common?

## A worked example {#full-1}
<!-- locator: Full text -->

Front Desk is supposed to shorten messages for the staff. You write two examples:

- “Hi, I’m Mia, I lost my card on the bus” becomes “Lost card (bus)”
- “Hello, Tom here, my card doesn’t open door 4” becomes “Card fails (door 4)”

Then a message comes in: “When does the office open?” You get: “Lost card (office)”. What happened?

Both examples are about cards. “Something with a card (place)” is what they have in common. So you add a third:

- “What does the gym cost?” becomes “Asks: gym price”

It has a new topic, and it’s a question instead of a problem. The next message, “When does the office open?”, becomes “Asks: opening hours”. Three different examples did more than twenty about cards would have.

## Order and number {#full-2}
<!-- locator: Full text -->

**How many?** Three to five different ones are a good start. Each one costs tokens in *every* request. If more don’t improve your test result, leave them out.

**In which order?** Some models lean toward the answer they saw last, or toward the one they saw most often. So mix the answers, instead of putting all the “urgent” ones first and all the others after them. Test it: same examples, other order. If the results jump around, the examples are too few or too alike.

**Mark them clearly.** The model should see where an example ends and where the real message begins. A label such as “Example:” in front of each is enough.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct) recommends three to five varied examples.
