---
slug: the-best-seller-shelf
title: The best-seller shelf
objectives:
- Find the point where a system produces its own evidence, and break the loop
- Decide which data to collect, how long to keep them, and how to delete them everywhere
- Record an automatic decision so that somebody can explain it and put it right
concepts:
- feedback-loops-in-data
- data-minimisation
- accountable-data-systems
exercises:
- key: feedback-loops-in-data-do-1
  concept: feedback-loops-in-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A radio station plays the most requested song of the week every hour. All others are played once a day.
    Listeners request songs that they have heard on the station. After a month, the same song still has the most requests.
    The station says: "Our listeners have chosen it." What can you conclude?'
  options:
  - text: The song is the best one, since it has won four weeks in a row
    note: Each win gave it the hourly place for the next week. The four weeks are not four separate tests.
  - text: Little, since the song was heard far more often than the others
    correct: true
  - text: The listeners do not like the song and only follow the station
    note: The requests do not show that either. Perhaps it would win a fair test, too.
  reference_answer: The station made its own evidence. To learn more, it would have to play some other songs as often.
  difficulty: 1
- key: feedback-loops-in-data-do-2
  concept: feedback-loops-in-data
  kind: check
  dimension: application
  format: blanks
  prompt: A shop shows two teas on its start page. Each day, 600 people look at the top place and 100 look at the
    place below. Of 100 people who see a tea, 20 buy it, and this is the same for both teas. The program puts the
    tea with more sales so far on top. At the start, the green tea has 8 sales and the black tea has 7. Work out the
    first two days.
  text: 'The top place on day 1 goes to the {{green tea}}.

    It is seen by 600 people and gains 120 sales. That makes 128.

    The other tea is seen by 100 people. After day 1 it has {{27}} sales.

    After day 2, the green tea has {{248}} and the other one has 47.'
  decoys:
  - black tea
  - '127'
  - '240'
  replies:
  - piece: black tea
    gap: 1
    note: It has 7 sales, and the green tea has 8.
  - piece: '127'
    gap: 2
    note: That would need 600 people who see it. The lower place gets 100.
  - piece: '240'
    gap: 3
    note: That is the gain of two days. The green tea did not start at zero.
  - piece: '248'
    gap: 2
    note: This is the number of a tea that has been on top for two days.
  - piece: '27'
    gap: 3
    note: So few sales belong to the lower place after one day.
  reference_answer: The gap grew from 1 to 101 and then to 201. People like both teas equally. The place made the
    difference.
  difficulty: 2
- key: feedback-loops-in-data-do-3
  concept: feedback-loops-in-data
  kind: check
  dimension: application
  format: blanks
  prompt: This function simulates the start page. `sales` holds the sales so far, one number for each lamp. The lamp
    with the most sales is seen by 800 people a day, every other lamp by 200. Ten of 100 people who see a lamp buy
    it. `simulate([11, 10], 5)` should give `[411, 110]`. Fill the gaps.
  text: "def simulate(sales, days):\n    for _ in range(days):\n        top = sales.index({{max(sales)}})\n      \
    \  for lamp in range(len(sales)):\n            seen = 800 if {{lamp == top}} else 200\n            sales[lamp]\
    \ += seen {{* 10 // 100}}\n    return sales"
  decoys:
  - min(sales)
  - lamp == max(sales)
  - '* 100 // 10'
  code: true
  replies:
  - piece: min(sales)
    gap: 1
    note: This puts the lamp with the fewest sales on top. The two lamps take turns, and `[11, 10]` becomes `[231,
      290]` after 5 days.
  - piece: lamp == max(sales)
    gap: 2
    note: This compares the position of a lamp, 0 or 1, with a number of sales. It is never true here. Both lamps
      get 200 views a day, and `[11, 10]` becomes `[111, 110]` after 5 days.
  - piece: '* 100 // 10'
    gap: 3
    note: Then 800 people would buy 8,000 lamps in a day, and `[11, 10]` becomes `[40011, 10010]` after 5 days.
  reference_answer: 'The program is short, and no line looks wrong. The trouble is the circle: `sales` decides who
    is seen, and being seen adds to `sales`.'
  difficulty: 3
- key: feedback-loops-in-data-do-4
  concept: feedback-loops-in-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: The shop from the start page now suspects a loop. It wants to know which of its two lamps people prefer.
    Which measure helps most?
  options:
  - text: Sales per 100 people who saw the lamp
    correct: true
  - text: Total sales, but over a year and not a week
    note: A longer time makes the gap larger. The lamp on top still gets four times as many views.
  - text: Sales of the last day only, so that old sales do not count
    note: On the last day, one lamp was seen by 800 people and the other by 200.
  reference_answer: Dividing by the views takes away most of the effect of the place. For this, the shop has to store
    what it *showed*, as well as what was bought. Showing the lamps in changing places is better still.
  difficulty: 2
- key: data-minimisation-do-1
  concept: data-minimisation
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A gym gives each new member a form. It asks for name, telephone number and date of birth, and for the employer.
    The manager says about the last line: "We have no use for it now, but it might be interesting one day." What is
    the best decision?'
  options:
  - text: Leave the line out until there is a use for it
    correct: true
  - text: Keep the line, since the gym can always delete the answers later
    note: Until then, the answers can get lost or be misused. And "later" often never comes.
  - text: Keep the line, but do not tell the members that it has no use
    note: The members would give away something for no reason, and they would not even know.
  reference_answer: The gym can add the line on the day when it needs it. The cost of waiting is small.
  difficulty: 1
