---
slug: feedback-and-change
title: Feedback and change
objectives:
- Tell what somebody criticized, what you asked, and what you changed
- Tell how you went on after a plan had changed
concepts:
- using-feedback
- adapting-to-change
exercises:
- key: using-feedback-recall-1
  concept: using-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Your code is hard to read." Which steps follow after you have heard it out?'
  typed: true
  text: You {{ask}} a question, {{try}} one change, and {{show}} it again.
  decoys:
  - defend
  - hide
  accept:
  - - Ask
    - Pose
    - pose
  - - Make
    - Test
    - Try
    - make
    - test
  - - Present
    - Show
    - present
  reference_answer: Arlo asked for one place, changed three names, and went back to Olga.
  difficulty: 1
- key: using-feedback-recall-2
  concept: using-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You think that a piece of feedback is wrong. What may you do?
  typed: true
  text: You may {{check}} it, for example with a second {{reader}}.
  decoys:
  - laugh about
  - language
  accept:
  - - Check
    - Examine
    - Test
    - Verify
    - examine
    - test
    - verify
  - - Opinion
    - Pair of eyes
    - Person
    - Reader
    - opinion
    - pair of eyes
    - person
  reference_answer: A mirror is always right, but feedback is not.
  difficulty: 1
- key: using-feedback-apply-1
  concept: using-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A colleague says: "Your emails confuse me." What do you say first?'
  options:
  - text: '"Thank you for telling me. Which one was it, and at what point?"'
    correct: true
  - text: '"That is strange, since nobody else has ever said that to me."'
    note: This defends you. You do not learn what was confusing.
  - text: '"All right, then I will write only very short emails from now on."'
    note: You change something before you know what was wrong.
  - text: '"I am sorry. I know, writing was never one of my strong points."'
    note: This is about you. Which email was it?
  reference_answer: One question about one place. Only then can you change the right thing.
  difficulty: 2
- key: adapting-to-change-recall-1
  concept: adapting-to-change
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A plan has changed. Which two things do you look at before you make a new one?
  typed: true
  text: You look at what has {{changed}}, and at what still {{counts}}.
  decoys:
  - rained
  - shines
  accept:
  - - Become different
    - Changed
    - become different
  - - Can be used
    - Counts
    - Fits
    - Holds
    - Is good
    - Is useful
    - Is valid
    - Works
    - can be used
    - fits
    - holds
    - is good
    - is useful
    - is valid
    - works
  reference_answer: Arlo's numbers and texts were still good. Only the drawings had to be new.
  difficulty: 1
- key: adapting-to-change-recall-2
  concept: adapting-to-change
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Your new plan is ready. Who has to hear about it?
  typed: true
  text: Those who {{count on}} the {{old}} plan.
  decoys:
  - laugh at
  - secret
  accept:
  - - Count on
    - Depend on
    - Expect
    - Know
    - Rely on
    - Wait for
    - Work with
    - depend on
    - expect
    - know
    - rely on
    - wait for
    - work with
  - - First
    - Former
    - Old
    - Original
    - Previous
    - first
    - former
    - original
    - previous
  reference_answer: 'Arlo told the group: ten hours in all, and we finish on Friday.'
  difficulty: 1
- key: adapting-to-change-apply-1
  concept: adapting-to-change
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The shop where you work gets a new till on Monday. You know the old one very well. What fits this lesson?
  options:
  - text: Try one sale on it before the shop opens, and note what is new.
    correct: true
  - text: Tell each customer how much faster the old till used to be.
    note: It has changed, and this brings nothing from now on.
  - text: Go on using the old till for as long as nobody says anything.
    note: Then you do not adapt at all.
  - text: Tell the manager that you are flexible, so it is no problem.
    note: This is a claim. What will you do on Monday?
  reference_answer: A small try shows what still counts, and what you have to learn.
  difficulty: 2
