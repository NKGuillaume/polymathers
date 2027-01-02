---
slug: checkpoint-food-bank
title: 'Checkpoint: A food bank'
objectives:
- Choose what to buy, rent or build, and work out what it costs
- Use the ideas of the unit where nobody has named them
concepts:
- build-buy-or-rent
- cloud-machines-and-doors
- serverless-fit
- storage-by-use
- bill-estimates
- cost-drivers
- claim-and-evidence
exercises:
- key: volunteer-plan
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it what makes the food bank special, or does everybody need it?
  - Count the years, not just the first month.
  - 'Smaller case: a van. Build one, buy one, or borrow one on Saturdays?'
  parts:
  - kind: number
    ask: What does A cost over 3 years, in dollars?
    right: 1080
    slips:
    - t: 360
      note: That’s one year.
    - t: 90
      note: 30 × 3 would be three months.
    reply: 30 × 36.
  - kind: number
    ask: How many hours does B take over 3 years?
    right: 280
    slips:
    - t: 100
      note: And the 5 hours each month?
    - t: 105
      note: Only one month? There are 36.
    reply: 100 + 5 × 36.
  - kind: choice
    ask: What do you advise?
    right:
    - 'A: every club needs such a plan'
    wrong:
    - t: B, as a volunteer costs nothing
      note: Those 280 hours could hand out a lot of food.
    - t: B, as no one else has the same plan
      note: What’s special about it? Names and times.
    reply: Save the volunteer’s time for something that nobody sells.
  prompt: 'The food bank wants a plan of who helps when. Offer A: ready-made, $30 a month. Offer B: a volunteer
    writes one, 100 hours once, then 5 hours a month.'
  reference_answer: Free hours are also spent hours.
  difficulty: 2
- key: volunteer-plan-2
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it what makes the food bank special, or does everybody need it?
  - Count the years, not just the first month.
  - 'Smaller case: a van. Build one, buy one, or borrow one on Saturdays?'
  parts:
  - kind: number
    ask: What does A cost over 3 years, in dollars?
    right: 1800
    slips:
    - t: 600
      note: That’s one year.
    - t: 150
      note: That’s three months.
    reply: 50 × 36.
  - kind: choice
    ask: What does A leave you with?
    right:
    - Doing the matching by hand, as before
    wrong:
    - t: Nothing, it does the whole job for you
      note: It knows prices. Where are the nuts?
    - t: Too many people who know how to use it
      note: That would be a nice problem.
    reply: You’d pay for everything around it, and still do the hard part yourself.
  - kind: choice
    ask: What do you advise?
    right:
    - Build the matching, and buy the rest
    wrong:
    - t: Buy A, since ready-made is always better
      note: Not if the part that counts is missing.
    - t: Build all of it, with its own login and email
      note: Login and email can be had ready-made.
    reply: This is what they can do and others can’t.
  prompt: 'The food bank matches what shops give with what families can eat: no pork, no nuts, no stove at home.
    Offer A: a ready-made shop program, $50 a month. It knows prices, but no families. Offer B: build it, 200 hours
    once.'
  reference_answer: Same client, two needs, two answers.
  difficulty: 2
  case_of: volunteer-plan
- key: who-gets-in
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  code:
  - web server  from everyone
  - web server  to the database
  - database    from everyone
  solved:
  - Which doors have to be open to everyone? Close all the others.
  - 'Smaller case: a shop. The front door’s for everybody, the storeroom isn’t.'
  parts:
  - kind: line
    ask: Tap the rule that shouldn’t be there.
    right: 3
    miss: Who out there has any business with the list of addresses?
    reply: Anyone in the world may knock at the database.
  - kind: fix
    ask: Who should get in instead?
    text: database   from {{the web server}}
    tiles:
    - t: the whole country
      note: That’s still millions of people.
    - t: nobody at all
      note: Then the page is empty.
    reply: One asks for it, so one gets in.
  - kind: choice
    ask: How do you check that it works?
    right:
    - 'Try the database from home: it must fail'
    wrong:
    - t: Open the page, and it has to look right
      note: It looked right before, too.
    - t: Ask whether anyone has broken in yet
      note: They won’t tell you.
    reply: A lock is tested from the outside, by someone without a key.
  prompt: 'The food bank’s page runs in the cloud: a web server, and a database with the families’ addresses. Look
    at the rules.'
  reference_answer: If all’s well, you see nothing. So you have to try the wrong way in.
  difficulty: 2
