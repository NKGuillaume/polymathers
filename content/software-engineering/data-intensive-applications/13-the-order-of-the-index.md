---
slug: the-order-of-the-index
title: The order of the index
objectives:
- Explain how a secondary index finds rows and what it costs
- Choose the order of columns for given queries
- Say when an index alone can answer a query
concepts:
- secondary-indexes
- multicolumn-index-order
- covering-indexes
exercises:
- key: secondary-indexes-do-1
  concept: secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A phone book is sorted by name. There are two extra lists, each with the page of every entry. One is sorted
    by phone number, and the other by street. Ben Costa gets a new number but stays in the same flat. What has to
    be corrected?
  options:
  - text: Only the phone book, since the lists are made from it
    note: The list by number would still have the old number of Ben. Nobody would find the new one there.
  - text: The phone book and the list by number
    correct: true
  - text: The phone book and both of the lists
    note: The list by street holds the street and the page. Neither of them has changed.
  reference_answer: Each extra list makes one kind of search quick. In return, a change must also be made in every
    list that contains the changed fact.
  difficulty: 1
- key: secondary-indexes-do-2
  concept: secondary-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: The table `prices` has 9 rows, stored in the order of their number. Rows 1 to 3 are the prices of 2 March
    for the companies 1, 2 and 3. Rows 4 to 6 are those of 3 March, and rows 7 to 9 those of 4 March. An index on
    `company_id` keeps one entry for each row, sorted by company and then by row number. Somebody asks for all prices
    of company 2.
  text: |-
    The index leads to the rows {{2, 5 and 8}}.
    So the engine reads 3 rows of the table. Without the index it would read {{9}}.
    Now row 10 is added, a price for company 2. In the table it goes to the end.
    In the index its entry goes {{right after the entry for row 8}}.
  decoys:
  - 2, 3 and 4
  - 4, 5 and 6
  - '10'
  - to the end as well
  replies:
  - piece: 2, 3 and 4
    gap: 1
    note: These rows stand side by side, but they belong to the companies 2, 3 and 1.
  - piece: 4, 5 and 6
    gap: 1
    note: These are the prices of one day, for all three companies.
  - piece: '10'
    gap: 2
    note: Row 10 does not exist yet when the question is asked.
  - piece: to the end as well
    gap: 3
    note: There stand the entries for company 3. A search for company 2 would stop before it gets there.
  reference_answer: The table keeps its order, and the index keeps another one. That is why each new row costs one
    more write for each index.
  difficulty: 2
- key: secondary-indexes-do-3
  concept: secondary-indexes
  kind: check
  dimension: application
  format: fix
  prompt: The table `prices` has an index on `date`. Dates are stored as text, such as `'2026-03-02'`. The query should
    return the closing prices of March 2026. It is right, but it reads the whole table and never uses the index. Find
    the line and fix it.
  lines:
  - SELECT close
  - FROM prices
  - WHERE substr(date, 1, 7) = '2026-03'
  wrong: 2
  fix: WHERE date >= '2026-03-01' AND date < '2026-04-01'
  decoys:
  - WHERE date LIKE '%2026-03%'
  - WHERE date = '2026-03'
  code: true
  replies:
  - piece: WHERE date LIKE '%2026-03%'
    note: The text may now stand anywhere in the date. In a sorted list this gives no place to begin, so every row
      is read.
  - piece: WHERE date = '2026-03'
    note: This uses the index, but no date is exactly `'2026-03'`. The result is empty.
  reference_answer: The index is sorted by `date`, not by the result of `substr`. A range has a first and a last entry,
    so the engine can jump to the first one and stop after the last.
  difficulty: 3
- key: secondary-indexes-do-4
  concept: secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has 1 million customers, and 950,000 of them are marked as active. One query returns the names of
    all active customers. Somebody adds an index on `active`. What happens to this query?
  options:
  - text: It gets about 20 times faster, as an index always skips the other rows
    note: It can skip 50,000 of a million rows. The other 950,000 still have to be read.
  - text: It returns the customers in a better order
    note: An index is a way to the rows. The order is only certain if the query asks for one.
  - text: Little or nothing, because it needs nearly every row anyway
    correct: true
  reference_answer: Going from the index to 950,000 single rows is more work than reading the table once from start
    to end. A query planner will normally choose the full read. The same index can help a query for the few *inactive*
    customers.
  difficulty: 3
- key: multicolumn-index-order-do-1
  concept: multicolumn-index-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: A school list is sorted by class, and inside each class by last name. Which question can you answer quickly?
  options:
  - text: Which pupils of the school are called Silva?
    note: There may be a Silva in any class. You would have to look into every one of them.
  - text: Who is in class 7b?
    correct: true
  - text: Which pupils have their birthday in May?
    note: The list is not sorted by birthday at all. You would read every line.
  reference_answer: All pupils of 7b stand together, and "Silva in 7b" is quick too. The last name helps only once
    the class is known.
  difficulty: 1
