---
slug: evidence-and-fallacies
title: Good evidence, bad moves
objectives:
- Judge how strongly evidence supports a conclusion
- Name a fallacy, and say exactly why it fails
concepts:
- induction
- fallacies
exercises:
- key: induction-recall-1
  concept: induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a strong inductive argument provide?
  options:
  - text: A conclusion that is probably true, given the premises
    correct: true
  - text: A conclusion that must be true, given the premises
    note: That is a valid deductive argument.
  - text: A conclusion that cannot be tested
    note: Inductive conclusions can be tested, and new evidence can overturn them.
  reference_answer: Induction gives probability rather than certainty.
  difficulty: 1
- key: induction-recall-2
  concept: induction
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which feature makes a sample better evidence about a whole group?
  options:
  - text: It varies in the same ways as the group
    correct: true
  - text: It contains people you know well
    note: Knowing them well does not make them typical.
  - text: It agrees with what you expected
    note: That may only show that the sample was chosen to fit.
  reference_answer: A representative sample supports a generalisation. A biased one misleads however large it is.
  difficulty: 1
- key: induction-apply-1
  concept: induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which argument is inductively the strongest?
  options:
  - text: Forty varied tests found no leak, so this tank probably does not leak
    correct: true
  - text: Forty varied tests found no leak, so this tank can never leak
    note: The evidence is the same, but "never" claims far more than it supports.
  - text: One test found no leak, so this tank probably does not leak
    note: The claim is modest, but there is much less evidence behind it.
  reference_answer: Strength depends on the evidence *and* on how much the conclusion claims.
  difficulty: 2
- key: induction-apply-2
  concept: induction
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An online poll of 100,000 readers of a cycling magazine finds that 90% want more cycle lanes. What is
    the main weakness as evidence about the whole city?
  options:
  - text: Its readers are not typical of the city
    correct: true
  - text: The sample is too small
    note: 100,000 is very large. Size cannot repair a biased sample.
  - text: Polls can never support a conclusion
    note: Polls of representative samples give good inductive evidence.
  reference_answer: People who read a cycling magazine are much more likely to want cycle lanes than others are.
  difficulty: 3
- key: fallacies-recall-1
  concept: fallacies
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a straw man?
  options:
  - text: Misrepresenting a view to make it easier to attack
    correct: true
  - text: Attacking the person who holds a view
    note: That is ad hominem.
  - text: Presenting two options as if there were no others
    note: That is a false dilemma.
  reference_answer: The attacker knocks down a view that nobody holds, and the real one is untouched.
  difficulty: 1
- key: fallacies-recall-2
  concept: fallacies
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is wrong with an argument that begs the question?
  options:
  - text: It assumes what it sets out to prove
    correct: true
  - text: It raises a question without answering it
    note: That is the everyday use of the phrase. In logic it means arguing in a circle.
  - text: It relies on too few examples
    note: That is a hasty generalisation.
  reference_answer: If you doubt the conclusion, you must already doubt the premise, so you are given no new reason.
  difficulty: 1
- key: fallacies-apply-1
  concept: fallacies
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Crime fell after the new mayor took office, so the mayor reduced crime." Which fallacy is this?'
  options:
  - text: Post hoc
    correct: true
  - text: Appeal to popularity
    note: Nobody's opinion is being counted here.
  - text: False dilemma
    note: No choice between two options is being offered.
  reference_answer: One thing following another does not show that it was caused by it. Crime may have been falling
    already.
  difficulty: 2
- key: fallacies-apply-2
  concept: fallacies
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Which of these appeals to a person's character or position is *not* a fallacy?
  options:
  - text: '"Don''t rely on his account of the crash; he was paid to give it"'
    correct: true
  - text: '"Her proof must be wrong; she failed school maths"'
    note: A proof stands or falls on its steps, whoever wrote them.
  - text: '"He''s a hypocrite, so his argument against smoking fails"'
    note: He may smoke and still have a sound argument.
  reference_answer: Testimony asks for trust, so reasons to doubt the witness are relevant. Arguments can be checked
    on their own.
  difficulty: 3
