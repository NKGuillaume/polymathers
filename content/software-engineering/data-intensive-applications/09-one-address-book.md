---
slug: one-address-book
title: One address book
objectives:
- Say which fact belongs in which table
- Find an update, insertion or deletion anomaly
- Decide when a copy is worth its upkeep
concepts:
- normalisation
- update-anomalies
- deliberate-duplication
exercises:
- key: normalisation-do-1
  concept: normalisation
  kind: check
  dimension: comprehension
  format: choice
  prompt: You keep a list of your 40 books. Each line has the title, the writer and the birthday of the writer. Lea
    Berg wrote 12 of the books. Which fact stands in the list more often than it needs to?
  options:
  - text: The titles of these 12 books
    note: Each of the 12 titles names another book. Every one of them stands on one line only.
  - text: None, since each line is about another book
    note: The books differ, but 12 lines repeat one and the same date for Lea Berg.
  - text: The birthday of Lea Berg
    correct: true
  reference_answer: The birthday is a fact about the writer, not about a book. It belongs in a second list with one
    line for each writer.
  difficulty: 1
- key: normalisation-do-2
  concept: normalisation
  kind: check
  dimension: application
  format: blanks
  prompt: 'Orders are stored with the customer and their city: (501, Ana, Oslo), (502, Ben, Bergen), (503, Ana, Oslo),
    (504, Ana, Oslo). Now the table is split into customers (id, name, city) and orders (id, customer_id).'
  text: |-
    The new table of customers has {{2 rows}}.
    The new table of orders still has {{4 rows}}.
    Before the split, the city of Ana stood in {{3 places}}. Now it stands in one.
    To print the city on order 503, the database reads the order, then follows its {{customer_id}}.
  decoys:
  - 1 row
  - name
  replies:
  - piece: 1 row
    gap: 1
    note: There is more than one customer in the list. Look at order 502.
  - piece: name
    gap: 4
    note: Two customers can share a name. The order holds something that points to exactly one row.
  reference_answer: 'The number of orders does not change. What disappears is the repetition: Oslo was written three
    times for one person.'
  difficulty: 2
- key: normalisation-do-3
  concept: normalisation
  kind: check
  dimension: application
  format: order
  prompt: A table of orders repeats the city of the customer in every row. You want to move the city to its own table
    without losing anything. Put the steps in order. One piece is a mistake. Leave it out.
  items:
  - Look for customers with two different cities, and settle which is right
  - Create the customers table, one row for each customer
  - Give each order the id of its customer
  - Let the programs read the city through the id
  - Remove the city column from the orders
  decoys:
  - Delete all orders that show an old city
  replies:
  - piece: Delete all orders that show an old city
    note: The orders are real. Only the city in them is out of date.
  - piece: Create the customers table, one row for each customer
    before: Look for customers with two different cities, and settle which is right
    note: One row has room for one city. For a customer with two, you would not know which to write.
  - piece: Give each order the id of its customer
    before: Create the customers table, one row for each customer
    note: There are no ids yet that the orders could hold.
  - piece: Let the programs read the city through the id
    before: Give each order the id of its customer
    note: The programs would follow an id that is not in the orders yet.
  - piece: Remove the city column from the orders
    before: Let the programs read the city through the id
    note: The programs still read this column, so they would stop with an error.
  reference_answer: Clean up, create, link, switch the readers, and only then remove. The old column is your way back
    until the last step.
  difficulty: 3
- key: normalisation-do-4
  concept: normalisation
  kind: check
  dimension: comprehension
  format: choice
  prompt: An order stores the id of a product, and the price stands only in the products table. Next month the price
    goes up from 30 to 35 dollars. Somebody opens an old invoice. What do they see?
  options:
  - text: 35 dollars, which was never paid
    correct: true
  - text: 30 dollars, because the order is older
    note: The order does not hold a price. It leads to the products table, and that says 35.
  - text: An error, because the price has changed
    note: The id still leads to the product. A wrong number appears without any error.
  reference_answer: '"Price today" and "price paid" are two different facts. The second one belongs to the order line
    and gets its own column there.'
  difficulty: 3
- key: update-anomalies-do-1
  concept: update-anomalies
  kind: check
  dimension: comprehension
  format: choice
  prompt: The closing time of a shop stands on the front door, on the side door and on its website. It changes from
    6 to 8. Somebody corrects both doors and forgets the website. What does the website do now?
  options:
  - text: It shows an error until somebody corrects it
    note: Nothing compares the website with the doors. So nothing can raise an error.
  - text: It still says 6, and looks as good as ever
    correct: true
  - text: It changes to 8, since both doors say so
    note: The three places are separate copies. A change on a door does not reach the website.
  reference_answer: Customers who read the website stay away after 6, and nobody in the shop knows why. A copy that
    was missed gives no sign.
  difficulty: 1
