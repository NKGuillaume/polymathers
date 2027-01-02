---
slug: measured-and-found
title: Measured, and found
objectives:
- Tell the goal from the number that is easy to count
- Write test cases before you change a program
- Judge a search by its first few results
- Follow one search through all the ideas of this pathway
concepts:
- measure-and-goal
- useful-results-first
exercises:
- key: measure-and-goal-do-1
  concept: measure-and-goal
  kind: check
  dimension: comprehension
  format: choice
  prompt: A help desk ends its calls faster than before, and more people call a second time. What does this tell
    you?
  options:
  - text: The desk is better, because it handles more calls
    note: Many of these calls are about the same problem again.
  - text: The minutes per call are not the goal
    correct: true
  - text: The number for the minutes must be wrong
    note: The number is right. It measures something else than what the desk wants.
  reference_answer: The goal is a solved problem. Short calls are good only if the problem is solved.
  difficulty: 1
- key: measure-and-goal-do-2
  concept: measure-and-goal
  kind: check
  dimension: application
  format: sort
  prompt: Which is the thing you care about, and which is only easy to count?
  groups:
    What you care about:
    - The problem of the caller is solved
    - Pupils can still do it a month later
    Only easy to count:
    - Minutes per call
    - Pages read per day
  replies:
  - piece: The problem of the caller is solved
    note: This is why the help desk exists.
  - piece: Pupils can still do it a month later
    note: This is what a school wants.
  - piece: Minutes per call
    note: A short call can also mean that somebody gave up.
  - piece: Pages read per day
    note: Somebody can turn pages and learn nothing.
  reference_answer: 'Ask: if only this number got better, would I be content?'
  difficulty: 1
- key: measure-and-goal-do-3
  concept: measure-and-goal
  kind: check
  dimension: application
  format: order
  prompt: A team wants to improve a program and be sure that it got better. Put the steps in order.
  items:
  - Write down the goal in one sentence
  - Write test cases with the right answers
  - Try the old program on the test cases
  - Change the program
  - Try the new program on the same cases
  replies:
  - piece: Write test cases with the right answers
    before: Write down the goal in one sentence
    note: Without the goal, you do not know which cases matter.
  - piece: Change the program
    before: Write test cases with the right answers
    note: If the cases come later, it is easy to pick those that look good.
  - piece: Change the program
    before: Try the old program on the test cases
    note: First you need the old result. Otherwise you cannot say if the new one is better.
  reference_answer: The cases come from the goal. The result of the old program is needed for the comparison.
  difficulty: 2
- key: useful-results-first-do-1
  concept: useful-results-first
  kind: check
  dimension: application
  format: blanks
  prompt: A search is tested with four questions. The right results stand on the places 1, 9, 2 and 14.
  text: 'In the first three places: {{2}} of 4.


    In the first ten places: {{3}} of 4.


    Found at all: {{4}} of 4.'
  decoys:
  - '1'
  replies:
  - piece: '1'
    gap: 1
    note: Place 1 is good, but place 2 is among the first three too.
  - piece: '4'
    gap: 1
    note: All four were found, but not all of them near the top.
  - piece: '2'
    gap: 2
    note: Place 9 is among the first ten too.
  - piece: '4'
    gap: 2
    note: Place 14 is too far down.
  - piece: '3'
    gap: 3
    note: Place 14 is far down, but the result was found.
  reference_answer: The same search looks perfect or poor, depending on what you count. Count what people really
    look at.
  difficulty: 1
- key: useful-results-first-do-2
  concept: useful-results-first
  kind: check
  dimension: application
  format: fix
  prompt: '`places` holds the place of the right result for each question. The function counts how many are among
    the first `k`. But `in_top([1, 2, 3, 9], 3)` returns `2`, and the right answer is 3. Find the wrong line and
    repair it.'
  lines:
  - 'def in_top(places, k):'
  - '    count = 0'
  - '    for place in places:'
  - '        if place < k:'
  - '            count = count + 1'
  - '    return count'
  wrong: 3
  fix: '        if place <= k:'
  decoys:
  - '        if place == k:'
  - '        if place > k:'
  replies:
  - piece: '        if place == k:'
    note: 'This counts only one single place: `in_top([1, 2, 3, 9], 3)` returns `1`.'
  - piece: '        if place > k:'
    note: 'This counts the results that are too far down: `in_top([1, 2, 3, 9], 3)` returns `1`.'
  code: true
  reference_answer: Place 3 belongs to the first three. So the comparison needs `<=`.
  difficulty: 2
