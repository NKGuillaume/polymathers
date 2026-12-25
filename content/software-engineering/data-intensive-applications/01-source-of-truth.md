---
slug: source-of-truth
title: Where the truth lives
objectives:
- Say which copy of a fact is right when two disagree
- Tell recorded facts from data that is computed from them
- Rebuild a derived table while people use it
concepts:
- systems-of-record
- derived-data
- rebuilding-derived-data
exercises:
- key: systems-of-record-do-1
  concept: systems-of-record
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library writes a card for each book at the moment it is lent. Every Friday somebody counts the cards and
    writes the number on a list at the door. No card is missing. The list says 12 books are out, but there are 14
    cards. What do you do?
  options:
  - text: Take away two cards, so that they match the list
    note: Then two books that are really out have no card. The 12 was only a count of the cards.
  - text: Count the cards again and correct the list
    correct: true
  - text: Write 13 on the list, halfway between the two
    note: There are 14 cards for 14 books. With 13, the list is still wrong by one.
  reference_answer: The cards are written first, and the list is made from them. So the cards are the system of record,
    and the correction goes into the list.
  difficulty: 1
- key: systems-of-record-do-2
  concept: systems-of-record
  kind: check
  dimension: application
  format: blanks
  prompt: A price is saved first in the table `price_updates`. A dashboard copies it from there every minute. Finish
    the trace.
  text: |-
    Table and dashboard both show 24.
    Ben types 26 into the dashboard. The table still says {{24}}.
    The two disagree, so you believe the {{table}}.
    At the next refresh, the number that Ben typed is {{overwritten}}.
  decoys:
  - '26'
  - dashboard
  - saved
  replies:
  - piece: '26'
    gap: 1
    note: 26 went into the dashboard only. Nothing copies from the dashboard to the table.
  - piece: dashboard
    gap: 2
    note: The dashboard gets its numbers from the table. A number typed into it has no source.
  - piece: saved
    gap: 3
    note: The refresh loads 24 from the table and puts it over the 26. The dashboard keeps nothing of its own.
  reference_answer: Changes flow one way, from the table to the dashboard. A change at the wrong end is lost at the
    next refresh.
  difficulty: 2
- key: systems-of-record-do-3
  concept: systems-of-record
  kind: check
  dimension: application
  format: sort
  prompt: A small online shop stores all of these. Which are written down first here, and which are made from other
    data in the shop?
  groups:
    Written here first:
    - The orders that customers place
    - The address Ben types in
    - A review that Chidi writes
    Made from other data:
    - The search index over product names
    - This week's ten best sellers
    - A saved copy of a product page
  replies:
  - piece: The orders that customers place
    note: No other data in the shop can tell you that Ana ordered a lamp. It is recorded when it happens.
  - piece: The address Ben types in
    note: Only Ben knows it. Nothing else in the shop could produce it.
  - piece: A review that Chidi writes
    note: It is new text from a person. It cannot be worked out from other data.
  - piece: The search index over product names
    note: The names are in the product table. The index only arranges them for searching.
  - piece: This week's ten best sellers
    note: Count the orders and you get this list.
  - piece: A saved copy of a product page
    note: The page is put together from the product table and the reviews.
  reference_answer: Ask where the fact came from. If a person or a device told you, record it with care. If you worked
    it out, you can work it out again.
  difficulty: 2
- key: systems-of-record-do-4
  concept: systems-of-record
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A team says: "PostgreSQL is our system of record." In the same PostgreSQL, a nightly job fills the table
    `daily_average` from the table `price_updates`. What is not right?'
  options:
  - text: The role belongs to each data set, not to a product
    correct: true
  - text: A system of record must not be in PostgreSQL
    note: It can be in any store that keeps data safely. The question is where a fact is written first.
  - text: Nothing, since all tables in it are equally true
    note: If a price is corrected at noon, `daily_average` is wrong until the night. The two tables are not equal.
  reference_answer: '`price_updates` is a system of record, and `daily_average` is made from it. One database can
    hold both kinds.'
  difficulty: 2