- key: data-minimisation-do-2
  concept: data-minimisation
  kind: check
  dimension: application
  format: sort
  prompt: An online shop sends lamps to customers. Its form can ask for many things. For each, the shop writes down
    the purpose. Sort them.
  groups:
    Needed to send the parcel:
    - Name and address
    - A telephone number for the driver, if the customer wants a call
    'Not needed: leave it out':
    - Date of birth
    - The names of the people in the household
    Keep only as a total:
    - How many visitors looked at each lamp today
  replies:
  - piece: Name and address
    note: What does the driver need to find the door?
  - piece: A telephone number for the driver, if the customer wants a call
    note: It has a purpose, and the customer decides.
  - piece: Date of birth
    note: A lamp can be delivered without it. Which step of the order would use it?
  - piece: The names of the people in the household
    note: One name on the parcel is enough for the delivery.
  - piece: How many visitors looked at each lamp today
    note: The shop wants to know which lamps are popular. It does not have to know who looked.
  reference_answer: 'Three questions for every field: what is it for, who may see it, and when is it deleted? A field
    without a purpose is not collected.'
  difficulty: 2
- key: data-minimisation-do-3
  concept: data-minimisation
  kind: check
  dimension: application
  format: blanks
  prompt: A shop wants to publish its customer table without the names. The table `visits` has the columns `postcode`
    and `birth_year`, with one row for each person. A combination that only one person has can point to this person.
    Write a query that finds these combinations.
  text: 'SELECT postcode, birth_year, {{COUNT(*)}}

    FROM visits

    GROUP BY {{postcode, birth_year}}

    HAVING COUNT(*) {{= 1}};'
  decoys:
  - SUM(birth_year)
  - postcode
  - '> 1'
  code: true
  replies:
  - piece: SUM(birth_year)
    gap: 1
    note: This adds up years, such as 1990. It says nothing about how many people share the combination.
  - piece: postcode
    gap: 2
    note: Everybody in a postcode is counted together, so somebody with a rare year is not found. PostgreSQL even
      refuses this query, since `birth_year` is not grouped.
  - piece: '> 1'
    gap: 3
    note: This lists the combinations that several people share. You want the ones that point to a single person.
  reference_answer: Removing names is not enough. If somebody knows a postcode and a year of birth, a row that stands
    alone is as good as a name. Making the groups larger, for example by using decades, lowers this risk but does
    not end it.
  difficulty: 4
- key: data-minimisation-do-4
  concept: data-minimisation
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop keeps all its events forever, "so that we can build any view again". Ben asks for their data to be
    deleted. The events contain Ben's address. Which statement is right?
  options:
  - text: Events can never be changed, so a deletion is impossible in such a system
    note: There are ways, such as deleting the events of one key or storing the address elsewhere. They must be planned.
  - text: The wish to replay everything and the wish to delete pull against each other
    correct: true
  - text: It is enough to delete Ben from the customer table, since views follow it
    note: The events still have the address. The next replay would bring it back into every view.
  reference_answer: A common design keeps personal data out of the events. The event says "customer 7 moved", and
    the address stands in a table where it can be deleted.
  difficulty: 3
- key: accountable-data-systems-do-1
  concept: accountable-data-systems
  kind: check
  dimension: comprehension
  format: choice
  prompt: A swimming pool has a list of people who may not come in. Dana is turned away at the door. The list has
    the name "Dana", with no date, no reason and no signature. What would have helped Dana most?
  options:
  - text: A longer list, so that the pool has more cases to compare
    note: More names without reasons would be more doubtful cases.
  - text: A computer that checks the list faster than a person can
    note: The wrong answer would come sooner. Nobody would know more about its reason.
  - text: A note of who wrote the name, when and why
    correct: true
  reference_answer: With a date, a reason and a name, somebody can check the case and correct it. It may be another
    Dana.
  difficulty: 1
- key: accountable-data-systems-do-2
  concept: accountable-data-systems
  kind: check
  dimension: application
  format: blanks
  prompt: A shop has a program that rates the risk of each order from 0 to 1. Orders above the limit of 0.85 are held
    back. Order 31 of customer 12, Chidi, is held. The shop kept a record of the decision. Follow the record back
    to the mistake.
  text: 'Record: order 31, version 7 of the program, limit 0.85, score 0.91. Result: {{held}}.

    The largest input was "6 parcels sent back".

    The table of returns shows: 6 parcels sent back by customer 55, and {{1}} by customer 12. Both live in the same
    large house.

    The job that made the input had joined the two tables by {{address}} and not by customer number.

    With the right input, the score is 0.20. The order can be {{released}}.'
  decoys:
  - '6'
  - deleted
  - date
  - accepted at once
  replies:
  - piece: '6'
    gap: 2
    note: These parcels belong to customer 55. The order was placed by customer 12.
  - piece: deleted
    gap: 4
    note: Chidi did nothing wrong and still wants the goods. 0.20 is below the limit.
  - piece: date
    gap: 3
    note: What do customer 12 and customer 55 have in common?
  - piece: accepted at once
    gap: 1
    note: 0.91 is above the limit of 0.85.
  - piece: released
    gap: 1
    note: 0.91 is above the limit of 0.85.
  - piece: held
    gap: 4
    note: The new score of 0.20 is below the limit.
  reference_answer: Each step was possible only because the record had the inputs *as they were at the time*, and
    because the way back to the source table was known.
  difficulty: 3
- key: accountable-data-systems-do-3
  concept: accountable-data-systems
  kind: check
  dimension: application
  format: order
  prompt: A shop finds out that its risk program held back Ben's order because of a wrong join. Ben's own case is
    clear by now, and Ben is waiting. The repair of the program will take some days. Put the steps of the repair in
    order.
  items:
  - Release the order of Ben and tell them what happened
  - Fix the join in the job that makes the input
  - Compute the input again from the source tables
  - Rate all orders again that were decided with the wrong input
  - Release the wrongly held orders among them
  decoys:
  - Raise the limit from 0.80 to 0.90
  replies:
  - piece: Raise the limit from 0.80 to 0.90
    note: Ben's order would pass, but the input stays wrong. And risky orders with 0.85 would now pass, too.
  - piece: Compute the input again from the source tables
    before: Fix the join in the job that makes the input
    note: The old join would give the program the same wrong input again.
  - piece: Rate all orders again that were decided with the wrong input
    before: Compute the input again from the source tables
    note: The program would see the same wrong numbers and give the same scores.
  - piece: Release the wrongly held orders among them
    before: Rate all orders again that were decided with the wrong input
    note: Before that, nobody knows which of the held orders are the wrong ones.
  - piece: Fix the join in the job that makes the input
    before: Release the order of Ben and tell them what happened
    note: The person who is waiting comes first. Their case is already clear, and the repair takes longer.
  reference_answer: 'One complaint led to a group of cases. Ask after each complaint: who else was decided by the
    same rule with the same input, and did not complain?'
  difficulty: 3
