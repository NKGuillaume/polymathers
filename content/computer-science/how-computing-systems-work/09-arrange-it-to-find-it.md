---
slug: arrange-it-to-find-it
title: Arrange it to find it
objectives:
- 'Choose an arrangement by the question: place, exact key or range'
- Say which questions an arrangement makes slow
- Count how many searches make sorting worth it
concepts:
- arrange-for-the-question
- sort-now-or-scan
exercises:
- key: arrange-for-the-question-do-1
  concept: arrange-for-the-question
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A dictionary leads from names to phone numbers. Now somebody asks: "Who has a number that begins with
    0171?" What does the program have to do?'
  options:
  - text: Go straight to the right entry
    note: The key of this dictionary is the name. The question gives a part of the number.
  - text: Look at every entry
    correct: true
  - text: Look at the middle and halve
    note: This needs entries in order of the phone number.
  reference_answer: A dictionary is quick only if you know the exact key. For any other question, it is an unsorted
    heap.
  difficulty: 1
- key: arrange-for-the-question-do-2
  concept: arrange-for-the-question
  kind: check
  dimension: application
  format: sort
  prompt: Which arrangement answers the question quickly?
  groups:
    By place:
    - Who is the 5th runner at the start?
    - What is in locker 12?
    By exact key:
    - Whose car has the plate AB 1234?
    - Which email address has the user ana7?
    In order:
    - Which orders came from 3 to 9 May?
    - Which flats cost 500 to 700 euros?
  replies:
  - piece: Who is the 5th runner at the start?
    note: You know the position.
  - piece: What is in locker 12?
    note: The lockers are numbered in a row.
  - piece: Whose car has the plate AB 1234?
    note: You know the whole plate, and you want one entry.
  - piece: Which email address has the user ana7?
    note: You know the exact user name.
  - piece: Which orders came from 3 to 9 May?
    note: This asks for a range. In order of the date, they lie next to each other.
  - piece: Which flats cost 500 to 700 euros?
    note: A range again, this time of prices.
  reference_answer: 'Look at what the question gives you: a position, a whole key, or two ends of a range.'
  difficulty: 2
- key: arrange-for-the-question-do-3
  concept: arrange-for-the-question
  kind: check
  dimension: application
  format: blanks
  prompt: The list `prices` is sorted. The function returns all prices from `low` to `high`, both included. It stops
    as soon as no more can come. For example, `between([3, 5, 8, 12], 5, 9)` returns `[5, 8]`.
  text: "def between(prices, low, high):\n    found = []\n    for price in prices:\n        if price > high:\n \
    \           {{break}}\n        if {{price >= low}}:\n            found.append(price)\n    return found"
  decoys:
  - return []
  - price > low
  replies:
  - piece: return []
    gap: 1
    note: 'Then everything found so far is thrown away: `between([3, 5, 8, 12], 5, 9)` returns `[]`.'
  - piece: price > low
    gap: 2
    note: 'The lower end belongs to the range too: `between([3, 5, 8, 12], 5, 9)` returns `[8]`.'
  code: true
  reference_answer: In a sorted list, all the prices of a range lie next to each other. After the first one that
    is too high, you can stop.
  difficulty: 3
- key: sort-now-or-scan-do-1
  concept: sort-now-or-scan
  kind: check
  dimension: comprehension
  format: numeric
  prompt: A drawer holds 600 letters in no order. A search looks at half of them on average. How many looks do 4
    searches take together?
  answer: 1200
  reference_answer: One search takes 300 looks on average, and nothing is remembered from one search to the next.
    4 x 300 = 1,200.
  difficulty: 1
  tolerance: 0
- key: sort-now-or-scan-do-2
  concept: sort-now-or-scan
  kind: check
  dimension: application
  format: blanks
  prompt: A list has 2,000 entries. A scan takes 1,000 looks on average. Sorting the list takes 22,000 steps, and
    after that a search takes 11 looks.
  text: 'With 10 searches, scanning takes {{10,000}} looks. Sorting first takes 22,110 in total, so {{scanning}}
    is better.


    With 30 searches, scanning takes 30,000 looks. Sorting first takes {{22,330}} in total.'
  decoys:
  - sorting
  - '330'
  replies:
  - piece: sorting
    gap: 2
    note: Compare 10,000 with 22,110. The sorting has not been paid back yet.
  - piece: '330'
    gap: 3
    note: These are only the 30 searches. The list had to be sorted first.
  - piece: 22,330
    gap: 1
    note: 10 searches with 1,000 looks each. Nothing is sorted here.
  reference_answer: Between 10 and 30 searches, the better way changes. So you have to know how many searches there
    will be.
  difficulty: 2