- key: who-gets-in-2
  concept: cloud-machines-and-doors
  kind: check
  dimension: application
  format: steps
  code:
  - page         from everyone
  - admin door   from everyone
  - recordings   from the page
  solved:
  - Which doors have to be open to everyone? Close all the others.
  - 'Smaller case: a shop. The front door’s for everybody, the storeroom isn’t.'
  parts:
  - kind: line
    ask: Tap the rule that shouldn’t be there.
    right: 2
    miss: Who needs to *control* the machine from anywhere in the world?
    reply: Anyone can knock at the door for administrators.
  - kind: fix
    ask: Who should get in instead?
    text: admin door   from {{the office network}}
    tiles:
    - t: everyone with a guess
      note: There are programs that guess all night.
    - t: all the listeners
      note: They want to hear music, not run the machine.
    reply: Two people look after it. They sit in the office.
  - kind: choice
    ask: One of them works from home on Fridays. What now?
    right:
    - Let her into the office network first
    wrong:
    - t: Open the door to everyone on Fridays
      note: Strangers don’t take Fridays off.
    - t: Give her home a door of its own for good
      note: Her address at home changes, and the door stays.
    reply: One way in, and it’s the guarded one.
  prompt: 'A radio station’s archive runs in the cloud: a page for listeners and a machine with all the recordings.
    Look at the rules.'
  reference_answer: Few doors, and someone who knows why each one’s there.
  difficulty: 2
  case_of: who-gets-in
- key: when-it-sleeps
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  solved:
  - How many hours a month does it really work?
  - What happens to the first one after a long break?
  - 'Smaller case: a taxi for two trips a month, or a car of your own?'
  parts:
  - kind: number
    ask: What does the function cost a month, in dollars?
    right: 0.04
    slips:
    - t: 0.01
      note: That’s one run.
    - t: 3
      note: One run sends all 300.
    reply: 4 runs.
  - kind: choice
    ask: What speaks for it, besides the price?
    right:
    - Nobody has to look after a machine
    wrong:
    - t: It remembers who got the last plan
      note: It forgets that. Write it down in the database.
    - t: It starts faster than a running server
      note: It’s the other way around.
    reply: No updates, no restarts, for 8 minutes a month.
  - kind: choice
    ask: The first run after a week takes 3 seconds to start. Is that a problem?
    right:
    - No, nobody’s sitting there waiting
    wrong:
    - t: Yes, 300 people wait for 3 seconds
      note: They get a text. They don’t know when it started.
    - t: Yes, so rent a server after all
      note: $36, for 3 seconds that nobody notices?
    reply: A slow start only hurts if somebody is watching.
  prompt: Once a week, a program sends the plan to 300 volunteers. It takes 2 minutes. A server of its own would
    cost \$36 a month. A function costs \$0.01 for each run (made-up prices). Count 4 weeks.
  reference_answer: 'Rare, short, and no one’s waiting: made for a function.'
  difficulty: 2
- key: when-it-sleeps-2
  concept: serverless-fit
  kind: check
  dimension: application
  format: steps
  solved:
  - How many hours a month does it really work?
  - What happens to the first one after a long break?
  - 'Smaller case: a taxi for two trips a month, or a car of your own?'
  parts:
  - kind: number
    ask: What does the function cost a month, in dollars?
    right: 60
    slips:
    - t: 20
      note: That’s for one million.
    - t: 40
      note: That’s the server.
    reply: 3 × 20.
  - kind: choice
    ask: What speaks against it, besides the price?
    right:
    - A slow start, just when someone’s calling
    wrong:
    - t: It can only deal with one call a day
      note: It can deal with many at once.
    - t: It can’t read from any database
      note: It can.
    reply: Here someone *is* waiting, and it matters.
  - kind: choice
    ask: At how many events would both cost the same?
    right:
    - 2 million a month
    wrong:
    - t: 1 million a month
      note: That’d be \$20 against \$40.
    - t: 4 million a month
      note: That’d be \$80 against \$40.
    inOrder:
    - 1 million a month
    - 2 million a month
    - 4 million a month
    reply: 40 ÷ 20. Below that, the price speaks for the function.
  prompt: 'The phone line for emergencies has a program that picks who answers. Calls come in day and night, about
    3 million events a month. A server: \$40 a month. A function: \$20 for each million (made-up prices).'
  reference_answer: Always busy, and someone’s waiting. Here the server wins, twice.
  difficulty: 2
  case_of: when-it-sleeps
