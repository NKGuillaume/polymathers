---
slug: shapes-of-data
title: Cabinets or folders
objectives:
- Choose between tables and documents from the reads and updates
- Model a many-to-many link so that both directions work
- Say who checks the shape of the data, and when
concepts:
- relational-and-document-models
- many-to-many-links
- schema-on-read
exercises:
- key: relational-and-document-models-do-1b
  concept: relational-and-document-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: A doctor keeps one folder for each day, not for each patient. In it lie the notes on all visits of that
    day. Which question is slow to answer from these folders?
  options:
  - text: Who came to the doctor on 3 May?
    note: All visits of that day lie in one folder. Take it out and read.
  - text: Which illnesses has Ana had so far?
    correct: true
  - text: How many people came to the doctor last Monday?
    note: One folder holds the whole Monday. You count the visits in it.
  reference_answer: Ana may have come on any day, so you must open every folder. Folders are quick only for the question
    by which they are arranged. The same holds for documents.
  difficulty: 1
- key: relational-and-document-models-do-2
  concept: relational-and-document-models
  kind: check
  dimension: application
  format: blanks
  prompt: A shop keeps four tables. Ana has one order, 501, with two lines (a lamp and a desk) and one payment. The
    page "My orders" for Ana is built from the tables. Finish the count.
  text: |-
    The table of customers gives 1 row for Ana.
    The table of orders gives {{1 row}}, order 501.
    The table of order items gives {{2 rows}}.
    The table of payments gives 1 more. That makes {{5 rows}} from 4 tables.
    Stored as one document for each customer, the same page needs {{1 document}}.
  decoys:
  - 4 rows
  - 4 documents
  replies:
  - piece: 4 rows
    gap: 3
    note: That counts the tables. The items table gave more than one row.
  - piece: 4 documents
    gap: 4
    note: Orders, items and payments are nested inside the document of Ana. They are not separate documents.
  reference_answer: 'Customer 1, order 1, items 2, payment 1: five rows. The document keeps them together, so one
    read is enough.'
  difficulty: 2
- key: relational-and-document-models-do-3
  concept: relational-and-document-models
  kind: check
  dimension: application
  format: sort
  prompt: A shop can store each customer as one document, with orders, items and payments nested inside. Or it can
    use separate tables. There are no extra indexes. Which design does each job with less work?
  groups:
    One document per customer:
    - Show everything about one customer
    - Delete one customer with all their orders
    Separate tables:
    - Add up all payments of last month
    - List every order that contains a lamp
  replies:
  - piece: Show everything about one customer
    note: All of it lies in one document. With tables, you collect rows from four places.
  - piece: Delete one customer with all their orders
    note: One document goes, and everything in it goes too. With tables, rows must be removed from four places.
  - piece: Add up all payments of last month
    note: In documents, the payments are spread over every customer. A table of payments has them side by side.
  - piece: List every order that contains a lamp
    note: With documents you would open every customer to look for lamps. The items table can be read alone.
  reference_answer: The document is good at whatever follows its own nesting, from the customer down. The tables do
    not prefer one direction.
  difficulty: 3
- key: relational-and-document-models-do-4
  concept: relational-and-document-models
  kind: check
  dimension: comprehension
  format: choice
  prompt: Each customer is one document with all orders nested inside. One customer is a company that orders 300 times
    a day. What becomes a problem first?
  options:
  - text: Nothing, because a document has no fixed schema or size
    note: That is about which fields are allowed. It does not make a large document cheap to load.
  - text: Its orders can no longer be found by customer
    note: They all lie in that one document, so finding them is easy. Loading them is not.
  - text: Its document grows without end, and reads load it all
    correct: true
  reference_answer: After a year the document holds about 110,000 orders. MongoDB, for example, refuses documents
    above 16 MiB. For lists that keep growing, make each order its own document.
  difficulty: 3
- key: many-to-many-links-do-1
  concept: many-to-many-links
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A library keeps a link list: each line names one writer and one book. "Winter" was written by Lea and Tom
    together. Lea wrote "Rain" alone, and Tom wrote "Harbour" alone. How many lines does the list have?'
  options:
  - text: 2 lines, one for each writer
    note: Lea has two books, and Tom has two books. A line has room for only one of them.
  - text: 3 lines, one for each book
    note: '"Winter" has two writers, and a line names only one. Then either Lea or Tom would be missing there.'
  - text: 4 lines, one for each pair
    correct: true
  reference_answer: Lea and Winter, Tom and Winter, Lea and Rain, Tom and Harbour. Each line is one fact, and none
    stands twice.
  difficulty: 1
