---
slug: checkpoint-public-library
title: 'Checkpoint: A public library'
objectives:
- Work out what a client needs, and who gets to say so, in a new setting
- Use the ideas of the unit where nobody has named them
concepts:
- needs-to-requirements
- decision-owners
- quality-scenarios
- data-obligations
- monolith-or-services
- decision-records
- claim-and-evidence
exercises:
- key: self-checkout
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn the complaint into a share. Then ask what would have to be true.
  - 'Smaller case: 10 visitors, 2 leave. 20%.'
  parts:
  - kind: number
    ask: How many percent of them leave?
    right: 25
    slips:
    - t: 50
      note: That’s how many. Out of 200?
    - t: 75
      note: They’re the ones who stay.
    reply: 50 of 200.
  - kind: choice
    ask: What belongs into the requirement?
    right:
    - “On Saturdays, at most 10 of 200 leave”
    wrong:
    - t: “Three machines are running by September”
      note: They could all run, and 50 still leave.
    - t: “Borrowing will be more pleasant for all”
      note: Who’d be able to check that?
    reply: Machines are one way. A second desk on Saturdays is another.
  - kind: choice
    ask: 'She adds: “And the building may not be changed. It’s listed.” What is that?'
    right:
    - 'A limit: write it down and who says so'
    wrong:
    - t: 'A wish: suggest a larger door to her'
      note: The law protects the walls, not her taste.
    - t: 'A solution: ask her for the need behind it'
      note: There’s nothing behind it that you could trade.
    reply: It rules out some ways before you’ve drawn them.
  prompt: 'The head of the library: “We need three self-checkout machines!” On Saturdays, 200 visitors want to borrow
    something. 50 of them see the line and leave.'
  reference_answer: The machines went from being the goal to being a candidate.
  difficulty: 2
- key: self-checkout-2
  concept: needs-to-requirements
  kind: check
  dimension: application
  format: steps
  solved:
  - Turn the complaint into a share. Then ask what would have to be true.
  - 'Smaller case: 10 visitors, 2 leave. 20%.'
  parts:
  - kind: number
    ask: How many percent can’t see them?
    right: 20
    slips:
    - t: 16
      note: That’s how many. Out of 80?
    - t: 5
      note: 80 ÷ 16 turns it around.
    reply: 16 of 80.
  - kind: choice
    ask: What belongs into the requirement?
    right:
    - “Each child sees the pictures from its seat”
    wrong:
    - t: “One tablet for every two children by May”
      note: Then they’d look at tablets. Is that what you want?
    - t: “Story hour becomes more modern and lively”
      note: Is a story from 1950 modern?
    reply: 'A projector, a half circle of chairs, two groups: all of these are in the race.'
  - kind: choice
    ask: 'She says: “At most $400.” What is that?'
    right:
    - A limit, and it’s hers to set
    wrong:
    - t: 'A first offer: ask for $800'
      note: You’re not at a market. Ask what it’s based on, if you need to.
    reply: Write down the number, and next to it, who said it.
  prompt: 'The children’s department: “We need tablets!” 80 children a week come to story hour. 16 of them can’t
    see the pictures from the back.'
  reference_answer: Ask about the back row, not about the tablets.
  difficulty: 2
  case_of: self-checkout
- key: who-says-so
  concept: decision-owners
  kind: check
  dimension: application
  format: steps
  solved:
  - Who has to live with the result?
  - 'Then: who knows something that could change it?'
  - 'Smaller case: the fee for late books. The one who counts the money isn’t the one who sets it.'
  parts:
  - kind: choice
    ask: Who decides?
    right:
    - The head, if the council lets her set fees
    wrong:
    - t: The one who programs the fees in the system
      note: He’d carry it out. He doesn’t answer for the $9,000.
    - t: The visitors who pay most of these fees
      note: They know what it’s like. They don’t run the library.
    reply: 'So the first question is: how far does her power go?'
  - kind: choice
    ask: Who should be asked *before*?
    right:
    - The desk staff, who see who stops coming
    wrong:
    - t: The firm that prints the library cards
      note: The card stays the same.
    - t: The café in the lobby of the building
      note: It’ll hear about it.
    reply: They know families who’ve stayed away for a year over $12.
  - kind: choice
    ask: 'You’re asked: “You know about systems. What would you do?”'
    right:
    - Show what each choice costs, and let her pick
    wrong:
    - t: Say which one you’d take, and set it up that way
      note: Then the library has a rule made by its supplier.
    - t: Say that it isn’t your business at all
      note: You can work out how many books come back late without a fee.
    reply: Bring numbers. Leave the value of $9,000 against 300 children to her.
  prompt: The library wants to drop its fees for late books. The town council gives the library its money. The fees
    bring in $9,000 a year.
  reference_answer: Your knowledge belongs in the room. Your vote doesn’t.
  difficulty: 2
