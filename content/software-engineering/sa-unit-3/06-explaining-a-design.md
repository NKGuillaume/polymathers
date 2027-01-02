---
slug: explaining-a-design
title: Explaining a design
objectives:
- Begin with the decision that the listener has to make
- Say price and risk in their words, and leave out what doesn’t help them decide
concepts:
- design-for-a-listener
exercises:
- key: who-hears-what
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: sort
  groups:
    Dr. Osei, who pays:
    - It costs \$280 a month, up to \$400 in winter
    Tomas, who works with it:
    - From Monday on, you tap the free time instead of writing it down
    Ana, who builds on it:
    - The reminders run on their own and read from a queue
    - Dates from the insurer go through the translator
  replies:
  - piece: The reminders run on their own and read from a queue
    note: Would that help Tomas on Monday? Ana will look for it tomorrow.
  prompt: The same design, three listeners. Who needs which sentence?
  reference_answer: Money and risk, the day at work, how the parts connect.
  difficulty: 2
- key: who-hears-what-2
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: sort
  groups:
    The head, who pays:
    - It costs $90,000 and serves 300 lunches
    The cook, who works in it:
    - You’ll have two stoves, and the sink on the left
    The electrician:
    - Each stove needs its own line
  replies:
  - piece: Each stove needs its own line
    note: The cook will trust that it works.
  prompt: A new school kitchen. Who needs which sentence?
  reference_answer: All three sentences are true. Each one is only useful to one of them.
  difficulty: 2
  case_of: who-hears-what
- key: two-minutes
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: order
  items:
  - Today we need a yes or no to $280 a month
  - For that, patients can book at any hour
  - We’re down for up to 45 minutes a month
  - 'If that’s too much: $1,250 more'
  decoys:
  - We use a managed Postgres with a queue
  replies:
  - piece: We use a managed Postgres with a queue
    note: She’d have to ask what that is. Then the two minutes are up.
  - piece: We’re down for up to 45 minutes a month
    before: For that, patients can book at any hour
    note: Down? What is? First she has to know what she’s getting.
  prompt: You’ve got two minutes with Dr. Osei. Bring your sentences into order.
  reference_answer: First what it’s about. Then what she gets, what stays open, and what it’d take.
  difficulty: 2
- key: two-minutes-2
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: order
  items:
  - May I have your van on Saturday?
  - We’re picking up a free sofa
  - I’ll bring it back full of gas
  - If it gets scratched, I pay
  decoys:
  - The sofa was made in Denmark in 1970
  replies:
  - piece: The sofa was made in Denmark in 1970
    note: Lovely. And what do you want?
  - piece: If it gets scratched, I pay
    before: May I have your van on Saturday?
    note: Scratched? What’s he done?
  prompt: You want to borrow your aunt’s van. You’ve got one minute. Bring your sentences into order.
  reference_answer: The question comes first. Then she listens to the rest with that in mind.
  difficulty: 2
  case_of: two-minutes
- key: in-her-words
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - Copies are made once a day.
  - The RPO is 24 h without PITR.
  - Hourly copies cost $30 more.
  solved:
  - What would *she* notice if it happened?
  - Swap the technical word for what it does.
  - 'Smaller case: “your alternator is failing” or “your car won’t start tomorrow”?'
  parts:
  - kind: line
    ask: Tap the line she can’t do anything with.
    right: 2
    miss: In which line would she have to ask what it means?
    reply: True, exact, and no help with the decision.
  - kind: fix
    ask: How does she understand it?
    text: If the disk dies, {{a day of bookings is gone}}
    tiles:
    - t: we lose our persistence layer
      note: Another word that she’d have to ask about.
    - t: our RPO is suboptimal
      note: She’d nod, and not know to what.
    reply: She knows at once what a day of bookings is worth.
  - kind: choice
    ask: 'She asks: “And how likely is that?” You don’t know exactly. What do you say?'
    right:
    - “Rare, perhaps once in some years. It’d be a bad day”
    wrong:
    - t: “Very unlikely, don’t worry about it”
      note: Then why did you bring it up?
    - t: “I can’t say anything at all about that, unfortunately”
      note: You know that it’s rare, and how bad it’d be. Say both.
    reply: How often, how bad, and how sure you are. That’s all she needs.
  prompt: Your draft for Dr. Osei. She’s a doctor and not a developer. She has to decide whether to spend $30 more
    on hourly copies.
  reference_answer: You don’t make it simpler by leaving out the truth. You say it in the words of the one who has
    to decide.
  difficulty: 2
