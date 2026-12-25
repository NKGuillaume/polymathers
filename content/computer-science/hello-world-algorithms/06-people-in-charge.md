---
slug: people-in-charge
title: People and machines, and who answers
objectives:
- Divide work between a person and a machine, and check the result
- Say what a real right to challenge a decision needs
concepts:
- human-machine-teams
- contestable-decisions
exercises:
- key: human-machine-teams-recall-1
  concept: human-machine-teams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does a second checker help most?
  options:
  - text: When it makes different errors
    correct: true
  - text: When it always agrees with the first
    note: Then it adds no information at all.
  - text: When it is a machine and not a person
    note: A machine that shares the person's errors adds nothing.
  reference_answer: Two views help only where they differ.
  difficulty: 1
- key: human-machine-teams-recall-2
  concept: human-machine-teams
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What did the review of 106 experiments find on average?
  options:
  - text: Teams did worse than the better of the two alone
    correct: true
  - text: Teams always did better than people or AI alone
    note: This is what many expect, but it was not the average result.
  - text: AI alone did better than people in every task
    note: In some tasks people did better, and then teams tended to gain.
  reference_answer: A team has to be tested, like any other tool.
  difficulty: 1
- key: human-machine-teams-apply-1
  concept: human-machine-teams
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A machine is sure about 900 of 1,000 forms, and gets 2% of these wrong. A person does the other 100, and
    gets 6% wrong. How many errors do you expect in all?
  answer: 24
  tolerance: 0
  unit: errors
  reference_answer: $18 + 6 = 24$.
  difficulty: 2
- key: contestable-decisions-recall-1
  concept: contestable-decisions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What must a reviewer have to make an appeal real?
  options:
  - text: The power to change the result
    correct: true
  - text: A copy of the computer's program
    note: Reading the program is seldom needed, and does not help if nothing can be changed.
  - text: A promise that the system is accurate
    note: Even an accurate system makes errors in single cases.
  reference_answer: A review that can only confirm is a rubber stamp.
  difficulty: 1
- key: contestable-decisions-recall-2
  concept: contestable-decisions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When does Article 22 of the GDPR apply?
  options:
  - text: For serious decisions by machines alone
    correct: true
  - text: For each use of a computer in an office
    note: It is about decisions with legal or similar effects.
  - text: For decisions made by people without a machine
    note: It deals with automated decisions.
  reference_answer: The effect must be serious, and no person takes a real part.
  difficulty: 1
- key: contestable-decisions-apply-1
  concept: contestable-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An office refuses 1,000 requests. 40 people appeal, and 30 of them win. What can you safely conclude?
  options:
  - text: At least 30 refusals were wrong
    correct: true
  - text: 750 of the refusals were wrong
    note: Those who appeal are not a random sample of all.
  - text: The other 960 were all correct
    note: Many people do not appeal, even if they were wronged.
  reference_answer: The appeals show a problem, but not its full size. For that, check a random sample.
  difficulty: 2
- key: contestable-decisions-connect-1
  concept: contestable-decisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'An office says: "A person approves each decision." The person has five seconds a case and has never changed
    one. What is missing?'
  options:
  - text: Time and power to disagree
    correct: true
  - text: A second machine to check the first one
    note: The person would still be a rubber stamp.
  - text: Nothing, since a person is in the loop
    note: A person who cannot disagree adds only a signature.
  reference_answer: Without them there is neither a team nor a real review.
  difficulty: 3
- key: human-machine-teams-do-1
  concept: human-machine-teams
  kind: check
  dimension: application
  format: blanks
  prompt: A machine is sure about 700 of 1,000 photos, with 2% errors. On the other 300 it is wrong in 40%. A person
    gets 5% wrong on any photo.
  text: The machine alone makes {{134}} errors, and the person alone {{50}}. If the person takes the 300 hard ones,
    the team makes {{29}} errors.
  decoys:
  - '14'
  - '120'
  - '64'
  reference_answer: 'Machine: $14 + 120 = 134$. Team: $14 + 15 = 29$.'
  difficulty: 2
- key: human-machine-teams-do-2
  concept: human-machine-teams
  kind: check
  dimension: application
  format: sort
  prompt: Is it a real team, or a rubber stamp?
  groups:
    Real team:
    - The person notes their own view before seeing the machine's
    - The unsure cases go to a person with enough time
    Rubber stamp:
    - The person confirms 400 results an hour
    - Whoever disagrees with the machine has to justify it, and nobody else does
  reference_answer: Look at time, order and cost. If disagreeing is expensive, people stop doing it.
  difficulty: 2