- key: derived-data-do-1
  concept: derived-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop wants to write one total on a card on the wall, so that nobody has to add it up again. For which
    total does the card save the most work?
  options:
  - text: The total of only 4 receipts, asked for 20 times a day
    note: Adding 4 receipts takes a moment. Even 20 times a day, that is only 80 receipts to read.
  - text: The total of 400 receipts, asked for once a year
    note: Without the card, somebody adds 400 receipts once a year. There is hardly anything to save.
  - text: The total of 400 receipts, asked for 20 times a day
    correct: true
  reference_answer: Without a card, 20 questions about 400 receipts mean reading 8,000 receipts a day. Derived data
    pays off when the source is long and the question comes often.
  difficulty: 1
- key: derived-data-do-2
  concept: derived-data
  kind: check
  dimension: application
  format: blanks
  prompt: A job stores the average price of Alder for one day. Finish the trace.
  text: |-
    The job reads the updates 20, 22 and 24. The sum is {{66}}.
    It stores the average, {{22}}.
    A late update, 30, is saved in the source.
    Until the job runs again, the stored average is {{unchanged}}.
    After the next run it is {{24}}.
  decoys:
  - '26'
  - deleted
  replies:
  - piece: '26'
    gap: 4
    note: '26 is the middle between 22 and 30. But 22 stands for three updates, so take all four: 96 ÷ 4.'
  - piece: deleted
    gap: 3
    note: Nothing deletes it. It stays there and is now out of date.
  - piece: '22'
    gap: 4
    note: 22 leaves out the late update. The new run reads all four.
  - piece: '24'
    gap: 2
    note: 24 is the last of the three updates. The average is 66 ÷ 3.
  reference_answer: (20 + 22 + 24) ÷ 3 = 22, and (20 + 22 + 24 + 30) ÷ 4 = 24. Between the two runs the stored number
    is old.
  difficulty: 2
- key: derived-data-do-3
  concept: derived-data
  kind: check
  dimension: application
  format: blanks
  prompt: The table `price_updates` has the columns `ticker`, `day` and `price`. Build a table with one average for
    each ticker and each day.
  code: true
  text: |-
    CREATE TABLE daily_average AS
    SELECT {{ticker, day}}, {{AVG(price)}} AS average
    FROM {{price_updates}}
    GROUP BY ticker, day;
  decoys:
  - ticker
  - SUM(price)
  - daily_average
  replies:
  - piece: ticker
    gap: 1
    note: Then the table has several rows for ALD and does not say which day each one belongs to.
  - piece: SUM(price)
    gap: 2
    note: That adds the prices up. For ALD with 20, 22 and 24 it stores 66, not 22.
  - piece: daily_average
    gap: 3
    note: That is the table you are about to make. It does not exist yet, so there is nothing to read.
  reference_answer: The query is the recipe. Keep it, and you can make the table again whenever you like.
  difficulty: 3
- key: derived-data-do-4
  concept: derived-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: You store daily averages as well as all the single prices. What does the extra table cost you?
  options:
  - text: The single prices become less exact
    note: The job only reads them. The source stays as it was.
  - text: It can be old, and needs a job to renew it
    correct: true
  - text: Reading an average takes longer than before
    note: 'It takes less time: one stored row in place of thousands of prices.'
  reference_answer: You pay with storage, with a job to run and watch, and with numbers that can be old. That is worth
    it if the question comes often.
  difficulty: 2
- key: rebuilding-derived-data-do-1
  concept: rebuilding-derived-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: A teacher has lost the sheet with the final grades. All marks of all tests are still there. But nobody remembers
    how much each test counted. Can the same sheet be made again?
  options:
  - text: Yes, because all the marks are still there
    note: Take the marks 4 and 8. They give 6 if both tests count the same, and 7 if the second counts three times.
      Which one stood on the sheet?
  - text: Not for sure, because the recipe is missing
    correct: true
  - text: No, because a lost sheet can never be made again
    note: If the teacher knew how much each test counted, the marks would give every grade again.
  reference_answer: 'You need two things: the whole source and the recipe. Here the source is complete, but the recipe
    is gone.'
  difficulty: 1
