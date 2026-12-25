---
slug: lists-and-dictionaries
title: Keeping data together
objectives:
- Predict what changes when two names share one list
- Choose a dictionary when you look things up by name
concepts:
- lists-and-aliasing
- dictionaries
exercises:
- key: lists-and-aliasing-recall-1
  concept: lists-and-aliasing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the index of the first item in a Python list?
  options:
  - text: '0'
    correct: true
  - text: '1'
    note: Python counts positions from 0. Index 1 is the second item.
  - text: '-1'
    note: Index -1 is the last item.
  reference_answer: An index says how many items come before it. Nothing comes before the first, so its index is
    0.
  difficulty: 1
- key: lists-and-aliasing-recall-2
  concept: lists-and-aliasing
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: '`a` is a list. After `b = a`, how many lists are there?'
  options:
  - text: One
    correct: true
  - text: Two
    note: Assignment never copies. You would need `a.copy()` for a second list.
  - text: Two, until one of them changes
    note: Python makes no copy later on either. Both names always refer to one list.
  reference_answer: Assignment binds another name to the same object.
  difficulty: 1
- key: lists-and-aliasing-apply-1
  concept: lists-and-aliasing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    a = [1, 2, 3]
    b = a
    b[0] = 9
    print(a[0])
    ```
  options:
  - text: '9'
    correct: true
  - text: '1'
    note: '`b` is not a copy. Changing the list through `b` changes what `a` sees.'
  - text: '2'
    note: Index 0 is the first item, not the second.
  reference_answer: '`a` and `b` name one list, so the change through `b` is visible through `a`.'
  difficulty: 2
- key: lists-and-aliasing-apply-2
  concept: lists-and-aliasing
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    a = [1, 2]
    b = a
    b = b + [3]
    a.append(4)
    print(len(b), a[-1])
    ```
  options:
  - text: 3 4
    correct: true
  - text: 4 4
    note: '`b + [3]` built a new list, so the later append to `a` does not reach `b`.'
  - text: 3 3
    note: 3 was added only to the new list. The last item of `a` is 4.
  reference_answer: '`b + [3]` makes a new list [1, 2, 3] and `b` moves to it. `a` then becomes [1, 2, 4].'
  difficulty: 3
- key: dictionaries-recall-1
  concept: dictionaries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does `"Ana" in phone` check, if `phone` is a dictionary?
  options:
  - text: Whether "Ana" is a key
    correct: true
  - text: Whether "Ana" is a value
    note: '`in` looks at keys. For values you would write `in phone.values()`.'
  - text: Whether "Ana" is a key or a value
    note: Only the keys are checked.
  reference_answer: Dictionaries are organised by key, so membership tests look at keys.
  difficulty: 1
- key: dictionaries-recall-2
  concept: dictionaries
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What happens if you assign to a key that already exists?
  options:
  - text: Its old value is replaced
    correct: true
  - text: A second entry is added
    note: Keys are unique, so there can never be two entries with one key.
  - text: Python raises a `KeyError`
    note: That error comes from reading a missing key, not from writing one.
  reference_answer: '`d["x"] = 2` creates the key or, if it exists, overwrites its value.'
  difficulty: 1
- key: dictionaries-apply-1
  concept: dictionaries
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    What number does this print?

    ```python
    stock = {"tea": 4, "milk": 2}
    stock["tea"] = stock["tea"] - 1
    stock["jam"] = stock.get("jam", 0) + 5
    print(stock["tea"] + stock["jam"])
    ```
  answer: 8
  tolerance: 0
  reference_answer: Tea goes from 4 to 3. Jam is missing, so `get` gives 0, and it becomes 5. 3 + 5 = 8.
  difficulty: 2
- key: dictionaries-apply-2
  concept: dictionaries
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: |-
    What does this print?

    ```python
    seen = {}
    for w in ["a", "b", "a", "c", "a"]:
        seen[w] = seen.get(w, 0) + 1
    print(len(seen), seen["a"])
    ```
  options:
  - text: 3 3
    correct: true
  - text: 5 3
    note: '`len` counts distinct keys. There are three different letters.'
  - text: 3 1
    note: Each repeat of "a" adds one to its count, which reaches 3.
  reference_answer: The dictionary has one key per distinct letter (a, b, c), and "a" was counted three times.
  difficulty: 3
