---
slug: needs-to-requirements
title: Turning needs into requirements
objectives:
- Find the need behind a request for a solution
- Write a need so that both sides can check whether it was met
concepts:
- needs-to-requirements
exercises:
- key: wish-need-test
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: sort
  groups:
    A solution:
    - “We need an app”
    - “Put a screen in the waiting room”
    A need:
    - “Patients give up because the phone is busy”
    A test:
    - “Of 120 callers a day, at most 6 give up”
  replies:
  - piece: “Put a screen in the waiting room”
    note: It names a thing to buy. What would be better once it hangs there?
  - piece: “Patients give up because the phone is busy”
    note: It says what goes wrong, but not yet how good is good enough.
  prompt: Notes from a first talk with the clinic. What is each one?
  reference_answer: A solution names a thing. A need names what goes wrong. A test has a number you can count.
  difficulty: 2
- key: wish-need-test-2
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: sort
  groups:
    A solution:
    - “We want a chatbot”
    A need:
    - “People don’t know when their bike is ready”
    - “We repair the same bike twice by mistake”
    A test:
    - “9 of 10 owners are told within an hour”
  replies:
  - piece: “We repair the same bike twice by mistake”
    note: It’s what goes wrong today. Nobody has said how to fix it.
  prompt: Notes from a first talk with a bike repair shop. What is each one?
  reference_answer: A chatbot might help with the first need. So might a text message.
  difficulty: 2
  case_of: wish-need-test
- key: make-it-countable
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Lost today ÷ all callers gives the share.
  - “Better” isn’t a number. Who counts what, and by when?
  - 'Smaller case: 50 callers, 10 give up. That’s 20%. A goal of 4% means 2.'
  parts:
  - kind: number
    ask: How many percent give up?
    right: 25
    slips:
    - t: 30
      note: That’s the number of people. Out of 120?
    - t: 75
      note: That’s the share that gets through.
    reply: 30 of 120.
  - kind: number
    ask: 'Dr. Osei, the owner, says: “5% would be fine.” How many callers a day is that?'
    right: 6
    slips:
    - t: 5
      note: 5 of *each 100*. There are 120.
    - t: 24
      note: That’s how many fewer would give up.
    reply: 5% of 120.
  - kind: choice
    ask: Which sentence can you build for, and check afterwards?
    right:
    - “By June, at most 6 of 120 callers give up”
    wrong:
    - t: “By June, the phone gets answered much faster”
      note: How much is much? You’d argue about it in June.
    - t: “By June, patients can also book in a new app”
      note: You could build that, and 30 still give up.
    reply: It says who, how many and by when. It doesn’t say how.
  prompt: 'The phone log of the clinic for one day: 120 people call, 30 give up before anyone answers.'
  reference_answer: 25% give up today, 5% is the goal. Now an app, a second phone line and a call-back button can
    all compete for the job.
  difficulty: 2
- key: make-it-countable-2
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Lost today ÷ all callers gives the share.
  - “Better” isn’t a number. Who counts what, and by when?
  - 'Smaller case: 50 callers, 10 give up. That’s 20%. A goal of 4% means 2.'
  parts:
  - kind: number
    ask: How many percent came for nothing?
    right: 25
    slips:
    - t: 20
      note: That’s the number of people. Out of 80?
    - t: 4
      note: 80 ÷ 20 turns the question around.
    reply: 20 of 80.
  - kind: number
    ask: The shop wants at most 5%. How many owners a week is that?
    right: 4
    slips:
    - t: 5
      note: 5 of *each 100*. There are 80.
    - t: 16
      note: That’s how many fewer would come.
    reply: 5% of 80.
  - kind: choice
    ask: Which sentence can you build for, and check afterwards?
    right:
    - “At most 4 of 80 owners come for nothing”
    wrong:
    - t: “Owners are kept informed at all times”
      note: Ask two people what that means.
    - t: “The shop sends a text for every repair”
      note: A text with the wrong day sends them for nothing too.
    reply: The third one names a solution. It might work, it might not.
  prompt: 'The repair shop counts for a week: 80 repairs, and 20 owners came by for nothing because the bike wasn’t
    ready.'
  reference_answer: The text message is an idea. The 4 of 80 is how you’d find out whether the idea worked.
  difficulty: 2
  case_of: make-it-countable
