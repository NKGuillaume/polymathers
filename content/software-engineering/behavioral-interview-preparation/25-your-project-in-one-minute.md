---
slug: your-project-in-one-minute
title: Your project in one minute
objectives:
- Tell an outsider in one minute what your project is for
- Say which part of a group project is yours, and be fair to the others
concepts:
- project-in-a-minute
- your-share-of-the-work
exercises:
- key: project-in-a-minute-recall-1
  concept: project-in-a-minute
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Suki's first try is a list of tools. What should come first instead?
  typed: true
  text: For {{whom}} the project is, and which {{problem}} it solves.
  decoys:
  - how much
  - party
  accept:
  - - Which people
    - Who
    - Whom
    - which people
    - who
  - - Difficulty
    - Need
    - Problem
    - Trouble
    - difficulty
    - need
    - trouble
  reference_answer: Students throw away books that others need. Now we know why the app exists.
  difficulty: 1
- key: project-in-a-minute-recall-2
  concept: project-in-a-minute
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you test whether your minute is clear?
  typed: true
  text: I tell it to somebody who does not {{program}}. Can they {{repeat}} what it is for?
  decoys:
  - listen
  - sing
  accept:
  - - Code
    - Know it
    - Know programming
    - Know the project
    - Program
    - code
    - know it
    - know programming
    - know the project
  - - Explain
    - Repeat
    - Retell
    - Say
    - Say back
    - Tell me
    - explain
    - retell
    - say
    - say back
    - tell me
  reference_answer: If they cannot, change the first two sentences.
  difficulty: 1
- key: project-in-a-minute-apply-1
  concept: project-in-a-minute
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a project." Which first sentence fits this lesson?'
  options:
  - text: '"Our app tells blind students in which room their next class is."'
    correct: true
  - text: '"It is a mobile app in Kotlin, with a map service and a database."'
    note: These are tools. For whom is it, and what does it do?
  - text: '"It is hard to explain, but it was really a very large project."'
    note: Large in what way? We still do not know what it is for.
  - text: '"We were four people, and in the end we even got a good grade."'
    note: That is nice. But what does the project do?
  reference_answer: For whom, and what it does. An outsider can picture it.
  difficulty: 2
- key: your-share-of-the-work-recall-1
  concept: your-share-of-the-work
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You sort the parts of a group project into three piles. Two are "mine" and "theirs". What is the third?
  typed: true
  text: 'The third pile is {{ours}}: what we {{decided}} together.'
  decoys:
  - lost
  - forgot
  accept:
  - - Ours
    - Shared
    - Together
    - shared
    - together
  - - Built
    - Chose
    - Decided
    - Did
    - Made
    - Planned
    - built
    - chose
    - did
    - made
    - planned
  reference_answer: All three of them decided what to store about a book.
  difficulty: 1
- key: your-share-of-the-work-recall-2
  concept: your-share-of-the-work
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: People in a group often claim too big a share. What do you do first, so that this does not happen to you?
  typed: true
  text: 'I write down what the {{others}} did. Later I ask myself: would they {{nod}}?'
  decoys:
  - judges
  - laugh
  accept:
  - - Other members
    - Other people
    - Others
    - Rest
    - other members
    - other people
    - rest
  - - Accept it
    - Agree
    - Nod
    - Say yes
    - accept it
    - agree
    - say yes
  reference_answer: '"Theirs" comes first, because we see our own work best.'
  difficulty: 1
- key: your-share-of-the-work-apply-1
  concept: your-share-of-the-work
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Four of you made a game. You made the sound, and all four thought up the story. "What was your part?"
    Which answer is fair?
  options:
  - text: '"The sound was mine. The story came from all four of us together."'
    correct: true
  - text: '"I made a game with a story and with sound, and it took a month."'
    note: This takes too much. Three others would not nod.
  - text: '"We did it all together. Nobody really had a part of their own."'
    note: This hides your part. Who made the sound?
  - text: '"I only did the sound. The others did everything that mattered."'
    note: This takes too little. The sound matters, and the story was yours too.
  reference_answer: One part is mine, one is ours, and all four could agree.
  difficulty: 2
