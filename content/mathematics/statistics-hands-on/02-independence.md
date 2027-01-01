---
slug: independence
title: Independence
objectives:
- Tell when one event says nothing about another
- Multiply chances only when you may
- Spot one cause behind two events
concepts:
- independent-events
- shared-cause
exercises:
- key: the-same-on-both-sides
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Look at one group at a time.
  - 'Independent means: the same share in both groups.'
  - 'Different shares: one tells you about the other.'
  - 'Smaller case: 5 of 10 cat owners pay, and 10 of the 20 others. Half and half: independent.'
  parts:
  - kind: number
    ask: What share of those who use a phone signs up, in %?
    right: 25
    reply: 20 ÷ 80 = 25%.
    slips:
    - t: 10
      note: Divide by the 80 who use a phone, not by all 200.
    - t: 20
      note: That’s how many people. What share of 80 is it?
  - kind: number
    ask: And what share of the others signs up, in %?
    right: 25
    reply: '30 of the other 120: 25%.'
    slips:
    - t: 75
      note: The others have a share of their own. Count them.
    - t: 30
      note: That’s how many people. There are 120 others.
  - kind: choice
    ask: So the two are …
    right:
    - Independent
    wrong:
    - t: Linked
      note: Compare the two shares. Does knowing the group change anything?
    reply: The same share on both sides.
    inOrder:
    - Independent
    - Linked
  prompt: Of 200 visitors, 80 use a phone. 50 of the 200 sign up, and 20 of those use a phone.
  reference_answer: '20 of 80 is 25%. Of the other 120, 30 sign up: 25%. The same share, so knowing one tells you
    nothing about the other.'
  difficulty: 2
- key: the-same-on-both-sides-2
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Look at one group at a time.
  - 'Independent means: the same share in both groups.'
  - 'Different shares: one tells you about the other.'
  - 'Smaller case: 5 of 10 cat owners pay, and 10 of the 20 others. Half and half: independent.'
  parts:
  - kind: number
    ask: What share of those who come from an ad signs up, in %?
    right: 35
    reply: 14 ÷ 40 = 35%.
    slips:
    - t: 14
      note: That’s how many people. What share of 40 is it?
  - kind: number
    ask: And what share of the others signs up, in %?
    right: 10
    reply: '6 of the other 60: 10%.'
    slips:
    - t: 65
      note: The others have a share of their own. Count them.
    - t: 6
      note: That’s how many people. There are 60 others.
  - kind: choice
    ask: So the two are …
    right:
    - Linked
    wrong:
    - t: Independent
      note: Compare the two shares. Does knowing the group change anything?
    reply: Knowing the group changes the chance.
    inOrder:
    - Independent
    - Linked
  prompt: Of 100 visitors, 40 come from an ad. 20 of the 100 sign up, and 14 of those come from an ad.
  reference_answer: '14 of 40 is 35%. Of the other 60, 6 sign up: 10%. Different shares, so one tells you something
    about the other.'
  difficulty: 2
  case_of: the-same-on-both-sides
- key: the-same-on-both-sides-3
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Look at one group at a time.
  - 'Independent means: the same share in both groups.'
  - 'Different shares: one tells you about the other.'
  - 'Smaller case: 5 of 10 cat owners pay, and 10 of the 20 others. Half and half: independent.'
  parts:
  - kind: number
    ask: What share of those who have a cat pays for the app, in %?
    right: 20
    reply: 20 ÷ 100 = 20%.
    slips: []
  - kind: number
    ask: And what share of the others pays for the app, in %?
    right: 20
    reply: '40 of the other 200: 20%.'
    slips:
    - t: 80
      note: The others have a share of their own. Count them.
    - t: 40
      note: That’s how many people. There are 200 others.
  - kind: choice
    ask: So the two are …
    right:
    - Independent
    wrong:
    - t: Linked
      note: Compare the two shares. Does knowing the group change anything?
    reply: The same share on both sides.
    inOrder:
    - Independent
    - Linked
  prompt: Of 300 users, 100 have a cat. 60 of the 300 pay for the app, and 20 of those have a cat.
  reference_answer: '20 of 100 is 20%. Of the other 200, 40 pay for the app: 20%. The same share, so knowing one
    tells you nothing about the other.'
  difficulty: 2
  case_of: the-same-on-both-sides