- key: who-says-so-2
  concept: decision-owners
  kind: check
  dimension: application
  format: steps
  solved:
  - Who has to live with the result?
  - 'Then: who knows something that could change it?'
  - 'Smaller case: the fee for late books. The one who counts the money isn’t the one who sets it.'
  parts:
  - kind: choice
    ask: Who should have been asked before?
    right:
    - The staff who’d work on Sundays
    wrong:
    - t: The newspaper that prints the opening hours
      note: It only needs to know.
    - t: The publishers of the newest books
      note: They don’t notice.
    reply: They know who has small children, and who’d love to.
  - kind: choice
    ask: The door is opened by the system, at set times. Who decides how it’s told about Sundays?
    right:
    - 'You: it’s how, not whether'
    wrong:
    - t: The head again, as it’s her library
      note: 'She’d say: as long as it opens.'
    - t: The town council, as with all rules
      note: For one line in a calendar?
    reply: The “whether” has been decided. The “how” is yours.
  - kind: choice
    ask: Whom have you probably forgotten?
    right:
    - Whoever else comes in by that door
    wrong:
    - t: The people who return books on Mondays
      note: For them, nothing changes.
    - t: The architect who built it in 1911
      note: He won’t be there on Sunday.
    reply: Cleaners, the boiler firm, a choir in the basement. Follow a whole Sunday through the building.
  prompt: The library is going to stay open on Sundays. The head has decided it. What about the others?
  reference_answer: 'Three kinds of people: one decides, some are asked, and one is always forgotten.'
  difficulty: 2
  case_of: who-says-so
- key: search-on-a-bad-day
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  solved:
  - Which hour does the average hide?
  - Who, when, and how much is good enough?
  - 'Smaller case: nine quick searches and one that takes forever.'
  parts:
  - kind: number
    ask: What’s the average, in seconds?
    right: 1
    slips:
    - t: 3
      note: That’s halfway between the two. Nine were quick.
    - t: 0.5
      note: The slow one counts, too.
    reply: 4.5 + 5.5 = 10, for ten searches.
  - kind: choice
    ask: The slow one was on Saturday, with 30 people searching. What do you ask for?
    right:
    - The time on a Saturday, with 30 people
    wrong:
    - t: The same log, but with 1,000 searches
      note: From a whole week? Saturday would vanish again.
    - t: A faster catalog, whatever it costs
      note: Faster than what? On Tuesday it’s fine.
    reply: Test the moment that hurts.
  - kind: fix
    ask: Complete the requirement.
    text: On Saturdays with 30 people, {{28 of 30 searches}} take under 2 seconds.
    tiles:
    - t: most of the searches
      note: Is 16 of 30 most? He’d say yes.
    - t: the average of the searches
      note: That’s the trick that got you here.
    reply: Now he can fail it, and you can tell.
  prompt: 'The seller of a catalog: “A search takes 1 second on average.” He shows you a log of 10 searches: nine
    took 0.5 seconds, one took 5.5.'
  reference_answer: He didn’t lie. He answered a question that didn’t help you.
  difficulty: 2
