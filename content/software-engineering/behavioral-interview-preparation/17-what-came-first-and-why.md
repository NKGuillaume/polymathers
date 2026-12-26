---
slug: what-came-first-and-why
title: What came first, and why
objectives:
- Tell what you did first, what had to wait, and by which rule
- Explain one decision so that each listener knows what it means for them
concepts:
- choosing-what-waits
- explaining-a-decision
exercises:
- key: choosing-what-waits-recall-1
  concept: choosing-what-waits
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which two questions do you ask about each task, before you decide what comes first?
  typed: true
  text: Until {{when}} must it be done, and what happens if it {{waits}}?
  decoys:
  - why
  - sings
  accept:
  - - What date
    - What time
    - When
    - Which date
    - Which day
    - what date
    - what time
    - which date
    - which day
  - - Has to wait
    - Is delayed
    - Is late
    - Is not done
    - Must wait
    - Waits
    - has to wait
    - is delayed
    - is late
    - is not done
    - must wait
  reference_answer: The second question shows the harm. The date alone does not.
  difficulty: 1
- key: choosing-what-waits-recall-2
  concept: choosing-what-waits
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Something has to wait. What do you do on the same day?
  typed: true
  text: You {{tell}} those who have to wait, and give them a new {{date}}.
  decoys:
  - avoid
  - chair
  accept:
  - - Call
    - Inform
    - Message
    - Tell
    - Write to
    - call
    - inform
    - message
    - write to
  - - Date
    - Day
    - Deadline
    - Time
    - day
    - deadline
    - time
  reference_answer: Jonas told the members on Monday, and not on Friday.
  difficulty: 1
- key: choosing-what-waits-apply-1
  concept: choosing-what-waits
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You work in a shop, and can do only one thing before noon. What comes first by the rule of this lesson?
  options:
  - text: The till has stopped, and customers leave without buying.
    correct: true
  - text: 'A colleague has written three times: "Which cake for the party?"'
    note: This is the loudest, but nobody is harmed if it waits.
  - text: A list is due at noon, but nobody will read it before Friday.
    note: The date is near. But nothing happens if it waits.
  - text: A new photo for the web page. You were asked for it last week.
    note: It came first. That is not the rule.
  reference_answer: Every hour that the till waits does harm.
  difficulty: 2
- key: explaining-a-decision-recall-1
  concept: explaining-a-decision
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which three parts does a good explanation of a decision have?
  typed: true
  text: First the {{decision}}, then the {{reason}}, and then what it {{means}} for this person.
  decoys:
  - apology
  - costs
  accept:
  - - Choice
    - Decision
    - choice
  - - Cause
    - Reason
    - Why
    - cause
    - why
  - - Changes
    - Does
    - Means
    - changes
    - does
  reference_answer: '"It is on the 12th now, because my exam comes first. Can you still come?"'
  difficulty: 1
- key: explaining-a-decision-recall-2
  concept: explaining-a-decision
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You explain one decision to two different people. What stays the same in both talks?
  typed: true
  text: The decision and the {{reason}} stay the same. The part about what it means for the {{listener}} is different.
  decoys:
  - weather
  - room
  accept:
  - - Cause
    - Reason
    - Reasons
    - Why
    - cause
    - reasons
    - why
  - - Listener
    - Listeners
    - Other
    - Other person
    - Person
    - listeners
    - other
    - other person
    - person
  reference_answer: If the two hear different reasons, one of them is not true.
  difficulty: 1
- key: explaining-a-decision-apply-1
  concept: explaining-a-decision
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Your group now writes its report in one shared file. That is decided. How do you tell Max, who often has
    no internet?
  options:
  - text: '"We write in one file now, as two versions got lost. It works offline too."'
    correct: true
  - text: '"We write in one file now. That is decided, so please do not ask me why."'
    note: Max does not hear the reason, nor what it means without internet.
  - text: '"We talked about it for two hours, and there was much for and against."'
    note: Max still does not know what you decided.
  - text: '"Would you perhaps like it if we all wrote in one file at some point?"'
    note: It is decided. This sounds as if it were still open.
  reference_answer: The decision, the reason, and the part that matters to Max.
  difficulty: 2
