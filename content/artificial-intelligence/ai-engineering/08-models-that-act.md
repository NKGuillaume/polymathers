---
slug: models-that-act
title: Models that act
objectives:
- Trace the loop of an agent, and see where errors add up
- Set limits that hold even when the model is wrong
concepts:
- tool-using-agents
- agent-permissions
exercises:
- key: tool-using-agents-recall-1
  concept: tool-using-agents
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Who runs a tool in an agent?
  options:
  - text: The program that surrounds the model
    correct: true
  - text: The model itself, within its weights
    note: The model only writes a request, which is text.
  - text: The user, by typing in each command
    note: Then there would be no need for an agent.
  reference_answer: That is the place where requests can be checked.
  difficulty: 1
- key: tool-using-agents-recall-2
  concept: tool-using-agents
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Why does an agent need a step limit?
  options:
  - text: It may repeat itself without end
    correct: true
  - text: Tools stop working after some calls
    note: Tools do not wear out. The loop is the problem.
  - text: A model can count only small numbers
    note: The limit is counted by the program, not the model.
  reference_answer: A limit turns an endless loop into a visible failure.
  difficulty: 1
- key: tool-using-agents-apply-1
  concept: tool-using-agents
  kind: end_check
  stage: apply
  dimension: application
  format: numeric
  prompt: Each step of an agent succeeds with probability 0.9, independently of the others, and nothing is repaired.
    What is the chance in per cent that all 5 steps succeed? Round to a whole number.
  answer: 59
  tolerance: 0.5
  unit: '%'
  reference_answer: $0.9^5 \approx 0.59$. Good steps do not guarantee a good chain.
  difficulty: 2
- key: agent-permissions-recall-1
  concept: agent-permissions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Where should an agent's limits be enforced?
  options:
  - text: In the program that runs the tools
    correct: true
  - text: In a stern sentence in the prompt
    note: The model can misread it or be talked out of it.
  - text: In the final answer to the user
    note: By then the action has already happened.
  reference_answer: Code outside the model holds, even when the model is wrong.
  difficulty: 1
- key: agent-permissions-recall-2
  concept: agent-permissions
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: Which action most needs a person's approval?
  options:
  - text: Sending a payment
    correct: true
  - text: Reading a public web page
    note: It changes nothing, though its text should not be trusted.
  - text: Adding up a list of numbers
    note: This is harmless and easy to repeat.
  reference_answer: It costs money and is hard to take back.
  difficulty: 1
- key: agent-permissions-apply-1
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: An agent asks for approval 60 times a day. After a week, a clerk approves everything unread, and a harmful
    request slips through. What is the best repair?
  options:
  - text: Ask only for actions with serious effects
    correct: true
  - text: Ask for approval twice each time
    note: Twice as many clicks, and still nobody reads.
  - text: Drop approval, since it did not help
    note: It failed because there was too much of it.
  reference_answer: Attention is limited. Spend it where it matters.
  difficulty: 2
- key: tool-using-agents-connect-1
  concept: tool-using-agents
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: An agent is 98% reliable at each step, and a task takes 30 steps. What does this mean for its permissions?
  options:
  - text: Expect some failures, so make its actions reversible
    correct: true
  - text: 98% is high enough to do without any limits
    note: $0.98^{30} \approx 0.55$, so nearly half of the runs contain an error.
  - text: Give it more tools, so that it needs less care
    note: More tools mean more ways to go wrong.
  reference_answer: In long chains, some error is normal. The design must make it harmless.
  difficulty: 3
- key: tool-using-agents-do-1
  concept: tool-using-agents
  kind: check
  dimension: application
  format: order
  prompt: One round of an agent. Put the steps in order.
  items:
  - The model reads the goal and the history
  - The model writes a request for a tool
  - The program checks the request and runs the tool
  - The program adds the result to the history
  reference_answer: Then the next round begins, and the model can see the result.
  difficulty: 2
- key: tool-using-agents-do-2
  concept: tool-using-agents
  kind: check
  dimension: application
  format: sort
  prompt: Who does it?
  groups:
    The model:
    - Chooses the next tool
    - Fills in the arguments
    The program:
    - Runs the tool
    - Counts the steps and stops at the limit
  reference_answer: The model proposes, and the program carries out. That is why limits belong in the program.
  difficulty: 2
- key: tool-using-agents-solve-3
  concept: tool-using-agents
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: The agent forgets its goal after the first tool call. Find the line that causes this, and fix it.
  code: true
  lines:
  - 'def run(model, tools, goal, limit=5):'
  - '    history = [goal]'
  - '    for step in range(limit):'
  - '        name, value = model(history)'
  - '        if name == "finish": return value'
  - '        result = tools[name](value)'
  - '        history = [result]'
  - '    return "stopped at the limit"'
  wrong: 6
  fix: '        history.append(result)'
  decoys:
  - '        history.append(value)'
  - '        goal = result'
  reference_answer: The history must grow. The model remembers nothing between calls except what is in its input.
  difficulty: 3
