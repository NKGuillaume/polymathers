---
slug: text-you-can-check
title: Text you can check
objectives:
- Turn a model's reply into data that a program can trust
- Pick the most exact check that a quality allows
concepts:
- structured-model-output
- evaluating-open-answers
exercises:
- key: structured-model-output-recall-1
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What can constrained decoding guarantee?
  options:
  - text: That the reply has the right shape
    correct: true
  - text: That the values in the reply are true
    note: A well-formed reply can hold a false value.
  - text: That the reply is the best one possible
    note: It only removes tokens that break the format.
  reference_answer: It limits the format. The content must be checked in other ways.
  difficulty: 1
- key: structured-model-output-recall-2
  concept: structured-model-output
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: How does constrained decoding work?
  options:
  - text: Tokens that break the format are ruled out as it writes
    correct: true
  - text: A second program repairs the finished text
    note: That is repair afterwards. Here the reply is limited while it is written.
  - text: The model is trained again for each format
    note: The weights do not change at all.
  reference_answer: The choice is limited at each step, before a token is drawn.
  difficulty: 1
- key: structured-model-output-apply-1
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A form asks for a customer's phone number, and the field is required. Many letters contain no number,
    yet the field is always filled. What is the best change?
  options:
  - text: Allow `null` for "not stated"
    correct: true
  - text: Raise the temperature so that the numbers vary
    note: Then you would get more varied inventions.
  - text: Ask for the number in capital letters
    note: The number would still have to come from somewhere.
  reference_answer: A required field with no way out invites an invention.
  difficulty: 2
- key: evaluating-open-answers-recall-1
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What is the best way to test code written by a model?
  options:
  - text: Run it against a set of tests that you trust
    correct: true
  - text: Compare its words with a model solution
    note: Two correct programs may share few words.
  - text: Ask whether the code looks professional
    note: Good looks and correct results are different things.
  reference_answer: Whether it works can be checked directly, so check just that.
  difficulty: 1
- key: evaluating-open-answers-recall-2
  concept: evaluating-open-answers
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why is word overlap with a reference a rough measure?
  options:
  - text: A small change of words can reverse the meaning
    correct: true
  - text: Computers cannot count shared words reliably
    note: Counting is easy. The trouble is what the count means.
  - text: It only works when both texts are very long
    note: Length is not the problem.
  reference_answer: One "not" changes hardly any words and everything else.
  difficulty: 1
- key: evaluating-open-answers-apply-1
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: You test 200 replies. 180 are valid JSON, and 153 of these contain the right value. What percentage of
    all replies can your program use?
  answer: 76.5
  tolerance: 0.05
  unit: '%'
  reference_answer: $153 / 200 = 76.5\%$. The invalid replies count as failures too.
  difficulty: 2
- key: structured-model-output-connect-1
  concept: structured-model-output
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why does structured output make evaluation easier?
  options:
  - text: Each field can get its own exact check
    correct: true
  - text: Valid output no longer needs to be evaluated
    note: The form can be perfect and the content wrong.
  - text: The model makes no more mistakes in the values
    note: A format limits the shape, not the errors.
  reference_answer: A date in a named field can be compared exactly. A date inside a letter must be found first.
  difficulty: 3
- key: structured-model-output-do-1
  concept: structured-model-output
  kind: check
  dimension: application
  format: order
  prompt: A program needs an order from a customer's letter. Put the steps in order.
  items:
  - Ask the model for JSON with named fields
  - Parse the reply into a dictionary
  - Check that each field has the right type and range
  - Save the order in the database
  reference_answer: Nothing reaches the database before it has been checked.
  difficulty: 2
- key: structured-model-output-do-2
  concept: structured-model-output
  kind: check
  dimension: application
  format: blanks
  prompt: 'Read a reply such as {"count": 3}. The count must be a whole number of at least 1.'
  code: true
  text: |-
    import json
    def read_order(reply):
        order = json.{{loads}}(reply)
        if type(order.get("count")) is not {{int}}: raise ValueError("type")
        if order["count"] {{<}} 1: raise ValueError("range")
        return order
  decoys:
  - dumps
  - str
  - '>'
  reference_answer: Parse, check the type, check the range. Only then is the value safe to use.
  difficulty: 2
