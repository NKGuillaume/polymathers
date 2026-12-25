---
slug: change-with-confidence
title: Change with confidence
objectives:
- Refactor in small steps that keep the behaviour
- Use tests as feedback on your design
concepts:
- refactoring
- testing-as-feedback
exercises:
- key: refactoring-recall-1
  concept: refactoring
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must stay the same during refactoring?
  options:
  - text: What the program does
    correct: true
  - text: The names of all the functions
    note: Better names are among the most common improvements.
  - text: The number of lines
    note: It may grow or shrink.
  reference_answer: Only the inner structure changes.
  difficulty: 1
- key: refactoring-recall-2
  concept: refactoring
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why take small steps?
  options:
  - text: A failure points to the last step
    correct: true
  - text: Small steps need no tests
    note: They do. Tests are what tells you that a step was good.
  - text: The computer runs small changes faster
    note: The gain is for you, not for the machine.
  reference_answer: If it breaks, you know where, and there is little to undo.
  difficulty: 1
- key: refactoring-apply-1
  concept: refactoring
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You are adding a feature, and see that a function needs splitting first. What is the best order?
  options:
  - text: Split and test it, then add the feature
    correct: true
  - text: Do both in one change, to save time
    note: If it breaks, you will not know which one caused it.
  - text: Add the feature, and never mind the function
    note: The feature goes into a shape that does not fit it.
  reference_answer: Make the change easy, then make the easy change.
  difficulty: 2
- key: testing-as-feedback-recall-1
  concept: testing-as-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does it tell you if a function is very hard to test?
  options:
  - text: It probably depends on too much
    correct: true
  - text: Testing is the wrong idea for it
    note: First ask what makes it hard.
  - text: The testing tool should be replaced
    note: Another tool would meet the same dependencies.
  reference_answer: The difficulty is feedback on the design.
  difficulty: 1
- key: testing-as-feedback-recall-2
  concept: testing-as-feedback
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you do after fixing a bug?
  options:
  - text: Add a test that would have caught it
    correct: true
  - text: Delete the tests that did not find it
    note: They still guard other behaviour.
  - text: Test the same thing by hand each week
    note: A machine does this better, and never forgets.
  reference_answer: Then no person has to find that bug again.
  difficulty: 1
- key: testing-as-feedback-apply-1
  concept: testing-as-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A function reads the current time itself, and its test fails every night at midnight. What is the best
    repair?
  options:
  - text: Pass the time in as an argument
    correct: true
  - text: Run the tests only during the day
    note: The fault remains. It is just out of sight.
  - text: Remove the test, since the function is right
    note: You lose the check, and keep the hidden dependency.
  reference_answer: With the time passed in, the test chooses it, and the function has one hidden dependency less.
  difficulty: 2
- key: testing-as-feedback-connect-1
  concept: testing-as-feedback
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Every time you refactor, dozens of tests break although the program still works. What is the most likely
    reason?
  options:
  - text: The tests check inner steps, not results
    correct: true
  - text: Refactoring should not be done with tests
    note: Tests are what makes it safe.
  - text: There are too few tests in the suite
    note: More tests of the same kind would break as well.
  reference_answer: Tests should hold the outside behaviour fixed, so that the inside is free to change.
  difficulty: 3
- key: refactoring-do-1
  concept: refactoring
  kind: check
  dimension: application
  format: order
  prompt: Put a safe refactoring in order.
  items:
  - Make sure that good tests pass
  - Make one small change to the structure
  - Run the tests again
  - Save this state, and take the next step
  reference_answer: If the tests fail, only one small step has to be undone.
  difficulty: 2
- key: refactoring-do-2
  concept: refactoring
  kind: check
  dimension: application
  format: sort
  prompt: Is it refactoring?
  groups:
    Refactoring:
    - Giving a function a better name
    - Splitting a long function in two
    Not refactoring:
    - Adding a discount for students
    - Correcting a wrong total
  reference_answer: A new feature and a bug fix both change what the program does.
  difficulty: 2
