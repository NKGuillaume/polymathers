---
slug: who-is-responsible
title: Who’s responsible when software hurts someone?
objectives:
- Check what each person knew and could have changed
- Tell handing over the work from handing over the blame
concepts:
- responsibility-for-software
exercises:
- key: could-they
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: sort
  groups:
    Could have:
    - The maker, who’d had two complaints
    - The pharmacist, who sees each dose
    Couldn’t:
    - The patient, who was told “it’s all checked”
    - The courier with the sealed bag
  replies:
  - piece: The courier with the sealed bag
    note: Was part of the chain, and couldn’t see anything.
  prompt: A dosing program at a pharmacy suggests ten times too much. It’s handed out. Who could have noticed or
    changed something?
  reference_answer: 'Two questions: could they have known, and could they have acted?'
  difficulty: 2
- key: could-they-2
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: sort
  groups:
    Could have:
    - The driver, who passes a sign with the height
    - The map firm, which knew the height was missing
    Couldn’t:
    - The passengers in the back
    - The phone shop that sold the phone
  replies:
  - piece: The phone shop that sold the phone
    note: Without the phone no app, sure. But what could they have known?
  prompt: A navigation app leads a bus onto a bridge that’s too low. Who could have noticed or changed something?
  reference_answer: Being part of it isn’t enough. They must have had a chance.
  difficulty: 2
  case_of: could-they
- key: find-the-chance
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'For each person: did they help to bring it about? Could they have known? Could they have done otherwise?'
  - Two times yes and one no usually means less blame, not none.
  - 'Smaller case: you pass on a letter and don’t know that there’s a threat in it.'
  parts:
  - kind: choice
    ask: Which fact matters most for how much Tia is to blame?
    right:
    - Whether she could see and change the order
    wrong:
    - t: Whether she was the last one to hold a phone
      note: Being last in the chain says nothing about her chances.
    - t: Whether the program is a good one in general
      note: That’s about the program. We’re asking about Tia.
    reply: If she sees only the next name, she has no chance. If she sees “chest pain” at number 14, she does.
  - kind: choice
    ask: It turns out that she only ever sees the next name. Where do you look now?
    right:
    - At whoever built and bought it like that
    wrong:
    - t: Nowhere, as it was only the program’s fault
      note: The program didn’t decide on its own that nobody should see the list.
    - t: Still at Tia, she made the calls
      note: Without a way of knowing, what should she have done?
    reply: They took the chance away from her. So it’s with them now.
  prompt: A program sets the order in which nurses return patients’ calls. Mr. Roy said “chest pain” and was put
    at number 14. Nurse Tia works from the top down. He’s taken to the hospital in the evening.
  reference_answer: Blame follows the chances. If someone takes away yours, they take over a part of the blame as
    well.
  difficulty: 2
- key: find-the-chance-2
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'For each person: did they help to bring it about? Could they have known? Could they have done otherwise?'
  - Two times yes and one no usually means less blame, not none.
  - 'Smaller case: you pass on a letter and don’t know that there’s a threat in it.'
  parts:
  - kind: choice
    ask: Which fact matters most for how much Ms. Falk is to blame?
    right:
    - It was on the page, and she could say no
    wrong:
    - t: The program had suggested the suspension
      note: That explains it. It doesn’t excuse it.
    - t: She signs such lists every month
      note: Practice is a reason to know better.
    reply: She had the facts *and* the power to stop it.
  - kind: choice
    ask: 'She says: “Sixty in ten minutes, nobody can check that.” What follows?'
    right:
    - The school shares the blame for the pace
    wrong:
    - t: Then nobody at all is to blame for any of it
      note: She could have said so before she signed.
    - t: Then the program should sign by itself
      note: Then there’d be nobody left who could say no.
    reply: Who sets up a check that can’t work hasn’t set up a check.
  prompt: 'A school’s program suspends students with too many absences. Zoe was in the hospital. Ms. Falk signs
    60 suspensions in ten minutes, Zoe’s among them. Next to each name is “reason given: yes/no”.'
  reference_answer: A signature is only worth something if the person could have refused it.
  difficulty: 2
  case_of: find-the-chance