- key: rebuilding-derived-data-do-2
  concept: rebuilding-derived-data
  kind: check
  dimension: application
  format: blanks
  prompt: The table `price_updates` holds updates 1 to 5. The table `daily_average` has wrong numbers, so a job builds
    a new one. Finish the trace.
  text: |-
    The job starts with an empty table and reads from update {{1}}.
    Meanwhile readers use the {{old}} table.
    Update 6 arrives. It is saved in {{price_updates}}.
    The new table has caught up when it has read update {{6}}.
  decoys:
  - '5'
  - new
  - daily_average
  replies:
  - piece: '5'
    gap: 1
    note: Then updates 1 to 4 are missing from the new averages. An empty table needs the whole source.
  - piece: '5'
    gap: 4
    note: Update 6 came during the rebuild. Without it the new table is behind from its first minute.
  - piece: new
    gap: 2
    note: It is only half full, so its averages would be wrong.
  - piece: daily_average
    gap: 3
    note: New facts go into the source. From there every derived table gets them.
  reference_answer: Read everything from the start, then the updates that came in meanwhile. Only then may readers
    move.
  difficulty: 2
- key: rebuilding-derived-data-do-3
  concept: rebuilding-derived-data
  kind: check
  dimension: application
  format: order
  prompt: A bug made all numbers in `daily_average` wrong. Rebuild the table without a break for the readers. Two
    pieces are mistakes. Leave them out.
  items:
  - Create the empty table `daily_average_v2`
  - Fill it from all rows of `price_updates` so far
  - Add the updates that arrived during the filling
  - Check the new averages, up to the latest update
  - Let the dashboard read `daily_average_v2`
  - Drop the old table
  decoys:
  - Fill it from the old table `daily_average`
  - Delete `price_updates` to make room
  replies:
  - piece: Fill it from the old table `daily_average`
    note: The old averages are the ones with the bug. You would copy the wrong numbers.
  - piece: Delete `price_updates` to make room
    note: That is the source. Without it, neither this rebuild nor the next one is possible.
  - piece: Let the dashboard read `daily_average_v2`
    before: Check the new averages, up to the latest update
    note: Readers would see averages that nobody has checked. Check first, then switch.
  - piece: Drop the old table
    before: Let the dashboard read `daily_average_v2`
    note: The dashboard still reads the old table at this point. Dropping it leaves readers with nothing.
  - piece: Check the new averages, up to the latest update
    before: Add the updates that arrived during the filling
    note: The latest updates are not in the table yet, so a check up to the latest one must fail.
  reference_answer: Build beside the old table, catch up, check, switch, clean up. Until the last step you can go
    back.
  difficulty: 3
- key: rebuilding-derived-data-do-4
  concept: rebuilding-derived-data
  kind: check
  dimension: comprehension
  format: choice
  prompt: To save space, a company deletes single price updates after one year. The daily averages go back five years.
    What is true of the averages from three years ago?
  options:
  - text: They can be rebuilt, like all derived data
    note: From what? The updates of that year are deleted.
  - text: They became wrong when the updates were deleted
    note: The numbers are as right as before. They just cannot be checked or made again.
  - text: They are now the only copy, so they need a backup
    correct: true
  reference_answer: Data can be rebuilt only while its source exists. When you delete the source, the derived copy
    takes over its role.
  difficulty: 3
- key: systems-of-record-recall-1
  concept: systems-of-record
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a data set the system of record for a fact?
  options:
  - text: It holds more rows than the other copies
    note: Size says nothing. A cache can be larger than the table it copies from.
  - text: It answers reads faster than the other copies
    note: That is often a reason to make a copy, not a sign of the original.
  - text: New facts are written there before any copy
    correct: true
  reference_answer: New facts and corrections go there. Every other copy gets them from there.
  difficulty: 1
- key: systems-of-record-recall-2
  concept: systems-of-record
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should each fact have one system of record, even if there are many copies?
  options:
  - text: So that the fact is stored only once
    note: Copies are allowed and useful. What matters is that one of them is in charge.
  - text: So that a disagreement has a clear answer
    correct: true
  - text: So that the copies can never be out of date
    note: Copies can still be behind. But you know which one to correct.
  reference_answer: With one system of record you know which value is right and where to make a change.
  difficulty: 1
