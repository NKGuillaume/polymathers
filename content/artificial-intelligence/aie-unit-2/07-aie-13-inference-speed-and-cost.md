---
slug: aie-13-inference-speed-and-cost
title: Speed and cost
objectives:
- Work out how long an answer takes and what it costs
- Choose the change that helps with waiting or with the bill
concepts:
- inference-speed-and-cost
exercises:
- key: time-and-money
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: steps
  code:
  - first token     1 s
  - then            50 tokens/s
  - read     $1 per million tokens
  - write    $5 per million tokens
  solved:
  - 'Time: first token, plus tokens ÷ speed.'
  - 'Cost: reading and writing have separate prices.'
  - 'Smaller case: 1 s, then 100 tokens at 50 per second. 1 + 2 = 3 seconds.'
  parts:
  - kind: number
    ask: How many seconds does one answer take in total?
    right: 9
    slips:
    - t: 8
      note: That’s the writing. And the first second?
    - t: 401
      note: Divide the 400 by 50 first.
    reply: 1 + 400 ÷ 50.
  - kind: number
    ask: What do 1,000 requests cost in dollars?
    right: 4
    slips:
    - t: 2
      note: That’s only the reading, or only the writing.
    - t: 6
      note: 400 × 1,000 is 0.4 million tokens to write.
    reply: 'Reading: 2 million × \$1 = \$2. Writing: 0.4 million × \$5 = \$2.'
  prompt: Made-up prices for one *thousand* requests. Each has 2,000 tokens to read and 400 to write.
  reference_answer: Writing is five times fewer tokens here, and costs just as much.
  difficulty: 2
- key: time-and-money-2
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: steps
  code:
  - warm up   2 min
  - print     30 pages/min
  - paper     1 cent/page
  - color    +4 cents/page
  solved:
  - 'Time: first token, plus tokens ÷ speed.'
  - 'Cost: reading and writing have separate prices.'
  - 'Smaller case: 1 s, then 100 tokens at 50 per second. 1 + 2 = 3 seconds.'
  parts:
  - kind: number
    ask: How many minutes do 120 pages take?
    right: 6
    slips:
    - t: 4
      note: That’s the printing. And the warming up?
    reply: 2 + 120 ÷ 30.
  - kind: number
    ask: What do 120 color pages cost in cents?
    right: 600
    slips:
    - t: 120
      note: That’s only the paper.
    - t: 480
      note: That’s only the color.
    reply: 120 × 5.
  prompt: 'A copy shop: 2 minutes to warm up, then 30 pages a minute. Paper costs 1 cent, color 4 cents more per
    page.'
  reference_answer: A fixed start, and then so much per page.
  difficulty: 2
  case_of: time-and-money
- key: wait-or-bill
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: sort
  groups:
    Less waiting:
    - Show the words while they’re written
    A smaller bill:
    - Collect requests overnight, at half price
    Both:
    - Ask for two sentences instead of ten
    - Take a smaller model that passes the test
  replies:
  - piece: Show the words while they’re written
    note: Just as many tokens. They only arrive sooner.
  - piece: Take a smaller model that passes the test
    note: Smaller ones are faster and cheaper. “That passes” is the important part.
  prompt: What does each change help with?
  reference_answer: Collecting them is called *batching*. It’s cheap because nobody’s waiting.
  difficulty: 2
- key: wait-or-bill-2
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: sort
  groups:
    Less waiting:
    - Bring the salad right away
    A smaller bill:
    - Order flour for the whole month
    Both:
    - Bake smaller pizzas
  replies:
  - piece: Bring the salad right away
    note: The pizza takes as long as before, and the salad isn’t free.
  prompt: You run a pizza place. What does each change help with?
  reference_answer: The salad doesn’t make the pizza faster. But the waiting feels shorter.
  difficulty: 2
  case_of: wait-or-bill
- key: speed-recall-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What makes up the time of an answer?
  reference_answer: The second part is usually the bigger one. And you decide on it, with the length.
  difficulty: 1
  text: The time to the {{first}} token, plus the number of tokens {{divided}} by the {{speed}}.
  decoys:
  - last
  - multiplied
  - price
- key: speed-recall-2
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Providers can keep the beginning of a prompt ready if it’s always the same. That’s called *prompt caching*.
    Which order makes use of it?
  reference_answer: What’s the same must come *first*. After the first difference, everything has to be read again.
  difficulty: 3
  groups:
    Works:
    - Rules, handbook, question
    - Handbook, rules, question
    Doesn’t work:
    - Question, rules, handbook
    - Time of day, rules, handbook
  replies:
  - piece: Time of day, rules, handbook
    note: The time is different in every request. So nothing after it can be reused.
