---
slug: design-a-sales-ranking
title: Design a sales ranking
objectives:
- Keep a count for the past week without reading the week again
- Say when top lists from several servers can be merged
concepts:
- sliding-window-counts
- mergeable-top-lists
exercises:
- key: sliding-window-counts-recall-1
  concept: sliding-window-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens each hour in a sliding window made of hourly buckets?
  options:
  - text: Add the newest bucket, subtract the oldest
    correct: true
  - text: Read all the sales of the week once more
    note: The buckets are there to avoid exactly that.
  - text: Set the total to zero, and start counting
    note: This gives a count since the last reset, not for the past week.
  reference_answer: Two small steps, however long the window is.
  difficulty: 1
- key: sliding-window-counts-recall-2
  concept: sliding-window-counts
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many hourly buckets cover 7 days?
  answer: 168
  tolerance: 0
  unit: buckets
  reference_answer: 7 × 24 = 168.
  difficulty: 1
- key: sliding-window-counts-apply-1
  concept: sliding-window-counts
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A product sold 1,240 pieces in the past week. The newest hour has 35 sales. The hour that drops out had
    50. What is the new total?
  answer: 1225
  tolerance: 0
  unit: pieces
  reference_answer: 1,240 + 35 - 50 = 1,225.
  difficulty: 2
- key: mergeable-top-lists-recall-1
  concept: mergeable-top-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is an overall top 10 made from the top 10 of each server exact?
  options:
  - text: When each product is counted on one server
    correct: true
  - text: When each server has the same number of products
    note: The size does not matter. What matters is that no count is split.
  - text: When each server sends its list at the same time
    note: The time does not repair a count that is split over two servers.
  reference_answer: Then a product of the overall top 10 must be in the top 10 of its server.
  difficulty: 1
- key: mergeable-top-lists-recall-2
  concept: mergeable-top-lists
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A chair sells 9 pieces on each of two servers, and each server reports only its best product. Why may
    the chair be missing?
  options:
  - text: No server sees its total of 18
    correct: true
  - text: Its number is too small to be stored
    note: Both servers stored it. They just did not report it.
  - text: Furniture is always ranked separately
    note: The kind of product has nothing to do with it.
  reference_answer: On each server something else sold 10. The sum exists nowhere.
  difficulty: 1
- key: mergeable-top-lists-apply-1
  concept: mergeable-top-lists
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: There are 6 servers, and each sends its top 20. How many rows does the merging step compare?
  answer: 120
  tolerance: 0
  unit: rows
  reference_answer: 6 × 20 = 120, no matter how many million products there are.
  difficulty: 2
- key: mergeable-top-lists-connect-1
  concept: mergeable-top-lists
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'The ranking is computed once an hour and is 1.6 MB large. Web servers read it from one database that
    can do 5,000 reads per second. The interviewer asks: "Page views grow to 40,000 per second. What do you change?"'
  options:
  - text: Keep the list in each web server's memory
    correct: true
  - text: Compute the ranking eight times as often
    note: This makes it fresher. The number of reads stays the same.
  - text: Split the ranking table by seller over 8 servers
    note: The reads would be shared, but the top lists could become wrong.
  reference_answer: The list changes once an hour and is small. Each web server fetches it once an hour, and the
    database sees almost nothing.
  difficulty: 3
- key: sliding-window-counts-do-1
  concept: sliding-window-counts
  kind: check
  dimension: application
  format: blanks
  prompt: Move a window of one week by one hour. Fill the gaps so that the program prints 512.
  code: true
  text: |-
    week_total = 500
    newest_hour = 30
    oldest_hour = 18
    week_total = week_total {{+}} newest_hour {{-}} {{oldest_hour}}
    print(week_total)
  decoys:
  - '*'
  - /
  - '168'
  reference_answer: 500 + 30 - 18 = 512.
  difficulty: 2
- key: sliding-window-counts-do-2
  concept: sliding-window-counts
  kind: check
  dimension: application
  format: order
  prompt: A new hour has just ended. Put the steps of the update in order.
  items:
  - Count the sales of the hour that has just ended
  - Store this count as the newest bucket
  - Add it to the total, and subtract the oldest bucket
  - Delete the oldest bucket
  reference_answer: The oldest bucket is needed for the subtraction, so it goes last.
  difficulty: 2
- key: sliding-window-counts-solve-3
  concept: sliding-window-counts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Notes on the best sellers of the past 7 days. Find the line that reads too much, and fix it.
  lines:
  - Count the sales per product and hour.
  - Keep 168 buckets.
  - Every hour, add up all sales of the week again.
  - Every night, rebuild the totals from the buckets.
  wrong: 2
  fix: Every hour, add the newest bucket and subtract the oldest.
  decoys:
  - Every hour, add up all sales of the month.
  - Every hour, set all totals back to zero.
  reference_answer: 1.4 million new rows are read, and not 233 million.
  difficulty: 2
