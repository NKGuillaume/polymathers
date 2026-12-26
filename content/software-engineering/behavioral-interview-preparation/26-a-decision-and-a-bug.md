---
slug: a-decision-and-a-bug
title: A decision and a bug
objectives:
- Tell a technical decision with its cost and its limit
- Tell the story of a bug so that anybody can follow it
concepts:
- decision-story
- technical-story-for-all
exercises:
- key: decision-story-recall-1
  concept: decision-story
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have named the need, your choice and the reason. Which two parts are still missing?
  typed: true
  text: What my choice {{costs}}, and when I would {{choose}} again.
  decoys:
  - weighs
  - sleep
  accept:
  - - Cost
    - Costs
    - cost
  - - Choose
    - Decide
    - Pick
    - decide
    - pick
  reference_answer: The cost, and the limit from which on another choice is better.
  difficulty: 1
- key: decision-story-recall-2
  concept: decision-story
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Would you do it the same way today?" When can you say, "It was right then, but now it is not"?'
  typed: true
  text: When something has {{changed}} since {{then}}.
  decoys:
  - rhymed
  - never
  accept:
  - - Become different
    - Changed
    - Grown
    - become different
    - grown
  - - I chose
    - I decided
    - My choice
    - My decision
    - That day
    - That time
    - The choice
    - The decision
    - Then
    - i chose
    - i decided
    - my choice
    - my decision
    - that day
    - that time
    - the choice
    - the decision
  reference_answer: One person made changes, and now it is six. If nothing has changed, it was a mistake.
  difficulty: 1
- key: decision-story-apply-1
  concept: decision-story
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You keep the results of a small league in a shared table. "Why not in a program of your own?" Which answer
    fits this lesson?
  options:
  - text: '"For 12 teams a table is enough. With 200, I would write a program."'
    correct: true
  - text: '"A shared table is the best tool there is. All the good clubs use one."'
    note: Best for what? "Everybody uses it" is not a reason.
  - text: '"It was quick to make. I would do it like that again for any league."'
    note: This has a reason, but no limit. Also for 5,000 teams?
  - text: '"It was wrong. A real programmer would never have used a table there."'
    note: For 12 teams it works. What has changed since then?
  reference_answer: The need, and the point at which you would choose again.
  difficulty: 2
- key: technical-story-for-all-recall-1
  concept: technical-story-for-all
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You tell somebody from another field about a bug. What about the technical words?
  typed: true
  text: I use at most {{two}} of them, and {{explain}} each one where it first appears.
  decoys:
  - forty
  - sing
  accept:
  - - '2'
    - Two
  - - Define
    - Describe
    - Explain
    - define
    - describe
  reference_answer: '"A bug is a fault in a program." Then everybody can follow.'
  difficulty: 1
- key: technical-story-for-all-recall-2
  concept: technical-story-for-all
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A lesson from a bug should "travel". What does that mean?
  typed: true
  text: It also helps in {{another}} {{project}}.
  decoys:
  - 'no'
  - bus
  accept:
  - - A different
    - A new
    - Another
    - Any
    - Any other
    - Every
    - My next
    - Other
    - The next
    - a different
    - a new
    - any
    - any other
    - every
    - my next
    - other
    - the next
  - - Program
    - Programs
    - Project
    - Projects
    - program
    - programs
    - projects
  reference_answer: '"What if the list is empty?" is worth asking everywhere.'
  difficulty: 1
- key: technical-story-for-all-apply-1
  concept: technical-story-for-all
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In your app, some photos lay on their side. A person from the sales team asks what the cause was. Which
    answer fits this lesson?
  options:
  - text: '"A phone saves a note on how to turn a photo. My app did not read it."'
    correct: true
  - text: '"I had ignored the EXIF orientation tag when I decoded the JPEG files."'
    note: These are technical words, and not one is explained.
  - text: '"That is hard to say to somebody who has never written any programs."'
    note: It can be said in two plain sentences. Try it.
  - text: '"The photos were on their side. I tried many things, and it was fine."'
    note: This has the clue. But what was the cause?
  reference_answer: The cause in plain words. The exact name can come later, if somebody asks.
  difficulty: 2
