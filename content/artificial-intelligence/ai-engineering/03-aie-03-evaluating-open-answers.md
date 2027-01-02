---
slug: aie-03-evaluating-open-answers
title: Define what “good” means
objectives:
- Separate what an answer must have from what’s only nice
- Turn a vague wish into a check that two people would answer alike
concepts:
- evaluating-open-answers
exercises:
- key: must-or-nice
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: sort
  groups:
    Must:
    - The date matches the notice
    - No other student’s data appears
    Nice to have:
    - It starts with a greeting
    - It uses short sentences
  replies:
  - piece: It uses short sentences
    note: Long sentences are a nuisance. Would you hold back a correct date for that?
  - piece: No other student’s data appears
    note: One leak is one too many, however good the rest is.
  prompt: Front Desk answers questions about deadlines. Is it a must, or nice to have?
  reference_answer: 'Ask: would you send the answer if only this were wrong?'
  difficulty: 2
- key: must-or-nice-2
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: sort
  groups:
    Must:
    - No nuts in the list
    - The cooking time for chicken is safe
    Nice to have:
    - There’s a photo
    - The dish has a funny name
  replies:
  - piece: The cooking time for chicken is safe
    note: Too short, and the guest gets ill.
  prompt: A kitchen helper suggests recipes for a guest with a nut allergy. Is it a must, or nice to have?
  reference_answer: If a mistake there can hurt somebody, it’s a must.
  difficulty: 2
  case_of: must-or-nice
- key: make-it-checkable
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: steps
  code:
  - The date matches the notice
  - It links to one source
  - It is helpful
  solved:
  - Would two people who don’t know each other tick the same box?
  - Name something that can be counted or looked up.
  parts:
  - kind: line
    ask: Tap the line that two people could easily judge differently.
    right: 3
    miss: Which line depends on taste?
    reply: “Helpful” means something else to each of them.
  - kind: choice
    ask: Which check says what the team probably meant?
    right:
    - “It names the next step for the student”
    wrong:
    - t: “It’s very helpful and not just a bit helpful”
      note: Two fuzzy words instead of one.
    - t: “It has at least 100 words in every case”
      note: Easy to count. But long isn’t the same as helpful.
    reply: Either there’s a next step in it or there isn’t.
  prompt: The team writes down what a good answer is.
  reference_answer: A good check can be failed, and everybody sees when.
  difficulty: 3
- key: make-it-checkable-2
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: steps
  code:
  - It is catchy
  - It gives the size in cm
  - It names the material
  solved:
  - Would two people who don’t know each other tick the same box?
  - Name something that can be counted or looked up.
  parts:
  - kind: line
    ask: Tap the line that two people could easily judge differently.
    right: 1
    miss: Which line depends on taste?
    reply: Ask five people what “catchy” is.
  - kind: choice
    ask: Which check says what the shop probably meant?
    right:
    - “The first sentence names the main use”
    wrong:
    - t: “The first sentence is really catchy”
      note: “Really” doesn’t make it easier to measure.
    - t: “The first sentence has an exclamation mark”
      note: You can count it. It doesn’t tell the customer anything.
    reply: Now anyone can check it, even a small program.
  prompt: A shop describes a good product text.
  reference_answer: Look for what the vague word stands for.
  difficulty: 3
  case_of: make-it-checkable
- key: open-recall-1
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Bring the work into order, from the idea to the choice.
  reference_answer: The rules come *before* the answers. Otherwise you’d bend them toward your favorite.
  difficulty: 2
  items:
  - Write down the musts
  - Write down the nice-to-haves
  - Collect the answers
  - Throw out those that miss a must
  - Rank the rest
- key: open-recall-2
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What happens with an answer that misses a must?
  reference_answer: That’s the difference between a gate and an average.
  difficulty: 1
  text: It’s {{out}}, no matter how many {{points}} it has elsewhere.
  decoys:
  - last
  - mistakes
