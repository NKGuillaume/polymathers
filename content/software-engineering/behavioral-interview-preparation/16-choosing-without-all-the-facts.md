---
slug: choosing-without-all-the-facts
title: Choosing without all facts
objectives:
- Tell a decision together with the options that lost, and why
- Tell how you decided although a fact was missing
concepts:
- options-you-rejected
- deciding-with-gaps
exercises:
- key: options-you-rejected-recall-1
  concept: options-you-rejected
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You tell how you decided. What do you say about the options that you did not take?
  typed: true
  text: You name them, and you give the {{reason}} why each one {{lost}}.
  decoys:
  - price
  - grew
  accept:
  - - Cause
    - Reason
    - Reasons
    - cause
    - reasons
  - - Did not win
    - Failed
    - Fell out
    - Lost
    - Was not chosen
    - Was rejected
    - did not win
    - failed
    - fell out
    - was not chosen
    - was rejected
  reference_answer: '"That breaks when the page changes." One short reason for each is enough.'
  difficulty: 1
- key: options-you-rejected-recall-2
  concept: options-you-rejected
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which options belong in your answer?
  typed: true
  text: Two or three that you {{really}} {{considered}}.
  decoys:
  - never
  - bought
  accept:
  - - Actually
    - Did
    - Honestly
    - Really
    - Seriously
    - Truly
    - actually
    - did
    - honestly
    - seriously
    - truly
  - - Compared
    - Consider
    - Considered
    - Looked at
    - Thought about
    - Weighed
    - compared
    - consider
    - looked at
    - thought about
    - weighed
  reference_answer: If you invent an option, the next question may be how you tested it.
  difficulty: 1
- key: options-you-rejected-apply-1
  concept: options-you-rejected
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your club writes in a chat app. "Why not simply by email?" Which answer fits this lesson?
  options:
  - text: '"We tried email first. The answers came two days late."'
    correct: true
  - text: '"The chat app can do so much, and all of us love it."'
    note: This is praise for the winner. Why did email lose?
  - text: '"Nobody uses email any more. That was never a question."'
    note: Then it was not really considered. And what speaks against it?
  - text: '"Email would have been fine too, but somebody had to decide."'
    note: That says that there was no reason at all.
  reference_answer: It says what was wrong with the option that lost.
  difficulty: 2
- key: deciding-with-gaps-recall-1
  concept: deciding-with-gaps
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Many facts are missing. Which one is worth looking for?
  typed: true
  text: The one that could {{change}} your {{choice}}.
  decoys:
  - decorate
  - shoes
  accept:
  - - Affect
    - Alter
    - Change
    - Influence
    - Overturn
    - Reverse
    - affect
    - alter
    - influence
    - overturn
    - reverse
  - - Answer
    - Choice
    - Decision
    - Mind
    - Plan
    - answer
    - decision
    - mind
    - plan
  reference_answer: If a fact changes nothing, it can stay open.
  difficulty: 1
- key: deciding-with-gaps-recall-2
  concept: deciding-with-gaps
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You must decide, and you cannot get the missing fact. What do you ask about the choice itself?
  typed: true
  text: Can I {{undo}} it later? If that is hard, I {{check}} more first.
  decoys:
  - paint
  - sleep
  accept:
  - - Change
    - Correct
    - Reverse
    - Take back
    - Undo
    - change
    - correct
    - reverse
    - take back
  - - Ask
    - Check
    - Find out
    - Look
    - Research
    - Test
    - Verify
    - ask
    - find out
    - look
    - research
    - test
    - verify
  reference_answer: A trial of two weeks is easy to undo. Deleting the only copy is not.
  difficulty: 1
