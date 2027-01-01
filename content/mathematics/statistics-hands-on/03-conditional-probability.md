---
slug: conditional-probability
title: Conditional probability
objectives:
- Work out a chance inside one group
- Cross out what new information rules out
- Keep “A, given B” apart from “B, given A”
concepts:
- conditional-probability
- reversed-conditional
exercises:
- key: which-page-is-better
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - “Given” tells you which group to look at.
  - Divide by the size of that group only.
  - More visitors bring more sign-ups, even to a worse page.
  - 'Smaller case: 5 of 10 is half. 10 of 100 is a tenth. More people, but a lower share.'
  parts:
  - kind: number
    ask: Chance of a sign-up, given page A, in %?
    right: 15
    reply: 30 of 200 is 15%.
    slips:
    - t: 30
      note: That’s how many. What share of 200 is it?
    - t: 75
      note: That’s its share of all sign-ups. Divide by its own visitors.
  - kind: number
    ask: Chance of a sign-up, given page B, in %?
    right: 20
    reply: 10 of 50 is 20%.
    slips:
    - t: 10
      note: That’s how many. What share of 50 is it?
    - t: 25
      note: That’s its share of all sign-ups. Divide by its own visitors.
  - kind: choice
    ask: Where does a visitor sign up more often?
    right:
    - Page B
    wrong:
    - t: Page A
      note: It has more sign-ups, but also many more visitors. Compare the shares.
    - t: No difference
      note: Compare the two shares you worked out.
    reply: The share counts, not the number.
  prompt: 'Page A: 200 visitors, 30 sign-ups. Page B: 50 visitors, 10 sign-ups.'
  reference_answer: 'Page A: 30 ÷ 200 = 15%. Page B: 10 ÷ 50 = 20%. Page B does better, although it brought fewer.'
  difficulty: 2
- key: which-page-is-better-2
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - “Given” tells you which group to look at.
  - Divide by the size of that group only.
  - More visitors bring more sign-ups, even to a worse page.
  - 'Smaller case: 5 of 10 is half. 10 of 100 is a tenth. More people, but a lower share.'
  parts:
  - kind: number
    ask: Chance of a sign-up, given page A, in %?
    right: 35
    reply: 14 of 40 is 35%.
    slips:
    - t: 14
      note: That’s how many. What share of 40 is it?
  - kind: number
    ask: Chance of a sign-up, given page B, in %?
    right: 25
    reply: 40 of 160 is 25%.
    slips:
    - t: 40
      note: That’s how many. What share of 160 is it?
  - kind: choice
    ask: Where does a visitor sign up more often?
    right:
    - Page A
    wrong:
    - t: Page B
      note: It has more sign-ups, but also many more visitors. Compare the shares.
    - t: No difference
      note: Compare the two shares you worked out.
    reply: The share counts, not the number.
  prompt: 'Page A: 40 visitors, 14 sign-ups. Page B: 160 visitors, 40 sign-ups.'
  reference_answer: 'Page A: 14 ÷ 40 = 35%. Page B: 40 ÷ 160 = 25%. Page A does better, although it brought fewer.'
  difficulty: 2
  case_of: which-page-is-better
- key: which-page-is-better-3
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - “Given” tells you which group to look at.
  - Divide by the size of that group only.
  - More visitors bring more sign-ups, even to a worse page.
  - 'Smaller case: 5 of 10 is half. 10 of 100 is a tenth. More people, but a lower share.'
  parts:
  - kind: number
    ask: Chance of a sign-up, given page A, in %?
    right: 15
    reply: 45 of 300 is 15%.
    slips:
    - t: 45
      note: That’s how many. What share of 300 is it?
  - kind: number
    ask: Chance of a sign-up, given page B, in %?
    right: 25
    reply: 25 of 100 is 25%.
    slips: []
  - kind: choice
    ask: Where does a visitor sign up more often?
    right:
    - Page B
    wrong:
    - t: Page A
      note: It has more sign-ups, but also many more visitors. Compare the shares.
    - t: No difference
      note: Compare the two shares you worked out.
    reply: The share counts, not the number.
  prompt: 'Page A: 300 visitors, 45 sign-ups. Page B: 100 visitors, 25 sign-ups.'
  reference_answer: 'Page A: 45 ÷ 300 = 15%. Page B: 25 ÷ 100 = 25%. Page B does better, although it brought fewer.'
  difficulty: 2
  case_of: which-page-is-better
