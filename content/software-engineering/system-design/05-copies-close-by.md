---
slug: copies-close-by
title: Copies close by
objectives:
- Say what a cache gains, in numbers
- Choose how long a copy may be used
concepts:
- caching
- cache-invalidation
exercises:
- key: caching-recall-1
  concept: caching
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a cache miss?
  options:
  - text: The answer is not in the cache
    correct: true
  - text: The answer in the cache is wrong
    note: That is a stale copy, which is another problem.
  - text: The answer is lost for good
    note: The original is still in the database.
  reference_answer: The request has to go to the slow place, and the answer is then kept.
  difficulty: 1
- key: caching-recall-2
  concept: caching
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a cache help most?
  options:
  - text: When many people ask for the same things
    correct: true
  - text: When each request asks for something new
    note: Then the cache never has the answer.
  - text: When data is written but hardly ever read
    note: Nobody would use the copy.
  reference_answer: The gain comes from using one answer many times.
  difficulty: 1
- key: caching-apply-1
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Out of 1,000 requests a second, 95% are answered by the cache. How many reach the database each second?
  answer: 50
  tolerance: 0
  unit: per second
  reference_answer: Only the misses get through. At 90% hits it would be 100, which is twice as many.
  difficulty: 2
- key: cache-invalidation-recall-1
  concept: cache-invalidation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a TTL of 60 seconds mean?
  options:
  - text: A copy may be used for up to 60 seconds
    correct: true
  - text: A request may take as long as 60 seconds
    note: That would be a timeout.
  - text: A copy is made once in every 60 seconds
    note: It is only fetched again when somebody asks after that time.
  reference_answer: After that, the next request gets a fresh one.
  difficulty: 1
- key: cache-invalidation-recall-2
  concept: cache-invalidation
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should happen to the cached copy when the data changes?
  options:
  - text: It should be deleted
    correct: true
  - text: It should be kept for as long as possible
    note: Then readers see the old value.
  - text: It should be copied to a second cache
    note: Then there would be two wrong copies.
  reference_answer: The next reader misses, and fetches the new value.
  difficulty: 1
- key: cache-invalidation-apply-1
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which data can safely be cached for a whole day?
  options:
  - text: The logo of the company
    correct: true
  - text: The number of seats left on a flight
    note: This changes with each booking, and an old number sells seats that are gone.
  - text: The balance of a bank account
    note: People act on this number, so it must be right.
  reference_answer: Ask what harm an old copy does. An old logo harms nobody.
  difficulty: 2
- key: cache-invalidation-connect-1
  concept: cache-invalidation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A shop caches prices for an hour. After a price rise, some orders are still charged at the old price.
    What is the best change?
  options:
  - text: Cache for display, but read the price at checkout
    correct: true
  - text: Remove every cache in the whole of the shop
    note: The database would then get the full load, just for one critical moment.
  - text: Set the TTL of the price to a whole day
    note: The old price would live on for even longer.
  reference_answer: Use the copy where being a bit late is harmless, and the original where money is taken.
  difficulty: 3
- key: caching-do-1
  concept: caching
  kind: check
  dimension: application
  format: order
  prompt: Put a cache-aside read in order, for a key that is asked for the first time.
  items:
  - Look in the cache
  - Find nothing there
  - Read the value from the database
  - Put the value into the cache
  - Give the value to the user
  reference_answer: The next request for this key ends after the first step.
  difficulty: 2
- key: caching-do-2
  concept: caching
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps so that the slow function runs only once. The program should print one trip.
  code: true
  text: |-
    cache = {}
    trips = 0
    for key in ["a", "a", "a"]:
        if key {{not in}} cache:
            trips = trips + 1
            cache[{{key}}] = "value"
    print({{trips}})
  decoys:
  - in
  - trip
  - cache
  reference_answer: The first round is a miss and fills the cache. The other two are hits.
  difficulty: 2
