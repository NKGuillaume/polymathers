---
slug: yours-to-answer-for
title: Yours to answer for
objectives:
- Tell your own part in something that went wrong, without an excuse
- Tell how you won people over although you could not decide for them
concepts:
- telling-responsibility
- influence-without-authority
exercises:
- key: telling-responsibility-recall-1
  concept: telling-responsibility
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"The import had problems, and some data was lost." What is missing in this answer?'
  typed: true
  text: There is no "{{I}}" in it. Nobody hears what {{Dara}} did.
  decoys:
  - data
  - the program
  accept:
  - - Me
    - i
    - me
  - - He
    - She
    - The speaker
    - They
    - dara
    - he
    - she
    - the speaker
    - they
  reference_answer: '"I had not tested it" puts the person back into the sentence.'
  difficulty: 1
- key: telling-responsibility-recall-2
  concept: telling-responsibility
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have said what was yours, and whom you told. Which two parts are still missing?
  typed: true
  text: How you {{repaired}} it, and what you do {{differently}} since then.
  decoys:
  - hid
  - secretly
  accept:
  - - Corrected
    - Fixed
    - Mended
    - Put right
    - Repaired
    - Solved
    - corrected
    - fixed
    - mended
    - put right
    - solved
  - - Better
    - Differently
    - Now
    - better
    - now
  reference_answer: Dara put the numbers back, and now tries ten rows first.
  difficulty: 1
- key: telling-responsibility-apply-1
  concept: telling-responsibility
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You wrote the wrong day on an invitation, and 20 guests came for nothing. Which answer tells it best?
  options:
  - text: '"I wrote the wrong day. I called all 20, and now a friend checks the date."'
    correct: true
  - text: '"There was a mix-up with the day. That happens when so many are invited."'
    note: There is no person in it. Who wrote the wrong day?
  - text: '"The calendar was so confusing that anybody would have got it wrong."'
    note: This is an excuse. It puts the blame on the calendar.
  - text: '"It was all my fault. I am simply hopeless at organizing anything at all."'
    note: This takes too much, and we do not hear how you repaired it.
  reference_answer: Mine, repaired, and since then. All three are in two sentences.
  difficulty: 2
- key: influence-without-authority-recall-1
  concept: influence-without-authority
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Dara wants the others to use code review. Why does an order not work?
  typed: true
  text: Dara has no {{authority}} to give them {{orders}}.
  decoys:
  - laptop
  - presents
  accept:
  - - Authority
    - Power
    - Right
    - Say
    - Title
    - power
    - right
    - say
    - title
  - - Commands
    - Instructions
    - Orders
    - commands
    - instructions
  reference_answer: So Dara has to win them over.
  difficulty: 1
- key: influence-without-authority-recall-2
  concept: influence-without-authority
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How does Dara win the others over?
  typed: true
  text: Dara goes {{first}}, and then suggests a short {{trial}}.
  decoys:
  - home
  - speech
  accept:
  - - Ahead
    - First
    - ahead
  - - Experiment
    - Pilot
    - Test
    - Test run
    - Trial
    - Trial period
    - Try
    - experiment
    - pilot
    - test
    - test run
    - trial period
    - try
  reference_answer: They see one mistake that was found, and two weeks are not for ever.
  difficulty: 1
- key: influence-without-authority-apply-1
  concept: influence-without-authority
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You want your group to write short notes after each meeting. Nobody has to listen to you. What is a good
    first step?
  options:
  - text: Write the notes of the next meeting yourself, and ask if they helped.
    correct: true
  - text: Announce that from now on, everybody takes a turn at writing notes.
    note: This is an order, and you cannot give any.
  - text: Tell your teacher that the group does not want to write any notes.
    note: You have not even asked them yet, and now they feel accused.
  - text: Say that all the other groups write notes, although you do not know.
    note: This is a trick. It fails as soon as somebody asks.
  reference_answer: You go first, and the others see what they get from it.
  difficulty: 2