- key: accountable-data-systems-do-4
  concept: accountable-data-systems
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop adds a person who must confirm every order that the program wants to hold. The person sees only the
    score and confirms 400 orders a day, about one per minute. They have never disagreed. Does the shop now have good
    control over the program?
  options:
  - text: No, since this person has neither the time nor the facts to disagree
    correct: true
  - text: Yes, since a human being makes the last decision in every case
    note: They press the button. The score decides, since it is all that they can see.
  - text: Yes, since the program must be right if nobody ever disagrees
    note: It could be wrong each time. Somebody who sees only the score cannot notice it.
  reference_answer: 'A check needs the reasons, enough time, and the right to say no. A useful test: how often does
    the person disagree, and what happens then?'
  difficulty: 3
- key: feedback-loops-in-data-recall-1
  concept: feedback-loops-in-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a *feedback loop* out of a program that recommends products?
  options:
  - text: It learns from new data every night and not once a year
    note: Learning often is harmless as long as the data come from somewhere else.
  - text: It asks customers for feedback about their purchases
    note: The word is misleading here. No customer has to give an opinion for the loop to work.
  - text: Its recommendations change the data that it learns from
    correct: true
  reference_answer: The output comes back as input. A small lead at the start can grow without a real reason.
  difficulty: 1
- key: feedback-loops-in-data-recall-2
  concept: feedback-loops-in-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a recommender, what does *exploration* mean?
  options:
  - text: Letting customers search the whole catalogue
    note: That is a useful function, but it does not say how the program chooses what to show.
  - text: Sometimes showing items that do not lead the list
    correct: true
  - text: Reading through the old sales data for new patterns
    note: The old data know nothing about items that were hardly ever shown.
  reference_answer: A small part of the views is used to learn. It costs some sales today. In return, a good item
    gets the chance to be seen.
  difficulty: 1
- key: feedback-loops-in-data-solve-1
  concept: feedback-loops-in-data
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A news app shows one article at the top, where 900 readers see it, and one below, where 100 see it. Article
    A is on top and is opened 45 times. Article B is below and is opened 12 times. How many times would B be opened
    by 900 readers if its rate stayed the same?
  answer: 108
  tolerance: 0
  unit: times
  reference_answer: 12 of 100 readers opened B. For 900 readers that gives 9 × 12 = 108. A was opened by 5 of 100
    readers. The app shows A as the winner, with 45 against 12.
  difficulty: 3
- key: feedback-loops-in-data-solve-2
  concept: feedback-loops-in-data
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes how its online shop chooses the product for the top of the page. Find the line that closes
    the loop and fix it.
  lines:
  - Each view and each purchase is stored with the place on the page
  - Every night, the purchases of each product are added up
  - The product with the most purchases gets the top place
  - The report shows the winner of the week
  wrong: 2
  fix: The product with the most purchases per view gets the top place
  decoys:
  - The product with the most views gets the top place
  - The product with the most purchases gets the top place for a month
  replies:
  - piece: The product with the most views gets the top place
    note: The top place itself brings views. This loop would be even tighter.
  - piece: The product with the most purchases gets the top place for a month
    note: The product still collects its evidence at the top, only for a longer time.
  reference_answer: The team already stores the views, so it can divide by them. A product with few views has an unsure
    rate, so it also needs some views for testing.
  difficulty: 3
- key: feedback-loops-in-data-solve-3
  concept: feedback-loops-in-data
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A bank uses a program that decides who gets a loan. Each year, the program learns from the loans that were
    paid back or not. A developer says: "Nobody we refused has ever paid us back, so our refusals are right." What
    is wrong with this?'
  options:
  - text: The program should learn each month to have newer data
    note: Newer data would have the same hole. Refused people still get no loan.
  - text: The bank should count only loans above a certain amount
    note: The size of the loan does not matter. The people who are missing are the ones who got none.
  - text: The bank has no data about how refused people would have paid
    correct: true
  reference_answer: 'The decision removes the evidence that could prove it wrong. This is a loop, too, but a quiet
    one: nothing grows, something is missing.'
  difficulty: 3
