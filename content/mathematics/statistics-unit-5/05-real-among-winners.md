---
slug: real-among-winners
title: Base rates and false alarms
objectives:
- Work out how many winners are real
- Say when one test isn’t enough
concepts:
- real-among-winners
exercises:
- key: count-the-winners
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Two kinds of winners. Count both.
  - Good ideas times what the test finds, useless ideas times false alarms. Then put them together.
  - 'Smaller case: 100 ideas, 20 good. Finds half of them: 10. Useless 80, 5%: 4. So 10 of 14 winners work.'
  parts:
  - kind: number
    ask: How many good ideas win?
    right: 120
    reply: 60% of 200 is 120.
    slips:
    - t: 200
      note: The test finds only 60% of them.
  - kind: number
    ask: How many useless ideas win as well?
    right: 40
    reply: 5% of 800 is 40.
    slips:
    - t: 50
      note: 'Only useless ones can ring falsely: 800 of them.'
  - kind: number
    ask: What share of all winners really works, in %?
    right: 75
    reply: 120 of 160 is 75%.
    slips:
    - t: 95
      note: The 5% are of useless ideas, not of winners.
    - t: 60
      note: That’s how many good ones are found.
  prompt: An app company. 1,000 ideas a year, 200 of them really work. The test finds 60% of the good ones and rings
    falsely for 5% of the useless ones.
  reference_answer: '120 real and 40 false winners: 120 of 160 is 75%.'
  difficulty: 2
- key: count-the-winners-2
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Two kinds of winners. Count both.
  - Good ideas times what the test finds, useless ideas times false alarms. Then put them together.
  - 'Smaller case: 100 ideas, 20 good. Finds half of them: 10. Useless 80, 5%: 4. So 10 of 14 winners work.'
  parts:
  - kind: number
    ask: How many good ideas win?
    right: 60
    reply: 60% of 100 is 60.
    slips:
    - t: 100
      note: The test finds only 60% of them.
  - kind: number
    ask: How many useless ideas win as well?
    right: 90
    reply: 10% of 900 is 90.
    slips:
    - t: 100
      note: 'Only useless ones can ring falsely: 900 of them.'
  - kind: number
    ask: What share of all winners really works, in %?
    right: 40
    reply: 60 of 150 is 40%.
    slips:
    - t: 90
      note: The 10% are of useless ideas, not of winners.
    - t: 60
      note: That’s how many good ones are found.
  prompt: A drug company. 1,000 ideas a year, 100 of them really work. The test finds 60% of the good ones and rings
    falsely for 10% of the useless ones.
  reference_answer: '60 real and 90 false winners: 60 of 150 is 40%.'
  difficulty: 2
  case_of: count-the-winners
- key: count-the-winners-3
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Two kinds of winners. Count both.
  - Good ideas times what the test finds, useless ideas times false alarms. Then put them together.
  - 'Smaller case: 100 ideas, 20 good. Finds half of them: 10. Useless 80, 5%: 4. So 10 of 14 winners work.'
  parts:
  - kind: number
    ask: How many good ideas win?
    right: 30
    reply: 30% of 100 is 30.
    slips:
    - t: 100
      note: The test finds only 30% of them.
  - kind: number
    ask: How many useless ideas win as well?
    right: 20
    reply: 5% of 400 is 20.
    slips:
    - t: 25
      note: 'Only useless ones can ring falsely: 400 of them.'
  - kind: number
    ask: What share of all winners really works, in %?
    right: 60
    reply: 30 of 50 is 60%.
    slips:
    - t: 95
      note: The 5% are of useless ideas, not of winners.
    - t: 30
      note: That’s how many good ones are found.
  prompt: A seed company. 500 ideas a year, 100 of them really work. The test finds 30% of the good ones and rings
    falsely for 5% of the useless ones.
  reference_answer: '30 real and 20 false winners: 30 of 50 is 60%.'
  difficulty: 2
  case_of: count-the-winners
- key: whom-to-believe
  concept: real-among-winners
  kind: check
  dimension: application
  format: sort
  groups:
    One clear test is enough:
    - A larger button is clicked more
    I’d want a second test:
    - A moon calendar doubles sales
    - Thinking of plants makes them grow
  replies:
  - piece: A moon calendar doubles sales
    note: Of a hundred ideas like this, perhaps none works.
  prompt: Each time, a good test says yes, p = 3%. Whom do you believe right away?
  reference_answer: The more often such things are true, the more a yes is worth. Rare things need more proof.
  difficulty: 2
