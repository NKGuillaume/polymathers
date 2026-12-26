---
slug: shrink-it
title: Shrink it
objectives:
- Build a small example on which a likely mistake shows
- Pick the edge cases that a contract allows, and work out their answers by hand
concepts:
- telling-example
- edge-case-list
exercises:
- key: telling-example-recall-1
  concept: telling-example
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What makes an example telling?
  typed: true
  text: On a telling example, a likely {{mistake}} gives a {{different}} answer.
  decoys:
  - correct
  - equal
  accept:
  - - Mistake
    - error
    - bug
    - misunderstanding
    - wrong reading
    - wrong idea
  - - Different
    - wrong
    - other
    - another
  reference_answer: If the wrong code and the right code agree, the example hides the mistake.
  difficulty: 1
- key: telling-example-recall-2
  concept: telling-example
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: You have a small example. When do you work out its right answer, and how?
  typed: true
  text: Work it out by {{hand}}, {{before}} you run any code.
  decoys:
  - after
  - computer
  accept:
  - - Hand
    - yourself
    - myself
    - head
  - - Before
  reference_answer: If you look at the result of the code first, you may simply believe it.
  difficulty: 1
- key: telling-example-apply-1
  concept: telling-example
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The task: return the largest number in a list. By mistake, some code returns the last number. Which list
    shows the mistake?'
  options:
  - text: 3, 9, 4
    correct: true
  - text: 3, 4, 9
    note: Here the largest number stands last, so the wrong code is right by luck.
  - text: 5, 5, 5
    note: The last number is 5, and so is the largest. The mistake hides.
  reference_answer: The largest number is 9 and the last one is 4. The two answers differ, so you see the mistake.
  difficulty: 2
- key: edge-case-list-recall-1
  concept: edge-case-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: What is an edge case?
  typed: true
  text: It is an input at the {{limit}} of what the {{contract}} allows.
  decoys:
  - middle
  - code
  accept:
  - - Limit
    - edge
    - Edge
    - border
    - boundary
    - limits
    - edges
  - - Contract
    - task
    - promise
    - promises
  reference_answer: It is still allowed. That is why your code must get it right.
  difficulty: 1
- key: edge-case-list-recall-2
  concept: edge-case-list
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The task is the longest run of equal letters. What are the answers for these two edge cases?
  typed: true
  text: The empty word gives {{0}}. A word of five equal letters gives {{5}}.
  decoys:
  - '1'
  - '4'
  reference_answer: No letters, no run. And if all letters are equal, the whole word is one run.
  difficulty: 1
- key: edge-case-list-apply-1
  concept: edge-case-list
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: '"Return the smallest distance between two houses. The positions are sorted. There are at least two."
    Which edge case should you try?'
  options:
  - text: Two houses at the same position
    correct: true
  - text: An empty list
    note: The contract promises at least two houses, so this cannot come.
  - text: Houses in mixed order
    note: The contract promises sorted positions, so this cannot come either.
  reference_answer: Nobody said that the positions differ. The right answer there is 0.
  difficulty: 2
- key: edge-case-list-connect-1
  concept: edge-case-list
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: For the longest run, some code notes a run only when a new letter begins. Which word is an edge case and
    also a telling example for this mistake?
  options:
  - text: '`abbb`'
    correct: true
  - text: '`aaab`'
    note: The `b` begins after `aaa`, so the run of 3 is noted. The mistake hides.
  - text: '`aabba`'
    note: '`aa` and `bb` are both followed by a new letter. The code says 2, and that is right.'
  reference_answer: In `abbb` nothing follows the longest run, so the code returns 1 and not 3.
  difficulty: 3
- key: telling-example-do-1
  concept: telling-example
  kind: check
  dimension: application
  format: numeric
  prompt: How long is the longest run of equal letters in `ccabbbac`?
  answer: 3
  tolerance: 0
  unit: letters
  reference_answer: The runs are `cc`, `a`, `bbb`, `a` and `c`. The letters must stand side by side.
  difficulty: 2