- key: sort-now-or-scan-do-3
  concept: sort-now-or-scan
  kind: check
  dimension: application
  format: sort
  prompt: Is it better to sort first, or just to scan?
  groups:
    Sort first:
    - A price list, searched all day, changed yearly
    - A phone book for a whole town
    Just scan:
    - A list that is searched once, then deleted
    - A log with 1,000 new lines for each search
  replies:
  - piece: A price list, searched all day, changed yearly
    note: Many searches share the work of one sorting.
  - piece: A phone book for a whole town
    note: It is printed once and searched by thousands.
  - piece: A list that is searched once, then deleted
    note: The sorting would never be paid back.
  - piece: A log with 1,000 new lines for each search
    note: The new lines would have to be put in order all the time.
  reference_answer: Count the searches for each time the data have to be put in order.
  difficulty: 2
- key: arrange-for-the-question-recall-1
  concept: arrange-for-the-question
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Three ways to arrange data. Type the two missing words.
  text: For "all from 10 to 20", the data should be {{sorted}}. For one exact name, a {{dictionary}} leads straight
    to the entry.
  decoys:
  - copied
  - loop
  replies:
  - piece: copied
    gap: 1
    note: A copy has the same arrangement as the original.
  - piece: loop
    gap: 2
    note: A loop would look at one entry after the other.
  typed: true
  accept:
  - - Sorted
    - SORTED
    - in order
    - In order
    - ordered
    - Ordered
    - ORDERED
    - in sorted order
    - In sorted order
    - sorted by number
    - Sorted by number
    - sorted by size
    - Sorted by size
  - - Dictionary
    - DICTIONARY
    - dict
    - Dict
    - DICT
    - hash table
    - Hash table
    - hashtable
    - Hashtable
    - HASHTABLE
    - hash map
    - Hash map
    - hashmap
    - Hashmap
    - HASHMAP
    - table
    - Table
    - TABLE
    - map
    - Map
    - MAP
    - python dictionary
    - Python dictionary
  reference_answer: In order, a range lies next to each other. With an exact key, no search is needed.
  difficulty: 1
- key: arrange-for-the-question-recall-2
  concept: arrange-for-the-question
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should decide how data are arranged?
  options:
  - text: How large each entry is
    note: The size says how much room is needed, but not how an entry is found.
  - text: In which order the entries came in
    note: This is the easiest way to store them. It helps only if somebody asks for the newest.
  - text: Which question is asked most often
    correct: true
  reference_answer: Each arrangement is quick for one kind of question. So start from the questions.
  difficulty: 1
- key: arrange-for-the-question-apply-1
  concept: arrange-for-the-question
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: 'A parking firm stores each payment. All day long, its app asks: "Has the car AB 1234 paid?" Once a month,
    somebody wants a list of all payments between two dates. Which arrangement should come first?'
  options:
  - text: 'Exact key: the number plate'
    correct: true
  - text: 'In order: the date of payment'
    note: This is good for the monthly list. The question that is asked all day would have to look at every payment.
  - text: 'Place: a row in which each payment gets the next number'
    note: Nobody asks for "payment number 5,017".
  reference_answer: The frequent question gives an exact plate. The monthly list can take a little longer, or get
    a second list in order of the date.
  difficulty: 2
- key: arrange-for-the-question-distinguish-1
  concept: arrange-for-the-question
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A dictionary and a sorted list both find one exact entry quickly. The appointments of a dentist are stored
    in a dictionary, with the exact time as the key, such as "14:30". Which question is slow?
  options:
  - text: Is there an appointment at 14:30 today?
    note: The question gives the exact key.
  - text: Who comes at 09:00?
    note: The question gives the exact key.
  - text: What is the next appointment after 14:10?
    correct: true
  reference_answer: '"14:10" is not a key, and a dictionary does not know which key comes next. A list in order
    of the time does.'
  difficulty: 3
- key: arrange-for-the-question-transfer-1
  concept: arrange-for-the-question
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A pharmacy keeps its packs in order of the name, because customers ask for names all day. Every evening,
    somebody has to find the packs that expire this month, and looks at all of them. Which change helps?
  options:
  - text: Put the packs on the shelves in order of the expiry date.
    note: Then each customer has to wait while somebody looks for the name.
  - text: Keep a second list, in order of the expiry date.
    correct: true
  - text: Put the packs on the shelves in the order in which they came.
    note: A pack that came early does not always expire early, and names would be hard to find.
  reference_answer: The shelves can have only one order, and the names need it. A second list serves the second
    question. It has to be changed with each pack that comes or goes.
  difficulty: 4
