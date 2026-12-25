---
slug: sort-now-or-later
title: Sort now or later
objectives:
- Trace a lookup and a page split in a B-tree
- Explain how a log brings a database back after a crash
- Defend a storage engine by its read, write and space costs
concepts:
- b-tree-indexes
- write-ahead-logging
- storage-amplification
exercises:
- key: b-tree-indexes-do-1
  concept: b-tree-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A filing room has 500 sorted drawers. A board says which numbers are in which drawer. A new card belongs
    in drawer B, but B is full. In how many drawers do cards change their place?
  options:
  - text: In B and all drawers after it, since each passes a card on
    note: Nobody passes cards on. Half of the cards of B go into a new drawer, and the other drawers stay as they
      are.
  - text: Only in B and one new drawer
    correct: true
  - text: In none, since the card goes into a drawer with space
    note: The board would still send everybody to B. Nobody would find the card.
  reference_answer: B is split in two, and the board gets one more line. That is why adding a card stays cheap, even
    in a large room.
  difficulty: 1
- key: b-tree-indexes-do-2
  concept: b-tree-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: A B-tree keeps sorted keys in pages. The root page holds 30 and 50. Keys below 30 are in page A, keys from
    30 up to 49 in page B, and keys from 50 in page C. Page A is [10, 20], page B is [30, 40, 45, 48], page C is [50,
    60, 70]. A page has space for 4 keys.
  text: |-
    To find 45, the engine reads the root and then page {{B}}: 2 pages.
    To find 50, it reads the root and then page {{C}}.
    Now 42 is added. Page B is full, so it is split into [30, 40] and {{[42, 45, 48]}}.
    The root becomes {{[30, 42, 50]}}. In total, {{3 pages}} are written.
  decoys:
  - A
  - '[45, 48]'
  - 1 page
  replies:
  - piece: A
    gap: 1
    note: Page A holds the keys below 30.
  - piece: '[45, 48]'
    gap: 3
    note: Then 42 would be lost. It belongs between 40 and 45.
  - piece: 1 page
    gap: 5
    note: The old page B, the new page and the root all change.
  reference_answer: A split touches the full page, one new page and the parent. Pages A and C are not touched at all.
  difficulty: 3
- key: b-tree-indexes-do-3
  concept: b-tree-indexes
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    The root of a B-tree holds sorted borders. With borders [30, 50], child 0 has the keys below 30, child 1 the keys from 30 up to 49, and child 2 the keys from 50. Return the number of the child for a key.

    Example: `child([30, 50], 30)` returns `1`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def child(borders, key):
        place = 0
        while place < len(borders) and {{key >= borders[place]}}:
            place = {{place + 1}}
        return place
  decoys:
  - key > borders[place]
  - key < borders[place]
  - len(borders)
  replies:
  - piece: key > borders[place]
    gap: 1
    note: A key that is equal to a border belongs to the right side of it. `child([30, 50], 30)` returns `0`.
  - piece: key < borders[place]
    gap: 1
    note: This walks on while the key is too small, which is the wrong way round. `child([30, 50], 30)` returns `0`.
  - piece: len(borders)
    gap: 2
    note: It jumps to the last child after the first border. `child([30, 50], 40)` returns `2`.
  reference_answer: Walk past every border that is not larger than the key. Real pages hold hundreds of keys, and
    there a binary search is used.
  difficulty: 4
- key: b-tree-indexes-do-4
  concept: b-tree-indexes
  kind: check
  dimension: comprehension
  format: choice
  prompt: A table of orders has 6 indexes. One of them, on the colour of the wrapping paper, has not been used by
    any query for a year. Why not just leave it?
  options:
  - text: Each new order has to be entered into it as well
    correct: true
  - text: It makes the results of other queries wrong
    note: An index never changes a result. It only changes the way to it.
  - text: It slows down reads that use the other indexes
    note: They use their own index. The cost arises elsewhere.
  reference_answer: Each insert changes a page in every index of the table. The index also takes up space on disk
    and in memory. If nothing reads it, that is pure cost.
  difficulty: 3
- key: write-ahead-logging-do-1
  concept: write-ahead-logging
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A slip says: "Take 100 from page 3, add 100 to page 8." The telephone interrupts you. When you come back,
    you see that page 3 is already lower by 100, but page 8 has not changed. What do you do?'
  options:
  - text: Do both steps on the slip again, from the beginning
    note: Then page 3 loses 200 in all, and page 8 gets only 100.
  - text: Throw the slip away, since page 3 is done
    note: Then 100 has left page 3 and has arrived nowhere.
  - text: Add 100 to page 8, and then the slip is done
    correct: true
  reference_answer: The slip tells you what was planned, and the pages tell you how far you got. You do only what
    is missing.
  difficulty: 1