- key: human-machine-teams-solve-3
  concept: human-machine-teams
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan to test a team of doctors and an AI. Find the step that is missing the point, and fix it.
  lines:
  - Measure how well the doctors do alone.
  - Measure how well the AI does alone.
  - Assume that the two together do better.
  - Check separately the cases in which they disagree.
  wrong: 2
  fix: Measure how well the two do together.
  decoys:
  - Assume that the two together do as well as the AI.
  - Measure how fast the AI does it alone.
  reference_answer: In many experiments the team did worse than the better of the two. Only a test can tell.
  difficulty: 2
- key: contestable-decisions-do-1
  concept: contestable-decisions
  kind: check
  dimension: application
  format: order
  prompt: Put the path of a good appeal in order.
  items:
  - You learn that a decision was made
  - You are told the reason
  - You show why the reason is wrong
  - A person with authority looks again
  - The decision is changed
  - Afterwards the error is repaired in the system, for others too
  reference_answer: If one step is missing, the later ones are out of reach.
  difficulty: 2
- key: contestable-decisions-do-2
  concept: contestable-decisions
  kind: check
  dimension: application
  format: sort
  prompt: Which part of a contestable decision is it?
  groups:
    Notice:
    - '"This result was produced by a program"'
    Reason:
    - '"You were refused because your address could not be confirmed"'
    Review:
    - '"A member of staff will look at it again and may change it"'
  reference_answer: Without a notice you do not know that there is something to challenge. Without a reason you
    do not know what to say.
  difficulty: 2
- key: contestable-decisions-solve-3
  concept: contestable-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Of 2,000 refusals, 50 people appeal and 20 of them win. A check of 100 refusals picked at random then
    finds 6 that are wrong.
  text: Of the appeals, {{40%}} succeed. The random check suggests that about {{6%}} of all refusals are wrong.
    This would be about {{120}} people, so about {{100}} of them got no correction.
  decoys:
  - 20%
  - '800'
  - '20'
  reference_answer: $2{,}000 \times 0.06 = 120$, and only 20 were put right. Appeals alone show neither the share
    nor the number.
  difficulty: 3
- key: human-machine-teams-distinguish-1
  concept: human-machine-teams
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: There are 100 faults. An inspector misses numbers 1 to 20. Partner X misses 5, all among those 20. Partner Y misses 30, numbers 41 to 70. A fault is caught if either flags it. Which pair catches more?
  options:
  - text: The inspector with Y
    correct: true
  - text: The inspector with X
    note: X is better alone, but the 5 it misses are missed by the inspector too.
  - text: Both pairs catch the same
    note: 'Count the faults that both members miss: 5 with X, 0 with Y.'
  reference_answer: With X, 5 faults are missed by both. With Y, none is, though Y alone is much worse than X.
  difficulty: 3
- key: human-machine-teams-transfer-1
  concept: human-machine-teams
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: A machine handles the 800 cases it is sure of, claiming 1% errors. In a new season, a check of 200 of them finds 30 wrong. A person gets 5% wrong on any case.
  text: About {{15%}} of the sure cases are now wrong, about {{120}} of the 800. The person would get about {{40}} of them wrong.
  decoys:
  - 5%
  - '30'
  - '8'
  replies:
  - piece: 5%
    note: That is the person's error rate. The check found 30 in 200.
  - piece: '30'
    note: That is the number found in the sample of 200, not in all 800.
  - piece: '8'
    note: That is 1% of 800, the claim that the check has just overturned.
  reference_answer: 30 / 200 = 15%, so about 120 of 800 are wrong, against 40 for the person. Sureness has to be checked again.
  difficulty: 3
- key: contestable-decisions-distinguish-1
  concept: contestable-decisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A firm refuses a request. Can the refusal be contested, or does it only look that way?
  groups:
    Can be contested:
    - Reason given, and a manager can reverse
    - Facts shown, and a reviewer can redo it
    Only looks that way:
    - Code is public, but results are final
    - Help line explains but cannot change it
  replies:
  - piece: Reason given, and a manager can reverse
    note: There is something to answer and someone with power.
  - piece: Facts shown, and a reviewer can redo it
    note: You can correct the facts, and the result can change.
  - piece: Code is public, but results are final
    note: Reading the program changes nothing for you.
  - piece: Help line explains but cannot change it
    note: An explanation without power is not a review.
  reference_answer: Telling and explaining are not enough. Someone must be able to change the result.
  difficulty: 3