- key: adapting-to-change-connect-1
  concept: adapting-to-change
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Your poster was called "too full". Then the day of the event changed. Which answer uses the feedback,
    and also adapts to the change?
  options:
  - text: '"I cut half of the text. For the new day, I kept all but one line."'
    correct: true
  - text: '"I cut half of the text. When the day changed too, I had had enough."'
    note: You used the feedback. But then you did not adapt.
  - text: '"A poster has to be full. For the new day, I kept all but one line."'
    note: You adapted to the new day. But you defended the poster.
  - text: '"I am open to feedback and flexible. Neither was ever a problem."'
    note: These are two claims. What did you do?
  reference_answer: One change after the feedback, and for the new day you kept what still counted.
  difficulty: 3
- key: using-feedback-do-1
  concept: using-feedback
  kind: check
  dimension: application
  format: order
  prompt: 'Tell a story about feedback in the order of this lesson: hear, ask, try, show again.'
  items:
  - 'Pavel told me: "I got nothing out of your talk."'
  - I wrote that down, and did not argue.
  - I asked at which point Pavel had got lost.
  - It was the third slide, so I made two out of it.
  - I gave the talk again, and Pavel could follow it.
  reference_answer: The change fits the place that Pavel named.
  difficulty: 2
- key: using-feedback-do-2
  concept: using-feedback
  kind: check
  dimension: application
  format: sort
  prompt: Somebody criticizes your text. Does the reply defend it, or does it use the feedback?
  groups:
    Defends:
    - '"You read it much too quickly"'
    - '"There was no time to do it better"'
    Uses:
    - '"Which sentence did you read twice?"'
    - '"I changed the title. Is it clearer now?"'
  replies:
  - piece: '"You read it much too quickly"'
    note: This says that the reader is wrong. You learn nothing about your text.
  - piece: '"There was no time to do it better"'
    note: That may be true. But you still do not know what was unclear.
  - piece: '"Which sentence did you read twice?"'
    note: Now you will hear about one place that you can change.
  - piece: '"I changed the title. Is it clearer now?"'
    note: You tried one change, and you show it again.
  reference_answer: 'Ask: will I know more after this reply?'
  difficulty: 2
- key: using-feedback-solve-3
  concept: using-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this story defends, and does not use the feedback. Find it and fix it.
  lines:
  - 'My teacher wrote: "This report has no clear point."'
  - I asked where the point should have been.
  - I explained why the report was fine as it was.
  - A week later, I showed the teacher the new page one.
  - 'This time, the note said: "Clear from the start."'
  wrong: 2
  fix: I put the point in one line, right at the top.
  decoys:
  - I thought that the teacher had had a bad day.
  - I always take every kind of feedback seriously.
  replies:
  - piece: I thought that the teacher had had a bad day.
    note: This explains the feedback away. What did you change?
  - piece: I always take every kind of feedback seriously.
    note: This is a claim. What did you change?
  reference_answer: Now something is different on page one, so the new note makes sense.
  difficulty: 2
- key: adapting-to-change-do-1
  concept: adapting-to-change
  kind: check
  dimension: application
  format: sort
  prompt: Your fair moves from a hall to a park. What still counts, and what has to be new?
  groups:
    Still counts:
    - The list of 60 guests
    - The songs that the band has learned
    Has to be new:
    - The map that shows the way
    - The plan for the tables in the hall
  replies:
  - piece: The list of 60 guests
    note: The guests are the same, wherever the fair is.
  - piece: The songs that the band has learned
    note: The band can play them in a park as well.
  - piece: The map that shows the way
    note: It leads to the hall, and nobody will be there.
  - piece: The plan for the tables in the hall
    note: The park has other space, so the plan does not fit any more.
  reference_answer: 'Look at the guests and the songs first: nobody has to make them again.'
  difficulty: 2