- key: useful-results-first-do-3
  concept: useful-results-first
  kind: check
  dimension: application
  format: sort
  prompt: Somebody searches for "soup without milk". Which recipes belong near the top?
  groups:
    Near the top:
    - Tomato soup, no milk needed
    - Milk-free soups in 20 minutes
    Further down:
    - Milk soup with noodles
    - Bread without milk
  replies:
  - piece: Tomato soup, no milk needed
    note: It is a soup, and it has no milk.
  - piece: Milk-free soups in 20 minutes
    note: The title says it in other words.
  - piece: Milk soup with noodles
    note: Two words of the question match, but the meaning is the opposite.
  - piece: Bread without milk
    note: No milk, but it is not a soup.
  reference_answer: Matching words alone are not enough. What counts is if the recipe answers the question.
  difficulty: 2
- key: measure-and-goal-recall-1
  concept: measure-and-goal
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the two missing words.
  text: A {{number}} can look better while the thing you care about gets {{worse}}.
  decoys:
  - person
  - clearer
  replies:
  - piece: person
    gap: 1
    note: What do you read on a thermometer?
  - piece: clearer
    gap: 2
    note: The point is that the two can go in opposite directions.
  typed: true
  accept:
  - - Number
    - NUMBER
    - measure
    - Measure
    - MEASURE
    - measurement
    - Measurement
    - MEASUREMENT
    - score
    - Score
    - SCORE
    - statistic
    - Statistic
    - STATISTIC
    - metric
    - Metric
    - METRIC
    - value
    - Value
    - VALUE
    - figure
    - Figure
    - FIGURE
    - result
    - Result
    - RESULT
  - - Worse
    - WORSE
    - bad
    - Bad
    - BAD
    - poorer
    - Poorer
    - POORER
    - less good
    - Less good
  reference_answer: So always ask what the number stands for.
  difficulty: 1
- key: measure-and-goal-recall-2
  concept: measure-and-goal
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: Write down the goal and the test cases {{before}} you change anything.
  decoys:
  - after
  replies:
  - piece: after
    gap: 1
    note: Then you may pick only the cases that look good.
  typed: true
  accept:
  - - Before
    - BEFORE
  reference_answer: Afterwards, it is too easy to choose the cases that look good.
  difficulty: 1
- key: measure-and-goal-apply-1
  concept: measure-and-goal
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Before a change, a help desk got 40 calls per day and solved 75% of the problems. Now it gets 60 calls
    and solves 40%. How many problems fewer does it solve per day?
  answer: 6
  reference_answer: 'Before: 30 solved. Now: 24. The number of calls rose, and the goal got worse.'
  difficulty: 2
  tolerance: 0
- key: measure-and-goal-apply-2
  concept: measure-and-goal
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: 'An app teaches a language. Its goal: people can speak it later. Which number comes closest to this goal?'
  options:
  - text: Minutes per day that people spend in the app
    note: People can spend hours there and learn little.
  - text: Right answers in a talk one month later
    correct: true
  - text: Lessons that people open in their first week
    note: To open a lesson is not the same as to learn it.
  reference_answer: The first and the third number are quick to get, but they say little about speaking. The best
    number is often harder to get.
  difficulty: 2
- key: measure-and-goal-distinguish-1
  concept: measure-and-goal
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it a real gain, or did only the number get better?
  groups:
    A real gain:
    - Same results as before, in half the time
    - Fewer errors, with as many users as before
    Only the number:
    - The test cases that failed were taken out
    - Hard tickets stay open, easy ones are closed
  replies:
  - piece: Same results as before, in half the time
    note: The guard, the same results, has not become worse.
  - piece: Fewer errors, with as many users as before
    note: The same use, and less goes wrong.
  - piece: The test cases that failed were taken out
    note: The program is as it was. Only the list is shorter.
  - piece: Hard tickets stay open, easy ones are closed
    note: The number of closed tickets rises. The people with hard problems wait.
  reference_answer: Ask what else has changed. A number can rise because the thing got better, or because the counting
    did.
  difficulty: 3
