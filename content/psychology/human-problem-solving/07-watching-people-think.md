---
slug: watching-people-think
title: Watching people think
objectives:
- Collect a think-aloud record that can be trusted
- Draw somebody's path through a problem
concepts:
- think-aloud-protocols
- problem-behaviour-graphs
exercises:
- key: think-aloud-protocols-recall-1
  concept: think-aloud-protocols
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What should you ask people to do in a think-aloud study?
  options:
  - text: Say what goes through their mind
    correct: true
  - text: Explain the reasons for each step
    note: This changes how they work, and invites invented reasons.
  - text: Tell you afterwards what their strategy was
    note: Memory fills the gaps with what sounds sensible.
  reference_answer: The words should come along with the thoughts, not in place of them.
  difficulty: 1
- key: think-aloud-protocols-recall-2
  concept: think-aloud-protocols
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does plain thinking aloud usually change?
  options:
  - text: The time needed
    correct: true
  - text: The share of correct answers
    note: Over 94 studies the effect was close to zero.
  - text: The kind of problem
    note: The task stays the same.
  reference_answer: Talking takes time, but it leaves the results about the same.
  difficulty: 1
- key: think-aloud-protocols-apply-1
  concept: think-aloud-protocols
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: You watch users of your app. One of them says nothing for a long time. What do you say?
  options:
  - text: '"Please keep talking."'
    correct: true
  - text: '"Why did you not click on the menu?"'
    note: This asks for a reason, and also gives away the menu.
  - text: '"You are doing very well!"'
    note: A verdict changes how they go on.
  reference_answer: A neutral reminder disturbs the least.
  difficulty: 2
- key: problem-behaviour-graphs-recall-1
  concept: problem-behaviour-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a box in a problem behaviour graph stand for?
  options:
  - text: What the person knows then
    correct: true
  - text: A question that the researcher asked
    note: The researcher stays in the background.
  - text: One minute of time
    note: Time runs along the path, but a box is a state.
  reference_answer: The arrows are the steps from one state of knowledge to the next.
  difficulty: 1
- key: problem-behaviour-graphs-recall-2
  concept: problem-behaviour-graphs
  kind: end_check
  stage: recall
  dimension: recall
  format: choice
  prompt: What does a new line further down show?
  options:
  - text: The person went back
    correct: true
  - text: The person solved the problem
    note: A solution is the last box, wherever it stands.
  - text: Another person took over
    note: Each graph shows a single person.
  reference_answer: Returns and dead ends are part of the record.
  difficulty: 1
- key: problem-behaviour-graphs-apply-1
  concept: problem-behaviour-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Two people solve the same puzzle in ten minutes. One graph is a straight line, the other goes back eight
    times. What do the graphs show that the time does not?
  options:
  - text: How they searched
    correct: true
  - text: Who has more talent
    note: A single puzzle cannot show this.
  - text: That one of the clocks was wrong
    note: Both can take ten minutes, in quite different ways.
  reference_answer: The result and the time are equal, and yet the thinking was different.
  difficulty: 2
- key: problem-behaviour-graphs-connect-1
  concept: problem-behaviour-graphs
  kind: end_check
  stage: connect
  dimension: synthesis
  format: choice
  prompt: Why can a problem behaviour graph not be drawn from the final answer alone?
  options:
  - text: The answer hides the dead ends
    correct: true
  - text: The answer may be wrong
    note: Even a right answer does not show the path.
  - text: Answers are always numbers
    note: They can be anything. The trouble is that the way is missing.
  reference_answer: You need a record from *during* the work, and this is what thinking aloud provides.
  difficulty: 3
- key: think-aloud-protocols-do-1
  concept: think-aloud-protocols
  kind: check
  dimension: application
  format: sort
  prompt: People were asked to talk while solving a puzzle. In which remarks do you hear the thinking itself, and
    in which a later explanation?
  groups:
    The thinking itself:
    - '"Five and five... ten. So a zero here."'
    - '"No, wait, seven is already taken."'
    A later explanation:
    - '"I always start with easy things, as I am a careful person."'
    - '"My method was quite logical, I would say."'
  reference_answer: The first kind shows what they knew at this moment. The second kind is a story about it.
  difficulty: 2
- key: think-aloud-protocols-do-2
  concept: think-aloud-protocols
  kind: check
  dimension: application
  format: blanks
  prompt: Complete the instructions for a study in which people think aloud.
  text: Ask people to say {{what goes through their mind}}. Do not ask them for {{reasons}}, since this changes
    how they work. If they fall silent, {{remind them to talk}}.
  decoys:
  - the right answer at once
  - give them a hint
  reference_answer: The less you interfere, the more the record is worth.
  difficulty: 2