- key: feedback-loops-in-data-solve-4
  concept: feedback-loops-in-data
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A video site recommends what was watched most. A colleague explains why the top ten never changes.
  typed: true
  accept:
  - - Loop
    - LOOP
    - circle
    - Circle
    - CIRCLE
    - cycle
    - Cycle
    - CYCLE
    - loops
    - Loops
    - LOOPS
    - feedback loop
    - Feedback loop
    - FEEDBACK LOOP
  - - Views
    - VIEWS
    - impressions
    - Impressions
    - IMPRESSIONS
    - times shown
    - Times shown
    - TIMES SHOWN
    - displays
    - Displays
    - DISPLAYS
    - showings
    - Showings
    - SHOWINGS
    - appearances
    - Appearances
    - APPEARANCES
    - exposures
    - Exposures
    - EXPOSURES
    - exposure
    - Exposure
    - EXPOSURE
    - impression
    - Impression
    - IMPRESSION
    - view
    - View
    - VIEW
  - - Exploration
    - EXPLORATION
    - exploring
    - Exploring
    - EXPLORING
    - explore
    - Explore
    - EXPLORE
    - random exploration
    - Random exploration
    - RANDOM EXPLORATION
    - experimentation
    - Experimentation
    - EXPERIMENTATION
    - experimenting
    - Experimenting
    - EXPERIMENTING
    - experiment
    - Experiment
    - EXPERIMENT
    - testing
    - Testing
    - TESTING
    - trying things out
    - Trying things out
    - TRYING THINGS OUT
  text: 'The list decides what people see, and what they see decides the next list. This is a feedback {{loop}}.

    To compare videos fairly, divide the plays by the number of {{views}} of each picture on the page.

    To learn about new videos, show them now and then, even without a reason in the data. This is called {{exploration}}.'
  decoys:
  - queue
  - followers
  - replication
  replies:
  - piece: queue
    gap: 1
    note: In a queue, things wait in line. Here, the end of the process leads back to its start.
  - piece: followers
    gap: 2
    note: What counts is how often people had the chance to click.
  - piece: replication
    gap: 3
    note: That is copying data to other machines.
  reference_answer: 'Three words for a review: where is the loop, what is the measure per chance, and how does the
    system try something new?'
  difficulty: 2
- key: data-minimisation-recall-1
  concept: data-minimisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does *data minimisation* mean?
  options:
  - text: Collect and keep only what a stated purpose needs
    correct: true
  - text: Compress data so that they take up less space on the disk
    note: The same facts about people would still be there, in fewer bytes.
  - text: Collect everything, but show it to few people
    note: Fewer readers help. The data can still leak, and nobody has said what they are for.
  reference_answer: Data that were never collected cannot leak, need no deletion and tempt nobody.
  difficulty: 1
- key: data-minimisation-recall-2
  concept: data-minimisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a *retention period*?
  options:
  - text: The time until a follower has received a change
    note: That is the replication lag.
  - text: The time for which a customer stays with a shop
    note: Shops do measure this. The word here is about data and their end.
  - text: The time after which stored data are deleted
    correct: true
  reference_answer: A period only helps if a job really deletes the data, in the copies too.
  difficulty: 1
- key: data-minimisation-solve-1
  concept: data-minimisation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A shop wants to know how many people click on each lamp per day. A developer stores one row for each click:
    customer number, lamp, time, place on the map. The rows are kept forever. Which change fits the purpose best?'
  options:
  - text: Move the rows to a data warehouse, where only analysts can read them
    note: The rows still show where each customer was and when. The purpose needs none of this.
  - text: Count per lamp and day, and delete the single rows after a short time
    correct: true
  - text: Replace the customer number by a code, and keep the rows forever
    note: A row with a time and a place can still be matched to a person. And each code links all rows of one person.
  reference_answer: The daily counts answer the question. The short time for single rows leaves room to repair a wrong
    count.
  difficulty: 2
- key: data-minimisation-solve-2
  concept: data-minimisation
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Chidi asks a shop to delete their account. The shop has a customer table, a search index that follows it
    through a change log, and nightly backups that are kept for 30 days. Put the steps in order.
  items:
  - Check that the request really comes from Chidi
  - Delete the row in the customer table
  - The search index receives the deletion through the log
  - A search for Chidi confirms that nothing is left
  - The last backup with the old row reaches its age limit and is deleted
  decoys:
  - Delete the entry in the search index first, by hand
  replies:
  - piece: Delete the entry in the search index first, by hand
    note: The row in the table still exists. The next rebuild of the index would bring the entry back.
  - piece: Delete the row in the customer table
    before: Check that the request really comes from Chidi
    note: Otherwise a stranger could delete the account of somebody else.
  - piece: The search index receives the deletion through the log
    before: Delete the row in the customer table
    note: The log only has changes that were made at the source.
  - piece: A search for Chidi confirms that nothing is left
    before: The search index receives the deletion through the log
    note: Before that, the search would still find the entry.
  - piece: The last backup with the old row reaches its age limit and is deleted
    before: A search for Chidi confirms that nothing is left
    note: The backup lives for up to 30 days. The search can be done within minutes.
  reference_answer: Delete at the source, let the copies follow, check, and let the backups run out. If a backup is
    restored in the meantime, the deletion must be done again, so keep a list of deletions.
  difficulty: 3
- key: data-minimisation-solve-3
  concept: data-minimisation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A company writes down how it handles the addresses of its customers. Find the line that breaks its own plan
    and fix it.
  lines:
  - 'Purpose: to deliver parcels'
  - 'Kept for: 90 days after the last delivery'
  - 'Deleted by: a job that runs every night in the customer database'
  - 'Copies: the warehouse has a table of all addresses since 2015'
  wrong: 3
  fix: 'Copies: the warehouse has the town only, without street or name'
  decoys:
  - 'Copies: the warehouse has all addresses, but sorted by town'
  - 'Copies: the warehouse has all addresses, and a second copy as a backup'
  replies:
  - piece: 'Copies: the warehouse has all addresses, but sorted by town'
    note: The order of the rows does not matter. Old addresses are still kept beyond the 90 days.
  - piece: 'Copies: the warehouse has all addresses, and a second copy as a backup'
    note: Now there are two places in which the 90 days do not hold.
  reference_answer: A period holds only if it holds in every copy. The analysts wanted sales per town, and for that
    the town is enough.
  difficulty: 3