- key: your-share-of-the-work-connect-1
  concept: your-share-of-the-work
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You and Lior built an app that finds free study rooms. Which answer says what it is for, and shares the
    work fairly?
  options:
  - text: '"It finds free study rooms. Lior drew the pages, and I wrote the search."'
    correct: true
  - text: '"It finds free study rooms. I more or less built the whole app myself."'
    note: We know what it is for. But Lior would not nod.
  - text: '"It uses Python and a map. Lior drew the pages, and I wrote the search."'
    note: The work is shared fairly. But what is the app for?
  - text: '"It uses Python and a map. I more or less built the whole app myself."'
    note: These are tools, and Lior is missing.
  reference_answer: First what it is for, and then a job beside each name.
  difficulty: 3
- key: project-in-a-minute-do-1
  concept: project-in-a-minute
  kind: check
  dimension: application
  format: order
  prompt: 'Put the minute in the order of this lesson: the problem, what it does, my part, what came of it.'
  items:
  - In our dorm, nobody knew when a washing machine was free.
  - Our page now shows it, with a green or a red light.
  - I wrote the part that asks the machines.
  - Since May, 90 people look at the page each day.
  reference_answer: Nobody needs to know a single tool to follow this.
  difficulty: 2
- key: project-in-a-minute-do-2
  concept: project-in-a-minute
  kind: check
  dimension: application
  format: sort
  prompt: Does it belong in the first minute, or only later, if they ask?
  groups:
    First minute:
    - It helps hikers to find an open hut
    - Since June, 50 hikers have used it
    Later, if they ask:
    - We took version 4 of the map library
    - The database has six tables
  replies:
  - piece: It helps hikers to find an open hut
    note: This says for whom it is, and what it does.
  - piece: Since June, 50 hikers have used it
    note: This says what came of it.
  - piece: We took version 4 of the map library
    note: This is a tool. An outsider does not need it.
  - piece: The database has six tables
    note: This is how it is built. An outsider does not need it.
  reference_answer: An outsider can picture the first two.
  difficulty: 2
- key: project-in-a-minute-solve-3
  concept: project-in-a-minute
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this minute is only a list of tools. Find it and fix it.
  lines:
  - Our sports club did not know who had paid.
  - It is a React app with a REST interface.
  - I wrote the reminder that goes out each Friday.
  - In two months, the open bills fell from 40 to 6.
  wrong: 1
  fix: Our page shows the trainer who still has to pay.
  decoys:
  - It was a complex project with many different parts.
  - We used three languages and two servers.
  replies:
  - piece: It was a complex project with many different parts.
    note: This does not say what the page does.
  - piece: We used three languages and two servers.
    note: These are tools again. What does the page do?
  reference_answer: Now an outsider can picture what the page does.
  difficulty: 2
- key: your-share-of-the-work-do-1
  concept: your-share-of-the-work
  kind: check
  dimension: application
  format: sort
  prompt: You built a page for a bike market with Rosa and Jan. You are speaking. Which pile is each sentence?
  groups:
    Mine:
    - I wrote the form for new bikes
    - I tested the page on five phones
    Ours:
    - We agreed on the rules for sellers
    - All three of us chose the name
    Theirs:
    - Rosa drew the pages
    - Jan set up the server
  replies:
  - piece: I wrote the form for new bikes
    note: You did this yourself.
  - piece: I tested the page on five phones
    note: You did this yourself.
  - piece: We agreed on the rules for sellers
    note: You did this together.
  - piece: All three of us chose the name
    note: You did this together.
  - piece: Rosa drew the pages
    note: Rosa did this. Say the name.
  - piece: Jan set up the server
    note: Jan did this. Say the name.
  reference_answer: Each of the three could say yes to all six lines.
  difficulty: 2
