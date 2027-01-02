---
slug: aie-10-budget
title: Choosing what goes in the prompt
objectives:
- Divide a context window between rules, sources and the answer
- Decide what to leave out when it doesn’t all fit
concepts:
- ai-budget
exercises:
- key: share-it-out
  concept: ai-budget
  kind: check
  dimension: application
  format: steps
  code:
  - window            8,000
  - answer            1,000
  - rules + question  1,000
  - one page            400
  solved:
  - Take off the answer and the rules first.
  - Then see how many pages fit into the rest.
  - 'Smaller case: 1,000 in all, 400 for the answer, 100 for rules. 500 remain, so two pages of 250.'
  parts:
  - kind: number
    ask: How many tokens are left for pages?
    right: 6000
    slips:
    - t: 7000
      note: That’s only without the answer. The rules and the question take up room, too.
    - t: 8000
      note: That’s the whole window.
    reply: 8,000 − 1,000 − 1,000.
  - kind: number
    ask: How many whole pages fit?
    right: 15
    slips:
    - t: 20
      note: That would be 8,000 ÷ 400. Some of it is already taken.
    reply: 6,000 ÷ 400. That’s the limit, not the goal.
  prompt: A window of 8,000 tokens. Each page of the handbook has 400.
  reference_answer: What *fits* isn’t what it *needs*. Three good pages usually do more than 15.
  difficulty: 2
- key: share-it-out-2
  concept: ai-budget
  kind: check
  dimension: application
  format: steps
  code:
  - allowed   20 kg
  - clothes    5 kg
  - laptop     3 kg
  - one book 1.5 kg
  solved:
  - Take off the answer and the rules first.
  - Then see how many pages fit into the rest.
  - 'Smaller case: 1,000 in all, 400 for the answer, 100 for rules. 500 remain, so two pages of 250.'
  parts:
  - kind: number
    ask: How many kg are left for books?
    right: 12
    slips:
    - t: 15
      note: You have to fit in the laptop, too.
    - t: 20
      note: That’s the whole suitcase.
    reply: 20 − 5 − 3.
  - kind: number
    ask: A book weighs 1.5 kg. How many fit?
    right: 8
    slips:
    - t: 13
      note: That would be for 20 kg.
    reply: 12 ÷ 1.5.
  prompt: A suitcase may weigh 20 kg. You’re flying to a conference and want to bring books home.
  reference_answer: First what you can’t do without, then the rest.
  difficulty: 2
  case_of: share-it-out
- key: keep-or-drop
  concept: ai-budget
  kind: check
  dimension: application
  format: sort
  groups:
    Goes in:
    - “Late forms cost $25”
    - '“Exception: illness, with a doctor’s note”'
    Stays out:
    - “The fee office was founded in 1972”
    - “Library fines are $1 a day”
  replies:
  - piece: '“Exception: illness, with a doctor’s note”'
    note: It changes the answer for some. So it belongs to the rule.
  - piece: “Library fines are $1 a day”
    note: 'Late, and money: it *sounds* right. But it’s about books.'
  prompt: 'The question is: “Can I hand in the fee form late?” There’s room for two pieces. Which ones go in?'
  reference_answer: The exception is easily forgotten. Without it, the answer would be wrong for somebody who’s
    ill.
  difficulty: 2
- key: keep-or-drop-2
  concept: ai-budget
  kind: check
  dimension: application
  format: sort
  groups:
    Goes in:
    - The hotel allows dogs up to 10 kg
    - Dogs must stay out of the dining room
    Stays out:
    - The hotel has a pool
    - My cousin has two dogs
  replies:
  - piece: My cousin has two dogs
    note: It’s about dogs. But it doesn’t answer anything.
  prompt: 'A friend asks: “Can I bring my dog to your wedding?” Your answer has room for two facts. Which ones go
    in?'
  reference_answer: The rule and its limit.
  difficulty: 2
  case_of: keep-or-drop
- key: budget-recall-1
  concept: ai-budget
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What shares the context window?
  reference_answer: Some models have separate limits for the answer. Look it up for yours.
  difficulty: 1
  text: Everything the model reads {{and}} everything it {{writes}}. So {{reserve}} room for the answer first.
  decoys:
  - or
  - deletes
  - print
- key: budget-recall-2
  concept: ai-budget
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: You share out a context window. Put the steps in order.
  reference_answer: The last step is the one most people do first.
  difficulty: 2
  items:
  - Look up how big the window is
  - Reserve room for the answer
  - Take off the rules and the question
  - Pick the sources that answer the question
  - Fill up with sources only if tests get better
