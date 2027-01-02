---
slug: from-is-to-should
title: From “is” to “should”
objectives:
- Find the unsaid value in an argument that ends in “should”
- Say whether two people disagree about the facts or about what matters
concepts:
- is-ought-gap
exercises:
- key: fact-or-value
  concept: is-ought-gap
  kind: check
  dimension: application
  format: sort
  groups:
    Says what is:
    - Night buses carry 40 people on average
    - Most students here cheat on this form
    Says what matters:
    - Nobody should have to walk home in the dark
    - It’s worse to lie than to be late
  replies:
  - piece: Most students here cheat on this form
    note: It sounds bad, but it’s a count. What you should do is another question.
  - piece: It’s worse to lie than to be late
    note: You can’t weigh lies on a scale. This ranks two things.
  prompt: Could you settle it by measuring and counting, or does it also say what matters?
  reference_answer: You can check the first kind with enough data. No amount of data gives you the second kind by
    itself.
  difficulty: 2
- key: fact-or-value-2
  concept: is-ought-gap
  kind: check
  dimension: application
  format: sort
  groups:
    Says what is:
    - People prefer the red button
    - Wolves eat deer
    Says what matters:
    - We ought to keep our promises
    - Saving time isn’t worth a life
  replies:
  - piece: People prefer the red button
    note: That tells you what they like, not what to build.
  - piece: Wolves eat deer
    note: Nature shows what happens. It doesn’t tell you what to do.
  prompt: 'Once more: does it only say what is, or also what matters?'
  reference_answer: “People prefer it” is a fact about people. That it should be given to them is a further step.
  difficulty: 2
  case_of: fact-or-value
- key: the-unsaid-value
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The last line says “should”. Which line above it does, too?
  - If none does, a premise about what matters is missing.
  - 'Smaller case: “It’s raining. So you should take a coat.” Unsaid: it’s good to stay dry.'
  parts:
  - kind: choice
    ask: Which premise is left unsaid?
    right:
    - Less theft is worth being filmed
    wrong:
    - t: The system really cuts theft in half
      note: That’s said out loud, in the first sentence.
    - t: Cameras are cheaper than they used to be
      note: That’s one more fact. It still has no “should” in it.
    reply: Here’s the value. Now you can see it, and argue about it.
  - kind: choice
    ask: A reader accepts every number and still says no. What do they most likely reject?
    right:
    - That unsaid premise
    wrong:
    - t: The first sentence
      note: They accept every number.
    - t: Nothing, they’re being illogical
      note: It’s perfectly logical to weigh privacy more.
    reply: More data on theft won’t change their mind.
  prompt: “The new camera system cuts theft in half. So the library should install it.”
  reference_answer: The facts alone don’t get you to “should”. What counts more, theft or being watched, is a question
    of values.
  difficulty: 2
- key: the-unsaid-value-2
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - The last line says “should”. Which line above it does, too?
  - If none does, a premise about what matters is missing.
  - 'Smaller case: “It’s raining. So you should take a coat.” Unsaid: it’s good to stay dry.'
  parts:
  - kind: choice
    ask: Which premise is left unsaid?
    right:
    - What people have always done is fine
    wrong:
    - t: Meat has vitamins that people need
      note: That’s another fact, and another argument.
    - t: People ate meat in the Stone Age as well
      note: That only repeats the first sentence.
    reply: Say it out loud, and you can test it.
  - kind: choice
    ask: Test that premise. Which case speaks against it?
    right:
    - People have always waged war
    wrong:
    - t: People have always told stories
      note: A harmless one. It doesn’t challenge the premise.
    - t: People have not always had phones
      note: The premise is about what they’ve always done.
    reply: Hardly anybody thinks that this makes war fine.
  prompt: “Humans have always eaten meat. So there’s nothing wrong with it.”
  reference_answer: 'The conclusion may still be right. This argument for it isn’t good enough: it needs a premise
    that few people accept.'
  difficulty: 2
  case_of: the-unsaid-value
