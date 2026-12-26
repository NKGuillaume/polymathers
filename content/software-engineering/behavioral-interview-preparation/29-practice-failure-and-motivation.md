---
slug: practice-failure-and-motivation
title: Failure and motivation
objectives:
- Practise your stories from five short notes, and not from learned sentences
- Stop an answer that has lost its way, and start it again once, more simply
concepts:
- notes-not-scripts
- starting-again-midway
exercises:
- key: notes-not-scripts-recall-1
  concept: notes-not-scripts
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you write on the card for a story?
  typed: true
  text: At most {{five}} short {{notes}}, and no whole sentences.
  decoys:
  - forty
  - smells
  accept:
  - - '5'
    - Five
  - - Key words
    - Keywords
    - Notes
    - Points
    - Words
    - key words
    - keywords
    - points
    - words
  reference_answer: '"25 too small" is enough. The sentence comes when you tell it.'
  difficulty: 1
- key: notes-not-scripts-recall-2
  concept: notes-not-scripts
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You practise a story aloud three times. What changes each time, and what must stay exactly the same?
  typed: true
  text: The {{sentences}} change. The names and the {{numbers}} stay exactly the same.
  decoys:
  - friends
  - shoes
  accept:
  - - Sentence
    - Sentences
    - Wording
    - Words
    - sentence
    - wording
    - words
  - - Dates
    - Facts
    - Figures
    - Numbers
    - dates
    - facts
    - figures
  reference_answer: It is 40 shirts each time. But you say it a little differently.
  difficulty: 1
- key: notes-not-scripts-apply-1
  concept: notes-not-scripts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You wrote the wrong evening on a notice, and 12 students came for nothing. Now a friend checks each one,
    and in May that caught a mistake. Which card fits this lesson?
  options:
  - text: 'wrong evening / 12 came / friend checks / May: caught one'
    correct: true
  - text: notice board / second floor / blue paper / a Tuesday / rain
    note: This is all background. What went wrong, and what changed?
  - text: failure / felt bad / learned a lot / better now / success
    note: These words fit any story. They will not bring this one back.
  - text: I would like to tell you about the day I made a mistake
    note: This is a sentence from a script. If you lose it, all is gone.
  reference_answer: What went wrong, what it cost, the change and the proof.
  difficulty: 2
- key: starting-again-midway-recall-1
  concept: starting-again-midway
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In the middle of an answer, you no longer know where it is going. What do you do?
  typed: true
  text: I {{stop}}. In one {{sentence}} I say that I begin again, and then I tell it more {{simply}}.
  decoys:
  - sneeze
  - loudly
  accept:
  - - Pause
    - Stop
    - pause
  - - Line
    - Sentence
    - line
  - - Briefly
    - Clearly
    - Shortly
    - Simple
    - Simpler
    - Simply
    - briefly
    - clearly
    - shortly
    - simple
    - simpler
  reference_answer: '"Let me start that again, more simply." No long apology.'
  difficulty: 1
- key: starting-again-midway-recall-2
  concept: starting-again-midway
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The second try is shorter. What stays in it, and what goes?
  typed: true
  text: What I {{did}} and what {{changed}} stay. The {{background}} goes.
  decoys:
  - wore
  - sang
  accept:
  - - Did
    - Do
    - Have done
    - do
    - have done
  - - Came of it
    - Changed
    - Has changed
    - Was different
    - came of it
    - has changed
    - was different
  - - Background
    - Beginning
    - Details
    - History
    - Long beginning
    - Situation
    - beginning
    - details
    - history
    - long beginning
    - situation
  reference_answer: The cousin and the school go. The page, and the minute that it takes now, stay.
  difficulty: 1
- key: starting-again-midway-apply-1
  concept: starting-again-midway
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Why do you like this work?" You have already told three beginnings, and no end. How do you go on?'
  options:
  - text: '"Let me start again, more simply. I like to find out why a thing breaks."'
    correct: true
  - text: '"Oh no, I am so sorry. I am so nervous today, I always do this. Sorry."'
    note: This is a long apology. One sentence is enough, and then the answer.
  - text: '"And so, as I was saying, but that was before school, my uncle then ..."'
    note: This drives on and hopes. Stop and turn round.
  - text: '"Well, never mind, it is not so important. What is your next question?"'
    note: Then they have no answer at all. You may start again once.
  reference_answer: One sentence to turn round, and then the answer comes first.
  difficulty: 2
