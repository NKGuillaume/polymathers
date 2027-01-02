---
slug: systems-capstone
title: 'Capstone: Design a chat app'
objectives:
- 'Capstone: Design a chat app'
- AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.
concepts:
- system-requirements
- idempotent-operations
- cache-update-strategies
- message-queues
- systems-observability
exercises:
- key: design-1-1
  concept: system-requirements
  kind: check
  dimension: application
  prompt: Which distinction matters to the sender?
  reference_answer: An offline recipient cannot confirm reading immediately.
  difficulty: 2
  format: choice
  options:
  - text: Which brand of server handled the request
    note: An offline recipient cannot confirm reading immediately.
  - text: Durably accepted versus read by the recipient
    correct: true
- key: design-1-2
  concept: system-requirements
  kind: check
  dimension: application
  prompt: How many messages per second at the peak?
  reference_answer: The average is 60 per second. Multiply by five.
  difficulty: 2
  format: numeric
  answer: 300
  tolerance: 0
- key: retry-design-1-1
  concept: system-requirements
  kind: check
  dimension: application
  prompt: Which capability is explicitly deferred?
  reference_answer: Reconnects belong in the initial design.
  difficulty: 2
  format: choice
  options:
  - text: Group conversations
    correct: true
  - text: Offline recovery
    note: Reconnects belong in the initial design.
  case_of: design-1-1
- key: retry-design-1-2
  concept: system-requirements
  kind: check
  dimension: application
  prompt: If 90 senders each send twice per minute, how many messages per minute?
  reference_answer: Multiply senders by messages per sender.
  difficulty: 2
  format: numeric
  answer: 180
  tolerance: 0
  case_of: design-1-2
- key: design-1-review
  concept: system-requirements
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which capability is explicitly deferred?
  reference_answer: Reconnects belong in the initial design.
  difficulty: 2
  format: choice
  options:
  - text: Group conversations
    correct: true
  - text: Offline recovery
    note: Reconnects belong in the initial design.
- key: design-1-limit
  concept: system-requirements
  kind: end_check
  stage: transfer
  dimension: application
  prompt: If 90 senders each send twice per minute, how many messages per minute?
  reference_answer: Multiply senders by messages per sender.
  difficulty: 3
  format: numeric
  answer: 180
  tolerance: 0
- key: design-2-1
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: A sender retries from a train tunnel. Which pair identifies one intended send?
  reference_answer: The same send can reach different machines at different times.
  difficulty: 2
  format: choice
  options:
  - text: Time received and server name
    note: The same send can reach different machines at different times.
  - text: Sender ID and stable client message ID
    correct: true
- key: commit-order
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Order the first successful send, starting at the client.
  reference_answer: Confirm only after the record and its pending delivery are committed.
  difficulty: 2
  format: order
  items:
  - Send text with a stable operation ID
  - Verify sender membership for this request
  - Commit message and pending delivery together
  - Return the stored message ID
- key: design-2-2
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: A key is reused with different message text. How should the service respond?
  reference_answer: A retry may repeat the same intent only.
  difficulty: 2
  format: choice
  options:
  - text: Reject the conflict
    correct: true
  - text: Overwrite the first message
    note: A retry may repeat the same intent only.
- key: retry-design-2-1
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: A sender taps send twice intentionally with identical text. How many operation IDs?
  reference_answer: These are distinct intentions.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
  case_of: design-2-1
- key: retry-commit-order
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Which step must precede a success reply?
  reference_answer: A read receipt may come much later.
  difficulty: 2
  format: choice
  options:
  - text: Commit the accepted message
    correct: true
  - text: Send a read receipt
    note: A read receipt may come much later.
  case_of: commit-order
- key: retry-design-2-2
  concept: idempotent-operations
  kind: check
  dimension: application
  prompt: Four retries reuse the original ID after a successful commit. Count additional message records.
  reference_answer: The committed record already exists.
  difficulty: 2
  format: numeric
  answer: 0
  tolerance: 0
  case_of: design-2-2
