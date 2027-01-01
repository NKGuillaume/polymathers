---
slug: checkpoint-weather-forecast
title: 'Checkpoint: A weather forecast'
objectives:
- Choose the right idea when nobody names it
- Work out chances by hand, from counts
- Say what a sign is worth, and what it isn’t
concepts:
- adding-chances
- multiplying-chances
- independent-events
- shared-cause
- conditional-probability
- reversed-conditional
- bayes-rule
- base-rates
- updating-on-clues
- linked-clues
- claim-and-evidence
exercises:
- key: the-dry-weekend
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - How often is there any rain at all?
  - The sum is too large by the overlap.
  - 'Only Sunday: take the overlap off Sunday.'
  - 'Smaller case: rain on 5 of 10 Saturdays and 4 Sundays, both on 2. Any rain: 5 + 4 − 2 = 7.'
  parts:
  - kind: number
    ask: Chance of rain on both days, in %?
    right: 25
    reply: 65% have some rain, and 50 + 40 is 25 too many.
    slips:
    - t: 65
      note: That’s rain on at least one day.
    - t: 90
      note: That’s the sum. It counts the doubly wet weekends twice.
    - t: 55
      note: Take away the weekends with some rain, not the dry ones.
  - kind: number
    ask: Chance that Sunday is the only wet day, in %?
    right: 15
    reply: 40 − 25 = 15.
    slips:
    - t: 40
      note: That includes the weekends when it rains on both days.
    - t: 25
      note: That’s Saturday only.
  prompt: 'Saturday: rain with 50%. Sunday: rain with 40%. The whole weekend stays dry with 35%.'
  reference_answer: 'Some rain: 100 − 35 = 65%. 50 + 40 − 65 = 25% for both days, so 15% for Sunday only.'
  difficulty: 2
- key: the-dry-weekend-2
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - How often is there any rain at all?
  - The sum is too large by the overlap.
  - 'Only Sunday: take the overlap off Sunday.'
  - 'Smaller case: rain on 5 of 10 Saturdays and 4 Sundays, both on 2. Any rain: 5 + 4 − 2 = 7.'
  parts:
  - kind: number
    ask: Chance of rain on both days, in %?
    right: 20
    reply: 70% have some rain, and 60 + 30 is 20 too many.
    slips:
    - t: 70
      note: That’s rain on at least one day.
    - t: 90
      note: That’s the sum. It counts the doubly wet weekends twice.
    - t: 60
      note: Take away the weekends with some rain, not the dry ones.
  - kind: number
    ask: Chance that Sunday is the only wet day, in %?
    right: 10
    reply: 30 − 20 = 10.
    slips:
    - t: 30
      note: That includes the weekends when it rains on both days.
    - t: 40
      note: That’s Saturday only.
  prompt: 'Saturday: rain with 60%. Sunday: rain with 30%. The whole weekend stays dry with 30%.'
  reference_answer: 'Some rain: 100 − 30 = 70%. 60 + 30 − 70 = 20% for both days, so 10% for Sunday only.'
  difficulty: 2
  case_of: the-dry-weekend
- key: the-dry-weekend-3
  concept: adding-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - How often is there any rain at all?
  - The sum is too large by the overlap.
  - 'Only Sunday: take the overlap off Sunday.'
  - 'Smaller case: rain on 5 of 10 Saturdays and 4 Sundays, both on 2. Any rain: 5 + 4 − 2 = 7.'
  parts:
  - kind: number
    ask: Chance of rain on both days, in %?
    right: 20
    reply: 60% have some rain, and 45 + 35 is 20 too many.
    slips:
    - t: 60
      note: That’s rain on at least one day.
    - t: 80
      note: That’s the sum. It counts the doubly wet weekends twice.
    - t: 40
      note: Take away the weekends with some rain, not the dry ones.
  - kind: number
    ask: Chance that Sunday is the only wet day, in %?
    right: 15
    reply: 35 − 20 = 15.
    slips:
    - t: 35
      note: That includes the weekends when it rains on both days.
    - t: 25
      note: That’s Saturday only.
  prompt: 'Saturday: rain with 45%. Sunday: rain with 35%. The whole weekend stays dry with 40%.'
  reference_answer: 'Some rain: 100 − 40 = 60%. 45 + 35 − 60 = 20% for both days, so 15% for Sunday only.'
  difficulty: 2
  case_of: the-dry-weekend
- key: after-a-cloudy-morning
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Count 100 days and split them.
  - Each rainy day began clear or cloudy.
  - Divide by the cloudy mornings.
  - 'Smaller case: 6 of 10 mornings are cloudy, and 3 of these days get rain. 3 of 6 is 50%.'
  parts:
  - kind: number
    ask: Of 100 days, how many start clear and still get rain?
    right: 4
    reply: 10% of 40 is 4.
    slips:
    - t: 10
      note: That’s the share. Only 40 days start clear.
    - t: 40
      note: That’s all the clear mornings.
  - kind: number
    ask: So with what chance does it rain after a cloudy morning, in %?
    right: 50
    reply: 34 − 4 = 30 days, out of 60.
    slips:
    - t: 30
      note: That’s how many days. What share of the 60 cloudy ones is it?
    - t: 24
      note: These two are shares of different groups. Count days.
    - t: 34
      note: That’s the share of all days.
  prompt: 60% of mornings start with clouds. After a clear morning it rains with 10%. Over the year, 34% of days
    have rain.
  reference_answer: '10% of 40 clear mornings is 4. The other 30 rainy days began with clouds: 30 of 60 is 50%.'
  difficulty: 2
- key: after-a-cloudy-morning-2
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Count 100 days and split them.
  - Each rainy day began clear or cloudy.
  - Divide by the cloudy mornings.
  - 'Smaller case: 6 of 10 mornings are cloudy, and 3 of these days get rain. 3 of 6 is 50%.'
  parts:
  - kind: number
    ask: Of 100 days, how many start clear and still get rain?
    right: 6
    reply: 20% of 30 is 6.
    slips:
    - t: 20
      note: That’s the share. Only 30 days start clear.
    - t: 30
      note: That’s all the clear mornings.
  - kind: number
    ask: So with what chance does it rain after a cloudy morning, in %?
    right: 60
    reply: 48 − 6 = 42 days, out of 70.
    slips:
    - t: 42
      note: That’s how many days. What share of the 70 cloudy ones is it?
    - t: 28
      note: These two are shares of different groups. Count days.
    - t: 48
      note: That’s the share of all days.
  prompt: 70% of mornings start with clouds. After a clear morning it rains with 20%. Over the year, 48% of days
    have rain.
  reference_answer: '20% of 30 clear mornings is 6. The other 42 rainy days began with clouds: 42 of 70 is 60%.'
  difficulty: 2
  case_of: after-a-cloudy-morning
