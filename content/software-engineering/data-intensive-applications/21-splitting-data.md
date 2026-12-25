---
slug: splitting-data
title: Splitting the data
objectives:
- Say what sharding gives you and what replication gives you
- Work out where a key lands when data is split by range or by hash
- Find the key that causes a hot spot and suggest a remedy
concepts:
- partitioning
- range-and-hash-sharding
- hot-spots
exercises:
- key: partitioning-do-1b
  concept: partitioning
  kind: check
  dimension: comprehension
  format: choice
  prompt: A post office has split its letters evenly over four rooms. Each letter is in exactly one room, and there
    are no copies. One night, room 2 is flooded. What is the damage?
  options:
  - text: No letters are lost, since three rooms are left
    note: The other three rooms hold other letters. Nobody made a second copy of those in room 2.
  - text: All letters are lost, since the rooms belong together
    note: The other three rooms are dry, and their letters can still go out.
  - text: The letters of room 2 are lost, a quarter of all
    correct: true
  reference_answer: Splitting makes each room lighter, but it protects nothing. For that you need copies. Large systems
    therefore do both.
  difficulty: 1
- key: partitioning-do-2b
  concept: partitioning
  kind: check
  dimension: application
  format: blanks
  prompt: 'A company has 12 TB of price records. It splits them evenly into 4 shards. Of each shard, 3 copies are
    kept, each on another machine: one leader and two followers.'
  text: 'Each shard holds {{3}} TB.

    All copies of all shards together take {{36}} TB.

    A write for one record goes to the leader of {{1}} shard.

    If a machine with one copy of a shard is lost, {{2}} copies of this shard are left.'
  decoys:
  - '12'
  - '48'
  - '0'
  replies:
  - piece: '12'
    gap: 1
    note: That is all the data. It is spread over 4 shards.
  - piece: '48'
    gap: 2
    note: There are 3 copies, not 4. And each shard is only a part.
  - piece: '0'
    gap: 4
    note: That would be so without followers. How many copies were there?
  - piece: '2'
    gap: 3
    note: A record belongs to exactly one shard.
  reference_answer: Sharding makes each part smaller. Replication keeps each part several times. Most large systems
    do both, and each shard has its own leader.
  difficulty: 2
- key: partitioning-do-3b
  concept: partitioning
  kind: check
  dimension: application
  format: sort
  prompt: Price records are split into 4 shards. The shard is chosen by the company, so all prices of one company
    are in the same shard. How many shards does each question need?
  groups:
    One shard:
    - The closing price of ALD yesterday
    - All prices of BIR in March
    All four shards:
    - The highest closing price of all companies today
    - The number of companies whose price fell yesterday
  replies:
  - piece: The closing price of ALD yesterday
    note: The company is known. So the shard is known too.
  - piece: All prices of BIR in March
    note: Many days, but only one company.
  - piece: The highest closing price of all companies today
    note: The highest could be anywhere.
  - piece: The number of companies whose price fell yesterday
    note: Each shard knows only its own companies.
  reference_answer: The key by which you split decides which questions stay cheap. If the question names the key,
    one shard is enough.
  difficulty: 2
- key: partitioning-do-4b
  concept: partitioning
  kind: check
  dimension: comprehension
  format: choice
  prompt: A shop has 40 GB of data. Its one database server is busy about 15% of the time, and a follower stands by.
    A developer wants to split the data into 16 shards now, "to be ready for the future". What do you advise?
  options:
  - text: Stay with one server for now, and watch the growth
    correct: true
  - text: Split now, since a split makes every single query faster
    note: Queries over all orders would then have to ask 16 shards and join the answers.
  - text: Split now, since shards replace the follower
    note: A shard is not a copy. If it is lost, its part of the data is gone.
  reference_answer: 'Sharding has a price: joins and transactions over several shards, more machines, more ways to
    fail. Pay it when one machine can no longer hold the data or take the writes.'
  difficulty: 3
- key: range-and-hash-sharding-do-1
  concept: range-and-hash-sharding
  kind: check
  dimension: comprehension
  format: choice
  prompt: A firm sorts letters into 10 bins by a postcode of two digits. Rule A takes the first digit as the number
    of the bin, and rule B takes the last digit. Letters for 37, 38 and 47 arrive. Which of them share a bin?
  options:
  - text: 'With rule A: 37 and 47. With rule B: 37 and 38.'
    note: It is the other way round. 37 and 47 begin with different digits, 3 and 4.
  - text: 'With rule A: all three. With rule B: none of them.'
    note: 47 begins with a 4, so rule A puts it into another bin. And 37 and 47 both end in 7.
  - text: 'With rule A: 37 and 38. With rule B: 37 and 47.'
    correct: true
  reference_answer: Rule A keeps the neighbours 37 and 38 together, like a split by range. Rule B pulls them apart,
    like a split by hash.
  difficulty: 1
