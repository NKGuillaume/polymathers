---
slug: design-a-post-search
title: Design a search over posts
objectives:
- Find documents by word without reading them all
- Predict what splitting an index does to load and to waiting time
concepts:
- inverted-index
- scatter-gather
exercises:
- key: inverted-index-recall-1
  concept: inverted-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does an inverted index map?
  options:
  - text: Each word to the documents with that word
    correct: true
  - text: Each document to the words that it contains
    note: That is what you have before. The index turns it round.
  - text: Each user to the documents they have written
    note: That is an ordinary index on the author.
  reference_answer: It is built once and then used for every search.
  difficulty: 1
- key: inverted-index-recall-2
  concept: inverted-index
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: '`red`: 3, 8, 15, 20. `bike`: 8, 9, 20, 31. Which posts match "red bike", if both words are required?'
  options:
  - text: 8 and 20
    correct: true
  - text: 3, 8, 9, 15, 20 and 31
    note: These contain at least one of the two words.
  - text: 3 and 15
    note: These contain "red" but not "bike".
  reference_answer: The ids that are in both lists.
  difficulty: 1
- key: inverted-index-apply-1
  concept: inverted-index
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A site gets 50 million posts a day with 12 different words each. An entry in the index takes 8 bytes.
    How many GB does the index grow per day? Count 1 GB as a billion bytes.
  answer: 4.8
  tolerance: 0
  unit: GB
  reference_answer: 50 million × 12 = 600 million entries, × 8 bytes = 4.8 GB.
  difficulty: 2
- key: scatter-gather-recall-1
  concept: scatter-gather
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: An index is split by document over 20 servers. How many servers does one search ask?
  options:
  - text: All 20
    correct: true
  - text: Only 1, which is found by the word
    note: This would be so if the index were split by word, for a search with one word.
  - text: About 10, which is half of them
    note: Any server may hold matching posts, so none can be left out.
  reference_answer: Each server knows only its own documents.
  difficulty: 1
- key: scatter-gather-recall-2
  concept: scatter-gather
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What decides how long the gathering step has to wait?
  options:
  - text: The slowest server
    correct: true
  - text: The average server
    note: The average hides the one that everybody waits for.
  - text: The largest result
    note: Each server returns only its best few rows.
  reference_answer: With more servers, it is more likely that one of them is slow.
  difficulty: 1
- key: scatter-gather-apply-1
  concept: scatter-gather
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 3,000 searches per second arrive. The index is split by document into 12 parts, and each part has 3 copies
    that share the load. How many queries per second does one server get?
  answer: 1000
  tolerance: 0
  unit: queries per second
  reference_answer: Every part sees all 3,000 searches. Its 3 copies share them. The 12 parts do not lower this
    number.
  difficulty: 2
- key: scatter-gather-connect-1
  concept: scatter-gather
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Each index server can do 5,000 queries per second and gets 4,000. The index is split by post into 20
    parts, with one server for each. The interviewer asks: "Searches grow tenfold. The number of posts stays the
    same. What do you add?"'
  options:
  - text: Copies of each part, about 8 per part
    correct: true
  - text: 'More parts: 200 parts in place of 20'
    note: Every search asks every part, so each server would get all 40,000.
  - text: A longer time limit for each of the searches
    note: The servers would still get eight times more than they can do.
  reference_answer: 40,000 / 5,000 = 8 copies of each of the 20 parts, before any spare. A cache for popular searches
    would lower this number.
  difficulty: 3
- key: inverted-index-do-1
  concept: inverted-index
  kind: check
  dimension: application
  format: blanks
  prompt: Build an inverted index. Fill the gaps so that the program prints [1, 3].
  code: true
  text: |-
    posts = {1: "red bike", 2: "blue car", 3: "red car"}
    index = {}
    for post_id, text in posts.items():
        for word in text.{{split}}():
            index.setdefault({{word}}, []).append({{post_id}})
    print(index["red"])
  decoys:
  - join
  - text
  - posts
  reference_answer: The word is the key, and the ids are the value. That turns the table round.
  difficulty: 2
- key: inverted-index-do-2
  concept: inverted-index
  kind: check
  dimension: application
  format: sort
  prompt: '`sun`: 2, 5, 9, 14. `rain`: 5, 8, 14, 21. Which posts match which search?'
  groups:
    '"sun" and "rain"':
    - '5'
    - '14'
    only "sun":
    - '2'
    - '9'
    only "rain":
    - '8'
    - '21'
  reference_answer: The ids in both lists match the search for both words.
  difficulty: 2
