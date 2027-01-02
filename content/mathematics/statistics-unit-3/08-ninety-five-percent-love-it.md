---
slug: ninety-five-percent-love-it
title: 95% love the new sign-up
objectives:
- Find out who a survey couldn’t reach
- Work out what the number is worth
- Ask again, and ask everybody
concepts:
- claim-and-evidence
exercises:
- key: ninety-five-percent
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - opened the page    2,000
  - finished           400
  - shown after the last step
  - answers            380
  - “love it”          361
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: a maze asks at the exit whether it was easy. Ten walk in, two come out, and both say yes.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Whoever gave up wasn’t asked
    wrong:
    - t: People lie in surveys
      note: They can be honest and still be the wrong people.
    - t: 380 answers are far too few to say anything
      note: The margin is about 5 points. That’s not the trouble.
    - t: The new sign-up is great
      note: Then why do fewer people finish it?
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line decides who gets to see the question?
    reply: Whoever gave up never saw it.
    isLog: true
  - kind: number
    ask: How many opened the page and never saw the question?
    right: 1600
    reply: 2,000 − 400 = 1,600.
    slips:
    - t: 1620
      note: That’s everybody who didn’t answer. Who never saw it?
    - t: 20
      note: Those saw it and didn’t answer.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - People who gave up love it as well
    wrong:
    - t: More people answer the question next week
      note: More of those who finished. That changes nothing.
    - t: 97% love it next week
      note: Still asked after the last step.
    reply: Then the missing ones wouldn’t matter.
  prompt: “95% love our new sign-up!” But fewer people sign up than before.
  reference_answer: 1,600 of 2,000 never saw the question. 361 happy people are 18% of everybody who tried.
  difficulty: 4
- key: ninety-five-percent-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - started        1,000
  - finished       100
  - stars asked at the end
  - answers        90
  - average        4.9
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: a book club of ten asks at the last meeting whether the book was good. Three came, and all three
    liked it.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Dropouts couldn’t rate it
    wrong:
    - t: 90 answers can’t be enough
      note: They’re enough for the people who finished.
    - t: The stars were bought
      note: Nothing here hints at that.
    - t: The course is excellent
      note: For 100 of 1,000, perhaps.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line says when people could rate it?
    reply: At the end, where only 100 arrived.
    isLog: true
  - kind: number
    ask: How many dropped out before they could rate it?
    right: 900
    reply: 1,000 − 100 = 900.
    slips:
    - t: 910
      note: That counts the 10 who finished and didn’t rate.
    - t: 10
      note: Those finished.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Dropouts give 4.9 stars, too
    wrong:
    - t: The next 100 who finish give 4.8
      note: Again only people who finished.
    - t: The course gets longer
      note: That doesn’t say who rated it.
    reply: Then stopping had nothing to do with quality.
  prompt: “Our course has 4.9 stars!” But nobody tells their friends about it.
  reference_answer: 900 of 1,000 left without a voice. Ask them, or ask everybody halfway through.
  difficulty: 4
  case_of: ninety-five-percent
- key: ninety-five-percent-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - letters        5,000
  - survey only if marked solved
  - marked solved  2,000
  - answers        1,500
  - “it helped”    98%
  solved:
  - How did these people get into the number?
  - Find the line that says who was asked, not the one with the best score.
  - 'Smaller case: a doctor with ten patients heals four and asks only them whether it helped. All four say yes.'
  parts:
  - kind: choice
    ask: 'Your claim: what’s going on?'
    right:
    - Open cases weren’t asked
    wrong:
    - t: Angry posts are always wrong
      note: Some are. But whom did the survey ask?
    - t: 1,500 answers are too few
      note: The margin is below 3 points.
    - t: People have no patience
      note: Nothing here measures that.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line decides who gets the survey?
    reply: No solution, no survey.
    isLog: true
  - kind: number
    ask: How many letters were never marked solved?
    right: 3000
    reply: 5,000 − 2,000 = 3,000.
    slips:
    - t: 3500
      note: That’s everybody who didn’t answer. Who never got the survey?
    - t: 500
      note: Those got it and didn’t answer.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Open cases feel helped, too
    wrong:
    - t: It says 99% next month
      note: Still only solved cases.
    - t: More letters come in
      note: That doesn’t say who was asked.
    reply: Then the open cases wouldn’t matter.
  prompt: “Our support solves 98% of problems.” But people keep writing angry posts.
  reference_answer: 3,000 of 5,000 letters never got a survey. The 98% is about the other 2,000.
  difficulty: 4
  case_of: ninety-five-percent