- key: data-minimisation-solve-4
  concept: data-minimisation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A shop reviews its data about people.
  typed: true
  accept:
  - - Purpose
    - PURPOSE
    - use
    - Use
    - USE
    - aim
    - Aim
    - AIM
    - goal
    - Goal
    - GOAL
    - reason
    - Reason
    - REASON
    - the purpose
    - The purpose
    - THE PURPOSE
    - intended use
    - Intended use
    - INTENDED USE
    - function
    - Function
    - FUNCTION
    - need
    - Need
    - NEED
    - purposes
    - Purposes
    - PURPOSES
  - - Copies
    - COPIES
    - derived
    - Derived
    - DERIVED
    - derived data
    - Derived data
    - DERIVED DATA
    - copy
    - Copy
    - COPY
    - a copy
    - A copy
    - A COPY
    - views
    - Views
    - VIEWS
    - replicas
    - Replicas
    - REPLICAS
    - derived copies
    - Derived copies
    - DERIVED COPIES
    - copied
    - Copied
    - COPIED
  - - Unique
    - UNIQUE
    - rare
    - Rare
    - RARE
    - one of a kind
    - One of a kind
    - ONE OF A KIND
    - very rare
    - Very rare
    - VERY RARE
    - unusual
    - Unusual
    - UNUSUAL
    - distinct
    - Distinct
    - DISTINCT
    - single
    - Single
    - SINGLE
    - uncommon
    - Uncommon
    - UNCOMMON
  text: 'For each field, the shop first writes down what it is for. This is its {{purpose}}.

    Data in the search index and the reports are {{copies}} too, so a deletion has to reach them.

    A file without names can still point to a person if a combination of its values is {{unique}}.'
  decoys:
  - price
  - backups
  - common
  replies:
  - piece: price
    gap: 1
    note: What a field costs is a good question, but not the first one. Why does the shop need it?
  - piece: backups
    gap: 2
    note: Backups are made to restore a system. The index and the reports are in daily use. What are they, seen from
      the source?
  - piece: common
    gap: 3
    note: If many people share a combination, it points to nobody.
  reference_answer: These three sentences make a short check for any new table.
  difficulty: 2
- key: accountable-data-systems-recall-1
  concept: accountable-data-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which set of notes lets a team explain an automatic decision months later?
  options:
  - text: The result, and today's values of the same inputs
    note: The values may have changed since. Then the notes do not explain the old result.
  - text: The inputs at that time, the version of the program and the result
    correct: true
  - text: The newest version of the program and its test results
    note: The decision was made by an older version. It may have followed other rules.
  reference_answer: Together with the time and a responsible person, this is a *decision record*.
  difficulty: 2
- key: accountable-data-systems-recall-2
  concept: accountable-data-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the *lineage* of a value in a report?
  options:
  - text: The path from its sources through each step to the report
    correct: true
  - text: The list of all people who have opened the report
    note: That is an access log. It shows who read the value and not where it comes from.
  - text: The history of all earlier values in the same field
    note: That shows how the value changed. It does not show what it was made from.
  reference_answer: With the lineage, a wrong number can be followed back to its source, and a wrong source forward
    to everything made from it.
  difficulty: 1
- key: accountable-data-systems-solve-1
  concept: accountable-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A program holds back orders that look risky. A team checks 1,000 good orders from the north, of which 20
    were held by mistake. Of 200 good orders from the south, 16 were held by mistake. How many times as high is the
    error rate in the south?
  answer: 4
  tolerance: 0
  unit: times
  reference_answer: 20 of 1,000 is 2 of 100. 16 of 200 is 8 of 100. 8 ÷ 2 = 4. The south has fewer wrong cases in
    total, but a good customer there is held four times as often. One average for all, 36 of 1,200 or 3 of 100, hides
    this.
  difficulty: 3
- key: accountable-data-systems-solve-2
  concept: accountable-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A bank stores for each refused loan: the customer, the date and the result "refused". A customer complains
    after 6 months. The program has been changed twice since then, and the income in the customer table is updated
    each month. Can the bank explain the refusal?'
  options:
  - text: Yes, by running today's program on the customer again
    note: Both the program and the income have changed. This explains a new decision and not the old one.
  - text: Yes, since the result and its date are both in the table
    note: They show that somebody was refused. The question is why.
  - text: No, since the inputs and the version of that day are missing
    correct: true
  reference_answer: The bank needs an event for each decision with the inputs as they were. A table that keeps only
    the newest state has lost them.
  difficulty: 3
- key: accountable-data-systems-solve-3
  concept: accountable-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our rating program is neutral. It works with numbers and has no opinion about people."
    The program learned from old decisions made by staff. For years, the staff had refused more people from one part
    of the town. What is the best answer?'
  options:
  - text: Right, as long as the part of the town is not one of its inputs
    note: Other inputs, such as the school or the shop that people use, can give the part of the town away.
  - text: It learned to repeat what the staff did, including this pattern
    correct: true
  - text: Right, since numbers were used in place of opinions
    note: The numbers record what people decided. Their opinions are in there.
  reference_answer: Old decisions are data about the people who decided, too. Test the results for each group before
    the program is used, and again later.
  difficulty: 3
