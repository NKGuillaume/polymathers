---
slug: design-a-paste-service
title: Design a paste service
objectives:
- Choose a key length from the number of items
- Remove expired data without a scan of the whole table
concepts:
- short-key-generation
- data-expiry
exercises:
- key: short-key-generation-recall-1
  concept: short-key-generation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why are random keys often preferred to a counter for public links?
  options:
  - text: The next link cannot be guessed
    correct: true
  - text: Random keys can never collide
    note: They can. A counter is the one that never collides.
  - text: Random keys take less space
    note: Seven characters need the same space either way.
  reference_answer: With a counter, whoever has link 5001 can try 5002.
  difficulty: 1
- key: short-key-generation-recall-2
  concept: short-key-generation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Two servers draw the same random key at the same moment. What makes sure that only one gets it?
  options:
  - text: A unique constraint in the database
    correct: true
  - text: A check with SELECT before the insert
    note: Both can check, find the key free, and then both insert it.
  - text: A longer pause between two writes
    note: This makes it rarer, and does not rule it out.
  reference_answer: The insert that comes second fails, and that server draws a new key.
  difficulty: 1
- key: short-key-generation-apply-1
  concept: short-key-generation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A service adds 10 million links a month. How many million links does it hold after 3 years, if none is
    deleted?
  answer: 360
  tolerance: 0
  unit: million
  reference_answer: 10 million × 36 months. With $62^7$, about 3.5 trillion keys, only one key in 9,800 is in use.
  difficulty: 2
- key: data-expiry-recall-1
  concept: data-expiry
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes expiry exact to the second?
  options:
  - text: The check when the link is opened
    correct: true
  - text: The job that deletes old rows at night
    note: The job may be hours late, and nobody notices.
  - text: The index on the column with the dates
    note: It makes the job quick. It decides nothing.
  reference_answer: Deleting may be late, as long as the check on read is always done.
  difficulty: 1
- key: data-expiry-recall-2
  concept: data-expiry
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the clean-up job delete in small batches?
  options:
  - text: So that it does not block other work for long
    correct: true
  - text: So that fewer rows are deleted in the end
    note: In the end the same rows are gone.
  - text: So that no index is needed for the search
    note: Without the index, each batch would read the whole table.
  reference_answer: One huge delete holds locks for a long time, and followers fall behind.
  difficulty: 1
- key: data-expiry-apply-1
  concept: data-expiry
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Half of 10 million new texts a month expire after one month. The other half stay. Each needs 1.27 KB.
    How many GB does the service add per month in the long run? Count 1 GB as a million KB.
  answer: 6.35
  tolerance: 0.05
  unit: GB
  reference_answer: 'The 5 million that stay: 5 million × 1.27 KB = 6.35 GB. The others only take up a constant
    6.35 GB.'
  difficulty: 2
- key: short-key-generation-connect-1
  concept: short-key-generation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'The paste service has 40 reads and 4 writes per second, on one database that can do 1,000 simple requests
    per second. The interviewer asks: "Traffic grows tenfold. What fails first?"'
  options:
  - text: 'Nothing yet: 440 requests are within the limit'
    correct: true
  - text: The keys, as 7 characters are not enough
    note: Tenfold is 3.6 billion links in 3 years, out of 3.5 trillion keys.
  - text: The database, so it has to be sharded now
    note: 440 is less than half of what it can do. Sharding would solve no problem.
  reference_answer: 'Say so, and name the next limit: at about 23 times today''s load the database is full, and
    reads can go to a cache.'
  difficulty: 3
- key: short-key-generation-do-1
  concept: short-key-generation
  kind: check
  dimension: application
  format: blanks
  prompt: A key uses 62 different characters. How long must it be, so that at most 1 in 1,000 possible keys is used
    by 360 million links? Fill the gaps so that the program prints 7.
  code: true
  text: |-
    links = 360_000_000
    length = 1
    while {{62}} ** length < links * {{1_000}}:
        length {{+= 1}}
    print(length)
  decoys:
  - '10'
  - '100'
  - -= 1
  reference_answer: $62^6$ is about 57 billion, less than 360 billion. $62^7$ is 3.5 trillion, which is enough.
  difficulty: 2
- key: short-key-generation-do-2
  concept: short-key-generation
  kind: check
  dimension: application
  format: order
  prompt: Create a link with a random key. Put the steps in order.
  items:
  - Draw 7 random characters
  - Try to insert the row with this key
  - If the key is taken, draw again and repeat
  - Return the link to the user
  reference_answer: The insert itself is the check. The user gets the link only when the row is stored.
  difficulty: 2
