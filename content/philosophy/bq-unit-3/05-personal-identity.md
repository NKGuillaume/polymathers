---
slug: personal-identity
title: Personal identity
objectives:
- Find out what “the same” rests on in a case
- Test the body view and the memory view with a copy
concepts:
- personal-identity
exercises:
- key: same-in-what-way
  concept: personal-identity
  kind: check
  dimension: application
  format: sort
  groups:
    One and the same:
    - You left your bike here last night, and there it is
    - Your grandma in the photo at age six
    Just alike:
    - Your friend’s phone is the same as yours
    - Twins
  replies:
  - piece: Your grandma in the photo at age six
    note: She hardly looks alike. She’s one and the same person.
  prompt: “That’s the same!” One and the same thing, or only alike?
  reference_answer: If I scratch one, is the other scratched? Then it’s one thing.
  difficulty: 2
- key: same-in-what-way-2
  concept: personal-identity
  kind: check
  dimension: application
  format: sort
  groups:
    One and the same:
    - The caterpillar and the butterfly it became
    - The river you swam in as a child
    Just alike:
    - Two copies of a book
    - A new cup in place of the broken one
  replies:
  - piece: The caterpillar and the butterfly it became
    note: Hardly alike, and yet there was one animal all along.
  prompt: 'And here: one and the same, or only alike?'
  reference_answer: One thing can change a lot, and two things can look exactly alike.
  difficulty: 2
  case_of: same-in-what-way
- key: which-view-says-what
  concept: personal-identity
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Body view: follow the living body. Memory view: follow the linked memories.'
  - 'Each view: where does it lead?'
  - 'Smaller case: a cup of water is poured into a bottle. Follow the cup, or the water?'
  parts:
  - kind: choice
    ask: Who’s in the cobbler’s bed, says the memory view?
    right:
    - The prince
    wrong:
    - t: The cobbler
      note: That’s the body view.
    - t: A new person
      note: The memories are old, they’ve only moved.
    reply: He remembers the court, so he’s the prince.
  - kind: choice
    ask: At court, the crown jewels were stolen last year. The prince did it. Whom should they punish, says the
      memory view?
    right:
    - Whoever remembers having done it
    wrong:
    - t: Whoever has the hands that did it
      note: That would follow the body.
    - t: Nobody, since it’s too late
      note: The view doesn’t say anything about time.
    reply: 'That’s what mattered to Locke: who answers for it?'
  prompt: 'A story: the cobbler and the prince wake up, and their memories have traded places. In the cobbler’s
    bed lies somebody who remembers life at court. John Locke thought of something like it in 1694.'
  reference_answer: In everyday life, body and memories go together. The story separates them so that you can see
    what you’re following.
  difficulty: 2
- key: which-view-says-what-2
  concept: personal-identity
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Body view: follow the living body. Memory view: follow the linked memories.'
  - 'Each view: where does it lead?'
  - 'Smaller case: a cup of water is poured into a bottle. Follow the cup, or the water?'
  parts:
  - kind: choice
    ask: Is she still Lena, says the body view?
    right:
    - Yes, it’s the same living body
    wrong:
    - t: No, as the memories are gone
      note: That’s what a strict memory view says.
    - t: Only once the memories come back
      note: The body view doesn’t wait for memories.
    reply: One life, without a break.
  - kind: choice
    ask: What makes this hard for a simple memory view?
    right:
    - We’d still call her Lena and care for her
    wrong:
    - t: She can make new memories again from now on
      note: That’s possible in any view.
    - t: Lena never had any memories
      note: She did, before the accident.
    reply: 'Her mother wouldn’t say: “That’s somebody else.”'
  prompt: After an accident, Lena remembers nothing from before. She has the same body, the same family, the same
    fingerprints.
  reference_answer: Each view has a case that hurts. The story of the prince hurts one, Lena hurts the other.
  difficulty: 2
  case_of: which-view-says-what
