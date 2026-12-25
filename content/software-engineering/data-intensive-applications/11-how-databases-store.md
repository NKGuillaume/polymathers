---
slug: how-databases-store
title: The notebook that only grows
objectives:
- Find the newest value in a log after updates and a deletion
- Trace writes and reads through memory and sorted files
- Merge files by hand and say when a tombstone may go
concepts:
- log-structured-storage
- sorted-segment-files
- compaction-and-tombstones
exercises:
- key: log-structured-storage-do-1b
  concept: log-structured-storage
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'You note prices in a notebook and only write on the next free line. Line 1: lamp 30. Line 2: desk 120.
    Line 3: lamp 35. A slip says: "lamp: line 3, desk: line 2." Now the desk costs 110. What do you do?'
  options:
  - text: Change line 2 to 110, and leave the slip as it is
    note: In this notebook nothing is changed or rubbed out. You only write on the next free line.
  - text: Write "desk 110" on line 4, and leave the slip as it is
    note: The slip still sends readers to line 2. There they find the old price, 120.
  - text: Write "desk 110" on line 4, and put line 4 on the slip
    correct: true
  reference_answer: The new version goes to the end, and the slip then points to it. The slip is the index. The notebook
    is the log.
  difficulty: 1
- key: log-structured-storage-do-2
  concept: log-structured-storage
  kind: check
  dimension: application
  format: blanks
  prompt: A small engine adds each record to the end of a file. A record is written as key=value and takes one byte
    for each character, plus one byte for the end of the line. The file starts at position 0. The records are ALD=20,
    BIR=54.5, ALD=22, CED=80.
  text: |-
    ALD=20 has 6 characters, so it takes 7 bytes. BIR=54.5 starts at position {{7}}.
    It takes 9 bytes. So ALD=22 starts at position {{16}}.
    CED=80 starts at position {{23}}.
    The index in memory says for ALD: position {{16, not 0}}.
  decoys:
  - '6'
  - '15'
  - 0, not 16
  replies:
  - piece: '6'
    gap: 1
    note: The end of the line takes a byte too. The last byte of the first record is at position 6.
  - piece: '15'
    gap: 2
    note: 7 + 9 is one more than that.
  - piece: 0, not 16
    gap: 4
    note: At position 0 stands the first price of ALD, and that is out of date.
  reference_answer: 0 + 7 = 7, 7 + 9 = 16, 16 + 7 = 23. After each write, the index points to the newest record of
    the key.
  difficulty: 3