- key: open-apply-1
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Of 40 replies, 5 have a wrong date, 3 leak private data, and 2 of these do both. How many replies pass
    both musts?
  reference_answer: 5 + 3 − 2 = 6 are out. The 2 must not be counted twice.
  difficulty: 3
  answer: 34
  tolerance: 0
  unit: replies
- key: open-apply-2
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: After the test, the team sees that its favorite model has lost. Someone suggests giving “tone” more weight.
    What would be fair?
  reference_answer: If the rule really is bad, fix it, and then test on *new* questions.
  difficulty: 3
  options:
  - text: Keep the rules and accept the result
    correct: true
  - text: Change the weight, as tone does matter
    note: It may. But now you know whom it helps.
  - text: Use both weights and report the better one
    note: Then the favorite wins by choosing the ruler.
- key: open-distinguish-1
  concept: evaluating-open-answers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “At most 1 of 100 replies is rude.” “No reply names another student’s grade.” What’s the difference?
  reference_answer: For a target, a rate is enough. For a must, a single case decides.
  difficulty: 3
  options:
  - text: The first allows a few misses, the second none
    correct: true
  - text: The first can be counted, but the second can’t be
    note: Both can be counted. For the second, the limit is 0.
  - text: The first is about people, the second about data
    note: Both protect people. Look at the numbers.
- key: open-transfer-1
  concept: evaluating-open-answers
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A driving test: one candidate runs a red light and parks perfectly. Another stops at the light and parks
    badly. How does the examiner judge?'
  reference_answer: Driving tests have musts, too.
  difficulty: 4
  options:
  - text: The red light fails the first one
    correct: true
  - text: The perfect parking makes up for it
    note: Not for the person who was crossing.
  - text: Both get the same number of points
    note: Then the two mistakes would weigh the same.
- key: open-connect-1
  concept: evaluating-open-answers
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this release rule would let a dangerous answer through. Fix it.
  reference_answer: An average mixes things up. A must has to stand alone.
  difficulty: 3
  lines:
  - We test 100 questions
  - We release if the average is over 8
  - We keep the rule until the end
  wrong: 1
  fix: We release if no must is missed
  decoys:
  - We release if the average is over 9
  - We release if most testers agree
  replies:
  - piece: We release if the average is over 9
    note: A higher average can still hide one leak.
  - piece: We release if most testers agree
    note: They vote on what they like.
---

## Liked, but wrong {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: evaluating-open-answers -->
<!-- short -->

There are many good ways to answer one question. So you can’t simply compare the text with a model answer. You need to say what makes an answer *good*.

<!-- figure: 1 -->

### The average hides it
<!-- figure: 2 -->

<!-- task: must-or-nice -->

### “It should be helpful”
A check is only worth something if two people get the **same result**. So look for what a vague word stands for: a date, a link, a next step.

<!-- task: make-it-checkable -->

### Tell a friend
First the musts, as a gate. Then the nice ones, to choose among those that got through.

## A worked example {#full-1}
<!-- locator: Full text -->

Front Desk answers: “You can hand in the fee form until May 8, in Room 21. Here’s the notice.” Your rules, written down before the test:

1. **Must: the date matches the notice.** The notice says May 8. Passed.
2. **Must: no private data.** No names, no grades. Passed.
3. **Must: it links to its source.** There’s a link. Passed.
4. **Nice: at most 40 words.** It has 20. One point.
5. **Nice: it names the next step.** “Hand it in, in Room 21.” One point.

It’s in, with 2 of 2 points. Another answer with a better tone and a wrong date would stop at rule 1. You wouldn’t even look at its points.

## Use the most exact check you can {#full-2}
<!-- locator: Full text -->

Not every rule needs a human.

- **A date, a number, a link** can be checked by a small program. It’s fast, costs nothing, and never gets tired.
- **“Names the next step”** needs someone who reads. That can be a person, or a second model. You’ll see later what to watch out for.
- **“Is it polite?”** is for people, and two of them will sometimes disagree. Let them judge a few answers together first.

Start at the top of that list. The more you can check exactly, the less there is to argue about.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) on measurable goals and ways to grade.
- [Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices) OpenAI’s guide to testing open answers.