- key: systems-of-record-solve-1
  concept: systems-of-record
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A library saves every loan and return in its loans database. A screen at the entrance shows data from an
    hourly export. The database says that Chidi returned a book ten minutes ago. The screen says it is still on loan.
    What do you do?
  options:
  - text: Trust the database and wait for the next export
    correct: true
  - text: Set the loan in the database to match the screen
    note: Then a correct return is erased, and Chidi gets a reminder for a book that is on the shelf.
  - text: Correct the screen by hand and leave it at that
    note: The next export overwrites the screen anyway. There is nothing to repair here.
  reference_answer: The database is the system of record. The screen is up to an hour behind, which is normal for
    an hourly export.
  difficulty: 2
- key: systems-of-record-solve-2
  concept: systems-of-record
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team describes how it handles addresses. One step will not last. Find it and fix it.
  lines:
  - Customers enter their address on the account page.
  - It is saved in the table `customers`.
  - Each night the label service copies all addresses from `customers`.
  - Dana's address is wrong, so we correct it in the label service.
  wrong: 3
  fix: Dana's address is wrong, so we correct it in `customers`.
  decoys:
  - Dana's address is wrong, so we correct it on the printed label.
  - Dana's address is wrong, so we run the nightly copy again now.
  replies:
  - piece: Dana's address is wrong, so we correct it on the printed label.
    note: That repairs one parcel. The next label is printed from the same wrong address.
  - piece: Dana's address is wrong, so we run the nightly copy again now.
    note: The copy brings the same wrong address from `customers`. The mistake sits in the source.
  reference_answer: The label service gets its data from `customers`, so a change in the label service is lost the
    next night.
  difficulty: 2
- key: systems-of-record-solve-3
  concept: systems-of-record
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Dana's shop writes each order into the table `orders`. Every night a job copies the orders of the day into
    a report. For Friday, `orders` has 43 rows, and the report counts 41. Type the missing parts.
  typed: true
  accept:
  - - System of record
    - source of truth
    - Source of truth
    - record system
    - Record system
    - source of record
    - Source of record
    - the system of record
    - The system of record
    - the source of truth
    - The source of truth
    - systems of record
    - Systems of record
    - source
    - Source
  - - Derived
    - derived data
    - Derived data
    - a derived
    - A derived
    - copied
    - Copied
    - secondary
    - Secondary
    - computed
    - Computed
  - - 43 orders
    - 43 rows
    - forty-three
    - Forty-three
  text: |-
    The table `orders` is the {{system of record}} for orders.
    The report is {{derived}} data.
    The right number of orders for Friday is {{43}}.
  decoys:
  - '41'
  - backup
  - primary
  replies:
  - piece: '41'
    gap: 3
    note: 41 comes from the report. It was copied from `orders`, so the difference is a fault of the copy.
  - piece: backup
    gap: 1
    note: A backup is a second copy for emergencies. Here the table is where each order is written first.
  - piece: primary
    gap: 2
    note: The report was not there first. It is made from `orders`.
  reference_answer: Orders are written into the table first. The job lost two of them on the way, so repair the job
    and run it again.
  difficulty: 2
- key: derived-data-recall-1
  concept: derived-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes data "derived"?
  options:
  - text: It is computed from other data
    correct: true
  - text: It is stored in a second database
    note: The place does not matter. A table of averages beside its source is derived too.
  - text: It is of little use to anybody
    note: Many people may see only the derived data, such as a dashboard.
  reference_answer: Derived data is a source plus a recipe. The recipe can be a sum, a copy, an index or a trained
    model.
  difficulty: 1
- key: derived-data-recall-2
  concept: derived-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Derived data contains nothing new. What is the main reason to store it?
  options:
  - text: It protects you when the source is lost
    note: An average cannot give back the single prices. For that you need a backup.
  - text: It keeps the source from growing any further
    note: The source still gets every new fact. The derived table comes on top.
  - text: It answers a frequent question quickly
    correct: true
  reference_answer: The work is done once, ahead of time, and many readers use the result.
  difficulty: 1