- key: write-ahead-logging-do-2
  concept: write-ahead-logging
  kind: check
  dimension: application
  format: blanks
  prompt: The price of ALD is 22 in memory and on disk. A program sets it to 24. The database answers "saved" as soon
    as its log is safe on disk. The changed page itself is written to disk later. Finish the trace.
  text: |-
    First, the change "record 8: ALD = 24" is written to {{the log on disk}}.
    Now the program gets the answer {{saved}}. The page on disk still says {{22}}.
    The machine crashes. {{The page in memory}} is lost.
    After the restart, the database reads record 8 and sets the page to {{24}}.
  decoys:
  - the page on disk
  - failed
  replies:
  - piece: the page on disk
    gap: 1
    note: That happens later. What makes the change safe before that?
  - piece: failed
    gap: 2
    note: The log is safe, so the database can keep its promise.
  reference_answer: At the crash, the page on disk was out of date, but the log was not. That is enough to repair
    the page.
  difficulty: 3
- key: write-ahead-logging-do-3
  concept: write-ahead-logging
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    After a crash, a page on disk holds a stock and the number of the last log record that it contains. A log record is a pair: its number and the change. Return the correct stock.

    Example: `recover(10, 7, [(7, -1), (8, -2), (9, -3)])` returns `5`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def recover(stock, page_number, log):
        for number, change in log:
            if {{number > page_number}}:
                {{stock += change}}
        return stock
  decoys:
  - number >= page_number
  - number < page_number
  - stock = change
  replies:
  - piece: number >= page_number
    gap: 1
    note: Record 7 is already in the page and would count twice. `recover(10, 7, [(7, -1), (8, -2), (9, -3)])` returns
      `4`.
  - piece: number < page_number
    gap: 1
    note: That skips exactly the records that are missing. `recover(10, 7, [(7, -1), (8, -2), (9, -3)])` returns `10`.
  - piece: stock = change
    gap: 2
    note: A record holds a change, not a new stock. `recover(10, 7, [(7, -1), (8, -2), (9, -3)])` returns `-3`.
  reference_answer: The number on the page says how far it has come. So the recovery can be repeated, even after a
    second crash.
  difficulty: 4
- key: write-ahead-logging-do-4
  concept: write-ahead-logging
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'To make writes quicker, somebody switches on a setting: the database answers "saved" before the log has
    reached the disk. The machine loses power. What can happen?'
  options:
  - text: Nothing, because the log is always complete
    note: The last records were still in memory. They had not reached the disk.
  - text: Some changes reported as saved are missing
    correct: true
  - text: The whole database is destroyed
    note: The log on disk is valid up to some point, and up to there everything can be restored.
  reference_answer: 'In PostgreSQL this is `synchronous_commit = off`: the newest changes may be lost, but the data
    stays consistent. That can be fine for page views, but not for payments.'
  difficulty: 3
- key: storage-amplification-do-1
  concept: storage-amplification
  kind: check
  dimension: comprehension
  format: choice
  prompt: An office throws new letters into a tray and files them all once a day. Each search has to look in the right
    drawer and also through the whole tray. Lately there are very many searches. What makes them quicker?
  options:
  - text: File the tray several times a day
    correct: true
  - text: File the tray only once a week
    note: Then a week of letters lies in the tray, and each search goes through all of them.
  - text: Put a second tray beside the first
    note: Each search then looks in the drawer and in two trays.
  reference_answer: The tray stays short, so each search is quicker. The price is more filing work. You move the work,
    but it does not disappear.
  difficulty: 1
- key: storage-amplification-do-2
  concept: storage-amplification
  kind: check
  dimension: application
  format: blanks
  prompt: A small engine writes each record to a log and then, in sorted files of 3 records, to disk. The app has
    written 9 records, so there are 3 files. The 9 records belong to 4 keys that still exist and one that was deleted.
    Then the two newer files are merged into one with 4 records, and that one with the oldest into one with 4 records.
  text: |-
    Log and first files: 9 + 9 = {{18}} records written to disk.
    The two merges write 4 + 4 = 8 more. That makes {{26}}.
    For each record of the app, the disk has written 26 ÷ 9, or about {{2.9}}.
    Before the merges, 9 records were stored for 4 live keys: {{2.25}} times the space.
  decoys:
  - '9'
  - '17'
  - '2.0'
  replies:
  - piece: '9'
    gap: 1
    note: 'Each record is written twice: once into the log and once into a sorted file.'
  - piece: '17'
    gap: 2
    note: That leaves out the log. It is on disk too.
  - piece: '2.0'
    gap: 3
    note: That was the ratio before the merges.
  reference_answer: The first ratio is the write amplification, and the second is the space amplification. The merges
    raise the first one and lower the second.
  difficulty: 4