- key: multicolumn-index-order-do-2
  concept: multicolumn-index-order
  kind: check
  dimension: application
  format: blanks
  prompt: 'An index on `(company_id, date)` has 9 entries: 1 to 3 are company 1 on 2, 3 and 4 March, 4 to 6 are company
    2 on the same days, and 7 to 9 company 3. A second index on `(date, company_id)` has the entries 1 to 3 for 2
    March (companies 1, 2, 3), 4 to 6 for 3 March, and 7 to 9 for 4 March. The engine jumps to the first possible
    entry and reads on. It never skips.'
  text: |-
    Query A wants company 2 from 3 March on. Query B wants all companies on 3 March.
    On `(company_id, date)`, A finds its matches at the entries {{5 and 6}}.
    On the same index, the matches for B are {{2, 5 and 8}}, one in each company.
    On `(date, company_id)`, the matches for B are {{4, 5 and 6}}, side by side.
    On that index A has to read the entries {{4 to 9}} to find its two matches.
  decoys:
  - 4 and 5
  - 2, 3 and 4
  - 1 to 9
  replies:
  - piece: 4 and 5
    gap: 1
    note: Entry 4 is company 2 on 2 March, one day too early.
  - piece: 2, 3 and 4
    gap: 2
    note: Entry 3 is company 1 on 4 March. Which entries have the date 3 March?
  - piece: 1 to 9
    gap: 4
    note: The first three entries are for 2 March. The engine can jump over them, because the date comes first here.
  reference_answer: The same nine facts, sorted in two ways. Each order puts the matches of one query side by side
    and spreads those of the other.
  difficulty: 3
- key: multicolumn-index-order-do-3
  concept: multicolumn-index-order
  kind: check
  dimension: application
  format: blanks
  prompt: A chart shows the closing prices of one company from a certain day on. Build one index with two columns
    for it, so that the engine reads only entries that match.
  text: |-
    CREATE INDEX for_chart
    ON prices ({{company_id}}, {{date}});
    SELECT close FROM prices
    WHERE company_id = 2
    AND date {{>=}} '2026-03-03';
  decoys:
  - id
  - close
  - '='
  code: true
  replies:
  - piece: id
    gap: 1
    note: Then the index is in the order of the row numbers. The query does not ask for a number, so the engine cannot
      jump.
  - piece: close
    gap: 2
    note: The entries for company 2 would be sorted by price. The days would be mixed, and all of them would have
      to be checked.
  - piece: '='
    gap: 3
    note: This gives one day only. The chart wants all days from then on.
  - piece: date
    gap: 1
    note: Then the entries from 3 March on belong to all companies, one after the other. The engine would read many
      that do not match.
  reference_answer: 'First the column with `=`, then the column with a range. All matches then stand side by side.
    SQLite reports: `SEARCH prices USING INDEX for_chart (company_id=? AND date>?)`.'
  difficulty: 3
- key: multicolumn-index-order-do-4
  concept: multicolumn-index-order
  kind: check
  dimension: comprehension
  format: choice
  prompt: A table has one index on `(company_id, date)`. Some queries filter only by `company_id`. A colleague wants
    to add a second index on `company_id` alone. What do you say?
  options:
  - text: 'Not needed: the first index already begins with this column'
    correct: true
  - text: 'Needed: an index works only if the query uses all of its columns'
    note: A query may use the first column alone. In a phone book you can look for Silva without a first name.
  - text: Needed, and the first index can then be deleted
    note: Then the date would no longer be sorted, and the queries for one company and some days get slower.
  reference_answer: All entries of one company already stand together. A second index would cost time at each write
    and give almost nothing. It would be smaller, and that rarely pays for it.
  difficulty: 3
- key: covering-indexes-do-1
  concept: covering-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'The index at the back of a cookbook has lines like this: "Apple cake, 50 minutes, page 40". You read only
    this line. Which question can you answer without turning to page 40?'
  options:
  - text: Can the cake be ready in one hour?
    correct: true
  - text: How much sugar does the cake need?
    note: The line gives a time and a page. The sugar stands in the recipe on page 40.
  - text: Does the cake contain any nuts?
    note: The index does not list what goes into the cake. You have to open page 40.
  reference_answer: The time is printed in the index itself, so the index covers this question. For the other two,
    it only shows the way.
  difficulty: 1
- key: covering-indexes-do-2
  concept: covering-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: A table of prices has an index on `(company_id, date)`. Company 2 has row 2 (2 March, 54), row 5 (3 March,
    55) and row 8 (4 March, 53). A query wants the column `close` for company 2 from 3 March on.
  text: |-
    The engine finds two matching entries in the index. The prices are not in them.
    So it visits the rows {{5 and 8}} in the table.
    Now the index is changed to `(company_id, date, close)`.
    The two entries contain the prices {{55 and 53}}, and the engine visits {{0}} rows.
    If the query also wants `volume`, it visits {{2}} rows again.
  decoys:
  - 2 and 5
  - 54 and 55
  - '3'
  replies:
  - piece: 2 and 5
    gap: 1
    note: Row 2 is the price of 2 March, one day too early.
  - piece: 54 and 55
    gap: 2
    note: 54 is the price of 2 March.
  - piece: '3'
    gap: 4
    note: Company 2 has three rows, but the query wants only those from 3 March on.
  reference_answer: For this query, the wider index holds everything. One more column in the query, and the visits
    are back.
  difficulty: 3
