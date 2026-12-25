---
slug: what-can-we-know
title: What can we know?
objectives:
- State the traditional account of knowledge, and a problem for it
- Set out a sceptical argument step by step and choose where to resist it
concepts:
- knowledge
- scepticism
exercises:
- key: knowledge-recall-1
  concept: knowledge
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What are the three parts of the traditional analysis of knowledge?
  options:
  - text: Justification, truth and belief
    correct: true
  - text: Evidence, certainty and agreement
    note: Certainty and agreement are not in it. You can know something without being certain.
  - text: Experience, reason and memory
    note: These are sources of knowledge, not parts of its definition.
  reference_answer: The slogan is "justified true belief".
  difficulty: 1
- key: knowledge-recall-2
  concept: knowledge
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What did Gettier's examples show?
  options:
  - text: Justified true belief is not enough
    correct: true
  - text: Nobody ever knows anything
    note: That is scepticism. Gettier only challenged a definition.
  - text: Knowledge does not require truth
    note: He did not question that. All his cases involve true beliefs.
  reference_answer: In his cases, the belief is true by luck, despite being justified.
  difficulty: 1
- key: knowledge-apply-1
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: In the year 1000, many people were certain that the Sun goes round the Earth, and had reasons. Did they
    know it?
  options:
  - text: No, because it was not true
    correct: true
  - text: Yes, because they were certain
    note: Certainty is a feeling. It does not make a belief true.
  - text: Yes, it was knowledge at that time
    note: They *thought* they knew. What was accepted changed; the facts did not.
  reference_answer: Knowledge requires truth. They had a justified but false belief.
  difficulty: 2
- key: knowledge-apply-2
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You see what looks like a sheep in a field, and believe that there is a sheep there. It is a dog, but
    a real sheep is hidden behind it. Which part of the traditional analysis is missing?
  options:
  - text: None of the three
    correct: true
  - text: Truth
    note: There is a sheep in the field, so the belief is true.
  - text: Justification
    note: It looked just like a sheep, which is a good reason to believe it.
  reference_answer: This is a Gettier case. All three conditions are met, but only by luck.
  difficulty: 3
- key: scepticism-recall-1
  concept: scepticism
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a sceptic about the external world claim?
  options:
  - text: That we do not know it is as it seems
    correct: true
  - text: That it definitely does not exist
    note: That is a bold claim of its own. The sceptic says only that we lack knowledge.
  - text: That science is mistaken about it
    note: The doubt covers all experience, not just scientific theories.
  reference_answer: Scepticism is a doubt about knowledge, not a rival theory of what exists.
  difficulty: 1
- key: scepticism-recall-2
  concept: scepticism
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What did Descartes find that he could not doubt?
  options:
  - text: That he himself existed
    correct: true
  - text: That his body existed
    note: A demon could deceive him about that. His body was among the things he doubted.
  - text: That other people had minds
    note: He could be deceived about other people altogether.
  reference_answer: Even being deceived requires someone who is being deceived.
  difficulty: 1
- key: scepticism-apply-1
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Moore says that he is surer of having hands than of the sceptic's premises. What is he doing?
  options:
  - text: Turning the argument against a premise
    correct: true
  - text: Showing that the argument is invalid
    note: He accepts that the conclusion would follow. He denies that all the premises are true.
  - text: Refusing to discuss the argument
    note: He does engage with it. He says which part he gives up, and on what grounds.
  reference_answer: 'It is modus tollens: if the premises lead to something false, one of them is false.'
  difficulty: 2
- key: scepticism-apply-2
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A zoo visitor sees striped horses labelled "zebra". A friend says, "You can't rule out painted mules,
    so you don't know that they are zebras." Which reply rejects the friend's hidden premise?
  options:
  - text: Knowing does not mean excluding every fantasy
    correct: true
  - text: They are not painted mules, since zoos are honest
    note: That tries to rule the possibility out, so it accepts the demand.
  - text: Nobody can know anything about animals
    note: That accepts the friend's reasoning and extends it.
  reference_answer: The hidden premise is that knowledge needs every alternative excluded. You can challenge that
    rather than try to meet it.
  difficulty: 3
