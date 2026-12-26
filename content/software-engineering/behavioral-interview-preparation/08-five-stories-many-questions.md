---
slug: five-stories-many-questions
title: Five stories, many questions
objectives:
- Choose about five stories that together show many qualities
- Tell the same story for two questions without changing a fact
concepts:
- story-bank
- one-story-many-angles
exercises:
- key: story-bank-recall-1
  concept: story-bank
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How should the stories in your bank fit together?
  typed: true
  text: Together they should show many different {{qualities}}.
  decoys:
  - jokes
  - dates
  accept:
  - - Abilities
    - Competencies
    - Qualities
    - Skills
    - Strengths
    - abilities
    - competencies
    - skills
    - strengths
  reference_answer: Two stories that show the same thing take up room.
  difficulty: 1
- key: story-bank-recall-2
  concept: story-bank
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you learn your stories, instead of reading your notes again?
  typed: true
  text: Tell them aloud from {{memory}}.
  decoys:
  - the page
  - the ad
  accept:
  - - Memory
    - My head
    - My memory
    - Your head
    - Your memory
    - my head
    - my memory
    - your head
    - your memory
  reference_answer: Recalling something works better than reading it once more.
  difficulty: 1
- key: story-bank-apply-1
  concept: story-bank
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'The job needs 8 qualities. Your stories show these: the demo shows pressure and learning, the cafe shows
    service and solving problems, and the choir shows teamwork, conflict and pressure. For how many of the 8 qualities
    do you still have no story?'
  answer: 2
  tolerance: 0
  unit: qualities
  reference_answer: Pressure comes twice, so the stories show 6 different qualities. $8 - 6 = 2$ rows are still
    empty.
  difficulty: 2
- key: one-story-many-angles-recall-1
  concept: one-story-many-angles
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You tell one story for two different questions. What stays the same, and what changes?
  typed: true
  text: The {{facts}} stay the same. The part that you tell {{slowly}} changes.
  decoys:
  - jokes
  - loudly
  accept:
  - - Events
    - Facts
    - Truth
    - events
    - truth
  - - At length
    - In detail
    - In most detail
    - Longest
    - More slowly
    - Most slowly
    - Slowly
    - at length
    - in detail
    - in most detail
    - longest
    - more slowly
    - most slowly
  reference_answer: What happened does not change. How long you stay with each part does.
  difficulty: 1
- key: one-story-many-angles-recall-2
  concept: one-story-many-angles
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you notice that a story does not fit the question?
  typed: true
  text: You have to {{explain}} why it fits.
  decoys:
  - forget
  - whisper
  accept:
  - - Argue
    - Explain
    - Justify
    - Say
    - argue
    - justify
    - say
  reference_answer: Then take another story from your bank.
  difficulty: 1
- key: one-story-many-angles-apply-1
  concept: one-story-many-angles
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Tell me about a time you learned from a mistake." Nadia takes the failed demo. Which part should come
    slowly?'
  options:
  - text: What Nadia has done differently since that evening
    correct: true
  - text: What the app was able to do, screen by screen
    note: That is background. The question is not about the app.
  - text: What Nadia checked between nine and midnight
    note: That fits a question about pressure.
  - text: How the rest of the group felt when it failed
    note: The question asks what Nadia learned.
  reference_answer: The quality is learning, so the change afterwards gets the time.
  difficulty: 2
- key: one-story-many-angles-connect-1
  concept: one-story-many-angles
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: No story in Nadia's bank seems to show "winning people over". In the choir trip, Nadia won over two singers
    with a trial evening, but has never told that part. What is the best step?
  options:
  - text: Mark it in the table, and tell the trial evening slowly.
    correct: true
  - text: Invent a short sixth story in which people are won over.
    note: Only true stories. And a true one is already there.
  - text: Tell the failed demo, and explain why it fits as well.
    note: If you have to explain why it fits, it does not fit.
  - text: Write a full answer for each question on this topic.
    note: Question forty-one will still come. A story serves more than one question.
  reference_answer: The bank shows which row is empty, and a new angle on a true story fills it.
  difficulty: 3
- key: story-bank-do-1
  concept: story-bank
  kind: check
  dimension: application
  format: sort
  prompt: 'Three stories. The demo: the app broke the night before. The cafe: orders got mixed up until you put
    names on the cups. The choir: two singers wanted different songs, and you found a way. Which story fits each
    question best?'
  groups:
    The demo:
    - A time you worked under pressure
    - A time something broke at the last minute
    The cafe:
    - A time you improved how work is done
    - A time you dealt with customers' orders
    The choir:
    - A time two people disagreed
    - A time you helped others to agree
  replies:
  - piece: A time you worked under pressure
    note: There was one night left.
  - piece: A time something broke at the last minute
    note: It broke the night before.
  - piece: A time you improved how work is done
    note: Since the names on the cups, the work goes better.
  - piece: A time you dealt with customers' orders
    note: Only one of the three stories has customers.
  - piece: A time two people disagreed
    note: Two singers wanted different songs.
  - piece: A time you helped others to agree
    note: You found a way for both singers.
  reference_answer: Three stories, six questions. That is the point of a story bank.
  difficulty: 2