- key: multiply-or-not
  concept: independent-events
  kind: check
  dimension: application
  format: sort
  groups:
    Independent:
    - A coin picks their page, they own a dog
    - A coin picks their page, they’re over 30
    Linked:
    - They have a garden, they own a spade
    - They’re over 30, they have children
  replies:
  - piece: A coin picks their page, they own a dog
    note: The coin doesn’t know about the dog.
  - piece: They’re over 30, they have children
    note: Children are much more common over 30 than under.
  prompt: Two things about one visitor. Does knowing one change the chance of the other?
  reference_answer: If knowing one changes the chance of the other, they’re linked. If not, they’re independent,
    and you may multiply.
  difficulty: 2
- key: multiply-or-not-2
  concept: independent-events
  kind: check
  dimension: application
  format: sort
  groups:
    Independent:
    - Your dice shows a 6, it’s a Monday
    - A coin lands on heads, your bus is late
    Linked:
    - It’s a holiday, the bus is empty
    - It’s hot, the shop sells out of ice cream
  replies:
  - piece: It’s a holiday, the bus is empty
    note: Nobody rides to work on a holiday.
  - piece: Your dice shows a 6, it’s a Monday
    note: The dice has no calendar.
  prompt: Two things on one day. Does knowing one change the chance of the other?
  reference_answer: If knowing one changes the chance of the other, they’re linked. If not, they’re independent,
    and you may multiply.
  difficulty: 2
  case_of: multiply-or-not
- key: multiply-or-not-3
  concept: independent-events
  kind: check
  dimension: application
  format: sort
  groups:
    Independent:
    - It was sold on a Tuesday, a coin gave it a red label
    - Its pot is number 7, a coin picked it for the test
    Linked:
    - It stands in the sun, its soil is dry
    - It’s a cactus, it gets little water
  replies:
  - piece: It stands in the sun, its soil is dry
    note: Sun dries the soil.
  - piece: It’s a cactus, it gets little water
    note: People water a cactus less.
  prompt: Two things about one plant. Does knowing one change the chance of the other?
  reference_answer: If knowing one changes the chance of the other, they’re linked. If not, they’re independent,
    and you may multiply.
  difficulty: 2
  case_of: multiply-or-not
- key: the-next-two
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Independent: multiply for “both”.'
  - One result doesn’t change the next.
  - 'At least one: add, and take “both” off once.'
  - 'Smaller case: two coins. Both heads: half of 50%, so 25%. After one head, the next is still 50%.'
  parts:
  - kind: number
    ask: Chance that the next two both do, in %?
    right: 4
    reply: 20% of 20% is 4%.
    slips:
    - t: 40
      note: That adds. For “both”, take a share of a share.
    - t: 400
      note: 'Two percentages multiplied: divide by 100 once more.'
    - t: 20
      note: That’s the chance for one of them.
  - kind: number
    ask: The first one just signed up. Chance for the second now, in %?
    right: 20
    reply: Still 20%. They don’t know about each other.
    slips:
    - t: 4
      note: That was the chance for both, before you knew the first.
    - t: 80
      note: That’s the chance that it doesn’t.
    - t: 40
      note: The first one doesn’t push the second.
  - kind: number
    ask: Chance that at least one of two does, in %?
    right: 36
    reply: 20 + 20 − 4 = 36.
    slips:
    - t: 40
      note: The case where both do is in there twice.
    - t: 4
      note: That’s both. At least one is easier to get.
    - t: 96
      note: That’s everything except both.
  prompt: Each visitor signs up with a chance of 20%, whatever the others do.
  reference_answer: 'Both: 20% of 20% is 4%. After one, the chance for the next is still 20%. At least one: 20 +
    20 − 4 = 36%.'
  difficulty: 2
