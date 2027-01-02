---
slug: checkpoint-used-cars
title: 'Checkpoint: Used-car prices'
objectives:
- Decide which price model to trust
- Spot a test that was spoiled
concepts:
- linear-regression
- overfitting
- held-out-testing
- maximum-likelihood
- claim-and-evidence
exercises:
- key: the-price-line
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - Start, minus what each step takes off.
  - What’s left over is what the line doesn’t know. What might that be?
  - 'Smaller case: 10 − 2 × 3 = 4. It costs 3. So 1 cheaper than the line says.'
  parts:
  - kind: number
    ask: What does the line say, in $?
    right: 12000
    reply: 20,000 − 100 × 80 = 12,000.
    slips:
    - t: 28000
      note: More miles make a car cheaper.
    - t: 8000
      note: That’s what comes off.
  - kind: number
    ask: How much cheaper is it than that, in $?
    right: 2500
    reply: 12,000 − 9,500 = 2,500.
    slips:
    - t: 9500
      note: That’s the price.
  - kind: choice
    ask: What do you make of it?
    right:
    - Ask what the line doesn’t know
    wrong:
    - t: A bargain, buy it at once
      note: Perhaps it’s been in an accident. The line knows only miles.
    - t: The seller clearly can’t calculate
      note: They may know something about the car.
    reply: An accident, for example, or a worn clutch.
  prompt: 'For one kind of car: price = 20,000 − 100 × thousands of miles. One with 80 thousand miles costs $9,500.'
  reference_answer: The line says \$12,000. It costs \$9,500.
  difficulty: 3
- key: the-price-line-2
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - Start, minus what each step takes off.
  - What’s left over is what the line doesn’t know. What might that be?
  - 'Smaller case: 10 − 2 × 3 = 4. It costs 3. So 1 cheaper than the line says.'
  parts:
  - kind: number
    ask: What does the line say, in $?
    right: 21000
    reply: 30,000 − 150 × 60 = 21,000.
    slips:
    - t: 39000
      note: More miles make a car cheaper.
    - t: 9000
      note: That’s what comes off.
  - kind: number
    ask: How much cheaper is it than that, in $?
    right: 2000
    reply: 21,000 − 19,000 = 2,000.
    slips:
    - t: 19000
      note: That’s the price.
  - kind: choice
    ask: What do you make of it?
    right:
    - Look for a reason before you pay
    wrong:
    - t: It’s too expensive for so many miles
      note: The line says $21,000. It’s cheaper.
    - t: Miles don’t matter for vans
      note: 'They do: $150 for each thousand.'
    reply: The line knows only miles. Look under the hood.
  prompt: 'For small vans: price = 30,000 − 150 × thousands of miles. One with 60 thousand miles costs $19,000.'
  reference_answer: The line says \$21,000. It costs \$19,000.
  difficulty: 3
  case_of: the-price-line
- key: the-price-line-3
  concept: linear-regression
  kind: check
  dimension: application
  format: steps
  solved:
  - Start, minus what each step takes off.
  - What’s left over is what the line doesn’t know. What might that be?
  - 'Smaller case: 10 − 2 × 3 = 4. It costs 3. So 1 cheaper than the line says.'
  parts:
  - kind: number
    ask: What does the line say, in $?
    right: 25000
    reply: 35,000 − 200 × 50 = 25,000.
    slips:
    - t: 45000
      note: More miles make a car cheaper.
    - t: 10000
      note: That’s what comes off.
  - kind: number
    ask: How much cheaper is it than that, in $?
    right: 800
    reply: 25,000 − 24,200 = 800.
    slips:
    - t: 24200
      note: That’s the price.
  - kind: choice
    ask: What do you make of it?
    right:
    - Within what’s normal, perhaps
    wrong:
    - t: Somebody must be cheating here
      note: Cars vary. Few are right on the line.
    - t: The line is wrong
      note: Each line misses nearly every car by a bit.
    reply: First ask how far off the line usually is. If that’s $1,000, this is nothing special.
  prompt: 'For electric cars: price = 35,000 − 200 × thousands of miles. One with 50 thousand miles costs $24,200.'
  reference_answer: The line says \$25,000. It costs \$24,200.
  difficulty: 3
  case_of: the-price-line