- key: deciding-with-gaps-apply-1
  concept: deciding-with-gaps
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You must book a hall today for a concert. Nobody can say whether 50 or 150 people will come. What fits
    this lesson?
  options:
  - text: Book a hall that you can still cancel free of charge until May.
    correct: true
  - text: Book the biggest hall at once, and hope that it fills up.
    note: You did not name what you do not know, and you cannot change it.
  - text: Wait until all the guests have answered, and book it then.
    note: You have to book today. Waiting is a choice too.
  - text: Book the small hall, and tell the band that 50 will come.
    note: You do not know that. Call a guess a guess.
  reference_answer: You decide today, and you can still change it when you know more.
  difficulty: 2
- key: deciding-with-gaps-connect-1
  concept: deciding-with-gaps
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Why did you use an app for sign-ups?" Which answer says why another option lost, and also names what
    was not known?'
  options:
  - text: '"Paper was too slow. I did not know if all had phones, so one class tried."'
    correct: true
  - text: '"Paper was too slow. And I knew from the start that the app was right."'
    note: Paper lost for a reason. But nobody knows everything from the start.
  - text: '"I did not know if all had phones, so one class tried it. It went well."'
    note: The gap is named. But which other option was there?
  - text: '"The app was simply the best way, and in the end everybody was happy."'
    note: Best of what? And what did you not know?
  reference_answer: One option with its reason, one gap, and a small try to close it.
  difficulty: 3
- key: options-you-rejected-do-1
  concept: options-you-rejected
  kind: check
  dimension: application
  format: sort
  prompt: You needed sign-ups for a run, and chose an online form. Does the sentence say why the other option lost?
  groups:
    Says why:
    - On paper, we would have to type 300 names again
    - By email, I could not see who had already paid
    Does not say why:
    - Paper was simply not the best way
    - I did not really like the idea with the emails
  replies:
  - piece: On paper, we would have to type 300 names again
    note: This names a problem that paper has.
  - piece: By email, I could not see who had already paid
    note: This names a problem that email has.
  - piece: Paper was simply not the best way
    note: This says that it lost, and not why.
  - piece: I did not really like the idea with the emails
    note: What was wrong with it? This is only a taste.
  reference_answer: A reason tells you something about the option that lost.
  difficulty: 2
- key: options-you-rejected-do-2
  concept: options-you-rejected
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about a decision." Use the order of this lesson: needed, options, why they lost, chosen, what
    came of it.'
  items:
  - Our sports day needed a way to add up the points.
  - 'I saw three: paper, a shared table, or our own app.'
  - Paper gets wet, and an app takes a month to build.
  - So I took the shared table, although it needs wifi.
  - On the day, all 12 referees could use it.
  reference_answer: The table wins, and the listener knows why the other two did not.
  difficulty: 2
- key: options-you-rejected-solve-3
  concept: options-you-rejected
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line names an option, but hides why it lost. Find it and fix it.
  lines:
  - Our band needed a place for the words of 60 songs.
  - A notebook was never really an option.
  - A website lost, as nobody had time to look after it.
  - So I chose a shared folder, and all five use it.
  wrong: 1
  fix: A notebook lost, as five of us need it at once.
  decoys:
  - A notebook was clearly the worst idea.
  - I asked the others which notebook they like.
  replies:
  - piece: A notebook was clearly the worst idea.
    note: Why? This is a verdict without a reason.
  - piece: I asked the others which notebook they like.
    note: Then why did the notebook lose?
  reference_answer: Now both options that lost have a reason.
  difficulty: 2
- key: deciding-with-gaps-do-1
  concept: deciding-with-gaps
  kind: check
  dimension: application
  format: sort
  prompt: Is this choice easy or hard to undo?
  groups:
    Easy to undo:
    - Try a new meeting time for two weeks
    - Rename a folder on your own laptop
    Hard to undo:
    - Email a new date to all 900 members
    - Delete the only copy of the photos
  replies:
  - piece: Try a new meeting time for two weeks
    note: After two weeks, you can go back to the old time.
  - piece: Rename a folder on your own laptop
    note: Give it the old name again, and all is as before.
  - piece: Email a new date to all 900 members
    note: You cannot take it back. Many have read it already.
  - piece: Delete the only copy of the photos
    note: Then they are gone.
  reference_answer: 'Easy to undo: decide. Hard to undo: check more first.'
  difficulty: 2
