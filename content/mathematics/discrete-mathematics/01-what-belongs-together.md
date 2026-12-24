---
slug: what-belongs-together
title: What belongs together
objectives:
- Combine two sets with "and", "or" and "but not"
- Count the subsets of a set without listing them
concepts:
- set-operations
- subsets
exercises:
- key: set-operations-recall-1
  concept: set-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is in the union of two sets $A$ and $B$?
  options:
  - text: Everything that is in at least one of them
    correct: true
  - text: Only what is in both of them
    note: That is the intersection.
  - text: What is in exactly one of them, but not in both
    note: '"Or" in mathematics includes both.'
  reference_answer: The union collects everything from $A$ and everything from $B$, each thing once.
  difficulty: 1
- key: set-operations-recall-2
  concept: set-operations
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: How many elements does the set $\{4, 7, 4, 9, 7\}$ have?
  answer: 3
  tolerance: 0
  reference_answer: Only 4, 7 and 9 are in it. Writing an element twice changes nothing.
  difficulty: 1
- key: set-operations-apply-1
  concept: set-operations
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A shop has the filters "red" and "under 50 euros". 40 products are red, and 12 of these are under 50 euros.
    A customer switches on both filters. How many products are shown?
  answer: 12
  tolerance: 0
  reference_answer: Two filters together mean "and". Only products in both sets are shown.
  difficulty: 2
- key: set-operations-apply-2
  concept: set-operations
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: $A = \{1, 2, 3, 4, 5, 6\}$, and $B$ is the set of all even numbers. What is $A \setminus B$?
  options:
  - text: $\{1, 3, 5\}$
    correct: true
  - text: $\{2, 4, 6\}$
    note: 'This is the intersection: the elements of $A$ that are even.'
  - text: $\{8, 10, 12, \dots\}$
    note: These are in $B$ but not in $A$. That is $B \setminus A$.
  reference_answer: Start with $A$ and cross out everything that is in $B$.
  difficulty: 2
- key: subsets-recall-1
  concept: subsets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which of these is a subset of $\{1, 2, 3\}$?
  options:
  - text: The empty set
    correct: true
  - text: $\{3, 4\}$
    note: 4 is not in $\{1, 2, 3\}$. Every element has to be.
  - text: $\{0, 1, 2, 3\}$
    note: This set is larger. $\{1, 2, 3\}$ is a subset of it, not the other way round.
  reference_answer: Every element of a subset must be in the larger set. The empty set has no element that could
    break this rule.
  difficulty: 1
- key: subsets-recall-2
  concept: subsets
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: A set gets one more element. What happens to the number of its subsets?
  options:
  - text: It doubles
    correct: true
  - text: It grows by one
    note: Each old subset can now be taken with the new element or without it.
  - text: It is squared
    note: From 3 elements to 4 it goes from 8 to 16, not to 64.
  reference_answer: Every old subset stays, and there is a second version of it with the new element.
  difficulty: 1
- key: subsets-apply-1
  concept: subsets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A pizza place offers 6 toppings. You may take any of them, all or none, each at most once. How many different
    pizzas are possible?
  answer: 64
  tolerance: 0
  unit: pizzas
  reference_answer: Six yes or no questions give $2^6 = 64$. The pizza without toppings is one of them.
  difficulty: 2
- key: subsets-apply-2
  concept: subsets
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: How many subsets of $\{a, b, c, d, e\}$ contain $a$?
  answer: 16
  tolerance: 0
  reference_answer: For $a$ the answer is fixed. The four others are free, so there are $2^4 = 16$. That is half
    of all 32.
  difficulty: 2
- key: subsets-connect-1
  concept: subsets
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: A program stores a subset of 8 colours as 8 bits. It has the numbers for the sets $A$ and $B$. It sets
    each bit of the result to 1 if this bit is 1 in both numbers. What does it calculate?
  options:
  - text: The intersection
    correct: true
  - text: The union
    note: For this, a 1 in at least one of the numbers would be enough.
  - text: The number of subsets
    note: That is $2^8$ and does not depend on $A$ and $B$.
  reference_answer: A 1 means "in the set". A 1 in both means "in $A$ and in $B$". Computers do this for many elements
    in one step.
  difficulty: 3
