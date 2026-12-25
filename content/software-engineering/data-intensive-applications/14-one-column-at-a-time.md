---
slug: one-column-at-a-time
title: One column at a time
objectives:
- Trace how a column store answers a query
- Explain when a column compresses well
- Split data into facts and dimensions and avoid wrong sums
concepts:
- column-oriented-storage
- column-compression
- star-schemas
exercises:
- key: column-oriented-storage-do-1
  concept: column-oriented-storage
  kind: check
  dimension: comprehension
  format: choice
  prompt: A table with 30 columns has been cut into 30 strips, one for each column. Now one new row is added to the
    table. On how many strips do you have to write?
  options:
  - text: On 1 strip, since it is only one row
    note: A strip holds one column. One strip can take only one of the 30 values.
  - text: On 2 strips, one for the name and one for the value
    note: The row has a value in each of the 30 columns. After two strips, 28 values have no place.
  - text: On all 30 strips
    correct: true
  reference_answer: Each strip gets one value, at the same place on every strip. An average is quick with strips,
    but a new row means a lot of writing.
  difficulty: 1
- key: column-oriented-storage-do-2
  concept: column-oriented-storage
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A store keeps each of the 4 columns in its own file. The positions are counted from 0.

    ticker: ALD, ALD, BIR, BIR, CED, CED
    day: 2, 3, 2, 3, 2, 3
    close: 20, 22, 54, 55, 80, 81
    volume: 900, 700, 300, 400, 500, 200

    A query wants the average closing price of BIR.
  text: |-
    The engine reads {{2}} of the 4 files.
    In `ticker` it finds BIR at the positions {{2 and 3}}.
    In `close`, the same positions hold 54 and 55. The average is {{54.5}}.
    To show everything about the row at position 4, it needs {{4}} files.
  decoys:
  - '1'
  - 3 and 4
  - '52'
  replies:
  - piece: '1'
    gap: 1
    note: The closing prices alone do not say which of them belong to BIR.
  - piece: 3 and 4
    gap: 2
    note: The counting starts at 0.
  - piece: '52'
    gap: 3
    note: That is the average of all six prices. The query wants BIR only.
  reference_answer: The position is the only thing that holds a row together. That is why all files must keep their
    values in the same order.
  difficulty: 2
- key: column-oriented-storage-do-3
  concept: column-oriented-storage
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Two columns are stored as two lists. Return the average closing price of one ticker.

    Example: `average(['ALD', 'BIR', 'BIR'], [20, 54, 55], 'BIR')` returns `54.5`.

    Three pieces in the bank are mistakes.
  text: |-
    def average(tickers, closes, wanted):
        places = [i for i, t in enumerate(tickers) if {{t == wanted}}]
        return sum({{closes[i]}} for i in places) / len(places)
  decoys:
  - t != wanted
  - i
  - tickers[i]
  code: true
  replies:
  - piece: t != wanted
    gap: 1
    note: This collects the places of all the others. `average(['ALD', 'BIR', 'BIR'], [20, 54, 55], 'BIR')` returns
      `20.0`.
  - piece: i
    gap: 2
    note: This adds up the places, not the prices. `average(['ALD', 'BIR', 'BIR'], [20, 54, 55], 'BIR')` returns `1.5`.
  - piece: tickers[i]
    gap: 2
    note: This takes the name from the first list and tries to add it up. `average(['ALD', 'BIR', 'BIR'], [20, 54,
      55], 'BIR')` ends with a `TypeError`.
  reference_answer: First one column gives the places, then the other column gives the values at these places. The
    other columns of the table are never read.
  difficulty: 3
- key: column-oriented-storage-do-4
  concept: column-oriented-storage
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A developer has an idea: "Each column is in its own file. Let us sort each file by its own values. Then
    we find every value quickly." What goes wrong?'
  options:
  - text: The files get larger, because sorted values need more space
    note: Sorting changes no value. Sorted columns even tend to compress better.
  - text: Nobody can tell any more which values belong to one row
    correct: true
  - text: The engine can no longer compute an average
    note: The average of one whole column stays the same. Think of a question that needs two columns.
  reference_answer: 'After such a sort, the third ticker and the third price come from different rows. The rows may
    be sorted, but only as whole rows: every file in the same order.'
  difficulty: 3
- key: column-compression-do-1
  concept: column-compression
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You dictate two lists over the telephone. You may say "3 times lamp" for equal entries that follow each
    other. List A: lamp, lamp, lamp, desk, desk, desk. List B: lamp, desk, lamp, desk, lamp, desk. Which list gets
    shorter in this way?'
  options:
  - text: Both, since both have 3 lamps and 3 desks
    note: In list B a lamp is always followed by a desk. You would say "1 time lamp, 1 time desk" and so on, six times.
  - text: Only list A
    correct: true
  - text: Only list B, since its entries change more often
    note: Each change starts a new piece. List B has six pieces, and list A has two.
  reference_answer: List A becomes "3 times lamp, 3 times desk". The trick needs equal entries side by side. That
    is why stores like to sort their rows first.
  difficulty: 1