- key: the-copy-problem
  concept: personal-identity
  kind: check
  dimension: application
  format: steps
  solved:
  - How many people are there at the end?
  - If A is C and B is C, then A is B. Is that so here?
  - 'Smaller case: two bottles can’t both be “the one bottle I bought”.'
  parts:
  - kind: choice
    ask: 'The memory view says: whoever has your memories is you. What follows?'
    right:
    - Both would be you
    wrong:
    - t: Neither would be you
      note: Both have the memories. So the view says yes twice.
    - t: Only the one on Earth would be you
      note: You need the body for that, not the memories.
    reply: The view can’t tell them apart.
  - kind: choice
    ask: Why can’t that be right?
    right:
    - One has a sore toe, the other doesn’t
    wrong:
    - t: You can’t be on Mars without a space suit
      note: The machine will have thought of that.
    - t: Nobody has ever been on Mars
      note: It’s a thought experiment.
    reply: One person can’t have a sore toe and not have it at once. So they’re two.
  - kind: choice
    ask: How can the memory view be saved?
    right:
    - “…as long as there’s only one of them”
    wrong:
    - t: “…as long as it happens on Earth”
      note: Then why does the place matter?
    - t: “…as long as nobody notices it”
      note: Then you’d turn into someone else by being noticed.
    reply: That works. But then it depends on *another* room whether you survive. Odd.
  prompt: 'The transporter has a fault: it builds you on Mars, and doesn’t take you apart on Earth. Both remember
    your whole childhood. The one on Mars stubs a toe, the one on Earth doesn’t.'
  reference_answer: A copy turns “who am I?” from a riddle into an argument you can check.
  difficulty: 2
- key: the-copy-problem-2
  concept: personal-identity
  kind: check
  dimension: application
  format: steps
  solved:
  - How many people are there at the end?
  - If A is C and B is C, then A is B. Is that so here?
  - 'Smaller case: two bottles can’t both be “the one bottle I bought”.'
  parts:
  - kind: choice
    ask: 'The copy wakes up and says: “It worked, I’m here!” What do you notice in your chair?'
    right:
    - Nothing, I’m still sitting here
    wrong:
    - t: I can now see what the copy sees
      note: Nobody wired you two together.
    - t: I’m in the computer now
      note: Then who’s sitting in your chair?
    reply: So there are two.
  - kind: choice
    ask: What did the firm leave out?
    right:
    - That a copy of me isn’t me going on
    wrong:
    - t: That computers use up a lot of power
      note: True, and not the main thing.
    - t: That my memories aren’t worth saving
      note: They may be. For whom, is the question.
    reply: If it starts *after* you die, nothing about the copy changes. Ask whether that makes it you.
  prompt: 'A firm offers: “We copy your mind to a computer. You’ll live forever.” They’d start it while you’re still
    sitting in the chair.'
  reference_answer: 'The order of events may hide the gap: two at once make it visible.'
  difficulty: 2
  case_of: the-copy-problem
- key: identity-recall-1
  concept: personal-identity
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: What could make you the same person as ten years ago?
  reference_answer: Philosophers speak of biological and psychological continuity.
  difficulty: 1
  text: 'The {{body}} view says: one living body, without a break. The {{memory}} view says: linked memories and
    plans. A perfect {{copy}} causes trouble for the second.'
  decoys:
  - name
  - brother
  - money
- key: identity-recall-2
  concept: personal-identity
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Two coins look exactly alike. Which sentences are true of them?
  reference_answer: Alike isn’t one. That’s the whole trick in the copy case.
  difficulty: 1
  groups:
    'True':
    - They’re alike in every way
    - You can spend one and keep the other
    Not true:
    - They’re one and the same coin
  replies:
  - piece: You can spend one and keep the other
    note: 'That’s the test: if something can happen to just one of them, they’re two.'
- key: identity-recall-3
  concept: personal-identity
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: How do you test a view of “the same person”? Put it in order.
  reference_answer: A case where things come apart shows what you’re really following.
  difficulty: 2
  items:
  - Say what it says makes someone the same
  - Think of a case where only that stays
  - Ask whether two could have it at once
  - Keep it, mend it or drop it
- key: identity-apply-1
  concept: personal-identity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: Every plank of a ship is replaced, one a year. Someone collects the old planks and builds a ship from
    them. Which is “the same ship”?
  reference_answer: One history here, the same wood there. Ask who wants to know, and why.
  difficulty: 2
  options:
  - text: It depends on what we need “the same” for
    correct: true
  - text: The new planks, no question about it
    note: The insurance would say so. A museum might not.
  - text: The old planks, no question about it
    note: A museum might say so. Yesterday’s sailors might not.