- key: fallacies-connect-1
  concept: fallacies
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: '"All the successful people I read about dropped out of college, so dropping out leads to success." What
    is the best criticism?'
  options:
  - text: The sample leaves out failed dropouts
    correct: true
  - text: The premise must be false
    note: It may be quite true. The problem is what it is used to show.
  - text: It attacks people who finished college
    note: Nobody is attacked. The fault is in the evidence.
  reference_answer: Books are written about those who succeeded. A biased sample gives weak inductive support, however
    true the examples are.
  difficulty: 3
- key: induction-do-1
  concept: induction
  kind: check
  dimension: application
  format: order
  prompt: You want to know whether the people of a town are friendly. Put this evidence in order, from the weakest
    to the strongest.
  items:
  - One person was rude to you at the station
  - Three people at one party were friendly
  - Hundreds of visitors, all year round, say people were friendly
  reference_answer: More cases make a better bet, and so do more varied ones.
  difficulty: 2
- key: induction-do-2
  concept: induction
  kind: check
  dimension: application
  format: sort
  prompt: Which conclusions are guaranteed by their reasons, and which are only good bets?
  groups:
    Guaranteed:
    - All squares have four sides, and this is a square, so it has four sides
    A good bet:
    - The sun has always risen, so it will rise tomorrow
    - Every swan I have seen is white, so the next one will be
  reference_answer: Inductive reasoning goes from what we have seen to what we have not. It can be very strong without
    being certain.
  difficulty: 2
- key: induction-solve-3
  concept: induction
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One step in this survey ruins the conclusion. Find it and fix it.
  lines:
  - We want to know how many adults in the city exercise.
  - We asked 500 people as they left a gym.
  - 90% said that they exercise every week.
  - So most adults in the city exercise.
  wrong: 1
  fix: We asked 500 people picked at random from the whole city.
  decoys:
  - We asked 5,000 people as they left a gym.
  - We asked 500 people twice.
  reference_answer: People leaving a gym are not typical. Asking more of them does not help. A random sample does.
  difficulty: 2
- key: fallacies-do-1
  concept: fallacies
  kind: check
  dimension: application
  format: sort
  prompt: Which bad move is each one?
  groups:
    Straw man:
    - You want fewer cars? So you want everyone to stay at home!
    Ad hominem:
    - You can't be right about tax. You're divorced.
    False dilemma:
    - Either you support the plan or you don't care.
  reference_answer: The first attacks something nobody said, the second attacks the person, and the third hides
    the other options.
  difficulty: 2
- key: fallacies-do-2
  concept: fallacies
  kind: check
  dimension: application
  format: fix
  prompt: One reply here is a straw man. Find it and replace it with a fair one.
  lines:
  - 'Ana: "I think we should have less homework."'
  - 'Ben: "So you think school is a waste of time?"'
  - 'Ana: "No. I think an hour is enough."'
  wrong: 1
  fix: 'Ben: "How much less, and why?"'
  decoys:
  - 'Ben: "You''re just lazy."'
  - 'Ben: "Either we have homework or we learn nothing."'
  reference_answer: A fair reply answers what was said. The other two replies are an ad hominem and a false dilemma.
  difficulty: 2
- key: fallacies-solve-3
  concept: fallacies
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Say what went wrong, in plain words.
  text: '"You can''t trust her on climate. She drives a car." This attacks the {{person}}, not the {{claim}}. Her
    driving does not show that what she says is {{false}}.'
  decoys:
  - evidence
  - 'true'
  - weather
  reference_answer: This is an ad hominem. Somebody can act badly and still be right.
  difficulty: 2