- key: knowledge-connect-1
  concept: knowledge
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A friend says, "You can never be 100% certain, so nobody knows anything." What does this assume?
  options:
  - text: That knowledge requires certainty
    correct: true
  - text: That truth does not exist
    note: The remark concerns our certainty about what is true, not whether anything is.
  - text: That beliefs are never justified
    note: You can hold that beliefs are often justified while denying that they are certain.
  reference_answer: The traditional analysis asks for justification, not certainty. Reject that assumption and the
    conclusion no longer follows.
  difficulty: 3
- key: knowledge-do-1
  concept: knowledge
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the classic account of knowledge.
  text: To know something, you must {{believe}} it, it must be {{true}}, and you need a good {{reason}}.
  decoys:
  - say
  - popular
  - memory
  reference_answer: This is often called justified true belief. The stopped clock shows that even these three may
    not be enough.
  difficulty: 2
- key: knowledge-do-2
  concept: knowledge
  kind: check
  dimension: application
  format: sort
  prompt: Is each one a case of knowing?
  groups:
    Knows:
    - You counted five chairs in good light, and there are five
    Only lucky:
    - You guessed heads, and it was heads
    - A stopped clock said 3:00, and it was 3:00
  reference_answer: Being right by luck is not knowledge, even when, as with the clock, you had a reason.
  difficulty: 2
- key: knowledge-solve-3
  concept: knowledge
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: Build the stopped-clock example, step by step.
  items:
  - A clock stopped at 3:00 twelve hours ago
  - You look at it and believe that it is 3:00
  - Clocks are usually right, so your reason is good
  - By chance, it really is 3:00
  - So a true belief with a good reason can still be luck
  reference_answer: Edmund Gettier made cases like this famous in 1963. They show that something is missing from
    the simple account.
  difficulty: 3
- key: scepticism-do-1
  concept: scepticism
  kind: check
  dimension: application
  format: order
  prompt: Put the sceptic's argument in order.
  items:
  - If I were dreaming, everything might seem just as it does now
  - So I cannot tell from how things seem that I am awake
  - If I cannot tell that I am awake, I do not know that there is a page in front of me
  - So I do not know that there is a page in front of me
  reference_answer: To resist the conclusion, you have to say which step goes wrong.
  difficulty: 2
- key: scepticism-do-2
  concept: scepticism
  kind: check
  dimension: application
  format: sort
  prompt: What does the sceptic claim, and what do they not claim?
  groups:
    Claims:
    - You cannot tell for sure that you are awake
    Does not claim:
    - You are dreaming right now
    - Nothing exists
  reference_answer: The sceptic asks how you could tell. That is a point about knowledge, not a story about what
    is real.
  difficulty: 2
- key: scepticism-solve-3
  concept: scepticism
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Here is one common reply to the sceptic. Complete it.
  text: The sceptic assumes that knowing means being {{certain}}. But in daily life we need only {{good reasons}}.
    So I can know something and still, in principle, be {{wrong}}.
  decoys:
  - lucky
  - asleep
  - nothing
  reference_answer: This reply is called fallibilism. It rejects the demand for certainty instead of answering it.
  difficulty: 2
