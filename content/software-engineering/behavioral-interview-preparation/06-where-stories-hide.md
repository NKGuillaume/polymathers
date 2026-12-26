---
slug: where-stories-hide
title: Where stories hide
objectives:
- Make a list of real moments, place by place
- Check a moment for something hard, a choice of yours and a change
concepts:
- experience-inventory
- story-worth-telling
exercises:
- key: experience-inventory-recall-1
  concept: experience-inventory
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What do you do first with your moments, and what only later?
  typed: true
  text: First write all of them down. Only later {{judge}} them.
  decoys:
  - forget
  - send
  accept:
  - - Assess
    - Check
    - Choose between
    - Compare
    - Evaluate
    - Judge
    - Rate
    - Sort
    - assess
    - check
    - choose between
    - compare
    - evaluate
    - rate
    - sort
  reference_answer: A line that looks dull now may turn out to be your best story.
  difficulty: 1
- key: experience-inventory-recall-2
  concept: experience-inventory
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which three short answers do you note for each moment?
  typed: true
  text: What was {{hard}}, what did I {{choose}}, and what {{changed}}?
  decoys:
  - cheap
  - wear
  - rained
  accept:
  - - Difficult
    - Hard
    - The problem
    - Wrong
    - difficult
    - the problem
    - wrong
  - - Choose
    - Decide
    - Do
    - decide
    - do
  - - Became different
    - Changed
    - Was different
    - became different
    - was different
  reference_answer: Three short answers are enough. You tell the whole story later.
  difficulty: 1
- key: experience-inventory-apply-1
  concept: experience-inventory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which line belongs in an inventory of experiences?
  options:
  - text: '"Library, May: the scanner broke, I found a spare one, nobody had to wait."'
    correct: true
  - text: '"Library, 2025 to 2026: student helper, ten hours a week, front desk."'
    note: This is a line for a CV. It says where you were, not what happened.
  - text: '"Library: I am patient with visitors and I never lose my temper."'
    note: This is a claim about you. Nothing happens in it.
  - text: '"Library: think of a really great story about this before Friday."'
    note: This is a plan. Write down a real moment, even a dull one.
  reference_answer: One moment, with what was hard, what you chose and what changed.
  difficulty: 2
- key: story-worth-telling-recall-1
  concept: story-worth-telling
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"We won the cup." You were ill at home that day. What is missing for a story worth telling?'
  typed: true
  text: There is no {{choice}} of yours in it.
  decoys:
  - trophy
  - date
  accept:
  - - Action
    - Actions
    - Choice
    - Choices
    - Contribution
    - Decision
    - Decisions
    - action
    - actions
    - choices
    - contribution
    - decision
    - decisions
  reference_answer: It sounds big, but it says nothing about you.
  difficulty: 1
- key: story-worth-telling-recall-2
  concept: story-worth-telling
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: How do you find out whether you really had a choice?
  typed: true
  text: 'Ask yourself: could I have done something {{else}}?'
  decoys:
  - bigger
  - twice
  accept:
  - - Different
    - Else
    - Other
    - different
    - other
  reference_answer: If the teacher decided, it was the teacher's choice.
  difficulty: 1
- key: story-worth-telling-apply-1
  concept: story-worth-telling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Which line has all three: something hard, a choice of yours and a change?'
  options:
  - text: '"Our bus never came. I called two parents, and all nine of us got there."'
    correct: true
  - text: '"Our bus never came, so we missed the match and all went home again."'
    note: It was hard, but nobody chose anything that changed it.
  - text: '"I booked the bus as I do each week, and it came at ten as planned."'
    note: Nothing was hard here.
  - text: '"Our bus never came. I called the company, but we missed the match."'
    note: You did something, but nothing changed.
  reference_answer: The missing bus was hard, calling the parents was a choice, and all nine arrived.
  difficulty: 2
