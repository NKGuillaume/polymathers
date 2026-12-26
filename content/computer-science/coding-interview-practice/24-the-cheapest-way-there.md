---
slug: the-cheapest-way-there
title: The cheapest way there
objectives:
- Tell when the way with the fewest links is not the cheapest one
- Find the cheapest ways from one place with a heap, and say when this fails
concepts:
- weighted-links
- nearest-settled-first
exercises:
- key: weighted-links-recall-1
  concept: weighted-links
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Each link has a price. How do you compare two ways?
  typed: true
  text: Compare the {{sums}} of their prices, and not the number of their {{links}}.
  decoys:
  - colours
  - names
  accept:
  - - sum
    - Sum
    - Sums
    - total
    - totals
  - - Links
    - link
    - stops
    - steps
  reference_answer: Two cheap links can cost less than one dear link.
  difficulty: 1
- key: weighted-links-recall-2
  concept: weighted-links
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A ticket from A to C costs 10, from A to B 3, and from B to C 4. What does the cheapest way from A to
    C cost, and over which place does it go?
  typed: true
  text: It costs {{7}} and goes over {{B}}.
  decoys:
  - '10'
  - C
  accept:
  - - seven
  - - b
  reference_answer: 3 + 4 = 7 is less than 10, although it takes one more link.
  difficulty: 1
- key: weighted-links-apply-1
  concept: weighted-links
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'One-way links with their prices: A to B 4, A to C 2, C to B 1, B to D 5, C to D 9. What does the cheapest
    way from A to D cost?'
  answer: 8
  tolerance: 0
  reference_answer: The way A, C, B, D costs 2 + 1 + 5 = 8. A, B, D costs 9, and A, C, D costs 11. The cheapest
    way has the most links.
  difficulty: 2
- key: nearest-settled-first-recall-1
  concept: nearest-settled-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You look for the cheapest ways from one place. From which place do you go on next?
  typed: true
  text: From the open place with the {{lowest}} price so far. After that, its price is {{final}}.
  decoys:
  - highest
  - doubled
  accept:
  - - Lowest
    - smallest
    - cheapest
    - least
  - - Final
    - fixed
    - settled
  reference_answer: Every other way to it would first pass a place that costs at least as much.
  difficulty: 1
- key: nearest-settled-first-recall-2
  concept: nearest-settled-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: '"Always settle the cheapest open place" can give a wrong result for some prices. Which ones, and why?'
  typed: true
  text: Prices below {{zero}}. Then a longer way can still become {{cheaper}} later.
  decoys:
  - '100'
  - longer
  accept:
  - - '0'
    - Zero
  - - Cheaper
    - less expensive
    - better
    - smaller
  reference_answer: 'The method relies on one thing: going on never lowers the sum.'
  difficulty: 1
- key: nearest-settled-first-apply-1
  concept: nearest-settled-first
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'One-way links with their prices: S to A 6, S to B 2, B to A 3, A to C 1, B to C 7. At which price is
    C settled?'
  answer: 6
  tolerance: 0
  reference_answer: B is settled at 2, then A at 2 + 3 = 5, and then C at 5 + 1 = 6.
  difficulty: 2
- key: nearest-settled-first-connect-1
  concept: nearest-settled-first
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Now each link has the price 1. You use the same method with the heap. What do you get?
  options:
  - text: The same rings as with a search that uses a queue
    correct: true
  - text: A wrong result, because many prices are equal
    note: Equal prices do no harm. Any of the cheapest open places may be settled first.
  - text: The way with the most links, because each link is cheap
    note: More links mean a larger sum here too.
  reference_answer: The sum is then the number of links. So the simple queue is enough, and it is faster.
  difficulty: 3