- key: shelf-for-receipts
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it searched, opened whole, or hardly ever read?
  - Add up keeping and reading.
  - 'Smaller case: last year’s tax papers don’t have to lie on the desk.'
  parts:
  - kind: choice
    ask: Where does the *amount* of each receipt go?
    right:
    - Into the database
    wrong:
    - t: Into the archive
      note: You need the total each month.
    - t: It stays in the picture
      note: Then someone has to add up pictures.
    reply: The picture’s for proof. The number’s for adding up.
  - kind: number
    ask: How much does the archive save on keeping, in dollars a month?
    right: 3
    slips:
    - t: 4
      note: That’s what the normal shelf costs.
    - t: 1
      note: That’s what the archive costs.
    reply: 4 − 1.
  - kind: number
    ask: Up to how many GB could you read each month before it’s not worth it?
    right: 60
    slips:
    - t: 3
      note: Those are the dollars. What does a GB cost?
    - t: 200
      note: Reading all of it would be $10.
    reply: 3 ÷ 0.05.
  prompt: 'The food bank scans each receipt: 200 GB by now. The law says ten years. Normal shelf: \$0.02 a month
    per GB. Archive: \$0.005 a month per GB, and \$0.05 for each GB read (made-up prices).'
  reference_answer: The auditor comes once a year, and wants 10 GB. So the archive’s fine.
  difficulty: 2
- key: shelf-for-receipts-2
  concept: storage-by-use
  kind: check
  dimension: application
  format: steps
  solved:
  - Is it searched, opened whole, or hardly ever read?
  - Add up keeping and reading.
  - 'Smaller case: last year’s tax papers don’t have to lie on the desk.'
  parts:
  - kind: choice
    ask: Where does “who painted it and when” go?
    right:
    - Into the database
    wrong:
    - t: Into the file name
      note: “All from 1650, please.” Good luck.
    - t: Into the archive
      note: You’d wait hours for a year.
    reply: That’s what people search by.
  - kind: number
    ask: How much does the archive save on keeping, in dollars a month?
    right: 16
    slips:
    - t: 20
      note: That’s what the normal shelf costs.
    - t: 4
      note: That’s what the archive costs.
    reply: 20 − 4.
  - kind: choice
    ask: The website shows each painting in large. Should the scans go into the archive?
    right:
    - No, they’d be read all day
    wrong:
    - t: Yes, as they never change
      note: Right, but they’re looked at.
    - t: Yes, \$16 a month is \$16
      note: At 400 GB read, it’s gone. And the visitors wait for hours.
    reply: Put a smaller copy on the normal shelf and the huge scans in the archive. That’s how you get both.
  prompt: 'A museum scans its paintings: 1,000 GB. Normal shelf: \$0.02 a month per GB. Archive: \$0.004 a month
    per GB, and \$0.04 for each GB read (made-up prices).'
  reference_answer: Not “will it change?” but “will it be read?”
  difficulty: 2
  case_of: shelf-for-receipts
- key: winter-bill
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  solved:
  - Count × price, all for one month. Then do it again for a busy month.
  - 'Smaller case: 10 emails a day at \$0.10. In a month that’s \$30.'
  parts:
  - kind: number
    ask: What does a normal month cost, in dollars?
    right: 150
    slips:
    - t: 63
      note: That’s the texts for one day.
    - t: 90
      note: Those are the texts. There’s the fixed part, too.
    reply: 60 + 150 × 0.02 × 30.
  - kind: number
    ask: In December, it’s 300 families a day. What now, in dollars?
    right: 240
    slips:
    - t: 300
      note: The fixed part doesn’t double.
    - t: 180
      note: Those are the texts.
    reply: 60 + 180.
  - kind: choice
    ask: What do you tell them?
    right:
    - “Over in December. Save up or send fewer”
    wrong:
    - t: “It fits, as \$150 is under \$200”
      note: For eleven months.
    - t: “It doesn’t fit, as \$240 is over \$200”
      note: Over the year it’s fine. So say how.
    reply: A problem that comes with its date and two ways out can be solved.
  prompt: The food bank texts families when it’s their turn. 150 families a day, one text each, \$0.02 per text.
    Fixed costs are \$60 a month. The budget is \$200. Count 30 days.
  reference_answer: The average month isn’t the one that hurts.
  difficulty: 2