- key: storage-amplification-do-3
  concept: storage-amplification
  kind: check
  dimension: application
  format: sort
  prompt: An engine with sorted files (LSM-tree) and one that changes pages in place (B-tree) are compared. To which
    cost does each case belong?
  groups:
    Read cost:
    - A lookup has to check several files
    - A missing key is searched for in every file
    Write cost:
    - A changed row of 100 bytes causes a page of 8,192 bytes to be written
    - A record is copied into a new file at each merge
    Space cost:
    - Old versions wait for the next compaction
    - Pages are only two thirds full after many splits
  replies:
  - piece: A lookup has to check several files
    note: Nothing is written here. The work arises while searching.
  - piece: A missing key is searched for in every file
    note: The search is long because no file can end it early. That is work for a reader.
  - piece: A changed row of 100 bytes causes a page of 8,192 bytes to be written
    note: Compare what the app changed with what the disk had to write.
  - piece: A record is copied into a new file at each merge
    note: The app wrote it once. The disk writes it again and again.
  - piece: Old versions wait for the next compaction
    note: They are no longer needed by anybody, but still take up room.
  - piece: Pages are only two thirds full after many splits
    note: A third of each page is empty and still lies on the disk.
  reference_answer: Both designs have all three costs, only in different amounts. If you lower one, another one usually
    rises.
  difficulty: 3
- key: storage-amplification-do-4
  concept: storage-amplification
  kind: check
  dimension: comprehension
  format: choice
  prompt: A database page has 8,192 bytes, and a row has 100. The engine changes pages in place. In test 1, each page
    gets one changed row before it is written. In test 2, 40 rows of the same page are changed before it is written
    once. What does this show?
  options:
  - text: The write cost depends only on the size of a page
    note: The page has the same size in both tests. Compare how many changed rows share one write.
  - text: The write cost depends on how the changes are spread
    correct: true
  - text: Test 2 writes 40 times as many bytes to the pages
    note: It writes each page once, just as in test 1.
  reference_answer: 'Page bytes for each changed byte: 8,192 ÷ 100 = 82 in test 1, and 8,192 ÷ 4,000 = 2 in test 2.
    So measure with your own workload, not with somebody else''s.'
  difficulty: 4
- key: b-tree-indexes-recall-1
  concept: b-tree-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does adding an index usually do?
  options:
  - text: It makes both reads and writes faster
    note: Every write must also update the index.
  - text: Some reads get faster, and writes slower
    correct: true
  - text: It changes the results of the queries
    note: Results stay the same. Only the way to them changes.
  reference_answer: An index is extra data that has to be kept up to date.
  difficulty: 1
- key: b-tree-indexes-recall-2
  concept: b-tree-indexes
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why can a B-tree find one key among billions in a few steps?
  options:
  - text: It keeps all the keys in memory
    note: Most of the pages are on disk.
  - text: It checks the keys one after another, very quickly
    note: That would be a scan of everything.
  - text: Each page narrows the search to one child in hundreds
    correct: true
  reference_answer: The number of steps grows with the logarithm of the size.
  difficulty: 1
- key: b-tree-indexes-solve-1
  concept: b-tree-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In a B-tree, every page above the lowest level points to 200 pages below it, and each page on the lowest
    level holds 200 keys. The tree has 3 levels. How many keys can it hold?
  answer: 8000000
  tolerance: 0
  unit: keys
  reference_answer: 200 × 200 × 200 = 8,000,000. One lookup reads 3 pages. A fourth level would allow 1,600,000,000
    keys for one more page.
  difficulty: 2
- key: b-tree-indexes-solve-2
  concept: b-tree-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A B-tree has a root with the borders 100 and 200. Page P holds the keys below 100, page Q the keys from
    100 up to 199, and page R the keys from 200. Page Q is [110, 130, 150, 170] and is full: a page has space for
    4 keys. Type the missing parts.'
  typed: true
  accept:
  - - r
    - page R
    - page r
    - Page R
    - PAGE R
  - - '130'
  - - four
    - Four
    - FOUR
  text: |-
    To find 200, the engine reads the root and page {{R}}.
    Key 120 is added. Page Q is split into [110, 120] and [130, 150, 170].
    The root gets a new border. It is {{130}}.
    The root now has {{4}} children.
  decoys:
  - Q
  - '120'
  - '3'
  replies:
  - piece: Q
    gap: 1
    note: Page Q ends at 199.
  - piece: '120'
    gap: 2
    note: The border is the first key of the new right page.
  - piece: '3'
    gap: 3
    note: That was before the split. One page was added.
  reference_answer: 'The borders are now 100, 130 and 200. They separate four pages: P, Q, the new one and R.'
  difficulty: 3