- key: weighted-links-do-1
  concept: weighted-links
  kind: check
  dimension: application
  format: blanks
  prompt: 'A walk from the hotel to the beach: directly along the main road it takes 25 minutes. To the park it
    takes 8, from the park to the harbour 5, and from the harbour to the beach 6. Compare the two ways.'
  text: |-
    The main road has 1 link and takes 25 minutes
    The way over the park and the harbour has {{3}} links
    It takes {{19}} minutes
    So the quicker way is the one with {{more}} links
  decoys:
  - '2'
  - fewer
  - '13'
  replies:
  - piece: '2'
    gap: 1
    note: Two is the number of places between. Count the links from the hotel to the beach.
  - piece: '13'
    gap: 2
    note: At the harbour, you are not yet at the beach.
  - piece: fewer
    gap: 3
    note: Compare 25 minutes with the sum of the other way.
  reference_answer: 8 + 5 + 6 = 19 is less than 25. A search that counts links would choose the main road.
  difficulty: 2
- key: weighted-links-do-2
  concept: weighted-links
  kind: check
  dimension: application
  format: numeric
  prompt: 'One-way links with their prices: P to Q 7, P to R 3, R to Q 2, Q to T 4, R to T 8. What does the cheapest
    way from P to T cost?'
  answer: 9
  tolerance: 0
  reference_answer: P, R, Q, T costs 3 + 2 + 4 = 9. P, Q, T and P, R, T both cost 11.
  difficulty: 2
- key: weighted-links-do-3
  concept: weighted-links
  kind: check
  dimension: application
  format: fix
  prompt: '`cost({''A'': {''B'': 3, ''C'': 9}, ''B'': {''C'': 4}}, ''ABC'')` should be `7`, but it returns `2`.
    Find the line and repair it.'
  code: true
  lines:
  - 'def cost(prices, way):'
  - '    total = 0'
  - '    for a, b in zip(way, way[1:]):'
  - '        total += 1'
  - '    return total'
  wrong: 3
  fix: '        total += prices[a][b]'
  decoys:
  - '        total = prices[a][b]'
  - '        total += prices[way[0]][b]'
  replies:
  - piece: '        total = prices[a][b]'
    note: 'This keeps only the last price. For `{''A'': {''B'': 3, ''C'': 9}, ''B'': {''C'': 4}}` and the way ABC,
      it returns `4`.'
  - piece: '        total += prices[way[0]][b]'
    note: 'This takes each price from the first place. For `{''A'': {''B'': 3, ''C'': 9}, ''B'': {''C'': 4}}` and
      the way ABC, it returns `12`.'
  reference_answer: The code counted links. The price of a way is the sum of what its links cost.
  difficulty: 2
- key: weighted-links-solve-4
  concept: weighted-links
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'Each ticket is a start, a goal and a price. If there are two tickets for the same two places, keep the
    cheaper one. `price_map([(''A'', ''B'', 5), (''A'', ''B'', 3)])` returns `{''A'': {''B'': 3}}`. Put the lines
    in order. Two lines are left over.'
  code: true
  items:
  - 'def price_map(tickets):'
  - '    prices = {}'
  - '    for a, b, price in tickets:'
  - '        ways = prices.setdefault(a, {})'
  - '        ways[b] = min(price, ways.get(b, price))'
  - '    return prices'
  decoys:
  - '        ways[b] = price'
  - '        ways = prices[a] = {}'
  replies:
  - piece: '        ways[b] = price'
    note: 'Now the last ticket wins, and not the cheapest. For `[(''A'', ''B'', 3), (''A'', ''B'', 5)]` this returns
      `{''A'': {''B'': 5}}`.'
  - piece: '        ways = prices[a] = {}'
    note: 'This throws away the earlier tickets from the same place. For `[(''A'', ''B'', 3), (''A'', ''C'', 5)]`
      this returns `{''A'': {''C'': 5}}`.'
  reference_answer: '`setdefault` makes an empty entry only if there is none yet.'
  difficulty: 2
- key: weighted-links-solve-5
  concept: weighted-links
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Is it enough to count the links, or must you add up prices?
  groups:
    Count the links:
    - The fewest clicks from one web page to another
    - The fewest changes of train
    Add up prices:
    - The least walking, when streets have different lengths
    - The quickest way, when some roads are slow
  replies:
  - piece: The fewest clicks from one web page to another
    note: Each click counts the same.
  - piece: The fewest changes of train
    note: How long a train takes does not matter for this question.
  - piece: The least walking, when streets have different lengths
    note: Two short streets can be shorter than one long street.
  - piece: The quickest way, when some roads are slow
    note: Each road needs its own number of minutes.
  reference_answer: If every link counts the same, the search in rings is enough. Otherwise compare sums.
  difficulty: 3
