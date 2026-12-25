---
slug: say-it-back
title: Say it back
objectives:
- Say a task back as input, output and promise
- Pick the questions whose answers change the code
concepts:
- input-output-contract
- questions-that-change-code
exercises:
- key: input-output-contract-recall-1
  concept: input-output-contract
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Which three things does a contract name?
  typed: true
  text: What goes {{in}}, what comes {{out}}, and what is {{promised}} about the input.
  decoys:
  - typed
  - printed
  accept:
  - - In
    - into it
    - into the function
  - - Out
    - out of it
    - back
  - - Promised
    - guaranteed
    - certain
    - assumed
    - known
    - 'true'
    - given
  reference_answer: Input, output, promise. With these three, two people can check that they mean the same task.
  difficulty: 1
- key: input-output-contract-recall-2
  concept: input-output-contract
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is a promise in a contract?
  options:
  - text: A fact about the input that you may rely on
    correct: true
  - text: A result that your function has to deliver
    note: That is the output. The promise is about what you are given.
  - text: A guess about the input that is probably right
    note: A guess can be wrong. A promise was given, so you can build on it.
  reference_answer: '"There are at least two scores" is a promise. You need no code for a shorter list.'
  difficulty: 1
- key: input-output-contract-apply-1
  concept: input-output-contract
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 'The contract says: input, a list of temperatures; output, the place of the first one above 30, where
    places start at 0; promise, there is one. The list is 28, 31, 35, 30. What must the function return?'
  answer: 1
  tolerance: 0
  reference_answer: 31 is the first temperature above 30. The contract asks for its place, and that is 1, because
    28 has place 0.
  difficulty: 2
- key: questions-that-change-code-recall-1
  concept: questions-that-change-code
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: When is a question worth asking?
  typed: true
  text: Ask it if two possible {{answers}} lead to two different {{programs}}.
  decoys:
  - names
  - people
  accept:
  - - Answers
    - replies
    - responses
  - - Programs
    - program
    - solutions
    - codes
    - code
    - pieces of code
    - functions
    - results
    - outputs
  reference_answer: If the code stays the same whatever the answer is, the question can wait.
  difficulty: 1
- key: questions-that-change-code-recall-2
  concept: questions-that-change-code
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: The scores are 90, 90 and 70. "Second best" can mean two numbers.
  typed: true
  text: If equal scores count once, it is {{70}}. If each score counts, it is {{90}}.
  decoys:
  - '80'
  - '2'
  reference_answer: A tiny example with two equal values shows both readings at once.
  difficulty: 1
- key: questions-that-change-code-apply-1
  concept: questions-that-change-code
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'The task: "Return the longest word in a sentence." Which question can change your code?'
  options:
  - text: Which one, if two words are equally long?
    correct: true
  - text: How long are the words in most sentences?
    note: The code compares lengths, whatever they usually are.
  - text: Is the sentence from a book or from a letter?
    note: The words are found and measured in the same way.
  reference_answer: With two equally long words, `>` keeps the first and `>=` keeps the last. So the answer decides
    one character of the code.
  difficulty: 2
- key: questions-that-change-code-connect-1
  concept: questions-that-change-code
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: 'The contract for "second best" promises at least two scores. Then Mia says: "Equal scores count once."
    Which promise do you need now?'
  options:
  - text: At least two different scores
    correct: true
  - text: At least two scores, as before
    note: 90, 90 has two scores. But counted once there is only 90, and no second best.
  - text: No two scores are equal
    note: This is more than you need. 90, 90, 70 works well, and the answer is 70.
  reference_answer: An answer can change the contract as well as the code. Say the new contract back.
  difficulty: 3