- key: column-compression-do-2
  concept: column-compression
  kind: check
  dimension: application
  format: blanks
  prompt: 'The column `ticker` has the values ALD, ALD, BIR, BIR, CED, CED. The store first gives each different value
    a small number: ALD is 0, BIR is 1, CED is 2. Then it writes equal neighbours as one run: the number and how often
    it comes.'
  text: |-
    With numbers, the column is {{0 0 1 1 2 2}}.
    As runs it is 0 ×2, 1 ×2, 2 ×2. That makes {{3}} runs.
    How many rows has BIR? The engine reads this from {{one run}} and unpacks nothing.
    If the table is sorted by day instead, the column is {{0 1 2 0 1 2}}. Then it has {{6}} runs.
  decoys:
  - '2'
  - two rows
  - 0 1 2 0 1 2 0 1 2
  replies:
  - piece: '2'
    gap: 2
    note: Each run has length 2. How many runs are there?
  - piece: two rows
    gap: 3
    note: The rows have been replaced by a run. How many of these does the engine look at?
  - piece: 0 1 2 0 1 2 0 1 2
    gap: 4
    note: The table has 6 rows, so the column has 6 values.
  reference_answer: The numbers are called a dictionary, and the runs are run-length encoding. The first saves space
    for long values, the second for equal neighbours.
  difficulty: 3
- key: column-compression-do-3
  concept: column-compression
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    Turn a column into runs. Each run is a list with the value and how often it comes.

    Example: `runs(['A', 'A', 'B'])` returns `[['A', 2], ['B', 1]]`.

    Three pieces in the bank are mistakes.
  text: |-
    def runs(column):
        result = []
        for v in column:
            if result and {{result[-1][0] == v}}:
                {{result[-1][1] += 1}}
            else:
                result.append({{[v, 1]}})
        return result
  decoys:
  - v in result
  - result[-1][1] = 1
  - '[v, 0]'
  code: true
  replies:
  - piece: v in result
    gap: 1
    note: The list holds pairs, so the value alone is never found in it. `runs(['A', 'A', 'B'])` returns `[['A', 1],
      ['A', 1], ['B', 1]]`.
  - piece: result[-1][1] = 1
    gap: 2
    note: The count starts again at each equal value. `runs(['A', 'A', 'B'])` returns `[['A', 1], ['B', 1]]`.
  - piece: '[v, 0]'
    gap: 3
    note: The first value of a run is not counted. `runs(['A', 'A', 'B'])` returns `[['A', 1], ['B', 0]]`.
  reference_answer: Only the last run is compared. If the same value comes back later, a new run begins, because the
    order of the rows must not get lost.
  difficulty: 4
- key: column-compression-do-4
  concept: column-compression
  kind: check
  dimension: comprehension
  format: choice
  prompt: Run-length encoding shrinks the column `ticker` to almost nothing. A colleague wants to use it for the column
    `order_id` too, where every value is different. What will happen?
  options:
  - text: It shrinks just as well, since both are columns
    note: Being a column is not enough. What do equal neighbours have to do with it?
  - text: Some ids get lost
    note: No value is lost. Each one is written down, together with its count.
  - text: It gets larger, because each id needs a run of its own
    correct: true
  reference_answer: Every run has the length 1, so the count comes on top of the value. If the ids rise in small steps,
    storing only the differences (delta encoding) works well. For random ids, hardly anything helps.
  difficulty: 3
- key: star-schemas-do-1
  concept: star-schemas
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has a box of receipts, and a wall list that says what each product number means. Product 9 is a desk
    and is on the wall list. Today Dana buys two desks. Where do you have to write something?
  options:
  - text: Only on a new receipt
    correct: true
  - text: On a new receipt and on the wall list
    note: The wall list says what product 9 is. It is a desk before and after this sale.
  - text: Only on the wall list, next to product 9
    note: The wall list would then say how often desks are sold. That is what the receipts are for.
  reference_answer: Each sale adds to the facts. The lists change only when there is something new to describe. So
    the fact table grows quickly, and the dimension tables hardly grow.
  difficulty: 1
- key: star-schemas-do-2
  concept: star-schemas
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    A table of facts holds the trading volume for each company and day:

    company 1, day 2: 900
    company 1, day 3: 700
    company 2, day 2: 300
    company 3, day 2: 500

    A second table describes the companies: 1 is Alder, Energy. 2 is Birch, Energy. 3 is Cedar, Health.

    The question is: what was the volume in each sector?
  text: |-
    The sector stands in the table of {{companies}}. The volume stands in the facts.
    The join gives each of the {{4}} facts its sector.
    Energy gets 900 + 700 + 300 = {{1,900}}, and Health gets {{500}}.
    Birch then moves to the sector Tech. To record this, one row changes in the table of companies.
  decoys:
  - facts
  - '3'
  - 1,600
  replies:
  - piece: facts
    gap: 1
    note: A fact says only which company, which day and how much.
  - piece: '3'
    gap: 2
    note: There are 3 companies. How many facts are there?
  - piece: 1,600
    gap: 3
    note: Birch belongs to Energy too.
  reference_answer: Many small facts with numbers, few rows with descriptions. Questions join the two and add up.
  difficulty: 2
