---
slug: copies-with-a-plan
title: Copies with a plan
objectives:
- Choose between a push and a pull CDN
- Choose when a cache is written, and know what each way can lose
concepts:
- content-delivery-networks
- cache-update-strategies
exercises:
- key: content-delivery-networks-recall-1
  concept: content-delivery-networks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a pull CDN fetch a file from the origin?
  options:
  - text: When somebody first asks an edge for it
    correct: true
  - text: When you upload the file to the origin
    note: Uploading in advance to the edge would be push.
  - text: Each time that anybody asks for it
    note: Then the copy at the edge would be of no use.
  reference_answer: The first visitor waits a little. The next ones get the copy.
  difficulty: 1
- key: content-delivery-networks-recall-2
  concept: content-delivery-networks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the origin?
  options:
  - text: Your own server, which has the original
    correct: true
  - text: The edge server that is closest to a user
    note: It holds only a copy.
  - text: The country in which the first user lives
    note: The word is about the data, not about people.
  reference_answer: The edge asks the origin for whatever it does not have.
  difficulty: 1
- key: content-delivery-networks-apply-1
  concept: content-delivery-networks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A game maker releases an update of 40 GB at noon, in all countries at once. What is the best plan?
  options:
  - text: Push the file to the edges before noon
    correct: true
  - text: Let each edge pull the file after noon
    note: All edges would ask the origin for 40 GB in the same minutes.
  - text: Send the file to all from the origin
    note: The origin would carry the whole load, over long distances.
  reference_answer: The time and the file are known, so nothing has to be left to the first request.
  difficulty: 2
- key: cache-update-strategies-recall-1
  concept: cache-update-strategies
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which strategy confirms a write before the database has it?
  options:
  - text: Write-behind
    correct: true
  - text: Write-through
    note: It waits for both the cache and the database.
  - text: Cache-aside
    note: Here the app writes to the database first.
  reference_answer: That makes it quick, and also risky.
  difficulty: 1
- key: cache-update-strategies-recall-2
  concept: cache-update-strategies
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who loads a missing value in cache-aside?
  options:
  - text: The application, after a miss
    correct: true
  - text: The database, after each write
    note: The database does not know about the cache.
  - text: The user, by loading the page twice
    note: Users need not know that there is a cache.
  reference_answer: The app looks in the cache, then asks the database, and keeps the answer.
  difficulty: 1
- key: cache-update-strategies-apply-1
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A video site gets 50,000 new views each second. Losing a few seconds of counts in a crash is acceptable.
    Which strategy saves the database the most work?
  options:
  - text: Write-behind, saving the totals every few seconds
    correct: true
  - text: Write-through, saving each view in both places at once
    note: The database would get all 50,000 writes each second.
  - text: Cache-aside, deleting the count at each new view
    note: The database still gets each write, and the reads as well.
  reference_answer: Many changes to one count become a single write.
  difficulty: 2
- key: cache-update-strategies-connect-1
  concept: cache-update-strategies
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A news site keeps its front page at the edge for 60 seconds. Whenever the copy runs out, readers wait
    two seconds for a new one. How do you remove the wait and keep the news as fresh?
  options:
  - text: Renew the copy shortly before it runs out
    correct: true
  - text: Cut the time to live to ten seconds
    note: Then readers wait six times as often.
  - text: Keep each copy for a whole day
    note: Nobody would wait, but the news would be a day old.
  reference_answer: This is refresh-ahead. The front page is always popular, so the guess is safe.
  difficulty: 3
- key: content-delivery-networks-do-1
  concept: content-delivery-networks
  kind: check
  dimension: application
  format: sort
  prompt: Push the files in advance, or let the edge pull them?
  groups:
    Push:
    - A game update of 40 GB, due at noon
    - A film that opens in all countries on Friday
    Pull:
    - Millions of small pictures, most of them seldom seen
    - Blog pages that change now and then
  reference_answer: Push fits a few large files with a known time. Pull stores only what somebody asks for.
  difficulty: 2