- key: covering-indexes-do-3
  concept: covering-indexes
  kind: check
  dimension: application
  format: sort
  prompt: The table `prices` has the columns `id`, `company_id`, `date`, `close` and `volume`. It has one index, on
    `(company_id, date, close)`. Which queries can be answered from the index alone?
  groups:
    Index alone:
    - SELECT date, close FROM prices WHERE company_id = 2
    - SELECT MAX(date) FROM prices WHERE company_id = 2
    Index and table:
    - SELECT volume FROM prices WHERE company_id = 2
    - SELECT * FROM prices WHERE company_id = 2
  code: true
  replies:
  - piece: SELECT date, close FROM prices WHERE company_id = 2
    note: Compare the three names in the query with the three columns of the index.
  - piece: SELECT MAX(date) FROM prices WHERE company_id = 2
    note: The date is in the index, and it is even sorted for company 2.
  - piece: SELECT volume FROM prices WHERE company_id = 2
    note: '`volume` stands only in the table.'
  - piece: SELECT * FROM prices WHERE company_id = 2
    note: The star means every column, and that includes `volume`.
  reference_answer: Every column that the query names must be in the index, wherever it is named. SQLite then says
    `USING COVERING INDEX`. With `SELECT *` this rarely happens.
  difficulty: 3
- key: covering-indexes-do-4
  concept: covering-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A team likes covering indexes. For a table with 20 columns, somebody suggests an index that contains all
    20. Then the table never has to be visited. What is the catch?
  options:
  - text: An index cannot have more than 3 columns
    note: It can have many more. PostgreSQL allows 32 by default. The limit is not the reason.
  - text: Queries would return some rows twice
    note: An index never changes a result.
  - text: It is a second copy of the table, and each change is written twice
    correct: true
  reference_answer: Such an index is as large as the table, so it is no quicker to read, and every update of any column
    has to change it too. Add a column only for a query that matters.
  difficulty: 3
- key: secondary-indexes-recall-1
  concept: secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an entry in a secondary index usually contain?
  options:
  - text: The indexed value and a way to its row
    correct: true
  - text: A copy of the last query and its result
    note: That would be a cache of results. An index knows nothing about queries.
  - text: Only the position of the row in the table
    note: Then the entries could not be sorted or searched by value.
  reference_answer: In SQLite the way is the row's number. In PostgreSQL it is the place of the row in the table's
    file. In InnoDB it is the primary key.
  difficulty: 1
- key: secondary-indexes-recall-2
  concept: secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What can happen in a secondary index that cannot happen in the index of a primary key?
  options:
  - text: The entries are not sorted
    note: Both are sorted. Without order, neither could be searched quickly.
  - text: Many rows have the same value
    correct: true
  - text: A row that exists has no way back to the table
    note: Every entry leads to its row. That is the purpose of the index.
  reference_answer: A primary key names one row. A company, a city or a date may belong to thousands of rows.
  difficulty: 1
- key: secondary-indexes-solve-1
  concept: secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A library has a table of loans. Row 1: Dana. Row 2: Ana. Row 3: Ben. Row 4: Dana. Row 5: Ana. Row 6: Dana.
    An index on the member''s name is sorted by name and then by row number. Type the missing parts.'
  typed: true
  accept:
  - - ana
    - Ana
    - ANA
  - - six
    - Six
    - SIX
    - row 6
    - Row 6
    - ROW 6
  - - five
    - Five
    - FIVE
  text: |-
    The first entry of the index is for {{Ana}} and points to row 2.
    The entries for Dana point to the rows 1, 4 and {{6}}.
    Loan 4 is deleted. After that the index has {{5}} entries.
  decoys:
  - Dana
  - '3'
  - '4'
  replies:
  - piece: Dana
    gap: 1
    note: Row 1 belongs to Dana, but the index is sorted by name, not by row.
  - piece: '3'
    gap: 2
    note: Row 3 is Ben's loan.
  - piece: '4'
    gap: 3
    note: One row is gone. How many are left?
  reference_answer: 'Sorted by name: Ana 2, Ana 5, Ben 3, Dana 1, Dana 4, Dana 6. Each row has one entry, so a deleted
    row costs the index one as well.'
  difficulty: 2
