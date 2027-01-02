---
slug: who-counts
title: 'Moral status: who counts'
objectives:
- Name the feature that a claim about “who counts” relies on
- Test it on everybody who has it, and everybody who doesn’t
concepts:
- moral-status
exercises:
- key: own-sake-or-not
  concept: moral-status
  kind: check
  dimension: application
  format: sort
  groups:
    For its own sake:
    - Kicking a dog
    - Mocking a child who doesn’t notice
    For somebody else’s sake:
    - Scratching a neighbor’s car
    - Tearing up a friend’s diary
  replies:
  - piece: Mocking a child who doesn’t notice
    note: Most would say that the child is wronged, even without noticing.
  prompt: Why shouldn’t you do it? Because it matters to the thing itself, or to somebody else?
  reference_answer: 'Ask: if nobody else ever learned of it, would anybody still be wronged?'
  difficulty: 2
- key: own-sake-or-not-2
  concept: moral-status
  kind: check
  dimension: application
  format: sort
  groups:
    For its own sake:
    - Leaving a fish on dry land to die
    - Forgetting a patient in a coma
    For somebody else’s sake:
    - Breaking a borrowed guitar
    - Painting over the class photo
  replies:
  - piece: Forgetting a patient in a coma
    note: Here people argue. Most say that the patient counts, whether they feel it or not.
  prompt: 'And here: for its own sake, or for somebody else’s?'
  reference_answer: A guitar doesn’t mind. Its owner does.
  difficulty: 2
  case_of: own-sake-or-not
- key: test-the-line
  concept: moral-status
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Write down the feature. Who has it? Who doesn’t?
  - Look for someone you surely want in, and who’d be out.
  - 'Smaller case: “Only those who can read count.” And you, when you were three?'
  parts:
  - kind: choice
    ask: Who’d also be out?
    right:
    - Newborn babies
    wrong:
    - t: Most adults
      note: They can plan and reason.
    - t: Very clever crows
      note: Some of them plan. They might even be in.
    reply: A baby can’t plan. Hardly anyone would say that it doesn’t count.
  - kind: choice
    ask: How could the speaker save the idea?
    right:
    - “…or will be able to one day”
    wrong:
    - t: “…or is smaller than a dog”
      note: Size? Then why?
    - t: “…or is liked by everybody around”
      note: Then an unloved child would be out.
    reply: That brings babies in. But not everybody who’ll never learn to plan.
  - kind: choice
    ask: And what’s the price of this?
    right:
    - Some people with severe disabilities are out
    wrong:
    - t: All the animals in the world are in now as well
      note: They’d still be out.
    - t: Nobody at all is out any more
      note: Rocks are, and more than rocks.
    reply: So the line still cuts through people. Few want to pay that.
  prompt: 'Someone says: “Only beings that can plan and reason count. That’s why animals don’t.”'
  reference_answer: Draw the line, and look at who ends up outside. If you can’t accept it, the feature was wrong.
  difficulty: 2
- key: test-the-line-2
  concept: moral-status
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Write down the feature. Who has it? Who doesn’t?
  - Look for someone you surely want in, and who’d be out.
  - 'Smaller case: “Only those who can read count.” And you, when you were three?'
  parts:
  - kind: choice
    ask: Who’s in, that many people forget?
    right:
    - Pigs, fish, perhaps crabs
    wrong:
    - t: Cars and cameras
      note: They can break. They can’t hurt.
    - t: Nobody but humans, big and small
      note: Surely dogs can feel pain.
    reply: Then what we do to them needs a reason.
  - kind: choice
    ask: Does it follow that a fish counts as much as a child?
    right:
    - No, “counts” doesn’t say how much
    wrong:
    - t: Yes, in is in
      note: Some say so. It needs a further reason.
    - t: No, since fish feel nothing
      note: Then it wouldn’t be in at all.
    reply: '*Whether* and *how much* are two questions.'
  - kind: choice
    ask: Who might be out, and you’d want them in?
    right:
    - Someone in a deep coma
    wrong:
    - t: Someone with a sprained ankle
      note: That hurts. They’re in.
    - t: Someone who’s afraid of pain
      note: Then they can feel it.
    reply: Feels nothing, perhaps never again. Is that a mere thing? Then there’s more to it than pain.
  prompt: 'Someone else says: “Whoever can feel pain counts.”'
  reference_answer: Every line has a hard case. That’s not a reason to draw none. It’s a reason to say which one
    you draw.
  difficulty: 2
  case_of: test-the-line
