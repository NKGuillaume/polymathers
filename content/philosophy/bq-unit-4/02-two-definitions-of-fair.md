---
slug: two-definitions-of-fair
title: Two definitions of fair
objectives:
- Work out two measures of fairness from the same table
- Say why both can’t hold at once, and who has to choose
concepts:
- fairness-trade-offs
exercises:
- key: work-out-both
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  code:
  - 'North: 200 people'
  - 'marked      100: 80 late, 20 on time'
  - 'not marked  100: 20 late, 80 on time'
  - late        100 of 200
  solved:
  - 'First measure: of those flagged, how many were right? Second: of those on time, how many were flagged?'
  - The first divides by the flagged. The second divides by those who were on time.
  - 'Smaller case: 10 flagged, 8 of them late. 8 ÷ 10 = 80%.'
  parts:
  - kind: number
    ask: Of 100 marked, how many of them were really late?
    right: 80
    slips:
    - t: 20
      note: Those are the ones marked for nothing.
    - t: 100
      note: That’s all who were marked.
    reply: So a mark is right in 80% of cases.
  - kind: number
    ask: 100 people were on time. How many percent of them were marked for nothing?
    right: 20
    slips:
    - t: 80
      note: That’s the share of marks that were right.
    - t: 25
      note: 'Divide by those who were on time: 100.'
    reply: 20 of 100.
  - kind: choice
    ask: In the South, a mark is right in 80% of cases, too. 160 were on time, 8 of them were marked. Which share
      is that?
    right:
    - 5%
    wrong:
    - t: 20%
      note: That was the North.
    - t: 8%
      note: 8 *of 160*, not of 100.
    reply: 8 ÷ 160. Four times fewer than in the North.
  prompt: The system marks people who’ll probably return books late. They pay a deposit. Look at North.
  reference_answer: The same mark means the same in both, and yet honest people in the North get hit four times
    as often.
  difficulty: 2
- key: work-out-both-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  code:
  - 'School A: 100 essays'
  - 'marked      50: 40 copied, 10 honest'
  - 'not marked  50: 10 copied, 40 honest'
  - copied      50 of 100
  solved:
  - 'First measure: of those flagged, how many were right? Second: of those on time, how many were flagged?'
  - The first divides by the flagged. The second divides by those who were on time.
  - 'Smaller case: 10 flagged, 8 of them late. 8 ÷ 10 = 80%.'
  parts:
  - kind: number
    ask: Of 50 marked, how many percent were really copied?
    right: 80
    slips:
    - t: 40
      note: That’s the number. Out of 50, how many percent is it?
    - t: 20
      note: That’s the share that was marked for nothing.
    reply: 40 of 50.
  - kind: number
    ask: 50 essays were honest. How many percent of them were marked?
    right: 20
    slips:
    - t: 10
      note: That’s the number. Out of 50, how many percent is it?
    - t: 80
      note: That’s the share of marks that were right.
    reply: 10 of 50.
  - kind: choice
    ask: At school B, 80% of the marks are right, too. 200 essays were honest, 10 of them were marked. Which share
      is that?
    right:
    - 5%
    wrong:
    - t: 20%
      note: That was school A.
    - t: 10%
      note: 10 *of 200*, not of 100.
    reply: An honest student at school A is suspected four times as often.
  prompt: A program marks essays that were probably copied. Marked students have to explain themselves. Look at
    school A.
  reference_answer: At A, more is copied. So there are more marks, and more that hit the wrong ones.
  difficulty: 2
  case_of: work-out-both
- key: who-chooses
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Which mistake does each side look at?
  - Who has to live with which mistake?
  - 'Smaller case: a smoke alarm that rings too often, or one that’s too quiet.'
  parts:
  - kind: choice
    ask: Who’s wrong about the numbers?
    right:
    - Neither of them
    wrong:
    - t: Ruth is, the marks don’t mean the same
      note: 80% and 80%.
    - t: Omar is, he just doesn’t feel like paying
      note: 20% and 5%.
    reply: Both read the same table correctly.
  - kind: choice
    ask: Why can’t the team give both what they ask for?
    right:
    - In the North, more people are really late
    wrong:
    - t: The program hasn’t been trained enough yet
      note: Only a perfect one could do it. None is.
    - t: Omar and Ruth don’t want to agree
      note: Even if they did, the numbers would stay.
    reply: As long as the shares differ and the program makes mistakes, one of the two has to give.
  - kind: choice
    ask: What kind of question is left?
    right:
    - Which mistake is worse here, and for whom
    wrong:
    - t: Which computer should do the sums
      note: Every computer finds the same.
    - t: How many digits all of the results should have
      note: Digits don’t settle it.
    reply: That’s a question about values. The team has to answer it, out loud.
  prompt: 'Ruth: “A mark has to mean the same for everybody. So it’s fair.” Omar from the North: “I’m always on
    time, and I have to pay four times as often as people like me in the South. So it isn’t.”'
  reference_answer: Mathematics shows that you have to choose. It doesn’t choose for you.
  difficulty: 2