- key: design-2-review
  concept: idempotent-operations
  kind: end_check
  stage: apply
  dimension: application
  prompt: A sender taps send twice intentionally with identical text. How many operation IDs?
  reference_answer: These are distinct intentions.
  difficulty: 2
  format: numeric
  answer: 2
  tolerance: 0
- key: design-2-limit
  concept: idempotent-operations
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Four retries reuse the original ID after a successful commit. Count additional message records.
  reference_answer: The committed record already exists.
  difficulty: 3
  format: numeric
  answer: 0
  tolerance: 0
- key: design-3-1
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: When can the service say sent under the contract?
  reference_answer: Crash survival requires persistence.
  difficulty: 2
  format: choice
  options:
  - text: As soon as the worker buffers the message
    note: Crash survival requires persistence.
  - text: After a durable commit
    correct: true
- key: design-3-2
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: How much sequential latency in ms do the permission check and durable write cost together?
  reference_answer: Four plus eighteen gives twenty-two.
  difficulty: 2
  format: numeric
  answer: 22
  tolerance: 0
- key: design-3-3
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Defend the cost of this design.
  reference_answer: A durable commit costs time but survives the worker crash.
  difficulty: 2
  format: choice
  options:
  - text: Accept additional latency to prevent loss after acknowledgement
    correct: true
  - text: Claim a memory buffer offers identical recovery
    note: A durable commit costs time but survives the worker crash.
- key: retry-design-3-1
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Which failure tests the promise?
  reference_answer: A replacement tests persistence.
  difficulty: 2
  format: choice
  options:
  - text: Refresh while the worker stays online
    note: A replacement tests persistence.
  - text: Kill the worker after success and read from a replacement
    correct: true
  case_of: design-3-1
- key: retry-design-3-2
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Validation takes 7 ms and commit takes 20 more. Total ms?
  reference_answer: Sum the sequential stages.
  difficulty: 2
  format: numeric
  answer: 27
  tolerance: 0
  case_of: design-3-2
- key: retry-design-3-3
  concept: cache-update-strategies
  kind: check
  dimension: application
  prompt: Which faster alternative changes the promise?
  reference_answer: The early response can precede a loss.
  difficulty: 2
  format: choice
  options:
  - text: Confirm before persistence
    correct: true
  - text: Confirm once the durable copy exists
    note: The early response can precede a loss.
  case_of: design-3-3
- key: design-3-review
  concept: cache-update-strategies
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which failure tests the promise?
  reference_answer: A replacement tests persistence.
  difficulty: 2
  format: choice
  options:
  - text: Refresh while the worker stays online
    note: A replacement tests persistence.
  - text: Kill the worker after success and read from a replacement
    correct: true
- key: design-3-limit
  concept: cache-update-strategies
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Which faster alternative changes the promise?
  reference_answer: The early response can precede a loss.
  difficulty: 3
  format: choice
  options:
  - text: Confirm before persistence
    correct: true
  - text: Confirm once the durable copy exists
    note: The early response can precede a loss.
- key: design-4-1
  concept: message-queues
  kind: check
  dimension: application
  prompt: What does asynchronous delivery buy and cost?
  reference_answer: Queued delivery separates acceptance from receipt.
  difficulty: 2
  format: choice
  options:
  - text: Senders can finish while recipients are offline, but delivery can lag
    correct: true
  - text: It makes all messages instantly visible everywhere
    note: Queued delivery separates acceptance from receipt.
- key: design-4-2
  concept: message-queues
  kind: check
  dimension: application
  prompt: A minute brings 300 messages per second and workers complete 250 per second. New pending deliveries
    after that minute?
  reference_answer: Fifty per second accumulate for sixty seconds.
  difficulty: 2
  format: numeric
  answer: 3000
  tolerance: 0
- key: design-4-3
  concept: message-queues
  kind: check
  dimension: application
  prompt: If a worker crashes between delivery and acknowledgement, what should the receiver do?
  reference_answer: The same work can be retried.
  difficulty: 2
  format: choice
  options:
  - text: Show every repeated delivery as new
    note: The same work can be retried.
  - text: Collapse duplicates by message ID
    correct: true