- key: story-worth-telling-connect-1
  concept: story-worth-telling
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Lena's inventory now has twelve lines. What is the best next step?
  options:
  - text: Check each line for something hard, a choice and a change.
    correct: true
  - text: Keep the three lines with the biggest names or prizes in them.
    note: Size is not one of the checks. Lena was ill on the day of the cup.
  - text: Cross out the lines from the cafe, as it was only a small job.
    note: The place does not matter. The mixed-up orders have all three parts.
  - text: Start again, and write down only moments that are surely good.
    note: That is judging too early. The list is there, so now you can check it.
  reference_answer: First collect, then judge, with the same three checks for every line.
  difficulty: 3
- key: experience-inventory-do-1
  concept: experience-inventory
  kind: check
  dimension: application
  format: sort
  prompt: A list for a chess club has six notes. Which of the three questions does each one answer?
  groups:
    What was hard?:
    - The new players left after one evening
    - Our room was taken every Monday
    What did I choose?:
    - I sat each new player next to an old one
    - I asked the choir to swap rooms with us
    What changed?:
    - Five of the six came back a week later
    - We have had the room ever since
  replies:
  - piece: The new players left after one evening
    note: This is a problem.
  - piece: Our room was taken every Monday
    note: This is a problem too, the one about the room.
  - piece: I sat each new player next to an old one
    note: It begins with "I" and says what you did.
  - piece: I asked the choir to swap rooms with us
    note: You could have done something else. So it was a choice.
  - piece: Five of the six came back a week later
    note: This is what was different afterwards.
  - piece: We have had the room ever since
    note: This is what was different afterwards.
  reference_answer: 'Two moments are hiding here: one about new players and one about the room.'
  difficulty: 2
- key: experience-inventory-do-2
  concept: experience-inventory
  kind: check
  dimension: application
  format: blanks
  prompt: Complete one line of an inventory.
  text: 'Cafe, May. Hard: {{orders got mixed up}}. My choice: {{I put names on the cups}}. Changed: {{no mix-ups
    that week}}.'
  decoys:
  - I am a friendly person
  - I worked ten hours a week
  reference_answer: One moment, three short answers. The other two pieces say nothing about this moment.
  difficulty: 2
- key: story-worth-telling-do-1
  concept: story-worth-telling
  kind: check
  dimension: application
  format: sort
  prompt: Is there a choice of yours in the line?
  groups:
    Has a choice of mine:
    - The printer broke, so I wrote the signs by hand
    - Two of us were ill, so I asked for a later date
    Has none:
    - The teacher gave the whole class a later date
    - Rain ended the match after ten minutes
  replies:
  - piece: The printer broke, so I wrote the signs by hand
    note: You could have waited for the repair. You chose not to.
  - piece: Two of us were ill, so I asked for a later date
    note: You asked. You could also have said nothing.
  - piece: The teacher gave the whole class a later date
    note: Who decided here?
  - piece: Rain ended the match after ten minutes
    note: Nobody can choose the rain.
  reference_answer: 'Ask: could I have done something else?'
  difficulty: 2
- key: story-worth-telling-do-2
  concept: story-worth-telling
  kind: check
  dimension: application
  format: fix
  prompt: This line should be worth telling, but one part does not do its job. Find it and fix it.
  lines:
  - 'Hard: on club night, nobody could open the chess app.'
  - 'My choice: a week later, the app was updated.'
  - 'Changed: all eight stayed and played until nine.'
  wrong: 1
  fix: 'My choice: I set up four wooden boards instead.'
  decoys:
  - 'My choice: everybody was very surprised.'
  - 'My choice: I have always liked chess.'
  replies:
  - piece: 'My choice: everybody was very surprised.'
    note: This is what others felt. What did you do?
  - piece: 'My choice: I have always liked chess.'
    note: This is about you, but nothing was decided that evening.
  reference_answer: Now there is something that you did, and it explains why the eight stayed.
  difficulty: 2
