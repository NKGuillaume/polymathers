---
slug: the-turing-test
title: The Turing test
objectives:
- Say what passing shows, and what it doesn’t
- Pick questions that tell a skill from a trick
concepts:
- turing-test
exercises:
- key: good-question
  concept: turing-test
  kind: check
  dimension: application
  format: sort
  groups:
    Gives it away:
    - “Take your second sentence and say it backward”
    - “If I’d told you that I’m nine, what would you change?”
    Doesn’t:
    - “How are you today?”
    - “What’s the capital of France?”
  replies:
  - piece: “What’s the capital of France?”
    note: Easy to put on a list.
  prompt: You’re the judge, and one of two chat partners is a list of ready-made answers. Which questions give it
    away?
  reference_answer: Nobody can prepare for what depends on this talk. Everybody prepares for “How are you?”.
  difficulty: 2
- key: good-question-2
  concept: turing-test
  kind: check
  dimension: application
  format: sort
  groups:
    Helps:
    - “What would happen if it were the other way around?”
    - “Here’s a new case. What now?”
    Doesn’t:
    - “What does the book say on page 12?”
    - “Give me the definition”
  replies:
  - piece: “Give me the definition”
    note: That’s the first thing one learns by heart.
  prompt: You want to know whether a student understood the lesson or learned the answers by heart. Which questions
    help?
  reference_answer: 'The same idea as with the machine: ask what wasn’t on the sheet.'
  difficulty: 2
  case_of: good-question
- key: what-does-passing-show
  concept: turing-test
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What was tested? Only that is supported.
  - 'Then ask: does something else explain the result just as well?'
  - 'Smaller case: a parrot says “Good morning” in the morning. What has it shown?'
  parts:
  - kind: choice
    ask: What does the result support directly?
    right:
    - It chats like a person for five minutes
    wrong:
    - t: It has feelings, like a person
      note: Nobody tested that, and nobody knows how to.
    - t: It’ll also do just as well in an hour’s talk
      note: Maybe. They had five minutes.
    reply: That’s the skill that was tested.
  - kind: choice
    ask: What else has to be true for “it thinks”?
    right:
    - Chatting like that takes thinking
    wrong:
    - t: All judges were experts in computers
      note: It would help, and it doesn’t build the bridge.
    - t: It’s faster than a human being
      note: Speed isn’t thinking.
    reply: That’s the missing premise. Turing thought that it was a good bet. Others don’t.
  prompt: 'In a test, judges chat with a bot for five minutes. Seven out of ten take it for the person. The headline
    says: “Machine thinks!”'
  reference_answer: From “it talks like us” to “it thinks” takes one more step. Say it aloud.
  difficulty: 2
- key: what-does-passing-show-2
  concept: turing-test
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - What was tested? Only that is supported.
  - 'Then ask: does something else explain the result just as well?'
  - 'Smaller case: a parrot says “Good morning” in the morning. What has it shown?'
  parts:
  - kind: choice
    ask: What does that show directly?
    right:
    - People easily read understanding into text
    wrong:
    - t: ELIZA understood their sadness
      note: It turned words around with a few rules.
    - t: The users of that time weren’t very bright
      note: Their feeling is quite common. Most of us have it.
    reply: It says more about the judges than about the program.
  - kind: choice
    ask: How would you make the test harder?
    right:
    - Ask about things that only this talk decides
    wrong:
    - t: Let more people chat with it for longer about being sad
      note: It would go on turning sentences around.
    - t: Ask the users whether they liked it
      note: Many did. That’s just it.
    reply: “What did I say was the reason?” would have been enough.
  prompt: 'In 1966, a program called ELIZA turned people’s sentences into questions: “I’m sad.” “How long have you
    been sad?” Some users felt deeply understood.'
  reference_answer: A test is as good as its questions. And as its judges.
  difficulty: 2
  case_of: what-does-passing-show