- key: b-tree-indexes-solve-3
  concept: b-tree-indexes
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program looks up "all orders with a number from 5,000 to 5,040" in a B-tree on the order number. How does
    the engine work?
  options:
  - text: It searches 41 times from the root, once for each number
    note: That would work, but the keys lie side by side. One way down is enough.
  - text: It goes down to 5,000 once and then reads on in order
    correct: true
  - text: It reads the whole index, since a range has no single key
    note: The range has a start. The tree leads there in a few steps.
  reference_answer: The keys on the lowest level are sorted, and many engines link its pages from left to right. A
    hash index could not do this.
  difficulty: 3
- key: write-ahead-logging-recall-1
  concept: write-ahead-logging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the rule of a write-ahead log?
  options:
  - text: The change is safe in the log before the page is written
    correct: true
  - text: The data page is written first, and the log keeps a history
    note: If the crash comes while the page is being written, no log could repair it.
  - text: The log is written only when a crash is near
    note: A crash does not announce itself.
  reference_answer: With this order, whatever is half done after a crash can be completed from the log.
  difficulty: 1
- key: write-ahead-logging-recall-2
  concept: write-ahead-logging
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a B-tree need a write-ahead log?
  options:
  - text: To make lookups by key quicker than a scan
    note: A lookup goes through the pages. Normally it does not read the log.
  - text: To keep the keys sorted
    note: The pages do that. The log is in the order of the changes.
  - text: To repair pages after a crash in the middle
    correct: true
  reference_answer: A split writes several pages. If only some of them reach the disk, the tree is damaged. The log
    makes it whole again.
  difficulty: 1
- key: write-ahead-logging-solve-1
  concept: write-ahead-logging
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: A database with a write-ahead log saves a new price. Later the machine crashes. Put the events in order.
    One piece is wrong. Leave it out.
  items:
  - The change is added to the log on disk
  - The program gets the answer "saved"
  - The machine crashes and loses its memory
  - The log is read from the last checkpoint on
  - The database accepts requests again
  decoys:
  - The program is asked to send the change again
  replies:
  - piece: The program is asked to send the change again
    note: It was told "saved". From that moment on, the database alone is responsible.
  - piece: The program gets the answer "saved"
    before: The change is added to the log on disk
    note: The answer would be a promise that a crash can break.
  - piece: The machine crashes and loses its memory
    before: The program gets the answer "saved"
    note: Machines that have crashed send no answers.
  - piece: The log is read from the last checkpoint on
    before: The machine crashes and loses its memory
    note: As long as the machine runs, nothing has to be recovered.
  - piece: The database accepts requests again
    before: The log is read from the last checkpoint on
    note: Requests would meet pages that are out of date.
  reference_answer: The log comes before the answer, and the recovery comes before the first request.
  difficulty: 3
- key: write-ahead-logging-solve-2
  concept: write-ahead-logging
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A page on disk shows a stock of 40 and says: "I contain all log records up to number 15." The log holds
    the changes 14: -5, 15: -1, 16: -3, 17: +10. The machine has crashed. Type the numbers.'
  typed: true
  accept:
  - - sixteen
    - Sixteen
    - SIXTEEN
    - record 16
    - Record 16
    - RECORD 16
    - number 16
    - Number 16
    - NUMBER 16
  - - forty-seven
    - Forty-seven
    - FORTY-SEVEN
  - - zero
    - Zero
    - ZERO
    - 'no'
    - 'No'
    - 'NO'
    - none
    - None
    - NONE
  text: |-
    The first record that must be applied is number {{16}}.
    After the recovery, the stock is {{47}}.
    If the recovery is run a second time, {{0}} records are applied.
  decoys:
  - '15'
  - '41'
  - '2'
  replies:
  - piece: '15'
    gap: 1
    note: The page already contains record 15.
  - piece: '41'
    gap: 2
    note: That applies all four changes. Two of them are already in the page.
  - piece: '2'
    gap: 3
    note: After the first run, the page says that it contains all records up to 17.
  reference_answer: 40 - 3 + 10 = 47. The page then remembers number 17, so a second run finds nothing to do.
  difficulty: 3
