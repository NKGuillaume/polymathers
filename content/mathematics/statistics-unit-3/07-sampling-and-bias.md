---
slug: sampling-and-bias
title: Sampling and bias
objectives:
- Name who never got the chance to be in a sample
- Say which way that pushes the result
- Tell bad luck from a bad choice of people
concepts:
- sampling-bias
exercises:
- key: who-answers
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Follow both groups. Who ends up in the survey?
  - Happy answers, divided by all answers. Not by all users.
  - 'Smaller case: 10 happy, all answer. 10 unhappy, none answers. 10 of 10 answers are happy: 100%, and the truth
    is 50%.'
  parts:
  - kind: number
    ask: How many happy answers come in?
    right: 60
    reply: 60% of 100 is 60.
    slips:
    - t: 100
      note: Not all of them answer.
  - kind: number
    ask: How many unhappy answers?
    right: 20
    reply: 20% of 100 is 20.
    slips:
    - t: 100
      note: Not all of them answer.
  - kind: number
    ask: What share of the answers is happy, in %?
    right: 75
    reply: 60 of 80 is 75%.
    slips:
    - t: 50
      note: That’s the truth. The survey only sees those who answer.
  prompt: 100 users like Sprout, 100 don’t. Of the happy ones, 60% answer your survey. Of the others, 20%.
  reference_answer: '60 of 80 answers are happy: 75%. In truth it’s 100 of 200, 50%.'
  difficulty: 2
- key: who-answers-2
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Follow both groups. Who ends up in the survey?
  - Happy answers, divided by all answers. Not by all users.
  - 'Smaller case: 10 happy, all answer. 10 unhappy, none answers. 10 of 10 answers are happy: 100%, and the truth
    is 50%.'
  parts:
  - kind: number
    ask: How many happy answers come in?
    right: 60
    reply: 30% of 200 is 60.
    slips:
    - t: 200
      note: Not all of them answer.
  - kind: number
    ask: How many unhappy answers?
    right: 15
    reply: 5% of 300 is 15.
    slips:
    - t: 300
      note: Not all of them answer.
  - kind: number
    ask: What share of the answers is happy, in %?
    right: 80
    reply: 60 of 75 is 80%.
    slips:
    - t: 40
      note: That’s the truth. The survey only sees those who answer.
  prompt: A school has 200 happy pupils and 300 unhappy ones. Of the happy ones, 30% answer your survey. Of the
    others, 5%.
  reference_answer: '60 of 75 answers are happy: 80%. In truth it’s 200 of 500, 40%.'
  difficulty: 2
  case_of: who-answers
- key: who-answers-3
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Follow both groups. Who ends up in the survey?
  - Happy answers, divided by all answers. Not by all users.
  - 'Smaller case: 10 happy, all answer. 10 unhappy, none answers. 10 of 10 answers are happy: 100%, and the truth
    is 50%.'
  parts:
  - kind: number
    ask: How many happy answers come in?
    right: 8
    reply: 10% of 80 is 8.
    slips:
    - t: 80
      note: Not all of them answer.
  - kind: number
    ask: How many unhappy answers?
    right: 12
    reply: 60% of 20 is 12.
    slips:
    - t: 20
      note: Not all of them answer.
  - kind: number
    ask: What share of the answers is happy, in %?
    right: 40
    reply: 8 of 20 is 40%.
    slips:
    - t: 80
      note: That’s the truth. The survey only sees those who answer.
  prompt: 80 guests liked the food, 20 didn’t. Of the happy ones, 10% answer your survey. Of the others, 60%.
  reference_answer: '8 of 20 answers are happy: 40%. In truth it’s 80 of 100, 80%.'
  difficulty: 2
  case_of: who-answers
- key: who-is-not-here
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  code:
  - “Is the app easy to use?”
  - shown to people after 30 days
  - 5,000 answers
  - 'margin: 1.4 points'
  solved:
  - How did somebody get into this sample?
  - Think of the ones who couldn’t get in. Would they have changed the result?
  - 'Smaller case: asking in a gym how often people do sports. People who never do aren’t there, so the answer comes
    out too high.'
  parts:
  - kind: line
    ask: Tap the line that decides who could get into this number.
    right: 2
    miss: Which line says when they were asked?
    reply: After 30 days, who is still there?
    isLog: true
  - kind: choice
    ask: Who never got the chance?
    right:
    - Those who gave up early
    wrong:
    - t: People who have no phone at all
      note: They aren’t users. The claim is about users.
    - t: People who use it every day
      note: They’re the ones who were asked.
    reply: Whoever found it hard left before day 30.
  - kind: choice
    ask: Which way does that push the result?
    right:
    - Too rosy
    wrong:
    - t: Too gloomy
      note: The ones with trouble are missing.
    - t: Not at all, 5,000 is plenty
      note: A small margin around the wrong group.
    reply: Those with trouble are gone.
  prompt: “92% of our users find the app easy to use.”
  reference_answer: Whoever gave up in the first month never saw the question. So 92% is too rosy, however many
    answered.
  difficulty: 3
