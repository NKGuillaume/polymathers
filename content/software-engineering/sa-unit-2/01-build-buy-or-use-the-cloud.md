---
slug: build-buy-or-use-the-cloud
title: Build, buy or use the cloud
objectives:
- Compare building and buying over three years, and find the number that turns the result around
- Say what control goes with a bought service
concepts:
- build-buy-or-rent
exercises:
- key: three-years
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Building: once, plus upkeep × 36. Buying: price × people × 36.'
  - At how many people do the two cost the same?
  - 'Smaller case: a bike for \$300, or a rental at \$20 a month. After 15 months it’s even.'
  parts:
  - kind: number
    ask: What does building cost over three years, in dollars?
    right: 27000
    slips:
    - t: 18000
      note: That’s only the start. Who fixes it in year 2?
    - t: 18250
      note: The upkeep comes every month, 36 times.
    reply: 18,000 + 36 × 250.
  - kind: number
    ask: And buying, for 8 people, in dollars?
    right: 11520
    slips:
    - t: 1440
      note: That’s for one person.
    - t: 320
      note: That’s for one month.
    reply: 36 × 40 × 8.
  - kind: choice
    ask: 'Dr. Osei: “We might merge with another practice.” Why does that matter here?'
    right:
    - From 19 people on, building is cheaper
    wrong:
    - t: A merger always makes software dearer
      note: Only what’s paid for per person.
    - t: It doesn’t, as prices stay the same
      note: The price per person does. The number of people doesn’t.
    reply: 27,000 ÷ (36 × 40) = 18.75 people.
  prompt: 'Booking system for the clinic, over three years (36 months). Build: \$18,000 once, then \$250 a month
    for upkeep. Buy: \$40 a month per person. 8 people use it.'
  reference_answer: Today, buying wins by far. The one number that could turn it around is how many people will
    use it.
  difficulty: 2
- key: three-years-2
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Building: once, plus upkeep × 36. Buying: price × people × 36.'
  - At how many people do the two cost the same?
  - 'Smaller case: a bike for \$300, or a rental at \$20 a month. After 15 months it’s even.'
  parts:
  - kind: number
    ask: What does building cost over three years, in dollars?
    right: 12600
    slips:
    - t: 9000
      note: And the upkeep?
    - t: 9100
      note: The upkeep comes 36 times.
    reply: 9,000 + 36 × 100.
  - kind: number
    ask: And buying, for 100 students, in dollars?
    right: 7200
    slips:
    - t: 200
      note: That’s for one month.
    - t: 72
      note: That’s for one student.
    reply: 36 × 2 × 100.
  - kind: choice
    ask: Which number would you ask about before you decide?
    right:
    - How many students there’ll be in three years
    wrong:
    - t: How many books there are in the library
      note: The price doesn’t depend on books.
    - t: How many colors the app comes in
      note: That won’t turn the result around.
    reply: 12,600 ÷ 72 = 175. Above that, building is cheaper.
  prompt: 'A school needs a library app, over three years (36 months). Build: \$9,000 once, then \$100 a month.
    Buy: \$2 a month per student. There are 100 students.'
  reference_answer: A recommendation is only as good as the number it hangs on. Say which one it is.
  difficulty: 2
  case_of: three-years
- key: hand-over-or-keep
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: sort
  groups:
    Get it from others:
    - Sign-in with a password and a code
    - Sending text messages
    - Working out wages
    Maybe build it:
    - The plan for three doctors and one X-ray room
  replies:
  - piece: Sign-in with a password and a code
    note: It looks easy. A mistake in it lets strangers in, and others have spent years on theirs.
  - piece: The plan for three doctors and one X-ray room
    note: Look for something ready first. If nothing fits, this is where your own work pays.
  prompt: Parts of the clinic’s system. Which ones would you get from others, and which might you build?
  reference_answer: Thousands need the same sign-in. Nobody else has your three doctors and your one room.
  difficulty: 2
- key: hand-over-or-keep-2
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: sort
  groups:
    Get it from others:
    - Card payments
    - Maps for the delivery van
    Maybe build it:
    - How much bread to bake for a rainy Monday
  replies:
  - piece: How much bread to bake for a rainy Monday
    note: It rests on ten years of their own sales.
  prompt: A chain of bakeries. Which parts would you get from others, and which might you build?
  reference_answer: The forecast is what makes them better than the shop next door. Nobody chooses a bakery for
    its card reader.
  difficulty: 2
  case_of: hand-over-or-keep