- key: short-key-generation-solve-3
  concept: short-key-generation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Links must be hard to guess. Find the line that makes them guessable, and fix it. (`secrets` is Python's
    module for safe random values.)
  code: true
  lines:
  - import secrets, string
  - letters = string.ascii_letters + string.digits
  - 'def new_key(count):'
  - '    return str(count + 1)'
  wrong: 3
  fix: '    return "".join(secrets.choice(letters) for _ in range(7))'
  decoys:
  - '    return str(count + 1).zfill(7)'
  - '    return letters[count % 62] * 7'
  reference_answer: A counter gives the next key away. A leading row of zeros or a repeated letter does not hide
    it.
  difficulty: 2
- key: data-expiry-do-1
  concept: data-expiry
  kind: check
  dimension: application
  format: sort
  prompt: Which job must be exact, and which may be late?
  groups:
    Must be exact:
    - Refuse a link whose date has passed
    May be late:
    - Delete expired rows from the table
    - Count last month's visits from the log
  reference_answer: The user sees the check. Nobody sees whether the row was deleted a night later.
  difficulty: 2
- key: data-expiry-do-2
  concept: data-expiry
  kind: check
  dimension: application
  format: blanks
  prompt: Make expiry exact on read. Fill the gaps so that an expired text is not shown.
  code: true
  text: |-
    def read(row, now):
        if row is None or row["expires_at"] {{<=}} now:
            return {{"not found"}}
        return {{row["text"]}}
  decoys:
  - '>='
  - row["key"]
  - '"expired rows"'
  reference_answer: If the end date is now or earlier, the text is no longer shown, even if the row still exists.
  difficulty: 2
- key: data-expiry-solve-3
  concept: data-expiry
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A clean-up job for a table with 300 million rows. Find the line that blocks other work, and fix it.
  lines:
  - An index on `expires_at` finds the expired rows.
  - Delete all 5 million expired rows in one statement.
  - The job runs when there is little traffic.
  - Every read still checks the date.
  wrong: 1
  fix: Delete 1,000 expired rows at a time, with a short pause.
  decoys:
  - Delete all 5 million expired rows twice, to be sure.
  - Lock the table, then delete the 5 million expired rows.
  reference_answer: Small batches hold their locks only briefly, and followers can keep up.
  difficulty: 2
- key: short-key-generation-distinguish-1
  concept: short-key-generation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A link service can number its links with a counter or draw random keys with a safe generator. Which does
    each line describe?
  groups:
    Counter:
    - A clash can never happen
    - The next key is easy to guess
    - A link shows roughly how many came before
    Random key:
    - An insert may fail and need a new try
    - One link tells nothing about the next
    - A unique constraint is what stops clashes
  replies:
  - piece: A clash can never happen
    note: Each number is handed out once.
  - piece: The next key is easy to guess
    note: It is the last one plus one.
  - piece: A link shows roughly how many came before
    note: The number itself counts them.
  - piece: An insert may fail and need a new try
    note: The same key can be drawn twice.
  - piece: One link tells nothing about the next
    note: Each key is drawn on its own.
  - piece: A unique constraint is what stops clashes
    note: Two draws can give the same key.
  reference_answer: A counter never clashes but gives the next key away. A random key hides the next one but can clash.
  difficulty: 3
- key: short-key-generation-transfer-1
  concept: short-key-generation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Parcel lockers open with a random 6 digit code, from 000000 to 999999. Right now 2,000 different codes open
    a locker. A stranger types one random code. The chance that it opens a locker is 1 in how many?
  answer: 500
  tolerance: 0
  reference_answer: 'There are 1,000,000 codes and 2,000 are in use: 1,000,000 / 2,000 = 500. A longer code would
    make guessing harder.'
  difficulty: 3
- key: data-expiry-distinguish-1
  concept: data-expiry
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A coupon ends at 12:00. The app checks the date at each use. A clean-up job deletes ended rows at 03:00
    each night. A customer tries the coupon at 12:05.
  text: |-
    The row is {{still in the table}}.
    The coupon is {{refused}}.
  decoys:
  - already deleted
  - accepted
  replies:
  - piece: already deleted
    note: The job runs at 03:00, so it has not run since 12:00.
  - piece: accepted
    note: The app checks the date at each use, and 12:00 has passed.
  reference_answer: The check on read is exact. The clean-up may be hours late without harm.
  difficulty: 3
