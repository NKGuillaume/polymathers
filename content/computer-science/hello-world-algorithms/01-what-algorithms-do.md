---
slug: what-algorithms-do
title: What algorithms do all day
objectives:
- Name the job that an algorithm does for you
- Tell written rules from learned ones, and say how each goes wrong
concepts:
- algorithm-jobs
- rules-or-learning
exercises:
- key: algorithm-jobs-recall-1
  concept: algorithm-jobs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: An app shows your messages with the most urgent one first. Which job is this?
  options:
  - text: Ranking
    correct: true
  - text: Filtering
    note: Nothing is hidden. All the messages are still there.
  - text: Association
    note: No links between messages are being made.
  reference_answer: Putting items in order by a score is ranking.
  difficulty: 1
- key: algorithm-jobs-recall-2
  concept: algorithm-jobs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What do the weights in a ranking express?
  options:
  - text: How much each feature counts
    correct: true
  - text: How exactly each feature was measured
    note: A feature can be measured well and still get a small weight.
  - text: How many items there are to be ranked
    note: The weights are the same for 10 items or for 10,000.
  reference_answer: Someone chose them, and another choice gives another order.
  difficulty: 1
- key: algorithm-jobs-apply-1
  concept: algorithm-jobs
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A flat is scored as 3 × rooms + 2 × balconies, less the minutes to the station. It has 4 rooms, 1 balcony,
    and is 6 minutes away. What is its score?
  answer: 8
  tolerance: 0
  unit: points
  reference_answer: $12 + 2 - 6 = 8$.
  difficulty: 2
- key: rules-or-learning-recall-1
  concept: rules-or-learning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who finds the pattern in a machine-learned system?
  options:
  - text: The program, from examples
    correct: true
  - text: An expert, who writes down each step
    note: That describes a rule-based system.
  - text: Nobody, since it answers at random
    note: It answers by the pattern that it found in the examples.
  reference_answer: People still choose the examples and the goal.
  difficulty: 1
- key: rules-or-learning-recall-2
  concept: rules-or-learning
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a typical weakness of written rules?
  options:
  - text: They miss cases nobody thought of
    correct: true
  - text: They cannot be read by a person
    note: Being readable is their strength.
  - text: They change when new data come in
    note: Written rules stay as they are until someone edits them.
  reference_answer: A rule can only cover what its author had in mind.
  difficulty: 1
- key: rules-or-learning-apply-1
  concept: rules-or-learning
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A program learned to tell ripe tomatoes from photos. All the ripe ones were photographed on a blue table.
    On a white table it fails. What went wrong?
  options:
  - text: It learned the table instead of the fruit
    correct: true
  - text: Its author wrote a wrong rule about blue
    note: Nobody wrote a rule. It came from the photos.
  - text: It needs a faster computer for new photos
    note: Speed is not the matter. The pattern is wrong.
  reference_answer: A shortcut worked on the examples and nowhere else.
  difficulty: 2
- key: rules-or-learning-connect-1
  concept: rules-or-learning
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A bank ranks loan requests with a model learned from its past decisions. Where did people shape the ranking?
  options:
  - text: In the goal and in the examples
    correct: true
  - text: Nowhere, because the ranking was learned
    note: The past decisions were made by people, and the goal was set by people.
  - text: Only in the final list, when they read it
    note: By then the order has already been made.
  reference_answer: Learning moves the human choices to another place. It does not remove them.
  difficulty: 3
- key: algorithm-jobs-do-1
  concept: algorithm-jobs
  kind: check
  dimension: application
  format: sort
  prompt: Which job does the algorithm do?
  groups:
    Ranking:
    - The nearest pharmacy is shown at the top
    - Unpaid bills are listed from the oldest to the newest
    Classification:
    - Each photo gets the label "cat", "dog" or "other"
    - A payment is marked as "normal" or "suspicious"
    Association:
    - People who bought this tent often bought this lamp
  reference_answer: The fourth job, filtering, leaves items out. Large systems often chain several jobs.
  difficulty: 2
- key: algorithm-jobs-do-2
  concept: algorithm-jobs
  kind: check
  dimension: application
  format: blanks
  prompt: Two hotels. Score = 2 × stars, less the kilometres to the beach.
  text: Hotel Sun has 5 stars and is 6 km away, so it scores {{4}}. Hotel Moon has 3 stars and is 1 km away, so
    it scores {{5}}. The list shows {{Moon}} at the top.
  decoys:
  - Sun
  - '10'
  - '7'
  reference_answer: $10 - 6 = 4$ and $6 - 1 = 5$. With 3 points for each star, Sun would win by 9 to 8.
  difficulty: 2