- key: derived-data-solve-1
  concept: derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A music app stores these things. Which could be computed again from other data in the app?
  groups:
    Can be computed again:
    - The ten most played songs this week
    - The search index over song titles
    - The number of plays of each song
    Has to be recorded:
    - Each play, with user and time
    - The songs Ben marked as favourites
    - The email address of each user
  replies:
  - piece: The ten most played songs this week
    note: Count the plays of this week and you have the list.
  - piece: The search index over song titles
    note: All the titles are in the song table.
  - piece: The number of plays of each song
    note: Each play is stored, so you can count them again.
  - piece: Each play, with user and time
    note: It happens once. If it is not written down, no other data can tell you about it.
  - piece: The songs Ben marked as favourites
    note: 'This is Ben''s choice. Plays do not tell you: Ben may play a song often and never mark it.'
  - piece: The email address of each user
    note: Only the user can tell you.
  reference_answer: Counts, lists and indexes follow from recorded facts. What a person did or said has to be written
    down.
  difficulty: 2
- key: derived-data-solve-2
  concept: derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A product has the ratings 5, 4 and 3. A cache stores the average, 4. Now a rating of 2 is saved, and the
    cache is refreshed. What average does the cache store?
  answer: 3.5
  tolerance: 0.01
  unit: stars
  reference_answer: 5 + 4 + 3 + 2 = 14, and 14 ÷ 4 = 3.5. Until the refresh, visitors still saw 4.
  difficulty: 2
- key: derived-data-solve-3
  concept: derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our search index contains every product name, so it is also our backup of the table
    `products`." What is the best answer?'
  options:
  - text: Correct, because every copy of data is a backup
    note: Try to restore the prices from it. An index over names does not contain them.
  - text: No, it holds only what the search needs
    correct: true
  - text: No, because an index never contains real text
    note: It does contain the words of the names. What is missing is everything else.
  reference_answer: Stock, prices and suppliers are not in the index. And if a product is deleted by mistake, the
    index soon deletes it too. A backup keeps an older, complete state.
  difficulty: 3
- key: rebuilding-derived-data-recall-1
  concept: rebuilding-derived-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you need to rebuild a derived table?
  options:
  - text: The complete source, and the code that computes it
    correct: true
  - text: A recent copy of the table, and enough free storage
    note: That is a restore from a backup. A rebuild does not need the old table at all.
  - text: The list of its readers, and a quiet hour at night
    note: Readers can stay on the old table, so no quiet hour is needed.
  reference_answer: Source and recipe. If one of them is missing or has changed, the result will be different.
  difficulty: 1
- key: rebuilding-derived-data-recall-2
  concept: rebuilding-derived-data
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is a new version of a derived table usually built beside the old one?
  options:
  - text: Two tables need less storage than one
    note: For a while they need about twice as much.
  - text: Readers keep working until it is ready
    correct: true
  - text: The source cannot change in that time
    note: It does change. That is why the new table has to catch up before the switch.
  reference_answer: The old table answers questions until the new one is complete and checked. You can also go back.
  difficulty: 1
- key: rebuilding-derived-data-solve-1
  concept: rebuilding-derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search index is lost. The source holds 40 million events. The rebuild reads 20,000 events per second.
    Meanwhile 4,000 new events arrive each second. After how many seconds has the rebuild caught up?
  answer: 2500
  tolerance: 1
  unit: seconds
  reference_answer: The job gains 20,000 - 4,000 = 16,000 events per second. 40,000,000 ÷ 16,000 = 2,500 seconds,
    about 42 minutes. Without new events it would be 2,000.
  difficulty: 3
- key: rebuilding-derived-data-solve-2
  concept: rebuilding-derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A website counts its visitors. Find the decision that makes a later correction impossible, and fix it.
  lines:
  - Each click is saved in the table `clicks`.
  - A job counts the clicks of each page into `page_counts`.
  - After each count, the counted rows in `clicks` are deleted.
  - If the job has a bug, we repair it and count again.
  wrong: 2
  fix: The rows in `clicks` are kept, also after they are counted.
  decoys:
  - After each count, `page_counts` is copied to a second disk.
  - The rows in `clicks` are deleted after two counts.
  replies:
  - piece: After each count, `page_counts` is copied to a second disk.
    note: If the job has a bug, you now have two copies of the wrong counts. And it does not say what happens to the
      clicks.
  - piece: The rows in `clicks` are deleted after two counts.
    note: The same job counts twice and makes the same mistake twice. After that the clicks are gone.
  reference_answer: The last line promises a new count. That works only while the clicks are still there.
  difficulty: 2