- key: write-ahead-logging-solve-3
  concept: write-ahead-logging
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer explains why their database is safe in a crash. One line is wrong. Find it and fix it.
  lines:
  - Each change is first written to the log.
  - The log is forced to disk before we answer "saved".
  - Changed pages are written to disk later, in groups.
  - After a checkpoint, the newest log records are deleted.
  wrong: 3
  fix: After a checkpoint, log records from before it can be deleted.
  decoys:
  - After a checkpoint, the whole log is deleted.
  - After a checkpoint, no log record is ever deleted.
  replies:
  - piece: After a checkpoint, the whole log is deleted.
    note: Changes that came in during the checkpoint may not be in the pages yet.
  - piece: After a checkpoint, no log record is ever deleted.
    note: That is safe, but the log would grow until the disk is full.
  reference_answer: A checkpoint makes sure that all pages up to a certain point are on disk. Only what lies before
    this point is no longer needed for recovery.
  difficulty: 4
- key: storage-amplification-recall-1
  concept: storage-amplification
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is write amplification?
  options:
  - text: The number of writes that an app sends per second
    note: That is the write rate. Amplification compares two amounts of data.
  - text: The growth of the database over the years
    note: That is about space, and about real data that is added.
  - text: Bytes the disk writes for each byte of the app
    correct: true
  reference_answer: If the app writes 10 MB and the disk writes 30 MB, the write amplification is 3.
  difficulty: 1
- key: storage-amplification-recall-2
  concept: storage-amplification
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which statement compares B-trees and LSM-trees best?
  options:
  - text: B-trees change pages in place, LSM-trees merge new files
    correct: true
  - text: B-trees are sorted, LSM-trees are not
    note: The files of an LSM-tree are sorted too. The difference is when the sorting is done.
  - text: B-trees are for reading only, LSM-trees are for writing only
    note: Both do both. They pay at different moments.
  reference_answer: Sort now, or sort later in batches. That is the difference behind most of their costs.
  difficulty: 1
- key: storage-amplification-solve-1
  concept: storage-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A price feed sends 80,000 updates per second for a few million keys, in random order. Single prices are
    looked up now and then. Which engine is the natural first choice to test?
  options:
  - text: A B-tree with an index on every column
    note: Each update would change one page in each of these indexes, at random places.
  - text: An LSM-tree, which writes changes in batches
    correct: true
  - text: A table in memory without any log
    note: A crash would then lose every price since the start.
  reference_answer: 'Many small updates at random keys, few reads: collecting pays. "To test" is meant seriously,
    because compaction has to keep up with the feed.'
  difficulty: 3
- key: storage-amplification-solve-2
  concept: storage-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A lookup service holds 50 million companies. The list is loaded once a night. During the day there are thousands
    of lookups per second, many of them for names that do not exist, and the slowest lookups matter most. Which choice
    can you defend best?
  options:
  - text: 'A B-tree: each lookup takes the same few pages'
    correct: true
  - text: 'An LSM-tree: new files are written quickly'
    note: Writing happens once a night. That is not where the users wait.
  - text: An LSM-tree without filters, to save memory
    note: Then each missing name is searched for in every file. That is the most common case here.
  reference_answer: 'Few writes, many reads, steady times: a B-tree is the plain choice. A well-compacted LSM-tree
    with filters could work too, so the reason counts more than the name.'
  difficulty: 3
- key: storage-amplification-solve-3
  concept: storage-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An app has written 20 GB into a database today. In the same time, the disk has written 20 GB of log, 20
    GB of new sorted files and 100 GB for compaction. What is the write amplification?
  answer: 7
  tolerance: 0.01
  reference_answer: 20 + 20 + 100 = 140 GB, and 140 ÷ 20 = 7. If the disk can write 700 MB per second at most, the
    app can write about 100 MB per second.
  difficulty: 2
- key: storage-amplification-solve-4
  concept: storage-amplification
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: An engine with sorted files stores 30 GB on disk. Only 12 GB of this is current data. The rest is old versions
    and deleted records. Type the missing parts.
  typed: true
  accept:
  - - 2,5
    - 2.5 times
    - 2.5 TIMES
    - '2.50'
  - - Compaction
    - COMPACTION
    - merge
    - Merge
    - MERGE
    - clean-up
    - Clean-up
    - CLEAN-UP
    - cleanup
    - Cleanup
    - CLEANUP
    - compacting
    - Compacting
    - COMPACTING
    - merging
    - Merging
    - MERGING
  - - 42 GB
    - 42 gb
    - forty-two
    - Forty-two
    - FORTY-TWO
  text: |-
    The space amplification is {{2.5}}.
    After a full {{compaction}}, it would fall to about 1.
    While this runs, old and new files exist side by side. So at its end the disk holds up to {{42}} GB.
  decoys:
  - '30'
  - '18'
  replies:
  - piece: '30'
    gap: 3
    note: The old files can be deleted only when the new one is complete. Until then, both take up space.
  - piece: '18'
    gap: 1
    note: That is the wasted space in GB. The ratio compares all with what is needed.
  reference_answer: 30 ÷ 12 = 2.5. The new file needs 12 GB, and 30 + 12 = 42. A disk that is nearly full may not
    have the space to clean up.
  difficulty: 3
