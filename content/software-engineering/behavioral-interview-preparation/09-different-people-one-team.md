---
slug: different-people-one-team
title: Different people, one team
objectives:
- Name your own part in a team and tell the others' parts fairly
- Describe what a teammate did, instead of giving them a label
concepts:
- your-part-in-a-team
- adapting-to-people
exercises:
- key: your-part-in-a-team-recall-1
  concept: your-part-in-a-team
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You say what your own part was. What else belongs in a fair team story?
  typed: true
  text: You also say what the {{others}} did.
  decoys:
  - weather
  - manager
  accept:
  - - Other members
    - Other people
    - Other teammates
    - Others
    - Rest
    - Rest of the team
    - Team
    - Teammates
    - other members
    - other people
    - other teammates
    - rest
    - rest of the team
    - team
    - teammates
  reference_answer: '"Ana drew the screens, and Ben wrote the search." Then your own part.'
  difficulty: 1
- key: your-part-in-a-team-recall-2
  concept: your-part-in-a-team
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You usually have two kinds of part. One is a piece of the work. What is the other?
  typed: true
  text: Something that you did for the {{team}}.
  decoys:
  - prize
  - grade
  accept:
  - - Group
    - Others
    - Team
    - Whole group
    - Whole team
    - group
    - others
    - whole group
    - whole team
  reference_answer: 'For example: "I asked all of us to show our work on Fridays."'
  difficulty: 1
- key: your-part-in-a-team-apply-1
  concept: your-part-in-a-team
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Four of you wrote the script for a film. Then Leo filmed, and you did the sound. Which sentence is clear
    and fair?
  options:
  - text: '"We wrote the script together. Leo filmed, and I did the sound."'
    correct: true
  - text: '"We made the whole film together, from the start to the end."'
    note: Fair to the others, but your own part cannot be heard.
  - text: '"I made a film last year, and a few people helped me with it."'
    note: Leo filmed it, and four people wrote it. That is more than help.
  - text: '"Leo really made the film. I was only there for the sound."'
    note: '"Only" makes your part smaller, and the script is missing.'
  reference_answer: '"We" for what was shared, and a name beside every other piece.'
  difficulty: 2
- key: adapting-to-people-recall-1
  concept: adapting-to-people
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Ana is difficult." Is this something that you saw?'
  typed: true
  text: No. It is a {{label}} that you give to Ana, and not a {{behavior}}.
  decoys:
  - question
  - feeling
  accept:
  - - Judgement
    - Judgment
    - Label
    - Opinion
    - judgement
    - judgment
    - opinion
  - - Action
    - Behavior
    - Behaviour
    - Fact
    - action
    - behaviour
    - fact
  reference_answer: '"Ana asked twice for a written plan" is a behavior. You could film it.'
  difficulty: 1
- key: adapting-to-people-recall-2
  concept: adapting-to-people
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you find out what would help a teammate?
  typed: true
  text: You {{ask}} the person, because you cannot see it from outside.
  decoys:
  - copy
  - film
  accept:
  - - Ask
    - Ask them
    - Talk to
    - ask them
    - talk to
  reference_answer: See, ask, change one thing, and look whether it helped.
  difficulty: 1
- key: adapting-to-people-apply-1
  concept: adapting-to-people
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Ben answers messages two days late, but answers at once when you meet. What is a good way to adapt?
  options:
  - text: Ask Ben what would help, and try a five minute talk each morning.
    correct: true
  - text: Send Ben each message three times, so that it cannot be overlooked.
    note: That is more of the same. How you work together has not changed.
  - text: Tell the others that Ben is slow, so that they expect no answer.
    note: This is a label, and it helps nobody.
  - text: Stop asking Ben, and decide the open points yourself from now on.
    note: That is taking over. Ben is left out.
  reference_answer: You saw what works, you ask, and you change one thing.
  difficulty: 2
- key: adapting-to-people-connect-1
  concept: adapting-to-people
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"Tell me about working with somebody very different from you." Which answer names your own part and describes
    Ben fairly?'
  options:
  - text: '"Ben likes to talk, and I like to write. I sent notes after our talks, and we both used them."'
    correct: true
  - text: '"Ben likes to talk, and I like to write. In the end we found a good way, as teams do."'
    note: Fair to Ben, but what did you do?
  - text: '"Ben is chaotic. I sent notes after all our talks, so that at least something was clear."'
    note: Your part is clear, but "chaotic" is a label.
  - text: '"Ben is hard to work with, but in the end we somehow got there, as teams always do."'
    note: A label for Ben, and no part of yours.
  reference_answer: A behavior for each of you, one thing that you changed, and a result.
  difficulty: 3