- key: star-schemas-do-3
  concept: star-schemas
  kind: check
  dimension: application
  format: blanks
  prompt: The table `facts` has the columns `company_id`, `day` and `volume`. The table `companies` has `id`, `ticker`
    and `sector`. Return the total volume for each sector.
  text: |-
    SELECT {{sector}}, {{SUM(volume)}}
    FROM facts
    JOIN companies ON {{company_id = id}}
    GROUP BY sector;
  decoys:
  - ticker
  - COUNT(volume)
  - day = id
  code: true
  replies:
  - piece: ticker
    gap: 1
    note: The result has one row per sector. The ticker would come from any one of its companies, and the sector is
      missing. Some databases refuse such a query.
  - piece: COUNT(volume)
    gap: 2
    note: This counts the facts. Energy would get 3 in place of 1,900.
  - piece: day = id
    gap: 3
    note: This matches the number of a day with the number of a company. The volumes land in the wrong sector.
  reference_answer: 'This is the pattern of most reports: join the facts to a description, group by the description,
    add up the numbers.'
  difficulty: 3
- key: star-schemas-do-4
  concept: star-schemas
  kind: check
  dimension: comprehension
  format: choice
  prompt: Cedar moves from the sector Health to Tech on 1 April. In the table of companies, somebody simply overwrites
    the sector. In May the report for February is run again. What does it show?
  options:
  - text: The same numbers as before, since February is over
    note: The facts of February are unchanged. But the report takes the sector from the table of companies, as it
      is today.
  - text: An error, because the sector Health has disappeared
    note: The join finds Cedar without trouble. That is why nobody notices the change.
  - text: Cedar's volume in February now counts as Tech
    correct: true
  reference_answer: If old reports must stay the same, add a new row for Cedar with a new key and the dates from which
    each row is valid. Old facts keep the old key. This is called a slowly changing dimension of type 2.
  difficulty: 4
- key: column-oriented-storage-recall-1
  concept: column-oriented-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a column store, the values of one row are spread over many places. How does the engine know which ones
    belong together?
  options:
  - text: They are at the same position in each column
    correct: true
  - text: Each value carries the id of its row
    note: This would work, but it would cost space for each single value.
  - text: The engine compares the values and looks for matches
    note: Two rows can have the same values. Comparing proves nothing.
  reference_answer: The 1,000th value of each column belongs to the 1,000th row. The order does the work of an id.
  difficulty: 1
- key: column-oriented-storage-recall-2
  concept: column-oriented-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: For which request is column storage a bad fit?
  options:
  - text: The sum of one column over all rows
    note: 'This is the ideal case: one column, read in one piece.'
  - text: The largest value of a column in the last year
    note: Two columns are read, and the others are left alone.
  - text: All 40 fields of one order, by its number
    correct: true
  reference_answer: The one row has to be collected from 40 places. A row store finds it in one place.
  difficulty: 1
- key: column-oriented-storage-solve-1
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'A file of flight tickets is stored by column, in 4 blocks of rows. For each block the file notes the smallest
    and the largest price: block 1 from 10 to 40, block 2 from 35 to 90, block 3 from 5 to 30, block 4 from 60 to
    120. A query asks for all tickets with a price above 50. How many blocks does the engine have to read?'
  answer: 2
  tolerance: 0
  unit: blocks
  reference_answer: Blocks 1 and 3 have no price above 50, because their largest is 40 and 30. Blocks 2 and 4 may
    have some. These notes work best if the rows are sorted by the column that queries filter by.
  difficulty: 2
- key: column-oriented-storage-solve-2
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: |-
    A weather service stores its readings by column. The positions are counted from 0.

    station: north, south, south, east, south
    degrees: 4, 9, 8, 7, 10
    wind: 12, 3, 5, 8, 4

    Type the missing parts.
  typed: true
  accept:
  - - two
    - Two
    - TWO
    - 2 columns
    - 2 COLUMNS
  - - four
    - Four
    - FOUR
    - position 4
    - Position 4
    - POSITION 4
  - - '9.0'
    - nine
    - Nine
    - NINE
    - 9 degrees
    - 9 DEGREES
  text: |-
    A query wants the average temperature in the south. It reads {{2}} columns.
    The positions that match are 1, 2 and {{4}}.
    The average is {{9}} degrees.
  decoys:
  - '3'
  - '5'
  - '7.6'
  replies:
  - piece: '3'
    gap: 1
    note: The wind is not needed for this question.
  - piece: '5'
    gap: 2
    note: The counting starts at 0, so 5 lies behind the end.
  - piece: '7.6'
    gap: 3
    note: That is the average of all five readings.
  reference_answer: 9 + 8 + 10 = 27, and 27 ÷ 3 = 9. The column `wind` is never read.
  difficulty: 2
