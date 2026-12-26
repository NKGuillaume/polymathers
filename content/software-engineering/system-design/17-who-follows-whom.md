---
slug: who-follows-whom
title: Who follows whom
objectives:
- Turn "show the posts" into rules that can be built and checked
- Store followers so that both questions about them are quick
concepts:
- timeline-rules
- follows-both-ways
exercises:
- key: timeline-rules-do-1
  concept: timeline-rules
  kind: check
  setting: design
  dimension: application
  format: sort
  prompt: A start page with posts by people you follow. Which change may show up a minute late, and which has to
    count at once?
  groups:
    A minute late is fine:
    - A friend writes a new post
    - A friend has a new profile photo
    At once:
    - A friend deletes a post
    - I block somebody
  replies:
  - piece: A friend writes a new post
    note: Nobody misses what they do not know yet.
  - piece: A friend has a new profile photo
    note: The old photo does no harm for a minute.
  - piece: A friend deletes a post
    note: The author does not want it to be seen any more.
  - piece: I block somebody
    note: I want to see nothing by this person from now on.
  reference_answer: New things may be late. Things that were taken away must not be seen again.
  difficulty: 1
- key: timeline-rules-do-2
  concept: timeline-rules
  kind: check
  dimension: application
  format: blanks
  prompt: Check each post just before it is shown. The program should print [9, 6].
  code: true
  text: "ids = [9, 8, 7, 6]\nauthor = {9: \"mo\", 8: \"mo\",\n          7: \"eve\", 6: \"kim\"}\ndeleted = {8}\n\
    blocked = {\"eve\"}\nshown = []\nfor post in ids:\n    if post in {{deleted}}:\n        continue\n    if author[post]\
    \ in {{blocked}}:\n        continue\n    shown.append(post)\nprint(shown)"
  decoys:
  - ids
  replies:
  - piece: blocked
    gap: 1
    note: This set holds people. `post` is a number.
  - piece: ids
    gap: 1
    note: Every post is in this list, so nothing would be shown.
  - piece: deleted
    gap: 2
    note: This set holds numbers of posts. `author[post]` is a person.
  - piece: ids
    gap: 2
    note: This list holds numbers of posts. `author[post]` is a person.
  reference_answer: Post 8 was deleted, and post 7 is by a blocked person. The prepared list itself did not have
    to change.
  difficulty: 2
- key: follows-both-ways-do-1
  concept: follows-both-ways
  kind: check
  dimension: application
  format: blanks
  prompt: '`follows` says whom each person follows. Build the other direction. The program should print the fans
    of Mo: [''nia'', ''eve''].'
  code: true
  text: "follows = {\"nia\": [\"mo\", \"kim\"],\n           \"eve\": [\"mo\"]}\nfans = {}\nfor person in follows:\n\
    \    for star in follows[person]:\n        row = fans.setdefault({{star}}, [])\n        row.append({{person}})\n\
    print(fans[\"mo\"])"
  decoys:
  - follows
  replies:
  - piece: person
    gap: 1
    note: Then the list is sorted by the follower again, and there is no entry for "mo".
  - piece: star
    gap: 2
    note: Then the row says that Mo is a fan of Mo.
  - piece: follows
    gap: 1
    note: This is the whole table. Whose row do you need?
  - piece: follows
    gap: 2
    note: This is the whole table. Who is the fan?
  reference_answer: Each arrow is entered a second time, under its other end.
  difficulty: 2
- key: follows-both-ways-do-2
  concept: follows-both-ways
  kind: check
  dimension: application
  format: sort
  prompt: The follows are kept in two lists. Which one gives a quick answer?
  groups:
    Sorted by follower:
    - Whose posts belong on the page of Nia?
    - How many people does Nia follow?
    Sorted by followed:
    - Who should hear of the new post by Mo?
    - How many fans does Mo have?
  replies:
  - piece: Whose posts belong on the page of Nia?
    note: It starts from Nia, who follows.
  - piece: How many people does Nia follow?
    note: It starts from Nia, who follows.
  - piece: Who should hear of the new post by Mo?
    note: It starts from Mo, who is followed.
  - piece: How many fans does Mo have?
    note: It starts from Mo, who is followed.
  reference_answer: 'Ask what you know at the start: the one who follows, or the one who is followed.'
  difficulty: 1
