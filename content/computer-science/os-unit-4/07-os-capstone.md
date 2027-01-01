---
slug: os-capstone
title: 'Capstone: Fix a chat server'
objectives:
- Which bug is the race?
- Which bug is the deadlock?
- Which bug is the blocking call?
concepts:
- os-races
- os-deadlock
- os-blocking
exercises:
- key: field-01
  concept: os-races
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Two handlers both read the same slot and both write. One message is gone. What is missing?"
  options:
  - text: "An order between the writes"
    correct: true
  - text: "A faster processor"
    note: Speed does not order the writes.
  reference_answer: "Two updates with no order lose one."
  difficulty: 3
- key: field-02
  concept: os-deadlock
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Handler A holds the file lock and wants the socket lock. Handler B holds the socket lock and wants the file lock. What is this?"
  options:
  - text: "Deadlock"
    correct: true
  - text: "A slow handler"
    note: Slow would finish. This will not.
  reference_answer: "Each holds what the other needs."
  difficulty: 3
- key: field-03
  concept: os-blocking
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A handler reads a socket and does nothing else until the read finishes. What kind of call is that?"
  options:
  - text: "Blocking"
    correct: true
  - text: "Async"
    note: Async returns and the thread does other work.
  reference_answer: "A blocking call waits."
  difficulty: 3
---

## Fix a chat server {#brief}
<!-- locator: Fix a chat server -->
<!-- concept: os-races -->
<!-- short -->

Name the race, the deadlock, and the blocking call. Say what you would change for each.

## Before you start {#read}
<!-- locator: Full text -->

A race is two writes with no order. Deadlock is a cycle of holds. A blocking call waits.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which bug would you fix first, and what would show you it was the wrong one?
