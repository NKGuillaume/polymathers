---
slug: design-a-query-cache
title: Design a query cache
objectives:
- Work out how much memory a cache needs
- Say which keys move when a cache server is added
concepts:
- working-set-size
- consistent-hashing
exercises:
- key: working-set-size-recall-1
  concept: working-set-size
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the working set of a cache?
  options:
  - text: The items that get most of the requests
    correct: true
  - text: All of the items that were ever requested
    note: Most of these are never asked for again.
  - text: The items that were written most recently
    note: New is not the same as popular.
  reference_answer: Its size tells you how much memory is worth buying.
  difficulty: 1
- key: working-set-size-recall-2
  concept: working-set-size
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why should "Cats" and "cats " become the same key?
  options:
  - text: Otherwise the same answer is stored twice
    correct: true
  - text: Otherwise the search index cannot find anything
    note: The index can cope. The cache is what suffers.
  - text: Otherwise the cache would have to be encrypted
    note: Encryption has nothing to do with the spelling of a key.
  reference_answer: With one key, the second spelling is a hit.
  difficulty: 1
- key: working-set-size-apply-1
  concept: working-set-size
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A cache should hold 5 million popular entries of 2,000 bytes each. How many GB are needed? Count 1 GB
    as a billion bytes.
  answer: 10
  tolerance: 0
  unit: GB
  reference_answer: 5 million × 2,000 = 10 billion bytes.
  difficulty: 2
- key: consistent-hashing-recall-1
  concept: consistent-hashing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the main benefit of consistent hashing?
  options:
  - text: Few keys move when a server is added
    correct: true
  - text: Each key is stored on all of the servers
    note: Each key has one owner, or a few if copies are kept.
  - text: No two keys can have the same hash value
    note: Two keys may well share a position. They then have the same owner.
  reference_answer: With `hash(key) % N`, nearly all keys would move.
  difficulty: 1
- key: consistent-hashing-recall-2
  concept: consistent-hashing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Servers stand at 10, 40 and 75 on a ring from 0 to 99. A key belongs to the first server at or after its
    position. Who owns a key at 90?
  options:
  - text: The server at 10
    correct: true
  - text: The server at 75
    note: It lies before 90. The search goes forward and round the end.
  - text: The server at 40
    note: The server at 10 comes first after the start of the ring.
  reference_answer: After 99 the ring goes on at 0, and the first server is at 10.
  difficulty: 1
- key: consistent-hashing-apply-1
  concept: consistent-hashing
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A ring with positions 0 to 99 has servers at 20, 50 and 90. A key belongs to the first server at or after
    its position. You add a server at 70. How many positions change their owner?
  answer: 20
  tolerance: 0
  unit: positions
  reference_answer: Positions 51 to 70, which belonged to the server at 90.
  difficulty: 2
- key: consistent-hashing-connect-1
  concept: consistent-hashing
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A cache spread over 10 servers with `hash(key) % 10` answers 60% of 4,000 queries per second. The search
    index can do 2,000 per second. The interviewer asks: "You add an 11th cache server. What fails first?"'
  options:
  - text: The search index, as most keys are now misses
    correct: true
  - text: The new cache server, as it gets all the keys
    note: It gets about one key in eleven.
  - text: Nothing, because there is more memory than before
    note: The memory is there, but most entries are now in the wrong place.
  reference_answer: About 91% of the keys move. The hit rate falls to roughly 5%, and the index gets about 3,800
    queries per second. With consistent hashing it would be about 1,800.
  difficulty: 3
- key: working-set-size-do-1
  concept: working-set-size
  kind: check
  dimension: application
  format: blanks
  prompt: 8 million popular queries make up 70% of 5,000 queries per second. One entry needs 2,500 bytes.
  text: The cache needs {{20}} GB. It answers {{3,500}} queries per second, and {{1,500}} still reach the index.
  decoys:
  - '200'
  - 2,500
  - 5,000
  reference_answer: 8 million × 2,500 bytes = 20 billion bytes. 70% of 5,000 is 3,500.
  difficulty: 2
- key: working-set-size-do-2
  concept: working-set-size
  kind: check
  dimension: application
  format: blanks
  prompt: Different spellings should share one entry. Fill the gaps so that the program prints 1.
  code: true
  text: |-
    def key(q):
        return " ".join(q.{{lower}}().{{split}}())
    cache = {}
    for q in ["Red  Shoes", "red shoes ", "RED SHOES"]:
        cache[{{key(q)}}] = "result"
    print(len(cache))
  decoys:
  - strip
  - len(q)
  - q
  reference_answer: Lower case and single spaces turn three spellings into one key.
  difficulty: 2