- key: inverted-index-solve-3
  concept: inverted-index
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Both words are required. The program should print [87, 340]. Find the wrong line and fix it.
  code: true
  lines:
  - a = [12, 87, 340]
  - b = {87, 200, 340, 511}
  - result = sorted(set(a) | b)
  - print(result)
  wrong: 2
  fix: result = [i for i in a if i in b]
  decoys:
  - result = [i for i in a if i not in b]
  - result = sorted(b - set(a))
  reference_answer: The wrong line joins the lists and so finds posts with either word. Walk through the shorter
    list and keep the ids that are also in the other.
  difficulty: 2
- key: scatter-gather-do-1
  concept: scatter-gather
  kind: check
  dimension: application
  format: blanks
  prompt: An index is split by post into 10 parts. Each part has 3 copies that share the load. 6,000 searches per
    second arrive.
  text: One search asks {{10}} servers. All servers together answer {{60,000}} queries per second, and each one
    answers {{2,000}}.
  decoys:
  - '30'
  - '600'
  - 6,000
  reference_answer: 'One copy of each part is asked: 10 × 6,000 = 60,000, shared by 30 servers.'
  difficulty: 2
- key: scatter-gather-do-2
  concept: scatter-gather
  kind: check
  dimension: application
  format: sort
  prompt: A search index is split by post. What does the step help against?
  groups:
    Lists too long for one server:
    - Split the index into more parts
    Too many searches per second:
    - Add copies of each part
    - Cache the results of popular searches
    One server is sometimes slow:
    - Set a time limit, and show what the others found
  reference_answer: More parts do not lower the number of searches that each server sees.
  difficulty: 2
- key: scatter-gather-solve-3
  concept: scatter-gather
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Merge the best 3 of two servers. Each list holds (score, post). The program should print [9, 8, 7]. Find
    the wrong line and fix it.
  code: true
  lines:
  - a = [(9, "p1"), (7, "p4"), (2, "p6")]
  - b = [(8, "p2"), (5, "p3"), (1, "p5")]
  - best = a[:2] + b[:1]
  - print([score for score, post in best])
  wrong: 2
  fix: best = sorted(a + b, reverse=True)[:3]
  decoys:
  - best = sorted(a + b)[:3]
  - best = (a + b)[:3]
  reference_answer: 'Cutting before the merge gives the scores in the wrong order: 9, 7, 8. Without `reverse=True`
    you get the worst three.'
  difficulty: 3
- key: inverted-index-distinguish-1
  concept: inverted-index
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A forward index maps each post to its words. An inverted index maps each word to its posts. Which one is
    each line?
  groups:
    Forward:
    - '7: red, old, bike'
    - '12: bike, for, sale'
    - Which words are in post 7?
    Inverted:
    - 'bike: 7, 12, 30'
    - 'red: 4, 7'
    - Which posts contain sale?
  replies:
  - piece: '7: red, old, bike'
    note: The key is a post, and the value is its words.
  - piece: '12: bike, for, sale'
    note: The key is a post id.
  - piece: Which words are in post 7?
    note: You start from a post.
  - piece: 'bike: 7, 12, 30'
    note: The key is a word, and the value is post ids.
  - piece: 'red: 4, 7'
    note: The key is a word.
  - piece: Which posts contain sale?
    note: You start from a word.
  reference_answer: Look at what you start from. A forward index starts from a post, an inverted index from a word.
  difficulty: 3
- key: inverted-index-transfer-1
  concept: inverted-index
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: 'A cookbook index lists recipe numbers. egg: 1, 4, 6, 9, 11. milk: 1, 4, 5, 9, 11. nut: 6, 9. You want egg
    and milk, and no nuts.'
  groups:
    Matches:
    - Recipe 1
    - Recipe 4
    - Recipe 11
    Does not match:
    - Recipe 5
    - Recipe 6
    - Recipe 9
  replies:
  - piece: Recipe 1
    note: It is in both lists and has no nuts.
  - piece: Recipe 4
    note: It is in both lists and has no nuts.
  - piece: Recipe 11
    note: It is in both lists and has no nuts.
  - piece: Recipe 5
    note: It has milk but no egg.
  - piece: Recipe 6
    note: It has no milk, and it has nuts.
  - piece: Recipe 9
    note: It has egg and milk, but it is in the nut list.
  reference_answer: Keep the numbers in both the egg and milk lists, then remove those in the nut list.
  difficulty: 3
