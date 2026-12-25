---
slug: circuits-that-remember
title: Circuits that remember
objectives:
- Explain how feedback lets gates hold a bit
- Follow a counter from tick to tick
concepts:
- flip-flop-memory
- clocked-counters
exercises:
- key: flip-flop-memory-recall-1
  concept: flip-flop-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What lets a latch remember a bit?
  options:
  - text: Its outputs return as inputs
    correct: true
  - text: Its gates react more slowly than others
    note: Slow gates would still follow the input in the end.
  - text: Its wires are long enough to store a current
    note: Nothing is stored in the wires. The loop keeps itself going.
  reference_answer: Each gate holds the other in place.
  difficulty: 1
- key: flip-flop-memory-recall-2
  concept: flip-flop-memory
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A D flip-flop reacts to the rising edge. When does it copy D?
  options:
  - text: When the clock goes from 0 to 1
    correct: true
  - text: All the time while the clock is 1
    note: This describes a D latch with its enable input at 1.
  - text: Each time that D changes its value
    note: Between two edges it ignores D.
  reference_answer: It takes one snapshot per beat.
  difficulty: 1
- key: flip-flop-memory-apply-1
  concept: flip-flop-memory
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A D latch has enable = 1 and D = 1. Then enable goes to 0. After that, D goes to 0. What is Q now?
  options:
  - text: '1'
    correct: true
  - text: '0'
    note: The latch was already closed when D changed.
  - text: It can no longer be known
    note: 'It is certain: the latch keeps the last value it saw while open.'
  reference_answer: With enable at 0, the latch holds the 1.
  difficulty: 2
- key: clocked-counters-recall-1
  concept: clocked-counters
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A counter of 3 bits shows 111. What does it show after the next beat?
  options:
  - text: '000'
    correct: true
  - text: '1000'
    note: This would need a fourth bit, and the counter has only three.
  - text: '110'
    note: This would be counting down.
  reference_answer: After the last pattern it starts again.
  difficulty: 1
- key: clocked-counters-recall-2
  concept: clocked-counters
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A flip-flop toggles at each rising edge of the clock. How does its output compare with the clock?
  options:
  - text: It has half the frequency
    correct: true
  - text: It has twice the frequency
    note: It changes only once per clock cycle, while the clock itself changes twice.
  - text: It has the same frequency
    note: One full cycle of the output takes two rising edges.
  reference_answer: One beat to switch on, and another to switch off.
  difficulty: 1
- key: clocked-counters-apply-1
  concept: clocked-counters
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A clock runs at 1024 hertz. It goes through a chain of toggling flip-flops, each halving the frequency.
    How many are needed to get 1 hertz?
  answer: 10
  tolerance: 0
  unit: flip-flops
  reference_answer: $1024 = 2^{10}$, so it has to be halved 10 times.
  difficulty: 2
- key: clocked-counters-connect-1
  concept: clocked-counters
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'Someone builds a toggling stage with a D latch in place of an edge-triggered flip-flop: NOT Q goes to
    D, and the clock goes to enable. What goes wrong?'
  options:
  - text: It may toggle many times during one beat
    correct: true
  - text: It never changes, as a latch only holds bits
    note: It holds only while enable is 0. While enable is 1, Q follows D.
  - text: It counts down, as NOT Q turns the order round
    note: The same wiring is right with a flip-flop. The timing is the problem.
  reference_answer: While the clock is 1, the latch is open. Q changes, so NOT Q changes, so Q changes again.
  difficulty: 3
- key: flip-flop-memory-do-1
  concept: flip-flop-memory
  kind: check
  dimension: application
  format: order
  prompt: A D flip-flop reacts to the rising edge. Its clock is 0. Put the steps for storing a new bit in order.
  items:
  - The new bit is put on the input D
  - The clock goes from 0 to 1
  - The output Q takes on the new bit
  - D changes again, and Q stays as it is
  reference_answer: The bit has to be ready before the edge. Afterwards D is ignored.
  difficulty: 2
- key: flip-flop-memory-do-2
  concept: flip-flop-memory
  kind: check
  dimension: application
  format: sort
  prompt: Does the output depend only on the inputs of this moment, or also on the past?
  groups:
    Only on this moment:
    - An AND gate
    - A full adder
    Also on the past:
    - A latch
    - A register
  reference_answer: The second group contains feedback, and so it can remember.
  difficulty: 2