- key: after-a-cloudy-morning-3
  concept: multiplying-chances
  kind: check
  dimension: application
  format: steps
  solved:
  - Count 100 days and split them.
  - Each rainy day began clear or cloudy.
  - Divide by the cloudy mornings.
  - 'Smaller case: 6 of 10 mornings are cloudy, and 3 of these days get rain. 3 of 6 is 50%.'
  parts:
  - kind: number
    ask: Of 100 days, how many start clear and still get rain?
    right: 15
    reply: 20% of 75 is 15.
    slips:
    - t: 20
      note: That’s the share. Only 75 days start clear.
    - t: 75
      note: That’s all the clear mornings.
  - kind: number
    ask: So with what chance does it rain after a cloudy morning, in %?
    right: 80
    reply: 35 − 15 = 20 days, out of 25.
    slips:
    - t: 20
      note: That’s how many days. What share of the 25 cloudy ones is it?
    - t: 15
      note: These two are shares of different groups. Count days.
    - t: 35
      note: That’s the share of all days.
  prompt: 25% of mornings start with clouds. After a clear morning it rains with 20%. Over the year, 35% of days
    have rain.
  reference_answer: '20% of 75 clear mornings is 15. The other 20 rainy days began with clouds: 20 of 25 is 80%.'
  difficulty: 2
  case_of: after-a-cloudy-morning
- key: two-towns
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - First find out how many days were wet somewhere.
  - 'Then: what would a share of a share be?'
  - Equal means that one town tells you nothing about the other.
  - 'Smaller case: of 10 days, 5 are wet in A, 4 in B, 7 in at least one. Both: 5 + 4 − 7 = 2, and half of 4 is
    2 as well.'
  parts:
  - kind: number
    ask: On how many days was it wet in both?
    right: 20
    reply: 80 + 50 − 110 = 20.
    slips:
    - t: 110
      note: That’s wet in at least one.
    - t: 130
      note: Days that were wet in both are in there twice.
  - kind: number
    ask: On how many would you expect that, if the towns had nothing in common?
    right: 20
    reply: 40% of 50 is 20.
    slips:
    - t: 130
      note: For “both”, take a share of a share.
  - kind: choice
    ask: So what about the two towns?
    right:
    - They seem independent
    wrong:
    - t: They’re linked
      note: Compare the two numbers you worked out.
    reply: Exactly what multiplying says.
    inOrder:
    - They seem independent
    - They’re linked
  prompt: Two towns, an ocean apart. Of 200 days, 80 were wet in the first, 50 in the second, and 90 were dry in
    both.
  reference_answer: 200 − 90 = 110 days had rain somewhere, so both were wet on 20. Independent towns would give
    80 × 50 ÷ 200 = 20.
  difficulty: 2
- key: two-towns-2
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - First find out how many days were wet somewhere.
  - 'Then: what would a share of a share be?'
  - Equal means that one town tells you nothing about the other.
  - 'Smaller case: of 10 days, 5 are wet in A, 4 in B, 7 in at least one. Both: 5 + 4 − 7 = 2, and half of 4 is
    2 as well.'
  parts:
  - kind: number
    ask: On how many days was it wet in both?
    right: 20
    reply: 40 + 30 − 50 = 20.
    slips:
    - t: 50
      note: That’s wet in at least one.
    - t: 70
      note: Days that were wet in both are in there twice.
  - kind: number
    ask: On how many would you expect that, if the towns had nothing in common?
    right: 12
    reply: 40% of 30 is 12.
    slips:
    - t: 20
      note: That’s what happened. What would multiplying say?
    - t: 70
      note: For “both”, take a share of a share.
  - kind: choice
    ask: So what about the two towns?
    right:
    - They’re linked
    wrong:
    - t: They seem independent
      note: Compare the two numbers you worked out.
    reply: Far more often than multiplying says.
    inOrder:
    - They seem independent
    - They’re linked
  prompt: Two towns on one river. Of 100 days, 40 were wet in the first, 30 in the second, and 50 were dry in both.
  reference_answer: 100 − 50 = 50 days had rain somewhere, so both were wet on 20. Independent towns would give
    40 × 30 ÷ 100 = 12.
  difficulty: 2
  case_of: two-towns
- key: two-towns-3
  concept: independent-events
  kind: check
  dimension: application
  format: steps
  solved:
  - First find out how many days were wet somewhere.
  - 'Then: what would a share of a share be?'
  - Equal means that one town tells you nothing about the other.
  - 'Smaller case: of 10 days, 5 are wet in A, 4 in B, 7 in at least one. Both: 5 + 4 − 7 = 2, and half of 4 is
    2 as well.'
  parts:
  - kind: number
    ask: On how many days was it wet in both?
    right: 20
    reply: 100 + 80 − 160 = 20.
    slips:
    - t: 160
      note: That’s wet in at least one.
    - t: 180
      note: Days that were wet in both are in there twice.
  - kind: number
    ask: On how many would you expect that, if the towns had nothing in common?
    right: 20
    reply: 25% of 80 is 20.
    slips:
    - t: 180
      note: For “both”, take a share of a share.
  - kind: choice
    ask: So what about the two towns?
    right:
    - They seem independent
    wrong:
    - t: They’re linked
      note: Compare the two numbers you worked out.
    reply: Exactly what multiplying says.
    inOrder:
    - They seem independent
    - They’re linked
  prompt: Two towns on two continents. Of 400 days, 100 were wet in the first, 80 in the second, and 240 were dry
    in both.
  reference_answer: 400 − 240 = 160 days had rain somewhere, so both were wet on 20. Independent towns would give
    100 × 80 ÷ 400 = 20.
  difficulty: 2
  case_of: two-towns
- key: rent-two-fields
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - You’re in trouble only when both are wet.
  - How often is that, for each pair?
  - What could make both wet at once?
  - 'Smaller case: two fields by one river flood together. Two fields by two rivers mostly don’t.'
  parts:
  - kind: choice
    ask: Which two do you rent?
    right:
    - Hill and Coast
    wrong:
    - t: Hill and Lake
      note: When one is wet, the other nearly always is, too.
    - t: 'Either pair: each field is wet equally often'
      note: Alone, yes. How often are both wet?
    reply: They’re rarely wet together.
  - kind: number
    ask: On how many of 100 days do you have at least one dry field?
    right: 96
    reply: 100 − 4 = 96.
    slips:
    - t: 80
      note: That’s one field alone.
    - t: 82
      note: That’s the other pair.
    - t: 4
      note: Those are the days when both are wet.
  - kind: choice
    ask: Why does the other pair do so badly?
    right:
    - The same clouds rain on both
    wrong:
    - t: Lake is a wetter place
      note: All three are wet on 20 days.
    - t: Two fields are never better than one
      note: The pair you chose is.
    reply: One cause, two wet fields.
  prompt: Your festival needs a dry field, so you rent two. Hill, Lake and Coast are each wet on 20 of 100 days.
    Hill and Lake are both wet on 18, Hill and Coast on 4.
  reference_answer: 'Hill and Coast: at least one is dry on 100 − 4 = 96 days. Hill and Lake sit under the same
    clouds: only 82.'
  difficulty: 2