- key: input-output-contract-do-1
  concept: input-output-contract
  kind: check
  dimension: application
  format: blanks
  prompt: 'Mia: "Here are the heights of the trees in a park. Tell me where the tallest one stands. There is always
    a tallest one." Complete what Sam says back.'
  text: |-
    Input: {{a list of heights}}
    Output: {{the place of one tree}}
    Promise: {{one tree is taller than all others}}
  decoys:
  - the height of one tree
  - the list is sorted
  replies:
  - piece: the height of one tree
    gap: 2
    note: Mia asks *where* it stands. The height is what you compare, not what you return.
  - piece: the list is sorted
    gap: 3
    note: Nobody said this. Rely only on what was promised.
  - piece: the place of one tree
    gap: 1
    note: 'Read the first sentence again: what are you given?'
  - piece: a list of heights
    gap: 2
    note: That is what you get, not what you return.
  reference_answer: Heights go in, a place comes out. "Always a tallest one" rules out an empty park and two trees
    that share the top height.
  difficulty: 2
- key: input-output-contract-do-2
  concept: input-output-contract
  kind: check
  dimension: application
  format: sort
  prompt: Each line belongs to the contract of some task. Which part is it?
  groups:
    Input:
    - A list of prices in cents
    - A text and one letter
    Output:
    - The number of days above 30 degrees
    - True if a name comes twice
    Promise:
    - No price is below 0
    - The names are in alphabetical order
  replies:
  - piece: A list of prices in cents
    note: This is something you are given.
  - piece: A text and one letter
    note: An input can have two parts.
  - piece: The number of days above 30 degrees
    note: Nobody gives you this number. You have to count.
  - piece: True if a name comes twice
    note: This answers a question about the input, so it comes out.
  - piece: No price is below 0
    note: This is a fact about the prices you are given. You may rely on it.
  - piece: The names are in alphabetical order
    note: This tells you something about the names you are given.
  reference_answer: Given things go in, answers come out, and facts about the given things are promises.
  difficulty: 2
- key: input-output-contract-solve-3
  concept: input-output-contract
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The contract asks for the second best score, not for its place. All scores differ. But `second_best([70,
    90, 80])` returns `1`. Find the line and repair it.
  code: true
  lines:
  - 'def second_best(scores):'
  - '    line = sorted(scores)'
  - '    return len(line) - 2'
  wrong: 2
  fix: '    return line[-2]'
  decoys:
  - '    return line[1]'
  - '    return line[2]'
  replies:
  - piece: '    return line[1]'
    note: This is the second *lowest* score. For `[60, 70, 80, 90]` it returns `70`, but the second best is 80.
  - piece: '    return line[2]'
    note: This works only for lists of four. For `[70, 90, 80]` it returns `90`.
  reference_answer: '`len(line) - 2` is the place in the sorted list. `line[-2]` is the score that stands there.'
  difficulty: 2
- key: input-output-contract-solve-4
  concept: input-output-contract
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: A fact that is promised to you, or something that your output must fulfil?
  groups:
    Promised to you:
    - The names you get are sorted
    - The list you get is never empty
    Your output must fulfil:
    - The names you return are sorted
    - You return each name only once
  replies:
  - piece: The names you get are sorted
    note: You receive them like this, so somebody else has done the work.
  - piece: The list you get is never empty
    note: This is about what you are given.
  - piece: The names you return are sorted
    note: Sorting is your work here. Nobody has done it for you.
  - piece: You return each name only once
    note: If names come twice in the input, your code has to remove them.
  reference_answer: The same word, "sorted", can save you work or give you work. It depends on which side of the
    function it stands.
  difficulty: 3
- key: input-output-contract-solve-5
  concept: input-output-contract
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A flatmate asks: "Can you do the shopping?" Which reply says it back like a contract?'
  options:
  - text: '"I get a list and 20 euros, you get food and change."'
    correct: true
  - text: '"Sure, I will go after lunch and be back before three."'
    note: This is about when. It does not say what goes in and what comes back.
  - text: '"Shopping matters to all of us, so I will be careful."'
    note: This sounds good, but you could still come home with the wrong things.
  reference_answer: It names what goes in and what comes out. If the list is missing something, you both notice
    now.
  difficulty: 3
