---
slug: correlation-and-causation
title: Correlation and causation
objectives:
- Find three stories for one link
- Compare like with like
concepts:
- correlation-or-cause
exercises:
- key: three-stories
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: sort
  groups:
    This causes that:
    - Dark is easier on the eyes, so they stay
    It’s the other way around:
    - Whoever stays long looks for dark mode
    Something else causes both:
    - Fans try every setting, and stay long
  replies:
  - piece: Whoever stays long looks for dark mode
    note: First they stay long, then they switch.
  prompt: People with dark mode stay longer. Sort the explanations.
  reference_answer: 'For each link there are three stories: this causes that, that causes this, or something else
    causes both. The link alone fits all three.'
  difficulty: 2
- key: three-stories-2
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: sort
  groups:
    This causes that:
    - Police provoke crime
    It’s the other way around:
    - Where crime is high, more police are hired
    Something else causes both:
    - Large towns have more of everything
  replies:
  - piece: Large towns have more of everything
    note: Size drives both numbers.
  prompt: Towns with more police have more crime. Sort the explanations.
  reference_answer: 'For each link there are three stories: this causes that, that causes this, or something else
    causes both. The link alone fits all three.'
  difficulty: 2
  case_of: three-stories
- key: three-stories-3
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: sort
  groups:
    This causes that:
    - Books within reach get read
    It’s the other way around:
    - Good readers wish for more books
    Something else causes both:
    - Parents who love reading buy books and read aloud
  replies:
  - piece: Good readers wish for more books
    note: First they read well, then the books come.
  prompt: Children with many books at home read better. Sort the explanations.
  reference_answer: 'For each link there are three stories: this causes that, that causes this, or something else
    causes both. The link alone fits all three.'
  difficulty: 2
  case_of: three-stories
- key: like-with-like
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Who’s in which group?
  - First everybody together, weighted. Then only people of the same kind.
  - 'Smaller case: 9 cooks and 1 guest here, 1 cook and 9 guests there. Of course the first group cooks better.'
  parts:
  - kind: number
    ask: Average with “Dark”, everybody together, in minutes?
    right: 50
    reply: (80 × 60 + 20 × 10) ÷ 100 = 50.
    slips:
    - t: 35
      note: There are more fans. Weigh them.
  - kind: number
    ask: How many minutes more is that than “Light” with 20?
    right: 30
    reply: 50 − 20 = 30.
    slips:
    - t: 20
      note: Take the difference.
  - kind: choice
    ask: Now compare like with like. What’s left?
    right:
    - Nothing, they’re equal
    wrong:
    - t: All of it
      note: Fans 60 against 60, others 10 against 10.
    - t: About half of it
      note: Compare fans with fans only.
    reply: All of the lead came from having more fans.
  prompt: 'Who stays how long at Sprout? Dark: 80 fans with 60 minutes a day, 20 others with 10. Light: 20 fans
    with 60 minutes, 80 others with 10.'
  reference_answer: 'In all: 50 against 20. Like with like: 60 against 60, and 10 against 10.'
  difficulty: 3
- key: like-with-like-2
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Who’s in which group?
  - First everybody together, weighted. Then only people of the same kind.
  - 'Smaller case: 9 cooks and 1 guest here, 1 cook and 9 guests there. Of course the first group cooks better.'
  parts:
  - kind: number
    ask: Average with “With music”, everybody together, in minutes?
    right: 35
    reply: (75 × 40 + 25 × 20) ÷ 100 = 35.
    slips:
    - t: 30
      note: There are more adults. Weigh them.
  - kind: number
    ask: How many minutes more is that than “Without” with 21?
    right: 14
    reply: 35 − 21 = 14.
    slips:
    - t: 21
      note: Take the difference.
  - kind: choice
    ask: Now compare like with like. What’s left?
    right:
    - 4 minutes
    wrong:
    - t: Nothing at all
      note: 40 against 36, 20 against 16.
    - t: All of it
      note: Much less than in the total.
    reply: 4 minutes with adults and with children. The rest came from the mix.
  prompt: 'Who stays how long at a game? With music: 75 adults with 40 minutes a day, 25 children with 20. Without:
    25 adults with 36 minutes, 75 children with 16.'
  reference_answer: 'In all: 35 against 21. Like with like: 40 against 36, and 20 against 16.'
  difficulty: 3
  case_of: like-with-like