- key: whom-to-believe-2
  concept: real-among-winners
  kind: check
  dimension: application
  format: sort
  groups:
    One clear test is enough:
    - Shorter forms get finished more
    - Plants grow more in the light
    I’d want a second test:
    - A single word triples sign-ups
  replies:
  - piece: A single word triples sign-ups
    note: Effects that large are rare. Probably luck helped.
  prompt: Each time, a good test says yes, p = 3%. Whom do you believe right away?
  reference_answer: The more often such things are true, the more a yes is worth. Rare things need more proof.
  difficulty: 2
  case_of: whom-to-believe
- key: whom-to-believe-3
  concept: real-among-winners
  kind: check
  dimension: application
  format: sort
  groups:
    One clear test is enough:
    - People sleep worse after strong coffee
    I’d want a second test:
    - A stone under the pillow cures colds
    - One smile adds ten years to your life
  replies:
  - piece: One smile adds ten years to your life
    note: A huge effect from a tiny cause. That’s rare.
  prompt: Each time, a good test says yes, p = 3%. Whom do you believe right away?
  reference_answer: The more often such things are true, the more a yes is worth. Rare things need more proof.
  difficulty: 2
  case_of: whom-to-believe
- key: test-them-again
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Real ones win again and again. Lucky ones don’t.
  - Take the share for each pile on its own.
  - 'Smaller case: 10 real, 10 lucky. 80% and 10%: 8 and 1 are left.'
  parts:
  - kind: number
    ask: How many real ones win again?
    right: 64
    reply: 80% of 80 is 64.
    slips:
    - t: 80
      note: Only 80% of them are found.
  - kind: number
    ask: How many lucky ones win again?
    right: 2
    reply: 5% of 40 is 2.
    slips:
    - t: 40
      note: Luck rarely strikes twice.
    - t: 0
      note: Some are lucky twice.
  - kind: choice
    ask: What does the second test do?
    right:
    - It throws out nearly all lucky ones
    wrong:
    - t: It proves each remaining winner for certain
      note: 2 lucky ones slipped through.
    - t: Nothing new, they’ve already won
      note: Lucky ones mostly lose the second time.
    reply: Luck rarely strikes twice in the same place.
  prompt: An app company. 120 winners, of which 80 are real and 40 are lucky. All of them are tested again with
    new people. The test finds 80% of real ones and rings falsely for 5%.
  reference_answer: '64 real, 2 lucky ones left. Real: about 97%, up from 67%.'
  difficulty: 3
- key: test-them-again-2
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Real ones win again and again. Lucky ones don’t.
  - Take the share for each pile on its own.
  - 'Smaller case: 10 real, 10 lucky. 80% and 10%: 8 and 1 are left.'
  parts:
  - kind: number
    ask: How many real ones win again?
    right: 40
    reply: 80% of 50 is 40.
    slips:
    - t: 50
      note: Only 80% of them are found.
  - kind: number
    ask: How many lucky ones win again?
    right: 5
    reply: 5% of 100 is 5.
    slips:
    - t: 100
      note: Luck rarely strikes twice.
    - t: 0
      note: Some are lucky twice.
  - kind: choice
    ask: What does the second test do?
    right:
    - It throws out nearly all lucky ones
    wrong:
    - t: It proves each remaining winner for certain
      note: 5 lucky ones slipped through.
    - t: Nothing new, they’ve already won
      note: Lucky ones mostly lose the second time.
    reply: Luck rarely strikes twice in the same place.
  prompt: A drug company. 150 winners, of which 50 are real and 100 are lucky. All of them are tested again with
    new people. The test finds 80% of real ones and rings falsely for 5%.
  reference_answer: '40 real, 5 lucky ones left. Real: about 89%, up from 33%.'
  difficulty: 3
  case_of: test-them-again
- key: test-them-again-3
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  solved:
  - Real ones win again and again. Lucky ones don’t.
  - Take the share for each pile on its own.
  - 'Smaller case: 10 real, 10 lucky. 80% and 10%: 8 and 1 are left.'
  parts:
  - kind: number
    ask: How many real ones win again?
    right: 45
    reply: 75% of 60 is 45.
    slips:
    - t: 60
      note: Only 75% of them are found.
  - kind: number
    ask: How many lucky ones win again?
    right: 1
    reply: 5% of 20 is 1.
    slips:
    - t: 20
      note: Luck rarely strikes twice.
    - t: 0
      note: Some are lucky twice.
  - kind: choice
    ask: What does the second test do?
    right:
    - It throws out nearly all lucky ones
    wrong:
    - t: It proves each remaining winner for certain
      note: 1 lucky one slipped through.
    - t: Nothing new, they’ve already won
      note: Lucky ones mostly lose the second time.
    reply: Luck rarely strikes twice in the same place.
  prompt: A seed company. 80 winners, of which 60 are real and 20 are lucky. All of them are tested again with new
    people. The test finds 75% of real ones and rings falsely for 5%.
  reference_answer: '45 real, 1 lucky ones left. Real: about 98%, up from 75%.'
  difficulty: 3
  case_of: test-them-again
