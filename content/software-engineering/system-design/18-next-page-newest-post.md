---
slug: next-page-newest-post
title: The next page, and the newest post
objectives:
- Turn pages in a changing list without losing or repeating an item
- Work out how long a new post can stay hidden from the search
concepts:
- paging-a-changing-list
- search-freshness
exercises:
- key: paging-a-changing-list-do-1
  concept: paging-a-changing-list
  kind: check
  dimension: application
  format: blanks
  prompt: Each post is a pair (minute, id). The last one seen is `mark`. Python compares the minute first, and the
    id if the minutes are equal. The program should print [82, 81].
  code: true
  text: "posts = [(6, 84), (5, 83), (5, 82),\n         (5, 81), (3, 80)]\nmark = (5, 83)\nrest = [p for p in posts\n\
    \        if p {{<}} {{mark}}]\nprint([id for minute, id in rest[:2]])"
  decoys:
  - <=
  - (5, 0)
  replies:
  - piece: <=
    gap: 1
    note: 'Then post 83 itself comes again: [83, 82].'
  - piece: mark
    gap: 1
    note: This gap needs a comparison.
  - piece: (5, 0)
    gap: 2
    note: No post of minute 5 is smaller than this pair, so 82 and 81 are missing.
  - piece: <
    gap: 2
    note: This gap needs the bookmark.
  reference_answer: The pair (5, 82) is smaller than (5, 83), so it comes next.
  difficulty: 2
- key: paging-a-changing-list-do-2
  concept: paging-a-changing-list
  kind: check
  dimension: application
  format: sort
  prompt: A reader turns the pages of a list. Can an item change its place in the meantime?
  groups:
    Keeps its place:
    - Posts by time of writing
    - Members by member number
    Can move:
    - Posts by number of likes
    - Files by last change
  replies:
  - piece: Posts by time of writing
    note: A post is written only once.
  - piece: Members by member number
    note: The number is given once and never changes.
  - piece: Posts by number of likes
    note: Every like can lift a post.
  - piece: Files by last change
    note: An edit lifts a file to the top.
  reference_answer: Look at the value that sorts the list. If it can change, a simple bookmark is not enough.
  difficulty: 1
- key: search-freshness-do-1
  concept: search-freshness
  kind: check
  dimension: application
  format: order
  prompt: Put the way of a new post into the search in order.
  items:
  - The post is saved in the database
  - It waits in the queue
  - It is added to the index with its group
  - A search for its words finds it
  replies:
  - piece: It waits in the queue
    before: The post is saved in the database
    note: What is waiting there? First the post has to exist.
  - piece: It is added to the index with its group
    before: It waits in the queue
    note: The search takes the new posts out of the queue.
  - piece: A search for its words finds it
    before: It is added to the index with its group
    note: A search reads the index, not the queue.
  reference_answer: Each step can make the post wait.
  difficulty: 1
- key: search-freshness-do-2
  concept: search-freshness
  kind: check
  dimension: application
  format: blanks
  prompt: In a shop, a new product waits up to 3 seconds in a queue. The search adds new products every 2 seconds.
    Result pages are saved for 20 seconds.
  text: 'In the worst case, it is found after {{25}} seconds.


    The first thing to shorten is the time for the {{result pages}}.


    If they are saved for only 5 seconds, the worst case is {{10}} seconds.'
  decoys:
  - '20'
  - queue
  replies:
  - piece: '20'
    gap: 1
    note: This is only the longest of the three waits.
  - piece: '10'
    gap: 1
    note: 'Add all three: 3, 2 and 20.'
  - piece: queue
    gap: 2
    note: It takes 3 seconds at most. Which wait is much longer?
  - piece: '20'
    gap: 3
    note: Add the three waits again, now with 5 in place of 20.
  - piece: '25'
    gap: 3
    note: This was the sum before the change.
  reference_answer: 3 + 2 + 20 = 25, and 3 + 2 + 5 = 10.
  difficulty: 2
