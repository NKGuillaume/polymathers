---
slug: a-failure-worth-telling
title: A failure worth telling
objectives:
- Choose a failure that is worth telling, and tell it in about 20 seconds
- Show what you changed afterwards, and that the change held
concepts:
- owning-a-failure
- change-after-a-mistake
exercises:
- key: owning-a-failure-recall-1
  concept: owning-a-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I care too much about my work." Why is this not a failure?'
  typed: true
  text: It is {{praise}} in disguise. Nothing really went {{wrong}}.
  decoys:
  - a question
  - home
  accept:
  - - A brag
    - A compliment
    - Boasting
    - Bragging
    - Praise
    - Self-praise
    - a brag
    - a compliment
    - boasting
    - bragging
    - self-praise
  - - Badly
    - Wrong
    - badly
  reference_answer: A real failure cost somebody something.
  difficulty: 1
- key: owning-a-failure-recall-2
  concept: owning-a-failure
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You are asked about a failure. Which matters do you not have to tell?
  typed: true
  text: Anything that is {{private}}, for example about your {{health}}.
  decoys:
  - printed
  - desk
  accept:
  - - Personal
    - Private
    - personal
  - - Family
    - Family life
    - Health
    - Home
    - Illness
    - Illnesses
    - Mental health
    - Trouble at home
    - family
    - family life
    - home
    - illness
    - illnesses
    - mental health
    - trouble at home
  reference_answer: You choose what you tell. An illness is not a failure.
  difficulty: 1
- key: owning-a-failure-apply-1
  concept: owning-a-failure
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which of these is worth telling when you are asked about a failure?
  options:
  - text: '"I forgot to pay for our web address. Our site was gone for a day."'
    correct: true
  - text: '"I sometimes give more than 100 percent, and forget to go home."'
    note: This is praise in disguise. Nothing went wrong.
  - text: '"I was ill for a long time last year, and so I missed two exams."'
    note: An illness is not a failure, and you need not talk about it.
  - text: '"We lost the final, because the other team was simply better."'
    note: What did you do, or leave out? We do not hear a part of yours.
  reference_answer: It is real, it was yours, and you can change something so that it does not happen again.
  difficulty: 2
- key: change-after-a-mistake-recall-1
  concept: change-after-a-mistake
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: After the failure, two things belong in your story. Which?
  typed: true
  text: Something that you do {{differently}} since then, and {{proof}} that it held.
  decoys:
  - twice
  - hope
  accept:
  - - Another way
    - Differently
    - In a different way
    - another way
    - in a different way
  - - A proof
    - A sign
    - Evidence
    - Proof
    - a proof
    - a sign
    - evidence
  reference_answer: A copy every night, and Cem's "Stop!" in March.
  difficulty: 1
- key: change-after-a-mistake-recall-2
  concept: change-after-a-mistake
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Why is "I am more careful now" not enough?
  typed: true
  text: Nobody can {{check}} it, and it does not work when you are {{tired}}.
  decoys:
  - hear
  - famous
  accept:
  - - Check
    - Confirm
    - Observe
    - Prove
    - See
    - Test
    - Verify
    - Watch
    - confirm
    - observe
    - prove
    - see
    - test
    - verify
    - watch
  - - Busy
    - Exhausted
    - In a hurry
    - Nervous
    - Stressed
    - Tired
    - busy
    - exhausted
    - in a hurry
    - nervous
    - stressed
  reference_answer: A list or a second person also works on a bad day.
  difficulty: 1
- key: change-after-a-mistake-apply-1
  concept: change-after-a-mistake
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You once sent an email in which all 80 members could see each other's addresses. Which ending shows a
    change that held?
  options:
  - text: '"Since May, a template hides them. Twelve emails, and no mistake."'
    correct: true
  - text: '"I learned how important it is to be careful with such things."'
    note: This is in your head. Nobody can check it.
  - text: '"I wrote to everybody that evening and said that I was sorry."'
    note: This is repair, for this one time. What is different now?
  - text: '"Next time, I will really look twice before I send anything."'
    note: This is a plan, and it does not work when you are tired.
  reference_answer: A change that others can see, and since May it has worked twelve times.
  difficulty: 2