- key: in-her-words-2
  concept: design-for-a-listener
  kind: check
  dimension: application
  format: steps
  confidence: true
  code:
  - The channels are congested.
  - Lessons stop several times a day.
  - New devices cost $4,000.
  solved:
  - What would *she* notice if it happened?
  - Swap the technical word for what it does.
  - 'Smaller case: “your alternator is failing” or “your car won’t start tomorrow”?'
  parts:
  - kind: line
    ask: Tap the line she can’t do anything with.
    right: 1
    miss: In which line would she have to ask what it means?
    reply: True, exact, and no help with the decision.
  - kind: fix
    ask: How does she understand it?
    text: When {{a whole class goes online, it’s stuck}}
    tiles:
    - t: the airtime is saturated
      note: That’s the same again, only longer.
    - t: it’s a layer 2 problem
      note: Is that bad?
    reply: She’s seen that herself, last Tuesday.
  - kind: choice
    ask: 'She asks: “Will it be fast for good then?” What do you say?'
    right:
    - “For about five years, with this many students”
    wrong:
    - t: “Yes, then you’ll never have to worry again”
      note: Until the school gets 200 new tablets.
    - t: “That depends on very many things”
      note: It does. Name the one that matters most.
    reply: With a date and a condition. So she knows when to ask again.
  prompt: Your draft for the head of a school. She has to decide whether the old Wi-Fi gets replaced for $4,000.
  reference_answer: She gives you $4,000 for a class that can work, not for airtime.
  difficulty: 2
  case_of: in-her-words
- key: explain-recall-1
  concept: design-for-a-listener
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Four parts of a good start. Finish it.
  reference_answer: Everything else waits until somebody asks.
  difficulty: 1
  text: What should the listener {{decide}}? What do they {{get}}? What does it {{cost}}? What’s the {{risk}}?
  decoys:
  - brand
  - history
  - color
- key: explain-recall-2
  concept: design-for-a-listener
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Ten minutes with Dr. Osei. Bring the parts into order.
  reference_answer: If she has to leave after two minutes, she’s heard what matters most.
  difficulty: 1
  items:
  - What she has to decide
  - What she gets for it
  - What it costs and what can go wrong
  - Details, if she asks
- key: explain-recall-3
  concept: design-for-a-listener
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: For a client’s ears, or for the developers’?
  reference_answer: The first two say the same thing. Only one of them can be used at the front desk.
  difficulty: 2
  groups:
    For the client:
    - “At worst, one hour of bookings is lost”
    For the developers:
    - “The RPO is one hour”
    - “The copy goes to another region”
  replies:
  - piece: “The RPO is one hour”
    note: A fine, short word, among people who know it.
- key: explain-apply-1
  concept: design-for-a-listener
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'Halfway through, Dr. Osei asks: “What if the internet goes down here?” That comes on slide 31. What do
    you do?'
  reference_answer: Her question shows what she needs for a yes. That’s worth more than your order.
  difficulty: 2
  options:
  - text: Answer now, and leave slide 31 out later
    correct: true
  - text: Ask her to wait until slide 31
    note: She’ll think of nothing else until then.
  - text: Jump to slide 31 and go on from there
    note: Then she misses the decision from slide 2.
- key: explain-apply-2
  concept: design-for-a-listener
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'You know of a weak spot: if the insurer changes its system, a week of work is lost. Dr. Osei hasn’t asked.
    What do you do?'
  reference_answer: A risk that comes from you builds trust. The same one in March costs it.
  difficulty: 3
  options:
  - text: Mention it yourself, with what you’d do then
    correct: true
  - text: Say nothing, so that she isn’t worried
    note: In March it happens. Then she’ll ask what else you knew.
  - text: Put it in the appendix, somewhere on page 38
    note: Then you’ve said it, and made sure she doesn’t hear it.
