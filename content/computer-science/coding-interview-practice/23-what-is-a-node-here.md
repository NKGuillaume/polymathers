---
slug: what-is-a-node-here
title: What is a node here?
objectives:
- Find out what belongs to a node, and count how many nodes there can be
- Get the distance to the nearest of many starts with one single search
concepts:
- state-as-node
- many-starts-search
exercises:
- key: state-as-node-recall-1
  concept: state-as-node
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A robot walks on a grid of 25 squares. It may hold a key or not, and some doors need it. What is a node
    here, and how many nodes are there at most?
  typed: true
  text: A node is the square, and whether the robot has the {{key}}. That makes {{50}} nodes.
  decoys:
  - goal
  - '26'
  accept:
  - - Key
  - - fifty
  reference_answer: 'Each of the 25 squares comes twice: once without the key and once with it.'
  difficulty: 1
- key: state-as-node-recall-2
  concept: state-as-node
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The robot comes back to a square, now with the key. Why must the search not skip this square as "seen"?
  typed: true
  text: With the key, it is a different {{state}}, because now a {{door}} can be passed.
  decoys:
  - distance
  - wall
  accept:
  - - State
    - node
    - situation
  - - Door
    - locked door
  reference_answer: The mark belongs to the pair of square and key, and not to the square alone.
  difficulty: 1
- key: state-as-node-apply-1
  concept: state-as-node
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A walker may break through at most 2 walls in all. The map has 30 squares. A state is the square and the
    number of walls that may still be broken. How many states are there at most?
  answer: 90
  tolerance: 0
  unit: states
  reference_answer: The number can be 2, 1 or 0. That is three values for each square, so 30 x 3 = 90.
  difficulty: 2
- key: many-starts-search-recall-1
  concept: many-starts-search
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: One search should give each house its distance to the nearest of three bakeries. What does the queue hold
    at the start?
  typed: true
  text: All {{three}} bakeries, each with the distance {{0}}.
  decoys:
  - '1'
  - '8'
  accept:
  - - '3'
  - - zero
  reference_answer: They form the first ring together.
  difficulty: 1
- key: many-starts-search-recall-2
  concept: many-starts-search
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: In a search with many starts, each place keeps the first number that it gets. Why is this the distance
    to the nearest start?
  typed: true
  text: All rings grow at the {{same}} speed. So the ring that comes first is from the {{nearest}} start.
  decoys:
  - highest
  - largest
  accept:
  - - Same
    - equal
  - - Nearest
    - closest
  reference_answer: A ring from a start further away can only come later or at the same time.
  difficulty: 1
- key: many-starts-search-apply-1
  concept: many-starts-search
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A street has the houses 0 to 11. There are post boxes at the houses 2 and 9. What is the largest distance
    from a house to its nearest post box?
  answer: 3
  tolerance: 0
  reference_answer: The houses 5 and 6 lie in the middle and have distance 3. The two ends of the street have only
    2.
  difficulty: 2
- key: many-starts-search-connect-1
  concept: many-starts-search
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Two robots, at A and at B, look for the goal. Neither has the key yet. How do you find, in one search,
    the fewest steps until one of them can be at the goal?
  options:
  - text: 'Start with two states: A without key, B without key'
    correct: true
  - text: Start with two squares, A and B, and mark the squares
    note: Then a robot could not come back over a square after it has found the key.
  - text: 'Start with one state: A and B together, without key'
    note: Then a node would hold both places, and both robots would move in each step. There would be far more states.
  reference_answer: Each start is a full state, and all of them stand in the first ring.
  difficulty: 3
