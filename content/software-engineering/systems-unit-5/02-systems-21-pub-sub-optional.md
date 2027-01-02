---
slug: systems-21-pub-sub-optional
title: Pub/sub (optional)
objectives:
- Billing and analytics both need every order event. Should they compete on one subscription?
- A slow analytics subscriber falls behind. What allows billing to continue?
concepts:
- systems-pub-sub
exercises:
- key: trace
  concept: systems-pub-sub
  kind: check
  dimension: application
  format: order
  prompt: Order the steps to trace this case. Publish an order event.
  items:
  - Publish an order event
  - Deliver a copy to each subscription
  - Track each acknowledgement separately
  reference_answer: Publish an order event → Deliver a copy to each subscription → Track each acknowledgement
    separately
  difficulty: 2
- key: measure
  concept: systems-pub-sub
  kind: check
  dimension: application
  format: numeric
  prompt: Three subscriptions each receive 17 events exactly once. Total deliveries?
  answer: 51
  tolerance: 0
  reference_answer: Multiply events by subscriptions.
  difficulty: 2
- key: repair
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: A single shared work list can give an event to only one audience.
  difficulty: 2
  format: fix
  lines:
  - Add one competing worker for each independent audience
  - A publisher emits an event to a topic
  - Workers on the same subscription can share its work while another subscription progresses independently
  wrong: 0
  fix: Create separate subscriptions for independent audiences
  decoys:
  - Share a single subscription across all audiences
  replies:
  - piece: Share a single subscription across all audiences
    note: A single shared work list can give an event to only one audience. Competing consumers divide
      work within a subscription. A second audience requires its own delivery position.
- key: decision
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: A slow analytics subscriber falls behind. What allows billing to continue?
  reference_answer: One subscriber need not wait for another.
  difficulty: 2
  format: blanks
  text: My decision is {{Independent acknowledgement positions}}.
  decoys:
  - One shared acknowledgement for both
  replies:
  - piece: One shared acknowledgement for both
    note: One subscriber need not wait for another.
- key: new-case
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: Two subscriptions have four workers each. Ten events arrive once per subscription. Total deliveries?
  reference_answer: The worker count affects sharing within each group.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
- key: another-trace
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: Billing and analytics both need every order event. Should they compete on one subscription?
  reference_answer: Competing consumers divide deliveries instead of broadcasting them.
  difficulty: 2
  format: choice
  options:
  - text: Give each a separate subscription
    correct: true
  - text: Let one consumer take each event
    note: Competing consumers divide deliveries instead of broadcasting them.
  case_of: trace
- key: another-measure
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: Eight subscribers with independent subscriptions each receive five events once. Deliveries?
  reference_answer: Every event reaches eight subscribers.
  difficulty: 2
  format: numeric
  answer: 40
  tolerance: 0
  case_of: measure
- key: another-repair
  kind: check
  case_of: repair
  format: numeric
  concept: systems-pub-sub
  prompt: Four independent subscriptions each receive every one of seven events once. How many deliveries
    occur in total?
  answer: 28
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Each subscription receives its own seven.
- key: another-decision
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: Three subscriptions each receive 17 events exactly once. Total deliveries?
  reference_answer: Multiply events by subscriptions.
  difficulty: 2
  format: numeric
  answer: 51
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-pub-sub
  kind: check
  dimension: application
  prompt: A topic has five subscriptions. Two subscribe only after the first four events and receive no
    history. Ten events are published. Total deliveries without retries?
  reference_answer: Three get ten and two get six.
  difficulty: 3
  format: numeric
  answer: 42
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-pub-sub
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Eight subscribers with independent subscriptions each receive five events once. Deliveries?
  reference_answer: Every event reaches eight subscribers.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{40}}
- key: reason
  concept: systems-pub-sub
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A slow analytics subscriber falls behind. What allows billing to continue?
  reference_answer: One subscriber need not wait for another.
  difficulty: 3
  format: choice
  options:
  - text: Independent acknowledgement positions
    correct: true
  - text: One shared acknowledgement for both
    note: One subscriber need not wait for another.
- key: elsewhere
  concept: systems-pub-sub
  kind: end_check
  stage: transfer
  dimension: application
  prompt: A topic has five subscriptions. Two subscribe only after the first four events and receive no
    history. Ten events are published. Total deliveries without retries?
  reference_answer: Three get ten and two get six.
  difficulty: 3
  format: numeric
  answer: 42
  tolerance: 0
- key: first
  concept: systems-pub-sub
  kind: end_check
  stage: apply
  dimension: application
  prompt: Billing and analytics both need every order event. Should they compete on one subscription?
  reference_answer: Competing consumers divide deliveries instead of broadcasting them.
  difficulty: 2
  format: choice
  options:
  - text: Give each a separate subscription
    correct: true
  - text: Let one consumer take each event
    note: Competing consumers divide deliveries instead of broadcasting them.
- key: sequence
  concept: systems-pub-sub
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Publish an order event
  - Deliver a copy to each subscription
  - Track each acknowledgement separately
  reference_answer: Publish an order event → Deliver a copy to each subscription → Track each acknowledgement
    separately
  difficulty: 2
  stage: apply
---

## Pub/sub (optional) {#prediction}
<!-- locator: Pub/sub (optional) -->
<!-- concept: systems-pub-sub -->
<!-- short -->

<!-- figure: 1 -->

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-pub-sub -->
<!-- short -->

A publisher emits an event to a topic. Each subscription receives its own delivery. Workers on the same subscription can share its work while another subscription progresses independently.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-pub-sub -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Create separate subscriptions for independent audiences. A single shared work list can give an event to only one audience.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Which audience should retry if only analytics fails?

## Pub/sub (optional) {#read}
<!-- locator: Full text -->

**Billing and analytics both need every order event. Should they compete on one subscription?** Competing consumers divide deliveries instead of broadcasting them.

A publisher emits an event to a topic. Each subscription receives its own delivery. Workers on the same subscription can share its work while another subscription progresses independently.

1. Publish an order event
2. Deliver a copy to each subscription
3. Track each acknowledgement separately

**Three subscriptions each receive 17 events exactly once. Total deliveries?** Multiply events by subscriptions.

Create separate subscriptions for independent audiences. A single shared work list can give an event to only one audience.

**A slow analytics subscriber falls behind. What allows billing to continue?** One subscriber need not wait for another.

### Compare the outcomes
Billing and analytics each need every event. Trace one event with different subscription arrangements.

1. One shared queue → Billing wins → Analytics misses
2. Two subscriptions → Both get a copy → Both process
3. Billing scales → Two workers → One billing job

**Watch for this mistake.** Competing consumers divide work within a subscription. A second audience requires its own delivery position.

**Think back.** Which audience should retry if only analytics fails?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
