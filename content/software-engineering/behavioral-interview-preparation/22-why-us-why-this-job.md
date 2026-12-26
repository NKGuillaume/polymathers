---
slug: why-us-why-this-job
title: Why us, why this job
objectives:
- Answer "Why us?" with a fact that fits only this company
- Read a job post, and choose the stories that prove what it asks for
concepts:
- why-this-company
- matching-the-job
exercises:
- key: why-this-company-recall-1
  concept: why-this-company
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You put another company's name into your sentence, and it is still true. What does that tell you?
  typed: true
  text: The sentence would fit {{any}} company. So look for a better {{fact}}.
  decoys:
  - 'no'
  - salary
  accept:
  - - All
    - Another
    - Any
    - Each
    - Every
    - all
    - another
    - each
    - every
  - - Detail
    - Fact
    - One
    - Reason
    - Sentence
    - detail
    - one
    - reason
    - sentence
  reference_answer: '"You are a great company" is true for many others too, so it says nothing about Toolberry.'
  difficulty: 1
- key: why-this-company-recall-2
  concept: why-this-company
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A good answer to "Why us?" joins two things. Which?
  typed: true
  text: One {{fact}} that is true of this company only, and something that you {{did}}.
  decoys:
  - joke
  - dislike
  accept:
  - - Detail
    - Fact
    - Thing
    - detail
    - thing
  - - Built
    - Did
    - Have done
    - Made
    - built
    - have done
    - made
  reference_answer: '"You repair your tools", and the 30 bikes.'
  difficulty: 1
- key: why-this-company-apply-1
  concept: why-this-company
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A company that we made up makes podcasts for nurses. On its page: "Two nurses check each text." Which
    answer to "Why us?" fits this lesson?'
  options:
  - text: '"Two nurses check each text. I too tested my first-aid guide on readers."'
    correct: true
  - text: '"You are a modern company, and all the people in your team look so nice."'
    note: Swap the name. It would fit any company.
  - text: '"Two nurses check each text. I read that on your page, and I liked it."'
    note: The fact is good. But what did you do?
  - text: '"I have written guides for three years, and I would like a new challenge."'
    note: This is only about you, and it would fit any company.
  reference_answer: A fact about this company, and next to it something that you did.
  difficulty: 2
- key: matching-the-job-recall-1
  concept: matching-the-job
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you put beside each need in a job post?
  typed: true
  text: A {{story}} of yours that {{proves}} it.
  decoys:
  - price
  - hides
  accept:
  - - Example
    - Moment
    - Proof
    - Real moment
    - Real story
    - Story
    - example
    - moment
    - proof
    - real moment
    - real story
  - - Demonstrates
    - Proves
    - Proves that you meet
    - Shows
    - demonstrates
    - proves that you meet
    - shows
  reference_answer: The evening with the 12 tires stands beside "explain technical things".
  difficulty: 1
- key: matching-the-job-recall-2
  concept: matching-the-job
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: 'The post says: "Nice to have: some Spanish." You speak none. What do you do?'
  typed: true
  text: I say so {{openly}}. Nobody has to fit {{every}} line.
  decoys:
  - never
  - 'no'
  accept:
  - - Directly
    - Honestly
    - Openly
    - Plainly
    - Truthfully
    - directly
    - honestly
    - plainly
    - truthfully
  - - All
    - Each
    - Every
    - all
    - each
  reference_answer: '"Nice to have" means that it can be missing.'
  difficulty: 1
- key: matching-the-job-apply-1
  concept: matching-the-job
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A post that we made up says: "You must stay calm when callers are angry. Nice to have: photo editing."
    Which story comes first?'
  options:
  - text: '"At our ticket table, a guest shouted at me. I listened, and found a seat."'
    correct: true
  - text: '"For our yearbook, I edited 200 photos in one week, and all were used."'
    note: This is for "nice to have". What about the "must"?
  - text: '"Two years ago, I built the fastest robot in our town, and won a prize."'
    note: A good story, but it is beside no line of the post.
  - text: '"I am a very calm and patient person, and I can deal with everybody."'
    note: This repeats the post. Where is the moment that proves it?
  reference_answer: The "must" comes first, with a real moment beside it.
  difficulty: 2
