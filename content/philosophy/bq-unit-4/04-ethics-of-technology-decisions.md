---
slug: ethics-of-technology-decisions
title: Ethics of technology decisions
objectives:
- Turn “the system does that” into a decision with an owner
- Find those it touches who had no say, and choose a step that can be undone
concepts:
- owning-technology-decisions
exercises:
- key: who-is-who
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: sort
  groups:
    Decides:
    - The city council
    Bears it, and was asked:
    - Parents at the hearing
    Bears it, and wasn’t asked:
    - Delivery drivers with a tight schedule
    - A neighbor whose yard is in the picture
  replies:
  - piece: A neighbor whose yard is in the picture
    note: They’re filmed every day, and nobody thought of them.
  prompt: A city puts speed cameras outside schools. Which role does each one have?
  reference_answer: 'Most mistakes are made with the third group: nobody knows that they exist.'
  difficulty: 2
- key: who-is-who-2
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: sort
  groups:
    Decides:
    - The head of product
    Bears it, and was asked:
    - The buyer, who clicked “yes”
    Bears it, and wasn’t asked:
    - The guest in the living room
    - The buyer’s little son
  replies:
  - piece: The guest in the living room
    note: Their voice is recorded, too.
  prompt: A phone maker has the phone listen for “Hello” day and night. Which role does each one have?
  reference_answer: The buyer clicked. The guest didn’t even know.
  difficulty: 2
  case_of: who-is-who
- key: name-the-decision
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Replace “the system” with “somebody decided that…”.
  - What could have been set differently?
  - 'Smaller case: “The door is locked.” Who locked it, for whom, and who has the key?'
  parts:
  - kind: choice
    ask: What’s the decision behind it?
    right:
    - Location is on until you find the switch
    wrong:
    - t: Phones can know where they are
      note: That’s the technology. It would work with “off” as well.
    - t: Shops like to know who’s nearby
      note: That’s why somebody wanted it. It’s not the decision yet.
    reply: 'It could have been the other way around: off until you switch it on.'
  - kind: choice
    ask: Why does it matter so much which way it’s set?
    right:
    - Hardly anybody ever changes a default
    wrong:
    - t: Most people read all of the settings first
      note: Did you?
    - t: The law says that it always has to be on
      note: Nobody said so.
    reply: Whoever chooses the default chooses for nearly everyone.
  prompt: “The app sends your location to the shops. That’s just how it works.” It’s the default, and the switch
    is on page 5 of the settings.
  reference_answer: '“That’s how it works” nearly always means: that’s how somebody set it.'
  difficulty: 2
- key: name-the-decision-2
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - Replace “the system” with “somebody decided that…”.
  - What could have been set differently?
  - 'Smaller case: “The door is locked.” Who locked it, for whom, and who has the key?'
  parts:
  - kind: choice
    ask: What’s the decision behind it?
    right:
    - The address field must not be empty
    wrong:
    - t: Ms. Bell doesn’t have an apartment yet
      note: That’s why she’s applying.
    - t: Computers need addresses to work
      note: They’d work fine with an empty field.
    reply: One tick next to “required”. Someone made it.
  - kind: choice
    ask: How does such a thing come about, mostly?
    right:
    - Nobody in the room thought of someone like her
    wrong:
    - t: Somebody wanted to keep people like her out
      note: It does happen. More often, no one thought of it.
    - t: The technology left them no other choice at all
      note: One tick less would have been enough.
    reply: No bad will, and the same result for Ms. Bell.
  prompt: “The system only takes applications with a street address.” Ms. Bell lives in a shelter and can’t apply
    for an apartment.
  reference_answer: A required field can be as hard as a locked door.
  difficulty: 2
  case_of: name-the-decision
