---
slug: big-questions-capstone
title: 'Capstone: Should the school read along?'
objectives:
- Take a position on a real technology dilemma, and meet the strongest objection to it
- Say what you’d hand to an AI, what you’d keep, and who signs off
concepts:
- owning-technology-decisions
- fairness-trade-offs
- when-moral-views-disagree
- responsibility-for-software
- justice-as-fairness
- claim-and-evidence
exercises:
- key: what-it-can-do
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  solved:
  - Count the real cases it finds, and the false ones.
  - Right marks ÷ all marks.
  - 'Smaller case: 8 right and 92 wrong. 8 of 100.'
  parts:
  - kind: number
    ask: How many messages does it mark in all?
    right: 500
    slips:
    - t: 460
      note: Those are only the harmless ones.
    - t: 90
      note: 40 and 50 don’t belong together.
    reply: 40 + 460.
  - kind: number
    ask: How many percent of the marked messages are really bullying?
    right: 8
    slips:
    - t: 80
      note: 'That’s the share of bullying it *finds*: 40 of 50.'
    - t: 40
      note: That’s the number. Out of 500.
    reply: 40 of 500.
  - kind: choice
    ask: 'The ad says: “Finds 80% of all bullying!” Is that wrong?'
    right:
    - No, but it hides the 460 others
    wrong:
    - t: Yes, it finds only 8%
      note: 8% is the share of marks that are right.
    - t: No, and there’s nothing to add
      note: 460 students a week have to explain a harmless message.
    reply: Both numbers belong on the table before anyone takes a side.
  prompt: The program would read 50,000 messages a week. 50 of them are bullying. It finds 40 of these. But it also
    marks 460 harmless ones.
  reference_answer: 80% found, 8% of the marks right. Whoever’s for it likes the first number. Whoever’s against
    it likes the second. You need both.
  difficulty: 2
- key: what-it-can-do-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  solved:
  - Count the real cases it finds, and the false ones.
  - Right marks ÷ all marks.
  - 'Smaller case: 8 right and 92 wrong. 8 of 100.'
  parts:
  - kind: number
    ask: How many messages does it mark in all?
    right: 100
    slips:
    - t: 70
      note: Those are only the harmless ones.
    - t: 80
      note: 30 and 50 don’t belong together.
    reply: 30 + 70.
  - kind: number
    ask: How many percent of the marked messages are really bullying?
    right: 30
    slips:
    - t: 60
      note: 'That’s the share of bullying it finds: 30 of 50.'
    - t: 70
      note: That’s the share of false marks.
    reply: 30 of 100.
  - kind: choice
    ask: What did the change cost?
    right:
    - It now misses 20 cases, no longer 10
    wrong:
    - t: Nothing, it has simply got better
      note: Look at how many it finds.
    - t: It now marks more harmless messages than before
      note: 'Far fewer: 70, down from 460.'
    reply: Fewer false alarms, more that slip through. Somebody has to say what that’s worth.
  prompt: After a change, the program marks less. Of 50 cases it finds 30, and it marks 70 harmless messages as
    well.
  reference_answer: Every setting is a choice between two mistakes.
  difficulty: 2
  case_of: what-it-can-do
- key: both-sides
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: sort
  groups:
    For it:
    - “It stops 40 cases a week”
    - “We promised parents to keep them safe”
    'Against: it won’t work':
    - “They’ll switch to another app, and we see nothing”
    'Against: no consent':
    - “Nobody asked us whether you may read along”
  replies:
  - piece: “They’ll switch to another app, and we see nothing”
    note: It doesn’t say that reading is wrong. It says that it won’t work.
  prompt: 'Before you take a side: put the reasons on the table. Who’s speaking?'
  reference_answer: 'Results and duties speak on *both* sides: 40 cases and a promise for it, a way around it and
    a missing yes against it. That’s why it’s hard.'
  difficulty: 2
- key: both-sides-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: sort
  groups:
    For it:
    - “It’s been much quieter since”
    - “Every teacher owes the quiet ones some peace”
    'Against: it won’t work':
    - “They only act as if they’re listening”
    'Against: no consent':
    - “You can’t say no, you have to be here”
  replies:
  - piece: “They only act as if they’re listening”
    note: It doubts that it works.
  prompt: The same with grades for behavior from a camera in class. Who’s speaking?
  reference_answer: The case is different, the kinds of reasons are the same.
  difficulty: 2
  case_of: both-sides
