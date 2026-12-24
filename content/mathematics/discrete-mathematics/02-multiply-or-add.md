---
slug: multiply-or-add
title: Multiply or add?
objectives:
- Count choices that are made in steps
- Split a count into cases that do not overlap
concepts:
- product-rule
- sum-rule
exercises:
- key: product-rule-recall-1
  concept: product-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When may you multiply the numbers of options of two steps?
  options:
  - text: When the second step always has the same number of options
    correct: true
  - text: When the two steps are cases that never happen together
    note: Then you have separate cases, and you add.
  - text: Always, as long as there are exactly two steps to take
    note: If the number of options in step two depends on step one, multiplying goes wrong.
  reference_answer: Each result of step one must branch into equally many results.
  difficulty: 1
- key: product-rule-recall-2
  concept: product-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A menu has 4 starters, 5 main courses and 3 desserts. You take one of each. How many different meals are
    there?
  answer: 60
  tolerance: 0
  unit: meals
  reference_answer: 'Three steps, so multiply: $4 \cdot 5 \cdot 3 = 60$.'
  difficulty: 1
- key: product-rule-apply-1
  concept: product-rule
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A colour on a screen is made from red, green and blue. Each of the three has 256 levels. About how many
    colours are there?
  options:
  - text: 17 million
    correct: true
  - text: '768'
    note: This is $3 \cdot 256$. For each level of red, all levels of green are possible.
  - text: 65,000
    note: This is about $256^2$, which leaves out one of the three.
  reference_answer: $256^3 = 16{,}777{,}216$. This is where the "16 million colours" in advertisements come from.
  difficulty: 2
- key: product-rule-apply-2
  concept: product-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: |-
    How many times does this program print?

    ```python
    for a in range(5):
        for b in range(4):
            for c in range(2):
                print(a, b, c)
    ```
  answer: 40
  tolerance: 0
  unit: times
  reference_answer: 'Each loop is one step: $5 \cdot 4 \cdot 2 = 40$.'
  difficulty: 2
- key: sum-rule-recall-1
  concept: sum-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: When may you count cases separately and add?
  options:
  - text: When no result belongs to two cases
    correct: true
  - text: When the cases come one after another in time
    note: Those are steps, and for steps you multiply.
  - text: When all the cases have the same size
    note: They may have different sizes. What matters is that they do not overlap.
  reference_answer: If a result were in two cases, it would be counted twice.
  difficulty: 1
- key: sum-rule-recall-2
  concept: sum-rule
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: A library has 120 novels, 80 cookbooks and 50 atlases. You take home one book. How many choices do you
    have?
  answer: 250
  tolerance: 0
  unit: books
  reference_answer: You take one book, from one of three separate groups. So add.
  difficulty: 1
- key: sum-rule-apply-1
  concept: sum-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A code has 3 or 4 digits. How many codes are there?
  answer: 11000
  tolerance: 0
  unit: codes
  reference_answer: $1{,}000$ with three digits and $10{,}000$ with four. A code has only one length, so add.
  difficulty: 2
- key: sum-rule-apply-2
  concept: sum-rule
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'You may choose one side dish: a salad with one of 3 dressings, or soup in 2 sizes with one of 4 breads.
    How many side dishes are there?'
  answer: 11
  tolerance: 0
  reference_answer: 'Salad: 3. Soup: $2 \cdot 4 = 8$. You take one or the other, so $3 + 8 = 11$.'
  difficulty: 2
- key: sum-rule-connect-1
  concept: sum-rule
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'You can say yes or no to each of 10 settings. Count the results by asking first: is setting 1 on or off?
    What do you see?'
  options:
  - text: '$2^9 + 2^9 = 2^{10}$: both rules agree'
    correct: true
  - text: $2 + 2^9$, which is much smaller
    note: '"On" is a case, not a single result. How many results have setting 1 on?'
  - text: $2^9 \cdot 2^9$, which is much larger
    note: On and off are two separate cases. Do you add or multiply cases?
  reference_answer: With setting 1 fixed, 9 settings are free, so each case has $2^9$ results. Adding the two cases
    gives $2 \cdot 2^9 = 2^{10}$, which is what multiplying ten 2s gives.
  difficulty: 3