- key: rent-two-fields-2
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - You’re in trouble only when both are wet.
  - How often is that, for each pair?
  - What could make both wet at once?
  - 'Smaller case: two fields by one river flood together. Two fields by two rivers mostly don’t.'
  parts:
  - kind: choice
    ask: Which two do you rent?
    right:
    - Hill and Coast
    wrong:
    - t: Hill and Lake
      note: When one is wet, the other nearly always is, too.
    - t: 'Either pair: each field is wet equally often'
      note: Alone, yes. How often are both wet?
    reply: They’re rarely wet together.
  - kind: number
    ask: On how many of 100 days do you have at least one dry field?
    right: 91
    reply: 100 − 9 = 91.
    slips:
    - t: 70
      note: That’s one field alone.
    - t: 75
      note: That’s the other pair.
    - t: 9
      note: Those are the days when both are wet.
  - kind: choice
    ask: Why does the other pair do so badly?
    right:
    - The same clouds rain on both
    wrong:
    - t: Lake is a wetter place
      note: All three are wet on 30 days.
    - t: Two fields are never better than one
      note: The pair you chose is.
    reply: One cause, two wet fields.
  prompt: Your festival needs a dry field, so you rent two. Hill, Lake and Coast are each wet on 30 of 100 days.
    Hill and Lake are both wet on 25, Hill and Coast on 9.
  reference_answer: 'Hill and Coast: at least one is dry on 100 − 9 = 91 days. Hill and Lake sit under the same
    clouds: only 75.'
  difficulty: 2
  case_of: rent-two-fields
- key: rent-two-fields-3
  concept: shared-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - You’re in trouble only when both are wet.
  - How often is that, for each pair?
  - What could make both wet at once?
  - 'Smaller case: two fields by one river flood together. Two fields by two rivers mostly don’t.'
  parts:
  - kind: choice
    ask: Which two do you rent?
    right:
    - Hill and Coast
    wrong:
    - t: Hill and Lake
      note: When one is wet, the other nearly always is, too.
    - t: 'Either pair: each field is wet equally often'
      note: Alone, yes. How often are both wet?
    reply: They’re rarely wet together.
  - kind: number
    ask: On how many of 100 days do you have at least one dry field?
    right: 99
    reply: 100 − 1 = 99.
    slips:
    - t: 90
      note: That’s one field alone.
    - t: 91
      note: That’s the other pair.
    - t: 1
      note: Those are the days when both are wet.
  - kind: choice
    ask: Why does the other pair do so badly?
    right:
    - The same clouds rain on both
    wrong:
    - t: Lake is a wetter place
      note: All three are wet on 10 days.
    - t: Two fields are never better than one
      note: The pair you chose is.
    reply: One cause, two wet fields.
  prompt: Your festival needs a dry field, so you rent two. Hill, Lake and Coast are each wet on 10 of 100 days.
    Hill and Lake are both wet on 9, Hill and Coast on 1.
  reference_answer: 'Hill and Coast: at least one is dry on 100 − 1 = 99 days. Hill and Lake sit under the same
    clouds: only 91.'
  difficulty: 2
  case_of: rent-two-fields
- key: how-good-is-the-forecast
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know already? That’s the group.
  - “Of all rainy days” names another group.
  - 'Rainy days: with a warning and without.'
  - 'Smaller case: 4 warnings, 3 followed by rain, so 75%. 6 rainy days, 3 with a warning: 50%.'
  parts:
  - kind: number
    ask: The forecast says “dry”. Chance that you get wet, in %?
    right: 8
    reply: 4 of 50.
    slips:
    - t: 4
      note: That’s how many days. What share of 50 is it?
    - t: 40
      note: That’s the chance on any day.
    - t: 10
      note: That divides by the rainy days. You know the forecast, not the rain.
  - kind: number
    ask: And what share of all rainy days came without a warning, in %?
    right: 10
    reply: 4 of 36 + 4 = 40.
    slips:
    - t: 8
      note: That divides by the “dry” forecasts. Who is the group now?
    - t: 4
      note: That’s how many days. Divide by all rainy days.
  prompt: You check 100 forecasts. 50 said “rain”, and it rained on 36 of these days. 50 said “dry”, and it rained
    on 4 of them.
  reference_answer: 'Given “dry”: 4 of 50 is 8%. Of the 40 rainy days, 4 came without a warning: 10%.'
  difficulty: 2
- key: how-good-is-the-forecast-2
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know already? That’s the group.
  - “Of all rainy days” names another group.
  - 'Rainy days: with a warning and without.'
  - 'Smaller case: 4 warnings, 3 followed by rain, so 75%. 6 rainy days, 3 with a warning: 50%.'
  parts:
  - kind: number
    ask: The forecast says “dry”. Chance that you get wet, in %?
    right: 5
    reply: 4 of 80.
    slips:
    - t: 4
      note: That’s how many days. What share of 80 is it?
    - t: 20
      note: That divides by the rainy days. You know the forecast, not the rain.
  - kind: number
    ask: And what share of all rainy days came without a warning, in %?
    right: 20
    reply: 4 of 16 + 4 = 20.
    slips:
    - t: 5
      note: That divides by the “dry” forecasts. Who is the group now?
    - t: 4
      note: That’s how many days. Divide by all rainy days.
  prompt: You check 100 forecasts. 20 said “rain”, and it rained on 16 of these days. 80 said “dry”, and it rained
    on 4 of them.
  reference_answer: 'Given “dry”: 4 of 80 is 5%. Of the 20 rainy days, 4 came without a warning: 20%.'
  difficulty: 2
  case_of: how-good-is-the-forecast
- key: how-good-is-the-forecast-3
  concept: conditional-probability
  kind: check
  dimension: application
  format: steps
  solved:
  - What do you know already? That’s the group.
  - “Of all rainy days” names another group.
  - 'Rainy days: with a warning and without.'
  - 'Smaller case: 4 warnings, 3 followed by rain, so 75%. 6 rainy days, 3 with a warning: 50%.'
  parts:
  - kind: number
    ask: The forecast says “dry”. Chance that you get wet, in %?
    right: 10
    reply: 6 of 60.
    slips:
    - t: 6
      note: That’s how many days. What share of 60 is it?
    - t: 40
      note: That’s the chance on any day.
    - t: 15
      note: That divides by the rainy days. You know the forecast, not the rain.
  - kind: number
    ask: And what share of all rainy days came without a warning, in %?
    right: 15
    reply: 6 of 34 + 6 = 40.
    slips:
    - t: 10
      note: That divides by the “dry” forecasts. Who is the group now?
    - t: 6
      note: That’s how many days. Divide by all rainy days.
  prompt: You check 100 forecasts. 40 said “rain”, and it rained on 34 of these days. 60 said “dry”, and it rained
    on 6 of them.
  reference_answer: 'Given “dry”: 6 of 60 is 10%. Of the 40 rainy days, 6 came without a warning: 15%.'
  difficulty: 2
  case_of: how-good-is-the-forecast
