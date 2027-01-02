---
slug: both-or-either
title: Both, or either
objectives:
- Turn a rule in words into and, or, not
- Check a rule case by case with a truth table
- Use brackets to say which parts belong together
concepts:
- switch-logic
- logical-connectives
exercises:
- key: switch-logic-do-1
  concept: switch-logic
  kind: check
  dimension: comprehension
  format: choice
  prompt: A maker adds a third switch to the wire of the microwave. It closes when a plate stands inside. The door
    is shut and the timer is running, but there is no plate. What happens?
  options:
  - text: It does not heat.
    correct: true
  - text: It heats, since two of three switches are closed.
    note: The switches sit on one wire, and the current has to pass all of them. One is open.
  - text: It heats with less power.
    note: An open switch does not let a little current through. It lets none through.
  reference_answer: Three switches on one wire mean door and timer and plate. One open switch is enough to stop the
    current.
  difficulty: 1
- key: switch-logic-do-2
  concept: switch-logic
  kind: check
  dimension: application
  format: sort
  prompt: A fan runs if the main switch is on and the window is not open. Sort the four cases.
  groups:
    The fan runs:
    - Switch on, window closed
    The fan stands still:
    - Switch on, window open
    - Switch off, window closed
    - Switch off, window open
  replies:
  - piece: Switch on, window closed
    note: The window is not open, and the switch is on. Are both parts true?
  - piece: Switch on, window open
    note: The second part asks for a window that is not open.
  - piece: Switch off, window closed
    note: The window is fine, but look at the first part.
  - piece: Switch off, window open
    note: Here, neither of the two parts is true.
  reference_answer: 'The rule is: switch AND (NOT window open). As with every AND of two parts, only one of the four
    cases gives 1.'
  difficulty: 2
- key: switch-logic-do-3
  concept: switch-logic
  kind: check
  dimension: application
  format: blanks
  prompt: Three machines, three rules. Fill the gaps.
  text: 'A lawnmower runs only while the handle is held and the key is turned. The two switches sit {{one after the
    other}}.


    A doorbell rings from the front gate or from the back gate. The two switches sit {{side by side}}.


    The lamp in a fridge goes out when the closing door presses its switch. The rule is {{NOT}}.'
  decoys:
  - AND
  replies:
  - piece: side by side
    gap: 1
    note: Then the key alone would start the mower, while nobody holds the handle.
  - piece: one after the other
    gap: 2
    note: Then the bell would ring only if somebody pressed at both gates at the same time.
  - piece: AND
    gap: 3
    note: AND joins two conditions. The lamp in the fridge has only one switch.
  reference_answer: One wire through both switches means "and". Two separate ways mean "or". A switch that breaks
    the current means "not".
  difficulty: 2
- key: logical-connectives-do-1
  concept: logical-connectives
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A museum has this rule for free entry: (over 65 or unemployed) and before noon. Who gets in free?'
  options:
  - text: A person of 70, at three in the afternoon
    note: The age fits the brackets. But the second part must be true too, and noon has passed.
  - text: A person of 30 with a job, at ten in the morning
    note: The time fits, but neither of the two parts in the brackets is true.
  - text: A person of 70, at ten in the morning
    correct: true
  reference_answer: 70 is over 65, so the brackets are true. Ten in the morning is before noon, so both sides of "and"
    are true.
  difficulty: 1
- key: logical-connectives-do-2
  concept: logical-connectives
  kind: check
  dimension: application
  format: blanks
  prompt: 'You may ride a roller coaster if you are at least 120 cm tall or have an adult with you. In any case, the
    ride must not be closed. The function returns True if a guest may ride. For example, `may_ride(130, False, False)`
    returns `True`: 130 cm, no adult, not closed.'
  text: "def may_ride(height, with_adult, closed):\n    return ({{height >= 120 or with_adult}}) and {{not closed}}"
  decoys:
  - height >= 120 and with_adult
  - closed
  replies:
  - piece: height >= 120 and with_adult
    gap: 1
    note: 'Then tall guests need an adult too: `may_ride(130, False, False)` returns `False`.'
  - piece: closed
    gap: 2
    note: 'Then people may ride only while the ride is closed: `may_ride(130, False, False)` returns `False`.'
  code: true
  reference_answer: One of the two conditions about the guest is enough, so they are joined with "or" in brackets.
    The ride must be open in any case, so this part is joined with "and".
  difficulty: 3