- key: who-is-still-possible
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down all the numbers.
  - Cross out what can’t be true anymore.
  - Which of those left are even?
  - 'Smaller case: a dice shows more than 4. Only 5 and 6 are left, and one of these two is even: 50%.'
  parts:
  - kind: number
    ask: How many users are still possible?
    right: 4
    reply: 7, 8, 9, 10.
    slips:
    - t: 10
      note: You learned something. Cross out who can’t be it.
    - t: 6
      note: That’s how many you crossed out.
  - kind: number
    ask: Chance that the number is even now, in %?
    right: 50
    reply: '8, 10: 2 of 4.'
    slips:
    - t: 20
      note: The others are out. Divide by the 4 who are left.
    - t: 2
      note: That’s how many fit. What share of the 4 is it?
  prompt: A prize goes to one of 10 users, numbered 1 to 10, each equally likely. You learn that the number is above
    6.
  reference_answer: 'Left: 7, 8, 9, 10. Of these 4, 2 fit (8, 10), so 50%.'
  difficulty: 2
- key: who-is-still-possible-2
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down all the numbers.
  - Cross out what can’t be true anymore.
  - Which of those left are above 6?
  - 'Smaller case: a dice shows more than 4. Only 5 and 6 are left, and one of these two is even: 50%.'
  parts:
  - kind: number
    ask: How many users are still possible?
    right: 5
    reply: 2, 4, 6, 8, 10.
    slips:
    - t: 10
      note: You learned something. Cross out who can’t be it.
  - kind: number
    ask: Chance that the number is above 6 now, in %?
    right: 40
    reply: '8, 10: 2 of 5.'
    slips:
    - t: 20
      note: The others are out. Divide by the 5 who are left.
    - t: 2
      note: That’s how many fit. What share of the 5 is it?
  prompt: A prize goes to one of 10 users, numbered 1 to 10, each equally likely. You learn that the number is even.
  reference_answer: 'Left: 2, 4, 6, 8, 10. Of these 5, 2 fit (8, 10), so 40%.'
  difficulty: 2
  case_of: who-is-still-possible
- key: who-is-still-possible-3
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - Write down all the numbers.
  - Cross out what can’t be true anymore.
  - Which of those left are odd?
  - 'Smaller case: a dice shows more than 4. Only 5 and 6 are left, and one of these two is even: 50%.'
  parts:
  - kind: number
    ask: How many users are still possible?
    right: 5
    reply: 1, 2, 3, 4, 5.
    slips:
    - t: 12
      note: You learned something. Cross out who can’t be it.
    - t: 7
      note: That’s how many you crossed out.
  - kind: number
    ask: Chance that the number is odd now, in %?
    right: 60
    reply: '1, 3, 5: 3 of 5.'
    slips:
    - t: 25
      note: The others are out. Divide by the 5 who are left.
    - t: 50
      note: That was the chance before you learned anything.
    - t: 3
      note: That’s how many fit. What share of the 5 is it?
  prompt: A prize goes to one of 12 users, numbered 1 to 12, each equally likely. You learn that the number is at
    most 5.
  reference_answer: 'Left: 1, 2, 3, 4, 5. Of these 5, 3 fit (1, 3, 5), so 60%.'
  difficulty: 2
  case_of: who-is-still-possible
- key: turn-it-round
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - Find the group after “of”.
  - Count the people who are in both groups.
  - Now divide by the other group.
  - 'Smaller case: 2 of 4 dogs are brown, and 2 of 10 brown animals are dogs. The same 2: 50% one way, 20% the other.'
  parts:
  - kind: choice
    ask: Which group do the 90% look at?
    right:
    - Those who deleted the app
    wrong:
    - t: Those who never added a plant
      note: Look again at who comes after “of”.
    - t: All users
      note: The sentence starts with one group only.
    reply: “Of those who …” names the group.
  - kind: number
    ask: How many people are in both groups?
    right: 18
    reply: 90% of 20 is 18.
    slips:
    - t: 90
      note: The 90% belong to the other group, the one with 20.
  - kind: number
    ask: So what share of those who never added a plant deleted it, in %?
    right: 18
    reply: 18 of 100 is 18%.
    slips:
    - t: 90
      note: That’s the first share again. This one has another group below it.
    - t: 10
      note: Turning the question round isn’t taking it from 100.
  prompt: “90% of those who deleted the app had never added a plant.” 20 people deleted it, and 100 never added
    a plant.
  reference_answer: 90% of 20 is 18 people who do both. Of the 100, that’s 18%. Same people, other group.
  difficulty: 2
