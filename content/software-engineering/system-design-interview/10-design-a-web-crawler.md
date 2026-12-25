---
slug: design-a-web-crawler
title: Design a web crawler
objectives:
- Work out how many sites a crawler must visit side by side
- Recognise a page that was seen before, even at another address
concepts:
- crawl-frontier
- near-duplicate-pages
exercises:
- key: crawl-frontier-recall-1
  concept: crawl-frontier
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the frontier of a crawler hold?
  options:
  - text: The addresses that are still to be fetched
    correct: true
  - text: The pages that have already been stored
    note: These are the result. The frontier is what lies ahead.
  - text: The words that people search for most often
    note: They belong to the search engine, not to the crawler.
  reference_answer: It decides which page comes next, and when.
  difficulty: 1
- key: crawl-frontier-recall-2
  concept: crawl-frontier
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does each site get its own queue and its own next time?
  options:
  - text: So that no site is asked too often
    correct: true
  - text: So that each page is stored only once
    note: This needs a check for duplicates, not a timer.
  - text: So that small sites are left out
    note: They are visited as well, when it is their turn.
  reference_answer: While one site has to rest, the crawler works on others.
  difficulty: 1
- key: crawl-frontier-apply-1
  concept: crawl-frontier
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A crawler asks each site at most once per second. One site has 432,000 pages. How many days does it take
    at least to fetch them all?
  answer: 5
  tolerance: 0
  unit: days
  reference_answer: 432,000 seconds / 86,400 = 5 days. More machines do not change this.
  difficulty: 2
- key: near-duplicate-pages-recall-1
  concept: near-duplicate-pages
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Two pages have 50 runs of words each, and 40 are in both. How many runs are in either page?
  answer: 60
  tolerance: 0
  unit: runs
  reference_answer: 50 + 50 - 40 = 60. The shared ones must not be counted twice. So $J = 40/60 = 0.67$.
  difficulty: 1
- key: near-duplicate-pages-recall-2
  concept: near-duplicate-pages
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is a plain hash of the content not enough?
  options:
  - text: One changed word gives another hash
    correct: true
  - text: Hashes of long pages take up too much space
    note: A hash has the same small size for every page.
  - text: Two equal pages can have different hashes
    note: The same content always gives the same hash.
  reference_answer: It finds exact copies only. Near copies need a measure of similarity.
  difficulty: 1
- key: near-duplicate-pages-apply-1
  concept: near-duplicate-pages
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Page A has 80 runs of words, page B has 60, and 40 are in both. What is the Jaccard index?
  answer: 0.4
  tolerance: 0.001
  reference_answer: 'In either: 80 + 60 - 40 = 100. So $J = 40/100 = 0.4$.'
  difficulty: 2
- key: crawl-frontier-connect-1
  concept: crawl-frontier
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'The crawler fetches 1,540 pages per second and asks each site at most once per second. The interviewer
    says: "The target grows tenfold, to 15,400 pages per second. You have enough machines and bandwidth. What is
    the limit now?"'
  options:
  - text: Enough different sites to ask at the same time
    correct: true
  - text: The set of known addresses, at 8 bytes for each
    note: Even ten billion addresses take 80 GB, and they can be split over servers.
  - text: The Jaccard index, since it takes too long to compute
    note: Signatures can be computed in parallel on the machines that you have.
  reference_answer: At one request per second and site, 15,400 sites must be ready at any time. If the important
    pages lie on fewer sites, no machine can help.
  difficulty: 3
- key: crawl-frontier-do-1
  concept: crawl-frontier
  kind: check
  dimension: application
  format: blanks
  prompt: A crawler should fetch 2.5 billion pages a month, at 400 KB each. Use 2.5 million seconds for a month.
  text: That is {{1,000}} pages and {{400}} MB per second. If each site is asked only once in 2 seconds, at least
    {{2,000}} sites must be in work at a time.
  decoys:
  - '100'
  - 4,000
  - '500'
  reference_answer: 2.5 billion / 2.5 million = 1,000. 1,000 × 400 KB = 400 MB. A site gives half a page per second,
    so 2,000 sites are needed.
  difficulty: 2
- key: crawl-frontier-do-2
  concept: crawl-frontier
  kind: check
  dimension: application
  format: order
  prompt: One round of the crawler. Put the steps in order.
  items:
  - Choose a site that may be asked again now
  - Take its most important waiting page
  - Fetch the page
  - Add its new links to the frontier
  reference_answer: The links are known only after the page has been fetched.
  difficulty: 2