- key: many-hands
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - Go through the chain. Don’t ask who was *the* one, ask who had which part.
  - Shared doesn’t mean divided until nothing’s left.
  - 'Smaller case: five people carry a piano and drop it. Each says: “I only held a fifth.”'
  parts:
  - kind: choice
    ask: What’s true about that?
    right:
    - It wasn’t only one of them, so several answer
    wrong:
    - t: It wasn’t only one, so no one answers for it
      note: “Not only me” still contains “me”.
    - t: It was only the last one, who was flying it
      note: Would it have fallen with the test done?
    reply: Each for their own part.
  - kind: choice
    ask: Who had the clearest chance to prevent it?
    right:
    - 'C and D: both knew and did it anyway'
    wrong:
    - t: 'A and B: without them there’d be no drone'
      note: True. But nothing says that they made a mistake.
    - t: 'The car’s owner: they parked it there'
      note: How should they have known?
    reply: One skipped a test, the other ignored the storm.
  prompt: 'A delivery drone falls on a parked car. The code was from firm A, the battery from B. C skipped the last
    test to save a day. Operator D flew it in a storm, against the rules. All four say: “It wasn’t only us.”'
  reference_answer: Many hands make it harder to see who did what. That’s a reason to write it down early.
  difficulty: 2
- key: many-hands-2
  concept: responsibility-for-software
  kind: check
  dimension: application
  format: steps
  solved:
  - Go through the chain. Don’t ask who was *the* one, ask who had which part.
  - Shared doesn’t mean divided until nothing’s left.
  - 'Smaller case: five people carry a piano and drop it. Each says: “I only held a fifth.”'
  parts:
  - kind: choice
    ask: The operators pressed “continue”. What makes them less to blame?
    right:
    - The machine had taught them to ignore it
    wrong:
    - t: They were the last ones who touched it at all
      note: That’s what makes them look guilty at first.
    - t: They weren’t paid well enough for it
      note: Nothing in the case says so.
    reply: Dozens of false alarms a day, and no explanation.
  - kind: choice
    ask: What should the makers have done after the first report?
    right:
    - Take it seriously and stop the machine
    wrong:
    - t: Wait for another case to be quite sure
      note: That’s what happened. It cost lives.
    - t: Ask the operators to be more careful
      note: With what? The screen didn’t tell them anything.
    reply: Once you’ve heard of it, you can no longer say “we couldn’t have known”.
  prompt: A machine for radiation treatment gave several patients far too much in the 1980s. There were errors in
    the software, too few tests, and a screen that so often showed a meaningless error that operators just pressed
    “continue”.
  reference_answer: This is the Therac-25. Nobody wanted it, and still a good many people had a chance to prevent
    it.
  difficulty: 2
  case_of: many-hands
- key: resp-recall-1
  concept: responsibility-for-software
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Three questions to find out who answers for a harm.
  reference_answer: 'If a question gets a no, ask: who made it so?'
  difficulty: 1
  text: Did they {{help to cause}} it? Could they have {{known}}? Could they have acted {{differently}}?
  decoys:
  - want
  - be paid
  - later
- key: resp-recall-2
  concept: responsibility-for-software
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which condition is missing?
  reference_answer: Each one is an excuse. Check whether it’s true.
  difficulty: 1
  groups:
    Couldn’t know:
    - The courier with the sealed bag
    Couldn’t act otherwise:
    - The clerk whose “no” button is gray
    Didn’t contribute:
    - The neighbor who read about it
- key: resp-recall-3
  concept: responsibility-for-software
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: You let an AI write an email to a customer. What keeps it *yours*? Put it in order.
  reference_answer: The work was handed over. Reading, changing and the name weren’t.
  difficulty: 1
  items:
  - Tell it what the email is for
  - Read what it has written
  - Change what’s wrong
  - Send it under your name
- key: resp-apply-1
  concept: responsibility-for-software
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “There’s always a human who checks it,” says a firm. Which question shows whether that’s worth anything?
  reference_answer: If they’ve never said no in 10,000 cases, they’re decoration.
  difficulty: 3
  options:
  - text: How often do they say no, and what happens then?
    correct: true
  - text: How long has that human been working for the firm already?
    note: Long service doesn’t mean that they can refuse.
  - text: Is the human friendly and does everybody like them a lot?
    note: That doesn’t help the person affected.
- key: resp-apply-2
  concept: responsibility-for-software
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A self-learning program does something that none of its makers foresaw. “So it’s not our fault.” What’s
    the best reply?
  reference_answer: 'Whoever releases something unpredictable has to plan for surprises: limits, a stop button,
    someone watching.'
  difficulty: 3
  options:
  - text: You knew that it could surprise you
    correct: true
  - text: True, no one answers for surprises
    note: Who lets a tiger loose can’t foresee where it’ll go.
  - text: Then the program has to answer for it
    note: How? It can’t pay, regret or make up for anything.