- key: structured-model-output-solve-3
  concept: structured-model-output
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The caller must never get an invalid reply, and the function must always come to an end. An empty object
    is not valid. Find the wrong line and fix it.
  code: true
  lines:
  - 'def ask_until_valid(model, is_valid, prompt, tries=3):'
  - '    for n in range(tries):'
  - '        reply = model(prompt)'
  - '        if is_valid(reply): return reply'
  - '    return reply'
  wrong: 4
  fix: '    raise ValueError("no valid reply")'
  decoys:
  - '    return "{}"'
  - '    return ask_until_valid(model, is_valid, prompt, tries)'
  reference_answer: After the last try, an honest error is better than bad data. Calling itself again might never
    stop.
  difficulty: 3
- key: evaluating-open-answers-do-1
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: sort
  prompt: How can it be checked?
  groups:
    By a simple program:
    - Does the code pass its tests?
    - Is the reply valid JSON?
    - Is the total equal to 412?
    By judgement:
    - Is the tone kind enough?
    - Does the summary keep the main point?
  reference_answer: Use exact checks wherever they exist. They are cheap, and they do not change their mind.
  difficulty: 2
- key: evaluating-open-answers-do-2
  concept: evaluating-open-answers
  kind: check
  dimension: application
  format: blanks
  prompt: Tidy up an answer before you compare it. The last line must print True.
  code: true
  text: |-
    def tidy(text):
        return text.strip().{{lower}}().rstrip({{"."}})
    print(tidy(" Paris. ") == {{"paris"}})
  decoys:
  - upper
  - '"Paris"'
  - '","'
  reference_answer: Without tidying, a right answer would fail because of a space, a capital or a full stop.
  difficulty: 2
- key: evaluating-open-answers-solve-3
  concept: evaluating-open-answers
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: 50 replies were tested. A program can only use a reply that is valid and right. Find the wrong line and
    fix it.
  lines:
  - 'Valid JSON: 40 of 50 replies, which is 80%.'
  - Of the valid ones, 30 hold the right value.
  - 'Usable replies: 30 of 40, which is 75%.'
  - So the format costs 20 points, and wrong values cost another 20.
  wrong: 2
  fix: 'Usable replies: 30 of 50, which is 60%.'
  decoys:
  - 'Usable replies: 40 of 50, which is 80%.'
  - 'Usable replies: 10 of 50, which is 20%.'
  reference_answer: Divide by all the replies, as an unreadable one is a failure too.
  difficulty: 2
- key: structured-model-output-distinguish-1
  concept: structured-model-output
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Constrained decoding forces each reply to be exactly this: a JSON object with a text field "name" and a whole
    number field "age", both required, and nothing else. No range is set for age, and no reply is cut off. Which faults
    can still happen?'
  groups:
    The format rules it out:
    - A friendly sentence follows the object
    - The age field is missing
    - The age is the word "forty"
    It can still happen:
    - The age is 340
    - The name is that of another person
  replies:
  - piece: A friendly sentence follows the object
    note: Nothing but the object is allowed, so these tokens get probability zero.
  - piece: The age field is missing
    note: Both fields are required, so the object cannot be closed without it.
  - piece: The age is the word "forty"
    note: The field takes a whole number, not text.
  - piece: The age is 340
    note: It is a whole number, and no range was set.
  - piece: The name is that of another person
    note: Any text fits the field, right or wrong.
  reference_answer: A format limit decides the shape of the reply. Whether the values are true or sensible needs its
    own check.
  difficulty: 3
- key: structured-model-output-transfer-1
  concept: structured-model-output
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: 'A hotel reads booking letters. The model replies with JSON, and "nights" is null when the letter does not
    say. Then the function must return None, so that the guest gets asked. For {"nights": null} it now does something
    else. Find the wrong line and fix it.'
  code: true
  lines:
  - import json
  - 'def read_nights(reply):'
  - '    n = json.loads(reply)["nights"]'
  - '    if n is None:'
  - '        return 1'
  - '    return int(n)'
  wrong: 4
  fix: '        return None'
  decoys:
  - '        return 0'
  - '        return int(n)'
  replies:
  - piece: '        return 0'
    note: The guest did not ask for zero nights. The caller would not know that the value is missing.
  - piece: '        return int(n)'
    note: n is None here, and int(None) raises a TypeError.
  reference_answer: null means "not stated". Pass that on as it is, and do not fill in a value that nobody wrote.
  difficulty: 3
