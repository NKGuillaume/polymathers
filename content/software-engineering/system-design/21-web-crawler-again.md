---
slug: web-crawler-again
title: The web crawler again
objectives:
- Give each page its own rhythm of visits
- Ask for a page so that an unchanged one costs almost nothing
concepts:
- adaptive-recrawl
- conditional-fetches
exercises:
- key: adaptive-recrawl-do-1
  concept: adaptive-recrawl
  kind: check
  dimension: application
  format: blanks
  prompt: The wait is halved after a change and doubled if nothing changed. It never falls below 1 hour. The program
    should print 2.
  code: true
  text: "wait = 4\nfor new in [True, True, True, False]:\n    if new:\n        wait = {{max}}(1, wait // 2)\n  \
    \  else:\n        wait = wait {{* 2}}\nprint(wait)"
  decoys:
  - min
  - sum
  - // 2
  - + 3
  replies:
  - piece: min
    gap: 1
    note: This takes the smaller number, so the wait could fall to 0.
  - piece: sum
    gap: 1
    note: This does not pick one of two numbers.
  - piece: // 2
    gap: 2
    note: The page did not change, so the crawler should come back later, not sooner.
  - piece: + 3
    gap: 2
    note: The rule doubles the wait. This gives 4 and not 2.
  reference_answer: 4, 2, 1, 1 and then 2. Without the border, the third change would make it 0.
  difficulty: 2
- key: adaptive-recrawl-do-2
  concept: adaptive-recrawl
  kind: check
  dimension: application
  format: sort
  prompt: A crawler has visited four pages. Should it come back sooner or later than last time?
  groups:
    Sooner:
    - A newspaper has new headlines
    - A shop has changed its prices
    Later:
    - A poem is the same as last month
    - Only the clock on the page is different
  replies:
  - piece: A newspaper has new headlines
    note: The page changed, so the wait is halved.
  - piece: A shop has changed its prices
    note: The text changed, and people search for prices.
  - piece: A poem is the same as last month
    note: Nothing changed, so the wait is doubled.
  - piece: Only the clock on the page is different
    note: The main text is the same. This is not a real change.
  reference_answer: A real change shortens the wait. No change makes it longer.
  difficulty: 1
- key: conditional-fetches-do-1
  concept: conditional-fetches
  kind: check
  dimension: application
  format: order
  prompt: A crawler visits a page twice, and nothing changes in between. Put the steps in order.
  items:
  - The crawler asks for the page
  - The server sends it with label "v7"
  - The crawler asks again and sends "v7"
  - The server answers 304
  replies:
  - piece: The server sends it with label "v7"
    before: The crawler asks for the page
    note: A server only answers. It does not send pages by itself.
  - piece: The crawler asks again and sends "v7"
    before: The server sends it with label "v7"
    note: The crawler does not know the label yet.
  - piece: The server answers 304
    before: The crawler asks again and sends "v7"
    note: Without the label, the server cannot know which copy the crawler has.
  reference_answer: The label travels to the crawler and back again.
  difficulty: 1
- key: conditional-fetches-do-2
  concept: conditional-fetches
  kind: check
  dimension: application
  format: blanks
  prompt: A page has 200 KB. A 304 answer has 1 KB. The crawler visits the page 50 times, and 5 times there is something
    new.
  text: 'Without labels, it downloads {{10,000}} KB.


    With labels, the 5 new versions take {{1,000}} KB.


    The other visits take {{45}} KB.'
  decoys:
  - 1,045
  - '50'
  - 9,000
  replies:
  - piece: 1,045
    gap: 1
    note: This is the sum with labels. Without them, each visit brings the whole page.
  - piece: 10,000
    gap: 2
    note: This is the size of all 50 visits. Only 5 bring the page.
  - piece: '50'
    gap: 3
    note: Five of the 50 visits bring the page, not a 304.
  - piece: 9,000
    gap: 3
    note: This is 45 x 200. A 304 has only 1 KB.
  - piece: 1,045
    gap: 2
    note: This is the sum of both parts. First take only the 5 new versions.
  reference_answer: 50 x 200 = 10,000. With labels 5 x 200 + 45 x 1 = 1,045, about a tenth.
  difficulty: 2