- key: set-operations-do-1
  concept: set-operations
  kind: check
  dimension: application
  format: sort
  prompt: $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5\}$. Where does each number belong?
  groups:
    In both sets:
    - '3'
    - '4'
    Only in $A$:
    - '1'
    - '2'
    Only in $B$:
    - '5'
  reference_answer: The union of the two is $\{1, 2, 3, 4, 5\}$. The 3 and the 4 appear in it only once.
  difficulty: 2
- key: set-operations-do-2
  concept: set-operations
  kind: check
  dimension: application
  format: blanks
  prompt: A shop sorts its products into the sets Red, Shoes and Sale. Which operation gives the right list?
  text: |-
    Red shoes: Red {{and}} Shoes
    Everything that is a shoe, or on sale, or both: Shoes {{or}} Sale
    Shoes at the full price: Shoes {{but not}} Sale
  decoys:
  - neither
  reference_answer: The intersection is "and", the union is "or", and the difference is "but not".
  difficulty: 2
- key: subsets-do-1
  concept: subsets
  kind: check
  dimension: application
  format: sort
  prompt: Is it a subset of $\{2, 4, 6\}$?
  groups:
    A subset:
    - $\{4\}$
    - $\{2, 6\}$
    - $\{2, 4, 6\}$
    - $\emptyset$
    Not a subset:
    - $\{1, 2\}$
    - $\{2, 4, 6, 8\}$
  reference_answer: Every element must be in $\{2, 4, 6\}$. The whole set and the empty set pass this test too.
  difficulty: 2
- key: subsets-do-2
  concept: subsets
  kind: check
  dimension: application
  format: fix
  prompt: A student counts the subsets of $\{a, b, c, d\}$. Find the wrong line and fix it.
  lines:
  - For each of the 4 letters, I say yes or no
  - That makes 4 questions with 2 answers each
  - So there are 4 · 2 = 8 subsets
  - The empty set is one of them
  wrong: 2
  fix: So there are 2 · 2 · 2 · 2 = 16 subsets
  decoys:
  - So there are 4 · 4 · 4 = 64 subsets
  - So there are 2 + 2 + 2 + 2 = 8 subsets
  reference_answer: Each answer goes with every answer to the next question, so the 2s are multiplied. Four questions
    give $2^4 = 16$.
  difficulty: 2
- key: set-operations-distinguish-1
  concept: set-operations
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A film service has the set Watched and the set Liked. What does each sentence describe?
  groups:
    The intersection:
    - Films that you watched and liked
    - Liked films that you have watched
    The union:
    - Films that you watched or liked, or both
    - Films that are in at least one of the two sets
    The difference:
    - Films that you watched but did not like
  reference_answer: '"And" narrows, "or" widens, and "but not" cuts a piece off.'
  difficulty: 3
- key: set-operations-transfer-1
  concept: set-operations
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: Friends can see a post if they are in the set Close or in the set Family, but not in the set Blocked.
    Ben is in Family and in Blocked. A program calculates Close ∪ (Family \ Blocked). For whom does it go wrong?
  options:
  - text: For Ben, who can now see the post
    note: Ben is taken out of Family before the union, and he is not in Close.
  - text: For somebody in both Close and Blocked
    correct: true
  - text: For somebody in both Close and Family
    note: This person may see the post, and does.
  reference_answer: The program takes the blocked people out of Family only. It should be (Close ∪ Family) \ Blocked.
    As in arithmetic, brackets decide what comes first.
  difficulty: 4
- key: subsets-distinguish-1
  concept: subsets
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Element or subset? Look at the set $\{1, 2, 3\}$.
  groups:
    An element of it:
    - $1$
    - $3$
    A subset of it:
    - $\{1\}$
    - $\{2, 3\}$
    - $\emptyset$
    Neither:
    - $4$
    - $\{4\}$
  reference_answer: 1 is a thing in the box. $\{1\}$ is a smaller box that holds this thing.
  difficulty: 3
- key: subsets-transfer-1
  concept: subsets
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: A program tests every subset of 20 files to see which ones fill a disk best. That takes 1 second. How
    long does it take for 30 files?
  answer: 1024
  tolerance: 0
  unit: seconds
  reference_answer: 'Each further file doubles the number of subsets: $2^{10} = 1{,}024$ times as long, about 17
    minutes. For 40 files it would be 12 days.'
  difficulty: 4
---

## And, or, but not {#set-operations}
<!-- locator: Idea 1 -->
<!-- concept: set-operations -->
<!-- level: beginner -->

