---
slug: how-we-learn-behaviour
title: Learning from signals and consequences
objectives:
- Tell the two kinds of conditioning apart
- Predict how a reward or punishment will change behaviour
concepts:
- classical-conditioning
- operant-conditioning
exercises:
- key: classical-conditioning-recall-1
  concept: classical-conditioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: In Pavlov's study, what was the conditioned stimulus?
  options:
  - text: The sound
    correct: true
  - text: The food
    note: The food caused drooling without any learning, so it is the unconditioned stimulus.
  - text: The drooling to the sound
    note: That is the conditioned response.
  reference_answer: The sound meant nothing at first and came to signal food through learning.
  difficulty: 1
- key: classical-conditioning-recall-2
  concept: classical-conditioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is extinction in conditioning?
  options:
  - text: The learned response fades
    correct: true
  - text: The memory is wiped out for good
    note: The response can come back after a rest, so the original learning is not erased.
  - text: The animal gets tired of responding
    note: Tiredness passes. Extinction is new learning that the signal no longer means anything.
  reference_answer: When the sound repeatedly comes without food, responding to it declines.
  difficulty: 1
- key: classical-conditioning-apply-1
  concept: classical-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A cat runs to the kitchen when it hears a tin being opened. In this example, what is the unconditioned
    stimulus?
  options:
  - text: The food
    correct: true
  - text: The sound of the tin
    note: The cat had to learn what this means. It is the conditioned stimulus.
  - text: Running to the kitchen
    note: That is what the cat does, so it is a response, not a stimulus.
  reference_answer: Food matters to a cat without any learning. The sound came to predict it.
  difficulty: 2
- key: classical-conditioning-apply-2
  concept: classical-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A tone sounds before every feed, but food also arrives just as often with no tone. How much will the animal
    learn to respond to the tone?
  options:
  - text: Little, as the tone adds no information
    correct: true
  - text: As much as usual, since the pairings are the same
    note: Pairing alone is not enough. The tone has to make food more likely than its absence does.
  - text: More than usual, since there is more food
    note: More food without the tone weakens the link between the two.
  reference_answer: Conditioning follows what a signal predicts. This tone predicts nothing extra.
  difficulty: 3
- key: operant-conditioning-recall-1
  concept: operant-conditioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the word "negative" mean in "negative reinforcement"?
  options:
  - text: Something is taken away
    correct: true
  - text: The consequence is unpleasant
    note: The consequence is usually a relief. "Negative" means removal, not bad.
  - text: The behaviour becomes less likely
    note: That is punishment. All reinforcement makes behaviour more likely.
  reference_answer: Something unpleasant is removed, and the behaviour that removed it is strengthened.
  difficulty: 1
- key: operant-conditioning-recall-2
  concept: operant-conditioning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which reward schedule makes a behaviour hardest to extinguish?
  options:
  - text: Rewarding it at unpredictable times
    correct: true
  - text: Rewarding it every single time
    note: When the rewards stop, the change is obvious at once, and the behaviour soon fades.
  - text: Rewarding it once, with something large
    note: A single reward builds a weaker habit than many scattered ones.
  reference_answer: If rewards were always uncertain, a dry spell looks normal, so the behaviour goes on.
  difficulty: 1
- key: operant-conditioning-apply-1
  concept: operant-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A child screams for sweets in a shop. The parent gives in and the screaming stops. What has happened?
  options:
  - text: Both of them were reinforced
    correct: true
  - text: The child's screaming was punished
    note: The child received sweets, so screaming is now more likely.
  - text: Only the child learned something
    note: 'The parent was rewarded too: the unpleasant noise stopped.'
  reference_answer: The child gets positive reinforcement and the parent negative reinforcement, which is how such
    patterns become fixed.
  difficulty: 2
- key: operant-conditioning-apply-2
  concept: operant-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Children who love drawing are promised a prize for drawing. Weeks after the prizes stop, what is most
    likely?
  options:
  - text: They draw less than before the prizes
    correct: true
  - text: They draw more than before the prizes
    note: That is what simple reinforcement predicts, but expected rewards can crowd out existing interest.
  - text: They stop drawing for good
    note: The typical effect is reduced interest, not a complete end.
  reference_answer: 'This is the overjustification effect: "I draw because I like it" becomes "I draw for the prize".'
  difficulty: 3
- key: operant-conditioning-connect-1
  concept: operant-conditioning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A man was once stuck in a lift. Now lifts make him panic, and he always takes the stairs, which makes
    him feel relieved. Why does the fear last?
  options:
  - text: Avoiding lifts is reinforced, so the fear is never extinguished
    correct: true
  - text: The lift keeps being paired with new accidents
    note: No further accidents are needed. He never gives himself the chance to learn that lifts are safe.
  - text: Taking the stairs is a punishment that keeps the fear going
    note: Taking the stairs brings relief, which reinforces avoiding lifts.
  reference_answer: Classical conditioning created the fear, and negative reinforcement protects it. Exposure therapy
    breaks the loop.
  difficulty: 3