- key: search-on-a-bad-day-2
  concept: quality-scenarios
  kind: check
  dimension: application
  format: steps
  solved:
  - Which hour does the average hide?
  - Who, when, and how much is good enough?
  - 'Smaller case: nine quick searches and one that takes forever.'
  parts:
  - kind: number
    ask: What’s the average, in minutes?
    right: 4
    slips:
    - t: 12
      note: Halfway between 2 and 22. But nine were quick.
    - t: 2
      note: The long one counts, too.
    reply: 18 + 22 = 40, for ten trips.
  - kind: choice
    ask: The long one was during the school holidays, with everybody there. Which sentence helps you?
    right:
    - “In the holidays, 9 of 10 take under 5 minutes”
    wrong:
    - t: “The robot will always be as quick as it can”
      note: It was. It took 22.
    - t: “The average will fall to 3 minutes”
      note: It could fall, and the holidays stay as they are.
    reply: It names the bad moment, and a number.
  - kind: choice
    ask: The robot can go faster, but then it damages one book in a thousand. What is that?
    right:
    - One quality paying for another
    wrong:
    - t: A fault that has to be repaired first
      note: It’s the price of speed, and someone has to weigh it.
    - t: A reason to do without the robot
      note: At the slow speed, it damages none.
    reply: Faster, and harder on old books. Who decides? Whoever answers for the books.
  prompt: 'The library’s book robot fetches books from the basement. “On average, it takes 4 minutes.” In the log
    of 10 trips: nine took 2 minutes, one took 22.'
  reference_answer: Ask for the worst week. And ask what the speed costs.
  difficulty: 2
  case_of: search-on-a-bad-day
- key: what-you-borrowed
  concept: data-obligations
  kind: check
  dimension: application
  format: steps
  code:
  - name, address    until you leave
  - every book read  forever
  - late fees        until paid
  - email            until you leave
  solved:
  - For what? Who sees it? How long? How would you show it?
  - 'Smaller case: the library knows what you’ve read. Does it have to know it in ten years?'
  parts:
  - kind: line
    ask: Tap the line that gives most away if it leaks.
    right: 2
    miss: Which line tells you about someone’s illness, faith or troubles?
    reply: What you read says a lot about you.
  - kind: choice
    ask: What would you do with the old loans?
    right:
    - Delete the link to the person once it’s returned
    wrong:
    - t: Encrypt the list, and keep all of it for good
      note: Well guarded, and still no reason to have it.
    - t: Keep it, as visitors like recommendations
      note: Those who want them can say so. Ask them.
    reply: The library still knows that the book was borrowed 40 times. Just not by whom.
  - kind: choice
    ask: How could you show that this really happens?
    right:
    - Look for the loans of a test visitor
    wrong:
    - t: Ask the supplier whether it’s set up right
      note: He’d say yes.
    - t: Put it on the website that it’s so
      note: That’s the promise, not the proof.
    reply: Borrow, return, look. Once a month, five minutes.
  prompt: The system keeps a list of every book that each visitor has ever borrowed. “That way, we can recommend
    something.” Look at the list of rules.
  reference_answer: Many libraries do just that, and have for a long time.
  difficulty: 2
- key: what-you-borrowed-2
  concept: data-obligations
  kind: check
  dimension: application
  format: steps
  code:
  - count people going in
  - count people going out
  - keep faces for 90 days
  - show the count on Mondays
  solved:
  - For what? Who sees it? How long? How would you show it?
  - 'Smaller case: the library knows what you’ve read. Does it have to know it in ten years?'
  parts:
  - kind: line
    ask: Tap the line that isn’t needed for counting.
    right: 3
    miss: Which line would only matter if you wanted to know *who* came?
    reply: For counting, nobody needs a face.
  - kind: choice
    ask: What’s the best way to have less to guard?
    right:
    - A sensor in the door that only counts
    wrong:
    - t: Better cameras, with a stronger password
      note: More to guard, behind a better lock.
    - t: 'A sign: “You are being filmed for counting”'
      note: Honest. The faces are still there.
    reply: What isn’t recorded can’t get lost.
  - kind: choice
    ask: The police ask for the pictures. Whose decision is it whether they get them?
    right:
    - That’s for a lawyer and the head to settle
    wrong:
    - t: Yours, as you have the password
      note: Being able to isn’t being allowed to.
    - t: The firm’s that hangs up the cameras
      note: It doesn’t answer for the visitors.
    reply: With a sensor, the question would never have come up.
  prompt: The library puts cameras at the entrance, to count visitors. Look at the plan.
  reference_answer: First ask what it’s for. Then half of the plan falls away.
  difficulty: 2
  case_of: what-you-borrowed