- key: facts-or-values
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Ask: if both saw the same data tomorrow, would they agree?'
  - If yes, they disagree about facts. If no, about what matters.
  - 'Smaller case: “It’s 5 km.” “No, 6.” Get a map. “Walking is more fun than driving.” No map helps.'
  parts:
  - kind: choice
    ask: What do they disagree about?
    right:
    - Whose burden counts more
    wrong:
    - t: How long the children would sleep
      note: Ben says he knows the studies.
    - t: Whether the studies were done well
      note: Nobody attacks them.
    reply: They share the facts about sleep.
  - kind: choice
    ask: What would move the talk forward?
    right:
    - Ask what would make it fair to those families
    wrong:
    - t: Find a fifth study on sleep
      note: Ben already accepts the first four.
    - t: Vote on whether children need sleep
      note: Both agree that they do.
    reply: Now they’re talking about what divides them.
  prompt: 'Two parents argue about later school hours. Ana: “Children sleep more, and I’ve read the studies.” Ben:
    “I know those studies. But families who start work at 7 pay for it.”'
  reference_answer: Don’t throw facts at a disagreement about values. First find out which kind it is.
  difficulty: 2
- key: facts-or-values-2
  concept: is-ought-gap
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Ask: if both saw the same data tomorrow, would they agree?'
  - If yes, they disagree about facts. If no, about what matters.
  - 'Smaller case: “It’s 5 km.” “No, 6.” Get a map. “Walking is more fun than driving.” No map helps.'
  parts:
  - kind: choice
    ask: What do they disagree about?
    right:
    - What the crossing would do
    wrong:
    - t: Whether children’s safety matters
      note: Both want fewer children hurt.
    - t: Whether drivers’ time matters more
      note: Neither of them mentions it.
    reply: Same goal, different forecasts.
  - kind: choice
    ask: What would move the talk forward?
    right:
    - Look at towns that built one
    wrong:
    - t: Ask each what they value most
      note: 'You know already: both want children safe.'
    - t: Agree to disagree about values
      note: They don’t disagree about values.
    reply: This one can be settled by looking.
  prompt: 'Two neighbors argue about a new crossing. Cem: “It’ll prevent accidents.” Dana: “It won’t. Drivers will
    ignore it, and people will feel safe when they aren’t.” Both want fewer children hurt.'
  reference_answer: A heated argument can still be about a plain fact. Then go and check.
  difficulty: 2
  case_of: facts-or-values
- key: should-recall-1
  concept: is-ought-gap
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Somebody goes straight from a fact to what you should do. What do you ask for?
  reference_answer: David Hume noticed how quietly writers make that step.
  difficulty: 1
  text: Between {{“is”}} and “should” there’s a premise about {{what matters}}. If it’s left {{unsaid}}, say it
    out loud and test it.
  decoys:
  - “was”
  - what happened
  - proven
- key: should-recall-2
  concept: is-ought-gap
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: 'Put the argument in order: the fact first, then the premise that’s usually left unsaid, then the conclusion.'
  reference_answer: Fact, value, “should”.
  difficulty: 1
  items:
  - The pills cure the cough in two days
  - It’s good to get rid of a cough quickly
  - So you should take the pills
- key: should-recall-3
  concept: is-ought-gap
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which of these could a survey settle?
  reference_answer: A survey tells you what people think. Whether they’re right is another question.
  difficulty: 2
  groups:
    A survey can:
    - How many people want a park here
    - Whether people think littering is wrong
    A survey can’t:
    - Whether we should build the park
    - Whether littering is wrong
  replies:
  - piece: Whether people think littering is wrong
    note: That’s a fact about people’s opinions.
- key: should-apply-1
  concept: is-ought-gap
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The app keeps users online 20 minutes longer. So the change is good.” Which question brings out the missing
    premise?
  reference_answer: More minutes is a fact. That it’s good is a claim about what matters.
  difficulty: 2
  options:
  - text: “Good for whom, and why?”
    correct: true
  - text: “Is it 20 minutes or 25?”
    note: The step to “good” would be missing either way.
  - text: “How many users did you test?”
    note: A fine question, but about the fact.
