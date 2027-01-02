---
slug: what-counts-as-knowledge
title: What counts as knowledge
objectives:
- Tell knowing apart from being right by luck
- Find the broken link between a belief and the fact it’s about
concepts:
- knowledge
exercises:
- key: know-or-lucky
  concept: knowledge
  kind: check
  dimension: application
  format: sort
  groups:
    Knows:
    - A nurse reads your fever off a working thermometer
    - A pilot reads the height off a tested gauge
    Just lucky:
    - A fan is “sure” of the winner because of a dream
    - Someone guesses a PIN and it opens the phone
  replies:
  - piece: A fan is “sure” of the winner because of a dream
    note: The dream would have come whoever won.
  - piece: A pilot reads the height off a tested gauge
    note: The gauge moves with the real height. That’s the link.
  prompt: Everyone here is right. Who knows it, and who just got lucky?
  reference_answer: Ask what made them believe it. Would that have warned them if it were false?
  difficulty: 2
- key: know-or-lucky-2
  concept: knowledge
  kind: check
  dimension: application
  format: sort
  groups:
    Knows:
    - A baker smells smoke and finds the burning tray
    - You count the chairs twice and get 12
    Just lucky:
    - A horoscope says “rain”, and it rains
    - A broken scale shows your exact weight
  replies:
  - piece: A broken scale shows your exact weight
    note: It shows that number for everybody.
  - piece: You count the chairs twice and get 12
    note: With 11 chairs, you’d have counted 11.
  prompt: Everyone here is right again. Who knows it, and who just got lucky?
  reference_answer: A reason counts when it would have been different if the fact were different.
  difficulty: 2
  case_of: know-or-lucky
- key: what-is-missing
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Go through three checks: is it true, does the person believe it, does the reason lead to it?'
  - Only one of them fails.
  - 'Smaller case: “I bet it’s heads”, and it is. True, yes. A reason that leads to it, no.'
  parts:
  - kind: choice
    ask: Which check fails?
    right:
    - Your reason leads to it
    wrong:
    - t: It is true
      note: It closes at 6 pm, so that’s fine.
    - t: You believe it
      note: Sam takes Juno’s word for it.
    inOrder:
    - It is true
    - You believe it
    - Your reason leads to it
    reply: Juno would have said 6 pm on any day, whatever the sign says.
  - kind: choice
    ask: What would turn it into knowledge?
    right:
    - Sam reads the hours on the door
    wrong:
    - t: Juno says it again, more firmly
      note: Saying it twice doesn’t connect it to the library.
    - t: The library stays open longer
      note: Then Sam would be wrong as well as lucky.
    reply: The sign changes when the hours change.
  prompt: Sam asks Juno, the library’s new assistant, when the building closes. Juno makes up “6 pm”. Sam believes
    it. The library does close at 6 pm.
  reference_answer: True and believed, but the reason hung in the air. Reading the door fixes that.
  difficulty: 2
- key: what-is-missing-2
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Go through three checks: is it true, does the person believe it, does the reason lead to it?'
  - Only one of them fails.
  - 'Smaller case: “I bet it’s heads”, and it is. True, yes. A reason that leads to it, no.'
  parts:
  - kind: choice
    ask: Which check fails first?
    right:
    - It is true
    wrong:
    - t: You believe it
      note: Lee trusts the app.
    - t: Your reason leads to it
      note: That one is broken, too. But nobody knows something false, whatever the reason.
    inOrder:
    - It is true
    - You believe it
    - Your reason leads to it
    reply: The bus came at 8:02, so “8:10” is false.
  - kind: choice
    ask: Suppose the bus had come at 8:10 after all. Would Lee have known?
    right:
    - No, the app was still frozen
    wrong:
    - t: Yes, because Lee would have been right
      note: Right, like a stopped clock twice a day.
    - t: Yes, because apps are usually right
      note: This one hadn’t updated since yesterday.
    reply: A frozen app shows 8:10 whatever the bus does.
  prompt: The bus app shows “arrives 8:10”. The app has been frozen since yesterday. Lee trusts it. Today the bus
    is early and comes at 8:02.
  reference_answer: False means not known. And true isn’t enough, either.
  difficulty: 2
  case_of: what-is-missing