- key: catalog-and-cards
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  solved:
  - Is there a part that must run, grow or be released differently?
  - If all parts are needed, their downtime adds up.
  - 'Smaller case: two doors in a row, each stuck on one day a month.'
  parts:
  - kind: number
    ask: For how many minutes a month would lending be down?
    right: 60
    slips:
    - t: 90
      note: The calendar isn’t needed for lending.
    - t: 30
      note: It needs both of them.
    reply: 2 × 30.
  - kind: choice
    ask: One person looks after the system, two days a week. What do you say about the plan?
    right:
    - More to run, and no one it would free
    wrong:
    - t: Good, each part is smaller to look after
      note: Three small ones, three times setup, updates, alarms.
    - t: Good, three parts are more modern
      note: Modern for whom?
    reply: Borders inside the program give her order without the extra work.
  - kind: choice
    ask: The town wants to use the event calendar for all its museums. What about now?
    right:
    - Move the calendar out, keep the rest
    wrong:
    - t: Move out all three, now that there’s a reason
      note: There’s a reason for one.
    - t: Keep it all, as it’s been decided already
      note: The reason has changed.
    reply: One part now has other users, and its own pace.
  prompt: 'The library’s system has three parts: catalog, loans, event calendar. A consultant would like three services.
    To lend a book, you need the catalog and the loans. Each would be down for 30 minutes a month.'
  reference_answer: The reason counts, not the number of boxes.
  difficulty: 2
- key: catalog-and-cards-2
  concept: monolith-or-services
  kind: check
  dimension: application
  format: steps
  solved:
  - Is there a part that must run, grow or be released differently?
  - If all parts are needed, their downtime adds up.
  - 'Smaller case: two doors in a row, each stuck on one day a month.'
  parts:
  - kind: choice
    ask: Is the warning right?
    right:
    - Yes, each needed part can stop the sale
    wrong:
    - t: No, small programs fail less often
      note: Each of them may. Together they don’t.
    - t: No, failures have nothing to do with it
      note: Every network call can go wrong.
    reply: Keep that in mind, and then look at what you’d gain.
  - kind: number
    ask: 12 teams wait for 5 days at each release. How many team days is that?
    right: 60
    slips:
    - t: 17
      note: 12 + 5 doesn’t give days of waiting.
    - t: 5
      note: That’s one team.
    reply: 12 × 5, each time.
  - kind: choice
    ask: What’s a sensible first step?
    right:
    - Split off the part that waits the most
    wrong:
    - t: Split into 12 services over the weekend
      note: If a border is wrong, you’ll find out with all 12.
    - t: Hire a 13th team for the releases
      note: Then 13 wait.
    reply: Learn on one. Then you know what the next one costs.
  prompt: 'A book chain: 12 teams, one program. Each team waits about 5 days for the shared release. Somebody warns:
    “With services, we’d have more failures!”'
  reference_answer: Here it pays. So do it, but one at a time.
  difficulty: 2
  case_of: catalog-and-cards
- key: library-needs-1
  concept: needs-to-requirements
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: “We have to get people to read more!” says the mayor. What do you need before anyone builds anything?
  reference_answer: Loans? Visitors? Children with a card? Each would lead to something else.
  difficulty: 3
  options:
  - text: How he’d notice in a year that it worked
    correct: true
  - text: Which books he likes best of all himself
    note: A nice talk. It doesn’t help you build.
  - text: How many shelves the library has
    note: 'That’d be about a solution: more shelves.'
- key: library-owners-1
  concept: decision-owners
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: The library picks a new supplier for its e-books. What’s whose part?
  reference_answer: The one with the e-readers knows which supplier’s app drives people to despair.
  difficulty: 3
  groups:
    Decides:
    - The head, who signs and pays
    Asked before:
    - The staff member who helps with e-readers
    Told after:
    - The school that links to the page
- key: library-quality-1
  concept: quality-scenarios
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “The book lift must be safe.” “The book lift must carry 50 kg.” What’s the difference?
  reference_answer: Safe for whom, doing what, in which situation? Then there’s a test for it, too.
  difficulty: 3
  options:
  - text: One can be tested, the other can’t yet
    correct: true
  - text: One is important, the other isn’t
    note: Both are. One of them needs more work.
  - text: One is about money, the other about weight
    note: Neither of them mentions money.