- key: column-oriented-storage-solve-3
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes how a column store works. One line is wrong. Find it and fix it.
  lines:
  - The values of each column lie together.
  - A query reads only the columns that it needs.
  - Each column is sorted by its own values.
  - New rows are collected and written in groups.
  wrong: 2
  fix: All columns keep the rows in the same order.
  decoys:
  - Each column has the order that saves most space.
  - Only the first column keeps the order of the rows.
  replies:
  - piece: Each column has the order that saves most space.
    note: 'This is the same trouble again: position 5 would mean another row in each column.'
  - piece: Only the first column keeps the order of the rows.
    note: The others could then no longer be matched with it.
  reference_answer: The table may be sorted, for example by company and day. But then every column follows that one
    order.
  difficulty: 3
- key: column-oriented-storage-solve-4
  concept: column-oriented-storage
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A sensor sends one reading at a time, 3,000 per second. A program writes each reading at once as a new row
    into a column store with 50 columns. The store gets slower and slower. What is the best repair?
  options:
  - text: Collect the readings and write thousands of rows at a time
    correct: true
  - text: Add an index on each column, so that each write finds its place
    note: Then each reading changes 50 indexes as well. The problem is the number of small writes.
  - text: Split the readings over 50 tables with one column each
    note: One reading would still be 50 small writes. And the rows could no longer be put together easily.
  reference_answer: One row touches 50 places. 10,000 rows in one go touch the same 50 places, only with longer pieces.
    Many column stores collect rows in memory or in a small row store for this reason.
  difficulty: 3
- key: column-compression-recall-1
  concept: column-compression
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does dictionary encoding do with a column?
  options:
  - text: It replaces each value by a small number and keeps a list of what the numbers mean
    correct: true
  - text: It sorts the values by the alphabet, as in a printed dictionary, and removes the doubles
    note: Then nobody would know which row had which value.
  - text: It writes equal neighbours once, together with a count of how often they come in a row
    note: That is run-length encoding. It is often used after this step.
  reference_answer: '"Alder Energy Holding" a million times becomes the name once and a million small numbers.'
  difficulty: 1
- key: column-compression-recall-2
  concept: column-compression
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a column usually compress better than a row?
  options:
  - text: A column has fewer values than a row
    note: A column may have millions of values, and a row a few dozen.
  - text: Its values are of one kind and often repeat
    correct: true
  - text: Columns contain only numbers, and rows contain text as well
    note: Columns can hold text too, and such columns with few different values shrink very well.
  reference_answer: In a row, a name stands next to a date and a price. In a column, a country stands next to a country.
  difficulty: 1
- key: column-compression-solve-1
  concept: column-compression
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A column holds the country of 8 million customers. There are 6 different countries. The store gives each
    country a number and writes each number with 3 bits. How many megabytes does the column need? One byte has 8 bits,
    and one megabyte is a million bytes. Leave out the small list of names.
  answer: 3
  tolerance: 0
  unit: MB
  reference_answer: 8 million × 3 bits = 24 million bits, and 24 ÷ 8 = 3 million bytes. Three bits are enough for
    up to 8 different values.
  difficulty: 2
- key: column-compression-solve-2
  concept: column-compression
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A column holds the weather of six days: sun, sun, rain, rain, rain, sun. It is stored as runs of equal
    neighbours. Type the missing parts.'
  typed: true
  accept:
  - - three
    - Three
    - THREE
    - 3 runs
    - 3 RUNS
  - - one
    - One
    - ONE
    - 1 day
    - 1 DAY
  - - two
    - Two
    - TWO
    - 2 runs
    - 2 RUNS
  text: |-
    The column has {{3}} runs.
    The longest run is rain, with a count of three. Its last run has a count of {{1}}.
    If the rows were sorted by weather first, there would be {{2}} runs.
  decoys:
  - '4'
  - '6'
  - '0'
  replies:
  - piece: '4'
    gap: 1
    note: The three days of rain stand side by side. They form one run.
  - piece: '6'
    gap: 1
    note: There are six days, but equal neighbours share a run.
  - piece: '0'
    gap: 2
    note: The last day has weather too.
  reference_answer: The runs are sun ×2, rain ×3 and sun ×1. Sun comes twice, because the runs must keep the order
    of the days.
  difficulty: 2
- key: column-compression-solve-3
  concept: column-compression
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A table of log events has the columns `server` (20 different values), `time` (nearly always different) and
    `message`. Most queries ask for one server on one day. In which order should the rows be sorted, so that `server`
    shrinks most and these queries skip most?
  options:
  - text: By `time`, then by `server`
    note: At each moment another server writes. The names alternate, so the runs are short, and one server is spread
      over the whole day.
  - text: By `message`, then by `server`
    note: No query filters by the message, and the servers would be mixed.
  - text: By `server`, then by `time`
    correct: true
  reference_answer: Then the column `server` has only 20 runs, and one server on one day is one unbroken piece. It
    is the same thinking as for the order of columns in an index.
  difficulty: 3