- key: state-as-node-do-1
  concept: state-as-node
  kind: check
  dimension: application
  format: blanks
  prompt: 'The squares of a corridor have the places 0 to 4: key, empty, robot, door, goal. The door needs the key.
    A state is the place and "key" or "no key". Follow the shortest way.'
  text: |-
    Start: place 2, no key
    After 2 steps to the left: place {{0}}, key
    After 2 steps to the right: place {{2}}, key
    Has this last state been visited before? {{no}}
    The goal is reached after {{6}} steps in all
  decoys:
  - 'yes'
  - '4'
  replies:
  - piece: 'yes'
    gap: 3
    note: The place has been visited, but without the key. Compare both parts of the state.
  - piece: '4'
    gap: 4
    note: That is the way back from the key to the goal. The way to the key comes before it.
  - piece: '2'
    gap: 1
    note: 'Two steps to the left of place 2: where is that?'
  reference_answer: A search that marks only places stops at place 2 and never gets to the goal.
  difficulty: 2
- key: state-as-node-do-2
  concept: state-as-node
  kind: check
  dimension: application
  format: numeric
  prompt: A game has 12 rooms. There are two different keys, one red and one blue. A player can hold none of them,
    one of them, or both. A state is the room and the keys in hand. How many states are there at most?
  answer: 48
  tolerance: 0
  unit: states
  reference_answer: 'Each key is in hand or not: 2 x 2 = 4 cases. Each of the 12 rooms comes with each case: 12
    x 4 = 48.'
  difficulty: 2
- key: state-as-node-do-3
  concept: state-as-node
  kind: check
  dimension: application
  format: fix
  prompt: '`K` is a key, `D` a door that needs it, `G` the goal and `#` a wall. `moves(row, place, key)` gives the
    next states, as pairs of place and key. A robot starts at place 2 without a key, and `seen` begins as an empty
    set. `reaches("#K.DG#", 2, False, set())` should be `True`, but it returns `False`. Find the line and repair
    it.'
  code: true
  lines:
  - 'def reaches(row, place, key, seen):'
  - '    state = place'
  - '    if state in seen or row[place] == "G":'
  - '        return row[place] == "G"'
  - '    seen.add(state)'
  - '    steps = moves(row, place, key)'
  - '    return any(reaches(row, p, k, seen) for p, k in steps)'
  wrong: 1
  fix: '    state = (place, key)'
  decoys:
  - '    state = key'
  - '    state = (row[place], key)'
  replies:
  - piece: '    state = key'
    note: Then all places without a key count as one. For `"#..G#"`, from place 1, it returns `False`.
  - piece: '    state = (row[place], key)'
    note: Two empty squares look the same here. For `"#..G#"`, from place 1, it returns `False`.
  reference_answer: 'The robot must cross place 2 twice: first without the key, then with it.'
  difficulty: 2
- key: state-as-node-solve-4
  concept: state-as-node
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: A walker goes left or right along `row`, and can break through `left` more walls. A wall is `#`. A state
    is the place and the number of walls that may still be broken. `moves(".#.", 0, 1)` returns `[(1, 0)]`. Complete
    the code.
  code: true
  text: |-
    def moves(row, place, left):
        found = []
        for p in (place - 1, place + 1):
            if 0 <= p < len(row):
                cost = 1 if row[p] == "#" else 0
                if {{cost <= left}}:
                    found.append({{(p, left - cost)}})
        return found
  decoys:
  - cost < left
  - (p, left - 1)
  - (p, left)
  replies:
  - piece: cost < left
    gap: 1
    note: The last wall may be broken too. For `".#."`, from place 0 with 1 left, it returns `[]`.
  - piece: (p, left - 1)
    gap: 2
    note: An empty square costs nothing. For `"..#"`, from place 0 with 1 left, it returns `[(1, 0)]`.
  - piece: (p, left)
    gap: 2
    note: Then the walker could break any number of walls. For `".#."`, from place 0 with 1 left, it returns `[(1,
      1)]`.
  reference_answer: The number that is left decides which steps are possible later. So it belongs to the state.
  difficulty: 2
