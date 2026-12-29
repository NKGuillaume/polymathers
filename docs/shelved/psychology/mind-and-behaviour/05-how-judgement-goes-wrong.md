---
slug: how-judgement-goes-wrong
title: How judgement goes wrong
objectives:
- Spot a mental shortcut at work
- Look for evidence that could prove you wrong
concepts:
- heuristics
- confirmation-bias
exercises:
- key: heuristics-recall-1
  concept: heuristics
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a heuristic?
  options:
  - text: A mental shortcut that is quick and usually good enough
    correct: true
  - text: A mistake in reasoning
    note: Heuristics can cause errors, but often they give good answers cheaply.
  - text: A step-by-step method that guarantees the right answer
    note: That is an algorithm.
  reference_answer: Heuristics trade some accuracy for speed.
  difficulty: 1
- key: heuristics-recall-2
  concept: heuristics
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a base rate?
  options:
  - text: How common something is in general
    correct: true
  - text: The lowest value in a set of data
    note: That is the minimum. A base rate is a proportion.
  - text: How well a case matches a type
    note: That is resemblance, which tends to make us forget the base rate.
  reference_answer: It is where a judgement should start, before the details of the case.
  difficulty: 1
- key: heuristics-apply-1
  concept: heuristics
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Out of 1,000 people, 10 have an illness. A test finds all 10, but also wrongly flags 90 healthy people.
    If your test is positive, what is the chance, in per cent, that you are ill?
  answer: 10
  tolerance: 0.5
  unit: '%'
  reference_answer: 100 people test positive, and 10 of them are ill, which is 10%. The illness is rare, so most
    positives are false alarms. Ignoring this is base rate neglect.
  difficulty: 2
- key: heuristics-apply-2
  concept: heuristics
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A charity asks, "Would you give 500? Or some other amount?" Average gifts rise. Which effect is this?
  options:
  - text: Anchoring
    correct: true
  - text: Availability
    note: That is about how easily examples come to mind. Here a number pulls the answer.
  - text: Representativeness
    note: That is about resemblance to a type.
  reference_answer: The first number sets a starting point, and people adjust away from it too little.
  difficulty: 3
- key: confirmation-bias-recall-1
  concept: confirmation-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is confirmation bias?
  options:
  - text: Favouring evidence that fits what you already believe
    correct: true
  - text: Agreeing with what other people believe
    note: That is conformity. Confirmation bias is about your own existing beliefs.
  - text: Being too sure of an answer you have guessed
    note: That is overconfidence. The two often go together, but they are different.
  reference_answer: It affects what we look for, how we interpret it, and what we remember.
  difficulty: 1
- key: confirmation-bias-recall-2
  concept: confirmation-bias
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a test of an idea informative?
  options:
  - text: It could turn out against the idea
    correct: true
  - text: It is likely to support the idea
    note: If it would support the idea in any case, you learn nothing from it.
  - text: It has worked many times before
    note: Repeating a safe test adds little. A risky one teaches more.
  reference_answer: If no result could count against you, the result tells you nothing.
  difficulty: 1
- key: confirmation-bias-apply-1
  concept: confirmation-bias
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You think all the cards with a vowel on one side have an even number on the other. Four cards show E,
    K, 4 and 7. Which must you turn over to check?
  options:
  - text: E and 7
    correct: true
  - text: E and 4
    note: The rule does not say what is behind an even number, so the 4 cannot break it.
  - text: E only
    note: The 7 could also break the rule, if there is a vowel behind it.
  reference_answer: Only a vowel with an odd number breaks the rule. E might hide an odd number, and 7 might hide
    a vowel.
  difficulty: 2
- key: confirmation-bias-apply-2
  concept: confirmation-bias
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A manager believes that interviews reveal talent. She recalls several people she hired who did well. What
    evidence is she missing most?
  options:
  - text: How those she rejected would have done
    correct: true
  - text: More examples of successful hires
    note: More hits cannot settle it. She needs cases that could go against her.
  - text: Whether other managers agree
    note: They may share the same bias. Agreement is not evidence that interviews work.
  reference_answer: Without the rejected candidates, and the hires who failed, she sees only the cases that fit.
  difficulty: 3
- key: confirmation-bias-connect-1
  concept: confirmation-bias
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: After reading about a rare illness, a doctor diagnoses it in the next patient, and orders only tests that
    could support it. Which description is best?
  options:
  - text: Availability raised the idea, and confirmation bias protected it
    correct: true
  - text: Confirmation bias raised the idea, and anchoring protected it
    note: The idea came from a recent, vivid example, which is availability. Seeking only support is confirmation
      bias.
  - text: The base rate raised the idea
    note: The base rate says that the illness is rare, and so points the other way.
  reference_answer: One bias often hands over to another. Asking "what else could this be?" interrupts both.
  difficulty: 3