- key: logical-connectives-do-3
  concept: logical-connectives
  kind: check
  dimension: application
  format: choice
  prompt: A pool is open while a coach or a lifeguard is there. When does it have to close?
  options:
  - text: When the coach leaves
    note: If the lifeguard is still there, "coach or lifeguard" is still true.
  - text: When one of the two is missing
    note: One person is enough for "coach or lifeguard".
  - text: When neither of them is there
    correct: true
  reference_answer: The opposite of "coach or lifeguard" is "no coach and no lifeguard". The *or* has become an *and*.
  difficulty: 3
- key: cheap-ticket
  concept: logical-connectives
  kind: check
  dimension: comprehension
  format: choice
  prompt: 'A cinema has this rule for a cheap ticket: (under 18 or a student) and on a weekday. Who pays less?'
  options:
  - text: A student of 25, on a Saturday
    note: The student fits the brackets. But the second part must be true too, and Saturday is no weekday.
  - text: A nurse of 40, on a Monday
    note: The day fits, but neither of the two parts in the brackets is true.
  - text: A student of 25, on a Thursday
    correct: true
  reference_answer: A student makes the brackets true, whatever the age. Thursday is a weekday, so both sides of "and"
    are true.
  difficulty: 1
  case_of: logical-connectives-do-1
- key: quiet-alarm
  concept: logical-connectives
  kind: check
  dimension: application
  format: choice
  prompt: The alarm of a shop stays quiet while the door is locked or a guard is inside. When does it ring?
  options:
  - text: When the guard goes home
    note: If the door is locked, "locked or a guard inside" is still true.
  - text: When one of the two is missing
    note: One of them is enough for "locked or a guard inside".
  - text: When the door is unlocked and no guard is there
    correct: true
  reference_answer: The opposite of "locked or a guard inside" is "not locked and no guard inside". The *or* has become
    an *and*.
  difficulty: 3
  case_of: logical-connectives-do-3
- key: switch-logic-recall-1
  concept: switch-logic
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: 'Two switches control a lamp. Type the name of each rule: AND, OR or NOT.'
  text: If the switches sit one after the other on the same wire, the rule is {{AND}}. If they sit side by side, each
    on its own wire, the rule is {{OR}}.
  typed: true
  accept:
  - - and
    - And
  - - or
    - Or
  reference_answer: On one wire, the current has to pass both switches. On two wires, one closed switch is enough.
  difficulty: 1
- key: switch-logic-apply-1
  concept: switch-logic
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: An alarm system has 4 sensors. Each one sends 0 or 1. You want to test the rule of the alarm in every possible
    case. How many cases are there?
  answer: 16
  reference_answer: 'Each sensor doubles the number of cases: 2 x 2 x 2 x 2 = 16.'
  difficulty: 2
  tolerance: 0
- key: switch-logic-apply-2
  concept: switch-logic
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: A motor closes a heavy gate. It must stop as soon as the left or the right edge touches something. Each
    edge has a switch that is closed, and it opens when the edge is touched. How do you connect the two switches to
    the motor?
  options:
  - text: Side by side, each on its own wire
    note: If only the left edge touches something, the current still flows through the right switch, and the gate
      goes on.
  - text: One after the other, on one wire
    correct: true
  - text: Use one of them, as both do the same
    note: A person at the right edge does not touch the left one.
  reference_answer: 'The motor may run only if the left edge is free and the right edge is free. That is AND. It has
    a second advantage: if the wire breaks, the gate stops.'
  difficulty: 3
- key: switch-logic-distinguish-1
  concept: switch-logic
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A lamp on the stairs has one switch downstairs and one upstairs. The lamp is dark if both switches are up
    and also if both are down. It is lit if one is up and the other is down. Which rule is this?
  options:
  - text: OR
    note: Write 1 for up. With OR, the lamp would be lit when both are up.
  - text: AND
    note: Write 1 for up. With AND, the lamp would be lit only when both are up.
  - text: One of the two, but not both
    correct: true
  reference_answer: 'This rule is called XOR, "exclusive or". It differs from OR in one of the four cases: when both
    are 1.'
  difficulty: 3
- key: switch-logic-transfer-1
  concept: switch-logic
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: 'A lorry drives from a farm to a harbour. The first part of the way is a single road with two bridges, one
    after the other: bridge A, then bridge B. The second part has two roads side by side, one over bridge C and one
    over bridge D. A flood closes some bridges. Can the lorry still reach the harbour?'
  groups:
    'Yes':
    - Only bridge C is closed
    - Only bridge D is closed
    'No':
    - Only bridge B is closed
    - Bridges C and D are closed
  replies:
  - piece: Only bridge C is closed
    note: The second part has two roads. One of them is still open.
  - piece: Only bridge D is closed
    note: 'Look at the second part: is there another road?'
  - piece: Only bridge B is closed
    note: Bridge B is on the only road of the first part.
  - piece: Bridges C and D are closed
    note: Now both roads of the second part are cut.
  reference_answer: The way is open if A and B and (C or D) are open. Roads side by side give a second chance, just
    like switches side by side. Engineers use the same picture to ask which part of a system can fail.
  difficulty: 4