- key: what-is-missing-3
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Go through three checks: is it true, does the person believe it, does the reason lead to it?'
  - Only one of them fails.
  - 'Smaller case: “I bet it’s heads”, and it is. True, yes. A reason that leads to it, no.'
  parts:
  - kind: choice
    ask: Which check fails?
    right:
    - You believe it
    wrong:
    - t: It is true
      note: The X-ray is clear. The arm is broken.
    - t: Your reason leads to it
      note: The X-ray is a good reason. It’s the rest that’s missing.
    inOrder:
    - It is true
    - You believe it
    - Your reason leads to it
    reply: Max has the proof, and doesn’t accept it.
  - kind: choice
    ask: Max comes round and believes it, because of the X-ray. Does Max know now?
    right:
    - Yes, all three are there
    wrong:
    - t: No, only doctors can know it
      note: Max can rely on a doctor with an X-ray.
    - t: No, Max doubted it before
      note: What counts is the reason Max has now.
    reply: True, believed, and the reason leads to it.
  prompt: 'The doctor shows Max a clear X-ray: the arm is broken. Max says, “I know what you’re saying, but I just
    can’t believe it.”'
  reference_answer: You can hold the proof in your hands and still not know, if you don’t believe it.
  difficulty: 2
  case_of: what-is-missing
- key: find-the-broken-link
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  code:
  - city closes the bridge today
  - bot copies last year’s article
  - site posts “bridge closed”
  - reader believes it
  solved:
  - Follow the fact step by step to the person who believes it.
  - At which step could the fact change without the next step noticing?
  - 'Smaller case: fire → alarm with no battery → you. The alarm is the break.'
  parts:
  - kind: line
    ask: Tap the step where the link to the real bridge breaks.
    right: 2
    miss: At that step, would the text be different if the bridge were open?
    isLog: true
    reply: The old article would say “closed” either way.
  - kind: choice
    ask: Who in this chain still says something true?
    right:
    - All of them, by luck
    wrong:
    - t: Nobody, since the chain is broken
      note: The bridge is closed, so the sentence is true.
    - t: Only the city
      note: The others say the same sentence, and it’s true.
    reply: A broken chain can carry a true sentence. You just can’t rely on it.
  prompt: A news site says the bridge is closed, and it is. Trace how the reader came to believe it.
  reference_answer: The bot copied last year’s article. This year’s closing is a coincidence.
  difficulty: 2
- key: find-the-broken-link-2
  concept: knowledge
  kind: check
  dimension: application
  format: steps
  code:
  - you sleep 7 hours
  - watch battery dies at midnight
  - app fills gap with “7 hours”
  - you believe the app
  solved:
  - Follow the fact step by step to the person who believes it.
  - At which step could the fact change without the next step noticing?
  - 'Smaller case: fire → alarm with no battery → you. The alarm is the break.'
  parts:
  - kind: line
    ask: Tap the step where the link to your real sleep breaks.
    right: 3
    miss: At that step, would the number be different after a short night?
    isLog: true
    reply: It writes 7 for every user without data.
  - kind: choice
    ask: What should the watch show instead?
    right:
    - “No data last night”
    wrong:
    - t: “About 7 hours”
      note: It still doesn’t come from your night.
    - t: “7 hours, 100% sure”
      note: Surer, and no better connected.
    reply: Saying “I don’t know” is the honest step when the link is gone.
  prompt: Your fitness watch says you slept 7 hours, and you did. Trace how you came to believe it.
  reference_answer: The default number happened to match. Next night it won’t.
  difficulty: 2
  case_of: find-the-broken-link
- key: knowledge-recall-1
  concept: knowledge
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'A friend says: “I was right, so I knew it.” Finish your answer.'
  reference_answer: True, believed, and not by luck.
  difficulty: 1
  text: Being right isn’t enough. You also have to {{believe}} it, and your {{reason}} has to lead to the truth,
    so that it isn’t just {{luck}}.
  decoys:
  - prove
  - feeling
  - certainty
- key: knowledge-recall-2
  concept: knowledge
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which change would a good reason notice?
  reference_answer: A reason that never changes isn’t tied to the fact.
  difficulty: 2
  groups:
    It would notice:
    - A working thermometer, when the fever drops
    - A fresh count, when a chair is removed
    It would miss it:
    - A stopped clock, when an hour goes by
    - A lucky charm, when you lose the game
  replies:
  - piece: A lucky charm, when you lose the game
    note: It’s the same charm, whether you win or lose.
- key: knowledge-recall-3
  concept: knowledge
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Somebody tells you something you’re about to act on. Put your questions in order, from the claim back
    to the fact.
  reference_answer: Walk the chain back until you reach the fact, or a gap.
  difficulty: 2
  items:
  - What exactly do they say?
  - Who told them?
  - How did that person find out?
  - Would they have noticed if it weren’t so?
- key: knowledge-apply-1
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A weather app says “no rain today”, and it stays dry. Then you read: the app has shown “no rain” every
    day for a month because of a bug. What do you say about this morning?'
  reference_answer: True belief, no link to the weather.
  difficulty: 2
  options:
  - text: I was right, but I didn’t know it
    correct: true
  - text: I knew it, since it stayed dry
    note: The app would have said so in a storm, too.
  - text: I was wrong, since the app is broken
    note: It stayed dry. The belief was true.