- key: many-to-many-links-do-2
  concept: many-to-many-links
  kind: check
  dimension: application
  format: blanks
  prompt: 'Three tables. The products are 5 (desk) and 7 (lamp). The link table `order_items` has these rows of (order_id,
    product_id, quantity): (501, 7, 2), (501, 5, 1), (502, 7, 1). Finish the trace.'
  text: |-
    What is in order 501? The rows with order_id 501 name the products {{7 and 5}}.
    Who ordered a lamp? The rows with product_id 7 name the orders {{501 and 502}}.
    In total, {{3 lamps}} were ordered.
    Order 503 has one desk and one lamp. It adds {{2 rows}} to the link table.
  decoys:
  - only 501
  - 2 lamps
  - 1 row
  replies:
  - piece: only 501
    gap: 2
    note: The third row also has product_id 7. Which order is it?
  - piece: 2 lamps
    gap: 3
    note: That counts the rows with a lamp. Add the quantities in these rows.
  - piece: 1 row
    gap: 4
    note: One row holds one pair of order and product. How many pairs does order 503 have?
  reference_answer: Read the link table by its first column or by its second. The quantity belongs to the pair, so
    it stands there too.
  difficulty: 2
- key: many-to-many-links-do-3
  concept: many-to-many-links
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Tables: `orders (id, customer)`, `products (id, name)`, `order_items (order_id, product_id, quantity)`.

    List the customers who ordered a lamp. Three pieces in the bank are mistakes.
  code: true
  text: |-
    SELECT DISTINCT orders.customer
    FROM orders
    JOIN order_items ON order_items.{{order_id}} = orders.id
    JOIN products ON products.id = {{order_items.product_id}}
    WHERE {{products.name}} = 'lamp';
  decoys:
  - quantity
  - orders.id
  - orders.customer
  replies:
  - piece: quantity
    gap: 1
    note: That compares a number of pieces with an order id. A line with 2 pieces has nothing to do with order 2.
  - piece: orders.id
    gap: 2
    note: That matches order 501 with product 501. An order id and a product id are different things.
  - piece: orders.customer
    gap: 3
    note: That looks for a customer called lamp.
  reference_answer: 'Two joins: from the order to its link rows, and from each link row to its product. The link table
    is the bridge.'
  difficulty: 3
- key: many-to-many-links-do-4
  concept: many-to-many-links
  kind: check
  dimension: comprehension
  format: choice
  prompt: Orders and products are linked by the table `order_items`. The shop wants to keep the quantity of each line,
    for example 2 lamps in order 501. Where does the quantity belong?
  options:
  - text: In `orders`, as a column of order 501
    note: Order 501 also has a desk. One column cannot say 2 lamps and 1 desk.
  - text: In `order_items`, on the row of order 501 and lamp
    correct: true
  - text: In `products`, as a new column in the row of the lamp
    note: Another order has 1 lamp. The product row is shared by all orders.
  reference_answer: The quantity describes neither the order nor the product alone. It describes the pair, so it lives
    where the pair lives.
  difficulty: 2
- key: schema-on-read-do-1
  concept: schema-on-read
  kind: check
  dimension: comprehension
  format: choice
  prompt: A club has a form with a box for the phone number, and the office takes only complete forms. Dana wants
    to join and leaves the box empty. When does somebody notice that the number is missing?
  options:
  - text: At once, when Dana hands in the form
    correct: true
  - text: Later, when somebody wants to call Dana
    note: That happens with blank cards, which nobody checks. Here the office looks before it takes the form.
  - text: Never, because a form cannot check anything
    note: The box shows what is expected, and the office sends back a form with an empty one.
  reference_answer: With fixed boxes, the check comes at the moment of writing. This is schema-on-write. With blank
    cards, the reader finds the gap, perhaps years later.
  difficulty: 1
- key: schema-on-read-do-2
  concept: schema-on-read
  kind: check
  dimension: application
  format: blanks
  prompt: In 2024 the program saved a phone number as `phone`, one text. Since 2025 it saves `phones`, a list. Old
    documents were not changed. The database does not check fields. Finish the trace.
  text: |-
    Ana, saved in 2024: {"name": "Ana", "phone": "555-0101"}
    Ben, saved in 2025: {"name": "Ben", "phones": ["555-0102", "555-0199"]}
    Code that reads only `phones` finds a number for {{Ben only}}.
    The save of Ben was {{accepted}}, although the shape was new.
    The code has to handle {{two shapes}} for as long as old documents exist.
  decoys:
  - both
  - refused
  - one shape
  replies:
  - piece: both
    gap: 1
    note: The document of Ana has no field `phones`. It was never rewritten.
  - piece: refused
    gap: 2
    note: That would happen if the database checked the fields at each write. Here it does not.
  - piece: one shape
    gap: 3
    note: The new code writes one shape. But look at what is already stored.
  reference_answer: Changing the code does not change the stored documents. The reader needs to know both shapes,
    or the old ones must be rewritten.
  difficulty: 2