- key: strongest-objection
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  solved:
  - Look for the objection that hurts, not for the one that’s easy to answer.
  - A good answer grants what’s true and changes something.
  - 'Smaller case: “Your plan costs too much.” “True. So we’ll begin with one class.”'
  parts:
  - kind: choice
    ask: What’s the strongest objection?
    right:
    - 460 harmless ones are read and questioned, too
    wrong:
    - t: Computers have no business at all being in schools
      note: Easy to answer. So it isn’t the strongest.
    - t: Some students just don’t like the idea
      note: True, but without a reason it doesn’t weigh much.
    reply: 'It uses your own measure: you count those you help. So count those you hit.'
  - kind: choice
    ask: What’s a good answer to it?
    right:
    - Nobody’s questioned until a person has looked
    wrong:
    - t: “Whoever has nothing to hide has nothing to fear”
      note: The 460 had nothing to hide. And they were questioned.
    - t: “Without our program it would be far worse”
      note: Maybe. But it says nothing about the 460.
    reply: You grant the point and change your plan.
  - kind: choice
    ask: Which fact would make you drop your position?
    right:
    - It finds cases, and bullying doesn’t go down
    wrong:
    - t: The firm has raised the price for it by a tenth
      note: Annoying. But your reason was the children.
    - t: Another school near us is against it, too
      note: Their reasons might interest you, not their number.
    reply: Then your only reason is gone.
  prompt: 'Say you’re **for** it. You write: “The program should read along, since it stops 40 cases a week.”'
  reference_answer: You’re not weaker with an objection in your text. You’re harder to knock over.
  difficulty: 4
- key: strongest-objection-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  solved:
  - Look for the objection that hurts, not for the one that’s easy to answer.
  - A good answer grants what’s true and changes something.
  - 'Smaller case: “Your plan costs too much.” “True. So we’ll begin with one class.”'
  parts:
  - kind: choice
    ask: What’s the strongest objection?
    right:
    - Neither did those who are being bullied
    wrong:
    - t: The firm that makes it is quite well known
      note: Easy to answer. So it isn’t the strongest.
    - t: Schools have always had their rules
      note: Yes, and now? It doesn’t say that this is a good one.
    reply: They didn’t agree to what’s happening to them, either, and you’d be leaving them alone with it.
  - kind: choice
    ask: What’s a good answer to it?
    right:
    - A button to report it, and someone who acts
    wrong:
    - t: “They should just tell someone about it”
      note: Many don’t dare. That’s the point.
    - t: “That’s sad, but it’s not our problem here”
      note: It is. It’s the school.
    reply: You grant the point and show another way to help.
  - kind: choice
    ask: Which fact would make you drop your position?
    right:
    - Nearly all students want it, after being told all
    wrong:
    - t: The head of the school would be very pleased about it
      note: Your reason was consent, not the head.
    - t: The program has become a little cheaper
      note: Nobody has agreed to it because of that.
    reply: Then your only reason is gone.
  prompt: 'Say you’re **against** it. You write: “The program should not read along, since nobody agreed to it.”'
  reference_answer: A “no” also needs to say what happens to the 50 cases.
  difficulty: 4
  case_of: strongest-objection
- key: hand-over-and-keep
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - What can be checked cheaply? That can be handed over.
  - What needs someone who can say no and explain it?
  - 'Smaller case: a spellchecker may mark words. Would you let it send the letter?'
  parts:
  - kind: choice
    ask: What could you hand to an AI?
    right:
    - Sorting reports, so urgent ones come first
    wrong:
    - t: Deciding which students get suspended from school
      note: Who’d explain it to the student?
    - t: Telling parents what their child has done
      note: With 8% right, 92 of 100 would be told something false.
    reply: If it sorts wrongly, a person still sees all of them.
  - kind: choice
    ask: What do you keep?
    right:
    - The talk with both children
    wrong:
    - t: Counting how many messages there are
      note: A machine is better at that.
    - t: Searching for the same swear word
      note: So is this work for a machine.
    reply: Understanding what was meant, and being there. Unit 3 tells you why.
  - kind: choice
    ask: Who signs off?
    right:
    - One named person who may stop it
    wrong:
    - t: The program, since it knows best
      note: It can’t answer for anything.
    - t: All teachers together, so nobody’s alone
      note: Many hands. In the end it was no one.
    reply: With a name, a phone number and the power to do it.
  prompt: 'Whichever side you’re on: if anything like it is used at all, this has to be settled.'
  reference_answer: 'One line for your text: “I’d hand over ___, I’d keep ___, and ___ signs.”'
  difficulty: 2
