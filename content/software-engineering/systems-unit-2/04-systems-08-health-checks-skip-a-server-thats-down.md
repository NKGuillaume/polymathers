---
slug: systems-08-health-checks-skip-a-server-thats-down
title: 'Health checks: skip a server that’s down'
objectives:
- A server accepts network connections but cannot load its routes. Should it receive traffic?
- A single lost probe occurs on a busy network. What reduces flapping?
concepts:
- systems-health-checks
exercises:
- key: trace
  concept: systems-health-checks
  kind: check
  dimension: application
  format: order
  prompt: Build the example in order. Start with the initial conditions, then make the change and find the
    result.
  items:
  - Probe a loading instance
  - Exclude it while unready
  - Admit it after successful checks
  reference_answer: Probe a loading instance → Exclude it while unready → Admit it after successful checks
  difficulty: 2
- key: measure
  concept: systems-health-checks
  kind: check
  dimension: application
  format: numeric
  prompt: Probes at seconds 5, 10 and 15 all fail. Remove on the third failure. At what second is the machine
    excluded?
  answer: 15
  tolerance: 0
  reference_answer: The third failed probe occurs at 15.
  difficulty: 2
- key: repair
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Find the faulty line and replace it. Which change fixes the reasoning?
  reference_answer: Startup can finish after a process appears.
  difficulty: 2
  format: fix
  lines:
  - A readiness probe tests whether an instance can serve traffic
  - A liveness check instead asks whether a restart is needed
  - Send traffic as soon as the process exists
  wrong: 2
  fix: Wait for the readiness condition
  decoys:
  - Check the process ID instead of the request path
  replies:
  - piece: Check the process ID instead of the request path
    note: Startup can finish after a process appears.
- key: decision
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: A single lost probe occurs on a busy network. What reduces flapping?
  reference_answer: A threshold filters transient noise.
  difficulty: 2
  format: blanks
  text: My decision is {{Require consecutive failures}}.
  decoys:
  - Remove on any delayed packet
  replies:
  - piece: Remove on any delayed packet
    note: A threshold filters transient noise.
- key: new-case
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Two consecutive successes are required. The last failure was at 12 seconds and probes run every
    4 seconds. Earliest return time in seconds?
  reference_answer: The successes occur at 16 and 20.
  difficulty: 2
  format: numeric
  answer: 20
  tolerance: 0
- key: another-trace
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: A server accepts network connections but cannot load its routes. Should it receive traffic?
  reference_answer: An open port is weaker evidence than a working handler.
  difficulty: 2
  format: choice
  options:
  - text: Route immediately
    note: An open port is weaker evidence than a working handler.
  - text: Wait until it is ready
    correct: true
  case_of: trace
- key: another-measure
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: A pool has nine members and two fail readiness. How many remain eligible?
  reference_answer: Unready members leave the rotation.
  difficulty: 2
  format: numeric
  answer: 7
  tolerance: 0
  case_of: measure
- key: another-repair
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: A single lost probe occurs on a busy network. What reduces flapping?
  reference_answer: A threshold filters transient noise.
  difficulty: 2
  format: choice
  options:
  - text: Remove on any delayed packet
    note: A threshold filters transient noise.
  - text: Require consecutive failures
    correct: true
  case_of: repair
- key: another-decision
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Probes at seconds 5, 10 and 15 all fail. Remove on the third failure. At what second is the machine
    excluded?
  reference_answer: The third failed probe occurs at 15.
  difficulty: 2
  format: numeric
  answer: 15
  tolerance: 0
  case_of: decision
- key: another-new-case
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Readiness needs three consecutive successes. At seconds 1 through 6 outcomes are pass, fail, pass,
    pass, pass, fail. At what second is the worker first eligible?
  reference_answer: The failure resets the streak before seconds three to five.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
  case_of: new-case
- key: count
  concept: systems-health-checks
  kind: end_check
  stage: recall
  dimension: recall
  prompt: A pool has nine members and two fail readiness. How many remain eligible?
  reference_answer: Unready members leave the rotation.
  difficulty: 2
  format: blanks
  typed: true
  text: Answer {{7}}
- key: reason
  concept: systems-health-checks
  kind: end_check
  stage: distinguish
  dimension: application
  prompt: A single lost probe occurs on a busy network. What reduces flapping?
  reference_answer: A threshold filters transient noise.
  difficulty: 3
  format: choice
  options:
  - text: Remove on any delayed packet
    note: A threshold filters transient noise.
  - text: Require consecutive failures
    correct: true
- key: elsewhere
  concept: systems-health-checks
  kind: end_check
  stage: transfer
  dimension: application
  prompt: Readiness needs three consecutive successes. At seconds 1 through 6 outcomes are pass, fail, pass,
    pass, pass, fail. At what second is the worker first eligible?
  reference_answer: The failure resets the streak before seconds three to five.
  difficulty: 3
  format: numeric
  answer: 5
  tolerance: 0
- key: first
  concept: systems-health-checks
  kind: end_check
  stage: apply
  dimension: application
  prompt: A server accepts network connections but cannot load its routes. Should it receive traffic?
  reference_answer: An open port is weaker evidence than a working handler.
  difficulty: 2
  format: choice
  options:
  - text: Route immediately
    note: An open port is weaker evidence than a working handler.
  - text: Wait until it is ready
    correct: true
- key: sequence
  concept: systems-health-checks
  kind: end_check
  dimension: application
  format: order
  prompt: Put the reasoning in order, starting with the given data.
  items:
  - Probe a loading instance
  - Exclude it while unready
  - Admit it after successful checks
  reference_answer: Probe a loading instance → Exclude it while unready → Admit it after successful checks
  difficulty: 2
  stage: apply
---

## Health checks: skip a server that’s down {#prediction}
<!-- locator: Health checks: skip a server that’s down -->
<!-- concept: systems-health-checks -->
<!-- short -->

<!-- figure: 1 -->

## The rule {#principle}
<!-- locator: The rule -->
<!-- concept: systems-health-checks -->
<!-- short -->

A readiness probe tests whether an instance can serve traffic. Remove an instance after a failure threshold and admit it again after successful probes. A liveness check instead asks whether a restart is needed.

<!-- task: trace -->

### Follow the changes
<!-- figure: 2 -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-health-checks -->
<!-- short -->

**A server accepts network connections but cannot load its routes. Should it receive traffic?**

Test the proposed solution against the smallest example you can construct. Which step fails first?

<!-- task: repair -->

### Why the repair works
Wait for the readiness condition. Startup can finish after a process appears.

<!-- task: decision -->

<!-- task: new-case -->

### Take it with you
A threshold filters transient noise.

**Check your result.** Two consecutive successes are required. The last failure was at 12 seconds and probes run every 4 seconds. Earliest return time in seconds? 20. The successes occur at 16 and 20.

## Health checks: skip a server that’s down {#read}
<!-- locator: Full text -->

**A server accepts network connections but cannot load its routes. Should it receive traffic?** An open port is weaker evidence than a working handler.

A readiness probe tests whether an instance can serve traffic. Remove an instance after a failure threshold and admit it again after successful probes. A liveness check instead asks whether a restart is needed.

1. Probe a loading instance
2. Exclude it while unready
3. Admit it after successful checks

**Probes at seconds 5, 10 and 15 all fail. Remove on the third failure. At what second is the machine excluded?** The third failed probe occurs at 15.

Wait for the readiness condition. Startup can finish after a process appears.

**A single lost probe occurs on a busy network. What reduces flapping?** A threshold filters transient noise.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