- key: schema-on-read-do-3
  concept: schema-on-read
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Old documents hold one number in `phone`. New ones hold a list in `phones`. Some have neither. `phones_of(doc)` always returns a list.

    Example: `phones_of({'phone': '555-0101'})` returns `['555-0101']`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def phones_of(doc):
        if {{"phones" in doc}}:
            return doc["phones"]
        if "phone" in doc:
            return {{[doc["phone"]]}}
        return {{[]}}
  decoys:
  - '"phone" in doc'
  - doc["phone"]
  - None
  replies:
  - piece: '"phone" in doc'
    gap: 1
    note: 'An old document then goes to the field that it does not have. `phones_of({''phone'': ''555-0101''})` gives
      a `KeyError`.'
  - piece: doc["phone"]
    gap: 2
    note: 'This is a text, not a list. `phones_of({''phone'': ''555-0101''})` returns `''555-0101''`, and a loop over
      it would dial single characters.'
  - piece: None
    gap: 3
    note: 'The caller expects a list and will loop over it. `phones_of({''name'': ''Dana''})` returns `None`.'
  reference_answer: All knowledge about old shapes sits in one function. The rest of the program sees only lists.
  difficulty: 4
- key: schema-on-read-do-4
  concept: schema-on-read
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A team says: "We use a document database, so we have no schema, and we never have to plan changes." What
    is the best reply?'
  options:
  - text: That is right, as long as the documents are small
    note: The size plays no part. A small document with an unknown field also breaks the reader.
  - text: That is right, because the database converts old documents
    note: Most document databases leave them as they were written.
  - text: Your reading code expects certain fields, and that is a schema
    correct: true
  reference_answer: The schema is there, but spread over the code. It is worth writing it down, or letting the database
    check it. MongoDB offers validation rules for this.
  difficulty: 2
- key: relational-and-document-models-recall-1
  concept: relational-and-document-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the document model do well?
  options:
  - text: It answers questions that link many records
    note: That is the strength of joins in a relational database.
  - text: It loads a whole nested record in one go
    correct: true
  - text: It makes sure that each fact is stored once
    note: Documents often hold copies.
  reference_answer: A record that is used as a whole is kept as a whole.
  difficulty: 1
- key: relational-and-document-models-recall-3
  concept: relational-and-document-models
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does a relational database put an order together with its customer?
  options:
  - text: It joins rows from two tables by a shared id
    correct: true
  - text: It stores the order inside the row of the customer
    note: That is nesting, the idea of the document model.
  - text: It copies the customer into each order when it is read
    note: Nothing is copied into the table. The rows are matched while the query runs.
  reference_answer: The order holds the id of its customer. A join finds the row with that id.
  difficulty: 1
- key: relational-and-document-models-apply-1
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are building a system for students, courses and who takes what. People ask both for one student's courses
    and for one course's students. Which model fits best?
  options:
  - text: Relational, because students and courses link many-to-many
    correct: true
  - text: Document, with each course's students nested inside it
    note: Then listing one student's courses means searching all the courses.
  - text: Document, with a full copy of each course in each student
    note: A change to one course would touch hundreds of records.
  reference_answer: Many-to-many links are what joins are made for.
  difficulty: 2
- key: relational-and-document-models-solve-1
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A clinic stores each patient as one document. All visits of the patient are nested inside, and each visit
    names its doctor. There are 4,000 patients and no extra indexes. Type the missing numbers.
  typed: true
  accept:
  - - one
    - One
    - ONE
    - one document
    - One document
    - ONE DOCUMENT
    - 1 document
    - 1 DOCUMENT
  - - '4000'
    - 4 000
    - all 4,000
    - All 4,000
    - ALL 4,000
    - all
    - All
    - ALL
    - four thousand
    - Four thousand
    - FOUR THOUSAND
    - all of them
    - All of them
    - ALL OF THEM
  text: |-
    To show all visits of one patient, the program reads {{1}} document.
    To list all visits of one doctor, it has to read {{4,000}} documents.
  decoys:
  - '2'
  replies:
  - piece: '2'
    gap: 1
    note: The visits are nested inside the patient. They are not a second document.
  reference_answer: The nesting follows the patient. A question that starts from the doctor cuts across it, and touches
    every document.
  difficulty: 2