- key: product-rule-do-1
  concept: product-rule
  kind: check
  dimension: application
  format: blanks
  prompt: A number plate has 2 letters followed by 3 digits. There are 26 letters and 10 digits. How many plates
    are there?
  text: |-
    Ways to choose the two letters: {{26 · 26}}
    Ways to choose the three digits: {{10 · 10 · 10}}
    To put both parts together, {{multiply}} them.
    That gives {{676,000}} plates.
  decoys:
  - 26 + 26
  - add
  - 1,676
  reference_answer: $676 \cdot 1{,}000 = 676{,}000$. Every pair of letters goes with every group of digits.
  difficulty: 2
- key: product-rule-do-2
  concept: product-rule
  kind: check
  dimension: application
  format: sort
  prompt: May you simply multiply the numbers of options?
  groups:
    Yes, multiply:
    - 5 drinks and 4 snacks, one of each
    - A code with 3 digits
    - A dice and a coin, thrown together
    No, the number changes:
    - 5 drinks and 4 snacks, but one snack is sold only with tea
    - 'A main course, and then a dessert that depends on it: 3 for fish, 2 for meat'
  reference_answer: Multiplying needs the same number of options in step two, whatever you chose in step one.
  difficulty: 2
- key: sum-rule-do-1
  concept: sum-rule
  kind: check
  dimension: application
  format: sort
  prompt: Add or multiply?
  groups:
    Add:
    - One film out of 6 comedies and 5 thrillers
    - 'A code that is either 2 or 3 letters long: put the two cases together'
    Multiply:
    - 'A film and a drink: 6 films, 4 drinks'
    - A first name and a surname for a character
    - The settings of 5 switches
  reference_answer: '"One or the other" adds. "This and then that" multiplies.'
  difficulty: 2
- key: sum-rule-do-2
  concept: sum-rule
  kind: check
  dimension: application
  format: fix
  prompt: How many passwords have 1 or 2 digits? Find the wrong line and fix it.
  lines:
  - 'Passwords with 1 digit: 10'
  - 'Passwords with 2 digits: 10 · 10 = 100'
  - No password has both lengths
  - So there are 10 · 100 = 1,000 passwords
  wrong: 3
  fix: So there are 10 + 100 = 110 passwords
  decoys:
  - So there are 100 − 10 = 90 passwords
  - So there are 10 + 10 = 20 passwords
  reference_answer: The two lengths are separate cases, and cases are added. Multiplying would give the pairs of
    one short and one long password.
  difficulty: 2
- key: product-rule-distinguish-1
  concept: product-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: Which change to a password of 8 small letters gives the most possibilities?
  options:
  - text: Allow 12 letters
    correct: true
  - text: Allow capitals as well
    note: This gives $52^8$, which is 256 times as many. Four more letters give $26^4$ times as many.
  - text: Allow small letters and digits
    note: This gives $36^8$, which is about 13 times as many.
  reference_answer: Four more letters multiply the number by $26^4 = 456{,}976$. More kinds of characters help too,
    but length helps more.
  difficulty: 3
- key: product-rule-transfer-1
  concept: product-rule
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A test has 6 questions with 4 answers each. A program must be tested with every possible answer sheet,
    and each question may also be left empty. How many sheets are there?
  answer: 15625
  tolerance: 0
  unit: sheets
  reference_answer: An empty answer is a fifth option. So there are $5^6 = 15{,}625$, and not $4^6 = 4{,}096$.
  difficulty: 4
- key: sum-rule-distinguish-1
  concept: sum-rule
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: You want to count each group by adding two cases. Do the cases overlap?
  groups:
    No overlap, so just add:
    - Words with 3 letters, words with 4 letters
    - Numbers below 10, numbers above 20
    - Codes that begin with 0, codes that begin with 1
    They overlap:
    - Even numbers, numbers above 10
    - Words with an a, words with a b
  reference_answer: Ask whether one thing could be in both. 12 is even and above 10, and "bad" has an a and a b.
  difficulty: 3
- key: sum-rule-transfer-1
  concept: sum-rule
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program runs a loop with 100 steps. After that it runs a loop with 50 steps, and inside each of these
    steps another loop with 20 steps. How many steps do the loop with 100 steps and the innermost loop make together?
  answer: 1100
  tolerance: 0
  unit: steps
  reference_answer: 'One after the other adds, and one inside the other multiplies: $100 + 50 \cdot 20 = 1{,}100$.'
  difficulty: 4
