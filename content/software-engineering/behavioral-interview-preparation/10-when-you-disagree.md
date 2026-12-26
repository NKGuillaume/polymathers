---
slug: when-you-disagree
title: When you disagree
objectives:
- Tell a disagreement so that the other person would call it fair
- Tell a disagreement about the work from a conflict between people
concepts:
- disagreeing-with-reasons
- repairing-a-conflict
exercises:
- key: disagreeing-with-reasons-recall-1
  concept: disagreeing-with-reasons
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you know that you told the other person's view fairly?
  typed: true
  text: The other person would {{agree}}.
  decoys:
  - win
  - wait
  accept:
  - - Agree
    - Agree with it
    - Confirm it
    - Nod
    - Say yes
    - agree with it
    - confirm it
    - nod
    - say yes
  reference_answer: Say it back until you hear "yes, that is it".
  difficulty: 1
- key: disagreeing-with-reasons-recall-2
  concept: disagreeing-with-reasons
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The group decides against your idea. What do you do now, in the five steps?
  typed: true
  text: You {{support}} the choice, although it is not yours.
  decoys:
  - repeat
  - hide
  accept:
  - - Accept
    - Back
    - Follow
    - Help with
    - Respect
    - Support
    - accept
    - back
    - follow
    - help with
    - respect
  reference_answer: 'Lin helped Ravi to build the file. An exception: a choice that is dangerous or against the
    law.'
  difficulty: 1
- key: disagreeing-with-reasons-apply-1
  concept: disagreeing-with-reasons
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Mo wants to publish the app on Friday. You want to wait until Monday. Which sentence tells Mo's view fairly?
  options:
  - text: '"Mo wanted Friday, because the school fair begins on Saturday."'
    correct: true
  - text: '"Mo wanted Friday, because Mo can never wait for anything."'
    note: This is a label, not Mo's reason.
  - text: '"Mo wanted Friday, and I knew at once that it was a mistake."'
    note: We hear your view of Mo's idea, but not Mo's reason.
  - text: '"Mo wanted Friday, but the app still had two faults in it."'
    note: This is your reason for Monday. What was Mo's?
  reference_answer: It gives Mo's reason, in words that Mo would agree with.
  difficulty: 2
- key: repairing-a-conflict-recall-1
  concept: repairing-a-conflict
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: More facts would not settle it, because somebody feels ignored. What kind of problem is it?
  typed: true
  text: It is a conflict between {{people}}, not a disagreement about the {{work}}.
  decoys:
  - machines
  - weather
  accept:
  - - Colleagues
    - People
    - Persons
    - Teammates
    - Two people
    - colleagues
    - persons
    - teammates
    - two people
  - - App
    - Facts
    - Job
    - Project
    - Task
    - Work
    - app
    - facts
    - job
    - project
    - task
  reference_answer: Then a test does not help. A talk does.
  difficulty: 1
- key: repairing-a-conflict-recall-2
  concept: repairing-a-conflict
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you say about yourself in the talk?
  typed: true
  text: You name your own {{part}} in what happened.
  decoys:
  - success
  - plan
  accept:
  - - Fault
    - Mistake
    - Part
    - Responsibility
    - Role
    - Share
    - fault
    - mistake
    - responsibility
    - role
    - share
  reference_answer: 'Lin says: "I read them and did not reply."'
  difficulty: 1
- key: repairing-a-conflict-apply-1
  concept: repairing-a-conflict
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: On Monday you laughed at a mistake that Eli made. Since then Eli avoids you. How do you begin the talk?
  options:
  - text: '"I laughed at your mistake on Monday. That was not fair, and I am sorry."'
    correct: true
  - text: '"I am sorry if somebody felt bad on Monday. It was not meant like that."'
    note: This does not name what you did. "If" and "somebody" hide it.
  - text: '"You have been far too sensitive since Monday. It was only a small joke."'
    note: '"Sensitive" is a label, and your own part is missing.'
  - text: '"Let us ask the others in the meeting who was right about Monday."'
    note: This is not alone, and it is not about who is right.
  reference_answer: It says what happened and names your own part.
  difficulty: 2