- key: update-anomalies-do-2
  concept: update-anomalies
  kind: check
  dimension: application
  format: blanks
  prompt: 'A single table holds orders with the city of the customer: (501, Ana, Oslo), (502, Ben, Bergen), (503,
    Ana, Oslo), (504, Ana, Oslo). There is no other table. Ana moves to Rome. The program corrects only the newest
    order of Ana, 504.'
  text: |-
    Now Ana has {{two cities}} in the table.
    Order 502 is deleted. With it goes the only record of {{the city of Ben}}.
    Dana registers but has not ordered yet. For Dana, {{there is no row}} to write the city into.
  decoys:
  - one city
  - the city of Ana
  replies:
  - piece: one city
    gap: 1
    note: Compare order 503 with order 504.
  - piece: the city of Ana
    gap: 2
    note: Ana has other orders in the table. Whose order was 502?
  reference_answer: One flaw, three effects. A fact about a customer is tied to the orders, so it is repeated, lost
    with them, or cannot be stored without them.
  difficulty: 2
- key: update-anomalies-do-3
  concept: update-anomalies
  kind: check
  dimension: application
  format: blanks
  prompt: The table `orders (id, customer_id, city)` repeats the city of the customer in every order. Find the customers
    whose orders do not agree on the city. Three pieces in the bank are mistakes.
  code: true
  text: |-
    SELECT {{customer_id}}
    FROM orders
    GROUP BY customer_id
    HAVING {{COUNT(DISTINCT city)}} > {{1}};
  decoys:
  - id
  - COUNT(city)
  - '0'
  replies:
  - piece: id
    gap: 1
    note: That would name one of the orders, not the customer who has the problem.
  - piece: COUNT(city)
    gap: 2
    note: That counts orders. A customer with two orders to the same city would be reported.
  - piece: '0'
    gap: 3
    note: Every customer with an order has at least one city, so all of them would be listed.
  reference_answer: One group for each customer, and in it the number of different cities. Two or more means that
    the copies disagree.
  difficulty: 4
- key: update-anomalies-do-4
  concept: update-anomalies
  kind: check
  dimension: comprehension
  format: choice
  prompt: You find a customer with the city Oslo in 9 orders and Rome in 1. Which city is right?
  options:
  - text: Oslo, because nine of the ten rows say so
    note: Perhaps the customer has moved, and only the newest order was corrected.
  - text: Rome, because it is the exception
    note: It could also be a typing error in one order.
  - text: The table cannot tell, so ask the customer
    correct: true
  reference_answer: Copies do not vote. Without one place that counts as the original, the truth has to come from
    outside.
  difficulty: 3
- key: deliberate-duplication-do-1
  concept: deliberate-duplication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A school prints the room of each class on every timetable, but it keeps no other list of the rooms. Rooms
    change now and then. One day, two timetables for the same class show room 12 and room 15. What is missing?
  options:
  - text: More timetables, so that you can go by the majority
    note: If the new sheets reached only a few pupils, most of the timetables are the old ones.
  - text: One place that decides which room is right
    correct: true
  - text: A rule that a printed timetable never changes
    note: Rooms do change. Then every timetable would soon be wrong.
  reference_answer: Copies on purpose need one original. If a copy differs from it, the copy is wrong and is printed
    again.
  difficulty: 1
- key: deliberate-duplication-do-2
  concept: deliberate-duplication
  kind: check
  dimension: application
  format: blanks
  prompt: The name of a customer is stored once in customers and copied into each of their 4 orders. Chidi changes
    the name to Chi. A job copies the new name into the orders, one after another, and crashes after 2. Finish the
    trace.
  text: |-
    In customers, the name is {{Chi}}.
    Of the 4 orders, {{2}} still show the old name.
    Nobody has to guess which name is right: it is the one in {{customers}}.
    The job runs again from the start. It writes {{the same name}} twice into the first orders, which does no harm.
  decoys:
  - Chidi
  - orders
  - two names
  replies:
  - piece: Chidi
    gap: 1
    note: The change was made there first. The orders are only copies.
  - piece: orders
    gap: 3
    note: The orders disagree with each other. They cannot settle it.
  - piece: two names
    gap: 4
    note: It writes Chi both times, so nothing changes at the second time.
  reference_answer: The original is changed first, and the copies follow. Because the job can be repeated, a crash
    is a delay and not a loss.
  difficulty: 2