- key: explaining-a-decision-connect-1
  concept: explaining-a-decision
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which answer says why something had to wait, and also how the others heard of it?
  options:
  - text: '"The exam is once a year, so the trip waited. I told all on the same day."'
    correct: true
  - text: '"The exam is once a year, so the trip waited. They noticed on Friday."'
    note: The rule is clear. But nobody was told.
  - text: '"I told all on the same day that the trip would be later. That was that."'
    note: They were told. But why did the trip have to wait?
  - text: '"I did both in the same week, and slept four hours a night. It went well."'
    note: Nothing waited here, so we hear no choice.
  reference_answer: What happens if it waits decides, and those who wait hear it at once.
  difficulty: 3
- key: choosing-what-waits-do-1
  concept: choosing-what-waits
  kind: check
  dimension: application
  format: sort
  prompt: Which of the two questions does each sentence answer?
  groups:
    Until when?:
    - The form closes on Friday at noon
    - The first guests arrive at six
    What if it waits?:
    - We lose the hall for a whole year
    - Nobody can pay in the meantime
  replies:
  - piece: The form closes on Friday at noon
    note: This is a date. What happens if you miss it?
  - piece: The first guests arrive at six
    note: This is a time. It does not say what goes wrong.
  - piece: We lose the hall for a whole year
    note: This is the harm if the task waits too long.
  - piece: Nobody can pay in the meantime
    note: This is the harm, and it goes on every hour.
  reference_answer: A date is not a reason yet. Ask the second question too.
  difficulty: 2
- key: choosing-what-waits-do-2
  concept: choosing-what-waits
  kind: check
  dimension: application
  format: order
  prompt: 'It is Monday. Rule: first what does harm if it waits, the soonest harm first. Then the rest, by date.
    Put the tasks in order.'
  items:
  - 'By Monday noon: send 40 guests their lost tickets.'
  - 'By Friday: sign the form, or we lose the hall.'
  - 'By Tuesday: a new color for a page nobody reads.'
  - 'By Thursday: sort some old photos, just for fun.'
  reference_answer: Tuesday comes before Friday. But without the form, there is no hall.
  difficulty: 2
- key: choosing-what-waits-solve-3
  concept: choosing-what-waits
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '"Tell me about a week with too much to do." One line hides the choice. Find it and fix it.'
  lines:
  - I had a test, a broken website and a picnic to plan.
  - The website came first, as six people could not work.
  - Somehow I managed to do it all at once.
  - I wrote to the 15 guests that same evening.
  wrong: 2
  fix: The picnic had to wait, so I moved it by a week.
  decoys:
  - I am simply good at doing many things.
  - It was a hard week, with hardly any sleep.
  replies:
  - piece: I am simply good at doing many things.
    note: This is a claim about you. What had to wait?
  - piece: It was a hard week, with hardly any sleep.
    note: This tells how it felt. What had to wait?
  reference_answer: Now it is clear what waited, and why you wrote to the guests.
  difficulty: 2
- key: explaining-a-decision-do-1
  concept: explaining-a-decision
  kind: check
  dimension: application
  format: sort
  prompt: A library will close at eight and not at ten. Which part of the explanation is each sentence?
  groups:
    The decision:
    - From May on, we close at eight
    - The late shift ends this month
    The reason:
    - After eight, only two people come
    - Light and heating cost too much at night
    For you, that means:
    - Use the box outside for your books
    - Your own shift now starts at noon
  replies:
  - piece: From May on, we close at eight
    note: This is what was decided.
  - piece: The late shift ends this month
    note: This is what was decided.
  - piece: After eight, only two people come
    note: This says why.
  - piece: Light and heating cost too much at night
    note: This says why.
  - piece: Use the box outside for your books
    note: This tells a reader what to do now.
  - piece: Your own shift now starts at noon
    note: This tells a colleague what changes.
  reference_answer: The last two are for a reader and for a colleague.
  difficulty: 2