- key: relational-and-document-models-solve-3
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This is a design for a library system. Members borrow many books, and each book is borrowed by many members.
    Find the weak choice and fix it.
  lines:
  - Each member is one record.
  - Each book is one record.
  - Each member holds full copies of the books they borrowed.
  - To see who has a book, look it up by its id.
  wrong: 2
  fix: A loans table links member ids to book ids.
  decoys:
  - Each book holds full copies of its members.
  - Members and books are kept in one single record.
  replies:
  - piece: Each book holds full copies of its members.
    note: Now the members are copied. If a member moves, every book they borrowed must be changed.
  - piece: Members and books are kept in one single record.
    note: Then every loan changes the same huge record, and each lookup loads the whole library.
  reference_answer: With copies, "who has this book?" means searching every member. A loan is a fact of its own and
    gets its own row.
  difficulty: 2
- key: relational-and-document-models-solve-4
  concept: relational-and-document-models
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An insurance form has 40 nested answers. It is saved once, always shown as a whole, and nobody searches
    inside it. Which design is reasonable?
  options:
  - text: One table for each group of answers, joined for display
    note: It works, but each display collects rows from many tables, and no query gains from the split.
  - text: One document for each form
    correct: true
  - text: One document that holds all forms
    note: Then one form cannot be loaded without all the others.
  reference_answer: A tree that is written and read as a whole is the best case for a document. A JSON column in a
    relational table does the same.
  difficulty: 3
- key: many-to-many-links-recall-1
  concept: many-to-many-links
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does one row of a link table stand for?
  options:
  - text: One record, with a list of everything it is linked to
    note: A list in one row is what the link table avoids. Each link gets its own row.
  - text: One copy of the two linked records
    note: It holds only their ids. The records stay in their own tables.
  - text: One pair of linked records
    correct: true
  reference_answer: It holds the two ids, and any facts about the pair, such as a quantity or a date.
  difficulty: 1
- key: many-to-many-links-recall-2
  concept: many-to-many-links
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is a many-to-many relationship?
  options:
  - text: Actors and films
    correct: true
  - text: Orders and the customer who placed them
    note: An order has one customer, and a customer has many orders. That is many-to-one.
  - text: Invoices and their invoice numbers
    note: Each invoice has one number, and each number belongs to one invoice. That is one-to-one.
  reference_answer: An actor plays in many films, and a film has many actors. Neither side can hold the other in a
    single field.
  difficulty: 1
- key: many-to-many-links-solve-1
  concept: many-to-many-links
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A school has 200 pupils and 12 clubs. Each pupil is in exactly 3 clubs. Memberships are kept in a link table
    with one row for each pair. How many rows does it have?
  answer: 600
  tolerance: 0
  unit: rows
  reference_answer: 200 pupils × 3 clubs = 600 pairs. The number of clubs does not change that.
  difficulty: 2
- key: many-to-many-links-solve-2
  concept: many-to-many-links
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Films and actors are kept in two tables. A film has many actors, and an actor plays in many films. The character
    that an actor plays differs from film to film. Type the missing words.
  typed: true
  accept:
  - - Link
    - LINK
    - join
    - Join
    - JOIN
    - junction
    - Junction
    - JUNCTION
    - linking
    - Linking
    - LINKING
    - joining
    - Joining
    - JOINING
    - association
    - Association
    - ASSOCIATION
    - associative
    - Associative
    - ASSOCIATIVE
    - bridge
    - Bridge
    - BRIDGE
    - mapping
    - Mapping
    - MAPPING
    - cross-reference
    - Cross-reference
    - CROSS-REFERENCE
    - relationship
    - Relationship
    - RELATIONSHIP
  - - Ids
    - IDS
    - keys
    - Keys
    - KEYS
    - foreign keys
    - Foreign keys
    - FOREIGN KEYS
    - identifiers
    - Identifiers
    - IDENTIFIERS
    - id
    - Id
    - ID
    - foreign key
    - Foreign key
    - FOREIGN KEY
    - references
    - References
    - REFERENCES
    - IDs
  - - Link table
    - LINK TABLE
    - third table
    - Third table
    - THIRD TABLE
    - third one
    - Third one
    - THIRD ONE
    - third
    - Third
    - THIRD
    - join table
    - Join table
    - JOIN TABLE
    - junction table
    - Junction table
    - JUNCTION TABLE
    - linking table
    - Linking table
    - LINKING TABLE
    - joining table
    - Joining table
    - JOINING TABLE
    - association table
    - Association table
    - ASSOCIATION TABLE
    - bridge table
    - Bridge table
    - BRIDGE TABLE
    - mapping table
    - Mapping table
    - MAPPING TABLE
    - same table
    - Same table
    - SAME TABLE
    - link
    - Link
    - LINK
    - link row
    - Link row
    - LINK ROW
    - associative table
    - Associative table
    - ASSOCIATIVE TABLE
    - cross-reference table
    - Cross-reference table
    - CROSS-REFERENCE TABLE
    - relationship table
    - Relationship table
    - RELATIONSHIP TABLE
  text: |-
    Between the two tables stands a third one, a {{link}} table.
    Each of its rows holds two {{ids}}, one for the film and one for the actor.
    The name of the character is stored in the {{link table}}.
  decoys:
  - film table
  - actor table
  replies:
  - piece: film table
    gap: 3
    note: A film has many characters, so one column there is not enough.
  - piece: actor table
    gap: 3
    note: The same actor plays other characters in other films.
  reference_answer: The character belongs to the pair of film and actor. So it stands in the row for that pair.
  difficulty: 2
