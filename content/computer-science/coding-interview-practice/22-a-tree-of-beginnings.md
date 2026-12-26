---
slug: a-tree-of-beginnings
title: A tree of beginnings
objectives:
- Store words in a tree of letters, and mark where a word ends
- Offer all words with a given beginning, and say what this costs
concepts:
- prefix-tree
- prefix-completion
exercises:
- key: prefix-tree-recall-1
  concept: prefix-tree
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The words tea and ten are stored in a tree of letters. What do they share, and why?
  typed: true
  text: They share {{2}} nodes, because both words {{begin}} with te.
  decoys:
  - '3'
  - end
  accept:
  - - two
  - - Begin
    - start
  reference_answer: The ways split only at the third letter.
  difficulty: 1
- key: prefix-tree-recall-2
  concept: prefix-tree
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A tree of letters holds the word tower. How do you tell whether the word to is stored as well?
  typed: true
  text: Look for a {{mark}} at the node of the letter o. It says that a word {{ends}} there.
  decoys:
  - number
  - begins
  accept:
  - - Mark
    - sign
    - flag
    - marker
    - end mark
  - - Ends
    - stops
    - finishes
  reference_answer: You can walk to this node in both cases. Only the mark makes the difference.
  difficulty: 1
- key: prefix-tree-apply-1
  concept: prefix-tree
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tree of letters holds the words read and real. Now red, rest and reader are added. How many new nodes
    does the tree get?
  answer: 5
  tolerance: 0
  unit: nodes
  reference_answer: red adds d, rest adds s and t, and reader adds e and r. The rest of each way is there already.
  difficulty: 2
- key: prefix-completion-recall-1
  concept: prefix-completion
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: A search field offers all words that begin with sun. What are the two parts of the search in the tree
    of letters?
  typed: true
  text: Walk down {{3}} steps. Then collect all words that end at this node or {{below}} it.
  decoys:
  - '1'
  - above
  accept:
  - - three
  - - Below
    - under
    - underneath
    - beneath
  reference_answer: Every word with this beginning has its end in this part of the tree, and no other word has.
  difficulty: 1
- key: prefix-completion-recall-2
  concept: prefix-completion
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You type qx, and no stored word begins like this. How does the search notice it, and what is the result?
  typed: true
  text: On the way down, a {{letter}} is missing. So the result is an {{empty}} list.
  decoys:
  - mark
  - endless
  accept:
  - - Letter
    - node
    - branch
    - step
  - - Empty
  reference_answer: You need not look at any other word. The missing step is proof enough.
  difficulty: 1
- key: prefix-completion-apply-1
  concept: prefix-completion
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A tree of letters holds the words plan, plane, planet, plant, plum and pan. You type plan. How many words
    are offered?
  answer: 4
  tolerance: 0
  unit: words
  reference_answer: 'plan itself counts too: its mark is at the node where you stand. Then come plane, planet and
    plant.'
  difficulty: 2
- key: prefix-completion-connect-1
  concept: prefix-completion
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A search field shows ten offers for mar, out of 400 words. Now the user types a k. What is the best way
    to the new offers for mark?
  options:
  - text: One step down from the node for mar, then collect
    correct: true
  - text: Keep those of the ten offers that begin with mark
    note: Perhaps none of the ten does, although the tree holds many such words.
  - text: Look at each stored word, and test its first four letters
    note: That is right but slow. The tree has already sorted them by their beginnings.
  reference_answer: Each letter is one step in the tree. The search field remembers the node where it stands.
  difficulty: 3
- key: prefix-tree-do-1
  concept: prefix-tree
  kind: check
  dimension: application
  format: numeric
  prompt: The words map, man, mat and me go into an empty tree of letters. How many nodes does it have, if the top
    without a letter is not counted?
  answer: 6
  tolerance: 0
  unit: nodes
  reference_answer: The nodes are m, below it a and e, and below the a stand p, n and t.
  difficulty: 2
- key: prefix-tree-do-2
  concept: prefix-tree
  kind: check
  dimension: application
  format: order
  prompt: 'Each node is a dictionary: a letter leads to the node below, and the key `"end"` marks the end of a word.
    `tree("to")` stands for a tree that holds the word to. `add(tree("to"), "ten")` returns `tree("ten", "to")`.
    Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def add(root, word):'
  - '    node = root'
  - '    for letter in word:'
  - '        if letter not in node: node[letter] = {}'
  - '        node = node[letter]'
  - '    node["end"] = True'
  - '    return root'
  decoys:
  - '    root["end"] = True'
  - '        node[letter] = {}'
  replies:
  - piece: '    root["end"] = True'
    note: This marks the top, and not the last letter. For `tree("to")` and the new word in, this returns `tree("",
      "to")`.
  - piece: '        node[letter] = {}'
    note: This throws away what hung below the letter. For `tree("to")` and the new word tea, this returns `tree("tea")`.
  reference_answer: Make a node only if it is missing, step down, and mark the end after the last letter.
  difficulty: 2