- key: knowledge-distinguish-1
  concept: knowledge
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: In each case you fail to **know**. On the traditional account, plus Gettier's challenge, why?
  groups:
    Not true:
    - A usually good map shows a shop that has shut, and you trust it
    No good reason:
    - A hunch says your key is in the car, and it is
    Right by luck:
    - A thermometer stuck at 20 reads 20 in a room that is 20
    - A friend invents a score, and it happens to be right
  replies:
  - piece: A usually good map shows a shop that has shut, and you trust it
    note: You had a reason and a belief, but what you believed was false.
  - piece: A hunch says your key is in the car, and it is
    note: True belief, with nothing to justify it.
  - piece: A thermometer stuck at 20 reads 20 in a room that is 20
    note: You have all three parts, but the truth is a coincidence.
  - piece: A friend invents a score, and it happens to be right
    note: You trusted a friend, so you had a reason. The truth is still an accident.
  reference_answer: Check truth, then justification, then whether the two are connected by more than luck.
  difficulty: 3
- key: knowledge-transfer-1
  concept: knowledge
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'Apply Nozick''s test: if the thing were false, you would not believe it. A room is at 20 degrees.'
  text: A working thermometer shows 20. Had the room been at 25, it would have shown {{25}}, so your belief {{passes}}
    the test. A thermometer stuck at 20 would have shown {{20}} anyway, so that belief {{fails}}.
  decoys:
  - '30'
  - proves
  - repeats
  replies:
  - piece: '30'
    note: A working thermometer shows the temperature of the room.
  - piece: '25'
    gap: 3
    note: A stuck thermometer does not move.
  - piece: '20'
    gap: 1
    note: A working one would follow the room up to 25.
  - piece: proves
    note: The test asks whether belief follows the truth. It does not prove the belief.
  - piece: repeats
    note: A test result here is pass or fail.
  reference_answer: Only the working thermometer makes your belief follow the truth.
  difficulty: 3
- key: scepticism-distinguish-1
  concept: scepticism
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: 'The argument: (1) If I know I have hands, I can know I am not a brain in a vat. (2) I cannot know that.
    (3) So I do not know I have hands. Say where each reply strikes.'
  text: '"I can know I have hands without ruling out vats" rejects premise {{1}}. "I can find out that I am no vat
    brain" rejects premise {{2}}. Moore starts from being surer of his {{hands}} than of the premises.'
  decoys:
  - '3'
  - dreams
  - demon
  replies:
  - piece: '3'
    note: Line 3 is the conclusion, not a premise.
  - piece: '2'
    gap: 1
    note: This reply leaves vats unexcluded. It denies that knowledge of hands requires excluding them.
  - piece: '1'
    gap: 2
    note: This reply claims the very thing that premise 2 denies.
  - piece: dreams
    note: Moore does not rest on anything about dreaming.
  - piece: demon
    note: The demon is the sceptic's device, not Moore's ground.
  reference_answer: A valid argument can be resisted at either premise.
  difficulty: 3
- key: scepticism-transfer-1
  concept: scepticism
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: Build the same valid argument about your friend, who is wincing. A copy would act exactly like your friend
    but feel nothing.
  text: (1) If I know my friend is in pain, I can know they are not an {{unfeeling}} copy. (2) I cannot know that,
    as the copy would {{behave}} the same. (3) So I do not know my friend is {{in pain}}. To deny (3), I must reject
    a {{premise}}.
  decoys:
  - sleeping
  - weigh
  - conclusion
  replies:
  - piece: sleeping
    note: The copy in the case acts like your friend and feels nothing. It is not asleep.
  - piece: weigh
    note: What matters is that nothing you observe would differ.
  - piece: conclusion
    note: Line 3 is the conclusion. The argument is valid, so a premise must go.
  reference_answer: The same shape yields scepticism about other minds.
  difficulty: 3
---

## More than being right {#knowledge}
<!-- locator: Idea 1 -->
<!-- concept: knowledge -->
<!-- level: beginner -->

You guess that a coin will land heads, and it does. Did you *know*? No. You were lucky.

So being right is not enough. You need a good reason too.

Now picture this. You look at a clock on the wall, and it says 3:00. It is 3:00. But the clock stopped twelve hours ago. You believed it, it was true, and you had a good reason, since clocks are usually right.

Did you know the time? Most people say no. You were lucky again. So what is missing?

<!-- level: intermediate -->