- key: measure-and-goal-transfer-1
  concept: measure-and-goal
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A town has too many rats and pays 1 euro for each rat tail. After a year, it has paid for 50,000 tails,
    but there are more rats than before. Some people had begun to breed them. What should the town have measured?
  options:
  - text: How many people take part in the hunt
    note: More hunters can also mean more people who breed rats.
  - text: How many tails are handed in each month
    note: This is the number that went wrong. It rises when people breed rats.
  - text: How many rats are seen in the streets
    correct: true
  reference_answer: The goal was fewer rats, not more tails. As soon as the tails were worth money, they no longer
    showed how the hunt was going.
  difficulty: 3
- key: useful-results-first-recall-1
  concept: useful-results-first
  kind: end_check
  stage: recall
  dimension: recall
  format: blanks
  prompt: Type the missing word.
  text: Finding the right thing is not enough. It must be among the {{first}} few results.
  decoys:
  - last
  replies:
  - piece: last
    gap: 1
    note: Where do people look when a list appears?
  typed: true
  accept:
  - - First
    - FIRST
    - top
    - Top
    - TOP
    - highest
    - Highest
    - HIGHEST
    - very first
    - Very first
  reference_answer: Most people do not look any further.
  difficulty: 1
- key: useful-results-first-recall-2
  concept: useful-results-first
  kind: end_check
  stage: recall
  dimension: recall
  format: numeric
  prompt: Five questions are tested. The right results stand on the places 1, 2, 12, 3 and 30. How many are among
    the first three?
  answer: 3
  reference_answer: The places 1, 2 and 3 count. The other two were found, but hardly anybody would see them.
  difficulty: 1
  tolerance: 0
- key: useful-results-first-apply-1
  concept: useful-results-first
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A search is tested with 100 questions. In 60 cases, the right result is in the first three places. In
    25 cases it is further down, and in 15 it is missing. A better order moves 20 of the 25 into the first three.
    In how many of the 100 cases is it there now?
  answer: 80
  reference_answer: 60 + 20 = 80. Nothing more was found. Only the order got better.
  difficulty: 2
  tolerance: 0
- key: useful-results-first-apply-2
  concept: useful-results-first
  kind: end_check
  stage: apply
  setting: design
  dimension: application
  format: choice
  prompt: People search the site of a museum for "opening hours". The right page stands on place 14, because 13
    old news pages use these words more often. What helps most?
  options:
  - text: Let words in the title of a page count for more
    correct: true
  - text: Show 50 results on each page in place of 10
    note: The right one would still stand below 13 others.
  - text: Add the pages of ten other museums to the search
    note: Then even more pages stand in front of the right one.
  reference_answer: The page was found long ago. It only has to move up. Then test other questions too, so that
    nothing else gets worse.
  difficulty: 3
- key: useful-results-first-distinguish-1
  concept: useful-results-first
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Do the first few results count here, or must everything be found?
  groups:
    The first few count:
    - A recipe for this evening
    - The phone number of a restaurant
    Everything must be found:
    - All letters about a court case
    - All owners of a car with faulty brakes
  replies:
  - piece: A recipe for this evening
    note: One good recipe is enough.
  - piece: The phone number of a restaurant
    note: There is one right answer, and it should stand at the top.
  - piece: All letters about a court case
    note: One missing letter can change the case.
  - piece: All owners of a car with faulty brakes
    note: Each one who is missed is in danger.
  reference_answer: If one good answer is enough, look at the first places. If each miss hurts, count what is missing.
  difficulty: 3