- key: secondary-indexes-solve-2
  concept: secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop's table `orders` has 50 million rows and gets 2,000 new ones per second. The page "My orders" shows
    the few orders of one customer and takes 20 seconds. The table has an index only on its primary key, the order
    number. What do you change?
  options:
  - text: Add an index on each of the 12 columns, so that no query is ever slow
    note: Each new order would then change 13 indexes, 2,000 times per second. Only one of them is needed here.
  - text: Add an index on `status`, which has 3 different values
    note: The page asks for a customer. And an index with 3 values leaves millions of rows for each value.
  - text: Add one index on `customer_id`, the column that the page searches by
    correct: true
  reference_answer: Start from the query that hurts. It filters by customer, and one customer has few orders among
    millions. That is exactly where an index pays.
  difficulty: 2
- key: secondary-indexes-solve-3
  concept: secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes an index on the column `email` of the table `customers`. One line is wrong. Find it
    and fix it.
  lines:
  - The index holds each email with a way to its row.
  - A search by email reads the index and then the row.
  - If an email changes, only the row in the table changes.
  - If the index is dropped, queries return the same rows.
  wrong: 2
  fix: If an email changes, the row and the index both change.
  decoys:
  - If an email changes, only the index changes.
  - If an email changes, the whole index is built again.
  replies:
  - piece: If an email changes, only the index changes.
    note: Then the table would keep the old email, and the table is the original.
  - piece: If an email changes, the whole index is built again.
    note: One entry leaves its place and one goes to another. All others stay as they are.
  reference_answer: The database keeps the two in step within the same transaction. That is why an index costs time
    at each write.
  difficulty: 2
- key: multicolumn-index-order-recall-1
  concept: multicolumn-index-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: An index on `(a, b)` is a sorted list. In which order are its entries?
  options:
  - text: By `a` in one half and by `b` in the other
    note: There is only one list, and every entry contains both values.
  - text: By `a`, and entries with the same `a` by `b`
    correct: true
  - text: By the sum or the combination that is smaller
    note: The columns are compared one after the other, as last name and first name are.
  reference_answer: '`b` is sorted only inside a group of equal `a`. Over the whole list, the values of `b` go up
    and down.'
  difficulty: 1
- key: multicolumn-index-order-recall-2
  concept: multicolumn-index-order
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A query has `city = 'Oslo'` and `age > 30`. Which column goes first in the index, and why?
  options:
  - text: '`age`, because ranges give more results'
    note: Then all people over 30 are read, from every city. Oslo is spread among them.
  - text: It makes no difference, because both are in the index
    note: Both would be there, but in one order the matches stand together and in the other they do not.
  - text: '`city`, because the ages in one city are then sorted'
    correct: true
  reference_answer: 'Equality first, then the range. The matches are one unbroken piece of the index: Oslo from 31
    on.'
  difficulty: 1
- key: multicolumn-index-order-solve-1
  concept: multicolumn-index-order
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A taxi company has a table of trips with an index on `(driver_id, started_at)`. The engine cannot skip inside
    an index. For which questions can it jump to the right place and read only matching entries?
  groups:
    Jump and read a piece:
    - All trips of driver 7
    - The trips of driver 7 in May
    - The newest trip of driver 7
    Read everything:
    - All trips on 4 May
    - The trips longer than 20 km
    - The first trip of the whole company
  replies:
  - piece: All trips of driver 7
    note: The first column is given. Where do the entries of driver 7 stand?
  - piece: The trips of driver 7 in May
    note: Inside driver 7 the trips are sorted by time. So May is one piece.
  - piece: The newest trip of driver 7
    note: Think of the last entry in the group of driver 7.
  - piece: All trips on 4 May
    note: The driver is not given. Each driver may have trips on this day, all over the index.
  - piece: The trips longer than 20 km
    note: The distance is not in the index at all.
  - piece: The first trip of the whole company
    note: It may belong to any driver, so each group has to be checked.
  reference_answer: If the first column is known, the rest of the order can be used. If it is not, the matches are
    spread over all drivers.
  difficulty: 3
- key: multicolumn-index-order-solve-2
  concept: multicolumn-index-order
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A library has an index on `(branch, due_date)`. Its entries in order: 1 East 3 May, 2 East 9 May, 3 North
    2 May, 4 North 5 May, 5 North 8 May, 6 West 4 May. Type the missing parts.'
  typed: true
  accept:
  - - four
    - Four
    - FOUR
    - entry 4
    - Entry 4
    - ENTRY 4
    - number 4
    - Number 4
    - NUMBER 4
  - - three
    - Three
    - THREE
    - entry 3
    - Entry 3
    - ENTRY 3
    - number 3
    - Number 3
    - NUMBER 3
  - - due date
    - Due date
    - DUE DATE
    - duedate
    - Duedate
    - DUEDATE
    - the due date
    - The due date
    - THE DUE DATE
    - date
    - Date
    - DATE
    - due-date
    - Due-date
    - DUE-DATE
  text: |-
    Query 1 wants the loans of North that are due after 4 May. The engine jumps to entry {{4}} and reads 2 entries.
    Query 2 wants all loans due before 4 May, in any branch. The matches are entry 1 and entry {{3}}.
    For query 2, a better index would begin with the column {{due_date}}.
  decoys:
  - '6'
  - branch
  - '5'
  replies:
  - piece: '6'
    gap: 2
    note: Entry 6 is due on 4 May. The query wants dates before that.
  - piece: branch
    gap: 3
    note: The index begins with this column already, and that is the problem for query 2.
  - piece: '5'
    gap: 1
    note: Entry 5 matches too, but it is not the first one.
  reference_answer: Entries 1 and 3 do not stand side by side, because East also has a loan due on 9 May. Sorted by
    date first, they would be the first two entries.
  difficulty: 3