- key: winter-bill-2
  concept: bill-estimates
  kind: check
  dimension: application
  format: steps
  solved:
  - Count × price, all for one month. Then do it again for a busy month.
  - 'Smaller case: 10 emails a day at \$0.10. In a month that’s \$30.'
  parts:
  - kind: number
    ask: What does such a month cost, in dollars?
    right: 60
    slips:
    - t: 40
      note: Those are the viewers. There’s the fixed part, too.
    - t: 400
      note: 'Check the decimal point: 800 × 0.05.'
    reply: 20 + 2 × 400 × 0.05.
  - kind: number
    ask: In December there are 5 concerts with 600 viewers each. What now, in dollars?
    right: 170
    slips:
    - t: 150
      note: Those are the viewers.
    - t: 50
      note: That’s with one concert.
    reply: 20 + 5 × 600 × 0.05.
  - kind: choice
    ask: Which number would you check first?
    right:
    - How many people watch in December
    wrong:
    - t: What the fixed part costs exactly
      note: It’s $20. Even if it’s 25, little changes.
    - t: What the choir earns with its concerts
      note: Good to know. Not for this bill.
    reply: It’s the largest line, and the one you know least about.
  prompt: A choir streams its concerts. Each viewer costs \$0.05 per concert. Fixed costs are \$20 a month. The
    budget is \$100. In most months there are 2 concerts with 400 viewers each.
  reference_answer: Estimate the normal month *and* the worst one.
  difficulty: 2
  case_of: winter-bill
- key: foodbank-buy-1
  concept: build-buy-or-rent
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: “If we buy it, we’re at the supplier’s mercy!” Which question would settle whether that matters here?
  reference_answer: If you can take the list of volunteers with you as a file, you can leave any time.
  difficulty: 3
  options:
  - text: How do we get our data out again?
    correct: true
  - text: Is the supplier a friendly firm?
    note: Today it may be.
  - text: Does the supplier have an office in town?
    note: You don’t want to visit. You want to be able to leave.
- key: foodbank-doors-1
  concept: cloud-machines-and-doors
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A volunteer’s laptop has been stolen. She’d been able to change the page from home. What helps now, and
    what would have helped before?
  reference_answer: First shut the door, then see who was inside.
  difficulty: 3
  groups:
    Helps now:
    - Block her login
    - Look at what’s been done since
    Would have helped before:
    - Let her change only the page
    - A second check at login
- key: foodbank-sleep-1
  concept: serverless-fit
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Which of these is most like a function in the cloud?
  reference_answer: And at times, you have to wait until it’s there.
  difficulty: 3
  options:
  - text: 'A taxi: you pay per trip'
    correct: true
  - text: 'A car of your own: it’s always outside'
    note: You pay for it at night, too.
  - text: 'A bus pass: one price, any number of trips'
    note: Then your hundredth trip would be free.
- key: foodbank-shelf-1
  concept: storage-by-use
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does it have to be searched, or just kept?
  reference_answer: Searching needs a database. Keeping only needs a shelf.
  difficulty: 3
  groups:
    Searched:
    - Which family can’t eat nuts
    - Who helped out on May 3
    Just kept:
    - The photo of each signed form
    - Last year’s posters
- key: foodbank-bill-1
  concept: bill-estimates
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A volunteer’s estimate says: “Cloud, about $100.” What do you ask first?'
  reference_answer: A month or a year? With texts or without? One number without a list can’t be checked.
  difficulty: 3
  options:
  - text: “What’s in it, and for how long?”
    correct: true
  - text: “Could you get it down to $80?”
    note: Of what? Down from what?
  - text: “Is it \$100 or is it \$103?”
    note: The three dollars won’t be the surprise.
- key: what-will-hurt
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  code:
  - '          Jan   Feb   Mar'
  - server    $40   $40   $40
  - texts     $90   $95  $100
  - photos     $2    $6   $18
  solved:
  - Divide each month by the one before.
  - 'Smaller case: 1, 2, 4, 8: what’s next?'
  parts:
  - kind: choice
    ask: Which line worries you most?
    right:
    - Photos
    wrong:
    - t: Texts
      note: $100 is the most, but it’s hardly moving.
    - t: Server
      note: It stays at $40.
    inOrder:
    - Server
    - Texts
    - Photos
    reply: It triples each month.
  - kind: number
    ask: What will the photos cost in May, if it goes on like this? In dollars.
    right: 162
    slips:
    - t: 54
      note: That’s April.
    - t: 30
      note: Adding 12 each month? It triples.
    reply: 18, 54, 162.
  - kind: choice
    ask: What do you find out first?
    right:
    - Who needs old photos, and for how long
    wrong:
    - t: Which provider has the cheapest photos
      note: 10% less of something that triples.
    - t: Who posts the most photos of all
      note: Then someone feels accused, and posts on.
    reply: Perhaps they’re only good for a week.
  prompt: The food bank’s bill, three months in a row. “Photos” are pictures of donated food that volunteers post.
  reference_answer: $18 is the cheapest moment to talk about it.
  difficulty: 2
