---
slug: design-a-social-timeline
title: Design a social timeline
objectives:
- Choose between work on writing and work on reading, from the numbers
- Handle accounts with millions of followers
concepts:
- fan-out-on-write
- fan-out-on-read
exercises:
- key: fan-out-on-write-recall-1
  concept: fan-out-on-write
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is the work done in fan-out on write?
  options:
  - text: When somebody posts
    correct: true
  - text: When somebody opens the app
    note: Then the list is ready. This is the point of the method.
  - text: When somebody follows an account
    note: That changes who gets later posts. It copies hardly anything.
  reference_answer: One post turns into as many copies as there are followers.
  difficulty: 1
- key: fan-out-on-write-recall-2
  concept: fan-out-on-write
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does the copying run through a queue?
  options:
  - text: So that the author need not wait for it
    correct: true
  - text: So that each follower gets the post twice
    note: A queue may deliver twice, but that is a problem and not the aim.
  - text: So that fewer copies have to be made
    note: The number of copies stays the same.
  reference_answer: The post is saved, the author sees "posted", and the copies follow within seconds.
  difficulty: 1
- key: fan-out-on-write-apply-1
  concept: fan-out-on-write
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An app gets 200 posts per second, and each account has 150 followers on average. How many copies per second
    does fan-out on write make?
  answer: 30000
  tolerance: 0
  unit: copies per second
  reference_answer: 200 × 150 = 30,000.
  difficulty: 2
- key: fan-out-on-read-recall-1
  concept: fan-out-on-read
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is slow in pure fan-out on read?
  options:
  - text: Opening the timeline
    correct: true
  - text: Saving a new post
    note: The post is written once. This is the quick part.
  - text: Following a new account
    note: This adds one row, whichever method is used.
  reference_answer: Each view has to visit all the followed accounts.
  difficulty: 1
- key: fan-out-on-read-recall-2
  concept: fan-out-on-read
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a mixed design, whose posts are fetched at read time?
  options:
  - text: Those of accounts with very many followers
    correct: true
  - text: Those of accounts that hardly anybody follows
    note: Copying these is cheap, so they are copied on writing.
  - text: Those of accounts that post only once a year
    note: Few posts make few copies. This is no burden.
  reference_answer: One post by such an account would mean millions of copies at once.
  difficulty: 1
- key: fan-out-on-read-apply-1
  concept: fan-out-on-read
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A post by an account with 30 million followers is copied at 50,000 copies per second. How many minutes
    does that take?
  answer: 10
  tolerance: 0
  unit: minutes
  reference_answer: 600 seconds, which is 10 minutes.
  difficulty: 2
- key: fan-out-on-read-connect-1
  concept: fan-out-on-read
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'An app copies all posts on writing. The copying servers can make 150,000 copies per second, and 116,000
    are needed on average. An account with 60 million followers joins and posts. The interviewer asks: "What do
    users notice first?"'
  options:
  - text: New posts reach timelines minutes late
    correct: true
  - text: Opening the timeline takes several minutes
    note: Opening is still a single read of a ready list.
  - text: Older posts disappear from the database
    note: Nothing is deleted. The copies wait in the queue.
  reference_answer: Only 34,000 copies per second are to spare, so 60 million copies block the queue for up to half
    an hour. Fetch the posts of such accounts at read time.
  difficulty: 3
- key: fan-out-on-write-do-1
  concept: fan-out-on-write
  kind: check
  dimension: application
  format: blanks
  prompt: 500 posts per second, 80 followers on average, 20,000 timeline views per second.
  text: Copying on writing makes {{40,000}} copies per second. Each view is then {{1}} read, so both together make
    {{60,000}} operations per second.
  decoys:
  - '80'
  - 1,600,000
  - 20,500
  reference_answer: 500 × 80 = 40,000, plus 20,000 reads of a ready list.
  difficulty: 2
- key: fan-out-on-write-do-2
  concept: fan-out-on-write
  kind: check
  dimension: application
  format: order
  prompt: Somebody posts a picture, and should wait as briefly as possible. Put the steps of fan-out on write in
    order.
  items:
  - Save the post
  - Tell the author that it is posted
  - Look up the followers in a worker
  - Add the post's id to each follower's list
  reference_answer: The author waits only for the first step. The copying happens in the background.
  difficulty: 2
