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
  prompt: Order the steps to trace this case. Read the prepared inbox.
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
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
  reference_answer: Equal timestamps need a stable tie-break to avoid skipped posts.
  difficulty: 2
  format: fix
  lines:
  - Fan-out on write prepares timelines when authors publish
  - A hybrid can precompute ordinary feeds and merge popular accounts on demand using a stable time and
    ID order
  - Use only a timestamp as the cursor despite ties
  wrong: 2
  fix: Use timestamp and a unique post ID together
  decoys:
  - Drop posts with duplicate timestamps
  replies:
  - piece: Drop posts with duplicate timestamps
    note: Equal timestamps need a stable tie-break to avoid skipped posts. Equal timestamps can belong
      to distinct posts. A unique tie-breaker preserves each one across pages.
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
  kind: check
  case_of: repair
  format: numeric
  concept: timeline-rules
  prompt: IDs 12, 10, 8 and 6 share a timestamp and sort descending. A page ends at ID 10. Which ID starts
    the next page?
  answer: 8
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Keep the tied timestamp and continue below 10.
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
  prompt: Three authors have 100, 200 and 900 followers. Each posts once. If the largest is merged only
    on read, how many inbox writes remain?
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
  prompt: Three authors have 100, 200 and 900 followers. Each posts once. If the largest is merged only
    on read, how many inbox writes remain?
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: timeline-rules -->
<!-- short -->

Fan-out on write prepares timelines when authors publish. Fan-out on read merges recent posts when a reader visits. A hybrid can precompute ordinary feeds and merge popular accounts on demand using a stable time and ID order.

### A closer look
<!-- figure: 3 -->

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: timeline-rules -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Use timestamp and a unique post ID together. Equal timestamps need a stable tie-break to avoid skipped posts.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
If two sources deliver the same post, which field lets you remove a genuine duplicate?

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

### Compare the outcomes
Posts sort by descending time then descending ID. At time 9 the IDs are 8, 7 and 6. The page ends at 7. What does the next page include?

1. Time below 9 → Skip ID 6 → Missing post
2. Time at most 9 → Repeat 8 and 7 → Duplicates
3. Below pair 9,7 → Include ID 6 → Correct boundary

**Watch for this mistake.** Equal timestamps can belong to distinct posts. A unique tie-breaker preserves each one across pages.

**Think back.** If two sources deliver the same post, which field lets you remove a genuine duplicate?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