- key: who-is-not-here-2
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  code:
  - “How far did you walk today?”
  - asked on a hiking trail
  - 800 people, every tenth one
  - on a dry day in May
  solved:
  - How did somebody get into this sample?
  - Think of the ones who couldn’t get in. Would they have changed the result?
  - 'Smaller case: asking in a gym how often people do sports. People who never do aren’t there, so the answer comes
    out too high.'
  parts:
  - kind: line
    ask: Tap the line that decides who could get into this number.
    right: 2
    miss: Which line says where they were asked?
    reply: Who walks along a hiking trail?
    isLog: true
  - kind: choice
    ask: Who never got the chance?
    right:
    - Those who hardly walk
    wrong:
    - t: Those who walk a lot
      note: They’re on the trail.
    - t: Nine of ten hikers
      note: Every tenth is a fair pick, but only among hikers.
    reply: They’re at home.
  - kind: choice
    ask: Which way does that push the result?
    right:
    - Too high
    wrong:
    - t: Too low
      note: The ones who walk little are missing.
    - t: It makes no difference
      note: Hikers walk more than others.
    reply: Everybody on a trail is walking.
  prompt: “People here walk 9 km a day on average.”
  reference_answer: On a hiking trail you only meet hikers. Picking every tenth doesn’t repair that.
  difficulty: 3
  case_of: who-is-not-here
- key: who-is-not-here-3
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  code:
  - we looked at every lamp
  - that still burns today
  - and was made before 2000
  - 1,200 lamps in 50 houses
  solved:
  - How did somebody get into this sample?
  - Think of the ones who couldn’t get in. Would they have changed the result?
  - 'Smaller case: asking in a gym how often people do sports. People who never do aren’t there, so the answer comes
    out too high.'
  parts:
  - kind: line
    ask: Tap the line that decides who could get into this number.
    right: 2
    miss: Which line says which lamps you got to see?
    reply: And the ones that broke?
    isLog: true
  - kind: choice
    ask: Who never got the chance?
    right:
    - Lamps that broke long ago
    wrong:
    - t: New lamps from this year
      note: The claim is about old ones.
    - t: Lamps in the houses next door
      note: Perhaps, but they wouldn’t be so different.
    reply: You only see the survivors.
  - kind: choice
    ask: Which way does that push the result?
    right:
    - Too long
    wrong:
    - t: Too short
      note: The short-lived ones are missing.
    - t: Not at all, it’s every lamp
      note: Every lamp that survived.
    reply: The short lives aren’t counted.
  prompt: “Our old lamps last 30 years on average.”
  reference_answer: Broken lamps aren’t there to be counted. Looking at survivors makes everything old look well
    built.
  difficulty: 3
  case_of: who-is-not-here
- key: did-everybody-have-a-chance
  concept: sampling-bias
  kind: check
  dimension: application
  format: sort
  groups:
    Everybody had a chance:
    - 500 drawn from the list of all users
    - Every 50th sign-up, all year
    Some never had a chance:
    - A pop-up after a finished task
    - Letters to support
  replies:
  - piece: A pop-up after a finished task
    note: Whoever got stuck never sees it.
  - piece: Letters to support
    note: Only people with trouble and time write.
  prompt: You want to know about everybody. Who could get into the sample?
  reference_answer: Random from the full list gives everybody a chance. Whoever comes by, writes in or is still
    there picks themselves.
  difficulty: 2
- key: did-everybody-have-a-chance-2
  concept: sampling-bias
  kind: check
  dimension: application
  format: sort
  groups:
    Everybody had a chance:
    - Names drawn from the class list
    - A lottery among all members
    Some never had a chance:
    - Whoever raises a hand
    - The first ten at the door
  replies:
  - piece: The first ten at the door
    note: Early birds differ from people who come late.
  - piece: Whoever raises a hand
    note: Shy ones don’t.
  prompt: You want to know about everybody. Who could get into the sample?
  reference_answer: Random from the full list gives everybody a chance. Whoever comes by, writes in or is still
    there picks themselves.
  difficulty: 2
  case_of: did-everybody-have-a-chance