- key: deciding-with-gaps-do-2
  concept: deciding-with-gaps
  kind: check
  dimension: application
  format: blanks
  prompt: You had to book a room for a talk. Complete the answer.
  text: I knew that {{30 people had signed up}}. I did not know {{how many would really come}}. So I {{booked a
    room that I could still change}}.
  decoys:
  - the color of the chairs
  - hoped for the best
  reference_answer: What was known, the gap that matters, and a choice that can be changed.
  difficulty: 2
- key: deciding-with-gaps-solve-3
  concept: deciding-with-gaps
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'You tell a decision. Use this order: what had to be chosen, what you knew and did not know, what could
    be undone, the choice, the end.'
  items:
  - Our class trip needed a bus or a train by Friday.
  - I knew both prices, but not how many would come.
  - We could cancel the bus until May, but not the train.
  - So I booked the bus, and asked everybody again.
  - In the end, 31 of us went by bus.
  reference_answer: The listener hears what was missing before they hear how it ended.
  difficulty: 2
- key: options-you-rejected-distinguish-1
  concept: options-you-rejected
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You took the train and not the bus. Does the sentence say why the bus lost, or does it only praise the
    train?
  groups:
    Why the bus lost:
    - The bus goes only twice a day
    - The bus does not stop near our school
    Only praises the train:
    - The train is modern and very clean
    - I have always loved going by train
  replies:
  - piece: The bus goes only twice a day
    note: This is a fact about the option that lost.
  - piece: The bus does not stop near our school
    note: This is a fact about the option that lost.
  - piece: The train is modern and very clean
    note: Perhaps the bus is too. We hear nothing about it.
  - piece: I have always loved going by train
    note: This is about you and the train. What about the bus?
  reference_answer: The option that lost has to be in the reason.
  difficulty: 3
- key: options-you-rejected-transfer-1
  concept: options-you-rejected
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You looked at two flats, and took the small one. "Why not the big one?" Which answer fits this lesson?
  options:
  - text: The big one is an hour away from my classes.
    correct: true
  - text: The small one has a lovely kitchen and a balcony.
    note: This is praise for the winner. What spoke against the big one?
  - text: I saw at first sight that the big one was not for me.
    note: This says that it lost, but not why.
  - text: I looked for three weeks, and I was very tired of it.
    note: This tells how hard the search was, and gives no reason.
  reference_answer: One fact about the option that lost.
  difficulty: 3
- key: deciding-with-gaps-distinguish-1
  concept: deciding-with-gaps
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to buy a used laptop to edit videos. Could the answer change your choice?
  groups:
    Could change it:
    - Does my video program run on it?
    - Can I give it back within two weeks?
    Changes nothing:
    - What was the seller's first laptop?
    - In which month was the photo taken?
  replies:
  - piece: Does my video program run on it?
    note: If not, you cannot use the laptop for your videos.
  - piece: Can I give it back within two weeks?
    note: If you can, the choice is easy to undo.
  - piece: What was the seller's first laptop?
    note: Nice to know, but the choice stays the same.
  - piece: In which month was the photo taken?
    note: The laptop is as good or bad as before.
  reference_answer: Look for the facts that could change your choice, and leave the others open.
  difficulty: 3
- key: deciding-with-gaps-transfer-1
  concept: deciding-with-gaps
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: It is April, and you have 30 young tomato plants. A frost would kill them, and nobody knows whether one
    is still coming. What fits this lesson?
  options:
  - text: Plant three of them outside now, and keep the others in for two weeks.
    correct: true
  - text: Plant all 30 of them outside now, as the last few days were nice and warm.
    note: If the frost comes, all are gone. You cannot undo that.
  - text: Keep all 30 in, until somebody can promise that no frost will ever come.
    note: Nobody can promise that. Waiting is a choice too.
  - text: Plant all 30 of them outside now, and tell everybody that frost is over.
    note: You do not know that. Call a guess a guess.
  reference_answer: You try a small part first, and you can still change the plan for the rest.
  difficulty: 3