- key: column-compression-solve-4
  concept: column-compression
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: The column `city` of a table of customers has 100 different values. The rows are in the order in which people
    signed up, so cities alternate at random. Which encoding saves more here, and why?
  options:
  - text: A dictionary, because each long name becomes a small number
    correct: true
  - text: Run-length, because only 100 different values exist
    note: The number of different values does not matter for runs. Equal ones must stand side by side.
  - text: Both save the same, as they are two names for one method
    note: One replaces values by numbers, and the other one counts equal neighbours.
  reference_answer: A dictionary needs few different values, wherever they stand. Runs need equal neighbours. Sorted
    by city, the table would allow both.
  difficulty: 3
- key: star-schemas-recall-1
  concept: star-schemas
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a row in a fact table describe?
  options:
  - text: One thing, such as a product or a shop
    note: That is a row in a dimension table. The facts refer to it.
  - text: One event or measurement, such as a sale
    correct: true
  - text: One finished report, such as the total of a month
    note: A report is computed from the facts. The table holds the single events.
  reference_answer: It holds numbers, such as quantity and price, and keys that lead to the descriptions.
  difficulty: 1
- key: star-schemas-recall-2
  concept: star-schemas
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is it called a star schema?
  options:
  - text: One fact table is in the middle, and the dimension tables stand around it
    correct: true
  - text: The most important table gets a star, so that queries read it first
    note: The name describes a drawing. It has nothing to do with an order of reading.
  - text: Every table is linked to every other table, like the points of a star
    note: The dimensions are not linked to each other. Each one is linked to the facts.
  reference_answer: 'Who, what, where, when: each question has a table around the facts.'
  difficulty: 1
- key: star-schemas-solve-1
  concept: star-schemas
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A taxi company builds a star schema. One row in the table of facts is one trip. Where does each piece of
    information belong?
  groups:
    Facts:
    - The distance of the trip in km
    - The price that was paid
    - The key of the driver
    Dimensions:
    - The driver's name
    - The make of the car
    - Whether the day is a public holiday
  replies:
  - piece: The distance of the trip in km
    note: It is measured anew for each trip.
  - piece: The price that was paid
    note: It is a number that reports add up, and it belongs to one trip.
  - piece: The key of the driver
    note: Each trip has to say who drove. It says so with a key.
  - piece: The driver's name
    note: It is the same for thousands of trips. It describes the driver.
  - piece: The make of the car
    note: It describes the car, not the trip.
  - piece: Whether the day is a public holiday
    note: This is true of a day, for all trips on it.
  reference_answer: Numbers and keys go to the facts. Whatever describes a person, a car or a day goes to a dimension.
  difficulty: 2
- key: star-schemas-solve-2
  concept: star-schemas
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'The table of facts has two sales of product 7: one of 35 dollars and one of 70 dollars. By mistake, the
    table of products contains product 7 twice. A query joins the two tables and adds up the amounts for product 7.
    What total does it return, in dollars?'
  answer: 210
  tolerance: 0
  unit: dollars
  reference_answer: 'Each sale finds two partners, so it appears twice: 35 + 35 + 70 + 70 = 210, where 105 would be
    right. There is no error message. So a dimension needs a unique key, and it is worth checking a total without
    the join.'
  difficulty: 3
- key: star-schemas-solve-3
  concept: star-schemas
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A shop keeps old descriptions. In its table of customers, key 11 is Dana in Oslo, valid until 30 April.
    Key 12 is Dana in Rome, valid from 1 May. In March Dana bought for 40 dollars, in May for 60 dollars and in June
    for 25 dollars. Each sale refers to the key that was valid on that day. Type the missing parts.
  typed: true
  accept:
  - - eleven
    - Eleven
    - ELEVEN
    - key 11
    - Key 11
    - KEY 11
  - - forty
    - Forty
    - FORTY
    - 40 dollars
    - 40 DOLLARS
  - - eighty-five
    - Eighty-five
    - EIGHTY-FIVE
    - 85 dollars
    - 85 DOLLARS
    - eighty five
    - Eighty five
    - EIGHTY FIVE
  text: |-
    The sale in March refers to key {{11}}.
    A report by city shows {{40}} dollars for Oslo.
    For Rome it shows {{85}} dollars.
  decoys:
  - '12'
  - '125'
  - '0'
  replies:
  - piece: '12'
    gap: 1
    note: Key 12 is valid only from 1 May.
  - piece: '125'
    gap: 3
    note: This includes the sale from March, when Dana lived in Oslo.
  - piece: '0'
    gap: 2
    note: The move does not change old sales.
  reference_answer: 60 + 25 = 85. If the city had been overwritten, the report would show 125 for Rome and nothing
    for Oslo.
  difficulty: 3