- key: dictionaries-connect-1
  concept: dictionaries
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: |-
    Two classes should start with the same marks, then change separately. Ben is changed only in `class_b`. What does this print?

    ```python
    class_a = {"Ben": [50, 60]}
    class_b = {"Ben": class_a["Ben"]}
    class_b["Ben"].append(70)
    print(len(class_a["Ben"]))
    ```
  options:
  - text: '3'
    correct: true
  - text: '2'
    note: The dictionaries are separate, but both hold the very same list, so the append shows in both.
  - text: '1'
    note: The list holds the individual marks, and there are three after the append.
  reference_answer: 'There are two dictionaries but only one list of marks. Copy the list to separate them: `class_a["Ben"].copy()`.'
  difficulty: 3
- key: lists-and-aliasing-do-1
  concept: lists-and-aliasing
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps. `mine` should be a separate list, and the last line should print "pen".
  code: true
  text: |-
    items = ["pen", "book", "map"]
    mine = items{{.copy()}}
    print(mine[{{0}}])
  decoys:
  - '1'
  - .same()
  - '3'
  reference_answer: Counting starts at 0. Without `.copy()`, `mine` would be a second name for the same list.
  difficulty: 2
- key: lists-and-aliasing-do-2
  concept: lists-and-aliasing
  kind: check
  dimension: application
  format: fix
  prompt: The original list should stay as it is, but it changes too. Find the line to fix.
  code: true
  lines:
  - original = [1, 2, 3]
  - backup = original
  - backup[0] = 99
  - print(original)
  wrong: 1
  fix: backup = original.copy()
  decoys:
  - original = backup
  - backup = [original]
  reference_answer: '`backup = original` gives the same list a second name. A copy is a separate list.'
  difficulty: 2
- key: lists-and-aliasing-solve-3
  concept: lists-and-aliasing
  kind: end_check
  stage: apply
  dimension: application
  format: sort
  prompt: After `a = [1, 2]`, does each line change the list that `a` names?
  code: true
  groups:
    Changes it:
    - a.append(3)
    - a[0] = 9
    Leaves it alone:
    - c = a.copy()
    - n = len(a)
  reference_answer: Appending and assigning to a position change the list itself. Copying and measuring only read
    it.
  difficulty: 2
- key: dictionaries-do-1
  concept: dictionaries
  kind: check
  dimension: application
  format: blanks
  prompt: Fill the gaps to look up Ana's number and then add Cy.
  code: true
  text: |-
    phone = {"Ana": 5551}
    print(phone[{{"Ana"}}])
    phone[{{"Cy"}}] = 5553
  decoys:
  - '5551'
  - '0'
  - '5553'
  reference_answer: You look things up by key, not by position or value. Setting a new key adds an entry.
  difficulty: 2
- key: dictionaries-do-2
  concept: dictionaries
  kind: check
  dimension: application
  format: sort
  prompt: List or dictionary? Choose the better fit.
  groups:
    List:
    - Runners in the order they finished
    - Steps of a recipe
    Dictionary:
    - A price for each product name
    - A capital city for each country
  reference_answer: If the question is "which position?", use a list. If it is "what goes with this name?", use
    a dictionary.
  difficulty: 2
- key: dictionaries-solve-3
  concept: dictionaries
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 'This should count the letters, giving {"a": 2, "b": 1}. It gives 1 for both. Find the line to fix.'
  code: true
  lines:
  - counts = {}
  - 'for letter in "aba":'
  - '    old = counts.get(letter, 0)'
  - '    counts[letter] = 1'
  wrong: 3
  fix: '    counts[letter] = old + 1'
  decoys:
  - '    counts[old] = letter'
  - '    counts = old + 1'
  reference_answer: Setting a key that already exists replaces its value. To count, store the old number plus one.
  difficulty: 2