- key: flip-flop-memory-solve-3
  concept: flip-flop-memory
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Notes on a D flip-flop with a rising edge. Q starts at 0. Find the wrong row and fix it.
  code: true
  lines:
  - step 1   clock 0   D 1   Q 0
  - step 2   clock 1   D 1   Q 1
  - step 3   clock 1   D 0   Q 0
  - step 4   clock 0   D 0   Q 1
  - step 5   clock 1   D 0   Q 0
  wrong: 2
  fix: step 3   clock 1   D 0   Q 1
  decoys:
  - step 2   clock 1   D 1   Q 0
  - step 4   clock 0   D 0   Q 0
  reference_answer: The clock rises only in steps 2 and 5. In step 3 it stays at 1, so D is ignored.
  difficulty: 2
- key: clocked-counters-do-1
  concept: clocked-counters
  kind: check
  dimension: application
  format: order
  prompt: A counter of 3 bits shows 101. Put this reading and the next four in order.
  items:
  - '101'
  - '110'
  - '111'
  - '000'
  - '001'
  reference_answer: After 111 it starts again at 000.
  difficulty: 2
- key: clocked-counters-do-2
  concept: clocked-counters
  kind: check
  dimension: application
  format: blanks
  prompt: A clock of 8 kilohertz goes through a chain of toggling flip-flops.
  text: After one stage the frequency is {{4}} kilohertz, after two stages it is {{2}}, and after three stages it
    is {{1}}.
  decoys:
  - '16'
  - '6'
  - '3'
  reference_answer: Each stage halves the frequency.
  difficulty: 2
- key: clocked-counters-solve-3
  concept: clocked-counters
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This should act like a counter of 3 bits, and show 2 after 10 beats. The sign % gives the remainder of
    a division. Find the wrong line and fix it.
  code: true
  lines:
  - count = 0
  - 'for beat in range(10):'
  - '    count = count + 1'
  - print(count)
  wrong: 2
  fix: '    count = (count + 1) % 8'
  decoys:
  - '    count = (count + 1) % 7'
  - '    count = (count + 1) % 3'
  reference_answer: 3 bits have 8 patterns, 0 to 7. After 7 the counter goes back to 0.
  difficulty: 2
- key: flip-flop-memory-distinguish-1
  concept: flip-flop-memory
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each circuit holds 0. Then D goes from 0 to 1, while any enable or clock input stays as stated. What is Q?
  groups:
    Q becomes 1:
    - D latch, enable stays 1
    - SR latch, D to set, reset at 0
    Q stays 0:
    - D flip-flop, clock stays 1
    - D latch, enable stays 0
  replies:
  - piece: D latch, enable stays 1
    note: While it is open, Q follows D.
  - piece: SR latch, D to set, reset at 0
    note: Set becomes 1, and that stores a 1 at once. It waits for no clock.
  - piece: D flip-flop, clock stays 1
    note: It copies D only as the clock goes from 0 to 1, and here the clock does not move.
  - piece: D latch, enable stays 0
    note: A closed latch keeps its value.
  reference_answer: A latch reacts to a level, a flip-flop to an edge.
  difficulty: 3
- key: flip-flop-memory-transfer-1
  concept: flip-flop-memory
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A lift's call button should stay lit after you let go, until the lift arrives. Fill the gaps.
  text: |-
    Keep the call in {{an SR latch}}.
    Wire the call button to {{set}}.
    Wire the "lift is here" sensor to {{reset}}.
  decoys:
  - an AND gate
  - the output Q
  replies:
  - piece: an AND gate
    note: A gate without feedback forgets as soon as you let go.
  - piece: the output Q
    note: Q is what the latch gives out. It drives the light and is not fed by a button.
  reference_answer: Set stores the call, the latch holds it, and reset clears it.
  difficulty: 3
- key: clocked-counters-distinguish-1
  concept: clocked-counters
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which kind of counter does each line describe?
  groups:
    Ripple counter:
    - Each stage is clocked by the one before
    - May show wrong values for a moment
    Synchronous:
    - All flip-flops share one clock
    - The bits change together
  replies:
  - piece: Each stage is clocked by the one before
    note: The change travels along the chain.
  - piece: May show wrong values for a moment
    note: Some bits have changed while others have not yet.
  - piece: All flip-flops share one clock
    note: That is what "synchronous" means.
  - piece: The bits change together
    note: One edge reaches all of them at once.
  reference_answer: A ripple counter is simpler. A synchronous one costs more gates and changes all at once.
  difficulty: 3