- key: deliberate-duplication-do-3
  concept: deliberate-duplication
  kind: check
  dimension: application
  format: sort
  prompt: 'An online shop decides for each fact: refer to one original, or keep a value of its own in the order?'
  groups:
    Refer by id:
    - The current email address of the customer
    - The name of the warehouse that packs the order
    Own value in the order:
    - The price that was paid for each product
    - The address to which the parcel was sent
  replies:
  - piece: The current email address of the customer
    note: A message about an old order should go to the address that works today.
  - piece: The name of the warehouse that packs the order
    note: If the warehouse gets a new name, everybody wants to see the new one, for old orders too.
  - piece: The price that was paid for each product
    note: If this follows the products table, an old invoice changes when the price goes up.
  - piece: The address to which the parcel was sent
    note: The customer may move later. The parcel still went to the old address.
  reference_answer: 'Ask: if the original changes tomorrow, should this value change too? If not, it is no copy. It
    is a fact about a past moment.'
  difficulty: 3
- key: deliberate-duplication-do-4
  concept: deliberate-duplication
  kind: check
  dimension: comprehension
  format: choice
  prompt: A page joins two tables and takes 4 ms. It is opened 200 times a day. The data changes every few minutes.
    A developer wants to copy the fields into one table "for performance". What do you say?
  options:
  - text: 'Leave it: there is almost nothing to save'
    correct: true
  - text: Do it, because joins do not scale
    note: 200 × 4 ms is less than one second a day. There is no load to scale.
  - text: Do it, because reads are always more important than writes
    note: Here the saving is tiny, and each change would have to reach the copies.
  reference_answer: 200 × 4 ms = 0.8 seconds of work a day. Copy when a measurement shows a real problem, and when
    reads far outnumber changes.
  difficulty: 3
- key: normalisation-recall-1
  concept: normalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is normalised data?
  options:
  - text: Data that has been sorted by its key
    note: Sorting is about order, not about copies.
  - text: Data in which each record holds everything it needs
    note: That is denormalised.
  - text: Data in which each fact is stored in one place
    correct: true
  reference_answer: Other records refer to the fact by its id.
  difficulty: 1
- key: normalisation-recall-2
  concept: normalisation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do normalised tables refer to a customer by an id and not by the name?
  options:
  - text: An id has no meaning and never has to change
    correct: true
  - text: An id is quicker to read for people
    note: For people a name is easier. The id is for the links between rows.
  - text: A name cannot be stored in more than one table
    note: It can. That is exactly how copies arise.
  reference_answer: Names change, and two customers can share one. An id without meaning stays the same for as long
    as the row exists.
  difficulty: 1
- key: normalisation-solve-1
  concept: normalisation
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A library table has one row for each loan: (loan, member, phone of the member, book). Member Dana has 14
    loans. Dana gets a new phone number. Type the missing parts.'
  typed: true
  accept:
  - - fourteen
    - Fourteen
    - FOURTEEN
    - 14 rows
    - 14 ROWS
  - - one
    - One
    - ONE
    - a single
    - A single
    - A SINGLE
    - 1 row
    - 1 ROW
  - - Id
    - ID
    - identifier
    - Identifier
    - IDENTIFIER
    - key
    - Key
    - KEY
    - foreign key
    - Foreign key
    - FOREIGN KEY
    - member id
    - Member id
    - MEMBER ID
    - member_id
    - Member_id
    - MEMBER_ID
  text: |-
    In this table, {{14}} rows have to change.
    After a split into members and loans, {{1}} row has to change.
    Each loan then refers to the member by an {{id}}.
  decoys:
  - '0'
  replies:
  - piece: '0'
    gap: 2
    note: The number has changed, and it is stored in the row of Dana.
  reference_answer: The phone number depends on the member, not on the loan. So it belongs in the row of the member.
  difficulty: 2