- key: matching-the-job-connect-1
  concept: matching-the-job
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Fernway, a company that we made up, plans school trips by train only. The post: "You must write clearly."
    Which answer has a fact that fits only Fernway, and proof for the "must"?'
  options:
  - text: '"You plan trips only by train. In May, 90 people used my town guide."'
    correct: true
  - text: '"You plan trips only by train. I can write clearly, and I enjoy it a lot."'
    note: The fact is good. But "I can write clearly" is only a claim.
  - text: '"You are a leading company. In May, 90 people used my town guide."'
    note: The proof is good. But "leading" would fit any company.
  - text: '"You are a leading company. I can write clearly, and I enjoy it a lot."'
    note: The first half would fit any company, and the second is a claim.
  reference_answer: '"Only by train" is not true for most others, and the guide proves the writing.'
  difficulty: 3
- key: why-this-company-do-1
  concept: why-this-company
  kind: check
  dimension: application
  format: sort
  prompt: 'Pipkin, a company that we made up, prints books for blind children. Swap the name: does the sentence
    fit any company, or only this one?'
  groups:
    Fits any company:
    - You have a very good name
    - I like your friendly team
    Fits only this one:
    - Your pictures can be felt with a finger
    - Blind children test each of your pages
  replies:
  - piece: You have a very good name
    note: You could say this in every interview.
  - piece: I like your friendly team
    note: You could say this in every interview.
  - piece: Your pictures can be felt with a finger
    note: With another name, it would not be true any more.
  - piece: Blind children test each of your pages
    note: With another name, it would not be true any more.
  reference_answer: The last two you can only say after you have looked at their page.
  difficulty: 2
- key: why-this-company-do-2
  concept: why-this-company
  kind: check
  dimension: application
  format: blanks
  prompt: Mossbank, a company that we made up, builds weather stations for school roofs. Join the fact to something
    that you did.
  text: You {{put weather stations on school roofs}}. At home, I {{measured the rain for a year}}. So I would like
    to {{help schools to use such numbers}}.
  decoys:
  - are a leading company
  - need a job soon
  replies:
  - piece: are a leading company
    note: Swap the name. It would fit any company.
  - piece: need a job soon
    note: That may be true, but it would fit any company.
  reference_answer: A fact, something that you did, and what follows from the two.
  difficulty: 2
- key: why-this-company-solve-3
  concept: why-this-company
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Ovenbird, a company that we made up, tells bakers how much bread to bake, so that less is thrown away.
    "Why us?" One line would fit any company. Find it and fix it.
  lines:
  - You are a young company with a great future.
  - On Saturdays, I worked in a bakery for a year.
  - Each evening, we threw away two full bags.
  - I would like to work on a problem that I have seen.
  wrong: 0
  fix: Your app helps bakers to throw away less bread.
  decoys:
  - Many customers trust your company.
  - Last night, I read every page of your website.
  replies:
  - piece: Many customers trust your company.
    note: Swap the name. It would fit any company.
  - piece: Last night, I read every page of your website.
    note: That was a lot of work. But which fact did you find there?
  reference_answer: Now the two bags of bread belong to a fact about Ovenbird.
  difficulty: 2
- key: matching-the-job-do-1
  concept: matching-the-job
  kind: check
  dimension: application
  format: sort
  prompt: A post asks for three things. Which story proves which?
  groups:
    You explain things:
    - I showed 15 new students around
    - I gave a talk about bees at a school
    You keep order:
    - I cleaned up a list of 800 addresses
    - I counted our club's stock each month
    You stay calm:
    - A guest shouted at me, and I listened
    - The speaker was ill, and I called another one
  replies:
  - piece: I showed 15 new students around
    note: Somebody had to understand you.
  - piece: I gave a talk about bees at a school
    note: Somebody had to understand you.
  - piece: I cleaned up a list of 800 addresses
    note: You put things in order.
  - piece: I counted our club's stock each month
    note: You put things in order.
  - piece: A guest shouted at me, and I listened
    note: It was loud, and you did the next useful thing.
  - piece: The speaker was ill, and I called another one
    note: It was urgent, and you did the next useful thing.
  reference_answer: Each need has two stories now. Tell the stronger one, and keep the other for the second question.
  difficulty: 2