- key: logical-connectives-recall-1
  concept: logical-connectives
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In a program, a is True and b is True. What is the result of `a or b`?
  options:
  - text: False, since only one may be True
    note: That is "one or the other, but not both". In a program, `or` does not mean that.
  - text: 'True'
    correct: true
  - text: An error, since the rule is unclear
    note: 'The rule is clear: `or` asks if at least one of them is True.'
  reference_answer: '`or` is False in one case only: when both are False.'
  difficulty: 1
- key: logical-connectives-apply-1
  concept: logical-connectives
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A side door opens for staff who have a badge. It also opens for anybody who comes with a guide. Type the
    two missing words of the rule.
  text: (staff {{and}} badge) {{or}} guide
  typed: true
  accept:
  - - AND
    - And
    - '&&'
  - - OR
    - Or
    - '||'
  reference_answer: Staff need both things, so these are joined with "and". A guide is a second way in, so it is joined
    with "or".
  difficulty: 2
- key: logical-connectives-apply-2
  concept: logical-connectives
  kind: end_check
  stage: apply
  setting: review
  dimension: application
  format: fix
  prompt: 'The function should return True if a customer gets a reminder: the invoice is not paid, it is more than
    14 days late, and the customer is not blocked. But a customer who paid 20 days late got one: `needs_reminder(True,
    20, False)` returns `True`. Find the wrong line and repair it.'
  lines:
  - 'def needs_reminder(paid, days_late, blocked):'
  - '    is_late = days_late > 14'
  - '    return not paid or is_late and not blocked'
  fix: '    return not paid and is_late and not blocked'
  decoys:
  - '    return not (paid and is_late) and not blocked'
  - '    return not paid and (is_late or not blocked)'
  replies:
  - piece: '    return not (paid and is_late) and not blocked'
    note: 'This is False only for customers who paid *and* were late. A customer who paid after 3 days gets a reminder:
      `needs_reminder(True, 3, False)` returns `True`.'
  - piece: '    return not paid and (is_late or not blocked)'
    note: Then one of the last two conditions is enough. After 3 days without payment, `needs_reminder(False, 3, False)`
      returns `True`, which is too early.
  code: true
  reference_answer: All three conditions must be true, so all three are joined with "and".
  difficulty: 3
  wrong: 2
- key: logical-connectives-distinguish-1
  concept: logical-connectives
  kind: end_check
  stage: distinguish
  setting: review
  dimension: analysis
  format: choice
  prompt: Your manager wants a list of the customers in Paris and Lyon. Each customer has one city. The filter `city
    == "Paris" and city == "Lyon"` gives an empty list. What should the filter use between the two parts?
  options:
  - text: '`or`'
    correct: true
  - text: '`and`, but with Lyon first'
    note: The order makes no difference. No customer has two cities, so the list stays empty.
  - text: '`and not`'
    note: '`city == "Paris" and not city == "Lyon"` gives only the customers in Paris.'
  reference_answer: The manager says "and", because the list should hold both groups. The program asks about one customer
    at a time, and for one customer it is Paris *or* Lyon.
  difficulty: 3
- key: logical-connectives-transfer-1
  concept: logical-connectives
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: In a small firm, every payment must be approved by the buyer. A manager must approve it too, but one of
    the two managers, Chidi or Dana, is enough. Which rule should the payment system follow?
  options:
  - text: (buyer and Chidi) or Dana
    note: Then Dana could approve a payment alone, without the buyer.
  - text: buyer and (Chidi or Dana)
    correct: true
  - text: buyer or (Chidi and Dana)
    note: Then the buyer could approve a payment alone.
  reference_answer: The buyer is needed in any case, so that part is joined with "and". The managers stand in for
    each other, so they are joined with "or". The brackets keep the two managers together.
  difficulty: 4
