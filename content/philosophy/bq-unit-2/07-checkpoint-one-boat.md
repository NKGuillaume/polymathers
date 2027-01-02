---
slug: checkpoint-one-boat
title: 'Checkpoint: A lifeguard with one boat'
objectives:
- Use all three views on cases nobody has labeled
- Find what divides two people, and what would change their minds
concepts:
- consequentialism
- deontology
- doing-and-allowing
- virtue-ethics
- when-moral-views-disagree
- claim-and-evidence
exercises:
- key: north-or-south
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  solved:
  - People reached × chance that it works.
  - Then ask who pays for it.
  - 'Smaller case: 4 people, 50 out of 100. 4 × 50 ÷ 100 = 2.'
  parts:
  - kind: number
    ask: 'North: how many saved on average?'
    right: 3
    slips:
    - t: 10
      note: That many are in the water. Multiply by 30 out of 100.
    - t: 300
      note: Divide by 100 at the end.
    reply: 10 × 30 ÷ 100.
  - kind: number
    ask: 'South: how many saved on average?'
    right: 3.6
    slips:
    - t: 4
      note: That’s if it always worked. It does in 90 of 100.
    - t: 360
      note: Divide by 100 at the end.
    reply: 4 × 90 ÷ 100.
  - kind: choice
    ask: Where does a utilitarian send the boat?
    right:
    - South, since more are saved on average
    wrong:
    - t: North, since more people are in the water
      note: More in danger, fewer saved.
    - t: Nowhere, since both are uncertain
      note: Then the average is 0.
    reply: 3.6 beats 3.
  prompt: Two boats have tipped over. In the north, 10 people are in the water, and it works out in 30 of 100 such
    cases. In the south there are 4, and it works out in 90 of 100. Lifeguard Kim has one boat. Count by people
    saved on average.
  reference_answer: Count who’d be saved, not who’s in danger.
  difficulty: 2
- key: north-or-south-2
  concept: consequentialism
  kind: check
  dimension: application
  format: steps
  solved:
  - People reached × chance that it works.
  - Then ask who pays for it.
  - 'Smaller case: 4 people, 50 out of 100. 4 × 50 ÷ 100 = 2.'
  parts:
  - kind: number
    ask: 'North: how many saved on average?'
    right: 4
    slips:
    - t: 20
      note: That many are in the water. Multiply by 20 out of 100.
    - t: 400
      note: Divide by 100 at the end.
    reply: 20 × 20 ÷ 100.
  - kind: number
    ask: 'South: how many saved on average?'
    right: 3
    slips:
    - t: 5
      note: That’s if it always worked.
    - t: 300
      note: Divide by 100 at the end.
    reply: 5 × 60 ÷ 100.
  - kind: choice
    ask: Where does a utilitarian send the boat?
    right:
    - North, although it fails more often
    wrong:
    - t: South, since it’s the safer bet
      note: Safer, and fewer saved on average.
    - t: South, since 5 people are easier to carry
      note: That’s already in the 60 out of 100.
    reply: 4 beats 3, this time.
  prompt: 'The same beach on another day. North: 20 people, and it works in 20 of 100 cases. South: 5 people, and
    it works in 60 of 100.'
  reference_answer: The rule stays, the numbers changed, and so does the answer.
  difficulty: 2
  case_of: north-or-south