- key: multicolumn-index-order-solve-3
  concept: multicolumn-index-order
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chat app shows the 50 newest messages of one chat. The table holds 2 billion messages of 8 million chats.
    Which index fits best?
  options:
  - text: '`(sent_at, chat_id)`'
    note: The newest messages of all chats come first. For a quiet chat, the engine may walk past millions of others.
  - text: '`(chat_id, sent_at)`'
    correct: true
  - text: One index on `chat_id` and one on `sent_at`
    note: The first finds the chat, but its messages are not sorted by time. For a chat with a million messages they
      all have to be read and sorted.
  reference_answer: The engine jumps to the end of the group of this chat and reads 50 entries backwards. No sorting
    is needed.
  difficulty: 3
- key: multicolumn-index-order-solve-4
  concept: multicolumn-index-order
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: 'SQLite shows this plan for a query: `SCAN trips USING INDEX by_driver`. A developer says: "It uses the
    index, so it is quick." What is the better reading?'
  options:
  - text: It went through all the entries of the index
    correct: true
  - text: It jumped straight to the entries that match
    note: SQLite calls that `SEARCH`, and it names the columns that it used.
  - text: It planned to use the index but read the table without it
    note: The index is used here, as the order in which the rows are read. The question is how much of it is read.
  reference_answer: '`SEARCH` reads a piece, `SCAN` reads all. A scan along an index can still be useful, for example
    to get rows in sorted order.'
  difficulty: 4
- key: covering-indexes-recall-1
  concept: covering-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does an index "cover" a query?
  options:
  - text: When it contains every row of the table
    note: Most indexes do. The question is which columns they contain.
  - text: When it contains every column that the query uses
    correct: true
  - text: When it was made for this one query
    note: The purpose does not matter. A look at the columns decides it.
  reference_answer: So covering is not a property of the index alone. The same index covers one query and not the
    next.
  difficulty: 1
- key: covering-indexes-recall-2
  concept: covering-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What work does a covering index save?
  options:
  - text: The way down the index tree to the first entry
    note: This way is still needed. The saving comes after it.
  - text: The update of the index when a row is added
    note: The update costs a little more, as the entries are larger.
  - text: The visit to the table for each matching entry
    correct: true
  reference_answer: Neighbours in the index may lie far apart in the table. So each visit can mean reading another
    page.
  difficulty: 1
- key: covering-indexes-solve-1
  concept: covering-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A query finds 2,000 matching entries in an index. The entries stand side by side, 100 in each page of the
    index. In the worst case each of the 2,000 rows lies in a different page of the table. A covering index has larger
    entries, so only 50 fit in a page, but it needs no visit to the table. How many page reads does the covering index
    save in the worst case? Count only the pages with entries and rows.
  answer: 1980
  tolerance: 0
  unit: pages
  reference_answer: 'Without: 2,000 ÷ 100 = 20 pages of the index and 2,000 pages of the table, so 2,020. With: 2,000
    ÷ 50 = 40. The difference is 1,980. In practice some rows share a page or are already in memory, and then the
    saving is smaller.'
  difficulty: 3
- key: covering-indexes-solve-2
  concept: covering-indexes
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: In PostgreSQL, a table of stock levels is updated thousands of times per minute. An index covers the query
    for these levels, and the plan says "Index Only Scan". Still, the database visits the table for most entries.
    Why?
  options:
  - text: The index entry does not show whether this version of the row is visible
    correct: true
  - text: An index in PostgreSQL holds only the first column of each entry
    note: It holds all its columns. That is why such a scan is possible at all.
  - text: The index is sorted, and stock levels are not
    note: The order matters for finding entries. Here they are found, and then the table is visited all the same.
  reference_answer: PostgreSQL keeps a map that says which pages of the table contain only rows that everybody may
    see. A page that was changed recently is not marked, so the row itself has to be checked. Covering pays best for
    data that rarely changes.
  difficulty: 4