- key: accountable-data-systems-solve-4
  concept: accountable-data-systems
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A company sets up rules for its automatic decisions.
  typed: true
  accept:
  - - Version
    - VERSION
    - version number
    - Version number
    - VERSION NUMBER
    - release
    - Release
    - RELEASE
    - build
    - Build
    - BUILD
    - revision
    - Revision
    - REVISION
    - the version
    - The version
    - THE VERSION
    - model version
    - Model version
    - MODEL VERSION
    - software version
    - Software version
    - SOFTWARE VERSION
  - - Lineage
    - LINEAGE
    - data lineage
    - Data lineage
    - DATA LINEAGE
    - provenance
    - Provenance
    - PROVENANCE
    - data provenance
    - Data provenance
    - DATA PROVENANCE
    - origin
    - Origin
    - ORIGIN
    - line of origin
    - Line of origin
    - LINE OF ORIGIN
    - the lineage
    - The lineage
    - THE LINEAGE
    - history
    - History
    - HISTORY
  - - Person
    - PERSON
    - human
    - Human
    - HUMAN
    - human being
    - Human being
    - HUMAN BEING
    - human reviewer
    - Human reviewer
    - HUMAN REVIEWER
    - reviewer
    - Reviewer
    - REVIEWER
    - member of staff
    - Member of staff
    - MEMBER OF STAFF
    - an employee
    - An employee
    - AN EMPLOYEE
    - employee
    - Employee
    - EMPLOYEE
    - someone
    - Someone
    - SOMEONE
    - somebody
    - Somebody
    - SOMEBODY
    - people
    - People
    - PEOPLE
    - colleague
    - Colleague
    - COLLEAGUE
    - staff member
    - Staff member
    - STAFF MEMBER
    - clerk
    - Clerk
    - CLERK
    - a person
    - A person
    - A PERSON
    - a human
    - A human
    - A HUMAN
  text: 'For each decision, it stores the inputs, the result, and the {{version}} of the program that decided.

    To find the source of a wrong value, it can follow the value back step by step. This path is called the {{lineage}}.

    Whoever is affected can object, and a {{person}} with enough time and facts looks at the case again.'
  decoys:
  - colour
  - backup
  - score
  replies:
  - piece: colour
    gap: 1
    note: The program is changed from time to time. What tells you which state of it was running?
  - piece: backup
    gap: 2
    note: A backup brings back lost data. It does not show how a value was made.
  - piece: score
    gap: 3
    note: The score is what the objection is about. Who can judge it?
  reference_answer: 'Record, path back, and somebody who can change the result: without any one of the three, the
    other two help little.'
  difficulty: 2
- key: feedback-loops-in-data-connect-1
  concept: feedback-loops-in-data
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'In a system with one database and many views, changes flow in one direction: from the system of record
    to the derived views. A shop computes "popular products" from its sales and uses this view to choose what stands
    on the start page. What is special about this view?'
  options:
  - text: It has become a system of record, since the page depends on it
    note: It can still be rebuilt from the sales at any time. That has not changed.
  - text: It must be updated in the same transaction as the sales
    note: A delay of some minutes does no harm here. The trouble is of another kind.
  - text: Its content changes what will be written to the source later
    correct: true
  reference_answer: On the diagram, all arrows point away from the source. The missing arrow runs through the customers.
    A rebuild gives the same list again, with the effect of the old lists in it.
  difficulty: 4
- key: data-minimisation-connect-2
  concept: data-minimisation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A topic with customer addresses uses log compaction, which keeps the newest event for each customer. Dana
    wants to be deleted. The team appends a tombstone, an event that says "deleted", for Dana. A month later, a developer
    reads the whole topic from its start. What do they find about Dana?
  options:
  - text: Nothing, if compaction has run by then
    correct: true
  - text: The last address of Dana, since a log can only grow
    note: Compaction removes older events of a key when a newer one exists. The tombstone is newer.
  - text: All old addresses of Dana, since they were never overwritten
    note: Compaction has thrown away all but the newest event of the key.
  reference_answer: The deletion is one more event, and the clean-up makes it real. Until it has run, the old address
    is still on the disk, so a promise such as "within 30 days" needs a clean-up that is quick enough.
  difficulty: 4
- key: accountable-data-systems-connect-3
  concept: accountable-data-systems
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop chooses who gets a 20 per cent discount. Its program learns from past purchases, stores each customer's
    full click history without end, and gives no reasons. Customers with a discount buy more, and so they get the
    next discount too. The team can make one change this week. Which one lets it find out whether the program does
    harm?
  options:
  - text: Learn from the clicks every hour in place of every night
    note: The loop would turn faster. The purchases would still depend on earlier discounts.
  - text: Record what was offered to whom and why, with a small random group
    correct: true
  - text: Compress the click history, so that it costs less to store
    note: The same history about people is still kept without end, and it still answers no question.
  reference_answer: The record makes decisions open to checks, and the random group shows how people buy without the
    influence of the program. After that, the team can cut the click history to what is needed.
  difficulty: 4
- key: feedback-loops-in-data-distinguish-1
  concept: feedback-loops-in-data
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Each of these programs learns from data. In which one do its own results shape that data?
  options:
  - text: A forecast learns from measured temperatures
    note: The forecast does not change the temperature.
  - text: A tide table is computed from past tides
    note: The table has no effect on the sea.
  - text: A job site shows the most clicked ads first
    correct: true
  reference_answer: A loop needs the output to change what is measured next. A forecast that nobody's behaviour
    depends on does not.
  difficulty: 3
- key: feedback-loops-in-data-transfer-1
  concept: feedback-loops-in-data
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A recipe site orders two dishes. Soup was shown 6,000 times and cooked 300 times. Salad was shown 900
    times and cooked 90 times.
  text: 'Per 100 views, soup was cooked {{5}} times.

    Per 100 views, salad was cooked {{10}} times.

    Sorted by total, {{soup}} comes first.

    Sorted by rate, {{salad}} comes first.'
  decoys:
  - '20'
  - '30'
  - '50'
  replies:
  - piece: '20'
    gap: 1
    note: 300 of 6,000 is 5 in 100.
  - piece: '30'
    gap: 2
    note: 90 of 900 is 10 in 100.
  reference_answer: The total mostly tells how often a dish was shown. The rate per view compares the dishes fairly.
  difficulty: 3
- key: data-minimisation-distinguish-1
  concept: data-minimisation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop takes five measures on personal data. Which ones reduce what it holds, and which only hide it while
    all of it is kept?
  groups:
    Holds less data:
    - Stop asking for the date of birth
    - Delete addresses 90 days after delivery
    - Keep click totals, delete single clicks
    Keeps it all:
    - Replace names by codes
    - Encrypt the column of birth dates
  replies:
  - piece: Stop asking for the date of birth
    note: What is not collected cannot leak.
  - piece: Delete addresses 90 days after delivery
    note: Old addresses are gone.
  - piece: Keep click totals, delete single clicks
    note: The totals name no person.
  - piece: Replace names by codes
    note: Whoever has the key finds the person again.
  - piece: Encrypt the column of birth dates
    note: Every date is still stored.
  reference_answer: Minimisation means not collecting, or deleting. Codes and encryption protect data that is still
    there.
  difficulty: 3
