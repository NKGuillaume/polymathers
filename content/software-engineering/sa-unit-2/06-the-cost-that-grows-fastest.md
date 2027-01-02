---
slug: the-cost-that-grows-fastest
title: Finding the cost that grows fastest
objectives:
- Tell costs that stay flat from costs that grow, pile up or explode
- Work on the line that’ll be largest, not on the one that is
concepts:
- cost-drivers
exercises:
- key: how-it-grows
  concept: cost-drivers
  kind: check
  dimension: application
  format: sort
  groups:
    Stays flat:
    - The database at a fixed $90
    Grows with the visits:
    - Two texts for each visit
    - A fee for each card payment
    Piles up:
    - Call recordings that nobody deletes
  replies:
  - piece: Call recordings that nobody deletes
    note: Each month adds to all those before it. Even in a quiet month, it gets more.
  prompt: The clinic’s costs over a year. What happens to each?
  reference_answer: If the visits stay the same, the texts do, too. The recordings grow all the same.
  difficulty: 2
- key: how-it-grows-2
  concept: cost-drivers
  kind: check
  dimension: application
  format: sort
  groups:
    Stays flat:
    - The rent for the shop
    Grows with what’s sold:
    - Flour
    - A paper bag for each customer
    Piles up:
    - Old ovens in a rented garage
  replies:
  - piece: Old ovens in a rented garage
    note: Each one that’s added stays on the bill until someone clears it out.
  prompt: A bakery’s costs over a year. What happens to each?
  reference_answer: 'Piling up means: paid for again each month, though nobody uses it.'
  difficulty: 2
  case_of: how-it-grows
- key: who-overtakes
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - '              Jan   Feb   Mar'
  - server       $200  $200  $200
  - texts         $73   $80   $88
  - recordings    $10   $20   $40
  solved:
  - Divide each month by the one before. That’s the growth.
  - Keep going with the same factor until it overtakes the others.
  - 'Smaller case: 1, 2, 4, 8 against 10, 10, 10, 10. In month 5, it’s 16.'
  parts:
  - kind: choice
    ask: Which line will be the largest by June, if it goes on like this?
    right:
    - Recordings
    wrong:
    - t: Server
      note: The largest now, and it isn’t moving.
    - t: Texts
      note: About 10% more each month. In June that’s about 97.
    inOrder:
    - Server
    - Texts
    - Recordings
    reply: It doubles each month.
  - kind: number
    ask: What will the recordings cost in June, in dollars?
    right: 320
    slips:
    - t: 160
      note: 'That’s April doubled only once: you’ve stopped in May. Count the months again.'
    - t: 70
      note: Adding 10 each month? It doubles.
    reply: 40 in March, 80 in April, 160 in May, 320 in June.
  - kind: choice
    ask: What do you look into first?
    right:
    - Why the recordings double
    wrong:
    - t: How to get a cheaper server
      note: It saves a few dollars, once.
    - t: How to write shorter texts
      note: They grow slowly, and the patients need them.
    reply: The smallest line in January. In June it’s larger than the two others together.
  prompt: Three lines from the clinic’s bill, in dollars. Look at how they move from January to March.
  reference_answer: Look at the movement, not at the size.
  difficulty: 2
- key: who-overtakes-2
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - '              Jan   Feb   Mar'
  - team         $400  $400  $400
  - storage      $300  $350  $400
  - previews       $5   $15   $45
  solved:
  - Divide each month by the one before. That’s the growth.
  - Keep going with the same factor until it overtakes the others.
  - 'Smaller case: 1, 2, 4, 8 against 10, 10, 10, 10. In month 5, it’s 16.'
  parts:
  - kind: choice
    ask: Which line will be the largest by June, if it goes on like this?
    right:
    - Previews
    wrong:
    - t: Storage
      note: Growing by 50 each month. In June that’s 550.
    - t: Team
      note: It stays at 400.
    inOrder:
    - Team
    - Storage
    - Previews
    reply: It triples each month.
  - kind: number
    ask: What will the previews cost in June, in dollars?
    right: 1215
    slips:
    - t: 405
      note: That’s May.
    - t: 135
      note: That’s April.
    reply: 45 × 3 × 3 × 3.
  - kind: choice
    ask: 'Somebody says: “Storage has gone up by $50 again. We have to delete photos!” What do you say?'
    right:
    - Look at the previews first, they’re tripling
    wrong:
    - t: Right, storage is the largest line that grows
      note: Now it is. In June, previews cost twice as much.
    - t: Nothing, all three will settle down again
      note: Why should they? Nobody has done anything.
    reply: $50 more each month is slow. Three times as much each month is fast.
  prompt: Three lines from a photo app’s bill, in dollars. Look at how they move from January to March.
  reference_answer: Adding and multiplying look alike at first. A few months later they don’t.
  difficulty: 2
  case_of: who-overtakes