- key: turn-it-round-2
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - Find the group after “of”.
  - Count the people who are in both groups.
  - Now divide by the other group.
  - 'Smaller case: 2 of 4 dogs are brown, and 2 of 10 brown animals are dogs. The same 2: 50% one way, 20% the other.'
  parts:
  - kind: choice
    ask: Which group do the 80% look at?
    right:
    - Those who paid
    wrong:
    - t: Those who read the help page
      note: Look again at who comes after “of”.
    - t: All users
      note: The sentence starts with one group only.
    reply: “Of those who …” names the group.
  - kind: number
    ask: How many people are in both groups?
    right: 40
    reply: 80% of 50 is 40.
    slips:
    - t: 80
      note: That’s the share. Take 80% of 50.
    - t: 320
      note: The 80% belong to the other group, the one with 50.
  - kind: number
    ask: So what share of those who read the help page paid, in %?
    right: 10
    reply: 40 of 400 is 10%.
    slips:
    - t: 80
      note: That’s the first share again. This one has another group below it.
    - t: 40
      note: That’s how many people. Divide by 400.
    - t: 20
      note: Turning the question round isn’t taking it from 100.
  prompt: “80% of those who paid had read the help page.” 50 people paid, and 400 read the help page.
  reference_answer: 80% of 50 is 40 people who do both. Of the 400, that’s 10%. Same people, other group.
  difficulty: 2
  case_of: turn-it-round
- key: turn-it-round-3
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - Find the group after “of”.
  - Count the people who are in both groups.
  - Now divide by the other group.
  - 'Smaller case: 2 of 4 dogs are brown, and 2 of 10 brown animals are dogs. The same 2: 50% one way, 20% the other.'
  parts:
  - kind: choice
    ask: Which group do the 60% look at?
    right:
    - Those who wrote to you
    wrong:
    - t: Those who use an old phone
      note: Look again at who comes after “of”.
    - t: All users
      note: The sentence starts with one group only.
    reply: “Of those who …” names the group.
  - kind: number
    ask: How many people are in both groups?
    right: 18
    reply: 60% of 30 is 18.
    slips:
    - t: 60
      note: That’s the share. Take 60% of 30.
    - t: 120
      note: The 60% belong to the other group, the one with 30.
  - kind: number
    ask: So what share of those who use an old phone wrote to you, in %?
    right: 9
    reply: 18 of 200 is 9%.
    slips:
    - t: 60
      note: That’s the first share again. This one has another group below it.
    - t: 18
      note: That’s how many people. Divide by 200.
    - t: 40
      note: Turning the question round isn’t taking it from 100.
  prompt: “60% of those who wrote to you use an old phone.” 30 people wrote, and 200 use an old phone.
  reference_answer: 60% of 30 is 18 people who do both. Of the 200, that’s 9%. Same people, other group.
  difficulty: 2
  case_of: turn-it-round
- key: whom-does-it-look-at
  concept: reversed-conditional
  kind: check
  dimension: application
  format: sort
  groups:
    Phone users:
    - 1 in 5 phone users signs up
    - 'Sign-up chance, given a phone: 20%'
    Sign-ups:
    - 2 in 3 sign-ups come from a phone
    - Whoever signs up is mostly on a phone
  replies:
  - piece: Whoever signs up is mostly on a phone
    note: It starts with those who sign up, and asks what they use.
  - piece: 'Sign-up chance, given a phone: 20%'
    note: After “given” comes the group you look at.
  prompt: Which people does each sentence look at?
  reference_answer: Find the group the share is taken of. It comes after “of”, “if” or “given”, and sometimes it’s
    hidden in the verb.
  difficulty: 2
- key: whom-does-it-look-at-2
  concept: reversed-conditional
  kind: check
  dimension: application
  format: sort
  groups:
    Users with a cactus:
    - Cactus owners rarely open the app
    - If it’s a cactus, 5% water it weekly
    Users who water weekly:
    - Of weekly waterers, 2% have a cactus
    - Those who water weekly own ferns
  replies:
  - piece: If it’s a cactus, 5% water it weekly
    note: After “if” comes the group.
  - piece: Of weekly waterers, 2% have a cactus
    note: After “of” comes the group.
  prompt: Which people does each sentence look at?
  reference_answer: Find the group the share is taken of. It comes after “of”, “if” or “given”, and sometimes it’s
    hidden in the verb.
  difficulty: 2
  case_of: whom-does-it-look-at