- key: technical-story-for-all-connect-1
  concept: technical-story-for-all
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Why does your weather app keep a copy of the forecast on the phone?" Which answer names a cost, and
    can be followed by anybody?'
  options:
  - text: '"So it works with no signal. The cost: the forecast can be an hour old."'
    correct: true
  - text: '"It is a client-side cache with a TTL. The cost: it can return stale data."'
    note: The cost is there. But an outsider cannot follow these words.
  - text: '"So it works with no signal. It is the best way to do it, in any app."'
    note: Anybody can follow this. But each choice has a cost. Which one?
  - text: '"It is a client-side cache with a TTL. It is the best way, in any app."'
    note: No cost, and words that an outsider does not know.
  reference_answer: Plain words, a reason, and what the choice costs.
  difficulty: 3
- key: decision-story-do-1
  concept: decision-story
  kind: check
  dimension: application
  format: blanks
  prompt: 'You made a page with recipes. Complete the answer in this order: need, choice, cost, limit.'
  text: 'We had {{30 recipes}}, so I put them {{all on one page}}. The cost: {{you have to scroll}}. With {{ten
    times as many}}, I would build a search.'
  decoys:
  - the best tool
  - like everybody
  replies:
  - piece: the best tool
    note: Best for what? Say what you needed.
  - piece: like everybody
    note: What others do is not your reason.
  reference_answer: The need explains the choice, and the limit says when it ends.
  difficulty: 2
- key: decision-story-do-2
  concept: decision-story
  kind: check
  dimension: application
  format: sort
  prompt: You chose paper tickets for the school play. Is it a gain, or a cost?
  groups:
    Gain:
    - Guests can get in without a phone
    - They still work when the wifi is down
    Cost:
    - We cannot send a lost ticket again
    - Somebody has to count them by hand
  replies:
  - piece: Guests can get in without a phone
    note: This is something that paper gives you.
  - piece: They still work when the wifi is down
    note: This is something that paper gives you.
  - piece: We cannot send a lost ticket again
    note: This is the price that you pay for paper.
  - piece: Somebody has to count them by hand
    note: This is the price that you pay for paper.
  reference_answer: Say both. A choice without a cost makes the listener ask for it.
  difficulty: 2
- key: decision-story-solve-3
  concept: decision-story
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Would you do it the same way today? Was it right then, or was it a mistake from the start?
  groups:
    Right then, but something changed:
    - The free map now costs money
    - Two users became 900
    A mistake from the start:
    - The manual warned me, but I had not read it
    - I did not ask who would use it
  replies:
  - piece: The free map now costs money
    note: It was free then. The map has changed, not your judgment.
  - piece: Two users became 900
    note: For two it was fine. The number has changed.
  - piece: The manual warned me, but I had not read it
    note: You could have known it then. Nothing has changed since.
  - piece: I did not ask who would use it
    note: You could have asked then. Nothing has changed since.
  reference_answer: 'Ask: what is different today? If the answer is "nothing", it was a mistake.'
  difficulty: 2
- key: technical-story-for-all-do-1
  concept: technical-story-for-all
  kind: check
  dimension: application
  format: order
  prompt: 'Put the story in this order: clue, guess, test, cause, lesson.'
  items:
  - On phones, our search found nothing. On laptops it did.
  - Perhaps the phone adds something to the word?
  - 'On my laptop, I typed "bread " with a space: nothing.'
  - The phone's keyboard had added that space.
  - Since then, I clean up what people type in any program.
  reference_answer: The only technical part is a space, and the last line helps elsewhere too.
  difficulty: 2
- key: technical-story-for-all-do-2
  concept: technical-story-for-all
  kind: check
  dimension: application
  format: sort
  prompt: Does the lesson help only with this one bug, or in any project?
  groups:
    Only this bug:
    - Room 12 is in our list twice
    - The lab's old clock is four minutes slow
    Any project:
    - Test with the smallest and the largest number
    - Ask first what changed on the day it broke
  replies:
  - piece: Room 12 is in our list twice
    note: This is true for one list only.
  - piece: The lab's old clock is four minutes slow
    note: This is true for one clock only.
  - piece: Test with the smallest and the largest number
    note: You can do this in each project.
  - piece: Ask first what changed on the day it broke
    note: You can do this in each project.
  reference_answer: A lesson that travels tells you what to do next time.
  difficulty: 2