- key: whom-to-trust
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model          old      new
  - average       6000     6100
  - age+miles     1500     1600
  - + 5 more      1100     1300
  - + 300 more      20     4800
  solved:
  - Your car isn’t in the old list.
  - Look at the new column, then compare it with the old one.
  - 'Smaller case: old 0, new 900, or old 300, new 350? Take the second.'
  parts:
  - kind: line
    ask: Tap the one you’d trust with your own money.
    right: 4
    miss: Is that the smallest miss on new cars?
    reply: $1,300 off on new cars. Nobody gets lower.
    isLog: true
  - kind: choice
    ask: What’s wrong with “+ 300 more”?
    right:
    - It learned the old cars by heart
    wrong:
    - t: It knows too little
      note: It knows 300 things more than the others.
    - t: New cars are always dearer than old ones
      note: Then all apps would be worse on them.
    reply: 20 on old ones, 4,800 on new ones.
  prompt: Four apps tell you what your car is worth. You see by how many dollars each is off.
  reference_answer: The smallest miss on new cars is $1,300.
  difficulty: 3
- key: whom-to-trust-2
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model          old      new
  - same price    7000     7000
  - age           2500     2600
  - age+miles     1400     1500
  - plate no.        0     7200
  solved:
  - Your car isn’t in the old list.
  - Look at the new column, then compare it with the old one.
  - 'Smaller case: old 0, new 900, or old 300, new 350? Take the second.'
  parts:
  - kind: line
    ask: Tap the one you’d trust with your own money.
    right: 4
    miss: Is that the smallest miss on new cars?
    reply: $1,500 off on new cars.
    isLog: true
  - kind: choice
    ask: What’s wrong with “plate no.”?
    right:
    - It knows each car by its number
    wrong:
    - t: License plates are too short to be useful
      note: They’re long enough to tell cars apart. That’s the trouble.
    - t: It needs more old cars
      note: A number tells you nothing about the value, with any number of cars.
    reply: A new car has a new number, and then it’s lost.
  prompt: A dealer tries four models. You see by how many dollars each is off.
  reference_answer: The smallest miss on new cars is $1,500.
  difficulty: 3
  case_of: whom-to-trust
- key: whom-to-trust-3
  concept: overfitting
  kind: check
  dimension: application
  format: steps
  code:
  - model          old      new
  - age            900      950
  - + miles        600      640
  - + color        590      650
  - + all photos     5     1800
  solved:
  - Your car isn’t in the old list.
  - Look at the new column, then compare it with the old one.
  - 'Smaller case: old 0, new 900, or old 300, new 350? Take the second.'
  parts:
  - kind: line
    ask: Tap the one you’d trust with your own money.
    right: 3
    miss: Is that the smallest miss on new ones?
    reply: $640 off on new ones. Simple, and best.
    isLog: true
  - kind: choice
    ask: What’s wrong with “+ all photos”?
    right:
    - It recognizes old ones by photo
    wrong:
    - t: Photos show too little
      note: They show so much that it knows each one again.
    - t: Motorcycles can’t be priced by anyone
      note: $640 off is quite good.
    reply: 5 on old ones, 1,800 on new ones.
  prompt: An AI built four models for motorcycles. You see by how many dollars each is off.
  reference_answer: The smallest miss on new cars is $640.
  difficulty: 3
  case_of: whom-to-trust