- key: covering-indexes-solve-3
  concept: covering-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A gym has a table of check-ins with the columns `member_id`, `day`, `gate` and `minutes`. Member 12 has
    40 check-ins. An index on `(member_id, day)` exists. A query wants the day and the gate of each check-in of member
    12. Type the missing parts.
  typed: true
  accept:
  - - the gate
    - The gate
    - THE GATE
    - gates
    - Gates
    - GATES
    - column gate
    - Column gate
    - COLUMN GATE
    - gate column
    - Gate column
    - GATE COLUMN
  - - forty
    - Forty
    - FORTY
    - 40 times
    - 40 TIMES
    - forty times
    - Forty times
    - FORTY TIMES
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
    - 0 times
    - 0 TIMES
  text: |-
    The column that the query needs and the index does not have is {{gate}}.
    So the engine visits the table {{40}} times.
    With an index on `(member_id, day, gate)` it visits the table {{0}} times.
  decoys:
  - minutes
  - '1'
  - '2'
  replies:
  - piece: minutes
    gap: 1
    note: This column is not in the index, but the query does not ask for it.
  - piece: '1'
    gap: 2
    note: Each entry leads to its own row. How many entries does member 12 have?
  - piece: '2'
    gap: 3
    note: Compare the columns of the query with the three columns of the new index.
  reference_answer: The query uses member_id, day and gate. All three are in the new index, so it covers the query.
  difficulty: 2
- key: covering-indexes-solve-4
  concept: covering-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The column `price` of a product table changes 500 times per second. No index contains it. To save table
    visits for one report, somebody adds `price` to an index as a third column. What changes for the updates?
  options:
  - text: Nothing, because the first two columns stay the same
    note: The entry contains the price. If it is not changed, the index would give an old price.
  - text: Each price change now has to change the index too
    correct: true
  - text: Updates get faster, because the table is not needed any more
    note: The table is still the original. It has to be changed as before.
  reference_answer: Before, the engine only had to change the row, at least in engines that update in place. Now it
    changes the row and the entry, 500 times per second. One report has to be worth that.
  difficulty: 3
- key: secondary-indexes-connect-2
  concept: secondary-indexes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A disk error damages the file of a secondary index. The table itself is fine. The team has no backup of
    the index. What is the situation?
  options:
  - text: The rows that only the index knew are lost
    note: The index has no rows of its own. Every value in it was copied from the table.
  - text: The index is derived data, so it is built again from the table
    correct: true
  - text: The table is useless until a backup of the index is found
    note: Queries still work by reading the table. They are only slower.
  reference_answer: The table is the system of record, and the index is derived from it. PostgreSQL has the command
    `REINDEX` for this.
  difficulty: 3
- key: multicolumn-index-order-connect-1
  concept: multicolumn-index-order
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A B-tree keeps its entries sorted. The index is on `(company_id, date)`. A page shows the five latest prices
    of company 2: `WHERE company_id = 2 ORDER BY date DESC LIMIT 5`. How many prices does the engine have to sort?'
  options:
  - text: All prices of company 2, then it takes five
    note: They stand in the index in the order of the date already.
  - text: Five, after it has picked them from the table
    note: How would it know which five, without an order? The order comes from somewhere else.
  - text: None, since it can read the index backwards
    correct: true
  reference_answer: 'An index on the right columns does two jobs: it finds rows, and it delivers them in order. The
    engine goes to the last entry of company 2 and takes five steps back.'
  difficulty: 4
- key: secondary-indexes-distinguish-1
  concept: secondary-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: Orders are looked up by email, so there is an index on it. The rule is also that no two customers may share
    an email. One line does not enforce this. Find it and fix it.
  code: true
  lines:
  - CREATE TABLE customers (id INTEGER PRIMARY KEY, email TEXT);
  - CREATE INDEX by_email ON customers (email);
  wrong: 1
  fix: CREATE UNIQUE INDEX by_email ON customers (email);
  decoys:
  - CREATE INDEX by_email ON customers (email, id);
  - CREATE UNIQUE INDEX by_email ON customers (id, email);
  replies:
  - piece: CREATE INDEX by_email ON customers (email, id);
    note: A wider ordinary index still accepts the same email twice.
  - piece: CREATE UNIQUE INDEX by_email ON customers (id, email);
    note: Only the pair must be unique, and each `id` already is. Two rows can share an email.
  reference_answer: An ordinary secondary index only speeds up a search and accepts repeated values. A unique index also
    refuses a second row with the same value.
  difficulty: 3
- key: secondary-indexes-transfer-1
  concept: secondary-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: In a database, an index on `city` leads to primary keys, and the rows live in the primary key's tree. Both trees
    have 3 levels. A query for one city finds 10 matches in one index page, and fetches each row. Nothing is cached, and
    each row is looked up from the root. How many pages are read?
  answer: 33
  tolerance: 0
  unit: pages
  reference_answer: The index costs 3 page reads. Each of the 10 rows costs another 3 in the primary tree, 30 in all.
    Together 33.
  difficulty: 3
- key: multicolumn-index-order-distinguish-1
  concept: multicolumn-index-order
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: 'A film table has an index on `(genre, year)`. Its four entries are films from: drama 2024, horror 2005, comedy
    2021 and drama 1999. Put the entries in the order in which the index keeps them.'
  items:
  - comedy, 2021
  - drama, 1999
  - drama, 2024
  - horror, 2005
  replies:
  - piece: drama, 1999
    before: comedy, 2021
    note: Genre comes first, and comedy is before drama.
  - piece: drama, 2024
    before: drama, 1999
    note: Within drama, the earlier year comes first.
  - piece: horror, 2005
    before: drama, 2024
    note: Horror comes after drama, even though 2005 is before 2024.
  reference_answer: The index sorts by genre first. The year only decides between entries of the same genre.
  difficulty: 3
