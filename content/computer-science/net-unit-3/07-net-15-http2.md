---
slug: net-15-http2
title: HTTP/2 and HTTP/3
objectives:
- What do the newer versions change?
- What do they not change?
concepts:
- net-http2
exercises:
- key: trace
  concept: net-http2
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the given data, then make the change and find the result.
  items:
  - Open one connection
  - Send many requests on it
  - The server still does the work
  reference_answer: Open one connection → Send many requests on it → The server still does the work
  difficulty: 2
- key: measure
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  prompt: "HTTP/2, six images. How many connections does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: repair
  concept: net-http2
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: "Many requests share one connection"
  difficulty: 2
  format: fix
  lines:
  - "The server is faster"
  - "Many requests share one connection"
  - The rule still needs a check
  wrong: 0
  fix: "Many requests share one connection"
  decoys:
  - "HTTP/3 uses TCP"
  replies:
  - piece: "HTTP/3 uses TCP"
    note: "An AI says the server is faster. Which step fails?"
- key: decision
  concept: net-http2
  kind: check
  dimension: application
  prompt: "What does HTTP/2 change?"
  reference_answer: "many requests on one connection"
  difficulty: 2
  format: blanks
  text: "The answer is {{many requests on one connection}}."
  decoys:
  - "the server's work"
  replies:
  - piece: "the server's work"
    note: "An AI says the server is faster. Which step fails?"
- key: new-case
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  prompt: "HTTP/3 rides on what?"
  answer: 0
  tolerance: 0
  reference_answer: "UDP. Answer 0 for UDP."
  difficulty: 2
- key: another-trace
  concept: net-http2
  kind: check
  dimension: application
  format: choice
  case_of: trace
  prompt: "A store loads 20 images. What does HTTP/2 save?"
  reference_answer: "Connections"
  difficulty: 2
  options:
  - text: "Connections"
    correct: true
  - text: "Server work"
    note: "An AI says the server is faster. Which step fails?"
- key: another-measure
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  case_of: measure
  prompt: "Smaller case. HTTP/2, six images. How many connections does it need?"
  answer: 1
  tolerance: 0
  reference_answer: "One."
  difficulty: 2
- key: another-repair
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  case_of: repair
  prompt: "A repaired count. HTTP/3 rides on what?"
  answer: 0
  tolerance: 0
  reference_answer: "UDP. Answer 0 for UDP."
  difficulty: 2
- key: another-decision
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  case_of: decision
  prompt: "Apply the decision. HTTP/3 rides on what?"
  answer: 0
  tolerance: 0
  reference_answer: "UDP. Answer 0 for UDP."
  difficulty: 2
- key: another-new-case
  concept: net-http2
  kind: check
  dimension: application
  format: numeric
  case_of: new-case
  prompt: "HTTP/3 rides on what?"
  answer: 0
  tolerance: 0
  reference_answer: "UDP. Answer 0 for UDP."
  difficulty: 2
- key: count
  concept: net-http2
  kind: end_check
  stage: recall
  dimension: recall
  prompt: "Connections for six images on HTTP/2?"
  reference_answer: "One."
  difficulty: 2
  format: blanks
  typed: true
  text: "Answer {{1}}"
- key: reason
  concept: net-http2
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: "Which uses UDP?"
  reference_answer: "HTTP/3 rides on UDP."
  difficulty: 2
  format: choice
  options:
  - text: "HTTP/3"
    correct: true
  - text: "HTTP/2"
    note: "HTTP/3 rides on UDP."
- key: elsewhere
  concept: net-http2
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: "A fresh setting. HTTP/3 rides on what?"
  answer: 0
  tolerance: 0
  reference_answer: "UDP. Answer 0 for UDP."
  difficulty: 2
- key: first
  concept: net-http2
  kind: end_check
  stage: apply
  dimension: application
  prompt: "The server still builds the page. What changed?"
  reference_answer: "The work is the same."
  difficulty: 2
  format: choice
  options:
  - text: "How the requests share a connection"
    correct: true
  - text: "How fast the server thinks"
    note: "The work is the same."
- key: sequence
  concept: net-http2
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Open one connection
  - Send many requests on it
  - The server still does the work
  reference_answer: Open one connection → Send many requests on it → The server still does the work
  difficulty: 2
  stage: apply
---

## HTTP/2 and HTTP/3 {#prediction}
<!-- locator: HTTP/2 and HTTP/3 -->
<!-- concept: net-http2 -->
<!-- short -->

An AI says HTTP/2 makes the server faster. What does it actually change?

### Try it
An AI says HTTP/2 makes the server faster. What does it actually change?

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: net-http2 -->
<!-- short -->

Newer HTTP sends many requests on one connection. HTTP/3 uses UDP. The server's work is the same.

### A closer look
<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: net-http2 -->
<!-- short -->

**An AI says the server is faster. Which step fails?**

Test the claim against the smallest example you can construct. Which step fails first?

What would change your mind: a single counterexample, or a number the claim left out.

<!-- task: repair -->

### Why the repair works
Many on one connection. Not a faster server.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
What is the same between HTTP/1 and HTTP/2?

## HTTP/2 and HTTP/3 {#read}
<!-- locator: Full text -->

**An AI says HTTP/2 makes the server faster. What does it actually change?** Newer HTTP sends many requests on one connection. HTTP/3 uses UDP. The server's work is the same.

1. Open one connection
2. Send many requests on it
3. The server still does the work

**HTTP/2, six images. How many connections does it need?** One.

Many on one connection. Not a faster server.

**What does HTTP/2 change?** many requests on one connection

### Compare the outcomes
Faster server was the wrong claim. The connection is what changed.

**Watch for this mistake.** An AI says the server is faster. Which step fails?

**Think back.** What is the same between HTTP/1 and HTTP/2?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

When would this rule fail on a case the lesson did not show?