- key: knowledge-apply-2
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A teacher marks 20 answers right. One student guessed every time and still got all 20. What should the
    teacher do to find out who knows the material?
  reference_answer: The reason shows whether the answer was luck.
  difficulty: 2
  options:
  - text: Ask for the reason behind each answer
    correct: true
  - text: Give more points for speed
    note: Guessing is fast.
  - text: Trust the score, since 20 of 20 is perfect
    note: The score says that they were right, not why.
- key: knowledge-distinguish-1
  concept: knowledge
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: What went wrong in each case?
  reference_answer: Three different ways to fall short of knowledge.
  difficulty: 3
  groups:
    It is false:
    - A tested map shows a shop that closed this morning
    It is true by luck:
    - You misread the 5 as a 6, and the train is an hour late
    Nobody believes it:
    - The report with the right number lies unread
  replies:
  - piece: You misread the 5 as a 6, and the train is an hour late
    note: The train does come at 6. But your reason was a mistake.
- key: knowledge-transfer-1
  concept: knowledge
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A detective has the right suspect. The only evidence is a hair that, it turns out, the lab mixed up with
    another case. What should happen next?
  reference_answer: A true belief with a broken reason is where the work starts.
  difficulty: 3
  options:
  - text: Look for evidence that leads to the suspect
    correct: true
  - text: Close the case, since it’s the right person
    note: Nobody in the room can know that yet.
  - text: Let the suspect go for good
    note: The mix-up doesn’t show innocence either.
- key: knowledge-connect-1
  concept: knowledge
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A student writes down why they know the answer. One line breaks the argument. Fix it.
  reference_answer: The reason has to be one that would have failed if the answer were different.
  difficulty: 3
  lines:
  - The answer is 42
  - I believe it is 42
  - I believe it because 42 is my lucky number
  - So I know that it is 42
  wrong: 2
  fix: I believe it because I worked it out and checked it
  decoys:
  - I believe it because I feel very sure
  - I believe it because it is 42
  replies:
  - piece: I believe it because I feel very sure
    note: Feeling sure isn’t a link to the answer.
  - piece: I believe it because it is 42
    note: That it’s true is line 1. Why do you believe it?
---

## Right, but lucky {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: knowledge -->
<!-- short -->

Your city library has a new assistant called **Juno**. It answers questions, and you help the small team that runs it. On day one, something odd happens.

<!-- figure: 1 -->

### Change the second box
<!-- figure: 2 -->

### Same answer, different reason
<!-- figure: 3 -->

<!-- task: know-or-lucky -->

<!-- task: what-is-missing -->

## Where the link breaks {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: knowledge -->
<!-- short -->

### Could the sign be fake?
<!-- figure: 4 -->

<!-- task: find-the-broken-link -->

### Tell a friend
Being right isn’t knowing. Ask: if it weren’t so, would I have noticed? If the answer is no, you were lucky.

Next puzzle: what if **everything** you see could be faked? Is there one thing you’d still know?

## Three parts, and the trouble with them {#full-1}
<!-- locator: Full text -->

For a long time, many philosophers said that you know something when three things come together: it’s **true**, you **believe** it, and you have a **good reason**.

In 1963, Edmund Gettier published a three-page article with examples in which all three are there, and still we wouldn’t say that the person knows. His examples work like a stopped clock that happens to show the right time. You look at it, you have a reason to trust clocks, and you’re right. But you’d have been just as sure if it had been an hour later.

So something more is needed, something that keeps luck out. This lesson uses one popular repair: your reason has to lead to the fact, so that it would have warned you if things had been different. People still argue about the exact wording. Some ask whether the belief came about in a reliable way. Others ask whether you could easily have been wrong.

**Where this test gets hard.** Suppose you look at a real barn in a valley full of painted fake ones. You’re right, and your eyes work. Do you know that it’s a barn? Philosophers disagree, and so may you.

## What it means for answers from a machine {#full-2}
<!-- locator: Full text -->

An assistant like Juno can produce a true sentence in two ways. It can take it from a source that changes when the facts change. Or it can produce something that merely sounds right. The sentence looks the same on your screen.

So don’t ask only “is it right?” Ask “where does it come from, and would it be different if the facts were?” That’s what a link to a source is good for, if you follow it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Analysis of Knowledge](https://plato.stanford.edu/entries/knowledge-analysis/) in the Stanford Encyclopedia of Philosophy: Gettier’s cases and the attempts to repair the definition.
- [Epistemology](https://plato.stanford.edu/entries/epistemology/) covers what else counts as a good reason.
