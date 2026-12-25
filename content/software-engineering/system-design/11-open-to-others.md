---
slug: open-to-others
title: Open to others
objectives:
- Design an endpoint that can grow without breaking callers
- Explain how a token bucket limits requests
concepts:
- api-contracts
- rate-limiting
exercises:
- key: api-contracts-recall-1
  concept: api-contracts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is it hard to remove a field from a public API?
  options:
  - text: Programs that you do not know may rely on it
    correct: true
  - text: The database does not allow a smaller answer
    note: The API can leave out whatever it likes. The database does not mind.
  - text: The answer would then become too short to send
    note: There is no smallest size.
  reference_answer: Adding is easy, and removing breaks others.
  difficulty: 1
- key: api-contracts-recall-2
  concept: api-contracts
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is paging in an API?
  options:
  - text: Giving a long list in small parts
    correct: true
  - text: Giving each caller a page of help
    note: That is documentation.
  - text: Giving the answer as a web page
    note: An API sends data. Paging is about lists.
  reference_answer: Nobody wants a million orders in one answer.
  difficulty: 1
- key: api-contracts-apply-1
  concept: api-contracts
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Readers of a news list see some items twice when they load the next page. New items arrive all the time.
    What helps?
  options:
  - text: A cursor that marks the last item seen
    correct: true
  - text: An offset that skips more items each time
    note: A larger jump would skip items that nobody has seen.
  - text: A page that holds only one single item
    note: The items would shift all the same.
  reference_answer: '"After this item" stays right, whatever is added at the top.'
  difficulty: 2
- key: rate-limiting-recall-1
  concept: rate-limiting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the size of a token bucket decide?
  options:
  - text: The largest burst that is allowed
    correct: true
  - text: The number of callers that are allowed
    note: Each caller has a bucket. The size is not about how many callers there are.
  - text: The average rate over a long time
    note: That is the refill rate.
  reference_answer: A full bucket can be used up all at once.
  difficulty: 1
- key: rate-limiting-recall-2
  concept: rate-limiting
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which status code tells a caller to slow down?
  options:
  - text: '`429`'
    correct: true
  - text: '`404`'
    note: This means that the thing was not found.
  - text: '`201`'
    note: This means that something was created.
  reference_answer: It means "Too Many Requests", and may come with a `Retry-After` header.
  difficulty: 1
- key: rate-limiting-apply-1
  concept: rate-limiting
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A bucket holds 10 tokens and gets 2 new ones each second. It is full. A program sends 15 requests in the
    same moment. How many are refused?
  answer: 5
  tolerance: 0
  unit: requests
  reference_answer: Ten tokens are used, and no time passes for a refill.
  difficulty: 2
- key: rate-limiting-connect-1
  concept: rate-limiting
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Your API answers `429` to a partner's program, and the program repeats each request at once. What should
    your API's documentation have said?
  options:
  - text: Wait for the time in `Retry-After`, then try again
    correct: true
  - text: Send every request twice, to be on the safe side
    note: This doubles the load that is already too high.
  - text: Treat `429` as success, and go on with the next one
    note: The request was refused, so its work has not been done.
  reference_answer: How to behave when refused is part of the contract, just like the names of the fields.
  difficulty: 3
- key: api-contracts-do-1
  concept: api-contracts
  kind: check
  dimension: application
  format: sort
  prompt: Does the change break existing callers?
  groups:
    Harmless:
    - Add a new optional field to the answer
    - Add a new endpoint
    Breaks callers:
    - Rename a field
    - Remove an endpoint
    - Require a field that was optional
  reference_answer: Adding is mostly safe. Taking away, renaming and demanding more are not.
  difficulty: 2
- key: api-contracts-do-2
  concept: api-contracts
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps to give one page of 2 items after the last one seen. The program should print [7, 6].
  code: true
  text: |-
    rows = [9, 8, 7, 6, 5]
    last_seen = 8
    rest = [r for r in rows if r {{<}} {{last_seen}}]
    print(rest[:{{2}}])
  decoys:
  - '>'
  - rows
  - '3'
  reference_answer: The list runs from high to low, so "after 8" means smaller than 8. New rows at the top change
    nothing.
  difficulty: 2