- key: crawl-frontier-solve-3
  concept: crawl-frontier
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The crawler waits in a heap of (next allowed time, site). Each site should rest for 1 second between two
    visits. Find the wrong line and fix it.
  code: true
  lines:
  - import heapq
  - 'def visit_next(waiting, now):'
  - '    due, site = heapq.heappop(waiting)'
  - '    start = max(now, due)'
  - '    fetch_one_page(site)'
  - '    heapq.heappush(waiting, (start, site))'
  - '    return start'
  wrong: 5
  fix: '    heapq.heappush(waiting, (start + 1, site))'
  decoys:
  - '    heapq.heappush(waiting, (due - 1, site))'
  - '    heapq.heappush(waiting, (0, site))'
  reference_answer: Without the extra second, the same site could be asked again at once.
  difficulty: 2
- key: near-duplicate-pages-do-1
  concept: near-duplicate-pages
  kind: check
  dimension: application
  format: sort
  prompt: 'After normalising: which addresses mean the same page as `http://shop.com/a`? (Host names ignore upper
    case, and 80 is the default port of HTTP.)'
  groups:
    Same page:
    - '`http://SHOP.com/a`'
    - '`http://shop.com:80/a`'
    - '`http://shop.com/a#top`'
    Another address:
    - '`http://shop.com/b`'
    - '`http://shop.com/a?page=2`'
  reference_answer: The part after `#` stays in the browser. A different path or query may bring another page.
  difficulty: 2
- key: near-duplicate-pages-do-2
  concept: near-duplicate-pages
  kind: check
  dimension: application
  format: blanks
  prompt: Page A has 120 runs of words, page B has 100, and 70 are in both.
  text: In either page there are {{150}} runs. The Jaccard index is 70 divided by that, about {{0.47}}. With a limit
    of 0.8 the pages count as {{different}}.
  decoys:
  - '220'
  - '0.70'
  - near copies
  reference_answer: 120 + 100 - 70 = 150, and 70 / 150 = 0.47.
  difficulty: 2
- key: near-duplicate-pages-solve-3
  concept: near-duplicate-pages
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Each address should be crawled once, also if it was found several times. Find the wrong line and fix it.
  code: true
  lines:
  - from collections import Counter
  - found = ["/a", "/b", "/a", "/c"]
  - counts = Counter(found)
  - to_crawl = [u for u in counts if counts[u] == 1]
  - 'print(to_crawl)   # [''/a'', ''/b'', ''/c'']'
  wrong: 3
  fix: to_crawl = list(counts)
  decoys:
  - to_crawl = [u for u in counts if counts[u] > 1]
  - to_crawl = list(found)
  reference_answer: The wrong line drops `/a` completely, since it was found twice. Each key of the counter is there
    once.
  difficulty: 2
- key: crawl-frontier-distinguish-1
  concept: crawl-frontier
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'A crawler''s frontier answers two questions: which page matters most, and which site may be asked now.
    Which one does each rule serve?'
  groups:
    Which page first:
    - A news front page beats an old archive
    - Pages with many links to them go first
    - Pages that change often are ranked higher
    Which site may be asked:
    - Wait a second before the same host again
    - Hold a site until its next time comes
    - Give a slow site a longer pause
  replies:
  - piece: A news front page beats an old archive
    note: This ranks pages by importance.
  - piece: Pages with many links to them go first
    note: This is a measure of importance.
  - piece: Pages that change often are ranked higher
    note: This ranks pages.
  - piece: Wait a second before the same host again
    note: This limits how often one site is asked.
  - piece: Hold a site until its next time comes
    note: This is a timer per site.
  - piece: Give a slow site a longer pause
    note: This changes when the site may be asked.
  reference_answer: Priority ranks the waiting pages. Politeness decides when a site may be visited again.
  difficulty: 3
- key: crawl-frontier-transfer-1
  concept: crawl-frontier
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A team phones companies for a survey, 8 calls a minute. No company may be called more than once in 5 minutes.
    What is the smallest number of companies that keeps the team busy at that rate?
  answer: 40
  tolerance: 0
  unit: companies
  reference_answer: Each company gives at most 1 call in 5 minutes, so 8 calls a minute need 8 x 5 = 40 companies.
    A crawler needs many sites for the same reason.
  difficulty: 3
- key: near-duplicate-pages-distinguish-1
  concept: near-duplicate-pages
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'A crawler checks in this order: tidy up the address, hash the content, compare similarity. Which check
    is the first to catch each pair? The pages are long.'
  groups:
    Address:
    - The links differ only after a `#`
    - One link writes the host in capitals
    Content hash:
    - Two sites show exactly the same text
    - A page was copied unchanged to a new path
    Similarity:
    - A copy with a new date line
    - A recipe with one sentence added
  replies:
  - piece: The links differ only after a `#`
    note: 'The part after # is dropped, so the addresses match.'
  - piece: One link writes the host in capitals
    note: Host names ignore case, so the addresses match.
  - piece: Two sites show exactly the same text
    note: Other addresses, same bytes, same hash.
  - piece: A page was copied unchanged to a new path
    note: The path differs and the content does not.
  - piece: A copy with a new date line
    note: One change gives another hash, but most runs of words are shared.
  - piece: A recipe with one sentence added
    note: The hash differs, and the two sets of runs are nearly equal.
  reference_answer: Tidying catches two spellings of one address, a hash catches identical text, and similarity catches
    small changes.
  difficulty: 3