- key: proof-evidence-definition
  concept: turing-test
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Three readings: it’s proof, it’s a good sign, it’s what the word means.'
  - Look for a case that would hurt the reading.
  - 'Smaller case: smoke. A proof of fire, a sign of fire, or the same as fire?'
  parts:
  - kind: choice
    ask: It would pass. What does this case hurt?
    right:
    - “Passing proves thinking”
    wrong:
    - t: “Passing is a good sign of thinking”
      note: It can stay one. Nobody will ever build a list that large.
    - t: “Most machines fail the test”
      note: The case says nothing about most.
    reply: One case of passing without thinking is enough against a proof.
  - kind: choice
    ask: What’s left of the test then?
    right:
    - A good sign, like smoke for fire
    wrong:
    - t: Nothing, since it can be fooled
      note: Smoke can come from a machine, and you’d still look for a fire.
    - t: A full proof, as before
      note: The list has just shown that it isn’t.
    reply: A good sign can mislead you. You take it seriously, and look further.
  prompt: 'Imagine a machine with a gigantic list: for every talk of five minutes that could ever happen, a fitting
    reply is written down. It looks them up. Ned Block thought it up.'
  reference_answer: Not proof, not worthless.
  difficulty: 2
- key: proof-evidence-definition-2
  concept: turing-test
  kind: check
  dimension: application
  format: steps
  solved:
  - 'Three readings: it’s proof, it’s a good sign, it’s what the word means.'
  - Look for a case that would hurt the reading.
  - 'Smaller case: smoke. A proof of fire, a sign of fire, or the same as fire?'
  parts:
  - kind: choice
    ask: Which reading is this?
    right:
    - “That’s what the word means”
    wrong:
    - t: “It’s a sign of something behind it”
      note: The speaker says there’s nothing behind it to look for.
    - t: “It proves that it has a soul”
      note: The speaker didn’t mention one.
    reply: Talking like that *is* thinking, on this reading.
  - kind: choice
    ask: Which case hurts this reading?
    right:
    - Someone who can’t speak or move, but thinks
    wrong:
    - t: A person who talks a lot of nonsense all day
      note: They still talk like a person.
    - t: A machine that fails the test
      note: 'This reading agrees: it doesn’t think.'
    reply: Thought without any behavior. So the word must mean something more, or other.
  prompt: “A machine that talks like a person *does* think. That’s all we mean by it. When you say that your friend
    thinks, you go by talk and behavior, too.”
  reference_answer: If you say what a word means, look for somebody who has the thing without the sign.
  difficulty: 2
  case_of: proof-evidence-definition
- key: turing-recall-1
  concept: turing-test
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Describe the test that Alan Turing proposed in 1950.
  reference_answer: He called it the imitation game.
  difficulty: 1
  text: A judge chats in writing with a {{person}} and a machine and has to say which is which. If the judge can’t
    tell, that’s {{evidence}} of a skill. It’s no {{proof}} of an inner life.
  decoys:
  - robot
  - doubt
  - price
- key: turing-recall-2
  concept: turing-test
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Tested, or not tested?
  reference_answer: Say what a test looks at before you say what it shows.
  difficulty: 1
  groups:
    Tested:
    - answering unexpected questions
    - keeping track of a talk
    Not tested:
    - whether it feels anything
    - whether it can ride a bike
  replies:
  - piece: whether it can ride a bike
    note: You can ask about it. That’s talk about riding.
- key: turing-recall-3
  concept: turing-test
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the argument “it thinks” in order. Start with what was observed.
  reference_answer: The middle step is where people part.
  difficulty: 2
  items:
  - It answers like a person
  - Answering like that takes thinking
  - So it thinks
- key: turing-apply-1
  concept: turing-test
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A bot passes because it makes typos and says that it’s tired. What does this tell you?
  reference_answer: The goal “seem human” isn’t the goal “think well”.
  difficulty: 2
  options:
  - text: Passing can reward tricks instead of skill
    correct: true
  - text: Typos are a sign of thinking
    note: Then the worst typist would be the deepest thinker.
  - text: The bot really was tired
    note: Would you believe it if it said that it was hungry?
- key: turing-apply-2
  concept: turing-test
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A chess program beats everyone and can’t talk. Is the Turing test fair to it?
  reference_answer: Failing doesn’t show that there’s no thinking. Turing said so himself.
  difficulty: 2
  options:
  - text: No, it misses skills other than talk
    correct: true
  - text: Yes, whoever can’t talk can’t think, either
    note: Babies? Crows?
  - text: Yes, since chess takes no thinking
    note: People thought for centuries that it does.