- key: api-contracts-solve-3
  concept: api-contracts
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for renaming the field `name` to `full_name` in a public API. Find the dangerous step and fix it.
  lines:
  - Add the new field `full_name` beside the old one.
  - Tell all the callers, and give them a date.
  - Remove the old field right after the message.
  - Keep the answer for `full_name` as it is.
  wrong: 2
  fix: Remove the old field when the logs show that nobody uses it.
  decoys:
  - Remove the old field in the night, when it is quiet.
  - Fill the old field with an empty text at once.
  reference_answer: Callers need time. Measure who still uses the old field, and do not just hope.
  difficulty: 3
- key: rate-limiting-do-1
  concept: rate-limiting
  kind: check
  dimension: application
  format: blanks
  prompt: A bucket holds 5 tokens and gets 1 new one each second. It is full.
  text: 'Seven requests come at once: {{5}} go through and {{2}} are refused. Three seconds later, {{3}} more could
    go through.'
  decoys:
  - '7'
  - '10'
  - '0'
  reference_answer: The bucket is empty after five requests. Then it gains one token each second.
  difficulty: 2
- key: rate-limiting-do-2
  concept: rate-limiting
  kind: check
  dimension: application
  format: sort
  prompt: Which of the two settings do you change?
  groups:
    Refill rate:
    - Callers may send more over the whole day
    Bucket size:
    - Callers may send a larger burst, but no more over the day
  reference_answer: The rate is about the long run. The size is about a single moment.
  difficulty: 2
- key: rate-limiting-solve-3
  concept: rate-limiting
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The bucket should never hold more than 3 tokens. After a long pause it holds 100. The program should print
    3. Find the line to fix.
  code: true
  lines:
  - size = 3
  - tokens = 0
  - seconds = 100
  - tokens = tokens + seconds * 1
  - print(tokens)
  wrong: 3
  fix: tokens = min(size, tokens + seconds * 1)
  decoys:
  - tokens = max(size, tokens + seconds * 1)
  - tokens = tokens + min(1, seconds)
  reference_answer: Without the upper limit, a quiet caller could save up tokens and then flood the server.
  difficulty: 3
- key: api-contracts-distinguish-1
  concept: api-contracts
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'A list shows newest first: 9, 8, 7, 6, 5. A reader gets page 1, which is 9 and 8. Then item 9 is deleted,
    and the reader asks for the next 2.'
  text: |-
    Skip 2 rows (offset): {{6 and 5}}
    Take 2 after item 8 (cursor): {{7 and 6}}
  decoys:
  - 8 and 7
  - 5 and 4
  replies:
  - piece: 8 and 7
    note: 'Page 2 does not start again at 8: an offset skips 8 and 7, and the cursor starts after 8.'
  - piece: 5 and 4
    note: There is no item 4, and nothing skips that far.
  reference_answer: The offset skips two rows of the new list, so 7 is never shown. The cursor continues after item
    8.
  difficulty: 3
- key: api-contracts-transfer-1
  concept: api-contracts
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A smart lamp's old phone apps stay installed and read `level` as 0 to 100. New lamps have 256 steps, which
    the new app should use. What do you change in the API?
  options:
  - text: Add `level_fine` and keep `level`
    correct: true
  - text: Send 0 to 255 in `level` from now on
    note: Old apps would read a new meaning into an old field.
  - text: Rename `level` to `level_fine`
    note: Old apps would no longer find `level`.
  - text: Make `level` a text such as "128 of 255"
    note: Old apps expect a number, so this breaks them.
  reference_answer: Old callers keep the field and its meaning. New callers read the new field.
  difficulty: 3
- key: rate-limiting-distinguish-1
  concept: rate-limiting
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A rate limit or load shedding?
  groups:
    Rate limit:
    - One key sends ten times its allowed calls
    - A script tries 500 passwords for one account
    Load shedding:
    - All stay in their limits, but servers are full
    - In a big sale, suggestions are dropped first
  replies:
  - piece: One key sends ten times its allowed calls
    note: This is about one greedy caller.
  - piece: A script tries 500 passwords for one account
    note: Limit the attempts for that account.
  - piece: All stay in their limits, but servers are full
    note: No single caller is at fault.
  - piece: In a big sale, suggestions are dropped first
    note: The least important work goes, so that payment goes on.
  reference_answer: A rate limit holds one caller to their share. Load shedding drops less important work when all
    together are too much.
  difficulty: 3