- key: technical-story-for-all-solve-3
  concept: technical-story-for-all
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: You tell this story to somebody who does not program. One line has too many technical words. Find it and
    fix it.
  lines:
  - In the evening, our club's page took ten seconds to open.
  - An N+1 query hit the DB on each render.
  - Now it fetches all of them in one go.
  - Since then, it opens in one second.
  wrong: 1
  fix: It fetched 500 names one by one from our list.
  decoys:
  - The ORM had lazy loading switched on.
  - It was a complicated matter inside the code.
  replies:
  - piece: The ORM had lazy loading switched on.
    note: These are technical words again. What did the page do 500 times?
  - piece: It was a complicated matter inside the code.
    note: This has no hard words, but it does not tell the cause.
  reference_answer: Now anybody can see why "in one go" helps.
  difficulty: 2
- key: decision-story-distinguish-1
  concept: decision-story
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: For a night hike you chose a paper map, and not a map app. Is it a cost of your choice, or the reason
    why the other option lost?
  groups:
    Cost of my choice:
    - Paper gets wet in the rain
    - New paths are missing on our paper map
    Why the app lost:
    - The app needs a signal, and the forest has none
    - The app empties the phone in three hours
  replies:
  - piece: Paper gets wet in the rain
    note: This is a weak point of what you took.
  - piece: New paths are missing on our paper map
    note: This is a weak point of what you took.
  - piece: The app needs a signal, and the forest has none
    note: This is a weak point of what you did not take.
  - piece: The app empties the phone in three hours
    note: This is a weak point of what you did not take.
  reference_answer: The cost belongs to what you chose. The reason for losing belongs to the other option.
  difficulty: 3
- key: decision-story-transfer-1
  concept: decision-story
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You lived alone and bought a small fridge. Now three of you live there. "Was the small one a mistake?"
    Which answer fits this lesson?
  options:
  - text: '"It was right for one. For three, I would buy a bigger one."'
    correct: true
  - text: '"Yes. I should have known that you two would come one day."'
    note: You could not know that. What has changed since then?
  - text: '"No. It was the right one then, so it is the right one now."'
    note: Then there was one person, and now there are three.
  - text: '"Oh, it is just a fridge. I never really thought about it."'
    note: You had a need then, and there is another one now. Name both.
  reference_answer: The need has changed from one person to three. So it was right then, and today you would choose
    again.
  difficulty: 3
- key: technical-story-for-all-distinguish-1
  concept: technical-story-for-all
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the technical word explained where it appears, or is it only named?
  groups:
    Explained:
    - The server, the computer that sends our page, was full
    - We had a backup, a second copy in another place
    Only named:
    - The proxy gave us a 502 all morning
    - We did a rollback of the last deploy
  replies:
  - piece: The server, the computer that sends our page, was full
    note: Now everybody knows what a server does here.
  - piece: We had a backup, a second copy in another place
    note: Now everybody knows what a backup is.
  - piece: The proxy gave us a 502 all morning
    note: What is a proxy, and what is a 502?
  - piece: We did a rollback of the last deploy
    note: What did you do? An outsider cannot tell.
  reference_answer: Five plain words right after the technical one are enough.
  difficulty: 3
- key: technical-story-for-all-transfer-1
  concept: technical-story-for-all
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A friend's bike makes a noise, but only uphill. You have found out why. How do you explain it to your
    friend?
  options:
  - text: '"The chain is worn. It slips when you push hard, as you do uphill."'
    correct: true
  - text: '"The chain has 0.75 percent elongation, so it skips on the cassette."'
    note: Your friend does not know these words. What does the chain do?
  - text: '"You would have to know a lot about bikes to understand this noise."'
    note: Nobody has to be a mechanic to understand it. Say it simply.
  - text: '"I worked on it all afternoon, and now I think the noise has gone."'
    note: That is good news. But what was the cause?
  reference_answer: The clue was "only uphill", and now it makes sense, without a word that has to be looked up.
  difficulty: 3
