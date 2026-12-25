---
slug: rules-and-patterns
title: Rules and patterns
objectives:
- Follow a small set of if-then rules by hand
- Explain why experts see more without having a better memory
concepts:
- production-systems
- expert-chunks
exercises:
- key: production-systems-recall-1
  concept: production-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does the condition of a production test?
  options:
  - text: What is in short-term memory
    correct: true
  - text: Whether the last rule was a good one
    note: The system looks at the present state, not back at its rules.
  - text: What time it is
    note: Only if the time is part of what is in memory.
  reference_answer: The present content decides which rule fits.
  difficulty: 1
- key: production-systems-recall-2
  concept: production-systems
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What makes one rule follow another?
  options:
  - text: An action changes the memory
    correct: true
  - text: The rules are numbered in the order of use
    note: There is no fixed order of use. The situation decides.
  - text: Each rule names the next one
    note: Rules do not know about each other.
  reference_answer: The new content fits the condition of another rule.
  difficulty: 1
- key: production-systems-apply-1
  concept: production-systems
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The first rule that fits is used. The list says: (1) if there is a road, drive. (2) if the light is red,
    stop. What happens on a road with a red light?'
  options:
  - text: It drives
    correct: true
  - text: It stops
    note: Rule 2 fits as well, but rule 1 comes first in the list.
  - text: Nothing, as two rules fit
    note: The first one that fits is used.
  reference_answer: The safer rule has to stand above the general one.
  difficulty: 2
- key: expert-chunks-recall-1
  concept: expert-chunks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why do chess masters remember a real position so well?
  options:
  - text: They know the patterns in it
    correct: true
  - text: They have a larger short-term memory
    note: Then they would do just as well with random positions.
  - text: They look at it for longer
    note: Everybody had the same few seconds.
  reference_answer: A familiar group counts as one item.
  difficulty: 1
- key: expert-chunks-recall-2
  concept: expert-chunks
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens to most of the master's advantage when the pieces stand at random?
  options:
  - text: It disappears
    correct: true
  - text: It grows, because the task is harder
    note: Without known patterns, the master is almost like everybody else.
  - text: It stays the same
    note: This would point to a better memory in general, and that was not found.
  reference_answer: Later studies found that a small advantage remains.
  difficulty: 1
- key: expert-chunks-apply-1
  concept: expert-chunks
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An experienced developer finds a typical bug in seconds, but needs as long as everybody else in an unknown
    programming language. Why?
  options:
  - text: Known patterns do not fit there
    correct: true
  - text: Their memory gets worse in new languages
    note: The memory is the same. What it can recognise is not.
  - text: The new language has more bugs
    note: The point is what they can recognise.
  reference_answer: Expertise is tied to its field.
  difficulty: 2
- key: expert-chunks-connect-1
  concept: expert-chunks
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: How do chunks and productions work together in an expert?
  options:
  - text: The pattern is the "if", the likely move the "then"
    correct: true
  - text: Chunks replace the rules, so none are needed
    note: A pattern without an action would not help you play.
  - text: Rules make short-term memory larger
    note: The memory stays small. Each item in it holds more.
  reference_answer: Seeing the pattern brings a promising step to mind, and the search begins there.
  difficulty: 3
- key: production-systems-do-1
  concept: production-systems
  kind: check
  dimension: application
  format: blanks
  prompt: A robot has three rules, and uses the first one that fits. (1) If the battery is low, go to the charger.
    (2) If the floor is dirty, clean. (3) Otherwise, drive on.
  text: 'Low battery, dirty floor: it {{goes to the charger}}. Full battery, dirty floor: it {{cleans}}. Full battery,
    clean floor: it {{drives on}}.'
  decoys:
  - does nothing
  - cleans while it is charging
  reference_answer: No plan, only rules. The situation decides which one applies.
  difficulty: 2
- key: production-systems-do-2
  concept: production-systems
  kind: check
  dimension: application
  format: order
  prompt: One round of a rule system. Put the events in order.
  items:
  - Look at what is in short-term memory
  - Find a rule whose condition fits
  - Carry out the action of this rule
  - The content of the memory is now different
  - Look again, and another rule may fit
  reference_answer: Each action changes what the next round sees. This is how single rules make up a train of thought.
  difficulty: 2