- key: rate-limiting-transfer-1
  concept: rate-limiting
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A bank sends log-in codes by text message. Each user has a bucket of 3 tokens, full at minute 0, and it
    gains one whole token every 10 minutes. A user presses "send code" again and again. How many codes are sent
    by minute 65?
  answer: 9
  tolerance: 0
  unit: codes
  reference_answer: '3 at once, then one at each of minutes 10, 20, 30, 40, 50 and 60: 3 + 6 = 9.'
  difficulty: 3
---

## A menu is a promise {#api-contracts}
<!-- locator: Idea 1 -->
<!-- concept: api-contracts -->
<!-- level: beginner -->

A restaurant has a menu. You need not know how the kitchen works. You read "soup, 5 euros", and you know what you can order and what you get.

If the cook buys a new oven, you do not notice. If the soup disappears from the menu, you do.

An **API** is a menu for programs. Behind it you may change what you like. But what is on the menu is a promise.

So put on it only what you are willing to keep. It is easy to add a dish, and hard to take one away.

<!-- level: intermediate -->

A good API is predictable:

- Things have names, methods say what to do: `GET /orders/17`, `POST /orders`.
- Errors have a fixed shape: a code for machines and a sentence for people.
- Lists come in **pages**, from the first day on.

Two ways to page:

- **Offset:** "skip 40, give 20". Simple, but slow for high numbers, and rows shift when somebody inserts one.
- **Cursor:** "give 20 after this mark". The mark comes with the previous page, and the client just sends it back.

```python
rows = [9, 8, 7, 6, 5]
page1 = rows[0:2]
rows.insert(0, 10)
page2 = rows[2:4]
print(page1, page2)  # [9, 8] [8, 7]
```

With offsets, the 8 is shown twice here.

<!-- level: advanced -->

Safe changes: a new optional field, a new endpoint. Breaking changes: removing or renaming a field, a stricter check, a new meaning for an old field. For those, run the old and the new version side by side, tell the callers, and *measure* who still uses the old one before you switch it off.

A cursor should be **opaque**: callers must not read or build it, or its inner form becomes part of the promise.

Watch the grain. If a screen needs 30 calls, the API is too fine, and phones on slow networks suffer. If one call returns everything, it is too coarse. Design from the caller's tasks, not from your tables.


## A jar of tokens {#rate-limiting}
<!-- locator: Idea 2 -->
<!-- concept: rate-limiting -->
<!-- level: beginner -->

A funfair gives each child a jar for tokens. Each ride costs one token. Every ten minutes a helper puts a new token in. The jar holds five, no more.

A child who has saved up can do five rides in a row. Then they must wait for new tokens.

So nobody can block the rides all day, but a short rush is fine.

Servers do the same with programs. If one program asks too often, it hears: "Wait a bit." The others go on as normal.

<!-- level: intermediate -->

This is the **token bucket**. It has two settings: the refill *rate* (the long-term limit) and the *size* (the largest burst).

```python
class Bucket:
    def __init__(self, size, rate):
        self.size, self.rate = size, rate
        self.tokens, self.last = size, 0

    def allow(self, now):
        gained = (now - self.last) * self.rate
        self.tokens = min(self.size, self.tokens + gained)
        self.last = now
        if self.tokens < 1:
            return False
        self.tokens -= 1
        return True

b = Bucket(size=2, rate=1)
print([b.allow(t) for t in (0, 0, 0, 1)])  # [True, True, False, True]
```

A refused request gets the status `429 Too Many Requests`, and if possible a `Retry-After` header that says how long to wait.

<!-- level: advanced -->

A simpler way counts requests per clock minute. But then a caller can send a full minute's worth at 11:59:59 and again at 12:00:00: twice the limit in two seconds. Sliding windows and token buckets avoid this.

With ten servers, each needs the same count. A shared store gives one true number, but adds a step to each request, and you must decide what happens if it fails: let everybody through, or nobody? For most public sites, letting them through is the lesser harm.

Limit by account or key where you can. Many people may share one IP address, and one attacker may have thousands. Rate limiting protects against greedy callers. When everyone together is too much, you need **load shedding**: drop the least important requests early and cheaply.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Pagination](https://google.aip.dev/158), in Google's API Improvement Proposals.
- [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585.html), which defines the status code 429.
