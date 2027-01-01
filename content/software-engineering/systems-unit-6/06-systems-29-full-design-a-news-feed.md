---
slug: systems-29-full-design-a-news-feed
title: 'Full design: a news feed'
objectives:
- An author has ten million followers. What makes copying each post into every inbox expensive?
- Rarely active readers follow very popular accounts. What avoids unused inbox copies?
concepts:
- timeline-rules
exercises:
- key: trace
  concept: timeline-rules
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Read the prepared inbox
  - Merge recent posts from popular sources
  - Sort by timestamp and ID and return a page
  reference_answer: Read the prepared inbox → Merge recent posts from popular sources → Sort by timestamp
    and ID and return a page
  difficulty: 2
- key: measure
  concept: timeline-rules
  kind: check
  dimension: application
  format: numeric
  prompt: An author has 800 followers and publishes 6 posts. Inbox writes under full fan-out?
  answer: 4800
  tolerance: 0
  reference_answer: Each post produces 800 copies.
  difficulty: 2
- key: repair
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Equal timestamps need a stable tie-break to avoid skipped posts.
  difficulty: 2
  format: fix
  lines:
  - Fan-out on write prepares timelines when authors publish
  - A hybrid can precompute ordinary feeds and merge popular accounts on demand using a stable time and ID
    order
  - Use only a timestamp as the cursor despite ties
  wrong: 2
  fix: Use timestamp and a unique post ID together
  decoys:
  - Drop posts with duplicate timestamps
  replies:
  - piece: Drop posts with duplicate timestamps
    note: Equal timestamps need a stable tie-break to avoid skipped posts.
- key: decision
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: Rarely active readers follow very popular accounts. What avoids unused inbox copies?
  reference_answer: Read-time work only runs for active readers.
  difficulty: 2
  format: blanks
  text: My decision is {{Merge those accounts at read time}}.
  decoys:
  - Copy every post to every dormant reader
  replies:
  - piece: Copy every post to every dormant reader
    note: Read-time work only runs for active readers.
- key: new-case
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: A reader follows 12 authors. Pull the latest 5 posts from each before merging. Maximum candidates?
  reference_answer: Twelve times five is sixty.
  difficulty: 2
  format: numeric
  answer: 60
  tolerance: 0
- key: another-trace
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: An author has ten million followers. What makes copying each post into every inbox expensive?
  reference_answer: One post creates many deliveries.
  difficulty: 2
  format: choice
  options:
  - text: The author types more characters
    note: One post creates many deliveries.
  - text: Writes grow with follower count
    correct: true
  case_of: trace
- key: another-measure
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: Ten posts each go to 35 inboxes. How many copies?
  reference_answer: Every post is copied 35 times.
  difficulty: 2
  format: numeric
  answer: 350
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: Rarely active readers follow very popular accounts. What avoids unused inbox copies?
  reference_answer: Read-time work only runs for active readers.
  difficulty: 2
  format: choice
  options:
  - text: Merge those accounts at read time
    correct: true
  - text: Copy every post to every dormant reader
    note: Read-time work only runs for active readers.
  case_of: repair
- key: another-decision
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: An author has 800 followers and publishes 6 posts. Inbox writes under full fan-out?
  reference_answer: Each post produces 800 copies.
  difficulty: 2
  format: numeric
  answer: 4800
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: timeline-rules
  kind: check
  dimension: application
  prompt: Three authors have 100, 200 and 900 followers. Each posts once. If the largest is merged only on
    read, how many inbox writes remain?
  reference_answer: Only the first two authors push copies.
  difficulty: 3
  format: numeric
  answer: 300
  tolerance: 0
  case_of: new-case
- key: count
  concept: timeline-rules
  kind: end_check
  stage: recall
  dimension: recall
  prompt: Ten posts each go to 35 inboxes. How many copies?
  reference_answer: Every post is copied 35 times.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{350}}
- key: reason
  concept: timeline-rules
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: Rarely active readers follow very popular accounts. What avoids unused inbox copies?
  reference_answer: Read-time work only runs for active readers.
  difficulty: 3
  format: choice
  options:
  - text: Merge those accounts at read time
    correct: true
  - text: Copy every post to every dormant reader
    note: Read-time work only runs for active readers.
- key: elsewhere
  concept: timeline-rules
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Three authors have 100, 200 and 900 followers. Each posts once. If the largest is merged only on
    read, how many inbox writes remain?
  reference_answer: Only the first two authors push copies.
  difficulty: 3
  format: numeric
  answer: 300
  tolerance: 0
- key: first
  concept: timeline-rules
  kind: end_check
  stage: apply
  dimension: application
  prompt: An author has ten million followers. What makes copying each post into every inbox expensive?
  reference_answer: One post creates many deliveries.
  difficulty: 2
  format: choice
  options:
  - text: The author types more characters
    note: One post creates many deliveries.
  - text: Writes grow with follower count
    correct: true
- key: sequence
  concept: timeline-rules
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Read the prepared inbox
  - Merge recent posts from popular sources
  - Sort by timestamp and ID and return a page
  reference_answer: Read the prepared inbox → Merge recent posts from popular sources → Sort by timestamp
    and ID and return a page
  difficulty: 2
  stage: apply
---

## Full design: a news feed {#prediction}
<!-- locator: Full design: a news feed -->
<!-- concept: timeline-rules -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: timeline-rules -->
<!-- short -->

Fan-out on write prepares timelines when authors publish. Fan-out on read merges recent posts when a reader visits. A hybrid can precompute ordinary feeds and merge popular accounts on demand using a stable time and ID order.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: timeline-rules -->
<!-- short -->

**An author has ten million followers. What makes copying each post into every inbox expensive?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Use timestamp and a unique post ID together. Equal timestamps need a stable tie-break to avoid skipped posts.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
Read-time work only runs for active readers.

**Check your result.** A reader follows 12 authors. Pull the latest 5 posts from each before merging. Maximum candidates? 60. Twelve times five is sixty.

## Full design: a news feed {#read}
<!-- locator: Full text -->

**An author has ten million followers. What makes copying each post into every inbox expensive?** One post creates many deliveries.

Fan-out on write prepares timelines when authors publish. Fan-out on read merges recent posts when a reader visits. A hybrid can precompute ordinary feeds and merge popular accounts on demand using a stable time and ID order.

1. Read the prepared inbox
2. Merge recent posts from popular sources
3. Sort by timestamp and ID and return a page

**An author has 800 followers and publishes 6 posts. Inbox writes under full fan-out?** Each post produces 800 copies.

Use timestamp and a unique post ID together. Equal timestamps need a stable tie-break to avoid skipped posts.

**Rarely active readers follow very popular accounts. What avoids unused inbox copies?** Read-time work only runs for active readers.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