- key: contestable-decisions-transfer-1
  concept: contestable-decisions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A market site suspends sellers by program. One step stops the appeal from being real. Fix it.
  lines:
  - Tell the seller that a program suspended them.
  - Say which listing broke which rule.
  - Staff who can only confirm it read the reply.
  - Fix a faulty rule, for other sellers too.
  wrong: 2
  fix: Staff who can restore the account read the reply.
  decoys:
  - A second program with the same rule reads it.
  - Staff read the reply and send the same letter.
  replies:
  - piece: A second program with the same rule reads it.
    note: The same rule will give the same answer, and no person looks.
  - piece: Staff read the reply and send the same letter.
    note: Reading is not reviewing if the answer is fixed in advance.
  reference_answer: A review needs someone who can restore the account.
  difficulty: 3
---

## Who does what {#human-machine-teams}
<!-- locator: Idea 1 -->
<!-- concept: human-machine-teams -->
<!-- level: beginner -->

Two friends check a long text for mistakes. If both miss the same ones, the second friend is no help. If one is good at spelling and the other at sums, together they find much more.

A person and a machine can be such a pair. The machine never gets tired, and looks at every line. The person knows what the text is *for*, and notices when something is strange.

But a pair is not better just because it is a pair. You have to count: alone, alone, and together.

<!-- level: intermediate -->

A team gains when the two make **different errors** and somebody knows whom to believe when.

One way is to divide by **confidence**. A machine sorts 1,000 letters. It is sure about 800 of them, with 1% errors: 8. On the other 200 it is wrong in 30% of cases: 60. A person gets 5% wrong on any letter.

- Machine alone: $8 + 60 = 68$ errors
- Person alone: $1{,}000 \times 0.05 = 50$ errors
- Machine for the sure ones, person for the rest: $8 + 10 = 18$ errors

Another way: the person judges first, and only then sees the machine's view.

<!-- level: advanced -->

Do such teams work in real studies? A review of 106 experiments (2024) found that, on average, people with AI did *worse* than the better of the two alone. There were losses above all in tasks of deciding, and gains more often in tasks of creating. Where the person alone was better than the AI, adding the AI tended to help.

So "a human in the loop" is no guarantee. If a person has ten seconds for each case and is measured by speed, they will become a rubber stamp.

The division by confidence has a weak spot as well. It needs a machine that knows when it is unsure, and in new situations a machine may be sure and wrong. So check a sample of the sure cases too.


## Somebody must be able to say yes {#contestable-decisions}
<!-- locator: Idea 2 -->
<!-- concept: contestable-decisions -->
<!-- level: beginner -->

"Your application was refused." By whom? "By the system." Why? "The system does not say." Whom can I ask? "Nobody can change it."

That is a wall and not a decision.

Now a better office: "You were refused because we have no proof of your address. If that is wrong, send us a letter. Kim will look at it, and Kim can change the result."

Both offices may use the same computer. Only in the second one can a mistake be put right.

<!-- level: intermediate -->

A decision is **contestable** if there is:

1. **Notice**: you learn that a decision was made, and that a machine took part.
2. **Reason**: you learn what counted, so that you can answer it.
3. **Review**: a person looks again, with the time and the *power* to change it.
4. **Repair**: the error is corrected, for you and in the system.

**Accountability** means that a named person or body answers for the result. A machine cannot.

In the EU, Article 22 of the GDPR restricts decisions with serious effects made by machines *alone*. Where they are allowed by contract or consent, you may ask for a person and contest the result.

<!-- level: advanced -->

The word "alone" matters. If a person takes part in a meaningful way, Article 22 may not apply, so a rubber stamp could be used to avoid it. The UK replaced its version in 2025. There, a decision counts as automated if there is no *meaningful* human involvement, and people must be able to be heard, to get a person to step in and to contest it. How much of an explanation the law requires is debated.

Appeals are also data. If 30 of 40 appeals succeed, something is wrong. But you cannot conclude that 75% of *all* refusals were wrong, since those who appeal are not a random sample. Nor does silence prove that the rest were right. Many people never appeal.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its closing theme of people and machines working together.
- [When combinations of humans and AI are useful](https://www.nature.com/articles/s41562-024-02024-1), Vaccaro and colleagues, Nature Human Behaviour (2024).
- [Article 22 of the GDPR](https://gdpr-info.eu/art-22-gdpr/), the European rule on decisions made by machines alone.