- key: algorithm-jobs-solve-3
  concept: algorithm-jobs
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: How a job site shows its offers. Find the line that describes the wrong job, and fix it.
  lines:
  - 'Filtering: offers in other countries are left out.'
  - 'Classification: each offer is marked full-time or part-time.'
  - 'Ranking: offers without a salary are removed.'
  - 'Association: people who saved this offer also saved that one.'
  wrong: 2
  fix: 'Ranking: offers with a higher salary come first.'
  decoys:
  - 'Ranking: each offer is marked junior or senior.'
  - 'Ranking: offers older than a month are hidden.'
  reference_answer: Ranking changes the order. Removing something is filtering.
  difficulty: 2
- key: rules-or-learning-do-1
  concept: rules-or-learning
  kind: check
  dimension: application
  format: sort
  prompt: Was the pattern written by people or learned from examples?
  groups:
    Written rules:
    - A tax form adds 5% if it arrives late
    - A lift stops if the load is over 600 kg
    Learned from examples:
    - A phone recognises a voice after hearing many voices
    - A program finds signs of fraud in a million old payments
  reference_answer: Ask whether a person could have written the condition down in advance.
  difficulty: 2
- key: rules-or-learning-do-2
  concept: rules-or-learning
  kind: check
  dimension: application
  format: order
  prompt: Put the making of a learned system in order.
  items:
  - Decide what the system should predict
  - Collect examples of it, with the right answers
  - Let the program find a pattern in them
  - Test the pattern on examples it has not seen
  - Use it on real cases
  reference_answer: People make the first two choices. This is where much of the result is decided.
  difficulty: 2
- key: rules-or-learning-solve-3
  concept: rules-or-learning
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the diagnosis.
  text: A model tells wolves from dogs. In the training photos, all the wolves stand in snow. A dog in snow is called
    a {{wolf}}, because the model learned the {{background}}. Better {{examples}} would help more than a faster
    computer.
  decoys:
  - dog
  - animal
  - rules
  reference_answer: The model found a shortcut that was true in the photos and is not true in the world.
  difficulty: 2
- key: algorithm-jobs-distinguish-1
  concept: algorithm-jobs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does the step label items, hold some back, or put them in order?
  groups:
    Classification:
    - Each film gets an age rating
    - Each email is tagged work or home
    Filtering:
    - A child's list leaves out adult films
    - Mail from blocked senders never shows
    Ranking:
    - The best film match is listed first
    - Older support tickets move to the top
  replies:
  - piece: Each film gets an age rating
    note: Every film stays, now with a class.
  - piece: Each email is tagged work or home
    note: Nothing is hidden or moved.
  - piece: A child's list leaves out adult films
    note: Some items do not get through.
  - piece: Mail from blocked senders never shows
    note: These items are stopped.
  - piece: The best film match is listed first
    note: The items are put in order by a score.
  - piece: Older support tickets move to the top
    note: All stay, in a new order.
  reference_answer: Classification adds a label, filtering stops items, and ranking changes their order.
  difficulty: 3
- key: algorithm-jobs-transfer-1
  concept: algorithm-jobs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: order
  prompt: '`shops` holds tuples of `(name, km, is_open)`, and at least one shop is open. Print the name of the nearest open shop: filter first, then rank.'
  code: true
  items:
  - opened = [s for s in shops if s[2]]
  - 'ranked = sorted(opened, key=lambda s: s[1])'
  - name = ranked[0][0]
  - print(name)
  decoys:
  - 'ranked = sorted(shops, key=lambda s: s[1])'
  replies:
  - piece: 'ranked = sorted(shops, key=lambda s: s[1])'
    note: This ranks every shop, so a closed one can come first.
  reference_answer: Filtering removes the closed shops, so that ranking by distance can only put an open one first.
  difficulty: 3
- key: rules-or-learning-distinguish-1
  concept: rules-or-learning
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each system failed. Was it a written rule with a gap, or a learned shortcut?
  groups:
    Gap in a written rule:
    - No line covers a parcel that got lost
    - The frost rule never mentions wind
    Learned shortcut:
    - Photos with a ruler are called cancer
    - An X-ray model reads the hospital tag
  replies:
  - piece: No line covers a parcel that got lost
    note: The author of the refund rules did not think of this case.
  - piece: The frost rule never mentions wind
    note: Nobody wrote a condition for it.
  - piece: Photos with a ruler are called cancer
    note: In the examples, rulers came with the worrying cases.
  - piece: An X-ray model reads the hospital tag
    note: The tag predicted the answer in the examples, so it was learned.
  reference_answer: A rule fails where its author did not look. A learned pattern can fail by leaning on the wrong clue.
  difficulty: 3