- key: timeline-rules-recall-1
  concept: timeline-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: A prepared timeline holds only the {{ids}} of the posts, so a deleted post disappears from every list at
    once.
  decoys:
  - texts
  accept:
  - - Ids
    - IDS
    - id
    - Id
    - ID
    - id numbers
    - Id numbers
    - numbers
    - Numbers
    - NUMBERS
    - keys
    - Keys
    - KEYS
    - identifiers
    - Identifiers
    - IDENTIFIERS
    - references
    - References
    - REFERENCES
    - links
    - Links
    - LINKS
  replies:
  - piece: texts
    gap: 1
    note: Then each list would keep its own copy of the deleted text.
  reference_answer: The text is kept in one place, and the lists only point to it.
  difficulty: 1
- key: timeline-rules-recall-2
  concept: timeline-rules
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: In a timeline, a new post may show up late. A {{deleted}} post must not show up at all.
  decoys:
  - popular
  accept:
  - - Deleted
    - DELETED
    - removed
    - Removed
    - REMOVED
    - withdrawn
    - Withdrawn
    - WITHDRAWN
    - blocked
    - Blocked
    - BLOCKED
    - erased
    - Erased
    - ERASED
    - cancelled
    - Cancelled
    - CANCELLED
  replies:
  - piece: popular
    gap: 1
    note: Think of the author. Which post do they not want to be seen?
  reference_answer: So every post is checked once more when it is shown.
  difficulty: 1
- key: timeline-rules-apply-1
  concept: timeline-rules
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: Nia stops following Mo. From her next visit on, none of his posts may appear. Her timeline is a prepared
    list of 500 ids. What is the cheapest way to be sure?
  options:
  - text: Take his posts out of her list every night
    note: Until the night comes, she still sees them.
  - text: Skip people she no longer follows, at each view
    correct: true
  - text: Build her whole list again before the next view
    note: This works, but costs far more than a check of the 20 posts on the page.
  reference_answer: The rule must hold at once, so the check belongs to the moment of showing. The list can be tidied
    up later.
  difficulty: 3
- key: timeline-rules-apply-2
  concept: timeline-rules
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: In an app, each person opens the timeline 8 times a day and writes one post every 2 days. How many openings
    are there for each post?
  answer: 16
  tolerance: 0
  reference_answer: In 2 days there are 16 openings and 1 post. So make opening cheap, even if posting costs more.
  difficulty: 2
- key: timeline-rules-distinguish-1
  concept: timeline-rules
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each line is a rule for a timeline. Which question does it answer?
  groups:
    Whose posts?:
    - Only from groups that I have joined
    - My own posts appear too
    In which order?:
    - A pinned post stays on top
    - Most liked posts come first
    How soon?:
    - A correction shows within 5 seconds
  replies:
  - piece: Only from groups that I have joined
    note: It says who gets in.
  - piece: My own posts appear too
    note: 'It adds one more author: me.'
  - piece: A pinned post stays on top
    note: It says where the post goes.
  - piece: Most liked posts come first
    note: It sorts the posts that are in.
  - piece: A correction shows within 5 seconds
    note: It sets a time limit.
  reference_answer: Each question needs its own answer. "Show the posts" answers none of them.
  difficulty: 2
- key: timeline-rules-transfer-1
  concept: timeline-rules
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A school app shows notices to parents. A new notice may take some minutes. A cancelled trip must never
    be shown as still on. Which plan fits both needs?
  options:
  - text: Show a saved list that is renewed every ten minutes
    note: A cancelled trip could be shown for up to ten minutes.
  - text: Load every notice of the year at each opening
    note: It is never wrong, but a check of the few shown would do.
  - text: Show a saved list, and check each notice shown
    correct: true
  reference_answer: The list may be a little old, because the last check happens at the moment of showing.
  difficulty: 3