- key: questions-that-change-code-do-1
  concept: questions-that-change-code
  kind: check
  dimension: application
  format: sort
  prompt: The task is "Return the second best score." Which questions change the code?
  groups:
    Changes the code:
    - Do equal scores count once?
    - Return the score or its place?
    - What if there is only one score?
    Changes nothing:
    - Which subject was the test in?
    - Is 90 a good score?
    - Who typed in the scores?
  replies:
  - piece: Do equal scores count once?
    note: Try both answers on 90, 90, 70. You get two numbers.
  - piece: Return the score or its place?
    note: 80 and 2 are different outputs, so the last line differs.
  - piece: What if there is only one score?
    note: One possible answer is "return None", and that needs a line of its own.
  - piece: Which subject was the test in?
    note: Try two answers, history and maths. Does one line of code differ?
  - piece: Is 90 a good score?
    note: The code compares scores with each other. It does not need to know what is good.
  - piece: Who typed in the scores?
    note: The numbers stay the same, whoever typed them.
  reference_answer: Try two possible answers in your head. If the code stays the same, you need not ask.
  difficulty: 2
- key: questions-that-change-code-do-2
  concept: questions-that-change-code
  kind: check
  dimension: application
  format: choice
  prompt: 'Mia says: "Equal scores count once." The scores are 95, 85, 95, 60. What is the second best score?'
  options:
  - text: '85'
    correct: true
  - text: '95'
    note: This would be right if each score counted. Here, the two 95 count as one.
  - text: '60'
    note: After counting equal scores once, 95, 85 and 60 are left. Which is second from the top?
  reference_answer: Counted once, the scores are 95, 85 and 60. The second best is 85.
  difficulty: 2
- key: questions-that-change-code-do-3
  concept: questions-that-change-code
  kind: check
  dimension: application
  format: blanks
  prompt: Equal scores count once, so `second_best([90, 90, 70])` must return `70`. There are at least two different
    scores. Complete the code.
  code: true
  text: |-
    def second_best(scores):
        line = {{sorted}}({{set}}(scores))
        return line[{{-2}}]
  decoys:
  - list
  - '2'
  replies:
  - piece: list
    gap: 2
    note: '`list` keeps equal scores. For `[90, 90, 70]` the function then returns `90`.'
  - piece: '2'
    gap: 3
    note: Two scores are left, at places 0 and 1. For `[90, 90, 70]`, place 2 gives an `IndexError`.
  reference_answer: '`set` keeps each score once, `sorted` puts the largest last, and `[-2]` is second from the
    end.'
  difficulty: 2
- key: questions-that-change-code-solve-4
  concept: questions-that-change-code
  kind: end_check
  stage: distinguish
  dimension: application
  format: sort
  prompt: The task is again "Return the second best score." Ask Mia, or decide yourself?
  groups:
    Ask Mia:
    - Do equal scores count once?
    - May the order of your list change?
    Decide yourself:
    - Do I use a loop or `sorted`?
    - What do I call my variables?
  replies:
  - piece: Do equal scores count once?
    note: Only Mia knows which result is wanted.
  - piece: May the order of your list change?
    note: It is Mia's list. Perhaps it is needed again in the old order.
  - piece: Do I use a loop or `sorted`?
    note: Both return the same score. How you get there is your plan.
  - piece: What do I call my variables?
    note: Good names matter, but choosing them is your part.
  reference_answer: Ask about what is wanted. Decide how to do it, and say your reason.
  difficulty: 3
- key: questions-that-change-code-solve-5
  concept: questions-that-change-code
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'You set the lock of a door. The note says: "Lock it at 12." Which question do you have to ask?'
  options:
  - text: Noon or midnight?
    correct: true
  - text: Who wrote the note?
    note: Whoever wrote it, you still do not know which time to set.
  - text: Is the lock a good one?
    note: Useful to know, but the time you set stays the same.
  reference_answer: The two answers lead to two different settings. That is the same test as for code.
  difficulty: 3
---

## Three lines before any code {#input-output-contract}
<!-- locator: Idea 1 -->
<!-- concept: input-output-contract -->
<!-- level: beginner -->

