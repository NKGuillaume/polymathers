---
slug: clear-by-design
title: Clear by design
objectives:
- Compare two different designs before choosing
- Make code behave as a reader expects
concepts:
- design-it-twice
- obvious-code
exercises:
- key: design-it-twice-recall-1
  concept: design-it-twice
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How different should the two designs be?
  options:
  - text: Different in their basic approach
    correct: true
  - text: The same, but with other names
    note: You learn nothing from comparing those.
  - text: One good, and one bad on purpose
    note: A straw man teaches nothing. Both should be serious.
  reference_answer: Only a real contrast shows what matters.
  difficulty: 1
- key: design-it-twice-recall-2
  concept: design-it-twice
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you compare above all?
  options:
  - text: How easy each is to use
    correct: true
  - text: Which one has the fewest classes
    note: The number of classes says little.
  - text: Which one came to your mind first
    note: That is a reason to be careful, not to choose it.
  reference_answer: The interface will be used far more often than it is written.
  difficulty: 1
- key: design-it-twice-apply-1
  concept: design-it-twice
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: For which of these is it most worth designing twice?
  options:
  - text: A public interface that ten teams will use
    correct: true
  - text: A loop inside a private function
    note: You can change it at any time, at no cost.
  - text: The text of a log message
    note: It is quickly changed.
  reference_answer: The harder it is to change later, the more a comparison is worth.
  difficulty: 2
- key: obvious-code-recall-1
  concept: obvious-code
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When is code obvious?
  options:
  - text: When a reader's first guess is right
    correct: true
  - text: When its author finds it easy
    note: Authors know too much. The reader decides.
  - text: When it is as short as possible
    note: Very dense code can be hard to read.
  reference_answer: Obvious is something that happens in the reader's head.
  difficulty: 1
- key: obvious-code-recall-2
  concept: obvious-code
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is consistency so useful?
  options:
  - text: What you learn in one place works in another
    correct: true
  - text: It makes the code run faster
    note: It speeds up the reader, not the machine.
  - text: It means that no code ever changes
    note: Code may change, as long as it does so everywhere.
  reference_answer: One pattern learned saves work a hundred times.
  difficulty: 1
- key: obvious-code-apply-1
  concept: obvious-code
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: All modules report errors in one way. You know a slightly better way. What should you do for your new
    module?
  options:
  - text: Use the existing way
    correct: true
  - text: Use the better way in your module only
    note: Now everybody has to know two ways.
  - text: Mix the two, and explain it in a comment
    note: The comment tells of the surprise, but does not remove it.
  reference_answer: Change it everywhere if it is worth that. If it is not, follow the pattern.
  difficulty: 2
- key: obvious-code-connect-1
  concept: obvious-code
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'A review comment says: "I had to read this three times." The author replies: "But it is correct and short."
    Who is right about its complexity?'
  options:
  - text: The reviewer, since complexity is what readers feel
    correct: true
  - text: The author, since correct code cannot be complex
    note: Correct code can be very hard to understand.
  - text: The author, since fewer lines are less complex
    note: Dense lines can raise the load on the reader.
  reference_answer: Complexity is whatever makes code hard to understand, and the reader is the one who can tell.
  difficulty: 3
- key: design-it-twice-do-1
  concept: design-it-twice
  kind: check
  dimension: application
  format: order
  prompt: Put the steps in order.
  items:
  - Say what the interface is for
  - Sketch two approaches that differ in kind
  - Compare them, above all for ease of use
  - Choose one, or join the best parts
  - Write the code
  reference_answer: The comparison comes before the code, while changing your mind is still cheap.
  difficulty: 2
- key: design-it-twice-do-2
  concept: design-it-twice
  kind: check
  dimension: application
  format: sort
  prompt: Is it a real second design?
  groups:
    Really different:
    - Work with lines, or work with ranges of characters
    - Push updates to clients, or let clients ask
    The same design again:
    - Call it TextStore, or call it TextStorage
  reference_answer: Only a real difference teaches you something.
  difficulty: 2