- key: follows-both-ways-recall-1
  concept: follows-both-ways
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Nia follows Mo, but Mo need not follow Nia. A follow goes in {{one}} direction.
  decoys:
  - 'no'
  accept:
  - - One
    - ONE
    - a single
    - A single
    - only one
    - Only one
    - just one
    - Just one
    - '1'
  replies:
  - piece: 'no'
    gap: 1
    note: There is an arrow from Nia to Mo.
  reference_answer: An arrow back would be a second follow.
  difficulty: 1
- key: follows-both-ways-recall-2
  concept: follows-both-ways
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Each follow is stored so that it can be found from {{both}} ends.
  decoys:
  - 'no'
  accept:
  - - Both
    - BOTH
    - two
    - Two
    - TWO
    - '2'
    - the two
    - The two
    - either
    - Either
    - EITHER
    - each of its
    - Each of its
    - both of its
    - Both of its
  replies:
  - piece: 'no'
    gap: 1
    note: 'Two questions are asked: whom do I follow, and who follows me?'
  reference_answer: One list is sorted by the follower, the other by the followed.
  difficulty: 1
- key: follows-both-ways-apply-1
  concept: follows-both-ways
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Follows are split over 40 servers by the person who follows. To find the fans of Mo, all of them have
    to be asked. A second table, split by the person followed, keeps all his fans on one server. How many servers
    fewer are asked?
  answer: 39
  tolerance: 0
  reference_answer: 40 before, 1 after. The price is a second write for each follow.
  difficulty: 2
- key: follows-both-ways-apply-2
  concept: follows-both-ways
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: Nia stops following Mo. The app deletes the follow from the list by follower, and crashes before it reaches
    the list by followed. New posts are sent out with the second list. What happens?
  options:
  - text: Nia still finds Mo among those she follows
    note: That list was changed before the crash.
  - text: Nia still gets the new posts by Mo
    correct: true
  - text: Nothing, since the two lists repair each other
    note: They do not know of each other. Somebody has to compare them.
  reference_answer: Only half of the change was made. One transaction for both lists would have prevented it.
  difficulty: 3
- key: follows-both-ways-distinguish-1
  concept: follows-both-ways
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does each link go in one direction, or in both?
  groups:
    One direction:
    - A reader subscribes to a newsletter
    - A fan follows a singer
    Both directions:
    - Two towns are partners
    - Two players sit in the same match
  replies:
  - piece: A reader subscribes to a newsletter
    note: The newsletter does not subscribe to the reader.
  - piece: A fan follows a singer
    note: The singer may not even know the fan.
  - piece: Two towns are partners
    note: If A is the partner of B, then B is the partner of A.
  - piece: Two players sit in the same match
    note: If one plays against the other, the reverse is true too.
  reference_answer: Swap the two names. If the sentence is still true for sure, the link goes in both directions.
  difficulty: 2
- key: follows-both-ways-transfer-1
  concept: follows-both-ways
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: 'A library keeps its loans sorted by reader. "Which books does Kim have?" is quick. Now many people ask:
    "Who has book 88?" Both questions must be quick. What do you do?'
  options:
  - text: Sort the loans by book, not by reader
    note: Then the question about Kim becomes slow.
  - text: Look through the loans of each reader
    note: That works, but it gets slower with every reader.
  - text: Keep a second list, sorted by book
    correct: true
  reference_answer: A loan links a reader and a book, and it is asked about from both ends.
  difficulty: 2
- key: follows-both-ways-connect-1
  concept: follows-both-ways
  kind: end_check
  stage: connect
  setting: design
  dimension: synthesis
  format: choice
  prompt: Eve stops following Mo and opens her timeline a second later. The list by follower changed at once. The
    list by followed is filled by a job that is 5 seconds behind. No post by Mo may appear. What do you check?
  options:
  - text: 'At each view: is Mo in the list by follower?'
    correct: true
  - text: 'At each view: is Eve in the list by followed?'
    note: This list is 5 seconds behind, so Eve is still in it.
  - text: Nothing at the view, but wait until the job is done
    note: Then everybody waits 5 seconds, only for the sake of a rare case.
  reference_answer: 'The rule must hold at once, so it needs the list that is up to date: the one that says whom
    Eve follows.'
  difficulty: 4
---

## Late is fine, wrong is not {#timeline-rules}
<!-- locator: Idea 1 -->
<!-- concept: timeline-rules -->
<!-- level: beginner -->