- key: weighted-links-solve-6
  concept: weighted-links
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: 'A text in Thai is to be translated into Dutch. The prices for a page: Thai to Dutch 90, Thai to English
    30, English to Dutch 40, Thai to French 20, French to Dutch 55, French to English 5. What is the lowest price
    for a page in Dutch?'
  answer: 65
  tolerance: 0
  reference_answer: Thai to French to English to Dutch costs 20 + 5 + 40 = 65. Languages are the places here, and
    translations the links.
  difficulty: 3
- key: nearest-settled-first-do-1
  concept: nearest-settled-first
  kind: check
  dimension: application
  format: blanks
  prompt: 'One-way links with their prices: P to Q 5, P to R 2, R to Q 1, R to T 8, Q to T 4. Settle the places,
    beginning at P with the price 0. Complete the notes.'
  text: |-
    After P, the cheapest open place is {{R}}
    From there, the price of Q falls from 5 to {{3}}
    T first gets the price {{10}} from R
    At the end, T is settled at {{7}}
  decoys:
  - Q
  - '8'
  - '1'
  replies:
  - piece: Q
    gap: 1
    note: 'Compare the two prices that are written down now: 5 and 2.'
  - piece: '8'
    gap: 3
    note: This is the price of the last link alone. You have paid 2 before.
  - piece: '1'
    gap: 2
    note: This is only the link from R to Q. Add what it costs to get to R.
  - piece: '10'
    gap: 4
    note: This was the first offer. Then Q is settled, and a better one comes.
  reference_answer: The order is P 0, R 2, Q 3, T 7. T is settled last, so its first price could still fall.
  difficulty: 2
- key: nearest-settled-first-do-2
  concept: nearest-settled-first
  kind: check
  dimension: application
  format: fix
  prompt: 'This is one round of the method. `heappop(heap)` takes the smallest entry out, and the prices of the
    next places go in. `one_round({''A'': {''B'': 3}, ''B'': {}}, [(4, ''A'')], {''S'': 0})` should be `[(7, ''B'')]`,
    but it returns `[(3, ''B'')]`. Find the line and repair it.'
  code: true
  lines:
  - 'def one_round(prices, heap, done):'
  - '    cost, here = heappop(heap)'
  - '    if here not in done:'
  - '        done[here] = cost'
  - '        for to, price in prices[here].items():'
  - '            heappush(heap, (price, to))'
  - '    return sorted(heap)'
  wrong: 5
  fix: '            heappush(heap, (cost + price, to))'
  decoys:
  - '            heappush(heap, (cost, to))'
  - '            heappush(heap, (cost + 1, to))'
  replies:
  - piece: '            heappush(heap, (cost, to))'
    note: 'Then all links are free. For `{''A'': {''B'': 3}, ''B'': {}}`, with A at 4, it returns `[(4, ''B'')]`.'
  - piece: '            heappush(heap, (cost + 1, to))'
    note: 'This counts links and forgets the prices. For `{''A'': {''B'': 3}, ''B'': {}}`, with A at 4, it returns
      `[(5, ''B'')]`.'
  reference_answer: An entry in the heap is the price of the whole way from the start, and not of the last link.
  difficulty: 2
- key: nearest-settled-first-do-3
  concept: nearest-settled-first
  kind: check
  dimension: application
  format: choice
  prompt: Ben changes the method. He settles a place as soon as he first sees it, with the price of that moment.
    S to A costs 4, S to B 1, and B to A 2. What happens?
  options:
  - text: A is settled at 4, although it costs only 3 over B
    correct: true
  - text: 'Nothing changes: the first price is always the best'
    note: That is true when all links cost the same. Here they do not.
  - text: B is settled at a wrong price, because A comes first
    note: 'The price of B is right: 1. Look at the way from B to A.'
  reference_answer: A place is settled when it is the *cheapest open one*, and not when it is first seen.
  difficulty: 2
