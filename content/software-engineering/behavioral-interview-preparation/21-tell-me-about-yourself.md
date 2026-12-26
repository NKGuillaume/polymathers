---
slug: tell-me-about-yourself
title: Tell me about yourself
objectives:
- Say who you are in about a minute, in three parts
- Show why you like this kind of work, with something that you did
concepts:
- present-past-next
- why-this-work
exercises:
- key: present-past-next-recall-1
  concept: present-past-next
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Tell me about yourself." In which order does Noor answer?'
  typed: true
  text: First {{now}}, then {{before}}, and then {{next}}.
  decoys:
  - hobbies
  - family
  accept:
  - - Now
    - Present
    - The present
    - Today
    - present
    - the present
    - today
  - - Before
    - Earlier
    - Past
    - The past
    - earlier
    - past
    - the past
  - - Future
    - Next
    - The future
    - future
    - the future
  reference_answer: What you do now, what led to it, and what you want next.
  difficulty: 1
- key: present-past-next-recall-2
  concept: present-past-next
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Your answer is too long. Which sentences do you take out?
  typed: true
  text: All that do not {{help}} for this {{job}}.
  decoys:
  - rhyme
  - street
  accept:
  - - Count
    - Fit
    - Help
    - Matter
    - count
    - fit
    - matter
  - - Job
    - Position
    - Role
    - Work
    - position
    - role
    - work
  reference_answer: Where you were born does not help them to see you in this job.
  difficulty: 1
- key: present-past-next-apply-1
  concept: present-past-next
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You would like to work at the help desk of a library. "Tell me about yourself." Which answer fits this
    lesson?
  options:
  - text: '"I study IT. In May I ran a repair hour. Next, I want to help daily."'
    correct: true
  - text: '"I was born in May, I have two sisters, and I have lived in three towns."'
    note: This is a life story. What do you do now?
  - text: '"It is all in my CV: two schools, four courses, a summer job and a club."'
    note: They have your CV. Which one thing matters for this job?
  - text: '"I do not really know where to begin. What would you like to hear from me?"'
    note: The question is open, so that you choose. Begin with now.
  reference_answer: Now, before and next. All three point at helping people with computers.
  difficulty: 2
- key: why-this-work-recall-1
  concept: why-this-work
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"I love technology." Why is this not enough?'
  typed: true
  text: '{{Anybody}} can say it, and it does not show what you {{did}}.'
  decoys:
  - nobody
  - earn
  accept:
  - - Anyone
    - Everybody
    - Everyone
    - anybody
    - anyone
    - everybody
    - everyone
  - - Built
    - Did
    - Do
    - Have done
    - Made
    - built
    - do
    - have done
    - made
  reference_answer: Noor built a page for the school. That shows it.
  difficulty: 1
- key: why-this-work-recall-2
  concept: why-this-work
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two things belong in the answer to "Why this kind of work?"
  typed: true
  text: The part of the work that you {{like}}, and something that you {{did}}.
  decoys:
  - fear
  - bought
  accept:
  - - Enjoy
    - Like
    - Love
    - enjoy
    - love
  - - Built
    - Did
    - Have done
    - Made
    - built
    - have done
    - made
  reference_answer: '"I like it when something that I built makes a day easier", and the timetable page.'
  difficulty: 1
- key: why-this-work-apply-1
  concept: why-this-work
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Why do you want to work in testing?" Which answer fits this lesson?'
  options:
  - text: '"I once tried to break a friend''s game all evening, and I enjoyed it."'
    correct: true
  - text: '"It is a field with a great future, and I hear that it is paid well."'
    note: This is what the job gives you. What do you like about testing?
  - text: '"I have always had a real passion for quality and for good software."'
    note: Anybody can say that. What did you do?
  - text: '"My teacher told me that I should try it, as there are many open jobs."'
    note: This is the teacher's reason. What is yours?
  reference_answer: A part of the work, and an evening on which nobody had asked for it.
  difficulty: 2