- key: the-next-two-2
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Independent: multiply for “both”.'
  - One result doesn’t change the next.
  - 'At least one: add, and take “both” off once.'
  - 'Smaller case: two coins. Both heads: half of 50%, so 25%. After one head, the next is still 50%.'
  parts:
  - kind: number
    ask: Chance that the next two both do, in %?
    right: 25
    reply: 50% of 50% is 25%.
    slips:
    - t: 100
      note: That adds. For “both”, take a share of a share.
    - t: 2500
      note: 'Two percentages multiplied: divide by 100 once more.'
    - t: 50
      note: That’s the chance for one of them.
  - kind: number
    ask: The first one got page B. Chance for the second now, in %?
    right: 50
    reply: Still 50%. They don’t know about each other.
    slips:
    - t: 25
      note: That was the chance for both, before you knew the first.
    - t: 100
      note: The first one doesn’t push the second.
  - kind: number
    ask: Chance that at least one of two does, in %?
    right: 75
    reply: 50 + 50 − 25 = 75.
    slips:
    - t: 100
      note: The case where both do is in there twice.
    - t: 25
      note: That’s both. At least one is easier to get.
  prompt: Each visitor gets page B with a chance of 50%, whatever the others do.
  reference_answer: 'Both: 50% of 50% is 25%. After one, the chance for the next is still 50%. At least one: 50
    + 50 − 25 = 75%.'
  difficulty: 2
  case_of: the-next-two
- key: the-next-two-3
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Independent: multiply for “both”.'
  - One result doesn’t change the next.
  - 'At least one: add, and take “both” off once.'
  - 'Smaller case: two coins. Both heads: half of 50%, so 25%. After one head, the next is still 50%.'
  parts:
  - kind: number
    ask: Chance that the next two both do, in %?
    right: 1
    reply: 10% of 10% is 1%.
    slips:
    - t: 20
      note: That adds. For “both”, take a share of a share.
    - t: 100
      note: 'Two percentages multiplied: divide by 100 once more.'
    - t: 10
      note: That’s the chance for one of them.
  - kind: number
    ask: The first one was opened. Chance for the second now, in %?
    right: 10
    reply: Still 10%. They don’t know about each other.
    slips:
    - t: 1
      note: That was the chance for both, before you knew the first.
    - t: 90
      note: That’s the chance that it doesn’t.
    - t: 20
      note: The first one doesn’t push the second.
  - kind: number
    ask: Chance that at least one of two does, in %?
    right: 19
    reply: 10 + 10 − 1 = 19.
    slips:
    - t: 20
      note: The case where both do is in there twice.
    - t: 1
      note: That’s both. At least one is easier to get.
    - t: 99
      note: That’s everything except both.
  prompt: Each message gets opened with a chance of 10%, whatever the others do.
  reference_answer: 'Both: 10% of 10% is 1%. After one, the chance for the next is still 10%. At least one: 10 +
    10 − 1 = 19%.'
  difficulty: 2
  case_of: the-next-two
- key: more-often-than-chance
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn one of them into a share of all days.
  - Take that share of the other one’s days.
  - Look for one thing that hits both.
  - 'Smaller case: in 100 days, two things happen on 10 days each. Separately, both would fall on 10 × 10 ÷ 100
    = 1 day.'
  parts:
  - kind: number
    ask: If they had nothing to do with each other, on how many days would you expect both?
    right: 2
    reply: 5% of 40 days is 2.
    slips:
    - t: 20
      note: That’s what happened. What would multiplying say?
    - t: 70
      note: That’s how often at least one of them happens.
    - t: 90
      note: That adds. For “both”, take a share of a share.
  - kind: number
    ask: How many times as often did it really happen?
    right: 10
    reply: 20 ÷ 2 = 10.
    slips:
    - t: 18
      note: That’s how many days more. Divide instead.
    - t: 2
      note: That’s the number of days you’d expect.
  - kind: choice
    ask: What could be behind it?
    right:
    - Some days, everybody buys roses
    wrong:
    - t: One shop sells its roses to the other
      note: Then one would be full when the other is empty.
    - t: Pure chance
      note: Chance gives about 2 such days, not 20.
    reply: On Valentine’s Day or Mother’s Day, both run out.
  prompt: Two flower shops share a street. In 1,000 days, one sold out of roses on 50 days, the other on 40. On
    20 days, both did.
  reference_answer: Independent would mean 50 × 40 ÷ 1,000 = 2 days. It was 20, 10 times as often. On Valentine’s
    Day or Mother’s Day, both run out.
  difficulty: 2