- key: nearest-settled-first-solve-4
  concept: nearest-settled-first
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Which places can you reach with a given amount of money? `heappop(heap)` takes out the smallest entry.
    `within({''S'': {''A'': 2, ''B'': 9}, ''A'': {''B'': 3}, ''B'': {}}, ''S'', 5)` returns `[''A'', ''B'', ''S'']`.
    Complete the code.'
  code: true
  text: |-
    def within(prices, start, money):
        heap, done = [(0, start)], set()
        while heap:
            cost, here = {{heappop(heap)}}
            if here in done or {{cost > money}}:
                continue
            done.add(here)
            for to, price in prices[here].items():
                heappush(heap, ({{cost + price}}, to))
        return sorted(done)
  decoys:
  - heap.pop()
  - price > money
  - price
  replies:
  - piece: heap.pop()
    gap: 1
    note: 'This takes any entry, and not the smallest. For `{''S'': {''A'': 1, ''B'': 3}, ''A'': {''B'': 1}, ''B'':
      {''C'': 1}, ''C'': {}}`, S and the money 3, it returns `[''A'', ''B'', ''S'']`.'
  - piece: price > money
    gap: 2
    note: 'You must be able to pay the whole way. For `{''S'': {''A'': 2}, ''A'': {}}`, S and the money 1, this
      stops with an `UnboundLocalError`.'
  - piece: price
    gap: 3
    note: 'This forgets what you have paid already. For `{''S'': {''A'': 2}, ''A'': {''B'': 2}, ''B'': {}}`, S and
      the money 3, it returns `[''A'', ''B'', ''S'']`.'
  reference_answer: Each place is settled at its lowest price. If even this is too much, you cannot get there.
  difficulty: 2
- key: nearest-settled-first-solve-5
  concept: nearest-settled-first
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Which is the simplest method that gives the right answer?
  groups:
    Queue, in rings:
    - Each ride costs 2, however far it goes
    - Each step on a grid takes one minute
    Heap, nearest first:
    - Roads take between 3 and 90 minutes
    - Some doors take 1 minute, others 5
    Neither of them:
    - On some roads you are paid 5
    - A coupon makes one link cost -3
  replies:
  - piece: Each ride costs 2, however far it goes
    note: All links cost the same, so fewest rides is also cheapest.
  - piece: Each step on a grid takes one minute
    note: The number of steps is the number of minutes.
  - piece: Roads take between 3 and 90 minutes
    note: Different prices, and none is below zero.
  - piece: Some doors take 1 minute, others 5
    note: There are only two prices, but they differ.
  - piece: On some roads you are paid 5
    note: Such a road has the price -5, so a longer way can be cheaper.
  - piece: A coupon makes one link cost -3
    note: One price below zero is enough to break "settled is final".
  reference_answer: 'Look at the prices first: all equal, different, or below zero?'
  difficulty: 3
- key: nearest-settled-first-solve-6
  concept: nearest-settled-first
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Ana tells a secret by phone. Her call to Ben takes 2 hours to come about, and her call to Cem takes 6.
    Everybody who knows it calls others, and each call takes some time. For whom do you know the time at once?
  options:
  - text: Ben, because every other way begins with 6 hours
    correct: true
  - text: Cem, because this call comes to Cem directly from Ana
    note: Ben knows it after 2 hours. Perhaps Ben reaches Cem in one hour.
  - text: Both, because Ana calls both of them herself
    note: For Cem, a call from Ben could come earlier than the one from Ana.
  reference_answer: Ben is the nearest one, so his time is final. The time for Cem is only a first offer.
  difficulty: 3
---

## Few links or a small sum? {#weighted-links}
<!-- locator: Idea 1 -->
<!-- concept: weighted-links -->
<!-- level: beginner -->

Sam wants to go from A to C. The direct ticket costs 10. A ticket from A to B costs 3, and one from B to C costs 4. Over B, Sam pays 3 + 4 = **7**.

A search in rings does not see this. It counts links, and it would offer the direct ticket.

Now each link has a **price**. It can stand for money, for minutes or for metres. The price of a way is the **sum** of its links, and the cheapest way is the one with the smallest sum.

It is like a bus map with the fare on each line. But a real fare can change with the hour. Here, each price stays the same.

<!-- level: intermediate -->

A ticket from A to C costs 10, from A to B 3, and from B to C 4. The direct way costs 10, the way over B only 3 + 4 = 7. **If each link has a price, the cheapest way is the one with the smallest sum, and not the one with the fewest links.** The price can also mean minutes or metres.

In code, each place leads to its neighbours and their prices:

```python
prices = {
    "A": {"B": 3, "C": 10},
    "B": {"C": 4},
    "C": {},
}