- key: refactoring-solve-3
  concept: refactoring
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A log of a working day. Find the step that breaks the rules, and fix it.
  lines:
  - All tests pass.
  - I moved the tax rule into its own function. All tests pass.
  - I renamed three modules and added the new export as well.
  - I saved my work.
  wrong: 2
  fix: I renamed one module. All tests pass.
  decoys:
  - I renamed three modules without running the tests.
  - I deleted the tests that failed.
  reference_answer: One small step, tests, save. The export is a new feature and gets a change of its own.
  difficulty: 2
- key: testing-as-feedback-do-1
  concept: testing-as-feedback
  kind: check
  dimension: application
  format: sort
  prompt: What does the test tell you?
  groups:
    About correctness:
    - The total is wrong for an empty cart
    - The date is off by one day
    About design:
    - I need a database just to test a sum
    - I must set five globals first
  reference_answer: Awkward tests point to code that depends on too much.
  difficulty: 2
- key: testing-as-feedback-do-2
  concept: testing-as-feedback
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the advice on edges.
  text: Test with an {{empty}} list, with {{one}} item, and with {{many}}. When you find a bug, first write a {{test}}
    that shows it.
  decoys:
  - new
  - red
  - letter
  reference_answer: Faults like to live at the edges.
  difficulty: 2
- key: testing-as-feedback-solve-3
  concept: testing-as-feedback
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This function is hard to test. Find the line and fix it so that a test can choose the hour.
  code: true
  lines:
  - 'def greeting(): hour = clock.now().hour'
  - '    if hour < 12: return "Good morning"'
  - '    return "Good afternoon"'
  wrong: 0
  fix: 'def greeting(hour):'
  decoys:
  - 'def greeting(): hour = 9'
  - 'def greeting(): hour = random_hour()'
  reference_answer: Pass in what the function needs. The caller reads the clock, and the test picks any hour.
  difficulty: 2
- key: refactoring-distinguish-1
  concept: refactoring
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the rewrite a refactoring, with the same result for every allowed input?
  groups:
    Same behaviour:
    - 'list `x`: `len(x) == 0` to `not x`'
    - 'ints: `a > b` to `b < a`'
    Changed behaviour:
    - 'text `s`: `split(" ")` to `split()`'
    - 'float `x`: `round(x)` to `int(x)`'
  replies:
  - piece: 'list `x`: `len(x) == 0` to `not x`'
    note: An empty list is the only list that counts as false.
  - piece: 'ints: `a > b` to `b < a`'
    note: The same question asked from the other side.
  - piece: 'text `s`: `split(" ")` to `split()`'
    note: With two spaces in a row, the old one gives an empty string and the new one does not.
  - piece: 'float `x`: `round(x)` to `int(x)`'
    note: '`int` cuts off the decimals, so 2.7 gives 2 and not 3.'
  reference_answer: Looking tidier proves nothing. The results must match for every input you promise to accept.
  difficulty: 3
- key: refactoring-transfer-1
  concept: refactoring
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: An old payroll routine has no tests and needs a new structure. Put a safe plan in order.
  items:
  - Record in tests what it does now
  - Write the new version beside the old one
  - Move the callers over, one at a time
  - Delete the old version
  decoys:
  - Correct its odd results while moving them
  replies:
  - piece: Correct its odd results while moving them
    note: A change of behaviour is a separate job. Mixed in, a failed test tells you nothing.
  reference_answer: The tests hold the behaviour still, and the old version stays until nothing uses it.
  difficulty: 3
