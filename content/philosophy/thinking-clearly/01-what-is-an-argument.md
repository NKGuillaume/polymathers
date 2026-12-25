---
slug: what-is-an-argument
title: What is an argument?
objectives:
- Find the premises and conclusion of a passage
- Tell whether an argument is valid, separately from whether you agree with it
concepts:
- arguments
- validity
exercises:
- key: arguments-recall-1
  concept: arguments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a premise?
  options:
  - text: A statement offered as a reason
    correct: true
  - text: The statement being argued for
    note: That is the conclusion.
  - text: A statement that everyone accepts
    note: A premise may be controversial, or false. It is called a premise because of its role.
  reference_answer: Premises are the support; the conclusion is what they support.
  difficulty: 1
- key: arguments-recall-2
  concept: arguments
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which word most often introduces a conclusion?
  options:
  - text: Therefore
    correct: true
  - text: Because
    note: '"Because" usually introduces a reason, which is a premise.'
  - text: Although
    note: '"Although" marks a contrast, not a conclusion.'
  reference_answer: '"Therefore", "so" and "hence" point forward to what is being concluded.'
  difficulty: 1
- key: arguments-apply-1
  concept: arguments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: What is the conclusion? "Since the museum is free on Sundays, and you are short of money, you should go
    on Sunday."
  options:
  - text: You should go on Sunday
    correct: true
  - text: The museum is free on Sundays
    note: '"Since" marks this as a reason, so it is a premise.'
  - text: You are short of money
    note: This is the second reason, joined to the first by "and".
  reference_answer: The two reasons after "since" support the recommendation at the end.
  difficulty: 2
- key: arguments-apply-2
  concept: arguments
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"She must be a good doctor; she trained at a famous hospital." Which hidden premise does this need?'
  options:
  - text: People who trained at famous hospitals are good doctors
    correct: true
  - text: All good doctors trained at famous hospitals
    note: This runs the wrong way. It would not tell us that she, having trained there, is good.
  - text: She wanted to train at a famous hospital
    note: Her wishes do not link her training with her quality.
  reference_answer: The missing step must lead from "trained at a famous hospital" to "good doctor". Once it is
    stated, you can ask whether it is true.
  difficulty: 3
- key: validity-recall-1
  concept: validity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes an argument valid?
  options:
  - text: The conclusion must be true if the premises are
    correct: true
  - text: The premises and the conclusion are all true
    note: Statements can all be true with no connection between them. Validity is the connection.
  - text: Most reasonable people accept it
    note: Agreement does not show that a conclusion follows.
  reference_answer: 'Validity rules out one combination: true premises with a false conclusion.'
  difficulty: 1
- key: validity-recall-2
  concept: validity
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a sound argument have that a merely valid one may lack?
  options:
  - text: True premises
    correct: true
  - text: A true connection between premises and conclusion
    note: Every valid argument already has that.
  - text: A conclusion that is certain to persuade
    note: Soundness is about truth and logic. People may remain unpersuaded.
  reference_answer: Sound = valid + all premises true. So the conclusion of a sound argument is true.
  difficulty: 1
- key: validity-apply-1
  concept: validity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"If the alarm works, it beeps. It is beeping. So the alarm works." What is the verdict?'
  options:
  - text: 'Invalid: other things could make it beep'
    correct: true
  - text: Valid, since it is modus ponens
    note: Modus ponens goes from "the alarm works" to "it beeps". This goes backwards.
  - text: Valid but unsound, as alarms can break
    note: 'The form itself is broken: it affirms the consequent. So it cannot be valid.'
  reference_answer: 'A faulty alarm could beep too. True premises, possibly false conclusion: that is invalidity.'
  difficulty: 2
- key: validity-apply-2
  concept: validity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"If he had been at the party, he would have seen the fire. He did not see the fire. So he was not at
    the party." What is the verdict?'
  options:
  - text: Valid
    correct: true
  - text: Invalid, since he may have been there and looked away
    note: That challenges the first premise. If the premise is true as stated, the conclusion follows.
  - text: Invalid, since it denies the antecedent
    note: It denies the second part of the "if", which is modus tollens, a valid form.
  reference_answer: If P then Q; not Q; so not P. Doubting the first premise is a question of soundness.
  difficulty: 3
- key: validity-connect-1
  concept: validity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: You reject the conclusion of an argument that you agree is valid. What does that commit you to?
  options:
  - text: Rejecting at least one premise
    correct: true
  - text: Rejecting every premise
    note: One false premise is enough to let the conclusion be false.
  - text: Nothing, since opinions may differ
    note: If the premises are true, so is the conclusion. Accepting them all and denying it is a contradiction.
  reference_answer: Validity means that the premises cannot all be true while the conclusion is false. So you owe
    an account of which one is false.
  difficulty: 3
