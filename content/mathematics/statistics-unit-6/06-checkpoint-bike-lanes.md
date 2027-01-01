---
slug: checkpoint-bike-lanes
title: 'Checkpoint: A city’s bike lanes'
objectives:
- Find the other story behind a number
- Say which comparison would be fair
concepts:
- correlation-or-cause
- random-assignment
- simpsons-paradox
- regression-to-the-mean
- claim-and-evidence
exercises:
- key: why-more-accidents
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Were these streets different before?
  - Compare like with like first. Then think about what you could change.
  - 'Smaller case: fire trucks are where houses burn. Fewer trucks, fewer fires?'
  parts:
  - kind: choice
    ask: What else could explain it?
    right:
    - More bikes ride there
    wrong:
    - t: Bike lanes are painted too brightly
      note: Does that explain more accidents better than more bikes?
    - t: Drivers hate the color green
      note: A story can be found for anything.
    reply: Where many ride, more happens.
  - kind: number
    ask: 'With a lane: 24 accidents on 800,000 rides. Without: 9 on 100,000. How many accidents per 100,000 rides
      with a lane?'
    right: 3
    reply: 24 ÷ 8 = 3. Without a lane it’s 9.
    slips:
    - t: 24
      note: That’s on 800,000 rides.
    - t: 9
      note: That’s without a lane.
  - kind: choice
    ask: What would settle it best?
    right:
    - Lots for which streets get a lane
    wrong:
    - t: Count accidents for one more year
      note: The same link once more.
    - t: Ask drivers whether they feel safe
      note: Feeling isn’t accidents.
    reply: Lots don’t look at how many people ride there.
  prompt: “Streets with bike lanes have more bike accidents! So bike lanes are dangerous.”
  reference_answer: More bikes, more accidents. Per ride, it’s only a third.
  difficulty: 3
- key: why-more-accidents-2
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Were these streets different before?
  - Compare like with like first. Then think about what you could change.
  - 'Smaller case: fire trucks are where houses burn. Fewer trucks, fewer fires?'
  parts:
  - kind: choice
    ask: What else could explain it?
    right:
    - Lanes are built in richer areas
    wrong:
    - t: Houses near lanes are taller
      note: And why would that make you live longer?
    - t: Old people like to watch bikes
      note: A story can be found for anything.
    reply: Money buys better food and doctors.
  - kind: number
    ask: 'Same income: 81.2 years with a lane, 81 without. How many years are left of the lead?'
    right: 0.2
    reply: 81.2 − 81 = 0.2.
    slips:
    - t: 81.2
      note: Take the difference.
    - t: 1
      note: 81.2 − 81.
  - kind: choice
    ask: What would settle it best?
    right:
    - Lots for which areas get lanes first
    wrong:
    - t: Compare more rich areas with poor ones
      note: Then money is mixed in again.
    - t: Ask people near lanes how they feel
      note: They’re richer, too.
    reply: Lots don’t look at anybody’s income.
  prompt: “In houses near bike lanes, people live longer. Bike lanes keep you healthy!”
  reference_answer: Money may be behind both. With the same income, hardly anything is left.
  difficulty: 3
  case_of: why-more-accidents
- key: why-more-accidents-3
  concept: correlation-or-cause
  kind: check
  dimension: application
  format: steps
  solved:
  - Were these streets different before?
  - Compare like with like first. Then think about what you could change.
  - 'Smaller case: fire trucks are where houses burn. Fewer trucks, fewer fires?'
  parts:
  - kind: choice
    ask: What else could explain it?
    right:
    - People who ride a lot wear helmets
    wrong:
    - t: Helmets block the view
      note: Perhaps. But first ask who wears one.
    - t: Accidents happen to everybody
      note: Then it would be equal.
    reply: Long rides, more accidents, more helmets.
  - kind: number
    ask: 'With: 12 accidents on 60,000 miles. Without: 6 on 20,000. How many per 10,000 miles with a helmet?'
    right: 2
    reply: 12 ÷ 6 = 2. Without, it’s 3.
    slips:
    - t: 12
      note: That’s on 60,000 miles.
    - t: 3
      note: That’s without a helmet.
  - kind: choice
    ask: What would settle it best?
    right:
    - Compare per mile, with the same kind of riders
    wrong:
    - t: Forbid helmets for a year
      note: Nobody may put people in danger for a test.
    - t: Count helmets in the shop
      note: Buying isn’t riding.
    reply: Lots would be best, but aren’t allowed here. So compare like with like.
  prompt: “Whoever wears a helmet has more accidents. So helmets make you careless!”
  reference_answer: Frequent riders wear helmets and ride more. Per mile, they have fewer accidents.
  difficulty: 3
  case_of: why-more-accidents