- key: my-uncle-and-the-swallows
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - 90% of which days?
  - Count the days that have both.
  - Now divide by the days with the sign.
  - 'Smaller case: on 9 of 10 rainy days birds flew low, and on 27 dry days, too. Rain came after 9 of 36.'
  parts:
  - kind: choice
    ask: What did they mix up?
    right:
    - The rainy days and the days with the sign
    wrong:
    - t: The rainy days and the days that stayed dry
      note: The dry days aren’t mentioned. That’s part of the trouble.
    - t: Percentages and days
      note: The units are fine. The group below isn’t.
    reply: The 90% look at rainy days.
  - kind: number
    ask: What is the chance of rain really, when it happens, in %?
    right: 40
    reply: 18 of 45.
    slips:
    - t: 90
      note: That’s the share of rainy days.
    - t: 18
      note: That’s how many days. Divide by 45.
    - t: 20
      note: That’s any day, without the sign.
  prompt: 'Your uncle says: “On 90% of rainy days, the swallows flew low. So if that happens, rain is 90% sure.”
    Of 100 days, 20 were rainy, and it happened on 45 in all.'
  reference_answer: '90% of 20 rainy days is 18. It happened on 45 days, so 18 of 45: 40%.'
  difficulty: 2
- key: my-uncle-and-the-swallows-2
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - 80% of which days?
  - Count the days that have both.
  - Now divide by the days with the sign.
  - 'Smaller case: on 9 of 10 rainy days birds flew low, and on 27 dry days, too. Rain came after 9 of 36.'
  parts:
  - kind: choice
    ask: What did they mix up?
    right:
    - The rainy days and the days with the sign
    wrong:
    - t: The rainy days and the days that stayed dry
      note: The dry days aren’t mentioned. That’s part of the trouble.
    - t: Percentages and days
      note: The units are fine. The group below isn’t.
    reply: The 80% look at rainy days.
  - kind: number
    ask: What is the chance of rain really, when it happens, in %?
    right: 50
    reply: 32 of 64.
    slips:
    - t: 80
      note: That’s the share of rainy days.
    - t: 32
      note: That’s how many days. Divide by 64.
    - t: 40
      note: That’s any day, without the sign.
  prompt: 'Your neighbor says: “On 80% of rainy days, the cat slept inside. So if that happens, rain is 80% sure.”
    Of 100 days, 40 were rainy, and it happened on 64 in all.'
  reference_answer: '80% of 40 rainy days is 32. It happened on 64 days, so 32 of 64: 50%.'
  difficulty: 2
  case_of: my-uncle-and-the-swallows
- key: my-uncle-and-the-swallows-3
  concept: reversed-conditional
  kind: check
  dimension: application
  format: steps
  solved:
  - 70% of which days?
  - Count the days that have both.
  - Now divide by the days with the sign.
  - 'Smaller case: on 9 of 10 rainy days birds flew low, and on 27 dry days, too. Rain came after 9 of 36.'
  parts:
  - kind: choice
    ask: What did they mix up?
    right:
    - The rainy days and the days with the sign
    wrong:
    - t: The rainy days and the days that stayed dry
      note: The dry days aren’t mentioned. That’s part of the trouble.
    - t: Percentages and days
      note: The units are fine. The group below isn’t.
    reply: The 70% look at rainy days.
  - kind: number
    ask: What is the chance of rain really, when it happens, in %?
    right: 25
    reply: 14 of 56.
    slips:
    - t: 70
      note: That’s the share of rainy days.
    - t: 14
      note: That’s how many days. Divide by 56.
    - t: 20
      note: That’s any day, without the sign.
  prompt: 'A hiker says: “On 70% of rainy days, the coffee foam stayed in the middle. So if that happens, rain is
    70% sure.” Of 100 days, 20 were rainy, and it happened on 56 in all.'
  reference_answer: '70% of 20 rainy days is 14. It happened on 56 days, so 14 of 56: 25%.'
  difficulty: 2
  case_of: my-uncle-and-the-swallows
- key: grandmas-knee
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - Split 100 days into wet and dry.
  - Count the sign in both groups.
  - Then count the days without it, in both groups.
  - 'Smaller case: 2 wet days, both with the sign, and 8 dry ones, 2 with it. 2 of 4 is 50%.'
  parts:
  - kind: number
    ask: It hurts today. Chance of rain tomorrow, in %?
    right: 36
    reply: 18 of 18 + 32.
    slips:
    - t: 90
      note: That’s how often rain brings the sign. Turn it round.
    - t: 20
      note: That’s any day, without a sign.
    - t: 18
      note: That’s how many days. Divide by all 50 with the sign.
  - kind: number
    ask: It doesn’t hurt. Chance of rain then, in %?
    right: 4
    reply: 2 of 2 + 48.
    slips:
    - t: 10
      note: That’s the share of wet days without the sign. Turn it round.
    - t: 64
      note: The days without the sign need their own count.
    - t: 20
      note: No sign tells you something, too.
  prompt: It rains on 20 of 100 days. Grandma’s knee hurts on 90% of the days before rain, and on 40% of the other
    days.
  reference_answer: 'The sign comes before 18 wet and 32 dry days: 36%. No sign: 2 wet and 48 dry days, so 4%.'
  difficulty: 2
- key: grandmas-knee-2
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - Split 100 days into wet and dry.
  - Count the sign in both groups.
  - Then count the days without it, in both groups.
  - 'Smaller case: 2 wet days, both with the sign, and 8 dry ones, 2 with it. 2 of 4 is 50%.'
  parts:
  - kind: number
    ask: They’re loud tonight. Chance of rain tomorrow, in %?
    right: 40
    reply: 20 of 20 + 30.
    slips:
    - t: 80
      note: That’s how often rain brings the sign. Turn it round.
    - t: 25
      note: That’s any day, without a sign.
    - t: 20
      note: That’s how many days. Divide by all 50 with the sign.
  - kind: number
    ask: They’re quiet. Chance of rain then, in %?
    right: 10
    reply: 5 of 5 + 45.
    slips:
    - t: 20
      note: That’s the share of wet days without the sign. Turn it round.
    - t: 60
      note: The days without the sign need their own count.
    - t: 25
      note: No sign tells you something, too.
  prompt: It rains on 25 of 100 days. The frogs are loud on 80% of the days before rain, and on 40% of the other
    days.
  reference_answer: 'The sign comes before 20 wet and 30 dry days: 40%. No sign: 5 wet and 45 dry days, so 10%.'
  difficulty: 2
  case_of: grandmas-knee
