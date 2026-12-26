---
slug: small-stories-true-stories
title: Small stories, true stories
objectives:
- Answer with a moment from a course, a hobby or home, without making it smaller or bigger
- Shorten a story without making it untrue
concepts:
- stories-without-a-job
- only-true-stories
exercises:
- key: stories-without-a-job-recall-1
  concept: stories-without-a-job
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which small word makes your story sound smaller than it is?
  typed: true
  text: '"It was {{only}} a school project."'
  decoys:
  - once
  - also
  accept:
  - - Just
    - Merely
    - Only
    - Simply
    - just
    - merely
    - simply
  reference_answer: 'Leave the word out: "It was a school project." That is plain, and it is true.'
  difficulty: 1
- key: stories-without-a-job-recall-2
  concept: stories-without-a-job
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What can a course project prove just as well as a paid job?
  typed: true
  text: It can prove the same {{quality}}.
  decoys:
  - salary
  - address
  accept:
  - - Abilities
    - Ability
    - Qualities
    - Quality
    - Skill
    - Skills
    - Strength
    - Strengths
    - abilities
    - ability
    - qualities
    - skill
    - skills
    - strength
    - strengths
  reference_answer: The neighbor's card proves explaining, although nobody paid for it.
  difficulty: 1
- key: stories-without-a-job-apply-1
  concept: stories-without-a-job
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You have never had a paid job. "Tell me about a time somebody relied on you." Which answer is best?
  options:
  - text: '"My aunt''s shop needed a price list by Friday. I typed it on Thursday."'
    correct: true
  - text: '"I have never had a job so far, so sadly I cannot answer that question."'
    note: The question asks for somebody who relied on you, not for a job.
  - text: '"As a consultant, I managed the data of a client in the retail trade."'
    note: This makes it bigger. It was your aunt's price list.
  - text: '"I would be very reliable if a company gave me the chance to show it."'
    note: This is a plan. Nothing has happened yet.
  reference_answer: The place is named plainly, and somebody at the other end needed your work.
  difficulty: 2
- key: only-true-stories-recall-1
  concept: only-true-stories
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: With which test do you find out whether your version is still true?
  typed: true
  text: Would somebody who was {{there}} {{agree}}?
  decoys:
  - famous
  - laugh
  accept:
  - - In the room
    - Present
    - There
    - With you
    - in the room
    - present
    - with you
  - - Agree
    - Agree with it
    - Confirm it
    - Nod
    - Say yes
    - agree with it
    - confirm it
    - nod
    - say yes
  reference_answer: If Ben would shake his head, the sentence has to go.
  difficulty: 1
- key: only-true-stories-recall-2
  concept: only-true-stories
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When do you have to mention something that you would rather leave out?
  typed: true
  text: When leaving it out would change the {{meaning}} of the story.
  decoys:
  - color
  - length
  accept:
  - - Impression
    - Meaning
    - Message
    - Picture
    - Sense
    - Truth
    - impression
    - message
    - picture
    - sense
    - truth
  reference_answer: '"We finished on time" means something else if you had an extra week.'
  difficulty: 1
- key: only-true-stories-apply-1
  concept: only-true-stories
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your group handed in a project one week late. Which sentence is short and still true?
  options:
  - text: '"We were a week late. I told the teacher early, so nobody was waiting."'
    correct: true
  - text: '"We handed it in, and in the end the teacher was happy with it."'
    note: This leaves out the week, and that changes the meaning.
  - text: '"We handed it in a day early, because I pushed everybody hard."'
    note: This did not happen.
  - text: '"We were nearly on time, and hardly anybody noticed the delay."'
    note: A week is not "nearly". The teacher would not agree.
  reference_answer: It is short, and somebody who was there would agree.
  difficulty: 2
- key: only-true-stories-connect-1
  concept: only-true-stories
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You showed one neighbor how to send photos, and it worked. "Tell me about a time you explained something."
    Which answer is plain and true?
  options:
  - text: '"I taught my neighbor to send photos. Now it works without me."'
    correct: true
  - text: '"It was only my neighbor, so I guess that it does not count."'
    note: This makes it smaller. One neighbor is enough for a story.
  - text: '"I trained a group of customers in using their mobile phones."'
    note: This makes it bigger. It was one person, and not a customer.
  - text: '"I taught my neighbor to send photos, and then the whole street."'
    note: A plain start, but the street is painted in.
  reference_answer: It names the place as it was, and everything in it happened.
  difficulty: 3
- key: stories-without-a-job-do-1
  concept: stories-without-a-job
  kind: check
  dimension: application
  format: order
  prompt: '"Tell me about a time at work." You have no job yet, but you have a course project. Put the answer in
    order.'
  items:
  - I have no paid job yet, but I have a course project.
  - Our quiz app had to be ready for a fair in May.
  - My part was to make it save the scores.
  - I tried two ways and kept the simpler one.
  - At the fair, it saved all 60 scores.
  reference_answer: One honest sentence, and then the four parts of STAR.
  difficulty: 2