- key: a-clean-car-test
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  collect 9,000 ads
  - 2  many cars are in 3 or 4 ads
  - '3  lots: 1,000 ads as a test'
  - 4  learn from the other 8,000
  solved:
  - Would the model know this about a car that comes in tomorrow?
  - What has it seen of the test before the test?
  - 'Smaller case: whoever has seen the exam gets an A, and has learned nothing.'
  parts:
  - kind: line
    ask: Which step spoils the test?
    right: 3
    miss: Fine in itself. But where does one car end up on both sides?
    reply: The same car is on both sides.
    isLog: true
  - kind: fix
    ask: Your change.
    text: '3  lots: {{1,000 cars, with all their ads}} as a test'
    tiles:
    - t: 2,000 ads
      note: Still the same cars on both sides.
    - t: the 1,000 cheapest ads
      note: Then it’s tested on cheap cars only.
    reply: Now it’s tested on cars it has never seen.
    typed: []
    slips: []
  prompt: 'An app promises: “Off by only $200!” How did they test?'
  reference_answer: Lots for cars, not for ads.
  difficulty: 3
- key: a-clean-car-test-2
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  24 months of sales
  - '2  lots: 20% of sales as a test'
  - 3  learn from the other 80%
  - 4  off by only $300
  solved:
  - Would the model know this about a car that comes in tomorrow?
  - What has it seen of the test before the test?
  - 'Smaller case: whoever has seen the exam gets an A, and has learned nothing.'
  parts:
  - kind: line
    ask: Which step spoils the test?
    right: 2
    miss: Fine in itself. But where do days from the same week get mixed?
    reply: It knew sales from the same week.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 2  {{the newest 4 months}} as a test
    tiles:
    - t: the oldest 4 months
      note: Then it predicts the past from the future.
    - t: the months it hits best
      note: Then it will always look good.
    reply: 'That’s what it’s like in real life: the future is missing.'
    typed: []
    slips: []
  prompt: A dealer wants to know what prices will be next month. How did they test?
  reference_answer: For a forecast, test on the newest months.
  difficulty: 3
  case_of: a-clean-car-test
- key: a-clean-car-test-3
  concept: held-out-testing
  kind: check
  dimension: application
  format: steps
  code:
  - 1  lock away 2,000 cars
  - 2  learn from the other 8,000
  - 3  test all 60 on the 2,000
  - 4  report the best of the 60
  solved:
  - Would the model know this about a car that comes in tomorrow?
  - What has it seen of the test before the test?
  - 'Smaller case: whoever has seen the exam gets an A, and has learned nothing.'
  parts:
  - kind: line
    ask: Which step spoils the test?
    right: 4
    miss: That step is right. Where is the chosen one reported without a fresh check?
    reply: The best of 60 was also the luckiest.
    isLog: true
  - kind: fix
    ask: Your change.
    text: 4  report the best {{after a test on fresh cars}}
    tiles:
    - t: three, for safety
      note: All three were picked by the same test.
    - t: one, rounded up
      note: It’s too good already.
    reply: Fresh cars know nothing of the 60 tries.
    typed: []
    slips: []
  prompt: An AI compares 60 models for car prices. How did they test?
  reference_answer: Choosing uses up the test. Then you need a fresh one.
  difficulty: 3
  case_of: a-clean-car-test
- key: which-dealer
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - Pretend it’s the one dealer, then the other.
  - Multiply, one chance per car. Then compare.
  - 'Smaller case: 50% twice is 25%. 10% twice is 1%.'
  parts:
  - kind: number
    ask: 'North: how likely is “defect, defect”, in %?'
    right: 4
    reply: 20% × 20% = 4%.
    slips:
    - t: 20
      note: That’s for one car only.
  - kind: number
    ask: South, in %?
    right: 36
    reply: 60% × 60% = 36%.
    slips:
    - t: 60
      note: That’s for one car only.
  - kind: choice
    ask: What do you take from that?
    right:
    - It speaks for South, without proving it
    wrong:
    - t: It was South, that’s certain with two defects
      note: North also sells two bad ones now and then.
    - t: It was North
      note: 4% against 36%.
    reply: 36 against 4.
  prompt: At dealer North, 20% of cars have a hidden defect, at dealer South 60%. You’ve lost the receipt. Both
    cars you bought there have one.
  reference_answer: 'North: 4%. South: 36%.'
  difficulty: 3