- key: design-it-twice-solve-3
  concept: design-it-twice
  kind: end_check
  stage: apply
  dimension: application
  format: blanks
  prompt: Complete the reasoning.
  text: The effort should match the {{stakes}}. An interface that many people will use is hard to {{change}} later,
    so it deserves two designs. A {{private}} helper does not.
  decoys:
  - weather
  - public
  - read
  reference_answer: An hour of comparing is cheap next to years of living with a poor interface.
  difficulty: 2
- key: obvious-code-do-1
  concept: obvious-code
  kind: check
  dimension: application
  format: sort
  prompt: What does it do to the reader?
  groups:
    Helps:
    - Every module reports errors in the same way
    - Blank lines separate the steps
    Surprises:
    - get_total() also sends an e-mail
    - pair.first holds the price
  reference_answer: Obvious means that a quick guess is right.
  difficulty: 2
- key: obvious-code-do-2
  concept: obvious-code
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the rule about consistency.
  text: If there is already a pattern, {{follow}} it. A slightly better way is worth it only if you change {{every}}
    place. The judge of what is obvious is the {{reader}}.
  decoys:
  - hide
  - one
  - author
  reference_answer: Two ways of doing one thing cost more than a small gain is worth.
  difficulty: 2
- key: obvious-code-solve-3
  concept: obvious-code
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Someone reading this would guess wrong at one line. Find it and fix it.
  code: true
  lines:
  - 'def is_empty(cart):'
  - '    return len(cart) == 0'
  - 'def item_count(cart):'
  - '    cart.clear(); return 0'
  wrong: 3
  fix: '    return len(cart)'
  decoys:
  - '    return cart.clear()'
  - '    return len(cart) == 0'
  reference_answer: A function named item_count should count. Nobody expects it to empty the cart.
  difficulty: 2
- key: design-it-twice-distinguish-1
  concept: design-it-twice
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which activity is each one?
  groups:
    Designing it twice:
    - Sketch two unlike interfaces, then pick one
    - Compare a list of edits with full snapshots
    Refactoring:
    - Rename methods in working code, same behaviour
    - Split a long function that already ships
    Prototyping:
    - Run a throwaway script to see if a library copes
    - Click through fake screens with five users
  replies:
  - piece: Sketch two unlike interfaces, then pick one
    note: Two approaches are compared before the code exists.
  - piece: Compare a list of edits with full snapshots
    note: Two answers to the same need, weighed on paper.
  - piece: Rename methods in working code, same behaviour
    note: There is one design, and its inside is being tidied.
  - piece: Split a long function that already ships
    note: This improves the chosen design. No rival is compared.
  - piece: Run a throwaway script to see if a library copes
    note: It answers one question about one risk.
  - piece: Click through fake screens with five users
    note: It tests one idea on people, and is then thrown away.
  reference_answer: Designing twice compares real alternatives before you commit to one.
  difficulty: 3
- key: design-it-twice-transfer-1
  concept: design-it-twice
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: You compare two designs for undo in a paint app. One saves a 200 KB copy of the picture after each edit.
    The other saves only the edit, 2 KB. After 50 edits, how many KB more does the first one hold?
  answer: 9900
  tolerance: 0
  unit: KB
  reference_answer: $50 \times 200 - 50 \times 2 = 10000 - 100 = 9900$. A comparison like this on paper costs minutes.
  difficulty: 3
- key: obvious-code-distinguish-1
  concept: obvious-code
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: This returns the right three scores, but a caller would not expect their own list to change. Fix the line.
  code: true
  lines:
  - 'def top_three(scores):'
  - '    scores.sort(reverse=True)'
  - '    return scores[:3]'
  wrong: 1
  fix: '    scores = sorted(scores, reverse=True)'
  decoys:
  - '    scores = scores.sort(reverse=True)'
  - '    scores.reverse()'
  - '    scores = sorted(scores)'
  replies:
  - piece: '    scores = scores.sort(reverse=True)'
    note: '`sort` returns None, so the next line fails, and the caller''s list still changes.'
  - piece: '    scores.reverse()'
    note: This still changes the caller's list, and does not sort it.
  - piece: '    scores = sorted(scores)'
    note: The caller's list is safe, but these are the three lowest.
  reference_answer: '`sorted` builds a new list. Correct results are not enough if the code surprises.'
  difficulty: 3