- key: like-with-like-3
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Who’s in which group?
  - First everybody together, weighted. Then only people of the same kind.
  - 'Smaller case: 9 cooks and 1 guest here, 1 cook and 9 guests there. Of course the first group cooks better.'
  parts:
  - kind: number
    ask: Average with “With tea”, everybody together, in minutes?
    right: 62
    reply: (60 × 90 + 40 × 20) ÷ 100 = 62.
    slips:
    - t: 55
      note: There are more students. Weigh them.
  - kind: number
    ask: How many minutes more is that than “No tea” with 37?
    right: 25
    reply: 62 − 37 = 25.
    slips:
    - t: 37
      note: Take the difference.
  - kind: choice
    ask: Now compare like with like. What’s left?
    right:
    - With tea, they stay less long
    wrong:
    - t: With tea, they stay a good deal longer
      note: Students 90 against 100, visitors 20 against 30.
    - t: Nothing, they’re equal
      note: 10 minutes are missing in both groups.
    reply: 10 minutes less in both groups. The total shows the opposite.
  prompt: 'Who stays how long in a library? With tea: 60 students with 90 minutes a day, 40 visitors with 20. No
    tea: 10 students with 100 minutes, 90 visitors with 30.'
  reference_answer: 'In all: 62 against 37. Like with like: 90 against 100, and 20 against 30.'
  difficulty: 3
  case_of: like-with-like
- key: one-word-too-strong
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  code:
  - 30,000 users, 4 weeks
  - 'dark mode: 24 minutes a day'
  - 'light mode: 20 minutes a day'
  - dark mode makes people stay longer
  solved:
  - Was something changed, or only watched?
  - “Goes together” is allowed. “Makes”, “brings” and “because” need more.
  - 'Smaller case: umbrellas and rain go together. Umbrellas don’t bring rain.'
  parts:
  - kind: line
    ask: Tap the line that says more than was measured.
    right: 4
    miss: Which line claims a cause?
    reply: Nobody switched anything. They only watched.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: People with dark mode {{stay longer}}
    tiles:
    - t: stay longer because of it
      note: “Because” wasn’t tested.
    - t: get hooked by the dark
      note: That’s the same claim, only louder.
    reply: That’s what was seen. Why, nobody knows yet.
    typed: []
    slips: []
  prompt: A report on dark mode.
  reference_answer: People with dark mode stay longer. Why is another question, and only a change can answer it.
  difficulty: 3
- key: one-word-too-strong-2
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  code:
  - 9,000 people asked
  - breakfast eaters weigh less
  - everybody asked only once
  - so breakfast keeps you slim
  solved:
  - Was something changed, or only watched?
  - “Goes together” is allowed. “Makes”, “brings” and “because” need more.
  - 'Smaller case: umbrellas and rain go together. Umbrellas don’t bring rain.'
  parts:
  - kind: line
    ask: Tap the line that says more than was measured.
    right: 4
    miss: Which line claims a cause?
    reply: Perhaps people who live regularly do both.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: People who eat breakfast {{weigh less on average}}
    tiles:
    - t: lose weight by it
      note: Nobody was weighed twice.
    - t: should go on doing so
      note: That’s advice, built on a guess.
    reply: That’s what the survey shows.
    typed: []
    slips: []
  prompt: An AI reads a health study.
  reference_answer: People who eat breakfast weigh less on average. Why is another question, and only a change can
    answer it.
  difficulty: 3
  case_of: one-word-too-strong
- key: one-word-too-strong-3
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  code:
  - all 600 pupils compared
  - 'music pupils: better grades'
  - 'difference: half a grade'
  - learning an instrument helps in math
  solved:
  - Was something changed, or only watched?
  - “Goes together” is allowed. “Makes”, “brings” and “because” need more.
  - 'Smaller case: umbrellas and rain go together. Umbrellas don’t bring rain.'
  parts:
  - kind: line
    ask: Tap the line that says more than was measured.
    right: 4
    miss: Which line claims a cause?
    reply: Perhaps families who pay for music also pay for tutoring.
    isLog: true
  - kind: fix
    ask: Write it so that it’s true.
    text: Pupils who play music {{have better grades}}
    tiles:
    - t: get better grades from it
      note: Nobody tested that.
    - t: are smarter than others
      note: Grades were measured, and nothing else.
    reply: That’s what was compared.
    typed: []
    slips: []
  prompt: A school newsletter.
  reference_answer: Pupils who play music have better grades. Why is another question, and only a change can answer
    it.
  difficulty: 3
  case_of: one-word-too-strong