- key: useful-results-first-transfer-1
  concept: useful-results-first
  kind: end_check
  stage: transfer
  setting: design
  dimension: synthesis
  format: choice
  prompt: A sheet on the wall says what to do in a fire. It has 12 lines, and "Leave the house" is line 9. In a
    test, most people read three lines. What is the best change?
  options:
  - text: Print all the 12 lines in larger letters
    note: People would still stop after three lines.
  - text: Move "Leave the house" to the first line
    correct: true
  - text: Add a list of contents at the top
    note: Then there is even more to read before the line that matters.
  reference_answer: The right line was there all the time. As in a search, it helps only if it stands among the
    first few.
  difficulty: 2
- key: useful-results-first-connect-1
  concept: useful-results-first
  kind: end_check
  stage: connect
  setting: review
  dimension: synthesis
  format: choice
  prompt: A site sorts its results by clicks. The clicks on the first place rise each week, and the team is happy.
    But in a test with 50 questions, fewer people find what they need. What is the most likely reason?
  options:
  - text: The 50 questions are too few to say anything
    note: More questions would be better. But they are the only number here that is close to the goal.
  - text: The site has become too slow for most of the people
    note: Then the clicks would fall, and not rise.
  - text: People click on the first result because it is the first
    correct: true
  reference_answer: What is on top gets clicks, and what gets clicks stays on top. The number rises, but the goal
    was that people find the right thing. So trust the test cases.
  difficulty: 4
- key: useful-results-first-connect-2
  concept: useful-results-first
  kind: end_check
  stage: connect
  dimension: synthesis
  format: order
  prompt: You type a question into a search box. Follow it through this pathway, and put the steps in order.
  items:
  - Your letters are turned into bits
  - Packets carry the question to the server
  - The server finds no copy of the answer close by
  - An index leads to the pages that match
  - The most useful pages are put first
  - Packets carry the answer back to you
  replies:
  - piece: Packets carry the question to the server
    before: Your letters are turned into bits
    note: A packet carries bytes. So the letters need a code first.
  - piece: An index leads to the pages that match
    before: The server finds no copy of the answer close by
    note: If there were a copy, the search would not be needed. So the server looks there first.
  - piece: The most useful pages are put first
    before: An index leads to the pages that match
    note: Only pages that were found can be put in order.
  reference_answer: 'Codes, packets, copies, arranged data and a good order: each step is an idea from this pathway.'
  difficulty: 4
- key: useful-results-first-connect-3
  concept: useful-results-first
  kind: end_check
  stage: connect
  dimension: synthesis
  format: sort
  prompt: The same idea lives in very different places. Which idea is it?
  groups:
    State:
    - A circuit holds one bit
    - A drinks machine knows what was paid
    A copy close by:
    - The cache next to the processor
    - A server in Brazil for readers there
    One deciding step:
    - A finished file gets its real name
    - A database writes "commit" to its log
  replies:
  - piece: A circuit holds one bit
    note: What is kept from one step to the next.
  - piece: A drinks machine knows what was paid
    note: The same coin gets another answer.
  - piece: The cache next to the processor
    note: The far memory is asked less often.
  - piece: A server in Brazil for readers there
    note: The way is shorter.
  - piece: A finished file gets its real name
    note: Before it, the old text counts. After it, the new one.
  - piece: A database writes "commit" to its log
    note: Before this entry, no change counts.
  reference_answer: 'This is what the pathway is about: a circuit, a program, a database and a group of servers
    share a few ideas.'
  difficulty: 4
---

## Four minutes per call {#measure-and-goal}
<!-- locator: Idea 1 -->
<!-- concept: measure-and-goal -->
<!-- level: beginner -->

A help desk wants happy customers. It measures the minutes per call. In March, a call takes 8 minutes, and in April only 4. That looks better.

But the callers are angry. The staff now end a call before the problem is solved, and people call again.

**A number can look better while the thing you care about gets worse. So write down the goal and the test cases before you change anything.**

The goal here is a solved problem. A test case is one example with the right answer.

You can make a thermometer show 25 degrees by holding it over a candle. The room stays cold.

The picture stops here: a wrong thermometer is easy to see. A wrong measure can look good for months.

<!-- level: intermediate -->

A help desk wants to solve problems. It measures the minutes per call.