- key: did-everybody-have-a-chance-3
  concept: sampling-bias
  kind: check
  dimension: application
  format: sort
  groups:
    Everybody had a chance:
    - Random phone numbers, called all week
    - Every 20th house in the town
    Some never had a chance:
    - Calls at noon on workdays
    - An online vote
  replies:
  - piece: Calls at noon on workdays
    note: You reach the people who are at home then.
  - piece: An online vote
    note: Whoever cares most votes, perhaps twice.
  prompt: You want to know about everybody. Who could get into the sample?
  reference_answer: Random from the full list gives everybody a chance. Whoever comes by, writes in or is still
    there picks themselves.
  difficulty: 2
  case_of: did-everybody-have-a-chance
- key: more-or-other
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Is the trouble luck, or who could answer?
  - More people repair luck. Only another way of choosing repairs the rest.
  - 'Smaller case: 10 swimmers say that they like water. So do 10,000 swimmers. Ask people on the street.'
  parts:
  - kind: choice
    ask: What helps?
    right:
    - Ask some who didn’t buy
    wrong:
    - t: Ask 2,000 buyers instead of 200
      note: 2,000 people who already said yes with their wallet.
    - t: Ask the same 200 once more
      note: They’ll say the same.
    reply: They’re the ones you want to win.
  - kind: number
    ask: 1,000 people saw the offer, 200 bought. How many didn’t?
    right: 800
    reply: 1,000 − 200 = 800, and nobody asked them.
    slips:
    - t: 1000
      note: 200 of them bought.
  - kind: choice
    ask: And what would ten times as many of the same people give you?
    right:
    - The same mistake, looking surer
    wrong:
    - t: The truth, if it’s large enough
      note: Buyers stay buyers.
    - t: Nothing at all, not even about buyers
      note: About buyers you learn more. Not about the others.
    reply: A smaller margin, around the wrong group.
  prompt: 200 people who bought the paid version were asked whether it’s worth the money. 90% say yes. You want
    to know why others don’t buy.
  reference_answer: Buyers can’t tell you why others didn’t buy. Ask some of the 800.
  difficulty: 3
- key: more-or-other-2
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Is the trouble luck, or who could answer?
  - More people repair luck. Only another way of choosing repairs the rest.
  - 'Smaller case: 10 swimmers say that they like water. So do 10,000 swimmers. Ask people on the street.'
  parts:
  - kind: choice
    ask: What helps?
    right:
    - Ask people in the street on a Thursday
    wrong:
    - t: Ask guests on ten Saturdays in a row
      note: Saturday guests can come on Saturdays.
    - t: Ask each guest twice
      note: The same people, the same answer.
    reply: You need those who stand before a closed door.
  - kind: number
    ask: 300 guests answered. 97% is how many?
    right: 291
    reply: 97% of 300 is 291. People who stood before a closed door aren’t among them.
    slips:
    - t: 97
      note: That’s the percentage. Take it of 300.
  - kind: choice
    ask: And what would ten times as many of the same people give you?
    right:
    - The same mistake, looking surer
    wrong:
    - t: The truth, if it’s large enough
      note: All of them found the door open.
    - t: Nothing, the bakery should give up
      note: One bad survey is no reason for that.
    reply: A smaller margin, around the wrong group.
  prompt: A bakery is open from Saturday to Wednesday. It asks its guests whether the opening hours are good. 97%
    say yes.
  reference_answer: Whoever found the door closed wasn’t asked. Go where they are.
  difficulty: 3
  case_of: more-or-other
- key: more-or-other-3
  concept: sampling-bias
  kind: check
  dimension: application
  format: steps
  solved:
  - Is the trouble luck, or who could answer?
  - More people repair luck. Only another way of choosing repairs the rest.
  - 'Smaller case: 10 swimmers say that they like water. So do 10,000 swimmers. Ask people on the street.'
  parts:
  - kind: choice
    ask: What helps?
    right:
    - Ask at school, on paper
    wrong:
    - t: Send the question a second time
      note: It reaches the same pupils.
    - t: Ask for longer answers
      note: Still only from those who are online.
    reply: Paper reaches everybody.
  - kind: number
    ask: The class has 32 pupils. How many didn’t answer?
    right: 4
    reply: 32 − 28 = 4. Guess whose internet doesn’t work.
    slips:
    - t: 28
      note: Those did.
    - t: 0
      note: 28 of 32 answered.
  - kind: choice
    ask: And what would ten times as many of the same people give you?
    right:
    - The same mistake, looking surer
    wrong:
    - t: The truth, if it’s large enough
      note: Nobody without internet can answer online.
    - t: Nothing, because pupils lie
      note: They told the truth. You didn’t hear from all.
    reply: More yeses, and still none from the pupils who count.
  prompt: 'A teacher asks the class online: “Does your internet at home work?” 28 of 28 answers say yes.'
  reference_answer: The four who can’t get online can’t say so online.
  difficulty: 3
  case_of: more-or-other