- key: range-and-hash-sharding-do-2
  concept: range-and-hash-sharding
  kind: check
  dimension: application
  format: blanks
  prompt: 'Four shards hold share prices by ticker.


    By range, the shards are "A to F", "G to M", "N to S" and "T to Z".

    By hash, the shard number is the hash of the ticker mod 4. In this example, the hashes are: ALD 17, BIR 42, CED
    8. (17 mod 4 is the remainder when 17 is divided by 4.)'
  text: 'By range, ALD, BIR and CED all lie in the shard {{A to F}}.

    By hash, ALD lies in shard {{1}}, BIR in shard {{2}} and CED in shard {{0}}.

    To list all tickers from A to C, you have to ask {{all four shards}} if they are split by hash.'
  decoys:
  - '3'
  - '4'
  - one shard
  replies:
  - piece: '3'
    gap: 2
    note: 4 × 4 = 16. What is left of 17?
  - piece: '3'
    gap: 3
    note: 4 × 10 = 40. What is left of 42?
  - piece: '4'
    gap: 2
    note: 4 is how often 4 goes into 17. Take the remainder.
  - piece: '4'
    gap: 4
    note: A remainder of a division by 4 is at most 3.
  - piece: one shard
    gap: 5
    note: There can be other tickers from A to C, and their hashes can be anything.
  reference_answer: 'By range, the three neighbours are together: good for lists, bad if everybody wants them. By
    hash, they are spread out: the reverse.'
  difficulty: 3
- key: range-and-hash-sharding-do-3
  concept: range-and-hash-sharding
  kind: check
  dimension: application
  format: blanks
  prompt: 'Shards are split by range. `borders` holds the first key of every shard except the first one. With the
    borders `[''G'', ''N'', ''T'']`, shard 0 holds the keys below G, shard 1 the keys from G on, and so on.


    Example: `shard_of(''NOR'', [''G'', ''N'', ''T''])` returns `2`.


    Three pieces in the bank are mistakes.'
  text: "def shard_of(key, borders):\n    shard = {{0}}\n    for border in borders:\n        if {{key}} {{>=}} {{border}}:\n\
    \            shard = {{shard + 1}}\n    return shard"
  decoys:
  - '>'
  - '1'
  - len(borders)
  code: true
  replies:
  - piece: '>'
    gap: 3
    note: A key that equals a border belongs to the shard which begins there. `shard_of('G', ['G', 'N', 'T'])` returns
      `0`.
  - piece: '1'
    gap: 1
    note: This counts one shard too many. `shard_of('ALD', ['G', 'N', 'T'])` returns `1`.
  - piece: len(borders)
    gap: 5
    note: This jumps to the last shard at the first border. `shard_of('GUM', ['G', 'N', 'T'])` returns `3`.
  reference_answer: The rule needs only the list of borders. Real systems keep this list sorted and search it by halves,
    since there can be many thousands of shards.
  difficulty: 4
- key: range-and-hash-sharding-do-4
  concept: range-and-hash-sharding
  kind: check
  dimension: comprehension
  format: choice
  prompt: Price records are placed by the hash of the company, and inside each shard they are sorted by company and
    date. Which question still has to ask every shard?
  options:
  - text: All prices of all companies on 3 March
    correct: true
  - text: All prices of ALD from March to May
    note: The company gives the shard, and the dates lie next to each other there.
  - text: The latest price of BIR that has been saved
    note: The company gives the shard, and the latest date is at the end of its block.
  reference_answer: The first part of the key chooses the shard. The second part only sorts inside it. A question
    without the first part has to go everywhere.
  difficulty: 3
- key: hot-spots-do-1b
  concept: hot-spots
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A bank has 10 counters. The first letter of the name on an account decides the counter. Today 600 people
    pay money into one account, that of the football club, and all of them stand at one counter. The bank thinks of
    a new rule: the last digit of the account number. Would that help today?'
  options:
  - text: Yes, since digits are spread more evenly than letters
    note: That helps when many accounts are busy. Today all 600 people name the same account, and it has one last
      digit.
  - text: Yes, if the bank also opens ten more counters
    note: One account still belongs to one counter. The ten new ones would stand empty.
  - text: No, since all 600 would again stand at one counter
    correct: true
  reference_answer: A better rule spreads different keys. It cannot spread one key that everybody wants. Such a key
    needs special treatment.
  difficulty: 1