- key: story-worth-telling-solve-3
  concept: story-worth-telling
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Check in the order hard, choice, change. At which check does each line fail first?
  groups:
    Nothing was hard:
    - I opened the shop at nine, as on every day
    - I had an easy task, and I handed it in
    No choice of mine:
    - The heating broke, and the school repaired it
    - Our bus broke down, and a new one came
    Nothing changed:
    - The wifi was slow. I moved the router. Still slow
    - Two friends fell out. I spoke to both, with no effect
  replies:
  - piece: I opened the shop at nine, as on every day
    note: '"As on every day" tells you that there was no problem.'
  - piece: I had an easy task, and I handed it in
    note: An easy task is not hard, so the first check fails.
  - piece: The heating broke, and the school repaired it
    note: It was hard, but the school acted.
  - piece: Our bus broke down, and a new one came
    note: It was hard. Then somebody else solved it.
  - piece: The wifi was slow. I moved the router. Still slow
    note: You chose something, but nothing is different.
  - piece: Two friends fell out. I spoke to both, with no effect
    note: You acted. "With no effect" is the missing part.
  reference_answer: Before you throw a line away, ask whether you forgot a part.
  difficulty: 2
- key: experience-inventory-distinguish-1
  concept: experience-inventory
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the line belong in your inventory of experiences, or in your CV?
  groups:
    Inventory:
    - The till broke at noon, so I wrote the bills by hand
    - Nobody read our newsletter, so I made it half as long
    CV:
    - Waiter at Cafe Luna, 2025 to 2026
    - 'Languages: English and Spanish'
  replies:
  - piece: The till broke at noon, so I wrote the bills by hand
    note: Something happened, and you chose something.
  - piece: Nobody read our newsletter, so I made it half as long
    note: One moment, with a problem and a choice.
  - piece: Waiter at Cafe Luna, 2025 to 2026
    note: This says where you were and when.
  - piece: 'Languages: English and Spanish'
    note: This is something you can do. Nothing happens in it.
  reference_answer: A CV says where you were and what you can do. The inventory says what happened.
  difficulty: 3
- key: experience-inventory-transfer-1
  concept: experience-inventory
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A team has finished a project and wants to write down what it learned. Which way works like an inventory?
  options:
  - text: Go week by week, note what happened, and choose the main points at the end.
    correct: true
  - text: Ask who has the best lesson to share, and write down only that one.
    note: This judges before anything is on the list.
  - text: Write down the names of all the members, their roles and their start dates.
    note: This is like a CV. It says who was there, not what happened.
  - text: Write down what the team wants to do better in the next project.
    note: This is a plan. First they need to know what happened.
  reference_answer: Place by place, or here week by week. Collect first, and judge later.
  difficulty: 3
- key: story-worth-telling-distinguish-1
  concept: story-worth-telling
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the line worth telling, or does it only sound big?
  groups:
    Worth telling:
    - Three wanted to quit. I asked why, and two stayed
    - Our only ball was lost. I borrowed one, and we played
    Only sounds big:
    - A famous author came to our school, and I was there
    - My school was the best of forty schools that year
  replies:
  - piece: Three wanted to quit. I asked why, and two stayed
    note: Hard, a choice and a change, all in one small line.
  - piece: Our only ball was lost. I borrowed one, and we played
    note: It is small, and it has all three parts.
  - piece: A famous author came to our school, and I was there
    note: What was hard, and what did you choose?
  - piece: My school was the best of forty schools that year
    note: The school was the best. What did you do?
  reference_answer: Size is not one of the three checks.
  difficulty: 3
- key: story-worth-telling-transfer-1
  concept: story-worth-telling
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You want to write a blog post about your app. Which topic has all three parts of a story worth telling?
  options:
  - text: Saving took a minute. I now save only what changed, and it takes a second.
    correct: true
  - text: My app has five screens, a dark mode, a search box and a brand new logo.
    note: A list of features. Nothing was hard, and nothing changed.
  - text: My app was slow at first. Then a new phone came out, and it was fast.
    note: Something changed, but not because of a choice of yours.
  - text: My app was praised by a singer whom millions of people know and love.
    note: It sounds big. What was hard, and what did you do?
  reference_answer: Something was hard, you chose a way out, and something changed.
  difficulty: 3