- key: arguments-do-1
  concept: arguments
  kind: check
  dimension: application
  format: sort
  prompt: '"We should take an umbrella, because it is going to rain and we have a long walk." Sort the parts.'
  groups:
    Premise:
    - It is going to rain
    - We have a long walk
    Conclusion:
    - We should take an umbrella
  reference_answer: The conclusion is what you are asked to believe. The premises are the reasons, and here they
    follow "because".
  difficulty: 2
- key: arguments-do-2
  concept: arguments
  kind: check
  dimension: application
  format: blanks
  prompt: Name the parts of an argument.
  text: The reasons are called {{premises}}. What they support is the {{conclusion}}. A word such as "because" usually
    comes just before a {{reason}}.
  decoys:
  - quarrels
  - question
  - proof
  reference_answer: '"Because" and "since" point to reasons. "So" and "therefore" point to conclusions.'
  difficulty: 2
- key: arguments-solve-3
  concept: arguments
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Rebuild this argument with the reasons first and the conclusion last.
  items:
  - The museum closes at five.
  - It is half past four now, and the walk takes forty minutes.
  - So we cannot get there before it closes.
  reference_answer: The first two are reasons. "So" marks the conclusion they support.
  difficulty: 2
- key: validity-do-1
  concept: validity
  kind: check
  dimension: application
  format: sort
  prompt: What is wrong with each argument?
  groups:
    A premise is false:
    - All birds can fly. Penguins are birds. So penguins can fly.
    The reasoning fails:
    - All cats are animals. Dogs are animals. So dogs are cats.
  reference_answer: In the first, the conclusion would follow if the premises were true. In the second, true premises
    still do not lead to the conclusion.
  difficulty: 2
- key: validity-do-2
  concept: validity
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the two tests.
  text: An argument is {{valid}} if the conclusion must be true whenever the premises are. It is {{sound}} if it
    is valid and its premises are {{true}}.
  decoys:
  - popular
  - strong
  - long
  reference_answer: 'Test one: does it follow? Test two: are the premises true? A sound argument passes both.'
  difficulty: 2
- key: validity-solve-3
  concept: validity
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: This argument is not valid. Change one line so that the conclusion has to follow.
  lines:
  - All poets are readers.
  - Mina is a reader.
  - So Mina is a poet.
  wrong: 0
  fix: All readers are poets.
  decoys:
  - Some poets are readers.
  - Mina likes poets.
  reference_answer: '"All poets are readers" leaves room for readers who are not poets. "All readers are poets"
    leaves no room, so the conclusion follows. It is valid now, though the premise is false.'
  difficulty: 3
- key: arguments-distinguish-1
  concept: arguments
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: An argument tries to show **that** something is so. An explanation says **why** something accepted is
    so. In each case below, the speakers can already see what is marked (seen).
  groups:
    Argument:
    - No lights on, so they must be out
    - Sleep now, since the test is early
    Explanation:
    - The bus is late (seen) due to snow
    - 'The screen is dead (seen): flat battery'
    Report:
    - The bus came and we got on
  replies:
  - piece: No lights on, so they must be out
    note: The claim that they are out is being supported.
  - piece: Sleep now, since the test is early
    note: A reason is given to accept a piece of advice.
  - piece: The bus is late (seen) due to snow
    note: Nobody doubts the lateness. The snow says why.
  - piece: 'The screen is dead (seen): flat battery'
    note: The dead screen is accepted. The battery accounts for it.
  - piece: The bus came and we got on
    note: Two events in a row, with nothing supporting anything.
  reference_answer: Ask what is in doubt. A reason for a doubted claim argues. A cause of an accepted fact explains.
  difficulty: 3
- key: arguments-transfer-1
  concept: arguments
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: '"Close the old bridge: it has a crack, and besides, it floods every spring." Each reason alone is enough
    to support closing it.'
  text: The reasons are {{convergent}}. If the crack turns out to be only paint, the argument {{still stands}}.
    "Close the old bridge" is its {{conclusion}}.
  decoys:
  - linked
  - collapses
  - premise
  replies:
  - piece: linked
    note: Linked premises work only together. These each work alone.
  - piece: collapses
    note: That would happen to linked premises. The flooding still supports closing.
  - piece: premise
    note: It is what the reasons support, not a reason.
  reference_answer: A convergent argument survives the loss of one reason.
  difficulty: 3
- key: validity-distinguish-1
  concept: validity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Sort each argument. Ask first whether it follows, then whether the premises are true.
  groups:
    Sound:
    - All whales are mammals. All mammals breathe air. So all whales breathe air.
    Valid, not sound:
    - All fish can fly. A cod is a fish. So a cod can fly.
    Not valid:
    - All dogs are animals. A cat is an animal. So a cat is a dog.
    - If 7 is even, it halves exactly. 7 is not even. So it does not halve exactly.
  replies:
  - piece: All whales are mammals. All mammals breathe air. So all whales breathe air.
    note: It follows, and both premises are true.
  - piece: All fish can fly. A cod is a fish. So a cod can fly.
    note: It follows, but not all fish can fly.
  - piece: All dogs are animals. A cat is an animal. So a cat is a dog.
    note: The premises leave room for animals that are not dogs.
  - piece: If 7 is even, it halves exactly. 7 is not even. So it does not halve exactly.
    note: This denies the antecedent. A true conclusion does not repair the form.
  reference_answer: Sound needs both a valid form and true premises. A true conclusion alone gives neither.
  difficulty: 3