- key: working-set-size-solve-3
  concept: working-set-size
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: How much memory does the cache need? Find the wrong line, and fix it.
  lines:
  - One result has 220 bytes, and a page shows 10 results.
  - With a query of 50 bytes, one entry has 270 bytes.
  - The cache should hold 20 million entries.
  - Multiply the two numbers.
  wrong: 1
  fix: With a query of 50 bytes, one entry has 2,250 bytes.
  decoys:
  - With a query of 50 bytes, one entry has 2,200 bytes.
  - With a query of 50 bytes, one entry has 500 bytes.
  reference_answer: 50 + 10 × 220 = 2,250. The total is 45 GB, and not 5.4 GB.
  difficulty: 2
- key: consistent-hashing-do-1
  concept: consistent-hashing
  kind: check
  dimension: application
  format: sort
  prompt: A ring has positions 0 to 99 and servers at 20, 50 and 80. A key belongs to the first server at or after
    its position. Who owns these keys?
  groups:
    Server 20:
    - Key at 93
    - Key at 7
    Server 50:
    - Key at 21
    - Key at 50
    Server 80:
    - Key at 66
  reference_answer: The key at 93 finds no server until 99, so it goes round to 20.
  difficulty: 2
- key: consistent-hashing-do-2
  concept: consistent-hashing
  kind: check
  dimension: application
  format: blanks
  prompt: Servers at 20, 50 and 80 on a ring from 0 to 99. A new server is placed at 65.
  text: The keys from {{51}} to {{65}} move. Before, they belonged to server {{80}}.
  decoys:
  - '50'
  - '66'
  - '20'
  reference_answer: Position 50 still belongs to server 50. From 66 on, nothing changes.
  difficulty: 2
- key: consistent-hashing-solve-3
  concept: consistent-hashing
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '`ring` holds the positions of the servers on a ring from 0 to 99. One line fails for keys after the last
    server. Find it and fix it.'
  code: true
  lines:
  - from bisect import bisect_left
  - ring = [20, 50, 80]
  - 'def owner(position):'
  - '    i = bisect_left(ring, position)'
  - '    return ring[i]'
  - 'print(owner(50), owner(93))   # 50 20'
  wrong: 4
  fix: '    return ring[i % len(ring)]'
  decoys:
  - '    return ring[i - 1]'
  - '    return ring[min(i, 2)]'
  reference_answer: For position 93, `i` is 3, which is past the end. The remainder leads back to the first server.
  difficulty: 3
- key: working-set-size-distinguish-1
  concept: working-set-size
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: A shop has 2 million product pages of 4,000 bytes each. 50,000 of them get 90% of all views. 1 GB is a billion
    bytes.
  text: |-
    All the data: {{8}} GB
    The working set: {{0.2}} GB
  decoys:
  - '7.2'
  - '0.18'
  replies:
  - piece: '7.2'
    note: 90% is a share of the views, not of the data.
  - piece: '0.18'
    note: All 50,000 pages are kept whole. The 90% is the hit rate that they give.
  reference_answer: 'All pages: 2 million x 4,000 bytes = 8 GB. The working set: 50,000 x 4,000 bytes = 0.2 GB.'
  difficulty: 3
- key: working-set-size-transfer-1
  concept: working-set-size
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'A school keeps its most watched lesson videos on a server in the building: 3,000 videos of 250 MB each,
    plus 10% extra space for bookkeeping. How many GB is that? 1 GB is 1,000 MB.'
  answer: 825
  tolerance: 0
  unit: GB
  reference_answer: 3,000 x 250 MB = 750 GB, and 10% more is 825 GB. Only the popular videos are counted.
  difficulty: 3
- key: consistent-hashing-distinguish-1
  concept: consistent-hashing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Cache keys can be placed with `hash(key) % N` or with consistent hashing on a ring with one position per
    server. Which does each line describe?
  groups:
    Remainder % N:
    - A tenth server moves about 9 keys in 10
    - One lost server reshuffles the healthy ones
    - The owner comes from dividing by N
    Ring:
    - A tenth server takes about 1 key in 10
    - A lost server's keys go to the next one
    - Only one neighbour gives keys to a new server
  replies:
  - piece: A tenth server moves about 9 keys in 10
    note: The divisor changes from 9 to 10, so most remainders change.
  - piece: One lost server reshuffles the healthy ones
    note: A smaller N gives new remainders to most keys.
  - piece: The owner comes from dividing by N
    note: N is part of the formula.
  - piece: A tenth server takes about 1 key in 10
    note: On average it takes its own share and no more.
  - piece: A lost server's keys go to the next one
    note: The next server on the ring takes them over.
  - piece: Only one neighbour gives keys to a new server
    note: With one position per server, the new one splits one arc.
  reference_answer: With the remainder, a new N changes the owner of most keys. On a ring, only the keys next to the
    change move.
  difficulty: 3