- key: why-this-work-connect-1
  concept: why-this-work
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You would like a job in design. Which answer goes from now to next, and also shows that you like the work?
  options:
  - text: '"I study design. For fun, I draw signs. Next, I want to do it daily."'
    correct: true
  - text: '"I study design. It is my passion. Next, I want to do it daily."'
    note: The order is right. But anybody can say "passion".
  - text: '"For fun, I draw signs. I was born here, and went to school here."'
    note: The signs show it. But where are now and next?
  - text: '"I was born here, and went to school here. Design is my passion."'
    note: This is a life story, and then a claim.
  reference_answer: It begins with now and ends with next. The signs show it, because nobody asked for them.
  difficulty: 3
- key: present-past-next-do-1
  concept: present-past-next
  kind: check
  dimension: application
  format: order
  prompt: 'You would like to guide visitors in a zoo. Use this order: now, before, next, and why you are here.'
  items:
  - I study biology, and I am in my second year.
  - Last summer, I showed 20 school classes around a farm.
  - Next, I want to do that with people of all ages.
  - That is why I would like to work in your zoo.
  reference_answer: What you do now comes first, and the last line points at the job.
  difficulty: 2
- key: present-past-next-do-2
  concept: present-past-next
  kind: check
  dimension: application
  format: sort
  prompt: You would like to look after the computers of a school. What belongs in your minute?
  groups:
    Belongs in it:
    - I repair laptops for other students
    - I once showed ten teachers how tablets work
    Leave it out:
    - I have two older brothers
    - My favorite film is about space
  replies:
  - piece: I repair laptops for other students
    note: This is close to the job.
  - piece: I once showed ten teachers how tablets work
    note: In a school, this will be needed again.
  - piece: I have two older brothers
    note: It is true, but it does not help them to see you in this job.
  - piece: My favorite film is about space
    note: It is true, but it does not help them to see you in this job.
  reference_answer: 'Ask: does it help them to see you in this job?'
  difficulty: 2
- key: present-past-next-solve-3
  concept: present-past-next
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Tell me about yourself." The job: building online shops. One line comes from a life story. Find it and
    fix it.'
  lines:
  - I am in the last year of a course in web design.
  - I was born in the north, and we moved three times.
  - It now takes 30 cake orders a week.
  - Next, I want to build shops together with a team.
  wrong: 1
  fix: Last spring, I built a shop page for a bakery.
  decoys:
  - I have always been a creative and curious person.
  - Before that, I went to two schools and took five courses.
  replies:
  - piece: I have always been a creative and curious person.
    note: This is a claim. And what is "it" in the next line?
  - piece: Before that, I went to two schools and took five courses.
    note: This is the CV read out. Which one thing matters for this job?
  reference_answer: 'Now "it" in the next line has something to point at: the page.'
  difficulty: 2
- key: why-this-work-do-1
  concept: why-this-work
  kind: check
  dimension: application
  format: sort
  prompt: Does it show that somebody likes this work, or does it only claim it?
  groups:
    Shows it:
    - I rebuilt our club's page twice, to make it faster
    - On Sundays I read error messages for friends
    Only claims it:
    - Computers have always fascinated me
    - I am full of passion for this field
  replies:
  - piece: I rebuilt our club's page twice, to make it faster
    note: Nobody does that twice without liking it.
  - piece: On Sundays I read error messages for friends
    note: This is free time, and it was used for the work.
  - piece: Computers have always fascinated me
    note: Anybody can say that. What did you do with them?
  - piece: I am full of passion for this field
    note: Anybody can say that. What did you do?
  reference_answer: 'Ask: what did the person do?'
  difficulty: 2
- key: why-this-work-do-2
  concept: why-this-work
  kind: check
  dimension: application
  format: blanks
  prompt: '"Why do you want to work with data?" Complete the answer: the part, the moment, and what you liked.'
  text: 'I like {{finding what a table hides}}. For our running club, I {{compared two years of times}}. What I
    enjoyed most: {{we saw why Mondays were slow}}.'
  decoys:
  - good pay
  - have always loved numbers
  replies:
  - piece: good pay
    note: This is what the job gives you. Which part of the work do you like?
  - piece: have always loved numbers
    note: This is a claim. What did you do with numbers?
  reference_answer: 'Each gap has its own work: the part, the moment, and what you liked.'
  difficulty: 2