- key: grandmas-knee-3
  concept: bayes-rule
  kind: check
  dimension: application
  format: steps
  solved:
  - Split 100 days into wet and dry.
  - Count the sign in both groups.
  - Then count the days without it, in both groups.
  - 'Smaller case: 2 wet days, both with the sign, and 8 dry ones, 2 with it. 2 of 4 is 50%.'
  parts:
  - kind: number
    ask: It’s falling. Chance of rain tomorrow, in %?
    right: 80
    reply: 48 of 48 + 12.
    slips:
    - t: 60
      note: That’s any day, without a sign.
    - t: 48
      note: That’s how many days. Divide by all 60 with the sign.
  - kind: number
    ask: It isn’t falling. Chance of rain then, in %?
    right: 30
    reply: 12 of 12 + 28.
    slips:
    - t: 20
      note: The days without the sign need their own count.
    - t: 60
      note: No sign tells you something, too.
  prompt: It rains on 60 of 100 days. The old barometer falls on 80% of the days before rain, and on 30% of the
    other days.
  reference_answer: 'The sign comes before 48 wet and 12 dry days: 80%. No sign: 12 wet and 28 dry days, so 30%.'
  difficulty: 2
  case_of: grandmas-knee
- key: red-sky-in-two-places
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Count red skies before rainy and before dry days.
  - '50% means: the same number in both.'
  - Try 10, 20 and 30 rainy days.
  - 'Smaller case: half of 2 wet days is 1 red sky. A quarter of 4 dry days is 1. One each means 50%.'
  parts:
  - kind: choice
    ask: In a desert it rains on 1 of 100 days. The sky is red. What now?
    right:
    - It will probably stay dry
    wrong:
    - t: Rain is likelier than not
      note: Count red skies before the 99 dry days.
    - t: Rain is 60% sure
      note: That’s how often rain brings a red sky.
    reply: 20% of 99 dry days is far more than 60% of one.
  - kind: number
    ask: In another town, a red sky means rain with 50%. On how many of 100 days does it rain there?
    right: 25
    reply: 60% of 25 is 15, and 20% of 75 is 15.
    slips:
    - t: 50
      note: Then red skies before rain would outnumber the others.
    - t: 20
      note: 'Try it: count red skies in both groups.'
    - t: 75
      note: That’s the dry days.
  prompt: The evening sky turns red before 60% of rainy days, and before 20% of dry days.
  reference_answer: 'With 25 rainy days in 100: 15 red skies before rain, 15 before dry days. That’s even.'
  difficulty: 2
- key: red-sky-in-two-places-2
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Count red skies before rainy and before dry days.
  - '50% means: the same number in both.'
  - Try 10, 20 and 30 rainy days.
  - 'Smaller case: half of 2 wet days is 1 red sky. A quarter of 4 dry days is 1. One each means 50%.'
  parts:
  - kind: choice
    ask: In a desert it rains on 1 of 100 days. The sky is red. What now?
    right:
    - It will probably stay dry
    wrong:
    - t: Rain is likelier than not
      note: Count red skies before the 99 dry days.
    - t: Rain is 80% sure
      note: That’s how often rain brings a red sky.
    reply: 20% of 99 dry days is far more than 80% of one.
  - kind: number
    ask: In another town, a red sky means rain with 50%. On how many of 100 days does it rain there?
    right: 20
    reply: 80% of 20 is 16, and 20% of 80 is 16.
    slips:
    - t: 50
      note: Then red skies before rain would outnumber the others.
    - t: 80
      note: That’s the dry days.
  prompt: The evening sky turns red before 80% of rainy days, and before 20% of dry days.
  reference_answer: 'With 20 rainy days in 100: 16 red skies before rain, 16 before dry days. That’s even.'
  difficulty: 2
  case_of: red-sky-in-two-places
- key: red-sky-in-two-places-3
  concept: base-rates
  kind: check
  dimension: application
  format: steps
  solved:
  - Count red skies before rainy and before dry days.
  - '50% means: the same number in both.'
  - Try 10, 20 and 30 rainy days.
  - 'Smaller case: half of 2 wet days is 1 red sky. A quarter of 4 dry days is 1. One each means 50%.'
  parts:
  - kind: choice
    ask: In a desert it rains on 1 of 100 days. The sky is red. What now?
    right:
    - It will probably stay dry
    wrong:
    - t: Rain is likelier than not
      note: Count red skies before the 99 dry days.
    - t: Rain is 70% sure
      note: That’s how often rain brings a red sky.
    reply: 30% of 99 dry days is far more than 70% of one.
  - kind: number
    ask: In another town, a red sky means rain with 50%. On how many of 100 days does it rain there?
    right: 30
    reply: 70% of 30 is 21, and 30% of 70 is 21.
    slips:
    - t: 50
      note: Then red skies before rain would outnumber the others.
    - t: 70
      note: That’s the dry days.
  prompt: The evening sky turns red before 70% of rainy days, and before 30% of dry days.
  reference_answer: 'With 30 rainy days in 100: 21 red skies before rain, 21 before dry days. That’s even.'
  difficulty: 2
  case_of: red-sky-in-two-places
- key: one-more-sign
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Multiply the stormy side.
  - 50% means that both sides are equal.
  - '80% means 4 : 1.'
  - 'Smaller case: 1 : 2, and a clue that counts 2 makes 2 : 2. That’s 50%.'
  parts:
  - kind: number
    ask: 'After both signs: how many stormy days for every 24 calm ones?'
    right: 12
    reply: 1 × 4 × 3 = 12.
    slips:
    - t: 7
      note: Each sign multiplies.
    - t: 4
      note: That’s after the first sign only.
    - t: 3
      note: That’s after the second sign only.
  - kind: number
    ask: How strong must a third sign be, so a storm becomes 50% likely?
    right: 2
    reply: '12 × 2 = 24, and 24 : 24 is even.'
    slips:
    - t: 24
      note: That would be right without the first two signs.
    - t: 12
      note: That’s what’s missing. But signs multiply.
  - kind: number
    ask: And to make it 80% likely?
    right: 8
    reply: '80% is 4 : 1, so 96 : 24, and 96 ÷ 12 = 8.'
    slips:
    - t: 2
      note: That gets you to 50%.
    - t: 80
      note: 80% is the goal. How many stormy days for every calm one is that?
    - t: 4
      note: That’s how far past 50% you have to go. Count from now.
  prompt: 'At this time of year there’s 1 stormy day for every 24 calm ones. Two separate signs point to a storm:
    one is 4 times as likely before a storm, the other 3 times.'
  reference_answer: '1 : 24 becomes 12 : 24. To reach 24 : 24, you need 2 times as much. For 80%, 96 : 24, so 8
    times.'
  difficulty: 2