- key: paging-a-changing-list-recall-1
  concept: paging-a-changing-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Two posts can have the same time. So the bookmark holds the time and the {{id}} of the last post.
  decoys:
  - text
  accept:
  - - Id
    - ID
    - number
    - Number
    - NUMBER
    - post number
    - Post number
    - key
    - Key
    - KEY
    - identifier
    - Identifier
    - IDENTIFIER
    - post id
    - Post id
    - unique id
    - Unique id
  replies:
  - piece: text
    gap: 1
    note: It has to be short, and never the same for two posts.
  reference_answer: The id breaks the tie, because no two posts share it.
  difficulty: 1
- key: paging-a-changing-list-recall-2
  concept: paging-a-changing-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A list is sorted by likes, and the order changes all the time. Type the missing word.
  typed: true
  text: The app turns the pages of a {{frozen}} copy of the list.
  decoys:
  - new
  accept:
  - - Frozen
    - FROZEN
    - saved
    - Saved
    - SAVED
    - fixed
    - Fixed
    - FIXED
    - stored
    - Stored
    - STORED
    - static
    - Static
    - STATIC
    - unchanging
    - Unchanging
    - UNCHANGING
    - constant
    - Constant
    - CONSTANT
  replies:
  - piece: new
    gap: 1
    note: A new copy for each page would have a new order each time.
  reference_answer: In the copy, each item keeps its place.
  difficulty: 1
- key: paging-a-changing-list-apply-1
  concept: paging-a-changing-list
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Posts are sorted by likes, without a frozen list. Page 1 ends at a post with 52 likes, and page 2 will
    ask for "fewer than 52". Meanwhile, a post that the reader has not seen goes from 40 to 90 likes. What happens?
  options:
  - text: The reader sees it twice, on page 1 and 2
    note: It was not on page 1, and it is not below 52 either.
  - text: The reader never gets to see it
    correct: true
  - text: It comes first on page 2
    note: Page 2 only has posts with fewer than 52 likes.
  reference_answer: It jumped over the bookmark. In a frozen list, it would have kept its place.
  difficulty: 3
- key: paging-a-changing-list-apply-2
  concept: paging-a-changing-list
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 200,000 readers each have a frozen list of 500 ids. An id takes 8 bytes. How many MB is that in all? 1
    MB is a million bytes.
  answer: 800
  tolerance: 0
  unit: MB
  reference_answer: 500 x 8 = 4,000 bytes for each reader, times 200,000 = 800 million bytes.
  difficulty: 2
- key: paging-a-changing-list-distinguish-1
  concept: paging-a-changing-list
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which repair does each list need?
  groups:
    A tie-breaker:
    - Three sales in one second, one is missing
    - Two people named Lee, one is missing
    A frozen list:
    - Hotels by price, and prices change hourly
    - Songs by plays in this hour
  replies:
  - piece: Three sales in one second, one is missing
    note: Their times are equal, so the bookmark needs a second value.
  - piece: Two people named Lee, one is missing
    note: The names are equal, so the bookmark needs a second value.
  - piece: Hotels by price, and prices change hourly
    note: Even with a tie-breaker, a hotel can jump over the bookmark.
  - piece: Songs by plays in this hour
    note: Every play can change the order.
  reference_answer: Equal values need a second value. Changing values need a copy.
  difficulty: 3
- key: paging-a-changing-list-transfer-1
  concept: paging-a-changing-list
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A teacher marks exams, sorted by full name. No two full names are equal. Three students are called Miller,
    and late exams are still being sorted in. Which note tells the teacher where to go on after lunch?
  options:
  - text: '"Go on after Miller"'
    note: There are three. Two of them could be skipped.
  - text: '"Go on after the 40th exam"'
    note: A late exam may be sorted in before it. Then number 40 is another one.
  - text: '"Go on after Miller, Ben"'
    correct: true
  reference_answer: The full name is never equal and never changes. A count of positions shifts.
  difficulty: 2
- key: search-freshness-recall-1
  concept: search-freshness
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: For the worst case, {{add}} the longest waits on the way of a new post.
  decoys:
  - compare
  accept:
  - - Add
    - ADD
    - add up
    - Add up
    - sum
    - Sum
    - SUM
    - sum up
    - Sum up
    - total
    - Total
    - TOTAL
    - count together
    - Count together
    - put together
    - Put together
  replies:
  - piece: compare
    gap: 1
    note: The post has to wait at one place *and* at the next.
  reference_answer: The waits come one after another.
  difficulty: 1