- key: telling-example-do-2
  concept: telling-example
  kind: check
  dimension: application
  format: sort
  prompt: Ben's code counts how often the most common letter comes. The task asks for the longest run. What does
    each word do?
  groups:
    Hides the mistake:
    - '`aaab`'
    - '`abbb`'
    - '`aabbb`'
    Shows the mistake:
    - '`aabba`'
    - '`abab`'
    - '`abcaa`'
  replies:
  - piece: '`aaab`'
    note: The longest run is 3, and `a` comes 3 times.
  - piece: '`abbb`'
    note: The longest run is 3, and `b` comes 3 times.
  - piece: '`aabbb`'
    note: The longest run is 3, and `b` comes 3 times. All equal letters stand together.
  - piece: '`aabba`'
    note: The longest run is 2, but `a` comes 3 times.
  - piece: '`abab`'
    note: No two equal letters are neighbours, so the answer is 1. Ben says 2.
  - piece: '`abcaa`'
    note: The longest run is 2, but `a` comes 3 times.
  reference_answer: The mistake shows as soon as the most common letter is split into several runs.
  difficulty: 2
- key: telling-example-do-3
  concept: telling-example
  kind: check
  dimension: application
  format: fix
  prompt: Sam works out some answers for the longest run by hand. One answer is wrong. Find it and repair it.
  lines:
  - '`b` gives 1.'
  - '`aabba` gives 2.'
  - '`abab` gives 2.'
  - '`aaab` gives 3.'
  wrong: 2
  fix: '`abab` gives 1.'
  decoys:
  - '`abab` gives 0.'
  - '`abab` gives 4.'
  replies:
  - piece: '`abab` gives 0.'
    note: A single letter is a run of length 1.
  - piece: '`abab` gives 4.'
    note: That is the length of the word. Which equal letters stand side by side?
  reference_answer: Each letter in `abab` is followed by a different one. If a hand-made answer is wrong, right
    code will look wrong.
  difficulty: 2
- key: telling-example-solve-4
  concept: telling-example
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: You want a telling example. Put the steps in order.
  items:
  - Name a likely mistake
  - Find a small input on which it goes wrong
  - Work out the right answer by hand
  - Run the code and compare
  decoys:
  - Take the answer from the code as the right one
  replies:
  - piece: Take the answer from the code as the right one
    note: Then the code can never be wrong. You need an answer from somewhere else.
  - piece: Run the code and compare
    before: Work out the right answer by hand
    note: Without the right answer, you have nothing to compare with.
  - piece: Find a small input on which it goes wrong
    before: Name a likely mistake
    note: You can aim the input only if you know the mistake.
  reference_answer: Mistake, input, answer by hand, run. Each step uses the one before it.
  difficulty: 2
- key: telling-example-solve-5
  concept: telling-example
  kind: end_check
  stage: distinguish
  dimension: application
  format: choice
  prompt: You can test the longest run on `aabba`, or on 500 random letters whose answer nobody has worked out.
    Which tells you more?
  options:
  - text: '`aabba`, because you know that 2 is right'
    correct: true
  - text: The 500 letters, because more letters test more
    note: You get a number, but you cannot tell if it is right.
  - text: Both the same, as long as the code gives a number
    note: Wrong code gives numbers too. You must know the right one.
  reference_answer: An example tells you something only if you can compare. A long one is hard to work out by hand.
  difficulty: 3
- key: telling-example-solve-6
  concept: telling-example
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: In a hall there are two switches. One of them belongs to the kitchen lamp. A friend says it is the left
    one. You turn both on, and the lamp lights up. What shows if your friend is right?
  options:
  - text: Turn on only the left switch
    correct: true
  - text: Turn both on once more
    note: The lamp lights up again, whichever switch it is.
  - text: Turn both off
    note: The lamp goes out, whichever switch it is.
  reference_answer: A useful test has different results for "right" and "wrong". With both switches together, the
    two look the same.
  difficulty: 3
- key: edge-case-list-do-1
  concept: edge-case-list
  kind: check
  dimension: application
  format: blanks
  prompt: The task is the longest run of equal letters. Complete Sam's list.
  text: |-
    Empty: no letters gives {{0}}
    All equal: {{aaaa}} gives 4
    All different: {{abcd}} gives 1
    At the very end: {{abbb}} gives 3
  decoys:
  - '1'
  - bbba
  replies:
  - piece: '1'
    gap: 1
    note: One letter would be a run of length 1. Here there is none.
  - piece: bbba
    gap: 4
    note: The answer is 3 here too, but the run stands at the front.
  - piece: abbb
    gap: 2
    note: Not all letters are equal. The longest run is only 3.
  - piece: aaaa
    gap: 4
    note: This run ends at the end, but its length is 4.
  reference_answer: Work out each answer by hand. Then the list is ready for any code that solves this task.
  difficulty: 2