- key: one-more-sign-2
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Multiply the stormy side.
  - 50% means that both sides are equal.
  - '80% means 4 : 1.'
  - 'Smaller case: 1 : 2, and a clue that counts 2 makes 2 : 2. That’s 50%.'
  parts:
  - kind: number
    ask: 'After both signs: how many stormy days for every 40 calm ones?'
    right: 10
    reply: 1 × 5 × 2 = 10.
    slips:
    - t: 7
      note: Each sign multiplies.
    - t: 5
      note: That’s after the first sign only.
    - t: 2
      note: That’s after the second sign only.
  - kind: number
    ask: How strong must a third sign be, so a storm becomes 50% likely?
    right: 4
    reply: '10 × 4 = 40, and 40 : 40 is even.'
    slips:
    - t: 40
      note: That would be right without the first two signs.
    - t: 30
      note: That’s what’s missing. But signs multiply.
  - kind: number
    ask: And to make it 80% likely?
    right: 16
    reply: '80% is 4 : 1, so 160 : 40, and 160 ÷ 10 = 16.'
    slips:
    - t: 4
      note: That’s how far past 50% you have to go. Count from now.
    - t: 80
      note: 80% is the goal. How many stormy days for every calm one is that?
  prompt: 'At this time of year there’s 1 stormy day for every 40 calm ones. Two separate signs point to a storm:
    one is 5 times as likely before a storm, the other 2 times.'
  reference_answer: '1 : 40 becomes 10 : 40. To reach 40 : 40, you need 4 times as much. For 80%, 160 : 40, so 16
    times.'
  difficulty: 2
  case_of: one-more-sign
- key: one-more-sign-3
  concept: updating-on-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Multiply the stormy side.
  - 50% means that both sides are equal.
  - '80% means 4 : 1.'
  - 'Smaller case: 1 : 2, and a clue that counts 2 makes 2 : 2. That’s 50%.'
  parts:
  - kind: number
    ask: 'After both signs: how many stormy days for every 18 calm ones?'
    right: 6
    reply: 1 × 3 × 2 = 6.
    slips:
    - t: 5
      note: Each sign multiplies.
    - t: 3
      note: That’s after the first sign only.
    - t: 2
      note: That’s after the second sign only.
  - kind: number
    ask: How strong must a third sign be, so a storm becomes 50% likely?
    right: 3
    reply: '6 × 3 = 18, and 18 : 18 is even.'
    slips:
    - t: 18
      note: That would be right without the first two signs.
    - t: 12
      note: That’s what’s missing. But signs multiply.
  - kind: number
    ask: And to make it 80% likely?
    right: 12
    reply: '80% is 4 : 1, so 72 : 18, and 72 ÷ 6 = 12.'
    slips:
    - t: 3
      note: That gets you to 50%.
    - t: 80
      note: 80% is the goal. How many stormy days for every calm one is that?
    - t: 4
      note: That’s how far past 50% you have to go. Count from now.
  prompt: 'At this time of year there’s 1 stormy day for every 18 calm ones. Two separate signs point to a storm:
    one is 3 times as likely before a storm, the other 2 times.'
  reference_answer: '1 : 18 becomes 6 : 18. To reach 18 : 18, you need 3 times as much. For 80%, 72 : 18, so 12
    times.'
  difficulty: 2
  case_of: one-more-sign
- key: everybody-says-rain
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Who takes the data from whom?
  - Multiply once for each separate source.
  - Then take the share.
  - 'Smaller case: three friends read one website. That’s one source, so multiply once.'
  parts:
  - kind: number
    ask: How many separate clues do you have?
    right: 2
    reply: Count sources, not voices.
    slips:
    - t: 3
      note: Who measured something, and who only repeats it?
    - t: 0
      note: Somebody did measure something.
  - kind: number
    ask: So the chance of rain, in %?
    right: 75
    reply: 9 of 9 + 3.
    slips:
    - t: 90
      note: That counts every voice.
    - t: 25
      note: That’s without any clue.
    - t: 9
      note: That’s the wet side. What share of 9 + 3 is it?
  prompt: 'Three weather apps say “rain”. Two of them buy their data from one station, the third has its own. Each
    source is 3 times as likely to say “rain” before a wet day. Without them: 1 wet day for every 3 dry ones.'
  reference_answer: '2 separate sources: 3 × 3 = 9, so 9 : 3. That’s 75%.'
  difficulty: 2
- key: everybody-says-rain-2
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Who takes the data from whom?
  - Multiply once for each separate source.
  - Then take the share.
  - 'Smaller case: three friends read one website. That’s one source, so multiply once.'
  parts:
  - kind: number
    ask: How many separate clues do you have?
    right: 1
    reply: Count sources, not voices.
    slips:
    - t: 5
      note: Who measured something, and who only repeats it?
    - t: 0
      note: Somebody did measure something.
  - kind: number
    ask: So the chance of rain, in %?
    right: 50
    reply: 4 of 4 + 4.
    slips:
    - t: 20
      note: That’s without any clue.
    - t: 4
      note: That’s the wet side. What share of 4 + 4 is it?
  prompt: 'Five weather apps say “rain”. All five buy their data from one station. Each source is 4 times as likely
    to say “rain” before a wet day. Without them: 1 wet day for every 4 dry ones.'
  reference_answer: 'One source: 4, so 4 : 4. That’s 50%.'
  difficulty: 2
  case_of: everybody-says-rain
- key: everybody-says-rain-3
  concept: linked-clues
  kind: check
  dimension: application
  format: steps
  solved:
  - Who takes the data from whom?
  - Multiply once for each separate source.
  - Then take the share.
  - 'Smaller case: three friends read one website. That’s one source, so multiply once.'
  parts:
  - kind: number
    ask: How many separate clues do you have?
    right: 2
    reply: Count sources, not voices.
    slips:
    - t: 4
      note: Who measured something, and who only repeats it?
    - t: 0
      note: Somebody did measure something.
  - kind: number
    ask: So the chance of rain, in %?
    right: 80
    reply: 4 of 4 + 1.
    slips:
    - t: 50
      note: That’s without any clue.
    - t: 4
      note: That’s the wet side. What share of 4 + 1 is it?
  prompt: 'Your four friends say “rain”. Three read it in one app, the fourth has a barometer. Each source is 2
    times as likely to say “rain” before a wet day. Without them: 1 wet day for every 1 dry one.'
  reference_answer: '2 separate sources: 2 × 2 = 4, so 4 : 1. That’s 80%.'
  difficulty: 2
  case_of: everybody-says-rain
- key: wrong-on-the-same-days
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - days     100
  - town A   wrong on 10
  - town B   wrong on 20
  - both     wrong on 9
  - gauge    one, read by A and B
  solved:
  - Say it in one sentence.
  - Which line names something they share?
  - Look for a result that doesn’t fit your claim.
  - 'Smaller case: two clocks are wrong by the same hour. Look for who set both.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - Both rely on one rain gauge
    wrong:
    - t: Both towns have bad luck
      note: 9 days together is a lot of bad luck. What would chance give?
    - t: Town A’s forecast spoils town B’s
      note: No line says that one uses the other.
    reply: One gauge, two forecasts.
  - kind: line
    ask: Which line gives it away?
    right: 5
    miss: Line 4 shows that they’re linked. Which line says by what?
    reply: When it’s wrong, both are.
    isLog: true
  - kind: number
    ask: 'If they had nothing in common: on how many days would both be wrong?'
    right: 2
    reply: 10% of 20 is 2.
    slips:
    - t: 30
      note: For “both”, take a share of a share.
    - t: 10
      note: That’s one of them.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The gauge was right on those 9 days
    wrong:
    - t: The gauge is older than both forecasts are
      note: Old gauges can be right.
    - t: Town B is larger
      note: Size doesn’t make a forecast wrong.
    reply: Then something else misled both.
  prompt: Two towns get their own forecasts. Both are often wrong on the same days.
  reference_answer: Separate forecasts would both be wrong on 2 days. It was 9, and both read one gauge.
  difficulty: 4