- key: change-after-a-mistake-connect-1
  concept: change-after-a-mistake
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which answer tells a real failure in a short way, and also proves that the change held?
  options:
  - text: '"I lost our only key. Now a second one hangs here. In May, it saved us."'
    correct: true
  - text: '"I lost our only key. It was awful, and now I am a lot more careful."'
    note: The failure is real and short. But what is different now?
  - text: '"I am too careful. So a second key hangs here now. In May, it saved us."'
    note: The change held. But being too careful is praise in disguise.
  - text: '"Our only key got lost. That was a long story, and nobody was to blame."'
    note: Your part is hidden, and we hear of no change.
  reference_answer: One sentence for the failure, one for the change, and one for the proof.
  difficulty: 3
- key: owning-a-failure-do-1
  concept: owning-a-failure
  kind: check
  dimension: application
  format: sort
  prompt: '"Tell me about a failure." Is it a real failure, or praise in disguise?'
  groups:
    A real failure:
    - I missed a date, and we lost our place at the fair
    - I gave three new helpers the wrong door code
    Praise in disguise:
    - I am sometimes just too helpful
    - I expect a lot of myself
  replies:
  - piece: I missed a date, and we lost our place at the fair
    note: Something went wrong, and the group paid for it.
  - piece: I gave three new helpers the wrong door code
    note: Something went wrong, and three people stood outside.
  - piece: I am sometimes just too helpful
    note: This makes you look good. What went wrong?
  - piece: I expect a lot of myself
    note: This makes you look good. What went wrong?
  reference_answer: 'Ask: did something go wrong, and did it cost somebody something?'
  difficulty: 2
- key: owning-a-failure-do-2
  concept: owning-a-failure
  kind: check
  dimension: application
  format: fix
  prompt: '"Tell me about a failure." One line is a fake failure. Find it, and put a real one in its place.'
  lines:
  - I am a perfectionist, and I work too much.
  - I told the owner of the greenhouse that morning.
  - Now a second person reads the number on the screen.
  - In January, that person found a wrong one in time.
  wrong: 0
  fix: I set the heating too low, and 60 plants froze.
  decoys:
  - My failure is that I cannot say no to work.
  - Sadly, some of the plants did not do so well.
  replies:
  - piece: My failure is that I cannot say no to work.
    note: This is praise in disguise again. What did you tell the owner?
  - piece: Sadly, some of the plants did not do so well.
    note: Who did what? Your part is hidden.
  reference_answer: Now we know what went wrong, and that it was yours.
  difficulty: 2
- key: owning-a-failure-solve-3
  concept: owning-a-failure
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'Use the three checks in order: real, partly mine, something changed. At which one does each line fail
    first?'
  groups:
    Not real:
    - I am too honest with people
    - I always want to give my best
    Not mine:
    - A storm ended our summer party
    - The bus company forgot to pick us up
    Nothing changed:
    - I lost the key twice, in the same way
    - I forgot three birthdays, and I still have no list
  replies:
  - piece: I am too honest with people
    note: This is praise in disguise, so it fails at the first check.
  - piece: I always want to give my best
    note: This is praise in disguise, so it fails at the first check.
  - piece: A storm ended our summer party
    note: It went wrong, but you did not make the storm.
  - piece: The bus company forgot to pick us up
    note: It went wrong, but it was the company's part.
  - piece: I lost the key twice, in the same way
    note: Real, and yours. But the second time shows that nothing changed.
  - piece: I forgot three birthdays, and I still have no list
    note: Real, and yours. But it can happen again tomorrow.
  reference_answer: Before you throw a line away, ask whether you left out a part.
  difficulty: 2
- key: change-after-a-mistake-do-1
  concept: change-after-a-mistake
  kind: check
  dimension: application
  format: sort
  prompt: 'After a failure: is it only in your head, or can others see the change?'
  groups:
    Only in my head:
    - I know now that copies are important
    - I will never forget that day
    Others can see it:
    - Each night at two, a copy is made
    - A second person signs each order
  replies:
  - piece: I know now that copies are important
    note: Knowing it does not make a copy.
  - piece: I will never forget that day
    note: Perhaps. But what do you do differently?
  - piece: Each night at two, a copy is made
    note: Anybody can look whether the copy is there.
  - piece: A second person signs each order
    note: Anybody can see the second name.
  reference_answer: Could somebody watch it happen? Then it is a change.
  difficulty: 2