- key: edge-case-list-do-2
  concept: edge-case-list
  kind: check
  dimension: application
  format: sort
  prompt: 'The task: return the largest number. Which mistake does each list catch?'
  groups:
    The last number is skipped:
    - 1, 2, 9
    - 4, 7
    The search starts with best = 0:
    - -2, -5
    - -1, -4, -9
    Neither of the two:
    - 8, 3, 5
  replies:
  - piece: 1, 2, 9
    note: Without the last number, the answer would be 2. Starting at 0 does no harm here.
  - piece: 4, 7
    note: Without the last number, the answer would be 4.
  - piece: -2, -5
    note: No number is above 0, so `best` would stay 0. The largest is not in last place.
  - piece: -1, -4, -9
    note: All numbers are below 0, so `best` would stay 0.
  - piece: 8, 3, 5
    note: The 8 stands first and is above 0. Both mistakes still return 8.
  reference_answer: One edge case catches one kind of mistake. That is why the list has several lines.
  difficulty: 2
- key: edge-case-list-do-3
  concept: edge-case-list
  kind: check
  dimension: application
  format: choice
  prompt: 'The contract for the longest run promises: "The word has at least one letter." Which case may you leave
    out?'
  options:
  - text: The empty word
    correct: true
  - text: A word with only one letter
    note: '"At least one" allows exactly one. This is the smallest input that can come.'
  - text: A word with its longest run at the very end
    note: The promise says nothing about where the run stands.
  reference_answer: 'A promise takes away the cases that break it. Say so aloud: "The empty word is ruled out."'
  difficulty: 2
- key: edge-case-list-solve-4
  concept: edge-case-list
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The word has at least one letter. `longest_run("abbb")` must return `3`, but it returns `2`. Find the
    line and repair it.
  code: true
  lines:
  - 'def longest_run(word):'
  - '    best = run = 1'
  - '    for i in range(1, len(word) - 1):'
  - '        same = word[i] == word[i - 1]'
  - '        run = run + 1 if same else 1'
  - '        best = max(best, run)'
  - '    return best'
  wrong: 2
  fix: '    for i in range(1, len(word)):'
  decoys:
  - '    for i in range(len(word)):'
  - '    for i in range(2, len(word)):'
  replies:
  - piece: '    for i in range(len(word)):'
    note: At place 0, `word[-1]` is the *last* letter. For `"aba"` this returns `2`.
  - piece: '    for i in range(2, len(word)):'
    note: This never compares the first two letters. For `"aab"` it returns `1`.
  reference_answer: '`range(1, len(word))` already stops at the last place. With `- 1` the last letter is never
    read, and only a run at the end shows it.'
  difficulty: 2
- key: edge-case-list-solve-5
  concept: edge-case-list
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: 'The contract says: "The input is a list of 1 to 100 whole numbers." Edge case, or broken promise?'
  groups:
    Edge case:
    - A list with one number
    - A list with 100 numbers
    - A list in which all numbers are equal
    Broken promise:
    - An empty list
    - A list with 101 numbers
    - A list with a word in it
  replies:
  - piece: A list with one number
    note: The contract says "1 to 100", so one is just allowed.
  - piece: A list with 100 numbers
    note: 100 is the largest length that is allowed.
  - piece: A list in which all numbers are equal
    note: Nobody promised that the numbers differ.
  - piece: An empty list
    note: The smallest allowed length is 1.
  - piece: A list with 101 numbers
    note: This is one more than the contract allows.
  - piece: A list with a word in it
    note: The contract promises whole numbers.
  reference_answer: An edge case is just inside the contract, and a broken promise is outside. Your code must handle
    only the first kind.
  difficulty: 3
- key: edge-case-list-solve-6
  concept: edge-case-list
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: A web page sells 1 to 10 tickets to each guest. You may try three numbers to see if it follows this rule.
    Which three find the most mistakes?
  options:
  - text: 1, 10 and 11
    correct: true
  - text: 4, 5 and 6
    note: These all lie in the middle. A page that refuses 10, or allows 11, would pass.
  - text: 5, 50 and 500
    note: 50 and 500 are far outside. A page that allows 11 by mistake would pass.
  reference_answer: Mistakes gather at the limits. Try the smallest and the largest allowed number, and the first
    one that is not allowed.
  difficulty: 3