- key: write-ahead-logging-connect-1
  concept: write-ahead-logging
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: An engine with sorted files adds each write to a log on disk. An engine with a B-tree does so too. What
    does the log protect in each case?
  options:
  - text: In both cases the finished files on disk
    note: The sorted files are never changed, so a crash cannot damage them.
  - text: In the first case nothing, since all files are only added to
    note: The newest records are in memory until the file is written. Who remembers them after a crash?
  - text: The memory table in the first, changed pages in the second
    correct: true
  reference_answer: In both, the log holds what is not safely on disk elsewhere. For a B-tree it also repairs pages
    that were only half written.
  difficulty: 4
- key: storage-amplification-connect-2
  concept: storage-amplification
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop runs its checkout on one database. Its yearly sales report reads 200 million rows from the same database,
    and lookups get slow. A developer suggests changing from a B-tree to an LSM-tree. What is the better answer?
  options:
  - text: Yes, an LSM-tree reads large amounts quicker
    note: A long range has to be merged from several files. That does not get quicker by itself.
  - text: 'No: move the report to a copy made for analysis'
    correct: true
  - text: 'No: add an index on every column for the report'
    note: A report over nearly all rows gains little from an index, and each sale would get slower.
  reference_answer: B-tree or LSM-tree is a choice for many small reads and writes. A yearly report is another kind
    of work, and it belongs in a warehouse.
  difficulty: 4
- key: b-tree-indexes-distinguish-1
  concept: b-tree-indexes
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A column has either a B-tree index or a hash index. Which requests can both index types serve directly, and
    which need the order of the B-tree?
  groups:
    Either index:
    - The customer whose email is `ana@x.org`
    - The order with the number 501
    - Whether the username `bo` is taken
    Only the B-tree:
    - Prices from 10 to 20
    - Surnames that begin with `Har`
    - The three latest dates
  replies:
  - piece: The customer whose email is `ana@x.org`
    note: This is one exact value.
  - piece: The order with the number 501
    note: This is one exact value.
  - piece: Whether the username `bo` is taken
    note: It asks for one exact value.
  - piece: Prices from 10 to 20
    note: A range needs neighbouring keys side by side.
  - piece: Surnames that begin with `Har`
    note: A hash of `Har` says nothing about longer names.
  - piece: The three latest dates
    note: Latest is a question about order.
  reference_answer: A hash index finds one exact value. Anything about ranges, prefixes, smallest or newest needs keys
    that are kept in order.
  difficulty: 3
- key: b-tree-indexes-transfer-1
  concept: b-tree-indexes
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'You must index 40 million keys in a B-tree. Every page holds up to 100 entries: keys on the lowest level, pointers
    to 100 child pages above it. What is the smallest number of levels?'
  answer: 4
  tolerance: 0
  unit: levels
  reference_answer: Three levels hold 100 × 100 × 100 = 1 million keys, which is too few. Four levels hold 100 million.
  difficulty: 3
- key: write-ahead-logging-distinguish-1
  concept: write-ahead-logging
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A database runs with a write-ahead log and takes checkpoints, without any archive of old log files. A manager
    asks for the price an article had last month, before it was overwritten. Can the log answer?
  options:
  - text: No, records are dropped once a checkpoint covers them
    correct: true
  - text: Yes, since every change went to the log before the page
    note: It did, but the log is not kept. After the checkpoint it is no longer needed for recovery.
  - text: Yes, after crashing the server to run recovery
    note: Recovery brings pages to the newest state. It does not return old values.
  reference_answer: A write-ahead log exists for crash recovery and is recycled after checkpoints. History that the business
    needs must be stored as data.
  difficulty: 3