- key: change-after-a-mistake-do-2
  concept: change-after-a-mistake
  kind: check
  dimension: application
  format: sort
  prompt: 'Now mark somebody else''s lines with the three checks: "I forgot to lock the workshop, and two drills
    were stolen. Since then, I have learned a lot about responsibility."'
  groups:
    Passes:
    - It is real, and the writer's part is clear
    Fails:
    - Somebody could see the change
    - Something shows that the change held
  replies:
  - piece: It is real, and the writer's part is clear
    note: Two drills are gone, and "I forgot to lock" says whose part it was.
  - piece: Somebody could see the change
    note: '"I have learned a lot" cannot be seen. A list at the door could.'
  - piece: Something shows that the change held
    note: We hear of no change, so nothing can show that it held.
  reference_answer: '"I have learned a lot" is only in the writer''s head. Now put the same three checks to your
    own lines on paper, and change one thing.'
  difficulty: 2
- key: change-after-a-mistake-solve-3
  concept: change-after-a-mistake
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'Put the answer in this order: failure, cause, change, proof.'
  items:
  - I sent our group to the wrong building for a talk.
  - Two buildings on campus have nearly the same name.
  - Since then, I send a map with each invitation.
  - That was in May. Nobody has got lost since.
  reference_answer: The change fits the cause, and the last line shows that it held.
  difficulty: 2
- key: owning-a-failure-distinguish-1
  concept: owning-a-failure
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Was it partly your failure, or was it only bad luck?
  groups:
    Partly mine:
    - I saw the dark clouds, and left the books outside
    - I knew the new date, and told nobody
    Only bad luck:
    - Lightning hit the hall an hour before our play
    - The shop with our order burned down overnight
  replies:
  - piece: I saw the dark clouds, and left the books outside
    note: You could have carried them in.
  - piece: I knew the new date, and told nobody
    note: You left something out.
  - piece: Lightning hit the hall an hour before our play
    note: Nobody in your group could have changed that.
  - piece: The shop with our order burned down overnight
    note: You did nothing wrong, and left nothing out.
  reference_answer: 'Ask: did I do something, or leave something out?'
  difficulty: 3
- key: owning-a-failure-transfer-1
  concept: owning-a-failure
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend lent you a bike. You did not lock it, and it was stolen. What do you say?
  options:
  - text: '"I did not lock your bike, and now it is gone. I will pay for it."'
    correct: true
  - text: '"I just trust people too much. That has always been my problem."'
    note: This is praise in disguise, and your friend does not know yet what happened.
  - text: '"Your bike is gone. So many bikes are stolen in this town now."'
    note: This hides your part. Did you lock it?
  - text: '"I am so sorry, I am the worst friend, and I cannot sleep any more."'
    note: Now your friend has to comfort you, and still does not know why.
  reference_answer: What happened, your part, and nothing in disguise.
  difficulty: 3
- key: change-after-a-mistake-distinguish-1
  concept: change-after-a-mistake
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does it repair the harm this time, or does it change what happens next time?
  groups:
    Repairs it this time:
    - I called all 40 guests and gave them the right day
    - I paid for the lamp that I had knocked over
    Changes the next time:
    - A second person now reads each date before we print
    - The lamp now hangs on the wall, out of the way
  replies:
  - piece: I called all 40 guests and gave them the right day
    note: The guests are helped. The next invitation could be wrong again.
  - piece: I paid for the lamp that I had knocked over
    note: The lamp is replaced. It could fall again tomorrow.
  - piece: A second person now reads each date before we print
    note: The next wrong date will be noticed.
  - piece: The lamp now hangs on the wall, out of the way
    note: Nobody can knock it over any more.
  reference_answer: Both belong in the story. But only the change shows that it will not happen again.
  difficulty: 3
- key: change-after-a-mistake-transfer-1
  concept: change-after-a-mistake
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend has burned the rice for the third time. Which change will also work on a busy day?
  options:
  - text: Always set a timer for twelve minutes when the rice goes on.
    correct: true
  - text: Pay much more attention to the rice the next time you cook it.
    note: That was surely the plan the last two times as well.
  - text: Scrub the pot well, and buy a new bag of rice tomorrow morning.
    note: This repairs the harm. The rice can burn again on the next day.
  - text: Think back to how bad the rice tasted today when you cook again.
    note: This is only in your friend's head, and it fails on a busy day.
  reference_answer: The timer rings even if your friend is thinking of something else.
  difficulty: 3