- key: hot-spots-do-2b
  concept: hot-spots
  kind: check
  dimension: application
  format: blanks
  prompt: 'A market database gets 5,000 writes per second, all for prices of today. It has 4 shards. ALD is very popular:
    2,000 of the 5,000 writes are for ALD. The other 3,000 are spread over so many companies that a hash distributes
    them evenly.'
  text: 'Split by date range, the shard of today gets {{5,000}} writes per second, and the other three get {{0}}.

    Split by the hash of the company, three of the shards get {{750}} writes per second.

    The shard with ALD gets {{2,750}}.'
  decoys:
  - 1,250
  - 2,000
  - 3,000
  replies:
  - piece: 1,250
    gap: 3
    note: 5,000 ÷ 4 would be right if all writes were spread evenly. Those for ALD are not.
  - piece: 1,250
    gap: 4
    note: ALD alone brings more than that.
  - piece: 2,000
    gap: 4
    note: That is ALD alone. This shard also has its part of the other companies.
  - piece: 3,000
    gap: 4
    note: The 3,000 other writes are spread over all four shards.
  - piece: 3,000
    gap: 3
    note: They are spread over all four shards.
  reference_answer: 3,000 ÷ 4 = 750, and 750 + 2,000 = 2,750. The hash is much better than the date. But one very
    popular key still makes a hot spot, because one key is always in one place.
  difficulty: 3
- key: hot-spots-do-3b
  concept: hot-spots
  kind: check
  dimension: application
  format: sort
  prompt: Price records are split by key range. New prices come in all day long. Which keys send all new records to
    one shard, and which spread them?
  groups:
    All to one shard:
    - Time of the price
    - A record number that counts up
    Spread over shards:
    - Ticker, then time
    - Name of the stock exchange and ticker, then time
  replies:
  - piece: Time of the price
    note: All prices of this minute have nearly the same key.
  - piece: A record number that counts up
    note: The next number is always the largest one so far.
  - piece: Ticker, then time
    note: A new price of ALD and a new price of ZED lie far apart.
  - piece: Name of the stock exchange and ticker, then time
    note: The first part differs from one record to the next.
  reference_answer: If new keys are always larger than all the old ones, they all go to the last shard. The documentation
    of several databases warns of such keys.
  difficulty: 2
- key: hot-spots-do-4b
  concept: hot-spots
  kind: check
  dimension: comprehension
  format: choice
  prompt: The page of ALD is read 5,000 times per second, and its data changes twice per second. A developer wants
    to split the key ALD into ALD-0 to ALD-9, so that the changes are spread over ten places, and each reader adds
    the ten parts up. Is this a good idea?
  options:
  - text: Yes, because each of the ten places gets fewer requests
    note: A reader needs all ten parts, so 5,000 reads become 50,000.
  - text: No, because each read would then need ten places
    correct: true
  - text: Yes, because two changes per second are too many for one key
    note: Two per second are very few for a database.
  reference_answer: 'Splitting a key helps when it is *written* too often. This key is read too often. Copies help
    here: a cache or more followers.'
  difficulty: 3
- key: partitioning-recall-1
  concept: partitioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is partitioning for?
  options:
  - text: To keep a spare copy of everything on another machine
    note: That is replication.
  - text: To spread data and load over machines
    correct: true
  - text: To make single records smaller
    note: Records stay whole. Each one goes to some partition.
  reference_answer: Each machine holds and serves only a part.
  difficulty: 1
- key: partitioning-recall-2
  concept: partitioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do you lose when you split by the hash of the key?
  options:
  - text: Quick queries over a range of keys
    correct: true
  - text: An even spread of the keys
    note: That is what hashing gives you.
  - text: The ability to look up a single key
    note: The hash tells you just where it is.
  reference_answer: Neighbouring keys end up in different places.
  difficulty: 1
- key: partitioning-apply-1
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chat app mostly asks for "the latest 50 messages in this room". Which key fits?
  options:
  - text: Hash of the message id alone
    note: One room's messages would be scattered over all partitions.
  - text: Sorted by the time of the message alone
    note: All new messages would go to the same partition.
  - text: Hash of the room, then time
    correct: true
  reference_answer: One room lies together and in order, and rooms are spread out.
  difficulty: 2
- key: partitioning-solve-1
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: 'A database has grown and gets slow. Which remedy fits which trouble: more followers, or more shards?'
  groups:
    More followers:
    - Many people read the same small table
    - A second building should be able to take over after a fire
    More shards:
    - The data no longer fits on one disk
    - The leader cannot keep up with the writes
  replies:
  - piece: Many people read the same small table
    note: The table fits everywhere. More copies can answer more readers.
  - piece: A second building should be able to take over after a fire
    note: That needs a full copy, not a part.
  - piece: The data no longer fits on one disk
    note: A follower would need the same large disk.
  - piece: The leader cannot keep up with the writes
    note: A follower has to apply all of these writes too.
  reference_answer: Copies multiply readers and protect against loss. Parts multiply the space and the writes.
  difficulty: 2
