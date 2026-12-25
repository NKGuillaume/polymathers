---
slug: fast-safe-and-learning
title: Fast, safe and still learning
objectives:
- Calculate the time and cost of a reply, and see what moves them
- Place checks, records and feedback around a model
concepts:
- inference-speed-and-cost
- guardrails-and-feedback
exercises:
- key: inference-speed-and-cost-recall-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does batching usually improve?
  options:
  - text: The throughput for all users together
    correct: true
  - text: The quality of each single answer
    note: The same model computes the same kind of answer.
  - text: The waiting time of a lone user
    note: A single user may even wait longer.
  reference_answer: The hardware is better used when it works on many requests at once.
  difficulty: 1
- key: inference-speed-and-cost-recall-2
  concept: inference-speed-and-cost
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a key-value cache keep?
  options:
  - text: Attention results for earlier tokens
    correct: true
  - text: Finished answers to common questions
    note: That is a cache of answers, which is another idea.
  - text: Passwords and settings of each user
    note: The keys here belong to attention, not to accounts.
  reference_answer: Without it, each new token would mean computing all earlier ones again.
  difficulty: 1
- key: inference-speed-and-cost-apply-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A reply starts after 0.4 seconds and then takes 0.03 seconds for each token. It has 250 tokens. About
    how many seconds does it take in all?
  answer: 7.9
  tolerance: 0.05
  unit: seconds
  reference_answer: $0.4 + 250 \times 0.03 = 7.9$. Nearly all of the time is writing, so a shorter reply helps most.
  difficulty: 2
- key: guardrails-and-feedback-recall-1
  concept: guardrails-and-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is implicit feedback?
  options:
  - text: What users do, such as rewriting a draft
    correct: true
  - text: A star rating that users give in silence
    note: A rating is explicit, whether they speak or not.
  - text: A judge model's score for an answer
    note: This does not come from a user at all.
  reference_answer: Nobody was asked for an opinion, but the action says something.
  difficulty: 1
- key: guardrails-and-feedback-recall-2
  concept: guardrails-and-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should happen to failures seen in real use?
  options:
  - text: They become new cases in the evaluation set
    correct: true
  - text: They are deleted, so that logs stay tidy
    note: Then the same failure can come back unnoticed.
  - text: They are all added to the system prompt
    note: The prompt would grow without end, and nothing would be tested.
  reference_answer: Then each later version is tested against them.
  difficulty: 1
- key: guardrails-and-feedback-apply-1
  concept: guardrails-and-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A guardrail blocks 40 of 1,000 replies. People check these 40 and find that 30 were harmless. What is
    the most sensible next step?
  options:
  - text: Make it more precise, and check what it lets through
    correct: true
  - text: Remove it, since most of its alarms were false
    note: Ten bad replies were stopped. That may be worth much.
  - text: Keep it as it is, since only 4% are blocked
    note: Three quarters of its alarms were wrong. Users lose 30 good replies.
  reference_answer: Its precision is $10/40 = 25\%$. Its misses are still unknown, so look at both kinds of error.
  difficulty: 2
- key: inference-speed-and-cost-connect-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A team wants replies to appear word by word, and also wants to check every reply before the user sees
    it. What is the honest answer?
  options:
  - text: The two aims conflict, so they need a compromise
    correct: true
  - text: Both are easy, since streaming makes checks faster
    note: Streaming shows words early. The check needs the text first.
  - text: Neither is needed when the model is large enough
    note: Large models make mistakes too, and users still wait.
  reference_answer: One compromise is to check and release a sentence at a time. Another is to stream only in low-risk
    cases.
  difficulty: 3
- key: inference-speed-and-cost-do-1
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: sort
  prompt: Which wait does it mainly make longer?
  groups:
    Until the first token:
    - The prompt has 50 more pages
    - The request waits in a queue
    After the first token:
    - The answer has 900 tokens instead of 100
    - The model adds a long explanation at the end
  reference_answer: Reading comes before the first token, and writing comes after it.
  difficulty: 2
- key: inference-speed-and-cost-do-2
  concept: inference-speed-and-cost
  kind: check
  dimension: application
  format: blanks
  prompt: A thousand input tokens cost 1 cent, and a thousand output tokens cost 4 cents. A request has 3,000 input
    and 500 output tokens.
  text: The input costs {{3}} cents, and the output costs {{2}} cents. Halving the output would save {{1}} cent.
  decoys:
  - '12'
  - '4'
  - '0.5'
  reference_answer: The output is one seventh of the tokens but two fifths of the cost.
  difficulty: 2
