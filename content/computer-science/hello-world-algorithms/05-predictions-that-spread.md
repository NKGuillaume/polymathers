---
slug: predictions-that-spread
title: Predictions that make themselves true
objectives:
- Step through a feedback loop, and find where to break it
- Tell popularity from quality
concepts:
- predictive-feedback-loops
- popularity-cascades
exercises:
- key: predictive-feedback-loops-recall-1
  concept: predictive-feedback-loops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes a prediction into a feedback loop?
  options:
  - text: It changes the data it later learns from
    correct: true
  - text: It is repeated each week with fresh data
    note: Repeating is harmless if the data do not depend on the prediction.
  - text: It is made by a computer and not a person
    note: People fall into the same loop, as with the lost key.
  reference_answer: The output comes back as input.
  difficulty: 1
- key: predictive-feedback-loops-recall-2
  concept: predictive-feedback-loops
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which figure helps to break the loop?
  options:
  - text: Cases found per patrol
    correct: true
  - text: Total number of cases found
    note: This grows with the number of patrols, so it feeds the loop.
  - text: Number of patrols sent
    note: This shows only the effort, and not what is out there.
  reference_answer: Dividing by the effort makes places comparable.
  difficulty: 1
- key: predictive-feedback-loops-apply-1
  concept: predictive-feedback-loops
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: North has 8 records and South has 7. Each week the patrol goes to the district with more records, and
    adds 4 there. What is the gap after 5 weeks?
  answer: 21
  tolerance: 0
  unit: records
  reference_answer: North has $8 + 20 = 28$, and South still has 7. The gap grew from 1 to 21.
  difficulty: 2
- key: popularity-cascades-recall-1
  concept: popularity-cascades
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to success when people can see what others chose?
  options:
  - text: It gets more unequal and harder to predict
    correct: true
  - text: It gets fairer, as good songs always win
    note: Quality helped in the experiment, but it did not decide everything.
  - text: It stays the same, as taste is a private thing
    note: The songs did differently when choices were visible.
  reference_answer: A few items take most, and chance has a say in which.
  difficulty: 1
- key: popularity-cascades-recall-2
  concept: popularity-cascades
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does a system show some items at random?
  options:
  - text: To learn about items it rarely shows
    correct: true
  - text: To hide a mistake in its ranking
    note: The purpose is to gather fair data, and it is done openly.
  - text: To give each item the same success
    note: They get a chance to be seen. People still choose.
  reference_answer: Without exploration, the system knows only what it already pushed.
  difficulty: 1
- key: popularity-cascades-apply-1
  concept: popularity-cascades
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Song A was shown 2,000 times and played 80 times. Song B was shown 300 times and played 18 times. What
    is the higher rate of plays per showing, in per cent?
  answer: 6
  tolerance: 0
  unit: '%'
  reference_answer: A has $80 / 2{,}000 = 4\%$, and B has $18 / 300 = 6\%$. The total favours A, and the rate favours
    B.
  difficulty: 2
- key: popularity-cascades-connect-1
  concept: popularity-cascades
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: What do the hit list and the patrol records have in common?
  options:
  - text: Both count what attention has found
    correct: true
  - text: Both show what is really most common
    note: Neither does, since attention was not spread evenly.
  - text: Both are useless and should be thrown away
    note: Divided by showings or by patrols, they can still tell you something.
  reference_answer: Attention creates data, and the data call for more attention.
  difficulty: 3
- key: predictive-feedback-loops-do-1
  concept: predictive-feedback-loops
  kind: check
  dimension: application
  format: blanks
  prompt: North has 6 records and South has 5. Each week, the patrol goes where there are more records, and adds
    3 there.
  text: After week 1, North has {{9}}. After week 4, North has {{18}} and South still has {{5}}.
  decoys:
  - '6'
  - '21'
  - '17'
  reference_answer: $6 + 4 \times 3 = 18$. South never gets a visit, so its number cannot rise.
  difficulty: 2
- key: predictive-feedback-loops-do-2
  concept: predictive-feedback-loops
  kind: check
  dimension: application
  format: order
  prompt: Put the loop in order, starting from chance.
  items:
  - By chance, one street has a few more records
  - The program marks this street as risky
  - More patrols are sent there
  - The patrols find and record more there
  - The new records raise the street's risk again
  reference_answer: The last step leads back to the second. The loop is closed.
  difficulty: 2