- key: heuristics-do-1
  concept: heuristics
  kind: check
  dimension: application
  format: blanks
  prompt: 'Sharks or falling out of bed: which kills more people? Complete what the mind does.'
  text: 'The hard question is "how {{common}} is it?" The mind swaps it for an easy one: "how easily can I {{think}}
    of one?" Sharks win, because they make the {{news}}.'
  decoys:
  - painful
  - dream
  - rules
  reference_answer: This shortcut is called the availability heuristic.
  difficulty: 2
- key: heuristics-do-2
  concept: heuristics
  kind: check
  dimension: application
  format: sort
  prompt: When is a mental shortcut good enough, and when should you slow down and count?
  groups:
    Good enough:
    - Choosing a sandwich
    - Guessing which queue is shorter
    Slow down:
    - Judging how risky a treatment is
    - Deciding whether flying is safe
  reference_answer: Shortcuts are fast and usually fine. Slow down when it matters and when vivid stories could
    mislead you.
  difficulty: 2
- key: heuristics-solve-3
  concept: heuristics
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One step in this reasoning is a mistake. Find it and fix it.
  lines:
  - I saw three news stories about plane crashes this month.
  - So flying has become very dangerous.
  - I should look up how many flights land safely.
  wrong: 1
  fix: So plane crashes are in the news a lot.
  decoys:
  - So driving is safer than flying.
  - So I should watch more news.
  reference_answer: News shows what is unusual. What is easy to recall is not always what is common.
  difficulty: 2
- key: confirmation-bias-do-1
  concept: confirmation-bias
  kind: check
  dimension: application
  format: sort
  prompt: You believe that a colleague is rude. Which would only confirm it, and which would test it?
  groups:
    Only confirms:
    - Remembering each time they were short with you
    - Asking someone who dislikes them
    Tests it:
    - Noting every meeting, good and bad
    - Looking for times they were kind
  reference_answer: A real test is one that could prove you wrong.
  difficulty: 2
- key: confirmation-bias-do-2
  concept: confirmation-bias
  kind: check
  dimension: application
  format: order
  prompt: Put the slide into confirmation bias in order.
  items:
  - You hear that someone is rude
  - You notice the times that fit
  - The times that do not fit slip by
  - You become surer than the evidence allows
  reference_answer: Nobody decides to be unfair. The mind collects what fits.
  difficulty: 2
- key: confirmation-bias-solve-3
  concept: confirmation-bias
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A team checks its new idea. Find the step that shows bias, and fix it.
  lines:
  - We think customers will love the new design.
  - We asked five customers who had already praised it.
  - We wrote down every answer.
  - Then we decided what to do.
  wrong: 1
  fix: We asked twenty customers chosen at random.
  decoys:
  - We asked the designers.
  - We asked five customers who had already praised it, twice.
  reference_answer: Asking only fans can only give you good news. Look where you might find that you are wrong.
  difficulty: 2
- key: heuristics-distinguish-1
  concept: heuristics
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which shortcut is at work in each judgement?
  groups:
    Availability:
    - After a viral clip, theft seems to be everywhere
    Representativeness:
    - 'Glasses and tweed: surely a professor'
    - A shy reader must be a poet
    Anchoring:
    - A first price of 900 makes 600 seem cheap
  replies:
  - piece: After a viral clip, theft seems to be everywhere
    note: A vivid, recent example comes to mind easily.
  - piece: 'Glasses and tweed: surely a professor'
    note: The person looks like the type, however rare the type is.
  - piece: A shy reader must be a poet
    note: Likeness is used, and the small number of poets is ignored.
  - piece: A first price of 900 makes 600 seem cheap
    note: The first number pulls the judgement towards it.
  reference_answer: Availability uses what comes to mind, representativeness uses likeness to a type, and anchoring
    uses a number just seen.
  difficulty: 3
- key: heuristics-transfer-1
  concept: heuristics
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Of 2,000 emails, 100 are scams. A filter flags 90 of the scams. It also flags 10% of the 1,900 honest
    emails. If an email is flagged, what is the chance in per cent that it is a scam?
  answer: 32.1
  tolerance: 0.5
  unit: '%'
  reference_answer: 'Flagged: 90 scams and 190 honest emails, 280 in all. 90 of 280 is about 32%. Most flagged emails
    are honest.'
  difficulty: 3
- key: confirmation-bias-distinguish-1
  concept: confirmation-bias
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two habits are easy to mix up. Name each one.
  text: |-
    Raj thinks a switch works the lamp, and
    flips that switch to see. This is
    {{positive testing}}.

    Lia accepts weak studies for their view
    and picks holes in strong ones against
    it. This is {{motivated reasoning}}.

    Raj's test {{can still prove Raj wrong}}.
  decoys:
  - can only agree with Raj
  - the base rate
  replies:
  - piece: can only agree with Raj
    note: The lamp may stay dark, and that would count against the idea.
  - piece: the base rate
    note: That is how common something is in general.
  reference_answer: Positive testing is a way of searching. Motivated reasoning holds unwelcome evidence to a higher
    bar because you want an answer.
  difficulty: 3