- key: library-data-1
  concept: data-obligations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “Our supplier is certified. So we needn’t worry about who sees the loans.” What does the certificate not
    cover?
  reference_answer: 'Interns, old accounts, a shared password at the desk: that’s all yours.'
  difficulty: 3
  options:
  - text: Who at the library has a login
    correct: true
  - text: Whether the data center has guards
    note: It covers just that.
  - text: Whether the supplier’s disks are encrypted
    note: That’s the kind of thing it’s for.
- key: library-split-1
  concept: monolith-or-services
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: The reading room and the café share one entrance. On Saturdays, the café’s line blocks the readers. What
    would be the smallest good split?
  reference_answer: Separate what gets in each other’s way, and leave the rest together.
  difficulty: 3
  options:
  - text: A second door for the café
    correct: true
  - text: A new building for each of them
    note: You’d pay for two roofs, for the sake of one line.
  - text: No café on any day of the week
    note: On weekdays they don’t bother each other.
- key: library-record-1
  concept: decision-records
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line of this record will start an argument in two years. Fix it.
  reference_answer: A reason that the next one can check. And if there are copies, it’s gone.
  difficulty: 3
  lines:
  - We don’t lend out the old maps
  - Because we don’t want to
  - Reopen if we get good copies
  wrong: 1
  fix: Because light and hands damage them
  decoys:
  - Because the head has said so
  - Because nobody has ever asked
  replies:
  - piece: Because the head has said so
    note: And if there’s a new head?
  - piece: Because nobody has ever asked
    note: Somebody will. And then?
- key: library-record-2
  concept: decision-records
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: A visitor finds it unfair that only adults may book the music room. You find a record about it. What do
    you do? Bring it into order.
  reference_answer: 'The reason was: “The room has no heating.” It’s had one since 2019.'
  difficulty: 3
  items:
  - Read why it was decided
  - Check whether the reason still holds
  - Ask the owner of the decision
  - Write a new record if it changes
- key: library-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Since the new website, 30% fewer people renew their books online. “People don’t like the new look.” What
    would you look at first?
  reference_answer: Try it yourself, with an old card, on an old phone. Perhaps it’s simply broken.
  difficulty: 3
  options:
  - text: Whether the renewal still works for all
    correct: true
  - text: Which colors people like best on a website
    note: That’s only useful once you know it’s the look.
  - text: How many people work at the library
    note: They don’t renew online.
- key: library-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: “Nobody uses the newspaper room.” Which finding supports it, and which shakes it?
  reference_answer: How it was counted matters as much as the number.
  difficulty: 3
  groups:
    Supports it:
    - 'Two days of counting: three visitors'
    Shakes it:
    - It was counted during the holidays
    - Twelve people signed a letter to keep it
---

## Opening on Monday {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: needs-to-requirements -->
<!-- short -->

The town library gets a new system, and you’re its architect. Five problems, and nobody tells you which idea fits. Miss one, and it comes back as a new case.

<!-- task: self-checkout -->

<!-- task: who-says-so -->

<!-- task: search-on-a-bad-day -->

<!-- task: what-you-borrowed -->

<!-- task: catalog-and-cards -->

### Unit done
You can turn a wish into something that can be checked, find out whose yes you need, and leave behind a reason.

Next unit: you know *what* the clinic needs. Now comes the question of **who builds it, where it runs, and what it costs**.

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Needs:** ask what goes wrong today and how often. Write down what has to be true in the end, not how you’ll get there.
- **Owners:** for each choice, one decides, some are asked before, some are told after. Follow one case to its end to find the forgotten ones.
- **How well:** a scene on a bad day, with a number. Averages hide the bad day.
- **Data:** need it? Who sees it? How long? How would you show it?
- **One or many:** a split buys independence. If nobody needs it, you only pay.
- **Records:** choice, reason, price, owner, and what would reopen it.

The library, its numbers and its people are made up. That many libraries don’t keep a record of what someone has borrowed once it’s back is real.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Define user needs](https://www.gov.uk/guidance/define-user-needs) for the first idea.
- [ATAM: Method for Architecture Evaluation](https://www.sei.cmu.edu/library/atam-method-for-architecture-evaluation/) for the second and third.
- [GDPR, Article 5](https://www.legislation.gov.uk/eur/2016/679/article/5/adopted/data.html) for the fourth.
- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) for the last.
