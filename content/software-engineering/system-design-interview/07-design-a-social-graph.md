---
slug: design-a-social-graph
title: Design a social graph
objectives:
- Compare one deep search with two shallow ones
- Replace thousands of small calls with a few large ones
concepts:
- two-sided-search
- batched-lookups
exercises:
- key: two-sided-search-recall-1
  concept: two-sided-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a search from both ends visit fewer people?
  options:
  - text: Each side goes only half as deep
    correct: true
  - text: Each side skips people with many friends
    note: It does not need to. The gain comes from the depth.
  - text: Each side uses a much faster computer
    note: The number of people falls on any computer.
  reference_answer: The number of people is multiplied by 50 with every step, so half the depth makes a large difference.
  difficulty: 1
- key: two-sided-search-recall-2
  concept: two-sided-search
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When has a search from both ends found a connection?
  options:
  - text: When both sides have reached the same person
    correct: true
  - text: When one side has reached half of all users
    note: The size of one side says nothing about a connection.
  - text: When both sides have made the same number of steps
    note: They may do so without having met.
  reference_answer: The two half paths are joined at that person.
  difficulty: 1
- key: two-sided-search-apply-1
  concept: two-sided-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each person has 20 friends, and overlaps are ignored. A search goes 2 steps from each end. How many people
    does it visit in total?
  answer: 840
  tolerance: 0
  unit: people
  reference_answer: 'Each side: 20 + 400 = 420. Both sides: 840. One side with 4 steps would visit 168,420.'
  difficulty: 2
- key: batched-lookups-recall-1
  concept: batched-lookups
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the number of calls depend on after grouping the ids by server?
  options:
  - text: On the number of servers
    correct: true
  - text: On the number of friends
    note: That was so before the grouping.
  - text: On the number of users in the app
    note: Only the servers that hold the needed ids are asked.
  reference_answer: One call per server, with a list of ids in it.
  difficulty: 1
- key: batched-lookups-recall-2
  concept: batched-lookups
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the N+1 problem?
  options:
  - text: One query for a list, then one for each item
    correct: true
  - text: One server more than the load requires
    note: That is a spare, and often a good idea.
  - text: One row too many in the result of a join
    note: This is a different mistake in a query.
  reference_answer: 100 items cause 101 queries, where 2 would do.
  difficulty: 1
- key: batched-lookups-apply-1
  concept: batched-lookups
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You need the data of 600 people, spread over 12 servers. How many calls does grouping by server save?
  answer: 588
  tolerance: 0
  unit: calls
  reference_answer: 12 calls instead of 600.
  difficulty: 2
- key: batched-lookups-connect-1
  concept: batched-lookups
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'One step of the search needs 2,500 friend lists from 20 servers. The interviewer asks: "Users grow tenfold,
    and you now have 200 servers. How many calls does this step make, if ids are grouped by server?"'
  options:
  - text: At most 200
    correct: true
  - text: Still 20 at most
    note: The lists are now spread over 200 servers, and nearly all of them are needed.
  - text: 25,000
    note: The friends per person did not grow, so there are still 2,500 lists.
  reference_answer: One call per server at most. Splitting further makes each batch smaller and the number of calls
    larger.
  difficulty: 3
- key: two-sided-search-do-1
  concept: two-sided-search
  kind: check
  dimension: application
  format: blanks
  prompt: Everybody has 10 friends. Ignore overlaps. How many people does a search visit?
  text: 'One side, 4 steps: 10 + 100 + 1,000 + 10,000 = {{11,110}}. Both sides, 2 steps each: {{220}}. That is about
    {{50}} times fewer.'
  decoys:
  - '110'
  - 20,000
  - '2'
  reference_answer: Each side visits 10 + 100 = 110, both together 220. 11,110 / 220 is about 50.
  difficulty: 2
- key: two-sided-search-do-2
  concept: two-sided-search
  kind: check
  dimension: application
  format: order
  prompt: Find the shortest chain between Ana and Kim, from both ends. Put the steps in order.
  items:
  - Start one list with Ana and one with Kim
  - Extend the smaller list by one full step
  - Look for a person who is in both lists
  - Join the two half chains at that person
  reference_answer: If nobody is in both lists, extend the smaller one again.
  difficulty: 2
- key: two-sided-search-solve-3
  concept: two-sided-search
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: Does the search from both ends work with ordinary friend lists alone, or does it need something more?
  groups:
    Friend lists are enough:
    - Friendship, where each has the other in the list
    A reverse list is needed:
    - '"Follows", where the other person may not follow back'
    - Links between web pages
  reference_answer: From the goal you walk backwards. If the links go one way only, you need a list of who points
    *to* the goal.
  difficulty: 2