---

## One step after another {#product-rule}
<!-- locator: Idea 1 -->
<!-- concept: product-rule -->
<!-- level: beginner -->

You have 3 shirts and 2 pairs of trousers. How many outfits can you put together?

Take the first shirt. It goes with 2 pairs of trousers. So does the second shirt, and so does the third. That makes 2 + 2 + 2, or 3 × 2 = 6 outfits.

When a choice is made in steps, **multiply** the numbers of options.

It works for longer choices too. A bicycle lock has 4 wheels with 10 digits each. That makes 10 × 10 × 10 × 10 = 10,000 codes.

Picture a tree: each step makes every branch split again. This works as long as every branch splits into the same number of parts.

<!-- level: intermediate -->

**The product rule.** If a choice is made in steps, with $a$ options in the first step and then always $b$ in the second, there are $a \cdot b$ results. Longer choices go on in the same way.

3 shirts and 2 pairs of trousers give $3 \cdot 2 = 6$ outfits. A code with 4 digits has $10^4 = 10{,}000$ possibilities.

What counts for a password is its length. With 26 letters, a password of 8 letters has $26^8$ possibilities, about 209 billion. One more letter gives 26 times as many. Adding the 10 digits to the alphabet, at the same length, gives only about 13 times as many.

The options in step two may differ, but their *number* must stay the same. If one of the shirts goes with only one pair of trousers, multiplying gives too many. Then you must split the count into cases.

<!-- level: advanced -->

In the language of sets, the pairs $(a, b)$ with $a \in A$ and $b \in B$ form the **product** $A \times B$, and $|A \times B| = |A| \cdot |B|$. A database that joins two tables without a condition builds this product. With 10,000 customers and 50,000 orders, that is 500 million rows.

The number of possible passwords tells you how strong a password is only if every one is equally likely. People do not choose like that. They take names, years and words, and attackers try those first. So $26^8$ is an upper limit on the work, not a promise.

The tree also shows how a program lists all results: one loop inside another, one for each step. The product of the numbers of options is then the number of times the innermost line runs.


## One case or another {#sum-rule}
<!-- locator: Idea 2 -->
<!-- concept: sum-rule -->
<!-- level: beginner -->

From your town, 3 trains and 4 buses go to the airport. How many ways are there to get there?

You take a train **or** a bus, not both. So there are 3 + 4 = 7 ways. You **add**.

Now compare: first you take a train to the city, and then a bus from there to the sea. There are 3 trains, and for each of them 4 buses. That makes 3 × 4 = 12 trips.

So ask yourself one thing. Do I do *both*, one step after another? Then multiply. Do I do *one or the other*? Then add.

Adding is right only if no way is in both lists. A thing in both would be counted twice.

<!-- level: intermediate -->

**The sum rule.** If the results fall into separate cases, and no result is in two cases, count each case and add.

3 trains or 4 buses: $3 + 4 = 7$ ways. A train *and then* a bus: $3 \cdot 4 = 12$ trips.

Most real counts need both rules. How many passwords have 1 or 2 letters?

- Length 1: $26$
- Length 2: $26 \cdot 26 = 676$

A password has only one length, so the cases are separate: $26 + 676 = 702$.

Good cases have two properties. Together they cover everything, and no result is in two of them. If they overlap, as with "even numbers or numbers above 5", adding counts some results twice. How to repair that comes [later](concept:overlapping-groups).

<!-- level: advanced -->

In sets: if $A \cap B = \emptyset$, then $|A \cup B| = |A| + |B|$. Such sets are called **disjoint**. Breaking a set into disjoint parts that cover it is called a **partition**.

Choosing the cases is the real work. A good question to split by has exactly one answer for each result: How long is it? What does it begin with? How many ones does it have? "Does it contain an a, or does it contain a b?" is a bad one, since a word can contain both.

Programs count in the same way. If a function first runs one loop and then another, their steps add up. If one loop is inside the other, the steps multiply. For $n = 1000$, two loops one after the other take 2,000 steps, and nested loops a million. This is the root of the difference between $O(n)$ and $O(n^2)$ in [Big O](concept:big-o).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT: see the unit on counting.
- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack: chapter 3, Counting.