- key: classical-conditioning-do-1
  concept: classical-conditioning
  kind: check
  dimension: application
  format: order
  prompt: Put Pavlov's discovery in order.
  items:
  - Food makes the dog drool
  - A sound comes just before the food, again and again
  - The dog starts to expect food when it hears the sound
  - The sound alone makes the dog drool
  reference_answer: The dog has learned that this means that is coming.
  difficulty: 2
- key: classical-conditioning-do-2
  concept: classical-conditioning
  kind: check
  dimension: application
  format: blanks
  prompt: A song was playing when you got sad news, and now it makes you feel sad.
  text: The {{news}} made you sad without any learning. The {{song}} meant nothing at first. Because they came {{together}},
    the song now brings the feeling.
  decoys:
  - dog
  - rewarded
  - silence
  reference_answer: One thing that used to signal another now sets off the reaction by itself.
  difficulty: 2
- key: classical-conditioning-solve-3
  concept: classical-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: A dentist's drill used to hurt, and now its sound alone makes you tense. Name the parts.
  groups:
    Works without learning:
    - The pain
    - Tensing because of the pain
    Works only after learning:
    - The sound of the drill
    - Tensing because of the sound
  reference_answer: Pain leads to tension by itself. The sound gained its power by coming before the pain.
  difficulty: 2
- key: operant-conditioning-do-1
  concept: operant-conditioning
  kind: check
  dimension: application
  format: sort
  prompt: Positive means something is added. Negative means something is taken away. Sort these.
  groups:
    Positive reinforcement:
    - People laugh, so you tell more jokes
    Negative reinforcement:
    - The headache goes, so you take the pill next time
    Punishment:
    - The pan burns you, so you do not touch it again
  reference_answer: Both kinds of reinforcement make you do it again. Punishment makes you do it less.
  difficulty: 2
- key: operant-conditioning-do-2
  concept: operant-conditioning
  kind: check
  dimension: application
  format: blanks
  prompt: Your car beeps until you fasten the seat belt. Complete the analysis.
  text: Fastening the belt makes the beeping {{stop}}. Something was {{taken away}}, and you will do it {{again}}.
    So this is negative reinforcement.
  decoys:
  - start
  - added
  - less
  reference_answer: Negative does not mean bad. It means that something was removed.
  difficulty: 2
- key: operant-conditioning-solve-3
  concept: operant-conditioning
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: One line in this description is wrong. Find it and fix it.
  lines:
  - A child tidies up and gets a sticker.
  - The child tidies more often after that.
  - This is negative reinforcement.
  - The sticker was added after the behaviour.
  wrong: 2
  fix: This is positive reinforcement.
  decoys:
  - This is punishment.
  - This is classical conditioning.
  reference_answer: Something was added and the behaviour increased, so it is positive reinforcement.
  difficulty: 2
- key: classical-conditioning-distinguish-1
  concept: classical-conditioning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which changes in behaviour are classical conditioning, and which are operant conditioning?
  groups:
    Classical:
    - A jingle now makes you feel hungry
    - A cat tenses at the sight of the vet's box
    Operant:
    - A cat meows more since meowing got it fed
    - You stopped parking there after a fine
  replies:
  - piece: A jingle now makes you feel hungry
    note: The jingle kept coming before food. Nothing you did was rewarded.
  - piece: A cat tenses at the sight of the vet's box
    note: The box signals what is coming.
  - piece: A cat meows more since meowing got it fed
    note: The food followed what the cat did.
  - piece: You stopped parking there after a fine
    note: The fine followed your own act.
  reference_answer: In classical conditioning one thing signals another. In operant conditioning a consequence follows
    what you did.
  difficulty: 3
- key: classical-conditioning-transfer-1
  concept: classical-conditioning
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A beep already makes a person blink, as it has long come before a puff of air. Now a lamp lights with
    the beep, then the puff, many times. What will the lamp alone most likely do?
  options:
  - text: Cause little or no blinking
    correct: true
  - text: Cause as much blinking as the beep
    note: Being paired is not enough. The lamp predicted nothing new.
  - text: Cause more blinking than the beep
    note: The lamp was the weaker predictor, not the stronger one.
  reference_answer: This is blocking. The puff was already predicted by the beep, so the lamp added no information.
  difficulty: 3
- key: operant-conditioning-distinguish-1
  concept: operant-conditioning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: In both cases something is taken away. Complete the difference.
  text: |-
    A chore is cancelled after good work,
    so you work well more often.
    This is negative {{reinforcement}}.

    A phone is taken after shouting,
    so the shouting happens less.
    This is {{negative}} {{punishment}}.
  decoys:
  - positive
  - extinction
  replies:
  - piece: positive
    note: Positive would mean that something was added.
  - piece: extinction
    note: Extinction is when a response fades because nothing follows any more.
  reference_answer: Both are negative, as something is removed. Reinforcement makes a behaviour more likely and
    punishment less likely.
  difficulty: 3