- key: rebuilding-derived-data-solve-3
  concept: rebuilding-derived-data
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A job turns orders in euros into a report in dollars. It asks a web service for the current exchange rate.
    In June somebody rebuilds the report for March, and the totals differ from the old ones. No order has changed.
    Why?
  options:
  - text: A rebuilt report is never quite the same
    note: With the same inputs and the same code it is the same. So one of them must have changed.
  - text: Orders cannot be read again after three months
    note: They were read again. The totals differ, they are not missing.
  - text: The rate was an input too, and nobody stored it
    correct: true
  reference_answer: The rebuild used the rate of June. Save the rate of each day beside the orders. Then the source
    is complete.
  difficulty: 3
- key: rebuilding-derived-data-connect-1
  concept: rebuilding-derived-data
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A disk failure destroys three things at once: the table of price updates, the search index over companies
    and prices, and the daily averages. There is a backup of each. In what order do you bring them back?'
  options:
  - text: The averages first, because the most people look at them
    note: They are computed from the updates. Until those are back, you could only restore an old state.
  - text: The price updates from the backup, then compute the other two
    correct: true
  - text: All three from their backups, because that is the same work
    note: The three backups come from different moments, so index and averages may not match the prices.
  reference_answer: Restore the system of record first. Then the other two can be computed from it, and all three
    agree.
  difficulty: 3
- key: systems-of-record-distinguish-1
  concept: systems-of-record
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A hotel writes down how it treats its room rates. One rule mistakes the newest change for the original. Find
    it and fix it.
  lines:
  - New room rates are entered in the table `rates` first.
  - The website copies them from `rates` every hour.
  - If the two differ, the value changed last is right.
  - A wrong rate is corrected in `rates`.
  wrong: 2
  fix: If the two differ, the value in `rates` is right.
  decoys:
  - If the two differ, the value most guests saw is right.
  - If the two differ, the lower of the two is right.
  replies:
  - piece: If the two differ, the value most guests saw is right.
    note: Many guests can read the same stale copy. Being seen often does not make it the original.
  - piece: If the two differ, the lower of the two is right.
    note: That may be kind to guests, but it says nothing about which value was entered as the rate.
  reference_answer: The newest change may have been typed into a copy. What decides is where a rate is written first,
    not when somebody last touched it.
  difficulty: 3
- key: systems-of-record-transfer-1
  concept: systems-of-record
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Two flatmates keep a shopping list. Each phone has its own list, both can be edited, and at night the two are
    merged by hand. They keep disagreeing. What gives the list one system of record?
  options:
  - text: All edits go to one shared list that phones show
    correct: true
  - text: The two phones swap their new entries every hour
    note: There are still two places that take edits. Between two swaps they disagree, with no rule for who is right.
  - text: At night the longer of the two lists always wins
    note: Something bought and struck off on one phone comes back from the other. Length is no rule about where facts
      are written.
  reference_answer: With one list that takes every edit, each phone only shows a copy. A difference then has a clear answer.
  difficulty: 3
- key: derived-data-distinguish-1
  concept: derived-data
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The disk that held the table `orders` is destroyed. All the things below are on other disks, and no order came
    in since they were last updated. Which can bring back every column of every order?
  groups:
    Can bring them back:
    - Last night's full copy of the table
    - A second server that repeats each write
    - This morning's export of all columns
    Cannot:
    - The sales total of each day
    - A search index of customer names
    - The count of orders for each product
  replies:
  - piece: Last night's full copy of the table
    note: It holds every row and column.
  - piece: A second server that repeats each write
    note: It has made every change that the first one made.
  - piece: This morning's export of all columns
    note: Every row and every column is in the file.
  - piece: The sales total of each day
    note: A total cannot be split back into single orders.
  - piece: A search index of customer names
    note: It holds names, not amounts or dates.
  - piece: The count of orders for each product
    note: A count does not say who ordered, or when.
  reference_answer: A full copy can replace the original. A summary or an index is derived data that has lost most of
    the source on the way.
  difficulty: 3