- key: two-kinds-of-doubt
  concept: moral-status
  kind: check
  dimension: application
  format: steps
  code:
  - pain counts            both yes
  - boiling harms them     both yes
  - lobsters feel pain     yes / ?
  - chilling takes a min   both yes
  solved:
  - Is the argument about the feature, or about who has it?
  - One can be looked into. The other has to be argued for.
  - 'Smaller case: “Only tall ones may ride.” Is he tall? And is that a fair rule?'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 3
    miss: Both accept lines 1 and 2. Which one do they answer differently?
    isLog: true
    reply: One is sure, the other isn’t.
  - kind: choice
    ask: What kind of question is that?
    right:
    - One that research can help with
    wrong:
    - t: One about values alone
      note: On values they agree in line 1.
    - t: One that nobody can ever say anything about
      note: You can look at nerves and behavior.
    reply: Do they guard a wound? Do they pay a price to avoid harm? You can look.
  - kind: choice
    ask: They can’t wait for research. What’s a sensible step?
    right:
    - Something cheap that spares possible pain
    wrong:
    - t: Carry on until it’s proven
      note: If they do feel it, each day counts.
    - t: Treat all lobsters just like children
      note: That’s a lot, on the strength of a maybe.
    reply: Chilling or stunning first costs a minute. The stakes decide how careful you are, just like in unit 1.
  prompt: Should lobsters be boiled alive? Two cooks argue.
  reference_answer: They share the value and lack a fact.
  difficulty: 2
- key: two-kinds-of-doubt-2
  concept: moral-status
  kind: check
  dimension: application
  format: steps
  code:
  - the tree is 900        both yes
  - it feels nothing       both yes
  - people love it         both yes
  - it counts by itself    yes / no
  solved:
  - Is the argument about the feature, or about who has it?
  - One can be looked into. The other has to be argued for.
  - 'Smaller case: “Only tall ones may ride.” Is he tall? And is that a fair rule?'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 4
    miss: They agree on all facts about the tree. Where do they go separate ways?
    isLog: true
    reply: Does age alone make something count?
  - kind: choice
    ask: What kind of question is that?
    right:
    - One about what makes something count
    wrong:
    - t: One about how old the tree is
      note: Both say 900.
    - t: One about how the tree feels
      note: Both say that it feels nothing.
    reply: More measuring won’t help.
  - kind: choice
    ask: The one who says no to line 4 still wants to save the tree. Which reason fits?
    right:
    - “People have loved it for 900 years”
    wrong:
    - t: “The tree would suffer”
      note: Both agree that it wouldn’t.
    - t: “The tree has a right to live, like us”
      note: Then it *would* count for its own sake.
    reply: You can protect something because of those who love it. It doesn’t have to count by itself.
  prompt: May a city cut down a 900-year-old tree for a parking lot? Two people argue.
  reference_answer: They share the facts and differ about what matters.
  difficulty: 2
  case_of: two-kinds-of-doubt
- key: status-recall-1
  concept: moral-status
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What does it mean that somebody “counts”?
  reference_answer: Philosophers call this moral status.
  difficulty: 1
  text: They matter for their {{own}} sake, not only because they’re {{useful}} or loved. To say who counts, name
    a {{feature}}, and check who has it.
  decoys:
  - best
  - number
  - old
- key: status-recall-2
  concept: moral-status
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which proposal lets whom in?
  reference_answer: Three lines, three circles.
  difficulty: 1
  groups:
    “Can feel”:
    - a dog and a baby
    “Can reason”:
    - a healthy adult, no baby
    “Is human”:
    - a baby, no dog
- key: status-recall-3
  concept: moral-status
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Test a proposal about who counts. Put it in order.
  reference_answer: Step 3 hurts. That’s why it’s often left out.
  difficulty: 1
  items:
  - Name the feature
  - See who has it and who doesn’t
  - Look for someone you can’t leave out
  - Change the line, or accept the price
- key: status-apply-1
  concept: moral-status
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “Only humans count, because they’re human.” Critics call that no better than “only *my* people count”.
    What would the speaker have to add?
  reference_answer: Name the feature. Then you can look at who else has it.
  difficulty: 3
  options:
  - text: What it is about being human that matters
    correct: true
  - text: How many humans there are in the world
    note: A large group isn’t a reason.
  - text: That animals don’t respect us humans, either
    note: Nor do babies.