- key: sort-now-or-scan-recall-1
  concept: sort-now-or-scan
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You think about sorting a list. Type the two missing words.
  text: Sorting costs work once, and then each {{search}} is quicker. Looking through an unsorted list from the
    start is called a {{scan}}.
  decoys:
  - entry
  - loss
  replies:
  - piece: entry
    gap: 1
    note: A new entry makes more work in a sorted list. What gets quicker?
  - piece: loss
    gap: 2
    note: It is not always a loss. For one search, it is the best way.
  typed: true
  accept:
  - - Search
    - SEARCH
    - searches
    - Searches
    - SEARCHES
    - lookup
    - Lookup
    - LOOKUP
    - look-up
    - Look-up
    - look up
    - Look up
    - query
    - Query
    - QUERY
    - question
    - Question
    - QUESTION
    - find
    - Find
    - FIND
  - - Scan
    - SCAN
    - scanning
    - Scanning
    - SCANNING
    - full scan
    - Full scan
    - linear scan
    - Linear scan
    - linear search
    - Linear search
    - sequential scan
    - Sequential scan
    - table scan
    - Table scan
  reference_answer: So the number of searches decides whether the sorting is worth it.
  difficulty: 1
- key: sort-now-or-scan-recall-2
  concept: sort-now-or-scan
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Sorting a list costs 900 steps. After that, each search saves 100 steps. After how many searches is the
    sorting paid back?
  answer: 9
  reference_answer: 9 searches save 9 x 100 = 900 steps. With fewer, a scan would have been better. With more, the
    sorting is a gain.
  difficulty: 2
  tolerance: 0
- key: sort-now-or-scan-apply-1
  concept: sort-now-or-scan
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A list has 10,000 entries. A scan takes 5,000 looks on average. Sorting takes 140,000 steps, and a search
    in the sorted list takes 14 looks. What is the smallest number of searches for which sorting first takes less
    work in total?
  answer: 29
  reference_answer: Each search saves 4,986 looks. 28 searches save 139,608, which is a little too few. 29 searches
    save 144,594, more than 140,000.
  difficulty: 3
  tolerance: 0
- key: sort-now-or-scan-apply-2
  concept: sort-now-or-scan
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A table stores 2,000 new readings per second. A team added eight indexes, that is eight more lists in
    different orders. Searches are quick now, but the table cannot keep up with new readings any more. Why?
  options:
  - text: Each reading has to be put in its place in eight more lists.
    correct: true
  - text: The searches use up all the time, because there are eight ways to search.
    note: A search uses the list that fits and is quicker than before.
  - text: The readings have become larger with the eight new indexes.
    note: The reading is the same. How often is it written?
  reference_answer: Order costs work, and here it is paid again with every new entry. Keep only the indexes that
    are used by important questions.
  difficulty: 3
- key: sort-now-or-scan-distinguish-1
  concept: sort-now-or-scan
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'A quick search is not the same as little work in total. A colleague says: "Halving a sorted list is always
    faster than a scan, so I sort first." The list is new, and it will be searched exactly once. What is true?'
  options:
  - text: The colleague is right, since 14 looks are fewer than 5,000.
    note: This is only the search. The sorting has to be counted too.
  - text: Both ways take the same work, since the list is the same.
    note: The list is the same, but sorting it takes far more steps than reading it once.
  - text: A scan takes less work, since sorting reads every entry too.
    correct: true
  reference_answer: Sorting has to look at each entry at least once, and a scan does no more than that. For a single
    search, the scan wins.
  difficulty: 3
- key: sort-now-or-scan-transfer-1
  concept: sort-now-or-scan
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: For which of these is it a waste of time to put the things in order of the name?
  options:
  - text: 400 coats at a party, and each guest wants their own back
    note: 400 searches are to come. Without an order, each of them goes through half of the coats.
  - text: 200 forms that one person will read, all of them, one by one
    correct: true
  - text: 300 exams, for students who come one at a time to get theirs
    note: That makes 300 searches, and each of them is quicker in order.
  reference_answer: If everything is read anyway, there is no search that the order could make quicker.
  difficulty: 3
- key: sort-now-or-scan-connect-1
  concept: sort-now-or-scan
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: A club has 5,000 members. A member number is looked up 10,000 times a day. Once a year, somebody asks
    for all members born between two dates.
  text: 'For the member number, arrange the members by {{exact key}}.


    For the yearly question, {{a scan}} is enough.


    If the yearly question came every minute, a second list {{in order of birth}} would be worth it.'
  decoys:
  - place in a row
  - in order of the name
  replies:
  - piece: place in a row
    gap: 1
    note: This fits "the 17th member". Here, the whole number is given, and numbers of old members may be missing.
  - piece: in order of the name
    gap: 3
    note: The question is about dates. Members born in the same year have all kinds of names.
  - piece: in order of birth
    gap: 1
    note: The member number has nothing to do with the date of birth.
  reference_answer: 'First ask what the question gives you: an exact key or a range. Then ask how often it comes.
    A rare question does not need an order of its own.'
  difficulty: 4