- key: caching-solve-3
  concept: caching
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This cache has room for two items, and should throw out the one that was used the longest time ago. It
    should print ['a', 'c'], but prints ['b', 'c']. Find the line to fix.
  code: true
  lines:
  - cache = ["a", "b"]
  - 'def use(item):'
  - '    if item in cache: return'
  - '    if len(cache) == 2: cache.pop(0)'
  - '    cache.append(item)'
  - use("a")
  - use("c")
  - print(cache)
  wrong: 2
  fix: '    if item in cache: cache.remove(item)'
  decoys:
  - '    if item in cache: cache.append(item)'
  - '    if item not in cache: return'
  reference_answer: Using "a" has to move it to the end of the list. Then "b" is the oldest, and makes room for
    "c".
  difficulty: 3
- key: cache-invalidation-do-1
  concept: cache-invalidation
  kind: check
  dimension: application
  format: sort
  prompt: How long may a copy be used?
  groups:
    A day or more:
    - The company logo
    - A photo that never changes
    Seconds at most:
    - The seats left on a flight
    - The price of a share
  reference_answer: Ask what an old copy would break.
  difficulty: 2
- key: cache-invalidation-do-2
  concept: cache-invalidation
  kind: check
  dimension: application
  format: blanks
  prompt: The price changes. Fill the gaps so that no reader gets the old one. The program should print 35 None.
  code: true
  text: |-
    db = {"price": 30}
    cache = {"price": 30}
    {{db}}["price"] = 35
    {{cache}}.{{pop}}("price")
    print(db["price"], cache.get("price"))
  decoys:
  - get
  - price
  - copy
  reference_answer: Change the original, then remove the copy. `None` means that the cache is empty, so the next
    reader goes to the database.
  difficulty: 2
- key: cache-invalidation-solve-3
  concept: cache-invalidation
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A copy may be used for 60 seconds. At second 100, the copy from second 0 is still used. The program should
    print "fetch again". Find the line to fix.
  code: true
  lines:
  - saved_at = 0
  - now = 100
  - ttl = 60
  - fresh = saved_at < now + ttl
  - print("use copy" if fresh else "fetch again")
  wrong: 3
  fix: fresh = now < saved_at + ttl
  decoys:
  - fresh = now > saved_at
  - fresh = now + saved_at > ttl
  reference_answer: The copy runs out at `saved_at + ttl`, which is second 60. Now is later than that.
  difficulty: 3
- key: caching-distinguish-1
  concept: caching
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: A cache raises its hit rate from 90% to 99%, with the same traffic. Every miss goes to the database. How
    many times smaller is the database's load now?
  answer: 10
  tolerance: 0
  unit: times
  reference_answer: The misses fall from 10% to 1%. It is the miss rate that the database feels.
  difficulty: 3
- key: caching-transfer-1
  concept: caching
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A map app answers a tile from its cache in 3 ms. A miss takes 83 ms in all. The average must be 11 ms
    at most. What is the lowest hit rate, in percent, that meets this?
  answer: 90
  tolerance: 0
  unit: '%'
  reference_answer: 3h + 83(1 - h) = 11 gives h = 0.9.
  difficulty: 3
- key: cache-invalidation-distinguish-1
  concept: cache-invalidation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Why does each copy leave the cache?
  groups:
    It may be out of date:
    - Its time to live of 60 seconds ended
    - The price changed, so the app deleted it
    The cache is full:
    - It was unused the longest, and space ran out
    - It was used least often, and space ran out
  replies:
  - piece: Its time to live of 60 seconds ended
    note: The TTL limits how old a copy may get.
  - piece: The price changed, so the app deleted it
    note: This is invalidation on write.
  - piece: It was unused the longest, and space ran out
    note: This is LRU eviction.
  - piece: It was used least often, and space ran out
    note: This is LFU eviction.
  reference_answer: Invalidation and a TTL remove copies that may be wrong. Eviction, such as LRU, removes copies
    to free space, even if they are still right.
  difficulty: 3
- key: cache-invalidation-transfer-1
  concept: cache-invalidation
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A server caches a bus timetable for 300 seconds. Each stop sign keeps what it got from the server for
    60 more seconds, counted from when it got it. After the timetable changes, for how many seconds at most can
    a sign still show the old one?
  answer: 360
  tolerance: 0
  unit: seconds
  reference_answer: 'The server can take a copy just before the change and hand it out almost 300 seconds later.
    The sign then keeps it for 60: 300 + 60 = 360.'
  difficulty: 3