- key: inference-speed-and-cost-solve-3
  concept: inference-speed-and-cost
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A server can reuse its work for the part at the start of a prompt that is the same as last time. The rules
    and the examples never change. Find the line that prevents this, and fix it.
  code: true
  lines:
  - 'def build_prompt(rules, examples, clock, question):'
  - '    parts = [clock, rules, examples, question]'
  - '    return "\n".join(parts)'
  wrong: 1
  fix: '    parts = [rules, examples, clock, question]'
  decoys:
  - '    parts = [rules, clock, examples, question]'
  - '    parts = [question, rules, examples, clock]'
  reference_answer: Put what never changes first. The reuse ends at the first difference.
  difficulty: 3
- key: guardrails-and-feedback-do-1
  concept: guardrails-and-feedback
  kind: check
  dimension: application
  format: order
  prompt: Follow one request through the system, in order.
  items:
  - Check the request and remove private data
  - Fetch the facts for the context
  - Let the model write a draft
  - Check the draft for format and safety
  - Show the reply to the user
  - Record how the user reacts
  reference_answer: Checks stand on both sides of the model, and the reaction feeds the next version.
  difficulty: 2
- key: guardrails-and-feedback-do-2
  concept: guardrails-and-feedback
  kind: check
  dimension: application
  format: sort
  prompt: Which kind of feedback is it?
  groups:
    Explicit:
    - A click on thumbs down
    - A rating of 2 out of 5
    Implicit:
    - The user rewrites half of the draft
    - The user asks the same thing again in other words
  reference_answer: Explicit feedback is clear but rare. Implicit feedback is common but has to be interpreted.
  difficulty: 2
- key: guardrails-and-feedback-solve-3
  concept: guardrails-and-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: No unsafe draft may reach the user. After some failed tries, a person takes over. Find the wrong line
    and fix it.
  code: true
  lines:
  - 'def reply(question, model, is_safe, tries=2):'
  - '    for n in range(tries):'
  - '        draft = model(question)'
  - '        return draft'
  - '    return "A person will answer you."'
  wrong: 3
  fix: '        if is_safe(draft): return draft'
  decoys:
  - '        if is_safe(question): return draft'
  - '        if not is_safe(draft): return draft'
  reference_answer: Check what the model wrote, not only what the user asked. A harmless question can get a harmful
    answer.
  difficulty: 3
- key: inference-speed-and-cost-distinguish-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Alone, a user gets 50 tokens per second. In a batch of 8, each user gets 20 tokens per second. Every reply
    has 100 tokens. Ignore the wait for the first token.
  text: In the batch, one reply takes {{5}} seconds. The throughput of the server is {{160}} tokens per second, against
    {{50}} with a single user.
  decoys:
  - '2'
  - '20'
  - '400'
  replies:
  - piece: '2'
    gap: 1
    note: That is 100 tokens at 50 per second, the time for a user who is alone.
  - piece: '20'
    gap: 2
    note: 20 is the speed for one user. Throughput counts all 8 together.
  - piece: '400'
    gap: 2
    note: 400 assumes that each of the 8 still gets 50 tokens per second.
  - piece: '20'
    gap: 3
    note: A single user gets 50 per second.
  reference_answer: Each user waits longer, 5 seconds instead of 2, while the server writes 160 tokens per second instead
    of 50. Speed for one and throughput for all are different measures.
  difficulty: 3
- key: inference-speed-and-cost-transfer-1
  concept: inference-speed-and-cost
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A help desk sends 1,000 tasks to a small model at 1 cent each, and it solves 600. The other 400 then go to
    a large model at 5 cents each, which solves all of them. How many cents does one solved task cost on average?
  answer: 3
  tolerance: 0
  unit: cents
  reference_answer: '1,000 x 1 + 400 x 5 = 3,000 cents for 1,000 solved tasks: 3 cents each. The failed tries count too.'
  difficulty: 3
- key: guardrails-and-feedback-distinguish-1
  concept: guardrails-and-feedback
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Name what each part of a ticket system's assistant is.
  text: 'A check stops a reply that holds a card number: a {{guardrail}}. A chart shows the cost per day going up: {{monitoring}}.
    Users often ask the same thing again in new words: {{implicit}} feedback. A user clicks "this was wrong": {{explicit}}
    feedback.'
  decoys:
  - batching
  - cache
  replies:
  - piece: monitoring
    gap: 1
    note: Monitoring records what happened. This check prevents the reply from going out.
  - piece: guardrail
    gap: 2
    note: A chart stops nothing. It shows what is going on.
  - piece: explicit
    gap: 3
    note: The users did not give a verdict. You read it from what they did.
  - piece: implicit
    gap: 4
    note: Here the user states a verdict on purpose.
  reference_answer: A guardrail acts before harm is done. Monitoring records how the system runs. Feedback comes from
    what users say or do.
  difficulty: 3