- key: more-often-than-chance-2
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn one of them into a share of all days.
  - Take that share of the other one’s days.
  - Look for one thing that hits both.
  - 'Smaller case: in 100 days, two things happen on 10 days each. Separately, both would fall on 10 × 10 ÷ 100
    = 1 day.'
  parts:
  - kind: number
    ask: If they had nothing to do with each other, on how many days would you expect both?
    right: 2
    reply: 10% of 20 days is 2.
    slips:
    - t: 10
      note: That’s what happened. What would multiplying say?
    - t: 30
      note: That’s how often at least one of them happens.
    - t: 40
      note: That adds. For “both”, take a share of a share.
  - kind: number
    ask: How many times as often did it really happen?
    right: 5
    reply: 10 ÷ 2 = 5.
    slips:
    - t: 8
      note: That’s how many days more. Divide instead.
    - t: 2
      note: That’s the number of days you’d expect.
  - kind: choice
    ask: What could be behind it?
    right:
    - They play the same late online game
    wrong:
    - t: Ana’s yawning keeps waking Bo up in class
      note: Then they’d sleep on different days.
    - t: Pure chance
      note: Chance gives about 2 such days, not 10.
    reply: One late match makes two tired students.
  prompt: In 200 school days, Ana fell asleep in class on 20 days and Bo on 20. On 10 days, both did.
  reference_answer: Independent would mean 20 × 20 ÷ 200 = 2 days. It was 10, 5 times as often. One late match makes
    two tired students.
  difficulty: 2
  case_of: more-often-than-chance
- key: more-often-than-chance-3
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn one of them into a share of all days.
  - Take that share of the other one’s days.
  - Look for one thing that hits both.
  - 'Smaller case: in 100 days, two things happen on 10 days each. Separately, both would fall on 10 × 10 ÷ 100
    = 1 day.'
  parts:
  - kind: number
    ask: If they had nothing to do with each other, on how many days would you expect both?
    right: 2
    reply: 10% of 20 days is 2.
    slips:
    - t: 8
      note: That’s what happened. What would multiplying say?
    - t: 62
      note: That’s how often at least one of them happens.
    - t: 70
      note: That adds. For “both”, take a share of a share.
  - kind: number
    ask: How many times as often did it really happen?
    right: 4
    reply: 8 ÷ 2 = 4.
    slips:
    - t: 6
      note: That’s how many days more. Divide instead.
    - t: 2
      note: That’s the number of days you’d expect.
  - kind: choice
    ask: What could be behind it?
    right:
    - Somebody slammed the fridge door
    wrong:
    - t: One magnet was holding the other one up
      note: Nothing in the story says that they touch.
    - t: Pure chance
      note: Chance gives about 2 such days, not 8.
    reply: One bang shakes both.
  prompt: 'In 500 days, two magnets on your fridge fell off: one on 50 days, the other on 20. On 8 days, both did.'
  reference_answer: Independent would mean 50 × 20 ÷ 500 = 2 days. It was 8, 4 times as often. One bang shakes both.
  difficulty: 2
  case_of: more-often-than-chance