- key: rules-or-learning-transfer-1
  concept: rules-or-learning
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: '`limit` should be learned from the examples, `(kg, heavy)`, so that it moves when they change. Every heavy one weighs more than every light one, and all examples must come out right. Fix the line.'
  code: true
  lines:
  - seen = [(2, False), (3, False), (7, True), (9, True)]
  - limit = 3
  - 'def is_heavy(kg): return kg >= limit'
  wrong: 1
  fix: limit = min(kg for kg, heavy in seen if heavy)
  decoys:
  - limit = max(kg for kg, heavy in seen if heavy)
  - limit = sum(kg for kg, heavy in seen if heavy)
  replies:
  - piece: limit = max(kg for kg, heavy in seen if heavy)
    note: Only the heaviest example would then count as heavy, so 7 comes out wrong.
  - piece: limit = sum(kg for kg, heavy in seen if heavy)
    note: The total is larger than any example, so nothing comes out heavy.
  reference_answer: The smallest heavy example marks where heavy begins in this data. Nobody typed the number.
  difficulty: 3
---

## Order, class, link, filter {#algorithm-jobs}
<!-- locator: Idea 1 -->
<!-- concept: algorithm-jobs -->
<!-- level: beginner -->

You want to eat out tonight. An app helps you.

- It puts the best places at the top. (**Ranking.**)
- It marks a place as "family friendly" or not. (**Sorting into classes.**)
- It says: "People who liked this one also liked that one." (**Linking.**)
- It hides places that are closed. (**Filtering.**)

Four small jobs. Most algorithms in daily life do one of them, or several in a row.

None of it is magic. Someone decided what "best" means. If you know the job, you can ask the right question: best for whom?

<!-- level: intermediate -->

An **algorithm** is a series of exact steps that turns an input into an output. Four common jobs:

- **Ranking** (or prioritising): put items in order, by a score.
- **Classification**: put each item into one of several classes.
- **Association**: find links between items.
- **Filtering**: let some items through and stop the rest.

A ranking hides a choice in its **weights**. Hotel A has 4 stars and is 3 km away. Hotel B has 3 stars and is 0.5 km away.

- Score = 2 × stars, less the km: A gets 5, B gets 5.5. B wins.
- Score = 3 × stars, less the km: A gets 9, B gets 8.5. A wins.

The same facts, another order.

<!-- level: advanced -->

The four jobs are a handy way to look at things, not a law. The borders are soft. A spam filter classifies first and filters afterwards. A ranking with a cut-off, such as "show ten", is a filter as well: hardly anybody sees place 200.

So power lies in places that look technical. What counts as an item at all? What is measured, and what is left out because it is hard to measure? "Relevant" may mean useful to you, likely to keep you looking, or paid for by an advertiser.

A clear objective does not settle these questions. It only makes the choice visible, so that people can argue about it.


## Told, or shown {#rules-or-learning}
<!-- locator: Idea 2 -->
<!-- concept: rules-or-learning -->
<!-- level: beginner -->

There are two ways to teach someone which mushrooms are safe.

You can give them **rules**: "White gills and a ring on the stem? Leave it."

Or you can show them 1,000 mushrooms and say each time "safe" or "not safe". After a while they get a feeling for it. But ask them *why*, and they may shrug.

Computers can be taught both ways. With rules, you can read what the machine will do. With examples, it can catch things that nobody could put into words. It can also learn something silly.

<!-- level: intermediate -->

In a **rule-based** system, people write the steps: "if the temperature is below 3 degrees and the sky is clear, warn of frost." You can read it, test each rule and say who chose the 3.

In a **machine-learned** system, people choose the examples and the goal. The program finds the pattern. That helps where rules are hard to state, such as recognising a voice.

They fail differently:

- Rules fail on cases that nobody thought of.
- Learned patterns fail on cases unlike the examples, or pick up a **shortcut**, such as snow in the background instead of the wolf.

<!-- level: advanced -->

Learned does not always mean unreadable. A short points table can be learned from data and still fit on a card. In a study of 2018, a simple formula with only two features predicted new arrests about as well as a commercial product with 137. For many decisions about people, a large and opaque model may add little.

Older evidence points the same way. A review of 136 studies of judgments on health and behaviour (2000) found formulas about 10% more accurate on average than experts' own judgment. Experts were clearly better in only a few of them.

Neither kind is neutral. People chose the rules in one, and the examples, labels and goal in the other.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- Hello World, its opening theme of what algorithms are and what power they have.
- [Introduction to Machine Learning](https://developers.google.com/machine-learning/intro-to-ml), Google: how learning from data differs from writing the steps by hand.