- key: take-the-boat
  concept: deontology
  kind: check
  dimension: application
  format: steps
  solved:
  - Could everybody do it? Would the other one agree, if they knew?
  - Is somebody only being used?
  - 'Smaller case: you take a neighbor’s ladder without a word. And if all neighbors did?'
  parts:
  - kind: choice
    ask: What does the second formula ask here?
    right:
    - Could he agree if he knew the truth?
    wrong:
    - t: How many people would be saved with his boat?
      note: That’s the utilitarian’s question.
    - t: Is the fisherman a good man?
      note: It’s about how Kim treats him.
    reply: He’s being led into something he knows nothing about.
  - kind: choice
    ask: How could Kim treat him as a person and still get moving?
    right:
    - Tell him, and offer to pay for damage
    wrong:
    - t: Tell him afterward, when all are safe
      note: He still had no say.
    - t: Tell him that he has no choice, and take it
      note: Now he knows, and is being forced.
    reply: He might say yes to the truth.
  prompt: 'Kim’s boat is broken. A fisherman rents his out. Kim could say: “I’m going for a ride,” because he’d
    say no if he heard that it’s for a rescue in the rocks.'
  reference_answer: Kant doesn’t ask whether it’s for a good cause. He asks whether the other one gets a say.
  difficulty: 2
- key: take-the-boat-2
  concept: deontology
  kind: check
  dimension: application
  format: steps
  solved:
  - Could everybody do it? Would the other one agree, if they knew?
  - Is somebody only being used?
  - 'Smaller case: you take a neighbor’s ladder without a word. And if all neighbors did?'
  parts:
  - kind: choice
    ask: What happens to the ad if every employer does that?
    right:
    - Nobody would believe job ads any more
    wrong:
    - t: More people would find work
      note: Until they’d read the first ten.
    - t: Nothing, people don’t read ads closely
      note: Then this one wouldn’t work, either.
    reply: The trick lives on the honesty of others.
  - kind: choice
    ask: Which ad passes?
    right:
    - “Hard, sometimes dangerous, and it matters”
    wrong:
    - t: “Easy job!”, with the risks in the contract, page 9
      note: Hidden isn’t told.
    - t: “Job at the beach. Ask us for details!”
      note: Only those who ask find out.
    reply: Who applies now knows what for.
  prompt: 'The beach wants to hire volunteers. The ad says: “Easy job with a nice view!” In fact two volunteers
    were badly hurt last year. “If we write that, nobody will come.”'
  reference_answer: Someone who doesn’t know the danger can’t agree to it.
  difficulty: 2
  case_of: take-the-boat
- key: who-stayed-on-the-sand
  concept: doing-and-allowing
  kind: check
  dimension: application
  format: steps
  solved:
  - Take the person out of the story. Is the harm still there?
  - 'Then: did they know, was it easy, was it their job?'
  - 'Smaller case: a stone rolls down. Did you push it, or see it?'
  parts:
  - kind: choice
    ask: What did Kim do?
    right:
    - Let it happen, although it was her job
    wrong:
    - t: Brought it about, like someone who pushes
      note: The swimmer was in trouble without her.
    - t: Nothing she could be blamed for
      note: She’s there for exactly this.
    reply: Not the cause, and a serious failure.
  - kind: choice
    ask: How is the tourist different?
    right:
    - The tourist didn’t know and wasn’t on duty
    wrong:
    - t: The tourist pushed nobody in
      note: Neither did Kim.
    - t: The tourist was much farther from the water
      note: The story doesn’t say so, and it’s not what counts.
    reply: Same standing still, other duties.
  prompt: A swimmer is in trouble. Kim sees it and finishes her coffee first. A tourist sees it and thinks that
    it’s a game. The swimmer needs weeks to recover.
  reference_answer: “I didn’t do anything” can be a defense or a confession.
  difficulty: 2
- key: who-stayed-on-the-sand-2
  concept: doing-and-allowing
  kind: check
  dimension: application
  format: steps
  solved:
  - Take the person out of the story. Is the harm still there?
  - 'Then: did they know, was it easy, was it their job?'
  - 'Smaller case: a stone rolls down. Did you push it, or see it?'
  parts:
  - kind: choice
    ask: Who did what?
    right:
    - The thief made the danger worse, Ben let it be
    wrong:
    - t: 'Both did the same: the sign was gone'
      note: One took it, one left the gap.
    - t: Neither, since the current did it
      note: The sign was there to keep people out.
    reply: Without the thief, the bather would have been warned.
  - kind: choice
    ask: 'Ben: “I didn’t take it down.” What’s the best answer?'
    right:
    - “True. And you could easily have replaced it.”
    wrong:
    - t: “Then you have nothing to do with it.”
      note: He knew, and it’s his beach.
    - t: “That’s the same as taking it down.”
      note: It isn’t. But it isn’t nothing, either.
    reply: Agree with what’s true, then name what’s missing.
  prompt: Someone took down the sign “Danger, currents” because he wanted it for his room. Guard Ben noticed that
    it was missing and didn’t put up a new one. A bather is swept out.
  reference_answer: Two people can answer for one accident in different ways.
  difficulty: 2
  case_of: who-stayed-on-the-sand