---

## An example that can surprise you {#telling-example}
<!-- locator: Idea 1 -->
<!-- concept: telling-example -->
<!-- level: beginner -->

Mia says: "Return the length of the longest run of equal letters." A run is a row of equal letters, side by side. In `aaab` the longest run is `aaa`, so the answer is 3.

Ben has misunderstood. He counts how often the most common letter comes. For `aaab` he also gets 3. Nobody notices.

Now try `aabba`. The longest run is `aa` or `bb`, so the answer is 2. But the letter `a` comes three times, and Ben says 3. Now everybody can see the mistake. So `aabba` is a **telling example**.

New shoes are like that. If you only stand, they all fit. Walk, and you feel where they hurt.

<!-- level: intermediate -->

The task: return the length of the longest run of equal letters. Ben's code counts the most common letter.

- `aaab`: right answer 3, Ben's answer 3. The mistake hides.
- `aabba`: right answer 2, Ben's answer 3. The mistake shows.

A **telling example** is a small input on which a likely mistake gives a different answer. To build one:

1. Name a likely mistake.
2. Find a small input on which it goes wrong.
3. Work out the right answer by hand, before you run any code.

New shoes tell you little until you walk. The picture stops here: a shoe has one wearer, a function has many inputs. One good example is not a proof.

<!-- level: advanced -->

A telling example is aimed at one mistake. Another mistake may survive it. Say that some code measures only the first run. For `aabba` it says 2, which is right by luck.

Can one example catch more? Take `abbaca`, with the right answer 2:

- The most common letter comes 3 times.
- The first run has length 1.
- The last run has length 1.

Three mistakes, and each gives a wrong answer. The trick is to put the answer in the middle, and to make everything else different from it.

Keep it short all the same. With sixty letters you would have to trust the code that you want to test.


## The same list every time {#edge-case-list}
<!-- locator: Idea 2 -->
<!-- concept: edge-case-list -->
<!-- level: beginner -->

Sam's code gives 2 for `aabba`. So far, so good. But what does it do with a word of one letter? With no letter at all? With `abbb`, where the longest run stands at the very end?

Inputs like these are called **edge cases**. They are allowed, but only just. Much code goes wrong there.

You do not need a new idea for each task. Keep one short list and go through it: empty, one, all equal, all different, at the very end.

A pilot does the same before every flight, even after a thousand flights. The list is short, and nobody has to remember it under stress.

<!-- level: intermediate -->

The task is still the longest run of equal letters. Sam tries five words:

- **Empty:** no letters, answer 0
- **One:** `b`, answer 1
- **All equal:** `aaaa`, answer 4
- **All different:** `abcd`, answer 1
- **At the very end:** `abbb`, answer 3

An **edge case** is an input at the limit of what the contract allows. Suppose some code notes a run only when a new letter begins. For `abbb` it returns 1, because no letter follows the three b.

If the contract promises at least one letter, leave out the empty word.

A pilot has such a list too. But a list finds only the troubles that somebody thought of, so use a telling example as well.

<!-- level: advanced -->

Other inputs need other lines on the list:

- **Numbers:** 0, and numbers below 0.
- **Lists:** equal values, and the answer in first or last place.
- **Two inputs:** one of them empty.

Take "return the largest number". Code that starts with `best = 0` says 0 for the list -2, -5. The right answer is -2. No list with a positive number ever shows this.

You need not run every case. In a round, name them aloud and try two or three: "Empty is ruled out. I try one letter, and a run at the end, because my loop could miss the last run."

An input that breaks the promise is no edge case. The contract says nothing about it.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Testing](https://web.mit.edu/6.031/www/sp22/classes/03-testing/), a reading from an MIT course on writing software: how to choose a few inputs that cover many.
- [Edge case](https://en.wikipedia.org/wiki/Edge_case), on Wikipedia: the word, and how such cases are tested.
- The lesson "Change with confidence" in [The Pragmatic Programmer](/pathways/pragmatic-programmer): why a test is also good for the design of your code.