- key: lots-for-streets
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Chance doesn’t know what’s on a street.
  - The same share as in all streets, give or take. And afterward, hands off.
  - 'Smaller case: 20 streets, 8 with trees. Lots take 10: about 4 with trees.'
  parts:
  - kind: number
    ask: About how many of the 40 are near a school?
    right: 10
    reply: 30 of 120, so 10 of 40.
    slips:
    - t: 30
      note: That’s out of all streets.
    - t: 15
      note: Lots don’t take exactly half.
  - kind: choice
    ask: It turns out to be 12. And the mayor wants to help along. What do you let them do?
    right:
    - Nothing, the lots stay as they are
    wrong:
    - t: Swap two school streets for others
      note: As soon as somebody swaps, it’s no longer chance.
    - t: Draw again until it’s exactly 10
      note: 12 is ordinary luck.
    reply: Calculating with luck works. Calculating with the mayor doesn’t.
  prompt: The city wants to know what bike lanes do. 120 streets, 30 of them near a school. Lots give 40 of them
    a bike lane.
  reference_answer: About 10 of 40 are near a school, give or take 2.
  difficulty: 3
- key: lots-for-streets-2
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Chance doesn’t know what’s on a street.
  - The same share as in all streets, give or take. And afterward, hands off.
  - 'Smaller case: 20 streets, 8 with trees. Lots take 10: about 4 with trees.'
  parts:
  - kind: number
    ask: About how many of the 50 are near a school?
    right: 10
    reply: 40 of 200, so 10 of 50.
    slips:
    - t: 40
      note: That’s out of all streets.
    - t: 20
      note: Lots don’t take exactly half.
  - kind: choice
    ask: It turns out to be 9. And the mayor wants to help along. What do you let them do?
    right:
    - Nothing, the lots stay as they are
    wrong:
    - t: Put the trees where people ask for them
      note: Those streets are different from the start.
    - t: Add one school street by hand
      note: 9 is ordinary luck. Hands off.
    reply: 9 in place of 10 is nothing.
  prompt: The city wants to know whether trees slow down cars. 200 streets, 40 of them near a school. Lots give
    50 of them a bike lane.
  reference_answer: About 10 of 50 are near a school, give or take 2.
  difficulty: 3
  case_of: lots-for-streets
- key: lots-for-streets-3
  concept: random-assignment
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Chance doesn’t know what’s on a street.
  - The same share as in all streets, give or take. And afterward, hands off.
  - 'Smaller case: 20 streets, 8 with trees. Lots take 10: about 4 with trees.'
  parts:
  - kind: number
    ask: About how many of the 30 are near a school?
    right: 6
    reply: 18 of 90, so 6 of 30.
    slips:
    - t: 18
      note: That’s out of all streets.
    - t: 9
      note: Lots don’t take exactly half.
  - kind: choice
    ask: It turns out to be 5. And the mayor wants to help along. What do you let them do?
    right:
    - Nothing, the lots stay as they are
    wrong:
    - t: Leave out streets where it goes badly
      note: Then the result decides who counts.
    - t: Give lamps to the darkest streets first
      note: Then the lots are gone.
    reply: Whoever was drawn stays in, whatever happens.
  prompt: The city wants to know whether new lamps prevent break-ins. 90 streets, 18 of them near a school. Lots
    give 30 of them a bike lane.
  reference_answer: About 6 of 30 are near a school, give or take 2.
  difficulty: 3
  case_of: lots-for-streets