- key: matching-the-job-do-2
  concept: matching-the-job
  kind: check
  dimension: application
  format: order
  prompt: Put the steps in the order of this lesson.
  items:
  - Mark what the post asks for.
  - 'Sort it: what is a "must", and what is only a plus?'
  - Put a story of yours beside each need.
  - Begin the interview answer with the story for the "must".
  reference_answer: You can only begin with the right story if you know what matters most.
  difficulty: 2
- key: matching-the-job-solve-3
  concept: matching-the-job
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A post that we made up says: "You must be able to plan events. Some French is a plus." One line only
    repeats the post. Find it and fix it.'
  lines:
  - You need somebody who can plan events.
  - I am good at planning events, and I like it.
  - I had a list of 40 tasks, with a name beside each.
  - You also mention French. I do not speak it yet.
  wrong: 1
  fix: In June, I planned our run with 200 runners.
  decoys:
  - In June, I also learned how to edit short videos.
  - All my friends say that I am a great planner.
  replies:
  - piece: In June, I also learned how to edit short videos.
    note: This stands beside no line of the post.
  - piece: All my friends say that I am a great planner.
    note: This is still a claim. What did you plan?
  reference_answer: A real moment stands beside the "must", and the gap is said openly.
  difficulty: 2
- key: why-this-company-distinguish-1
  concept: why-this-company
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Two questions sound alike. Which one does each sentence answer, "Why this kind of work?" or "Why Toolberry?"
  groups:
    Why this kind of work?:
    - I like to find out why a machine has stopped
    - I enjoy showing people how a thing works
    Why Toolberry?:
    - You repair a drill, and do not throw it away
    - With you, a whole street can share one ladder
  replies:
  - piece: I like to find out why a machine has stopped
    note: You could do this in many companies.
  - piece: I enjoy showing people how a thing works
    note: You could do this in many companies.
  - piece: You repair a drill, and do not throw it away
    note: This is a fact about this company.
  - piece: With you, a whole street can share one ladder
    note: This is a fact about this company.
  reference_answer: The first two are about what you do all day. The last two are about this one company.
  difficulty: 3
- key: why-this-company-transfer-1
  concept: why-this-company
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You write to a professor, because you want to help in the lab. Which lines fit this lesson?
  options:
  - text: '"Your lab counts bees with cameras. I built such a camera for our garden."'
    correct: true
  - text: '"Your lab has an excellent name, and it would be an honor to work there."'
    note: Swap the name. It would fit any lab.
  - text: '"Your lab counts bees with cameras. I have read about it on your web page."'
    note: The fact is good. But what did you do?
  - text: '"I work hard, I learn fast, and I have a lot of time from March to June."'
    note: This is only about you, and it would fit any lab.
  reference_answer: One fact about this lab, and next to it something that you did.
  difficulty: 3
- key: matching-the-job-distinguish-1
  concept: matching-the-job
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Lines from job posts. Is it a "must", or can it be missing?
  groups:
    A must:
    - You need a driver's license for this job
    - We can only take people who can work at night
    It can be missing:
    - Some Spanish would be a plus
    - Ideally, you have worked with maps before
  replies:
  - piece: You need a driver's license for this job
    note: '"Need" means that it does not work without it.'
  - piece: We can only take people who can work at night
    note: '"Only" means that it does not work without it.'
  - piece: Some Spanish would be a plus
    note: '"A plus" means that it helps, but it can be missing.'
  - piece: Ideally, you have worked with maps before
    note: '"Ideally" is a wish.'
  reference_answer: Look for the small words, such as "need" and "only", or "a plus" and "ideally".
  difficulty: 3