- key: search-freshness-recall-2
  concept: search-freshness
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: To save work, the search does not add new posts one by one, but in {{groups}}.
  decoys:
  - secret
  accept:
  - - Groups
    - GROUPS
    - batches
    - Batches
    - BATCHES
    - a group
    - A group
    - a batch
    - A batch
    - bundles
    - Bundles
    - BUNDLES
    - bulk
    - Bulk
    - BULK
    - bunches
    - Bunches
    - BUNCHES
    - blocks
    - Blocks
    - BLOCKS
    - chunks
    - Chunks
    - CHUNKS
    - sets
    - Sets
    - SETS
  replies:
  - piece: secret
    gap: 1
    note: How do you save trips when many small things have to be moved?
  reference_answer: The price is a short wait until the next group.
  difficulty: 1
- key: search-freshness-apply-1
  concept: search-freshness
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search adds new posts once a minute. Posts arrive evenly. How many seconds does a post wait for this
    step on average?
  answer: 30
  tolerance: 0
  unit: s
  reference_answer: Some wait almost a minute and some hardly at all. The average is half of 60.
  difficulty: 2
- key: search-freshness-apply-2
  concept: search-freshness
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: 'New offers should be found within 5 seconds, even in the worst case. The waits are: queue 1 s, adding
    in groups 1 s, saved result pages 30 s. Which change reaches the goal?'
  options:
  - text: Save the result pages for only 3 s
    correct: true
  - text: Add new offers every 0.1 s
    note: The worst case is still over 31 seconds.
  - text: Empty the queue twice as quickly
    note: This saves half a second out of 32.
  reference_answer: 1 + 1 + 3 = 5. Only the longest wait can bring the sum down that far.
  difficulty: 2
- key: search-freshness-distinguish-1
  concept: search-freshness
  kind: end_check
  stage: distinguish
  setting: incident
  dimension: analysis
  format: sort
  prompt: A search does not find a post. The worst case is 13 seconds. Is the post late, or is something broken?
  groups:
    Only late:
    - It was written 2 seconds ago
    - It was written 8 seconds ago
    Broken:
    - It was written an hour ago
    - Its group was skipped after a crash
  replies:
  - piece: It was written 2 seconds ago
    note: It may still be waiting.
  - piece: It was written 8 seconds ago
    note: That is within the 13 seconds.
  - piece: It was written an hour ago
    note: No wait on its way is that long.
  - piece: Its group was skipped after a crash
    note: Nobody will add it, unless somebody repairs it.
  reference_answer: The worst case tells you when to stop waiting and start searching for a fault.
  difficulty: 2
- key: search-freshness-transfer-1
  concept: search-freshness
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A mailbox is emptied every 24 hours. The sorting takes 6 hours. The postman comes to each house every
    24 hours. How many hours does a letter need in the worst case?
  answer: 54
  tolerance: 0
  unit: h
  reference_answer: 24 + 6 + 24 = 54. The letter just misses the mailbox round and then the postman.
  difficulty: 2
- key: search-freshness-connect-1
  concept: search-freshness
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A search shows the newest posts first, and the bookmark is (time of writing, id). A post written at 12:00:00
    can be found only from 12:00:13 on. At 12:00:05, a reader has already turned the pages down to 11:59. What does
    the reader see?
  options:
  - text: The post appears on the next page
    note: The next page has only posts from before 11:59.
  - text: The post is missing until a new search
    correct: true
  - text: The bookmark is wrong, and all pages repeat
    note: The bookmark is fine. The list got a new item above it.
  reference_answer: The post came in late, above the bookmark. A button "new posts" or a new search will show it.
  difficulty: 4
---

## A bookmark needs a fixed place {#paging-a-changing-list}
<!-- locator: Idea 1 -->
<!-- concept: paging-a-changing-list -->
<!-- level: beginner -->

The club app shows two posts on each page. Nia has seen post 84, from 10:06, and post 83, from 10:05. The app remembers "10:05" as her bookmark and asks for older posts.