- key: river-or-hill
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Rain slows everybody down. Which route was ridden more often in rain?
  - Dry with dry, rain with rain.
  - 'Smaller case: who runs mostly uphill has the slower total, and may still be the faster runner.'
  parts:
  - kind: number
    ask: 'River route, all rides: how many minutes on average?'
    right: 28
    reply: (20 × 20 + 80 × 30) ÷ 100 = 28.
    slips:
    - t: 25
      note: Weigh by the number of rides.
  - kind: number
    ask: And Hill route?
    right: 25
    reply: (90 × 24 + 10 × 34) ÷ 100 = 25.
    slips:
    - t: 29
      note: Weigh by the number of rides.
  - kind: choice
    ask: Which route do you take?
    right:
    - River, it’s faster in any weather
    wrong:
    - t: Hill, since its average is lower
      note: Only because it was mostly dry there.
    - t: It makes no difference
      note: 4 minutes, dry or wet.
    reply: 80 of 100 river rides were in rain.
  prompt: 'How long do rides take? River route: 20 in dry weather with 20 minutes, 80 in rain with 30. Hill route:
    90 in dry weather with 24 minutes, 10 in rain with 34.'
  reference_answer: 'Dry: 20 against 24. Rain: 30 against 34. In all: 28 against 25.'
  difficulty: 3
- key: river-or-hill-2
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Rain slows everybody down. Which route was ridden more often in rain?
  - Dry with dry, rain with rain.
  - 'Smaller case: who runs mostly uphill has the slower total, and may still be the faster runner.'
  parts:
  - kind: number
    ask: 'Old bridge, all rides: how many minutes on average?'
    right: 21
    reply: (10 × 12 + 90 × 22) ÷ 100 = 21.
    slips:
    - t: 17
      note: Weigh by the number of rides.
  - kind: number
    ask: And New bridge?
    right: 17
    reply: (70 × 14 + 30 × 24) ÷ 100 = 17.
    slips:
    - t: 19
      note: Weigh by the number of rides.
  - kind: choice
    ask: Which route do you take?
    right:
    - Old bridge, it’s faster in any weather
    wrong:
    - t: New bridge, since its average is lower
      note: Only because it was mostly dry there.
    - t: It makes no difference
      note: 2 minutes, dry or wet.
    reply: 90 of 100 rides over the old bridge were in rain.
  prompt: 'How long do rides take? Old bridge: 10 in dry weather with 12 minutes, 90 in rain with 22. New bridge:
    70 in dry weather with 14 minutes, 30 in rain with 24.'
  reference_answer: 'Dry: 12 against 14. Rain: 22 against 24. In all: 21 against 17.'
  difficulty: 3
  case_of: river-or-hill
- key: river-or-hill-3
  concept: simpsons-paradox
  kind: check
  dimension: application
  format: steps
  solved:
  - Rain slows everybody down. Which route was ridden more often in rain?
  - Dry with dry, rain with rain.
  - 'Smaller case: who runs mostly uphill has the slower total, and may still be the faster runner.'
  parts:
  - kind: number
    ask: 'Park path, all rides: how many minutes on average?'
    right: 19
    reply: (60 × 15 + 40 × 25) ÷ 100 = 19.
    slips:
    - t: 20
      note: Weigh by the number of rides.
  - kind: number
    ask: And Main street?
    right: 18
    reply: (20 × 10 + 80 × 20) ÷ 100 = 18.
    slips:
    - t: 15
      note: Weigh by the number of rides.
  - kind: choice
    ask: Which route do you take?
    right:
    - Main street, it’s faster in any weather
    wrong:
    - t: Park path, on dry days
      note: 'Dry: 15 against 10.'
    - t: Park path, in any weather
      note: 15 against 10, and 25 against 20.
    reply: 5 minutes faster, dry or wet. The total nearly hides it.
  prompt: 'How long do rides take? Park path: 60 in dry weather with 15 minutes, 40 in rain with 25. Main street:
    20 in dry weather with 10 minutes, 80 in rain with 20.'
  reference_answer: 'Dry: 15 against 10. Rain: 25 against 20. In all: 19 against 18.'
  difficulty: 3
  case_of: river-or-hill