- key: consistent-hashing-transfer-1
  concept: consistent-hashing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A round path has marks 0 to 59, with guards at 5, 25 and 45. Each mark belongs to the first guard at or
    after it, going round after 59. A new guard stands at 55. How many marks does the guard at 5 give up?
  answer: 10
  tolerance: 0
  unit: marks
  reference_answer: The guard at 5 had marks 46 to 59 and 0 to 5. The new guard takes 46 to 55, which is 10 marks.
  difficulty: 3
---

## How large it must be {#working-set-size}
<!-- locator: Idea 1 -->
<!-- concept: working-set-size -->
<!-- level: beginner -->

A small bookshop cannot stock every book. It stocks the 500 that people ask for most. With these it serves 6 of 10 customers at once. The rest have to order.

How much shelf does it need? Count the popular books, multiply by the width of one, and you know.

A cache for a search engine is such a shelf. Most searches ever typed are rare. But a small group of searches comes again and again. You do not store *everything*. You find out how large the popular group is, and buy memory for that.

<!-- level: intermediate -->

**The question:** a search engine answers 10 billion queries a month, about 4,000 per second. Put a cache in front of it.

**One entry:** the query (50 bytes) and 10 results of 220 bytes each: 2,250 bytes.

**Storing everything:** 10 billion × 2,250 bytes = 22.5 TB a month, if all queries differ. Far too much.

**Storing the working set:** suppose that 20 million popular queries make up 60% of the traffic. 20 million × 2,250 bytes = 45 GB. This fits into one server.

**The gain:** the search index now sees 40% of 4,000, which is 1,600 queries per second.

Turn "  Cats " and "cats" into one key first, or the same answer is stored twice.

<!-- level: advanced -->

The System Design Primer counts 270 bytes per query, which is enough for *one* result. A page usually shows ten, so its total of 2.7 TB becomes 22.5 TB. It is a good habit to ask what one entry holds.

The figure of 60% is an assumption. In a real system you would take a day of logs, count how often each query occurs, and draw the hit rate against the cache size. The curve is steep at first and then flat: the second 45 GB bring far less than the first. Stores also need memory for keys, pointers and bookkeeping, often 50 bytes or more per entry, so leave room.


## A ring of servers {#consistent-hashing}
<!-- locator: Idea 2 -->
<!-- concept: consistent-hashing -->
<!-- level: beginner -->

Four friends sit at a round table and share the work. Each does everything between the person on their left and themselves.

A fifth friend joins and sits down between two of them. The new friend takes a part of the work from *one* neighbour. For the others, nothing changes.

Now imagine that everybody had to swap all their tasks each time somebody joined. Nobody would get any work done.

Cache servers can be arranged in such a circle. When one is added, only the entries of one neighbour move.

<!-- level: intermediate -->

With `hash(key) % N`, going from 10 servers to 11 moves about 91% of the keys. For a cache that means 91% misses at once.

**Consistent hashing** puts servers and keys on a ring, here with positions 0 to 99. A key belongs to the first server at or after its position. After 99 the ring starts again at 0.

Servers at 10, 40 and 75:

- a key at 52 goes to 75
- a key at 80 goes round to 10

Add a server at 60. Only the keys from 41 to 60 move, from server 75 to server 60. All others stay.

On average, the 11th server takes over 1/11 of the keys, about 9%.

<!-- level: advanced -->

With few servers the arcs differ in length, and so does the load. In the example, server 10 is responsible for the positions from 76 to 10, which is 35 of 100. So each server gets many positions on the ring, called **virtual nodes**. With a hundred or more per server the shares become similar, and when a server leaves, its keys are divided among many others and do not all fall on one neighbour.

There are other ways to the same goal. A fixed number of partitions that move as a whole is one, and rendezvous hashing is another. None of them helps with a single very popular key: it lives in one place, wherever that is.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design a key-value cache to save the results of the most recent web server queries](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/query_cache/README.md), in The System Design Primer, adapted and recalculated.
- [Dynamo: Amazon's Highly Available Key-value Store](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf): consistent hashing with virtual nodes in a real system.