---

## Milk in the fridge {#caching}
<!-- locator: Idea 1 -->
<!-- concept: caching -->
<!-- level: beginner -->

You want milk in your coffee. The shop is ten minutes away. You do not walk there for each cup. You keep a bottle in the fridge.

Nearly every time, the fridge is enough. Only when the bottle is empty do you go to the shop.

A **cache** is a fridge for data. The answer that took long to get is kept in a fast place. The next person who asks gets it at once.

It works because people often ask for the *same* things.

<!-- level: intermediate -->

The most common pattern is **cache-aside**: look in the cache, and if it is not there, ask the database and keep the answer.

```python
cache = {}
db = {"7": "Dune"}
trips = 0

def get(key):
    global trips
    if key not in cache:
        trips += 1
        cache[key] = db[key]
    return cache[key]

get("7")
get("7")
print(get("7"), trips)  # Dune 1
```

Found is a **hit**, not found is a **miss**. If a hit takes 1 ms, a miss 50 ms, and 90% are hits, the average is 0.9 × 1 + 0.1 × 50 = 5.9 ms.

Caches exist at many places: in the browser, near the user (a **CDN**), in the server, and in front of the database.

<!-- level: advanced -->

Look at the *miss* rate, not at the hit rate. Going from 98% to 99% hits sounds small, but it halves the load on the database. And the reverse is a danger: if the cache is emptied, the database gets all the traffic at once. A system that cannot live without its cache has a second single point of failure.

A cache is smaller than the data, so something must go. **LRU** throws out what has not been used for the longest time. LFU throws out what is used least often.

The slowest requests are the misses. So a cache improves the average far more than the high percentiles. If the p99 is your problem, a cache may not be the cure.


## The old timetable {#cache-invalidation}
<!-- locator: Idea 2 -->
<!-- concept: cache-invalidation -->
<!-- level: beginner -->

You took a photo of the bus timetable. It is very handy: you do not have to walk to the stop to look.

But last week the times changed. Your photo still shows the old ones. You run, and the bus is gone.

A copy is quick, but it can be *old*. So make a rule: "I take a new photo every Monday." Or: "When the times change, somebody tells me."

Each cache needs such a rule. How old may a copy be, before it does harm?

<!-- level: intermediate -->

A copy that no longer fits the original is **stale**. Two rules, often used together:

- **TTL** (time to live): each copy runs out after some time, such as 60 seconds. Simple, but it can be wrong for that long.
- **Invalidate on write:** when the data changes, delete the copy. The next reader fetches a new one.

```python
cache = {"price": 30}
db = {"price": 30}

def set_price(p):
    db["price"] = p
    cache.pop("price", None)

set_price(35)
print("price" in cache, db["price"])  # False 35
```

Write to the database first, then delete the copy. Choose the TTL by the harm: a logo may be a day old, but a stock level only seconds.

<!-- level: advanced -->

Even "write, then delete" leaves a small gap. A reader misses, reads the old value, and is delayed. Meanwhile a writer updates and deletes. Then the slow reader puts the old value into the cache. A TTL as a safety net limits the damage, so use both.

*What* you cache matters too. A cached query result is hard to clear, since one changed row can affect hundreds of queries. A cached object, such as "user 17", has one key, and you know when it changes.

When a popular copy runs out, a thousand requests may all miss together and hit the database: a **cache stampede**. Let one request fetch while the others wait or get the old copy, and add a random part to each TTL so that copies do not all run out together.

For files, the neatest way is never to change them. Put a fingerprint into the name, such as `app.3f9c.js`, and cache it for a year. A new version has a new name.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Caching challenges and strategies](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/), in the Amazon Builders' Library.
- [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/), in the Redis documentation.
- [Cache](https://github.com/donnemartin/system-design-primer#cache), in The System Design Primer by Donne Martin (CC BY 4.0), adapted.