- key: retry-design-4-1
  concept: message-queues
  kind: check
  dimension: application
  prompt: Which promise must wait for recipient contact?
  reference_answer: Only the recipient can confirm reading.
  difficulty: 2
  format: choice
  options:
  - text: A read receipt
    correct: true
  - text: Storage confirmation
    note: Only the recipient can confirm reading.
  case_of: design-4-1
- key: retry-design-4-2
  concept: message-queues
  kind: check
  dimension: application
  prompt: A backlog of 900 drains at 30 per second with no arrivals. Seconds until empty?
  reference_answer: Divide backlog by throughput.
  difficulty: 2
  format: numeric
  answer: 30
  tolerance: 0
  case_of: design-4-2
- key: retry-design-4-3
  concept: message-queues
  kind: check
  dimension: application
  prompt: A recipient has confirmed sequence 21. Which number comes next in an unbroken sequence?
  reference_answer: Resume immediately after the saved position.
  difficulty: 2
  format: numeric
  answer: 22
  tolerance: 0
  case_of: design-4-3
- key: design-4-review
  concept: message-queues
  kind: end_check
  stage: apply
  dimension: application
  prompt: Which promise must wait for recipient contact?
  reference_answer: Only the recipient can confirm reading.
  difficulty: 2
  format: choice
  options:
  - text: A read receipt
    correct: true
  - text: Storage confirmation
    note: Only the recipient can confirm reading.
- key: design-4-limit
  concept: message-queues
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A recipient has confirmed sequence 21. Which number comes next in an unbroken sequence?
  reference_answer: Resume immediately after the saved position.
  difficulty: 3
  format: numeric
  answer: 22
  tolerance: 0
- key: design-5-1
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which result rejects the design even when the service reports zero errors?
  reference_answer: Duplicate display violates the retry promise.
  difficulty: 2
  format: choice
  options:
  - text: One later delivery after reconnect
    note: Duplicate display violates the retry promise.
  - text: Two visible copies of a single accepted message
    correct: true
- key: design-5-2
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which measurements distinguish slow acceptance from slow delivery?
  reference_answer: The two metrics isolate different stages.
  difficulty: 2
  format: choice
  options:
  - text: Commit latency and age of the oldest pending delivery
    correct: true
  - text: Total user count only
    note: The two metrics isolate different stages.
- key: retry-design-5-1
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Two copies appear for one operation. How many extra copies?
  reference_answer: Exactly one was intended.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
  case_of: design-5-1
- key: retry-design-5-2
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which field can connect retry logs without exposing private text?
  reference_answer: An identifier is enough for correlation.
  difficulty: 2
  format: choice
  options:
  - text: The full chat transcript
    note: An identifier is enough for correlation.
  - text: An opaque operation ID
    correct: true
  case_of: design-5-2
- key: design-5-review
  concept: systems-observability
  kind: end_check
  stage: apply
  dimension: application
  prompt: Two copies appear for one operation. How many extra copies?
  reference_answer: Exactly one was intended.
  difficulty: 2
  format: numeric
  answer: 1
  tolerance: 0
- key: design-5-limit
  concept: systems-observability
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Which field can connect retry logs without exposing private text?
  reference_answer: An identifier is enough for correlation.
  difficulty: 3
  format: choice
  options:
  - text: The full chat transcript
    note: An identifier is enough for correlation.
  - text: An opaque operation ID
    correct: true
- key: signoff
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Which handoff keeps final responsibility with a person and avoids exposing private data?
  reference_answer: AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.
  difficulty: 2
  format: blanks
  text: AI drafts {{synthetic tests}}. I check {{edge cases}}. {{The responsible engineer}} signs off.
  decoys:
  - real customer exports
  - The generator
  replies:
  - piece: real customer exports
    note: Invent inputs with the same shape.
  - piece: The generator
    note: Independent approval requires a responsible human.
- key: handoff
  concept: systems-observability
  kind: check
  dimension: application
  prompt: Who approves an unverified result?
  reference_answer: Generation is not an independent check.
  difficulty: 2
  format: choice
  options:
  - text: Nobody until a human checks it
    correct: true
  - text: The tool that generated it
    note: Generation is not an independent check.
  case_of: signoff