- key: normalisation-solve-2
  concept: normalisation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A design for a school. Each fact should stand in one place. Find the line that breaks this rule and fix
    it.
  lines:
  - 'pupils: id, name, class_id'
  - 'classes: id, name, room'
  - 'lessons: id, class_id, subject, room of the class'
  - 'teachers: id, name'
  wrong: 2
  fix: 'lessons: id, class_id, subject'
  decoys:
  - 'lessons: id, class name, subject, room of the class'
  - 'lessons: id, subject'
  replies:
  - piece: 'lessons: id, class name, subject, room of the class'
    note: Now the name of the class is repeated as well, and the room still is.
  - piece: 'lessons: id, subject'
    note: The room is gone, but so is the link. Nobody knows which class has the lesson.
  reference_answer: The room depends on the class and already stands in classes. A lesson finds it through its class_id.
  difficulty: 3
- key: normalisation-solve-3
  concept: normalisation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which column depends on something other than the whole order, and so should move to another table? The table
    is orders (id, customer_id, day, birthday of the customer).
  options:
  - text: The day of the order
    note: Each order has its own day. Two orders of one customer can have different days.
  - text: The birthday
    correct: true
  - text: The id of the customer
    note: It says who placed this order. That is a fact about the order, and it is the link you need.
  reference_answer: If you know the customer, you know the birthday, whichever order you look at. So it belongs in
    the customers table.
  difficulty: 3
- key: update-anomalies-recall-1
  concept: update-anomalies
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is an update anomaly?
  options:
  - text: A change reaches only some copies of a fact
    correct: true
  - text: An update that takes longer than expected
    note: Being slow is unpleasant, but the data stays right.
  - text: An update that the database refuses
    note: A refused update changes nothing, so no contradiction arises.
  reference_answer: After it, the data contradicts itself. The database reports no error, because each row on its
    own is valid.
  difficulty: 1
- key: update-anomalies-recall-2
  concept: update-anomalies
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: Three problems arise when facts about a customer stand only in the rows of the orders. Match each case with
    its name.
  groups:
    Update anomaly:
    - Ana moves, and two of three orders are corrected
    Insertion anomaly:
    - Dana has not ordered yet, so there is no place for the address
    Deletion anomaly:
    - The last order of Ben is deleted, and the address of Ben is gone
  replies:
  - piece: Ana moves, and two of three orders are corrected
    note: Nothing is added or removed here. A value changes, and one copy is missed.
  - piece: Dana has not ordered yet, so there is no place for the address
    note: The trouble begins when you want to add a new fact.
  - piece: The last order of Ben is deleted, and the address of Ben is gone
    note: Removing one fact takes another one with it.
  reference_answer: 'All three have the same cause: two kinds of facts share one row. A table for customers cures
    all three.'
  difficulty: 2
- key: update-anomalies-solve-1
  concept: update-anomalies
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A developer claims: "Our update changes all copies of the address in one transaction, so the copies can
    never disagree." What is still missing in this argument?'
  options:
  - text: Nothing, since a transaction is all or nothing
    note: It is, for the rows that the statement names. What about a program that names only some?
  - text: Every other program must follow the rule too
    correct: true
  - text: A transaction cannot change more than one row
    note: It can change many rows. That is what it is for.
  reference_answer: The table itself does not know that the rows belong together. An import script or a correction
    by hand can still change one copy.
  difficulty: 3
- key: update-anomalies-solve-2
  concept: update-anomalies
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A table of exams has the rows (exam, room, seats in the room): (Maths, R1, 30), (Physics, R2, 20), (Music,
    R1, 30). Room R1 gets 5 more seats, and somebody corrects only the row for Maths. Type the missing parts.'
  typed: true
  accept:
  - - thirty-five
    - Thirty-five
    - THIRTY-FIVE
    - 35 seats
    - 35 SEATS
  - - thirty
    - Thirty
    - THIRTY
    - 30 seats
    - 30 SEATS
  - - r2
    - room R2
    - room r2
    - Room R2
    - ROOM R2
    - R 2
    - r 2
  - - Rooms
    - ROOMS
    - room
    - Room
    - ROOM
    - the rooms
    - The rooms
    - THE ROOMS
  text: |-
    The row for Maths says {{35}} seats.
    The row for Music says {{30}} seats, for the same room.
    If the exam in Physics is cancelled and its row deleted, nobody knows how many seats room {{R2}} has.
    The cure is a table of {{rooms}}, with one row for each.
  decoys:
  - R1
  replies:
  - piece: R1
    gap: 3
    note: Music still has a row with that room. Where was Physics?
  reference_answer: The seats depend on the room, not on the exam. With a table of rooms, all three problems disappear.
  difficulty: 2
