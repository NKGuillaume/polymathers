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
  prompt: Order the steps to trace this case. Probe a loading instance.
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
  prompt: Probes at seconds 5, 10 and 15 all fail. Remove on the third failure. At what second is the
    machine excluded?
  answer: 15
  tolerance: 0
  reference_answer: The third failed probe occurs at 15.
  difficulty: 2
- key: repair
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Which claim fails? Select it and choose the correction. Check what happens under load or failure.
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
    note: Startup can finish after a process appears. A process ID can exist before routes load or after
      draining starts. Check whether this instance can take new work.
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
  kind: check
  case_of: repair
  format: numeric
  concept: systems-health-checks
  prompt: Nine instances are alive. Two are warming up and another is draining. How many can receive new
    requests if all others are ready?
  answer: 6
  tolerance: 0
  difficulty: 2
  dimension: application
  reference_answer: Exclude three distinct instances.
- key: another-decision
  concept: systems-health-checks
  kind: check
  dimension: application
  prompt: Probes at seconds 5, 10 and 15 all fail. Remove on the third failure. At what second is the
    machine excluded?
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
  prompt: Readiness needs three consecutive successes. At seconds 1 through 6 outcomes are pass, fail,
    pass, pass, pass, fail. At what second is the worker first eligible?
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
  prompt: Readiness needs three consecutive successes. At seconds 1 through 6 outcomes are pass, fail,
    pass, pass, pass, fail. At what second is the worker first eligible?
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

### Try it
<!-- figure: 2 -->

## How it works {#principle}
<!-- locator: How it works -->
<!-- concept: systems-health-checks -->
<!-- short -->

A readiness probe tests whether an instance can serve traffic. Remove an instance after a failure threshold and admit it again after successful probes. A liveness check instead asks whether a restart is needed.

<!-- task: trace -->

<!-- task: measure -->

## Find, fix, reason {#review}
<!-- locator: Find, fix, reason -->
<!-- concept: systems-health-checks -->
<!-- short -->

<!-- task: repair -->

### Why the repair works
Wait for the readiness condition. Startup can finish after a process appears.

<!-- task: decision -->

<!-- task: new-case -->

### Before you move on
Why might restarting a live but temporarily unready server make a rollout worse?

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

### Compare the outcomes
A server starts, loads routes, then drains before shutdown. Should it receive a new request?

1. Starting → Process alive → Routes missing
2. Ready → Probe succeeds → Admit traffic
3. Draining → Finish old work → No new calls

**Watch for this mistake.** A process ID can exist before routes load or after draining starts. Check whether this instance can take new work.

**Think back.** Why might restarting a live but temporarily unready server make a rollout worse?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Google SRE book](https://sre.google/sre-book/table-of-contents/)
- [AWS Builders’ Library](https://aws.amazon.com/builders-library/)
