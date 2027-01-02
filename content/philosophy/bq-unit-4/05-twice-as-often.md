---
slug: twice-as-often
title: Twice as often
objectives:
- Find out how two honest reports can contradict each other
- Point to the evidence, choose an action, and name what would prove you wrong
concepts:
- claim-and-evidence
exercises:
- key: two-reports
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - good      A 50 of 100, B 100 of 150
  - refused   A 50, B 50
  - of these  A 40 bad, B 40 bad
  - rest      A 10 good, B 10 good
  solved:
  - Two reports, two questions. What does each one divide by?
  - Look for the line that differs between the groups before the score does anything.
  - 'Smaller case: 2 wrong marks among 10 good ones, or among 20.'
  parts:
  - kind: choice
    ask: 'Your claim: who’s wrong?'
    right:
    - 'Neither: they measure two different things'
    wrong:
    - t: Report 1, because its figures were made up
      note: 40 of 50 in both groups. That’s right.
    - t: Report 2, because it mixed up the two groups
      note: 10 of 50 is 20%, 10 of 100 is 10%. That’s right as well.
    reply: One divides by those turned down, the other by the good borrowers.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 1
    miss: Which line differs before the score does anything?
    isLog: true
    reply: In A there are only half as many good borrowers.
  - kind: fix
    ask: 'Your action: what does the bank do first?'
    text: 'the board: {{decides which error counts}}'
    tiles:
    - t: buy a faster computer
      note: It would find the same numbers.
    - t: throw away report 2
      note: Then those turned down are still standing there.
    reply: Nobody can work that out. Somebody has to decide it, give reasons, and sign it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Of those turned down in A, far fewer were bad
    wrong:
    - t: People in group B also complain a lot about it
      note: They may have reasons of their own.
    - t: The score has been in use for ten years
      note: That says nothing about what it measures.
    reply: Then the score wouldn’t mean the same in both, and report 1 would be wrong.
  prompt: 'A bank’s score turns down applicants who probably won’t repay. Report 1: “Same score, same risk in both
    groups. All fair.” Report 2: “Good borrowers from group A are turned down twice as often as those from B!” Look
    at the log.'
  reference_answer: 80% of the refusals are right in both groups. 20% against 10% of good borrowers are refused.
    Both true at once.
  difficulty: 4
- key: two-reports-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - 'searched  hall 1: 40, hall 2: 40'
  - 'honest    hall 1: 50, hall 2: 200'
  - found     30 in each hall
  - for none  10 in each hall
  solved:
  - Two reports, two questions. What does each one divide by?
  - Look for the line that differs between the groups before the score does anything.
  - 'Smaller case: 2 wrong marks among 10 good ones, or among 20.'
  parts:
  - kind: choice
    ask: 'Your claim: who’s wrong?'
    right:
    - 'Neither: they divide by different things'
    wrong:
    - t: Report 1, since searches are never justified
      note: 30 of 40 found something.
    - t: Report 2, since honest people aren’t searched
      note: 10 of them were, in each hall.
    reply: By those searched, or by all the honest ones.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line makes the 10 weigh differently?
    isLog: true
    reply: 10 of 50, or 10 of 200.
  - kind: fix
    ask: 'Your action: what should customs do first?'
    text: 'ask: {{why are the halls different?}}'
    tiles:
    - t: which hall is nicer?
      note: That doesn’t help the honest traveler.
    - t: who wrote report 2?
      note: It’s right, whoever wrote it.
    reply: Maybe all the flights from one country land in hall 1. Then that’s the thing to talk about.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - In hall 2, nearly all searches find something
    wrong:
    - t: Travelers in hall 1 are far more impatient
      note: They’ve been waiting longer.
    - t: The program is used in other countries
      note: That says nothing about these halls.
    reply: Then searches wouldn’t be justified equally often.
  prompt: 'Customs uses a program to pick suitcases. Report 1: “Searches are justified equally often in both halls.”
    Report 2: “Honest travelers in hall 1 are searched four times as often!” Look at the log.'
  reference_answer: The same 10 needless searches fall on 50 honest people in one hall and on 200 in the other.
  difficulty: 4
  case_of: two-reports