- key: worth-the-effort
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  solved:
  - What does it save in a month? And how long will you work on it?
  - A large share of a small line is still small.
  - 'Smaller case: half off on chewing gum, or 5% off the rent?'
  parts:
  - kind: number
    ask: How much does idea A save a month, in dollars?
    right: 480
    slips:
    - t: 120
      note: That’s what’s left.
    - t: 720
      note: 80% of the whole bill. It’s only about the recordings.
    reply: 80% of 600.
  - kind: number
    ask: And idea B, in dollars?
    right: 2
    slips:
    - t: 4
      note: That’s the whole line.
    - t: 450
      note: Half of the emails, not half of the bill.
    reply: Half of 4.
  - kind: choice
    ask: Who has to agree to idea A?
    right:
    - Whoever decides how long calls are kept
    wrong:
    - t: Nobody, as it only touches the bill
      note: It deletes recordings. Someone may need them.
    - t: The provider, as it earns less
      note: They won’t be asked.
    reply: 'From unit 1: for how long do we *need* them? Perhaps nobody does, and then it’s two problems solved.'
  prompt: 'The bill is \$900: recordings \$600, texts \$200, emails \$4. You have time for one thing. Idea A: keep
    recordings for 30 days, not forever; that cuts the line by 80%. Idea B: emails at half price.'
  reference_answer: 'The best savings are often a question that nobody had asked: what do we need this for?'
  difficulty: 2
- key: worth-the-effort-2
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  solved:
  - What does it save in a month? And how long will you work on it?
  - A large share of a small line is still small.
  - 'Smaller case: half off on chewing gum, or 5% off the rent?'
  parts:
  - kind: number
    ask: How much does idea A save a month, in dollars?
    right: 1050
    slips:
    - t: 2100
      note: That’s the whole line.
    - t: 1500
      note: Half of the pictures, not half of the bill.
    reply: Half of 2,100.
  - kind: number
    ask: And idea B, in dollars?
    right: 210
    slips:
    - t: 90
      note: That’s what’s left.
    - t: 2100
      note: 70% of the test system, not of the bill.
    reply: 70% of 300.
  - kind: choice
    ask: Idea A takes two weeks, idea B an hour. What do you do?
    right:
    - B today, and then A
    wrong:
    - t: Only A, since it saves the most
      note: And for these two weeks you’d pay for empty nights.
    - t: Only B, since it’s the quickest
      note: Then over $1,000 a month stays where it is.
    reply: An hour for $210 each month is well spent, and it doesn’t keep you from A.
  prompt: 'The bill of a news site is \$3,000: pictures sent out \$2,100, database \$600, test system \$300. Idea
    A: make pictures half as large, which halves that line. Idea B: switch the test system off at night and on weekends,
    which saves 70% of it.'
  reference_answer: 'Look at both: what it brings, and what it costs you.'
  difficulty: 2
  case_of: worth-the-effort
- key: driver-recall-1
  concept: cost-drivers
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Four ways in which a cost can grow. Finish them.
  reference_answer: The last two are the ones that surprise people.
  difficulty: 1
  text: It stays {{flat}}, it grows with {{use}}, it {{piles up}} because nobody deletes anything, or it grows with
    users × users.
  decoys:
  - hides
  - luck
  - shrinks
- key: driver-recall-2
  concept: cost-drivers
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A line costs $5 in January and doubles each month. What does it cost in May, in dollars?
  reference_answer: 10, 20, 40, 80.
  difficulty: 2
  answer: 80
  tolerance: 0
  unit: dollars
- key: driver-recall-3
  concept: cost-drivers
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Each month 20 GB of recordings are added. Does it pile up?
  reference_answer: With a fixed time limit, as much goes out as comes in.
  difficulty: 2
  groups:
    Piles up:
    - Nobody ever deletes one
    - Deleted “when we have time”
    Stays the same:
    - Each one’s deleted after 30 days
  replies:
  - piece: Deleted “when we have time”
    note: In other words, never.
- key: driver-apply-1
  concept: cost-drivers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each month adds 20 GB of recordings, and nobody deletes any. How many GB are stored at the end of month
    12?
  reference_answer: 12 × 20. In month 1 you paid for 20 GB.
  difficulty: 2
  answer: 240
  tolerance: 0
  unit: GB