- key: data-minimisation-transfer-1
  concept: data-minimisation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A library app keeps the log of visits for 30 days. A nightly job deletes what is older. `:today` is the
    date of the run, and `day` is stored as text such as '2026-03-20'. Fix the wrong line.
  code: true
  lines:
  - DELETE FROM visits
  - WHERE day > date(:today, '-30 days');
  wrong: 1
  fix: WHERE day < date(:today, '-30 days');
  decoys:
  - WHERE day = date(:today, '-30 days');
  - WHERE day <> date(:today, '-30 days');
  replies:
  - piece: WHERE day = date(:today, '-30 days');
    note: One missed night leaves a day in the table for ever.
  - piece: WHERE day <> date(:today, '-30 days');
    note: This deletes the visits of yesterday as well.
  reference_answer: Dates before the day 30 days ago are older than the period.
  difficulty: 3
- key: accountable-data-systems-distinguish-1
  concept: accountable-data-systems
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A program refused Ben a payment plan. Ben complains. Which of the three safeguards does each line belong
    to?
  groups:
    Decision record:
    - Version 3 of the program decided
    - The score then was 0.83
    Lineage:
    - The bill count came from a nightly job
    - That job read the table of bills
    Person who reviews:
    - Dana can overturn the result
    - Ben is told whom to write to
  replies:
  - piece: Version 3 of the program decided
    note: Noted once, at the time of the decision.
  - piece: The score then was 0.83
    note: This is the result as it was.
  - piece: The bill count came from a nightly job
    note: A step on the way from the source to the input.
  - piece: That job read the table of bills
    note: This leads back to the source.
  - piece: Dana can overturn the result
    note: Somebody is able to change it.
  - piece: Ben is told whom to write to
    note: This is the way to the person.
  reference_answer: The record says what was decided and on what. The lineage says where a value came from. A person
    can change the outcome.
  difficulty: 3
- key: accountable-data-systems-transfer-1
  concept: accountable-data-systems
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A gym's program decides who may pay later. Its record must still show, months later, the inputs used,
    even though `member['inputs']` changes every night. Fix the wrong line.
  code: true
  lines:
  - 'def record(member, version, score):'
  - '    return {''who'': member[''id''],'
  - '     ''program'': version,'
  - '     ''inputs'': member[''inputs''],'
  - '     ''score'': score}'
  wrong: 3
  fix: '     ''inputs'': dict(member[''inputs'']),'
  decoys:
  - '     ''inputs'': [member[''inputs'']],'
  - '     ''inputs'': member[''inputs''].items(),'
  replies:
  - piece: '     ''inputs'': [member[''inputs'']],'
    note: The list holds the same object, so the nightly change shows in the record.
  - piece: '     ''inputs'': member[''inputs''].items(),'
    note: This is a live view. It shows today's values.
  reference_answer: A copy made at the time of the decision stays as it was. A reference shows today's values.
  difficulty: 3
---

## The front shelf sells the bread {#feedback-loops-in-data}
<!-- locator: Idea 1 -->
<!-- concept: feedback-loops-in-data -->
<!-- level: beginner -->

A bakery has one small shelf beside the till. Everybody who pays sees it. The other loaves lie at the back.

The baker has a rule. The bread that sold best last week goes onto the front shelf.

Last week, the bakery sold 11 rye loaves and 10 walnut loaves. So the rye bread goes to the front. A week later: 30 rye loaves, 10 walnut loaves.

"You see," says the baker, "people want rye." So the rye bread stays at the front. It stays there all year.

But the customers like both kinds equally. They took the bread that they saw. The baker's own rule made the sales, and then the baker used the sales to prove the rule.

In a data system, it looks like this:

- The shelf is the top place on a page, chosen by a program.
- The sales are the **data** that the program learns from.
- The circle between them is a **feedback loop**. The result comes back as evidence.

<!-- level: intermediate -->

The baker's shelf is now the start page of an online shop. A program, the **recommender**, puts the lamp with the most sales on top.

Each day, 800 people look at the top place and 200 at the place below. Of 100 people who see a lamp, 10 buy it. That is true for *both* lamps.

| after day | desk lamp | floor lamp | gap |
|---|---|---|---|
| 0 | 11 | 10 | 1 |
| 1 | 91 | 30 | 61 |
| 2 | 171 | 50 | 121 |
| 5 | 411 | 110 | 301 |

The list of best sellers is [derived data](concept:derived-data). Here, this view also changes its source, by way of the customers.

**How to see it:** store what was *shown*, and compare sales **per view**. 400 sales from 4,000 views and 100 from 1,000 views are the same rate: 10 of 100.

**How to break it:** give some of the views to other items, for example by swapping the places for one visitor in ten. This is called **exploration**.

<!-- level: advanced -->

**The better product can lose.** Suppose 12 of 100 people would buy the floor lamp, and 10 of 100 the desk lamp. In second place, the floor lamp sells 24 a day against 80. It never catches up, and the sales table never shows that the choice was wrong.

**Dividing by views is not enough.** People look longer at the top place, and visitors who scroll down differ from those who do not. A random swap compares like with like.

**A quiet loop.** A bank that refuses a loan never learns whether it would have been paid back. Nothing grows here. The evidence is simply missing.

**What research shows.** Chaney and others simulated recommenders that learn from their own effects. The behaviour of users became more alike without more benefit for them. Ensign and others proved a runaway loop for a model that sends police where crime was recorded before. How strong such loops are in a live product has to be measured there.

**Between systems.** Loops also run through two programs that read each other's results, such as two shops that set prices by watching each other.