- key: derived-data-transfer-1
  concept: derived-data
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A game has 300,000 scores, and its top ten list is viewed 2,000 times a day. Today each view reads all scores.
    Instead, a job could read all scores every 10 minutes and store the list. How many million score rows fewer would
    be read per day? Ignore reading the stored list.
  answer: 556.8
  tolerance: 0.05
  unit: million rows
  reference_answer: 'Now: 2,000 × 300,000 = 600 million. The job runs 144 times a day: 144 × 300,000 = 43.2 million. That
    is 556.8 million fewer.'
  difficulty: 3
- key: rebuilding-derived-data-distinguish-1
  concept: rebuilding-derived-data
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A photo shop has backups of everything. In each case, do you compute the lost data again from a source, or must
    you restore it from a backup?
  groups:
    Compute it again:
    - Small preview images are erased, the photos are fine
    - The search index over captions is corrupted
    - A bug wrote wrong monthly totals, sales are fine
    Restore a backup:
    - The only disk with the uploaded photos fails
    - A command empties the table of payments
    - Every customer address is overwritten with blanks
  replies:
  - piece: Small preview images are erased, the photos are fine
    note: Each preview is made from a photo.
  - piece: The search index over captions is corrupted
    note: All captions are still in the source.
  - piece: A bug wrote wrong monthly totals, sales are fine
    note: Fix the code and add up the sales again.
  - piece: The only disk with the uploaded photos fails
    note: No other data can produce the photos.
  - piece: A command empties the table of payments
    note: Payments are recorded there first.
  - piece: Every customer address is overwritten with blanks
    note: Only the customers knew them, and the source now holds blanks.
  reference_answer: Derived data can be computed again while its source is intact. A source can only come back from a
    copy of itself.
  difficulty: 3
- key: rebuilding-derived-data-transfer-1
  concept: rebuilding-derived-data
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A parcel firm changes how it computes delivery scores. 72 million scan events are stored, and 4,000 new ones
    arrive each second. The rebuild must catch up in exactly one hour. How many events per second must it read?
  answer: 24000
  tolerance: 0
  unit: events per second
  reference_answer: In 3,600 seconds it must read the 72 million stored events, 20,000 a second, and also keep pace with
    4,000 new ones. Together that is 24,000.
  difficulty: 3
---

## The copy that is right {#systems-of-record}
<!-- locator: Idea 1 -->
<!-- concept: systems-of-record -->
<!-- level: beginner -->

A shop keeps every receipt in a box. In the evening somebody adds them up and writes a daily sales report.

One day the report says 480 dollars, and the receipts add up to 500. You believe the receipts. Each one was written at the moment of the sale. The report was made from them later, and somebody made a mistake.

Software has the same two roles:

- The box of receipts is the **system of record**. New facts are written there first.
- The report is a copy made for a purpose.

If the two disagree, the system of record is right.

<!-- level: intermediate -->

The receipts are right, and the report is made from them. A market data company works the same way.

Each price update is saved first in the table `price_updates`. Alder at 15:00 is 24. A search index and a dashboard show the same 24, but they got it from the table. So `price_updates` is the **system of record** for prices.

This decides two things:

- **Who is right.** The table says 24 and the dashboard says 26. Then the price is 24.
- **Where a correction goes.** The exchange reports that the 15:00 price was really 27. You change the table. If you change the dashboard, the next refresh overwrites your work.

"Source of truth" is another name for the same thing.

<!-- level: advanced -->

The role belongs to a **data set**, not to a product. One PostgreSQL server can hold `price_updates`, a system of record, and `daily_average`, which is computed from it. A search engine can be a system of record too, if users write notes straight into it and nowhere else.

Nothing in the software enforces the role. A database cannot tell whether its rows came first. The team decides, writes the decision down, and removes other ways to write.

One fact should have one system of record. When two teams both accept changes to a customer's address, there is no rule for a disagreement. You then need a way to settle conflicts, and that is a topic of its own.