- key: explaining-a-decision-do-2
  concept: explaining-a-decision
  kind: check
  dimension: application
  format: fix
  prompt: You explain a decision to your team. One line should give the reason, but does not. Find it and fix it.
  lines:
  - From now on, we all use one shared calendar.
  - It was felt that this is better for everybody.
  - 'For you, that means: enter your dates by Friday.'
  - On Thursday, I can help if something does not work.
  wrong: 1
  fix: With three calendars, we booked two rooms twice.
  decoys:
  - I thought about it for quite a long time.
  - All good teams use a shared calendar.
  replies:
  - piece: I thought about it for quite a long time.
    note: That may be so. But what was the reason?
  - piece: All good teams use a shared calendar.
    note: What was wrong in your own team?
  reference_answer: 'Two rooms booked twice: now everybody can see why.'
  difficulty: 2
- key: explaining-a-decision-solve-3
  concept: explaining-a-decision
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: You run a small canteen. Explain your decision to the cook.
  text: 'Our {{menu gets shorter}}, because we {{throw away half of the soup}}. For you, that means: you {{cook
    four dishes and not nine}}.'
  decoys:
  - had to decide something
  - will surely like it
  reference_answer: Decision, reason, and what changes for the cook.
  difficulty: 2
- key: choosing-what-waits-distinguish-1
  concept: choosing-what-waits
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does it only press for an answer, or does it do harm if it waits?
  groups:
    It only presses:
    - A sale of paper cups ends tonight. We have plenty
    - A friend wants to know within the hour what I will wear
    It does harm if it waits:
    - No backup has been made since Monday. Nobody asked
    - A pipe drips onto our books. It has no date
  replies:
  - piece: A sale of paper cups ends tonight. We have plenty
    note: The date is near, but you need no cups.
  - piece: A friend wants to know within the hour what I will wear
    note: Your friend can wait. Nothing goes wrong.
  - piece: No backup has been made since Monday. Nobody asked
    note: Nobody presses you, but each day more work could be lost.
  - piece: A pipe drips onto our books. It has no date
    note: Water does not need a date to do harm.
  reference_answer: Harm often comes without a date, and a date often comes without harm.
  difficulty: 3
- key: choosing-what-waits-transfer-1
  concept: choosing-what-waits
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You look after a friend's flat. Four things are waiting when you open the door. What comes first by the
    rule of this lesson?
  options:
  - text: The freezer door is open, and the food is getting soft.
    correct: true
  - text: The bin has to go out by seven today, but it is empty.
    note: The time is near. But nothing happens if an empty bin waits.
  - text: Your friend has asked twice for a photo of the balcony.
    note: This is the loudest, but the photo can wait for ten minutes.
  - text: A letter has been lying on the mat since last Thursday.
    note: It came first. That is not the rule.
  reference_answer: Every hour that the freezer waits does harm.
  difficulty: 3
- key: explaining-a-decision-distinguish-1
  concept: explaining-a-decision
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the sentence explain a decision, or is the matter still open?
  groups:
    Explains a decision:
    - We meet on Fridays now, as the hall is free then
    - I cut the text, so that it fits on one page
    Still open:
    - Which day would suit you best?
    - Shall we try it with a shorter text?
  replies:
  - piece: We meet on Fridays now, as the hall is free then
    note: It says what is decided, and why.
  - piece: I cut the text, so that it fits on one page
    note: It says what you did, and why.
  - piece: Which day would suit you best?
    note: A real question. The answer can still change something.
  - piece: Shall we try it with a shorter text?
    note: This is a suggestion. The other person can say no.
  reference_answer: Say clearly which of the two it is. Do not ask if everything is decided.
  difficulty: 3
- key: explaining-a-decision-transfer-1
  concept: explaining-a-decision
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You eat at your aunt's place every Sunday. From now on you work on Sundays, so you have decided to come
    on Saturdays. How do you tell her?
  options:
  - text: '"I will come on Saturdays now, as I work on Sundays. Shall I bring bread?"'
    correct: true
  - text: '"I cannot come on Sundays any more. You know how it is with these things."'
    note: She hears no reason, and not when you will come.
  - text: '"First my boss called, then the plan changed, and then Kim fell ill too."'
    note: This is the whole story, but not your decision.
  - text: '"Would it be all right if I came on another day at some point, perhaps?"'
    note: You have decided. Say it, and say which day.
  reference_answer: The decision, one reason, and what it means for your aunt's table.
  difficulty: 3