- key: starting-again-midway-connect-1
  concept: starting-again-midway
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'You are telling a failure from your card. You get lost before the note "now: friend reads it". Which
    line starts again in one sentence, and then goes on from the note?'
  options:
  - text: '"Let me say that more simply: now a friend reads each order to me."'
    correct: true
  - text: '"Let me say that more simply: I have to go back to my first line."'
    note: A good first half. But only a script needs its first line. Where is your note?
  - text: '"I am so sorry, this is awful. Now a friend reads each order to me."'
    note: You go on from the note, and that is good. But the apology does not help.
  - text: '"I am so sorry, this is awful. I have to go back to my first line."'
    note: An apology, and a script that has torn. What does your next note say?
  reference_answer: One short sentence, and then the next note.
  difficulty: 3
- key: notes-not-scripts-do-1
  concept: notes-not-scripts
  kind: check
  dimension: application
  format: sort
  prompt: You broke the coffee machine of your canteen, and you make a card for this story. Does the line belong
    on it?
  groups:
    On the card:
    - wet cloth, machine dead
    - 'April: sign on the wall'
    Not on the card:
    - I would like to tell you what happened
    - It was a grey morning, and I was early
  replies:
  - piece: wet cloth, machine dead
    note: This brings back what went wrong.
  - piece: 'April: sign on the wall'
    note: This brings back what changed.
  - piece: I would like to tell you what happened
    note: This is a sentence from a script, and it tells nothing yet.
  - piece: It was a grey morning, and I was early
    note: This is background. The story works without it.
  reference_answer: A note brings a part of the story back. A sentence from a script and the weather do not.
  difficulty: 2
- key: notes-not-scripts-do-2
  concept: notes-not-scripts
  kind: check
  dimension: application
  format: blanks
  prompt: '"I did not save the new lab plan. So two groups came at the same time. Now the plan is online for all.
    Since May, there has been no mix-up." Fill in the card.'
  text: |-
    What I left out: {{plan not saved}}
    What it cost: {{two groups at once}}
    The change: {{plan online for all}}
    The proof: {{no mix-up since May}}
  decoys:
  - everybody was upset
  - a lab is a busy place
  replies:
  - piece: everybody was upset
    note: This is a feeling. What does the line ask for?
  - piece: a lab is a busy place
    note: This is background, and it is true for every lab.
  reference_answer: Four short notes, and the whole story is there.
  difficulty: 2
- key: notes-not-scripts-solve-3
  concept: notes-not-scripts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Why do you want to work at a help desk?" One line on this card is no note from a real moment. Find it
    and fix it.'
  lines:
  - I am a very helpful person.
  - 'caller with lost photos: found them'
  - liked the long "oh!" at the end
  - 'here: such calls each day'
  wrong: 0
  fix: phone desk, two summers
  decoys:
  - helpful, friendly, good with people
  - Well, there are many reasons for that.
  replies:
  - piece: helpful, friendly, good with people
    note: These are claims. Which real moment stands behind them?
  - piece: Well, there are many reasons for that.
    note: This is a sentence from a script, and it names no reason.
  reference_answer: What you did, what you liked about it, and what this job has of it.
  difficulty: 2
- key: starting-again-midway-do-1
  concept: starting-again-midway
  kind: check
  dimension: application
  format: order
  prompt: 'Put the answer in this order: lost, new start, the failure, the change, the proof.'
  items:
  - So, the microphones, no, first the lights, well ...
  - Let me start that again, more simply.
  - I had not charged the microphones for our play.
  - Now they stand on one shelf and charge each night.
  - At the next four plays, all of them worked.
  reference_answer: One sentence turns round, and three short ones tell it all.
  difficulty: 2