- key: story-bank-do-2
  concept: story-bank
  kind: check
  dimension: application
  format: fix
  prompt: Your bank should show teamwork, conflict, learning and leading. One story adds nothing new. Find it, and
    put a better one in its place.
  lines:
  - 'The choir trip: teamwork and conflict'
  - 'The failed demo: learning'
  - 'The school play: teamwork'
  wrong: 2
  fix: 'The club''s move: leading'
  decoys:
  - 'The group report: teamwork and conflict'
  - 'The cooking course: learning'
  replies:
  - piece: 'The group report: teamwork and conflict'
    note: The choir trip already shows both.
  - piece: 'The cooking course: learning'
    note: The failed demo already shows learning. Which quality has no story yet?
  reference_answer: Leading was the empty row. Now each of the four qualities has a story.
  difficulty: 2
- key: one-story-many-angles-do-1
  concept: one-story-many-angles
  kind: check
  dimension: application
  format: sort
  prompt: You tell the cafe story twice. For which question do you tell each part slowly?
  groups:
    '"How do you solve problems?"':
    - How I found out where the mix-ups began
    - Why I tried names and not numbers
    '"How do you work in a team?"':
    - How I asked the others to try it for a day
    - What Ben suggested, and how we used it
  replies:
  - piece: How I found out where the mix-ups began
    note: This shows how you look for a cause.
  - piece: Why I tried names and not numbers
    note: This shows how you choose between two ways out.
  - piece: How I asked the others to try it for a day
    note: Here it matters how you treat the others.
  - piece: What Ben suggested, and how we used it
    note: Here somebody else's idea counts.
  reference_answer: The facts are the same in both answers. Only the slow part changes.
  difficulty: 2
- key: one-story-many-angles-do-2
  concept: one-story-many-angles
  kind: check
  dimension: application
  format: order
  prompt: 'You hear: "Tell me about a time a plan changed." Put your steps in the order of this lesson.'
  items:
  - 'Name the quality: they want to see how I adapt.'
  - 'Pick the story that shows it: the choir trip.'
  - 'Choose the part to tell slowly: the day the bus was canceled.'
  - 'Say a first sentence: "Our bus was canceled, and I found a train."'
  reference_answer: Quality, story, part, first sentence. With practice, this takes a few seconds.
  difficulty: 2
- key: story-bank-distinguish-1
  concept: story-bank
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the sentence describe a story bank, or a pile of learned answers?
  groups:
    Story bank:
    - One story can serve three questions
    - I choose the story when I hear the question
    Learned answers:
    - Forty questions, and a text for each one
    - A question that I did not expect finds no text
  replies:
  - piece: One story can serve three questions
    note: Its parts can be told slowly or fast, as the question needs.
  - piece: I choose the story when I hear the question
    note: So a new question is no problem.
  - piece: Forty questions, and a text for each one
    note: That is a lot to learn, and question forty-one is missing.
  - piece: A question that I did not expect finds no text
    note: This is what happened to Nadia the first time.
  reference_answer: A learned answer fits one question. A story in the bank fits several.
  difficulty: 3
- key: story-bank-transfer-1
  concept: story-bank
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You open a small food stand and can store only six ingredients. Which plan uses the idea of the story
    bank?
  options:
  - text: Buy six that go together in many ways and make ten dishes.
    correct: true
  - text: Buy six kinds of pasta, because pasta is what sells best.
    note: All six do the same thing. The other rows stay empty.
  - text: Buy one special thing for each of your six favorite dishes.
    note: One ingredient for one dish. That is like one answer for one question.
  - text: Buy nothing until a guest has ordered, and then run to the shop.
    note: Then it is too late. The bank is there before the question comes.
  reference_answer: A few things that you know well, chosen so that together they cover a lot.
  difficulty: 3
- key: one-story-many-angles-distinguish-1
  concept: one-story-many-angles
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You tell a story for a second question. Is it a new angle, or have the facts changed?
  groups:
    New angle:
    - This time I start with what I learned
    - I spend longer on how we shared the work
    Changed facts:
    - This time the app broke a week before
    - For this question, I say that I led the group
  replies:
  - piece: This time I start with what I learned
    note: You begin at another place. Nothing that happened is different.
  - piece: I spend longer on how we shared the work
    note: You tell another part slowly. The facts stay.
  - piece: This time the app broke a week before
    note: It broke the night before. That is a fact.
  - piece: For this question, I say that I led the group
    note: Who did what is a fact. It does not depend on the question.
  reference_answer: Would a friend who was there say "yes, that is how it was" to both versions?
  difficulty: 3