- key: five-percent-of-what
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  code:
  - 400 ideas tested
  - 'false alarms allowed: 5%'
  - 35 winners
  - so 95% of our winners are real
  solved:
  - 5% of what?
  - The 5% are of useless ideas. The winners are another group.
  - 'Smaller case: 5% of healthy people get a false alarm. In a town where nobody is ill, all alarms are false.'
  parts:
  - kind: line
    ask: Tap the line that turns the 5% around.
    right: 4
    miss: Which line applies the 5% to winners?
    reply: The 5% are of useless ideas.
    isLog: true
  - kind: number
    ask: 380 of the 400 ideas were useless. How many of them won by luck?
    right: 19
    reply: 5% of 380 is 19. So 19 of 35 winners are duds.
    slips:
    - t: 20
      note: 5% of the useless ones only.
    - t: 2
      note: That’s 5% of the winners. Take it of 380.
  - kind: choice
    ask: What raises the share of real winners?
    right:
    - Testing better ideas
    wrong:
    - t: Testing many more wild ideas
      note: Then even more winners are lucky.
    - t: Looking at the winners more closely
      note: Looking doesn’t make them real. A second test shows it.
    reply: The more good ideas go in, the more real winners come out.
  prompt: A team sums up its year.
  reference_answer: 19 of 35 winners are duds, though every test worked as agreed.
  difficulty: 3
- key: five-percent-of-what-2
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  code:
  - 1,000 studies were run
  - 60 found something new
  - 'false alarms allowed: 5%'
  - so only 3 of the 60 are wrong
  solved:
  - 5% of what?
  - The 5% are of useless ideas. The winners are another group.
  - 'Smaller case: 5% of healthy people get a false alarm. In a town where nobody is ill, all alarms are false.'
  parts:
  - kind: line
    ask: Tap the line that turns the 5% around.
    right: 4
    miss: Which line applies the 5% to finds?
    reply: 5% of 60 is 3. But it’s 5% of the useless ones.
    isLog: true
  - kind: number
    ask: 800 of the studies looked for something that doesn’t exist. How many of them found it anyway?
    right: 40
    reply: 5% of 800 is 40. So 40 of 60 finds are false.
    slips:
    - t: 50
      note: Only 800 can ring falsely.
    - t: 3
      note: That’s the headline’s mistake.
  - kind: choice
    ask: What raises the share of real winners?
    right:
    - Running larger studies
    wrong:
    - t: Printing only the finds
      note: That hides how many were searched.
    - t: Running more small studies
      note: Small ones miss the real effects, and ring falsely as often.
    reply: Larger studies find more of the real ones. The false ones don’t grow.
  prompt: A headline about research.
  reference_answer: 40 of 60 finds are false. And nobody made a mistake.
  difficulty: 3
  case_of: five-percent-of-what
- key: five-percent-of-what-3
  concept: real-among-winners
  kind: check
  dimension: application
  format: steps
  code:
  - 100 headlines tested
  - 'limit for luck: 5%'
  - 12 winners
  - each winner is real with 95%
  solved:
  - 5% of what?
  - The 5% are of useless ideas. The winners are another group.
  - 'Smaller case: 5% of healthy people get a false alarm. In a town where nobody is ill, all alarms are false.'
  parts:
  - kind: line
    ask: Tap the line that turns the 5% around.
    right: 4
    miss: Which line turns the 5% around?
    reply: The 5% says how often useless ones win.
    isLog: true
  - kind: number
    ask: 80 headlines were no better. How many of them won by luck?
    right: 4
    reply: 5% of 80 is 4. So 8 of 12 are real, 67%.
    slips:
    - t: 5
      note: 5% of the 80 only.
    - t: 0.6
      note: That’s 5% of the winners. Take it of 80.
  - kind: choice
    ask: What raises the share of real winners?
    right:
    - A second test for the 12
    wrong:
    - t: A nicer chart of the 12
      note: Luck looks good in charts, too.
    - t: Lowering the limit to 50%
      note: Then half of the useless ones win.
    reply: Of the 4 lucky ones, hardly one wins twice.
  prompt: An AI sorts your test results.
  reference_answer: 8 of 12 winners are real. That’s two thirds, not 95%.
  difficulty: 3
  case_of: five-percent-of-what