- key: state-as-node-solve-5
  concept: state-as-node
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: You look for the fewest steps on a grid. Is the square alone enough as a node, or does the state need
    more?
  groups:
    The square is enough:
    - Walk to the exit, round some fixed walls
    - Reach any one of three exits
    The state needs more:
    - Walk to the exit, and swim at most twice
    - A gate opens only after you have pressed a button
  replies:
  - piece: Walk to the exit, round some fixed walls
    note: The next steps depend only on where you stand.
  - piece: Reach any one of three exits
    note: Three goals change nothing about the possible steps.
  - piece: Walk to the exit, and swim at most twice
    note: On the same square, one walker may still swim and another may not.
  - piece: A gate opens only after you have pressed a button
    note: On the same square, the gate can be open or closed for you.
  reference_answer: 'Ask: can two walkers on the same square have different next steps?'
  difficulty: 3
- key: state-as-node-solve-6
  concept: state-as-node
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A tester draws a map of a shop''s website: each page is a node, and each click a link. The button "Pay"
    on the basket page works only for people who are logged in. What should one node be?'
  options:
  - text: A page, together with "logged in" or "not logged in"
    correct: true
  - text: A page alone, because the basket is always the same page
    note: The page is the same, but the next clicks are not.
  - text: A page, together with all the clicks that led to it so far
    note: Then no node ever comes twice, and the map never ends.
  reference_answer: Take in what changes the next steps, and leave out the rest.
  difficulty: 3
- key: many-starts-search-do-1
  concept: many-starts-search
  kind: check
  dimension: application
  format: blanks
  prompt: A street has the houses 0 to 6, with wells at the houses 0 and 4. One search starts at both wells. Complete
    the notes.
  text: |-
    In the first ring, the houses 0 and 4 get the distance {{0}}
    In the next ring, the houses {{1, 3 and 5}} get a 1
    In the last ring, the houses {{2 and 6}} get a 2
  decoys:
  - 1 and 5
  - 2, 3 and 6
  replies:
  - piece: 1 and 5
    gap: 2
    note: House 4 has two neighbours. Who lives on its other side?
  - piece: 2, 3 and 6
    gap: 3
    note: One of these houses has got its number in the ring before.
  reference_answer: The result is 0, 1, 2, 1, 0, 1, 2. Each house got its number once.
  difficulty: 2