- key: repairing-a-conflict-connect-1
  concept: repairing-a-conflict
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You and Rosa wanted different designs. A test chose yours. But you had called Rosa's idea "silly", and
    since then Rosa hardly speaks to you. What now?
  options:
  - text: Keep the tested design, and talk to Rosa alone about the word "silly".
    correct: true
  - text: Show Rosa the results of the test again, and go through them slowly.
    note: The test settled the design. It cannot settle the word "silly".
  - text: Take Rosa's design after all, so that the mood in the team gets better.
    note: The design was never the hurt. And now the app gets the weaker one.
  - text: Do nothing more, because the test has already settled the whole matter.
    note: It settled the work, and not what happened between the two of you.
  reference_answer: 'Two problems, two ways: a test for the work, and a talk for the two people.'
  difficulty: 3
- key: disagreeing-with-reasons-do-1
  concept: disagreeing-with-reasons
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about a time you disagreed with somebody." Put the story in order.'
  items:
  - Kai wanted a meeting each week, and I wanted fewer.
  - I asked why, and Kai said that news came too late.
  - I said that back, and Kai agreed that this was the point.
  - For a month, we tried a short note each Monday instead.
  - The news came in time, so we kept the note.
  reference_answer: Hear, say back, test, decide. Both can live with this ending.
  difficulty: 2
- key: disagreeing-with-reasons-do-2
  concept: disagreeing-with-reasons
  kind: check
  dimension: application
  format: sort
  prompt: 'Now mark somebody else''s story with the three checks: "Max wanted a quiz, and I wanted a poster. We
    asked ten students, and seven chose the poster. Max just has no feeling for design."'
  groups:
    Passes:
    - It is clear what settled it
    Fails:
    - Max's reason is told fairly
    - Nobody is put down
  replies:
  - piece: It is clear what settled it
    note: Ten students were asked, and seven chose the poster.
  - piece: Max's reason is told fairly
    note: Do we hear why Max wanted a quiz?
  - piece: Nobody is put down
    note: Read the last sentence again. Would Max like it?
  reference_answer: We never hear why Max wanted a quiz. Now put the same three checks to your own lines on paper,
    and change one thing.
  difficulty: 2
- key: disagreeing-with-reasons-solve-3
  concept: disagreeing-with-reasons
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this story only tells who won. Find it, and end the story better.
  lines:
  - Tess wanted blue buttons, as the school's color is blue.
  - I wanted green ones, as I thought people would see them faster.
  - We showed both to ten students and timed them.
  - In the end, Tess had to see that I was right.
  wrong: 3
  fix: Both took the same time, so we chose blue, as Tess had said.
  decoys:
  - Tess is simply not very good with colors.
  - I got my way, as I usually do.
  replies:
  - piece: Tess is simply not very good with colors.
    note: This is a label. What did the test show?
  - piece: I got my way, as I usually do.
    note: This still tells only who won.
  reference_answer: The test decides, and it is fine that you changed your mind.
  difficulty: 2
- key: repairing-a-conflict-do-1
  concept: repairing-a-conflict
  kind: check
  dimension: application
  format: sort
  prompt: Would more facts settle it, or does it need a talk between people?
  groups:
    About the work:
    - Which of two charts is easier to read?
    - Is the file or the database faster?
    Between people:
    - Eli feels left out of the planning
    - Two teammates have stopped saying hello
  replies:
  - piece: Which of two charts is easier to read?
    note: Show both to some people, and you know.
  - piece: Is the file or the database faster?
    note: You can time it.
  - piece: Eli feels left out of the planning
    note: No test can settle a feeling.
  - piece: Two teammates have stopped saying hello
    note: Something happened between them. More facts about the work will not help.
  reference_answer: You can test a chart. You cannot test whether somebody feels left out.
  difficulty: 2