- key: influence-without-authority-connect-1
  concept: influence-without-authority
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You won your group over to a new tool. Then it lost a day of work, because you had made no copy. Which
    answer wins people over fairly and owns the mistake?
  options:
  - text: '"They agreed to a trial. I had made no copy, so I spent Sunday repairing it."'
    correct: true
  - text: '"They agreed to a trial. Then the tool had some problems, as new tools often do."'
    note: You won them over fairly. But where are you in the second sentence?
  - text: '"I told them to use it. I had made no copy, so I spent my Sunday repairing it."'
    note: You own the mistake. But an order wins nobody over.
  - text: '"I told them to use it. Then the tool had some problems, as new tools often do."'
    note: This is an order, and nobody owns the mistake.
  reference_answer: A trial that they agreed to, and an "I" beside the mistake.
  difficulty: 3
- key: telling-responsibility-do-1
  concept: telling-responsibility
  kind: check
  dimension: application
  format: fix
  prompt: One line of this story hides who did it. Find it and fix it.
  lines:
  - In June I ran the ticket table at our concert.
  - Some tickets were sold twice.
  - I told the organizer at once, and found 12 more chairs.
  - Since then, I work with one list.
  wrong: 1
  fix: I sold 12 tickets twice, because I kept two lists.
  decoys:
  - The ticket program was really hard to use.
  - Anybody can sell a ticket twice by mistake.
  replies:
  - piece: The ticket program was really hard to use.
    note: This is an excuse. It puts the blame on the program.
  - piece: Anybody can sell a ticket twice by mistake.
    note: '"Anybody" still hides who did it.'
  reference_answer: Now the 12 chairs and the one list make sense.
  difficulty: 2
- key: telling-responsibility-do-2
  concept: telling-responsibility
  kind: check
  dimension: application
  format: sort
  prompt: What does each sentence do with the mistake?
  groups:
    Says what was mine:
    - I forgot to charge the camera
    - I promised a date without asking the others
    Hides who did it:
    - Mistakes were made with the camera
    - The date turned out to be wrong
    Takes too much:
    - Everything that goes wrong is my fault
    - I ruin every project that I touch
  replies:
  - piece: I forgot to charge the camera
    note: It has an "I", and exactly one mistake.
  - piece: I promised a date without asking the others
    note: It has an "I", and exactly one mistake.
  - piece: Mistakes were made with the camera
    note: By whom? There is no person in it.
  - piece: The date turned out to be wrong
    note: Dates do not write themselves. Who did it?
  - piece: Everything that goes wrong is my fault
    note: Everything? That cannot be true.
  - piece: I ruin every project that I touch
    note: This is a label for yourself. What happened this time?
  reference_answer: Your own share, not less and not more.
  difficulty: 2
- key: telling-responsibility-solve-3
  concept: telling-responsibility
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: '"Tell me about a mistake." Put the answer in the order of this lesson.'
  items:
  - I wrote the wrong address on 30 invitations.
  - I told our club leader as soon as I saw it.
  - That evening I called all 30 guests.
  - Now somebody else reads each address before I print.
  reference_answer: Mine, told, repaired, since then.
  difficulty: 2
- key: influence-without-authority-do-1
  concept: influence-without-authority
  kind: check
  dimension: application
  format: sort
  prompt: You cannot decide for the others. Does the sentence give an order, or does it win people over?
  groups:
    Wins them over:
    - '"Shall we try it for two weeks?"'
    - '"I did it with my part. Look what I found."'
    Gives an order:
    - '"From Monday, everybody does it this way"'
    - '"I do not want to discuss this any more"'
  replies:
  - piece: '"Shall we try it for two weeks?"'
    note: It is a short trial, and they may say no.
  - piece: '"I did it with my part. Look what I found."'
    note: You went first, and you show the result.
  - piece: '"From Monday, everybody does it this way"'
    note: Nobody was asked.
  - piece: '"I do not want to discuss this any more"'
    note: Then you cannot hear what speaks against it.
  reference_answer: After the first two, the others can still say no.
  difficulty: 2