- key: evaluating-open-answers-distinguish-1
  concept: evaluating-open-answers
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: The reference answer is "The shop opens at nine." A reply is right only if it gives the same opening time.
    Shared words do not count. Sort the replies.
  groups:
    Right:
    - We unlock the doors at 9 a.m.
    - From 9 in the morning you can come in
    Wrong:
    - The shop opens at ten
    - The shop closes at nine
    - The shop does not open at nine
  replies:
  - piece: We unlock the doors at 9 a.m.
    note: Other words, same opening time.
  - piece: From 9 in the morning you can come in
    note: It shares few words, but the time is the same.
  - piece: The shop opens at ten
    note: Nearly the same words, but another time.
  - piece: The shop closes at nine
    note: One word differs, and it is about closing.
  - piece: The shop does not open at nine
    note: It holds the reference words and says the opposite.
  reference_answer: Overlap with a reference and being right are different things. A reply can share most words and be
    wrong, or few and be right.
  difficulty: 3
- key: evaluating-open-answers-transfer-1
  concept: evaluating-open-answers
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: Before using an automatic score for poems, two teachers each mark the same 40 poems as "good" or "not good".
    Both say "good" for 22 poems and both say "not good" for 10. On the rest they differ. On what percentage of the poems
    do they agree?
  answer: 80
  tolerance: 0
  unit: '%'
  reference_answer: (22 + 10) / 40 = 80%. An automatic score should not be trusted more than the people agree with each
    other.
  difficulty: 3
---

## Fill in the form, please {#structured-model-output}
<!-- locator: Idea 1 -->
<!-- concept: structured-model-output -->
<!-- level: beginner -->

Ask a friend by letter when they will arrive. You may get two pages about the weather, with "around six, I think" near the end. A person can find that. A machine that opens the garage door cannot.

So send a form instead: "Day: ... Hour: ...". Now you know where to look.

A model likes to write letters. If a program has to read the reply, ask for a form.

Then check it. Is each box filled in? Is the hour a number? A neat form may still hold a wrong hour.

<!-- level: intermediate -->

A program needs a fixed format, often **JSON** with named fields. There are three levels of help:

1. **Ask** for the format in the prompt, with an example. This often works, but not always.
2. **Validate**: parse the reply, check fields, types and ranges, and try again a limited number of times.
3. **Constrain**: at each step, tokens that would break the format get probability zero. This is called constrained or guided decoding.

Constrained decoding can guarantee the *shape*, as long as the reply is not cut off by a length limit. No method guarantees the *content*. The reply `{"age": 340}` is perfect JSON.

<!-- level: advanced -->

A strict format can also do harm. If a field is required and the text does not contain the answer, the model is pushed to invent one. So allow a value such as `null` for "not stated", and check how often it is used.

There is some evidence that tight formats can lower quality on tasks that need reasoning, though results differ between models and tests. A common remedy is to let the model work freely first and to fill in the form in a second step.

Retries need a limit. A prompt that fails nine times out of ten is a broken prompt, and hiding it behind retries only makes it slow and expensive.


## Many right answers {#evaluating-open-answers}
<!-- locator: Idea 2 -->
<!-- concept: evaluating-open-answers -->
<!-- level: beginner -->

Marking a sum is easy: 12 is right, or it is not. Marking a story is hard, because a thousand different stories could be good.

So a good teacher uses a list. Is it about the topic? Is it under one page? Is there an ending? Is it a pleasure to read?

Some of these can be checked by counting. For others, somebody has to read and judge.

Do the same with a model's answers. Split "good" into small questions. Use a simple check wherever one will do, and keep judgement for the rest.

<!-- level: intermediate -->

Choose the most exact check that the quality allows:

- **Does it work?** Run the code against tests, or the query against a database.
- **Exact match**, after tidying up case, spaces and full stops. It suits names, numbers and labels.
- **Similarity** to a reference answer, by shared words or by embeddings. It is cheap, but rough.
- **Judgement** against a written rubric, by people or by another model.

Report each criterion on its own, for instance "valid format 98%, supported by the source 91%, polite 99%". One total score hides which part is failing. And decide what is *good enough* before you look at the results.

<!-- level: advanced -->

Similarity to a reference is a weak stand-in for quality. "The bridge is safe" and "The bridge is not safe" share nearly all their words. A correct answer in other words may score badly.

Checks can also be gamed. If length is rewarded, answers grow longer. This is Goodhart's law: a measure that becomes a target stops being a good measure.

Even people disagree. If two careful raters agree on only 80% of cases, the rubric is vague or the task is a matter of taste, and no automatic score should be trusted beyond that. Measure the agreement between people first.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapters 2 and 3, on structured outputs and on evaluation methods.
- [Efficient Guided Generation for Large Language Models](https://arxiv.org/abs/2307.09702), Willard and Louf (2023): how to allow only tokens that fit a format.
- [JSON Schema reference](https://json-schema.org/understanding-json-schema/): a common way to describe the shape of data.