- key: hand-over-and-keep-2
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - What can be checked cheaply? That can be handed over.
  - What needs someone who can say no and explain it?
  - 'Smaller case: a spellchecker may mark words. Would you let it send the letter?'
  parts:
  - kind: choice
    ask: What could you hand to an AI?
    right:
    - Drafts that a nurse reads before they go out
    wrong:
    - t: Telling somebody that they have cancer
      note: Would you want to get that from a machine?
    - t: Deciding who no longer needs treatment
      note: You can’t check that cheaply, and it’s hard to undo.
    reply: Reading is quicker than writing, and mistakes get caught.
  - kind: choice
    ask: What do you keep?
    right:
    - The news that changes a life
    wrong:
    - t: Looking up the opening hours
      note: Hand that over, and check the source now and then.
    - t: Spelling and commas
      note: A machine does that well.
    reply: Somebody has to be there when it arrives.
  - kind: choice
    ask: Who signs off?
    right:
    - The doctor whose name is under the letter
    wrong:
    - t: The firm that sells the program to the clinic
      note: It doesn’t know the patient.
    - t: Nobody, since it’s only a letter
      note: For the patient, it isn’t.
    reply: The name has to belong to somebody who has read it.
  prompt: 'The same three questions for another dilemma: a clinic wants an AI to answer patients’ letters.'
  reference_answer: Hand over what’s easy to check. Keep what needs someone to answer for it.
  difficulty: 2
  case_of: hand-over-and-keep
- key: build-your-case
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: order
  items:
  - My position, in one sentence
  - The reason it rests on
  - The strongest objection to it
  - What I change because of it
  - Which fact would make me drop it
  - What I’d hand over, what I’d keep, who signs
  decoys:
  - Why the others are stupid
  replies:
  - piece: Why the others are stupid
    note: Then nobody reads on. And it isn’t a reason.
  - piece: What I change because of it
    before: The strongest objection to it
    note: You can only answer an objection once it’s there.
  prompt: Put your statement to the school board together.
  reference_answer: Six sentences. Anyone who reads them knows where to begin if they disagree.
  difficulty: 2
- key: build-your-case-2
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: order
  items:
  - I’m for a phone box at the door
  - Since they distract even when they’re silent
  - 'But some need theirs: for their blood sugar'
  - So those keep theirs, no questions asked
  - If grades don’t change, I’ll drop it
  - The teacher on duty looks after the box
  decoys:
  - Everybody knows that phones are bad
  replies:
  - piece: Everybody knows that phones are bad
    note: Then there’d be nothing to debate.
  - piece: So those keep theirs, no questions asked
    before: 'But some need theirs: for their blood sugar'
    note: Who are “those”? They have to be mentioned first.
  prompt: And another time, for a debate about phones in class.
  reference_answer: The same six steps. The fourth grows out of the third.
  difficulty: 2
  case_of: build-your-case
- key: capstone-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The firm shows a study: “In schools with our program, bullying fell by 30%.” What do you ask first?'
  reference_answer: Perhaps it fell everywhere, because of a new law, say.
  difficulty: 3
  options:
  - text: “And in schools without it, at the same time?”
    correct: true
  - text: “How many people work at your firm by now?”
    note: That says nothing about the effect.
  - text: “Could you send us the study in a nicer layout?”
    note: It’s about what’s in it.
- key: capstone-justice-1
  concept: justice-as-fairness
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The program marks messages in Spanish three times as often, as it was mostly trained on English. Who should
    you picture yourself as, before you agree?
  reference_answer: Choose as if you didn’t know which language you grew up with.
  difficulty: 3
  options:
  - text: A student who writes to grandma in Spanish
    correct: true
  - text: The student with the very best grades in class
    note: They’d hardly be hit by it.
  - text: The head, who has to pay for the program
    note: The place is a comfortable one.