- key: influence-without-authority-do-2
  concept: influence-without-authority
  kind: check
  dimension: application
  format: order
  prompt: You want your band to record its rehearsals. Put your steps in the order of this lesson.
  items:
  - 'I name the goal: we all want to play better.'
  - I ask what speaks against it. One of us is shy.
  - So at first I only record my own part.
  - I play it to them, and suggest two weeks as a trial.
  - After the two weeks, we decide together to go on.
  reference_answer: Goal, listen, go first, trial, decide together.
  difficulty: 2
- key: telling-responsibility-distinguish-1
  concept: telling-responsibility
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Both groups give a reason. Does the speaker still own the mistake, or is it an excuse?
  groups:
    Still owns it:
    - I was tired, and I should have asked for help
    - I misread the date, as I did not open the calendar
    An excuse:
    - I was tired, so nobody can blame me for it
    - I misread the date, as that calendar is badly made
  replies:
  - piece: I was tired, and I should have asked for help
    note: The reason is there, and so is the speaker's own part.
  - piece: I misread the date, as I did not open the calendar
    note: The reason is something that the speaker did not do.
  - piece: I was tired, so nobody can blame me for it
    note: The same reason, but it is used to push the blame away.
  - piece: I misread the date, as that calendar is badly made
    note: Now the calendar is to blame.
  reference_answer: Listen to the second half. Does it come back to the speaker, or does it point somewhere else?
  difficulty: 3
- key: telling-responsibility-transfer-1
  concept: telling-responsibility
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You borrowed a friend's umbrella, and it broke in the wind. Your friend has not noticed. What do you say?
  options:
  - text: '"I broke your umbrella in the wind. I will bring you a new one on Friday."'
    correct: true
  - text: '"I think there is something wrong with your umbrella. Have you seen it yet?"'
    note: There is no "I" in it. Your friend does not learn that it was you.
  - text: '"Your umbrella was already quite old. It had to break at some point, really."'
    note: This is an excuse. It puts the blame on the umbrella.
  - text: '"I am a terrible friend, and you should never lend me anything again, really."'
    note: This takes too much, and the umbrella is still broken.
  reference_answer: It says what was yours, and how you repair it.
  difficulty: 3
- key: influence-without-authority-distinguish-1
  concept: influence-without-authority
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to win the others over. Is the sentence fair, or is it a trick?
  groups:
    Fair:
    - '"It costs ten minutes a day, and I think it is worth it"'
    - '"Try it, and we stop if it does not help"'
    A trick:
    - '"The others all agree already" (you did not ask them)'
    - '"There is no catch" (you know that it costs money)'
  replies:
  - piece: '"It costs ten minutes a day, and I think it is worth it"'
    note: The cost is named, and so is your view.
  - piece: '"Try it, and we stop if it does not help"'
    note: They can still say no afterwards.
  - piece: '"The others all agree already" (you did not ask them)'
    note: It is not true. It falls apart as soon as they talk.
  - piece: '"There is no catch" (you know that it costs money)'
    note: You hide the cost. They will find it.
  reference_answer: Would you say it in the same way if they knew everything that you know?
  difficulty: 3
- key: influence-without-authority-transfer-1
  concept: influence-without-authority
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You would like the people you live with to sort the waste. Nobody can order anybody. Which step fits this
    lesson?
  options:
  - text: Put up two boxes, use them yourself, and suggest a trial of two weeks.
    correct: true
  - text: Hang up a list of rules, with a small fine for each thing in the wrong box.
    note: This is an order with a threat, and you are not their boss.
  - text: Sort everybody's waste yourself, late every evening, and tell nobody of it.
    note: Then the waste is sorted, but you have won nobody over.
  - text: Tell them that all the neighbors sort their waste, although you do not know.
    note: This is a trick. One talk on the stairs, and it falls apart.
  reference_answer: You go first, and the trial is short.
  difficulty: 3
---

## Put the "I" back in {#telling-responsibility}
<!-- locator: Idea 1 -->
<!-- concept: telling-responsibility -->
<!-- level: beginner -->