- key: stories-without-a-job-do-2
  concept: stories-without-a-job
  kind: check
  dimension: application
  format: sort
  prompt: None of these was a paid job. Which quality does each moment prove?
  groups:
    Explaining:
    - I drew the rules of a game for my cousins
    - I wrote a card with the steps for a neighbor
    Being reliable:
    - I fed the lab's fish every day for a month
    - I opened the club room each Monday for a year
    Learning:
    - I learned to solder, to repair a lamp
    - I read about taxes, to help at a family stall
  replies:
  - piece: I drew the rules of a game for my cousins
    note: You made something hard easier to understand.
  - piece: I wrote a card with the steps for a neighbor
    note: You made something hard easier to understand.
  - piece: I fed the lab's fish every day for a month
    note: Every day, and somebody counted on it.
  - piece: I opened the club room each Monday for a year
    note: The others stood at the door and counted on you.
  - piece: I learned to solder, to repair a lamp
    note: At the end you could do something new.
  - piece: I read about taxes, to help at a family stall
    note: At the end you knew something new.
  reference_answer: Each of these could be told in an interview, with the place named plainly.
  difficulty: 2
- key: only-true-stories-do-1
  concept: only-true-stories
  kind: check
  dimension: application
  format: sort
  prompt: You and two others repaired eleven laptops. You did four of them. Which change makes the story clearer,
    and which makes it untrue?
  groups:
    Clearer:
    - Leave out the brands of the laptops
    - Say "a classmate" and not the name
    No longer true:
    - Say "I repaired eleven laptops"
    - Say "we repaired about 30 laptops"
  replies:
  - piece: Leave out the brands of the laptops
    note: Nobody would understand the story differently.
  - piece: Say "a classmate" and not the name
    note: This protects somebody and changes nothing in the story.
  - piece: Say "I repaired eleven laptops"
    note: You did four. The other two would not agree.
  - piece: Say "we repaired about 30 laptops"
    note: You know the number, and it is eleven.
  reference_answer: 'Ask: would the other two agree?'
  difficulty: 2
- key: only-true-stories-do-2
  concept: only-true-stories
  kind: check
  dimension: application
  format: fix
  prompt: 'What happened: five of you built a website, and nobody led. You kept the list of tasks. One line is not
    true. Find it and fix it.'
  lines:
  - In spring, five of us built a website for our school.
  - I led the team and told everybody what to do.
  - Two people once took the same task, so I asked them to split it.
  - The site went online on the first of June.
  wrong: 1
  fix: I kept the list of open tasks, so that nothing got lost.
  decoys:
  - I was more or less the head of the team.
  - Everybody saw me as their leader.
  replies:
  - piece: I was more or less the head of the team.
    note: '"More or less" does not help. Nobody led.'
  - piece: Everybody saw me as their leader.
    note: Would the other four agree?
  reference_answer: Your part was real and useful. It does not need a bigger name.
  difficulty: 2
- key: stories-without-a-job-distinguish-1
  concept: stories-without-a-job
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Somebody set up a neighbor's printer and built an app for a course. Is it told plainly, made smaller or
    made bigger?
  groups:
    Plain:
    - I set up the printer of a neighbor
    - I built a small app for a course
    Made smaller:
    - It was only a silly school thing
    - Nothing real, I just helped next door
    Made bigger:
    - I was an IT consultant for a private client
    - I ran software development at my college
  replies:
  - piece: I set up the printer of a neighbor
    note: This is what happened, no more and no less.
  - piece: I built a small app for a course
    note: The place and the size are named as they were.
  - piece: It was only a silly school thing
    note: '"Only" and "silly" tell the listener not to listen.'
  - piece: Nothing real, I just helped next door
    note: It was real. The printer works.
  - piece: I was an IT consultant for a private client
    note: The client was a neighbor.
  - piece: I ran software development at my college
    note: It was one app for one course.
  reference_answer: Name the place and the size as they were. Then let the story do the work.
  difficulty: 3
- key: stories-without-a-job-transfer-1
  concept: stories-without-a-job
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A theater group looks for people who come to every rehearsal. You have never acted. What do you say?
  options:
  - text: For two years I took my brother to training at seven each morning.
    correct: true
  - text: I have never acted in my life, so I have nothing to show you, sorry.
    note: They asked who comes every time, not who has acted.
  - text: I worked as a manager in the field of early passenger transport.
    note: This makes it bigger. You took your brother to training.
  - text: I am sure that I would always be on time if you let me take part.
    note: This is a promise. Nothing has happened yet.
  reference_answer: Another place, but the same quality, told plainly.
  difficulty: 3