- key: ask-why-again
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  code:
  - 'Tomas: We need an app.'
  - 'You: What for?'
  - 'Tomas: I write bookings down twice.'
  - 'Tomas: Apps are modern, too.'
  solved:
  - Go through the talk line by line. Where does somebody stop talking about things and start talking about trouble?
  - A need still makes sense if you swap the solution.
  - 'Smaller case: “I want a drill.” Why? “I need a shelf up.” Screws or glue could do it, too.'
  parts:
  - kind: line
    ask: Tap the line where the need shows up for the first time.
    right: 3
    miss: Would the line still make sense if there were never an app?
    isLog: true
    reply: That one is true with or without an app.
  - kind: choice
    ask: What do you ask next?
    right:
    - “How often does that happen in a week?”
    wrong:
    - t: “Would you like it in blue or in green?”
      note: You’d be designing before you know the size of the trouble.
    - t: “Which app did the other clinic buy?”
      note: Their trouble may be a different one.
    reply: Now you’ll get a number to aim at.
  prompt: You talk with Tomas, who runs the front desk.
  reference_answer: Two times “why” took you from a thing to a trouble.
  difficulty: 3
- key: ask-why-again-2
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  code:
  - 'Head: We want 40 tablets.'
  - 'You: What should they do?'
  - 'Head: Show a map of the house.'
  - 'Head: People get lost in wing B.'
  - 'Head: Ours are from 2015.'
  solved:
  - Go through the talk line by line. Where does somebody stop talking about things and start talking about trouble?
  - A need still makes sense if you swap the solution.
  - 'Smaller case: “I want a drill.” Why? “I need a shelf up.” Screws or glue could do it, too.'
  parts:
  - kind: line
    ask: Tap the line where the need shows up for the first time.
    right: 4
    miss: Which line would still be true without any tablets?
    isLog: true
    reply: That’s the trouble. All the rest is about things.
  - kind: choice
    ask: Which other solution fits the same need?
    right:
    - Larger signs at each door
    wrong:
    - t: Tablets from another brand
      note: Another thing, and the visitors are still lost.
    - t: Free entry on Mondays
      note: Then more people get lost.
    reply: If a cheap sign solves it, the tablets can wait.
  prompt: You talk with the head of a small museum.
  reference_answer: The tablets were the first idea that came to mind, not the need.
  difficulty: 3
  case_of: ask-why-again
- key: needs-recall-1
  concept: needs-to-requirements
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'A client says: “We need a new website.” Finish your plan.'
  reference_answer: Trouble, size, and only then the thing.
  difficulty: 1
  text: First ask what goes {{wrong}} today. Then find out how {{often}}. Only then compare {{solutions}}, and let
    each of them show that it meets the number.
  decoys:
  - right
  - colors
  - budgets
- key: needs-recall-2
  concept: needs-to-requirements
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the way from a wish to a finished requirement into order.
  reference_answer: The ways to get there come last. If they come first, the number gets bent to fit them.
  difficulty: 2
  items:
  - “We need an app”
  - “What goes wrong without one?”
  - “30 of 120 callers give up”
  - “At most 6 may give up by June”
  - “Three ways to get there”
- key: needs-recall-3
  concept: needs-to-requirements
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Could two people disagree on whether it was met?
  reference_answer: A number and a way to count it take the argument out.
  difficulty: 2
  groups:
    Yes, easily:
    - “The booking page is easy to use”
    - “Waiting times get much better”
    Hardly:
    - “8 of 10 new patients book without help”
    - “Nobody waits longer than 20 minutes”
  replies:
  - piece: “Nobody waits longer than 20 minutes”
    note: Hard to reach, but easy to check with a clock.
- key: needs-apply-1
  concept: needs-to-requirements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The clinic: “The new system has to run on the six tablets we bought last year.” Is that a solution you
    should question?'
  reference_answer: If there’s no money for new ones, it’s a real limit. If somebody just likes them, it’s a wish.
  difficulty: 2
  options:
  - text: Ask what happens if it doesn’t
    correct: true
  - text: Yes, always throw out named things at once
    note: Some named things are real limits. Find out first.
  - text: No, whatever a client names is fixed for good
    note: Then you’d have built the app on the first day.