- key: write-ahead-logging-transfer-1
  concept: write-ahead-logging
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A backup tool must move two files into an archive folder. If power fails halfway, it has to finish the job after
    the restart. Put the steps in order. One step is wrong. Leave it out.
  items:
  - 'Write to a journal: move a and b to the archive'
  - Force the journal to disk
  - Move both files
  - Force the folder changes to disk
  - Mark the plan in the journal as done
  decoys:
  - After a restart, delete plans that are not done
  replies:
  - piece: After a restart, delete plans that are not done
    note: Those are exactly the plans that have to be finished.
  - piece: Force the journal to disk
    before: 'Write to a journal: move a and b to the archive'
    note: There is nothing to force to disk before the plan is written.
  - piece: Move both files
    before: Force the journal to disk
    note: After a power failure there might be no plan, with one file moved.
  - piece: Force the folder changes to disk
    before: Move both files
    note: There are no changes to force before the move.
  - piece: Mark the plan in the journal as done
    before: Force the folder changes to disk
    note: A crash could lose a move that the journal calls done.
  reference_answer: The plan must be safely on disk before anything changes, and it may be marked done only when the changes
    are safe too.
  difficulty: 3
- key: storage-amplification-distinguish-1
  concept: storage-amplification
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A store holds 60 GB of live data in 90 GB of files. Today the app wrote 8 GB, and the disk wrote 56 GB for it.
    By how much is the write amplification larger than the space amplification?
  answer: 5.5
  tolerance: 0.01
  reference_answer: 'Write amplification compares bytes written: 56 ÷ 8 = 7. Space amplification compares bytes kept:
    90 ÷ 60 = 1.5. The difference is 5.5.'
  difficulty: 3
- key: storage-amplification-transfer-1
  concept: storage-amplification
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A drive is rated for 600 TB of writes. An app writes 50 GB a day, and its storage engine has a write amplification
    of 12. After how many days is the rating reached? Use 1 TB = 1,000 GB.
  answer: 1000
  tolerance: 0
  unit: days
  reference_answer: The disk writes 50 × 12 = 600 GB a day. 600,000 GB ÷ 600 = 1,000 days.
  difficulty: 3
---

## Everything in its drawer {#b-tree-indexes}
<!-- locator: Idea 1 -->
<!-- concept: b-tree-indexes -->
<!-- level: beginner -->

A filing room has many drawers. The cards in each drawer are sorted, and the drawers stand in order. A board on the wall says which numbers are where: "below 30: drawer A. 30 to 49: drawer B. From 50: drawer C."

You look for card 45. The board says B. Open one drawer, and there it is.

A new card, 42, belongs in drawer B. But B is full. So you split it: half of the cards go into a new drawer, and the board gets one more line.

Everything is always in its place. Each new card costs a little work, and each search is short.

This is a **B-tree**. A drawer is a **page**, and the board is the **root**.

<!-- level: intermediate -->

The board and the drawers are pages of fixed size on disk. In PostgreSQL a page usually has 8 kB, in SQLite 4 kB by default. In this small tree a page holds 4 keys:

- Root: [30, 50]
- Page A: [10, 20]
- Page B: [30, 40, 45, 48]
- Page C: [50, 60, 70]

**Find 45.** The root says: from 30 up to 49, go to B. Two pages read.

**Add 42.** Page B is full, so it is split into [30, 40] and [42, 45, 48]. The root gets the border 42 and becomes [30, 42, 50]. Three pages are written. A and C are not touched.

If the root itself is full, it is split too, and a new root is put on top. So the tree grows upwards, and all paths have the same length.

Real pages have room for hundreds of keys. With 500 per page, four levels hold 500 × 500 × 500 × 500 keys, which is 62.5 billion.

<!-- level: advanced -->

An **index** is a tree like this whose lowest pages hold the rows, or point to them. It is derived data: drop it, and the database can build it again. Every index costs something at each write, and so it should earn its place.

What makes a real B-tree cheap to read is memory. The upper levels are few pages and are used all the time, so they usually stay in memory. Then a lookup needs perhaps one read from disk.

A value is changed **in place**: the page is read, changed and written back over the old one. That is the big difference from a log, where nothing is overwritten. It has two consequences:

- A crash in the middle of a split could leave a broken tree. The next idea deals with that.
- Pages are rarely full. After a split, both halves have free space for later keys.

Some engines, such as LMDB, use B-trees but never overwrite a page. They write a changed copy and then switch the root to it.


## First the slip, then the change {#write-ahead-logging}
<!-- locator: Idea 2 -->
<!-- concept: write-ahead-logging -->
<!-- level: beginner -->

You move 100 from one page of an account book to another. The telephone rings after the first page. When you come back, 100 has disappeared.

So you use a habit. Before you touch the book, you write on a slip: "Take 100 from page 3, add 100 to page 8." Only then do you change the pages.

If the telephone rings now, no harm is done. You come back, read the slip, and look which pages are still to do.

The slip is quick to write: one line, at the bottom of a list. The book is slow: you turn to page 3 and then to page 8.

Databases do the same. The list of slips is the **write-ahead log**, or WAL.