- key: update-anomalies-solve-3
  concept: update-anomalies
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A price list copies the name of the supplier into each product row. A supplier with 120 products changes
    its name. The program that updates the rows crashes after 85 of them, and nothing is undone. How many rows still
    show the old name?
  answer: 35
  tolerance: 0
  unit: rows
  reference_answer: 120 - 85 = 35. Each of the 120 rows looks valid, so no check of single rows finds the problem.
    With the name in one place, there would be one row to change.
  difficulty: 2
- key: deliberate-duplication-recall-1
  concept: deliberate-duplication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it mean to denormalise data?
  options:
  - text: To remove all ids and links from the tables
    note: The ids usually stay. They show where a copy came from.
  - text: To copy facts so that reads need less work
    correct: true
  - text: To store data without any structure
    note: The structure is as clear as before. Some facts just stand in several places.
  reference_answer: You pay at each write to save at each read.
  difficulty: 1
- key: deliberate-duplication-recall-2
  concept: deliberate-duplication
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a copy of a fact safe to keep?
  options:
  - text: It is stored in the same database as the original
    note: That helps a little, but two tables in one database can disagree too.
  - text: It is never changed after it was made
    note: Then it is out of date after the first change of the original.
  - text: It can be made again from one named original
    correct: true
  reference_answer: Then a wrong copy is an error that can be repaired. With two originals, nobody knows what to repair.
  difficulty: 1
- key: deliberate-duplication-solve-1
  concept: deliberate-duplication
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A news site shows the name of the author on each article. The name is copied into the articles. An author
    has written 250 articles, which are read 40,000 times a day in total. The author changes their name once. Type
    the numbers.
  typed: true
  accept:
  - - two hundred and fifty
    - Two hundred and fifty
    - TWO HUNDRED AND FIFTY
  - - '40000'
    - 40 000
    - forty thousand
    - Forty thousand
    - FORTY THOUSAND
  - - one
    - One
    - ONE
    - a single
    - A single
    - A SINGLE
  text: |-
    The change must reach {{250}} copies.
    Without copies, each reading needs one extra lookup: {{40,000}} a day.
    The original name stands in {{1}} place, the table of authors.
  decoys:
  - '251'
  replies:
  - piece: '251'
    gap: 1
    note: The line asks for the copies. The original is not one of them.
  reference_answer: 250 writes once, against 40,000 lookups every day. This is a case where a copy can be worth it,
    if a job keeps the copies in step.
  difficulty: 2
- key: deliberate-duplication-solve-2
  concept: deliberate-duplication
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Every product page shows the number of reviews. Counting them takes 2 seconds for popular products. Pages
    are read a million times a day, and 300 reviews are added. Which design is best?
  options:
  - text: Store the count, and stop storing the single reviews
    note: Then the count can never be checked or built again, and the reviews are gone.
  - text: Store the count beside the product, and recount it at night
    correct: true
  - text: Count the reviews again on every page view
    note: A million counts a day, for a number that changes 300 times.
  reference_answer: 'The stored count is derived data: raise it with each review, and correct small errors with the
    nightly count. The reviews stay the original.'
  difficulty: 3
- key: deliberate-duplication-solve-3
  concept: deliberate-duplication
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team stores the name of each customer in customers and also in the orders. These are its rules for a change
    of name. One rule is dangerous. Find it and fix it.
  lines:
  - Change the name in customers first.
  - A job then copies it into the orders.
  - If the job fails, run it again.
  - Support staff may correct a name directly in an order.
  wrong: 3
  fix: Support staff correct a name only in customers.
  decoys:
  - Support staff may correct a name in an order, but only once.
  - Support staff correct a name in the orders and not in customers.
  replies:
  - piece: Support staff may correct a name in an order, but only once.
    note: Once is enough. The next run of the job overwrites the correction, or the order disagrees with customers.
  - piece: Support staff correct a name in the orders and not in customers.
    note: Then the original is wrong, and the job copies the wrong name back.
  reference_answer: As soon as people write into a copy, there are two originals. Changes go in at one place only.
  difficulty: 3
- key: deliberate-duplication-connect-1
  concept: deliberate-duplication
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A team keeps orders and customers in separate tables, each fact once. For a report on city sales, a nightly
    job writes a wide table with city, product and amount in each row. A colleague says: "That breaks normalisation,
    so it is wrong." What is the best answer?'
  options:
  - text: 'The colleague is right: a repeated city is an anomaly'
    note: An anomaly needs somebody who changes one copy and forgets another. Who writes into this table?
  - text: The colleague is right, unless the wide table is small
    note: The size decides about cost, not about whether the data can contradict itself.
  - text: It is rebuilt every night, and nobody edits it by hand
    correct: true
  reference_answer: Normalise where facts are written. Copy where they are only read, and keep the way to build the
    copy again.
  difficulty: 4