- key: before-you-launch
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  solved:
  - Who’s touched by it? Who of them was asked? What can be undone?
  - Small, limited, with a way back, that’s how you learn without hurting anyone much.
  - 'Smaller case: you try a new recipe. On yourself, or at a wedding with 200 guests?'
  parts:
  - kind: choice
    ask: Who’s missing from the sentence “90 of 100 like it”?
    right:
    - The ten who can’t get by with it
    wrong:
    - t: The 90 who like it
      note: They’re in it.
    - t: The team that wants it
      note: They speak for themselves.
    reply: Perhaps exactly those who need the desk the most.
  - kind: choice
    ask: Which part can’t easily be undone?
    right:
    - Letting the two people go
    wrong:
    - t: Putting a screen on the counter
      note: You can carry it away again.
    - t: Changing the opening hours
      note: They can be changed back tomorrow.
    reply: Their knowledge leaves with them.
  - kind: choice
    ask: What’s a good first step?
    right:
    - Try it with the desk open, and ask the ten
    wrong:
    - t: Launch on Monday and see who complains
      note: Those who can’t use it can’t complain through it, either.
    - t: Wait until all 100 of 100 people like it
      note: Then nothing will ever change.
    reply: You learn something, and nobody’s left standing there.
  prompt: The team wants Juno to replace the front desk. “Faster and cheaper, and 90 of 100 like it.” It would be
    from Monday on, and the two people at the desk would be let go.
  reference_answer: It’s not about yes or no. It’s about *how*, and about what you do first.
  difficulty: 2
- key: before-you-launch-2
  concept: owning-technology-decisions
  kind: check
  dimension: application
  format: steps
  solved:
  - Who’s touched by it? Who of them was asked? What can be undone?
  - Small, limited, with a way back, that’s how you learn without hurting anyone much.
  - 'Smaller case: you try a new recipe. On yourself, or at a wedding with 200 guests?'
  parts:
  - kind: choice
    ask: Which part can’t easily be undone?
    right:
    - The chats are stored with the firm
    wrong:
    - t: The students have the tutor on their laptops
      note: You can delete it there.
    - t: The teachers have had a training day
      note: That doesn’t hurt anyone.
    reply: What’s out there, you don’t get back.
  - kind: choice
    ask: Who bears it and wasn’t asked?
    right:
    - The students, and their parents
    wrong:
    - t: The firm, which has to store so much
      note: It wants to.
    - t: The school board, which signed it
      note: It decided.
    reply: And it’s their words that are stored.
  - kind: choice
    ask: What’s a good first step?
    right:
    - Two classes, chats deleted, parents asked
    wrong:
    - t: All classes at once, since it’s only fair
      note: Then, if it goes wrong, it does so for all.
    - t: No tutor, since anything can go wrong
      note: You’d also lose what might be good about it.
    reply: Small, with a way back, and with those it touches.
  prompt: A school wants to give every student an AI tutor. “Research is promising.” The firm stores all chats,
    forever. Parents weren’t told.
  reference_answer: If you can’t undo it, you need better reasons than if you can.
  difficulty: 2
  case_of: before-you-launch
- key: owner-recall-1
  concept: owning-technology-decisions
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Three questions about any piece of technology.
  reference_answer: They work for a traffic light as well as for an AI.
  difficulty: 1
  text: What was {{decided}} here? Who {{owns}} the decision? Whom does it touch who had no {{say}}?
  decoys:
  - fun
  - printed
  - luck
- key: owner-recall-2
  concept: owning-technology-decisions
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Easy to undo, or hard?
  reference_answer: The harder it is to undo, the more people should have a say first.
  difficulty: 1
  groups:
    Easy:
    - a trial in one branch
    - a switch in the settings
    Hard:
    - published private data
    - a torn-down building
- key: owner-recall-3
  concept: owning-technology-decisions
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the work before a launch in order.
  reference_answer: The last one is often left out. It’s the one you need on a bad day.
  difficulty: 2
  items:
  - Say what’s being decided
  - List everyone it touches
  - Ask those who had no say
  - Try it small, with a way back
  - Say who stops it if it goes wrong
- key: owner-apply-1
  concept: owning-technology-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “The algorithm decided that your post was deleted.” What’s a more honest way to put it?
  reference_answer: Now there’s a “we” that you can talk to.
  difficulty: 2
  options:
  - text: “We let a program delete by rules we set”
    correct: true
  - text: “The algorithm made a mistake with your post”
    note: Then it’s still the algorithm that acts.
  - text: “Your post was deleted because of the algorithm”
    note: The same sentence, turned around.