- key: a-good-lifeguard
  concept: virtue-ethics
  kind: check
  dimension: application
  format: steps
  solved:
  - What’s too little here, and what’s too much?
  - What fits this water, this guard, this swimmer?
  - 'Smaller case: shouting is right at a fire and wrong at a bedside.'
  parts:
  - kind: choice
    ask: What would Aristotle say?
    right:
    - That’s reckless, not brave
    wrong:
    - t: That’s brave, because he overcomes his fear
      note: Courage also looks at whether it can work.
    - t: He should stay out of it altogether
      note: Then he’d be too far on the other side.
    reply: Soon there’d be two people to rescue.
  - kind: choice
    ask: What would a brave and experienced guard do?
    right:
    - Throw a ring and keep the swimmer in sight
    wrong:
    - t: Swim out halfway, as a compromise
      note: Half isn’t the mean. He’d be in danger and no help.
    - t: Wait and see if the swimmer makes it alone
      note: That’s too little.
    reply: The most he can do that really helps.
  prompt: 'The waves are four meters high. Guard Tom has just finished his training. He wants to swim out at once:
    “A lifeguard has to be brave!” The rescue boat is two minutes away.'
  reference_answer: The right amount of courage isn’t half of it. It’s what fits.
  difficulty: 2
- key: a-good-lifeguard-2
  concept: virtue-ethics
  kind: check
  dimension: application
  format: steps
  solved:
  - What’s too little here, and what’s too much?
  - What fits this water, this guard, this swimmer?
  - 'Smaller case: shouting is right at a fire and wrong at a bedside.'
  parts:
  - kind: choice
    ask: What do the two have in common?
    right:
    - Both miss the right amount of care
    wrong:
    - t: Both are lazy
      note: Ina works more than anybody.
    - t: Both don’t like the bathers on their beach
      note: Olli likes them a lot.
    reply: One too much, one too little.
  - kind: choice
    ask: How would they find it?
    right:
    - 'Ask after each day: which whistle helped?'
    wrong:
    - t: Both whistle exactly ten times a day
      note: On some days that’s too many, on others too few.
    - t: They swap beaches
      note: Then each makes the same mistake somewhere else.
    reply: Practice, and look at what came of it.
  prompt: Guard Ina blows her whistle at every splash. By August, nobody turns around any more. Guard Olli hardly
    ever whistles, since he doesn’t want to spoil the fun.
  reference_answer: Care is a skill. You get it from trying and looking back.
  difficulty: 2
  case_of: a-good-lifeguard
- key: two-guards-argue
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  code:
  - force prevents accidents   both yes
  - swimmers want to choose    both yes
  - safety beats their choice  yes / no
  - guards are trained         both yes
  solved:
  - What do they both accept? Cross it out.
  - Which line gets two answers?
  - 'Smaller case: both know that it’s raining. One says “who cares?”'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 3
    miss: Both accept the facts. Which line says what weighs more?
    isLog: true
    reply: The rest is agreed.
  - kind: choice
    ask: 'The one who says no to line 3: which fact would change that answer?'
    right:
    - The swimmer is confused and can’t decide
    wrong:
    - t: The swimmer is a very well-known person in town
      note: Fame changes nothing about the choice.
    - t: The beach would have fewer accidents
      note: That’s what the other one counts.
    reply: Someone who can’t decide right now has no choice to respect.
  prompt: Should guards be allowed to keep an exhausted swimmer out of the water by force? Two guards argue.
  reference_answer: One looks at the accidents, the other at the swimmer’s own say.
  difficulty: 2