- key: many-to-many-links-solve-3
  concept: many-to-many-links
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Each recipe is a document with a list of ingredient ids. "Show the recipe" is quick. Now the app also has
    to answer: "Which recipes use basil?" How can it do that without reading every recipe?'
  options:
  - text: With an index on the list of ingredient ids
    correct: true
  - text: With the full ingredient copied into each recipe
    note: The basil would still be somewhere inside each recipe, and all of them must be opened.
  - text: With a larger document that holds all recipes
    note: Reading one huge document is reading every recipe.
  reference_answer: 'The index works like a link table that the database keeps for you: for each ingredient, the recipes
    that name it. MongoDB calls this a multikey index.'
  difficulty: 3
- key: schema-on-read-recall-1
  concept: schema-on-read
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does "schema-on-read" mean?
  options:
  - text: The data has no structure at all
    note: There is one. It is just not checked by the database.
  - text: The database checks the structure at each write
    note: That is schema-on-write.
  - text: The code that reads the data assumes the structure
    correct: true
  reference_answer: The schema has not gone away. It has moved into the reading code.
  difficulty: 1
- key: schema-on-read-recall-2
  concept: schema-on-read
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: With schema-on-write, what happens to a row that does not fit the schema?
  options:
  - text: The database refuses it when it is written
    correct: true
  - text: It is stored, and the reader gets a warning
    note: Then it would already be in the table. Schema-on-write acts earlier.
  - text: It is stored without the wrong fields
    note: The database does not repair data in silence. The whole write fails.
  reference_answer: The error appears at once, at the program that made the mistake.
  difficulty: 1
- key: schema-on-read-solve-1
  concept: schema-on-read
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A bug writes prices as text ("12 dollars") for one hour. A report crashes two weeks later. Which design
    would have shown the bug in the first minute?
  options:
  - text: A document store without validation rules
    note: That is how the bug could stay hidden. The store accepted the text.
  - text: A table with a numeric column for the price
    correct: true
  - text: A report that skips all prices it cannot read
    note: The crash would be gone, and the wrong prices would be missing without a word.
  reference_answer: With schema-on-write the first wrong price is refused, and the error points to the program that
    sent it. With schema-on-read, the reader finds out later.
  difficulty: 3
- key: schema-on-read-solve-2
  concept: schema-on-read
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Which statement describes schema-on-write, and which schema-on-read?
  groups:
    Schema-on-write:
    - A wrong type is refused at the moment of saving
    - A new field first needs a change to the table
    Schema-on-read:
    - Old and new shapes lie side by side
    - Each reader must know every shape in use
  replies:
  - piece: A wrong type is refused at the moment of saving
    note: A check at the moment of saving is what "on write" says.
  - piece: A new field first needs a change to the table
    note: The table states which columns exist. That is a rule for writing.
  - piece: Old and new shapes lie side by side
    note: If each write were checked against one schema, a second shape could not get in.
  - piece: Each reader must know every shape in use
    note: If the database guaranteed one shape, readers would need to know only that one.
  reference_answer: 'The question is who pays: the writer, once for each change, or every reader, for as long as old
    data exists.'
  difficulty: 2
- key: schema-on-read-solve-3
  concept: schema-on-read
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Documents hold the field `phone`, and all programs read it. You want to move to `phones`, a list, without
    any error on the way. Put the steps in order. One piece is a mistake. Leave it out.
  items:
  - Release code that can read both `phone` and `phones`
  - Release code that writes only `phones`
  - Rewrite the old documents in the background
  - Remove the code that reads `phone`
  decoys:
  - Delete `phone` from all documents on the first day
  replies:
  - piece: Delete `phone` from all documents on the first day
    note: The numbers in it have not been copied yet, and all programs still read them.
  - piece: Release code that writes only `phones`
    before: Release code that can read both `phone` and `phones`
    note: New documents would appear that the readers do not understand yet.
  - piece: Rewrite the old documents in the background
    before: Release code that writes only `phones`
    note: While you rewrite, the program would go on adding documents in the old shape.
  - piece: Remove the code that reads `phone`
    before: Rewrite the old documents in the background
    note: Old documents still have only `phone`, so their numbers would seem to be missing.
  reference_answer: Readers first, then writers, then the old data, and the clean-up last.
  difficulty: 3