- key: the-worst-crossings
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - These crossings were picked after their worst year.
  - What happened without a change would have happened with one, too. Subtract it.
  - 'Smaller case: with paint 9 fewer, without paint 7 fewer: the paint brings 2.'
  parts:
  - kind: number
    ask: By how many accidents did the crossings without a change go down?
    right: 5
    reply: 12 − 7 = 5.
    slips:
    - t: 7
      note: That’s where they are now.
  - kind: choice
    ask: What did the change do?
    right:
    - It prevents about 1 accident
    wrong:
    - t: It prevents 6 accidents
      note: 5 of them would have gone anyway.
    - t: It prevents half of all accidents
      note: Without paint, it was nearly half as well.
    reply: 7 − 6 = 1.
  - kind: choice
    ask: And why did the others go down as well?
    right:
    - They were picked after a very bad year
    wrong:
    - t: The red paint nearby helped them, too
      note: They’re at other places.
    - t: The counting was sloppy
      note: You don’t need that to explain it.
    reply: In the worst year, bad luck was part of it.
  prompt: 'The 30 crossings with the most accidents in 2025. Lots give 15 of them red paint. Accidents per crossing:
    with paint from 12 to 6, without from 12 to 7.'
  reference_answer: 'With: 12 to 6. Without: 12 to 7.'
  difficulty: 3
- key: the-worst-crossings-2
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - These crossings were picked after their worst year.
  - What happened without a change would have happened with one, too. Subtract it.
  - 'Smaller case: with paint 9 fewer, without paint 7 fewer: the paint brings 2.'
  parts:
  - kind: number
    ask: By how many people did the crossings without a change go down?
    right: 12
    reply: 50 − 38 = 12.
    slips:
    - t: 38
      note: That’s where they are now.
  - kind: choice
    ask: What did the change do?
    right:
    - 18 fewer people wait
    wrong:
    - t: 30 fewer people wait
      note: 12 of them would have gone anyway.
    - t: 12 fewer people wait
      note: That’s what came on its own.
    reply: 38 − 20 = 18.
  - kind: choice
    ask: And why did the others go down as well?
    right:
    - They were picked in a very busy week
    wrong:
    - t: People there gave up cycling for good
      note: You don’t need that to explain it.
    - t: They got bikes as well
      note: Lots said no.
    reply: A record week is rarely followed by another.
  prompt: 'The 20 busiest stations of one week. Lots give 10 of them more bikes. Waiting people per evening: with
    more bikes from 50 to 20, without from 50 to 38.'
  reference_answer: 'With: 50 to 20. Without: 50 to 38.'
  difficulty: 3
  case_of: the-worst-crossings
- key: the-worst-crossings-3
  concept: regression-to-the-mean
  kind: check
  dimension: application
  format: steps
  solved:
  - These crossings were picked after their worst year.
  - What happened without a change would have happened with one, too. Subtract it.
  - 'Smaller case: with paint 9 fewer, without paint 7 fewer: the paint brings 2.'
  parts:
  - kind: number
    ask: By how many complaints did the crossings without a change go down?
    right: 7
    reply: 16 − 9 = 7.
    slips:
    - t: 9
      note: That’s where they are now.
  - kind: choice
    ask: What did the change do?
    right:
    - Nothing that shows
    wrong:
    - t: It removes 7 complaints
      note: Without a sign, 7 went away as well.
    - t: It makes people complain more
      note: It’s the same in both groups.
    reply: 9 − 9 = 0.
  - kind: choice
    ask: And why did the others go down as well?
    right:
    - They were picked after a very loud month
    wrong:
    - t: The signs could be seen from there as well
      note: They’re other streets.
    - t: People lost their voice
      note: You don’t need that to explain it.
    reply: After the loudest month comes a usual one.
  prompt: 'The 40 streets with the most noise complaints last month. Lots give 20 of them a sign. Complaints: with
    a sign from 16 to 9, without from 16 to 9.'
  reference_answer: 'With: 16 to 9. Without: 16 to 9.'
  difficulty: 3
  case_of: the-worst-crossings
- key: the-mayors-speech
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - '2025: 12 worst of 500 streets'
  - lanes built in all 12
  - '2025: 15 accidents per street'
  - '2026: 9 accidents per street'
  - 'other streets: not counted'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: after your worst day at darts, the next is better, new shirt or not.'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Worst streets get calmer anyway
    wrong:
    - t: The lanes prevent 40% of accidents
      note: How many would have gone without lanes?
    - t: Lanes cause accidents
      note: There were fewer.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line says how they were picked?
    reply: The worst 12 of 500, in a single year.
    isLog: true
  - kind: number
    ask: How many accidents fewer per street is that?
    right: 6
    reply: 15 − 9 = 6. How many of these are due to the lanes, nobody knows.
    slips:
    - t: 40
      note: That’s the percentage.
    - t: 9
      note: That’s what’s left.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Equally bad streets without lanes stay at 15
    wrong:
    - t: Cyclists thank the mayor
      note: Thanks aren’t fewer accidents.
    - t: Next year’s 12 worst go down by 6 as well
      note: They would in either case.
    reply: Then nothing calms down by itself.
  prompt: 'The mayor: “We built lanes in the 12 streets with the most accidents. 40% fewer! We’ll build 100 more.”'
  reference_answer: Picked in their worst year, and nobody counted streets without lanes.
  difficulty: 4