- key: two-guards-argue-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  code:
  - cameras see more          both yes
  - half the guards will do   yes / no
  - the money is needed       both yes
  - jobs would be lost        both yes
  solved:
  - What do they both accept? Cross it out.
  - Which line gets two answers?
  - 'Smaller case: both know that it’s raining. One says “who cares?”'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 2
    miss: Where does one say yes and the other no?
    isLog: true
    reply: Everything else is shared.
  - kind: choice
    ask: 'The one who says yes to line 2: which fact would change that answer?'
    right:
    - With two guards, rescues take much longer
    wrong:
    - t: The cameras now come in a much nicer color
      note: Nobody is arguing about that.
    - t: The other person is very angry
      note: Anger isn’t a fact about rescues.
    reply: The saving was fine as long as nobody paid for it with their life.
  prompt: A camera system could watch the beach and replace two of four guards. Two people on the council argue.
  reference_answer: Find the line, then look for the fact that moves it.
  difficulty: 2
  case_of: two-guards-argue
- key: fewer-rescues
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - rescues    40, now 20
  - guards     4, now 4
  - bathers    1000 a day, now 500
  - new head   since May
  solved:
  - Claim, evidence, what would prove you wrong.
  - 'Fewer rescues: because of what?'
  - 'Smaller case: fewer fire alarms, since somebody took out the batteries.'
  parts:
  - kind: choice
    ask: 'Your claim: why are there fewer rescues?'
    right:
    - There are fewer people in the water
    wrong:
    - t: The guards are twice as good as before
      note: The log gives a simpler reason.
    - t: The sea has become calmer
      note: Nothing in the log says so.
    reply: Half the bathers, half the rescues.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 3
    miss: What else has been cut in half?
    isLog: true
    reply: 1,000 down to 500.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Bathers stayed the same, rescues fell
    wrong:
    - t: The head is popular with the guards
      note: That says nothing about the bathers.
    - t: Next year there are fewer rescues again
      note: There could be fewer bathers again, too.
    reply: Then something did get safer.
  prompt: 'Since the new head took over, the beach has had half as many rescues. He says: “My guards are keeping
    people safe.” Look at the log.'
  reference_answer: Before you praise or blame, ask how many there were in the first place.
  difficulty: 4
- key: fewer-rescues-2
  concept: claim-and-evidence
  kind: check
  dimension: application
  format: steps
  code:
  - complaints  Ina 30, Olli 0
  - warnings    Ina 300, Olli 2
  - accidents   Ina 1, Olli 6
  - shifts      both 20
  solved:
  - Claim, evidence, what would prove you wrong.
  - 'Fewer rescues: because of what?'
  - 'Smaller case: fewer fire alarms, since somebody took out the batteries.'
  parts:
  - kind: choice
    ask: 'Your claim: why does nobody complain about Olli?'
    right:
    - He hardly ever stops anybody
    wrong:
    - t: He’s the one who explains it best
      note: He’d have to talk to them for that.
    - t: Ina is unfriendly to everyone
      note: Nothing in the log says so.
    reply: Who never says no annoys nobody.
  - kind: line
    ask: 'Your evidence: tap the line that backs you up.'
    right: 2
    miss: Which line shows what Olli does all day?
    isLog: true
    reply: 2 warnings against 300.
  - kind: choice
    ask: What would prove you wrong?
    right:
    - Olli’s stretch has almost no dangerous spots
    wrong:
    - t: Olli has been there much longer than Ina has
      note: That doesn’t explain the 2.
    - t: The mayor knows Olli well
      note: That may explain the praise.
    reply: Then there’d be little to warn about.
  prompt: The town measures its guards by complaints. Guard Ina gets 30 a month, guard Olli none. “Olli is our best,”
    says the mayor. Look at the log.
  reference_answer: Nobody complains about a guard who looks away. Until something happens.
  difficulty: 4
  case_of: fewer-rescues