- key: prefix-tree-do-3
  concept: prefix-tree
  kind: check
  dimension: application
  format: fix
  prompt: A tree holds only the word tower. `has(tree("tower"), "to")` should be `False`, but it returns `True`.
    Find the line and repair it.
  code: true
  lines:
  - 'def has(root, word):'
  - '    node = root'
  - '    for letter in word:'
  - '        if letter not in node:'
  - '            return False'
  - '        node = node[letter]'
  - '    return True'
  wrong: 6
  fix: '    return "end" in node'
  decoys:
  - '    return node == {"end": True}'
  - '    return "end" not in node'
  replies:
  - piece: '    return node == {"end": True}'
    note: This is true only if no other word goes on from here. For `tree("to", "tower")` and the word to, it returns
      `False`.
  - piece: '    return "end" not in node'
    note: This is the wrong way round. For `tree("in")` and the word in, it returns `False`.
  reference_answer: You can walk to the node of to. But only a mark says that a word ends there.
  difficulty: 2
- key: prefix-tree-solve-4
  concept: prefix-tree
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: 'Each node is a dictionary: a letter leads to the node below, and the key `"end"` marks the end of a word.
    `longest(tree("in", "inn", "to"), "inner")` returns `''inn''`, the longest stored word that stands at the beginning
    of the text. If there is none, it returns an empty text. Complete the code.'
  code: true
  text: |-
    def longest(root, text):
        node, best = root, ""
        for i, letter in enumerate(text):
            if letter not in node:
                {{break}}
            node = node[letter]
            if {{"end" in node}}:
                best = {{text[:i + 1]}}
        return best
  decoys:
  - text[:i]
  - letter in node
  replies:
  - piece: text[:i]
    gap: 3
    note: The letter at place `i` belongs to the word too. For `tree("in")` and the text inner, this returns `'i'`.
  - piece: letter in node
    gap: 2
    note: This asks for the same letter once more, and not for the end of a word. For `tree("in")` and the text
      inner, this returns `''`.
  reference_answer: Go on as long as the tree has the next letter, and remember the last mark you passed.
  difficulty: 2
- key: prefix-tree-solve-5
  concept: prefix-tree
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: When is a set of words enough, and when does a tree of letters help?
  groups:
    A set is enough:
    - Is this exact word in the dictionary?
    - Has this user name been taken already?
    A tree of letters helps:
    - Which words begin with sch?
    - 'After each typed letter: can this still become a word?'
  replies:
  - piece: Is this exact word in the dictionary?
    note: The whole word is known, so one look into the set answers it.
  - piece: Has this user name been taken already?
    note: Again you ask for one exact name.
  - piece: Which words begin with sch?
    note: A set would have to read all its words.
  - piece: 'After each typed letter: can this still become a word?'
    note: One step down for each letter. A set knows nothing about beginnings.
  reference_answer: 'Ask what the question is about: the whole word, or only its beginning.'
  difficulty: 3
- key: prefix-tree-solve-6
  concept: prefix-tree
  kind: end_check
  stage: transfer
  dimension: application
  format: numeric
  prompt: A machine sorts letters by their postcode. Station 1 reads the first digit, and sends each letter to one
    of ten stations. These read the second digit, and so on, like a tree of digits. Two letters go to 47118 and
    to 47150. How many digits must be read to send them to different stations?
  answer: 4
  tolerance: 0
  unit: digits
  reference_answer: They share 471. The fourth digit is 1 for the one and 5 for the other, so the station that reads
    it sends them apart.
  difficulty: 3
- key: prefix-completion-do-1
  concept: prefix-completion
  kind: check
  dimension: application
  format: blanks
  prompt: A tree of letters holds the words sand, sail, sea and run. You type sa. Complete the notes.
  text: |-
    Walk down {{2}} steps, to the node for sa
    The letters i and {{n}} lead on from there
    The offer is sail and {{sand}}
    sea is not offered. It hangs below another node, the one for {{se}}
  decoys:
  - e
  - '4'
  replies:
  - piece: e
    gap: 2
    note: The e hangs below the s, and not below the a.
  - piece: '4'
    gap: 1
    note: You go down only for the letters that were typed.
  - piece: sand
    gap: 4
    note: Which first letters does sea have? Its way leaves yours after the s.
  reference_answer: After two steps, the words run and sea are out of the way. Nobody has to look at them.
  difficulty: 2