<!-- level: intermediate -->

The slip comes before the change in the book. In a database, the **write-ahead log** comes before the page on disk.

The price of ALD is 22. A program sets it to 24.

1. The page is changed in memory: 24. The page on disk still says 22.
2. Record 8, "ALD = 24", is added to the log, and the log is forced to disk.
3. Now the database answers "saved".
4. Later, the page is written to disk, together with other changes.

A crash between 3 and 4 wipes the memory. After the restart, the database reads the log and finds record 8. The page says that it contains records up to 7. So record 8 is applied, and the page says 24.

From time to time all changed pages are written out. This is a **checkpoint**. Recovery starts from the last one, and older log records are no longer needed.

The log is quicker than the pages because it is written in one place, in order.

<!-- level: advanced -->

A crash can also come while a page is being written, so that half of it is new and half is old. A record such as "stock -1" cannot repair such a **torn page**. So PostgreSQL writes the full page into the log the first time it is changed after a checkpoint (`full_page_writes`). MySQL's InnoDB first writes pages to a separate place, the doublewrite buffer.

Forcing the log to disk is the slow part of a small transaction. Databases therefore let several transactions share one flush, which is called **group commit**. Turning the wait off, as with `synchronous_commit = off` in PostgreSQL, can lose the newest transactions but does not damage the data.

The word is not used in the same way everywhere. In the WAL mode of SQLite, the changed pages go into the log file and stay there. Readers look there first, and a checkpoint moves them into the database file.

**Where the picture breaks down:** you know when you have finished writing the slip. A database only knows what the disk reports. Some drives say "done" while the data is still in a cache that needs power.


## Pay now or pay later {#storage-amplification}
<!-- locator: Idea 3 -->
<!-- concept: storage-amplification -->
<!-- level: beginner -->

Office 1 files each letter at once. Every letter means a walk to the right drawer. A search is easy: one drawer.

Office 2 throws letters into a tray. In the evening it sorts the tray and files everything in one round. Taking in a letter is quick. A search may have to look in the drawer *and* in the tray.

Which office is better? That depends on the day.

- Many letters and few searches: office 2.
- Few letters and many searches: office 1.

Nobody gets away without work. You pay when a letter comes in, when somebody searches, or with more space for piles.

Storage engines have the same choice. The B-tree is office 1. The engine with sorted files, the **LSM-tree**, is office 2.

<!-- level: intermediate -->

Office 1 walks for each letter, and office 2 files in rounds. For engines, the work is measured with three ratios.

- **Write amplification:** bytes written to disk ÷ bytes written by the app.
- **Read amplification:** how many pages or files one read has to look at.
- **Space amplification:** bytes on disk ÷ bytes of current data.

The small engine from the last lesson took in 9 records. It wrote 9 to the log and 9 to sorted files, and two merges wrote 4 records each: 26 ÷ 9 is about 2.9. Before the merges, a read had to check up to 3 files, and 9 records were stored for 4 live keys: 2.25. After them it was 1 file and a ratio of 1.

A B-tree changes a row of 100 bytes and writes a page of 8,192 bytes, plus the log: (8,192 + 100) ÷ 100 is about 83. If 40 changed rows share the page, it is (8,192 + 4,000) ÷ 4,000, about 3.

So a feed with many scattered updates points to an LSM-tree. A service with many lookups points to a B-tree.

<!-- level: advanced -->

The *RUM conjecture* puts it like this: there are three costs, read, update and memory (space). If a design keeps two of them below a limit, the third meets a floor that it cannot get under. It is a conjecture, not a proof, but a good question to ask of every "fastest engine".

Do not trust rules of thumb too far:

- With filters and enough memory, an LSM-tree can answer lookups of single keys well. Ranges stay harder.
- A B-tree does well with writes if they arrive in key order, or if many hit the same page.
- PostgreSQL logs the full page at the first change after a checkpoint. In the example with one row, that gives about (2 × 8,192 + 100) ÷ 100, or 165.
- Compaction makes response times uneven. Look at the p99, and run the test for hours, until compaction is really under way.

**Where the picture breaks down:** office 2 can file the tray in the evening, when no letters come. A feed that never stops leaves no evening. If merging is slower than the feed, the tray only gets fuller.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part that compares storage engines.
- [Write-ahead logging](https://www.postgresql.org/docs/current/wal-intro.html) in PostgreSQL: a short introduction.
- [Write-ahead logging in SQLite](https://www.sqlite.org/wal.html): the other way to use such a log.
- [The RUM Conjecture](https://openproceedings.org/2016/conf/edbt/paper-12.pdf) by Athanassoulis and others: reads, updates and memory.