The traditional analysis says that you **know** that P when:

1. P is **true**,
2. you **believe** P, and
3. your belief is **justified**.

Each part does some work. You cannot know what is false, however sure you are. You cannot know what you do not believe. And a lucky guess is not knowledge.

In 1963 Edmund Gettier showed that the three together are not enough. In the case of the stopped clock, you have a justified true belief, but not knowledge, because its being true has nothing to do with your reason for believing it.

Suggested repairs include: no false assumptions along the way; the belief must be produced by a **reliable** process; or it must not be true by **luck**. Each handles some cases and meets new ones.

<!-- level: advanced -->

The repairs fall into families. **Internalists** hold that justification depends on what is available to your own mind. **Externalists** allow it to depend on facts you may be unaware of, such as whether your eyesight is reliable. Nozick proposed that knowledge must track the truth: if P were false, you would not believe it. This handles the clock, but implies that you can know that you have hands and not know that you are not a handless, deceived brain, which many find hard to accept.

Fake barn cases sharpen the problem. You look at the one real barn in a region full of convincing facades. Your belief is true, justified and based on no false step. Is it knowledge? Intuitions divide, and so do some surveys of them.

Williamson turned the project around: knowledge is basic and cannot be analysed into parts, and it is better used to explain evidence and justification. Sixty years without an agreed fourth condition is some support for him.


## Could you be wrong about everything? {#scepticism}
<!-- locator: Idea 2 -->
<!-- concept: scepticism -->
<!-- level: beginner -->

Have you ever had a dream so real that you were sure it was happening?

How do you know that you are not dreaming now? Pinching yourself does not help. You could dream the pinch.

A sceptic is someone who presses this question. They need not think that you *are* dreaming. They only ask how you could *tell*. And if you cannot tell, do you really know that there is a page in front of you?

<!-- level: intermediate -->

Descartes imagined an evil demon that feeds him false experiences. A modern version is a brain in a vat, wired to a computer. The sceptical argument runs:

1. If I know that I have hands, then I can know that I am not a handless brain in a vat.
2. I cannot know that I am not a brain in a vat, because everything would seem exactly the same.
3. So, I do not know that I have hands.

It is valid, so to reject the conclusion you must reject a premise. Three famous answers:

- **Moore**: I am more certain that I have hands than I am of any premise in this argument. So a premise is false.
- **Deny premise 1**: ordinary knowledge does not require ruling out far-fetched possibilities.
- **Contextualism**: "know" sets a higher standard in a philosophy seminar than in a kitchen.

Descartes himself found one thing beyond doubt: *I think, therefore I am*. Even to be deceived, he must exist.

<!-- level: advanced -->

Premise 1 relies on **closure**: if you know P, and know that P entails Q, you can know Q. Dretske denied it. At the zoo you know that the animals are zebras, but do you know that they are not cleverly painted mules? Rejecting closure blocks the sceptic, but at a cost, since extending knowledge by deduction looks like the very paradigm of good reasoning.

Moore's reply is less naive than it looks. It is the point about modus ponens and modus tollens: a valid argument shows that premises and denial of the conclusion are incompatible, not which to give up.

Putnam argued that "I am a brain in a vat" cannot be true when said by a lifelong envatted brain, because its word "vat" would never have been connected with real vats. If so, the hypothesis undermines itself, though it seems not to help a brain envatted only yesterday.

Local scepticism is more practical: about the future, other minds or morality. And moderate doubt is a virtue. The trouble with global scepticism is that no evidence could bear on it either way.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Analysis of Knowledge](https://plato.stanford.edu/entries/knowledge-analysis/), Stanford Encyclopedia of Philosophy.
- Edmund Gettier, "Is Justified True Belief Knowledge?", Analysis (1963): three pages that changed the subject.
- [Skepticism](https://plato.stanford.edu/entries/skepticism/), Stanford Encyclopedia of Philosophy.