- key: partitioning-solve-2
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A game stores 900 GB of player data in 6 equal shards. Of each shard there are 2 copies, on two different
    machines. Type the missing parts.
  typed: true
  accept:
  - - 150 GB
    - 150 gb
  - - '1800'
    - 1 800
    - 1.8 TB
    - 1.8 tb
  - - One sixth
    - ONE SIXTH
    - 1/6
    - a sixth
    - A sixth
    - A SIXTH
    - sixth
    - Sixth
    - SIXTH
    - one of six
    - One of six
    - ONE OF SIX
    - 1 of 6
    - 1 OF 6
    - 1 in 6
    - 1 IN 6
    - one in six
    - One in six
    - ONE IN SIX
    - 17%
    - 17 %
    - about 17%
    - About 17%
    - ABOUT 17%
  text: 'One shard holds {{150}} GB.

    All copies together take {{1,800}} GB.

    If both copies of one shard are lost, {{one sixth}} of the players cannot play. The others notice nothing.'
  decoys:
  - '300'
  - '900'
  - all
  replies:
  - piece: '300'
    gap: 1
    note: That is one shard with both of its copies.
  - piece: '900'
    gap: 2
    note: That is the data once. How many copies are there?
  - piece: all
    gap: 3
    note: The other 5 shards are healthy.
  reference_answer: A failure hits only a part of the users. But with more machines, it also happens more often that
    some machine fails.
  difficulty: 3
- key: partitioning-solve-3
  concept: partitioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program for small firms keeps the data of 5,000 firms in one database, and it no longer fits on one server.
    Nearly every query is about one firm. A few firms are 100 times as large as the rest. Which way of splitting is
    a good start?
  options:
  - text: By the date on which a record was saved, one shard for each year
    note: A question about one firm would have to ask every year.
  - text: By firm, and very large firms get a shard of their own
    correct: true
  - text: 'By table: customers on one server, orders on another, and so on'
    note: Then almost every query has to join data from several servers.
  reference_answer: All data of one firm stays together, so joins and transactions stay on one machine. The few giants
    would crowd out their neighbours, so they live alone.
  difficulty: 3
- key: range-and-hash-sharding-recall-1
  concept: range-and-hash-sharding
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the strength of splitting by key range?
  options:
  - text: Each shard always gets the same number of requests
    note: 'That is just its weakness: some ranges are much more popular.'
  - text: Neighbouring keys lie together, so ranges are quick to read
    correct: true
  - text: The shard can be found without any list of the borders at all
    note: The list of borders is needed to find the shard.
  reference_answer: For the same reason, a popular range makes one shard busy.
  difficulty: 1
- key: range-and-hash-sharding-recall-2
  concept: range-and-hash-sharding
  kind: end_check
  stage: recall
  dimension: recall
  format: sort
  prompt: Data can be split by key range or by the hash of the key. Which statement fits which?
  groups:
    By key range:
    - A query from A to C asks few shards
    - Shard borders must follow the data
    By hash:
    - Similar keys land in different shards
    - A query from A to C asks every shard
  replies:
  - piece: A query from A to C asks few shards
    note: Where do neighbours stay together?
  - piece: Shard borders must follow the data
    note: If many names begin with S, S needs more shards. A hash does not care about names.
  - piece: Similar keys land in different shards
    note: That is what a good hash function does.
  - piece: A query from A to C asks every shard
    note: This happens when the order of the keys is lost.
  reference_answer: Order and even spread pull in opposite directions. A key of two parts can give you some of both.
  difficulty: 1
- key: range-and-hash-sharding-solve-1
  concept: range-and-hash-sharding
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Redis Cluster turns every key into one of 16,384 slots, with a fixed hash function. Say that three nodes
    share the slots like this:


    node 1: slots 0 to 5460

    node 2: slots 5461 to 10922

    node 3: slots 10923 to 16383


    The key ALD has slot 10876, ALE has slot 14941, and ALF has slot 2622. Type the missing parts.'
  typed: true
  accept:
  - - node 2
    - Node 2
    - NODE 2
    - two
    - Two
    - TWO
  - - node 3
    - Node 3
    - NODE 3
    - three
    - Three
    - THREE
  - - node 1
    - Node 1
    - NODE 1
    - one
    - One
    - ONE
  - - All
    - ALL
    - three
    - Three
    - THREE
    - '3'
    - all three
    - All three
    - ALL THREE
    - all 3
    - All 3
    - ALL 3
    - every
    - Every
    - EVERY
  text: 'ALD is on node {{2}}.

    ALE is on node {{3}}.

    ALF is on node {{1}}.

    To find all keys that begin with AL, you have to ask {{all}} nodes.'
  decoys:
  - '4'
  - some
  replies:
  - piece: '4'
    gap: 1
    note: There are only three nodes. Between which numbers does 10876 lie?
  - piece: some
    gap: 4
    note: Three keys that look alike are on three nodes. Which node could you leave out?
  reference_answer: 'ALD, ALE and ALF differ in one letter, and still they are on three machines. The slots are real:
    CRC16 of the key, mod 16384.'
  difficulty: 2