- key: many-starts-search-do-2
  concept: many-starts-search
  kind: check
  dimension: application
  format: fix
  prompt: '`nearest(5, [0, 3])` should give, for the houses 0 to 4, the distance to the nearest of the shops: `[0,
    1, 1, 0, 1]`. But it returns `[0, 1, 2, 3, 4]`. The loop also goes through the houses that join `line` on the
    way. Find the line and repair it.'
  code: true
  lines:
  - 'def nearest(n, shops):'
  - '    far, line = {shops[0]: 0}, [shops[0]]'
  - '    for here in line:'
  - '        for p in (here - 1, here + 1):'
  - '            if 0 <= p < n and p not in far:'
  - '                far[p] = far[here] + 1'
  - '                line.append(p)'
  - '    return [far[p] for p in range(n)]'
  wrong: 1
  fix: '    far, line = {s: 0 for s in shops}, list(shops)'
  decoys:
  - '    far, line = {s: 0 for s in shops}, [shops[0]]'
  - '    far, line = {}, list(shops)'
  replies:
  - piece: '    far, line = {s: 0 for s in shops}, [shops[0]]'
    note: Only one ring grows, and it stops at the next shop. For `5` houses and the shops 0 and 3, this stops with
      a `KeyError`.
  - piece: '    far, line = {}, list(shops)'
    note: The shops themselves need a distance too. For `5` houses and the shops 0 and 3, this stops with a `KeyError`.
  reference_answer: All shops need the distance 0, and all of them must stand in the line at the start.
  difficulty: 2
- key: many-starts-search-do-3
  concept: many-starts-search
  kind: check
  dimension: application
  format: choice
  prompt: The rings of two bakeries meet. A ring from bakery A comes to a house that already has its number from
    bakery B. What does the search do?
  options:
  - text: It leaves the number alone and goes no further there
    correct: true
  - text: It writes the sum of both distances
    note: The question is about the nearest bakery, not about a way from one to the other.
  - text: It replaces the number, because the newest is the best
    note: Later rings have longer ways. The new number cannot be smaller.
  reference_answer: The house was reached before, so B is at least as near. Beyond this house, B is at least as
    near as well.
  difficulty: 2
- key: many-starts-search-solve-4
  concept: many-starts-search
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: 'Some people know a secret. Each day, everybody who knows it tells all their friends. `days({''Ana'':
    [''Ben''], ''Ben'': [''Ana'', ''Cem''], ''Cem'': [''Ben'']}, [''Ana''])` returns `2`, the day on which all know
    it. Everybody can be reached. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def days(friends, first):'
  - '    known, ring, day = set(first), set(first), 0'
  - '    while len(known) < len(friends):'
  - '        ring = {f for p in ring for f in friends[p]} - known'
  - '        known, day = known | ring, day + 1'
  - '    return day'
  decoys:
  - '        known, day = ring, day + 1'
  - '    while ring:'
  replies:
  - piece: '        known, day = ring, day + 1'
    note: 'This forgets who knew it before. For `{''Ana'': [''Ben''], ''Ben'': [''Ana'']}` and Ana, it never comes
      to an end. The result is `never ends`.'
  - piece: '    while ring:'
    note: 'The last ring is empty, and this counts one day too many. For `{''Ana'': [''Ben''], ''Ben'': [''Ana'']}`
      and Ana, it returns `2`.'
  reference_answer: All who know it at the start form ring 0. Each new day is one more ring.
  difficulty: 2
- key: many-starts-search-solve-5
  concept: many-starts-search
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Is one search from all places together enough, or does each place need its own search?
  groups:
    One search from all:
    - 'Each house: how far is the nearest of 9 wells?'
    - Fire starts in 3 places. When does it reach each tree?
    One search for each:
    - A table with the distance from each well to each house
    - Which of 9 wells has the smallest sum of ways to all houses?
  replies:
  - piece: 'Each house: how far is the nearest of 9 wells?'
    note: Only the nearest one counts, so the first ring to come has the answer.
  - piece: Fire starts in 3 places. When does it reach each tree?
    note: The first fire that comes sets the time.
  - piece: A table with the distance from each well to each house
    note: Here the wells further away count too. One search would lose them.
  - piece: Which of 9 wells has the smallest sum of ways to all houses?
    note: Each well needs all its own ways, also the long ones.
  reference_answer: One search from all keeps only the nearest start. If you need to know about each start, it is
    not enough.
  difficulty: 3
- key: many-starts-search-solve-6
  concept: many-starts-search
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A theatre has 600 seats and 4 exits. A plan should show, for each seat, how many steps it is to the nearest
    exit. How do you do this with the least work?
  options:
  - text: Begin at all 4 exits, and number the seats outwards
    correct: true
  - text: Begin at each seat, and walk until an exit comes
    note: This works, but it is 600 searches in place of one.
  - text: Begin at the main exit, and number all seats from there
    note: Seats near another exit would get numbers that are too large.
  reference_answer: 'Turn the question round: not from each seat to an exit, but from the exits to the seats.'
  difficulty: 3
---

## The place is not enough {#state-as-node}
<!-- locator: Idea 1 -->
<!-- concept: state-as-node -->
<!-- level: beginner -->

A robot stands in a corridor with five squares: key, empty, robot, door, goal. The door opens only with the key. So the robot goes left to the key, and then right to the goal: 2 + 4 = 6 steps.

Sam searches in rings and marks each visited **square**. The search finds nothing! On the way back, the start square is marked already, so the robot may not cross it again.

But now it holds the key. So Sam marks **pairs**: the square, and "key or no key". Such a pair is a **state**. With 25 squares, there would be 50 states.

It is like two photos of one room, with the light on and off. But only what changes your next steps needs its own photo.

<!-- level: intermediate -->

A corridor: `#K.SDG#`. The robot starts at S, the door D needs the key K, and G is the goal. A search that marks squares fails, because the robot must cross its start square twice.