- key: fan-out-on-write-solve-3
  concept: fan-out-on-write
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Keep only the newest 500 ids in each timeline. Find the wrong line and fix it.
  code: true
  lines:
  - 'def deliver(post_id, followers, timelines):'
  - '    for f in followers:'
  - '        timelines[f].insert(0, post_id)'
  - '        del timelines[f][:500]'
  wrong: 3
  fix: '        del timelines[f][500:]'
  decoys:
  - '        del timelines[f][0]'
  - '        del timelines[f][1:]'
  reference_answer: New ids are put in front, so the old ones start at index 500. The wrong line deletes the newest.
  difficulty: 2
- key: fan-out-on-read-do-1
  concept: fan-out-on-read
  kind: check
  dimension: application
  format: sort
  prompt: Which way fits each account in a mixed design? The limit is 100,000 followers.
  groups:
    Copy on writing:
    - A student with 120 followers
    - A club with 9,000 followers
    Fetch on reading:
    - A singer with 40 million followers
    - A news agency with 3 million followers
  reference_answer: Copying 40 million times would block the queue for everybody else.
  difficulty: 2
- key: fan-out-on-read-do-2
  concept: fan-out-on-read
  kind: check
  dimension: application
  format: blanks
  prompt: 10,000 views per second, and each user follows 150 accounts. There are 300 posts per second, and each
    account has 150 followers.
  text: Fan-out on read makes {{1,500,000}} lookups per second. Fan-out on write makes {{45,000}} copies and 10,000
    reads. So the cheaper one here is fan-out on {{write}}.
  decoys:
  - 450,000
  - read
  - 10,150
  reference_answer: 10,000 × 150 = 1.5 million, against 45,000 + 10,000 = 55,000.
  difficulty: 2
- key: fan-out-on-read-solve-3
  concept: fan-out-on-read
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Open a timeline in the mixed design. Put the steps in order.
  items:
  - Collect the ready list, and new posts of accounts above the limit
  - Merge both into one list, sorted by time
  - Remove deleted posts and blocked accounts from the merged list
  - Show the first 20 that are left
  reference_answer: Remove before you cut to 20, or fewer than 20 may be left.
  difficulty: 2
- key: fan-out-on-write-distinguish-1
  concept: fan-out-on-write
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which of these happens with fan-out on write, and which with fan-out on read?
  groups:
    Fan-out on write:
    - One post causes 200 list inserts
    - Opening reads one ready list
    - A new post waits in a copy queue
    Fan-out on read:
    - Opening asks 150 accounts for posts
    - Posting stores one row and no copies
    - Opening merges many accounts by time
  replies:
  - piece: One post causes 200 list inserts
    note: The post is copied to each follower.
  - piece: Opening reads one ready list
    note: The list was filled earlier.
  - piece: A new post waits in a copy queue
    note: The queue carries the copies to the followers.
  - piece: Opening asks 150 accounts for posts
    note: The list is built at view time.
  - piece: Posting stores one row and no copies
    note: Nothing is delivered when posting.
  - piece: Opening merges many accounts by time
    note: The merge is needed because no list is ready.
  reference_answer: Fan-out on write does the work when a post is made. Fan-out on read does it when a timeline is
    opened.
  difficulty: 3
- key: fan-out-on-write-transfer-1
  concept: fan-out-on-write
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: A school can push each notice into every parent's inbox, or let parents fetch it when they look. One write
    or one fetch is one operation. The counts are for one parent. Which needs fewer for each channel?
  groups:
    Push to inboxes:
    - 2 notices a day, 9 looks a day
    - 1 notice a week, a look every day
    - 5 notices a day, 30 looks a day
    Fetch when looking:
    - 40 notices a day, 1 look a day
    - 10 notices a day, a look each week
    - 6 notices a day, 2 looks a day
  replies:
  - piece: 2 notices a day, 9 looks a day
    note: 2 writes against 9 fetches.
  - piece: 1 notice a week, a look every day
    note: 1 write against 7 fetches.
  - piece: 5 notices a day, 30 looks a day
    note: 5 writes against 30 fetches.
  - piece: 40 notices a day, 1 look a day
    note: 40 writes against 1 fetch.
  - piece: 10 notices a day, a look each week
    note: 70 writes against 1 fetch.
  - piece: 6 notices a day, 2 looks a day
    note: 6 writes against 2 fetches.
  reference_answer: Per follower, copying costs one operation per notice and fetching one per look. The smaller count
    wins.
  difficulty: 3
- key: fan-out-on-read-distinguish-1
  concept: fan-out-on-read
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A star posts once a day, and each fan opens the app 20 times a day. Counted over a day, copying the post
    costs less than fetching it at each view. Why might the app still fetch it at read time?
  options:
  - text: One post is a burst that delays the others
    correct: true
  - text: Fetching needs fewer operations over the day
    note: The question says that copying costs less over the day.
  - text: Fans open the app less often than the star posts
    note: They open it 20 times for one post.
  reference_answer: The total favours copying, but millions of copies arrive at once and hold up everybody else's
    posts.
  difficulty: 3