- key: adapting-to-change-do-2
  concept: adapting-to-change
  kind: check
  dimension: application
  format: order
  prompt: 'Use this order: what changed, what you kept, the plan for the rest, whom you told, the end.'
  items:
  - Our report was due two weeks earlier than planned.
  - 'I looked at what we had: three of five parts.'
  - For the other two, I planned one evening each.
  - I sent the group the new plan the same day.
  - On the new date, all five parts were ready.
  reference_answer: Changed, kept, planned, told. Then the end.
  difficulty: 2
- key: adapting-to-change-solve-3
  concept: adapting-to-change
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Your club changes to another program for its newsletter. Complete the answer.
  text: I kept {{all the texts}}, since they were still good. I {{tried one page in the new program}}, to see how
    long it takes. Then I {{told the club the new date}}.
  decoys:
  - was very annoyed
  - the old program
  reference_answer: Keep, a small try, and a word to those who count on the plan.
  difficulty: 2
- key: using-feedback-distinguish-1
  concept: using-feedback
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the feedback about your work, or about you as a person?
  groups:
    About the work:
    - The second page has no headings
    - I looked for the price and did not find it
    About you as a person:
    - You are chaotic
    - You are just not a writer
  replies:
  - piece: The second page has no headings
    note: You can add some.
  - piece: I looked for the price and did not find it
    note: You can move the price.
  - piece: You are chaotic
    note: 'You cannot repair this. Ask: "What did you see?"'
  - piece: You are just not a writer
    note: 'You cannot repair this. Ask: "Which part did not work for you?"'
  reference_answer: If it is about you, ask for one thing that the other person saw.
  difficulty: 3
- key: using-feedback-transfer-1
  concept: using-feedback
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A guest says that your soup is too salty. You ask how much too salty, and you cook it with half of the
    salt. Which step is still missing?
  options:
  - text: Let the same guest taste the new soup.
    correct: true
  - text: Tell the guest why the first soup was so salty.
    note: This defends the first soup, and helps nobody now.
  - text: Let somebody taste it who did not know the first one.
    note: That person cannot say whether it is better than before.
  - text: Take out a bit more of the salt, just to be sure.
    note: You do not know yet whether half was right. Ask first.
  reference_answer: Hear, ask, try, and then show it again.
  difficulty: 3
- key: adapting-to-change-distinguish-1
  concept: adapting-to-change
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Did only the way change, or did the goal change too?
  groups:
    Only the way:
    - We go to the same lake, but by train and not by bus
    - We make the same ten pictures in another program
    The goal too:
    - The club wants a film now, and no poster any more
    - The money is no longer for a trip, but for a new roof
  replies:
  - piece: We go to the same lake, but by train and not by bus
    note: You still want to get to the lake.
  - piece: We make the same ten pictures in another program
    note: There are still ten pictures at the end.
  - piece: The club wants a film now, and no poster any more
    note: Something else is needed. Ask what counts now.
  - piece: The money is no longer for a trip, but for a new roof
    note: Something else is needed. Ask what counts now.
  reference_answer: If only the way has changed, look for another way. If the goal is new, ask first.
  difficulty: 3
- key: adapting-to-change-transfer-1
  concept: adapting-to-change
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You cook curry for six. Rice and sauce are ready, and the meat is not yet in. Then you hear that two guests
    eat no meat. What fits this lesson?
  options:
  - text: Keep the rice and the sauce, and cook the meat in a pan of its own.
    correct: true
  - text: Throw it all away, and quickly order something else for all six guests.
    note: The rice and the sauce still count. Look at what you can keep.
  - text: Put the meat into the sauce as planned, since that was the plan for today.
    note: The guests have changed the plan. The old one does not fit two of them.
  - text: Say that you can cook anything, so that nobody has to worry about dinner.
    note: This is a claim. What will the two guests eat?
  reference_answer: You see what has changed, and you keep all that still counts.
  difficulty: 3
---

## Ask, change, show it again {#using-feedback}
<!-- locator: Idea 1 -->
<!-- concept: using-feedback -->
<!-- level: beginner -->