- key: bias-recall-1
  concept: sampling-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: They {{picked themselves}}. Who never {{visits}} the site couldn’t vote, and a {{larger}} number doesn’t
    repair that.
  decoys:
  - were drawn
  - leaves
  - smaller
  prompt: “A million people voted on our site, so that’s what the country thinks.” Finish your answer.
  reference_answer: People who pick themselves differ from the rest, and their number doesn’t change that.
  difficulty: 1
- key: bias-recall-2
  concept: sampling-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 100
  tolerance: 0
  unit: '%'
  prompt: 50 happy guests all leave a review, and 50 unhappy ones leave none. What share of the reviews is happy,
    in %?
  reference_answer: Only happy ones wrote. In truth it’s 50%.
  difficulty: 1
- key: bias-apply-1
  concept: sampling-bias
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 35
  tolerance: 0
  unit: '%'
  prompt: 100 people finished the course, 300 dropped out. 80% of those who finished are happy, and 20% of those
    who dropped out. What’s the share of happy people among all 400, in %?
  reference_answer: 80 + 60 = 140 of 400.
  difficulty: 2
- key: bias-apply-2
  concept: sampling-bias
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: Of 90 happy users, 10 answer. Of 30 unhappy users, 10 answer. What share of the answers is happy, in %?
  reference_answer: 10 of 20. In truth it’s 90 of 120, 75%.
  difficulty: 2
- key: bias-distinguish-1
  concept: sampling-bias
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Yes, it was luck:
    - Only 20 random people were asked
    No, it was who could answer:
    - Only people still using the app
    - Only people with a phone at home
  replies:
  - piece: Only people still using the app
    note: More of them are still not the ones who left.
  prompt: Your survey came out wrong. Would more answers of the same kind have helped?
  reference_answer: More answers repair bad luck. They don’t repair who could answer.
  difficulty: 3
- key: bias-transfer-1
  concept: sampling-bias
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Around the engine
    correct: true
  - text: On the wings, where the holes are
    note: Those planes came home with holes in their wings.
  - text: Evenly all over
    note: The missing planes tell you more than that.
  prompt: In a war, planes come back with holes in the wings, and hardly any in the engine. Where does the next
    armor go?
  reference_answer: Planes hit in the engine didn’t come back, so nobody saw their holes.
  difficulty: 3
- key: bias-connect-1
  concept: sampling-bias
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - users = [[1,1],[1,1],[0,0],[0,0]]
  - pool = [u for u in users if u[1]]
  - happy = sum(u[0] for u in pool)
  - print(happy / len(pool))
  wrong: 1
  fix: pool = users
  decoys:
  - pool = [u for u in users if u[0]]
  - pool = users[:2]
  replies:
  - piece: pool = [u for u in users if u[0]]
    note: That keeps only the happy ones.
  prompt: Each user is [is_happy, did_answer]. The code should print the true share of happy users, 0.5, not the
    one among answers. Fix the wrong line.
  reference_answer: Count everybody, whether they answered or not.
  difficulty: 3
---

## Nine of ten are happy {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: sampling-bias -->
<!-- short -->

Your friend beams: everybody loves Sprout!

<!-- figure: 1 -->

### Whom the survey can’t see
<!-- figure: 2 -->

### What would help?
<!-- figure: 3 -->

<!-- task: who-answers -->

<!-- task: who-is-not-here -->

## Luck, or the wrong people? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: sampling-bias -->
<!-- short -->

<!-- task: did-everybody-have-a-chance -->

<!-- task: more-or-other -->

### Tell a friend
Before you read a percentage, ask: who **never got the chance** to be in this sample? Then ask which way they would have pushed it.

Next puzzle: “95% love our new sign-up.” It’s true, and it’s worthless. Five lines tell you why.

## Who couldn’t answer {#full-1}
<!-- locator: Full text -->

A random sample from the full list gives everybody a chance. Then only luck stands between you and the truth, and luck shrinks with more people.

Most samples aren’t like that. A pop-up after the last step reaches only people who got that far. Letters come from people with trouble. A survey after a year reaches only those who stayed. If the missing people would have answered differently, the sample is **biased**.

So ask two questions. Who never got the chance? And which way does that push the result? If unhappy people leave, a survey among those who stayed is too rosy.

A larger sample of the same kind doesn’t help. The margin shrinks around the wrong number.

## Where it stops working {#full-2}
<!-- locator: Full text -->

Missing people only do harm if they **differ** in what you ask about. People without a phone probably have the same blood groups as everybody else.

Even a perfect random list has gaps if many don’t answer. So look at how many of those you asked replied. And nobody can prove that nobody is missing. You can only look for the likeliest gaps, and check them.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Data, sampling, and variation](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling) in Introductory Statistics 2e by OpenStax, a free textbook.