- key: agent-permissions-do-1
  concept: agent-permissions
  kind: check
  dimension: application
  format: sort
  prompt: Which kind of excess is it?
  groups:
    Too much functionality:
    - A helper that only reads mail also has a tool to delete it
    Too many permissions:
    - It reads one person's files with an account that opens everybody's
    Too much autonomy:
    - It transfers money without asking anybody
  reference_answer: 'Three questions: which tools, which access, and how much alone?'
  difficulty: 2
- key: agent-permissions-do-2
  concept: agent-permissions
  kind: check
  dimension: application
  format: blanks
  prompt: Limits for an assistant that sums up a user's e-mails and drafts replies.
  text: Its mail tool is {{read-only}}. It works with the rights of the {{current user}}. Before a reply goes out,
    a person gives {{approval}}.
  decoys:
  - administrator
  - write-enabled
  - an apology
  reference_answer: It can still do its whole job. Only the harm that it could do has shrunk.
  difficulty: 2
- key: agent-permissions-solve-3
  concept: agent-permissions
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: Tools named in risky need a yes from approve(). All others run freely. Find the wrong line and fix it.
  code: true
  lines:
  - 'def act(name, value, tools, risky, approve):'
  - '    if name not in tools: return "unknown tool"'
  - '    if name in risky and approve(name, value): return "refused"'
  - '    return tools[name](value)'
  wrong: 2
  fix: '    if name in risky and not approve(name, value): return "refused"'
  decoys:
  - '    if name in risky: return "refused"'
  - '    if name not in risky and not approve(name, value): return "refused"'
  reference_answer: Refuse only if the tool is risky and nobody said yes. The wrong version refuses just what was
    approved.
  difficulty: 3
- key: tool-using-agents-distinguish-1
  concept: tool-using-agents
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Which jobs are best done by a fixed sequence in ordinary code, and which need an agent, where the model picks
    each next step?
  groups:
    Fixed sequence:
    - 'Each night: total the sales, mail the sum'
    - Shrink every new photo to 800 pixels wide
    Agent:
    - Find why a build fails, clue by clue
    - Trace a lost parcel through any leads
  replies:
  - piece: 'Each night: total the sales, mail the sum'
    note: The same two steps every time.
  - piece: Shrink every new photo to 800 pixels wide
    note: One known step for each photo.
  - piece: Find why a build fails, clue by clue
    note: What to open next depends on the last error.
  - piece: Trace a lost parcel through any leads
    note: Each reply decides whom to ask next.
  reference_answer: If the steps are known in advance, write them as code. Use an agent when the next step depends on
    what was just found.
  difficulty: 3
- key: tool-using-agents-transfer-1
  concept: tool-using-agents
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: An agent books a trip in 5 steps. Each try of a step succeeds with probability 0.9, independently. A check
    now spots every failed try, and the step is tried once more. What is the chance in per cent that all 5 steps succeed?
    Round to a whole number.
  answer: 95
  tolerance: 0.5
  unit: '%'
  reference_answer: 'A step fails only if both tries fail: 0.1 x 0.1 = 0.01. Then 0.99^5 is about 0.95, far better than
    0.59 without the check.'
  difficulty: 3
- key: agent-permissions-distinguish-1
  concept: agent-permissions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: fix
  prompt: A school plans three remedies for its assistant. One remedy does not remove its problem. Find that line and
    fix it.
  lines:
  - 'Extra delete tool: offer a read tool only.'
  - 'Opens every file: a teacher approves reads.'
  - 'Mails parents alone: a teacher approves.'
  wrong: 1
  fix: 'Opens every file: use the asker''s rights.'
  decoys:
  - 'Opens every file: tell it to open few.'
  - 'Opens every file: log each file it opens.'
  replies:
  - piece: 'Opens every file: tell it to open few.'
    note: The account can still open everything. A prompt is not a limit.
  - piece: 'Opens every file: log each file it opens.'
    note: A log shows the harm afterwards. It does not prevent it.
  reference_answer: Too many permissions are cured by narrower access. Approval is the cure for too much autonomy.
  difficulty: 3