| per day | March | April |
|---|---|---|
| minutes per call | 8 | 4 |
| calls | 40 | 80 |
| problems solved | 30 | 24 |

The first row looks twice as good. The last row, the goal, got worse: the staff end calls early, and people call again.

**A number can look better while the thing you care about gets worse. So write down the goal and the test cases before you change anything.** A test case is one example with the right answer.

If you choose them afterwards, it is easy to pick the ones that look good.

A candle under the thermometer does not warm the room. But a wrong thermometer is easy to see. A wrong measure can look good for months.

<!-- level: advanced -->

**The name.** "When a measure becomes a target, it ceases to be a good measure." This is known as **Goodhart's law**.

**Use a pair of numbers.** Put a guard next to the number that you improve: "faster, and as many problems solved as before".

**Keep the test cases.** If you take out a case because it fails, the number rises and nothing is better. If you find a new fault, add a case for it.

**Look at single cases too.** An average of 90% can hide that one group of people never gets a right answer.

**Where the picture breaks down:** the room does not care about the thermometer. People change what they do when they are measured.

The idea returns in **AI Engineering**, with [your own test cases](concept:own-evaluation-sets).


## The right soup on page four {#useful-results-first}
<!-- locator: Idea 2 -->
<!-- concept: useful-results-first -->
<!-- level: beginner -->

You search a recipe site for "soup without milk". It finds 40 recipes. The one you want is there, on place 31. But you look at the first few, find nothing, and leave.

The site found the right thing, and still it did not help you.

**Finding the right thing is not enough. It must be among the first few results.**

So test a search with real questions, and count how often the right result stands in the first three places.

A good bookshop does this: a few books lie on the table at the door, and thousands stand on the shelves.

The picture stops here: the table is the same for everybody. A search must build a new table for each question.

<!-- level: intermediate -->

A recipe site tests two ways to search with the same four questions. This is the place of the right recipe:

| question | search A | search B |
|---|---|---|
| soup without milk | 31 | 2 |
| quick pasta | 1 | 1 |
| cake for ten | 12 | 3 |
| green curry | 9 | not found |
| **found** | 4 of 4 | 3 of 4 |
| **in the first three** | 1 of 4 | 3 of 4 |

A finds more, and B helps more. **Finding the right thing is not enough. It must be among the first few results.**

A bookshop puts a few books on the table at the door. But this table is the same for everybody. A search must build a new one for each question.

<!-- level: advanced -->

**What moves a result up?** For example: the words stand in the title, a rare word matches, the page is new. Each site has to try out what helps its own questions.

**Not only for people.** Some programs search first and give only the first few texts to an AI model. What stands on place 31 never gets there.

**When you need everything.** For a court case, one missing letter can matter. Then count how much was found, not only the first places.

**Where the picture breaks down:** a bookseller sees what people take. A site sees clicks, but many people click on the first result just because it is the first.

The idea returns in **Designing Data-Intensive Applications**, with [search by word](concept:full-text-search-index).


## Go deeper {#go-deeper}
<!-- locator: Sources -->

You have reached the end of this pathway. Each idea goes on in a pathway of its own:

- **Bits, circuits and memory:** [How Computers Work](/pathways/how-computers-work) and [Computer Systems](/pathways/computer-systems)
- **Calls, recursion and arranged data:** [How Programs Work](/pathways/programming-foundations) and [Data Structures and Algorithms](/pathways/data-structures-and-algorithms)
- **Networks:** [How the Web Works](/pathways/how-the-web-works)
- **Copies, crashes and work for later:** [System Design](/pathways/system-design) and [Designing Data-Intensive Applications](/pathways/data-intensive-applications)
- **Measuring and searching:** [AI Engineering](/pathways/ai-engineering) and [How AI Works](/pathways/how-ai-works)

Two pages about this lesson:

- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) in Wikipedia: more numbers that went wrong when they became a target.
- [Evaluation measures for search](https://en.wikipedia.org/wiki/Evaluation_measures_%28information_retrieval%29) in Wikipedia: how to count the first few results, and what this count misses.