- key: whom-does-it-look-at-3
  concept: reversed-conditional
  kind: check
  dimension: application
  format: sort
  groups:
    Visitors from the ad:
    - The ad’s visitors stay for 10 seconds
    - 'Chance to buy, given the ad: 3%'
    Buyers:
    - Half of all buyers saw the ad
    - Given a purchase, the ad came first in 50%
  replies:
  - piece: Given a purchase, the ad came first in 50%
    note: After “given” comes the purchase, so it looks at buyers.
  - piece: 'Chance to buy, given the ad: 3%'
    note: After “given” comes the ad, so it looks at the ad’s visitors.
  prompt: Which people does each sentence look at?
  reference_answer: Find the group the share is taken of. It comes after “of”, “if” or “given”, and sometimes it’s
    hidden in the verb.
  difficulty: 2
  case_of: whom-does-it-look-at
- key: the-wrong-group-below
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  code:
  - phone, signed_up = 40, 20
  - both = 10
  - share = both / signed_up * 100
  - 'print(share)   # 50.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: of 4 cats, 1 is black. Of 2 black animals, 1 is a cat. “Of cats” divides by 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 3
    miss: The question asks about phone users. How many are there?
    reply: Line 3 divides by the sign-ups.
  - kind: fix
    ask: Fix it.
    text: share = both / {{phone}} * 100
    tiles:
    - t: '100'
      note: 'That’s the share of all visitors who do both: 10%.'
    - t: (phone + signed_up)
      note: Then those who do both are in there twice.
    reply: 10 of 40 is 25%.
    typed:
    - share = 100 * both / phone
    - share = 10 / 40 * 100
    - share = both / 40 * 100
    slips:
    - t: share = phone / both * 100
      note: Upside down. That’s 400%.
  - kind: choice
    ask: Which question did 50% answer?
    right:
    - What share of sign-ups is on a phone
    wrong:
    - t: What share of visitors signs up
      note: 'That’s 20 of 100: 20%.'
    - t: What share of phone users buys something
      note: Nobody asked about buying.
    reply: Same 10 people, other group.
  prompt: 100 visitors, 40 on a phone, 20 sign-ups, 10 of them on a phone. What share of phone users signs up? The
    code says 50%.
  reference_answer: '“Of phone users” means: divide by the 40 phone users. 10 ÷ 40 = 25%.'
  difficulty: 2
- key: the-wrong-group-below-2
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  code:
  - visitors_a, visitors_b = 150, 50
  - signups_b = 10
  - everyone = visitors_a + visitors_b
  - share = signups_b / everyone * 100
  - 'print(share)   # 5.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: of 4 cats, 1 is black. Of 2 black animals, 1 is a cat. “Of cats” divides by 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 4
    miss: '“Given page B” means: everybody else is gone. Who is left?'
    reply: Line 4 still divides by all 200.
  - kind: fix
    ask: Fix it.
    text: share = signups_b / {{visitors_b}} * 100
    tiles:
    - t: visitors_a
      note: Those people never saw page B.
    - t: signups_b
      note: Anything divided by itself is 1, so 100%.
    reply: 10 of 50 is 20%.
    typed:
    - share = 100 * signups_b / visitors_b
    - share = 10 / 50 * 100
    - share = signups_b / 50 * 100
    slips:
    - t: share = visitors_b / signups_b * 100
      note: Upside down. That’s 500%.
  - kind: choice
    ask: What did the 5% mean?
    right:
    - The share of all visitors who saw B and signed up
    wrong:
    - t: The share of page A’s visitors who signed up in the end
      note: 'That’s 15 of 150: 10%.'
    - t: The share of sign-ups from page B
      note: 'That’s 10 of 25: 40%.'
    reply: “And” looks at everybody, “given” at one group.
  prompt: Page B had 50 visitors and 10 sign-ups, page A 150 visitors and 15 sign-ups. What share signs up, given
    page B?
  reference_answer: Given page B, only 50 visitors are left. 10 ÷ 50 = 20%.
  difficulty: 2
  case_of: the-wrong-group-below