- key: starting-again-midway-do-2
  concept: starting-again-midway
  kind: check
  dimension: application
  format: sort
  prompt: Do you start the answer again, or do you just go on?
  groups:
    Start again:
    - You do not know how your sentence should end
    - You have told three beginnings, and no end
    Just go on:
    - Your voice shook in one word
    - You said "a" where "the" belongs
  replies:
  - piece: You do not know how your sentence should end
    note: Then the listener does not know it either. Turn round.
  - piece: You have told three beginnings, and no end
    note: Turn round, and say the answer first.
  - piece: Your voice shook in one word
    note: This is small. Go on.
  - piece: You said "a" where "the" belongs
    note: This is small. Go on.
  reference_answer: A small slip needs no new start.
  difficulty: 2
- key: starting-again-midway-solve-3
  concept: starting-again-midway
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You have started again, and it should be shorter now. One line is still background. Find it and fix it.
  lines:
  - Let me start that again, more simply.
  - I sent 60 invitations with the wrong street on them.
  - We have sent them by post ever since 1998.
  - At our last two parties, everybody found us.
  wrong: 2
  fix: Now I walk to the address before I print it.
  decoys:
  - The right street is just behind it, by the way.
  - I still feel bad about it, as you can see.
  replies:
  - piece: The right street is just behind it, by the way.
    note: This is background too. What do you do differently now?
  - piece: I still feel bad about it, as you can see.
    note: This is a feeling. What do you do differently now?
  reference_answer: What you did and what changed stay. The history of the post goes.
  difficulty: 2
- key: notes-not-scripts-distinguish-1
  concept: notes-not-scripts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the note bring back one story, or does it fit any story?
  groups:
    One story:
    - 40 chairs, wrong hall
    - blue key, last bus, Rosa waited
    Any story:
    - problem, solution, good end
    - teamwork, success
  replies:
  - piece: 40 chairs, wrong hall
    note: You see the picture at once.
  - piece: blue key, last bus, Rosa waited
    note: You see the picture at once.
  - piece: problem, solution, good end
    note: Nearly every story has these.
  - piece: teamwork, success
    note: These are words about a story. What happened in it?
  reference_answer: A good note is a thing, a name or a number.
  difficulty: 3
- key: notes-not-scripts-transfer-1
  concept: notes-not-scripts
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You will say a few words at a friend's birthday. What do you take with you?
  options:
  - text: 'A card: the tent, the rain, 30 candles, thank you'
    correct: true
  - text: Three full pages, to read out word for word
    note: Then you are talking to the paper, and not to your friend.
  - text: Nothing at all, and I have not told it aloud yet
    note: Then nothing helps you if you get stuck.
  - text: 'A card: birthday, friendship, a good time, joy'
    note: These words fit any birthday. What happened with your friend?
  reference_answer: Four notes from real moments. The sentences come by themselves if you have told it aloud before.
  difficulty: 3
- key: starting-again-midway-distinguish-1
  concept: starting-again-midway
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Do you correct one fact, or do you start the whole answer again?
  groups:
    Correct one fact:
    - You said March, and it was May
    - You said Tom, and you meant Tim
    Start again:
    - You have mixed two stories into one
    - You no longer know what you wanted to say
  replies:
  - piece: You said March, and it was May
    note: '"In May, not in March." Then go on.'
  - piece: You said Tom, and you meant Tim
    note: '"Tim, not Tom." Then go on.'
  - piece: You have mixed two stories into one
    note: One corrected word does not help here. Turn round.
  - piece: You no longer know what you wanted to say
    note: Turn round, and say the answer first.
  reference_answer: Has the whole answer lost its way, or only one word?
  difficulty: 3
- key: starting-again-midway-transfer-1
  concept: starting-again-midway
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You explain a card game to friends. After five minutes nobody can follow, and neither can you. What fits
    this lesson?
  options:
  - text: '"Once more, simply: whoever has no cards left wins."'
    correct: true
  - text: '"And then there is one more rule, but only on Sundays."'
    note: You drive on and hope. Stop and turn round.
  - text: '"I am so bad at this. I am really sorry, all of you."'
    note: An apology does not explain the game. Start again once.
  - text: '"It is too hard to explain. Let us do something else."'
    note: You may start again once. What is the aim of the game?
  reference_answer: One sentence to turn round, and then the most important thing first.
  difficulty: 3