- key: range-and-hash-sharding-solve-2
  concept: range-and-hash-sharding
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two servers written in Python choose the shard with `hash(ticker) % 4`. Server 1 saves ALD. Server 2 looks
    for ALD and does not find it. The code is the same on both. What is the cause?
  options:
  - text: Python's hash() of a text differs from one process to the next
    correct: true
  - text: The ticker ALD is too short to give a good hash value in Python
    note: Any text can be hashed. The two servers just do not get the same number.
  - text: The remainder depends on how many records a shard already holds
    note: Only the hash and the 4 go into the sum.
  reference_answer: Python adds a random value to the hashes of texts at each start, as a protection against attacks.
    For shards you need a function that gives the same number everywhere and in all versions, such as CRC16 or MurmurHash.
  difficulty: 4
- key: range-and-hash-sharding-solve-3
  concept: range-and-hash-sharding
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'A weather service splits its measurements over 8 shards. The most frequent question is: "all values of
    one station for one week". One line does not fit this. Find it and fix it.'
  lines:
  - Each record has a station, a time and a value.
  - The shard is chosen by the hash of station and time together.
  - Inside a shard, records are sorted by station and time.
  - Old records are deleted after ten years.
  wrong: 1
  fix: The shard is chosen by the hash of the station alone.
  decoys:
  - The shard is chosen by the hash of the time alone.
  - The shard is chosen by the day, in order.
  replies:
  - piece: The shard is chosen by the hash of the time alone.
    note: The values of one station would still be scattered over all shards.
  - piece: The shard is chosen by the day, in order.
    note: All stations would write to the shard of today, and only one would have work.
  reference_answer: If the time goes into the hash, each measurement of a station lands somewhere else. The station
    alone keeps its week together, and the stations are spread out.
  difficulty: 3
- key: hot-spots-recall-1
  concept: hot-spots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a hot spot?
  options:
  - text: A machine that has become too warm
    note: The word is about load, not about temperature.
  - text: The partition that holds the most data
    note: It is often another one that gets the most requests.
  - text: A partition with far more load
    correct: true
  reference_answer: It becomes the limit for the whole system.
  difficulty: 1
- key: hot-spots-recall-2
  concept: hot-spots
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does hashing not solve the problem of one extremely popular key?
  options:
  - text: The same key always goes to the same partition
    correct: true
  - text: Popular keys cannot be hashed
    note: They can, like any other.
  - text: Hashing puts all of the keys into one partition
    note: It spreads different keys well.
  reference_answer: Hashing spreads different keys. This is one key.
  difficulty: 1
- key: hot-spots-apply-1
  concept: hot-spots
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Log entries are split by date range, and one machine takes all the writes. What helps most?
  options:
  - text: Add more machines and keep the same key
    note: Today's range would still be on one of them.
  - text: Put the name of the source before the date in the key
    correct: true
  - text: Make the date in the key more precise, down to the microsecond
    note: All of today's times still lie next to each other.
  reference_answer: Writes now spread over the sources, and each source stays sorted by date.
  difficulty: 2
- key: hot-spots-solve-3
  concept: hot-spots
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A celebrity's key gets 100 times the normal number of writes. Fill the gaps.
  text: Add a random number from 0 to 99 to the key, so that writes go to {{100}} places. A read must then {{collect}}
    all the parts. Do this only for the {{few}} keys that need it.
  decoys:
  - '1'
  - skip
  - many
  replies:
  - piece: '1'
    gap: 1
    note: Then nothing would change. How many different numbers are there from 0 to 99?
  - piece: skip
    gap: 2
    note: Each part holds other writes. Without them the answer is incomplete.
  - piece: many
    gap: 3
    note: For a normal key, 100 reads in place of one are a waste.
  reference_answer: Splitting a key makes writes cheap and reads dear.
  difficulty: 2
- key: hot-spots-solve-4
  concept: hot-spots
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A store has 10 shards, and each can take 2,800 requests per second. One popular key gets 20% of all requests.
    The other 80% are spread evenly over the 10 shards. At how many requests per second in total does the first shard
    reach its limit?
  answer: 10000
  tolerance: 0
  unit: requests per second
  reference_answer: The shard with the popular key gets 20% + 8% = 28% of everything. 2,800 ÷ 0.28 = 10,000. Together
    the 10 shards could take 28,000. One key takes away nearly two thirds of this.
  difficulty: 4