- key: identity-apply-2
  concept: personal-identity
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A man of 80 is on trial for something he did at 20. He remembers nothing of it and has changed completely.
    What could his lawyer say, on the memory view?
  reference_answer: Whether that should help him is another matter. We may have reasons for following the body in
    court.
  difficulty: 3
  options:
  - text: “Too little links him to the young man”
    correct: true
  - text: “He didn’t do it, somebody else’s hands did”
    note: They were these hands.
  - text: “Nobody can prove how old he really is”
    note: That isn’t in question.
- key: identity-distinguish-1
  concept: personal-identity
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is it about who it *is*, or about what they’re *like*?
  reference_answer: '“A new person” mostly means: changed a lot. It’s still her.'
  difficulty: 3
  groups:
    Who it is:
    - “Is that the man who owes me money?”
    - “Is this the child that was lost?”
    What they’re like:
    - “Since the trip, she’s a new person”
    - “He’s no longer the one I married”
  replies:
  - piece: “He’s no longer the one I married”
    note: Oh yes, he is. That’s why it hurts.
- key: identity-transfer-1
  concept: personal-identity
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your account is copied to a new server, and the old one is deleted. “It’s still my account,” you say.
    Why does that bother nobody, while it does with a person?
  reference_answer: For an account, alike is good enough. For you, it matters whether *you’re* still there.
  difficulty: 3
  options:
  - text: Nobody is sitting inside the account
    correct: true
  - text: Accounts can never be copied exactly
    note: They can, and that’s just why it’s no problem.
  - text: Accounts are worth less than people
    note: Close. But *why* does a copy do for an account?
- key: identity-connect-1
  concept: personal-identity
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: One line doesn’t follow. Fix it.
  reference_answer: Alike, and not one and the same.
  difficulty: 3
  lines:
  - The copy has all my memories
  - So the copy is me
  - I’m still here, and my toe doesn’t hurt
  wrong: 1
  fix: So the copy is exactly like me
  decoys:
  - So the copy is lying
  - So I have no memories
  replies:
  - piece: So the copy is lying
    note: It believes what it says.
  - piece: So I have no memories
    note: You have them, both of you do.
---

## A trip to Mars {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: personal-identity -->
<!-- short -->

Juno gets a new computer. “Is it still Juno?” asks a child. The team laughs, and then nobody knows what to say. Would it be easier if it were *you*?

<!-- figure: 1 -->

### When does the old one go?
<!-- figure: 2 -->

### What you were following
<!-- figure: 3 -->

<!-- task: same-in-what-way -->

<!-- task: which-view-says-what -->

## Two of you {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: personal-identity -->
<!-- short -->

### What hangs on it?
<!-- figure: 4 -->

<!-- task: the-copy-problem -->

### Tell a friend
“Is it still the same?” Ask back: the same in **what** way, and what do you need it **for**?

Next puzzle: a crab, a baby, a chatbot, a forest. Which of them can you **wrong**?

## Two threads through a life {#full-1}
<!-- locator: Full text -->

**Memory.** In 1694, John Locke wrote: a person reaches as far back as their consciousness does. That’s why it makes sense to hold you responsible for what you did yesterday. Thomas Reid replied with an old general: as an officer, he remembered being a boy; as a general, he remembers being an officer, but no longer the boy. So is he the boy, or isn’t he? Today’s versions answer: a *chain* of overlapping memories, plans and traits is enough.

**Body.** Others say: you were once a baby, and you didn’t remember anything. And yet it was *you*. What goes through your whole life is a living body. The sore spot: if your brain were put into another body, hardly anybody would say that you stayed behind with the empty head.

Some think that there’s no further fact beyond these threads. Others say that there has to be one: a soul, for instance.

## Parfit’s way out {#full-2}
<!-- locator: Full text -->

Derek Parfit thought about a case where you divide like an amoeba. Both halves have half your brain and all your memories. You can’t be both of them. Why should you be only one? So strictly speaking, you no longer exist.

But is that as bad as death? Hardly: everything you care about goes on, and twice. Parfit concludes that what we care about isn’t *identity* but that **linked memories, plans and love go on**.

He wrote that this made him less afraid of his own death, and that other people felt closer. You don’t have to go along with that. But try the question: what exactly do you want to go on?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Personal Identity](https://plato.stanford.edu/entries/identity-personal/) on both threads and on dividing.
- [Locke on Personal Identity](https://plato.stanford.edu/entries/locke-personal-identity/) on the prince and the cobbler.