- key: star-schemas-solve-4
  concept: star-schemas
  kind: end_check
  stage: apply
  dimension: analysis
  format: choice
  prompt: 'Every evening a shop stores the number of lamps on the shelf as a fact. A report adds up this number for
    30 days and says: "3,000 lamps in stock." The shelf never had more than 110. What is the mistake?'
  options:
  - text: The facts were joined to a dimension with doubles
    note: That could inflate a sum too. But 30 correct evenings already give 3,000 here.
  - text: A stock level must not be added up over days
    correct: true
  - text: The number should be stored once a week, not every evening
    note: The sum would be smaller and just as meaningless.
  reference_answer: The lamp of Monday is often still there on Tuesday and is counted again. Over shops you can add
    stock levels, over days you cannot. Take the average or the last value. Such facts are called semi-additive.
  difficulty: 4
- key: column-compression-connect-1
  concept: column-compression
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A table is stored by column and sorted by `(company, day)`. The column `company` shrinks to a few runs,
    but `day` shrinks much less. An index on `(company, day)` can jump to a company, but not to a day in all companies.
    What do the two effects have in common?
  options:
  - text: Both come from the size of the values
    note: A day may need as little space as a company number. The effect stays.
  - text: Both would vanish if the two columns changed places
    note: 'They would change sides: then `day` would have the long runs, and the index could jump to a day.'
  - text: The second column is sorted only within the first
    correct: true
  reference_answer: Over the whole table, equal days are not neighbours. They come back in every company. One table
    has one order, and the first column gains most from it.
  difficulty: 4
- key: star-schemas-connect-2
  concept: star-schemas
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'In a table of companies, the text "Energy" stands in hundreds of rows. An earlier rule said: store each
    fact once. Why do warehouses often accept this repetition in their dimensions?'
  options:
  - text: In a warehouse, nobody ever changes a value
    note: Values do change, for example when a company moves to another sector.
  - text: It is a copy that a job fills, and it saves a join in every report
    correct: true
  - text: The repetition makes the results of a report more exact
    note: The results are the same. Only the way to them is shorter.
  reference_answer: The operational database stays normalised. The warehouse is derived from it, one job writes it,
    and dimensions are small compared with facts. If the sectors are moved to their own table, it is called a snowflake
    schema.
  difficulty: 4
- key: column-oriented-storage-distinguish-1
  concept: column-oriented-storage
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop has one copy of its sales in a row store and one in a column store. Which copy suits each request best?
  groups:
    Row store:
    - Save one new order with all 30 fields
    - Show everything about order 88,104
    - Change the address on one order
    Column store:
    - Average price over 90 million sales
    - Sales per country for a whole year
    - Total tax and total price of all sales
  replies:
  - piece: Save one new order with all 30 fields
    note: All fields are written in one place.
  - piece: Show everything about order 88,104
    note: All fields of the row lie together.
  - piece: Change the address on one order
    note: One row is found and changed.
  - piece: Average price over 90 million sales
    note: Only the price column has to be read.
  - piece: Sales per country for a whole year
    note: A few columns of very many rows are needed.
  - piece: Total tax and total price of all sales
    note: Two columns are read and the rest skipped.
  reference_answer: A request for whole rows, or a change to one, suits rows kept together. A report over a few columns
    of many rows suits columns.
  difficulty: 3
- key: column-oriented-storage-transfer-1
  concept: column-oriented-storage
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A tiny column store is a dictionary of lists, one per column. Fill the gaps so that `delete_row` removes the
    whole row at a position.
  code: true
  text: |-
    def delete_row(columns, position):
        for values in {{columns.values()}}:
            values.{{pop(position)}}
  decoys:
  - columns
  - remove(position)
  replies:
  - piece: columns
    gap: 1
    note: This loops over the column names, which are texts without that method.
  - piece: remove(position)
    gap: 2
    note: '`remove` looks for a value equal to the number, not for that place in the list.'
  reference_answer: A row is the values at one position in every column, so that position has to leave every list. Otherwise
    the columns no longer line up.
  difficulty: 3
- key: column-compression-distinguish-1
  concept: column-compression
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Which encoding shrinks each column most? Each may be used once.
  text: |-
    A temperature that stays the same for hours: {{run-length}}.
    Order numbers 5000001, 5000002, 5000003: {{delta}}.
    Five long browser names in random order: {{dictionary}}.
  decoys:
  - no encoding
  replies:
  - piece: no encoding
    gap: 3
    note: Five long names that repeat can each be replaced by a small code.
  reference_answer: Long runs of one value suit run-length encoding. Numbers that rise in equal small steps suit delta
    encoding. A few long texts in random order suit a dictionary.
  difficulty: 3