Ana, Ben and Cem play football. Ben, Cem and Dia play chess.

Who plays football **and** chess? Ben and Cem. Who plays football **or** chess? All four. In mathematics, "or" includes those who do both. Who plays football **but not** chess? Only Ana.

A group like this is called a **set**. For each person there is one question: in or out?

Think of a guest list. It does not matter who was written down first. And if Ben is written twice, he is still one guest. A queue is different: there the order matters, so a queue is not a set.

<!-- level: intermediate -->

A **set** is a collection of things, its **elements**. Only one question counts: is it in, or not? So $\{1, 2, 3\}$ and $\{3, 1, 2, 2\}$ are the same set.

Let $F = \{\text{Ana}, \text{Ben}, \text{Cem}\}$ play football, and $C = \{\text{Ben}, \text{Cem}, \text{Dia}\}$ play chess.

- $F \cap C$, the **intersection**: in both. Ben and Cem.
- $F \cup C$, the **union**: in at least one. All four.
- $F \setminus C$, the **difference**: in $F$ but not in $C$. Ana.

A search filter works like this. "Red **and** under 50 euros" is an intersection. Each further "and" can only shrink the result, and each "or" can only let it grow.

The picture of a guest list stops where order or repeats matter. A queue or a playlist is not a set. Step through the parts.

<!-- level: advanced -->

The operations follow the same rules as [and, or and not](concept:logical-connectives). An element is in $A \cap B$ exactly when "in $A$" **and** "in $B$" are both true. So laws of logic become laws of sets. De Morgan's law says that whatever is not in $A \cup B$ is outside $A$ *and* outside $B$.

"Not in $A$" needs a frame: not in $A$, but in what? The people of this club? All numbers? The set that you work inside is called the **universe**, and forgetting it is a common mistake in database queries.

May a set contain anything you can describe? In 1901 Bertrand Russell asked for the set of all sets that do not contain themselves. Does it contain itself? Both answers contradict themselves. Modern set theory therefore restricts how sets may be built.


## Yes or no, for each one {#subsets}
<!-- locator: Idea 2 -->
<!-- concept: subsets -->
<!-- level: beginner -->

An app can ask for three permissions: camera, microphone and location. You say yes or no to each.

How many different results are there? For the camera there are 2. For each of these there are 2 for the microphone, which makes 4. For each of these there are 2 for the location, which makes 8.

Each result picks out a part of the set of permissions. Such a part is called a **subset**. Saying no to everything counts too: this is the **empty set**. Saying yes to everything also counts.

One more permission doubles the number, because every old result now comes in two versions.

<!-- level: intermediate -->

$B$ is a **subset** of $A$, written $B \subseteq A$, if every element of $B$ is also in $A$. The **empty set** $\emptyset$ is a subset of every set, and every set is a subset of itself.

To build a subset, go through the elements and say yes or no to each. With $n$ elements that is $n$ questions with 2 answers each, so there are

$$2 \cdot 2 \cdots 2 = 2^n$$

subsets. Three permissions give $2^3 = 8$. Each new element doubles the number.

A computer can store a subset as a row of bits, 1 for yes and 0 for no: 101 means camera and location. So subsets of a set with 3 elements are the same as numbers with 3 bits.

This counts yes or no answers only. If a permission can also be "ask every time", each question has 3 answers. Step through the doubling.

<!-- level: advanced -->

The set of all subsets of $A$ is its **power set** $P(A)$. If $A$ is finite, $P(A)$ has $2^{|A|}$ elements, where $|A|$ is the number of elements of $A$.

Doubling is what makes some problems hard. "Which of these 60 items fit best into the lorry?" has $2^{60}$ possible answers, more than $10^{18}$. A program that tests a billion subsets in each second would need over 36 years. For such problems you look for something better than trying everything, such as [dynamic programming](concept:dynamic-programming).

Take care with two signs. $2 \in \{1, 2\}$ says that 2 is an element. $\{2\} \subseteq \{1, 2\}$ says that the set holding 2 is a subset. $\emptyset$ has no elements, but $\{\emptyset\}$ has one: a box that holds an empty box is not empty.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Book of Proof](https://richardhammack.github.io/BookOfProof/) by Richard Hammack, a free textbook: chapter 1, Sets.
- [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings), the readings of a course at MIT.