- key: boat-sum-1
  concept: consequentialism
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “Closing the beach at 6 pm saves two people a year and annoys only 40,000 bathers a little.” What must
    a utilitarian still do?
  reference_answer: Small times many can be large. You have to look.
  difficulty: 3
  options:
  - text: Weigh 40,000 small losses against 2 lives
    correct: true
  - text: Nothing, lives always win over annoyance
    note: For a utilitarian, small things add up, too. They may not win, but they count.
  - text: Ask whether a closing time could be a rule for all
    note: That’s Kant’s question.
- key: boat-sum-2
  concept: consequentialism
  kind: end_check
  stage: transfer
  dimension: application
  format: sort
  prompt: The town wants a loud siren on the beach. Who’s easily forgotten in the count?
  reference_answer: The sum is only as good as the list of those it counts.
  difficulty: 3
  groups:
    Everybody thinks of them:
    - the bathers
    - the guards
    Easily forgotten:
    - the night nurse who sleeps by day
    - the birds that nest in the dunes
  replies:
  - piece: the birds that nest in the dunes
    note: 'Many utilitarians count animals: they can suffer.'
- key: boat-rule-1
  concept: deontology
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Bathers want to jump the line for the showers, “just this once, I’m in a hurry”. What shows that it can’t
    be a rule for all?
  reference_answer: The jumper needs everybody else to wait.
  difficulty: 3
  options:
  - text: If all jump it, there’s no line left
    correct: true
  - text: It makes the others angry
    note: They may be. But Kant isn’t counting anger.
  - text: The shower costs the town money
    note: With or without a line.
- key: boat-rule-2
  concept: deontology
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A guard pulls a boy out of the water, because a film crew is watching. What would Kant say about it?
  reference_answer: He’d do it without the camera? Then it has moral worth, Kant would say.
  difficulty: 3
  options:
  - text: Right deed, but not done out of duty
    correct: true
  - text: It was wrong, since he did it for the camera
    note: The deed is what duty asks for. Only the reason isn’t.
  - text: The reason doesn’t matter as long as the boy lives
    note: That’s how a utilitarian would put it.
- key: boat-letting-1
  concept: doing-and-allowing
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: After the storm, a walkway is broken. Who did harm, who let it happen?
  reference_answer: Without the saw, the post would be there. Without the walker, the crack would be there as well.
  difficulty: 3
  groups:
    Did harm:
    - Someone sawed off a post for firewood
    Let it happen:
    - The warden saw the crack in May
    - A walker noticed it and said nothing
- key: boat-letting-2
  concept: doing-and-allowing
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A weather app sees a storm coming and doesn’t warn sailors who haven’t paid. “We didn’t send them out
    there.” What makes this hard to excuse?
  reference_answer: They knew, it was easy, and a lot was at stake.
  difficulty: 3
  options:
  - text: A warning would be free and could save them
    correct: true
  - text: The app caused the storm in a way
    note: It didn’t.
  - text: Sailors should always pay for the apps they use
    note: Even if so, is that a reason to let them drown?
- key: boat-character-1
  concept: virtue-ethics
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A young guard made a mistake and nearly lost a swimmer. What would a boss do who’s both just and kind?
  reference_answer: Not too soft, not too hard, and he gets better.
  difficulty: 3
  options:
  - text: Talk it through with him and train it again
    correct: true
  - text: Say that it can happen to anyone
    note: Kind for a minute, and the next swimmer pays.
  - text: Shame him in front of all the others, so he learns
    note: He’d learn to hide mistakes.