- key: budget-apply-1
  concept: ai-budget
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A window holds 4,000 tokens. Rules 300, question 100, answer 600. Each document has 750. How many whole
    documents fit?
  reference_answer: 4,000 − 1,000 = 3,000, and 3,000 ÷ 750 = 4.
  difficulty: 2
  answer: 4
  tolerance: 0
  unit: documents
- key: budget-apply-2
  concept: ai-budget
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Front Desk’s answers stop in the middle of a sentence, but only for long chats. What’s the likely reason?
  reference_answer: The app sends the whole chat each time. At some point, it takes everything.
  difficulty: 3
  options:
  - text: The chat has used up the room
    correct: true
  - text: The model gets tired after many messages
    note: It starts fresh each time. What grows is the text.
  - text: Students ask harder questions at the end
    note: Then the answers would be worse, not cut off.
- key: budget-distinguish-1
  concept: ai-budget
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: A new model has a window of 1,000,000 tokens. “Now we can send all the documents every time!” What’s the
    best reply?
  reference_answer: Every token is paid for and read, each time. And important lines can get lost among the many
    others.
  difficulty: 3
  options:
  - text: It fits, but it costs more and can distract
    correct: true
  - text: Right, as more sources always make it better
    note: Not if they contradict each other, or only look right.
  - text: It doesn’t work, as no model reads that much
    note: It does. The question is what you get out of it.
- key: budget-transfer-1
  concept: ai-budget
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: You have five minutes to tell a lawyer about your case. You bring 300 emails. What do you do?
  reference_answer: 'The lawyer has a window, too: five minutes.'
  difficulty: 4
  options:
  - text: Pick the three that the case hangs on
    correct: true
  - text: Read out all of them as fast as you can
    note: After the twentieth, nobody’s listening.
  - text: Read out the first ones until time’s up
    note: The most important one may be number 211.
- key: budget-connect-1
  concept: ai-budget
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this plan breaks long answers. Fix it.
  reference_answer: The answer is written into the same window.
  difficulty: 3
  lines:
  - The window holds 8,000 tokens
  - Fill 7,900 with sources
  - Put the question last
  wrong: 1
  fix: Keep 1,000 free for the answer
  decoys:
  - Fill 8,000 with sources
  - Fill 7,900 with shorter sources
  replies:
  - piece: Fill 8,000 with sources
    note: Then there’s no room for anything.
  - piece: Fill 7,900 with shorter sources
    note: More of them, but just as full.
---

## It fits, and it still goes wrong {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-budget -->
<!-- short -->

The model only knows what you send. So you send everything, to be on the safe side. The whole handbook. Good idea?

<!-- figure: 1 -->

### Share it out
<!-- figure: 2 -->

<!-- task: share-it-out -->

### What goes in?
Not what’s *about the same topic*. What goes in is what would **change the answer** if it were missing. That’s often an exception.

<!-- task: keep-or-drop -->

### Tell a friend
A window is a suitcase. First what you need, then a bit of room, and the rest stays at home.

## A worked example {#full-1}
<!-- locator: Full text -->

The question: “I’m ill. Can I hand in the fee form next week?” You have 20 pages that mention fees. The window holds 4,000 tokens.

1. **Answer:** a few sentences. Reserve 500.
2. **Rules and question:** 400.
3. **That leaves** 3,100. Each page has 300, so up to 10 would fit.
4. **Which ones change the answer?** The page with the deadline, the one with the late fee, and the one with the exception for illness. Three pages, 900 tokens.

And the other 2,200? They stay free. The page “Fees for guest students” looks tempting, but it has another deadline in it. If you send it along, you’re inviting a mix-up.

## Lost in the middle {#full-2}
<!-- locator: Full text -->

Researchers hid one useful document among many others and asked a question about it. The models found it well when it was at the **beginning** or at the **end**. In the middle, they missed it more often.

Newer models are better at this. But it’s a cheap habit to put what matters at the edges: the rules at the top, the question at the bottom, and the best source close to one of them.

Whether your model has this weakness is easy to find out. Take ten questions, and put the right page first, in the middle and last. If the results differ, you know what to do.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Lost in the Middle](https://arxiv.org/abs/2307.03172) the study about documents at the beginning, middle and end.
- [Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) on using as few tokens as the task needs.
