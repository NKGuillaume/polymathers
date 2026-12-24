---
slug: logic-of-statements
title: The logic of statements
objectives:
- Say when "and", "or" and "not" make a true statement
- Tell a conditional from its converse and its contrapositive
concepts:
- logical-connectives
- conditional-statements
exercises:
- key: logical-connectives-recall-1
  concept: logical-connectives
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In mathematics, when is "P or Q" true?
  options:
  - text: When at least one of them is true
    correct: true
  - text: When exactly one of them is true, never both
    note: That is "exclusive or". The mathematical "or" allows both.
  - text: Only when both P and Q are true
    note: That is "and".
  reference_answer: '"Or" is inclusive: one is enough, and both is fine.'
  difficulty: 1
- key: logical-connectives-recall-2
  concept: logical-connectives
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the negation of "It is cold and it is wet"?
  options:
  - text: It is not cold or it is not wet
    correct: true
  - text: It is not cold and it is not wet
    note: This says too much. Denying "both" only means that at least one fails.
  - text: It is cold or it is wet
    note: This does not deny anything. It is true whenever the original is.
  reference_answer: By De Morgan's law, "not both" means that at least one of them is missing.
  difficulty: 1
- key: logical-connectives-apply-1
  concept: logical-connectives
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A form accepts people who are "not (under 18 or without a ticket)". Who gets in?
  options:
  - text: Adults who have a ticket
    correct: true
  - text: Everyone who is an adult or has a ticket
    note: The "or" becomes "and" when the "not" moves inside.
  - text: Children who have a ticket
    note: Being under 18 makes the inner statement true, so "not" shuts them out.
  reference_answer: 'Not (A or B) is the same as (not A) and (not B): 18 or over, and with a ticket.'
  difficulty: 2
- key: conditional-statements-recall-1
  concept: conditional-statements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is "if P then Q" false?
  options:
  - text: When P is true and Q is false
    correct: true
  - text: When P is false and Q is true
    note: Nothing was promised when P is false, so the statement is still true.
  - text: When both P and Q are false
    note: With P false, the condition was never met, so the promise was not broken.
  reference_answer: A conditional is broken only if its condition holds and its result fails.
  difficulty: 1
- key: conditional-statements-recall-2
  concept: conditional-statements
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which statement always has the same truth value as "if P then Q"?
  options:
  - text: If not Q, then not P
    correct: true
  - text: If Q, then P
    note: This is the converse. It can be false when the original is true.
  - text: If not P, then not Q
    note: This is the inverse, which goes with the converse, not with the original.
  reference_answer: The contrapositive denies both parts and swaps them. It says the same thing.
  difficulty: 1
- key: conditional-statements-apply-1
  concept: conditional-statements
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"If a number is divisible by 6, it is even." What shows that the *converse* is false?'
  options:
  - text: 4 is even but not divisible by 6
    correct: true
  - text: 12 is even and divisible by 6
    note: This case fits the converse. It does not break it.
  - text: 9 is neither even nor divisible by 6
    note: Here the condition "it is even" fails, so nothing is tested.
  reference_answer: The converse says that every even number is divisible by 6. The number 4 breaks it.
  difficulty: 2
- key: conditional-statements-connect-1
  concept: conditional-statements
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Which statement is the negation of "if it rains, the match is off"?
  options:
  - text: It rains and the match is not off
    correct: true
  - text: If it rains, the match is not off
    note: A conditional is not denied by another conditional.
  - text: If it does not rain, the match is not off
    note: This is the inverse. It may be true together with the original.
  reference_answer: A conditional fails only when its first part holds and its second fails. So its negation is
    "P and not Q".
  difficulty: 3
- key: logical-connectives-do-1
  concept: logical-connectives
  kind: check
  dimension: application
  format: sort
  prompt: It is raining, and it is not cold. Which statements are true?
  groups:
    'True':
    - It is raining or it is cold
    - It is raining and it is not cold
    'False':
    - It is raining and it is cold
    - It is not raining
  reference_answer: '"Or" needs one true part. "And" needs both.'
  difficulty: 2
- key: logical-connectives-do-2
  concept: logical-connectives
  kind: check
  dimension: application
  format: blanks
  prompt: Move the "not" inside.
  text: 'Not (P and Q) means: not P {{or}} not Q. Not (P or Q) means: not P {{and}} not Q.'
  decoys:
  - if
  - then
  reference_answer: These are De Morgan's laws. The "not" goes to each part, and "and" and "or" swap.
  difficulty: 2
- key: logical-connectives-solve-3
  concept: logical-connectives
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Someone negates "the shop is open and it sells bread". Find the wrong line and fix it.
  lines:
  - 'Original: open and sells bread'
  - 'Negation: not open and does not sell bread'
  - So a shop that is open but has no bread makes the negation true
  wrong: 1
  fix: 'Negation: not open or does not sell bread'
  decoys:
  - 'Negation: open or sells bread'
  - 'Negation: if it is open, it sells bread'
  reference_answer: Denying "both" means that at least one part fails, so "and" becomes "or".
  difficulty: 2
- key: conditional-statements-do-1
  concept: conditional-statements
  kind: check
  dimension: application
  format: sort
  prompt: '"If it is a square, it is a rectangle." What is each statement?'
  groups:
    Contrapositive:
    - If it is not a rectangle, it is not a square
    Converse:
    - If it is a rectangle, it is a square
  reference_answer: The contrapositive is always equivalent to the original. The converse is not, and here it is
    false.
  difficulty: 2
- key: conditional-statements-do-2
  concept: conditional-statements
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the rule.
  text: '"If P then Q" is false only when P is {{true}} and Q is {{false}}. If P is false, the whole statement is
    {{still true}}.'
  decoys:
  - unknown
  - never true
  reference_answer: A promise with a condition is broken only if the condition is met.
  difficulty: 2