- key: relational-and-document-models-connect-1
  concept: relational-and-document-models
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop stores orders as documents. Each order document also shows the name of its customer. Each customer
    has a document of their own, too. Chidi changes their name. Which statement is right?
  options:
  - text: The order documents are now the system of record for the name
    note: They hold the name as it was when each order was saved. The change was made in the customer document.
  - text: The names in the orders are copies that need refreshing
    correct: true
  - text: The database refreshes the name in all orders by itself
    note: It does not know that the two texts mean the same thing. To the database they are just fields.
  reference_answer: The customer document is the system of record, and the names in the orders are derived data. With
    an id and a join there would be no copy to refresh.
  difficulty: 4
- key: schema-on-read-connect-1
  concept: schema-on-read
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Every night a job loads orders into a warehouse table with fixed column types. The shop itself uses a document
    store without validation. One night the job stops: an amount is the text "n/a". Where was the schema checked first?'
  options:
  - text: In the shop, at the moment the order was saved
    note: The store has no rules, so it took "n/a" without a word.
  - text: Nowhere, because documents have no schema
    note: Something did refuse the value. Which step stopped?
  - text: In the warehouse, when the job wrote the row
    correct: true
  reference_answer: The shop left the check to its readers, and the first strict reader was the loading job. A validation
    rule in the shop would move the error to its cause.
  difficulty: 3
- key: relational-and-document-models-distinguish-1
  concept: relational-and-document-models
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A team picked a model for four kinds of data. One choice is wrong. Find it and fix it.
  lines:
  - 'A CV, edited and shown as one page: one document.'
  - 'A survey reply, saved once and shown whole: one document.'
  - 'A seating plan, loaded and drawn as one: one document.'
  - 'Flights and passengers, asked from both sides: documents.'
  wrong: 3
  fix: 'Flights and passengers, asked from both sides: tables.'
  decoys:
  - 'Flights and passengers, asked from both sides: one blob.'
  - 'Flights and passengers, asked from both sides: copies.'
  replies:
  - piece: 'Flights and passengers, asked from both sides: one blob.'
    note: Every question would load all flights and all passengers.
  - piece: 'Flights and passengers, asked from both sides: copies.'
    note: A full copy of each side in the other has to be changed in many places.
  reference_answer: A tree that is used as a whole suits a document. Links that are followed from both sides suit tables.
  difficulty: 3
- key: relational-and-document-models-transfer-1
  concept: relational-and-document-models
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A gym keeps one document per class, with the coach's name copied inside. Ria coaches 35 classes and changes
    her name. How many more records must be written than in tables where the name stands once, in `coaches`?
  answer: 34
  tolerance: 0
  unit: records
  reference_answer: 35 documents hold the copy, against 1 row in `coaches`, so 34 more. The document design pays at each
    write for what it saves at each read.
  difficulty: 3
- key: many-to-many-links-distinguish-1
  concept: many-to-many-links
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which pairs need a link table, and which need only a column on one side?
  groups:
    Link table:
    - 'Songs and playlists: a song can be on many lists'
    - 'Doctors and patients: each sees several of the other'
    - 'Books and writers: some books have three writers'
    One column:
    - 'Rooms and houses: a room is in one house'
    - 'Copies and books: each copy is of one book'
    - 'Staff and teams: each person is in one team'
  replies:
  - piece: 'Songs and playlists: a song can be on many lists'
    note: A list also holds many songs.
  - piece: 'Doctors and patients: each sees several of the other'
    note: Both sides can have many.
  - piece: 'Books and writers: some books have three writers'
    note: A writer also has many books.
  - piece: 'Rooms and houses: a room is in one house'
    note: The room holds the id of its house.
  - piece: 'Copies and books: each copy is of one book'
    note: The copy holds the id of its book.
  - piece: 'Staff and teams: each person is in one team'
    note: The person holds the id of the team.
  reference_answer: Look at both directions. Only if each side can have several of the other does the pair need a table
    of its own.
  difficulty: 3
- key: many-to-many-links-transfer-1
  concept: many-to-many-links
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: The link table `enrolments (pupil_id, course_id)` says who takes what. The query should list the pupils who
    share a course with pupil 1. Fix one line.
  code: true
  lines:
  - SELECT DISTINCT b.pupil_id
  - FROM enrolments AS a
  - JOIN enrolments AS b ON b.pupil_id = a.pupil_id
  - WHERE a.pupil_id = 1
  - '  AND b.pupil_id <> 1;'
  wrong: 2
  fix: JOIN enrolments AS b ON b.course_id = a.course_id
  decoys:
  - JOIN enrolments AS b ON b.course_id = a.pupil_id
  - JOIN enrolments AS b ON b.pupil_id = a.course_id
  replies:
  - piece: JOIN enrolments AS b ON b.course_id = a.pupil_id
    note: This compares a course number with a pupil number.
  - piece: JOIN enrolments AS b ON b.pupil_id = a.course_id
    note: This treats a course number as a pupil number.
  reference_answer: Go from pupil 1 to the courses, then from those courses back to pupils. The two copies of the table
    meet at the course.
  difficulty: 3