- key: obvious-code-transfer-1
  concept: obvious-code
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'In this game, every lookup should behave the same way: return None for a missing name and change nothing.
    Fix the line that would surprise a reader.'
  code: true
  lines:
  - 'def find_hero(n): return heroes.get(n)'
  - 'def find_item(n): return items[n]'
  - 'def find_map(n): return maps.get(n)'
  wrong: 1
  fix: 'def find_item(n): return items.get(n)'
  decoys:
  - 'def find_item(n): return items.get(n, False)'
  - 'def find_item(n): return items.pop(n, None)'
  replies:
  - piece: 'def find_item(n): return items.get(n, False)'
    note: A missing item gives False, not None as the others do.
  - piece: 'def find_item(n): return items.pop(n, None)'
    note: This removes the item while looking for it.
  reference_answer: Now what a reader learns from one lookup is true of all three.
  difficulty: 3
---

## Your first idea has a rival {#design-it-twice}
<!-- locator: Idea 1 -->
<!-- concept: design-it-twice -->
<!-- level: beginner -->

You are looking for a flat, and you take the first one you see. Was it good? You have nothing to compare it with.

See two, and you suddenly notice things: this one is bright, that one is quiet. Now you know what you care about.

Do the same with a design. Sketch *two* that are really different. It takes an hour. The code will take weeks.

<!-- level: intermediate -->

For each important interface:

1. Sketch at least two approaches that differ in kind, not in details.
2. List the strong and weak points of each. Above all: which one is easier to *use*?
3. Choose one, or combine the best of both.

A text class, for example, could work with lines, with single characters, or with ranges of characters. Comparing the first two shows what is wrong with both, and leads to the third.

You need only sketch the main methods, not write the code.

<!-- level: advanced -->

The habit is hardest for people who have always been quick. At school their first idea was good enough. With large systems nobody's first idea is, and comparing is not a sign of weakness.

Psychology has a reason, too. Once we have a solution, it gets in the way of others, which is known as the **Einstellung effect**. Asking on purpose for a second one that must be different works against it. Limit the effort to match the stakes: a private helper function does not deserve two designs, but a public interface that others will build on certainly does.


## No surprises {#obvious-code}
<!-- locator: Idea 2 -->
<!-- concept: obvious-code -->
<!-- level: beginner -->

In a new kitchen you open the drawer beside the stove, and there are the spoons. You *guessed*, and you were right. A good kitchen.

In another one, the spoons are in the fridge. There may be a reason. But everybody will search.

Code is **obvious** if a quick first guess is right. The simplest way is to do the same things in the same way every time.

<!-- level: intermediate -->

Signs that code is not obvious: a reader has to think for long, or guesses wrong.

What helps:

- **Consistency**: same thing, same name, same pattern. Knowledge from one place then works in another.
- **White space and order**, so that the structure can be seen.
- **Precise names and comments** where a surprise cannot be avoided.

What harms: generic containers such as a pair whose `first` and `second` say nothing, and code that does something other than what its name suggests.

The best test is a **code review**. If the reader finds it unclear, it is unclear.

<!-- level: advanced -->

Consistency has an uncomfortable consequence: a slightly better way is not a sufficient reason to break an existing pattern. Two ways of doing the same thing cost more than the small gain. Change all the places, or none.

Tools can enforce the simple part. A formatter ends debates about style and frees reviews for the design. What no tool can judge is whether the reader's guess was right. Software is read more often than it is written, so ease of reading beats ease of writing.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- A Philosophy of Software Design, the chapters on designing twice, on consistency and on obvious code.
- [The book's page](https://web.stanford.edu/~ouster/cgi-bin/book.php) by John Ousterhout.