---

## Something had to wait {#choosing-what-waits}
<!-- locator: Idea 1 -->
<!-- concept: choosing-what-waits -->
<!-- level: beginner -->

On Monday, Jonas has three things for one week: an exam on Thursday, a club evening on Friday, and a fault in the club's sign-up page. "How did you handle that?" First try:

"It was a lot, but somehow I managed everything."

Second try:

"The fault came first, because nobody could sign up in the meantime. It took an hour. Then I studied, because I can take the exam only once a year. The club evening had to wait. I moved it by a week, and told the members on Monday."

**Choosing what waits** means: decide by a clear rule what comes first and what comes later, and tell those who have to wait.

<!-- level: intermediate -->

Ask two questions about each task:

1. **Until when** must it be done?
2. **What happens if it waits?**

Our rule: first what does harm if it waits, and among those what does it soonest. Then the rest.

It is like a first aid room. The worst injury goes first, not the first person to arrive, and not the loudest. Where that stops: there, everybody knows the rule. At work, people see it differently, so say your reason.

Then tell those who wait, on the same day, and give a new date.

In the interview, name what waited. "I did everything" sounds strong, but it hides the choice, and the question was about the choice.

<!-- level: advanced -->

A near date pulls us. In five experiments from 2018, people often picked the task that seemed urgent, although the other one paid more. So always ask the second question too.

What if two tasks do equal harm, and you cannot do both? Then it is not only your decision. Ask the person who gave you the work: "I can finish one of these by Wednesday. Which one do you need more?" That makes a good story too.

Plans change. Look at your order again when something new comes in.

Did you choose wrongly? Say so: "I did the report first. The guests waited two days for an answer. Today I would write to them first."


## One decision, two listeners {#explaining-a-decision}
<!-- locator: Idea 2 -->
<!-- concept: explaining-a-decision -->
<!-- level: beginner -->

Jonas has moved the club evening. Now two people need to know.

To a friend: "The club evening is on the 12th now, because my exam comes first. Can you still come?"

To the head of the club: "I moved the club evening to the 12th, because my exam comes first. The room is free that day. Please change the date on the poster."

The decision is the same, and so is the reason. Only the last part is different, because the two need different things.

**Explaining a decision** means: say what you decided, why, and what it means for the person in front of you.

<!-- level: intermediate -->

Three parts, in this order:

1. **The decision**, in one sentence. Do not make them wait for it.
2. **The reason** that decided it. One is enough.
3. **For you, that means:** what changes for this person, and what they have to do.

It is like a weather report. One storm means "stay in port" for a sailor, and "close the windows" for you. Where that stops: nobody can object to a storm. To your decision they can, so listen.

Give everybody the same reason. If two people hear different ones, one of them is not true.

In the interview, tell also what the others said: "Two members could not come, so I sent them photos."

<!-- level: advanced -->

Is it still open? Then ask: "Which day suits you?" Is it decided? Then say so. If you ask although all is decided, people feel tricked as soon as they notice.

Somebody disagrees? Listen for a fact that you did not know. "On the 12th, the building is closed" is a reason to decide again. "I do not like Fridays" may not be.

Why only one reason? This is our own advice. If you give five, people talk about the weakest one.

Sometimes you may not tell the reason, because it is private or belongs to somebody else. Then say that: "I cannot tell you why, but the date is fixed." Do not make up another reason.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Career readiness competencies](https://www.naceweb.org/career-readiness/competencies/career-readiness-defined/), National Association of Colleges and Employers: setting priorities, and telling others what you do and why.
- [The mere urgency effect](https://doi.org/10.1093/jcr/ucy008), Zhu and others, 2018: why we like to do what is urgent, even if it matters less (we read the summary, not the whole article).
- [System Design Interview](/pathways/system-design-interview), lesson 3: how to say what a choice brings and what it costs.