- key: update-anomalies-connect-2
  concept: update-anomalies
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Customers and orders are many-to-one. The city of the customer stands in every order row. Which change removes
    the update anomaly?
  options:
  - text: Keep the city with the customer, and join when reading
    correct: true
  - text: Keep one document for each order, with the city inside
    note: The city is still repeated in every order. Only the container has changed.
  - text: Add an index on the city in the orders table
    note: The copies are found more quickly. They can still disagree.
  reference_answer: An anomaly comes from repeating a fact, not from using tables or documents. One document for each
    customer with the orders inside would also store the city once.
  difficulty: 3
- key: normalisation-distinguish-1
  concept: normalisation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Equal values are not always one fact stored twice. Each teacher here has one room. Sort the cases.
  groups:
    One fact twice:
    - A teacher's room, written in each of their lessons
    - A supplier's phone, in each of its product rows
    - A customer's birthday, in each of their orders
    Separate facts:
    - The price paid on an order, equal to today's price
    - Two pupils born on the same day
    - Where a parcel was sent, equal to the home address
  replies:
  - piece: A teacher's room, written in each of their lessons
    note: The room depends on the teacher.
  - piece: A supplier's phone, in each of its product rows
    note: The phone depends on the supplier.
  - piece: A customer's birthday, in each of their orders
    note: The birthday depends on the customer.
  - piece: The price paid on an order, equal to today's price
    note: What was paid then and what it costs now differ in meaning.
  - piece: Two pupils born on the same day
    note: Each birthday belongs to another pupil.
  - piece: Where a parcel was sent, equal to the home address
    note: A later move does not change where the parcel went.
  reference_answer: A fact is repeated when one change in the world would have to be written in several places. Equal
    values about different things are not.
  difficulty: 3
- key: normalisation-transfer-1
  concept: normalisation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: An airline keeps one wide row per booking. Here a flight means one departure on one day. To which table does
    each column belong?
  groups:
    flights:
    - Departure time
    - Destination
    passengers:
    - Date of birth
    - Passport number
    bookings:
    - Seat number
    - Meal for this flight
  replies:
  - piece: Departure time
    note: It is the same for everybody on the flight.
  - piece: Destination
    note: It depends on the flight.
  - piece: Date of birth
    note: It stays the same on every flight.
  - piece: Passport number
    note: It belongs to the person.
  - piece: Seat number
    note: A passenger has a seat on one flight.
  - piece: Meal for this flight
    note: It is chosen for this passenger on this flight.
  reference_answer: 'Ask what each column depends on: the flight alone, the passenger alone, or this passenger on this
    flight.'
  difficulty: 3
- key: update-anomalies-distinguish-1
  concept: update-anomalies
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these are update anomalies, and which are other problems?
  groups:
    Update anomaly:
    - A supplier's new address reached 3 of its 8 rows
    - After a new number, one member's loans show two phones
    - Two exam rows give room R4 different seat counts
    Another problem:
    - A clerk mistypes the address in its only row
    - A report shows yesterday's address until tonight
    - Last week's backup holds the old prices
  replies:
  - piece: A supplier's new address reached 3 of its 8 rows
    note: Some copies changed and others did not.
  - piece: After a new number, one member's loans show two phones
    note: One fact now has two values.
  - piece: Two exam rows give room R4 different seat counts
    note: The copies of one fact disagree.
  - piece: A clerk mistypes the address in its only row
    note: It is wrong, but there is only one value.
  - piece: A report shows yesterday's address until tonight
    note: A copy that will be rebuilt is only behind.
  - piece: Last week's backup holds the old prices
    note: A backup keeps an older state on purpose.
  reference_answer: An update anomaly is a change that reached only some copies, so the data now contradicts itself.
  difficulty: 3
- key: update-anomalies-transfer-1
  concept: update-anomalies
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Six programs each keep the address of the payment service in a settings file of their own. It changed twice,
    and each time one program was missed. What removes the cause?
  options:
  - text: All six programs read it from one shared setting
    correct: true
  - text: A list of the six files is ticked after each change
    note: There are still six copies, and a list can be forgotten too.
  - text: A test checks the setting of the busiest program
    note: Five programs can still hold the old address.
  reference_answer: It is the same flaw as a city repeated in order rows. One fact in one place leaves nothing to miss.
  difficulty: 3