- key: partitioning-connect-1
  concept: partitioning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Ten partitions, each with 3 copies, serve a social network. One celebrity's profile gets half of all reads.
    What is the cheapest remedy?
  options:
  - text: A cache in front of that profile
    correct: true
  - text: Twice as many partitions
    note: The profile would still be on just one of them.
  - text: A switch from hash to range partitioning
    note: One key stays one key, whatever the scheme.
  reference_answer: The problem is one key that is read often. Serve it from memory and leave the rest alone.
  difficulty: 3
- key: range-and-hash-sharding-connect-1
  concept: range-and-hash-sharding
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: An index on (company, date) helps with "all prices of ALD in March" and hardly with "all prices on 3 March".
    Shards that are chosen by company show the same pattern. What do the two have in common?
  options:
  - text: Both keep a second copy of every record in memory
    note: Neither needs one. Think of what you must know to find the right place.
  - text: Both are slow for all questions that contain a date
    note: The first question contains dates too and is quick.
  - text: The first part of the key decides where to look
    correct: true
  reference_answer: 'In an index, the first column decides where the search begins. With shards, it decides which
    machine is asked. The mistake costs more there: a question without the first part goes to every machine.'
  difficulty: 4
- key: partitioning-distinguish-1
  concept: partitioning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'You have 12 TB of data and 4 machines. Plan A: one leader and 3 followers, each with all the data. Plan B:
    4 equal shards, one per machine, with no copies.'
  text: If one machine dies, plan A loses {{nothing}} and plan B loses {{a quarter}} of the data. A machine holds {{12}}
    TB in plan A and {{3}} TB in plan B.
  decoys:
  - '48'
  - a half
  - all
  replies:
  - piece: '48'
    gap: 3
    note: 48 TB is what the four machines of plan A hold together.
  - piece: a half
    gap: 2
    note: One of four equal shards is gone.
  - piece: all
    gap: 2
    note: The other three shards are untouched.
  reference_answer: Copies protect the data, but each holds everything. Shards divide the data, but each record lives
    in one place.
  difficulty: 3
- key: partitioning-transfer-1
  concept: partitioning
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A photo service has 9 TB of data. A machine has a 2 TB disk, which may be filled to 75% at most. Each shard
    is kept as 3 copies, and each machine holds one copy of one shard. How many machines are needed?
  answer: 18
  tolerance: 0
  unit: machines
  reference_answer: One machine takes 1.5 TB, so 9 TB needs 6 shards. With 3 copies of each, that is 18 machines.
  difficulty: 3
- key: range-and-hash-sharding-distinguish-1
  concept: range-and-hash-sharding
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Orders 1 to 4,000 are split over 4 shards. By range: 1 to 1,000 on the first shard, 1,001 to 2,000 on the second,
    and so on. By hash: shard = order number mod 4. Where does the range split ask fewer shards?'
  groups:
    Range asks fewer:
    - Orders 1,001 to 1,004
    - Orders 2,990 to 3,010
    - Orders 10 and 11
    Both ask the same number:
    - Order 2,345 alone
    - All 4,000 orders
  replies:
  - piece: Orders 1,001 to 1,004
    note: By range one shard. By hash the four numbers land on all four.
  - piece: Orders 2,990 to 3,010
    note: By range two shards, by hash all four.
  - piece: Orders 10 and 11
    note: By range one shard, by hash two.
  - piece: Order 2,345 alone
    note: Either rule leads to exactly one shard.
  - piece: All 4,000 orders
    note: Either rule has to ask all four.
  reference_answer: A range keeps neighbours together, which helps a query over a few neighbours. For one key, or for
    everything, it makes no difference.
  difficulty: 3
- key: range-and-hash-sharding-transfer-1
  concept: range-and-hash-sharding
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A library splits its loans by date. `borders` holds the first day of each shard except the first. `bisect_right(borders,
    day)` gives the shard of a day. Return the shards that a query from `lo` to `hi` must ask, both days included.
  code: true
  text: |-
    from bisect import bisect_right

    def shards_for(lo, hi, borders):
        first = bisect_right(borders, {{lo}})
        last = bisect_right(borders, {{hi}})
        return list(range(first, {{last + 1}}))
  decoys:
  - last
  - len(borders)
  - borders
  replies:
  - piece: last
    gap: 3
    note: '`range` stops before its end, so the shard of `hi` is left out.'
  - piece: len(borders)
    gap: 3
    note: For a query inside the first shard, this asks every shard but the last.
  - piece: hi
    gap: 1
    note: Then only the shards from that of `hi` are asked.
  - piece: borders
    gap: 2
    note: '`hi` is the day to look up. A list cannot be looked up among its own items.'
  reference_answer: The keys of a range lie next to each other, so the answer is every shard from that of the first day
    to that of the last.
  difficulty: 3