- key: ask-the-others
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'when:     after the last step'
  - 'what:     “How was the sign-up?”'
  - 'how many: everybody who gets there'
  solved:
  - Everybody who started should be able to answer.
  - Change who gets asked. Wording and number come later.
  - 'Smaller case: ten people enter a maze. Take their address at the entrance, and ask all ten the next day, not
    the two at the exit.'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 1
    miss: Which line shuts people out?
    reply: Only those who finished get there.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: 'when: {{one day later, by email}}'
    tiles:
    - t: before the last step
      note: Most gave up earlier than that.
    - t: after the last step, twice
      note: The same people, asked twice.
    reply: The address is the first thing people type in, so even those who gave up can be asked.
    typed: []
    slips: []
  - kind: order
    ask: Now put your steps in order.
    right:
    - Draw 500 from all who started
    - Send them one short question
    - Count who didn’t reply
    - Compare finished with gave up
    wrong: []
    slips: []
    reply: First whom, then what, then who’s still missing.
  prompt: You want to ask about the sign-up again, so that you can trust the answer.
  reference_answer: Ask everybody who started, whether or not they finished. Then check who didn’t reply.
  difficulty: 4
- key: ask-the-others-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'when:     in the last lesson'
  - 'what:     “How many stars?”'
  - 'how many: whoever is there'
  solved:
  - Everybody who started should be able to answer.
  - Change who gets asked. Wording and number come later.
  - 'Smaller case: a book club of ten. Ask all ten after the first chapter, not the three at the last meeting.'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 1
    miss: Which line shuts people out?
    reply: 900 of 1,000 never reach the last lesson.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: 'when: {{a week after the start}}'
    tiles:
    - t: in the last two lessons
      note: Nearly as few people.
    - t: in the last lesson, with a prize
      note: A prize doesn’t bring dropouts back.
    reply: By then, people have an opinion, and you have their address.
    typed: []
    slips: []
  - kind: order
    ask: Now put your steps in order.
    right:
    - Draw 200 from all who started
    - Ask for stars and how far they got
    - Count who didn’t reply
    - Look at dropouts on their own
    wrong: []
    slips: []
    reply: First whom, then what, then who’s still missing.
  prompt: You want ratings for the course in which dropouts count.
  reference_answer: Ask a week after the start, whether people are still there or not.
  difficulty: 4
  case_of: ask-the-others
- key: ask-the-others-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'when:     when a case is solved'
  - 'what:     “Did it help?”'
  - 'how many: all solved cases'
  solved:
  - Everybody who started should be able to answer.
  - Change who gets asked. Wording and number come later.
  - 'Smaller case: ten patients. Ask all ten after a week, healed or not.'
  parts:
  - kind: line
    ask: Which line has to change?
    right: 1
    miss: Which line shuts people out?
    reply: Open cases never get there.
    isLog: true
  - kind: fix
    ask: Your fix.
    text: 'when: {{3 days after each letter}}'
    tiles:
    - t: when a case is solved twice
      note: Even fewer cases.
    - t: when somebody says thank you
      note: Now you ask only happy people.
    reply: Solved or not, everybody gets the question.
    typed: []
    slips: []
  - kind: order
    ask: Now put your steps in order.
    right:
    - Draw 300 letters of all kinds
    - 'Ask each writer: “Did it help?”'
    - Count who didn’t reply
    - Read the open cases first
    wrong: []
    slips: []
    reply: First whom, then what, then who’s still missing.
  prompt: You want a support survey in which open cases count.
  reference_answer: A fixed time after each letter, solved or not.
  difficulty: 4
  case_of: ask-the-others