- key: deliberate-duplication-distinguish-1
  concept: deliberate-duplication
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team keeps copies of addresses on purpose. One line makes a copy that nobody keeps in step. Find it and fix
    it.
  lines:
  - The customer table is the original of each address.
  - A job copies new addresses into the search index.
  - Staff retype each new address into billing by hand.
  - A weekly check compares billing with the customer table.
  wrong: 2
  fix: A job copies new addresses into billing.
  decoys:
  - Staff retype each new address into billing twice over.
  - Staff type new addresses into billing and nowhere else.
  replies:
  - piece: Staff retype each new address into billing twice over.
    note: Typing twice does not help on the day nobody types it at all.
  - piece: Staff type new addresses into billing and nowhere else.
    note: Then the customer table is out of date, and there are two originals.
  reference_answer: A copy on purpose has a named original and a repeatable way to bring changes over. A value typed twice
    has neither.
  difficulty: 3
- key: deliberate-duplication-transfer-1
  concept: deliberate-duplication
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A forum wants to store the number of replies on each thread, while people keep posting. Put the steps in order.
  items:
  - Measure that counting replies is too slow
  - Add the column `reply_count`
  - Raise it with each new reply
  - Recount the replies of all old threads
  - Let the page read the column
  decoys:
  - Delete the replies once they are counted
  replies:
  - piece: Delete the replies once they are counted
    note: The replies are the original, and the count is only a copy.
  - piece: Add the column `reply_count`
    before: Measure that counting replies is too slow
    note: Without a measurement you may be adding upkeep for nothing.
  - piece: Raise it with each new reply
    before: Add the column `reply_count`
    note: A new reply cannot raise a column that does not exist.
  - piece: Recount the replies of all old threads
    before: Raise it with each new reply
    note: A reply posted after the recount would never be counted.
  - piece: Let the page read the column
    before: Recount the replies of all old threads
    note: Old threads would show no replies until they are counted.
  reference_answer: Copy only after measuring. Keep new replies counted before filling the old threads, and switch the
    page last.
  difficulty: 3
---

## Write each fact once {#normalisation}
<!-- locator: Idea 1 -->
<!-- concept: normalisation -->
<!-- level: beginner -->

You have an address book. You also make lists: who comes to the party, who gets a card. On each list you write the name *and* the address.

Then a friend moves. Now you must find every list.

There is a better way. Write the address only in the book. On the lists you write just the name. Whoever needs the address looks in the book.

- One place to change.
- One more step when you read.

In a database it is the same. The address is a **fact**. Data in which each fact stands in one place is called **normalised**. The other tables hold only a pointer to it, an **id**.

<!-- level: intermediate -->

The lists with full addresses look like this in a shop:

- 501, Ana, Oslo
- 502, Ben, Bergen
- 503, Ana, Oslo
- 504, Ana, Oslo

"Ana lives in Oslo" stands there three times. Split the table:

- `customers`: (1, Ana, Oslo), (2, Ben, Bergen)
- `orders`: (501, 1), (502, 2), (503, 1), (504, 1)

Now it stands there once, in the row with id 1. If Ana moves, one row changes. To print the city on order 503, the database follows `customer_id` 1 with a **join**.

How do you know what to split? Ask what each column depends on. The city depends on the customer, not on the order. If you know the customer, you know the city. So it belongs in the row of the customer.

The id has no meaning for people. That is why it never has to change, unlike a name.

<!-- level: advanced -->

The theory has a name for "if you know the customer, you know the city": a **functional dependency**. In third normal form, roughly said, each column that is not part of a key depends on the key, the whole key, and on no other column. Edgar Codd started this line of thought with the relational model in 1970.

You can go too far. Must "Oslo" get an id of its own? Only if the city has facts of its own, such as a tax rate, or if its spelling must be the same everywhere. A postcode decides the city in many countries, and still most shops keep both in the address, because nobody changes them separately.

Normalising also has a trap. An order that only points to the product shows today's price on last year's invoice. The price *paid* is a different fact from the price *now*. It needs its own column in the order line.

The cost is the join at each read. With an index on the id it is small for a single page, and it can grow for reports over millions of rows.


## The copy that was missed {#update-anomalies}
<!-- locator: Idea 2 -->
<!-- concept: update-anomalies -->
<!-- level: beginner -->

The phone number of the plumber hangs in the kitchen, in the hall and in the cellar. The number changes. You correct the kitchen and the hall. You forget the cellar.