- key: predictive-feedback-loops-solve-3
  concept: predictive-feedback-loops
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for a fairer comparison of two districts. Find the line that keeps the loop going, and fix it.
  lines:
  - Note how many patrols went to each district.
  - Compare the total number of cases found.
  - Send some patrols to districts chosen at random.
  - Count calls from residents separately.
  wrong: 1
  fix: Compare the cases found per patrol.
  decoys:
  - Compare the number of patrols that were sent.
  - Compare only the district with the most cases.
  reference_answer: '60 cases from 12 patrols and 20 cases from 4 patrols are the same rate: 5 for each patrol.'
  difficulty: 2
- key: popularity-cascades-do-1
  concept: popularity-cascades
  kind: check
  dimension: application
  format: blanks
  prompt: Song A was shown 500 times and played 40 times. Song B was shown 50 times and played 6 times.
  text: A was played in {{8%}} of showings, and B in {{12%}}. In total plays, the leader is {{A}}.
  decoys:
  - 6%
  - 40%
  - B
  reference_answer: By total, A leads with 40 to 6. For each showing, B does better. It has just not been seen much.
  difficulty: 2
- key: popularity-cascades-do-2
  concept: popularity-cascades
  kind: check
  dimension: application
  format: order
  prompt: Put the story of a lucky hit in order.
  items:
  - Two equally good songs are released
  - By chance, one gets a few early plays
  - The chart shows this one higher up
  - New listeners see it first, and many play it
  - People say that it was the better song from the start
  reference_answer: The explanation comes last, and leaves out the luck.
  difficulty: 2
- key: popularity-cascades-solve-3
  concept: popularity-cascades
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: The same songs were released in four separate worlds. What do their chart places suggest?
  groups:
    Strong quality:
    - Places 1, 2, 1 and 3
    Much luck:
    - Places 2, 40, 9 and 31
    Weak quality:
    - Places 47, 48, 46 and 48
  reference_answer: If the result hardly changes from world to world, it comes from the song. If it jumps, chance
    had a large part.
  difficulty: 2
- key: predictive-feedback-loops-distinguish-1
  concept: predictive-feedback-loops
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each system is run again and again. Does its output shape the data it learns from next?
  groups:
    A loop:
    - A lender learns only from loans it gave
    - Videos are shown because they were seen
    No loop:
    - A forecast is updated with new rain data
    - Tide tables are fitted to new readings
  replies:
  - piece: A lender learns only from loans it gave
    note: Those it refused can never show that they would have paid.
  - piece: Videos are shown because they were seen
    note: Being shown makes views, and views make it shown.
  - piece: A forecast is updated with new rain data
    note: It rains or not, whatever was forecast.
  - piece: Tide tables are fitted to new readings
    note: The sea does not react to the table.
  reference_answer: Repeating is harmless. A loop needs the output to change what gets recorded.
  difficulty: 3
- key: predictive-feedback-loops-transfer-1
  concept: predictive-feedback-loops
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: A school program sorts pupils by their past work. Put the loop in order, starting from the program's first guess.
  items:
  - It guesses that Mo is weak at maths
  - Mo is given only easy exercises
  - Mo never attempts a hard one
  - Mo's record shows no hard work solved
  - Retrained, it rates Mo as weak again
  replies:
  - piece: Mo's record shows no hard work solved
    before: Mo is given only easy exercises
    note: The gap in the record comes from what Mo was given to do.
  reference_answer: The guess limits what can be recorded, and the record then confirms the guess.
  difficulty: 3
- key: popularity-cascades-distinguish-1
  concept: popularity-cascades
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Several food stalls are equally good. In which case can an early lead snowball into a cascade?
  options:
  - text: Diners see the queue at each stall
    correct: true
  - text: Each diner orders by app, seeing nothing
    note: With nothing to copy, each choice stands alone.
  - text: Diners all seal their choices in advance
    note: Nobody can follow a choice that is hidden.
  reference_answer: A cascade needs people to see what others chose before they choose.
  difficulty: 3