- key: validity-transfer-1
  concept: validity
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'Test this form: "P or Q. P. So not Q." Here "or" means at least one of the two. Of the four ways P and
    Q can be true or false, how many make both premises true and the conclusion false?'
  answer: 1
  tolerance: 0
  unit: cases
  reference_answer: Only P true with Q true does it. One such case is enough to make the form invalid.
  difficulty: 3
---

## Reasons and conclusions {#arguments}
<!-- locator: Idea 1 -->
<!-- concept: arguments -->
<!-- level: beginner -->

In everyday speech an argument is a quarrel. In philosophy it is a gift: "Here is something I think, and here are my reasons."

The thing being argued for is the **conclusion**. The reasons are the **premises**.

> We should take an umbrella, because it is going to rain and we have a long walk.

The conclusion comes first here: take an umbrella. The two reasons follow "because".

To find the conclusion, ask: *what is this person trying to get me to believe?*

<!-- level: intermediate -->

An argument is a set of statements in which some (**premises**) are meant to support another (the **conclusion**).

Words that often signal a premise: *because, since, given that, for*. Words that often signal a conclusion: *so, therefore, hence, it follows that*.

Writing an argument in **standard form** makes it easier to test:

1. All medicines have side effects.
2. This is a medicine.
3. So, this has side effects.

Not every set of statements is an argument. "It rained, and then we went home" is a report. An **explanation** says why something that is already accepted is so. An argument tries to show *that* something is so.

Often a premise is left unsaid. "He's a politician, so don't trust him" depends on the hidden premise that politicians cannot be trusted. Bring it into the open, and you can examine it.

<!-- level: advanced -->

Supplying hidden premises calls for judgement. The **principle of charity** says to choose the most reasonable version that the text allows. This is not politeness. If you refute a weak version, the strong one still stands and you have learned nothing.

Arguments also have structure. Some premises work only together (*linked*), and some give separate support (*convergent*). It matters for criticism: knocking out one linked premise brings the argument down, while a convergent argument survives on the rest. A conclusion can in turn be a premise for the next step, so long arguments are chains.

An argument is not the same as a persuasive speech. Rhetoric can move people with no reasons at all. And bad arguments can have true conclusions, so showing that an argument fails does not show that its conclusion is false. To think so is itself a mistake, sometimes called the fallacy fallacy.


## Does it follow? Is it true? {#validity}
<!-- locator: Idea 2 -->
<!-- concept: validity -->
<!-- level: beginner -->

There are two different ways for an argument to go wrong.

> All birds can fly. Penguins are birds. So penguins can fly.

The *reasoning* is perfect. If the first two were true, the third would have to be. The trouble is that the first one is false.

> All cats are animals. Dogs are animals. So dogs are cats.

Both premises are true, but the reasoning is broken.

So ask two questions, one at a time. *If* the reasons were true, would the conclusion have to follow? And: *are* they true?

<!-- level: intermediate -->

An argument is **valid** if it is impossible for its premises to be true and its conclusion false. It is **sound** if it is valid *and* all its premises are true.

Validity is about form, not about truth. Valid arguments can have false premises and false conclusions. What they cannot do is lead from truth to falsehood.

Two valid forms:

- **Modus ponens**: If P then Q. P. So Q.
- **Modus tollens**: If P then Q. Not Q. So not P.

And two impostors:

- **Affirming the consequent**: If P then Q. Q. So P.
- **Denying the antecedent**: If P then Q. Not P. So not Q.

To show that a form is invalid, find a **counterexample**: the same form with true premises and a false conclusion. "If it rained, the grass is wet. The grass is wet. So it rained." It could have been a sprinkler.

<!-- level: advanced -->

The definition has odd results. An argument whose premises contradict each other is valid, since the premises can never all be true, so there is no case where they are true and the conclusion false. An argument for a necessary truth is valid whatever its premises. Neither is useful, which shows that validity is not all that we want: we also want premises that are true, relevant, and more certain than the conclusion.

"If P then Q" in logic is the *material conditional*: false only when P is true and Q is false. On this reading, "if the Moon is made of cheese, then 2 + 2 = 4" is true. Whether ordinary "if" works in this way is still debated.

A practical result: if you reject the conclusion of a valid argument, you are committed to rejecting at least one premise. This is the engine of philosophical progress. You cannot simply dislike where an argument goes; you must say which step you deny, and pay the price. One person's modus ponens is another's modus tollens.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Introduction to Philosophy: Logic](https://press.rebus.community/intro-to-phil-logic/), Rebus Community: a free textbook.
- [forall x: Calgary](https://forallx.openlogicproject.org/): a free introduction to formal logic, for going further.