- key: repairing-a-conflict-do-2
  concept: repairing-a-conflict
  kind: check
  dimension: application
  format: fix
  prompt: You tell how you repaired a conflict with Eli. One line gives Eli a label. Find it and fix it.
  lines:
  - On Monday, I laughed when Eli mixed up two names.
  - Eli is much too sensitive, so the mood was bad.
  - I asked Eli for five minutes alone, and said sorry.
  - We agreed to point out mistakes only in private.
  wrong: 1
  fix: After that, Eli said nothing in two meetings.
  decoys:
  - Eli makes a drama out of small things.
  - As everybody knows, Eli cannot take a joke.
  replies:
  - piece: Eli makes a drama out of small things.
    note: This is a label too. What could a camera have shown?
  - piece: As everybody knows, Eli cannot take a joke.
    note: This is a label, and it hides your own part, the laughing.
  reference_answer: Now it says what you saw, and your own part comes first.
  difficulty: 2
- key: disagreeing-with-reasons-distinguish-1
  concept: disagreeing-with-reasons
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Somebody speaks against an idea. Is there a reason in it, or is the person only against it?
  groups:
    With a reason:
    - I would wait, because two tests still fail
    - You want it fast. My worry is losing data
    Only against:
    - That will never work, trust me
    - I have said three times that I do not like it
  replies:
  - piece: I would wait, because two tests still fail
    note: You can check the reason. Do the tests fail?
  - piece: You want it fast. My worry is losing data
    note: It says the other view first, and then its own reason.
  - piece: That will never work, trust me
    note: '"Trust me" is not a reason.'
  - piece: I have said three times that I do not like it
    note: Saying it more often does not make it a reason.
  reference_answer: A reason gives the other person something to check.
  difficulty: 3
- key: disagreeing-with-reasons-transfer-1
  concept: disagreeing-with-reasons
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Two friends plan a trip. Pia wants the train, and Jon wants the bus. Both want to spend little. Which
    step fits this lesson?
  options:
  - text: Look up what both cost on that day, and take the cheaper one.
    correct: true
  - text: Take the train, because Pia has now asked for it three times.
    note: Then the one who asks most often decides.
  - text: Let each of them travel alone, so that nobody has to give in.
    note: Then nothing is settled, and they wanted to go together.
  - text: Take the bus, because Pia got what she wanted the last time.
    note: That is about who won before. It does not check which way costs less.
  reference_answer: The goal is shared, to spend little, and the prices can be checked.
  difficulty: 3
- key: repairing-a-conflict-distinguish-1
  concept: repairing-a-conflict
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the sentence name the speaker's own part, or does it push the problem to the other person?
  groups:
    Names my part:
    - I read your message and did not reply
    - I spoke over you twice in the meeting
    Pushes it away:
    - I am sorry if you felt bad about it
    - You should have told me sooner
  replies:
  - piece: I read your message and did not reply
    note: It says what the speaker did.
  - piece: I spoke over you twice in the meeting
    note: It says what the speaker did. You could count it.
  - piece: I am sorry if you felt bad about it
    note: It speaks only of the other person's feelings. What did the speaker do?
  - piece: You should have told me sooner
    note: This names the other person's mistake.
  reference_answer: Look for something that the speaker did.
  difficulty: 3
- key: repairing-a-conflict-transfer-1
  concept: repairing-a-conflict
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Your update deleted a user's notes. The user writes you an angry message. Which reply uses the idea of
    repairing a conflict?
  options:
  - text: Our update deleted your notes. I am sorry. We now save a copy first.
    correct: true
  - text: We are sorry if any users had some trouble with our latest update.
    note: '"If any users" hides what happened. Your part is missing.'
  - text: All of our tests passed, so it is most likely a fault on your side.
    note: This pushes the problem to the user.
  - text: Please calm down first, and after that we can talk about your notes.
    note: This is about the user's tone, and not about the lost notes.
  reference_answer: It says what happened, names your part, and changes one thing.
  difficulty: 3
---

## Check the map, not the voices {#disagreeing-with-reasons}
<!-- locator: Idea 1 -->
<!-- concept: disagreeing-with-reasons -->
<!-- level: beginner -->