- key: confirmation-bias-transfer-1
  concept: confirmation-bias
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: You believe that your function crashes only when it gets an empty list. Which test can best show that
    you are wrong?
  options:
  - text: Run it on several lists that are not empty
    correct: true
  - text: Run it on the empty list a few more times
    note: This checks the case you already expect to fail.
  - text: Reread the report of the empty list crash
    note: Old support for your idea cannot count against it.
  reference_answer: The claim says that no other input crashes it. So try inputs that are not empty, where a crash
    would count against you.
  difficulty: 3
---

## Fast answers {#heuristics}
<!-- locator: Idea 1 -->
<!-- concept: heuristics -->
<!-- level: beginner -->

Which kills more people each year, sharks or falling out of bed? Shark attacks spring to mind, since they make the news. But falls kill far more.

Your mind swapped a hard question ("how common is it?") for an easy one ("how easily can I think of one?").

Shortcuts like this are called heuristics. You could not live without them. They are quick and usually good enough. But they go wrong in the same ways each time, so you can learn to spot them.

<!-- level: intermediate -->

Three classic ones:

- **Availability**: judging how common something is by how easily examples come to mind. Vivid and recent events seem more likely than they are.
- **Representativeness**: judging by resemblance to a type, and ignoring how common the type is. A quiet, tidy person who loves order "must be" a librarian, but there are far more salespeople, some of them quiet and tidy.
- **Anchoring**: being pulled towards a number you have just seen, even an irrelevant one. The first price named in a negotiation shapes the rest.

A good defence against all three is to ask: **what is the base rate?** How common is this in general, before I look at this case?

<!-- level: advanced -->

The **conjunction fallacy** shows how strong resemblance can be. Told that Linda is outspoken and cares about social justice, most people rate "bank teller and active feminist" as more likely than "bank teller". That is impossible, since the first group is contained in the second.

Critics such as Gigerenzer reply that some errors shrink when problems are put in frequencies ("out of 100 women like Linda...") and that simple rules can beat complex models when information is scarce or noisy. The two views are compatible: a heuristic is good or bad *for an environment*.

Not all of the best-known findings in this area have survived. Large replications found little sign of the original "ego depletion" and several "social priming" effects. Anchoring and the conjunction fallacy have replicated well.


## Seeing what you expect {#confirmation-bias}
<!-- locator: Idea 2 -->
<!-- concept: confirmation-bias -->
<!-- level: beginner -->

Someone tells you that a colleague is rude. Now you notice each time they are short with you, and not the times they hold the door.

You did not decide to be unfair. Your mind simply collects what fits and lets the rest slip by. We all do it, and clever people do it too.

The cure is a strange question: *What would I expect to see if I were wrong?* Then go and look for that.

<!-- level: intermediate -->

Confirmation bias works at three points:

- **Search**: we look for supporting evidence. Typing "is coffee bad for you" and "is coffee good for you" brings different results.
- **Interpretation**: we accept what fits and pick holes in what does not.
- **Memory**: we recall the hits and forget the misses.

In a classic puzzle, people are told that 2, 4, 6 follows a rule and must discover it by proposing other triples. Most guess "even numbers going up by two", then test only examples that fit, such as 8, 10, 12. The rule was just "any increasing numbers". Only a test they expected to **fail**, such as 1, 2, 3, could have shown them that they were wrong.

A test is informative only if it could go against you.

<!-- level: advanced -->

It is worth separating two things. **Positive testing**, looking where your hypothesis says something should happen, is often a sensible strategy, and it can disprove a hypothesis. It misleads when your hypothesis is narrower than the truth, as in the 2, 4, 6 task. **Motivated reasoning** is different: here you want a particular conclusion and hold the evidence against it to a higher standard.

Greater ability does not protect you. Some studies find that people with more knowledge or numerical skill are *more* divided on politically charged questions, perhaps because they are better at defending their side, although later work has not always found this pattern.

What helps is procedure rather than willpower: deciding in advance what would change your mind, blind analysis, asking someone to argue the other side, and "consider the opposite". Science at its best is a set of such procedures.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Judgment under Uncertainty: Heuristics and Biases](https://www.science.org/doi/10.1126/science.185.4157.1124), Tversky and Kahneman, Science (1974).
- [Bounded Rationality](https://plato.stanford.edu/entries/bounded-rationality/), Stanford Encyclopedia of Philosophy: when shortcuts are smart.