- key: read-the-contract
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  code:
  - price     $40 a person, each month
  - updates   when we release them
  - leaving   printed list of all data
  - support   Monday to Friday, 9 to 5
  solved:
  - Look for what you can’t decide any more once you’ve signed.
  - What if the supplier doubles the price, or closes?
  - 'Smaller case: a rented flat. Who may paint it, and who has to repair the heating?'
  parts:
  - kind: line
    ask: Tap the line that could trap the clinic.
    right: 3
    miss: Which line makes it hard to leave?
    reply: All your bookings, on paper. Nobody types in 50,000 of them.
  - kind: fix
    ask: What do you ask for instead?
    text: 'On leaving: {{all data as a table file}}'
    tiles:
    - t: a friendly farewell letter
      note: Nice. Where are the bookings?
    - t: a discount on the next year
      note: You want to be able to go, not to stay for less.
    reply: A format that another program can read. And try it out now, not on the last day.
  - kind: choice
    ask: The supplier is down for a morning. Patients are angry with whom?
    right:
    - With the clinic, all the same
    wrong:
    - t: With the supplier, as it’s their fault
      note: The patients have never heard of them.
    - t: With nobody, since it’s in the contract
      note: They haven’t read it.
    reply: You can hand over the work. The one they trusted is still you.
  prompt: The supplier sends the contract for the booking system. Dr. Osei likes the price.
  reference_answer: The price is on page one. What you give up is on page nine.
  difficulty: 3
- key: read-the-contract-2
  concept: build-buy-or-rent
  kind: check
  dimension: application
  format: steps
  code:
  - members   up to 500
  - price     may change each month
  - data      yours, as a table file
  - storage   in this country
  solved:
  - Look for what you can’t decide any more once you’ve signed.
  - What if the supplier doubles the price, or closes?
  - 'Smaller case: a rented flat. Who may paint it, and who has to repair the heating?'
  parts:
  - kind: line
    ask: Tap the line that could become expensive without the club doing anything.
    right: 2
    miss: Which line lets the other side decide?
    reply: They may ask for any price, next month.
  - kind: fix
    ask: What do you ask for instead?
    text: 'Price: {{fixed for 2 years}}'
    tiles:
    - t: as low as possible
      note: Who decides what’s possible? They do.
    - t: the same as for others
      note: Then theirs doubles along with yours.
    reply: Time enough to look for something else.
  - kind: choice
    ask: What should the club try out before it signs?
    right:
    - Getting its own list of members out
    wrong:
    - t: How the app looks on a large screen
      note: You’ll see that soon enough.
    - t: Whether the seller calls back quickly
      note: Before the signature, they all do.
    reply: If that works today, you can leave whenever you like.
  prompt: A sports club rents an app for its members. Here’s the contract.
  reference_answer: Not every loss of control is bad. But know which ones you’ve signed for.
  difficulty: 3
  case_of: read-the-contract
- key: buy-recall-1
  concept: build-buy-or-rent
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What do you compare, apart from the price at the start?
  reference_answer: Three things that aren’t on the first page of an offer.
  difficulty: 1
  text: The {{upkeep}} over several years, what happens when more {{people}} use it, and how you’d get your {{data}}
    out again.
  decoys:
  - logo
  - colors
  - award
- key: buy-recall-2
  concept: build-buy-or-rent
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: A tool costs $15 a month per person. What do 10 people pay in two years, in dollars?
  reference_answer: 15 × 10 × 24.
  difficulty: 1
  answer: 3600
  tolerance: 0
  unit: dollars
- key: buy-recall-3
  concept: build-buy-or-rent
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: A bought service fails. What’s the supplier’s job, and what stays with you?
  reference_answer: Buying moves the repair. It doesn’t move the waiting room.
  difficulty: 2
  groups:
    The supplier’s:
    - Getting its servers running again
    - Repairing its program
    Yours:
    - Telling your patients
    - Having a plan for the morning without it
  replies:
  - piece: Having a plan for the morning without it
    note: A printed day list is a plan. It costs one sheet of paper.
- key: buy-apply-1
  concept: build-buy-or-rent
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer: “I can build us the sign-in in two days!” What’s the best answer?'
  reference_answer: Writing it is the small part. Attackers will be busy with it for longer than two days.
  difficulty: 2
  options:
  - text: “And who looks after it for the next five years?”
    correct: true
  - text: “Great, that saves us $20 every single month!”
    note: Two days’ wages already cost more than that saves in years.
  - text: “Could you do it in one day?”
    note: The first day isn’t the expensive one.