- key: driver-apply-2
  concept: cost-drivers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The bill has gone from \$300 to \$600. In the same time, visits have gone from 3,000 to 10,000 a month.
    Good or bad?
  reference_answer: 10 cents a visit before, 6 cents now.
  difficulty: 3
  options:
  - text: 'Good: each visit has become cheaper'
    correct: true
  - text: Bad, since the bill has doubled
    note: For more than three times the visits.
  - text: You can’t tell without the list of prices
    note: 'You can: dollars divided by visits.'
- key: driver-distinguish-1
  concept: cost-drivers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Ten times as many users. What happens to the cost?
  reference_answer: 10 × as many senders, and each one has 10 × as many readers.
  difficulty: 3
  groups:
    Ten times as much:
    - One welcome text for each
    A hundred times as much:
    - Each sees each other’s position live
    - All get all messages of all others
  replies:
  - piece: Each sees each other’s position live
    note: Ten people make about a hundred updates. A hundred people make ten thousand.
- key: driver-transfer-1
  concept: cost-drivers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You save for a trip. You spend \$40 on coffee, \$900 on rent, and \$12 on a game where the packs get dearer
    each week. Which one’s worth a look *now*?
  reference_answer: What grows by itself is cheapest to stop early on.
  difficulty: 3
  options:
  - text: The game, before it gets large
    correct: true
  - text: The rent, as it’s by far the largest
    note: Worth a thought, too. But it isn’t running away from you.
  - text: The coffee, as everyone says so
    note: It’s been $40 for years.
- key: driver-connect-1
  concept: cost-drivers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line in the note for the clinic draws the wrong conclusion. Fix it.
  reference_answer: Three numbers in a row tell you more than one large one.
  difficulty: 3
  lines:
  - 'Recordings: 10, 20, 40 dollars'
  - They’re small, so ignore them
  - We’ll look again in a month
  wrong: 1
  fix: They double, so find out why
  decoys:
  - They’re small, so turn them off
  - They’re large, so delete them all
  replies:
  - piece: They’re small, so turn them off
    note: Perhaps someone needs them. Ask first.
  - piece: They’re large, so delete them all
    note: $40 isn’t large. It’s the doubling.
---

## The smallest line {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: cost-drivers -->
<!-- short -->

The first bill fits the estimate. Three lines, $125. Dr. Osei is happy, and talks about a second branch. Then about a third.

<!-- figure: 1 -->

### More branches
<!-- figure: 2 -->

### Times 16
<!-- figure: 3 -->

<!-- task: how-it-grows -->

<!-- task: who-overtakes -->

## Is more always bad? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: cost-drivers -->
<!-- short -->

### Twice the bill
<!-- figure: 4 -->

<!-- task: worth-the-effort -->

### Tell a friend
Look at **how it moves**, not at how large it is. Ask of each line: what makes it grow? And divide the bill by what you get for it.

Next: the first month with everything switched on. The budget was \$500. **The bill says \$1,900.**

## The four shapes {#full-1}
<!-- locator: Full text -->

Say there are \$n\$ users.

| Shape | Example | 10 × as many users |
|---|---|---|
| flat | a fixed database | × 1 |
| with use | a text for each booking | × 10 |
| users × users | each sees all others live | × 100 |
| piles up | recordings without an end date | grows even with × 1 |

The last one is different. It doesn’t ask how many users you have. It asks how long you’ve been running. If each month adds the same amount, then after a year you’re paying for twelve times as much as in the first month.

You may know the first three from comparing algorithms. It’s the same idea. Only this time, the steps are paid for in dollars.

## How to find the driver {#full-2}
<!-- locator: Full text -->

1. **Sort the bill by growth,** not by size. Put last month beside this one, and look at the factor.
2. **Ask what the line counts.** Calls? GB? Hours? The price list tells you.
3. **Ask who makes that number.** Which program, which job, which setting? It helps to have put labels on everything from the start, such as “booking”, “X-ray”, “test”.
4. **Ask whether it’s needed at all.** The cheapest GB is the one that nobody stores.
5. **Only then** look for a cheaper price.

Many people start with step 5. That saves 10% on something that shouldn’t be there in the first place.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Measure unit costs](https://www.finops.org/framework/capabilities/measure-unit-costs/) on cost per customer, per order, per visit.
- [Managing the lifecycle of objects](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) with rules that clear up by themselves.