- key: fan-out-on-read-transfer-1
  concept: fan-out-on-read
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A podcast app stores no ready list. You open it. Put the steps in order.
  items:
  - Look up the shows that you follow
  - Fetch the newest episodes of each show
  - Merge the episodes, newest first
  - Show the first 20 of the merged list
  replies:
  - piece: Fetch the newest episodes of each show
    before: Look up the shows that you follow
    note: The app must know the shows before it can ask them.
  - piece: Merge the episodes, newest first
    before: Fetch the newest episodes of each show
    note: There is nothing to merge until the episodes are fetched.
  - piece: Show the first 20 of the merged list
    before: Merge the episodes, newest first
    note: Cutting to 20 before the merge could drop newer episodes.
  reference_answer: Find the followed shows, ask each, merge, then cut. All this work happens at view time.
  difficulty: 3
---

## Deliver to every door {#fan-out-on-write}
<!-- locator: Idea 1 -->
<!-- concept: fan-out-on-write -->
<!-- level: beginner -->

A village paper is ready. The printer brings a copy to every door. That is a lot of walking, once. But in the morning each reader opens the door, and the paper is there.

A social app can do the same. When you post, the app puts your post into the list of *each* of your followers. When they open the app, their list is ready.

It pays if people open the app far more often than they post. Most do.

It hurts if somebody has 50 million followers. That is a very long walk.

<!-- level: intermediate -->

**The question:** show each user the newest posts of the accounts they follow. Assume 100 million posts and 2 billion timeline views a day. Each account has 100 followers on average.

**Fan-out on write:** a new post is copied into the timeline of each follower.

- Posts: 100 million / 86,400 = 1,157 per second.
- Copies: 1,157 × 100 = about 116,000 per second.
- Views: 2 billion / 86,400 = about 23,000 per second, with *one* read each.

In total about 139,000 small operations per second. Store only ids in memory: 500 entries of 17 bytes are 8.5 KB per user.

The copying runs through a queue, so that posting feels instant.

<!-- level: advanced -->

The System Design Primer assumes ten deliveries per post. An average of a hundred is assumed here, as ten makes the problem look easier than it is. Ask for this number in an interview, since the number of copies depends on it.

Only active users need a timeline in memory. If 100 million people use the app each day, 8.5 KB each is 850 GB, split over several servers. For someone who returns after half a year, build the list when they open the app. Since the stored lists are copies, deleted posts and blocked accounts must be filtered when the list is *read*. Removing an id from millions of lists would be slow, and would often come too late.


## Fetch it when you ask {#fan-out-on-read}
<!-- locator: Idea 2 -->
<!-- concept: fan-out-on-read -->
<!-- level: beginner -->

A star has 50 million fans. Bringing a letter to each door would take all day. So the star pins one notice to a board in the town square. Whoever is curious comes and reads it.

That is the other way: nothing is delivered. When you open the app, it goes to the boards of all the accounts you follow and collects what is new.

Posting is quick now. Opening is slow, if you follow a hundred accounts.

So mix the two: letters from ordinary people, a board for the stars.

<!-- level: intermediate -->

**Fan-out on read:** at each view, fetch the newest posts of all followed accounts and merge them.

With 23,148 views per second and 100 followed accounts, that is 2.3 million lookups per second, against 139,000 operations for fan-out on write: about 17 times more. So writing wins *on average*.

**The exception:** an account with 50 million followers. At 100,000 copies per second, one post takes 500 seconds, more than 8 minutes. Replies would arrive before the post.

**The mix:** copy the posts of ordinary accounts. For accounts above a limit, such as 100,000 followers, fetch the posts at read time and merge them in.

<!-- level: advanced -->

A closer look: copying costs one operation per follower and *post*. Fetching costs one per follower and *view*. So for one account, copying is cheaper in total if the followers open the app more often than the account posts. The number of followers cancels out. Here a user opens the app 20 times a day and posts once.

Then why treat stars differently? Because of the burst, which delays everybody's posts, and because the star's newest posts are one small list that millions read. A cache answers nearly all of these reads. The limit of 100,000 is a setting to be found by measurement. Many timelines today are also ranked by a model and not only by time, so the merge step becomes a scoring step.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design the Twitter timeline and search](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md), in The System Design Primer, adapted with new numbers.