- key: two-reports-3
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - warned      East 80, West 80
  - would quit  60 in each
  - would stay  East 100, West 300
  - for nothing 20 in each
  solved:
  - Two reports, two questions. What does each one divide by?
  - Look for the line that differs between the groups before the score does anything.
  - 'Smaller case: 2 wrong marks among 10 good ones, or among 20.'
  parts:
  - kind: choice
    ask: 'Your claim: who’s wrong?'
    right:
    - 'Neither: two questions, two right answers'
    wrong:
    - t: Report 1, as it’s from the makers
      note: Who it’s from doesn’t make it wrong. 60 of 80 is right.
    - t: Report 2, as the number is the same
      note: 20 each. But of how many?
    reply: 20 of 100, or 20 of 300.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: Which line makes 20 a lot at one school and little at the other?
    isLog: true
    reply: 100 who’d stay anyway, against 300.
  - kind: fix
    ask: 'Your action: what would take the sting out of the mistake?'
    text: 'counseling: {{offered, not required}}'
    tiles:
    - t: twice a week
      note: Then a wrong warning hurts twice as much.
    - t: only at East
      note: That’s where most are warned for nothing.
    reply: If a wrong warning costs nobody anything, it matters much less who gets it.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - At West, hardly any warnings are right
    wrong:
    - t: At East, the building is much older
      note: Maybe a cause of something. Not of this.
    - t: Counselors enjoy their work at both
      note: Nice, and no evidence.
    reply: Then report 1 would be false.
  prompt: 'A program warns schools of students who might drop out. They then have to see a counselor every week.
    Report 1: “A warning is right equally often at both schools.” Report 2: “At the East school, three times as
    many get one for nothing!” Look at the log.'
  reference_answer: Sometimes you don’t need a better score. You need a kinder consequence.
  difficulty: 4
  case_of: two-reports
- key: fact-or-choice
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Look it up:
    - How many good borrowers were refused?
    - Why do fewer repay in group A?
    Decide it:
    - Is a refusal worse than a loss for the bank?
    - Who signs for the rule?
  replies:
  - piece: Why do fewer repay in group A?
    note: 'You can investigate that: wages, rents, interest.'
  prompt: The bank’s meeting. What can be looked up, and what has to be decided?
  reference_answer: Even the best numbers don’t tell you what they’re worth.
  difficulty: 2
- key: fact-or-choice-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: sort
  groups:
    Look it up:
    - How often does it prevent flu?
    - How many get a sore arm?
    Decide it:
    - May we require it?
    - How much is one sick day worth to us?
  replies:
  - piece: How much is one sick day worth to us?
    note: You can count the costs. What you’d give for it is up to you.
  prompt: An argument about a flu shot for the staff. What can be looked up, what has to be decided?
  reference_answer: First look things up, so that you don’t argue about what anyone could look up.
  difficulty: 2
  case_of: fact-or-choice
- key: score-recall-1
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How can both reports be true?
  reference_answer: The same table, read from two sides.
  difficulty: 1
  text: One looks at all who were {{refused}} and asks how many of them were bad. The other looks at all {{good}}
    borrowers and asks how many were refused. If the groups {{differ}}, the answers can part.
  decoys:
  - rich
  - agree
  - asked
- key: score-recall-2
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: 20 of 80 good applicants were refused. How many percent is that?
  reference_answer: 20 ÷ 80.
  difficulty: 2
  answer: 25
  tolerance: 0
  unit: '%'
- key: score-recall-3
  concept: claim-and-evidence
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the bank’s way out in order.
  reference_answer: 'Facts, cause, values, responsibility: that’s the whole unit.'
  difficulty: 2
  items:
  - Check whether both reports are right
  - Find the reason for the difference
  - Decide which mistake is worse, and say why
  - Name who signs, and who can object