- key: winners-recall-1
  concept: real-among-winners
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  text: The 5% are of the {{useless}} ideas. If nearly all ideas are useless, {{many}} winners are {{lucky}}.
  decoys:
  - good
  - 'no'
  - real
  prompt: “Only 5% false alarms, so 95% of our winners are real.” Finish your answer.
  reference_answer: 5% of the useless ones, not of the winners.
  difficulty: 1
- key: winners-recall-2
  concept: real-among-winners
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  answer: 0
  tolerance: 0
  unit: '%'
  prompt: None of your 200 ideas works. The test gives 5% false alarms. What share of your winners is real, in %?
  reference_answer: All 10 winners are lucky.
  difficulty: 1
- key: winners-apply-1
  concept: real-among-winners
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 60
  tolerance: 0
  unit: '%'
  prompt: 30 real and 20 lucky winners. What share is real, in %?
  reference_answer: 30 of 50.
  difficulty: 2
- key: winners-apply-2
  concept: real-among-winners
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  answer: 255
  tolerance: 0
  unit: winners
  prompt: 600 ideas, half of them good. The test finds 80% of the good ones and rings for 5% of the others. How
    many winners are there in all?
  reference_answer: 240 + 15.
  difficulty: 2
- key: winners-distinguish-1
  concept: real-among-winners
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  groups:
    Up:
    - Test only ideas with good reasons
    - Larger tests that find more
    Down:
    - Add 500 wild guesses
  replies:
  - piece: Larger tests that find more
    note: More real winners, and no more lucky ones.
  prompt: What makes the share of real winners go up?
  reference_answer: Better ideas, more power, fewer false alarms.
  difficulty: 3
- key: winners-transfer-1
  concept: real-among-winners
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  options:
  - text: Only normal mail
    correct: true
  - text: 99% spam
    note: She doesn’t get any.
  - text: Nothing at all
    note: 1% of her normal mail ends up there.
  prompt: A spam filter rings falsely for 1% of normal mail. Your grandmother gets no spam at all. What’s in her
    spam folder?
  reference_answer: Where nothing’s there, every alarm is false.
  difficulty: 3
- key: winners-connect-1
  concept: real-among-winners
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  code: true
  lines:
  - good, useless = 40, 60
  - real = good * .8
  - lucky = (good + useless) * .05
  - print(round(real + lucky, 1))
  wrong: 2
  fix: lucky = useless * .05
  decoys:
  - lucky = real * .05
  - lucky = useless * .8
  replies:
  - piece: lucky = real * .05
    note: That’s 5% of the real winners.
  prompt: '40 good and 60 useless ideas, 80% found, 5% false alarms. The code should print the number of winners:
    35.0. Fix the wrong line.'
  reference_answer: Useless ones ring at 5%, good ones at 80%.
  difficulty: 3
---

## Is the winner any good? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: real-among-winners -->
<!-- short -->

One question, one look, a good test. And an idea has won.

<!-- figure: 1 -->

### What goes in
<!-- figure: 2 -->

### Same test
<!-- figure: 3 -->

<!-- task: count-the-winners -->

<!-- task: whom-to-believe -->

## Once more, please {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: real-among-winners -->
<!-- short -->

<!-- task: test-them-again -->

<!-- task: five-percent-of-what -->

### Tell a friend
The rarer good ideas are, the less one win is worth. Luck rarely wins **twice**. So test surprising winners again.

Next puzzle: a button “won” on day three. By day fourteen, the win is gone. You now know **three** reasons why that happens.

## What goes in decides what comes out {#full-1}
<!-- locator: Full text -->

100 ideas, 10 of which really work. The test finds 80% of the good ones, so 8. It rings falsely for 10% of the 90 useless ones, so 9. That makes 17 winners, and only 8 of them are real.

You know this from base rates: a test for a rare illness hits many healthy people, simply because there are so many of them. Here useless ideas are the healthy people.

“5% false alarms” never means “95% of my winners are real”. The 5% are of useless ideas. How many of your winners are real depends on how good your ideas are and how much power your tests have.

The best remedy is cheap: **test again**. Of 8 real winners, 6 or 7 win again. Of 9 lucky ones, hardly one. And the more surprising a claim is, the more you should ask for it.

## Where it stops working {#full-2}
<!-- locator: Full text -->

You rarely know how many of your ideas work. But you can estimate: how many of last year’s winners still won when you tested them again?

And don’t overdo it. Whoever believes nothing until it’s tested five times misses good things. If a mistake is cheap, just try it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The p value and the base rate fallacy](https://www.statisticsdonewrong.com/p-value.html) from Statistics Done Wrong, a free book by Alex Reinhart.