---

## Empty the bag first {#experience-inventory}
<!-- locator: Idea 1 -->
<!-- concept: experience-inventory -->
<!-- level: beginner -->

Lena has an interview on Friday, and says: "Nothing interesting has ever happened to me."

Then Lena takes a sheet of paper and writes down three places. Under each one goes a moment:

- **Lab class:** my partner left halfway. I asked for a smaller task. We finished.
- **Cafe job:** orders got mixed up. I put names on the cups. No more mix-ups.
- **Chess club:** nobody came on Fridays. I moved the evening. Twelve people came.

An **inventory of experiences** is a list of real moments, one line each, written down before you judge any of them.

It is like emptying your bag before you say that you have no pen.

<!-- level: intermediate -->

Go place by place: classes, work, clubs and teams, home, things you made alone. For each moment, note three short answers:

1. What was **hard**?
2. What did I **choose**?
3. What **changed**?

This is not a CV. A CV says where you were: "Cafe, 2025 to 2026". The inventory says what happened there.

Do not judge yet. A dull line may be your best story.

Where the bag stops: finding a pen is not writing a letter. The line still has to be told well.

**Now on paper**, for your eyes only. Write two moments for each of three places. Leave a gap where you have no answer yet.

<!-- level: advanced -->

Why places, and not "my best stories"? Because "When did I show leadership?" asks you to search and to judge at the same time. A place only asks you to remember. That is our reasoning, not a finding that we can cite.

Other things can wake up a memory too: your calendar, old messages, photos, or the history of a code project. Look for the weeks in which something went wrong.

Keep the list and add one line a week. Small moments fade fast, and with them the details that make a story easy to believe.

You decide what goes in. Illness, family trouble or money can stay private.


## Hard, a choice, a change {#story-worth-telling}
<!-- locator: Idea 2 -->
<!-- concept: story-worth-telling -->
<!-- level: beginner -->

Two more lines from Lena's list:

- "We won the chess cup. I was ill that day."
- "A new player wanted to quit. I asked why, and found an easier partner. The player stayed."

The first sounds bigger. But what did Lena do? Nothing: Lena was at home.

The second is small, and has all three parts. The player wanted to quit, which was **hard**. Lena made a **choice**. And something **changed**.

A story is **worth telling** when it has these three: something was hard, you made a choice, and something changed.

It is like picking a photo to print. You do not take the most famous place, but the picture in which something happens.

<!-- level: intermediate -->

Check in this order, and stop at the first "no":

1. **Was something hard?** "I opened the shop, as always" has no problem.
2. **Did I choose?** "The teacher gave us more time" was the teacher's choice. Ask: could *I* have done something else?
3. **Did something change?** "I moved the router, and it is still slow" has no change yet.

Size is not on the list. A small moment with a choice beats a big one without.

A failure can pass too, if something changed since then.

Where the photo stops: a photo stays as it is. If a line fails, first ask whether you forgot something. Did *you* ask the teacher for more time? Then there was a choice.

<!-- level: advanced -->

Why these three? They are the parts of STAR that say most about you. Something hard gives you a task. A choice shows in your actions. A change is your result. A line with all three already holds a whole story.

Two more checks help when several lines pass. This is our own advice:

- **Is it recent?** You remember more, so you can answer when they ask for more.
- **May you tell it?** Leave out secrets of a company, and things that somebody told you in private.

What if something changed by luck? "I moved the evening, and then a film about chess came out." Say both. The choice was still yours.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Interview tips](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/interview-tips), UK National Careers Service (Open Government Licence 3.0): prepare examples from your past, and why your education and interests count too.
- [The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method), from the same service: examples can come from work, home or volunteering.
