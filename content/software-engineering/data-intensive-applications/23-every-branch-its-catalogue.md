---
slug: every-branch-its-catalogue
title: Every branch its own catalogue
objectives:
- Trace a search over local indexes and name its cost
- Trace a write that changes a global index
- Choose between the two from the numbers of reads and writes
concepts:
- local-secondary-indexes
- global-secondary-indexes
- choosing-a-sharded-index
exercises:
- key: local-secondary-indexes-do-1
  concept: local-secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library has 5 branches. Each branch has a catalogue of the books that stand in it, and only of these.
    One book is moved from branch 2 to branch 4. Which catalogues have to be changed?
  options:
  - text: Only that of branch 4, where the book is now
    note: Then branch 2 still lists a book that is no longer there.
  - text: Those of branches 2 and 4
    correct: true
  - text: Those of all five branches
    note: Branches 1, 3 and 5 never had a card for this book, and they do not need one now.
  reference_answer: A local index knows only its own shard. So a change concerns only the shards in which the record
    lies.
  difficulty: 1
- key: local-secondary-indexes-do-2
  concept: local-secondary-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Companies are split into 3 shards by "company number mod 3". Each shard keeps an index by sector for its
    own companies.


    Shard 0: 3 Cedar (energy), 6 Fir (retail)

    Shard 1: 1 Alder (energy), 4 Dogwood (health)

    Shard 2: 2 Birch (retail), 5 Elm (energy)


    A program looks for all energy companies.'
  text: 'The index of shard 0 returns company {{3}}.

    The index of shard 1 returns company {{1}}.

    The index of shard 2 returns company {{5}}.

    The router had to ask {{all three}} shards, though each found only one company.'
  decoys:
  - '6'
  - '2'
  - one of the
  replies:
  - piece: '6'
    gap: 1
    note: Fir is in shard 0, but it is in another sector.
  - piece: '2'
    gap: 3
    note: Birch is in shard 2, but it is in another sector.
  - piece: one of the
    gap: 4
    note: If only shard 0 had been asked, two companies would be missing.
  reference_answer: The question does not say anything about the company number. So the router cannot know which shard
    has a match, and it must ask everybody. This is called scatter and gather.
  difficulty: 2