- key: column-compression-transfer-1
  concept: column-compression
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A sensor stores 100,000 rising timestamps of 8 bytes each. With delta encoding, the first stays at 8 bytes and
    every later one is stored as a 1 byte difference. How many bytes does this save?
  answer: 699993
  tolerance: 0
  unit: bytes
  reference_answer: 'Plain: 800,000 bytes. Delta: 8 + 99,999 = 100,007 bytes. The saving is 699,993 bytes.'
  difficulty: 3
- key: star-schemas-distinguish-1
  concept: star-schemas
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Design A has a table `products` with a column `category_name`. Design B has `category_id` there and a separate
    table `categories`. A report adds up sales per category name. Which is right?
  options:
  - text: A is a star, and B needs one join more
    correct: true
  - text: B is a star, since it repeats no category name
    note: Removing the repetition by a further table is what turns a star into a snowflake.
  - text: Both are stars, and both need the same joins
    note: In B the name is one table further from the sales.
  reference_answer: A star keeps each dimension in one wide table. Splitting a dimension into further tables makes it
    a snowflake, which adds a join.
  difficulty: 3
- key: star-schemas-transfer-1
  concept: star-schemas
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A cinema's fact table `sales` has one row per purchase, with `quantity` tickets at `unit_price` each. The query
    should give the money taken per month. One line is wrong. Find it and fix it.
  code: true
  lines:
  - SELECT d.month, SUM(f.unit_price)
  - FROM sales f
  - JOIN days d ON d.id = f.day_id
  - GROUP BY d.month;
  wrong: 0
  fix: SELECT d.month, SUM(f.quantity * f.unit_price)
  decoys:
  - SELECT d.month, SUM(f.quantity) * SUM(f.unit_price)
  - SELECT d.month, SUM(f.quantity)
  replies:
  - piece: SELECT d.month, SUM(f.quantity) * SUM(f.unit_price)
    note: This multiplies all tickets by all prices, which gives far too much.
  - piece: SELECT d.month, SUM(f.quantity)
    note: This counts tickets, not money.
  reference_answer: The price is per ticket, so it has to be multiplied by the quantity in each row before the rows are
    added.
  difficulty: 3
---

## Down the column, not along the rows {#column-oriented-storage}
<!-- locator: Idea 1 -->
<!-- concept: column-oriented-storage -->
<!-- level: beginner -->

You have a big printed table of prices: 1,000 rows and 30 columns. Somebody asks for the average price.

You do not read the rows from left to right. You put a finger on the column "price" and go down.

Now imagine the table cut into strips, one strip for each column. For the average you take only one strip out of the drawer. The other 29 stay there.

But one thing must be right: all strips keep the rows in the same order. The fifth price belongs to the fifth name.

A **column store** does this on disk:

- a strip is the piece of a file with one column
- the place on the strip shows which row a value belongs to

For "everything about row 5", the strips are bad. You need all 30.

<!-- level: intermediate -->

Think of the strips again. Six prices are stored by column, and positions count from 0:

- ticker: ALD, ALD, BIR, BIR, CED, CED
- day: 2, 3, 2, 3, 2, 3
- close: 20, 22, 54, 55, 80, 81
- volume: 900, 700, 300, 400, 500, 200

**Average of all closing prices.** Read one column: 312 ÷ 6 = 52. A row store would read all 24 values for this.

**Average for BIR.** Read `ticker` and find the positions 2 and 3. Read `close` at these positions: 54 and 55. The average is 54.5. This is **column-oriented storage**: the position holds a row together, and no value needs an id.

**The whole row 4.** Four places have to be read: CED, 2, 80, 500.

**A new row.** Four places have to be written.

Real files cut the table into large groups of rows first, and store the columns inside each group. For each group they note the smallest and the largest value. If a query wants prices above 60, a group with a maximum of 55 is skipped without reading it.

<!-- level: advanced -->

Parquet, a common file format, calls these groups **row groups**. Each contains one piece for each column, and each piece consists of pages. Skipping with minimum and maximum works only if similar values stand together.

Storage is half of the gain. The other half is how the engine computes. It works on a batch of values of one column at a time, not on row after row. That suits processors, which can do the same step on several values at once. It keeps positions as long as it can and puts rows together late, when most of them have been filtered out.

Do not confuse this with **wide-column** databases. In Cassandra, the cells of a row are stored near each other, inside their partition. That is much closer to a row store.

**Where the picture breaks down:** on a paper strip you can add a line at the bottom. A compressed column in a finished file cannot simply be extended or changed. So new rows are collected and written as new files, deleted rows are often only marked, and a background job merges the pieces, as in an LSM-tree.


## Saying it shorter {#column-compression}
<!-- locator: Idea 2 -->
<!-- concept: column-compression -->
<!-- level: beginner -->

You dictate a list over the telephone: "lamp, lamp, lamp, lamp, lamp, lamp, desk, desk, desk, desk". After the third lamp you say it differently: "6 times lamp, 4 times desk."

It is shorter, and nothing is lost. The listener can write down the full list.