Lin and Ravi build an app that stores recipes. Lin wants a database. Ravi wants one simple file. First try at the story:

"Ravi did not get it, but in the end we found a solution."

Second try:

"Ravi wanted a file, because it is quicker to build. I wanted a database, because I feared that a file would be slow. So we put 1,000 recipes into both and timed the search. The file was fast enough, so I helped Ravi build it."

Lin lost, but the second story shows how Lin works.

**Disagreeing with reasons** means: tell the other view fairly, give your own reason, and let a test or a shared goal decide.

<!-- level: intermediate -->

Five steps, also for the story:

1. **Hear** the other person's reason.
2. **Say it back**, until they say "yes, that is it".
3. **Test** it. If nothing can be tested, ask what helps your shared goal.
4. **Decide**, or let the person in charge decide.
5. **Support** the choice, also when it is not yours.

It is like two people with one map. Check the map, not who is louder. Where that stops: a hurt feeling is on no map. It needs a talk of its own.

**Now on paper:** one disagreement of yours, in three sentences. Then check:

1. Would the other person call their reason fairly told?
2. Is it clear what settled it?
3. Is nobody put down?

<!-- level: advanced -->

Is disagreement good for a team? People often say so. A 2026 paper that puts many studies together is more careful. On average, teams with more conflict did worse, even when it was about the work. That link differed a lot from case to case, and it does not prove a cause.

So do not tell an interviewer that you love to argue. Show how you settled it.

"And in the end I was right" is a weak ending, because it only says who won. "We tested it, and I changed my mind" is a strong one.

Support has a limit. If a choice is dangerous or against the law, do not go along. Tell somebody who can stop it.


## When it is about the person {#repairing-a-conflict}
<!-- locator: Idea 2 -->
<!-- concept: repairing-a-conflict -->
<!-- level: beginner -->

Lin notices that Eli has said nothing in the meetings since Monday. More facts about the app will not help here. Lin asks Eli for a few minutes alone.

"You have been quiet since Monday. Did something happen?"

"I sent three ideas, and nobody answered."

"That is true. I read them and did not reply. I am sorry. From now on, let us begin each meeting with new ideas."

At the next meeting Eli brings two.

**Repairing a conflict** means: talk alone about what happened, name your own part in it, and agree on one thing to change.

It is like a flat bicycle tire. More air helps for an hour. You have to find the hole.

<!-- level: intermediate -->

First ask yourself: *would more facts settle it?*

- Yes: it is a disagreement about the **work**. Test it.
- No, because somebody feels hurt or ignored: it is a conflict between **people**. Talk.

For the talk:

1. **Alone and calm**, not in front of the group.
2. Say what you **saw**, without a label.
3. **Listen** first. Then name **your own part**.
4. Agree on **one thing** to change.

In the interview, spend one sentence on the conflict and the rest on what you did.

Where the tire stops: one person can mend a tire. A conflict needs both of you. You can begin, but you cannot do the other half.

<!-- level: advanced -->

Not every conflict can be repaired, and you may say so: "We did not become friends. But we agreed who does what, and we finished." That is honest, and it still shows what you did.

"I am sorry if somebody felt bad" is not naming your part. It puts the problem into the other person's feelings. "I did not reply, and I am sorry" names something that you did.

Customs differ. In some places people talk directly. In others it is more polite to go through a third person.

Threats, insults or harassment are not a conflict that you have to repair alone. Tell somebody in charge. And you need not tell such a story in an interview.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conflict resolution strategies](https://pressbooks.library.torontomu.ca/cmn279/chapter/11-2-conflict-resolution-strategies/), in Communication at Work by Jordan Smith (CC BY 4.0): listening, waiting until you are calm, and talking about the problem instead of the person.
- [The paradox of team conflict revisited](https://researchonline.lse.ac.uk/id/eprint/129181/), Yuan and others, 2026: many studies of conflict in teams, taken together (summary).
- [Thinking Clearly](/pathways/thinking-clearly), lesson 1: reasons, and what follows from them.
- [Meditations](/pathways/meditations), lesson 3: how to answer anger.