- key: lists-and-aliasing-distinguish-1
  concept: lists-and-aliasing
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: |-
    What does this print?

    ```python
    a = [1]
    b = a
    c = a.copy()
    b.append(2)
    c.append(3)
    b = b + [5]
    print(a, b, c)
    ```
  options:
  - text: '`[1] [1, 2, 5] [1, 3]`'
    note: '`b = a` does not copy. The 2 was added to the list that `a` also names.'
  - text: '`[1, 2] [1, 2, 5] [1, 3]`'
    correct: true
  - text: '`[1, 2, 5] [1, 2, 5] [1, 3]`'
    note: '`b + [5]` does not change the old list. It builds a new one for `b`.'
  - text: '`[1, 2, 3] [1, 2, 3, 5] [1, 2, 3]`'
    note: '`a.copy()` is a separate list, so the 3 goes into `c` only.'
  reference_answer: '`b = a` shares one list, so the append shows in `a`. `copy` made `c` a separate list. `b +
    [5]` builds a new list and moves only `b`.'
  difficulty: 3
- key: lists-and-aliasing-transfer-1
  concept: lists-and-aliasing
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A race program should report the fastest time and keep `results` in the order of finish, so it should
    print `47 52`. Find the wrong line and fix it.
  code: true
  lines:
  - 'def fastest(times):'
  - '    ranked = times'
  - '    ranked.sort()'
  - '    return ranked[0]'
  - results = [52, 47, 50]
  - print(fastest(results), results[0])
  wrong: 1
  fix: '    ranked = times.copy()'
  decoys:
  - '    ranked = [times]'
  - '    ranked = times.sort()'
  - '    times = ranked'
  replies:
  - piece: '    ranked = [times]'
    note: This is a list that holds the old list. Sorting it does nothing, and the whole list comes back as the
      fastest time.
  - piece: '    ranked = times.sort()'
    note: '`sort` changes the list in place and gives back `None`.'
  - piece: '    times = ranked'
    note: '`ranked` has no value yet at this point.'
  reference_answer: A parameter is another name for the list of the caller. Sorting has to be done on a copy, or
    the order of finish is lost.
  difficulty: 3
- key: dictionaries-distinguish-1
  concept: dictionaries
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Here `price = {"fig": 3, "date": 5}`. Which expressions give `True`?'
  groups:
    'True':
    - '`"fig" in price`'
    - '`price["fig"] == 3`'
    - '`price.get("kiwi", 0) == 0`'
    'False':
    - '`3 in price`'
    - '`"kiwi" in price`'
  replies:
  - piece: '`"fig" in price`'
    note: '"fig" is one of the keys.'
  - piece: '`price["fig"] == 3`'
    note: This looks up the value of "fig", which is 3.
  - piece: '`price.get("kiwi", 0) == 0`'
    note: '"kiwi" is missing, so `get` hands back the 0 that was given as the fallback.'
  - piece: '`3 in price`'
    note: 3 is a value. `in` searches the keys, which are "fig" and "date".
  - piece: '`"kiwi" in price`'
    note: There is no key "kiwi". Asking with `in` does not add one.
  reference_answer: '`in` looks at the keys only. To test a value, look it up by its key and compare.'
  difficulty: 3
- key: dictionaries-transfer-1
  concept: dictionaries
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: blanks
  prompt: 'A biology tool builds the matching strand of DNA: A pairs with T, and C pairs with G. Fill the gaps so
    that it prints `CTAG`.'
  code: true
  text: |-
    pair = {"A": "T", "T": "A", "C": "G", "G": "C"}
    out = {{""}}
    for base in "GATC":
        out = out + {{pair[base]}}
    print(out)
  decoys:
  - '0'
  - base
  - pair["base"]
  replies:
  - piece: '0'
    note: The result is text, and Python cannot add text to a number.
  - piece: base
    note: This copies the strand unchanged. The partner has to be looked up.
  - piece: pair["base"]
    note: With quotes this asks for the key "base", which is not in the dictionary.
  reference_answer: The result starts as empty text. Each letter of the strand is a key, and the value found for
    it is added to the end.
  difficulty: 3
---

## Lists, and who else can see them {#lists-and-aliasing}
<!-- locator: Idea 1 -->
<!-- concept: lists-and-aliasing -->
<!-- level: beginner -->

A list is a row of numbered lockers. The numbering starts at 0, so the first item is `items[0]`.

```python
items = ["pen", "book", "map"]
items[1]      # "book"
```

Now a surprise. `mine = items` does not build a second row of lockers. It gives the same row a second name. If you swap what is in a locker using one name, you see the change under the other.

When you want your own row, ask for a copy: `mine = items.copy()`.

<!-- level: intermediate -->

Lists are **mutable**: they can be changed in place, with `items[0] = "ink"` or `items.append("key")`. Because assignment never copies, two names can refer to the same list. This is called **aliasing**.

```python
a = [1, 2]
b = a
b.append(3)
print(a)      # [1, 2, 3]
```

Two actions look alike but differ:

- `b.append(3)` changes the list, so everyone who shares it sees the change.
- `b = b + [3]` builds a new list and moves the name `b` to it. `a` is untouched.

The same happens when you pass a list to a function: the parameter is an alias. For an independent list use `a.copy()` or `a[:]`.

<!-- level: advanced -->

`==` asks whether two lists have equal contents. `is` asks whether they are the same object. Aliases satisfy both; copies satisfy only the first.

A copy is **shallow**: it is a new outer list holding the same inner objects.

```python
grid = [[0, 0], [0, 0]]
g2 = grid.copy()
g2[0][0] = 9
print(grid[0][0])   # 9
```

Use `copy.deepcopy` for nested data. The same sharing explains why `[[0] * 3] * 2` makes one row that appears twice, and why a default argument such as `def f(x, seen=[])` keeps its contents from one call to the next.

On cost: reading `a[i]` and appending are quick whatever the length, but inserting at the front moves every item along by one.


## Finding things by name {#dictionaries}
<!-- locator: Idea 2 -->
<!-- concept: dictionaries -->
<!-- level: beginner -->

A list answers "what is in position 3?". A dictionary answers "what is Ana's phone number?".

```python
phone = {"Ana": 5551, "Ben": 5552}
phone["Ana"]          # 5551
phone["Cy"] = 5553    # add a new entry
```

Each entry has a key (what you look up) and a value (what you find). Every key appears once. Setting a key that is already there replaces its value.

You do not read a paper dictionary from page one to find a word, and Python does not either. It goes almost straight there.

<!-- level: intermediate -->

A dictionary maps **keys** to **values**. Keys are unique and must be of a type that cannot change, such as text or numbers.

- `d[key]` gives the value, or a `KeyError` if the key is missing.
- `d.get(key, 0)` gives 0 instead of an error.
- `key in d` tests the keys, not the values.

The classic use is counting:

```python
counts = {}
for letter in "banana":
    counts[letter] = counts.get(letter, 0) + 1
# {'b': 1, 'a': 3, 'n': 2}
```

Choose a list when order or position matters. Choose a dictionary when you will look things up by a name or an ID.

<!-- level: advanced -->

A dictionary is a **hash table**. A hash function turns the key into a number, which says where to look, so a lookup takes about the same time for ten entries as for ten million. `x in some_list` has to walk the list. Swapping a list for a dictionary or a `set` is often the cheapest big speed-up you can make.

It also explains the rule about keys. If a key could change after being stored, its hash would change and the entry would be lost. Hence lists cannot be keys, but tuples of unchanging items can.

Constant time is an average. If many keys land in the same place (a collision), lookups slow down. Python chooses a new random seed for text hashes each time it starts, partly so that nobody can prepare keys that all collide.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Think Python, chapters 9 and 10](https://allendowney.github.io/ThinkPython/) by Allen B. Downey: lists and dictionaries.
- [Python tutorial: data structures](https://docs.python.org/3/tutorial/datastructures.html): every list and dictionary method.