- key: prefix-completion-do-2
  concept: prefix-completion
  kind: check
  dimension: application
  format: order
  prompt: 'Each node is a dictionary: a letter leads to the node below, and the key `"end"` marks the end of a word.
    `collect(tree("tea", "ten"), "")` returns `[''tea'', ''ten'']`. Put the lines in order. Two lines are left over.'
  code: true
  items:
  - 'def collect(node, word):'
  - '    found = [word] if "end" in node else []'
  - '    for key in sorted(node):'
  - '        if key != "end":'
  - '            found += collect(node[key], word + key)'
  - '    return found'
  decoys:
  - '            found += collect(node[key], key)'
  - '    found = [word]'
  replies:
  - piece: '            found += collect(node[key], key)'
    note: The letters on the way get lost. For `tree("to")` this returns `['o']`.
  - piece: '    found = [word]'
    note: Then each node counts as a word. For `tree("to")` this returns `['', 't', 'to']`.
  reference_answer: Each call gets the letters read so far, and hands on one more.
  difficulty: 2
- key: prefix-completion-do-3
  concept: prefix-completion
  kind: check
  dimension: application
  format: choice
  prompt: The user types a single letter, s, and the tree holds 50,000 words with s. The field shows ten. Ben collects
    all 50,000 and then takes the first ten. What is a better plan?
  options:
  - text: Stop collecting as soon as ten words are found
    correct: true
  - text: Walk down faster, since that is the slow part
    note: Walking down is one single step here. Where does the work happen?
  - text: Use a smaller tree that holds only words with s
    note: The node for s already is this smaller tree. It still has 50,000 words.
  reference_answer: The walk down is short, and the collecting is long. So save work there.
  difficulty: 2
- key: prefix-completion-solve-4
  concept: prefix-completion
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: '`collect(node, word)` returns `word`, if it ends at this node, and all words below it. `offers(tree("sit",
    "so"), "s")` must return `[''sit'', ''so'']`, but it returns `[''it'', ''o'']`. Find the line and repair it.'
  code: true
  lines:
  - 'def offers(root, start):'
  - '    node = root'
  - '    for letter in start:'
  - '        if letter not in node:'
  - '            return []'
  - '        node = node[letter]'
  - '    return collect(node, "")'
  wrong: 6
  fix: '    return collect(node, start)'
  decoys:
  - '    return collect(root, start)'
  - '    return collect(node, letter)'
  replies:
  - piece: '    return collect(root, start)'
    note: This begins at the top again. For `tree("so")` and the beginning s, it returns `['sso']`.
  - piece: '    return collect(node, letter)'
    note: This is only the last letter that was typed. For `tree("tea")` and the beginning te, it returns `['ea']`.
  reference_answer: The node knows what comes after it. The beginning must come from you.
  difficulty: 2
- key: prefix-completion-solve-5
  concept: prefix-completion
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: Which part of the work grows with the letters that were typed, and which part with the words below?
  groups:
    Grows with the letters typed:
    - Find the node for the beginning
    - Notice that no word begins like this
    Grows with the words below:
    - List all offers for this beginning
    - Count the offers, if no node stores a count
  replies:
  - piece: Find the node for the beginning
    note: One step down for each letter.
  - piece: Notice that no word begins like this
    note: At the latest, you see it at the last letter typed.
  - piece: List all offers for this beginning
    note: Each offer must be reached and written down.
  - piece: Count the offers, if no node stores a count
    note: To count them, you must pass each mark.
  reference_answer: One more letter makes the walk down longer by one step. But it often makes the list much shorter.
  difficulty: 3
- key: prefix-completion-solve-6
  concept: prefix-completion
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: On your computer, folders lie inside folders. You want a list of all pictures in the folder day2, which
    lies in the folder trip. What is the quickest way?
  options:
  - text: Open trip, open day2, and list everything inside
    correct: true
  - text: Go through all pictures, and keep those from trip/day2
    note: This works, but it also looks at every picture outside of trip.
  - text: Open trip, and list everything inside it
    note: Then the pictures of all the other days come too.
  reference_answer: Two steps down, and then collect what lies below. The folders are a tree, and the path is the
    beginning.
  difficulty: 3
---

## Shared beginnings {#prefix-tree}
<!-- locator: Idea 1 -->
<!-- concept: prefix-tree -->
<!-- level: beginner -->

Sam stores four words: tea, ten, to, in. Written out, they have 10 letters. But tea and ten begin in the same way, and to shares the t.

So Sam draws a **tree of letters**. From the top, one branch goes to t and one to i. Below t come e and o. Each letter is a **node**, a place in the tree. Now 7 nodes are enough.

To look up ten, go down: t, e, n. But is te a word here? You can walk to it, but nobody stored it. So Sam puts a **mark** on each node where a word ends.

It is like an address: town, street, house. But a town has a list of all its streets, and a node knows only the next letters.

<!-- level: intermediate -->

Four words, tea, ten, to and in, have 10 letters, but share beginnings. In a **tree of letters**, or *trie*, each step down adds one letter, and **words with the same beginning share the first part of their way**. So 7 nodes are enough.

Here a node is a dictionary: from each next letter to the node below. The key `"end"` marks that a word ends here:

```python
def add(root, word):
    node = root
    for letter in word:
        if letter not in node:
            node[letter] = {}
        node = node[letter]
    node["end"] = True