- key: one-story-many-angles-transfer-1
  concept: one-story-many-angles
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You built one timetable app, and 40 people use it. You show it to a design firm and to a firm that works
    with data. What do you do?
  options:
  - text: Show one firm mostly the screens, and the other mostly the data.
    correct: true
  - text: Send both firms the same long text, as it is the same app after all.
    note: The facts are the same, but each firm looks for something else.
  - text: Tell the data firm about 4,000 users, because numbers matter to them.
    note: That changes a fact. There are 40.
  - text: Build a second app first, because each app can be used only once.
    note: One app has several parts. Each firm can see another one.
  reference_answer: The app stays the same. The part that you show at length changes.
  difficulty: 3
---

## Five stories instead of forty {#story-bank}
<!-- locator: Idea 1 -->
<!-- concept: story-bank -->
<!-- level: beginner -->

Nadia finds a list of forty interview questions, and writes an answer to each one. In the interview comes question forty-one.

Next time, Nadia prepares five stories and no answers:

- the failed demo
- the cafe mix-up
- the choir trip
- the lost keys
- the lamp

"Tell me about a time you had to learn something fast." It was not on any list. But the lamp fits: Nadia learned to solder for it.

A **story bank** is a small set of true stories that you know well, and that together show many qualities.

It is like a small toolbox. You carry few tools, and you know each one.

<!-- level: intermediate -->

Build it from your inventory:

1. Write the qualities that the job needs down the side of a table.
2. Write your stories across the top, each with a short name.
3. Mark what each story shows. Most show two or three.
4. Look for an **empty row**, and choose your next story for that.

Two stories that show the same thing take up room. Swap one.

Then tell each story aloud **from memory**. That works better than reading your notes again.

Where the toolbox stops: nobody minds if you use the same hammer ten times. An interviewer notices when the same story comes twice.

<!-- level: advanced -->

Why five? It is our rule of thumb, not a finding: few enough to know well, and enough to choose from. Four or seven can work too.

How do you find the qualities? Read the job ad and underline what somebody has to be able to do. Words that come back count most. No ad yet? Then start with teamwork, learning, a disagreement, a mistake and a hard problem.

Practise the way you will need it. Let a friend ask questions in any order. Before each answer, say only the name of the story that you would take. That trains choosing.

Do not learn whole sentences by heart. Remember the name, the turning point and the result.


## Same facts, another part told slowly {#one-story-many-angles}
<!-- locator: Idea 2 -->
<!-- concept: one-story-many-angles -->
<!-- level: beginner -->

Nadia's failed demo, in facts: at nine in the evening the app would not start. Nadia took out the newest part, and showed the older version. Since then, Nadia tests each part on a second laptop.

- Asked about **pressure**, Nadia tells the evening slowly: what to check first, when to stop trying, what to tell the group.
- Asked about **learning**, the evening takes one sentence. Now the second laptop comes slowly: why, how, and what it caught since.

**One story, several angles** means that the facts stay the same, and the part that you tell slowly changes.

It is like a set of building blocks. The same blocks make more than one house.

<!-- level: intermediate -->

When you hear a question:

1. Name the **quality** behind it.
2. Pick the **story** that shows it.
3. Choose the **part** to tell slowly. Cut the rest short.
4. Say a **first sentence** that answers this question.

What changes: the first sentence, and how long each part takes. What stays: what happened, when, who did what, and how it ended.

Where the building blocks stop: some stories make only one house. If you have to *explain* why a story fits, it does not fit. Take another one.

Use a new story for a new question while you can. If you must use one twice, say so: "I would like to come back to the demo, but to another part of it."

<!-- level: advanced -->

How far can an angle go? Take the failed demo and a question about teamwork. If Nadia worked alone until midnight, there is no teamwork in it, and a slower telling will not put it there. If Nadia called Ben, and Ben found the fault, there is. The angle can only show what is in the facts.

"Tell me about a hard week" can be about planning, pressure or asking for help. If you cannot tell, ask: "Would you like to hear how I planned it, or how we worked together?"

A quick test for a new angle: tell both versions to a friend who knows the story. The friend should say "yes, that is how it was" twice.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/interview-tips), UK National Careers Service (Open Government Licence 3.0): prepare examples from your past, and choose the best one when you hear the question.
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), from the same service: how not to sound too rehearsed.
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 3: why recalling something beats reading it again.