- key: which-dealer-2
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - Pretend it’s the one dealer, then the other.
  - Multiply, one chance per car. Then compare.
  - 'Smaller case: 50% twice is 25%. 10% twice is 1%.'
  parts:
  - kind: number
    ask: 'Honest: how likely is “000, 000, 000”, in %?'
    right: 0.1
    reply: 10% × 10% × 10% = 0.1%.
    slips:
    - t: 10
      note: That’s for one car only.
  - kind: number
    ask: Cheater, in %?
    right: 12.5
    reply: 50% × 50% × 50% = 12.5%.
    slips:
    - t: 50
      note: That’s for one car only.
  - kind: choice
    ask: What do you take from that?
    right:
    - Be careful, it fits a cheater better
    wrong:
    - t: They’re certainly cheating, call the police
      note: Most sellers are honest, and some like to round.
    - t: It means nothing
      note: 12.5% against 0.1%.
    reply: 125 times as likely. But ask how common cheaters are, too.
  prompt: 'A mileage counter: honest sellers have a mileage ending in 000 in 10% of ads, cheaters in 50%. One seller
    has three ads, all ending in 000.'
  reference_answer: 'Honest: 0.1%. Cheater: 12.5%.'
  difficulty: 3
  case_of: which-dealer
- key: which-dealer-3
  concept: maximum-likelihood
  kind: check
  dimension: application
  format: steps
  solved:
  - Pretend it’s the one dealer, then the other.
  - Multiply, one chance per car. Then compare.
  - 'Smaller case: 50% twice is 25%. 10% twice is 1%.'
  parts:
  - kind: number
    ask: 'Garage A: how likely is “repair, repair, nothing”, in %?'
    right: 6.3
    reply: 30% × 30% × 70% = 6.3%.
    slips:
    - t: 30
      note: That’s for one car only.
  - kind: number
    ask: Garage B, in %?
    right: 8.1
    reply: 90% × 90% × 10% = 8.1%.
    slips:
    - t: 90
      note: That’s for one car only.
  - kind: choice
    ask: What do you take from that?
    right:
    - It fits B slightly better
    wrong:
    - t: It was garage B, that’s for sure
      note: 8.1% against 6.3%. That’s close.
    - t: It was A, for sure
      note: 6.3% against 8.1%.
    reply: 8.1 against 6.3. Hardly a difference.
  prompt: 'Garage A finds something to repair in 30% of cars, garage B in 90%. A friend took three cars to one of
    them: repair, repair, nothing.'
  reference_answer: 'Garage A: 6.3%. Garage B: 8.1%.'
  difficulty: 3
  case_of: which-dealer
- key: the-red-car-claim
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'learned from: 5,000 cars'
  - 'one clue: “final sale price”'
  - 'tested on: the same 5,000'
  - '20 new cars: off by $3,000'
  - 'car prices: steady all year'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: guess what’s in the box, once you’ve looked inside.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - It knew the answer
    wrong:
    - t: Prices went crazy
      note: 'The list says: steady all year.'
    - t: You picked 20 odd cars
      note: All 20? First look at the clues.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line gives the answer away?
    reply: The final price is known only after the sale.
    isLog: true
  - kind: number
    ask: How many times as far off is it as promised?
    right: 60
    reply: 3,000 ÷ 50 = 60.
    slips:
    - t: 2950
      note: That’s how much more, in dollars.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Without that clue, it’s off by $50 on new cars
    wrong:
    - t: With that clue, it’s off by only $50 once again
      note: With the answer, everybody is right.
    - t: The app has five stars
      note: Stars don’t calculate prices.
    reply: Then it really can do it.
  prompt: 'An app: “Our model was **never** off by more than \$50!” You try it on 20 new cars, and it’s off by \$3,000.'
  reference_answer: The final price was among the clues. For a car not yet sold, it’s missing.
  difficulty: 4