- key: operant-conditioning-transfer-1
  concept: operant-conditioning
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A family wants their dog to stop jumping up at guests. Find the step that will keep the jumping going
    longest, and fix it.
  lines:
  - The dog jumps up to get attention.
  - Guests are told not to pet it when it jumps.
  - But now and then, one of them gives in.
  - Guests praise the dog when it sits instead.
  wrong: 2
  fix: No guest ever pets the dog when it jumps.
  decoys:
  - But every time, one of them gives in.
  - But now and then, one gives a big hug.
  replies:
  - piece: But every time, one of them gives in.
    note: Rewarding every jump still rewards the jumping.
  - piece: But now and then, one gives a big hug.
    note: An unpredictable big reward also keeps the jumping alive.
  reference_answer: A reward that comes only now and then makes a behaviour very hard to extinguish. No reward for
    jumping, and one for sitting, works better.
  difficulty: 3
---

## This means that is coming {#classical-conditioning}
<!-- locator: Idea 1 -->
<!-- concept: classical-conditioning -->
<!-- level: beginner -->

Your phone buzzes and your hand moves before you think. A certain song comes on and you feel sad.

One thing used to come before another, again and again, so now the first thing sets off your reaction by itself.

Pavlov noticed it with dogs. Food makes a dog drool. If a sound always comes just before the food, soon the sound alone makes the dog drool. The dog has learned: *this means that is coming*.

<!-- level: intermediate -->

The terms are easier with the dog in mind:

- **Unconditioned stimulus** (food) naturally causes an **unconditioned response** (drooling).
- **Conditioned stimulus** (the sound) once meant nothing.
- After pairing, the sound alone causes a **conditioned response** (drooling).

"Unconditioned" just means "not learned".

If the sound keeps coming without food, the response fades. This is **extinction**. It is not erasing: after a rest the response can return (**spontaneous recovery**).

Learning also spreads to similar signals (**generalisation**). A child bitten by one dog may fear all dogs. Exposure therapy uses extinction: meeting the feared thing safely, again and again, teaches a new expectation.

<!-- level: advanced -->

Conditioning is less about pairing than about **prediction**. Rescorla gave rats the same number of tone and shock pairings, but for some rats shocks were just as likely without the tone. Those rats did not learn to fear it, because the tone carried no information. In **blocking**, once a light already predicts the food, adding a tone teaches almost nothing about the tone.

The Rescorla-Wagner model captures this. Learning on each trial is proportional to the surprise, the difference between what happened and what was expected. The same idea reappears in reinforcement learning in computers, and in how some dopamine neurons respond.

Biology sets limits too. Rats easily learn to avoid a *taste* that is followed by illness hours later, but not a light or a sound. Animals are prepared to learn some links and not others.


## What happened when I did that? {#operant-conditioning}
<!-- locator: Idea 2 -->
<!-- concept: operant-conditioning -->
<!-- level: beginner -->

You tell a joke and people laugh, so you tell it again. You touch a hot pan, so you do not do that again.

We repeat what works out well and drop what works out badly. That is operant conditioning.

Two words cause trouble. "Positive" here means something is **added**. "Negative" means something is **taken away**. They do not mean good and bad.

Taking a painkiller and losing a headache is *negative* reinforcement. Something was taken away, and you will do it again.

<!-- level: intermediate -->

Ask two questions:

1. Does the behaviour become **more** likely (reinforcement) or **less** likely (punishment)?
2. Was something **added** (positive) or **removed** (negative)?

- Praise for tidying up: positive reinforcement
- The seat belt alarm stops when you buckle up: negative reinforcement
- A fine for speeding: positive punishment
- Losing your phone for a day: negative punishment

**Timing** matters: immediate consequences beat delayed ones. So does the **schedule**. Behaviour rewarded only sometimes, at unpredictable moments, is harder to extinguish than behaviour rewarded every time. Slot machines use this, and so does the pull to check messages.

<!-- level: advanced -->

Punishment can stop a behaviour but does not teach what to do instead. It tends to work only while the punisher is near, and it can produce fear and avoidance. Reviews link physical punishment of children with more aggression later on, though much of that evidence is correlational. Reinforcing an alternative behaviour is usually a better plan.

Rewards can also backfire. Paying people for something they already enjoy can lower their interest once the payment stops (the **overjustification effect**), mainly when the reward is expected, tangible and given just for taking part. Unexpected rewards and informative praise do much less harm.

Behaviour alone does not tell the full story. Tolman's rats explored a maze without reward, and later, once food was introduced, ran it almost without error. They had learned a map, and showed it only when there was a reason to.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Conditioning and learning](https://nobaproject.com/modules/conditioning-and-learning), Noba Project: a free module.
- Rescorla, "Pavlovian conditioning: It's not what you think it is", American Psychologist (1988): why conditioning is about information.