- key: adaptive-recrawl-recall-1
  concept: adaptive-recrawl
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: The page has changed since the last visit, so the wait gets {{shorter}}.
  decoys:
  - longer
  accept:
  - - Shorter
    - SHORTER
    - smaller
    - Smaller
    - SMALLER
    - less
    - Less
    - LESS
    - halved
    - Halved
    - HALVED
    - reduced
    - Reduced
    - REDUCED
    - cut
    - Cut
    - CUT
    - lower
    - Lower
    - LOWER
    - cut in half
    - Cut in half
  replies:
  - piece: longer
    gap: 1
    note: A page that changes should be seen more often.
  reference_answer: If nothing has changed, the wait gets longer.
  difficulty: 1
- key: adaptive-recrawl-recall-2
  concept: adaptive-recrawl
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: Each page has its own waiting time, and every {{visit}} corrects it.
  decoys:
  - advert
  accept:
  - - Visit
    - VISIT
    - crawl
    - Crawl
    - CRAWL
    - fetch
    - Fetch
    - FETCH
    - check
    - Check
    - CHECK
    - look
    - Look
    - LOOK
    - request
    - Request
    - REQUEST
    - download
    - Download
    - DOWNLOAD
    - recrawl
    - Recrawl
    - RECRAWL
    - return
    - Return
    - RETURN
  replies:
  - piece: advert
    gap: 1
    note: When does the crawler learn whether the page has changed?
  reference_answer: The crawler sees whether the page has changed, and halves or doubles the wait.
  difficulty: 1
- key: adaptive-recrawl-apply-1
  concept: adaptive-recrawl
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A page waits 1 hour. From now on it never changes, and each visit doubles the wait. After how many visits
    is the wait longer than 24 hours?
  answer: 5
  tolerance: 0
  reference_answer: The waits are 2, 4, 8, 16 and then 32 hours.
  difficulty: 2
- key: adaptive-recrawl-apply-2
  concept: adaptive-recrawl
  kind: end_check
  stage: apply
  setting: incident
  dimension: application
  format: choice
  prompt: A new version of the crawler visits almost every page once an hour, and the visits run out. The pages
    show the current time at the bottom. What is the best repair?
  options:
  - text: Raise the shortest wait to one day for all
    note: Then news would be found a day late.
  - text: Compare the main text and ignore the clock
    correct: true
  - text: Buy more machines for the extra visits
    note: The extra visits find nothing new. More of them would not help.
  reference_answer: The clock made every page look changed, so each wait was halved down to the shortest one.
  difficulty: 3
- key: adaptive-recrawl-distinguish-1
  concept: adaptive-recrawl
  kind: end_check
  stage: distinguish
  setting: design
  dimension: analysis
  format: sort
  prompt: 'What should decide here: the time of the last change, or something else as well?'
  groups:
    Changes alone:
    - Two news pages with equally many readers
    - Ten recipes, all read equally often
    Something else too:
    - A page changes daily, nobody looks for it
    - A page changes every second
  replies:
  - piece: Two news pages with equally many readers
    note: They matter equally, so visit the one that changes more often.
  - piece: Ten recipes, all read equally often
    note: Only the changes tell them apart.
  - piece: A page changes daily, nobody looks for it
    note: Its visits are better spent on pages that people need.
  - piece: A page changes every second
    note: No visit can keep the copy fresh, so there has to be a border.
  reference_answer: Change tells you how often a visit finds something. It does not tell you whether that is worth
    it.
  difficulty: 3
- key: adaptive-recrawl-transfer-1
  concept: adaptive-recrawl
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A teacher checks homework. Some pupils always do it, and others often forget. There is time for ten checks
    a day. Which plan follows the idea of this lesson?
  options:
  - text: Check every pupil once a week, in a fixed order
    note: This ignores what the last checks have shown.
  - text: Check only the pupils who forgot last time
    note: The others would never be checked again, whatever they do.
  - text: Check sooner after a miss, later after a success
    correct: true
  reference_answer: Each check changes the time until the next one, and nobody is dropped for good.
  difficulty: 2
- key: conditional-fetches-recall-1
  concept: conditional-fetches
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The crawler sends the label of its copy, and nothing has changed. Type the number of the answer.
  typed: true
  text: The server answers with status {{304}}.
  decoys:
  - '200'
  accept:
  - - 304 not modified
    - not modified
    - Not modified
    - http 304
    - Http 304
  replies:
  - piece: '200'
    gap: 1
    note: This one comes with the whole page.
  reference_answer: 'It means: your copy is still good.'
  difficulty: 1