- key: two-that-dont-fail-together
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - For each pair, name one thing that stops both.
  - If you find one, they share a cause.
  - Pick the pair where you find none.
  - 'Smaller case: two lamps on one plug share the plug. A lamp and a candle don’t.'
  parts:
  - kind: choice
    ask: Which pair do you take?
    right:
    - A push message and a letter
    wrong:
    - t: Two push messages to one phone
      note: If the phone is off, both are lost.
    - t: A push message and a text to one phone
      note: Different messages, one phone. If it’s off, both are lost.
    reply: A phone that’s off doesn’t stop a letter.
  - kind: choice
    ask: Why can’t you multiply the chances for the other pairs?
    right:
    - One phone can stop both messages
    wrong:
    - t: The messages say the same thing
      note: The words don’t matter. What can stop them does.
    - t: Two messages are always independent
      note: Not if they arrive on the same phone.
    reply: The phone is the shared cause.
  prompt: You want to reach a user even if one message gets lost. Choose two messages.
  reference_answer: 'Two messages to one phone share a cause: if it’s off, both are lost. A letter goes another
    way.'
  difficulty: 2
- key: two-that-dont-fail-together-2
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - For each pair, name one thing that stops both.
  - If you find one, they share a cause.
  - Pick the pair where you find none.
  - 'Smaller case: two lamps on one plug share the plug. A lamp and a candle don’t.'
  parts:
  - kind: choice
    ask: Which pair do you take?
    right:
    - Your neighbor and your cousin from across town
    wrong:
    - t: Two brothers who share a car, both free on Saturday
      note: If the car breaks down, neither comes.
    - t: Two players from one team
      note: If there’s a match on Saturday, neither comes.
    reply: Nothing obvious keeps both away at once.
  - kind: choice
    ask: Why can’t you multiply the chances for the other pairs?
    right:
    - One thing can keep both away
    wrong:
    - t: They know each other
      note: Knowing each other isn’t enough. What could stop both?
    - t: Two people never come together
      note: They could. The trouble is that they stay away together.
    reply: 'One car, one match: one cause, two missing helpers.'
  prompt: You need two helpers for Saturday, and hope that at least one turns up. Choose two people.
  reference_answer: The brothers share a car and the players share a match. One cause would keep both away.
  difficulty: 2
  case_of: two-that-dont-fail-together
- key: two-that-dont-fail-together-3
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - For each pair, name one thing that stops both.
  - If you find one, they share a cause.
  - Pick the pair where you find none.
  - 'Smaller case: two lamps on one plug share the plug. A lamp and a candle don’t.'
  parts:
  - kind: choice
    ask: Which pair do you take?
    right:
    - Your laptop and a server in another city
    wrong:
    - t: Two folders on one laptop
      note: If the laptop is stolen, both are gone.
    - t: Your laptop and a USB stick that stays in its bag
      note: A lost bag takes both.
    reply: A thief in your room doesn’t reach the other city.
  - kind: choice
    ask: Why can’t you multiply the chances for the other pairs?
    right:
    - One accident can take both copies
    wrong:
    - t: Two copies are always enough
      note: Not if they’re lost together.
    - t: The copies have exactly the same content
      note: They should be. It matters where they are.
    reply: 'One bag or one laptop: one cause, both copies.'
  prompt: You keep two copies of your photos, in case one is lost. Choose two places.
  reference_answer: Two copies in one place share every accident that happens there.
  difficulty: 2
  case_of: two-that-dont-fail-together
- key: the-weakest-line
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  code:
  - 1 in 5 July days here is stormy
  - so Saturday is stormy with 20%
  - and Sunday is stormy with 20%
  - so both are stormy with 4%
  solved:
  - Which lines were counted, and which one was worked out?
  - Multiplying needs two things that don’t move each other.
  - 'Smaller case: “A coin shows heads 50%. So two coins both show heads 25%.” That holds only because one coin
    doesn’t move the other.'
  parts:
  - kind: line
    ask: Tap the line with the least support.
    right: 4
    miss: The first lines are counts. Which one multiplies, and may it?
    reply: It multiplies two days that share their weather.
    isLog: true
  - kind: choice
    ask: What would you ask for?
    right:
    - How often a stormy Saturday is followed by a stormy Sunday
    wrong:
    - t: How many July days were counted
      note: Useful, but it doesn’t say whether the two days are linked.
    - t: How stormy August is
      note: The trip is in July.
    reply: One storm often lasts for two days.
  - kind: number
    ask: 60% of stormy Saturdays are followed by a stormy Sunday. Share of weekends with two stormy days, in %?
    right: 12
    reply: '60% of 20% is 12%: three times what the plan said.'
    slips:
    - t: 4
      note: That’s the plan’s number. Now you know the share after a stormy Saturday.
    - t: 60
      note: That’s only after a stormy Saturday. How often is there one?
    - t: 80
      note: Two steps that follow each other are multiplied.
  prompt: An AI wrote this plan for a boat trip. Check it before anybody books.
  reference_answer: Storms last, so the days are linked. 60% of 20% is 12%, not 4%.
  difficulty: 3