A system of record can still be wrong about the world. The exchange may send a wrong price. The term says which copy the other copies must follow, and no more.


## Made from something else {#derived-data}
<!-- locator: Idea 2 -->
<!-- concept: derived-data -->
<!-- level: beginner -->

The daily report holds nothing new. Every number in it comes from the receipts. Then why write it?

Because reading one line is quicker than adding 200 receipts again each time somebody asks.

Data like this is called **derived data**. It is made from other data by a fixed recipe:

- the receipts are the source
- adding up is the recipe
- the report is the derived data

There is a price. If a late receipt goes into the box, the report does not change on its own. Until somebody adds up again, it is out of date.

<!-- level: intermediate -->

Like the report, derived data is a source plus a recipe. Take the updates for Alder on one day: 20, 22 and 24.

- The job adds them: 66.
- It divides by 3 and stores 22 in `daily_average`.
- The dashboard now reads one row in place of three. On a real day it might be one in place of 50,000.

Then a fourth update arrives: 30. It is saved in `price_updates`. The stored average is still 22. Only when the job runs again does it become 96 ÷ 4 = 24.

A search index, a cache and a monthly report are all derived data. They repeat what the source already says, in a form that suits one kind of question. You gain quick reads. You pay with storage, with a job to run, and with answers that can be old.

<!-- level: advanced -->

You choose how far behind a derived copy may be:

- **On demand.** In PostgreSQL a materialized view stores the result of a query. It stays as it is until somebody runs `REFRESH MATERIALIZED VIEW`.
- **In the same transaction.** An ordinary index in a database is derived data too. The database updates it together with the row, so it is never behind. Each write pays for that.
- **Soon after.** A separate search engine usually follows the main database with a delay of moments to minutes.

A derived copy often loses information. From an average of 22 nobody can get back 20, 22 and 24. So derived data is not a backup of its source.

Some derived data costs a lot to compute, such as a trained model. It can be derived and still be worth a backup.


## Throw it away and make it again {#rebuilding-derived-data}
<!-- locator: Idea 3 -->
<!-- concept: rebuilding-derived-data -->
<!-- level: beginner -->

The daily report falls into the sink. That is annoying, but nothing is lost. You take the receipts and add them up again.

Now the box of receipts burns, and only the report is left. It says 500 dollars. Who bought what? Nobody can tell you any more.

So ask one question about each store of data: **could we make this again?**

- Report, search index, dashboard: yes, from the source.
- Receipts, orders, price updates: no. Back them up.

To make something again you need two things: the whole source, and the recipe.

<!-- level: intermediate -->

If the receipts are there, the report can be written again. Here is how it works for `daily_average`, after a bug made its numbers wrong:

- Create an empty table, `daily_average_v2`.
- Read `price_updates` from the first row and fill the new table. Readers still use the old one.
- Update 6 arrives meanwhile. It is saved in `price_updates` as always, so the rebuild reads it too.
- When the new table has caught up, check it. Then point the dashboard at it.
- Drop the old table.

You can do this for a bug, for a lost index, or for a new question. If someone wants hourly averages, a new recipe over the same updates gives them, also for last year.

<!-- level: advanced -->

A rebuild needs more than good will:

- **A complete source.** If updates older than a year are deleted, older averages cannot be rebuilt. They have become the only copy, so treat them as a system of record.
- **All the inputs.** A report in dollars that asks for "today's exchange rate" gives other numbers on another day. Store the rate that was used.
- **Time.** Suppose 40 million events are stored, the job reads 20,000 per second, and 4,000 new ones arrive each second. It gains 16,000 per second and needs 2,500 seconds. If it cannot read faster than events arrive, it never catches up.

**Where the picture breaks down:** a shop closes in the evening, so the box of receipts stands still while you add up. A live system never closes. The source grows during the rebuild, and readers want answers all the time. That is why the new version is built beside the old one.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the opening part, on systems of record and derived data.
- [Materialized views](https://www.postgresql.org/docs/current/rules-materializedviews.html), in the PostgreSQL documentation: a stored query result, with an example of daily sales.