- key: speed-apply-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: The first token comes after 0.5 seconds, then 40 tokens per second. How many seconds does an answer with
    180 tokens take?
  reference_answer: 0.5 + 180 ÷ 40 = 0.5 + 4.5.
  difficulty: 2
  answer: 5
  tolerance: 0
  unit: seconds
- key: speed-apply-2
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A prompt has 2,000 tokens, and 1,800 are the same each time. From the cache, they cost a tenth. How many
    full-price tokens does reading it cost?
  reference_answer: 200 + 1,800 ÷ 10. Less than a fifth of before.
  difficulty: 3
  answer: 380
  tolerance: 0
  unit: tokens
- key: speed-apply-3
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 10,000 old emails are to be sorted by topic. The result is needed next week. What do you choose?
  reference_answer: First ask who’s waiting. If nobody is, go for the price.
  difficulty: 2
  options:
  - text: A batch overnight, at a lower price
    correct: true
  - text: Streaming, so that the first words come sooner
    note: Nobody’s watching. Who should be pleased about it?
  - text: The fastest model there is, to be safe
    note: You have a week. You’d be paying for speed you don’t need.
- key: speed-distinguish-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: On average, an answer takes 2 seconds. 1 in 20 students waits for 15. What does the average hide?
  reference_answer: 'Look at the slow end, too: “95% are done within … seconds”.'
  difficulty: 3
  options:
  - text: The students who give up
    correct: true
  - text: That the average was worked out wrongly
    note: It can be right. It just isn’t everything.
  - text: That most answers take about 15 seconds
    note: 19 of 20 are much faster.
- key: speed-transfer-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An elevator is slow, and people complain. The hotel hangs a mirror next to it. The complaints stop. Which
    trick is that?
  reference_answer: It isn’t cheating, if it helps. But it doesn’t make anything faster.
  difficulty: 4
  options:
  - text: 'The same as streaming: the wait feels shorter'
    correct: true
  - text: 'The same as a shorter answer: less to do'
    note: The elevator has just as far to go.
  - text: 'The same as caching: done ahead of time'
    note: Nothing is prepared. People just have something to look at.
- key: speed-connect-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this plan doesn’t do what it promises. Fix it.
  reference_answer: Streaming makes the *waiting* shorter. The bill stays the same.
  difficulty: 3
  lines:
  - 'Goal: a smaller bill'
  - Show the words while they’re written
  - Check that the test still passes
  wrong: 1
  fix: Ask for two sentences, not ten
  decoys:
  - Show the words in bigger letters
  - Put the question before the handbook
  replies:
  - piece: Show the words in bigger letters
    note: Same tokens, same price.
  - piece: Put the question before the handbook
    note: Then the cache can’t help anymore.
---

## Seven seconds {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: inference-speed-and-cost -->
<!-- short -->

Front Desk answers well. But students tap on their phones, wait, and close the app. And at the end of the month, there’s a bill. Where do the seconds go, and where does the money go?

<!-- figure: 1 -->

### What can you do about it?
<!-- figure: 2 -->

<!-- task: time-and-money -->

### Waiting or bill?
Some changes help with one of the two, some with both. So ask first: is anybody *waiting* for it? And after each change, run your tests again. Fast and wrong is no progress.

<!-- task: wait-or-bill -->

### Tell a friend
Short answers are the best trick: faster, cheaper, and nicer to read.

## A worked example {#full-1}
<!-- locator: Full text -->

Front Desk gets 1,000 questions a day. Each request has 3,000 tokens to read: 2,800 for the rules and the handbook, 200 for the question. The answers have 300 tokens. With the made-up prices from above, \$1 and \$5 per million:

1. **Reading:** 3 million tokens a day, so \$3.
2. **Writing:** 0.3 million tokens a day, so \$1.50.
3. **Together:** \$4.50 a day.

Now the handbook comes from the cache, for a tenth of the price. 2.8 million × \$0.10 = \$0.28, plus \$0.20 for the questions. And the answers get down to 100 tokens: \$0.50. Together, that’s \$0.98 a day.

And the waiting? The answer used to take 1 + 300 ÷ 50 = 7 seconds. Now it’s 3. Nobody had to change the model for that.

## Why does writing take longer than reading? {#full-2}
<!-- locator: Full text -->

The request is there from the start, all of it. The model can work on all of its tokens **side by side**.

With the answer, that isn’t possible. The 50th token depends on the 49th, and that one has to be drawn first. So it’s one round per token.

There are tricks for that, too. A small, quick model can suggest the next few tokens, and the big one checks them in one go. If they’re right, you’ve saved rounds. If not, you carry on as usual. That’s called *speculative decoding*. Many providers do it without telling you. What’s left for you to decide is how long the answer gets.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Latency optimization](https://developers.openai.com/api/docs/guides/latency-optimization) seven ways to shorten the wait, fewer tokens first.