- key: capstone-views-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is this an objection to the *facts*, or to what *counts*?
  reference_answer: Against the first kind, you need evidence. Against the second, you need an argument.
  difficulty: 3
  groups:
    Facts:
    - “It doesn’t find 40, it finds 10”
    - “They’ve long since moved to another app”
    What counts:
    - '“Even if it works: you don’t read other people’s letters”'
    - “One child saved is worth all of that”
  replies:
  - piece: “They’ve long since moved to another app”
    note: You can find that out.
- key: capstone-own-1
  concept: owning-technology-decisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The board decides against your position. It gives reasons, names the strongest objection and a date when
    it’ll look again. What’s a fair way to take it?
  reference_answer: You may go on disagreeing. Now you know what would change *their* minds, and by when.
  difficulty: 4
  options:
  - text: Write down what you’d need to see by then
    correct: true
  - text: Say that the board just can’t think clearly
    note: It did everything you’d ask of a good decision.
  - text: Give up your own view at once
    note: A vote doesn’t show that you were wrong.
---

## The dilemma {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: owning-technology-decisions -->
<!-- short -->

The school wants a program that reads along in the class chats. It’s meant to spot bullying. In one class, a girl stopped coming to school because of messages like that. In another, a boy got into trouble over a joke that the program didn’t get.

Programs like this exist, and schools do use them. So: **should the school read along?**

Say your answer out loud, yes or no, before you go on. Nobody will grade it. What gets tested is whether you can carry it.

### The numbers
Begin with what the program can do, and what it gets wrong.

<!-- task: what-it-can-do -->

### The reasons
There are good reasons on *both* sides. Sort them before you lean.

<!-- task: both-sides -->

## Your position {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: owning-technology-decisions -->
<!-- short -->

You’ll answer for *both* sides now, whichever one is yours. That’s the point.

### The objection that hurts
Don’t take the one that’s easy to answer. Take the one that would keep you awake.

<!-- task: strongest-objection -->

### You and the machine
Whatever you decide, some of the work can go to a program. Some of it can’t. Where’s your line?

<!-- task: hand-over-and-keep -->

### Six sentences
Now put it all together, in the order that a reader needs.

<!-- task: build-your-case -->

### Done
Is your answer still the one from the beginning? It doesn’t have to be. But now you can say **why**, and **what would change it**.

That was all four units: what you know, what you weigh, what you mean, and who answers for it. Write your six sentences down, and give them to somebody who disagrees.

## One possible statement {#full-1}
<!-- locator: Full text -->

This is *one* example. Another one, with the opposite answer, could be just as good.

> I’m against reading along. My reason: nobody agreed to it, and a place where everyone’s being listened to is a different place. The strongest objection: those who are bullied didn’t agree, either, and I’d be leaving them alone. That’s true. So I want a button that lets you report something in two taps, and a person who answers within a day. I’d drop my position if most students, fully informed, said that they wanted it, or if the button didn’t help anyone for half a year. I’d let an AI sort the reports by how urgent they are. I’d keep the talks. Ms. Ott signs for it and can stop it.

What’s good about it? The reason is clear. The objection is the strongest one, not the silliest. The answer changes the plan. And you know what would change the author’s mind.

## How to judge it {#full-2}
<!-- locator: Full text -->

Read your text, or a friend’s, with these questions. None of them asks whether you share the opinion.

- Does everything hang on **one clear reason**, and is it the real one?
- Would somebody on the other side say: “Yes, *that’s* my objection”?
- Does the answer **change** something, or does it only push the objection aside?
- Are facts and values kept apart?
- Who bears it without having been asked, and are they mentioned?
- Is there a fact that would change the author’s mind?
- Is there a name under it?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Ethics of Artificial Intelligence](https://plato.stanford.edu/entries/ethics-ai/) on privacy, surveillance and decisions by machines.
- [Consequentialism](https://plato.stanford.edu/entries/consequentialism/) and [Kant](https://plato.stanford.edu/entries/kant-moral/) for the two strongest kinds of reasons in this case.