- key: the-red-car-claim-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 'red cars: average $16,500'
  - 'others: average $15,000'
  - 'red: 70% are sports cars'
  - 'others: 10% are sports cars'
  - 'same model, red or not: +$20'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: ice cream trucks are out on hot days. They don’t heat anything.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - Red mostly means sports car
    wrong:
    - t: The color red is worth $1,500
      note: With the same model, it’s $20.
    - t: Red cars are older
      note: Nothing here says so.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 5
    miss: Which line compares like with like?
    reply: 'Same model: $20.'
    isLog: true
  - kind: number
    ask: How much of the \$1,500 isn’t due to the color, in \$?
    right: 1480
    reply: 1,500 − 20 = 1,480.
    slips:
    - t: 20
      note: That’s the color’s part.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Cars painted red by lots sell for $1,500 more
    wrong:
    - t: More and more red sports cars sell for a good price
      note: That’s the sports car again.
    - t: Buyers say they like red
      note: Liking isn’t paying.
    reply: Lots don’t look at the model.
  prompt: 'A dealer: “Red cars sell for $1,500 more. Paint yours red!”'
  reference_answer: The color comes with the kind of car. Paint won’t make it a sports car.
  difficulty: 4
  case_of: the-red-car-claim
- key: the-red-car-claim-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - 50 additives tested
  - 'limit for luck: 5% each'
  - 'number 23: 8% less gas'
  - 'tested in: 6 cars'
  - 'tested again: not yet'
  solved:
  - Compare how good it was on old data and on new data.
  - Was last month ever a test? Or had the model seen it already?
  - 'Smaller case: the best of 50 dice throwers isn’t talented.'
  parts:
  - kind: choice
    ask: 'Your claim: what happened?'
    right:
    - With 50 tries, luck wins somewhere
    wrong:
    - t: Number 23 saves 8% of gas for sure
      note: 6 cars, and the best of 50.
    - t: Additives are all a fraud
      note: You don’t know that either.
    reply: Now show it.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line says how many chances luck had?
    reply: 50 chances.
    isLog: true
  - kind: number
    ask: How many of 50 useless ones get past the limit by luck, on average?
    right: 2.5
    reply: 5% of 50 is 2.5.
    slips:
    - t: 5
      note: 5% of 50.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Number 23 wins again, alone, in 100 new cars
    wrong:
    - t: Number 23 is printed in bold
      note: Ink saves no gas.
    - t: Another one wins clearly among 50 new ones
      note: That’s what luck does.
    reply: Luck rarely wins twice.
  prompt: 'A magazine: “We tested 50 additives for gas. Number 23 saves 8%!”'
  reference_answer: The best of 50, tested in 6 cars. Test it again, alone.
  difficulty: 4
  case_of: the-red-car-claim
- key: cars-line-1
  concept: linear-regression
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 15000
  tolerance: 0
  unit: $
  prompt: Price = 24,000 − 1,500 × years. What does the line say for a car that’s 6 years old, in $?
  reference_answer: 24,000 − 9,000.
  difficulty: 2
- key: cars-line-2
  concept: linear-regression
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: It’s being used outside what it saw
    correct: true
  - text: You get money for taking the old car
    note: Nobody pays you to.
  - text: The line was calculated wrongly
    note: For 1 to 10 years, it may be just right.
  prompt: The same line, 24,000 − 1,500 × years, says −$6,000 for a car that’s 20 years old. What happened?
  reference_answer: The line was made from younger cars.
  difficulty: 3
- key: cars-over-1
  concept: overfitting
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    By heart:
    - \$10 and \$5,000
    Too simple:
    - \$6,000 and \$6,100
    Usable:
    - \$900 and \$1,000
  replies:
  - piece: \$6,000 and \$6,100
    note: No gap, but far off on both.
  prompt: Three price apps, off on old cars and on new cars. Sort them.
  reference_answer: Look at the gap, then at the size.
  difficulty: 3