- key: wrong-on-the-same-days-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - days     200
  - Mia      wrong on 20
  - Leo      wrong on 30
  - harbor   radio on for Mia and Leo
  - both     wrong on 18
  solved:
  - Say it in one sentence.
  - Which line names something they share?
  - Look for a result that doesn’t fit your claim.
  - 'Smaller case: two clocks are wrong by the same hour. Look for who set both.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - Both wrote down what the radio said
    wrong:
    - t: Both look at the sky badly
      note: Then they’d be wrong on different days.
    - t: Leo’s boat is slower, so he sees less sky
      note: Speed doesn’t change a diary.
    reply: One radio, two diaries.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Line 5 shows that they’re linked. Which line says by what?
    reply: When the radio is wrong, both are.
    isLog: true
  - kind: number
    ask: 'If they had nothing in common: on how many days would both be wrong?'
    right: 3
    reply: 10% of 30 is 3.
    slips:
    - t: 50
      note: For “both”, take a share of a share.
    - t: 20
      note: That’s one of them.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - The radio was right on those 18 days
    wrong:
    - t: Mia’s diary has more pages than Leo’s does
      note: Length doesn’t make it wrong.
    - t: The radio is a loud one
      note: Loud isn’t wrong.
    reply: Then they didn’t get it from there.
  prompt: Two sailors each keep a weather diary. Both diaries are wrong on the same days.
  reference_answer: Separate diaries would both be wrong on 3 days. It was 18, and both listened to one radio.
  difficulty: 4
  case_of: wrong-on-the-same-days
- key: wrong-on-the-same-days-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - days     500
  - app 1    false on 50
  - app 2    false on 40
  - map      one map feeds both apps
  - both     false on 36
  solved:
  - Say it in one sentence.
  - Which line names something they share?
  - Look for a result that doesn’t fit your claim.
  - 'Smaller case: two clocks are wrong by the same hour. Look for who set both.'
  parts:
  - kind: choice
    ask: What’s your claim?
    right:
    - One bad map misled both apps
    wrong:
    - t: Storms like to hide from apps
      note: 'These were false warnings: no storm came.'
    - t: App 2 is newer than app 1
      note: Age doesn’t link their mistakes.
    reply: One map, two apps.
  - kind: line
    ask: Which line gives it away?
    right: 4
    miss: Line 5 shows that they’re linked. Which line says by what?
    reply: When the map is wrong, both warn.
    isLog: true
  - kind: number
    ask: 'If they had nothing in common: on how many days would both be wrong?'
    right: 4
    reply: 10% of 40 is 4.
    slips:
    - t: 90
      note: For “both”, take a share of a share.
    - t: 50
      note: That’s one of them.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - On those 36 days, the map showed no storm
    wrong:
    - t: The map is updated at the start of each hour
      note: It can still be wrong.
    - t: Both apps are free
      note: The price doesn’t matter.
    reply: Then the warnings came from somewhere else.
  prompt: Two apps warn of storms. Both gave false warnings on the same days.
  reference_answer: Separate apps would both be wrong on 4 days. It was 36, and one map feeds both.
  difficulty: 4
  case_of: wrong-on-the-same-days
- key: check-add-1
  concept: adding-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 35
  tolerance: 0
  unit: '%'
  prompt: 30% of spring days are wet, 45% windy, and 10% are both. What share is calm and dry, in %?
  reference_answer: 30 + 45 − 10 = 65% are wet or windy, so 35% are neither.
  difficulty: 2
- key: check-add-2
  concept: adding-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15
  tolerance: 0
  unit: '%'
  prompt: 80% of harbor days have sun or wind. 65% have sun, 30% have wind. What share has sun and wind together,
    in %?
  reference_answer: 65 + 30 = 95, and that’s 15 more than 80.
  difficulty: 2
- key: check-multiply-1
  concept: multiplying-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 10
  tolerance: 0
  unit: '%'
  prompt: On 40% of days there’s a storm warning. After 25% of warnings, a storm really comes. What share of days
    has a warning and a storm, in %?
  reference_answer: 25% of 40 is 10.
  difficulty: 2
- key: check-multiply-2
  concept: multiplying-chances
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: A match is called off when it rains and the grass floods. It rains on 20% of match days, and 5% of matches
    are called off. On what share of rainy match days does the grass flood, in %?
  reference_answer: '5 of every 20 rainy days: 25%.'
  difficulty: 2
- key: check-independent-1
  concept: independent-events
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15
  tolerance: 0
  unit: '%'
  prompt: 'Fog in Lima: 30% of mornings. Sun in Oslo: 50% of mornings. The two know nothing of each other. On what
    share of mornings do you get both, in %?'
  reference_answer: 30% of 50% is 15%.
  difficulty: 2
- key: check-independent-2
  concept: independent-events
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: '%'
  prompt: You toss a coin to decide whether to take your umbrella. It rains on 40% of days. On what share of days
    do you get caught in the rain without it, in %?
  reference_answer: The coin doesn’t know the weather. 50% of 40% is 20%.
  difficulty: 2
- key: check-cause-1
  concept: shared-cause
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 12
  tolerance: 0
  unit: days
  prompt: Two rivers flood only when the snow on one mountain melts quickly. Each floods on 12 days a year. On how
    many days a year are both flooded?
  reference_answer: One mountain floods both, so it’s the same 12 days.
  difficulty: 2
- key: check-cause-2
  concept: shared-cause
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: The same fog often covers both
    correct: true
  - text: 5% times 5% isn’t 0.25%
    note: It is. The question is whether you may multiply.
  - text: Fog closes only one airport at a time
    note: 20 km is nothing for a bank of fog.
  prompt: 'Two airports, 20 km apart, each close for fog on 5% of days. Somebody plans with “both closed: 0.25%”.
    What’s wrong?'
  reference_answer: One bank of fog can cover both, so both close far more often.
  difficulty: 3
- key: check-given-1
  concept: conditional-probability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 80
  tolerance: 0
  unit: '%'
  prompt: 30 mornings began with fog, and 24 of those turned sunny by noon. 10 other days were sunny, too. What
    is the chance of sun by noon, given fog in the morning, in %?
  reference_answer: Only the 30 foggy mornings count. 24 of 30 is 80%.
  difficulty: 2
- key: check-given-2
  concept: conditional-probability
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: '%'
  prompt: Of 60 winter days, 15 had snow. School was closed on 6 snowy days and on 3 others. What is the chance
    of a closed school, given snow, in %?
  reference_answer: '6 of the 15 snowy days: 40%.'
  difficulty: 2