A second trick is an agreement: "Lamp is 0, and desk is 1." From then on you say only the numbers.

Both tricks work well on a column:

- The values are of one kind, so they often repeat.
- If the rows are sorted, equal values stand side by side.

In a row, "lamp" is followed by a price, a date and a name. There is nothing to put together. So stores with columns need much less space, and less space means less to read.

<!-- level: intermediate -->

"6 times lamp" and "lamp is 0" are two real methods. Take the column `ticker`: ALD, ALD, BIR, BIR, CED, CED.

1. **Dictionary encoding.** ALD = 0, BIR = 1, CED = 2. The column becomes 0 0 1 1 2 2. Three values need only 2 bits each.
2. **Run-length encoding.** Equal neighbours become one run: 0 ×2, 1 ×2, 2 ×2.

With more days the effect grows. For 3 companies and 1,000 days, the column has 3,000 values of 3 bytes: 9,000 bytes. As runs it has 3 entries. With 1 byte for the number and 4 for the count, that is 15 bytes.

The engine can compute on this form. "How many rows has BIR?" is one look at one run.

The order of the rows decides. Sorted by day, the column is 0 1 2 0 1 2, and every run has the length 1.

For numbers that change slowly there is **delta encoding**: store the first value and then the differences. The prices 20, 22, 24 become 20, +2, +2.

<!-- level: advanced -->

Real formats combine the methods. In Parquet, a dictionary is written first for each piece of a column. The numbers follow, packed into as few bits as possible or as runs, whichever fits better. If the dictionary grows too large, the writer falls back to plain values. On top of that, a general method such as Zstandard can squeeze the pages once more.

There is a trade. General compression makes files smaller, but it must be undone before the engine can use the values. Light methods such as runs save less on some data, but the engine can work on them directly.

A table has only one sort order, and the first column gains most. The second has shorter runs, and the third often none. So it pays to put a column with few different values first, if queries filter by it.

Decimal numbers with many digits shrink badly. The same holds for random identifiers and for text that is written by people.

Never quote a ratio such as "ten times smaller" without the data.


## What happened, and what it means {#star-schemas}
<!-- locator: Idea 3 -->
<!-- concept: star-schemas -->
<!-- level: beginner -->

A shop has a box with 10,000 receipts. On each line stands: product 7, shop 2, 5 March, 2 pieces, 70 dollars.

That is short. But what is product 7? For this there is a list on the wall: product 7 is a lamp, of the kind "lighting".

So there are two kinds of paper:

- **Receipts.** Very many. Each says what happened, mostly in numbers.
- **Lists.** Few and short. They say what the numbers mean: products, shops, days.

"How much did we earn with lighting?" Look on the list which products are lighting. Then add up their receipts.

In a database the receipts are the **fact table**. The lists are **dimension tables**. Draw the facts in the middle and the lists around them, and it looks like a star.

<!-- level: intermediate -->

The receipts are facts, and the lists on the wall are dimensions. For the market data company it looks like this:

- `facts`: company 1, day 2, volume 900. Company 1, day 3, 700. Company 2, day 2, 300. Company 3, day 2, 500.
- `companies`: 1 Alder, Energy. 2 Birch, Energy. 3 Cedar, Health.
- `days`: 2 Monday, 3 Tuesday, and so on.

"Volume by sector" joins each fact to its company, groups by sector and adds up: Energy 900 + 700 + 300 = 1,900 and Health 500.

This is a **star schema**. Before you build one, say in one sentence what one row of facts is: "one company on one day". This is called the **grain**. If some rows stand for a day and others for a month, every sum is wrong.

It goes well with column storage. A fact table may have 100 columns and billions of rows, and a report reads three or four of these columns. The dimensions are small. The keys in the facts are small numbers that compress well.

<!-- level: advanced -->

**Descriptions change.** Cedar moves to another sector. Overwrite it, and all old reports change silently (type 1). Add a new row with a new key and dates of validity, and old facts keep their old meaning (type 2). Type 2 is safer for history, but "the current sector" then needs care.

**Not every number can be added up.** Volume can be summed over companies and days. A stock level can be summed over shops, but not over days. A closing price should not be summed at all: 20 dollars for Alder plus 54 for Birch means nothing. Even the average over companies says little, because one share of Alder is not comparable with one of Birch.

**Joins can multiply rows.** If a dimension has a key twice, every matching fact counts twice, with no error.

An alternative is one big table, with all descriptions copied into each fact. Column compression makes these copies cheap, and queries need no join. The cost comes when a description changes, since many rows must be rewritten. Which one is faster depends on the engine and the data, so measure it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on storage for analytics.
- [Parquet concepts](https://parquet.apache.org/docs/concepts/): row groups, column chunks and pages.
- [Parquet encodings](https://parquet.apache.org/docs/file-format/data-pages/encodings/): dictionary, run-length and delta encoding in detail.
- [Star schemas](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/) by the Kimball Group: with links to grain and slowly changing dimensions.