- key: what-will-hurt-2
  concept: cost-drivers
  kind: check
  dimension: application
  format: steps
  code:
  - '             Jan   Feb   Mar'
  - website      $20   $20   $20
  - videos      $180  $190  $200
  - live scores  $10   $20   $40
  solved:
  - Divide each month by the one before.
  - 'Smaller case: 1, 2, 4, 8: what’s next?'
  parts:
  - kind: choice
    ask: Which line worries you most?
    right:
    - Live scores
    wrong:
    - t: Videos
      note: $200 is the most, and it grows slowly.
    - t: Website
      note: It stays at $20.
    inOrder:
    - Website
    - Videos
    - Live scores
    reply: It doubles each month.
  - kind: number
    ask: What will the live scores cost in June, if it goes on like this? In dollars.
    right: 320
    slips:
    - t: 160
      note: That’s May.
    - t: 80
      note: That’s April.
    reply: 40, 80, 160, 320.
  - kind: choice
    ask: The club has twice as many members as in January. Why did the scores cost four times as much?
    right:
    - More changes, each sent to more phones
    wrong:
    - t: Each message has become twice as expensive
      note: The price is the same.
    - t: Twice as many members are twice as loud
      note: Twice would be $20.
    reply: 2 × 2.
  prompt: A sports club’s bill, three months in a row. “Live scores” are sent to each phone at each change.
  reference_answer: What grows in two directions at once overtakes everything.
  difficulty: 2
  case_of: what-will-hurt
- key: foodbank-driver-1
  concept: cost-drivers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'The bill rises by $50 each month. Line A: one-time cost for a new logo. Line B: scans that no one deletes.
    Which one will still be rising next year?'
  reference_answer: 'Ask of each line: do I pay for this again next month?'
  difficulty: 3
  options:
  - text: 'Line B: each scan stays on the bill'
    correct: true
  - text: 'Line A: a logo lasts for many years'
    note: It lasts, but you’ve paid for it once.
  - text: 'Both: each of them is on the bill now'
    note: One’s on it once.
- key: foodbank-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The server is slow because too many people are on the page.” What would prove that wrong?
  reference_answer: Look for what *couldn’t* be the case if you’re right.
  difficulty: 3
  options:
  - text: It’s just as slow at 4 am
    correct: true
  - text: The page is popular in town
    note: That would fit the claim.
  - text: The server was bought last year
    note: That says nothing about the crowd.
- key: foodbank-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: “The bill’s so high because of the texts.” Which finding supports it, and which shakes it?
  reference_answer: How large is the line, and does the gap go away along with it?
  difficulty: 3
  groups:
    Supports it:
    - Texts were twice as many as planned
    Shakes it:
    - The texts line is $4
    - The bill’s as high without any texts
---

## The donated server {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: build-buy-or-rent -->
<!-- short -->

A food bank hands out groceries to 150 families a day. Someone has donated $200 a month for computers. You’re the architect, for one afternoon. Six problems, and nobody tells you which idea fits.

<!-- task: volunteer-plan -->

<!-- task: who-gets-in -->

<!-- task: when-it-sleeps -->

<!-- task: shelf-for-receipts -->

<!-- task: winter-bill -->

<!-- task: what-will-hurt -->

### Unit done
You can decide what’s worth building yourself, where it runs, who gets in, and what it’ll cost, in a quiet month and in a bad one.

Next unit: the clinic’s old system is still running. **You have to replace it while patients keep coming.**

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Build, buy, rent:** build what makes you special. Buy what everyone needs. Count the years and the hours, and ask how you’d get out again.
- **Machines and doors:** as few open doors as possible. Test them from outside.
- **Functions:** for work that’s rare, short, and that no one’s waiting for. You pay per run, and the first one’s slow.
- **Shelves:** searched and changed, opened whole, or hardly ever read. Cheap keeping often means costly reading.
- **Estimates:** the whole list, count × price, one month. A quiet one and a busy one.
- **Growth:** look at how it moves. Divide the bill by what you get for it.

All prices in this unit are made up, unless there’s a source beside them. Real ones change often. Look them up on the day that you need them.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [S3 storage classes](https://aws.amazon.com/s3/storage-classes/) real shelves.
- [Measure unit costs](https://www.finops.org/framework/capabilities/measure-unit-costs/) on cost per family, visit or order.
