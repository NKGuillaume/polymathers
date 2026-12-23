---
slug: signals-and-practice
title: What they see, and how to practise
objectives:
- Tell strong signals from weak ones in a design interview
- Make a practice plan for the time you have
concepts:
- interview-signals
- practice-plans
exercises:
- key: interview-signals-recall-1
  concept: interview-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What can an interviewer judge?
  options:
  - text: What you say and draw
    correct: true
  - text: What you have thought of silently
    note: Nobody can see it. Say it, even if it is not finished.
  - text: How many products you have used
    note: A list of names shows no reasoning.
  reference_answer: That is why you think aloud.
  difficulty: 1
- key: interview-signals-recall-2
  concept: interview-signals
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a good test for each box in your drawing?
  options:
  - text: Which number or failure put it there?
    correct: true
  - text: Have large companies used the same box?
    note: Their load is not yours.
  - text: Is there still room for it on the board?
    note: Room is no reason. Each part has to be run and paid for.
  reference_answer: A box without a reason can go.
  difficulty: 1
- key: interview-signals-apply-1
  concept: interview-signals
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The interviewer asks: "What happens if this queue is full?" You had not thought about it. What is the
    strongest reply?'
  options:
  - text: '"Good point. I would refuse new jobs, and retry"'
    correct: true
  - text: '"That will not happen, because the queue is large"'
    note: Every queue has a limit. This turns the hint away.
  - text: '"I have finished that part, so let us go on"'
    note: The question shows that this part is worth more time.
  reference_answer: Take the hint, decide, and say what the user will notice.
  difficulty: 2
- key: practice-plans-recall-1
  concept: practice-plans
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: You have only a few days left. What do you aim for first?
  options:
  - text: 'Breadth: a little about every building block'
    correct: true
  - text: 'Depth: everything about one kind of database'
    note: If the question is about something else, it will not help.
  - text: 'Memory: two finished drawings learnt by heart'
    note: Another number in the question makes the drawing wrong.
  reference_answer: You cannot know which topic will come. Depth follows if there is time.
  difficulty: 1
- key: practice-plans-recall-2
  concept: practice-plans
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you do after solving a practice question alone?
  options:
  - text: Compare, note a gap, and redo it later
    correct: true
  - text: Go straight on to the next question
    note: Then the gap stays, and you will meet it again.
  - text: Read the solution three times over
    note: Rereading feels easy, and fades sooner than recall.
  reference_answer: The gap tells you what to study next.
  difficulty: 1
- key: practice-plans-apply-1
  concept: practice-plans
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You have 14 days. You plan 6 days for the building blocks, and then one design of 45 minutes each day.
    How many hours of design practice is that?
  answer: 6
  tolerance: 0
  unit: hours
  reference_answer: 8 days × 45 minutes = 360 minutes = 6 hours.
  difficulty: 2
- key: practice-plans-connect-1
  concept: practice-plans
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'In practice you always run out of time before scaling, and your partner says: "I never heard why you
    chose that database." What do you practise next?'
  options:
  - text: Timed designs, with each reason said aloud
    correct: true
  - text: More reading about how databases store data
    note: You seem to know the reason. It was not said.
  - text: Longer sessions, until every detail is finished
    note: The real clock will not stop. Practise with it.
  reference_answer: 'Both problems are about what can be observed: the time plan and the spoken reason.'
  difficulty: 3
- key: interview-signals-do-1
  concept: interview-signals
  kind: check
  dimension: application
  format: sort
  prompt: What can the interviewer observe?
  groups:
    Can be observed:
    - '"I chose this because reads are 100 times more frequent"'
    - A drawing with the load written on each arrow
    Cannot be observed:
    - A doubt that you did not mention
    - A second option that you ruled out in your head
  reference_answer: Say the doubt and the second option aloud. Then they count.
  difficulty: 2
- key: interview-signals-do-2
  concept: interview-signals
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the test for a drawing.
  text: For each box, ask which {{number}}, such as 4,000 reads per second, or which {{failure}}, such as a dead
    disk, put it there. If there is none, the box should {{go}}.
  decoys:
  - colour
  - product
  - stay
  reference_answer: A load or a possible fault is a reason. A fashion is not.
  difficulty: 2
- key: interview-signals-solve-3
  concept: interview-signals
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Notes from a practice interview. Find the reaction that wastes a hint, and replace it.
  lines:
  - They asked about the load, so I worked it out.
  - They pointed at the queue, so I looked at it again.
  - They asked "And if it fails?", and I said it will not.
  - They said time was short, so I skipped the statistics.
  wrong: 2
  fix: They asked "And if it fails?", and I added a follower.
  decoys:
  - They asked "And if it fails?", and I changed the subject.
  - They asked "And if it fails?", and I named a product.
  reference_answer: A question about failure is an invitation to look at the weak point.
  difficulty: 2