---

## Right then, and today? {#decision-story}
<!-- locator: Idea 1 -->
<!-- concept: decision-story -->
<!-- level: beginner -->

Zeynep wrote a program that keeps the members of a chess club. "Why did you store them in a file?" First try:

"A file is simply the best."

Second try:

"We had 200 members, and only I made changes. A file was ready in an hour. The cost: two people cannot safely change it at the same time. Today it holds 50,000 members, and six people make changes. So I took a database."

A **database** is a program that keeps data and takes changes from many people safely.

**Telling a technical decision** means: say what you needed, why you chose this, what it costs, and when you would choose again.

It is like choosing shoes for today's walk.

<!-- level: intermediate -->

Four parts:

1. **Need:** "200 members, and only I make changes."
2. **Choice and reason:** "A file, because it was ready in an hour."
3. **Cost:** "Two people cannot safely change it at once."
4. **Limit:** "With a second person, I would choose again."

Often they ask: "Would you do it the same way today?" Then compare *then* and *now*:

- Something has changed? "It was right then. Now it is not."
- Nothing has changed, and you had not looked? Then it was a mistake. Say so.

Where the shoes stop: only you walk in them. Other people have to work with your code later. So say what the cost means for them.

<!-- level: advanced -->

"It depends" is only half an answer. On what? "On how many people make changes" is a whole one.

"Everybody uses it" is not a reason either. Your need is a reason.

What goes wrong with the file? Zeynep's program reads the whole file, changes one line, and writes everything back. If two people do that at the same time, the second one overwrites the change of the first.

The makers of the database SQLite show how to be fair to your own choice. On their page, they list what it is good for. They also name its limit: many can read at once, but only one can write at any moment. Some programs need another database.


## The bug that came on Mondays {#technical-story-for-all}
<!-- locator: Idea 2 -->
<!-- concept: technical-story-for-all -->
<!-- level: beginner -->

"Tell me about a bug." A **bug** is a fault in a program. Zeynep's first try:

"An empty query result gave me a ZeroDivisionError in the cron job."

Second try:

"Each morning, my program tells a bike shop what an average sale brought in yesterday. On Mondays it stopped with an error. Why Mondays? Yesterday was Sunday, and the shop was closed. So it divided zero dollars by zero sales, and that has no answer. I tested an empty day: the same error. Now it writes 'no sales'."

**A technical story for anyone** has few technical words, explains each one, and ends with a lesson that helps elsewhere too.

It is like a detective story: clue, guess, test, cause.

<!-- level: intermediate -->

Build it like this:

1. **Two technical words at most.** Explain each one in the sentence in which it first appears.
2. **Clue, guess, test, cause.** That is the way from lesson 15.
3. **A lesson that travels:** one sentence that also helps in another project.

"The shop is closed on Sundays" helps only here. "I now ask of each list: what if it is empty?" helps everywhere.

**The test:** tell it to somebody who does not program. Can they name the clue and the cause?

Where the detective story stops: it hides the end until the last page. You may say it first: "The shop was closed on Sundays, and my program did not know it."

<!-- level: advanced -->

Which words do you keep? Only those that you need more than once. "Database" may stay, if it comes back three times. A word that you use once can go.

An engineer sits in front of you? Tell it in the same way, and add the exact name after the plain words: "It divided by zero."

Show that the lesson has already traveled, if that is true: "In my next project, I tried an empty list first. It found a fault on the first day."

"Always be careful" travels too, but it says nothing. A good lesson tells you what to *do*.

You never found the cause? You may still tell the story, if you say so.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Appropriate uses for SQLite](https://www.sqlite.org/whentouse.html), the makers of SQLite (public domain): how the makers of a database say when you should take another one.
- [Avoid jargon](https://digital.gov/guides/plain-language/principles/avoid-jargon), in the plain language guide of Digital.gov, US General Services Administration: which technical words to keep, and where to explain them.
- [System Design Interview](/pathways/system-design-interview), lesson 3: how to say what a choice brings and what it costs.
- [The ideas of The Pragmatic Programmer](/pathways/pragmatic-programmer), lesson 4: finding a fault by evidence, one guess at a time.