- key: what-would-tell
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - What else could make both happen?
  - Look for an observation where the two stories predict different things.
  - 'Smaller case: do shoes make feet grow? Give a child larger shoes, and see.'
  parts:
  - kind: choice
    ask: Which other story fits just as well?
    right:
    - People in trouble do both
    wrong:
    - t: People who cancel have slow phones
      note: That doesn’t explain why they open the help page.
    - t: The help page is written too well
      note: Then fewer would cancel.
    reply: Trouble leads to the help page, and trouble leads to canceling.
  - kind: choice
    ask: What would tell the two stories apart?
    right:
    - Hide the page for a random half
    wrong:
    - t: Count how many open the help page
      note: Both stories predict the same there.
    - t: Ask those who canceled whether they’re annoyed
      note: They’re annoyed in both stories.
    reply: If the page drives them away, fewer cancel without it. If it’s trouble, more do.
  prompt: “People who open the help page cancel more often. So the help page drives them away!”
  reference_answer: Trouble may cause both. Only changing something tells the stories apart.
  difficulty: 3
- key: what-would-tell-2
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - What else could make both happen?
  - Look for an observation where the two stories predict different things.
  - 'Smaller case: do shoes make feet grow? Give a child larger shoes, and see.'
  parts:
  - kind: choice
    ask: Which other story fits just as well?
    right:
    - In summer, they run more ads
    wrong:
    - t: Ice cream buyers don’t like ads
      note: Then sales would fall.
    - t: The ads were too expensive
      note: That changes profit, not how much is sold.
    reply: The sun brings customers and ads.
  - kind: choice
    ask: What would tell the two stories apart?
    right:
    - 'Toss a coin each week: ads or none'
    wrong:
    - t: Run more ads in summer
      note: Then both go up, as before.
    - t: Ask people whether they know the ads
      note: Knowing isn’t buying.
    reply: The sun doesn’t care about the coin.
  prompt: “In weeks with more ads, we sell more ice cream. Ads work!”
  reference_answer: The sun may drive both. A coin cuts the link between sun and ads.
  difficulty: 3
  case_of: what-would-tell
- key: what-would-tell-3
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - What else could make both happen?
  - Look for an observation where the two stories predict different things.
  - 'Smaller case: do shoes make feet grow? Give a child larger shoes, and see.'
  parts:
  - kind: choice
    ask: Which other story fits just as well?
    right:
    - Whoever has been hurt starts to stretch
    wrong:
    - t: Runners who stretch run faster than others
      note: Perhaps. But does that explain the injuries better than an old one?
    - t: Injuries can’t be counted
      note: They were counted.
    reply: The injury may come first, and stretching second.
  - kind: choice
    ask: What would tell the two stories apart?
    right:
    - Draw lots for who stretches
    wrong:
    - t: Ask runners whether they like stretching
      note: That says nothing about injuries.
    - t: Count injuries for another year
      note: The same link again, and both stories still fit.
    reply: Lots don’t ask about old injuries.
  prompt: “Runners who stretch get hurt more often. So stretching is harmful!”
  reference_answer: 'It may be the other way around: hurt first, stretching after.'
  difficulty: 3
  case_of: what-would-tell
- key: cause-recall-1
  concept: correlation-or-cause
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Fans may {{upload}} a photo and {{stay}} longer. A forced photo doesn’t turn anybody into a {{fan}}.
  decoys:
  - leave
  - delete
  - photo
  prompt: “Users with a profile photo stay longer, so let’s force everybody to upload one!” Finish your answer.
  reference_answer: Fans may do both.
  difficulty: 1
- key: cause-recall-2
  concept: correlation-or-cause
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 41
  tolerance: 0
  unit: minutes
  prompt: 70 fans stay 50 minutes, 30 others stay 20. What’s the average of all, in minutes?
  reference_answer: 3,500 + 600 = 4,100, over 100.
  difficulty: 1