- key: score-apply-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The bank’s boss: “We don’t want to decide that. Let the computer do it.” What has she done?'
  reference_answer: Not deciding is a decision, if you know what will go on.
  difficulty: 2
  options:
  - text: Decided to leave it as it is
    correct: true
  - text: Nothing, so she’s out of it
    note: She could have changed it, and she knew. Remember the three questions.
  - text: Given the computer a say
    note: It can’t want anything. It carries on with what was set.
- key: score-apply-2
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'One way out: everybody who’s refused can have a person look at it again. What has to be true so that
    it helps?'
  reference_answer: Facts, time and the power to change it. Otherwise it’s only a politer no.
  difficulty: 3
  options:
  - text: That person can see the facts and say yes
    correct: true
  - text: That person is friendly on the phone
    note: Nice, but it doesn’t get anybody a loan.
  - text: That person has the score in front of them
    note: And then simply reads it out? They need more than that.
- key: score-distinguish-1
  concept: claim-and-evidence
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the score *wrong*, or is it *right and still unfair*?
  reference_answer: The first kind gets repaired. The second has to be talked about.
  difficulty: 3
  groups:
    Wrong:
    - It mixes up two people with the same name
    - It counts a paid loan as unpaid
    Right and still unfair:
    - It predicts well, since poor areas pay higher interest
    - It’s right about the group and hits a good borrower
  replies:
  - piece: It predicts well, since poor areas pay higher interest
    note: Who pays more interest finds it harder to repay. The score then confirms it.
- key: score-transfer-1
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Two hospitals. “In both, 9 of 10 operations go well!” One patient group: “At yours, twice as many of
    us die!” What would you ask for first?'
  reference_answer: Both might be right. Look at what each of them divides by.
  difficulty: 3
  options:
  - text: The table with all the cases by group
    correct: true
  - text: An apology from the hospital
    note: Maybe later. First you have to know what happened.
  - text: A vote on which of the hospitals is better
    note: Votes don’t tell you who died of what.
- key: score-connect-1
  concept: claim-and-evidence
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The minutes have one line that doesn’t follow. Fix it.
  reference_answer: The numbers bring you to the door. You have to go through it yourself.
  difficulty: 3
  lines:
  - Both reports are right
  - So the numbers decide for us
  - We say which mistake is worse
  - Ms. Ott signs the rule
  wrong: 1
  fix: So the numbers leave us a choice
  decoys:
  - So both reports are useless
  - So nobody has to decide
  replies:
  - piece: So both reports are useless
    note: They show exactly where the choice is.
  - piece: So nobody has to decide
    note: Lines 3 and 4 say otherwise.
---

## Two reports on one table {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: claim-and-evidence -->
<!-- short -->

At the bank, two reports lie next to each other. One says “fair”. The other says “twice as often”. Both authors swear that they counted correctly.

Say what’s going on, show the line that proves it, choose an action, and say what would change your mind.

<!-- task: two-reports -->

<!-- task: fact-or-choice -->

### Case closed
Nobody lied. They used **two meanings of “fair”**, and nobody had chosen one. The mistake wasn’t in the score. It was the empty line under it: *Decided by: ____*

## What went wrong {#full-1}
<!-- locator: Full text -->

The score does what it was built for. It says how likely someone is to repay, and it’s right equally often in both groups. The bank looked at that and wrote “fair” on it.

In group A, 50 of 100 would repay, in B, 100 of 150. Each group gets 10 wrong refusals. In A they’re spread over 50 good borrowers, in B over 100. That’s why an honest person in A runs twice the risk.

Now the unit:

- **Justice:** if you didn’t know whether you’d be in A or B, which rule would you want?
- **Two meanings of fair:** you can’t have both as long as the groups differ.
- **Responsibility:** now that the board knows, it can’t say “the program did it” any more.
- **The decision:** which mistake is worse, who signs, and did anyone ask those who were refused?

And behind it all: **why** do fewer people in A repay? If it’s because they’re charged more, the score measures something that the bank itself has helped to make.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Algorithmic Fairness](https://plato.stanford.edu/entries/algorithmic-fairness/) on the two measures and many more.
- [Inherent Trade-Offs in the Fair Determination of Risk Scores](https://arxiv.org/abs/1609.05807) the proof that you have to choose.
