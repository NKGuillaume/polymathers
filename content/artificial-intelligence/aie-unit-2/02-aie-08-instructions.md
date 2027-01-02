---
slug: aie-08-instructions
title: Instructions, task, rules and format
objectives:
- Write a job, rules and a format that two readers would follow alike
- Find rules that contradict each other
concepts:
- ai-instructions
exercises:
- key: job-rule-format
  concept: ai-instructions
  kind: check
  dimension: application
  format: sort
  groups:
    Job:
    - Answer questions from new students
    Rule:
    - Never name another student
    - Use only the attached notice
    Format:
    - At most three sentences
  replies:
  - piece: Use only the attached notice
    note: 'It doesn’t say what to write, but what’s forbidden: everything else.'
  - piece: At most three sentences
    note: You could count that without understanding the text.
  prompt: Which part of the instruction is it?
  reference_answer: The job says what. The rules say where the limits are. The format says what it looks like.
  difficulty: 2
- key: job-rule-format-2
  concept: ai-instructions
  kind: check
  dimension: application
  format: sort
  groups:
    Job:
    - A cake for a birthday party
    Rule:
    - No nuts in it
    - Don’t use any alcohol
    Format:
    - Round, 26 cm, with 8 candles
  replies:
  - piece: No nuts in it
    note: That’s a limit. It counts for any cake, round or not.
  prompt: You order a cake. Which part of the order is it?
  reference_answer: The baker needs all three.
  difficulty: 2
  case_of: job-rule-format
- key: find-the-clash
  concept: ai-instructions
  kind: check
  dimension: application
  format: steps
  code:
  - 1 Answer in one sentence
  - 2 Use only the notice
  - 3 Explain every step
  solved:
  - Read the rules in pairs. Can you follow both at once?
  - Say which one wins, or tell apart when each one counts.
  parts:
  - kind: line
    ask: Which rule can’t be followed together with rule 1?
    right: 3
    miss: Try to obey both at once.
    reply: One sentence, and every step? That only works if there’s just one step.
  - kind: choice
    ask: How do you repair it?
    right:
    - “One sentence. Steps only if they ask how”
    wrong:
    - t: “One sentence, and do explain every step”
      note: That’s the same clash, in one line.
    - t: “Please follow all of the rules carefully”
      note: You can’t follow two rules carefully that exclude each other.
    reply: Now each rule has its own case.
  prompt: Front Desk’s answers are sometimes short and sometimes very long. These are its rules.
  reference_answer: The model wasn’t moody. It picked one rule each time.
  difficulty: 2
- key: find-the-clash-2
  concept: ai-instructions
  kind: check
  dimension: application
  format: steps
  code:
  - 1 Seat every guest at once
  - 2 Let guests wait at the door
  - 3 Bring water first
  solved:
  - Read the rules in pairs. Can you follow both at once?
  - Say which one wins, or tell apart when each one counts.
  parts:
  - kind: line
    ask: Which rule can’t be followed together with rule 1?
    right: 2
    miss: Try to obey both at once.
    reply: A guest who waits at the door can’t sit at once *and* wait.
  - kind: choice
    ask: How do you repair it?
    right:
    - “Seat guests at once. If it’s full, they wait”
    wrong:
    - t: “Seat guests at once, and let them wait”
      note: Still both at the same time.
    - t: “Be friendly, whatever you do with guests”
      note: Nice. But where do they go?
    reply: The second rule now has a condition.
  prompt: A new waiter gets these rules and keeps hesitating.
  reference_answer: A rule without a condition counts always. Two of these can collide.
  difficulty: 2
  case_of: find-the-clash
- key: instr-recall-1
  concept: ai-instructions
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: You improve an instruction. Put the steps in order.
  reference_answer: One line at a time. Otherwise you don’t know which one helped.
  difficulty: 2
  items:
  - Say what the text is for and who reads it
  - Add the limits
  - Describe what the answer looks like
  - Try it on a few real questions
  - Change one line and try again
- key: instr-recall-2
  concept: ai-instructions
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: 'The three parts of an instruction:'
  reference_answer: If one is missing, the model fills it in.
  difficulty: 1
  text: The {{job}} says what to do and for whom. The {{rules}} set limits. The {{format}} says what the answer
    looks like.
  decoys:
  - model
  - score
  - source
- key: instr-apply-1
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “Don’t write too much.” The answers still vary from 1 to 9 sentences. What’s the best change?
  reference_answer: Say what you want, rather than what you don’t want. And make it countable.
  difficulty: 2
  options:
  - text: “Write two or three sentences.”
    correct: true
  - text: “Really don’t write too much!”
    note: Louder, but still no number.
  - text: “Write the way you’d like to read it.”
    note: Now it’s about its taste instead of yours.