- key: multicolumn-index-order-transfer-1
  concept: multicolumn-index-order
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A shop app runs two frequent queries on `sales`: one with `shop = ? AND day = ?`, the other with only `day
    = ?`. The engine cannot skip over a first column. Which single index serves both without scanning everything?'
  options:
  - text: An index on `(day, shop)`
    correct: true
  - text: An index on `(shop, day)`
    note: The query on `day` alone has no first column to search with.
  - text: An index on `(shop, id, day)`
    note: Neither query gives `id`, and the query on `day` alone still lacks the first column.
  reference_answer: With `day` first, the second query finds its day at once, and the first one can still narrow by both
    columns.
  difficulty: 3
- key: covering-indexes-distinguish-1
  concept: covering-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A table `books(id, author, year, title)` has one index, on `(author, year)`. What does SQLite read for each
    query?
  text: |-
    SELECT year FROM books WHERE author = 'Ba': {{the index only}}.
    SELECT title FROM books WHERE author = 'Ba': {{the index, then rows}}.
    SELECT title FROM books WHERE year = 1979: {{the whole table}}.
  decoys:
  - one row of the table
  replies:
  - piece: one row of the table
    gap: 1
    note: The index finds the entries, and they already hold the year.
  reference_answer: An index covers a query only if it holds every column that the query needs. Without a condition on
    its first column, it cannot narrow the search.
  difficulty: 3
- key: covering-indexes-transfer-1
  concept: covering-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A screen lists one user''s events by time: `SELECT kind FROM events WHERE user_id = ? ORDER BY at`. The new
    index must find that user, give the rows already in time order and cover the query. One line is wrong.'
  code: true
  lines:
  - CREATE INDEX for_screen
  - ON events (user_id, at);
  wrong: 1
  fix: ON events (user_id, at, kind);
  decoys:
  - ON events (kind, user_id, at);
  - ON events (at, user_id, kind);
  replies:
  - piece: ON events (kind, user_id, at);
    note: With `kind` first, SQLite cannot jump to the user and has to sort.
  - piece: ON events (at, user_id, kind);
    note: With `at` first, it has to read the entries of all users.
  reference_answer: The condition column comes first, the sort column next, and `kind` is added so that the table is never
    visited.
  difficulty: 3
---

## A second list for the same facts {#secondary-indexes}
<!-- locator: Idea 1 -->
<!-- concept: secondary-indexes -->
<!-- level: beginner -->

The phone book of a town is sorted by last name. You want to call Ben Costa: open the book at C, and there it is.

Now you find a slip with only a number on it: 555-0142. Whose is it? The book does not help. You would have to read every line.

So somebody makes a **second list**. It is sorted by number, and next to each number stands the page in the phone book.

- The phone book is the **table**.
- The second list is a **secondary index**.
- The page number is the way from the index to the **row**.

The list is quick to search. But when a new person moves to town, somebody has to write in both.

<!-- level: intermediate -->

The second list is sorted by number, while the phone book stays as it is. A database does the same with a table of prices. Its rows lie in the order in which they came:

- Rows 1 to 3: companies 1, 2, 3 on 2 March
- Rows 4 to 6: the same on 3 March
- Rows 7 to 9: the same on 4 March

A query wants company 2. Without help, the engine reads all 9 rows.

`CREATE INDEX by_company ON prices (company_id)` builds a B-tree with one entry per row, sorted by company: 1→1, 1→4, 1→7, 2→2, 2→5, 2→8, and so on. The engine goes down the tree to the first entry with a 2, reads on until the 3 begins, and visits the rows 2, 5 and 8.

This is a **secondary index**: an index on something other than the primary key. Many rows may share a value.

In SQLite you can look at the plan with `EXPLAIN QUERY PLAN`. It changes from `SCAN prices` to `SEARCH prices USING INDEX by_company (company_id=?)`.

<!-- level: advanced -->

Databases differ in what the entry points to.

- **PostgreSQL** stores the row's place in the table file. The way is short. But when an update writes a new version of the row, the indexes may need a new entry, even if their columns did not change. An optimisation (HOT) avoids this if no indexed column changes and the page has space.
- **InnoDB** stores the primary key. A lookup goes down two trees, but a row can move without changes to its secondary indexes. A long primary key makes every index larger.

An index pays when it leaves out most of the rows. For a query that wants half of the table, jumping between rows costs more than reading the table in one go. The planner estimates this from statistics, so an outdated estimate can lead to a bad plan.

An index can only be searched by what it is sorted by. `WHERE substr(date, 1, 7) = '2026-03'` cannot use an index on `date`. A range can. Some databases also allow an index on the expression itself.