But posts 82 and 81 are from 10:05 too. They are not older, so Nia never sees them. With the bookmark "10:05, post 83", nothing is lost.

**A bookmark works only if each item has its own fixed place.**

In a bakery, everybody draws a number. "After number 83" is clear. "After the man with the hat" is not, if three men wear hats.

The picture stops here: a number from the bakery never changes. Among the most liked posts, places change all the time, so the app pages through a frozen copy.

<!-- level: intermediate -->

Posts, newest first: 84 (10:06), 83, 82 and 81 (all 10:05), 80 (10:03). Page 1 shows 84 and 83. What does the app remember?

| Bookmark | Page 2 | |
|---|---|---|
| before 10:05 | 80 | 82, 81 missing |
| 10:05 or before | 83, 82 | 83 twice |
| before (10:05, 83) | 82, 81 | right |

**A bookmark works only if each item has its own fixed place.** Equal times need a second value that is never equal, such as the id: a **tie-breaker**.

"Most liked first" is harder, since places change while you read. Then freeze the list: save its 500 ids at the first page, and page through this copy.

It is like numbers in a bakery: clear, because no two are equal. But a frozen list gets old: newer posts are missing.

<!-- level: advanced -->

**A new kind of bookmark?** No, it is the cursor from [API design](concept:api-contracts), looked at more closely.

**What does freezing cost?** 500 ids of 8 bytes are 4 KB for each reader. Delete the copy after some minutes.

**A frozen post was deleted?** Check each one when it is shown, as in [the rules of a timeline](concept:timeline-rules).

**And new posts?** Do not push them in above the reader's eyes. Show a button, "3 new posts", that starts a new list.

**Is it quick?** Yes, with an index on the same pair, (time, id).

**Where the picture breaks down:** in a bakery, everybody stands in one line. Here, each reader has a bookmark of their own, and perhaps a list of their own.


## The mailbox is emptied at six {#search-freshness}
<!-- locator: Idea 2 -->
<!-- concept: search-freshness -->
<!-- level: beginner -->

Nia writes "Lost a blue jacket in the hall". A second later, she searches for "jacket" and finds nothing. Ten seconds later, the post is there.

Nothing was broken. The post first waited in a queue. Then the search collected new posts for a second and added them together. And the page with the results was a copy, a few seconds old.

**A new post can be found only after all the waits on its way. Add them up.**

A letter waits too: in the mailbox until it is emptied, then in the sorting office, then for the next round of the postman.

The picture stops here: the times are written on the mailbox. The wait in a queue depends on how much is going on.

<!-- level: intermediate -->

A new post passes three places before a search can find it:

| Place | Longest wait |
|---|---|
| queue | 2 s |
| the search adds new posts in groups | 1 s |
| saved result pages | 10 s |

**A new post can be found only after all the waits on its way. Add them up.** The worst case is 13 seconds. To get better, shorten the longest wait first: results saved for 3 seconds give 6 in all.

Why in groups? Adding posts one by one would cost far too much work. A group every second means a wait of half a second on average.

It is like a letter: mailbox, sorting office, postman. But the times are written on a mailbox, and a queue gets longer when much is going on.

<!-- level: advanced -->

**Nia sees nothing. Is that all right?** For others, yes. For her, it looks like a mistake. So add her own newest posts from the main database, see [read your own writes](concept:read-your-own-writes).

**What about deleted posts?** They would stay in the results for 13 seconds as well. Check each result when it is shown.

**How do you measure it?** A program writes a test post every minute, and stops the time until the search finds it.

**What is a good goal?** One that can be checked, such as "95% of new posts are found within 5 seconds".

**Where the picture breaks down:** a lost letter is gone. The search is a second copy of the posts, so a missing post can be added again from the original.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

How an index of words is built is shown in "Design a search over posts", in [System Design Interview Prep](/pathways/system-design-interview).

- [Paging without offset](https://use-the-index-luke.com/no-offset) by Markus Winand: why "skip 40 rows" is slow and drifts.
- [Near real-time search](https://www.elastic.co/docs/manage-data/data-store/near-real-time-search), in the Elastic documentation: why new documents wait for a refresh, by default about one second.