- key: logical-connectives-connect-1
  concept: logical-connectives
  kind: end_check
  stage: connect
  dimension: synthesis
  format: blanks
  prompt: 'A door should open by this rule: (key or code) and not alarm. You build it with three switches on a wire.
    The switch for the alarm is closed in normal times.'
  text: 'The switches for the key and the code sit {{side by side}}.


    The switch for the alarm comes after them on the wire. During an alarm, it must be {{open}}.


    The full truth table of this rule has {{8}} rows.'
  decoys:
  - one after the other
  - closed
  - '6'
  replies:
  - piece: one after the other
    gap: 1
    note: Then a person would need the key and the code together.
  - piece: closed
    gap: 2
    note: A closed switch lets the current through, and the door would open during an alarm.
  - piece: '6'
    gap: 3
    note: 6 is 3 times 2. But each of the three inputs doubles the number of cases.
  reference_answer: The rule in words, the wires and the line in a program say the same thing. Side by side is "or",
    on one wire is "and", and a switch that opens is "not". Three inputs have 2 x 2 x 2 = 8 cases.
  difficulty: 4
---

## Shut the door and set the timer {#switch-logic}
<!-- locator: Idea 1 -->
<!-- concept: switch-logic -->
<!-- level: beginner -->

A simple microwave oven heats only if two things are true: the door is shut **and** the timer is running. Each of them closes a switch. The two switches sit one after the other on the same wire. The current has to pass both.

The small lamp inside a car follows another rule. It is on if the left door **or** the right door is open. Here, the two switches sit side by side, each on its own wire. The current needs only one way through.

So there are two rules:

- **AND**: one after the other, and both must be closed.
- **OR**: side by side, and one is enough.

<!-- level: intermediate -->

Now write 1 for a closed switch or a lit lamp, and 0 for an open switch or a dark lamp. A **truth table** lists all the cases.

| A | B | A AND B | A OR B |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Two switches have four cases, because two bits have four patterns. AND gives 1 in one case only. OR gives 0 in one case only.

A third rule needs one switch. In a fridge, the closed door presses a switch, and this *breaks* the current. The lamp is on when the switch is **not** pressed. This is **NOT**: it turns 1 into 0, and 0 into 1.

<!-- level: advanced -->

**More switches.** Each new switch doubles the table. 3 switches have 8 cases, and 10 switches have 1,024. So people build large rules from small parts and check each part alone.

**Three are enough.** Every truth table, however long, can be built from AND, OR and NOT.

**Where the picture breaks down:** a door or a finger moves these switches. In a chip, the switches are transistors, and an electric signal opens and closes them. So one circuit can work the switches of the next one. Also, 0 in a chip does not mean "no wire". It is usually a low voltage, and 1 is a higher one.

The idea returns in the pathway **Code**, where a few of these circuits add two numbers.


## The sign at the swimming pool {#logical-connectives}
<!-- locator: Idea 2 -->
<!-- concept: logical-connectives -->
<!-- level: beginner -->

A sign at a swimming pool says: "Half price for children and students on Tuesdays."

One clerk reads it like this: children always pay half, and students only on Tuesdays. Another clerk gives the lower price to both groups, but only on Tuesdays. The sign allows both readings.

A clear sign shows which parts belong together:

**(child or student) and Tuesday**

The brackets hold the first part. Being a child or a student is enough for it. The second part must be true as well: the day is Tuesday.

A computer needs the clear version, because it cannot ask what you meant.

<!-- level: intermediate -->

The rule in Python, for a student on a Tuesday:

```python
child = False
student = True
tuesday = True
print((child or student) and tuesday)
```

Each name holds **True** or **False**, like 1 and 0 for a switch. Python works from the inside to the outside:

1. `child or student`: one of them is True, so this is True.
2. `True and tuesday`: both are True, so the program prints True.

Without brackets, `child or student and tuesday` means something else. Python works out `and` before `or`. So it reads: child, or (student and Tuesday). Now a child pays half price on a Sunday too.

<!-- level: advanced -->

**Stopping early.** In `a and b`, Python looks at `a` first. If `a` is False, the result is certain, and `b` is not looked at.

**The opposite of a rule.** The opposite of "child or student" is "not a child **and** not a student". When you turn a rule round, *or* becomes *and*, and *and* becomes *or*.

**Where the picture breaks down:** in everyday speech, "soup or salad" means one of the two. In a program, `or` is also True if both are True. And "guests from Rome and Oslo" means people from either city, so the program needs `or`.

The idea returns in the pathway **How to Prove It**, where whole arguments are checked in this way.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

The pathway [How Computers Work](/pathways/how-computers-work) goes on from here and builds circuits from gates. [How to Prove It](/pathways/how-to-prove-it) uses the same three words to check arguments.

- [Basic logic gates](https://diveintosystems.org/book/C5-Arch/gates.html), from the free online textbook Dive into Systems.
- [Boolean operations: and, or, not](https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not) in the Python documentation.