- key: the-weakest-line-2
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  code:
  - 100 customers came on Friday
  - 30 of them bought an umbrella
  - 20 of them bought a coat
  - so 6 of them bought both
  solved:
  - Which lines were counted, and which one was worked out?
  - Multiplying needs two things that don’t move each other.
  - 'Smaller case: “A coin shows heads 50%. So two coins both show heads 25%.” That holds only because one coin
    doesn’t move the other.'
  parts:
  - kind: line
    ask: Tap the line with the least support.
    right: 4
    miss: Three lines could come from a till. Which one was worked out?
    reply: 30% of 20 is 6, but only if coats and umbrellas have nothing to do with each other.
    isLog: true
  - kind: choice
    ask: What would you ask for?
    right:
    - How many coat buyers bought an umbrella, too
    wrong:
    - t: How much an umbrella costs
      note: The price doesn’t say who bought both.
    - t: How many people came on Saturday
      note: That’s another crowd.
    reply: On a rainy Friday, people buy both.
  - kind: number
    ask: The till says that 75% of the 20 coat buyers bought an umbrella, too. How many people bought both?
    right: 15
    reply: 75% of 20 is 15, not 6.
    slips:
    - t: 6
      note: That’s the guess from multiplying. Use the till.
    - t: 75
      note: That’s the share. Take it of 20.
    - t: 50
      note: That’s everybody who bought one or the other, and some twice.
  prompt: An AI wrote this for a shop that wants to sell umbrellas with coats.
  reference_answer: Rain sells both, so they’re linked. 75% of 20 coat buyers is 15.
  difficulty: 3
  case_of: the-weakest-line
- key: the-weakest-line-3
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  code:
  - 40% of users have a balcony
  - 25% of users grow tomatoes
  - so 10% have both
  - each number is from this month
  solved:
  - Which lines were counted, and which one was worked out?
  - Multiplying needs two things that don’t move each other.
  - 'Smaller case: “A coin shows heads 50%. So two coins both show heads 25%.” That holds only because one coin
    doesn’t move the other.'
  parts:
  - kind: line
    ask: Tap the line with the least support.
    right: 3
    miss: Two lines are counts, and one is a date. Which one multiplies?
    reply: Who has a balcony can grow tomatoes more easily, so you can’t just multiply.
    isLog: true
  - kind: choice
    ask: What would you ask for?
    right:
    - What share of balcony owners grows tomatoes
    wrong:
    - t: How many tomatoes each one gets
      note: That’s about plants, not about people who have both.
    - t: How many users the app has
      note: Percentages work for any number of users.
    reply: If it’s 25% there, too, the line is right after all.
  - kind: number
    ask: Of balcony owners, 50% grow tomatoes. What share of all users has both, in %?
    right: 20
    reply: 50% of 40% is 20%, twice as many.
    slips:
    - t: 10
      note: That’s what multiplying the two shares of everybody says.
    - t: 50
      note: That’s the share of balcony owners. They’re 40% of all users.
    - t: 90
      note: “Both” is a share of a share, so don’t add.
  prompt: An AI wrote this about your app’s users.
  reference_answer: A balcony makes tomatoes likelier. 50% of 40% is 20%, not 10%.
  difficulty: 3
  case_of: the-weakest-line