- key: conditional-fetches-recall-2
  concept: conditional-fetches
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  typed: true
  text: A question with a label saves many {{bytes}}, but it does not save a visit.
  decoys:
  - questions
  accept:
  - - Bytes
    - BYTES
    - kilobytes
    - Kilobytes
    - KILOBYTES
    - data
    - Data
    - DATA
    - kb
    - Kb
    - KB
    - megabytes
    - Megabytes
    - MEGABYTES
    - traffic
    - Traffic
    - TRAFFIC
    - bandwidth
    - Bandwidth
    - BANDWIDTH
    - mb
    - Mb
    - MB
    - downloads
    - Downloads
    - DOWNLOADS
  replies:
  - piece: questions
    gap: 1
    note: The crawler still has to ask. What gets smaller?
  reference_answer: For fewer visits, the wait has to be longer.
  difficulty: 1
- key: conditional-fetches-apply-1
  concept: conditional-fetches
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A crawler makes 1,000 visits. A page has 100 KB, and a 304 answer has 1 KB. In 900 visits, nothing is
    new. How many KB does it download with labels?
  answer: 10900
  tolerance: 0
  unit: KB
  reference_answer: 100 visits x 100 KB = 10,000, and 900 x 1 KB = 900. Without labels it would be 100,000 KB.
  difficulty: 2
- key: conditional-fetches-apply-2
  concept: conditional-fetches
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A site allows one request a second. The crawler uses labels, and 95% of its answers are 304. But the site
    has 5 million pages, and one round takes 58 days. What makes the round shorter?
  options:
  - text: Read its sitemap, and visit only what changed
    correct: true
  - text: Leave out the labels, and load every page
    note: The number of requests stays the same, and each one gets bigger.
  - text: Make the 304 answers even smaller than 1 KB
    note: The limit counts requests, not bytes.
  reference_answer: Here the requests are scarce, not the bytes. One list saves the visits that would find nothing.
  difficulty: 3
- key: conditional-fetches-distinguish-1
  concept: conditional-fetches
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'What does each step save: visits, or only bytes?'
  groups:
    Saves visits:
    - Double the wait of a quiet page
    - Read the list of changed pages first
    Saves only bytes:
    - Send the label of your copy along
    - Let the server compress its pages
  replies:
  - piece: Double the wait of a quiet page
    note: The crawler comes back less often.
  - piece: Read the list of changed pages first
    note: Unchanged pages are not asked at all.
  - piece: Send the label of your copy along
    note: The crawler asks anyway, but the answer is small.
  - piece: Let the server compress its pages
    note: Every page still comes, only smaller.
  reference_answer: First ask what is scarce. A limit per site counts visits, and your line counts bytes.
  difficulty: 3
- key: conditional-fetches-transfer-1
  concept: conditional-fetches
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Ben goes to the library each week for the newest issue of a magazine. It is often the one that he knows,
    and he carries it home for nothing. Which question follows the idea of this lesson?
  options:
  - text: '"Can I have the magazine, please?"'
    note: He gets it, whether it is new or not.
  - text: '"I have issue 7. Is there a newer one?"'
    correct: true
  - text: '"Has anybody borrowed issue 7 this week?"'
    note: This does not tell him whether there is a new one.
  reference_answer: He names his version, and the answer is a short "no" or the new issue.
  difficulty: 1
- key: conditional-fetches-connect-1
  concept: conditional-fetches
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: The crawler asks with a label and gets a 304. What should it do with the waiting time of this page?
  options:
  - text: Halve it, because the server has answered
    note: An answer is not a change. The page is the same as before.
  - text: Leave it, because no page has arrived
    note: 'The answer says something: nothing has changed.'
  - text: Double it, because nothing has changed
    correct: true
  reference_answer: A 304 is a cheap way to learn "not changed", and that is just what the rhythm needs to know.
  difficulty: 3
---

## A rhythm for each page {#adaptive-recrawl}
<!-- locator: Idea 1 -->
<!-- concept: adaptive-recrawl -->
<!-- level: beginner -->