- key: agent-permissions-transfer-1
  concept: agent-permissions
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: fix
  prompt: A shop's agent may call pay() again after a timeout. Order "A7" for 500 cents must be paid only once, even
    when pay() is called twice for it. Find the wrong line and fix it.
  code: true
  lines:
  - 'def pay(bank, paid, order, cents):'
  - '    if order in paid:'
  - '        return "already paid"'
  - '    bank(order, cents)'
  - '    paid.add(cents)'
  - '    return "paid"'
  wrong: 4
  fix: '    paid.add(order)'
  decoys:
  - '    paid.add((order, cents))'
  - '    paid.add("order")'
  replies:
  - piece: '    paid.add((order, cents))'
    note: The test looks for "A7" alone, which is not in the set, so it pays again.
  - piece: '    paid.add("order")'
    note: This stores the word "order", not "A7", so it pays again.
  reference_answer: Remember which order was paid, and check for the same thing. Then a repeated call does no harm.
  difficulty: 3
---

## A cook who calls through the hatch {#tool-using-agents}
<!-- locator: Idea 1 -->
<!-- concept: tool-using-agents -->
<!-- level: beginner -->

A cook is locked in a room without windows. Through a hatch they can pass out notes: "Weigh the flour." Somebody does it and passes back: "300 grams." The cook reads this and writes the next note.

The cook never touches anything. All they do is write notes and read replies. Yet in the end there is a cake.

An **agent** works like this. The model writes the notes. A program carries them out and reports back.

If a reply is wrong, or the cook misreads one, all later notes may be wrong too.

<!-- level: intermediate -->

A **tool** is a function that the model may request: a search, a calculator, a database query. The model writes the name and the arguments as structured output. **Your program** decides whether to run it.

The loop:

1. The model reads the goal and the history.
2. It asks for a tool, or it finishes.
3. The program runs the tool and adds the result to the history.
4. Back to 1, until done or until a step limit is reached.

**Example.** One question, two tools:

```text
Goal:     Is the blue jacket in stock in size M?
Model:    find_product(name="blue jacket")
Program:  id 417
Model:    get_stock(id=417, size="M")
Program:  3
Model:    Yes, we have 3 in size M.
```

The model only wrote the two requests. The program ran them. And the second request needed the answer to the first.

**Planning** means splitting the goal into steps, perhaps checking the plan before anything runs.

Errors add up. If each step succeeds with probability 0.95, independently of the others, ten steps succeed with $0.95^{10} \approx 0.60$.

<!-- level: advanced -->

The sum above assumes that steps are independent and that nobody notices errors. Real agents can check results and recover, which helps. But they can also build on an early mistake, which makes things worse. So give them signals from outside: test results, error messages, a count of the rows changed.

An agent is not always the best design. If the steps are known in advance, a fixed sequence in ordinary code is cheaper, quicker and easier to test. Use a loop when the next step really depends on what was found.

Judge the path as well as the result. An agent that reaches the goal in 40 calls instead of 4, or by luck, is a warning.


## A key for one room only {#agent-permissions}
<!-- locator: Idea 2 -->
<!-- concept: agent-permissions -->
<!-- level: beginner -->

A neighbour waters your plants while you are away. You give them the key to the front door. You do not add your bank card, your diary and the car keys "just in case".

You trust them. But people make mistakes, and somebody may trick them. With one key, little can go wrong.

Think of an agent in the same way. Which rooms does it need? Which doors should stay shut until you say yes? And if something does go wrong, can you see what happened, and put it right?

<!-- level: intermediate -->

OWASP names three causes of **excessive agency**:

- **Too much functionality**: a tool that can delete, when only reading is needed.
- **Too many permissions**: an account that opens everybody's files.
- **Too much autonomy**: serious actions with nobody asked.

The answers match. Offer few, narrow tools. Act with the rights of the *current user*. Require approval for actions that cost money, send something or cannot be undone. The program must enforce these limits.

**Example.** An agent helps customers with their orders.

- First version: a tool that runs any database command, with the shop's own account. One wrong command can empty a table.
- Second version: one tool that shows *this customer's* orders, and one that *asks* for a refund, which a member of staff approves.

Both can do the job. In the second, the worst mistake is a refund request that somebody declines.

Common failures to look for: the wrong tool, the right tool with a wrong argument, an endless loop, and a claim of success although the action failed.

<!-- level: advanced -->

Approval works only as long as people read what they approve. If the agent asks 50 times a day, they will click "yes" without looking. So ask rarely, show exactly what will happen, and let harmless reading pass.

Prefer actions that can be undone: a draft instead of a sent message, a move to the bin instead of deletion. Make repeated calls safe, since an agent may try a payment again after a timeout.

A useful exercise is to assume that the model is hostile. What is the worst it could do with these tools today? If the answer frightens you, change the tools, not the prompt. Keep a log of each request and result, or you will never find out why something happened.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- AI Engineering, chapter 6, second part, on agents.
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629), Yao and colleagues (2022): thinking and tool use in turns.
- [Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), OWASP Gen AI Security Project.