---

## Minutes 0 to 10. Set the contract {#design-1}
<!-- locator: Minutes 0 to 10. Set the contract -->
<!-- concept: system-requirements -->
<!-- short -->

Sketch private one-to-one text chat on paper. Devices disconnect and reconnect. A sent message must survive a worker crash. Delivery may wait for the recipient to reconnect. Scope out group chat and media. Assume 600 active senders, one message per sender every 10 seconds on average and a fivefold peak.

<!-- task: design-1-1 -->

<!-- task: design-1-2 -->

## Minutes 10 to 20. Draw the write path {#design-2}
<!-- locator: Minutes 10 to 20. Draw the write path -->
<!-- concept: idempotent-operations -->
<!-- short -->

Draw sender, service, message store, delivery worker and receiver. Label the acknowledgement and choose identifiers. A timeout may hide a successful storage commit. Require a conversation membership check before accepting any message.

<!-- task: design-2-1 -->

<!-- task: commit-order -->

<!-- task: design-2-2 -->

## Minutes 20 to 30. Defend the first trade-off {#design-3}
<!-- locator: Minutes 20 to 30. Defend the first trade-off -->
<!-- concept: cache-update-strategies -->
<!-- short -->

Compare immediate acknowledgement in worker memory with confirmation after a durable store commit. Label the failure window on your sketch. The store adds 18 ms after the 4 ms permission check.

<!-- task: design-3-1 -->

<!-- task: design-3-2 -->

<!-- task: design-3-3 -->

## Minutes 30 to 40. Defend the second trade-off {#design-4}
<!-- locator: Minutes 30 to 40. Defend the second trade-off -->
<!-- concept: message-queues -->
<!-- short -->

Compare waiting for a live recipient with asynchronous delivery. Store a pending delivery in the same transaction as the message. A worker picks it up later. Reconnecting recipients fetch messages after their last confirmed conversation sequence number.

<!-- task: design-4-1 -->

<!-- task: design-4-2 -->

<!-- task: design-4-3 -->

## Minutes 40 to 45. Challenge the design {#design-5}
<!-- locator: Minutes 40 to 45. Challenge the design -->
<!-- concept: systems-observability -->
<!-- short -->

Present the two trade-offs aloud. Disconnect the receiver, retry the same send, replace the worker and reconnect. Name evidence that would make you reject the design. Decide what an AI can test safely and who approves the result.

<!-- task: design-5-1 -->

<!-- task: design-5-2 -->

## Who signs off? {#responsibility}
<!-- locator: Who signs off? -->
<!-- concept: systems-observability -->
<!-- short -->

Replay a send that succeeded just before a timeout. Draw the message history that both devices should see after reconnecting. What observation would contradict your delivery guarantee?

<!-- task: signoff -->

## Capstone: Design a chat app {#read}
<!-- locator: Full text -->

Sketch private one-to-one text chat on paper. Devices disconnect and reconnect. A sent message must survive a worker crash. Delivery may wait for the recipient to reconnect. Scope out group chat and media. Assume 600 active senders, one message per sender every 10 seconds on average and a fivefold peak.

Draw sender, service, message store, delivery worker and receiver. Label the acknowledgement and choose identifiers. A timeout may hide a successful storage commit. Require a conversation membership check before accepting any message.

Compare immediate acknowledgement in worker memory with confirmation after a durable store commit. Label the failure window on your sketch. The store adds 18 ms after the 4 ms permission check.

Compare waiting for a live recipient with asynchronous delivery. Store a pending delivery in the same transaction as the message. A worker picks it up later. Reconnecting recipients fetch messages after their last confirmed conversation sequence number.

Present the two trade-offs aloud. Disconnect the receiver, retry the same send, replace the worker and reconnect. Name evidence that would make you reject the design. Decide what an AI can test safely and who approves the result.

AI drafts synthetic tests. I verify the edge cases. The responsible engineer signs off.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
