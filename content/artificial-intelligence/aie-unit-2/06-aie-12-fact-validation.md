---
slug: aie-12-fact-validation
title: Right format, wrong value
objectives:
- Compare a value with its source, not only with its format
- Find checks that need no second model
concepts:
- ai-fact-validation
exercises:
- key: same-row
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: steps
  code:
  - hall   price   until
  - A      30      10
  - B      20      9
  solved:
  - Find the row that the question is about. Then compare.
  - 'Look at each value: which row is it from?'
  parts:
  - kind: number
    ask: What should the price be?
    right: 20
    slips:
    - t: 30
      note: That’s the row for Hall A.
    - t: 9
      note: That’s the closing time.
    reply: The row for Hall B says 20.
  - kind: choice
    ask: Which check would have caught it?
    right:
    - Look up Hall B and compare both values
    wrong:
    - t: Check that the price is between 0 and 100
      note: 30 is in there, too.
    - t: Check that 30 is somewhere in the table
      note: It is. In the wrong row.
    reply: The closing time was right, by the way. So check *each* value.
  prompt: 'A student asks about the gym in Hall B. Front Desk saves: price 30, open until 9.'
  reference_answer: Search by what the student asked for. Then compare the rest.
  difficulty: 2
- key: same-row-2
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: steps
  code:
  - to     time    platform
  - Nice   1:40    4
  - Lyon   2:15    7
  solved:
  - Find the row that the question is about. Then compare.
  - 'Look at each value: which row is it from?'
  parts:
  - kind: number
    ask: What should the platform be?
    right: 7
    slips:
    - t: 4
      note: That’s where the train to Nice leaves.
    - t: 2
      note: That’s from the time.
    reply: The row for Lyon says 7.
  - kind: choice
    ask: Which check would have caught it?
    right:
    - Look up Lyon and compare both values
    wrong:
    - t: Check that there is a platform 4
      note: There is. Your train isn’t there.
    - t: Check that the time is in the timetable
      note: The time is right. The platform isn’t.
    reply: Row first, value second.
  prompt: 'You order a train ticket to Lyon. The ticket says: 2:15 pm, platform 4.'
  reference_answer: Two values from two rows make a ticket to nowhere.
  difficulty: 2
  case_of: same-row
- key: kind-of-check
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: sort
  groups:
    Format:
    - The price is a number
    - The date has a month and a day
    Common sense:
    - The end isn’t before the start
    - The price isn’t negative
    The source:
    - The price is the one in the table
  replies:
  - piece: The end isn’t before the start
    note: You don’t need the notice for that, only the two values.
  - piece: The date has a month and a day
    note: That’s about how it’s written.
  prompt: What does each check test?
  reference_answer: Common sense needs no source, and it catches a lot. But 30 instead of 20 makes sense, too.
  difficulty: 3
- key: kind-of-check-2
  concept: ai-fact-validation
  kind: check
  dimension: application
  format: sort
  groups:
    Format:
    - Each line has a price
    Common sense:
    - The sum adds up
    - No water for $90
    The source:
    - You did order the soup
    - The soup costs what the menu says
  replies:
  - piece: The sum adds up
    note: You can work that out from the bill alone, without the menu.
  prompt: You get the bill in a restaurant. What does each check test?
  reference_answer: A bill can add up perfectly and still be for the next table.
  difficulty: 3
  case_of: kind-of-check
- key: fact-recall-1
  concept: ai-fact-validation
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What does a fact check compare?
  reference_answer: “It’s in there somewhere” isn’t enough.
  difficulty: 1
  text: Each {{value}} with its {{source}}, in the {{row}} that the question is about.
  decoys:
  - model
  - length
  - color
- key: fact-recall-2
  concept: ai-fact-validation
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: 'The notice says: fall fee 200, spring fee 180. A reply says: “The fall fee is 180.” What’s true of it?'
  reference_answer: 180 is a sensible fee. Only the row gives it away.
  difficulty: 2
  groups:
    'True':
    - The format is fine
    - 180 is in the notice
    Not true:
    - 180 is the fall fee
    - The common-sense check catches it
  replies:
  - piece: The common-sense check catches it
    note: What’s strange about 180? Nothing.
- key: fact-apply-1
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A record says: “from May 10 to May 3”. You don’t have the source. What can you do?'
  reference_answer: Without a source, you can find *that* something’s wrong. Not what would be right.
  difficulty: 2
  options:
  - text: Reject it, as the end is before the start
    correct: true
  - text: Accept it, as both are correct dates
    note: Each of them, yes. Not together.
  - text: Swap the two dates, as that’s what was meant
    note: Maybe. Or the month is wrong. You don’t know.