- key: only-true-stories-distinguish-1
  concept: only-true-stories
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You say "I ran a cake sale, and it made 300 dollars." You leave something out. Is that harmless, or does
    it mislead?
  groups:
    Harmless:
    - Most of the cakes had lemon in them
    - It rained a little in the morning
    Misleading:
    - A sponsor gave 250 of the 300 dollars
    - My sister planned it, and I only sold cakes
  replies:
  - piece: Most of the cakes had lemon in them
    note: The story means the same without it.
  - piece: It rained a little in the morning
    note: The story means the same without it.
  - piece: A sponsor gave 250 of the 300 dollars
    note: Without this, the listener thinks that the cakes made 300.
  - piece: My sister planned it, and I only sold cakes
    note: Then "I ran it" is not true.
  reference_answer: Does leaving it out change the meaning? Then it has to be said.
  difficulty: 3
- key: only-true-stories-transfer-1
  concept: only-true-stories
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Ten people tested your app. Eight finished the task, and two gave up. Which sentence in your report is
    short and still true?
  options:
  - text: Eight of the ten testers finished, and two gave up.
    correct: true
  - text: The testers finished the task and liked the app a lot.
    note: This leaves out the two who gave up, and that changes the meaning.
  - text: All ten testers finished after a bit of help from us.
    note: This did not happen.
  - text: Around 20 people tested it, and most of them finished.
    note: You know the number, and it is ten.
  reference_answer: Somebody who was in the room would agree with it.
  difficulty: 3
---

## No job yet, still a story {#stories-without-a-job}
<!-- locator: Idea 1 -->
<!-- concept: stories-without-a-job -->
<!-- level: beginner -->

Sami has never had a paid job. The interviewer says: "Tell me about a time you explained something difficult."

First thought: "I have nothing." Then Sami remembers the neighbor.

"My neighbor could not book a doctor's visit online. I showed the steps twice, and it did not stick. So I wrote them on a card, with one drawing for each step. Now my neighbor books alone."

Nobody paid Sami. But the story proves the same quality: explaining.

**Stories without a job title** come from a course, a hobby, your family or a favor. They can prove the same quality as a paid job.

<!-- level: intermediate -->

Look for moments in which **somebody relied on you**: a course project, a younger brother, a club, a family shop, a website for a friend.

Then name the place plainly. Two mistakes are common:

- **Making it smaller:** "It was *only* a school thing." Leave out "only" and "just".
- **Making it bigger:** "I was a consultant for a private client." It was a neighbor. Say so.

It is like a swimming test: nobody asks whether you learned in a lake or in a pool.

Where that stops: some things you learn only at a job, such as serving customers all day. Then say that you have not done it yet, and tell the nearest thing that you have done.

<!-- level: advanced -->

What if they ask for a job directly: "Tell me about a time *at work*"? Say it in one sentence: "I have not had a paid job yet, but I can tell you about a course project." Then tell the story. No excuse is needed.

The UK careers service names examples from work, home or volunteering. It also says that an employer may not expect you to have done the job before. Still, some jobs need a license or a number of years, and no story replaces that.

Which of your moments is strongest? Our advice: one with somebody at the other end. If your part had been late, a real person would have noticed. Homework that only you ever saw proves less.


## Crop it, never paint over it {#only-true-stories}
<!-- locator: Idea 2 -->
<!-- concept: only-true-stories -->
<!-- level: beginner -->

Vera says: "I led a team of five." The interviewer asks two more questions.

- "How did you divide the work?" "Well, everybody just picked something."
- "What did you do when somebody was late?" "That was more Ben's job."

After two questions the story has fallen apart. Now the interviewer doubts the other stories too.

The true version holds: "Five of us built it. I kept the list of open tasks."

**Only true stories** means: you may choose and shorten, but everything that you tell happened.

A story is like a photo. You may crop it, so that people see what matters. You may not paint something in.

<!-- level: intermediate -->

**Fine**, because it makes the story clearer:

- leaving out a detour or a brand name
- saying "a classmate" and not the name
- a rough number, if you say that it is rough

**Not fine**, because it is no longer true:

- a bigger role, or somebody else's work as your own
- an invented number, or a result that never came

Test it: *would somebody who was there agree?*

Where the photo stops: even a crop can mislead. "We finished on time" sounds good. But the teacher had given you an extra week. If leaving something out **changes the meaning**, say it.

<!-- level: advanced -->

People do stretch the truth. In a study with 173 students in practice interviews, those who were told that faking can be recognized reported less of it than those without a warning. The same article says that interviewers often do not notice it.

So why stay with the truth? Because it is right. And because a true story survives follow-up questions, and nobody will expect skills on day one that you do not have.

Forgetting is not lying. Say: "It was about 20 people, I do not remember exactly."

If a friend or an AI tool polished your story, check every line. Take out whatever did not happen.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [How to get work experience](https://nationalcareers.service.gov.uk/careers-advice/how-to-get-work-experience), UK National Careers Service (Open Government Licence 3.0): what counts as experience, from helping family to volunteering.
- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/interview-tips), from the same service: employers may not expect that you have done the job before.
- [To Fake or Not to Fake](https://www.frontiersin.org/articles/10.3389/fpsyg.2016.01771/full), Law and others, 2016 (CC BY): why people stretch the truth in interviews, and what makes them do it less.