- key: instr-apply-2
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A rule says: “Never say ‘I’m not sure’.” What will you get?'
  reference_answer: Every rule has a side effect. Think of the case in which it really isn’t sure.
  difficulty: 3
  options:
  - text: Guesses that sound certain
    correct: true
  - text: Answers that are checked more carefully
    note: The rule forbids the *words*. It doesn’t supply any knowledge.
  - text: Fewer answers, as it stays silent
    note: It has to write something. Silence isn’t on offer.
- key: instr-distinguish-1
  concept: ai-instructions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “Answer in JSON.” “Answer only from the notice.” Both are in the prompt. Which of them can a small program
    check completely?
  reference_answer: Format is easy to check. For content, you need the source next to it.
  difficulty: 3
  options:
  - text: Only the JSON one
    correct: true
  - text: Only the one about the notice
    note: For that, it would have to understand both texts.
  - text: Both, as they’re written equally clearly
    note: Clear for a reader, yes. For a program, only the form is easy.
- key: instr-transfer-1
  concept: ai-instructions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'A town puts up a sign: “Park considerately.” Cars are still in front of the fire station. What should
    the sign say?'
  reference_answer: 'A clear rule and the reason for it. A reason helps models, too: they can apply it to cases
    you didn’t think of.'
  difficulty: 4
  options:
  - text: “No parking here. Fire trucks turn here.”
    correct: true
  - text: “Park very considerately. Thank you!”
    note: Everyone thinks that they already do.
  - text: “Parking rules apply. See town website.”
    note: Nobody reads that at the wheel.
- key: instr-connect-1
  concept: ai-instructions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of this prompt makes the others useless. Fix it.
  reference_answer: “Always” is a dangerous word. It also counts when the notice has no date.
  difficulty: 3
  lines:
  - Use only the notice
  - If it isn’t there, say what’s missing
  - Always give a date
  wrong: 2
  fix: Give a date if the notice has one
  decoys:
  - Always give a likely date
  - Always give two dates
  replies:
  - piece: Always give a likely date
    note: Then it guesses, as before.
  - piece: Always give two dates
    note: One of them is made up for sure.
- key: instr-apply-3
  concept: ai-instructions
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: A prompt has 4 rules. You want to check each pair for a clash. How many pairs are there?
  reference_answer: 3 + 2 + 1. With 10 rules, it’s already 45. So keep the list short.
  difficulty: 3
  answer: 6
  tolerance: 0
  unit: pairs
---

## “Something nice” {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: ai-instructions -->
<!-- short -->

Front Desk is supposed to remind students of a deadline. You tell it so. And you get a poem.

<!-- figure: 1 -->

### One part after the other
<!-- figure: 2 -->

<!-- task: job-rule-format -->

### Two rules, one answer
A prompt grows. Someone adds a rule on Monday, someone else on Friday. At some point, two of them can’t be followed **at the same time**. The model doesn’t complain. It picks one.

<!-- task: find-the-clash -->

### Tell a friend
Would a new colleague know what to do after reading it? If they’d have to ask, write the answer to their question into the prompt.

## A worked example {#full-1}
<!-- locator: Full text -->

First try: “You’re a helpful assistant. Answer questions about fees.”

A student asks: “Can I pay later?” The answer is a friendly page about fees in general. Now improve it, one line at a time:

1. **Job:** “You answer new students who have a question about the fee form. They read it on a phone.” The answer gets shorter and simpler.
2. **Rule:** “Use only the notice below. If it doesn’t answer the question, say so and name the fee office.” Now it no longer invents a way to pay later.
3. **Format:** “First the answer in one sentence. Then the next step.” Now all answers look alike.

Three lines. Each one cured something that you *saw*. Rules against problems that nobody has seen only make the prompt longer.

## Say why {#full-2}
<!-- locator: Full text -->

“Never use abbreviations” is a rule. “Never use abbreviations, because many readers are new here and don’t know them” is a rule **with a reason**.

The second one does more. It also covers “See the bursar”, which isn’t an abbreviation but just as unclear to a newcomer. Without the reason, the model couldn’t know that.

Shouting doesn’t help much. “IMPORTANT! NEVER EVER!” in every second line makes everything equally important, so nothing is. Use it once, if at all, for the rule that matters most.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct) has many examples of vague and clear instructions.