- key: boat-character-2
  concept: virtue-ethics
  kind: end_check
  stage: transfer
  dimension: application
  format: order
  prompt: Put a beginner’s way to calm in order.
  reference_answer: You become calm by acting calmly, again and again.
  difficulty: 3
  items:
  - She has to force herself to stay calm
  - She goes through the drill every week
  - In a real emergency, it goes all right
  - Now calm comes by itself
- key: boat-views-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Kim can reach two strangers or her own son, not both. One colleague says “two are more than one”. Another
    says “what kind of mother would leave him?” What divides them?
  reference_answer: For one, every person counts the same. For the other, being a mother changes what you owe.
  difficulty: 3
  options:
  - text: Whether it may count that he’s her son
    correct: true
  - text: Whether two are more than one
    note: Nobody doubts that.
  - text: Whether the boat is fast enough
    note: Both take that for granted.
- key: boat-views-2
  concept: when-moral-views-disagree
  kind: end_check
  stage: transfer
  dimension: application
  format: fix
  prompt: Kim says what she leans on. One line doesn’t fit. Fix it.
  reference_answer: The last line has to follow from what she leans on.
  difficulty: 3
  lines:
  - I lean on promises
  - I told the school I’d watch the kids
  - So I go where most people are
  wrong: 2
  fix: So I stay with the kids
  decoys:
  - So I do what feels right today
  - So I ask who’s most popular
  replies:
  - piece: So I do what feels right today
    note: Then she’d be leaning on a feeling.
  - piece: So I ask who’s most popular
    note: That has nothing to do with the promise.
- key: boat-case-1
  concept: claim-and-evidence
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: “Since we’ve had the red flag, fewer people drown.” Which news supports it, which shakes it?
  reference_answer: Ask what else could have done it.
  difficulty: 3
  groups:
    Supports it:
    - On red-flag days, hardly anyone swims out
    Shakes it:
    - The same summer, two more guards came
    - The next beach has no flag and the same drop
  replies:
  - piece: The next beach has no flag and the same drop
    note: So something else may be at work on both.
- key: boat-case-2
  concept: claim-and-evidence
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A survey shows that 95 of 100 bathers feel safe. The mayor: “So they’re safe.” What would you want to
    see?'
  reference_answer: Feeling safe and being safe are two things.
  difficulty: 3
  options:
  - text: How many accidents there are per bather
    correct: true
  - text: How many bathers took part in the survey
    note: More answers would still be about feelings.
  - text: Whether they’d come back next summer
    note: That’s about liking it.
---

## One boat {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: consequentialism -->
<!-- short -->

Today you’re at the beach with Kim, who has one boat and never enough time. Six problems. Nobody tells you which view fits. Miss one, and it comes back as a new case.

<!-- task: north-or-south -->

<!-- task: take-the-boat -->

<!-- task: who-stayed-on-the-sand -->

<!-- task: a-good-lifeguard -->

<!-- task: two-guards-argue -->

<!-- task: fewer-rescues -->

### Unit done
You can count, you can test a rule, you can look for the right amount, and you can say where two people part.

Next puzzle: all this was about what people *choose*. But could you have chosen anything else?

## The unit on one page {#full-1}
<!-- locator: Full text -->

- **Utilitarianism:** add up what it does to everyone, near and far. Watch out for who’s missing from the list, and for who pays.
- **Kant:** could everybody do it? Would the other person agree if they knew? Nobody is only a tool.
- **Doing and letting:** take the person out of the story. If the harm stays, they let it happen. Then ask what they knew, what it would have cost, and whether it was their job.
- **Virtue:** what would someone honest, brave and kind do here? The right amount isn’t half.
- **When they part:** find the premise that divides you, and the fact that would change your mind.

None of this tells you which view is the right one. It lets you explain your answer to somebody who doesn’t share it.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Consequentialism](https://plato.stanford.edu/entries/consequentialism/) for the first idea.
- [Kant’s Moral Philosophy](https://plato.stanford.edu/entries/kant-moral/) for the second.
- [Doing vs. Allowing Harm](https://plato.stanford.edu/entries/doing-allowing/) for the third.