- key: guardrails-and-feedback-transfer-1
  concept: guardrails-and-feedback
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A bus company tests the filter on its chat assistant. Each case is (bad, blocked). The function must count
    the bad replies that got through and the good replies that were blocked. Find the wrong line and fix it.
  code: true
  lines:
  - 'def errors(cases):'
  - '    miss = sum(1 for bad, blocked in cases'
  - '               if bad and not blocked)'
  - '    false = sum(1 for bad, blocked in cases'
  - '                if bad and blocked)'
  - '    return miss, false'
  wrong: 4
  fix: '                if not bad and blocked)'
  decoys:
  - '                if not bad and not blocked)'
  - '                if bad or blocked)'
  replies:
  - piece: '                if not bad and not blocked)'
    note: These are good replies that got through, which is no error.
  - piece: '                if bad or blocked)'
    note: This also counts misses and rightly blocked bad replies.
  reference_answer: A guardrail fails in two ways. A miss is bad and not blocked, and a false alarm is not bad but blocked.
  difficulty: 3
---

## The bus or the taxi {#inference-speed-and-cost}
<!-- locator: Idea 1 -->
<!-- concept: inference-speed-and-cost -->
<!-- level: beginner -->

A taxi leaves at once and carries one person. A bus waits for others, but it moves fifty people with one driver. For a single person, the taxi is quicker. For a town, the bus is cheaper.

A computer that runs a model faces the same choice. It can serve you alone, or put you in a group with others.

There are two waits. First you wait for the bus to come: the time until the first word appears. Then you ride: the words come one by one. The longer the answer, the longer the ride.

<!-- level: intermediate -->

**Inference** means running a trained model. It has two phases: reading the prompt (**prefill**) and writing the reply token by token (**decode**).

- **Time to first token**: how long until something appears
- **Time per output token**: how fast it goes on
- **Throughput**: tokens per second for all users together

Total time is roughly the time to first token plus tokens times time per token: $0.5 + 300 \times 0.02 = 6.5$ seconds.

**Batching** serves many requests at once. This raises throughput, but single users may wait longer. A **key-value cache** keeps the attention results of earlier tokens, so they are not computed again. A **prompt cache** does so across requests that begin with the same text.

<!-- level: advanced -->

With simple batching, all wait for the longest reply. **Continuous batching** lets finished requests leave and new ones join after each token. The idea was described in Orca (2022).

The key-value cache takes a lot of memory, and memory often limits how many requests fit into a batch. **Quantisation** stores numbers with fewer bits. This saves memory and time, with a loss of quality that you have to measure.

The cheapest token is one never written. Shorter answers, a small model for easy requests, or no model at all may save more than any clever serving. Averages hide the slow cases, so look at high percentiles too. And count the cost for each *solved* task: a cheap model that needs three tries is not cheap.


## Rails, records and replies {#guardrails-and-feedback}
<!-- locator: Idea 2 -->
<!-- concept: guardrails-and-feedback -->
<!-- level: beginner -->

A swimming pool has rails, a lifeguard and a book for comments.

The rails stop most accidents before they happen. The lifeguard watches, since rails are not enough. The book tells the owner what guests really think, though mostly the angry ones write in it.

A system with a model needs all three. Checks before and after the model. Somebody who watches the numbers each day. And a way for users to say "this was wrong".

Then comes the step that many forget: read the book, and repair something.

<!-- level: intermediate -->

A request may pass through these stations:

1. **Input checks**: remove private data, refuse what is out of scope.
2. **Context**: fetch the facts.
3. **Model**, perhaps chosen by a **router**: small for easy requests, large for hard ones.
4. **Output checks**: format, safety, support in the sources. If one fails, try again, or hand over to a person.

**Example.** A customer writes their card number and "I was charged twice, refund me."

1. The input check replaces the card number with "[card]".
2. The context step fetches the order, which shows two charges.
3. The model drafts: "You will have your money back today."
4. The output check finds no rule that promises a refund *today*. The draft goes to a person, who corrects it.

Through **monitoring** you record inputs, outputs, versions, time, cost and failed checks.

**Feedback** is *explicit* (a thumbs down) or *implicit* (the user rewrites the draft, asks again, gives up). Failures from real use become new cases in the evaluation set.

Add stations one by one, each for a problem you have seen.

<!-- level: advanced -->

Each guardrail can fail in two ways: it lets something bad through, or it blocks something good. Measure both. Output checks also clash with streaming: if words appear as they are written, a bad sentence may be read before the check is done.

Feedback is biased. Few people click, and those who do are often annoyed or delighted. A thumbs up may mean "I like it" and not "it is correct". A system trained to please will learn to flatter. And silence is ambiguous: a user who leaves may be satisfied or fed up.

Quality can fall with no change in your code, because users ask new things or the model behind the service has changed. So run your evaluation set regularly, not only at a release.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 9 and 10, on inference optimisation and on architecture and feedback.
- [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180), Kwon and colleagues (2023): batching and the key-value cache.
- [Orca](https://www.usenix.org/conference/osdi22/presentation/yu), Yu and colleagues (2022): letting requests join and leave a running batch.