- key: your-share-of-the-work-do-2
  concept: your-share-of-the-work
  kind: check
  dimension: application
  format: fix
  prompt: Four of you built an app for a library. Your part was the reminder. One line takes too much. Find it and
    fix it.
  lines:
  - Our app tells students when a book is due.
  - I built the whole app in six weeks.
  - Each night, it looks for books that are due soon.
  - We all chose the words of the message together.
  wrong: 1
  fix: I wrote the reminder, and three others built the rest.
  decoys:
  - We built it, and everybody did a bit of everything.
  - I was the most important person in the group.
  replies:
  - piece: We built it, and everybody did a bit of everything.
    note: This hides your part. You wrote the reminder.
  - piece: I was the most important person in the group.
    note: The other three would not nod. And what did you do?
  reference_answer: The other three would nod, and we know what you did.
  difficulty: 2
- key: your-share-of-the-work-solve-3
  concept: your-share-of-the-work
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'You made an audio tour of your town with Mai and Ali. Use this order: theirs, ours, mine, and why it
    was hard.'
  items:
  - Mai recorded the voices, and Ali cut them.
  - All three of us chose the ten places.
  - My own part was the map that starts each recording.
  - It was hard, as a phone is often wrong by 20 meters.
  reference_answer: The others get one line, and your own part gets the most time.
  difficulty: 2
- key: project-in-a-minute-distinguish-1
  concept: project-in-a-minute
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does it say what the project is for, or how it is built?
  groups:
    What it is for:
    - Parents see when the school bus will come
    - A cook can plan a menu for 80 guests
    How it is built:
    - Each bus sends its place every ten seconds
    - The menus are stored in one large table
  replies:
  - piece: Parents see when the school bus will come
    note: An outsider can picture it.
  - piece: A cook can plan a menu for 80 guests
    note: An outsider can picture it.
  - piece: Each bus sends its place every ten seconds
    note: This is how it works inside.
  - piece: The menus are stored in one large table
    note: This is how it works inside.
  reference_answer: Both can be interesting. But begin with what it is for.
  difficulty: 3
- key: project-in-a-minute-transfer-1
  concept: project-in-a-minute
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: At dinner, your aunt, who sells shoes, asks what you are building at university. What fits this lesson?
  options:
  - text: '"A page where people with a garden give away fruit that they cannot eat."'
    correct: true
  - text: '"A web app with a login, a database and a server that runs in the cloud."'
    note: These are tools. What can people do with it?
  - text: '"Oh, that is hard to explain to somebody who has never programmed."'
    note: Nobody has to program to know what it is for.
  - text: '"Just something with computers, for a course that I am taking this year."'
    note: Now your aunt knows no more than before.
  reference_answer: For whom it is, and what it does. No tool is needed for that.
  difficulty: 3
- key: your-share-of-the-work-distinguish-1
  concept: your-share-of-the-work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An app has four parts of about the same size. You wrote one of them, the search. Does the sentence take
    too much, too little, or is it fair?
  groups:
    Too much:
    - I was the one who built this app
    - The others mainly helped me with it
    Too little:
    - I only typed in a bit of code
    - The others did all the real work
    Fair:
    - The search is mine, the other three parts are not
    - Four people, four parts, and I wrote the search
  replies:
  - piece: I was the one who built this app
    note: The other three would not nod.
  - piece: The others mainly helped me with it
    note: The other three would not nod.
  - piece: I only typed in a bit of code
    note: The search is a whole part.
  - piece: The others did all the real work
    note: The search is real work too.
  - piece: The search is mine, the other three parts are not
    note: All four could agree.
  - piece: Four people, four parts, and I wrote the search
    note: All four could agree.
  reference_answer: 'Ask: would the others nod? And would you nod too?'
  difficulty: 3
- key: your-share-of-the-work-transfer-1
  concept: your-share-of-the-work
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Mo made the soup, you baked the bread, and the two of you planned the dinner together. A guest says to
    you, "What a great dinner you made!" What is fair?
  options:
  - text: '"The soup is by Mo, the bread is mine, and we planned it together."'
    correct: true
  - text: '"Thank you very much! I was in the kitchen all day long for this."'
    note: Mo is standing next to you, and would not nod.
  - text: '"Oh, that was all Mo. I really did not do anything at all today."'
    note: This takes too little. Who baked the bread?
  - text: '"Thank you! We just did it together, everybody a bit of everything."'
    note: This hides who did what. Mo would like to hear about the soup.
  reference_answer: Theirs, mine and ours. Mo would nod, and so could you.
  difficulty: 3