- key: think-aloud-protocols-solve-3
  concept: think-aloud-protocols
  kind: end_check
  stage: apply
  dimension: application
  format: fix
  prompt: A plan for testing an app with users who think aloud. Find the step that spoils the record, and fix it.
  lines:
  - Let them practise talking on an easy task.
  - After each click, ask why they did it.
  - Record all that they say, long pauses included.
  - Compare the records of several users.
  wrong: 1
  fix: 'If they fall silent, say only: please keep talking.'
  decoys:
  - After each click, tell them whether it was right.
  - After each click, ask whether they are sure.
  reference_answer: Questions and verdicts change what people do next. A neutral reminder hardly does.
  difficulty: 2
- key: problem-behaviour-graphs-do-1
  concept: problem-behaviour-graphs
  kind: check
  dimension: application
  format: blanks
  prompt: 'Somebody looks for the way out and says: "Left... a dead end. Back to the crossing. Right... ah, the
    door!" Complete the map of this path.'
  text: From the crossing, one way leads left to {{a dead end}}. The other leads right to {{the door}}. This person
    stood at the crossing {{twice}}.
  decoys:
  - once
  - a second crossing
  reference_answer: The map shows the detour as well. The way out alone would hide it.
  difficulty: 2
- key: problem-behaviour-graphs-do-2
  concept: problem-behaviour-graphs
  kind: check
  dimension: application
  format: sort
  prompt: Which part of the drawing does each remark belong to?
  groups:
    State (a box):
    - '"Now I know that T is 0."'
    - '"So the large jug holds 3 litres."'
    Operator (an arrow):
    - '"Let me add up the last column."'
    Going back (a new line):
    - '"That can''t be right. Back to where I had only the E."'
  reference_answer: Boxes hold what is known, arrows are steps, and a new line is a return.
  difficulty: 2
- key: problem-behaviour-graphs-solve-3
  concept: problem-behaviour-graphs
  kind: end_check
  stage: apply
  dimension: application
  format: order
  prompt: How do you get from a person solving a puzzle to a tested theory about this person? Put the steps in order.
  items:
  - Record the person thinking aloud
  - Draw the states and steps from the record as a graph
  - Write rules that would produce such a graph
  - Compare the path that the rules take with the person's path
  reference_answer: The rules are a theory. The comparison shows how much of the path it explains.
  difficulty: 2
- key: think-aloud-protocols-distinguish-1
  concept: think-aloud-protocols
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: blanks
  prompt: Two studies give people the same puzzle with different instructions. Complete what to expect.
  text: |-
    Study A: say what comes into your mind.
    This is {{plain thinking aloud}}.
    People often become {{slower}}.

    Study B: explain why you take each step.
    This tends to {{change the results}}.
  decoys:
  - faster
  - an interview afterwards
  - leave the work as it was
  replies:
  - piece: faster
    note: Talking takes time, so it does not speed people up.
  - piece: an interview afterwards
    note: Both instructions apply while the person is working.
  - piece: leave the work as it was
    note: Asking for reasons did change the results.
  reference_answer: Plain thinking aloud mostly costs time. Asking for explanations changes how people work.
  difficulty: 3
- key: think-aloud-protocols-transfer-1
  concept: think-aloud-protocols
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: choice
  prompt: A skilled proofreader thinks aloud while checking a page, and spots most errors at a glance. What is the
    record most likely to miss?
  options:
  - text: How each error was recognised
    correct: true
  - text: Which errors were found
    note: These are the answers, and experts do name them.
  - text: The order in which errors were found
    note: The record runs in time, so the order is there.
  reference_answer: Recognition is too quick to pass through words. Experts name the answer, not the way to it.
  difficulty: 3
- key: problem-behaviour-graphs-distinguish-1
  concept: problem-behaviour-graphs
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Lena looked for a way out of a building, and you draw her problem behaviour graph. What belongs in her
    graph, and what is only part of the larger space of possible paths?
  groups:
    In Lena's graph:
    - A dead end that she walked into
    - Her return to a crossing
    Only in the space:
    - A door that she never tried
    - A short cut that she never noticed
  replies:
  - piece: A dead end that she walked into
    note: She was there, so it gets a box.
  - piece: Her return to a crossing
    note: A return starts a new line in her graph.
  - piece: A door that she never tried
    note: It could have been reached, but she did not.
  - piece: A short cut that she never noticed
    note: No step of hers went that way.
  reference_answer: The graph records what one person did. The space also holds what could have been done.
  difficulty: 3