- key: data-expiry-transfer-1
  concept: data-expiry
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  code: true
  prompt: A gym pass must stop working at its end time, although ended passes are removed only at night. At time 20
    this should print False True. Fix the line.
  lines:
  - from types import SimpleNamespace as GymPass
  - 'def may_enter(p, now):'
  - '    return not p.removed_by_job'
  - old = GymPass(ends=10, removed_by_job=False)
  - new = GymPass(ends=30, removed_by_job=False)
  - print(may_enter(old, 20), may_enter(new, 20))
  wrong: 2
  fix: '    return now < p.ends'
  decoys:
  - '    return now > p.ends'
  - '    return p.ends > 0'
  replies:
  - piece: '    return now > p.ends'
    note: This lets in only the passes that have ended.
  - piece: '    return p.ends > 0'
    note: This never looks at the time now, so no pass ever ends.
  reference_answer: Check the end time when the pass is used. The night job only tidies up.
  difficulty: 3
---

## Names for 360 million notes {#short-key-generation}
<!-- locator: Idea 1 -->
<!-- concept: short-key-generation -->
<!-- level: beginner -->

A cloakroom gives you a ticket with a number. With two digits it has room for 100 coats. For more coats it needs longer numbers.

Now somebody asks: "Design a service where people store a text and get a short link." Each text needs a ticket too.

You could count: 1, 2, 3. Simple, but then anybody can guess the next one and read it. Or you draw the ticket at random. Then nobody can guess it, but now and then you draw one that is taken. So you check, and draw again.

<!-- level: intermediate -->

**The question:** users paste a text and get a link. Assume 10 million new texts and 100 million reads a month.

**Load:** 4 writes and 40 reads per second. **Links in 3 years:** 10 million × 36 = 360 million.

**Key length:** with a-z, A-Z and 0-9 there are 62 characters. $62^6$ is about 57 billion, and $62^7$ about 3.5 trillion.

**How to make a key:** draw 7 random characters and insert the row. A unique constraint refuses a key that is taken, and then you draw again. With 360 million keys in use, that happens once in about 9,800 tries.

A counter never collides, but its links can be guessed.

<!-- level: advanced -->

The System Design Primer takes the first 7 characters of an MD5 hash of the user's address and the time. This works, but the input can be guessed, so the link can be guessed too. A random generator made for secrets is simpler and safer, and it needs no hash. An unlisted link is still not access control: whoever has it can read the text.

Checking first and inserting afterwards has a gap between the two steps, in which another server can take the same key. Let the insert itself fail. At very high write rates, a separate service can prepare unused keys in advance and hand each server a block of them. At 4 writes per second that would be a part without a reason.


## Out of date, out of sight {#data-expiry}
<!-- locator: Idea 2 -->
<!-- concept: data-expiry -->
<!-- level: beginner -->

A shop puts yoghurt on the shelf with a date on it. At the till, the scanner refuses one that is too old. So nobody can buy it, even if it still stands on the shelf.

At night somebody walks along and throws the old ones away. If they come an hour late, no harm is done.

There are two jobs here. The *check* must be right every time. The *cleaning up* may be late.

Links that run out work the same way. Check the date when someone opens the link. Delete the text later, when there is little to do.

<!-- level: intermediate -->

Each row stores `expires_at`. Expiry then has two parts:

- **On read:** if `expires_at` has passed, answer "not found". This is exact to the second.
- **Clean-up:** a job deletes expired rows in small batches, for example 1,000 at a time. An index on `expires_at` finds them without reading the whole table.

**Storage:** one text of 1 KB and its row take about 1.27 KB. 10 million a month are 12.7 GB, or 457 GB in 3 years. Expiry keeps this smaller.

**Statistics:** monthly visit counts need not be exact at once. Write each visit to a log, count the logs in one job, and keep the count when the log is deleted.

<!-- level: advanced -->

Why small batches? One statement that deletes 5 million rows holds its locks for a long time, fills the transaction log and makes followers lag behind. A thousand rows at a time let other work pass in between.

The text itself can live in an object store, with only its address in the table. Then two things must be deleted, and the job may stop between them. Delete the row last: a row without its object can be found and handled again, but an object without a row is found by nobody. Many stores can also delete items by age on their own. That deletion is often late, sometimes by a day or more, so the check on read stays necessary.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design Pastebin.com (or Bit.ly)](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/pastebin/README.md), in The System Design Primer, adapted and recalculated.
- [secrets](https://docs.python.org/3/library/secrets.html), Python's module for random values that cannot be guessed.