- key: your-part-in-a-team-do-1
  concept: your-part-in-a-team
  kind: check
  dimension: application
  format: sort
  prompt: You built an app with Ana and Ben. What kind of part does each sentence name?
  groups:
    My piece of the work:
    - I wrote the tests for the login page
    - I drew the map on the last page
    What I did for the team:
    - I asked all of us to show our work on Fridays
    - I wrote down what we had agreed
    What the others did:
    - Ana drew the first four screens
    - Ben wrote the search
  replies:
  - piece: I wrote the tests for the login page
    note: This is a piece of the app, and it is yours.
  - piece: I drew the map on the last page
    note: This is a piece of the app, and it is yours.
  - piece: I asked all of us to show our work on Fridays
    note: This is no piece of the app. It helped all three of you to work together.
  - piece: I wrote down what we had agreed
    note: This is no piece of the app. It helped all three of you.
  - piece: Ana drew the first four screens
    note: The name says whose part it was.
  - piece: Ben wrote the search
    note: The name says whose part it was.
  reference_answer: A question about teamwork is looking for the middle group above all.
  difficulty: 2
- key: your-part-in-a-team-do-2
  concept: your-part-in-a-team
  kind: check
  dimension: application
  format: fix
  prompt: One line of this team story puts down a teammate. Find it, and say what happened instead.
  lines:
  - In March, four of us wrote a report on water use.
  - Ben was lazy, so I had to save everything.
  - Ben could not open the data, so I sent a copy.
  - On Thursday, all four parts were in.
  wrong: 1
  fix: Ben's part was missing on Monday, so I asked why.
  decoys:
  - Ben never cared about the report.
  - We all know what Ben is like.
  replies:
  - piece: Ben never cared about the report.
    note: This is a guess about Ben. What happened, and what did you do?
  - piece: We all know what Ben is like.
    note: The listener does not know Ben, and now wonders about you.
  reference_answer: Now the next line makes sense, and it was not laziness at all.
  difficulty: 2
- key: adapting-to-people-do-1
  concept: adapting-to-people
  kind: check
  dimension: application
  format: sort
  prompt: Is it a behavior that you saw, or a label that you gave?
  groups:
    A behavior:
    - Ana asked twice for a written plan
    - Ben left the meeting at four
    A label:
    - Ana is a control freak
    - Ben does not care about the team
  replies:
  - piece: Ana asked twice for a written plan
    note: A camera could show it. You could even count it.
  - piece: Ben left the meeting at four
    note: A camera could show it. Why Ben left is another question.
  - piece: Ana is a control freak
    note: A camera can show that Ana asks. "Control freak" is your judgment.
  - piece: Ben does not care about the team
    note: You cannot see what somebody cares about. What did Ben do?
  reference_answer: Could a camera show it? Then it is a behavior.
  difficulty: 2
- key: adapting-to-people-do-2
  concept: adapting-to-people
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about working with people who are not like you." Put Hana''s answer in order.'
  items:
  - Ana wanted a written plan, and Ben wanted to talk.
  - I asked both of them what would help.
  - So I sent five lines in writing after each talk.
  - Two weeks later, both said that it worked for them.
  reference_answer: See, ask, change one thing, look whether it helped.
  difficulty: 2
- key: your-part-in-a-team-distinguish-1
  concept: your-part-in-a-team
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In each case, several people did the work. Is the sentence clear and fair? If not, who is missing?
  groups:
    Clear and fair:
    - Mia planned the trip, and I booked the bus
    - I wrote the text, and Kai checked it twice
    My part is missing:
    - It was a real team effort from start to end
    - Mia and Kai did a great job on the trip
    The others are missing:
    - I planned and booked the whole trip by myself
    - Nobody else had any useful ideas
  replies:
  - piece: Mia planned the trip, and I booked the bus
    note: A name beside each piece.
  - piece: I wrote the text, and Kai checked it twice
    note: A name beside each piece.
  - piece: It was a real team effort from start to end
    note: What did you do?
  - piece: Mia and Kai did a great job on the trip
    note: Kind to them. And you?
  - piece: I planned and booked the whole trip by myself
    note: Several people did it. Where are they?
  - piece: Nobody else had any useful ideas
    note: This hides what they did, and it puts them down.
  reference_answer: Listen for two things. Can you hear what the speaker did, and can you hear the others?
  difficulty: 3
- key: your-part-in-a-team-transfer-1
  concept: your-part-in-a-team
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You write the page that introduces your group's app. Which line shows the parts clearly and fairly?
  options:
  - text: 'Screens: Ana. Search: Ben. Tests and joining the parts: Hana.'
    correct: true
  - text: Made together by a wonderful team of three good friends.
    note: Friendly, but nobody learns who did what.
  - text: Made by Hana. Many thanks also to Ana and Ben for their help.
    note: Ana and Ben wrote parts of the app. That is more than help.
  - text: Ana, Ben and Hana, students in their second year of college.
    note: Three names, but no piece of work beside any of them.
  reference_answer: A name beside each piece of work.
  difficulty: 3