"Your code is hard to read," says Olga. Arlo's first thought: "Then you have not understood it."

But Arlo does not say that. Arlo asks: "Which line did you have to read twice?" Olga points to three names: a, b and c. Arlo changes them to price, tax and total.

The next day, Arlo shows Olga the code again. This time, Olga understands it at once.

**Using feedback** means: hear it out, ask one question, try one change, and show it again.

It is like looking into a mirror. You may not like what you see, but now you know that there is something on your chin.

<!-- level: intermediate -->

Four steps:

1. **Hear** it out. Do not explain yet why you did it that way.
2. **Ask** for one place: "Where exactly did you get lost?"
3. **Try** one change.
4. **Show it again**, to the same person if you can. Only they know both versions.

Defending sounds like this: "There was no time." "You read it too fast." It may even be true. But then you learn nothing.

Where the mirror stops: a mirror is always right. Feedback can be wrong, so you may check it. Ask a second reader, or test it. Then say what you keep, and why.

In the interview, use the real words: "Olga said that my code was hard to read."

<!-- level: advanced -->

Does feedback help? A review from 2020 put together 435 studies on learning. On average it helped, but the results varied a lot, and about one effect in six was negative. Feedback with much information helped most. Mere praise or punishment helped much less.

So the question is worth it. "Not good" tells you little. "I got lost on page two" tells you what to do.

Is it about you, and not about your work? "You are chaotic" cannot be repaired. Ask: "What did you see?" Perhaps the answer is: "Your file had no date."

We like to hear what we already believe. So do not only ask friends who like everything that you do.


## Keep what still counts {#adapting-to-change}
<!-- locator: Idea 2 -->
<!-- concept: adapting-to-change -->
<!-- level: beginner -->

Arlo's class makes ten charts for a report. Six are finished. Then the school changes to another drawing program, and the old files do not open there.

First try at the story: "That was so unfair. All my work was for nothing."

Second try: "I looked at what still counted. The numbers and the texts for all six charts were fine. Only the drawings had to be new. I made one small chart first, to learn the program. That took an hour. So I told my group: ten hours in all, and we finish on Friday."

**Adapting when plans change** means: see what has changed, keep what still counts, and make a new plan for the rest.

<!-- level: intermediate -->

Four steps:

1. **What has changed**, and what has not?
2. **Keep** what still counts.
3. **Plan the rest**, and begin with a small try.
4. **Tell** those who count on the old plan.

It is like a closed road. You still want to get to the same town, so you look for another way. Where that stops: sometimes the town changes too. If the goal itself is new, ask first what counts now.

In the interview, one short sentence about your feelings is fine: "I was annoyed." Then tell the steps. "I am very flexible" is only a claim.

Tell also what you kept. It shows that you looked closely, and did not simply start again.

<!-- level: advanced -->

Adapting does not mean that you nod at everything. If a change does harm, say so once, with a reason and another idea. If it stays, go along with it, or say openly that you cannot.

It is hard to let go of something that took many hours. But the hours are gone either way. Do not ask: "How much have I put into it?" Ask: "What will it bring from now on?"

Employers name this too. A US association lists, among the skills for starting a career, that you get used to new technology quickly.

Did your new plan fail as well? Tell it in one sentence, and then what you did next.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The power of feedback revisited](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.03087/full), Wisniewski and others, 2020 (CC BY): 435 studies of feedback on learning, taken together.
- [Teamwork](https://pressbooks.library.torontomu.ca/cmn279/chapter/11-1-teamwork/), in Communication at Work by Jordan Smith (CC BY 4.0): how to receive criticism without defending yourself.
- [Career readiness competencies](https://www.naceweb.org/career-readiness/competencies/career-readiness-defined/), National Association of Colleges and Employers: where feedback and new tools appear on a list for employers.
- [Mind and Behaviour](/pathways/mind-and-behaviour), lesson 5: why we notice what fits what we already believe.