```

Without the mark, te would look like a stored word, because you can walk to it. If you only ask for whole words, a set is enough. The tree helps when you ask for beginnings.

An address works like this: town, street, house. But a town has a list of all its streets, and a node knows only the next letters.

<!-- level: advanced -->

**Do you need it?** To ask "is this exact word stored?", a set is enough. It is simpler. The tree pays off when the question is about **beginnings**, or when letters come one by one.

**Cost:** adding or finding a word takes one step for each of its letters. It does not matter how many words are stored.

**Memory:** at most one node for each letter of all words, and fewer if beginnings are shared. But a dictionary for each node needs much more space than a letter in a text.

**The mark is not the same as "nothing below".** The word to can end at a node, and tower goes on from there. If you treat only the lowest nodes as ends, to gets lost.


## Walk down, then collect {#prefix-completion}
<!-- locator: Idea 2 -->
<!-- concept: prefix-completion -->
<!-- level: beginner -->

You type te into a search field. At once it offers tea and ten.

Sam uses the tree of letters. **First walk down:** t, then e. Two steps, and you stand at the node for te. If a letter is missing on the way, nothing begins like this, and the offer is empty.

**Then collect:** go into each branch **below**, and remember the letters on the way. Each mark gives one word: te with a makes tea, te with n makes ten. Also look at the node itself, because te could be a word too.

It is like a branch of a real tree: cut it off, and you hold all its leaves. But a branch can carry thousands. A search field shows only ten, so it stops early.

<!-- level: intermediate -->

After te, a search field offers tea and ten. **Walk down the letters that were typed, and then collect every word that ends at this node or below it.** If a letter is missing on the way down, the result is an empty list.

A node is a dictionary with the next letters, and the key `"end"` marks the end of a word:

```python
def collect(node, word):
    found = []
    if "end" in node:
        found.append(word)
    for key in sorted(node):
        if key != "end":
            longer = word + key
            found += collect(
                node[key], longer)
    return found
```

Start it with the node for te and the word `"te"`. Each call takes one letter more with it. Without that, only the endings would come out.

Cut a branch off a real tree, and you hold all its leaves. But it may hold thousands, so a search field stops after ten.

<!-- level: advanced -->

**Two costs, so say both.** Walking down takes one step for each letter typed. Collecting takes as long as the part of the tree below, and that can be nearly the whole tree after a single letter.

**Stop early.** If only ten offers are shown, give the search a limit. For the ten *most popular* words, alphabetical order is no help: then each node can store its own ten best.

**The next letter.** When the user types one more letter, do not start at the top. Go one step down from the node where you stand.

**Another way:** in a sorted list, all words with the same beginning stand side by side. Binary search finds the first one. This needs less memory, but adding a word moves many others.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Trie](https://en.wikipedia.org/wiki/Trie), on Wikipedia: the usual name for a tree of letters, with its costs and uses.
- The lesson "Straight to the slot" in [Data Structures and Algorithms](/pathways/data-structures-and-algorithms) explains dictionaries. "Down one branch" in [Code Patterns](/pathways/code-patterns) walks through a tree with calls, and "The first good seat" finds the first match in a sorted list.