A crawler visits web pages and saves them for a search engine. In the first design, each page was visited once a month. Now one need changes: news must be found *within an hour*.

Visiting every page each hour would be 720 times more work. But the page of a village choir changes twice a year, and the front page of a newspaper every ten minutes.

So the crawler learns. A page has changed? Come back sooner. Nothing new? Come back later.

**Each page gets its own waiting time, and every visit corrects it.**

You look into your letter box more often in a week full of post.

The picture stops here: you have one letter box. The crawler has billions, and more visits here mean fewer there.

<!-- level: intermediate -->

The first design of this crawler visited each page once a month. One need changes: news within an hour. A simple rule: if the page has *changed*, halve the wait. If not, double it.

| Visit | Changed? | Next wait |
|---|---|---|
| 1 | yes | 8 h to 4 h |
| 2 | yes | 4 h to 2 h |
| 3 | no | 2 h to 4 h |

**Each page gets its own waiting time, and every visit corrects it.** Two borders keep it sensible: never under 1 hour, never over 30 days. Only the main text counts, not a clock or an advert.

You look into your letter box more often in a busy week. But you have one box. A crawler has billions, and a fixed number of visits to share out.

<!-- level: advanced -->

**What counts as changed?** Not the clock at the top or a new advert. Compare the main text only.

**A page that changes every second?** No crawler can keep up, so do not spend all visits on it. That is why there is a shortest wait.

**A page seen for the first time?** Start with the usual wait of its site.

**Is change all that counts?** No. A page that nobody searches for may wait longer, even if it changes daily.

**And politeness?** The limit for each site still holds: see [the crawl frontier](concept:crawl-frontier).

**Where the picture breaks down:** in a letter box, old letters wait for you. A page keeps only its newest state, and what came between two visits is lost.


## Only if it is new {#conditional-fetches}
<!-- locator: Idea 2 -->
<!-- concept: conditional-fetches -->
<!-- level: beginner -->

The crawler visits news pages every hour. Most of the time, nothing is new, but it still downloads the whole page of 500 KB.

With each page, a server can send a label, such as "v7". Next time, the crawler asks: "I have v7. Send the page only if yours is different."

If it is still v7, the answer is `304`: your copy is still good. That takes 1 KB, not 500.

**Say which version you have, and get the page only if it is new.**

It is like asking a friend: "I have read issue 7. Is there a new one?"

The picture stops here: a friend knows what is new. Some servers send no label, or a new one each time, and then you get everything.

<!-- level: intermediate -->

The label is called an **ETag**. The server sends it with the page, and the crawler sends it back:

```http
GET /news HTTP/1.1
If-None-Match: "v7"

HTTP/1.1 304 Not Modified
```

Ten visits to a page of 500 KB, two of them with news:

| Way | Bytes |
|---|---|
| always everything | 10 x 500 = 5,000 KB |
| only if new | 2 x 500 + 8 x 1 = 1,008 KB |

**Say which version you have, and get the page only if it is new.** This saves about 80%.

It is like asking a friend for the next issue of a magazine. But not every server uses labels, or it makes a new one for each answer. Then the whole page comes, and the crawler compares the text itself.

<!-- level: advanced -->

**Does it save visits?** No, only bytes. Each question counts for the limit of the site. Fewer visits come from [the right rhythm](concept:adaptive-recrawl).

**No label?** Some servers send the time of the last change. Then the crawler asks with `If-Modified-Since`.

**Can a site say what is new?** Yes, with a **sitemap**, a list of its pages with the date of the last change. One request then covers thousands of pages. But the dates may be wrong, so treat them as a hint.

**Who else does this?** Your browser, when its saved copy of a picture is getting old.

**Where the picture breaks down:** your friend can say what is in the new issue. A `304` or a `200` only says whether something is different, not what.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The first design, with its waiting list and its check for copies, is "Design a web crawler" in [System Design Interview Prep](/pathways/system-design-interview).

- [Design a web crawler](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/web_crawler/README.md), in The System Design Primer by Donne Martin (CC BY 4.0): the first design, adapted, with one need changed.
- [HTTP conditional requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests), on MDN: labels, dates and the 304 answer.
- [Sitemaps XML format](https://www.sitemaps.org/protocol.html): how a site lists its pages and their last changes.