- key: the-wrong-group-below-3
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  code:
  - opened, clicked = 80, 20
  - share = clicked / opened * 100
  - 'print(share)   # 25.0'
  solved:
  - Work the right answer out by hand first.
  - Say what each name holds, and in which unit.
  - Follow the numbers line by line until they part.
  - 'Smaller case: of 4 cats, 1 is black. Of 2 black animals, 1 is a cat. “Of cats” divides by 4.'
  parts:
  - kind: line
    ask: Which line is the mistake?
    right: 0
    miss: Work it out by hand and compare. Sometimes the code is right.
    reply: Nothing’s wrong here.
  - kind: choice
    ask: How do you know it’s fine?
    right:
    - It asks how many of those who opened it clicked
    wrong:
    - t: The code ran without an error
      note: Broken code often runs without one too.
    - t: 20 is less than 80
      note: True, and it would be true for a wrong line, too.
    reply: The tester looks at those who clicked. Of them, 100% opened it.
  prompt: '80 people opened the message, 20 clicked, all of them after opening. A tester says: “Only 25%? But every
    single click came from someone who opened it!”'
  reference_answer: 'Given that it was opened, 20 of 80 clicked: 25%. Given a click, 100% had opened it. Both are
    right. They look at different groups.'
  difficulty: 2
  case_of: the-wrong-group-below
- key: given-recall-1
  concept: conditional-probability
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: You divided by all {{200}} visitors. Given the ad, only {{50}} are left, so it’s {{20%}}.
  decoys:
  - '10'
  - '150'
  - 5%
  prompt: '200 visitors, 50 from an ad. 10 of those 50 sign up. A report says: “Given the ad, 5% sign up.” Finish
    your answer.'
  reference_answer: 'Given the ad, only its 50 visitors count: 10 of 50 is 20%.'
  difficulty: 1
- key: given-recall-2
  concept: conditional-probability
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 40
  tolerance: 0
  unit: '%'
  prompt: 30 of your users have a garden. 12 of them paid. What is the chance that somebody paid, given a garden,
    in %?
  reference_answer: 12 of 30 is 40%.
  difficulty: 1
- key: given-apply-1
  concept: conditional-probability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: '50 emails: 20 went out on Friday, 30 on Monday. Of the Friday ones, 5 were opened, of the Monday ones,
    15. Chance that an email was opened, given that it went out on Monday, in %?'
  reference_answer: Only the 30 from Monday count. 15 of 30 is 50%.
  difficulty: 2
- key: given-distinguish-1
  concept: conditional-probability
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    10 of 100:
    - On a phone and signed up
    10 of 40:
    - Signed up, given a phone
    15 of 100:
    - Signed up
  replies:
  - piece: Signed up, given a phone
    note: “Given a phone” leaves only the 40 phone users.
  prompt: 100 visitors, 40 on a phone, 10 sign-ups on a phone, 15 sign-ups in all. What does each number answer?
  reference_answer: 'Look at the number you divide by: everybody, or one group.'
  difficulty: 3
- key: given-transfer-1
  concept: conditional-probability
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: In a card game, 20 cards are left. 8 are red, and 2 of the red ones are aces. You see that the top card
    is red. What is the chance that it’s an ace, in %?
  reference_answer: Only the 8 red cards are still possible. 2 of 8 is 25%.
  difficulty: 3
- key: way-recall-1
  concept: reversed-conditional
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 90% is a share of {{top players}}. Your claim is about {{coffee drinkers}}. Of those, hardly anybody is
    a {{top player}}.
  decoys:
  - all people
  - coffee shop
  prompt: “90% of our top players drink coffee. So coffee makes you a top player!” Finish your answer.
  reference_answer: 90% is a share of top players. The claim is about coffee drinkers.
  difficulty: 1
- key: way-recall-2
  concept: reversed-conditional
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 2
  tolerance: 0
  unit: '%'
  prompt: All 10 of your employees are users. You have 500 users. What share of users are employees, in %?
  reference_answer: '100% of employees are users, but only 10 of 500 users are employees: 2%.'
  difficulty: 1
- key: way-apply-1
  concept: reversed-conditional
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: 40 people play chess, and 30% of them play piano. 24 people play piano. What share of the piano players
    plays chess, in %?
  reference_answer: 30% of 40 is 12 people who play both. 12 of 24 is 50%.
  difficulty: 2
- key: way-distinguish-1
  concept: reversed-conditional
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Almost 100%:
    - Of tigers, those that are animals
    - Of pilots, those who are adults
    Close to 0%:
    - Of animals, those that are tigers
    - Of adults, those who are pilots
  replies:
  - piece: Of adults, those who are pilots
    note: Nearly every pilot is an adult, but few adults are pilots.
  prompt: Almost 100%, or close to 0%?
  reference_answer: 'Ask who stands in the group: after “of”.'
  difficulty: 3