Nia uses the app of a climbing club. Her start page shows posts by the people she follows. At 10:00, Mo posts a photo. At 10:05, he deletes it.

If Nia sees the photo a minute late, nobody minds. If she still sees it at 11:00, Mo is angry. So the two changes need different rules.

**A timeline is a set of rules: whose posts, in which order, how far back, and how soon a change must show.**

A newspaper has such rules too: what gets in, and what goes on the front page.

The picture stops here: a newspaper is the same for all readers. A timeline is different for each person, and it is asked for again and again.

<!-- level: intermediate -->

A climbing club wants a start page with posts by the people you follow. "Show the posts" is not enough to build it. The team decides:

| Question | Rule |
|---|---|
| Whose? | people I follow, and me |
| Order? | newest first |
| How far back? | 500 posts |
| How soon? | new: within a minute |
| | deleted or blocked: at once |

**A timeline is a set of rules: whose posts, in which order, how far back, and how soon a change must show.**

The last row shapes the design. New posts may come late, so a list can be prepared in advance. A deleted post must never appear, so each post is checked again *when it is shown*.

A newspaper has rules like these. But it is the same for everybody, and a timeline is not.

<!-- level: advanced -->

**What is in the prepared list?** Only the ids of posts. The texts stay in one place. If Mo deletes a post, its id leads to nothing, in every list at once.

**What about people?** Before showing a post, check that its author is still followed and not blocked. One lookup does it for the whole page.

**Why prepare at all?** People open the app far more often than they post. So reading should be the cheap side. The two ways to do it are [copying to each follower](concept:fan-out-on-write) and [collecting at each view](concept:fan-out-on-read).

**Another order?** "Most liked first" changes while you scroll. That makes paging harder.

**Where the picture breaks down:** a printed page cannot be taken back. Here, the last check happens just before the eye.


## A phone book for numbers {#follows-both-ways}
<!-- locator: Idea 2 -->
<!-- concept: follows-both-ways -->
<!-- level: beginner -->

Nia follows Mo. Mo does not follow Nia. So a follow is an arrow with *one* direction.

When Nia opens the app, it asks: "Whom does Nia follow?" When Mo posts, it asks: "Who follows Mo?"

If the arrows are sorted by the person who follows, only the first question is quick. So the app keeps a second list, sorted by the person who is followed.

**Store each follow so that it can be found from both ends.**

A phone book is sorted by name. If you only have a number, you need a second book, sorted by number.

The picture stops here: phone books are printed once a year. A follow can end at any second, and both lists have to know.

<!-- level: intermediate -->

Three follows: Nia follows Mo, Nia follows Kim, Eve follows Mo. Each is an arrow with one direction. The app asks from both sides:

| Asked by | Question | Answer |
|---|---|---|
| Nia opens the app | whom does she follow? | Kim, Mo |
| Mo posts | who are his fans? | Eve, Nia |

**Store each follow so that it can be found from both ends.** In one database, this is a table with the key (follower, followed) and an index on (followed, follower). The key also stops anybody from following twice.

It is like a phone book by name and a second one by number. But phone books are printed once a year. Here, "stop following" must change both lists, so both changes belong into one transaction.

<!-- level: advanced -->

**What if the data is split over 40 servers?** Split by follower, the follows of Nia lie on one server, but the fans of Mo on all 40. So keep a second table, split by the person followed.

**How do the two stay equal?** Name one as the original. A job applies its changes to the other, see [change data capture](concept:change-data-capture). The second is then a moment behind, and can be [built again](concept:rebuilding-derived-data).

**A star with 50 million fans?** Never load the whole list. Read it in pages, and store the number of fans.

**And friendship?** It has two directions, so store two rows.

**Where the picture breaks down:** a wrong phone book is a nuisance. A wrong list of fans sends posts to the wrong people.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

How the posts then reach the pages is the subject of the lesson "Design a social timeline" in [System Design Interview Prep](/pathways/system-design-interview).

- [Design the Twitter timeline and search](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/twitter/README.md), in The System Design Primer by Donne Martin (CC BY 4.0): the use cases, adapted.
- [Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html), in the PostgreSQL documentation: why (follower, followed) does not help to find fans.