- key: schema-on-read-distinguish-1
  concept: schema-on-read
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Where is the type of a price checked: when it is written, or only by the code that reads it?'
  groups:
    Checked on write:
    - A document store with a rule that the price is a number
    - A PostgreSQL column of type `numeric`
    - A SQLite `STRICT` table with a `REAL` column
    Left to the reader:
    - A `jsonb` column, for a price inside the JSON
    - A SQLite `REAL` column in a table without `STRICT`
    - A document store with no rules at all
  replies:
  - piece: A document store with a rule that the price is a number
    note: The store refuses a text at once.
  - piece: A PostgreSQL column of type `numeric`
    note: The database refuses a text such as `'n/a'`.
  - piece: A SQLite `STRICT` table with a `REAL` column
    note: A strict table refuses a text that is no number.
  - piece: A `jsonb` column, for a price inside the JSON
    note: It checks only that the JSON is well formed.
  - piece: A SQLite `REAL` column in a table without `STRICT`
    note: It stores `'n/a'` as text.
  - piece: A document store with no rules at all
    note: Any value is accepted.
  reference_answer: The kind of database does not settle it. What matters is whether a wrong value can get in.
  difficulty: 3
- key: schema-on-read-transfer-1
  concept: schema-on-read
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A phone app saves settings straight into a document store without rules. Version 2 saves `size` as a number,
    not as a word. Many phones will run version 1 for years. What must version 2 do?
  options:
  - text: Read both shapes for as long as old apps may write
    correct: true
  - text: Convert all documents once, then read only numbers
    note: A phone on version 1 writes a word again the next day.
  - text: Read only numbers, as the store has no schema
    note: The reading code expects a number. That is its schema, and words still arrive.
  reference_answer: Old apps keep writing the old shape, so the store holds both for years. The reading code has to carry
    both.
  difficulty: 3
---

## Cabinets and folders {#relational-and-document-models}
<!-- locator: Idea 1 -->
<!-- concept: relational-and-document-models -->
<!-- level: beginner -->

A shop writes down who bought what. It can do that in two ways.

**Cabinets.** One cabinet for customers, one for orders, one for order lines, one for payments. Each card carries a number, and the cards point to each other by number.

**Folders.** One folder for each customer. Everything about Ana lies in the folder of Ana: every order, every line, every payment.

You want to see everything about Ana? Take one folder. With cabinets you walk to four of them.

You want to know who bought a lamp? Now you must open *every* folder. With cabinets you go to one: the order lines.

In a database, the cabinets are **tables**, and this is the **relational** way. A folder is a **document**.

<!-- level: intermediate -->

Cabinets are tables, and a folder is a document. Here is Ana with order 501.

**Relational:** one row in `customers`, one in `orders`, two in `order_items` (2 lamps, 1 desk), one in `payments`. That is 5 rows from 4 tables, put together with **joins** on ids.

**Document:** one nested record.

```
{"name": "Ana",
 "orders": [{"id": 501,
   "items": [{"product": "lamp", "quantity": 2},
             {"product": "desk", "quantity": 1}],
   "paid": 180}]}
```

One read loads it all. This is called **locality**: what is used together is stored together.

The document has a built-in direction, from the customer down. Questions in that direction are easy. "Which orders contain a lamp?" cuts across it. Without an extra index, the database opens every document.

So start from the reads and updates. A tree that is loaded as a whole suits a document. Many links, or questions from many sides, suit tables.

<!-- level: advanced -->

The two models have moved closer. PostgreSQL has the type `jsonb`, which can be indexed, and MongoDB has a kind of join, `$lookup`. So you can choose for each part of the data, and not only for the whole system.

Locality has limits:

- It helps only if you need most of the document. To show one date, the database usually still loads the whole.
- Lists that grow without end are dangerous. MongoDB refuses documents above 16 MiB. Give each order its own document long before that.
- Several documents that change together need a transaction, just like several rows.

Joins cost work, but a join by key on an indexed column is cheap for a single page. "Joins are slow" is no argument without a measurement.

**Where the picture breaks down:** a paper folder lies in one place only. A database can keep an index beside the documents. Then "who bought a lamp?" no longer opens every folder, but each write has to update the index too.


## When both sides have many {#many-to-many-links}
<!-- locator: Idea 2 -->
<!-- concept: many-to-many-links -->
<!-- level: beginner -->