- key: batched-lookups-do-1
  concept: batched-lookups
  kind: check
  dimension: application
  format: blanks
  prompt: 1,800 friend lists are spread over 15 servers. One call takes 0.5 ms.
  text: One by one, that is {{900}} ms. Grouped by server there are {{15}} calls, which take {{7.5}} ms in a row.
  decoys:
  - 1,800
  - '120'
  - '30'
  reference_answer: 1,800 × 0.5 = 900. 15 × 0.5 = 7.5.
  difficulty: 2
- key: batched-lookups-do-2
  concept: batched-lookups
  kind: check
  dimension: application
  format: order
  prompt: Fetch the data of 2,500 people from 20 servers. Put the steps in order.
  items:
  - Find out which server holds each id
  - Group the ids by server
  - Send one call with a list of ids to each server
  - Join the answers into one result
  reference_answer: Without the first step you would not know what to group by.
  difficulty: 2
- key: batched-lookups-solve-3
  concept: batched-lookups
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This code makes one call for each friend. Find the line, and fix it so that it makes one call for each
    server.
  code: true
  lines:
  - groups = {}
  - 'for i in friend_ids:'
  - '    groups.setdefault(server_of(i), []).append(i)'
  - people = [server_of(i).get([i]) for i in friend_ids]
  wrong: 3
  fix: people = [s.get(ids) for s, ids in groups.items()]
  decoys:
  - people = [s.get([i]) for s, ids in groups.items() for i in ids]
  - people = [server_of(i).get(friend_ids) for i in friend_ids]
  reference_answer: The groups were ready, but nobody used them. The other two options still make one call per friend.
  difficulty: 2
---

## Dig the tunnel from both ends {#two-sided-search}
<!-- locator: Idea 1 -->
<!-- concept: two-sided-search -->
<!-- level: beginner -->

A tunnel through a mountain is often dug from both sides. The two teams meet in the middle.

Now a social app: "How am I connected to Kim?" You ask your friends. No. You ask *their* friends. No. Each round is about 50 times larger than the one before. After four rounds you have asked millions.

So let Kim ask too. You go two rounds, and Kim goes two rounds. Then compare the lists. If one name is on both, you have found the way. You asked thousands and not millions.

<!-- level: intermediate -->

**The question:** show the shortest chain of friends between two people. Assume 100 million users with 50 friends each, and 1 billion searches a month: about 400 per second.

Breadth-first search from one side, ignoring people met twice, over 4 steps: $50 + 50^2 + 50^3 + 50^4 = 6377550$ people.

**From both sides, 2 steps each:** $2 \times (50 + 50^2) = 5100$ people. That is 1,250 times fewer.

Always extend the side with the smaller frontier, which is the set of people reached last. Stop when a person has been reached from both sides, and set a limit, such as 6 steps.

<!-- level: advanced -->

The formula overstates both numbers, since friends of friends overlap. The ratio stays large all the same. The method needs links that can be followed in both directions. Friendship has that. "Follows" does not, so the search from the goal must use a list of followers.

The first person found on both sides does not always lie on a *shortest* path if you stop in the middle of a level. Finish the level, then take the best meeting point. People with a million contacts make a frontier very large. The rule of extending the smaller side avoids many of them, and the step limit protects the service from searches that would never find anything.


## One trip, one long list {#batched-lookups}
<!-- locator: Idea 2 -->
<!-- concept: batched-lookups -->
<!-- level: beginner -->

You need 30 things from the shop. You do not drive there 30 times. You write a list, drive once, and come back with everything.

If the things are in three shops, you write three lists and make three trips.

In a large app, people's data are spread over many servers. A program that asks for one friend at a time drives to the shop for each friend. Better: sort the names by server, and send each server one list. The number of trips now depends on the number of servers, not on the number of friends.

<!-- level: intermediate -->

The friend lists are split over 20 servers. After one step you need the lists of 2,500 people. A call takes 0.5 ms for the round trip.

- **One by one:** 2,500 × 0.5 = 1,250 ms.
- **Grouped by server:** 20 calls, 20 × 0.5 = 10 ms in a row, or little more than 0.5 ms in parallel.

The steps: find the server of each id, group the ids by server, send one call per server, join the answers.

The pattern is known as the **N+1 problem** in database code: one query for a list, then one more for each item in it. The cure is the same.

<!-- level: advanced -->

Does the graph need 20 servers at all? 100 million users with 50 friends make 5 billion entries. At 8 bytes per id that is 40 GB, which fits into the memory of one large server. The System Design Primer assumes that the graph does not fit on one machine. For the friend ids alone that is no longer so. With profiles, photos and copies for safety, it is.

It is worth saying in an interview: one server with a follower would avoid all those calls. The split pays off when load or growth exceeds one machine. Batches have limits too. A list of 100,000 ids makes one slow, large answer, so cap the size, for example at 1,000 ids.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design the data structures for a social network](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/social_graph/README.md), in The System Design Primer, adapted and recalculated.
- [Four Degrees of Separation](https://arxiv.org/abs/1111.4570) by Backstrom, Boldi, Rosa, Ugander and Vigna: distances measured in a network of 721 million people.