- key: buy-apply-2
  concept: build-buy-or-rent
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A finished product does 9 of the 10 things that the clinic wants. The tenth: bookings have to be sorted
    by room. What do you try first?'
  reference_answer: Often it’s a habit. If it really does matter, you can add a small part next to it.
  difficulty: 3
  options:
  - text: Ask how they’d manage without the tenth
    correct: true
  - text: Build it all, so that all 10 are there
    note: Nine finished things, built once more?
  - text: Have the product changed just for us
    note: Then you’d own a special version, and every update would break it.
- key: buy-distinguish-1
  concept: build-buy-or-rent
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a reason to *build*, or a reason to *buy*?
  reference_answer: Tax rules, for instance. Somebody else reads the new ones for you each January.
  difficulty: 3
  groups:
    Build:
    - “It’s what our customers choose us for”
    Buy:
    - “Everybody needs the same thing”
    - “The rules for it change every year”
  replies:
  - piece: “The rules for it change every year”
    note: It sounds as if you’d want it in your own hands. But then you’re the one who has to keep up.
- key: buy-transfer-1
  concept: build-buy-or-rent
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A restaurant thinks about baking its own bread. It would be cheaper per loaf. What’s missing from that
    sentence?
  reference_answer: The cost of upkeep gets up at 4 in the morning.
  difficulty: 3
  options:
  - text: Who gets up at 4, and who does when they’re ill
    correct: true
  - text: How much the restaurant likes its own bread
    note: That may be worth something. It isn’t what’s missing from a sum.
  - text: What the baker next door charges for cake
    note: They want bread.
- key: buy-connect-1
  concept: build-buy-or-rent
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The decision record has one line that nobody could check. Fix it.
  reference_answer: Line 3 follows from the sum in line 2. That’s how the two belong together.
  difficulty: 3
  lines:
  - We buy the booking system
  - Because buying is always better
  - Reopen above 19 people
  wrong: 1
  fix: Because it’s $15,000 less for 8 people
  decoys:
  - Because all clinics are buying
  - Because we had no time to compare
  replies:
  - piece: Because all clinics are buying
    note: They may have 80 people.
  - piece: Because we had no time to compare
    note: Then it’s an accident, not a choice.
---

## \$18,000, or \$40 a month? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: build-buy-or-rent -->
<!-- short -->

Ines has her codes, everybody has been asked. Now Dr. Osei wants to know where the system is going to come from.

<!-- figure: 1 -->

### Let it grow
<!-- figure: 2 -->

### “So what do you recommend?”
<!-- figure: 3 -->

<!-- task: three-years -->

## What you hand over {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: build-buy-or-rent -->
<!-- short -->

### The third way
<!-- figure: 4 -->

<!-- task: hand-over-or-keep -->

<!-- task: read-the-contract -->

### Tell a friend
Count **three years**, not the first day. Say **which number would turn it around**. And read what you can’t decide any more.

Next puzzle: you rent a machine in the cloud. Ten minutes later, somebody from **the other side of the world** is trying passwords on it.

## What’s often left out {#full-1}
<!-- locator: Full text -->

When people say “we can build that ourselves for less”, these are usually missing:

- **Upkeep.** Updates, new phones, new laws, small repairs. Many teams reckon with a tenth to a quarter of the building cost per year. For our \$18,000, that’d be \$1,800 to \$4,500. The \$3,000 in the lesson lies in between.
- **Being there.** Someone has to answer when it breaks on a Saturday.
- **What you don’t do meanwhile.** Two developers who build a sign-in aren’t building anything else.

And when people say “let’s just buy it”:

- **Moving in.** Bringing over the data and training people.
- **The gap.** What it can’t do, and who does that by hand.
- **Moving out.** Getting the data back in a form that’s of use.

## The right to leave {#full-2}
<!-- locator: Full text -->

You’ll sometimes hear the term *lock-in*: leaving a supplier is so much work that you stay, even if you’re unhappy.

A bit of it is normal. Each useful service ties you down somewhat, and avoiding it altogether would cost you more than it saves. Two habits keep it bearable.

First, **know what leaving would take**, and put it into the decision record: “about two weeks”. Second, **try the exit once**, early on. Get your data out and open the file. If that works, you’re staying because you want to.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Choosing an AWS serverless service](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-serverless-service.html) an example of how finely the split between “you” and “the provider” can be drawn.
- [Sacrificial Architecture](https://martinfowler.com/bliki/SacrificialArchitecture.html) Martin Fowler on building something that you know you’ll replace.