- key: who-chooses-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Which mistake does each side look at?
  - Who has to live with which mistake?
  - 'Smaller case: a smoke alarm that rings too often, or one that’s too quiet.'
  parts:
  - kind: choice
    ask: 'What’s worse here: an extra check, or a missed case?'
    right:
    - A missed case, as a rule
    wrong:
    - t: An extra check, in every case
      note: Unpleasant, and mostly harmless.
    - t: Both are always equally bad
      note: One costs a morning, one may cost a life.
    reply: So here you’d look above all at who gets missed.
  - kind: choice
    ask: And if it’s about being arrested?
    right:
    - Then an innocent person is the worse mistake
    wrong:
    - t: The same as with the cancer check, of course
      note: There, the extra check did little harm.
    - t: Then no mistakes at all will happen any more
      note: If only.
    reply: Which measure comes first depends on what the mistake does to people.
  - kind: choice
    ask: So who should decide which one counts?
    right:
    - Those responsible, with those it hits
    wrong:
    - t: The program, since it’s neutral
      note: It does what somebody told it to look at.
    - t: The one who wrote the code, alone at a desk
      note: They see the table, not the people.
    reply: And then write it down, so that others can object.
  prompt: A test decides who’s sent for a cancer check. In group 1 the disease is much more common. The test can’t
    be perfect.
  reference_answer: There’s no “fair” button. There’s a choice of whom you’d rather be wrong about.
  difficulty: 2
  case_of: who-chooses
- key: which-measure
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: sort
  groups:
    A mark means the same:
    - “80% right here, 80% right there”
    - “The same score, the same risk”
    Honest people get hit equally often:
    - “I did nothing, so why me and not them?”
    - '“Wrongly marked: 20% here, 5% there”'
  replies:
  - piece: “The same score, the same risk”
    note: It looks at what a score tells you, whoever has it.
  prompt: Two measures of fairness. Who asks for which?
  reference_answer: The first starts from the mark. The second starts from the people.
  difficulty: 2
- key: which-measure-2
  concept: fairness-trade-offs
  kind: check
  dimension: application
  format: sort
  groups:
    A search is justified equally often:
    - “In both lines, half of those we search have something”
    Innocent people get searched equally often:
    - “In my line, one in five with a clean bag is searched”
    - “I never have anything, and it’s always me”
  replies:
  - piece: “I never have anything, and it’s always me”
    note: One person with a clean bag, seen from where they stand.
  prompt: And at the airport, with bag searches?
  reference_answer: Divide by the searched, or divide by those with a clean bag.
  difficulty: 2
  case_of: which-measure
- key: twofair-recall-1
  concept: fairness-trade-offs
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What can’t you have all at once?
  reference_answer: Shown in 2016 by several researchers independently.
  difficulty: 1
  text: 'If one group has more {{real cases}} than the other and the system makes {{mistakes}}, three things don’t
    fit together: a mark means the same, real cases get caught equally often, and {{innocent people}} get hit equally
    often.'
  decoys:
  - computers
  - money
  - friends
- key: twofair-recall-2
  concept: fairness-trade-offs
  kind: end_check
  stage: recall
  dimension: application
  format: numeric
  prompt: Of 400 honest people, 40 are marked. How many percent is that?
  reference_answer: 40 ÷ 400.
  difficulty: 1
  answer: 10
  tolerance: 0
  unit: '%'
- key: twofair-recall-3
  concept: fairness-trade-offs
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the work on “is our system fair?” in order.
  reference_answer: Counting first, values next, and then in writing.
  difficulty: 2
  items:
  - Count all four cases in each group
  - Work out both measures
  - See which one isn’t met
  - Decide which mistake is worse here
  - Write down why
- key: twofair-apply-1
  concept: fairness-trade-offs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “We don’t store which group somebody belongs to. So our system can’t be unfair to one.” What’s wrong?
  reference_answer: The address or the school may give away the group anyway. And without the groups, nobody can
    check.
  difficulty: 3
  options:
  - text: You just can’t see it any more
    correct: true
  - text: It’s right, what you don’t know can’t hurt
    note: The ones it hits notice it.
  - text: It’s wrong, since every system is always unfair
    note: You’d have to look. And now you can’t.