- key: content-delivery-networks-do-2
  concept: content-delivery-networks
  kind: check
  dimension: application
  format: blanks
  prompt: The edge answers 95% of the requests. Fill the gaps so that the program prints 50000, the number that
    reaches the origin.
  code: true
  text: |-
    requests = 1_000_000
    hit_percent = 95
    origin = requests * ({{100}} {{-}} hit_percent) {{//}} 100
    print(origin)
  decoys:
  - '10'
  - +
  - '*'
  reference_answer: The other 5% are misses, and each of them goes to the origin.
  difficulty: 2
- key: content-delivery-networks-solve-3
  concept: content-delivery-networks
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The caching rules of a shop. Find the dangerous line and fix it.
  lines:
  - 'The logo: any cache may keep it for a year.'
  - 'The front page: any cache may keep it for a minute.'
  - 'The page "My orders": any cache may keep it for an hour.'
  - 'The price list: any cache may keep it for five minutes.'
  wrong: 2
  fix: 'The page "My orders": no shared cache may keep it.'
  decoys:
  - 'The page "My orders": any cache may keep it for ten seconds.'
  - 'The page "My orders": only the nearest edge may keep it.'
  reference_answer: Even ten seconds are enough to show one person's orders to another.
  difficulty: 3
- key: cache-update-strategies-do-1
  concept: cache-update-strategies
  kind: check
  dimension: application
  format: sort
  prompt: Which strategy is it?
  groups:
    Cache-aside:
    - Load a profile when somebody asks and it is missing
    Write-through:
    - Confirm a setting once cache and database both have it
    Write-behind:
    - Confirm a view at once, and save the totals each minute
  reference_answer: 'Ask two things: who fills the cache, and when does the database get the value?'
  difficulty: 2
- key: cache-update-strategies-do-2
  concept: cache-update-strategies
  kind: check
  dimension: application
  format: order
  prompt: 'Write-behind: put the steps in order.'
  items:
  - The app writes the value into the cache
  - The user reads "Saved"
  - The cache sends the value to the database
  - A crash of the cache can no longer lose the value
  reference_answer: Between the second and the third step, the value exists only in the cache.
  difficulty: 2
- key: cache-update-strategies-solve-3
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This should be write-through: after a crash of the cache, the value is still in the database. The program
    should print 1, but prints None. Find the line to fix.'
  code: true
  lines:
  - cache, db = {}, {}
  - 'def save(key, value):'
  - '    cache[key] = value'
  - '    return "saved"'
  - save("a", 1)
  - cache.clear()
  - print(db.get("a"))
  wrong: 3
  fix: '    db[key] = value; return "saved"'
  decoys:
  - '    cache[key] = value; return "saved"'
  - '    db[key] = cache; return "saved"'
  reference_answer: Write-through confirms only after both places have the value.
  difficulty: 3
- key: content-delivery-networks-distinguish-1
  concept: content-delivery-networks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A shop's servers are in Brazil. Its CDN only keeps copies of files. Does the CDN help with each problem?
  groups:
    It helps:
    - Pictures load slowly in Japan
    - A popular video uses up the origin's bandwidth
    It does not help:
    - Saving an order from Japan is slow
    - A private balance is slow to compute
  replies:
  - piece: Pictures load slowly in Japan
    note: A copy in Japan cuts the long trip.
  - piece: A popular video uses up the origin's bandwidth
    note: The edges send the video, not the origin.
  - piece: Saving an order from Japan is slow
    note: A write must reach the database in Brazil.
  - piece: A private balance is slow to compute
    note: It belongs to one person, so no shared copy may be kept.
  reference_answer: A CDN helps when the same answer can be kept near many readers. A change or a private answer
    still needs the origin.
  difficulty: 3
- key: content-delivery-networks-transfer-1
  concept: content-delivery-networks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A radio station's new 50 MB episode is downloaded 20,000 times. The CDN has 30 edges and no origin shield.
    Every edge gets requests, pulls the file once and keeps it. How many MB does the origin send?
  answer: 1500
  tolerance: 0
  unit: MB
  reference_answer: 'Each of the 30 edges misses once: 30 x 50 MB = 1,500 MB. The listeners get 1,000,000 MB from
    the edges.'
  difficulty: 3
- key: cache-update-strategies-distinguish-1
  concept: cache-update-strategies
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: The database holds a score of 5. The app saves 10, then 20, and both are confirmed. Then the cache crashes
    and loses its data. A write-behind cache here saves to the database only at night, and night has not come.
  text: |-
    With write-through, the database holds {{20}}
    With write-behind, it holds {{5}}
  decoys:
  - '10'
  - nothing
  replies:
  - piece: '10'
    note: Both saves happened before the crash, and neither way keeps just the first one.
  - piece: nothing
    note: The database did not crash. It still has what it had.
  reference_answer: Write-through confirms after the database has the value. Write-behind confirms first, so unsaved
    changes die with the cache.
  difficulty: 3
- key: cache-update-strategies-transfer-1
  concept: cache-update-strategies
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A school gradebook's cache loses its data when it restarts. No confirmed grade may be lost, and students
    must see a new grade at once. Fix the plan.
  lines:
  - A teacher saves a grade.
  - The app writes it into the cache.
  - It says "saved", and fills the database at night.
  - Students read grades from the cache.
  wrong: 2
  fix: It writes the database, then says "saved".
  decoys:
  - It says "saved", and fills the database hourly.
  - It says "saved", and never fills the database.
  replies:
  - piece: It says "saved", and fills the database hourly.
    note: Up to an hour of confirmed grades can still be lost.
  - piece: It says "saved", and never fills the database.
    note: Then every grade is lost at the next restart.
  reference_answer: 'This is write-through: cache and database both have the grade before the teacher hears "saved".'
  difficulty: 3
---

## A bookshop in every city {#content-delivery-networks}
<!-- locator: Idea 1 -->
<!-- concept: content-delivery-networks -->
<!-- level: beginner -->

A publisher in Lisbon sells a book all over the world. Posting each copy from Lisbon takes weeks. So shops in many cities keep copies.

How do the copies get there? There are two ways.

The publisher can send them *before* anybody asks. This is good for a big release day. But some shops will be left with books that nobody buys.

Or a shop orders a book when the *first* customer asks for it. That customer waits. The next ones do not.

Websites use shops of this kind for pictures, videos and pages.

<!-- level: intermediate -->

A **content delivery network** (CDN) keeps copies on servers in many cities, the **edge**. Your own server is the **origin**.

- **Pull:** the edge fetches a file from the origin when somebody first asks, and keeps it until its TTL ends. Little work, so it is the usual choice.
- **Push:** you upload the files in advance. Good for large files with a known release time.

London to Sydney is about 17,000 km, and light in glass fibre covers 200,000 km per second:

```python
print(2 * 17_000 / 200_000)  # 0.17
```

So one trip there and back takes at least 170 ms. A copy in Sydney avoids it.

It also protects the origin. If the edge answers 96% of a million requests, only 40,000 arrive.

<!-- level: advanced -->

The worst mistake with a CDN is to cache a page that belongs to one person. The next visitor then sees a stranger's account. Mark such answers `Cache-Control: private` or `no-store`.

Each edge location has its own cache. With 300 locations, a new file can be fetched from the origin 300 times. Many CDNs offer a middle layer, often called an origin shield, so that the origin is asked once.

What counts as "the same file" is the **cache key**, often the whole URL. If each link carries its own tracking number, each is a new key, and hardly anything is a hit.

The primer describes CDNs mainly as a home for fixed files. Today they also run small programs at the edge and absorb attacks that flood a site with traffic. The bill grows with the data you send, so compare it with the cost of serving that data yourself.


## The board and the book {#cache-update-strategies}
<!-- locator: Idea 2 -->
<!-- concept: cache-update-strategies -->
<!-- level: beginner -->

A bakery writes its stock in a book in the back room. On the wall hangs a board that the customers read.

A cake is sold. What does the baker do?

*Wipe* the line on the board, and copy it from the book when somebody next asks. Or write in the book *and* on the board before the next customer. Or write only on the board, and fill in the book in the evening.

The last way is the quickest. But if somebody wipes the board at noon, half a day is lost.

A cache is the board. The database is the book.

<!-- level: intermediate -->

Four ways to keep a cache filled:

- **Cache-aside:** the app loads a value after a miss. When the data changes, it deletes the copy. A good default.
- **Write-through:** each write goes to cache and database before it is confirmed. New data is quick to read, but writes are slower.
- **Write-behind:** the cache confirms at once, and the database gets the value later. Quick writes, but a crash loses what is not yet saved.
- **Refresh-ahead:** popular copies are renewed just before they run out.

```python
cache, db, unsaved = {}, {}, set()
for views in range(1, 1001):
    cache["page 7"] = views
    unsaved.add("page 7")
for key in unsaved:
    db[key] = cache[key]
print(db, len(unsaved))  # {'page 7': 1000} 1
```

With write-behind, 1,000 changes became one write to the database.

<!-- level: advanced -->

The four can be combined. Write-through fills the cache with values that nobody may ever read, so add a TTL. A new, empty cache server gets only what is written from now on, so a miss must still load from the database.

In write-through, two writers can cross: the database ends with the second value, and the cache with the first. Deleting the copy avoids most of this, which is one reason why cache-aside deletes and does not update.

Write-behind needs a cache that keeps its data after a restart, or data that you can afford to lose. View counts, yes. Payments, no.

Refresh-ahead helps if you guess well what will be asked for. HTTP has a cousin of it, `stale-while-revalidate` (RFC 5861). For a short time, visitors get the old copy at once, while a new one is fetched in the background.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Content delivery network](https://github.com/donnemartin/system-design-primer#content-delivery-network) and [When to update the cache](https://github.com/donnemartin/system-design-primer#when-to-update-the-cache), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
- [Content delivery networks](https://web.dev/articles/content-delivery-networks), on web.dev.