- key: check-way-1
  concept: reversed-conditional
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 20
  tolerance: 0
  unit: '%'
  prompt: All 5 hurricanes of the year came in warm weeks. There were 25 warm weeks. What share of warm weeks had
    a hurricane, in %?
  reference_answer: '100% of hurricanes came in warm weeks, but only 5 of 25 warm weeks had one: 20%.'
  difficulty: 2
- key: check-way-2
  concept: reversed-conditional
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: 'Almost nothing: it looks at people who were hit'
    correct: true
  - text: They’ll most likely be hit
    note: That turns the sentence round.
  - text: They’re as likely to be hit as somebody indoors
    note: The sentence rather speaks against that. But it gives no share for either.
  prompt: “Most people hit by lightning were outdoors.” What does that tell you about somebody who is outdoors?
  reference_answer: It looks at those who were hit. Of the millions outdoors, almost nobody is.
  difficulty: 3
- key: check-bayes-1
  concept: bayes-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 40
  tolerance: 0
  unit: '%'
  prompt: A weather dog barks before 24 rainy days and before 36 dry ones. It barks. What is the chance of rain,
    in %?
  reference_answer: 'It barked 60 times, 24 of them before rain: 40%.'
  difficulty: 2
- key: check-bayes-2
  concept: bayes-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 60
  tolerance: 0
  unit: '%'
  prompt: Of 100 days, 40 bring hail. Dark green clouds come before 75% of hail days, and before 20 of the other
    days. You see green clouds. What is the chance of hail, in %?
  reference_answer: '30 hail days and 20 others: 30 of 50 is 60%.'
  difficulty: 2
- key: check-base-1
  concept: base-rates
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 25
  tolerance: 0
  unit: '%'
  prompt: 'A storm siren never misses: it goes off before all 10 storms of the year. It also goes off on 30 calm
    days. What is the chance that a siren means a storm, in %?'
  reference_answer: '40 sirens, 10 storms: 25%.'
  difficulty: 2
- key: check-base-2
  concept: base-rates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: In the rainforest, where rain is common anyway
    correct: true
  - text: In the desert, where the sign is more surprising
    note: Surprising, yes. But most falls there are false alarms.
  - text: In both equally, since it’s the same barometer
    note: The same clue means less where rain is rare.
  prompt: The same barometer hangs in a rainforest and in a desert. Both fall today. Where do you take the umbrella
    first?
  reference_answer: The clue is the same. Rain is far more common in the rainforest to start with.
  difficulty: 3
- key: check-clues-1
  concept: updating-on-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 75
  tolerance: 0
  unit: '%'
  prompt: 1 frosty night for every 3 mild ones. The sky is clear, which is 9 times as likely on a frosty night.
    What is the chance of frost, in %?
  reference_answer: '9 : 3, so 9 of 12: 75%.'
  difficulty: 2
- key: check-clues-2
  concept: updating-on-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 30
  tolerance: 0
  unit: '%'
  prompt: 'Snow tomorrow: 30%. Then you learn that it’s Tuesday, and Tuesdays are just as common before snow as
    before no snow. What is the chance of snow now, in %?'
  reference_answer: A clue that both sides show equally often changes nothing.
  difficulty: 2
- key: check-copy-1
  concept: linked-clues
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  groups:
    A new clue:
    - Your own barometer falls
    - You see dark clouds in the west
    The same clue again:
    - The radio reads out the national report
    - The newspaper prints the national report
  replies:
  - piece: The newspaper prints the national report
    note: It looks like a second voice, and it’s the same one.
  prompt: The TV says “rain”, from the national weather service. What is a new clue?
  reference_answer: A clue is new if it was measured or seen separately.
  difficulty: 3
- key: check-copy-2
  concept: linked-clues
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: 1 wet day for every 8 dry ones. Two apps say “rain”. Both use one source, and it’s 8 times as likely to
    say so before a wet day. What is the chance of rain, in %?
  reference_answer: 'One source, one clue: 8 : 8 is 50%.'
  difficulty: 2
- key: check-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  options:
  - text: The newest forecast said “dry”, too
    correct: true
  - text: The picnic was fun all the same
    note: That says nothing about the forecast.
  - text: The forecast came from a big company
    note: Big companies can send old forecasts.
  prompt: “The picnic was wet because the forecast was old.” Which fact would prove that wrong?
  reference_answer: If the newest forecast was wrong as well, its age isn’t the reason.
  difficulty: 3
- key: check-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: “Both broke” only repeats the {{trouble}}. “Both hung outside at −40°” names {{something they share}}. If
    a third one outside is {{fine}}, your claim is in danger.
  decoys:
  - answer
  - broken
  prompt: Two thermometers broke on the same cold night. What counts as evidence that the cold did it?
  reference_answer: A line that names the cold for both, not one that repeats that they broke.
  difficulty: 2
---

## Will it rain? {#checkpoint}
<!-- locator: Idea 1 -->
<!-- concept: adding-chances -->
<!-- short -->

Eleven new problems about the weather, and nobody tells you which idea fits. Take some paper, work it out, then enter your answer. Miss one, and it comes back with new numbers.

<!-- task: the-dry-weekend -->

<!-- task: after-a-cloudy-morning -->

<!-- task: two-towns -->

<!-- task: rent-two-fields -->

<!-- task: how-good-is-the-forecast -->

<!-- task: my-uncle-and-the-swallows -->

<!-- task: grandmas-knee -->

<!-- task: red-sky-in-two-places -->

<!-- task: one-more-sign -->

<!-- task: everybody-says-rain -->

<!-- task: wrong-on-the-same-days -->

### Unit done
You checked a forecast, rented the right two fields and found out what a red sky is worth.

Next puzzle: a chance tells you about one visitor. What can you say about a thousand of them, when they’re all different?

## The unit on one page {#full-unit}
<!-- locator: Full text -->

- **A or B:** add the chances, and take off the chance of both. Otherwise some are counted twice.
- **A and then B:** a share of a share, so multiply. The second share is one of those who got that far.
- **Independent:** knowing one doesn’t change the chance of the other. Only then may you multiply the two overall chances.
- **A shared cause** makes things happen together more often than multiplying says.
- **Given** names the group you look at. Divide by that group only.
- **Which way round:** “A, given B” and “B, given A” count the same people and divide by different groups.
- **Bayes’ rule:** count who shows the clue with the cause, and who shows it without. Divide the first by both together.
- **The base rate** is how common the cause was before. Where it’s rare, most alarms are false.
- **Several clues:** write the hunch as two sides. Each separate clue multiplies one side. A copy of a clue counts once.
- **Claim, evidence, fix, test:** point to the line that names the cause, and say what would prove you wrong.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Probability topics](https://openstax.org/books/introductory-statistics-2e/pages/3-introduction) in Introductory Statistics 2e by OpenStax, a free textbook with many more problems.