- key: scatter-gather-distinguish-1
  concept: scatter-gather
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 1,000 searches arrive each second, and you have 5 servers. Plan A cuts the index into 5 parts, one per server.
    Plan B puts a full copy of the index on each server and shares the searches evenly.
  text: |-
    Plan A: each server gets {{1,000}} queries a second.
    Plan B: each server gets {{200}} queries a second.
  decoys:
  - 5,000
  - '40'
  replies:
  - piece: 5,000
    note: This is the total over all servers in plan A.
  - piece: '40'
    note: This divides by 5 twice. No plan does that.
  reference_answer: With parts, every search asks every server. With copies, one server answers each search.
  difficulty: 3
- key: scatter-gather-transfer-1
  concept: scatter-gather
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A quote site asks 10 insurers at once and waits for all of them. Each is slow 5% of the time, independently.
    In what percent of searches is at least one slow? Round to a whole number.
  answer: 40
  tolerance: 0
  unit: '%'
  reference_answer: All ten are quick with 0.95 to the power 10 = 0.599. So 1 - 0.599 = 40% of searches meet a slow
    one.
  difficulty: 3
---

## The pages at the back of the book {#inverted-index}
<!-- locator: Idea 1 -->
<!-- concept: inverted-index -->
<!-- level: beginner -->

You look for "volcano" in a book of 600 pages. You do not read all the pages. You turn to the index at the back: "volcano: 12, 87, 340."

Somebody wrote that list once, so that everybody can look it up quickly.

And "volcano" *and* "island"? Take both lists. "Island: 87, 200, 340, 511." The numbers in both are 87 and 340. These pages have both words.

A search over posts does the same. For each word it keeps a list of the posts that contain it.

<!-- level: intermediate -->

**The question:** let users search all posts of the past 30 days by words. Assume 100 million posts a day and 10 billion searches a month.

Reading 3 billion posts for each search would take minutes or hours. An **inverted index** maps each word to a sorted list of post ids:

- `volcano`: 12, 87, 340
- `island`: 87, 200, 340, 511

For "volcano island", walk through both lists together and keep the ids found in both: 87 and 340. Start with the *shortest* list, since the result cannot be longer.

**Size:** 10 different words per post and 8 bytes per id: 100 million × 10 × 8 = 8 GB a day, or 240 GB for 30 days.

<!-- level: advanced -->

Words must be treated the same way when indexing and when searching: lower case, and perhaps "volcanoes" to "volcano". If only one side does it, matching posts are not found.

Because the ids are sorted, only the gaps need to be stored: 87, 200, 340 becomes 87, 113, 140. Small numbers take fewer bytes, so real indexes are often several times smaller than this estimate. Changing a list in place is slow, so systems such as Lucene write small new index files and merge them later, as in log-structured storage. That is why a new post may take a second or so to appear in the search.


## Ask everybody, wait for the last {#scatter-gather}
<!-- locator: Idea 2 -->
<!-- concept: scatter-gather -->
<!-- level: beginner -->

You have lost your keys at a party. You ask twenty people at once: "Have you seen them?" Nineteen answer at once. One is on the phone. Until that one answers, you cannot be sure.

Asking all at the same time is much quicker than asking one after another. But you wait for the *slowest*.

A large search index is split over many servers, and each knows only its own posts. So every search asks all of them, collects the answers, and puts the best on top.

<!-- level: intermediate -->

The index is split by post over 20 servers. A search is **scattered** to all 20. Each returns its best 10 posts, and one server **gathers** the 200 rows and keeps the best 10.

**Load:** 10 billion searches a month are about 4,000 per second. Each asks 20 servers, so there are 80,000 server queries per second, and *each* server sees all 4,000.

So more parts make each list shorter, but do not lower the number of queries per server. For more searches, add **copies** of each part.

**Waiting:** if a server is slow in 1% of cases, a search meets a slow one in $1 - 0.99^{20} = 18\%$ of cases.

<!-- level: advanced -->

The other way is to split by *word*. A search for two words then asks only two servers. But the long list of one word has to travel over the network to be compared with the other, and a popular word makes one server hot. For this reason splitting by document is the usual choice.

What if one server does not answer? Set a time limit, for example 200 ms, and show what the others found. For a search over posts, 19 of 20 parts are better than an error. For a search in court files, a silent gap would be wrong, and the page must say so. Another remedy for slow servers is to send the same query to a second copy after a short wait and take the first answer.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design the Twitter timeline and search](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md), in The System Design Primer, adapted with new numbers.
- [The Anatomy of a Large-Scale Hypertextual Web Search Engine](https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/) by Brin and Page: an early search engine, with its index.