- key: explain-distinguish-1
  concept: design-for-a-listener
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: choice
  prompt: “It’s too technical for her.” Or is it just badly said? How can you tell?
  reference_answer: “A copy that nobody can change, so a virus can’t get at it, either.” That wasn’t too technical
    at all.
  difficulty: 3
  options:
  - text: See whether it can be said by what it does
    correct: true
  - text: Count the number of technical terms in it
    note: One is enough to lose her, or five can be fine.
  - text: Ask whether she’s studied anything technical
    note: She’s studied medicine. She can think.
- key: explain-transfer-1
  concept: design-for-a-listener
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: 'Your doctor says: “It’s an acute viral nasopharyngitis.” What would have been the better first sentence?'
  reference_answer: What is it, and what does it mean for me? The rest is for those who ask.
  difficulty: 3
  options:
  - text: “It’s a cold. In a week you’ll be fine”
    correct: true
  - text: “It’s a disease of the upper airways”
    note: Now you’re more worried than before.
  - text: “Let me explain how viruses work”
    note: Later, gladly. Will I be able to play on Saturday?
- key: explain-connect-1
  concept: design-for-a-listener
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line of the talk leaves Dr. Osei alone with a term. Fix it.
  reference_answer: That’s the same sentence. Only now she can say whether it’s enough.
  difficulty: 3
  lines:
  - We need your yes to $280 a month
  - We get an SLA of 99.9%
  - At the moment, it’s all on paper
  wrong: 1
  fix: Down for up to 45 minutes a month
  decoys:
  - We get three nines from them
  - We get an excellent contract
  replies:
  - piece: We get three nines from them
    note: Nine what?
  - piece: We get an excellent contract
    note: Says who, and how would she check it?
---

## 40 slides, ten minutes {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: design-for-a-listener -->
<!-- short -->

Tomorrow’s the meeting. You know everything about the design. That’s the trouble: you’d like to tell all of it.

<!-- figure: 1 -->

### One design, three listeners
<!-- figure: 2 -->

### What comes first?
<!-- figure: 3 -->

<!-- task: who-hears-what -->

<!-- task: two-minutes -->

## Simple, but true {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: design-for-a-listener -->
<!-- short -->

### A draft that everyone likes
<!-- figure: 4 -->

<!-- task: in-her-words -->

### Tell a friend
What should they **be able to do afterwards**? Start with that. Gain, price, risk, in their words. And the risk that you’d rather not mention is the one that belongs in there.

Next puzzle: Dr. Osei says yes. Then a friend of hers, who is an architect, asks for the drawing. **“Just a few questions,” he says.**

## Pictures that help {#full-1}
<!-- locator: Full text -->

A single picture with 14 boxes tries to answer every question at once. Simon Brown’s *C4 model* suggests drawing several, like a map that you zoom into:

1. **Context:** the system as *one* box, around it the people and the other systems. Everyone understands that one. It’s the one for Dr. Osei.
2. **Containers:** which programs and databases are there, and who talks to whom? For Ana.
3. **Components:** what’s inside one of them? For whoever works on it.
4. **Code:** hardly ever drawn. The code says it better.

Two rules help with every picture: each arrow gets a *verb* (“sends”, “asks”), and each box says in a few words what it’s there for.

## When somebody says no {#full-2}
<!-- locator: Full text -->

A no isn’t a failure. Ask: “What would have to be different?” Often you’ll hear one of these:

- **“Too expensive.”** Compared with what? Show what it costs to do nothing.
- **“Too risky.”** Which risk? Perhaps a smaller first step is enough.
- **“I have to think about it.”** About what? Something’s missing from your explanation.

Then write it down as in unit 1: what was decided, why, who by, and what would reopen it. A no with a reason is worth more than a yes that nobody remembers.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The C4 model](https://c4model.com/) four levels of pictures.
- [System context diagram](https://c4model.com/diagrams/system-context) the one that you can show to everyone.