- key: local-secondary-indexes-do-3
  concept: local-secondary-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Each shard has a local index: a table that leads from a sector to a list of company numbers. Return the
    numbers of all companies in a sector, sorted.


    Example: `search([{''energy'': [3], ''retail'': [6]}, {''energy'': [1]}], ''energy'')` returns `[1, 3]`.


    A shard without this sector has no entry for it. Three pieces in the bank are mistakes.'
  text: "def search(shards, sector):\n    found = []\n    for index in shards:\n        found = found + index.get({{sector}},\
    \ {{[]}})\n    return {{sorted(found)}}"
  decoys:
  - '''sector'''
  - None
  - found
  code: true
  replies:
  - piece: '''sector'''
    gap: 1
    note: 'This looks for the word and not for the value. `search([{''energy'': [3], ''retail'': [6]}, {''energy'':
      [1]}], ''energy'')` returns `[]`.'
  - piece: None
    gap: 2
    note: 'A list and `None` cannot be added. `search([{''energy'': [3], ''retail'': [6]}, {''energy'': [1]}], ''retail'')`
      stops with a `TypeError`.'
  - piece: found
    gap: 3
    note: 'The numbers come in the order of the shards. `search([{''energy'': [3], ''retail'': [6]}, {''energy'':
      [1]}], ''energy'')` returns `[3, 1]`.'
  reference_answer: The loop is the scattering, and the sorting at the end is a part of the gathering. A real router
    asks all shards at the same time.
  difficulty: 3
- key: local-secondary-indexes-do-4
  concept: local-secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop splits its orders by customer. Each shard has a local index by date. Which question needs only one
    shard?
  options:
  - text: Ana's orders in March
    correct: true
  - text: All orders of 3 March
    note: The customer is not named, so every shard may have some.
  - text: The 10 newest orders of the shop
    note: Each shard knows only its own newest ones.
  reference_answer: If the question names the partition key as well, the router knows the shard, and the local index
    there does the rest. So local indexes are not slow in general.
  difficulty: 3
- key: global-secondary-indexes-do-1
  concept: global-secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library with 5 branches has one shared catalogue, sorted by subject. The cards A to M are in the north
    building, the cards N to Z in the south building. A new book on travel arrives in branch 3. Who has something
    to do?
  options:
  - text: Only branch 3, where the book is put on the shelf
    note: Then the book stands on the shelf, but nobody finds it in the shared catalogue.
  - text: Branch 3 and both buildings
    note: The card for travel belongs under T. The north building has only A to M.
  - text: Branch 3 and the south building
    correct: true
  reference_answer: The book goes on the shelf in one place, and its card goes to another. Each write to a table with
    a global index makes such a journey.
  difficulty: 1
- key: global-secondary-indexes-do-2
  concept: global-secondary-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: 'Companies are split into shards by "company number mod 3". There is one global index by sector for all
    companies. It is split by the first letter of the sector and lies on two more machines:


    Index 1 (A to M): energy 1, 3, 5 and health 4

    Index 2 (N to Z): retail 2, 6


    Now company 5, Elm, changes from energy to retail.'
  text: 'The record of company 5 is changed on shard {{2}}.

    On Index 1, company 5 is taken out of the list for {{energy}}.

    On Index 2, it is added to the list for {{retail}}.

    In total, {{3}} machines had something to write.'
  decoys:
  - health
  - '1'
  - '6'
  replies:
  - piece: health
    gap: 2
    note: That list holds only company 4.
  - piece: '1'
    gap: 1
    note: 5 divided by 3 is 1. What is the remainder?
  - piece: '1'
    gap: 4
    note: Count the shard with the record and the places in the index.
  - piece: '6'
    gap: 4
    note: Only one company has changed. Which machines are concerned?
  reference_answer: One small change, three machines. And they do not finish at the same moment. In between, a search
    can find Elm in both sectors or in none.
  difficulty: 3
- key: global-secondary-indexes-do-3
  concept: global-secondary-indexes
  kind: check
  dimension: application
  format: order
  prompt: A store updates its global index a little later than the record. Company 5 changes from energy to retail.
    A program saves the change and then searches for retail companies at once. Put in order what happens if the program
    is quicker than the index.
  items:
  - The program sends the change to the shard of company 5
  - The shard saves the record and answers "saved"
  - The program searches for retail and does not find company 5
  - The change reaches the index entry for retail
  - A new search for retail finds company 5
  replies:
  - piece: The shard saves the record and answers "saved"
    before: The program sends the change to the shard of company 5
    note: What would the shard save?
  - piece: The program searches for retail and does not find company 5
    before: The shard saves the record and answers "saved"
    note: The program waits for the answer before it searches.
  - piece: The change reaches the index entry for retail
    before: The program searches for retail and does not find company 5
    note: Then the search would have found company 5.
  - piece: A new search for retail finds company 5
    before: The change reaches the index entry for retail
    note: The search looks only at the index.
  reference_answer: 'You know this pattern from followers: the index is a copy that is a little behind. In DynamoDB,
    global secondary indexes work like this.'
  difficulty: 3
- key: global-secondary-indexes-do-4
  concept: global-secondary-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A team wants a global index that is never behind: when "saved" is reported, the record and all its index
    entries must be changed. The record and the entries are on different machines. What is the price?'
  options:
  - text: Each write needs an agreement between several machines
    correct: true
  - text: Each search has to ask all the shards again
    note: A search still finds everything in one place of the index.
  - text: The index can no longer be split and has to fit on one machine
    note: It can be split. But the machines have to act together.
  reference_answer: Such writes are slower, and they fail if one of the machines is out of reach. Spanner and CockroachDB
    accept this price. Other stores let the index be a little behind.
  difficulty: 3
- key: choosing-a-sharded-index-do-1
  concept: choosing-a-sharded-index
  kind: check
  dimension: comprehension
  format: choice
  prompt: A library has 5 branches. Hundreds of times a day, visitors search by subject. But each visitor wants only
    books that stand in their own branch. Many new books arrive as well. Which catalogue fits?
  options:
  - text: One shared catalogue, since there are so many searches
    note: It lists the books of all five branches, and each new card has to travel. The visitors need the books of
      one branch only.
  - text: One for each branch, since one place can answer
    correct: true
  - text: Both kinds together, so that every search is quick
    note: Then each new book needs two cards. The searches in one branch are quick without the shared catalogue.
  reference_answer: Many searches speak for a shared catalogue only if they concern all branches. Here each search
    already says where to look, so the local index is enough.
  difficulty: 1
- key: choosing-a-sharded-index-do-2
  concept: choosing-a-sharded-index
  kind: check
  dimension: application
  format: blanks
  prompt: A store has 8 shards. Per second there are 900 writes and 50 searches by sector. Count one unit of work
    each time a machine has to do something. In this example, a search with a local index asks all 8 shards, and a
    search with a global index asks one part of it. A write with a global index costs one unit for the record and
    one for the index entry. With a local index, both together cost one unit, since they are on one machine.
  text: 'Local index: the searches cost 50 × 8 = {{400}} units. With the writes, that is {{1,300}} units.

    Global index: the writes cost 900 × 2 = {{1,800}} units. With the searches, that is {{1,850}} units.

    In this case, the {{local}} index makes less work.'
  decoys:
  - '450'
  - '950'
  - global
  replies:
  - piece: '450'
    gap: 1
    note: 50 searches at 8 shards each. Multiply.
  - piece: '950'
    gap: 2
    note: That counts each search only once. But 8 shards work on it.
  - piece: '950'
    gap: 4
    note: That leaves out the entries in the index.
  - piece: global
    gap: 5
    note: Compare the two totals.
  reference_answer: 'With 900 searches and 50 writes, it would be the other way round: 900 × 8 + 50 = 7,250 against
    50 × 2 + 900 = 1,000. The model is rough, but it shows on which numbers the choice depends.'
  difficulty: 4
- key: choosing-a-sharded-index-do-3
  concept: choosing-a-sharded-index
  kind: check
  dimension: application
  format: sort
  prompt: Data is split over 50 shards. Which index fits better in each case?
  groups:
    Local index:
    - Search the messages of one user, split by user
    - Very many writes, and one search per hour by a night report
    Global index:
    - Find a customer by email, thousands of times per second
    - Products seldom change, and everybody filters by brand
  replies:
  - piece: Search the messages of one user, split by user
    note: The user is known. How many shards does the search need?
  - piece: Very many writes, and one search per hour by a night report
    note: The report may ask 50 shards. What would each write cost otherwise?
  - piece: Find a customer by email, thousands of times per second
    note: With a local index, each of these searches would ask 50 shards.
  - piece: Products seldom change, and everybody filters by brand
    note: The dear part of this index is the writing. How often does it happen here?
  reference_answer: Two questions settle most cases. Does the search name the partition key? And what is more frequent,
    searches or changes?
  difficulty: 3
- key: choosing-a-sharded-index-do-4
  concept: choosing-a-sharded-index
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A search asks 100 shards at the same time and needs all the answers. Each shard is quick 99 times out of
    100 and slow once. The developer says: "Only 1% of the searches will be slow." What do you reply?'
  options:
  - text: Even fewer, since the 100 shards share the work of each search
    note: They share the work, but the search has to wait for the last one.
  - text: Exactly 1%, since all of the shards are asked at the same time
    note: Asking at the same time saves time. But the slowest of 100 decides.
  - text: Far more, since one slow shard is enough to delay a search
    correct: true
  reference_answer: All 100 are quick with a probability of 0.99 multiplied by itself 100 times, which is 0.37. So
    about 63% of the searches meet at least one slow shard, if the shards are slow independently of each other.
  difficulty: 4
- key: local-secondary-indexes-recall-1
  concept: local-secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a local secondary index cover?
  options:
  - text: All records of the table, on one single machine
    note: Then it would be one index for all, and a bottleneck.
  - text: The most popular records of all of the shards
    note: Popularity plays no part.
  - text: The records of its own shard, and no others
    correct: true
  reference_answer: The index stands beside its data. Another name for it is document-partitioned index.
  difficulty: 1
- key: local-secondary-indexes-recall-2
  concept: local-secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is a write cheap with local indexes?
  options:
  - text: The index is brought up to date only once a day, at night
    note: It is changed together with the record.
  - text: The record and its index entries are on the same shard
    correct: true
  - text: The index entry is written only when somebody searches
    note: Then the first search would find nothing.
  reference_answer: One machine can change both in one transaction. No other shard hears of it.
  difficulty: 1
- key: local-secondary-indexes-solve-1
  concept: local-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A shop has 20 shards, split by customer. A page shows the 10 newest orders of the whole shop. The router
    does not know where they are, so it asks each shard for its own 10 newest. How many orders does the router receive
    in all before it chooses 10?
  answer: 200
  tolerance: 0
  unit: orders
  reference_answer: '20 × 10 = 200, and 190 of them are thrown away. Fewer than 10 from each shard would not be safe:
    all 10 newest orders could be on one shard.'
  difficulty: 3
- key: local-secondary-indexes-solve-2
  concept: local-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes the search for red lamps in a shop. Products are split by product number, and each
    shard has a local index by colour. Find the mistake and fix it.
  lines:
  - The router receives the search for "red".
  - It computes the shard from the hash of "red".
  - It joins the answers.
  - It sorts the products by price.
  wrong: 1
  fix: It sends the search to all shards.
  decoys:
  - It sends the search to the shard with the most products.
  - It sends the search to one shard after another until one finds something.
  replies:
  - piece: It sends the search to the shard with the most products.
    note: Red lamps on the other shards would be missing.
  - piece: It sends the search to one shard after another until one finds something.
    note: The first hit is not the whole answer.
  reference_answer: The products were placed by their number. The colour says nothing about the place. Only an index
    that is itself split by colour could be asked in this way.
  difficulty: 3
- key: local-secondary-indexes-solve-3
  concept: local-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A company splits its 60 million customers into 12 shards by customer number. Each shard has a local index
    by town. Type the missing numbers.
  typed: true
  accept:
  - - all 12
    - All 12
    - ALL 12
    - twelve
    - Twelve
    - TWELVE
  - - a single
    - A single
    - A SINGLE
    - only one
    - Only one
    - ONLY ONE
    - one
    - One
    - ONE
  - - eleven
    - Eleven
    - ELEVEN
  text: 'A search for all customers in Lyon has to ask {{12}} shards.

    When one new customer is saved, the index of {{1}} shard is changed.

    If one shard does not answer, the list for Lyon is not complete, although the other {{11}} shards have answered.'
  decoys:
  - '60'
  - '0'
  - '2'
  replies:
  - piece: '60'
    gap: 1
    note: That is the number of customers, in millions.
  - piece: '0'
    gap: 2
    note: The new customer has a town, so there is a new entry somewhere.
  - piece: '2'
    gap: 2
    note: The record and its entry are in the same place.
  - piece: '12'
    gap: 2
    note: All shards are asked in a search. Where is the new customer stored?
  reference_answer: Reading is spread over all shards, writing stays on one. The search is only as quick, and as reliable,
    as the weakest of the twelve.
  difficulty: 2
- key: global-secondary-indexes-recall-1
  concept: global-secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: By what is a global secondary index split over machines?
  options:
  - text: By the key of the record, just like the records themselves
    note: That is a local index.
  - text: By the value that you search for, such as the sector
    correct: true
  - text: It is not split, and one machine holds all of it
    note: That machine would soon be too small and too busy.
  reference_answer: So all entries for "energy" lie together, wherever their companies are stored. Another name is
    term-partitioned index.
  difficulty: 1
- key: global-secondary-indexes-recall-2
  concept: global-secondary-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: Records are split over many shards, and there is an index on another column. Which statement fits which
    kind of index?
  groups:
    Local index:
    - An entry lies beside its record
    - A search by this column asks every shard
    Global index:
    - An entry and its record may be on two machines
    - A search by this column asks one part of the index
  replies:
  - piece: An entry lies beside its record
    note: Each shard looks after its own records.
  - piece: A search by this column asks every shard
    note: No shard knows the records of the others.
  - piece: An entry and its record may be on two machines
    note: The entry is placed by its value and the record by its key.
  - piece: A search by this column asks one part of the index
    note: All entries with the same value lie together.
  reference_answer: One makes writing easy, the other makes searching easy.
  difficulty: 1
- key: global-secondary-indexes-solve-1
  concept: global-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In DynamoDB, a program saves an order with the status "paid". Right after that, it asks a global secondary
    index for all paid orders, and the new one is missing. The table itself has the order. What is the explanation?
  options:
  - text: The index is brought up to date a little after the table
    correct: true
  - text: The order was lost and has to be saved once again
    note: The table has it. Saving it again would only repeat the work.
  - text: A global index shows only the orders of one single shard
    note: That would be a local view. This one covers the whole table.
  reference_answer: According to its documentation, this usually takes a fraction of a second, and it can take longer.
    If you need the order at once, read it from the table by its key. The query of a global index cannot be made strongly
    consistent.
  difficulty: 3
- key: global-secondary-indexes-solve-2
  concept: global-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A shop splits its products by product number. A global index by colour lies on other machines: colours
    A to M on machine X, colours N to Z on machine Y. Product 77 is blue and is repainted red. Type the missing parts.'
  typed: true
  accept:
  - - y
    - machine Y
    - Machine Y
    - machine y
    - MACHINE Y
  - - x
    - machine X
    - Machine X
    - machine x
    - MACHINE X
  - - three
    - Three
    - THREE
  text: 'A search for red products asks machine {{Y}} of the index.

    For product 77, the entry on machine {{X}} has to go.

    Together with the product itself, {{3}} machines have something to write.'
  decoys:
  - '2'
  - '77'
  replies:
  - piece: X
    gap: 1
    note: X has the colours from A to M. Red begins with R.
  - piece: Y
    gap: 2
    note: Which colour is no longer right? Where does it stand?
  - piece: '2'
    gap: 3
    note: You have counted the index. Where is the product itself?
  - piece: '77'
    gap: 3
    note: That is the number of the product.
  reference_answer: 'A change of an indexed column means two changes in the index: the old entry goes, and a new one
    comes.'
  difficulty: 3
- key: global-secondary-indexes-solve-3
  concept: global-secondary-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A store has 30 million companies and a global index by country, split by country name. Half of all companies
    are in one country, and most searches ask for this one. What happens to the index?
  options:
  - text: Its parts are equally busy, since they were split by a clear rule
    note: A clear rule is not an even one. Look at the numbers of companies.
  - text: The shards with the companies become uneven
    note: They are split by company number. The country does not matter there.
  - text: One part of it becomes a hot spot
    correct: true
  reference_answer: A global index is split data, so it has the troubles of split data. A column with few different
    values, or with one very common value, is a bad choice.
  difficulty: 4
- key: choosing-a-sharded-index-recall-1
  concept: choosing-a-sharded-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which two numbers matter most when you choose between a local and a global index?
  options:
  - text: How often you search by this column and how often you write
    correct: true
  - text: How long the names of the columns are and how many there are
    note: They hardly change the work.
  - text: How many users have an account and in which countries they live
    note: The index does not care who asks. What do they do?
  reference_answer: Local indexes make searches dear, global ones make writes dear. So the more frequent action should
    be the cheap one.
  difficulty: 1
- key: choosing-a-sharded-index-recall-2
  concept: choosing-a-sharded-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a search over many shards get slower in its worst cases as shards are added?
  options:
  - text: Each shard has more records to look through
    note: It has fewer, since the data is spread over more shards.
  - text: It waits for the slowest of all the answers
    correct: true
  - text: The router asks the shards one after another
    note: It can ask them all at once. The last answer still decides.
  reference_answer: With more shards, it becomes more likely that at least one of them is slow just now.
  difficulty: 1
- key: choosing-a-sharded-index-solve-1
  concept: choosing-a-sharded-index
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search asks 20 shards at the same time and waits for all of them. Each shard is slow in 1% of the cases,
    independently of the others. In what percentage of the searches is at least one shard slow? Round to a whole number.
    (0.99 multiplied by itself 20 times is 0.818.)
  answer: 18
  tolerance: 0.5
  unit: '%'
  reference_answer: 1 - 0.818 = 0.182, so about 18%. What is rare for one shard is common for a search over many.
  difficulty: 3
- key: choosing-a-sharded-index-solve-2
  concept: choosing-a-sharded-index
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An online shop splits its orders by customer, over 40 shards. Nearly all pages show the orders of one customer.
    Once an hour, the warehouse asks for all orders with the status "open". The status of each order changes five
    times. What do you suggest for the status?
  options:
  - text: A local index, since the search over all shards is rare
    correct: true
  - text: A global index by status, since the warehouse must be served by one machine
    note: Each of the five changes of every order would then move an entry in the index, for one search an hour.
  - text: Split the orders by status, so that all open ones are together
    note: Then an order moves to another shard with each change, and the customers' pages must ask everywhere.
  reference_answer: The frequent questions name the customer and need one shard. The rare one may ask all 40. And
    a status with few values would make hot spots in a global index.
  difficulty: 4
- key: choosing-a-sharded-index-solve-3
  concept: choosing-a-sharded-index
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team notes its reasons for a global index by email address. One line is not true. Find it and fix it.
  lines:
  - Customers are split by customer number over 30 shards.
  - People log in with their email address, all day long.
  - A log-in asks one part of the index and then one shard.
  - A changed address is written on one machine only.
  wrong: 3
  fix: A changed address is written on up to three machines.
  decoys:
  - A changed address is written on all 30 shards.
  - A changed address is written nowhere until the next log-in.
  replies:
  - piece: A changed address is written on all 30 shards.
    note: The customer is on one shard, and the entry is in one place of the index.
  - piece: A changed address is written nowhere until the next log-in.
    note: Then the next log-in with the new address would find nobody.
  reference_answer: 'The record, the old entry and the new entry can be in three places. That is acceptable here:
    people log in all day, and they change their address perhaps once in years.'
  difficulty: 3
- key: choosing-a-sharded-index-solve-4
  concept: choosing-a-sharded-index
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A store has 10 shards. Per second there are 20 writes and 300 searches by town. A search with a local index
    asks all shards. A search with a global index asks one part of the index. Each write concerns one record and,
    with a global index, one more place. Count each request to a machine as 1. Type the missing parts.
  typed: true
  accept:
  - - '3000'
    - 3 000
  - []
  - []
  - - Global
    - GLOBAL
    - global secondary
    - Global secondary
    - GLOBAL SECONDARY
    - term-partitioned
    - Term-partitioned
    - TERM-PARTITIONED
  text: 'Local index: {{3,000}} requests for the searches and 20 for the writes.

    Global index: {{300}} requests for the searches and {{40}} for the writes.

    Here, the {{global}} index makes less work.'
  decoys:
  - '310'
  - '20'
  - local
  replies:
  - piece: '310'
    gap: 1
    note: Multiply the searches by the number of shards.
  - piece: '20'
    gap: 3
    note: Each write also changes an entry in another place.
  - piece: local
    gap: 4
    note: Add up both lines and compare.
  - piece: '300'
    gap: 1
    note: Each search goes to all 10 shards.
  reference_answer: '3,020 against 340. Many searches and few writes: this is where a global index pays.'
  difficulty: 3
- key: global-secondary-indexes-connect-1
  concept: global-secondary-indexes
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A global index by sector is brought up to date a little after the record. In the first lesson of this pathway,
    you learned to separate systems of record from derived data. What is the index, and what follows from it?
  options:
  - text: 'A system of record: if it differs from the records, the index is right'
    note: The sector of a company is decided in its record. The index repeats it.
  - text: 'A backup: if a shard is lost, its records can be read from the index'
    note: The index has only the sector and the number, not the whole record.
  - text: 'Derived data: if it is damaged, build it anew from the records'
    correct: true
  reference_answer: It is a copy of a part of the data in another order. So it may lag, it can be rebuilt, and in
    a dispute the record wins.
  difficulty: 3
- key: choosing-a-sharded-index-connect-1
  concept: choosing-a-sharded-index
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A search with a local index has a median of 8 ms and a p99 of 400 ms. Each single shard has a median of
    5 ms, and only 1 in 100 of its answers takes 400 ms. There are 40 shards. Which step attacks the cause?
  options:
  - text: Give the router a faster network card
    note: Its own work takes a few milliseconds. What is it waiting for?
  - text: Let the search ask fewer shards
    correct: true
  - text: Split the data further, into 80 shards
    note: Then it is even more likely that one of them is slow.
  reference_answer: With 40 shards, about a third of the searches meet a slow one. A global index asks one part. Or
    a better partition key puts the matching records together. It also helps to find out why single shards are sometimes
    slow.
  difficulty: 4
- key: local-secondary-indexes-distinguish-1
  concept: local-secondary-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Orders are split by customer number. Each shard has a local index by product. Which searches can go to one shard,
    and which must ask every shard?
  groups:
    One shard:
    - All orders of customer 17
    - Customer 17's orders of product 9
    Every shard:
    - Who bought product 9
    - How often product 4 was ordered today
  replies:
  - piece: All orders of customer 17
    note: The customer number names the shard.
  - piece: Customer 17's orders of product 9
    note: The customer picks the shard, and its index finds the product.
  - piece: Who bought product 9
    note: Buyers of one product are on any shard.
  - piece: How often product 4 was ordered today
    note: The product says nothing about the customer.
  reference_answer: The partition key says which shard. A local index only helps each shard to search inside itself.
  difficulty: 3
- key: local-secondary-indexes-transfer-1
  concept: local-secondary-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A shop''s products are split over 8 shards, each with a local index by price. The site shows page 3 of the
    cheapest lamps: places 21 to 30. No shard knows how the others compare, and each sends all it might need to. How many
    lamps does the router receive? Every shard has plenty.'
  answer: 240
  tolerance: 0
  unit: lamps
  reference_answer: All 30 cheapest could be on one shard, so each shard sends its own 30. 8 × 30 = 240, of which 10 are
    shown.
  difficulty: 3
- key: global-secondary-indexes-distinguish-1
  concept: global-secondary-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Users are split by user number. Login searches by email and asks every shard. A colleague proposes to give each
    shard a follower, "so that there is a second way to look users up". What would change?
  options:
  - text: Each search still has to ask every shard
    correct: true
  - text: A search by email now asks only one follower
    note: Each follower holds the users of its own shard, chosen by number.
  - text: The followers together form a global index
    note: A global index is split by email. These copies are still split by number.
  reference_answer: A follower is the same data in the same split. A global index is another arrangement, split by the
    value that you search for.
  difficulty: 3
- key: global-secondary-indexes-transfer-1
  concept: global-secondary-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'Products are split by product number. A global index by colour has two parts. This function lists the machines
    that a repaint must write to: the product''s shard and the index. Find the wrong line and fix it.'
  code: true
  lines:
  - 'def part(c):'
  - '    return ''i1'' if c < ''n'' else ''i2'''
  - 'def writes(shard, old, new):'
  - '    return {shard, part(new)}'
  wrong: 3
  fix: '    return {shard, part(old), part(new)}'
  decoys:
  - '    return {shard, part(old)}'
  - '    return {part(old), part(new)}'
  - '    return {shard, part(old), part(old)}'
  replies:
  - piece: '    return {shard, part(old)}'
    note: For blue to red this gives the shard and `i1`. The entry for red is never added.
  - piece: '    return {part(old), part(new)}'
    note: The product itself is not repainted.
  - piece: '    return {shard, part(old), part(old)}'
    note: The old colour is named twice, so the entry for the new one is never added.
  reference_answer: The entry has to leave the list of the old colour and join that of the new one, and the two lists
    can be on different machines.
  difficulty: 3
- key: choosing-a-sharded-index-distinguish-1
  concept: choosing-a-sharded-index
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A store has 16 shards and 600 writes per second. With a local index, a search costs 16 units and a write 1.
    With a global index, a search costs 1 unit and a write 2. At how many searches per second do the two cost the same?
  answer: 40
  tolerance: 0
  unit: searches per second
  reference_answer: Local costs 16s + 600, global costs s + 1,200. They are equal when 15s = 600, so s = 40. Above that,
    the global index does less work.
  difficulty: 3
- key: choosing-a-sharded-index-transfer-1
  concept: choosing-a-sharded-index
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Accounts are split by account number over 20 shards. No two accounts may ever have the same email, even when
    two people sign up at once. Which design lets the database refuse the second one?
  options:
  - text: A unique global index on email, written with the account
    correct: true
  - text: A unique local index on email, kept inside every single shard
    note: The two accounts can land on two shards, and each sees only its own.
  - text: A global index on email, filled a few seconds later
    note: Both accounts are confirmed before either entry is there.
  reference_answer: Both sign-ups must meet in one place before either is confirmed. The email decides that place, and
    it must be up to date.
  difficulty: 3
---

## Each branch keeps its own {#local-secondary-indexes}
<!-- locator: Idea 1 -->
<!-- concept: local-secondary-indexes -->
<!-- level: beginner -->

A library has five branches. Each has a catalogue by subject, but only for its own books.

A new book on gardening arrives in branch 2. The clerk puts it on the shelf and writes a card for the catalogue of branch 2. Done. Nobody else has to know.

Now you want *all* books on gardening. Branch 2 can tell you only about branch 2. So you call all five and put the answers together. If one branch does not pick up, your list is not complete.

In a database:

- The branches are **shards**.
- The catalogue is an **index** on another column than the one by which the data was split.
- A catalogue for the own books only is a **local** index.

Writing is easy, because all happens in one place. Searching is a tour of all the branches.

Unless you already know the branch. Then one call is enough.

<!-- level: intermediate -->

Each branch with a catalogue of its own is a shard with a **local secondary index**. Companies are split by number mod 3:

- Shard 0: 3 Cedar (energy), 6 Fir (retail)
- Shard 1: 1 Alder (energy), 4 Dogwood (health)
- Shard 2: 2 Birch (retail), 5 Elm (energy)

Each shard has an index by sector. That of shard 0 says: energy 3, retail 6.

**A write.** Company 7 is new, in the health sector. 7 mod 3 = 1, so shard 1 stores the record and adds 7 to its own list for health. One machine, one transaction.

**A search for energy.** The sector says nothing about the number. So the router asks all three shards, gets 3, 1 and 5, and joins them. This is called **scatter and gather**.

**A search that names the key.** "Is company 5 in the energy sector?" goes to shard 2 only.

If the page shows the 10 newest of something, each shard has to send its own 10 newest. With 20 shards, 200 records arrive, and 190 are thrown away.

<!-- level: advanced -->

**Who works like this?** In MongoDB, each shard has indexes for its own documents. A query without the shard key goes to all shards. In Elasticsearch, each shard is a complete small search index, and a search asks one copy of every shard, unless a routing value is given. In Cassandra, a secondary index covers the data of its own node.

**DynamoDB uses the word in a narrower sense.** A *local secondary index* there has the same partition key as the table and another sort key. Each query must name the partition key. So it never asks all partitions.

**Uniqueness.** A local index cannot guarantee that an email address exists only once, if the data is split by customer number. Each shard sees only itself. MongoDB therefore allows unique indexes on sharded collections only if they contain the shard key as their first part, with an exception for the field `_id`.

**Throughput.** Each search costs work on every shard. If you double the shards, each search causes twice as many requests. So more machines do not give you more searches of this kind, only smaller parts for each.


## One catalogue for all {#global-secondary-indexes}
<!-- locator: Idea 2 -->
<!-- concept: global-secondary-indexes -->
<!-- level: beginner -->

The five branches agree on **one shared catalogue**. It is sorted by subject. The cards A to M are in the north building, N to Z in the south building.

You look for gardening. G is in the north. One visit, and you have the books of all branches.

Now branch 2 gets a new book on gardening. The clerk puts it on the shelf. But the card has to go to the north building. That takes time. Until it arrives, nobody finds the book in the catalogue, although it stands on the shelf.

And if a book moves from "gardening" to "travel", one card has to go in the north and another has to be added in the south.

In a database, this is a **global** index. It covers all shards, and it is split itself, by the word that you search for.

Searching is short. Writing becomes a journey.

<!-- level: intermediate -->

The shared catalogue in two buildings is a **global secondary index**. It covers the companies of all shards, and it is split by the sector:

- Index 1 (A to M): energy 1, 3, 5 and health 4
- Index 2 (N to Z): retail 2, 6

**A search for energy** goes to Index 1 and gets 1, 3 and 5. If more than the numbers is needed, the records are then fetched from their shards.

**A write.** Elm, number 5, changes from energy to retail:

1. Shard 2 changes the record.
2. Index 1 takes 5 out of the list for energy.
3. Index 2 adds 5 to the list for retail.

Three machines for one small change. There are two ways to do it:

- **Together.** "Saved" is reported when all three are done. This needs a transaction over several machines.
- **One after the other.** The record is saved, and the index follows a little later. Writes stay quick, but a search right after the write can miss Elm or find it in the old sector.

<!-- level: advanced -->

**Two camps.** In DynamoDB, a global secondary index follows the table a little later. Its queries cannot be made strongly consistent. If the index has too little write capacity, writes to the *table* are slowed down as well. Spanner and CockroachDB change the index in the same transaction as the record. They pay with an agreement between machines for each such write.

**Two conditions at once.** "Energy and in Norway" needs two lists, perhaps from two machines. To intersect them, one long list has to travel. An index on both columns together avoids this, but only for this pair.

**Hot entries.** If half of the companies share one value, the list for this value is huge, and it is on one machine unless the system can split it. This is the hot spot of the last lessons again.

**Where the picture breaks down:** a missing card in a library annoys one reader. A late index entry can mislead a *program* that decides something. If a program checks "is this email address still free?" in an index that is behind, two customers can get the same one.


## Which catalogue fits? {#choosing-a-sharded-index}
<!-- locator: Idea 3 -->
<!-- concept: choosing-a-sharded-index -->
<!-- level: beginner -->

The library can have one catalogue for all, or one for each branch. Which is better depends on what happens more often.

**Many new books, few searches.** Then each branch should have its own. Adding a book is quick. Twice a week, somebody has to call all five branches. That is fine.

**Many searches, few new books.** Then one shared catalogue is better. Adding a book is slow, but that is rare. Hundreds of visitors find all books in one place.

There is one more point. If you call five branches at the same time, you still have to wait for the slowest one. With a hundred branches, there is nearly always one in which nobody picks up at once.

In a database, count two things: how often you search by this column, and how often you write.

And ask a third question. Does the search already say in which shard to look? Then the local index is fine in any case.

<!-- level: intermediate -->

The choice of a catalogue can be computed. Take 8 shards, 900 writes and 50 searches per second. Count each piece of work for one machine as 1.

- **Local:** 50 × 8 = 400 for searches, and 900 for writes. Total **1,300**.
- **Global:** 50 for searches, and 900 × 2 = 1,800 for writes. Total **1,850**.

Here the local index wins. With 50 writes and 900 searches, it is 7,250 against 1,000, and the global index wins clearly.

**The total is not everything.** A search over all shards waits for the slowest one. If each shard is slow in 1% of the cases, independently of the others:

- 1 shard: 1% of the searches are slow
- 20 shards: 18%
- 100 shards: 63%

So the rare slow answer of one shard becomes the normal case for the whole search.

Three questions, in this order:

1. Does the search name the partition key? Then local.
2. What is more frequent, searching or writing?
3. May the search result be a little old? If not, a global index needs costly writes.

<!-- level: advanced -->

**The model is rough.** A change that does not touch the indexed column costs nothing extra in either design. A changed value can touch two places in a global index. Measure before you decide.

**Against slow shards.** If a shard does not answer in time, some systems ask a second copy of it as well and take the first answer. Some show an incomplete result and say so.

**A third way.** The change log of the database can feed a separate search system. Then the main database keeps its writes simple. The search system is a little behind.

**It can also be the wrong key.** If nearly all searches use the sector and hardly any use the number, perhaps the data should be split by another key, or a second copy should be kept in another order.

**Independence is an assumption.** If all shards are slow at the same time, for example because of the network, the 63% is wrong. Then nearly all searches are quick, and sometimes all are slow.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on sharding and secondary indexes.
- [Global secondary indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html) in DynamoDB: how an index follows its table.
- [Targeted and broadcast operations](https://www.mongodb.com/docs/manual/core/sharded-cluster-query-router/) in MongoDB: which queries reach one shard and which reach all.
- [The tail at scale](https://research.google/pubs/the-tail-at-scale/): why rare slow answers matter in large systems.
