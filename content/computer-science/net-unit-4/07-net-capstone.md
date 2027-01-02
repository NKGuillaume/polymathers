---
slug: net-capstone
title: "Capstone: Trace a page load"
objectives:
- Where does the time go?
- Which three fixes match the waits?
concepts:
- net-slow
- net-dns-cache
- net-http-cache
exercises:
- key: field-01
  concept: net-slow
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A page load spends 2 seconds on the name lookup and almost nothing on the server. Where does the time go?"
  options:
  - text: "The name lookup"
    correct: true
  - text: "The server"
    note: The server took almost nothing.
  reference_answer: "Time the hops. The slow one is the wait."
  difficulty: 3
- key: field-02
  concept: net-dns-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Half the visitors still reach the old server an hour after a move. What are they using?"
  options:
  - text: "A cached answer that has not expired"
    correct: true
  - text: "The new record"
    note: The new record would reach the new server.
  reference_answer: "A cache lives until it expires."
  difficulty: 3
- key: field-03
  concept: net-http-cache
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A typo was fixed an hour ago and some visitors still see it. What would you shorten?"
  options:
  - text: "How long the cached copy stays fresh"
    correct: true
  - text: "The server's processor"
    note: The server already has the fix.
  reference_answer: "A cached response is reused until it is stale."
  difficulty: 3
---

## Trace a page load {#brief}
<!-- locator: Trace a page load -->
<!-- concept: net-slow -->
<!-- short -->

Say where the time goes, then name three fixes that match the waits.

## Before you start {#read}
<!-- locator: Full text -->

Time each hop. A cache lives until it expires. A cached page lives until it is stale.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which fix would you try first, and what result would show it was the wrong one?