- key: independent-recall-1
  concept: independent-events
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: 2% would be right if garden owners bought seeds {{as often as}} everybody else. They probably buy {{more}},
    so more than 2% do both. {{Count}} them instead.
  decoys:
  - less often than
  - fewer
  - Multiply
  prompt: '20% of users have a garden, and 10% buy seeds. Somebody says: “So 2% do both.” Finish your answer.'
  reference_answer: Multiplying needs independence, and garden owners probably buy more seeds.
  difficulty: 1
- key: independent-recall-2
  concept: independent-events
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 20
  tolerance: 0
  unit: '%'
  prompt: 'A coin picks the page: 50% see page B. 40% of visitors are students. What share sees page B and is a
    student, in %?'
  reference_answer: 'The coin doesn’t know who is a student: 50% of 40% is 20%.'
  difficulty: 1
- key: independent-apply-1
  concept: independent-events
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 9
  tolerance: 0
  unit: '%'
  prompt: 70% of your users water on Sundays. 30% have a balcony. The two are independent. What share has a balcony
    and doesn’t water on Sundays, in %?
  reference_answer: 30% don’t water on Sundays. 30% of 30% is 9%.
  difficulty: 2
- key: independent-distinguish-1
  concept: independent-events
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    No difference:
    - 10 do both
    Page B helped:
    - 16 do both
    Page B hurt:
    - 4 do both
  replies:
  - piece: 4 do both
    note: Then 4 came from page B, and 16 from page A.
  prompt: Of 100 visitors, 50 see page B and 20 sign up. Which count of “both” means that the page made no difference?
  reference_answer: 'No difference: half of the sign-ups come from page B, so 10.'
  difficulty: 3
- key: independent-transfer-1
  concept: independent-events
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The next one is as likely as ever to go in
    correct: true
  - text: They’re due, so it’s likelier to go in
    note: The ball doesn’t keep count.
  - text: They’re cold, so it’s likelier to miss
    note: That would mean that the throws are linked. The question says they aren’t.
  prompt: A basketball player scores 50% of free throws, each one independent of the last. They’ve missed three
    in a row. What now?
  reference_answer: The next throw still goes in with a chance of 50%.
  difficulty: 3
- key: cause-recall-1
  concept: shared-cause
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: Separate lamps would both be dark on about {{1}} night. It was 9, so look for {{one cause}} behind both,
    such as a {{shared fuse}}.
  decoys:
  - '19'
  - two causes
  - weak bulb
  prompt: Two lamps each fail on 10 of 100 nights. Both were dark on 9 nights. What do you tell the owner?
  reference_answer: Separate lamps would both fail on about 1 night. 9 points to one cause behind both.
  difficulty: 1
- key: cause-recall-2
  concept: shared-cause
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 10
  tolerance: 0
  unit: '%'
  prompt: Two friends each miss school on 10% of days, always because of the same late train. On what share of days
    do both miss school, in %?
  reference_answer: One train keeps both away. It’s the same 10%, not 1%.
  difficulty: 1
- key: cause-apply-1
  concept: shared-cause
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15
  tolerance: 0
  unit: days
  prompt: Two shops in one street each close on 30 of 300 days. For half of those days, the whole street is closed.
    On how many days, at the least, are both closed?
  reference_answer: On the 15 days when the street is closed, both are shut. Multiplying would say 3.
  difficulty: 2
- key: cause-distinguish-1
  concept: shared-cause
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    One event is enough:
    - Two lamps on one cable
    - Two flights from one foggy airport
    It takes two:
    - A lamp in Lima, a lamp in Oslo
    - A flat tire, a lost phone charger
  replies:
  - piece: Two lamps on one cable
    note: Cut the cable, and both go dark.
  - piece: A lamp in Lima, a lamp in Oslo
    note: They share no cable, no power plant and no storm.
  prompt: For which pairs can one single event take out both?
  reference_answer: Look for one thing that both depend on.
  difficulty: 3