- key: production-systems-solve-3
  concept: production-systems
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A small rule system. Fill the gaps so that it prints boil, pour and drink.
  code: true
  text: |-
    rules = [("cold", "boil"), ("hot", "pour"), ("full", "drink")]
    after = {"boil": "hot", "pour": "full", "drink": "done"}
    state = "cold"
    for step in range(3):
        for condition, action in rules:
            if condition == {{state}}:
                print({{action}})
                state = after[action]
  decoys:
  - rules
  - after
  - '"hot"'
  reference_answer: The rule fires if its condition fits the state. Then its action changes the state.
  difficulty: 3
- key: expert-chunks-do-1
  concept: expert-chunks
  kind: check
  dimension: application
  format: sort
  prompt: You see a line for two seconds and must then write it down. Which lines are easy for somebody who reads
    English and can count?
  groups:
    Easy:
    - LONDON PARIS ROME
    - 1 2 3 4 5 6 7 8 9
    Hard:
    - NLOOND SRIAP EMRO
    - 7 3 9 1 8 5 2 6 4
  reference_answer: The letters and digits are the same. But in the easy lines you see things that you already know.
  difficulty: 2
- key: expert-chunks-do-2
  concept: expert-chunks
  kind: check
  dimension: application
  format: sort
  prompt: What does a chess master have more of than a beginner, according to the research?
  groups:
    Much more:
    - Familiar groups of pieces
    - Moves that come to mind with a group
    About the same:
    - Places in short-term memory
    - Memory for shopping lists
  reference_answer: The skill lies in the patterns, and these belong to chess.
  difficulty: 2
- key: expert-chunks-solve-3
  concept: expert-chunks
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the result of the experiments with chess players.
  text: With positions from real games, masters remember far {{more}} than beginners. With pieces set up at random,
    their advantage is {{small}}. So the skill lies in known {{patterns}}.
  decoys:
  - less
  - larger still
  - eyes
  reference_answer: A better memory in general would help with any position.
  difficulty: 2
- key: production-systems-distinguish-1
  concept: production-systems
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: The conditions of productions can test things that no outside stimulus shows. Which rule has such a condition?
  options:
  - text: If I want tea and see a cold kettle, fill it
    correct: true
  - text: If the kettle starts to whistle, lift it
    note: The whistle is out there to be heard.
  - text: If a cup handle feels hot, let go of it
    note: The heat is an outside stimulus.
  reference_answer: A condition tests what is in memory, and that includes goals. A goal cannot be seen outside
    the head.
  difficulty: 3
- key: production-systems-transfer-1
  concept: production-systems
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A rule system uses the first rule that fits. (1) If the number is above 10, subtract 8. (2) If the number
    is odd, add 1. (3) Otherwise, add 3. It starts at 5. What is the number after 5 steps?
  answer: 5
  tolerance: 0
  reference_answer: 5 → 6 (rule 2) → 9 (rule 3) → 10 (rule 2) → 13 (rule 3) → 5 (rule 1).
  difficulty: 3
- key: expert-chunks-distinguish-1
  concept: expert-chunks
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Each person sees something for a few seconds and then recalls it. Where should their skill help much,
    and where little?
  groups:
    Skill helps much:
    - A pianist sees a tune in a common style
    - A cook sees the list for a classic sauce
    Skill helps little:
    - A pianist sees notes drawn at random
    - A cook sees a list of random car parts
  replies:
  - piece: A pianist sees a tune in a common style
    note: Familiar groups of notes count as single items.
  - piece: A cook sees the list for a classic sauce
    note: The ingredients belong together in the cook's memory.
  - piece: A pianist sees notes drawn at random
    note: Few known groups turn up by chance.
  - piece: A cook sees a list of random car parts
    note: These are not patterns of cooking.
  reference_answer: Chunks are tied to known patterns. Without the patterns, most of the advantage goes.
  difficulty: 3