- key: log-structured-storage-do-3
  concept: log-structured-storage
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    After a restart, the engine reads its file from the start and builds the index again: for each key, the position of its newest record. Each record is followed by one byte for the end of the line.

    Example: `build_index(['ALD=20', 'BIR=54.5', 'ALD=22'])` returns `{'ALD': 16, 'BIR': 7}`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def build_index(records):
        index = {}
        position = 0
        for record in records:
            key = record.split("=")[0]
            index[key] = {{position}}
            position += {{len(record) + 1}}
        return index
  decoys:
  - index[key]
  - len(record)
  - len(key) + 1
  replies:
  - piece: index[key]
    gap: 1
    note: Nothing is stored for the key yet. `build_index(['ALD=20', 'BIR=54.5', 'ALD=22'])` stops with a `KeyError`.
  - piece: len(record)
    gap: 2
    note: 'The byte at the end of each line is forgotten, so all later positions are too small. `build_index([''ALD=20'',
      ''BIR=54.5'', ''ALD=22''])` returns `{''ALD'': 14, ''BIR'': 6}`.'
  - piece: len(key) + 1
    gap: 2
    note: 'The value takes up space too. `build_index([''ALD=20'', ''BIR=54.5'', ''ALD=22''])` returns `{''ALD'':
      8, ''BIR'': 4}`.'
  reference_answer: 'A later record of the same key replaces the position in the index. The index is derived data:
    the file alone is enough to rebuild it.'
  difficulty: 4
- key: log-structured-storage-do-4
  concept: log-structured-storage
  kind: check
  dimension: comprehension
  format: choice
  prompt: An engine keeps the position of every key in a table in memory, and the values in a file that only grows.
    Which job is it bad at?
  options:
  - text: Changing the same 1,000 keys many times per second
    note: Each change is one record at the end and one entry in memory. That is its best case.
  - text: Reading the value of one known key
    note: One look into memory, then one read at the right position.
  - text: Listing all keys from A to C in order
    correct: true
  reference_answer: The table in memory has no order, and the file is in the order of writing. All keys must also
    fit into memory. Sorted files help with both.
  difficulty: 3
- key: sorted-segment-files-do-1
  concept: sorted-segment-files
  kind: check
  dimension: comprehension
  format: choice
  prompt: You have two piles of forms. Each pile is sorted by name. You want one sorted pile. What is the least work?
  options:
  - text: Throw both together and sort everything again
    note: That works, but it wastes the order that both piles already have.
  - text: Put the second pile below the first
    note: Then after Z it starts again with A.
  - text: Compare the two top forms, take one, and repeat
    correct: true
  reference_answer: You go through each pile once, and you never need to see more than the two top forms. Storage
    engines merge sorted files in the same way.
  difficulty: 1
- key: sorted-segment-files-do-2
  concept: sorted-segment-files
  kind: check
  dimension: application
  format: blanks
  prompt: 'An engine collects records in memory, sorted by key. At 3 keys it writes them to disk as a sorted file.
    The writes come in this order: CED=80, ALD=20, BIR=54, ELM=10, ALD=22, BIR=55, ALD=24. Finish the trace.'
  text: |-
    The first file holds, in this order: {{ALD, BIR, CED}}.
    The second file holds ALD=22, {{BIR=55}} and ELM=10.
    In memory there is now only {{ALD=24}}.
    To read CED, the engine looks in memory, then in the second file, then in the first: {{3 places}}.
  decoys:
  - CED, ALD, BIR
  - BIR=54
  - 1 place
  replies:
  - piece: CED, ALD, BIR
    gap: 1
    note: That is the order of arrival. The records are sorted before they are written.
  - piece: BIR=54
    gap: 2
    note: This record came before the first file was full. Which file is it in?
  - piece: 1 place
    gap: 4
    note: The engine starts with the newest place. CED is neither in memory nor in the second file.
  reference_answer: 'Newest first: memory, second file, first file. A key that was not changed for a long time is
    found last.'
  difficulty: 3
- key: sorted-segment-files-do-3
  concept: sorted-segment-files
  kind: check
  dimension: application
  format: order
  prompt: Follow a write through an engine with sorted files. Put the steps in order. One piece is a mistake. Leave
    it out.
  items:
  - The record is added to a log on disk
  - It goes into a sorted table in memory
  - The table in memory becomes full
  - It is written to disk as one sorted file
  - The log for these records is deleted
  decoys:
  - The record is inserted into the newest sorted file
  replies:
  - piece: The record is inserted into the newest sorted file
    note: A finished file is never changed. To insert something in the middle, everything after it would have to move.
  - piece: It goes into a sorted table in memory
    before: The record is added to a log on disk
    note: If the machine crashed right after this step, nothing on disk would know about the write.
  - piece: It is written to disk as one sorted file
    before: The table in memory becomes full
    note: A file for every few records would give a huge number of tiny files.
  - piece: The log for these records is deleted
    before: It is written to disk as one sorted file
    note: Until the sorted file is on disk, the log is the only safe copy.
  reference_answer: The log is there only in case of a crash. It is not sorted, and normally nobody reads it.
  difficulty: 3
- key: sorted-segment-files-do-4
  concept: sorted-segment-files
  kind: check
  dimension: comprehension
  format: choice
  prompt: An engine has 12 sorted files on disk. A program asks for a key that was never written. What makes this
    lookup expensive, and what helps?
  options:
  - text: Each file could hold the key, so a small filter per file helps
    correct: true
  - text: The files have to be sorted first, so more memory helps
    note: They were sorted when they were written. They stay that way.
  - text: The key is searched from A to Z, so shorter keys help
    note: A sorted file is not read from start to end. The engine jumps near the right place.
  reference_answer: A Bloom filter says "surely not in this file" or "perhaps". It can be wrong with "perhaps", never
    with "surely not". So most files can be skipped.
  difficulty: 3
- key: compaction-and-tombstones-do-1
  concept: compaction-and-tombstones
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'Two sorted boxes become one. The box from March holds two forms, "Alder: 20" and "Cedar: 80". The box from
    May holds "Alder: 24" and "Birch: 55". What is in the new box?'
  options:
  - text: 4 forms, and two of them are for Alder
    note: Only the newest form for a name counts. The 20 from March is out of date and can go.
  - text: 3 forms, and the one for Alder says 24
    correct: true
  - text: 3 forms, and the one for Alder says 20
    note: The 20 is from March. The form from May is newer.
  reference_answer: Alder 24, Birch 55, Cedar 80. The clean-up keeps the order and drops the forms that have been
    replaced.
  difficulty: 1
- key: compaction-and-tombstones-do-2
  concept: compaction-and-tombstones
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    An engine has three sorted files. X means a deletion marker.

    Oldest file: ALD=20, BIR=54, CED=80.
    Middle file: ALD=22, BIR=55, ELM=10.
    Newest file: ALD=24, BIR=X, FIR=31.

    First it merges the middle and the newest file, and then the result with the oldest.
  text: |-
    After the first merge, the new file has {{4 records}}.
    The marker for BIR must {{stay}}, because the oldest file still holds BIR=54.
    After the second merge there is one file, with {{ALD, CED, ELM and FIR}}.
    Now the marker for BIR can {{go}}: no older file is left.
  decoys:
  - 6 records
  - 3 records
  - ALD, BIR, CED, ELM and FIR
  replies:
  - piece: 6 records
    gap: 1
    note: ALD and BIR occur in both files. Only the newer record of each is kept.
  - piece: 3 records
    gap: 1
    note: 'Count the keys: ALD, BIR, ELM, FIR. The marker is a record too.'
  - piece: ALD, BIR, CED, ELM and FIR
    gap: 3
    note: BIR was deleted, so it must not appear any more.
  reference_answer: Nine records went in and four are left. A marker may disappear only when nothing older remains
    that it has to hide.
  difficulty: 4
- key: compaction-and-tombstones-do-3
  concept: compaction-and-tombstones
  kind: check
  dimension: application
  format: blanks
  prompt: |-
    `merge(oldest, newer)` merges two files into one, sorted by key. The value `None` is a deletion marker. There is no file older than `oldest`, so markers can be dropped.

    Example: `merge({'ALD': 20, 'BIR': 54}, {'ALD': 22, 'BIR': None})` returns `{'ALD': 22}`.

    Three pieces in the bank are mistakes.
  code: true
  text: |-
    def merge(oldest, newer):
        result = {}
        for file in {{[oldest, newer]}}:
            for key, value in file.items():
                result[key] = value
        return {k: result[k] for k in {{sorted(result)}} if {{result[k] is not None}}}
  decoys:
  - '[newer, oldest]'
  - sorted(oldest)
  - result[k]
  replies:
  - piece: '[newer, oldest]'
    gap: 1
    note: 'The old values are written last and win. `merge({''ALD'': 20, ''BIR'': 54}, {''ALD'': 22, ''BIR'': None})`
      returns `{''ALD'': 20, ''BIR'': 54}`.'
  - piece: sorted(oldest)
    gap: 2
    note: 'Keys that are only in the newer file get lost. `merge({''ALD'': 20}, {''BIR'': 54})` returns `{''ALD'':
      20}`.'
  - piece: result[k]
    gap: 3
    note: 'In Python, 0 counts as false, so a real value of 0 is thrown away. `merge({''CED'': 5}, {''CED'': 0})`
      returns `{}`.'
  reference_answer: Go from old to new, so that the newest value wins. Then sort and drop the markers. A real engine
    reads both files side by side and does not load them whole.
  difficulty: 4
- key: compaction-and-tombstones-do-4
  concept: compaction-and-tombstones
  kind: check
  dimension: comprehension
  format: choice
  prompt: A customer is deleted from a database with sorted files that are never changed. The program reports success.
    Is the data gone from the disk?
  options:
  - text: Yes, since a read no longer finds the record
    note: A read stops at the marker. The old record lies in an older file, behind it.
  - text: 'Not yet: it stays until its file is merged'
    correct: true
  - text: No, and it can never be removed
    note: Compaction writes a new file without the record and then deletes the old files.
  reference_answer: This matters if a law or a contract sets a date for deletion. Check when compaction reaches the
    old files, and do not forget the backups.
  difficulty: 3
- key: log-structured-storage-recall-1
  concept: log-structured-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is adding to the end of a file a quick way to write?
  options:
  - text: The old value need not be found or changed
    correct: true
  - text: The file is always held in memory
    note: The log is on disk. That is what saves it from a crash.
  - text: Nothing has to be written until later
    note: The record is written right away. It is only written in an easy place.
  reference_answer: One write goes after the other. There is no search for the old value first.
  difficulty: 1
- key: log-structured-storage-recall-2
  concept: log-structured-storage
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A log file contains five records for the same key. Which one counts?
  options:
  - text: The first
    note: It is the oldest. The later ones were written because the value had changed.
  - text: The one that occurs most often
    note: Records do not vote. Their order in the file decides.
  - text: The last
    correct: true
  reference_answer: The newest record hides all earlier ones. They stay in the file until a clean-up.
  difficulty: 1
- key: log-structured-storage-solve-1
  concept: log-structured-storage
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'A weather station adds one record to a file for each reading: north=4, south=9, north=5, east=7, north=3,
    south=8. Nothing is removed. Type the numbers.'
  typed: true
  accept:
  - - three
    - Three
    - THREE
  - - eight
    - Eight
    - EIGHT
  - - six
    - Six
    - SIX
    - 6 records
    - 6 RECORDS
  text: |-
    The current value of north is {{3}}.
    The current value of south is {{8}}.
    The file holds {{6}} records, but only 3 of them are still needed.
  decoys:
  - '4'
  - '9'
  replies:
  - piece: '4'
    gap: 1
    note: That is the first reading of north. Two more came after it.
  - piece: '9'
    gap: 2
    note: South was measured again at the end.
  reference_answer: For each key only the last record counts. The other three are waste that a clean-up can remove.
  difficulty: 2
- key: log-structured-storage-solve-2
  concept: log-structured-storage
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer describes a storage engine that only adds to the end of a file. One line is wrong. Find it and
    fix it.
  lines:
  - Each write adds a record to the end of the file.
  - The index in memory points to the newest record of each key.
  - A changed value overwrites the old record in the file.
  - After a restart, the index is built again from the file.
  wrong: 2
  fix: A changed value is added as a new record.
  decoys:
  - A changed value is kept only in memory until the next restart.
  - A changed value removes the old record from the file.
  replies:
  - piece: A changed value is kept only in memory until the next restart.
    note: A crash would then lose the change. The file has to know about it.
  - piece: A changed value removes the old record from the file.
    note: To cut a record out, all later bytes would have to move. The engine never touches old bytes.
  reference_answer: The new value could also be longer than the old one and would not fit into its place.
  difficulty: 3
- key: log-structured-storage-solve-3
  concept: log-structured-storage
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A parking service gets 5,000 updates per second for 20,000 sensors, and an app asks for single sensors by
    their number. All sensor numbers fit easily into memory. Is a file that only grows, with an index in memory, a
    reasonable start?
  options:
  - text: No, because the file cannot hold several values per sensor
    note: It holds them all. The index leads to the newest.
  - text: Yes, if old records are cleaned up from time to time
    correct: true
  - text: No, because each read has to go through the whole file
    note: The index knows the position of the newest record. The engine jumps there.
  reference_answer: 'Few keys, many updates, lookups by key: a good fit. Without a clean-up, 5,000 records a second
    would soon fill the disk.'
  difficulty: 3
- key: sorted-segment-files-recall-1
  concept: sorted-segment-files
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the engine write its files sorted by key?
  options:
  - text: So that the newest record stands at the top
    note: The place depends on the key, not on the time. The newest file holds the newest records.
  - text: So that lookups and merges need little reading
    correct: true
  - text: So that the file can be changed later
    note: A finished file is never changed, sorted or not.
  reference_answer: In a sorted file, an index needs only a key here and there, and neighbours lie side by side.
  difficulty: 1
- key: sorted-segment-files-recall-2
  concept: sorted-segment-files
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In which order does an engine with sorted files search for a key?
  options:
  - text: The oldest file first, then the newer ones, then memory
    note: It would then meet an old value first and return it.
  - text: All files at once, and it takes the smallest value
    note: The size of a value says nothing about its age.
  - text: The table in memory, then the newest file, then older ones
    correct: true
  reference_answer: It can stop at the first hit, because nothing newer can come after it.
  difficulty: 1
- key: sorted-segment-files-solve-1
  concept: sorted-segment-files
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A sorted file has an index with only a few keys: "apple" at position 0, "grape" at 4,000, "mango" at 8,000,
    "peach" at 12,000. Where can "kiwi" be?'
  options:
  - text: Nowhere, because it is not in the index
    note: The index lists only some of the keys. It shows where to look.
  - text: Between positions 4,000 and 8,000
    correct: true
  - text: Anywhere from position 0 to 12,000
    note: The file is sorted. In the alphabet, kiwi comes after grape and before mango.
  reference_answer: Read one block and search in it. If kiwi is not there, it is not in this file.
  difficulty: 3
- key: sorted-segment-files-solve-2
  concept: sorted-segment-files
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'An engine writes its sorted table to disk whenever it holds 2 different keys. The writes come in this order:
    fox=1, ant=2, fox=3, bee=4, cat=5. Type the missing parts.'
  typed: true
  accept:
  - - Ant
    - ANT
    - ant=2
    - Ant=2
    - ANT=2
  - - Fox
    - FOX
    - fox=3
    - Fox=3
    - FOX=3
  - - Cat
    - CAT
    - cat=5
    - Cat=5
    - CAT=5
  - - three
    - Three
    - THREE
    - fox=3
    - Fox=3
    - FOX=3
  text: |-
    The first file starts with the key {{ant}}.
    The second file holds bee and {{fox}}.
    The table in memory holds {{cat}}.
    A read of fox returns {{3}}.
  decoys:
  - '1'
  replies:
  - piece: '1'
    gap: 4
    note: That record is in the first file. The search starts with the newer places.
  reference_answer: After fox=1 and ant=2 the first file is written. Then fox=3 and bee=4 fill the second one. A read
    finds fox there and stops.
  difficulty: 3
- key: sorted-segment-files-solve-3
  concept: sorted-segment-files
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program asks for all keys from D to K, in order. The engine has three sorted files and a table in memory.
    How does it answer?
  options:
  - text: It reads this range from all four and merges the results
    correct: true
  - text: It reads this range from the newest file only
    note: Keys that were not changed lately are only in the older files.
  - text: It reads the four places one after another and joins the lists
    note: Then D to K would come up to four times in a row, with old values between new ones.
  reference_answer: The ranges are sorted, so they can be merged while reading. If a key comes up several times, the
    value from the newest place counts. A Bloom filter for single keys does not help here.
  difficulty: 4
- key: compaction-and-tombstones-recall-1
  concept: compaction-and-tombstones
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does compaction do in a log-structured engine?
  options:
  - text: It merges files and drops outdated records
    correct: true
  - text: It squeezes text so that it takes less space
    note: That is compression. The two can be used together.
  - text: It moves files to another machine
    note: That would be replication or rebalancing.
  reference_answer: Without it, old records would pile up for ever, and reads would have to look into more and more
    files.
  difficulty: 1
- key: compaction-and-tombstones-recall-2
  concept: compaction-and-tombstones
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a tombstone in a storage engine?
  options:
  - text: A file that has been deleted
    note: A tombstone is a small record inside a file. It speaks about one key.
  - text: An error message for a missing key
    note: The program that reads never sees it. It only learns that there is no value.
  - text: A record that marks a key as deleted
    correct: true
  reference_answer: It hides older records of the key until compaction removes both.
  difficulty: 1
- key: compaction-and-tombstones-apply-1
  concept: compaction-and-tombstones
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A storage engine never changes its files. A key was deleted, but an old file still holds its value. Why
    does a read not return it?
  options:
  - text: A newer file holds a tombstone for that key
    correct: true
  - text: The old file was changed when the key was deleted
    note: Files are never changed after they are written.
  - text: Reads begin with the oldest file
    note: They begin with the newest.
  reference_answer: The read meets the marker first and stops there.
  difficulty: 2
- key: compaction-and-tombstones-solve-1
  concept: compaction-and-tombstones
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'An engine merges its only two files. Older file: ant=1, cow=4, dog=6. Newer file: bee=2, cow=9, dog=(deleted).
    Type the missing parts.'
  typed: true
  accept:
  - - three
    - Three
    - THREE
    - 3 records
    - 3 RECORDS
  - - nine
    - Nine
    - NINE
    - cow=9
    - Cow=9
    - COW=9
  - - Dog
    - DOG
    - dog=6
    - Dog=6
    - DOG=6
  text: |-
    The new file holds {{3}} records.
    The value of cow in it is {{9}}.
    The key {{dog}} is no longer in the file at all.
  decoys:
  - '4'
  - cow
  replies:
  - piece: '4'
    gap: 2
    note: Both files have the key. Which one is newer?
  - piece: cow
    gap: 3
    note: cow was changed, not deleted.
  reference_answer: ant=1, bee=2, cow=9. There is no older file, so the marker for dog is dropped together with dog=6.
  difficulty: 3
- key: compaction-and-tombstones-solve-2
  concept: compaction-and-tombstones
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A developer writes down the rules for compaction. One rule can bring deleted data back. Find it and fix
    it.
  lines:
  - Merge sorted files side by side into a new file.
  - If a key occurs twice, keep the newer record.
  - Drop every tombstone in every merge.
  - Delete the old files when the new one is safely on disk.
  wrong: 2
  fix: Drop a tombstone only if no older file can hold its key.
  decoys:
  - Never drop a tombstone.
  - Drop a tombstone if it is newer than the other records.
  replies:
  - piece: Never drop a tombstone.
    note: That is safe, but the markers pile up for ever. Reads have to step over all of them.
  - piece: Drop a tombstone if it is newer than the other records.
    note: A marker is always newer than what it hides. That is no reason to drop it.
  reference_answer: If the marker goes and an old record stays in a file that was not part of the merge, the next
    read finds the old record.
  difficulty: 4
- key: compaction-and-tombstones-solve-3
  concept: compaction-and-tombstones
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A job table is used as a queue: each job is written, read once and deleted, thousands of times an hour.
    The database uses sorted files with tombstones. "Give me the first open job" gets slower during the day and is
    quick again after compaction. Why?'
  options:
  - text: The table in memory gets larger all day
    note: It is written to disk as soon as it is full, and starts empty again.
  - text: The read steps over thousands of tombstones
    correct: true
  - text: The jobs are no longer sorted by their key
    note: Each file stays sorted. Look at what the read meets before the first open job.
  reference_answer: Every finished job leaves a marker in front of the open ones. A queue is a bad fit for this kind
    of engine, unless each day gets its own table or partition that is dropped as a whole.
  difficulty: 4
- key: compaction-and-tombstones-solve-4
  concept: compaction-and-tombstones
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An engine has written 5 files with 1,000 records each. Together they contain 1,800 different keys. The newest
    record of 200 of these keys is a tombstone. All five files are merged into one, and no older files exist. How
    many records does the new file have?
  answer: 1600
  tolerance: 0
  unit: records
  reference_answer: 'One record for each key that is still alive: 1,800 - 200 = 1,600. The other 3,400 of the 5,000
    records were old versions, deleted values and markers.'
  difficulty: 3
- key: log-structured-storage-connect-1
  concept: log-structured-storage
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: An event log for orders and the log file of a storage engine both only grow at the end. The engine throws
    away old records during compaction. May the shop do the same with its order events, and keep only the newest event
    of each order?
  options:
  - text: Yes, since both are logs and work alike
    note: They look alike. But ask what one record stands for in each of them.
  - text: Yes, if the newest event is never deleted
    note: '"Shipped" does not contain the amount or the day of payment. These stood in earlier events.'
  - text: 'No: the state needs all of the events'
    correct: true
  reference_answer: In the engine, each record holds the whole value of its key, so the newest is enough. An event
    holds only a change.
  difficulty: 4
- key: sorted-segment-files-connect-1
  concept: sorted-segment-files
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A storage engine keeps sorted files on disk and, in memory, a small index and a filter for each file. A
    crash wipes the memory. The sorted files are fine. What can be rebuilt from them?
  options:
  - text: The index and the filters, since both are derived from the files
    correct: true
  - text: Nothing, because the index is the only way into the files
    note: A file can also be read from start to end. That is slow, but it is enough.
  - text: Everything, also the newest writes that were only in memory
    note: Those are not in any sorted file yet. For them the engine needs its log.
  reference_answer: The files are the original for the index and the filters. For the newest writes, the log on disk
    is the original. So each part has its own way back.
  difficulty: 3
- key: log-structured-storage-distinguish-1
  concept: log-structured-storage
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: Engine A overwrites each value in its old place. Engine B appends every write to the end of a file. Both store
    100 keys, each record has 32 bytes, and each key is written 50 times. Before any cleanup, how many bytes larger is
    B's file than A's?
  answer: 156800
  tolerance: 0
  unit: bytes
  reference_answer: 'A holds one record per key: 100 × 32 = 3,200 bytes. B holds every write: 5,000 × 32 = 160,000 bytes.
    The difference is 156,800.'
  difficulty: 3
- key: log-structured-storage-transfer-1
  concept: log-structured-storage
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A game saves settings by appending lines. It crashed during the last write, so that line is cut off and has
    no newline. Fill the gaps so that `load` returns `{''theme'': ''light'', ''font'': ''12''}` for `''theme=dark\nfont=12\ntheme=light\nfon''`.'
  code: true
  text: |-
    def load(data):
        latest = {}
        for line in {{data.split('\n')[:-1]}}:
            key, value = line.split('=')
            {{latest[key] = value}}
        return latest
  decoys:
  - data.split('\n')
  - data.split('\n')[1:]
  - latest.setdefault(key, value)
  replies:
  - piece: data.split('\n')
    gap: 1
    note: The cut piece `fon` has no `=`, so unpacking it raises a `ValueError`.
  - piece: data.split('\n')[1:]
    gap: 1
    note: This drops the first record and keeps the cut one, which raises a `ValueError`.
  - piece: latest.setdefault(key, value)
    gap: 2
    note: The first value of each key is kept, so theme stays `dark`.
  reference_answer: Splitting at newlines leaves the unfinished piece last, so drop it. Among the finished records, a
    later one replaces an earlier one.
  difficulty: 3
- key: sorted-segment-files-distinguish-1
  concept: sorted-segment-files
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Compare a sorted segment file with a log that keeps records in the order of arrival. Both are on disk with no
    full index in memory. Which does each statement describe?
  groups:
    Sorted segment:
    - All keys from D to F lie in one stretch
    - Two files merge in one pass, a record of each at hand
    - An index of one key per block is enough
    Append-only log:
    - A write can go to the end the moment it arrives
    - A key may be anywhere, so all of it may be read
    - The last record in the file is the latest write
  replies:
  - piece: All keys from D to F lie in one stretch
    note: Sorted keys keep neighbours together.
  - piece: Two files merge in one pass, a record of each at hand
    note: The smaller key of the two is always next.
  - piece: An index of one key per block is enough
    note: The key between two indexed keys can only be in one block.
  - piece: A write can go to the end the moment it arrives
    note: Nothing has to be sorted first.
  - piece: A key may be anywhere, so all of it may be read
    note: Without order or an index there is no shortcut.
  - piece: The last record in the file is the latest write
    note: Records are in the order of time.
  reference_answer: Sorting is what allows ranges, one-pass merging and a sparse index. A log pays nothing at write time
    and offers none of these.
  difficulty: 3
- key: sorted-segment-files-transfer-1
  concept: sorted-segment-files
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A dictionary file is sorted and cut into blocks. `first_keys` holds the first word of each block. `block_for`
    must return the block that would hold a word, for every word from the first key on. One line is wrong. Find it and
    fix it.
  code: true
  lines:
  - import bisect
  - 'def block_for(first_keys, word):'
  - '    return bisect.bisect_left(first_keys, word) - 1'
  wrong: 2
  fix: '    return bisect.bisect_right(first_keys, word) - 1'
  decoys:
  - '    return bisect.bisect_right(first_keys, word)'
  - '    return bisect.bisect_left(first_keys, word)'
  replies:
  - piece: '    return bisect.bisect_right(first_keys, word)'
    note: 'This is one block too far: `ant` of `[''ant'', ''fox'', ''owl'']` gives 1 in place of 0.'
  - piece: '    return bisect.bisect_left(first_keys, word)'
    note: 'A word inside a block then gets the next block: `cat` gives 1.'
  reference_answer: The block is the last one whose first word is not larger than the word. `bisect_right` minus 1 gives
    exactly that, also when the word starts a block.
  difficulty: 3
- key: compaction-and-tombstones-distinguish-1
  concept: compaction-and-tombstones
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: order
  prompt: An engine's memory table is flushed to a new file whenever you are told so. Put the life of the key `eve` in
    order, from its first write until no file holds it. One step is wrong. Leave it out.
  items:
  - '`eve = 5` is written into the memory table'
  - A flush makes a file that holds `eve = 5`
  - Deleting `eve` puts a tombstone into memory
  - A second flush makes a file with the tombstone
  - Compaction of all files leaves `eve` out
  decoys:
  - The delete removes `eve` from the first file
  replies:
  - piece: The delete removes `eve` from the first file
    note: A finished file is never changed.
  - piece: A flush makes a file that holds `eve = 5`
    before: '`eve = 5` is written into the memory table'
    note: A flush writes what is in memory, so the value must be there first.
  - piece: Deleting `eve` puts a tombstone into memory
    before: A flush makes a file that holds `eve = 5`
    note: Deleted before the first flush, the value would never reach a file as `eve = 5`.
  - piece: A second flush makes a file with the tombstone
    before: Deleting `eve` puts a tombstone into memory
    note: The second file can hold the tombstone only once it is in memory.
  - piece: Compaction of all files leaves `eve` out
    before: A second flush makes a file with the tombstone
    note: Compaction works on files, and the tombstone is not in one yet.
  reference_answer: A flush only writes memory to a new file and never edits an old one. Compaction is the step that reads
    the files and can drop both the value and the tombstone.
  difficulty: 3
- key: compaction-and-tombstones-transfer-1
  concept: compaction-and-tombstones
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: 'A contacts app syncs a phone and a laptop: each sync keeps every contact that either one has, with the newest
    edit. Ana deletes Eve on the phone by removing the row. What happens at the next sync, and what prevents it?'
  options:
  - text: Eve returns. The phone must keep a dated deletion mark
    correct: true
  - text: Eve stays deleted, as the phone made the newest change
    note: Removing the row leaves no change to compare. The merge only sees a contact on the laptop.
  - text: Eve comes back. The phone must sync twice in a row
    note: The second sync finds Eve on both devices, so nothing improves.
  reference_answer: A missing row cannot say that something was deleted. A marker with a time is a newer edit than the
    laptop's copy, so it wins.
  difficulty: 3
---

## The notebook that only grows {#log-structured-storage}
<!-- locator: Idea 1 -->
<!-- concept: log-structured-storage -->
<!-- level: beginner -->

The quickest way to take a note is to write it on the next free line. You never search for the old note to rub it out. If something changes, write the new version below. The last one counts.

- Line 1: Alder 20
- Line 2: Birch 54.5
- Line 3: Alder 22

What is the price of Alder? 22, because line 3 comes after line 1.

Reading is harder: you have to find the last line about Alder. So keep a small slip of paper: "Alder: line 3. Birch: line 2." With each new line, correct the slip.

Many databases store data like this. The notebook is a file, called a **log**. The slip is an **index**, kept in memory.

<!-- level: intermediate -->

The notebook with its slip becomes a small storage engine. Each write adds a record to the end of a file, and an index in memory notes where it starts. A record is `key=value` plus one byte for the end of the line.

- `ALD=20` starts at 0 and takes 7 bytes
- `BIR=54.5` starts at 7 and takes 9 bytes
- `ALD=22` starts at 16
- `CED=80` starts at 23
- `ALD=24.5` starts at 30

The index now says ALD: 30, BIR: 7, CED: 23. To read ALD, jump to position 30. That is one step, however long the file is.

The record at 16 was not changed. It is simply out of date. That is the idea of **log-structured storage**: finished bytes are never touched again.

After a restart, the memory is empty. The engine reads the file once from the start and builds the index again.

<!-- level: advanced -->

This design exists. Bitcask, the engine described for the database Riak, keeps every key in memory with the position of its newest record. It writes small "hint files" so that the index is rebuilt quickly after a restart.

Why not change the value in place? Three reasons:

- The new value may be longer and not fit.
- A crash in the middle of a change can leave half of the old and half of the new. A half-written record at the *end* is easy to notice, if each record has a checksum, and to cut off.
- Readers can go on reading old files while new records are added elsewhere.

There are two limits. All keys must fit into memory. And a question for a *range*, such as all tickers from A to C, gets no help, because the file is in the order of writing.

A write is safe only when it has reached the disk. Until then it may still sit in a buffer of the operating system.


## Sorted piles {#sorted-segment-files}
<!-- locator: Idea 2 -->
<!-- concept: sorted-segment-files -->
<!-- level: beginner -->

Forms arrive in any order. You put them on your desk and keep them sorted by name. When the desk is full, you put the sorted pile in a box and start again.

After a while there are several boxes. Each one is sorted inside.

You look for "Birch". Look on the desk first, since the newest forms are there. Then in the newest box, then in the one before. Because each box is sorted, you open it at the right place at once.

If you find Birch, stop. Older boxes can hold only older forms.

A storage engine does the same. The desk is a table in memory. A box is a **sorted file**, or **segment**, that is never changed again.

<!-- level: intermediate -->

The desk is called the **memtable**, and a sorted box on disk is an **SSTable**, a sorted string table. This engine writes the memtable out when it holds 3 keys.

1. CED=80, ALD=20 and BIR=54 arrive. The first file: ALD=20, BIR=54, CED=80.
2. ELM=10, ALD=22 and BIR=55 arrive. The second file: ALD=22, BIR=55, ELM=10.
3. ALD=24 arrives and stays in memory for now.

**Reading**, newest first: ALD is found in memory. BIR is in the second file: 55. For CED the engine looks in memory, in the second file and in the first.

Sorted files need only a small index, with one key for each block. If a block starts at BIR and the next one at ELM, then CED can only be in the first of these.

And if the machine crashes while records are only in memory? For that, each write also goes to an unsorted log on disk. The log is deleted once the sorted file is written.

<!-- level: advanced -->

The whole design is called an **LSM-tree**, a log-structured merge-tree, after a paper from 1996. LevelDB, RocksDB and Cassandra use it.

The worst case is a key that does not exist: every file has to say no. A **Bloom filter** for each file helps. It answers "surely not here" or "perhaps". According to the RocksDB documentation, about 10 bits per key give 1% false alarms. It never misses a key that is present. It helps with single keys and not with a range.

For a range, the engine opens all files that may contain it and merges them while reading.

Writing is cheap at first, but the price comes later. If records arrive faster than files can be merged, the number of files grows and every read gets slower. RocksDB then slows down or even stops new writes on purpose.

**Where the picture breaks down:** a box of paper has to be taken from the shelf. A file that was used a moment ago is often still in memory, so looking into several files need not mean several trips to the disk.


## The clean-up {#compaction-and-tombstones}
<!-- locator: Idea 3 -->
<!-- concept: compaction-and-tombstones -->
<!-- level: beginner -->

The boxes fill the room. Many forms in them are out of date: Alder has one in each box, and only the newest counts.

So you clean up. Take two sorted boxes and put them side by side. Always take the form whose name comes first. If both boxes have the same name, keep the newer form and throw the older away. The result is one box, sorted again.

What if Birch has left? You must not change old boxes. So you put in a note: "Birch: gone." Whoever searches finds this note first and stops.

May you throw the note away at the next clean-up? Only if no older box still has a form for Birch. Otherwise Birch comes back!

The clean-up is called **compaction**, and the note is a **tombstone**.

<!-- level: intermediate -->

The notes and boxes of the clean-up, with real records. X marks a tombstone.

- Oldest file: ALD=20, BIR=54, CED=80
- Middle file: ALD=22, BIR=55, ELM=10
- Newest file: ALD=24, BIR=X, FIR=31

**Merge the two newer files.** Read them side by side, and keep the newer record of each key: ALD=24, BIR=X, ELM=10, FIR=31. The tombstone stays, because the oldest file still says BIR=54.

**Merge the result with the oldest file.** ALD=24, CED=80, ELM=10, FIR=31. Now nothing older is left, so the tombstone is dropped together with BIR=54.

Nine records became four. If the first merge had dropped the tombstone, a read of BIR would have found 54 in the oldest file. A deleted value would have come back.

The merge writes a *new* file. Readers use the old files until it is complete. So a crash in the middle does no harm: the half-finished file is thrown away.

<!-- level: advanced -->

Which files should be merged, and when? Two families of answers:

- **Size-tiered**: wait until there are several files of similar size, then merge them into a larger one. Each record is rewritten less often, but more old records lie around, and a large merge needs much free space.
- **Levelled**: files are kept in levels, each several times larger than the one before. Within a level, except the first, no key occurs twice. Reads look into fewer files, and records are rewritten more often.

With several machines, tombstones need extra care. If one copy of the data was offline and missed the deletion, it can bring the old value back later. So Cassandra keeps a tombstone for at least 10 days by default (`gc_grace_seconds`), and expects a repair to run within that time.

**Where the picture breaks down:** you clean up on a quiet afternoon. A database has to do it while requests come in, and both compete for the same disk. Compaction that falls behind is a common cause of slow reads.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the part on storage engines that write logs.
- [Bitcask](https://riak.com/assets/bitcask-intro.pdf): a short paper on a log with an index in memory.
- [The Log-Structured Merge-Tree](https://www.cs.umb.edu/~poneil/lsmtree.pdf) by O'Neil and others, 1996.
- [How LevelDB is built](https://github.com/google/leveldb/blob/main/doc/impl.md): files, levels, compactions and deletion markers in a real engine.