---

## Five notes on a card {#notes-not-scripts}
<!-- locator: Idea 1 -->
<!-- concept: notes-not-scripts -->
<!-- level: beginner -->

Kofi has learned an answer about a failure by heart, all 120 words. In the interview, it begins well:

"In May, I ordered 40 shirts for our run, and ..."

"Sorry, who had made the list?"

Kofi answers, and then the next sentence is gone. Next time, Kofi writes only this card:

- 40 shirts
- list not checked
- 25 too small
- now: friend reads it aloud
- June: caught one

Again somebody interrupts. Kofi answers, thinks of the third note, and goes on.

**Notes, not scripts** means: practise from a few short notes, and find the sentences new each time.

It is like knowing the way by landmarks: the church, the bridge, the red house.

<!-- level: intermediate -->

Make one card for each story:

1. **Five short notes at most.** For a failure: what, my part, what it cost, the change, the proof.
2. **Tell it aloud three times**, each time with other sentences.
3. **Learn only names and numbers exactly.**
4. **Let a friend interrupt you.** Then go on at the next note.

"Why do you want to do this work?" gets a card too: what I did, what I liked about it, what this job has of it.

Where the landmarks stop: a church you can see. A note only helps if you have told the story before.

**Now on paper.** Write one card for a failure, and one for your "why".

<!-- level: advanced -->

The advice is not the same everywhere. The UK career service tells you to speak as in a conversation, so that you do not sound too rehearsed. A Canadian textbook says that you should write a short talk about yourself and learn it by heart, with four or five main points.

Our way lies between the two: learn the points by heart, and not the sentences.

Why aloud, and without the card? Recalling something makes it stick better than reading it again.

May you take the card with you? Often, yes. Ask: "May I look at my notes?" One look is fine. Reading from it is not: then you are talking to a card.


## Let me start that again {#starting-again-midway}
<!-- locator: Idea 2 -->
<!-- concept: starting-again-midway -->
<!-- level: beginner -->

"Why do you like this work?" Kofi begins:

"Well, my cousin had a computer, and then at school, no, that was later, first there was the club, and ..."

Kofi no longer knows where the sentence is going, and stops.

"Let me start that again, more simply. I like to save people time. For our run, I made a page that adds up the shirt orders. Before, that took an evening. Now it takes a minute."

**Starting again midway** means: stop, say so in one sentence, and tell it again more simply.

It is like a wrong turn on the road. You turn round, and do not drive on and hope.

<!-- level: intermediate -->

**When?** You do not know how your sentence should end. Or you have told three beginnings.

**How?**

1. **Stop.** In the middle of the sentence, if you must.
2. **One sentence:** "Let me start that again, more simply." No long apology.
3. **Answer first**, as in lesson 5.
4. **Shorter:** what you did and what changed stay. The background goes.

A small slip needs no new start. A wrong word? Go on. A wrong fact? Correct only that: "In May, not in March."

Where the road stops: you can turn round five times. An answer you start again only *once*.

<!-- level: advanced -->

Does it look bad? Probably less than you fear. In four studies from 2001, people imagined that they had made a fool of themselves, or really failed at something in front of others. They expected to be judged more harshly than they were. But these were not job interviews, so take it as a comfort, and not as a promise.

Is the second try getting lost too? Then do not start a third time. Say: "May I think for a moment?" Look at the first note on your card. Then say one sentence, and stop.

This helps with a hard question about a failure too. Nerves make long sentences. Short ones are easier for you, and easier to follow.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): speak as in a conversation, so that you do not sound too rehearsed.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): the other view, that you should learn a short talk about yourself by heart.
- [Do others judge us as harshly as we think?](https://pubmed.ncbi.nlm.nih.gov/11474724/), Savitsky and others, 2001: four studies on what we fear after a public failure (summary).
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 3: why recalling something beats reading it again.