- key: needs-apply-2
  concept: needs-to-requirements
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A dentist has 60 appointments a day, and 9 patients don’t show up. The goal is 5%. How many no-shows a
    day would that be?
  reference_answer: 5% of 60. Today it’s 15%.
  difficulty: 2
  answer: 3
  tolerance: 0
  unit: patients a day
- key: needs-distinguish-1
  concept: needs-to-requirements
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A school says these about its lunch line. Limit, or solution in disguise?
  reference_answer: Try asking “what happens if we don’t?” A real limit has an answer that hurts.
  difficulty: 3
  groups:
    Real limit:
    - “The kitchen closes at 2, by contract”
    - “There’s $3,000 and not a cent more”
    Solution in disguise:
    - “We need a second register”
    - “Students must order in an app”
  replies:
  - piece: “We need a second register”
    note: What if the line got shorter without one?
- key: needs-transfer-1
  concept: needs-to-requirements
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A town plans a bridge: “People across the river can’t reach the hospital in time.” Halfway through, someone
    suggests a small clinic on the other side. What does that show?'
  reference_answer: “Care within 15 minutes” lets both compete. “A bridge” lets only bridges compete.
  difficulty: 3
  options:
  - text: The bridge was one answer to a need
    correct: true
  - text: The town should have started building sooner
    note: Then it would have an answer to the wrong question sooner.
  - text: The suggestion comes from someone who hates bridges
    note: It may. It still reaches the hospital goal.
- key: needs-connect-1
  concept: needs-to-requirements
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this note would let the project “succeed” and help nobody. Fix it.
  reference_answer: Line 3 counts again. So line 2 has to be something that can be counted.
  difficulty: 3
  lines:
  - Today 30 of 120 callers give up
  - 'Goal: an app with four screens'
  - We count again in June
  wrong: 1
  fix: 'Goal: at most 6 of 120 give up'
  decoys:
  - 'Goal: a modern app with six screens'
  - 'Goal: patients feel well looked after'
  replies:
  - piece: 'Goal: a modern app with six screens'
    note: More screens. Do fewer people give up?
  - piece: 'Goal: patients feel well looked after'
    note: Nice. How would you count it in June?
---

## “We need an app” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: needs-to-requirements -->
<!-- short -->

You’re the architect. Your first client is a small clinic with three doctors. The booking program runs on an old computer under the front desk, and everybody is tired of it.

<!-- figure: 1 -->

### Keep asking
<!-- figure: 2 -->

### Did it help?
<!-- figure: 3 -->

<!-- task: wish-need-test -->

<!-- task: make-it-countable -->

## What can’t be moved {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: needs-to-requirements -->
<!-- short -->

### “It’s the law”
<!-- figure: 4 -->

<!-- task: ask-why-again -->

### Tell a friend
People ask for things. Ask what goes wrong without the thing, and how often. Then you have something you can *check*, and more than one way to get there.

Next puzzle: everybody at the clinic has an opinion on the new system. **Whose yes do you actually need?**

## Why people ask for solutions {#full-1}
<!-- locator: Full text -->

It isn’t a mistake on their side. “We need an app” is the shortest way to say “something’s wrong, and I’ve thought about it”. Take it as the beginning of a talk.

Three questions help nearly every time:

- **What happens today?** Ask for the last time it happened, not for what happens “usually”. Yesterday has details.
- **What does it cost you?** Time, money, patients, sleep. This tells you whether it’s worth fixing.
- **How would you notice that it’s fixed?** This is where the number comes from.

Watch one day at the front desk, too. Tomas won’t tell you that he writes each booking on a yellow note first. He’s stopped noticing it.

## What a requirement needs {#full-2}
<!-- locator: Full text -->

A good one passes three checks.

1. **Somebody could fail it.** “User-friendly” can’t be failed. “8 of 10 new patients book without help” can.
2. **It doesn’t name the solution,** unless the solution really is a limit.
3. **Somebody said it, and you wrote down who.** When two requirements clash later, you’ll need to know whom to ask.

You don’t need a hundred of them. For the clinic, five or six decide nearly everything. The rest you’ll find out while building, as long as nothing blocks the way back.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Learning about users and their needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) how the UK government finds needs before it builds.
- [Define user needs](https://www.gov.uk/guidance/define-user-needs) on writing them down without naming a solution.