---

## Say what lost, and why {#options-you-rejected}
<!-- locator: Idea 1 -->
<!-- concept: options-you-rejected -->
<!-- level: beginner -->

Mila built an app that shows when the city's buses leave. "How did you choose where the times come from?" First try:

"I used the city's data file. It was the best option."

Best of what? Second try:

"I saw three ways. Typing the times in by hand: too slow for 40 stops. Reading them from the city's web page: that breaks when the page changes. The city's data file: hard to read, but new every week. I took the file, because the times had to stay right without me."

**The options you rejected** are the other ways that you really considered, each with the reason why it lost.

Now you can see how Mila thinks.

<!-- level: intermediate -->

Build the answer in this order:

1. **Needed:** what did the choice have to do?
2. **Options:** two or three, in a few words each.
3. **Why they lost:** one reason for each.
4. **Chosen**, with its cost: "The file is hard to read."
5. **What came of it.**

A reason names something about the option that *lost*: "The page changes often." Praise for the winner is not a reason: "The file is really good."

It is like telling a friend why you took the train: "The bus is cheaper, but it goes only twice a day." Where that stops: your friend knows the bus. An interviewer does not know your project, so explain each option in half a sentence.

<!-- level: advanced -->

Did you look at only one way? Then say so: "I took the first idea that worked. Today I would compare it with a second one." Never invent options. The next question may be: "How did you test the second one?"

Choose options that a sensible person could have taken. If two of your three are silly, it looks as if you had already decided.

Was it somebody else's decision? Tell your part: "The teacher chose the file. I had compared the three ways."

Sometimes the option that lost was better in one point. Say that too: "Typing the times in would have been ready on the first day." It shows that you were fair.


## Decide, and say what you do not know {#deciding-with-gaps}
<!-- locator: Idea 2 -->
<!-- concept: deciding-with-gaps -->
<!-- level: beginner -->

Mila has to choose on Monday. But one fact is missing: will the city still offer the file next year? Mila asks, and hears: "We can tell you in a month."

So Mila decides: "I take the file now. Only one small part of my app reads it, so I can swap it in a day. If the city says no, I will read the times from the web page."

**Deciding while facts are missing** means: name what you do not know, choose something that you can still change, and say what would change your mind.

It is like taking an umbrella on a cloudy day. You do not know whether it will rain. But carrying it costs little.

<!-- level: intermediate -->

Ask three questions:

1. **Which missing fact could change my choice?** Look only for that one.
2. **Can I get it in time?** Ask somebody, or try a small part first.
3. **Can I undo the choice?** If it is easy to undo, decide now. If it is hard to undo, check more first.

In the interview: "I knew this, but not that. So I chose this. I would have changed it if ..."

A guess is fine, if you call it a guess.

Waiting is a choice too. While Mila waits for a month, nobody has an app.

Where the umbrella stops: you can put it down again. Some choices cannot be undone, and those deserve more checking.

<!-- level: advanced -->

A good decision can end badly, and a bad one can end well. But listeners mix the two up. In a study from 2023, almost 700 people judged the same medical decision. Those who read that it had ended well thought more of it than those who read that it had ended badly. Even people who said that the ending should not count did this.

So tell first what you knew *then*, and then the ending.

Did it end badly? Then two sentences help: "With what I knew, I would choose the same again. But I would ask the city sooner."

Do not say that you knew it all along. If you had known, why did you not say so?


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Outcomes affect evaluations of decision quality](https://pmc.ncbi.nlm.nih.gov/articles/PMC12372742/), Aiyer and others, 2023 (CC BY 4.0): why the same decision looks better when it ends well.
- [The ideas of A Philosophy of Software Design](/pathways/philosophy-of-software-design), lesson 6: why a second design is worth the time, even if the first one wins.
- [The ideas of The Pragmatic Programmer](/pathways/pragmatic-programmer), lesson 3: how to give an honest estimate when you cannot know the number.