- key: why-this-work-solve-3
  concept: why-this-work
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Why do you want to teach programming?" One line is only a claim. Find it and fix it.'
  lines:
  - I like the moment when somebody understands something.
  - Teaching is my passion, and it always has been.
  - In May, one of them showed me a first game.
  - I would like to have more days like that one.
  wrong: 1
  fix: For a year, I have run an open hour for beginners.
  decoys:
  - It is also a safe job, and the holidays are long.
  - Both of my parents teach, and they like it a lot.
  replies:
  - piece: It is also a safe job, and the holidays are long.
    note: This is what the job gives you. And who is "one of them" in the next line?
  - piece: Both of my parents teach, and they like it a lot.
    note: This is their reason. What did you do?
  reference_answer: Now we know who "one of them" is, and that you did it for a whole year.
  difficulty: 2
- key: present-past-next-distinguish-1
  concept: present-past-next
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the interviewer want your minute (now, before, next), or one story in STAR?
  groups:
    Now, before, next:
    - So, who are you?
    - Walk me through your background
    One story in STAR:
    - Tell me about a time you learned something fast
    - Describe a day when a plan failed
  replies:
  - piece: So, who are you?
    note: This is about you as a whole. Give the short version.
  - piece: Walk me through your background
    note: This is about you as a whole. Give the short version.
  - piece: Tell me about a time you learned something fast
    note: '"A time" asks for one real moment.'
  - piece: Describe a day when a plan failed
    note: '"A day" asks for one real moment.'
  reference_answer: Listen for "a time" or "a day". Then they want one moment, and not all of you.
  difficulty: 3
- key: present-past-next-transfer-1
  concept: present-past-next
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You join a hiking club. In the first round, everybody says who they are, in half a minute. What fits this
    lesson?
  options:
  - text: '"I run on Sundays. In May I walked along the coast. Next, I want hills."'
    correct: true
  - text: '"I was born by the sea, and later on we moved. I am the youngest of four."'
    note: This is a life story. What do you do now, and what do you want in this club?
  - text: '"I have a tent, two maps, good boots, a big backpack and also a lamp."'
    note: This is a list. What led you to this club?
  - text: '"There is not much to say about me. Who would like to go next, please?"'
    note: Now nobody knows why you came.
  reference_answer: Now, before and next, and the last part points at the club.
  difficulty: 3
- key: why-this-work-distinguish-1
  concept: why-this-work
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the reason about the work itself, or about what the job gives you?
  groups:
    The work itself:
    - I like to find out why something fails
    - I like to explain things until they are clear
    What the job gives me:
    - The office is ten minutes from my home
    - There are six weeks of holidays
  replies:
  - piece: I like to find out why something fails
    note: You would do this in the job.
  - piece: I like to explain things until they are clear
    note: You would do this in the job.
  - piece: The office is ten minutes from my home
    note: A fine reason, but it would fit any job in this street.
  - piece: There are six weeks of holidays
    note: A fine reason, but it is about the days on which you do not work.
  reference_answer: Both kinds are allowed. But only the first kind answers "Why this kind of work?"
  difficulty: 3
- key: why-this-work-transfer-1
  concept: why-this-work
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You want to help in an animal shelter. "Why do you want to look after dogs?" What fits this lesson?
  options:
  - text: '"I walked a neighbor''s old dog all winter, and liked the slow walks."'
    correct: true
  - text: '"I have always been a great friend of animals, as everybody knows."'
    note: Anybody can say that. What did you do?
  - text: '"I need something for my CV, and the shelter is close to my home."'
    note: This is what it gives you. What do you like about the work?
  - text: '"Somebody has to do it, and it looks as if you need more people."'
    note: That may be true, but it does not say what you like about it.
  reference_answer: A whole winter of walks shows it, and we hear what you liked.
  difficulty: 3