- key: cause-transfer-1
  concept: shared-cause
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Sunny days bring more of both
    correct: true
  - text: Ice cream makes skin sensitive
    note: Nothing suggests that. Look for one thing behind both.
  - text: It’s a coincidence
    note: It happens every summer. That’s too often for chance.
  prompt: Ice cream sales and sunburns rise on the same days. What explains that best?
  reference_answer: Hot, sunny days bring both. Neither causes the other.
  difficulty: 3
- key: independent-connect-1
  concept: independent-events
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - 'read = 40   # percent'
  - both = read + read / 100
  - either = read + read - both
  - print(either)
  wrong: 1
  fix: both = read * read / 100
  decoys:
  - both = read * 2
  - both = read / 2
  replies:
  - piece: both = read * 2
    note: That’s adding again. “Both” is a share of a share.
  prompt: 'Each of two independent messages is read with a chance of 40%. The code should print the chance that
    at least one is read: 64. Fix the wrong line.'
  reference_answer: 'Add the two, and take “both” off once: 40 + 40 − 16 = 64.'
  difficulty: 3
---

## Does one know about the other? {#independent}
<!-- locator: Idea 1 -->
<!-- concept: independent-events -->
<!-- short -->

To multiply last time, you needed the share among those who had already clicked. Sometimes the share of everybody works just as well.

<!-- figure: 1 -->

### Who owns the dogs?
Half of the visitors see page B. 20 of the 100 own a dog.

<!-- figure: 2 -->

### What the coin doesn’t know
Back to your guess.

<!-- figure: 3 -->

<!-- task: the-same-on-both-sides -->

<!-- task: multiply-or-not -->

<!-- task: the-next-two -->

## Two late people, one bus {#cause}
<!-- locator: Idea 2 -->
<!-- concept: shared-cause -->
<!-- short -->

### A hundred mornings
Each of two colleagues is late on 20 of 100 mornings. Every mark is one morning.

<!-- figure: 1 -->

### The plan that multiplied
Somebody has to open the office at 8.

<!-- figure: 2 -->

<!-- task: more-often-than-chance -->

<!-- task: two-that-dont-fail-together -->

## May you multiply here? {#together}
<!-- locator: Idea 3 -->
<!-- concept: independent-events -->
<!-- short -->

### Three of ten, four of ten
10 visitors come by phone, and 3 sign up. 10 come by computer, and 4 sign up.

<!-- figure: 4 -->

### Check the plan
<!-- task: the-weakest-line -->

### Tell a friend
Independent means that knowing one tells you nothing about the other. Then you multiply. But first, look for one cause behind both.

Next puzzle: most things **are** linked. So how does the chance change once you know something?

## When you can multiply {#full-independent}
<!-- locator: Full text -->

Two events are **independent** if knowing one doesn’t change the chance of the other. If a coin decides which page a visitor sees, then dog owners are just as common on both pages. 50% see page B and 20% own a dog, so 50% of 20% do both: 10%.

To check, compare the two groups. If 25% of phone users sign up, and 25% of everybody else, the phone tells you nothing. If it’s 35% against 10%, they’re linked, and multiplying the two overall shares gives a wrong answer.

Independent things have no memory. After four sign-ups in a row, the next visitor signs up with the same chance as before.

## One cause behind two events {#full-cause}
<!-- locator: Full text -->

Two colleagues are each late on 20% of mornings. If they had nothing in common, both would be late on 4% of mornings. If they ride the same bus, and only the bus makes them late, it’s 20%: five times as often.

A **shared cause** makes things happen together more often than multiplying says. So before you multiply, ask: what one thing could bring both?

## Where it stops working {#full-limits}
<!-- locator: Full text -->

Independence is about chances, not about one small count. Even if the phone makes no difference, 10 visitors won’t give you exactly the same share as 10 others. Small counts jump around by luck. How much they jump, and when a gap is too big for luck, comes later in this pathway.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Independent and mutually exclusive events](https://openstax.org/books/introductory-statistics-2e/pages/3-2-independent-and-mutually-exclusive-events) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Introduction to Probability](https://stat110.hsites.harvard.edu/) by Joe Blitzstein, a free course from Harvard with videos and problems.