- key: the-mayors-speech-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 400 members, 400 others
  - 'stairs in one minute:'
  - members 62, others 41
  - 'asked: who joined, and why?'
  - '“I’ve always loved sports”: 85%'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: basketball players are tall. Playing doesn’t make you grow.'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Fit people join the club
    wrong:
    - t: The club makes people fit
      note: Most of them were fit before.
    - t: The stairs were too short
      note: They were the same for both.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Which line says what members were like before?
    reply: 85% were into sports already.
    isLog: true
  - kind: number
    ask: How many of the 400 members is 85%?
    right: 340
    reply: 85% of 400 is 340.
    slips:
    - t: 85
      note: That’s the percentage.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - 'By lots: who gets in becomes fitter than who doesn’t'
    wrong:
    - t: Members feel fitter
      note: They felt fit before.
    - t: The club gets 400 more members, all of them fit
      note: More fit people would join.
    reply: Then it’s the club.
  prompt: 'The bike club: “Our members are fitter than others. Join us and get fit!”'
  reference_answer: First fit, then member. The link runs the other way.
  difficulty: 4
  case_of: the-mayors-speech
- key: the-mayors-speech-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - Elm    in time 82%, 500 rides
  - Oak    in time 70%, 500 rides
  - Elm    450 off-peak, 50 rush hour
  - Oak    100 off-peak, 400 rush hour
  - 'off-peak: Elm 84%, Oak 90%'
  solved:
  - Who was picked for the program, and by what?
  - What would have happened without it? Look for anybody who shows you that.
  - 'Smaller case: one cook gets only eggs, the other only soufflés. Who burns less?'
  parts:
  - kind: choice
    ask: 'Your claim: what do these numbers show?'
    right:
    - Oak gets most of the rush hour
    wrong:
    - t: Elm is the faster street
      note: Off-peak, Oak is ahead with 90% to 84%.
    - t: Oak has more traffic lights
      note: Nothing here says so.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 4
    miss: Which line shows the harder share?
    reply: 400 of 500 rides in rush hour.
    isLog: true
  - kind: number
    ask: How many of the 100 off-peak rides on Oak were in time?
    right: 90
    reply: 90% of 100 is 90.
    slips:
    - t: 84
      note: That’s Elm.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Elm is ahead in rush hour and off-peak
    wrong:
    - t: Elm is ahead in next month’s total as well
      note: With the same mix, of course.
    - t: People like Elm better
      note: Liking isn’t being in time.
    reply: But off-peak, Oak is ahead. So the total misleads.
  prompt: 'The traffic office: “On Elm Street, more bike rides arrive in time than on Oak Street. So Elm is faster!”'
  reference_answer: The total mixes street and rush hour. Compare each on its own.
  difficulty: 4
  case_of: the-mayors-speech
- key: lanes-cause-1
  concept: correlation-or-cause
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: No, large fires need more people
    correct: true
  - text: Yes, they seem to do a lot of damage
    note: Then an empty street would be best.
  - text: No, the numbers are made up
    note: They’re right. The reason is another one.
  prompt: The more firefighters at a fire, the greater the damage. Send fewer?
  reference_answer: Large fires bring both.
  difficulty: 3
- key: lanes-cause-2
  concept: correlation-or-cause
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Lanes raise rents:
    - People pay more to live by a lane
    Rents bring lanes:
    - Rich areas demand lanes, and get them
    Both from elsewhere:
    - A new subway brings lanes and high rents
  replies:
  - piece: Rich areas demand lanes, and get them
    note: First the rent, then the lane.
  prompt: “Areas with bike lanes have higher rents.” Which story is which?
  reference_answer: Three stories for one link.
  difficulty: 3