- key: popularity-cascades-transfer-1
  concept: popularity-cascades
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: Each app is `(name, times shown, installs)`. A store wants the app that people take most often **when they see it**. Fix the line.
  code: true
  lines:
  - apps = [("Moth", 9000, 450), ("Newt", 500, 60)]
  - 'best = max(apps, key=lambda a: a[2])'
  wrong: 1
  fix: 'best = max(apps, key=lambda a: a[2] / a[1])'
  decoys:
  - 'best = max(apps, key=lambda a: a[1])'
  - 'best = max(apps, key=lambda a: a[1] / a[2])'
  replies:
  - piece: 'best = max(apps, key=lambda a: a[1])'
    note: That picks the app shown most, which is the store's own doing.
  - piece: 'best = max(apps, key=lambda a: a[1] / a[2])'
    note: 'Upside down: this picks the most showings for each install.'
  reference_answer: Installs per showing compares apps fairly, however often each was pushed.
  difficulty: 3
---

## Look here, find it here {#predictive-feedback-loops}
<!-- locator: Idea 1 -->
<!-- concept: predictive-feedback-loops -->
<!-- level: beginner -->

You lose things in the kitchen and in the hall, equally often. Last week you happened to find a key in the kitchen. So now you search only there.

Of course you find more things in the kitchen. Your notes say: kitchen 9, hall 1. "You see? It is always the kitchen."

But you never looked in the hall.

This is a **feedback loop**. Your guess told you where to look. Where you looked decided what you found. And what you found "proved" the guess.

<!-- level: intermediate -->

Two districts have the *same* amount of crime. By chance, the records show 12 cases in North and 10 in South.

The rule: each week, send the patrol to the district with more records. The patrol records 5 cases wherever it goes.

- Week 1: North 17, South 10
- Week 2: North 22, South 10
- Week 3: North 27, South 10

The gap grows from 2 to 17, though nothing differs in reality.

The records count **discovered** cases, and these depend on where people looked. **Reported** cases, called in by residents, depend on it less.

A better sum divides by the effort: cases *per patrol*.

<!-- level: advanced -->

What happens in practice is contested. A simulation with drug records from Oakland (2016) showed how such software could keep sending patrols to the same areas. A mathematical study (2018) proved that the loop can run away, and that reports from residents weaken it without removing it.

Field trials gave mixed answers. One in Los Angeles and Kent (2015) reported 7.4% less crime with forecasts at average patrol times. Two of its authors helped to found a company that sells such software. A later analysis of the Los Angeles trials found no significant difference in the share of arrests by ethnic group. An experiment in Shreveport found no significant effect on property crime, though it was small and unevenly carried out.


## Hits and luck {#popularity-cascades}
<!-- locator: Idea 2 -->
<!-- concept: popularity-cascades -->
<!-- level: beginner -->

Two food stalls stand side by side. Both are equally good. The first guest picks one by chance. The second guest sees one person there and nobody at the other, and joins the first.

Soon there is a long queue at one stall. "It must be better," people say.

Run the evening again, and the queue may stand at the other one.

A chart of hits works a little like that. Being good helps. But being *seen early* helps too, and that is partly luck.

<!-- level: intermediate -->

When people see what others chose, choices spread. This is a **cascade**, and it has two effects:

- **Inequality**: a few items get most of the attention.
- **Unpredictability**: which ones they are depends on early chance.

In an experiment of 2006, about 14,000 people could download unknown songs. They were split into separate "worlds". Where they saw how often each song had been downloaded, success was more unequal, and differed more from world to world. The best songs rarely did badly and the worst rarely did well. In between, much was possible.

So compare **per showing**. 50 plays from 1,000 showings is 5%. 10 plays from 100 showings is 10%.

<!-- level: advanced -->

Recommendation systems join the cascade. What is shown gets played, and what is played gets shown. Some systems therefore show a few random or new items on purpose. This **exploration** costs a little today, and teaches the system what it would never have found out.

Can a machine judge art? It can learn what earlier audiences chose, or produce new works in a known style. It has far more trouble telling which odd new thing people will love next year, because taste changes, partly in answer to what is around.

Whether output in the style of an artist is art, and what is owed to that artist, are questions about value and law. A higher click rate does not answer them.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its themes of crime and of art.
- [Runaway feedback loops in predictive policing](https://arxiv.org/abs/1706.09847), Ensign and colleagues (2018).
- [Experimental study of inequality and unpredictability in an artificial cultural market](https://pdodds.w3.uvm.edu/research/papers/salganik2006a), Salganik, Dodds and Watts, Science (2006).