At a dance school, Ana takes salsa and tango. Salsa has Ana, Ben and Dana. Each pupil has many classes, and each class has many pupils.

Where do you write that? On the card of the pupil? Then nobody can see quickly who is in salsa. On both cards? Then the same fact stands twice.

Better: a third list. Each line names one pupil and one class.

- Ana, salsa
- Ana, tango
- Ben, salsa

Look for "Ana", and you have the classes of Ana. Look for "salsa", and you have its pupils. Each fact stands on one line only.

In a database this third list is a **link table**.

<!-- level: intermediate -->

As with the list of pupils and classes, each link gets a line of its own. In the shop, an order has many products, and a product is in many orders: **many-to-many**.

`order_items` holds one row for each pair:

- order 501, product 7 (lamp), quantity 2
- order 501, product 5 (desk), quantity 1
- order 502, product 7 (lamp), quantity 1

The two ids are **foreign keys**: they point to rows in other tables. Now both directions work:

- What is in order 501? Take the rows with `order_id` 501: products 7 and 5.
- Who ordered a lamp? Take the rows with `product_id` 7: orders 501 and 502.

The quantity stands here too. It describes neither the order nor the lamp, but this pair.

In a document you must pick a side. If products are nested in orders, the way from the order is easy, and the way from the product needs a search or an index.

<!-- level: advanced -->

The usual primary key of a link table is the pair itself, `(order_id, product_id)`. That also stops the same pair from being entered twice. Its index is sorted by order first, so it helps "what is in this order?". For the other direction, add an index that starts with `product_id`. PostgreSQL does not create one for a foreign key by itself.

Document stores have two ways out:

- **Keep a list of ids** in one side and index it. This works well if the list stays short.
- **Copy** some fields of the other side, such as the product name. Reads get quicker, and the copies need care when the original changes.

Many models start without many-to-many links and get them later. "Each article has one author" is true until two people write one together. If you expect such a change, ids and a link table are easier to extend than nesting.

If most of your questions walk along links, and then along the next links, look at graph models. That is the next lesson.


## Who checks the shape? {#schema-on-read}
<!-- locator: Idea 3 -->
<!-- concept: schema-on-read -->
<!-- level: beginner -->

A club lets members write their details on a card. There are two ways.

**A form with fixed boxes.** "Phone: ___". Whoever leaves the box empty gets the form back. All cards look the same.

**A blank card.** Everybody writes what they like. One writes "Phone", another "Mobile and home". Nobody is sent back.

Blank cards are quick to fill in. But later somebody has to call all members. This person has to understand every style that was ever used.

So the rules have not gone away. With the form, the *writer* follows them. With blank cards, the *reader* has to work them out.

In databases, the form is called **schema-on-write**, and the blank card is **schema-on-read**.

<!-- level: intermediate -->

The form with boxes checks the writer, and the blank card leaves the work to the reader. The same happens with documents.

In 2024 the program saves `{"name": "Ana", "phone": "555-0101"}`. In 2025 members may have several numbers, so it saves `{"name": "Ben", "phones": ["555-0102", "555-0199"]}`.

**Schema-on-read:** the store accepts both. The document of Ana stays as it was. Every reader needs a rule: take `phones` if it is there, or else make a list out of `phone`.

**Schema-on-write:** a table has columns with types. A new shape first needs a **migration**, a planned change to the table. After that, every row has the new shape, and a wrong one is refused.

So "schemaless" is a misleading word. The reading code always expects some structure. The question is where it is written down, and when a mistake shows up: at the write, or weeks later at a read.

<!-- level: advanced -->

The border is not sharp. MongoDB can check documents against validation rules at each write. A PostgreSQL table can have strict columns and one `jsonb` column for the rest. SQLite accepts the text `'abc'` in an `INTEGER` column, unless the table is declared `STRICT`.

Migrations have a bad name, but many are cheap. Since version 11, PostgreSQL adds a column with a constant default without rewriting the table. The old rows get the value when they are read. Other changes, such as a new type for a column, may rewrite every row and lock the table meanwhile.

Schema-on-read is a good choice when records really differ, or when somebody else decides on their shape. It is a poor choice when all records should look the same, because then you give up a free check.

**Where the picture breaks down:** a person who reads an odd card can guess what was meant. A program cannot. It stops, or worse, it goes on with a wrong value.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on data models, on tables and documents.
- [Joins between tables](https://www.postgresql.org/docs/current/tutorial-join.html) in the PostgreSQL tutorial.
- [Data modelling](https://www.mongodb.com/docs/manual/data-modeling/) in the MongoDB manual: when to embed and when to refer.
- [JSON types](https://www.postgresql.org/docs/current/datatype-json.html) in PostgreSQL: documents inside tables.