def cost(prices, way):
    total = 0
    for a, b in zip(way, way[1:]):
        total += prices[a][b]
    return total
```

`cost(prices, "ABC")` returns 7. A search in rings would stop at C after one link and miss this.

It is a bus map with the fare on each line. But a real fare can change with the hour, and a price here stays.

<!-- level: advanced -->

**Which search fits?** Ask what a link costs:

- **All links cost the same:** the search in rings is enough. Fewest links also means the smallest sum.
- **Links have different prices, none below zero:** use the method of the next idea.
- **Some prices are below zero:** both fail. You need another method, such as Bellman-Ford.

**Do not try all ways.** Ten places in a row, with two tickets between neighbours, already have 2 to the power of 9 = 512 ways.

**Clarify in the round:** Do the links go both ways?

**A price can sit on a place, too**, such as a toll for entering a town. Then add it to each link that leads there.


## Settle the nearest first {#nearest-settled-first}
<!-- locator: Idea 2 -->
<!-- concept: nearest-settled-first -->
<!-- level: beginner -->

From S, a ticket to A costs 4, and one to B costs 1. From B, A costs 2 and C 7. From A, C costs 3.

Sam notes the best known prices: A 4, B 1. Both are **open**: seen, but not final. **B is the cheapest open place.** Can B get cheaper? No: every other way begins with a price of at least 4. So Sam **settles** B at 1.

Over B, A costs 1 + 2 = 3, better than 4, and C costs 8. Settle A at 3. Over A, C costs 3 + 3 = 6. Settle C.

With a price **below zero**, this fails: a longer way can become cheaper.

Water also reaches the nearest tap first. But it flows everywhere at once.

<!-- level: intermediate -->

From S, a ticket to A costs 4 and to B 1. From B, A costs 2 and C 7. From A, C costs 3. A place is **open** when it has a price that is not final yet. **Always go on from the open place with the lowest price so far. Then this price is final.** So B is settled at 1, A at 3, and C at 6.

A heap gives back the smallest entry first:

```python
from heapq import heappop, heappush

def cheapest(prices, start):
    heap, done = [(0, start)], {}
    while heap:
        cost, here = heappop(heap)
        if here in done:
            continue
        done[here] = cost
        links = prices[here].items()
        for to, price in links:
            item = cost + price, to
            heappush(heap, item)
    return done
```

A stands in the heap twice, with 3 and with 4. The 3 comes out first, and the 4 is skipped later. No price may be **below zero**, or a longer way could still become cheaper.

Water in pipes reaches the nearest tap first, too. But water flows everywhere at once.

<!-- level: advanced -->

This is **Dijkstra's algorithm**.

**Why is the lowest price final?** Every other way to this place passes another open place first. That one costs at least as much already.

**Prices below zero break this.** Let S to A cost 3, S to B 5, and B to A -4. A is settled at 3, but over B it costs 1.

**Cost:** with m links, the heap gets at most m entries and the start. Each push and pop takes about log m steps, so the time is O(m log m).

**Only one goal?** Stop when it is *taken out* of the heap. Before that, its price is only an offer.

**The way itself:** store for each place where its price came from, and walk back from the goal.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Dijkstra's algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm), on Wikipedia: the method of this lesson, with a proof and its limits.
- [heapq](https://docs.python.org/3/library/heapq.html), in the Python documentation: the heap that always gives back the smallest entry.
- The lessons "Trees and heaps" and "Sorting and exploring" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explain heaps and the search in rings.