- key: induction-distinguish-1
  concept: induction
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '"200 riders at six stations mostly want later trains, so most riders do." New facts can weaken a good
    bet. Which of these do?'
  groups:
    Weakens it:
    - All six stations serve night workers
    - Only riders on late trains were asked
    Does not:
    - A survey on every line agrees
    - The people asking wore blue coats
  replies:
  - piece: All six stations serve night workers
    note: The riders asked are not like riders in general.
  - piece: Only riders on late trains were asked
    note: Those people are the most likely to want late trains.
  - piece: A survey on every line agrees
    note: More and wider evidence makes the bet better.
  - piece: The people asking wore blue coats
    note: The colour of a coat has no bearing on the sample.
  reference_answer: A new fact can sink an inductive argument even though the old premise stays true.
  difficulty: 3
- key: induction-transfer-1
  concept: induction
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Name the form of each new piece of reasoning.
  text: '"Pigs digest much as we do, so this sugar probably acts alike in us" is from {{analogy}}. "The lock is
    cut and the bike is gone, so it was likely stolen" is inference to the best {{explanation}}. "Eggs sampled from
    all farms were mostly fresh, so most eggs are" is a {{generalisation}}.'
  decoys:
  - deduction
  - guess
  - definition
  replies:
  - piece: deduction
    note: None of these claims that the conclusion must be true.
  - piece: guess
    note: 'The form is called inference to the best explanation: it weighs what accounts for the facts.'
  - piece: definition
    note: No word is being defined. Evidence is being used.
  reference_answer: Likeness, best account of the facts, and sample to whole are three inductive forms.
  difficulty: 3
- key: fallacies-distinguish-1
  concept: fallacies
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Some moves look like fallacies but are reasonable. Sort these.
  groups:
    Fallacy:
    - One late essay, and you will end up homeless
    - A famous singer says this cures flu, so it does
    Reasonable:
    - The contract adds a fee monthly, so debt will grow
    - My dentist sees decay, so I likely need a filling
  replies:
  - piece: One late essay, and you will end up homeless
    note: 'A slippery slope: no step in between is supported.'
  - piece: A famous singer says this cures flu, so it does
    note: Fame in music is no expertise in medicine.
  - piece: The contract adds a fee monthly, so debt will grow
    note: Each step of this slope is supported.
  - piece: My dentist sees decay, so I likely need a filling
    note: Relying on a genuine expert in their field is reasonable.
  reference_answer: Whether a move is a fallacy depends on whether it really supports the conclusion here.
  difficulty: 3
- key: fallacies-transfer-1
  concept: fallacies
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: sort
  prompt: Which fallacy is each new case?
  groups:
    Equivocation:
    - A sign says "fine for parking", so parking is fine
    - A feather is light, and light is not dark, so no feather is dark
    Begging the question:
    - 'The app is honest: it says so, and honest apps do not lie'
    Appeal to popularity:
    - Millions follow this diet, so it works
  replies:
  - piece: A sign says "fine for parking", so parking is fine
    note: '"Fine" shifts from a penalty to all right.'
  - piece: A feather is light, and light is not dark, so no feather is dark
    note: '"Light" shifts from weight to colour.'
  - piece: 'The app is honest: it says so, and honest apps do not lie'
    note: Trusting what it says already assumes that it is honest.
  - piece: Millions follow this diet, so it works
    note: Numbers of followers are not evidence that it works.
  reference_answer: 'Say what goes wrong: a word changes meaning, the conclusion is assumed, or a head count replaces
    evidence.'
  difficulty: 3
---

## Probably, not certainly {#induction}
<!-- locator: Idea 1 -->
<!-- concept: induction -->
<!-- level: beginner -->

The sun has risen every day so far, so it will rise tomorrow. Would you bet on it? Of course. Is it *proved*? No.

Most of what we know is like this. We go from what we have seen to what we have not. This is inductive reasoning. It gives good bets, not guarantees.