**A node is everything that decides which steps are possible next.** Here it is a pair: the place, and whether the robot has the key.

```python
def moves(row, place, key):
    closed = "#" if key else "#D"
    found = []
    for p in (place - 1, place + 1):
        if row[p] not in closed:
            k = key or row[p] == "K"
            found.append((p, k))
    return found
```

The search in rings stays the same. Only the marks are now pairs. For 25 squares and one key, there are 25 x 2 = 50 states.

Two photos of one room, with the light on and off, are two situations too. But only what changes your next steps needs its own photo.

<!-- level: advanced -->

**What belongs to the state?** Ask: if two robots stand here, can their next steps differ? The key: yes. The number of steps so far: no. That is the *distance* to the state. If you put it in, no state ever comes twice, and the search may never end.

**Count before you code.** With 3 different keys, each in hand or not, there are 2 x 2 x 2 = 8 cases, so 25 squares give 200 states. With 20 keys, it is over 26 million: too many.

**Say it aloud:** "My node is the square and the key, so there are at most 50 states, and each is visited once." This is a cost with its reason.


## One search, many starts {#many-starts-search}
<!-- locator: Idea 2 -->
<!-- concept: many-starts-search -->
<!-- level: beginner -->

A street has 8 houses, 0 to 7, and bakeries in houses 1 and 6. How far is it from each house to the **nearest** bakery?

Ben starts one search at each bakery. With 20 bakeries, that is 20 searches.

Sam starts **one** search at all bakeries together. In the first ring stand houses 1 and 6, with distance 0. Their neighbours 0, 2, 5 and 7 get a 1. Then 3 and 4 get a 2. All rings grow at the same speed. So the first number that a house gets is from the **nearest** bakery, and it stays.

It is like stones that fall into a pond together. But rings in water run through each other. Here a ring stops where another one has been.

<!-- level: intermediate -->

Bakeries are in houses 1 and 6 of a street with houses 0 to 7. How far is it from each house to the nearest one? Do not search from each bakery. **Put all starts into the queue with distance 0, and run one search:**

```python
from collections import deque

def nearest(roads, starts):
    far = {s: 0 for s in starts}
    queue = deque(starts)
    while queue:
        here = queue.popleft()
        for n in roads[here]:
            if n in far:
                continue
            far[n] = far[here] + 1
            queue.append(n)
    return far
```

`roads` gives the neighbours of each house. The result is 1, 0, 1, 2, 2, 1, 0, 1. All rings grow equally fast, so the first one to reach a house comes from its nearest bakery.

Stones that fall into a pond together make such rings. But in water, the rings run through each other.

<!-- level: advanced -->

**Why is it right?** Imagine one extra place that has a road to each bakery. A search from there reaches all the bakeries in its first ring. After that, it is the ordinary search with one start.

**Cost:** each place joins the queue once, whether there are 2 bakeries or 2,000. One search for each of k bakeries takes about k times as much.

**Which bakery is it?** Store it beside the distance. Each new place takes it over from the place before.

**Look from the other end.** "How far is each house from the nearest bakery" sounds like a search from each house. Turn it round and start at the bakeries. If some roads go only one way, follow them backwards.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [State space](https://en.wikipedia.org/wiki/State_space_(computer_science)), on Wikipedia: all the situations in which a system can be.
- [Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search), on Wikipedia: the search in rings, with one start.
- The lesson "Sorting and exploring" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) introduces breadth-first search. "Mark every room" in [Code Patterns](/pathways/code-patterns) shows why each place gets a mark.