- key: lanes-assign-1
  concept: random-assignment
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 60
  tolerance: 0
  unit: '%'
  prompt: 'Lots choose 60 streets for lanes. In 12 of them, the lane never gets built. In 36 of all 60, traffic
    gets calmer. Count as drawn: what share, in %?'
  reference_answer: 36 of 60. Not of 48.
  difficulty: 2
- key: lanes-assign-2
  concept: random-assignment
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: The groups aren’t separate anymore
    correct: true
  - text: The lots were unfair
    note: They were fair. The trouble comes after.
  - text: There are too many cars for a test
    note: The number isn’t the trouble. They move to the other group.
  prompt: Lots choose streets, but next to each street with a lane, cars move over to the street without one. What’s
    wrong?
  reference_answer: The groups influence each other.
  difficulty: 3
- key: lanes-simpson-1
  concept: simpsons-paradox
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 5.4
  tolerance: 0
  unit: rides
  prompt: 'Before: 60 commuters with 10 rides a week, 40 tourists with 2. Now: 60 commuters with 11, 140 tourists
    with 3. What’s the average now?'
  reference_answer: 660 + 420 = 1,080, over 200. Before it was 6.8, though both groups ride more.
  difficulty: 2
- key: lanes-simpson-2
  concept: simpsons-paradox
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    'Yes':
    - Width of the street
    - Cars per day before the lane
    'No':
    - Number of bikes after the lane
  replies:
  - piece: Number of bikes after the lane
    note: The lane brought them. That belongs to its effect.
  prompt: You compare accidents on streets with and without a lane. By what may you split?
  reference_answer: By what was there before the lane.
  difficulty: 3
- key: lanes-regress-1
  concept: regression-to-the-mean
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 24
  tolerance: 0
  unit: accidents
  prompt: A street usually has 20 accidents a year, and this year 32. A third of such a distance stays. How many
    do you expect next year?
  reference_answer: A third of 12 is 4.
  difficulty: 2
- key: lanes-regress-2
  concept: regression-to-the-mean
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: You can’t tell, zero was partly luck
    correct: true
  - text: Yes, a lane would have prevented them
    note: Zero was unusual. Three may be usual.
  - text: No, streets take turns
    note: Nobody hands out accidents in turns.
  prompt: The safest street of 2025 had no accidents, so it got no lane. In 2026 it had three. Was that a mistake?
  reference_answer: Zero was good luck, too.
  difficulty: 3
- key: lanes-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - List all streets that could get a lane
  - Draw lots for half of them
  - Count accidents per ride on all streets
  - Compare the two halves
  prompt: The mayor wants a fair test for 50 streets. Put it in order.
  reference_answer: Pick, draw, count, compare.
  difficulty: 2
- key: lanes-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: You picked the {{worst}} streets, and those get calmer {{anyway}}. Please count equally bad streets {{without}}
    a lane.
  decoys:
  - best
  - never
  - with
  prompt: “40% fewer accidents in our worst streets!” Write the mayor one sentence.
  reference_answer: How picked, and compared with whom.
  difficulty: 1
---

## The city argues {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: correlation-or-cause -->
<!-- short -->

Bike lanes: dangerous or great? Everybody has numbers. Five new problems, and nobody tells you which idea fits. Miss one, and it comes back with new numbers.

<!-- task: why-more-accidents -->

<!-- task: lots-for-streets -->

<!-- task: river-or-hill -->

<!-- task: the-worst-crossings -->

<!-- task: the-mayors-speech -->

### Unit done
You now ask what most people forget in an argument: compared with **whom**?

Next puzzle: your model hits every single one of last month’s numbers. Exactly. Why should that **worry** you?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **A link has three stories:** this causes that, that causes this, something else causes both. Say what you saw, and not more.
- **Like with like:** compare fans with fans. It helps, if you know what to compare.
- **Random assignment:** chance decides who gets what. Evens out everything, also what nobody knows. Then hands off, and count all as drawn.
- **Simpson’s paradox:** a total mixes how good somebody is with what they were given. Split by what was there before, not by what the treatment caused.
- **Regression to the mean:** whoever was picked for an extreme result comes closer to usual by themselves. Compare with others picked in the same way.
- **A success story:** how were they picked? What would have happened anyway? What’s left?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Experimental design and ethics](https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Introduction to Modern Statistics](https://openintro.org/book/ims) a free textbook from OpenIntro.
