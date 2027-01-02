---
slug: hcw-checkpoint-4
title: 'Checkpoint: A music player'
objectives:
- Can you use the unit without the lesson name?
concepts:
- hcw-compiling
- hcw-linking
- hcw-call-stack
- hcw-heap
- hcw-pointers
- hcw-recursion-loop
- hcw-buffer
- hcw-symbols
- hcw-leak
exercises:
- key: field-01
  concept: hcw-compiling
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "You change a playlist rule and run it immediately, with no separate build. What kind of translation is that?"
  options:
  - text: "Interpreted"
    correct: true
  - text: "Compiled"
    note: "An interpreter translates as it runs."
  reference_answer: "Interpreted"
  difficulty: 2
- key: field-02
  concept: hcw-linking
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Playback calls a decoder that no step ever joined to the program. Which step was skipped?"
  options:
  - text: "Linking"
    correct: true
  - text: "Loading"
    note: "Linking joins the pieces."
  reference_answer: "Linking"
  difficulty: 2
- key: field-03
  concept: hcw-call-stack
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "Play calls decode, decode calls read. How many frames?"
  options:
  - text: "3"
    correct: true
  - text: "1"
    note: "One frame per call."
  reference_answer: "3"
  difficulty: 2
- key: field-04
  concept: hcw-heap
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "A title is built inside a helper and the caller still needs it afterward. Which store?"
  options:
  - text: "The heap"
    correct: true
  - text: "The stack"
    note: "The heap outlives the call."
  reference_answer: "The heap"
  difficulty: 2
- key: field-05
  concept: hcw-pointers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: "The sample block is released and a later line still reads that address. What can come back?"
  options:
  - text: "Whatever is there now"
    correct: true
  - text: "The old samples, guaranteed"
    note: "Freed is not yours."
  reference_answer: "Whatever is there now"
  difficulty: 2
- key: field-06
  concept: hcw-recursion-loop
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A playlist may contain playlists. A helper that calls itself for each inner one is 30 levels deep, and
    each level needs 200 bytes. How many bytes of stack are in use?
  reference_answer: 'All 30 are waiting for the one below: 30 × 200.'
  difficulty: 2
  answer: 6000
  tolerance: 0
  unit: bytes
- key: field-07
  concept: hcw-buffer
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A song file says its artist name is 300 letters long. The player has reserved 64 places and copies all
    300. What should it have done?
  reference_answer: Never let the sender decide how much is written.
  difficulty: 2
  options:
  - text: Compared the length with 64 first
    correct: true
  - text: Reserved more places, such as 256
    note: The next file says 1,000.
  - text: Trusted the file, since it plays
    note: The length comes from whoever made the file.
- key: field-08
  concept: hcw-symbols
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The build of the player ends with “multiple definition of `volume`”. A teammate had put the whole function
    into a header that two source files include. Where does it belong?
  reference_answer: Written once, announced wherever it’s needed.
  difficulty: 2
  options:
  - text: In one source file, announced in the header
    correct: true
  - text: In both source files, without the header
    note: Then it’s there twice all the same.
  - text: In the header, under another name
    note: Both files would still bring a copy each.
- key: field-09
  concept: hcw-leak
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each song played leaves a 3 MB cover picture in memory. The phone can spare 900 MB. A song lasts 4 minutes.
    After how many hours of music is it full?
  reference_answer: 900 ÷ 3 = 300 songs, 300 × 4 = 1,200 minutes, and that’s 20 hours.
  difficulty: 3
  answer: 20
  tolerance: 0
  unit: hours
---

## A music player {#brief}
<!-- locator: A music player -->
<!-- concept: hcw-compiling -->
<!-- short -->

**A music player**

Use the unit without the lesson names. For each miss, name the assumption you would check first.

## Before you start {#read}
<!-- locator: Full text -->

Use only what you learned in this unit. Check a small case before committing.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

Which question would you hand to an AI, and which check would you keep?