## The form with too many lines {#data-minimisation}
<!-- locator: Idea 2 -->
<!-- concept: data-minimisation -->
<!-- level: beginner -->

The bakery takes orders for birthday cakes. A form lies beside the till. It asks for a name, a telephone number and the day of collection.

There was space left on the page. So somebody added: address, date of birth, number of children.

Nobody ever used these lines. The cakes are collected, so why would the bakery need an address?

One evening, the folder with the forms is left on a bus. Now a stranger can read where 300 families live and how old their children are. The bakery has to call them all.

With the short form, the stranger would have found names and telephone numbers. That is bad enough, but much less. And if the old forms had been thrown away each month, it would have been 20 families and not 300.

What you do not have, you cannot lose. For a data system this means:

- Collect a **field** only if you can say what it is for.
- Decide at the start **when it is deleted**.

<!-- level: intermediate -->

The short form is now a rule for tables. It is called **data minimisation**. The online shop writes a line for each field:

| field | purpose | deleted |
|---|---|---|
| address | deliver the parcel | 90 days after delivery |
| clicks, by person | repair wrong counts | after 7 days |
| clicks per lamp and day | choose the range | kept, no person in it |
| date of birth | none | not collected |

These periods are only an example. Laws can demand others, so ask somebody who knows them.

**Deleting is a data flow.** On 1 March, Ben asks to be deleted. Ben's address is in many places:

1. The row in the [system of record](concept:systems-of-record) goes first. The follower repeats the deletion.
2. [Change data capture](concept:change-data-capture) carries it to the search index.
3. In the event log, a tombstone is added. [Compaction](concept:log-compaction) removes the old address later.
4. The nightly job builds the warehouse table again without Ben.
5. The backups keep the old row until they are 30 days old.

So "deleted" has a date for each copy.

<!-- level: advanced -->

**No name does not mean no person.** Latanya Sweeney used census data from 1990. She estimated that postcode, gender and full date of birth were likely to be unique for 87 per cent of the people in the United States. Replacing names by codes is **pseudonymisation**: whoever has the key, or enough other facts, can find the person.

**Replay against deletion.** [Event sourcing](concept:event-sourcing) wants to keep everything, and a deletion wants the opposite. Two designs help.

- Keep personal data outside the events, in a table with one row per person.
- Encrypt them with one key per person, and throw away the key. Whether this counts as deletion is a legal question, and it fails if a copy of the key is left.

**The law.** The data protection regulation of the European Union names data minimisation and storage limitation among its principles, in Article 5. Other places have other rules. This lesson shows the technical side and is no legal advice.

**Restoring a backup** brings deleted people back. Keep a list of deletions, and apply it after each restore.


## The list says no {#accountable-data-systems}
<!-- locator: Idea 3 -->
<!-- concept: accountable-data-systems -->
<!-- level: beginner -->

Ben wants 40 rolls for a party and would like to pay next week. The assistant looks at a sheet beside the till. "Sorry. You are on the list."

"Why?"

"I do not know. The list says so."

The sheet has names and nothing else. Nobody remembers who wrote "Ben" on it, or when. In truth, it was another Ben, who did not pay for a cake.

The assistant is friendly, but cannot help. They may not cross out the name, and nobody knows who may.

The baker makes a new sheet. Each line has a name, a customer number, a date, the reason and a signature. At the bottom stands: "If this is wrong, talk to Dana."

A program that decides about people is such a sheet. It needs the same three things:

- a **record** of each decision, with its reason,
- a **way back** to the source of each fact,
- a **person** who can look again and change the result.

<!-- level: intermediate -->

The sheet is now a program that rates the risk of each order. Above 0.80, an order is held back. Order 7 of Ben is held, and Ben complains.

The shop kept a **decision record**, written once and never changed, as in [event sourcing](concept:event-sourcing):

| field | value |
|---|---|
| order | 7, customer 7 |
| time | 4 March, 14:02 |
| program | version 12, limit 0.80 |
| inputs | unpaid bills: 3; age of account: 2 years |
| result | score 0.83, held |

Dana, who is responsible, follows the inputs back. This path is called the **lineage**.

1. "3 unpaid bills" came from a nightly job.
2. The job had joined bills and customers by *name*.
3. The bills belong to customer 90, another Ben.

With the right value, 0 bills, the score is 0.35. The order is released.

Then comes the question that a single complaint does not ask: **who else?** The records show all orders that were rated with this input. The job is fixed, the input is [built again](concept:rebuilding-derived-data), and these orders are rated once more.

<!-- level: advanced -->

**Averages hide people.** If 3 of 100 good orders are held by mistake, it can be 2 of 100 in one region and 8 of 100 in another. Compare the errors for each group, as you compare [percentiles](concept:tail-latency) and not only the average.

**A person in the loop can be decoration.** Somebody who sees only a score and has one minute will confirm it. Measure how often they disagree.

**The record is personal data as well.** It needs a purpose, a period and few readers. So store the inputs that were used, and not the whole customer.

**Common tools.** *Model cards* describe what a model is made for and how well it works for different groups. *Datasheets* do the same for a data set. 

**Where the picture breaks down:** the baker watches one shelf and knows most customers. A wrong line on the sheet hurts one Ben, and Ben can come back and argue. A program repeats the same mistake for thousands of people in an hour. Many never learn that a program decided. So the system itself has to look for its mistakes and cannot wait for complaints.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on ethics, and on what the builders of data systems are responsible for.
- [How algorithmic confounding in recommendation systems increases homogeneity and decreases utility](https://arxiv.org/abs/1710.11214) by Chaney, Stewart and Engelhardt: feedback loops in simulated recommenders.
- [Simple demographics often identify people uniquely](https://dataprivacylab.org/projects/identifiability/) by Latanya Sweeney: how few facts are needed to find a person.
- [Model cards for model reporting](https://arxiv.org/abs/1810.03993) by Mitchell and others: a short form that says what a model is for and where it fails.