- key: twofair-apply-2
  concept: fairness-trade-offs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: The team makes the rule stricter for the North until only 5% of honest people there are marked. What happens
    there?
  reference_answer: Every step on one side costs something on the other. That’s the trade-off.
  difficulty: 3
  options:
  - text: More who’ll be late aren’t marked
    correct: true
  - text: Nothing else changes at all
    note: Fewer marks, so somebody drops out.
  - text: The marks there are wrong more often
    note: 'On the contrary: only the clearest cases are left.'
- key: twofair-distinguish-1
  concept: fairness-trade-offs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Can you settle it by counting, or do you have to decide?
  reference_answer: First the facts, then the weighing. You know that from unit 1.
  difficulty: 3
  groups:
    By counting:
    - How many honest people were marked?
    - Are there more late returns in the North?
    By deciding:
    - Is a wrong deposit worse than a lost book?
    - Should the past count against someone?
  replies:
  - piece: Should the past count against someone?
    note: Past data help you guess. Whether you should use them is another question.
- key: twofair-transfer-1
  concept: fairness-trade-offs
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Two referees. A whistles often, B rarely. When they whistle, both are right 9 times out of 10. A player
    complains: “With A, I get whistled for nothing much more often!” Can that be?'
  reference_answer: More real fouls, more whistles, and with them more wrong ones.
  difficulty: 3
  options:
  - text: Yes, if A has much rougher games
    correct: true
  - text: No, as both are right 9 times out of 10
    note: Right among the *whistles*. The player is counting clean plays.
  - text: No, since A would have been replaced
    note: Nothing in the story says so.
- key: twofair-connect-1
  concept: fairness-trade-offs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: The report has one line that doesn’t follow. Fix it.
  reference_answer: Equal by one measure doesn’t mean equal by the other.
  difficulty: 3
  lines:
  - A mark is right 80% of the time in both
  - So honest people get hit equally often
  - There are more late returns in the North
  wrong: 1
  fix: So a mark means the same in both
  decoys:
  - So nobody is marked for nothing
  - So the South pays for the North
  replies:
  - piece: So nobody is marked for nothing
    note: 20% of marks are.
  - piece: So the South pays for the North
    note: Nothing here shows that.
---

## Omar is always on time {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: fairness-trade-offs -->
<!-- short -->

Juno is fair, the team is sure: one rule for all, no matter who. Then Omar comes in and puts his deposit slip on the counter. It’s his fourth.

<!-- figure: 1 -->

### Make both rows match
<!-- figure: 2 -->

### What was different?
<!-- figure: 3 -->

<!-- task: work-out-both -->

<!-- task: which-measure -->

## And why are they late? {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: fairness-trade-offs -->
<!-- short -->

### Open until 4
<!-- figure: 4 -->

<!-- task: who-chooses -->

### Tell a friend
“Our system is fair!” Ask: by **which** measure? Who gets hit by the other one? And who decided that?

Next puzzle: the wrong medicine, and the system had suggested it. “I only did **what it said**,” says the nurse.

## A famous case {#full-1}
<!-- locator: Full text -->

In 2016, journalists at ProPublica looked at a program that US courts used to estimate whether someone would commit another crime. Their finding: among people who did *not* do so, Black defendants had been rated as high risk nearly twice as often as white ones.

The company replied: our score means the same for both groups. The same number, the same share who reoffend.

Both were largely right about the numbers. Soon after, researchers showed that this was no accident. If two groups have different base rates and the prediction isn’t perfect, a score can’t be equally meaningful *and* make both kinds of mistakes equally often. Jon Kleinberg, Sendhil Mullainathan and Manish Raghavan proved one version of this, Alexandra Chouldechova another.

So the argument was never just about a bad program. It was about which meaning of fair should count in a court. And about why the base rates, which come from arrests, differ at all.

## Check it yourself {#full-2}
<!-- locator: Full text -->

Take 200 people in each district. In the North, 100 are late. The system catches 80 of them and marks 20 punctual ones as well. In the South, 40 are late. It catches 32 and marks 8 punctual ones.

- **Marks right:** 80 of 100 and 32 of 40. Both 80%.
- **Late ones caught:** 80 of 100 and 32 of 40. Both 80%.
- **Punctual but marked:** 20 of 100, and 8 of 160. That’s 20% and 5%.

There’s no trick in it. In the South there are simply more punctual people for the few wrong marks to be spread over. Whoever wants to even this out has to move one of the other two numbers.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Inherent Trade-Offs in the Fair Determination of Risk Scores](https://arxiv.org/abs/1609.05807) the proof by Kleinberg, Mullainathan and Raghavan.
- [Algorithmic Fairness](https://plato.stanford.edu/entries/algorithmic-fairness/) on the measures and the arguments around them.