Months later, water runs into the cellar. Somebody reads the note there and calls the old number.

The note in the cellar did not look wrong. That is the problem: an old copy looks just as good as a new one.

In a database this is called an **update anomaly**. The same fact is stored several times, and a change reaches only some of the places. Nothing gives an error. The data simply contradicts itself.

<!-- level: intermediate -->

Like the note in the cellar, a forgotten row looks fine. Take the table with the city in each order. There is no separate table of customers.

**Update.** Ana moves to Rome. The program corrects only order 504. Orders 501 and 503 still say Oslo. Where does Ana live? The table gives two answers.

**Deletion.** Ben cancels order 502, and the row is deleted. It was the only row with the city of Ben. Now it is gone as well.

**Insertion.** Dana registers but has not ordered. There is no order row, so there is no place for the city of Dana.

All three have one cause: facts about the *customer* live in rows about *orders*.

You can search for the damage. This finds customers whose orders disagree:

```
SELECT customer_id FROM orders
GROUP BY customer_id
HAVING COUNT(DISTINCT city) > 1;
```

It shows that the copies differ. It cannot say which one is right.

<!-- level: advanced -->

Could you just update all rows in one transaction? Then this update leaves no gap. But the rule "all orders of a customer have the same city" stands only in that one program. An import, a second service or a correction by hand does not know it. In a normalised design the table itself makes the contradiction impossible: there is only one cell for the city.

The same thing happens outside tables. Think of a customer name inside order documents, a price in a cache, or an address in the system of a partner. Every copy can be missed.

Deleting is tricky in a different way. If a row must go but its facts are still needed, a separate table with a foreign key helps: PostgreSQL then refuses to delete a customer who still has orders, unless you ask for something else.

**Where the picture breaks down:** a missed note in the cellar hurts whoever reads it. In a system, programs read the old copy and write it on into other places. The mistake spreads.


## Copies on purpose {#deliberate-duplication}
<!-- locator: Idea 3 -->
<!-- concept: deliberate-duplication -->
<!-- level: beginner -->

A school has a book in the office with the room of each class. It also prints a timetable for every pupil, with the room on it.

That is 600 copies of the same facts! Is it wrong?

No. Pupils look at their timetable every day. If all of them had to ask at the office, there would be a long line. And rooms change only once a year.

It works because of two rules:

1. The book is right. If a timetable says something else, the timetable is wrong.
2. New timetables can be printed from the book at any time.

Copies on purpose are called **denormalisation**. You accept more work when something changes, and save work each time somebody reads.

<!-- level: intermediate -->

The printed timetable is a copy with an owner: the book. A database copy needs the same.

A support page lists orders with the name of the customer. To avoid a join, the name is copied into each order. Chidi changes the name to Chi.

1. The name changes in `customers`. That is the original.
2. A job copies it into the 4 orders. It crashes after 2.
3. Now two orders say Chi and two say Chidi. For a while, the page shows both.
4. The job runs again, writes all 4, and everything agrees.

The crash did no lasting harm, because the original was changed first and the job can be repeated.

Is it worth it? Compare how often the fact is read and how often it changes. A name that is shown 40,000 times a day and changes once in five years is a good candidate. A stock count that changes with each sale is a bad one.

Not every repeated value is a copy. The address on a *sent* parcel must not follow a later move. It is a fact about that day.

<!-- level: advanced -->

A copy is derived data, so it needs what every derived view needs: a named original, a way to bring changes over, and a way to rebuild it. There are several ways to bring changes over:

- **In the same transaction** as the original. The copies are never behind, but each write gets slower.
- **By a trigger or a generated column.** The database does it. In PostgreSQL a generated column can use only its own row.
- **Later, by a job or a stream of changes.** Writes stay quick, and readers may see an old value for a while.

A materialised view is a ready-made form. In PostgreSQL it holds the result of a query until you call `REFRESH MATERIALIZED VIEW`.

Before you copy, try what costs less: an index, a better query, a cache with a short life. Each copy is one more thing to watch, and drift between copies often goes unnoticed. A regular check that compares copy and original is worth its small cost.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on normalisation, joins and copies.
- [A Relational Model of Data for Large Shared Data Banks](https://www.engineering.upenn.edu/~zives/03f/cis550/codd.pdf) by Edgar Codd, 1970: where the idea started.
- [Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) in PostgreSQL: how foreign keys protect links.
- [Materialised views](https://www.postgresql.org/docs/current/rules-materializedviews.html) in PostgreSQL: a stored copy of a query.