- key: practice-plans-do-1
  concept: practice-plans
  kind: check
  dimension: application
  format: sort
  prompt: Which plan fits which preparation time?
  groups:
    A few days:
    - A little about every building block, and some questions
    Several weeks:
    - All building blocks, some in depth, and many questions
    Several months:
    - Most of the questions, and more topics in depth
  reference_answer: Breadth first, always. Depth grows with the time.
  difficulty: 2
- key: practice-plans-do-2
  concept: practice-plans
  kind: check
  dimension: application
  format: order
  prompt: Practise one design. Put the steps in order.
  items:
  - Read only the question
  - Design it aloud on blank paper, with a clock
  - Compare your design with a solution
  - Write down one gap
  - Draw it again two days later
  reference_answer: Reading the solution first would turn recall into rereading.
  difficulty: 2
- key: practice-plans-solve-3
  concept: practice-plans
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You have 21 days. The building blocks take 9 days, and after that you practise one design each day.
  text: That leaves {{12}} days, so you can do each of the eight designs once and repeat {{4}} of them. At 45 minutes
    each, this makes {{9}} hours.
  decoys:
  - '13'
  - '5'
  - '16'
  reference_answer: 21 - 9 = 12. 12 - 8 = 4. And 12 × 45 minutes = 540 minutes = 9 hours.
  difficulty: 2
---

## Only what they can see {#interview-signals}
<!-- locator: Idea 1 -->
<!-- concept: interview-signals -->
<!-- level: beginner -->

A driving examiner cannot see that you *know* you should look in the mirror. They see whether you look.

It is the same here. You may have thought of failures, costs and limits. If you do not say it, it did not happen.

So think aloud. Say why. Write the numbers down where both can see them. And if you get a hint, take it. A hint is no trap. It shows where the other person would like to go.

You do not have to know everything. "I have not used this, but I would check this" is a fine answer.

<!-- level: intermediate -->

What can be observed, whatever the company's own list says:

- You **clarify** before you draw.
- You **reason from numbers**: "4 writes per second, so one database is enough."
- You **name costs** without being asked.
- You **react to hints** and change the design.
- You **find the weak point** of your own design.

Common mistakes are the reverse: a finished drawing from memory, product names in place of reasons, parts that no number asks for, and silence.

A quick test for every box on the board: "Which number or which failure put it there?" If you have no answer, rub it out. Five boxes with reasons are better than fifteen without.

<!-- level: advanced -->

How answers are weighed differs between companies, and also with the level of the job. More experienced candidates are generally expected to lead more, and to go deeper into failure and operation. If a recruiter offers information about the format, read it. It is worth more than any general list, including this one.

An interview measures a small sample on one day. A poor result says little about your ability, and a good one is no guarantee. Two interviewers can judge the same talk differently. What you can control is whether your reasoning can be heard.


## Two weeks or two months {#practice-plans}
<!-- locator: Idea 2 -->
<!-- concept: practice-plans -->
<!-- level: beginner -->

You will visit a new city. With one day, you take the bus tour and see a bit of everything. With a week, you walk through two districts. With a month, you know the side streets.

Practice works the same. If you have little time, see a bit of *everything*, because you cannot know which question will come. With more time, go deeper in a few places.

And do not only read solutions. Close the page, take a blank sheet, and design it yourself. Then compare. The gaps you find are your next lesson.

<!-- level: intermediate -->

The study guide of The System Design Primer comes down to this:

- **Short time**: breadth. Know what each building block does, and solve *some* questions.
- **Medium time**: breadth and some depth. Solve *many* questions.
- **Long time**: breadth and more depth. Solve *most* questions.

An example for 14 days: 6 days for the building blocks, one each day, then 8 days with one design per day. That covers the eight designs of this pathway once.

How to practise one design: 35 minutes alone, aloud, on blank paper. Then 10 minutes to compare with a solution. Note one gap. Two days later, draw the design again from memory.

<!-- level: advanced -->

Practice by recall feels harder than rereading, and works better in the long run. In a study by Roediger and Karpicke (2006), students who tested themselves remembered more after a week than those who had read the text again, although the rereaders were ahead after five minutes.

Learning finished drawings by heart is the trap. The question will have a different number in it, and then the drawing is wrong. Learn what each part is good for, and which number calls for it. If you can, practise with another person. Alone you will not notice what you failed to explain.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Study guide](https://github.com/donnemartin/system-design-primer#study-guide), in The System Design Primer, adapted.
- [Retrieval practice](https://www.learningscientists.org/retrieval-practice), explained by The Learning Scientists.