- key: adapting-to-people-distinguish-1
  concept: adapting-to-people
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Somebody works differently from you. Are you adapting, or are you taking over?
  groups:
    Adapting:
    - I send Ana five lines after each talk
    - We now meet at two, as Ben works from four
    Taking over:
    - I do Ben's part each week, as it is faster
    - I rewrote Ana's plan without telling her
  replies:
  - piece: I send Ana five lines after each talk
    note: You changed one thing, and Ana still does her own part.
  - piece: We now meet at two, as Ben works from four
    note: You changed the time, and Ben can be there.
  - piece: I do Ben's part each week, as it is faster
    note: Ben's part is gone. How you work together is the same.
  - piece: I rewrote Ana's plan without telling her
    note: Ana was left out.
  reference_answer: When you adapt, everybody keeps their part, and only the way of working changes.
  difficulty: 3
- key: adapting-to-people-transfer-1
  concept: adapting-to-people
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You show your grandfather a map app. Each time a new menu opens, he puts the phone away. What do you do?
  options:
  - text: Ask him what is too much, and begin with a single button.
    correct: true
  - text: Explain all the menus once more, and speak more slowly.
    note: That is the same again. You have not asked what would help.
  - text: Tell the family that he is just not a person for phones.
    note: This is a label, and it ends the story.
  - text: Look up every route for him on your own phone from now on.
    note: That is taking over. He still cannot use the app.
  reference_answer: You saw what he does, you ask, and you change one thing.
  difficulty: 3
---

## A name beside each piece {#your-part-in-a-team}
<!-- locator: Idea 1 -->
<!-- concept: your-part-in-a-team -->
<!-- level: beginner -->

"Tell me about a time you worked in a team." Hana built a weather app with Ana and Ben. Three tries:

- "We all did everything together." What did Hana do?
- "I built a weather app." And the other two?
- "Ana drew the screens, and Ben wrote the search. I joined the parts and wrote the tests. Every Friday I asked all of us to show our work."

Only the third try lets you see the team, and Hana in it.

**Your part in a team** means that you say what you did and what the others did, fairly.

It is like a band: you say which instrument you played, and who played the others.

<!-- level: intermediate -->

You usually have two kinds of part. Name both:

- **A piece of the work:** "I wrote the tests."
- **Something for the team:** "I asked all of us to show our work on Fridays."

The second kind is easy to forget, and it is what a question about teamwork looks for.

When a teammate did badly, tell what happened and what *you* did. "Ben was lazy" tells the listener how you talk about colleagues. "Ben's part was missing on Monday, so I asked what was holding it up" tells how you work.

Where the band stops: at a concert, people can hear your instrument. In an interview nobody hears your part unless you name it.

<!-- level: advanced -->

What if your part was small? Say it exactly. "I only checked the numbers" sounds weak, "I checked all 60 numbers and found two mistakes" does not. A small, clear part beats a large, vague one.

What if you did most of the work? Give facts, without a complaint: "I wrote four of the five parts, as the others had exams." The listener may ask what you did about it. A good answer is something that you tried, or would try earlier next time.

One check, as in lesson 7: would Ana and Ben agree with your version? Interviewers sometimes ask it directly: "What would your teammates say about your part?"


## What Ana did, not what Ana is {#adapting-to-people}
<!-- locator: Idea 2 -->
<!-- concept: adapting-to-people -->
<!-- level: beginner -->

Ana wants a plan in writing. Ben wants to talk things through. After two weeks both are annoyed.

Hana could say: "Ana is a control freak, and Ben is chaotic." Those are labels. They end the story, because nobody can do anything about them.

Hana looks at what they *do*. Ana asked twice for a written plan. Ben called three times to talk. So Hana asks both what would help. From then on they talk, as Ben likes, and Hana sends five lines after each talk, as Ana likes.

**Adapting to how others work** means: see what somebody does, ask what would help, and change one thing.

<!-- level: intermediate -->

Four steps, and also a good order for the story:

1. **See** what the person does: "Ana asked twice for a written plan."
2. **Ask** what would help. You cannot see that from outside.
3. **Change one thing** in how you work together. Doing Ben's part yourself is not adapting, it is taking over.
4. **Look** whether it helped.

A **behavior** is something that you could film. A **label** is your judgment of the person: "difficult", "lazy", "chaotic". Test each word: could a camera show it?

It is like walking with somebody who takes shorter steps. You change your pace, not the place that you are going to.

Where that stops: you can see short steps. What a teammate needs, you have to ask.

<!-- level: advanced -->

Labels come easily. We explain what others do by their character, and overlook their situation. Maybe Ben calls because Ben reads slowly in a second language. Ask before you explain.

Adapting has limits:

- **It is not taking over.** If you do Ben's part each week, nothing has changed in how you work together.
- **It is not putting up with everything.** Nobody has to adapt to insults. That is a matter for the person in charge.

If they ask about "somebody difficult", you need no villain. Say in one sentence what the person did, and then what you changed. Leave out the name. The interviewer may one day work with you, not with them.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Teamwork](https://pressbooks.library.torontomu.ca/cmn279/chapter/11-1-teamwork/), in Communication at Work by Jordan Smith (CC BY 4.0): the different roles that people take in a group.
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), UK National Careers Service (Open Government Licence 3.0): examples of what one person did inside a team.
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 6: why we blame the person and forget the situation.