---

## One minute, three parts {#present-past-next}
<!-- locator: Idea 1 -->
<!-- concept: present-past-next -->
<!-- level: beginner -->

"Tell me about yourself," says the interviewer. Noor's first try:

"I was born in a small town. At six, I got my first computer. Then came school ..."

Second try:

"I study computer science, and I build small web tools. Last year I made a timetable page for my old school, and 300 students use it. Next, I want to learn how a team builds such tools. That is why I am here."

**Now, before, next** means: say what you do now, what led to it, and what you want next.

Leave out what does not help for this job.

It is like a film trailer: short, and it makes you curious.

<!-- level: intermediate -->

Three parts, about a minute in all:

1. **Now:** what you do or study, in one sentence.
2. **Before:** one or two things that matter for *this* job.
3. **Next:** what you want, and why this job is a step towards it.

Test each sentence: does it help them to see me in this job? If not, leave it out. They have your CV, so do not read it out.

Does the question say "a time"? Then tell one story with STAR instead.

Where the trailer stops: it may hide the best part. You should not.

**Now on paper.** Write one sentence for each part. Then check: does the last one point at the job?

<!-- level: advanced -->

Does the first minute decide everything? No, but it counts. In a study from 2016, with 163 practice interviews, the first impression went along with the scores for the answers. The link was stronger for the early answers than for the late ones.

Another order can work too: before, now, next. We begin with "now", because then nobody has to wait for it.

Have you changed your subject? Then "before" explains the change: "I began with biology, and noticed that I liked the data most."

For another job, choose another "before". For a job with children, Noor would tell about teaching swimming.

You need not tell your age, your family or your religion.


## Look at the boots {#why-this-work}
<!-- locator: Idea 2 -->
<!-- concept: why-this-work -->
<!-- level: beginner -->

"Why do you want to do this kind of work?" Noor's first try:

"I love technology. It has always been my passion."

Anybody can say that. Second try:

"My old school changed its timetable on paper, and people missed classes. So I built a page that shows it. On the first day, 40 people looked at it. I like it when something that I built makes a day easier."

**Why this kind of work** means: name the part of the work that you like, and show it with something that you did.

It is like hiking boots. If somebody loves hiking, you can see it on the boots.

<!-- level: intermediate -->

Three steps:

1. **The part:** anybody can say "technology". Say "finding out why something fails".
2. **The moment:** when did you do that, although nobody made you?
3. **What you liked** about it, in one sentence.

Good pay or a short way to work are fine reasons too. But they say nothing about the work itself, and they would fit any job. So they do not answer this question.

Is it all new to you? A small moment is enough: "I began three weeks ago. Twice I forgot to eat lunch."

Where the boots stop: they show only that you walked. What you liked about it, you have to say yourself.

<!-- level: advanced -->

Is this only talk? A review from 2012 put together 60 studies. People whose interests fitted their work or their subject did better, on average, and stayed with it longer. The fit counted more than the interest alone.

So the question is useful for you too. What would you do all day in this job? Do you like *that*?

You find no moment? Perhaps you have not tried it yet. Try it for one evening, and then you have one.

You need no dream from your childhood. "The other course was full, and then I liked testing" is honest, and easy to believe.

A calm sentence with a real moment is enough.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to answer common interview questions](https://nationalcareers.service.gov.uk/careers-advice/top-10-interview-questions), UK National Careers Service (Open Government Licence 3.0): what employers want to learn when they ask about you.
- [Job interviews](https://pressbooks.library.torontomu.ca/cmn279/chapter/10-3-job-interviews-and-follow-up-messages/), in Communication at Work by Jordan Smith (CC BY 4.0): what helps and what hurts in this answer.
- [Initial impressions](https://pubmed.ncbi.nlm.nih.gov/26727208/), Swider and others, 2016: 163 practice interviews, and what the first minutes do (summary).
- [Vocational interests and performance](https://pubmed.ncbi.nlm.nih.gov/26168474/), Nye and others, 2012: 60 studies on liking your work and doing it well (summary).