Mia says: "Return the second best score."

Sam does not start yet. Sam says it back: "I get a list of scores. I return one score, the second best. There are always at least two."

Mia nods. Now both know that they mean the same thing.

A good waiter does this too: "One soup, no onions, and a tea?" It takes a moment, and it saves a wrong dinner.

What Sam said has three parts: what goes **in**, what comes **out**, and what is **promised** about the input. Together they are the **contract** of the function.

<!-- level: intermediate -->

Mia: "Return the second best score." Sam says it back in three parts:

- **Input:** a list of whole numbers, in any order.
- **Output:** one number, the second best score.
- **Promise:** there are at least two scores.

The **contract** of a function says what goes in, what comes out, and what is promised about the input.

Take 70, 90, 80. The output is 80, and not 2, the place where 80 stands.

A promise is about the *input*, and you may rely on it. What your *output* must be like is your job.

A waiter also repeats an order before the kitchen starts. The picture stops at the table: a guest sees a wrong dish at once. Wrong code often looks right.

<!-- level: advanced -->

What if the promise is broken, and a list with one score comes in? The contract says nothing about that case, so any result is allowed, even a crash. In a real program you would often check the input anyway and stop with a clear message. In a round, ask which one is wanted.

Three details are easy to forget:

- **Return or print?** A function that prints 80 returns `None`.
- **May I change the list?** `scores.sort()` changes the caller's list. `sorted(scores)` makes a new one.
- **Which numbers?** Whole numbers, or 7.5 as well? Below 0?

The formal words are **precondition** for the promise about the input, and **postcondition** for what is true of the output.


## One question, two programs {#questions-that-change-code}
<!-- locator: Idea 2 -->
<!-- concept: questions-that-change-code -->
<!-- level: beginner -->

The scores are 90, 90 and 70. What is the second best?

One person says 90: two people have 90, so the second one is 90 too. Another says 70: the best score is 90, and the next one below it is 70.

Both are right. So Sam has to ask, because the two answers need different code.

"Which subject was the test in?" is a friendly question. But the code stays the same, whatever Mia says.

In a shop they ask: "Is it a gift?" The answer changes how they wrap. They do not ask what you had for breakfast.

<!-- level: intermediate -->

Take 90, 90, 70. If each score counts, the second best is 90. If equal scores count once, it is 70. Two programs:

```python
sorted(scores)[-2]
sorted(set(scores))[-2]
```

`sorted` puts the largest last, so `[-2]` is the second from the end. `set` keeps equal scores once.

A question is worth asking if **two possible answers lead to two different programs**. "Which subject was the test in?" changes nothing. "Do I use a loop?" is yours to decide.

Ask with a small example: "For 90, 90, 70, do you want 90 or 70?" Mia can answer in one word.

In a shop, the answer to "Is it a gift?" changes the wrapping. But the shop asks everybody the same question. You must find a new one for each task.

<!-- level: advanced -->

Where do such questions hide? Look at these places in the task:

- **Equal values:** do they count once or each time?
- **Nothing found:** return `None`, 0 or an empty list?
- **Edges:** "from 3 to 7" can mean four steps or five numbers.
- **Several right answers:** any of them, or the first?

An answer can also change the contract. If equal scores count once, then for 90, 90 the second program stops with an `IndexError`. "At least two scores" is no longer enough.

And if nobody can answer? Choose a reading that fits the given example, and say it: "I take equal scores as one. Stop me if that is wrong."


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Designing functions](https://www.composingprograms.com/pages/14-designing-functions.html), in Composing Programs by John DeNero.
- [Precondition](https://en.wikipedia.org/wiki/Precondition), on Wikipedia: the formal word for a promise about the input.
- [Ranking](https://en.wikipedia.org/wiki/Ranking), on Wikipedia: several ways to count equal scores.
- The lesson "Leading an open question" in [System Design Interview](/pathways/system-design-interview) asks questions that change a whole system.