A better bet has more cases behind it, and more varied ones. If you have met three rude people from a town, you know very little about the town.

<!-- level: intermediate -->

A **deductive** argument claims that its conclusion *must* follow. An **inductive** one claims that it *probably* does. Inductive arguments are not valid or invalid but **stronger or weaker**.

What makes a generalisation strong:

- **Size**: enough cases
- **Variety**: cases that represent the whole group
- **Modesty**: "most" is easier to support than "all"

Other inductive forms are arguments from **analogy** (these are alike in some ways, so probably in another) and **inference to the best explanation** (this would best account for what we see).

New information can weaken an inductive argument even if all its premises stay true. Learn that your sample of voters was taken outside one party's office, and the argument collapses. This never happens to a valid deductive argument.

<!-- level: advanced -->

Hume asked what justifies induction at all. We expect the future to resemble the past, but why? If we answer "because it always has", we are using induction to defend induction, which is a circle. A deductive defence fails too, since there is no contradiction in nature changing course tomorrow.

Replies include Popper's (science does not confirm theories; it only tries to refute them), Strawson's (being guided by past experience is simply what "reasonable" means), and reliabilist ones (if induction does in fact work, beliefs formed by it are justified, whether or not we can prove it).

Goodman added a twist. Call something "grue" if it is first examined before some future date and is green, or is not examined before then and is blue. Every emerald seen so far is both green and grue. The evidence fits both, so why predict green? Not every pattern can be projected into the future, and saying which can is surprisingly hard.


## Moves that fool us {#fallacies}
<!-- locator: Idea 2 -->
<!-- concept: fallacies -->
<!-- level: beginner -->

Some bad arguments are so common that they have names.

- **Straw man**: "You want fewer cars? So you want everyone to stay at home!" It attacks something nobody said.
- **Ad hominem**: "You can't be right about tax; you're divorced." It attacks the person, not the point.
- **False dilemma**: "Either you support the plan or you don't care." There are other options.

Knowing the names is not the goal. The skill is to say what went wrong in plain words: "That isn't what I claimed."

<!-- level: intermediate -->

A **fallacy** is a pattern that tends to persuade although it gives poor support. A few more to know:

- **Begging the question**: assuming what you are trying to prove. "He never lies. How do I know? He told me so."
- **Post hoc**: after this, therefore because of this.
- **Slippery slope**: claiming that a first step leads to disaster without supporting the steps in between.
- **Appeal to popularity**: many believe it, so it is true.
- **Equivocation**: changing the meaning of a word midway.

**Context matters.** "You have a conflict of interest" is relevant to whether to trust someone's *testimony*, though not to whether their *argument* is valid. Relying on a genuine expert is reasonable. Relying on a famous actor about vaccines is not. A slope can really be slippery, if there is evidence for each step.

<!-- level: advanced -->

Because of this dependence on context, many philosophers now treat fallacies less as fixed forms and more as failures in a particular kind of dialogue. Walton's approach pairs each argument scheme with **critical questions**. For an expert opinion: is this their field, do other experts agree, are they reliable, and is there evidence behind it? The argument is fallacious when it blocks or dodges those questions.

A circular argument is formally valid, since any claim implies itself. What it lacks is the power to move somebody who doubts the conclusion. So the study of fallacies goes beyond formal logic.

Two warnings. Calling out "fallacy!" is not a rebuttal unless you show how the reasoning fails in this case. And an argument's being fallacious does not make its conclusion false. The best use of this list is on yourself. We detect these moves easily in opponents and rarely in friends.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Philosophy: Logic](https://press.rebus.community/intro-to-phil-logic/), Rebus Community: the chapters on evaluating arguments and informal fallacies.
- [The Problem of Induction](https://plato.stanford.edu/entries/induction-problem/), Stanford Encyclopedia of Philosophy.
- [Fallacies](https://plato.stanford.edu/entries/fallacies/), Stanford Encyclopedia of Philosophy.