- key: hot-spots-distinguish-1
  concept: hot-spots
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In each case one shard gets almost all of the load. Where does another partition key spread it, and where is
    a single item too popular for any choice of key column?
  groups:
    Another key spreads it:
    - Sensor readings, split by hour, all written now
    - Users split by sign-up date, and new ones are busiest
    One item is the trouble:
    - One video gets most views, split by video
    - One auction gets most bids, split by auction
  replies:
  - piece: Sensor readings, split by hour, all written now
    note: Split by sensor, and the writes of this hour go to many shards.
  - piece: Users split by sign-up date, and new ones are busiest
    note: Split by a hash of the user, and the busy ones are spread.
  - piece: One video gets most views, split by video
    note: All its views ask for the same key.
  - piece: One auction gets most bids, split by auction
    note: All its bids ask for the same key.
  reference_answer: If many items pile up because of the rule, change the rule. If one item draws the load, it must be
    cached or split.
  difficulty: 3
- key: hot-spots-transfer-1
  concept: hot-spots
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: One live chat room gets 9,000 messages per second. A shard can take 2,000 writes per second, and each already
    takes 500 for other rooms. You split the room's key into parts, each on a different shard, with equal load. How many
    parts do you need at least?
  answer: 6
  tolerance: 0
  unit: parts
  reference_answer: A shard has room for 2,000 - 500 = 1,500 more. 9,000 ÷ 1,500 = 6 parts.
  difficulty: 3
---

## One room is not enough {#partitioning}
<!-- locator: Idea 1 -->
<!-- concept: partitioning -->
<!-- level: beginner -->

A post office has one room. Every year there are more letters. One day they no longer fit, and the team cannot finish in a day.

A larger room helps for a while. But at some point there is no larger one.

So the post office rents three more rooms and **splits** the letters. Each letter goes to exactly one room. Each room has less to store and less to do.

Do not confuse this with *copying*. If each room had all the letters, each would be as full as before.

In a database, a room is a machine, and its part of the data is a **shard**. Another word for it is **partition**.

- **Splitting** helps when there is too much data or there are too many writes.
- **Copying** helps when there are too many readers, or when a machine may fail.

Large systems do both. And they need a clear rule: which letter goes to which room?

<!-- level: intermediate -->

The four rooms are four **shards**. Each record belongs to exactly one of them.

Take 12 TB of price records in 4 shards: 3 TB each. With 3 copies of each shard, 36 TB are stored in total. Each shard has its own leader. So four leaders share the writes, where before there was one.

The rule that sends a record to its shard uses a part of the record, the **partition key**. Here it is the company:

- "All prices of ALD in March" names the company. One shard answers.
- "The highest price of all companies today" does not. All four shards must answer, and somebody has to join the four answers.

So choose the key by the questions that are asked most often.

**What gets harder:**

- A join of records from two shards needs the network.
- A transaction over two shards needs an agreement between two leaders.
- There are more machines, so some machine is broken more often.

If one machine is still enough, one machine is simpler.

<!-- level: advanced -->

**The words.** MongoDB and Elasticsearch say shard, Kafka and PostgreSQL say partition, HBase says region, Cassandra speaks of token ranges. In PostgreSQL, a partitioned table is by default split *inside* one server. That is useful, for example for deleting old months quickly, but it does not spread the load over machines.

**Splitting by customer.** Many programs for firms keep all data of one firm in one shard. Joins and transactions stay on one machine, a firm can be moved or restored alone, and a failure hits only some firms. The weak point is a firm that outgrows one machine.

**When to start?** Large single servers go further than many teams expect. Splitting later is work, but splitting too early costs something every day: each new feature has to ask "is this in one shard?" There is no agreed size at which one should begin. Measure the disk, the writes and the memory.

**The key is hard to change.** Another key means that nearly every record has to move. Some databases can do this while running, but it copies all the data once.


## By postcode or by bin number {#range-and-hash-sharding}
<!-- locator: Idea 2 -->
<!-- concept: range-and-hash-sharding -->
<!-- level: beginner -->

A firm sorts letters into ten bins. There are two rules.

**By postcode area.** 00 to 09 go into bin 0, 10 to 19 into bin 1, and so on. If you need all letters for the areas 20 to 29, you open one bin. But if most letters go to one large town, its bin overflows and the others stay empty.

**By last digit.** The bin is the last digit of the postcode. The letters of the large town are spread over the bins, since its postcodes end in different digits. But letters for the areas 20 to 29 now lie in all ten bins.

Databases have the same choice.

- The first rule is splitting **by range**. Neighbours stay together.
- The second is splitting **by hash**. A hash is a sum that turns each key into a number that looks random. Neighbours are pulled apart.