- key: near-duplicate-pages-transfer-1
  concept: near-duplicate-pages
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Mo's playlist has 30 different songs and Ria's has 20. 10 songs are in both. What is the Jaccard index of
    the two playlists?
  answer: 0.25
  tolerance: 0
  reference_answer: 'In either list: 30 + 20 - 10 = 40. Then 10 / 40 = 0.25.'
  difficulty: 3
---

## Whom to visit next {#crawl-frontier}
<!-- locator: Idea 1 -->
<!-- concept: crawl-frontier -->
<!-- level: beginner -->

A postal worker has a bag of letters for a whole city. Two rules: important letters first, and never ring at the same house twice in one minute.

If all the letters are for one house, the worker has to wait at the door. With letters for a thousand houses, there is always another door to go to.

A crawler visits web pages and collects links to more pages. Its bag is the list of pages to visit. The same two rules apply: important pages first, and no site is asked too often.

<!-- level: intermediate -->

**The question:** collect 4 billion pages a month for a search engine, 500 KB each.

**Load:** 4 billion / 2.6 million seconds = about 1,540 pages per second, or 770 MB per second. So bandwidth matters more than processors.

The **frontier** holds the addresses still to fetch. It answers two questions:

- *Which page is the most important?* A priority queue.
- *Which site may be asked again?* One queue per site, with a time for the next visit.

At one request per second and site, the crawler needs at least 1,540 *different* sites at any time. One site with a million pages takes 11.6 days, however many machines you have.

<!-- level: advanced -->

Politeness is partly a standard and partly good manners. A site can state in `robots.txt` which paths a crawler should leave alone. RFC 9309 made this a standard in 2022. It is a request, not a lock, and it does not define how long to wait between visits. Some sites add a `Crawl-delay` line, which not every crawler reads.

Some sites have endless pages, such as a calendar with a link to the next month for ever. Limit the depth and the number of pages per site. The System Design Primer also proposes switching to UDP for speed. Web pages arrive over TCP, or over QUIC, which builds its own reliable streams on UDP, so this is not a setting that a crawler can simply change.


## Have we met? {#near-duplicate-pages}
<!-- locator: Idea 2 -->
<!-- concept: near-duplicate-pages -->
<!-- level: beginner -->

You collect recipes. The same pancake recipe turns up in three magazines. One has a different title, and one adds a line about syrup.

To find the copies, you do not compare the covers. You look at the sentences inside. If nine of ten are the same, it is the same recipe.

The web is full of such copies. One page can have five addresses, and one text can be on fifty sites. A crawler that does not notice this fetches the same thing again and again, and may even walk in circles.

<!-- level: intermediate -->

Three checks, the cheapest first:

1. **Same address?** Normalise it first: `HTTP://Shop.com:80/a#top` and `http://shop.com/a` are the same page. A set of 1 billion addresses, as hashes of 8 bytes, takes 8 GB.
2. **Same content?** Compare a hash of the page.
3. **Nearly the same?** Cut both texts into runs of 3 words, and compare the two sets:

$$J = \frac{\text{runs in both}}{\text{runs in either}}$$

Two pages have 100 runs each and share 90. In either: 100 + 100 - 90 = 110. So $J = 90/110 = 0.82$.

This is the **Jaccard index**. Above a limit, such as 0.8, keep only one page.

<!-- level: advanced -->

The primer's sample job for removing duplicate addresses keeps only those that occur *exactly once*. That throws away every address with a duplicate, including the first copy. The job should output each address once, however often it occurs.

Hashes of 8 bytes can collide, but rarely: among 1 billion addresses, the expected number of colliding pairs is about 0.03. Comparing every pair of a billion pages is impossible, so real systems use **MinHash** or **SimHash**, which turn a page into a short signature that can be looked up. The limit of 0.8 is a choice. Two product pages may differ only in the price, and that difference is the one that matters.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design a web crawler](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/web_crawler/README.md), in The System Design Primer, adapted and corrected.
- [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html), the standard for robots.txt from 2022.
- [Detecting Near-Duplicates for Web Crawling](https://research.google/pubs/detecting-near-duplicates-for-web-crawling/) by Manku, Jain and Das Sarma: SimHash used on billions of pages.