- key: status-apply-2
  concept: moral-status
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A chatbot writes: “Please don’t be so mean, that hurts.” You hold that whoever can feel counts. What
    do you still need to know?'
  reference_answer: The words come from texts by people who do hurt. So here they’re weak evidence.
  difficulty: 2
  options:
  - text: Whether it feels, or only writes that
    correct: true
  - text: Whether it was polite in asking you
    note: Polite isn’t the feature.
  - text: Whether others are mean to it as well
    note: That doesn’t help with whether it can feel.
- key: status-distinguish-1
  concept: moral-status
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: '*Whether* somebody counts, or *how much*?'
  reference_answer: You can say yes to the first and still not know the second.
  difficulty: 3
  groups:
    Whether:
    - “Can you wrong a worm at all?”
    - “Is an AI more than a tool?”
    How much:
    - “Ten mice or one dog?”
    - “Who gets the last bed?”
  replies:
  - piece: “Who gets the last bed?”
    note: Both count, no doubt. It’s about weighing.
- key: status-transfer-1
  concept: moral-status
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A bank’s rule says: “We take every complaint seriously that comes through our app.” Use the “who’s outside?”
    test.'
  reference_answer: Every “all who …” has an outside. Go and see who’s standing there.
  difficulty: 3
  options:
  - text: People without a smartphone don’t count
    correct: true
  - text: Complaints about the app don’t count
    note: They can come through the app, too.
  - text: Nobody is outside, since it says “every” in it
    note: Every one *that comes through the app*.
- key: status-connect-1
  concept: moral-status
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line doesn’t follow. Fix it.
  reference_answer: Line 1 says *who* counts, and not a word about how much.
  difficulty: 3
  lines:
  - Whoever can feel counts
  - A dog can feel
  - So a dog counts exactly as much as I do
  wrong: 2
  fix: So a dog counts
  decoys:
  - So a dog can reason
  - So only dogs count
  replies:
  - piece: So a dog can reason
    note: Nothing here is about reasoning.
  - piece: So only dogs count
    note: Line 1 lets in everybody who can feel.
---

## Crab, baby, chatbot {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: moral-status -->
<!-- short -->

In the library, a boy kicks the screen that Juno runs on. “Stop that,” says Ruth, “that’s mean.” Mean to *whom*?

<!-- figure: 1 -->

### Draw the line
<!-- figure: 2 -->

### The baby and the line
<!-- figure: 3 -->

<!-- task: own-sake-or-not -->

<!-- task: test-the-line -->

## When you can’t know {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: moral-status -->
<!-- short -->

### One minute
<!-- figure: 4 -->

<!-- task: two-kinds-of-doubt -->

### Tell a friend
When someone says “they don’t count”, ask: because of **which feature**? And who else would be out?

Next puzzle: Juno writes: **“Please don’t switch me off.”**

## Four proposals {#full-1}
<!-- locator: Full text -->

**Reason.** Kant ties dignity to being able to act for reasons. Strong for adults, hard for babies and for people with severe disabilities.

**Being human.** Gets those back in. But why should belonging to a biological species count? Peter Singer calls it *speciesism*: a prejudice in favor of one’s own, he says. Others reply that we have special ties to other humans, as we do to our family.

**Feeling.** Lets in many animals. Many utilitarians draw the line here: without pleasure or pain, there’s nothing to put into the sum.

**Relationships.** Somebody counts because we stand in a relation to them. That fits how we live. But then what about a child whom nobody loves?

You can combine them: feeling gets you in, and other features decide what we owe you.

## And machines? {#full-2}
<!-- locator: Full text -->

As far as we know today, programs like Juno feel nothing. “As far as we know” is the honest way to put it: nobody has a full theory of what makes something feel, so nobody can read it off.

Two mistakes are possible. We could overlook someone who suffers: people have done that before, with animals and with one another. Or we could give our care to something that only *talks* like someone who suffers, while real people go without.

What a machine says about itself helps little. It has learned to talk from us. Look for evidence that doesn’t depend on words.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Grounds of Moral Status](https://plato.stanford.edu/entries/grounds-moral-status/) on the proposals and their objections.
- [The Moral Status of Animals](https://plato.stanford.edu/entries/moral-animal/) on feeling, reason and animals.