You cannot have both to the full. Either things lie in order, or they are spread evenly.

<!-- level: intermediate -->

The two rules for the bins, now with share prices in four shards.

**By key range.** The borders are G, N and T. A ticker goes to the shard into whose range it falls. ALD, BIR and CED are all below G, so they lie in shard 0. "All tickers from A to C" asks one shard. If the tickers with A become too many, this range has to be split further.

**By hash.** A function turns each ticker into a number, and the shard is the number mod 4:

- ALD: 17, and 17 mod 4 = 1
- BIR: 42, and 42 mod 4 = 2
- CED: 8, and 8 mod 4 = 0

Three neighbours, three shards. "All tickers from A to C" has to ask all four.

**A key of two parts** gives some of both. Choose the shard by the hash of the *company*, and sort inside it by *date*. Then all prices of ALD lie together and in order, and companies are spread out. What stays expensive is "all companies on 3 March".

<!-- level: advanced -->

**Mod N is only for the example.** If the number of machines changes, nearly every key gets a new place. Real systems put a fixed step in between: Redis Cluster always has 16,384 slots, and nodes own slots. The next lesson is about that.

**The hash must be the same everywhere.** Python's own `hash()` of a text changes with each process. Systems use fixed functions: Redis takes CRC16, and Cassandra by default takes Murmur3. These are quick, but not meant for security.

**Even on average.** A hash spreads *different keys* evenly. It does not make them equally large or equally popular.

**Where are the borders for ranges?** An empty table begins with one shard, so at first all the load is on one machine. Some systems let you split it in advance.

**A real case.** In Redis Cluster, the keys ALD, ALE and ALF have the slots 10876, 14941 and 2622. With three equal nodes, they lie on three machines. If keys must stay together, a part in braces is hashed alone: {ALD}:price and {ALD}:news share a slot.


## Everybody at one counter {#hot-spots}
<!-- locator: Idea 3 -->
<!-- concept: hot-spots -->
<!-- level: beginner -->

A bank has seven counters. The rule says: on Monday everybody goes to counter 1, on Tuesday to counter 2, and so on.

On Monday, there is a long queue at counter 1. Six clerks sit and wait. The bank hires seven more. The queue stays the same.

This is a **hot spot**. The number of machines does not matter if the rule sends the work to one of them.

There are two typical causes:

- **Everything new has the same key.** If prices are split by date, all writes of today go to the shard of today.
- **One thing is far more popular than all others.** One company is in the news, and everybody looks at it.

The first is a mistake in the rule. Choose another key.

The second is harder. One company is one key, and one key is in one place. You have to treat this key in a special way.

<!-- level: intermediate -->

The queue at counter 1, in numbers. A market database has 4 shards and gets 5,000 writes per second, all for today. 2,000 of them are for ALD.

**Split by date range:** the shard of today gets all 5,000. The other three get 0. With 40 shards it would be the same.

**Split by hash of the company:** the 3,000 writes for other companies are spread evenly, 750 for each shard. The shard with ALD gets 750 + 2,000 = 2,750.

This is much better, but still uneven. The load is **skewed**. A hash cannot split a single key.

What helps with a hot key depends on what makes it hot:

- **Many reads:** a cache, or more followers for this shard.
- **Many writes:** split the key. Add a number from 0 to 9: ALD-0 to ALD-9. Writes go to ten places, and a read must collect ten parts. Do this only for the few keys that need it, and remember which ones they are.

Before you change anything, measure: is it one key or a whole range?

<!-- level: advanced -->

**The hot shard limits everything.** If one key gets 20% of the requests and the rest is even over 10 shards, one shard gets 28%. The system stops growing at about 3.6 times the power of one shard, not at 10.

**What systems do by themselves.** DynamoDB gives busy partitions more of the table's capacity and can move popular items apart. Even so, one partition has an upper limit, given as 3,000 read units and 1,000 write units per second. For heavier keys, its documentation suggests adding a suffix, as above.

**Rising keys.** Times and counting numbers are bad first parts of a key when data is split by range. The documentation of Spanner and CockroachDB warns of this. Their remedies: another column first, a random identifier, or an index that is spread by a hash.

**Hot spots move.** Today ALD is in the news, tomorrow CED. A list of special keys has to be kept up to date by a program.

**Where the picture breaks down:** in a bank, customers see the queue and walk to another counter. A request cannot do that. Only one shard has its data.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Designing Data-Intensive Applications: the chapter on sharding, also called partitioning.
- [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/): 16,384 slots and how a key finds its slot.
- [Hashed sharding](https://www.mongodb.com/docs/manual/core/hashed-sharding/) in MongoDB: compared with ranges.
- [Schema design](https://cloud.google.com/spanner/docs/schema-design) in Spanner: how to avoid hot spots through the key.