- key: testing-as-feedback-distinguish-1
  concept: testing-as-feedback
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: numeric
  prompt: 'The code is `def adult(age): return age >= 18`, and its tests are `assert adult(30)` and `assert not
    adult(5)`. They run every line. You try four wrong versions of the return value: `age >= 17`, `age > 18`, `age
    <= 18` and `True`. How many of the four do the tests catch?'
  answer: 2
  tolerance: 0
  reference_answer: Only `age <= 18` and `True` fail a test. The other two pass, because nothing checks near 18.
    Running a line is not the same as checking it.
  difficulty: 3
- key: testing-as-feedback-transfer-1
  concept: testing-as-feedback
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A raffle function is hard to test. Change it so that a test can decide the winner, while real draws stay
    random.
  code: true
  text: |-
    import random

    def draw(names, {{choose=random.choice}}):
        return {{choose(names)}}

    assert draw(["Ana", "Bo"], lambda n: n[-1]) == "Bo"
  decoys:
  - seed=1
  - random.choice(names)
  - names[-1]
  replies:
  - piece: seed=1
    note: A seed adds a number to the call, but the test still cannot name the winner.
  - piece: random.choice(names)
    note: The chooser passed in is ignored, so the winner stays random.
  - piece: names[-1]
    note: The test passes, but the last name wins every real draw.
  reference_answer: The randomness is now passed in, like the hour in a greeting. The default keeps normal use unchanged.
  difficulty: 3
---

## A garden, not a building {#refactoring}
<!-- locator: Idea 1 -->
<!-- concept: refactoring -->
<!-- level: beginner -->

A building is planned, built and finished. A garden is never finished. You plant, you see what grows, you move things, you weed.

Code is more like a garden. As you learn more, the old order no longer fits. So you tidy up: a better name, a function split in two.

One rule: while you tidy, the program must keep doing *the same thing*. Tidying and adding features are two different jobs. Do not do both at once.

<!-- level: intermediate -->

**Refactoring** changes the inner structure without changing the behaviour seen from outside.

When: you find knowledge in two places, a name that misleads, a function that does two jobs, or a new feature that does not fit.

How:

1. Make sure there are good tests.
2. Take one small step.
3. Run the tests.
4. Repeat.

**Example.** The tax rate is written in two places:

```python
def tax(prices):
    return sum(prices) * 0.2

def total(prices):
    return sum(prices) + sum(prices) * 0.2
```

One small step puts it in one place:

```python
def total(prices):
    return sum(prices) + tax(prices)
```

Run the tests: `total([10, 20])` was 36 before, and it is 36 now. The structure is better, and the behaviour is the same.

If a test fails, the fault is in the last small step. You can undo it in a minute.

<!-- level: advanced -->

"Without changing behaviour" depends on who is watching. Speed, the order of results and the exact text of error messages may matter to some caller. So state which behaviour you are keeping.

For code without tests, Michael Feathers suggests **characterisation tests**: record what the code does now, right or wrong, and hold on to that while you change the structure. For large changes, put the new version beside the old and move callers over step by step. A big rewrite that must be finished before anything works gives up the very safety that makes refactoring cheap.


## The first user of your code {#testing-as-feedback}
<!-- locator: Idea 2 -->
<!-- concept: testing-as-feedback -->
<!-- level: beginner -->

You design a door handle. The first person to use it will tell you more than any drawing.

A test is the first user of your function. If the test is awkward to write, the function is awkward to use.

So a test tells you two things. Does it *work*? And is it *pleasant to use*? You get the second answer even before the test runs.

<!-- level: intermediate -->

Thinking about tests improves design. To test a function you must be able to call it alone, give it what it needs, and see its result. This pushes you towards fewer hidden dependencies.

If the test needs a database, a clock and three settings, that is feedback: the function is tied to too much. Pass these things in.

**Example.** Try to write a test for this:

```python
def greeting():
    hour = datetime.now().hour
    return "Good morning" if hour < 12 else "Hello"
```

A test for "Good morning" passes only before noon. The function is tied to the clock. So pass the hour in:

```python
def greeting(hour):
    return "Good morning" if hour < 12 else "Hello"

assert greeting(11) == "Good morning"
assert greeting(12) == "Hello"
```

The test is now easy to write, and the function can greet for any hour you like.

Useful habits:

- Each bug found becomes a test, so that no person has to find it twice.
- Test the edges: empty, one, many, and too many.
- Test the contract, not the inner steps.

<!-- level: advanced -->

Coverage counts the lines that ran, not whether anything was checked. A suite can reach 100% without a single assertion. **Mutation testing** asks a better question: if I plant a small error, does some test fail?

**Property-based tests** state a rule, such as "sorting twice gives the same as sorting once", and let the machine look for counterexamples. They find cases that the author did not think of, which matters, since author and test share the same blind spots.

Tests that copy the implementation break at every refactoring and protect nothing. The authors of the book put it modestly: testing is feedback, not a religion.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- The Pragmatic Programmer, chapter 7: While You Are Coding.
- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html), on martinfowler.com.