- key: fact-apply-2
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: 100 records. 94 have the right format. Of these, 88 match the source. How many would a format check alone
    wrongly let through?
  reference_answer: 94 − 88. They look perfect.
  difficulty: 2
  answer: 6
  tolerance: 0
  unit: records
- key: fact-apply-3
  concept: ai-fact-validation
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'You ask the same model: “Is your answer right?” It says: “Yes, I’ve checked it.” What’s that worth?'
  reference_answer: '“Checked” is a word. “Row fall: Oct 9” is something you can follow.'
  difficulty: 3
  options:
  - text: Little, unless it shows the row
    correct: true
  - text: A lot, as it has looked at it twice
    note: Did it? You only see a sentence that says so.
  - text: Nothing, as models can’t check anything
    note: With the source in front of it, it can find mistakes. But you want to *see* it.
- key: fact-distinguish-1
  concept: ai-fact-validation
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: 'The reply says “$20”. The table says “20.00 USD”. An exact comparison says: different. What do you do?'
  reference_answer: 'Same meaning, different spelling: make them alike, *then* be strict.'
  difficulty: 3
  options:
  - text: Turn both into a number first, then compare
    correct: true
  - text: Accept anything that looks similar enough
    note: “\$20” and “\$200” look similar, too.
  - text: Count it as a mistake, as they’re different
    note: The price is right. You’d be rejecting good answers.
- key: fact-transfer-1
  concept: ai-fact-validation
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A nurse reads out: “Bell, 50 mg.” The colleague looks at the list and says: “50 mg is on it.” What’s
    missing?'
  reference_answer: The right dose for the wrong person has a perfect format, too.
  difficulty: 4
  options:
  - text: Whether 50 mg is in the row for Bell
    correct: true
  - text: Whether 50 mg is a dose that exists
    note: It does. It’s on the list.
  - text: Whether the nurse spoke clearly enough
    note: 50 mg was understood. But for whom?
- key: fact-connect-1
  concept: ai-fact-validation
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this check lets mix-ups through. Fix it.
  reference_answer: “In the notice” is too big. “In that row” is exact.
  difficulty: 3
  lines:
  - Look up the term that was asked for
  - Check that the date is in the notice
  - Reject the record if it differs
  wrong: 1
  fix: Check the date in that term’s row
  decoys:
  - Check that the date is this year
  - Check that the date has a month
  replies:
  - piece: Check that the date is this year
    note: Both dates are this year.
  - piece: Check that the date has a month
    note: That’s about the format.
---

## Perfect, and wrong {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-fact-validation -->
<!-- short -->

The reply is JSON. All the names are there, all kinds of values are right. The program saves it. Two months later, a student is standing in front of a closed door.

<!-- figure: 1 -->

### Which check finds it?
<!-- figure: 2 -->

<!-- task: same-row -->

### Three kinds of checks
The **format** you know. **Common sense** compares values with each other: the end can’t be before the start. The **source** is the only one that knows what’s true.

<!-- task: kind-of-check -->

### Tell a friend
Don’t ask: “Is this value in the source?” Ask: “Is it in the source *for this question*?”

## A worked example {#full-1}
<!-- locator: Full text -->

Front Desk reads a notice: “Housing form: first-year students May 8, all others June 1. Late fee $25.” A second-year student asks. It saves: form “housing”, year 2, due May 8, late fee 25.

1. **Format:** text, number, date, number. Passed.
2. **Common sense:** the date is in the future, and the fee isn’t negative. Passed.
3. **Source:** form, housing. Right. Late fee, 25. Right. And due? For *year 2*, the notice says June 1. Failed.

The program doesn’t save it. It writes down: “due: saved May 8, source June 1 (all others)”. Whoever reads that knows at once what went wrong. “Validation failed” wouldn’t have helped anyone.

## If there’s no table {#full-2}
<!-- locator: Full text -->

Often, the source is running text, not a table. Then it helps to let the model **quote the sentence** it took the value from: due May 8, quote “first-year students May 8”.

A small program can check whether this quote really is in the notice, word for word. That rules out invented quotes. It doesn’t rule out the *wrong* quote, like the one above. But now a human can see it in two seconds: the quote says “first-year”, and the student is in year 2.

So each step makes the next one cheaper. The program checks what can be checked exactly, and people look only at what’s left.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) on quotes as a way to check answers.