- key: expert-chunks-transfer-1
  concept: expert-chunks
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A clinic wants new staff to spot faults on X-ray pictures at a glance. Which training fits what is known
    about experts?
  options:
  - text: Many real pictures, each with feedback
    correct: true
  - text: Daily games that train digit memory
    note: A better score on digits does not supply patterns for X-rays.
  - text: Practice with pictures of random dots
    note: Random pictures hold no patterns that will come back.
  reference_answer: Skill lies in patterns of its own field, built over time from real cases with feedback.
  difficulty: 3
---

## If this, then that {#production-systems}
<!-- locator: Idea 1 -->
<!-- concept: production-systems -->
<!-- level: beginner -->

You make tea without a plan on paper. The water is cold: you heat it. It boils: you pour. The cup is full: you drink.

Each step has the form **if... then...** You do not follow a list from top to bottom. What you *see now* decides which rule applies. What you do changes the situation. Then the next rule fits.

Newell and Simon described thinking like this: many small rules that wait until their moment comes.

<!-- level: intermediate -->

A **production** is a rule with a condition and an action. A **production system** repeats:

1. Look at what is in short-term memory.
2. Find a rule whose condition fits.
3. Carry out its action. This changes the memory.

```python
rules = [("cold", "boil"), ("hot", "pour"), ("full", "drink")]
after = {"boil": "hot", "pour": "full", "drink": "done"}
state = "cold"
for step in range(3):
    for condition, action in rules:
        if condition == state:
            print(action)
            state = after[action]
```

It prints `boil`, `pour`, `drink`.

The appeal: rules do not depend on each other. You can learn one more without rewriting the rest.

<!-- level: advanced -->

Often several rules fit at once. A system then needs a way to choose: the first in the list, the most specific, or the one that fits the newest item. This is called **conflict resolution**, and different choices give different theories.

Rules resemble the stimulus and response of behaviourism, but there is a difference. The condition tests what is *in memory*, including goals. "If my goal is to pour, and the water is cold" has no counterpart outside the head.

The format has had a long life. Expert systems of the 1970s and 1980s were built from such rules, and the cognitive models Soar and ACT-R still are. Independence has a limit, though. In a set of a thousand rules, a new one may fire where nobody expected it.


## Seeing, not searching {#expert-chunks}
<!-- locator: Idea 2 -->
<!-- concept: expert-chunks -->
<!-- level: beginner -->

Look at this for two seconds: LONDON PARIS ROME. Easy. Now this: NLOOND SRIAP EMRO. The same letters, but hopeless.

You do not have a better memory for the first line. You have *words* for it.

Chess masters have "words" for positions. Where a beginner sees 25 pieces, a master sees a handful of familiar groups. And with a familiar group, a good move often comes to mind.

Experts search less where they can *see*.

<!-- level: intermediate -->

William Chase and Herbert Simon followed this up in 1973, the year after the book. Players looked at a position for five seconds and rebuilt it. With positions from real games, a master placed far more pieces than a beginner. With pieces scattered at random, most of the advantage was gone.

So the strength lies in known patterns, or **chunks**. Later estimates say that a master knows tens of thousands.

This joins up with if-then rules: the pattern is the condition, and a promising move is the action. **Recognition** suggests where to search.

Programmers show the same. Skilled ones recalled a normal program much better than beginners, but not one with its lines shuffled.

<!-- level: advanced -->

Details have been corrected since. In 1996, Gobet and Simon showed that masters keep a small advantage even with random positions, perhaps because some known patterns arise by chance. They also accepted that chunks are larger, and are stored faster, than first thought.

Dennis Holding objected that chess is not only memory: strong players also calculate and judge better. Gobet and Simon replied that the theory never denied it. Patterns guide the search and do not replace it.

What does it mean for you? Skill in one field carries over to another only as far as the patterns do. A chess master has no special memory for shopping lists. And patterns take years to build, with real cases and feedback.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Perception in chess](https://doi.org/10.1016/0010-0285(73)90004-2), Chase and Simon, Cognitive Psychology (1973).
- [Pattern recognition makes search possible](https://bura.brunel.ac.uk/handle/2438/816), Gobet and Simon (1998): a reply to critics, free to read.
- [Knowledge organization and skill differences in computer programmers](https://deepblue.lib.umich.edu/items/1d548813-cc8c-4d00-bc3b-ef1cbd11ed0d), McKeithen and others (1981).