- key: owner-apply-2
  concept: owning-technology-decisions
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A playground gets a talking trash can. “It’s completely neutral, it only says thank you.” It thanks people
    in just one language. Is it neutral?
  reference_answer: Things don’t have opinions. But they carry the choices of those who made them.
  difficulty: 3
  options:
  - text: No, someone chose who feels addressed
    correct: true
  - text: Yes, since a trash can has no opinions
    note: It doesn’t. Whoever picked the language had a reason.
  - text: No, since technology is always bad
    note: It’s a nice idea. It just has a gap.
- key: owner-distinguish-1
  concept: owning-technology-decisions
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: A fact about the technology, or a choice?
  reference_answer: 'Ask: could it work just as well in another way?'
  difficulty: 3
  groups:
    Fact:
    - A camera needs light
    - A longer password takes longer to crack
    Choice:
    - The video plays by itself
    - The form has two boxes for “gender”
  replies:
  - piece: The video plays by itself
    note: It could also wait for you.
- key: owner-transfer-1
  concept: owning-technology-decisions
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: At dinner, the phone lies in the middle of the table “since it’s always there”. Use the three questions.
    What’s the decision here?
  reference_answer: Who decided it? Perhaps nobody did, and that’s a good reason to do it now.
  difficulty: 3
  options:
  - text: That anyone may interrupt us at any time
    correct: true
  - text: That phones ring when somebody calls
    note: That’s what they do. It doesn’t say where they have to be.
  - text: That dinner is at seven and not at eight
    note: Another decision, and nobody was asking.
- key: owner-connect-1
  concept: owning-technology-decisions
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line hides who decided. Fix it.
  reference_answer: With “we”, you can ask why, and ask them to change it.
  difficulty: 3
  lines:
  - We wanted fewer calls
  - So the system hides the number
  - Some callers can’t find help now
  wrong: 1
  fix: So we had the number hidden
  decoys:
  - So the number was hidden somehow
  - So callers hide the number
  replies:
  - piece: So the number was hidden somehow
    note: “Somehow” is somebody, too.
  - piece: So callers hide the number
    note: They’re looking for it.
---

## Five seconds {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: owning-technology-decisions -->
<!-- short -->

The team sits down for the last time. Juno works. Now they have to decide what it *should* do, and what not. Let’s begin with something smaller.

<!-- figure: 1 -->

### Who was asked?
<!-- figure: 2 -->

### Everybody meant well
<!-- figure: 3 -->

<!-- task: who-is-who -->

<!-- task: name-the-decision -->

## The way back {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: owning-technology-decisions -->
<!-- short -->

### Start small
<!-- figure: 4 -->

<!-- task: before-you-launch -->

### Tell a friend
Behind every “that’s just how it works” there’s somebody who wanted it that way. **What was decided, by whom, and who wasn’t asked?**

Next puzzle: a bank’s score is perfectly correct. And twice as many **good** customers go away with nothing.

## Is technology neutral? {#full-1}
<!-- locator: Full text -->

“A hammer is neutral, it depends on the user.” There’s something to it: you can build a house with it, or break a window.

But a hammer also makes some things easy and others hard. A bench with armrests in the middle is a bench, and nobody can sleep on it. An endless feed is a list, and it has no place to stop. Langdon Winner asked in a famous essay whether things have politics. His answer: some do. They settle in concrete or in code who gets in and who doesn’t.

That doesn’t make them evil. It means that you can talk about them as you do about other decisions: with reasons, and with those affected.

## All four units in one question {#full-2}
<!-- locator: Full text -->

Before you launch something, go through your tools.

1. **What do I know, and what would count against it?** (Unit 1)
2. **Whose gains and losses am I counting? Could it be a rule for all? What would a decent person do?** (Unit 2)
3. **What do I mean when I say that it “understands” or “decides”?** (Unit 3)
4. **Fair by which measure? Who answers for it? Who had no say?** (Unit 4)

Not every button needs all of that. Use the effort where a mistake is large or can’t be undone.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [The Ethics of Artificial Intelligence](https://plato.stanford.edu/entries/ethics-ai/) on the large decisions around AI.
- [Do Artifacts Have Politics?](https://www.amacad.org/publication/daedalus/artifacts-politics) Langdon Winner’s essay from 1980.
