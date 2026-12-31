---
slug: what-connects
title: What connects
objectives:
  - Turn a clash into a line between two exams
concepts: [clash-map]
exercises:
  - key: exams
    concept: clash-map
    kind: check
    dimension: application
    format: link
    prompt: Ana takes Math and Physics. Ben takes Physics and Art. Cam takes Music. Link every two exams that cannot be at the same time.
    items: [Math, Physics, Art, Music]
    links: [[Math, Physics], [Physics, Art]]
    replies:
      - { piece: Math, to: Art, note: "Nobody takes both Math and Art." }
      - { piece: Art, to: Physics, note: "Ben takes both Physics and Art." }
    reference_answer: A line means that one person takes both.
    difficulty: 1
  - key: rooms
    concept: clash-map
    kind: end_check
    stage: apply
    dimension: application
    format: link
    prompt: The choir and the band share a drummer. The band and the play share a stage. Link every two groups that cannot meet at the same time.
    items: [The choir, The band, The play]
    links: [[The choir, The band], [The band, The play]]
    reference_answer: The choir and the play share nothing.
    difficulty: 1
---

## What connects {#clash}
<!-- locator: Idea 1 -->
<!-- concept: clash-map -->
<!-- short -->

Draw a dot for each exam. A line joins two exams that share a student.

<!-- task: exams -->

## Why a map helps {#full}
<!-- locator: Full text -->

Two exams without a line can share an hour.