---

## First what it is for {#project-in-a-minute}
<!-- locator: Idea 1 -->
<!-- concept: project-in-a-minute -->
<!-- level: beginner -->

"Tell me about a project of yours." Suki's first try:

"It is a web app with React, an API and Postgres. We used Docker too."

What is the app for? Second try:

"Students here throw away books that others need. In our app you can offer a book, or find one. I wrote the part that reads in long book lists. Since March, 200 books have a new owner."

**A project in one minute** means: say for whom it is and which problem it solves, what it does, your part, and what came of it. Tools come later.

It is like the text on the back of a book: what it is about, and not how it was printed.

<!-- level: intermediate -->

Use this order:

1. **For whom**, and which problem?
2. **What it does**, in a sentence that an outsider can picture.
3. **My part**, in one sentence.
4. **What came of it.**

Then stop. If they want to know about the tools, they will ask. When you name one, add the reason: "Postgres, because we search by title, course and city."

**The test:** tell it to somebody who does not program. Can they repeat what the project is for? If not, change the first two sentences.

Where the back of the book stops: it does not tell you the end. You do: say what came of it.

<!-- level: advanced -->

An engineer sits in front of you? Keep the order. But then you can name one or two tools earlier, each with its reason.

Which project do you choose? Not the biggest one, but one in which you can answer a second question about each of your sentences.

Is it not finished? Then say how far it is: "It runs on my laptop, and two friends use it." A course project is fine too, if you call it one.

Nobody uses it? Then say what you found out: "Ten students tried it, and seven could not find the button."

Prepare one sentence for the question that often comes next, "What was hard?": "Many lists had books without a number."


## Mine, ours, theirs {#your-share-of-the-work}
<!-- locator: Idea 2 -->
<!-- concept: your-share-of-the-work -->
<!-- level: beginner -->

"And what did *you* do?" Suki's first try:

"I basically built the app."

Owen and Lior, who built it too, would not agree. Second try:

"Lior drew the screens, and Owen wrote the search. All three of us decided what we store about a book. My part was the import: it reads in a list of books from a file. That was hard, because many lists had mistakes."

**Your share of the work** means: say what was theirs, what was ours and what was mine, so that everybody in the group could agree.

It is like the credits at the end of a film. Beside each name, there is a job.

<!-- level: intermediate -->

Three piles, in this order:

1. **Theirs:** write down first what the others did.
2. **Ours:** what you decided or did together.
3. **Mine:** what you did yourself.

**The test:** the others sit next to you. Would they nod?

Then tell it. The others get a few words each. Your own part gets the most time, because that is what they asked for.

Your part was small? Say so, and say why it mattered: "It was one of four parts, but every book had to pass through it."

Where the credits stop: they do not say how hard a job was. You may say that about yours.

<!-- level: advanced -->

In lesson 4, you put the "I" back in. Here, the danger is on the other side too: an "I" that is too big.

If you add up what the people in a group claim, you often get more than 100 percent. A paper from 2016 found that this grows with the size of the group. People see their own work best. It helped when they first thought about what the others had done. That is why "theirs" comes first.

"I did 40 percent" helps nobody, as it cannot be checked. Name the parts.

Code from elsewhere is "theirs" too. "The calendar is a library, and I built it in" is fair, and the next question cannot surprise you.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Avoid jargon](https://digital.gov/guides/plain-language/principles/avoid-jargon), in the plain language guide of Digital.gov, US General Services Administration: which technical words to keep, and where to explain them.
- [Many hands make overlooked work](https://pubmed.ncbi.nlm.nih.gov/26913539/), Schroeder and others, 2016: why people in a group claim more than their share (summary).
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): use it when they ask for one moment from the project.