- key: resp-distinguish-1
  concept: responsibility-for-software
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Blame for what happened, or a duty from now on?
  reference_answer: Somebody may have to repair things without having done anything wrong.
  difficulty: 3
  groups:
    Blame:
    - “You’d seen the warning and did nothing”
    Duty from now on:
    - “You run the system, so pay for the damage”
    - “From today, you check every dose”
  replies:
  - piece: “You run the system, so pay for the damage”
    note: That can hold even if nobody made a mistake.
- key: resp-transfer-1
  concept: responsibility-for-software
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'In a group project, Kim copies a page from an AI. It contains an invented source. The teacher finds it.
    Kim says: “That was the AI.” Two others had read it and said nothing. Who answers for it?'
  reference_answer: 'Helped to cause, could have known, could have acted: it works without software, too.'
  difficulty: 3
  options:
  - text: Kim most of all, and the two a little
    correct: true
  - text: The AI, since it made up the source
    note: It can’t answer for anything.
  - text: Only Kim, the others didn’t write it
    note: They had read it, and could have said something.
- key: resp-connect-1
  concept: responsibility-for-software
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the excuse doesn’t follow. Fix it.
  reference_answer: Lines 2 and 4 are the decisive ones.
  difficulty: 3
  lines:
  - The program suggested it
  - I saw that it was wrong
  - So the program is to blame
  - I could have said no
  wrong: 2
  fix: So I share the blame
  decoys:
  - So nobody is to blame
  - So the program was right
  replies:
  - piece: So nobody is to blame
    note: Lines 2 and 4 speak against it.
  - piece: So the program was right
    note: Line 2 says the opposite.
---

## Number 14 {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: responsibility-for-software -->
<!-- short -->

The clinic next door uses a cousin of Juno’s. It sorts the calls. Yesterday it sorted one wrong.

<!-- figure: 1 -->

### What did she see?
<!-- figure: 2 -->

### Same mistake, other share
<!-- figure: 3 -->

<!-- task: could-they -->

<!-- task: find-the-chance -->

## One step back {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: responsibility-for-software -->
<!-- short -->

### And if she had no chance?
<!-- figure: 4 -->

<!-- task: many-hands -->

### Tell a friend
“The computer did it” is never the end. Ask: **who could have known, who could have said no**? And if nobody could: who set it up like that?

Next puzzle: nobody did anything wrong, and nothing broke. And still, somebody **decided** something for thousands of people. Who?

## The Therac-25 {#full-1}
<!-- locator: Full text -->

Between 1985 and 1987, a machine for radiation treatment gave six people massive overdoses. Several of them died.

There wasn’t *one* culprit. There were errors in the software. Older models had had a mechanical lock; in this one, they relied on the program alone. There’d been too little testing. Operators saw so many puzzling error messages that they’d got used to pressing “continue”. And when the first reports came in, the maker didn’t believe that it could be the machine.

Each part, looked at alone, seems small. That’s the **problem of many hands**. Helen Nissenbaum has described how responsibility disappears like that in the world of computers: many people take part, “bugs” are treated like the weather, the computer is a handy scapegoat, and firms sell software while refusing to answer for it.

Her conclusion isn’t that no one is responsible. It’s that you have to *arrange* for someone to be.

## The human in the loop {#full-2}
<!-- locator: Full text -->

“A person makes the final decision.” It sounds good. But people tend to follow a machine’s suggestion, above all if it’s usually right, if time is short, or if saying no takes more effort than saying yes. It’s called **automation bias**.

A person in the loop helps only if they have four things: the facts, the time, the power to say no, and no trouble if they do. If one of these is missing, they aren’t a safeguard. They’re the one who’ll get the blame.

Can a machine itself be responsible? Most say: not today’s. It can’t understand why it was wrong, can’t regret it, and can’t make up for it. Some fear that with learning systems, a *gap* will open up in which nobody fits. Others answer: whoever releases something they can’t predict has made a decision, too.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Computing and Moral Responsibility](https://plato.stanford.edu/entries/computing-responsibility/) on the three conditions, the Therac-25 and the many hands.
- [Accountability in a Computerized Society](https://doi.org/10.1007/BF02639315) Helen Nissenbaum’s article from 1996.