## First last name, then first name {#multicolumn-index-order}
<!-- locator: Idea 2 -->
<!-- concept: multicolumn-index-order -->
<!-- level: beginner -->

A phone book is sorted by last name. People with the same last name are sorted by first name:

Costa, Ben. Silva, Ana. Silva, Dana. Silva, Zoe. Weber, Ana.

- "Silva" is easy. They all stand together.
- "Silva, Dana" is even easier.
- "Everybody called Ana" is hard. One Ana stands under Silva, another under Weber.

The first names *are* sorted, but only inside each last name.

An index on two columns is such a book. The first column is the last name, and the second is the first name. So the order in which you write the columns decides which questions are quick. The same facts, sorted the other way round, would be a different book.

<!-- level: intermediate -->

In the phone book, the last name comes first, and the first name is sorted only inside it. Take nine prices, for three companies and three days, and two indexes:

- `(company_id, date)`: 1 on 2 March, 1 on 3 March, 1 on 4 March, 2 on 2 March, ...
- `(date, company_id)`: 2 March for 1, for 2, for 3, then 3 March for 1, ...

**Query A:** company 2, from 3 March on. In the first index the two matches stand side by side. In the second, the engine starts at 3 March and reads 6 entries to find 2.

**Query B:** all companies on 3 March. In the first index the matches are the entries 2, 5 and 8, spread over all companies. In the second they stand side by side.

Two rules follow:

1. An index helps if the query fixes its **first** columns, without a gap.
2. Put columns with `=` first and the column with a range after them.

So an index on `(company_id, date)` also serves queries by `company_id` alone.

<!-- level: advanced -->

The rule of the first column has an exception. If the first column has few different values, an engine can jump to each value in turn and search inside it. This is a **skip scan**. SQLite can do it after `ANALYZE` has collected statistics, and PostgreSQL does it for B-trees from version 18 on. For three companies that means three short searches. For a million companies it is no help.

A column behind a range is not useless. The engine can still check it inside the index, and so avoid visits to the table. It just has to read more entries.

"Put the column with the most different values first" is common advice, but a weak rule. If both columns are used with `=`, either order leads to one unbroken piece. What matters is which *other* queries can share the index.

**Where the picture breaks down:** a town prints one phone book. A database can keep both orders at once, and each of them has to be changed with every new price. It can also combine two single indexes for one query, which nobody does with two books.


## The answer is already on the list {#covering-indexes}
<!-- locator: Idea 3 -->
<!-- concept: covering-indexes -->
<!-- level: beginner -->

You look up Ben Costa in the phone book. You want the phone number. It is printed right there, next to the name. You are done.

Then you want to know which floor Ben lives on. The book gives only the street. So you have to go there and look.

For the first question, the book was enough. For the second, it only showed the way.

An index has the same two cases:

- All that you ask for stands in the index. The database reads only the index.
- Something is missing. The database goes on to the table, once for each hit.

In the first case, the index **covers** the question. This can save a lot of walking. But each fact that you print in the book makes it thicker.

<!-- level: intermediate -->

The phone number is in the book, but the floor is not. Take the index on `(company_id, date)` and this query:

`SELECT close FROM prices WHERE company_id = 2 AND date >= '2026-03-03'`

The index gives two entries, for the rows 5 and 8. The closing price is not in them, so the engine visits both rows in the table. For 2 hits this is nothing. For 20,000 hits it can be 20,000 visits, to pages that lie far apart.

Now add the price: `(company_id, date, close)`. The entries contain all three columns that the query uses. The engine reads the two entries and is done: 55 and 53. This is a **covering index**. SQLite says `USING COVERING INDEX`, and PostgreSQL calls it an **index-only scan**.

It depends on the query as much as on the index. Ask for `volume` as well, and the visits return.

The price: larger entries, so fewer fit in a page. And each change of `close` now changes the index too.

<!-- level: advanced -->

A payload column does not have to be part of the order. In PostgreSQL, `CREATE INDEX ... ON prices (company_id, date) INCLUDE (close)` stores the price only next to the entry. This matters for unique indexes: the uniqueness then applies to company and date, not to the price.

"Index-only" is not always true in PostgreSQL. An entry does not say which transactions may see the row. PostgreSQL therefore looks at a **visibility map**, with a mark for each page of the table whose rows are all visible to everybody. If the mark is missing, it visits the row after all. On a table that changes all the time, the gain can disappear. `EXPLAIN ANALYZE` shows this as `Heap Fetches`.

Taken to the end, the whole table lies in an index: the tree of the primary key, as in InnoDB. This is a **clustered index**. Ranges of the primary key are then cheap to read, but there can be only one such order.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on indexes other than the primary key.
- [Query planning](https://www.sqlite.org/queryplanner.html) in SQLite: single, multicolumn and covering indexes in pictures.
- [Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) in PostgreSQL: the exact rule, and skip scans.
- [Index-only scans and covering indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html) in PostgreSQL: with the visibility map.