- key: rosy-incident-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: You asked at the {{finish line}}. Whoever {{gave up}} wasn’t there. So 99% is too {{rosy}}.
  decoys:
  - start
  - won
  - gloomy
  prompt: “99% of our runners say that the marathon was fine. We asked at the finish line.” Finish your answer.
  reference_answer: Whoever gave up never reached the finish line.
  difficulty: 1
- key: rosy-incident-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: recall
  format: order
  items:
  - Find out who could answer at all
  - Name who is missing
  - Say which way they’d push it
  - Ask the missing people
  prompt: A percentage looks too good. Put your checks in order.
  reference_answer: Who was asked, who is missing, which way, and then ask them.
  difficulty: 2
- key: rosy-incident-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 18
  tolerance: 0
  unit: '%'
  prompt: 500 people start a form, 100 finish it, and 90 of those say that it was easy. What share of all who started
    is that, in %?
  reference_answer: 90 ÷ 500 = 18%.
  difficulty: 2
- key: rosy-incident-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Speaks against it:
    - Asked only after a purchase
    - Half of the users left before
    Doesn’t matter:
    - The question had seven words
    - The country is large
  replies:
  - piece: The country is large
    note: The size of the country hardly changes the margin.
  prompt: “95% are happy.” What speaks against trusting it, and what doesn’t matter?
  reference_answer: It matters who could answer.
  difficulty: 3
- key: rosy-incident-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Founders who took risks and failed
    correct: true
  - text: More founders who were just as successful
    note: They’d say the same.
  - text: Founders from another country
    note: Still only those who made it.
  prompt: “All successful founders I asked told me to take big risks.” What’s missing?
  reference_answer: Those who took big risks and failed weren’t asked.
  difficulty: 3
- key: rosy-incident-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - steps = [1, 3, 1, 2, 3]
  - ask_at = 3
  - seen = [s >= ask_at for s in steps]
  - print(sum(seen))
  wrong: 1
  fix: ask_at = 1
  decoys:
  - ask_at = 2
  - ask_at = 4
  replies:
  - piece: ask_at = 2
    note: Two people stopped at step 1.
  prompt: 'steps holds the last step that each person reached, and 3 is the end. The code should print how many
    get the question if everybody is asked: 5. Fix the wrong line.'
  reference_answer: Ask at step 1, where everybody is.
  difficulty: 3
---

## It’s true, and it’s worthless {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

No new idea here. Your friend has printed a poster: “95% love our new sign-up.” Nobody cheated. And still, fewer people sign up than before.

Say what’s going on, show the line that proves it, and say what would prove you wrong.

<!-- task: ninety-five-percent -->

<!-- task: ask-the-others -->

### Case closed
361 of 380 loved it. 1,600 others never got to see the question. The poster was right about the people who made it to the end.

## What the poster left out {#full-1}
<!-- locator: Full text -->

2,000 people opened the new sign-up, and 400 finished it. Only after the last step did the question appear: “How was it?” 380 answered, and 361 loved it. That’s 95%.

The 1,600 who gave up never saw the question. They’re the ones who could have told you what’s wrong. Of everybody who tried, 361 is 18%.

More answers wouldn’t have helped. They’d come from the same 400. You have to ask people who didn’t finish, for example one day later by email, drawn from everybody who started.

The claim could still be wrong. If people who gave up love it just as much, something else drives them away, such as a slow page. So ask, and look.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Data, sampling, and variation](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling) in Introductory Statistics 2e by OpenStax, a free textbook.