- key: problem-behaviour-graphs-transfer-1
  concept: problem-behaviour-graphs
  kind: end_check
  stage: transfer
  dimension: synthesis
  format: numeric
  prompt: 'Draw the graph for this record: "I try gear A: it jams. Back to the start. I try gear B: it turns. I
    add a belt: it slips. Back to where B turns. I add a chain: it works." How many new lines do you start below
    the first one?'
  answer: 2
  tolerance: 0
  unit: lines
  reference_answer: 'A new line starts at each return: once to the start and once to the state where B turns.'
  difficulty: 3
---

## Just keep talking {#think-aloud-protocols}
<!-- locator: Idea 1 -->
<!-- concept: think-aloud-protocols -->
<!-- level: beginner -->

How do you find out what goes on in somebody's head? You ask them to talk while they work.

"Five and five... ten. So a zero here. Carry one. No, wait."

This is gold. You hear *what* comes first, and where they turn back.

But do not ask "Why did you do that?" Now they start to explain, and make up good reasons. This is no longer their thinking. It is a speech about it.

<!-- level: intermediate -->

A **think-aloud protocol** is a complete record of what somebody says while solving a problem. The instruction is only: say what goes through your mind. If they fall silent, you say: "Please keep talking."

The words count as **data**, not as a theory. If somebody says "I am being logical", this proves little. If they say "T is zero", you know what they knew at this moment.

Does talking change the thinking? A review of 94 studies with nearly 3,500 people (2011) found that plain thinking aloud hardly changed how *well* people did, though it often made them slower. Asking for explanations did change the results.

<!-- level: advanced -->

You hear only what passes through short-term memory in a form that can be put into words. What experts recognise at a glance goes unsaid: they name the answer, not the way to it. Pictures are hard to put into words as well.

In 1977, Nisbett and Wilson collected cases in which people gave confident but wrong reasons for their choices. Ericsson and Simon answered that this concerns questions about *causes*, asked afterwards. Reporting present thoughts is another matter. Both sides can be right.

There are exceptions to "no effect". In one study, older adults did better on a reasoning test when they thought aloud. So researchers compare with a silent group if they can.


## A path with dead ends {#problem-behaviour-graphs}
<!-- locator: Idea 2 -->
<!-- concept: problem-behaviour-graphs -->
<!-- level: beginner -->

Somebody looks for a way through a building: "Left... no, a dead end. Back to the crossing. Right... ah, a door."

You can draw this. The crossing is a box. An arrow goes left to the dead end. Below it, the crossing appears *again*, and from there an arrow goes right to the door.

The drawing shows not only the solution but the whole path, with its mistakes. The mistakes are the interesting part.

<!-- level: intermediate -->

In a **problem behaviour graph**

- each box is a **state of knowledge**
- each arrow to the right is an **operator**
- a new line below means that the person **went back** to an earlier state

Time runs to the right, then down.

One famous case in the book is a person who worked on DONALD + GERALD = ROBERT for 20 minutes and spoke 2,186 words. The graph has 238 boxes. The authors then wrote a set of only 14 rules that produced about 75 to 80 per cent of this path.

So the graph is the bridge between what somebody said and a program that thinks like them.

<!-- level: advanced -->

A match of 75 to 80 per cent is impressive for one mind. It also raises questions. The rules were written with that person's record on the table, so a new record is the fairer test. And a set of rules for *one* person is not yet a law about people.

Stellan Ohlsson saw this as one reason why the method went out of use: there was no agreed way to add up the results for many people. Averages hide the paths, and the paths were the point. Today, programs record each click and each line of code, and similar drawings are made for thousands of users.

Yet one careful graph can still show what an average never will: *where* a person's space differs from yours.


## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Do procedures for verbal reporting of thinking have to be reactive?](https://doi.org/10.1037/a0021663), Fox, Ericsson and Best, Psychological Bulletin (2011): a review of 94 studies.
- [Telling more than we can know](https://deepblue.lib.umich.edu/handle/2027.42/92167), Nisbett and Wilson, Psychological Review (1977): on the limits of what people can report.
- [The Problems with Problem Solving](https://docs.lib.purdue.edu/jps/vol5/iss1/7/), Stellan Ohlsson, Journal of Problem Solving (2012).