- key: cause-apply-1
  concept: correlation-or-cause
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 0
  tolerance: 0
  unit: ''
  prompt: 'With tips: 90 experts at 30 points, 10 beginners at 10. Without tips: 10 experts at 30, 90 beginners
    at 10. How many points are left between the two if you compare experts only?'
  reference_answer: 30 against 30. All of the lead was the mix.
  difficulty: 2
- key: cause-apply-2
  concept: correlation-or-cause
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: Rich countries have more of both
    correct: true
  - text: Chocolate makes people clever
    note: Then the prizes would be in the candy store.
  - text: Prize winners get paid in chocolate
    note: There are far too few of them to matter.
  prompt: Countries that eat more chocolate win more Nobel prizes. What’s the likeliest story?
  reference_answer: Rich countries can afford both.
  difficulty: 3
- key: cause-distinguish-1
  concept: correlation-or-cause
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    A cause:
    - Coffee keeps you awake
    - Thanks to the app, people water more
    Only a link:
    - App users water more often
  replies:
  - piece: Thanks to the app, people water more
    note: “Thanks to” says that the app did it.
  prompt: Which sentence claims a cause, which one only a link?
  reference_answer: Listen for “makes”, “brings”, “thanks to”.
  difficulty: 3
- key: cause-transfer-1
  concept: correlation-or-cause
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, ill people are in those beds
    correct: true
  - text: Yes, the numbers are clear enough
    note: Clear, and they don’t say why.
  - text: No, the numbers must be wrong
    note: They’re right. It’s the conclusion that’s wrong.
  prompt: People in hospital beds die far more often than people in their own beds. Do you stay away from hospitals?
  reference_answer: Being ill leads to the bed.
  difficulty: 3
- key: cause-connect-1
  concept: correlation-or-cause
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - us = [[1,1,60],[1,0,60],[0,0,10]]
  - fans = [u for u in us if u[1]]
  - d = [m for f, k, m in fans if k]
  - l = [m for f, k, m in fans if not k]
  - print(d[0] - sum(l))
  wrong: 1
  fix: fans = [u for u in us if u[0]]
  decoys:
  - fans = us
  - fans = [u for u in us if not u[0]]
  replies:
  - piece: fans = us
    note: That mixes fans and others again.
  prompt: 'Each user is [is_fan, is_dark, minutes]. The code should print the lead of dark mode among fans only:
    0. Fix the wrong line.'
  reference_answer: Keep only fans, then compare.
  difficulty: 3
---

## Dark mode for everybody? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: correlation-or-cause -->
<!-- short -->

<!-- figure: 1 -->

### Who uses it?
<!-- figure: 2 -->

<!-- task: three-stories -->

<!-- task: like-with-like -->

## Say what you saw {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: correlation-or-cause -->
<!-- short -->

<!-- task: one-word-too-strong -->

<!-- task: what-would-tell -->

### Tell a friend
For each link, tell **three** stories before you believe one. Then ask what you’d have to change to see which one is true.

Next puzzle: you could compare fans with fans. But what about the differences you **don’t know about**? A coin knows how.

## Three stories for one link {#full-1}
<!-- locator: Full text -->

Users with dark mode stay 24 minutes a day, the others 20. So 20% longer. Would everybody stay longer if you switched it on?

There are three stories. Dark is easier on the eyes, so people stay. Or people who stay long anyway go looking for dark mode. Or something else causes both: fans like to try every setting, and fans stay long.

In the numbers you can check one of them. Compare fans with fans: 40 minutes in both modes. Compare the others: 8 minutes in both modes. All of the lead comes from the fact that half of the dark mode users are fans, but only 37% of the others.

So comparing like with like helps, if you know what to compare. But you can never be sure that you’ve thought of everything. For that, somebody has to change something, and see what happens.

## Where it stops working {#full-2}
<!-- locator: Full text -->

A link isn’t worthless. If you only want to **predict**, it’s enough: dark mode users do stay longer, whatever the reason. Only when you want to **change** something do you need the cause.

And sometimes nobody can run a test, as with smoking. Then many different studies have to rule out the other stories one by one. That takes long, but it works.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Experimental design and ethics](https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics) in Introductory Statistics 2e by OpenStax, a free textbook.