- key: clocked-counters-transfer-1
  concept: clocked-counters
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A turnstile counts people with a 4-bit counter that starts at 0. 37 people pass. What number does the
    counter show?
  answer: 5
  tolerance: 0
  reference_answer: 4 bits count from 0 to 15 and start again. $37 = 2 \times 16 + 5$.
  difficulty: 3
---

## Hands up, hands down {#flip-flop-memory}
<!-- locator: Idea 1 -->
<!-- concept: flip-flop-memory -->
<!-- level: beginner -->

The gates so far forget at once. Change the input, and the output changes.

Now play a game. Two people face each other. The rule for both: "Hold your hand up only while the other person's hand is down."

If Ana's hand is up, Ben's stays down. And since Ben's is down, Ana's stays up. Nothing moves.

Someone pulls Ana's hand down for a second. Ben's goes up. Let go of Ana: her hand stays down.

The pair **remembers** what happened. Two gates can do the same, if each one watches the output of the other. They hold one bit.

<!-- level: intermediate -->

The loop is called **feedback**: outputs return as inputs.

- An **SR latch** has two inputs. *Set* makes the stored bit Q 1, *reset* makes it 0. With neither, it holds.
- A **D latch** has a data input D and an *enable* input. While enable is 1, Q follows D. When enable goes to 0, Q keeps its last value.
- A **D flip-flop** has a clock input. The usual kind copies D only at the **rising edge**, the moment when the clock goes from 0 to 1. At all other times it ignores D.

Several flip-flops with one common clock form a **register**. Eight of them hold a byte.

<!-- level: advanced -->

In a latch made of two NOR gates, set and reset must not be 1 together. Both outputs would be 0, and if both inputs were then released at once, nobody could say which side wins. The version with NAND gates has the same problem with its inputs the other way round.

Something similar can happen in a flip-flop when D changes right at the clock edge. The output may hover between 0 and 1 for a short time. This is **metastability**. It cannot be ruled out fully for signals from outside, only made very rare.

Words vary: some authors call all of these circuits flip-flops. And all of them lose their bit when the power goes.


## Counting the beats {#clocked-counters}
<!-- locator: Idea 2 -->
<!-- concept: clocked-counters -->
<!-- level: beginner -->

Rowers in a boat follow a drum. On each beat all of them pull at once. Between beats they get ready.

A computer has such a drum: the **clock**. It is a signal that goes 0, 1, 0, 1, without a pause.

Now take a lamp that changes on every beat: on, off, on, off. A second lamp changes each time the first one goes off. A third one follows the second in the same way.

Write 1 for on, with the first lamp on the right:

000, 001, 010, 011, 100 ...

The lamps are counting in binary!

<!-- level: intermediate -->

The speed of a clock is its **frequency**: 1 hertz is one full cycle per second.

Connect "NOT Q" of a flip-flop to its own D input. It now changes (**toggles**) at each rising edge. Its output needs two clock cycles for one of its own, so its frequency is half that of the clock.

Chain $n$ of these stages, with NOT Q of each one as the clock of the next, and you get a counter from 0 to $2^n - 1$, which then starts again at 0. After $k$ stages the frequency is divided by $2^k$.

Many watches use a quartz crystal that swings 32,768 times per second. This is $2^{15}$, so 15 stages turn it into one pulse per second.

<!-- level: advanced -->

In the simple chain, each stage waits for the one before. This is a **ripple counter**. When 0111 becomes 1000, the bits change one after the other, and for a moment the counter shows wrong values. In a **synchronous** counter all flip-flops share the same clock and change together. This costs a few more gates.

It also shows what a clock is for. Gates need time to settle, and their outputs may flicker while they do. The flip-flops look only at the edge, when all is calm. So the clock cannot be faster than the slowest path between two flip-flops allows. If it is, a register stores a half-finished result.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Code, chapter 17 on feedback and flip-flops, and chapter 18 on building a clock.
- [Dive into Systems: storage circuits](https://diveintosystems.org/book/C5-Arch/storagecircs.html), a free online textbook.