- key: conditional-statements-solve-3
  concept: conditional-statements
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: '"If you are late, you pay a fine." In which cases was the rule broken?'
  groups:
    Broken:
    - Late, and no fine
    Not broken:
    - Late, and a fine
    - On time, and no fine
    - On time, and a fine
  reference_answer: The rule says nothing about people who are on time. The last case may be unfair, but it does
    not break this rule.
  difficulty: 2
- key: logical-connectives-distinguish-1
  concept: logical-connectives
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each sentence denies something about A and B. Which denial is it?
  groups:
    Not (A or B):
    - Not A and not B
    - Neither A nor B
    Not (A and B):
    - Not A or not B
    - At least one of the two is false
  reference_answer: To deny "or", both must be false. To deny "and", one false part is enough.
  difficulty: 3
- key: logical-connectives-transfer-1
  concept: logical-connectives
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A program refuses entry if `not (has_card and not blocked)`. You want to write this without the brackets.
    Which condition does the same?
  options:
  - text: '`not has_card and blocked`'
    note: Then a visitor without a card who is not blocked would get in.
  - text: '`not has_card or blocked`'
    correct: true
  - text: '`not has_card or not blocked`'
    note: Then a visitor with a card who is not blocked would be refused.
  reference_answer: 'De Morgan''s law: the "not" goes to each part, and "and" becomes "or". The two "not" in front
    of `blocked` cancel. Mistakes in such conditions are a common cause of security holes.'
  difficulty: 3
- key: conditional-statements-distinguish-1
  concept: conditional-statements
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: '"The alarm rings only if a door is open." What follows?'
  options:
  - text: If a door is open, the alarm rings
    note: The sentence allows an open door without an alarm.
  - text: If the alarm rings, a door is open
    correct: true
  - text: If the alarm is silent, all doors are closed
    note: 'This is the same mistake: an open door need not set it off.'
  reference_answer: '"P only if Q" means "if P then Q". An open door is needed for the alarm, but it may not be
    enough.'
  difficulty: 3
- key: conditional-statements-transfer-1
  concept: conditional-statements
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: 'Rule: if a user is under 13, a parent''s address is on file. You see four records, each with one field
    hidden. Which hidden fields must you look at to find out whether the rule was broken?'
  groups:
    Must be checked:
    - Age 9, address hidden
    - No parent's address, age hidden
    Need not be checked:
    - Age 30, address hidden
    - With a parent's address, age hidden
  reference_answer: The rule is broken only by a child without an address. So check the child, and check the missing
    address. Most people want to check the record *with* an address, but nothing found there can break the rule.
  difficulty: 4
---

## Small words with exact meanings {#logical-connectives}
<!-- locator: Idea 1 -->
<!-- concept: logical-connectives -->
<!-- level: beginner -->

A café says: "Tea or coffee is included." May you have both? In daily speech you would ask. In mathematics the answer is fixed.

- **P and Q** is true only when both are true.
- **P or Q** is true when at least one is true. Both is fine.
- **Not P** is true when P is false.

Watch what happens to a "not" in front. "Not (rain and wind)" does not mean no rain and no wind. It means that at least one of them is missing.

<!-- level: intermediate -->

We write $P \land Q$ for "and", $P \lor Q$ for "or", and $\neg P$ for "not". A **truth table** lists every combination of truth values, so it settles any question about a compound statement.

Two statements are **equivalent** if they agree in every row. The most useful equivalences are De Morgan's laws:

- $\neg(P \land Q)$ is equivalent to $\neg P \lor \neg Q$
- $\neg(P \lor Q)$ is equivalent to $\neg P \land \neg Q$

The "not" moves inside, and "and" and "or" swap.

<!-- level: advanced -->

With $n$ letters a truth table has $2^n$ rows, so it always gives an answer but soon becomes too long. No method is known that is fast for every formula: deciding whether some row makes a formula true is the SAT problem, the first one shown to be NP-complete.

The three connectives are more than enough. Every truth table can be produced from "not" and "and" alone, or even from the single connective "not both" (NAND). This is why a whole computer can be built from one kind of gate.


## What "if" promises {#conditional-statements}
<!-- locator: Idea 2 -->
<!-- concept: conditional-statements -->
<!-- level: beginner -->

A parent says: "If you finish your homework, you can go out." When was the promise broken? Only in one case: you finished, and you were not allowed out.

If you did *not* finish, nothing was promised. So the statement is not broken, whatever happens.

Be careful about turning it around. "If it is a dog, it is an animal" is true. "If it is an animal, it is a dog" is not. But you may turn it around if you also deny both parts: "If it is not an animal, it is not a dog."

<!-- level: intermediate -->

$P \to Q$ is false only when $P$ is true and $Q$ is false. When $P$ is false, the statement is true, and is called **vacuously true**.

From $P \to Q$ you can build:

- the **converse** $Q \to P$, which may have a different truth value
- the **contrapositive** $\neg Q \to \neg P$, which is always equivalent to it

"$P$ if and only if $Q$", written $P \leftrightarrow Q$, says that both $P \to Q$ and $Q \to P$ hold.

<!-- level: advanced -->

$P \to Q$ is equivalent to $\neg P \lor Q$, and its negation is $P \land \neg Q$. The negation of a conditional is therefore not a conditional. This matters each time you look for a counterexample: you need a case where $P$ holds and $Q$ fails.

The mathematical "if" makes no claim about causes. "If 2 is odd, then the Moon is cheese" is true. Logics that demand a real link between the two halves, called relevance logics, exist, but ordinary mathematics does well without them.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- How to Prove It, chapter 1: Sentential logic.
- [Open Logic Project](https://openlogicproject.org/): a free textbook on formal logic.