- key: way-transfer-1
  concept: reversed-conditional
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: How many of those who practice daily win, and how many others
    correct: true
  - text: How many hours the winners practiced
    note: You’d still only look at winners.
  - text: What the other 10% of winners did
    note: They’re winners, too. Who is missing from the picture?
  prompt: “90% of our winners practiced daily!” You want to know whether daily practice helps. What do you still
    need?
  reference_answer: You need the share of winners among those who practice daily, and among those who don’t.
  difficulty: 3
- key: given-connect-1
  concept: conditional-probability
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - balcony, tomatoes = 60, 20
  - both = 15
  - share = 100 * both / tomatoes
  - print(share)
  wrong: 2
  fix: share = 100 * both / balcony
  decoys:
  - share = 100 * tomatoes / balcony
  - share = 100 * balcony / both
  replies:
  - piece: share = 100 * tomatoes / balcony
    note: 5 of the 20 tomato growers have no balcony.
  prompt: '60 users have a balcony, 15 of them grow tomatoes. 20 users grow tomatoes in all. The code should print
    the share of balcony owners who grow tomatoes: 25. Fix the wrong line.'
  reference_answer: Balcony owners are the group, so divide by 60.
  difficulty: 3
---

## Look only at these people {#given}
<!-- locator: Idea 1 -->
<!-- concept: conditional-probability -->
<!-- short -->

Your numbers say that 80% of sign-ups come from a phone. Somebody on your team wants to drop the computer page.

<!-- figure: 1 -->

### Fade everybody else
“Given” means: look only at this group.

<!-- figure: 2 -->

<!-- task: which-page-is-better -->

<!-- task: who-is-still-possible -->

## The same eight people {#way}
<!-- locator: Idea 2 -->
<!-- concept: reversed-conditional -->
<!-- short -->

### 80% one way, 16% the other
Back to the team’s plan.

<!-- figure: 1 -->

<!-- task: turn-it-round -->

<!-- task: whom-does-it-look-at -->

### The email that drives people away
A report looks at everybody who deleted the app.

<!-- figure: 2 -->

## Find it, fix it, say why {#together}
<!-- locator: Idea 3 -->
<!-- concept: conditional-probability -->
<!-- short -->

### What “given” doesn’t say
Given a long visit, 30% sign up. Given a short one, 5%.

<!-- figure: 3 -->

<!-- task: the-wrong-group-below -->

### Tell a friend
“Given” names the group you look at. Divide by that group only. Turn the question round, and the same people are divided by another group.

Next puzzle: you know how often a **bot** sets off your alarm. How do you get from there to how often an alarm means a **bot**?

## What “given” means {#full-given}
<!-- locator: Full text -->

A **conditional probability** is a chance inside a group. “The chance of a sign-up, given page B” looks only at the visitors of page B. Everybody else is out. If 10 of its 50 visitors sign up, it’s 20%.

In books you’ll see it written with a bar: P(sign-up | page B). Read the bar as “given”.

New information shrinks the crowd. A number from 1 to 10 is even with a chance of 50%. Once you know that it’s above 7, only 8, 9 and 10 are left, and two of these three are even.

When you compare two pages, compare shares, not counts. A page with four times as many visitors gets more sign-ups even if it’s worse.

If the chance inside the group is the same as outside, the two events are independent. That’s the last lesson, seen from here.

## Which way round {#full-way}
<!-- locator: Full text -->

Take 100 visitors. 50 are on a phone, 10 sign up, 8 do both. Then 8 of 50 phone users sign up: 16%. And 8 of 10 sign-ups are on a phone: 80%. The same 8 people, divided by two different groups.

So “most sign-ups come from a phone” doesn’t mean that most phone users sign up. To find the group, look for the word after “of”, “if” or “given”.

## Where it stops working {#full-limits}
<!-- locator: Full text -->

“Given” doesn’t mean “because”. 30% of people with a long visit sign up, and 5% of the others. That doesn’t show that staying longer makes people sign up. Maybe those who already want the app stay to read. To find out what causes what, you need more than a share.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conditional probability, explained visually](https://setosa.io/conditional/) by Victor Powell, with balls that fall on two shelves.
- [Contingency tables](https://openstax.org/books/introductory-statistics-2e/pages/3-4-contingency-tables) in Introductory Statistics 2e by OpenStax, a free textbook.