---

## Three questions at the front desk {#arrange-for-the-question}
<!-- locator: Idea 1 -->
<!-- concept: arrange-for-the-question -->
<!-- level: beginner -->

The front desk of a hotel gets three kinds of question.

- "Who is in room 12?" Numbered boxes, one for each room, answer this at once.
- "Where is Ana Diaz?" Here, a dictionary from names to rooms is better.
- "Who leaves from the 5th to the 8th?" For this, sort the guests by date. Find the 5th and read on.

**The question decides the arrangement: by place, by exact key, or in order for a range.** Each one is quick for its own question and slow for others.

A bookshelf can be sorted by author or by size, but not by both.

The picture stops here: a program can keep a second list in another order. Then each change has to be made in both.

<!-- level: intermediate -->

The front desk of a hotel gets three kinds of question.

| arrangement | quick question | how |
|---|---|---|
| row, numbered by room | "Who is in room 12?" | go to place 12 |
| dictionary by name | "Where is Ana?" | the key gives the place |
| sorted by date | "Who leaves from the 5th to the 8th?" | find the 5th, read on |

**The question decides the arrangement: by place, by exact key, or in order for a range.**

Each one is slow for other questions. For "all names from A to C", the dictionary has to look at every entry.

A bookshelf sorted by author is no help for "all red books". But a program can keep a second list in another order. Then each change has to be made in both.

<!-- level: advanced -->

**In a program.** For ranges, keep a sorted list and use the Python module `bisect`, which halves the list at each step.

**In a database.** The second list is called an [index](concept:query-plans). Most indexes are sorted trees, which serve exact keys *and* ranges. That is why they are the usual choice.

**An order has a first column.** A list sorted by town and then by name is good for "Rome" and for "Rome, Ana". It is no help for "Ana" alone.

**Where the picture breaks down:** a reader sees the colours of all books at a glance. A program looks at one entry after the other.

The idea returns in **Data Structures and Algorithms**, with [hash tables](concept:hash-tables).


## Once now, or a bit each time {#sort-now-or-scan}
<!-- locator: Idea 2 -->
<!-- concept: sort-now-or-scan -->
<!-- level: beginner -->

You have 1,000 receipts in a shoebox, in no order. To find one, you look at about 500 of them. This is a **scan**.

You could sort the box first. That is a lot of work, once. Then you look in the middle, then in the middle of one half, and so on. Ten looks are enough.

For one search, sorting is a waste. For a hundred searches, it is worth it.

**Order costs work now and saves work at each search. So count the searches before you sort.**

It is like sorting screws into small drawers. For a single screw, just look through the box.

The picture stops here: screws stay as they are. Data often grow, and each new entry needs its place.

<!-- level: intermediate -->

1,000 receipts lie in a shoebox. Looking through them from the start is a **scan**. It takes about 500 looks. In sorted receipts, halving takes 10 looks. But the sorting takes about 10,000 steps, once.

| searches | scan each time | sort first |
|---|---|---|
| 1 | 500 | 10,010 |
| 10 | 5,000 | 10,100 |
| 100 | 50,000 | 11,000 |

Each search saves 490 looks, so the 10,000 are paid back after about 20 searches.

**Order costs work now and saves work at each search. So count the searches before you sort.**

It is like sorting screws into small drawers: for a single screw, look through the box. But screws stay as they are. Data often grow, and each new entry has to go to its place.

<!-- level: advanced -->

**A dictionary is cheaper to build.** It needs one pass, about 1,000 steps for 1,000 entries, and pays after three searches. But it is no help for ranges.

**New entries.** A database keeps its indexes in order all the time, so each write pays a little. With many writes and few searches, keep few indexes.

**Or sort later.** Some databases first write new entries down quickly and sort them in the background. This is the trade in [pay now or pay later](concept:storage-amplification).

**Where the picture breaks down:** here, all looks count the same. In reality, a scan reads neighbours, which is quick, and halving jumps around. For small lists, a scan often wins.

The idea builds on [binary search](concept:binary-search) in **How Programs Work**.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

[Data Structures and Algorithms](/pathways/data-structures-and-algorithms) goes on from here with the rule that leads a dictionary to the right slot. [Databases and SQL](/pathways/databases-and-sql) shows how to ask a database whether it scans or uses an index. In [Designing Data-Intensive Applications](/pathways/data-intensive-applications), whole databases are built around the choice to sort now or later.

- [bisect](https://docs.python.org/3/library/bisect.html) in the Python documentation: find a place in a sorted list, and keep the list sorted.
- [Query planning](https://www.sqlite.org/queryplanner.html) in the SQLite documentation: searches with and without an index, drawn step by step.