- key: mergeable-top-lists-do-1
  concept: mergeable-top-lists
  kind: check
  dimension: application
  format: sort
  prompt: Sales are counted on 8 servers, and each sends its top 10. Is the merged top 10 surely right?
  groups:
    Surely right:
    - Each product is counted on one server only
    May be wrong:
    - Sales are split by seller
    - Sales are split by the customer's country
  reference_answer: If the sales of one product are spread out, no server sees its total.
  difficulty: 2
- key: mergeable-top-lists-do-2
  concept: mergeable-top-lists
  kind: check
  dimension: application
  format: blanks
  prompt: 'Two servers, split by seller. Server A: lamp 12, cup 10. Server B: desk 11, cup 9.'
  text: The cup sold {{19}} pieces in total, so it is really number {{1}}. If each server sends only its top 1,
    the merged list shows the lamp with {{12}}.
  decoys:
  - '10'
  - '2'
  - '11'
  reference_answer: The cup is second on both servers, so nobody reports it.
  difficulty: 2
- key: mergeable-top-lists-solve-3
  concept: mergeable-top-lists
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: The data is split by seller, but you need an exact top 10 by product. Put the steps in order.
  items:
  - Count the sales per product on each server
  - Send each count to the server that owns the product
  - Add up the counts of each product there
  - Take the top 10 of each owner
  - Merge these lists into the final top 10
  reference_answer: Bring the counts of one product together first. Only then may each server cut its list to ten.
  difficulty: 2
---

## One in, one out {#sliding-window-counts}
<!-- locator: Idea 1 -->
<!-- concept: sliding-window-counts -->
<!-- level: beginner -->

A bus has 168 seats in a long row. Every hour, one person gets in at the back, everybody moves up a seat, and one person gets out at the front.

How much luggage is on the bus? You do not weigh it all again. Add the bags of the new person. Subtract the bags of the one who left.

"Sales in the past week" is this bus. A week has 168 hours. Keep one number per hour. When an hour is over, add the new number, and subtract the oldest one.

<!-- level: intermediate -->

**The question:** a shop shows the best sellers of the past 7 days in each category, updated hourly. Assume 1 billion sales and 100 billion page views a month.

**Reading the week again every hour:** 7/30 of a billion is 233 million rows.

**With buckets:** count sales per product and hour. A week has 7 × 24 = 168 buckets. Each hour, read only the 1.4 million new rows and compute

`new total = old total + newest hour - hour that drops out`

Example: a product had 900 sales. The newest hour adds 20, and the hour that leaves had 12. New total: 908.

This reads 168 times fewer rows.

<!-- level: advanced -->

The price is storage for the buckets: up to 168 small numbers for each product that sells. Most products sell nothing in most hours, so store only the hours that are not zero.

Corrections are easy to forget. If a sale is refunded, subtract it from the bucket of its *original* hour, or that hour will take away too much when it leaves. A late record belongs in its old bucket for the same reason. As with other running totals, rebuild the sum from the buckets from time to time, for example every night. If the page may be coarser, use 7 daily buckets, and the "week" then moves in steps of a day. That is a question for the scoping step.


## The best of the best {#mergeable-top-lists}
<!-- locator: Idea 2 -->
<!-- concept: mergeable-top-lists -->
<!-- level: beginner -->

A school wants its three fastest runners. Each class sends its three fastest. The school compares only these, and nobody else has to run.

It works because each child is in *one* class. The fastest three of the school are surely among the fastest three of their classes.

Now a different contest: who sold the most cookies? Some children sold in two streets, and each street reports only its best three. A child who was fourth in both streets may be first overall, and nobody would notice.

<!-- level: intermediate -->

The counts are split over 4 servers. Each finds its own top 10 with a small heap and sends it. The page needs only the best 10 of these 40 rows.

This is exact **if all sales of a product are counted on one server**, so split the data by product.

If it is split by *seller*, it can go wrong. Say we want the top 1:

- Server A: lamp 10, **chair 9**
- Server B: desk 10, **chair 9**

The lists contain lamp and desk. The chair, with 18, is missing.

**The result is tiny:** 1,000 categories × 100 products × 16 bytes = 1.6 MB. All 40,000 page views per second can be served from memory.

<!-- level: advanced -->

The finished list is made once an hour and read 40,000 times per second. This is why the hard part of the question is not the reading. Keep a copy on each web server, and the ranking store sees almost no traffic.

If data cannot be split by product, there are two repairs. Send each count to the server that owns the product first, which is the shuffle step of a batch job. Or accept an approximation: a **count-min sketch** counts in fixed memory and never counts too low, only sometimes too high. For a list of best sellers, a small error may be fine. For paying commissions it is not. The use decides.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Design Amazon's sales rank by category feature](https://github.com/donnemartin/system-design-primer/blob/master/solutions/system_design/sales_rank/README.md), in The System Design Primer, adapted and recalculated.
- [Sorted sets](https://redis.io/docs/latest/develop/data-types/sorted-sets/), in the Redis documentation: one ready-made way to keep a ranking.