- key: should-apply-2
  concept: is-ought-gap
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “This snack is all natural, so you should eat it.” The unsaid premise is “What’s natural is good for you.”
    What speaks against it?
  reference_answer: Natural, and deadly.
  difficulty: 2
  options:
  - text: Poisonous mushrooms
    correct: true
  - text: Vitamins from a factory
    note: That shows that something unnatural can be good. It doesn’t break this premise.
  - text: Apples from a garden
    note: That’s a case that fits.
- key: should-distinguish-1
  concept: is-ought-gap
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Facts or values: what are they arguing about?'
  reference_answer: Could a test decide it, if both were honest?
  difficulty: 3
  groups:
    Facts:
    - “The bridge will hold.” “It won’t.”
    - “The drug has side effects.” “None were found.”
    Values:
    - “Art matters more than roads.” “Roads first.”
    - “A white lie is kind.” “It’s still a lie.”
  replies:
  - piece: “A white lie is kind.” “It’s still a lie.”
    note: Both know what was said. They weigh it differently.
- key: should-transfer-1
  concept: is-ought-gap
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A company’s AI ranks job applicants by how much they look like people hired in the past. The maker says:
    “It’s objective, it just uses facts.” What’s the strongest reply?'
  reference_answer: “Be like before” is a “should” hidden inside a formula.
  difficulty: 3
  options:
  - text: Choosing the past as a model is a value
    correct: true
  - text: The computer may have a bug
    note: Even without any bug, somebody chose the goal.
  - text: Facts have no place in hiring
    note: They do. They just don’t choose the goal.
- key: should-connect-1
  concept: is-ought-gap
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The argument jumps. Replace the line that’s no help with the one that closes the gap.
  reference_answer: 'With the value in the open, somebody can answer: but those 5 are nurses, and they have no other
    way home.'
  difficulty: 3
  lines:
  - The night bus is used by only 5 people
  - Buses have four wheels
  - So the night bus should be stopped
  wrong: 1
  fix: Money should go where it helps the most people
  decoys:
  - Five people is less than the bus can hold
  - The night bus runs from midnight to four
  replies:
  - piece: Five people is less than the bus can hold
    note: A fact again. Why should that decide it?
  - piece: The night bus runs from midnight to four
    note: One more fact, and no “should”.
---

## Everybody does it {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: is-ought-gap -->
<!-- short -->

Juno answers questions about forms, too. Today somebody asks: “Everybody lies on this one. May I?” It sounds as if the numbers could decide that.

<!-- figure: 1 -->

### Change the middle
<!-- figure: 2 -->

### Where did it come from?
<!-- figure: 3 -->

<!-- task: fact-or-value -->

<!-- task: the-unsaid-value -->

## What are we arguing about? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: is-ought-gap -->
<!-- short -->

### Juno gives advice
<!-- figure: 4 -->

<!-- task: facts-or-values -->

### Tell a friend
When somebody says “it’s like this, so you should”, something is missing in the middle: what matters, and to whom. Say it out loud. Then you can argue about the right thing.

Next puzzle: what if they say “that’s just **your** value”? Is it all a matter of taste, then?

## A quiet little step {#full-1}
<!-- locator: Full text -->

In his *Treatise of Human Nature*, from 1739 and 1740, David Hume says that he’s noticed something. Writers on morals start out with what *is* and what *is not*. Then, all of a sudden, every sentence has an *ought* or *ought not*. That’s a new kind of link, he says, and it needs to be explained, yet nobody does.

People read his remark in different ways. The usual reading is the one in this lesson: no “ought” follows from “is” alone. You need at least one premise that says what matters.

That doesn’t mean that morality is made up, or that you can’t argue about values. It means that there are **two** things to argue about, and that it helps to know which one you’re on.

## Where people push back {#full-2}
<!-- locator: Full text -->

Some philosophers think the gap can be closed. John Searle gave an example: “Jones said, I promise to pay you five dollars.” Doesn’t it follow that Jones ought to pay? Critics answer that a premise is hidden here as well: that one ought to keep promises.

Others say that some words are both at once. “That was cruel” describes what happened *and* judges it.

Watch out for a close relative of this jump: “It’s natural, so it’s good.” Poisonous mushrooms are natural, and glasses aren’t.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Hume’s Moral Philosophy](https://plato.stanford.edu/entries/hume-moral/) has a section on “is” and “ought” and the ways to read it.