---

## Real, yours, and short {#owning-a-failure}
<!-- locator: Idea 1 -->
<!-- concept: owning-a-failure -->
<!-- level: beginner -->

"Tell me about a failure." Elif's first try:

"I care too much about my work."

That is not a failure. It is praise in disguise.

Second try:

"I deleted two weeks of our lab group's measurements, because I took the folder for a copy. We had to measure everything again."

This takes 20 seconds. Most of the time goes to what changed.

**Owning a failure** means: choose a real one that was partly yours, and say it in one or two sentences, without a disguise.

It is like pulling off a plaster: in one go.

Nobody has to tell anything private. An illness or trouble at home is not a failure.

<!-- level: intermediate -->

Which failure is worth telling? Three checks, in this order:

1. **Real:** something went wrong, and it cost somebody something.
2. **Partly mine:** I did something, or I left something out.
3. **Something changed:** since then, I do it differently.

Choose a middle size. A typing error says little. If somebody was badly hurt, it does not belong in this answer.

Then keep the failure short. Out of 90 seconds, give it about 20. That is our advice, not a rule. A long apology makes the listener comfort you, and then the time is gone.

Where the plaster stops: once it is off, it is over. Here, the most important part only begins.

<!-- level: advanced -->

What does a disguise do? Nine studies from 2018 looked at "humblebragging": praise that is hidden in a complaint or in modesty. People who did it were liked less than people who praised themselves openly, and seemed less able and less sincere.

"I have never failed" sounds as if you had not looked.

Did a whole group fail? Take the part that was yours: "We were late. I had known it for a week, and told nobody."

Do you have to explain a gap or bad grades that have a private reason? One sentence is enough: "It was a private matter, and it is over." You choose what you tell.


## Not learned, but changed {#change-after-a-mistake}
<!-- locator: Idea 2 -->
<!-- concept: change-after-a-mistake -->
<!-- level: beginner -->

The interviewer asks Elif: "And what did you learn?" First try:

"I learned a lot. I am much more careful now."

Can anybody check that? Second try:

"Since then, a copy of our folder is made every night. And before I delete anything, a second person looks. In March, Cem looked and said: 'Stop, that is the only one!'"

**What changed afterwards** is something that you do differently since then, with proof that it held.

Cem's "Stop!" is the proof. The change caught the next mistake.

It is like a vaccine: a small bad thing leaves you better prepared.

<!-- level: intermediate -->

Three steps:

1. **Cause:** why could it happen? Not "I was stupid", but "two folders had nearly the same name".
2. **Change:** one that works even when you are tired, such as a list or a second person. "Being careful" does not.
3. **Proof:** since when, and what has it caught?

Repairing is not changing. Repair helps this time, a change helps next time.

Where the vaccine stops: it works by itself. A mistake does not.

**Now on paper.** One sentence for your failure, two for what changed. Then check:

1. Is it real, and is my part clear?
2. Could somebody see the change?
3. Does something show that it held?

<!-- level: advanced -->

"We learn from our mistakes" is not always true. In five studies from 2019, people learned less when they were told "wrong" than when they were told "right". The authors think that failure hurts our pride, so we look away. From the failures of *others*, people learned well.

So ask yourself what you would tell a friend who had made the same mistake.

Some companies write a short report after each big failure. It does not look for a guilty person, but for causes, and for steps that prevent the next one.

No proof yet? Then say so: "I have done it for three weeks. Nothing has happened so far." That is honest.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Humblebragging](https://pubmed.ncbi.nlm.nih.gov/28922000/), Sezer and others, 2018: nine studies on praise in disguise (summary).
- [Not learning from failure](https://pubmed.ncbi.nlm.nih.gov/31702452/), Eskreis-Winkler and Fishbach, 2019: five studies on why we look away from our own mistakes (summary).
- [Postmortem culture](https://sre.google/sre-book/postmortem-culture/), a chapter of Google's book Site Reliability Engineering (CC BY-NC-ND 4.0): how engineers write about a failure without blaming a person.
- [The ideas of The Pragmatic Programmer](/pathways/pragmatic-programmer), lesson 1: how to own your work before, during and after.