- key: cars-over-2
  concept: overfitting
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: 14 exceptions for 15 cars explain nothing
    correct: true
  - text: It’s never been wrong, so it has to be true
    note: It was made to fit those 15.
  - text: He needs a fifteenth exception
    note: Then it fits even better, and is worth even less.
  prompt: Your uncle has a theory with 14 exceptions. It explains all 15 cars he’s ever had. What do you say?
  reference_answer: One exception per car.
  difficulty: 3
- key: cars-held-1
  concept: held-out-testing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 50
  tolerance: 0
  unit: '%'
  prompt: “Three out of four prices right!” It was 12 of only 16 cars, so give or take 25 points. How good is the
    app at the low end, in %?
  reference_answer: 75 − 25. No better than a coin.
  difficulty: 2
- key: cars-held-2
  concept: held-out-testing
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - years = [2023, 2026, 2024, 2025]
  - years = sorted(years)
  - test = years[:2]
  - print(test)
  wrong: 2
  fix: test = years[-2:]
  decoys:
  - test = years[1:3]
  - test = years[::2]
  replies:
  - piece: test = years[::2]
    note: That’s every second one.
  prompt: 'Cars come as (year, price). The newest 2 should be the test. The code should print their years: [2025,
    2026]. Fix the wrong line.'
  reference_answer: Sort by year, and take the last two.
  difficulty: 3
- key: cars-likely-1
  concept: maximum-likelihood
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 21
  tolerance: 0
  unit: '%'
  prompt: At a dealer, 30% of cars have rust. How likely is “rust, then no rust”, in %?
  reference_answer: 30% × 70%.
  difficulty: 2
- key: cars-likely-2
  concept: maximum-likelihood
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    How well it explains it:
    - A loose exhaust nearly always rattles
    How common it is:
    - Loose screws are found in 1 of 10 cars
  replies:
  - piece: Loose screws are found in 1 of 10 cars
    note: That’s true before anything rattles.
  prompt: Your car rattles. What does each sentence tell you?
  reference_answer: Explaining it, or being common?
  difficulty: 3
- key: cars-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: order
  items:
  - Pick 20 cars that aren’t sold yet
  - Write down what the app says
  - Wait until they’re sold
  - Compare, and take the usual miss
  prompt: You want to check whether an app knows what your car is worth. Put it in order.
  reference_answer: Write down first, then compare.
  difficulty: 2
- key: cars-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  text: Had it {{seen}} these cars before? Please show me its usual {{miss}} on cars that were {{new}} to it.
  decoys:
  - painted
  - success
  - old
  prompt: “Our app was 100% right on 5,000 cars!” Write one sentence back.
  reference_answer: Had it seen them?
  difficulty: 1
---

## What’s it worth? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: linear-regression -->
<!-- short -->

You want to buy a used car. Everybody has a number for you, and some have an app. Five new problems, and nobody tells you which idea fits. Miss one, and it comes back with new numbers.

<!-- task: the-price-line -->

<!-- task: whom-to-trust -->

<!-- task: a-clean-car-test -->

<!-- task: which-dealer -->

<!-- task: the-red-car-claim -->

### Unit done
You now ask every model the one question it doesn’t like: how far off are you on data you’ve **never seen**?

Next up is the capstone. Sprout’s new page “won”. Your name goes under the message to the team.

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Linear regression:** a start and a step. The best line has the smallest sum of squared misses. It knows nothing outside of what it saw, and it never knows why.
- **Overfitting:** every number is pattern plus luck. A model with many knobs learns both by heart: perfect on old data, poor on new.
- **Held-back data:** lock the test away first, and open it once. For forecasts, take the newest. Keep each person, or each car, on one side.
- **Maximum likelihood:** pretend each explanation is true. Under which one would you most often see this? Then ask how common it is.
- **Perfect is a warning:** learned by heart, or the answer was among the clues.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Prediction](https://openstax.org/books/introductory-statistics-2e/pages/12-5-prediction) in Introductory Statistics 2e by OpenStax, a free textbook.
- [Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting) from Google’s free machine learning course.