At Dara's food bank, 40 members lost their phone numbers in the new list. "Tell me about a time something went wrong." First try:

"The import had problems, and some data was lost."

Who did what? Second try:

"I moved our members to a new program, and I had not tested it first. 40 phone numbers were lost. I told the manager within the hour, and put the numbers back that evening. Since then, I try ten rows first."

**A story of responsibility** says plainly what was yours, how you repaired it, and what you do differently since then.

It is like knocking over a glass at a friend's table. You say "that was me", and get a cloth.

<!-- level: intermediate -->

Four parts, in this order:

1. **Mine:** "I had not tested it."
2. **Told:** whom, and how soon.
3. **Repaired:** what you did about the harm.
4. **Since then:** what you do differently.

Look out for sentences without a person, such as "mistakes were made". Put the "I" back in.

A reason is fine, if you still own the mistake: "I was in a hurry, and I should have tested it." An excuse puts the blame somewhere else: "I was in a hurry, so it was not my fault."

Do not take too much. "I always ruin everything" is not true, and it helps nobody.

Where the glass stops: everybody saw it. At work, often nobody knows who it was, so say it yourself.

<!-- level: advanced -->

In two experiments, 755 people judged written apologies. Saying "it was my fault" counted most, and an offer to repair the harm came second. These were apologies on paper, and not interviews. But the two parts are the same: mine, and repaired.

What if several people were involved? Name your share and leave theirs in one neutral sentence: "The old list had gaps too. My part was that I had not tested it."

What if you could not have changed it? Then do not own it. Say what was in your hands: "I could not stop the storm. But I could have called the guests earlier."

Pick something real that you did repair. Leave out secrets of a company.


## Go first, then suggest a trial {#influence-without-authority}
<!-- locator: Idea 2 -->
<!-- concept: influence-without-authority -->
<!-- level: beginner -->

Dara programs with three others. Dara wants code review: somebody else reads each change before it goes into the shared code.

First try: "From now on, everybody gets a review!" The others shrug. Dara is not their boss.

Second try: Dara asks Cleo to read *Dara's* next change. Cleo finds a mistake in ten minutes. Dara shows it to the others: "This would have cost us our Saturday. Shall we try it for two weeks?" They do, and then they keep it.

**Influence without authority** means: win people over with a shared goal, your own example and a short trial, when you cannot give them orders.

It is like a guest who suggests a new game.

<!-- level: intermediate -->

Five steps:

1. **Goal:** begin with something that all of you want.
2. **Listen:** what speaks against it?
3. **Go first:** try it on your own part.
4. **Trial:** suggest a short one, with an end.
5. **Decide together.** They may say no.

Name the cost too: "It takes ten minutes for each change." Hiding the cost, or saying "all the others agree" without having asked them, is a trick.

In the interview, tell what spoke against your idea, and what you changed because of it. That shows that you listened.

Where the game stops: a guest can only say "it is fun". At work, there is a shared goal that you can point to.

<!-- level: advanced -->

What works? A review from 2017 put together 49 groups of people, nearly 9,000 in all. Giving reasons was the only way that went with good results every time, both for the work and for how people got on. Asking others for their view did well too. Pressure went with worse results. These are links, and they do not prove a cause.

Influence takes time. If something is dangerous, do not start a trial. Tell the person in charge at once.

A story in which you did *not* win can be strong too: "They said no, because of the exams. I kept it for my own part. In spring they asked me how it works."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The ideas of The Pragmatic Programmer](/pathways/pragmatic-programmer), lesson 1: how to own your work before, during and after.
- [The 6 elements of an effective apology](https://news.osu.edu/the-6-elements-of-an-effective-apology-according-to-science/), Ohio State News, 2016: a report on two experiments with 755 people.
- [How do I get my way?](https://researchonline.stthomas.edu/esploro/outputs/journalArticle/How-do-I-get-my-way/991015223600603691), Lee and others, 2017: many studies of ways to influence people at work, taken together (summary).