- key: turing-distinguish-1
  concept: turing-test
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the sentence call it proof, a sign, or the meaning of the word?
  reference_answer: Three strengths of one claim. Ask which one somebody means.
  difficulty: 3
  groups:
    Proof:
    - “It passed, so it can’t be otherwise”
    A sign:
    - “It passed, so let’s take the idea seriously”
    The meaning:
    - “It passed, and that’s all “thinking” is”
  replies:
  - piece: “It passed, so let’s take the idea seriously”
    note: It leaves room for a surprise.
- key: turing-transfer-1
  concept: turing-test
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A company checks applicants by chat. One applicant lets an AI write every answer and gets the job. What
    did the chat test?
  reference_answer: Ask what the task shows, and whether another way leads to the same result.
  difficulty: 3
  options:
  - text: Who can deliver good answers in a chat
    correct: true
  - text: Who can do the job well later on, at a desk
    note: Only if the job is chatting, with that AI at hand.
  - text: Nothing at all, chats are useless
    note: It tested something. Just not what they thought.
- key: turing-connect-1
  concept: turing-test
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report claims more than the test showed. Fix the line.
  reference_answer: Conclude what was tested.
  difficulty: 3
  lines:
  - Ten judges chatted for five minutes
  - Seven took the bot for the person
  - So the bot has a mind like ours
  wrong: 2
  fix: So it can pass for a person in a short chat
  decoys:
  - So seven judges were careless
  - So three judges have no mind
  replies:
  - piece: So seven judges were careless
    note: Maybe there was nothing to notice.
  - piece: So three judges have no mind
    note: They may have asked the better questions.
---

## Two chat partners {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: turing-test -->
<!-- short -->

The team gets a letter: “I’ve been writing to Juno for weeks. Is there somebody there?” They don’t know how to answer. In 1950, somebody made a suggestion.

<!-- figure: 1 -->

### You’re the judge
<!-- figure: 2 -->

### How good is the test?
<!-- figure: 3 -->

<!-- task: good-question -->

<!-- task: what-does-passing-show -->

## And your friend? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: turing-test -->
<!-- short -->

### Only acting
<!-- figure: 4 -->

<!-- task: proof-evidence-definition -->

### Tell a friend
“It passed” tells you what it can **do**. To get to “it thinks”, you need one more sentence. Say it aloud, and ask who agrees.

Next puzzle: you sit in a closed room and answer letters in a language you don’t know a word of. **Perfectly.**

## Turing’s paper {#full-1}
<!-- locator: Full text -->

In “Computing Machinery and Intelligence” (1950), Alan Turing swaps a vague question for a game. He expected that in about fifty years, an average judge would have no more than a 70 percent chance of picking correctly after five minutes of questions.

He went through objections one by one. To “a machine can’t *feel* what it writes” he replied: by that standard, you can’t be sure about any other person, either. Instead of arguing about it forever, we’re polite and assume that everybody thinks.

In a study from 2025, judges chatted for five minutes with a person and a language model at the same time. One model, told to play a certain kind of person, was picked as the human in 73 percent of the cases. So by this version of the test, it passed. What this *means* is as open as in 1950, and that’s the point of this lesson.

## Proof, sign or definition? {#full-2}
<!-- locator: Full text -->

**Proof.** Block’s giant list passes without a single thought. Such a list could never be built: there are far too many talks. But if it’s possible in principle, passing isn’t *proof*.

**Sign.** Since no such list fits into our world, a machine that passes must do something cleverer than looking up. Then passing is a good reason to take it seriously. Many read Turing like this.

**Definition.** Some go further: behaving like that is all there is to thinking. Then someone who can’t move and can’t speak would have no thoughts. Hardly anyone believes that.

Notice what we did. We didn’t ask “does it think?” first. We asked what kind of claim it is.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Turing Test](https://plato.stanford.edu/entries/turing-test/) on the game, the objections and Block’s list.
- [Large Language Models Pass the Turing Test](https://arxiv.org/abs/2503.23674) the study from 2025.