- key: matching-the-job-transfer-1
  concept: matching-the-job
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A family looks for a babysitter: "You must get two children to sleep. It would be nice if you can cook."
    What do you say first?'
  options:
  - text: '"Each Friday, I put my twin cousins to bed, always with the same song."'
    correct: true
  - text: '"I cook well. My soup is famous, and even my little brother asks for more."'
    note: This is for "it would be nice". What about the "must"?
  - text: '"I am very good with children, and I get every child to sleep in no time."'
    note: This repeats what they ask for. Where is the moment that proves it?
  - text: '"I live next door, I have a bike, and I am free nearly every evening."'
    note: That is useful, but it stands beside no line.
  reference_answer: The "must" comes first, and the cousins prove it.
  difficulty: 3
---

## Swap the name {#why-this-company}
<!-- locator: Idea 1 -->
<!-- concept: why-this-company -->
<!-- level: beginner -->

Toolberry, a company that we made up, lends drills and ladders to neighbors through an app. "Why us?" Emil's first try:

"You are a great company with a friendly team."

Swap the name for another company: the sentence is still true. So it says nothing about Toolberry.

On their page, Emil finds: "We repair every tool ourselves." Second try:

"You repair your tools, and do not throw them away. I have repaired 30 bikes for our student club, so I like that."

**Why this company** means: one fact that is true of this company only, joined to something that you did.

It is like a birthday card. "All the best" fits everybody. A line about last summer fits one.

<!-- level: intermediate -->

Three steps:

1. **Find a fact.** What do they make, for whom, and what do they do in their own way? Look at their page, and try their product if you can.
2. **Swap the name.** Is the sentence still true for another company? Then look further.
3. **Join it** to something that you did.

A fact alone sounds like reading aloud. Your own story alone would fit anywhere. You need both.

Where the birthday card stops: your friend knows you already. A company does not, so the second half of the sentence is about you.

Fifteen minutes on their page are often enough. That is our advice, not a rule.

<!-- level: advanced -->

What if nothing on the page interests you? Then ask yourself whether you want to work there.

Do not claim more than is true. This is honest: "I found you through the job post. One line on your page made me curious."

A page can be old. So say where you have it from: "I read on your page that ..."

Have you found something that could be better? Then ask, and do not judge: "In the app, I could not find the day to bring a tool back. Do others ask about that too?"

"I need the money" is true for most people. But it is just as true for every other company, so it does not answer "Why us?"


## A story beside each line {#matching-the-job}
<!-- locator: Idea 2 -->
<!-- concept: matching-the-job -->
<!-- level: beginner -->

Toolberry's job post:

- "You must be able to explain technical things."
- "You keep our lists in order."
- "Nice to have: some Spanish."

Emil puts a story beside each line. Explaining: 12 people learned to change a tire. Lists: the table with 30 bikes. Spanish: nothing.

In the interview, Emil begins with the "must": "In March, I showed 12 people how to change a tire." And Emil says openly: "I do not speak Spanish."

**Matching your proof to the job** means: put a story beside each need in the post, and tell the one for the most important need first.

It is like a key. What counts are the teeth that fit this lock.

<!-- level: intermediate -->

Four steps:

1. **Mark** what the post asks for.
2. **Sort it.** "Must", "need" or "only" means: important. "A plus", "ideally" or "nice to have" means: it can be missing.
3. **Put a story** beside each need.
4. **Begin** with the story for the most important one.

Do not only repeat the post: "I can explain things well" is a claim. The evening with the tires is the proof.

Something is missing? Say so, and say what you do about it: "I have not done that yet. This is how I would learn it."

Where the key stops: a lock needs every tooth. A job post does not. You need not fit every line.

<!-- level: advanced -->

Is this a trick, to tell each company something else? No. As in lesson 8, the facts stay the same. For a workshop, Emil would begin with the 30 bikes.

Which gap is a real one? If a post says "you must have a driver's license", no story can replace it. If it says "three years of experience", you can ask whether a big project counts. The answer may be no.

Some lines need a second look. "You like it when things move fast" can mean that plans change every week. Prepare a story for it, and a question too: "What changed here last month?"

No story for the most important line? Look through your list from lesson 6.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to answer common interview questions](https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions), UK National Careers Service (Open Government Licence 3.0): what employers ask about their own company, and where to look before.
- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice), from the same service: read the job description, and prepare examples from your past.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): how to find out about a company before you go there.
