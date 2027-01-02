---
slug: kant-duties-and-rules
title: 'Kant: duties and rules'
objectives:
- Write down the rule behind an action, and test it on everybody
- Tell using a person from using them merely as a tool
concepts:
- deontology
exercises:
- key: test-the-rule
  concept: deontology
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First write the rule: “When I …, I’ll …”'
  - Then imagine that everybody lives by it. Does your trick still work?
  - 'Smaller case: “I’ll jump every line.” If everybody does, there’s no line to jump.'
  parts:
  - kind: choice
    ask: Which rule is Tom living by?
    right:
    - When it saves me work, I hand in others’ work
    wrong:
    - t: When I’m tired, I go to bed early
      note: That’s not what he did.
    - t: Everybody should write their own essays
      note: That’s the rule he’s breaking.
    reply: Say it as a rule, and you can test it.
  - kind: choice
    ask: Everybody lives by it. What happens?
    right:
    - Handing in an essay no longer shows anything
    wrong:
    - t: Essays get better and better
      note: Copies of copies?
    - t: Nothing, since nobody is hurt
      note: Think of the teacher who gets 30 of them. What does the grade mean now?
    reply: Tom’s trick needs others to be honest.
  - kind: choice
    ask: So what does Kant’s test say?
    right:
    - The rule fails
    wrong:
    - t: The rule passes
      note: It only works as long as others don’t follow it.
    reply: Tom wants a rule for everybody and an exception for himself.
  prompt: Tom copies an essay from the web and hands it in as his own. “It doesn’t hurt anyone,” he says.
  reference_answer: He lives off the honesty of the others.
  difficulty: 2
- key: test-the-rule-2
  concept: deontology
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First write the rule: “When I …, I’ll …”'
  - Then imagine that everybody lives by it. Does your trick still work?
  - 'Smaller case: “I’ll jump every line.” If everybody does, there’s no line to jump.'
  parts:
  - kind: choice
    ask: Which rule is Ina living by?
    right:
    - When someone needs the seat more, I get up
    wrong:
    - t: When I get on a bus, I never sit down
      note: She does sit, until somebody needs the seat.
    - t: When people are watching, I’m polite
      note: Nothing suggests that.
    reply: That’s what she does.
  - kind: choice
    ask: Everybody lives by it. What happens?
    right:
    - It still works
    wrong:
    - t: Nobody could sit any more
      note: 'Somebody sits: whoever needs it most.'
    - t: The buses would be empty
      note: Why should they be?
    reply: The seat goes to whoever needs it most.
  - kind: choice
    ask: So what does Kant’s test say?
    right:
    - The rule passes
    wrong:
    - t: The rule fails
      note: Nothing breaks when everybody does it.
    reply: You can want it for everybody.
  prompt: Ina gives away her seat on the bus to anyone who can hardly stand.
  reference_answer: A rule that needs no exception for yourself.
  difficulty: 2
  case_of: test-the-rule
- key: test-the-rule-3
  concept: deontology
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'First write the rule: “When I …, I’ll …”'
  - Then imagine that everybody lives by it. Does your trick still work?
  - 'Smaller case: “I’ll jump every line.” If everybody does, there’s no line to jump.'
  parts:
  - kind: choice
    ask: Which rule is Kai living by?
    right:
    - When I need money, I promise what I can’t keep
    wrong:
    - t: When I borrow money, I pay it back
      note: That’s what he says, not what he does.
    - t: When a friend is rich, I ask for money
      note: The friend’s money isn’t what matters here.
    reply: Look at what he knows, not at what he says.
  - kind: choice
    ask: Everybody lives by it. What happens?
    right:
    - Nobody believes a promise any more
    wrong:
    - t: Everybody gets all the money they need
      note: From whom? Who’d still lend any?
    - t: People lend more, out of pity
      note: They’d know that it’s never paid back.
    reply: And then Kai’s promise gets him nothing.
  - kind: choice
    ask: So what does Kant’s test say?
    right:
    - The rule fails
    wrong:
    - t: The rule passes
      note: It destroys the very thing it needs.
    reply: The lie lives on the trust it uses up.
  prompt: Kai promises to pay his friend back on Friday. He knows that he can’t.
  reference_answer: This is close to Kant’s own example.
  difficulty: 2
  case_of: test-the-rule
- key: tool-or-partner
  concept: deontology
  kind: check
  dimension: application
  format: sort
  groups:
    Treated as a partner:
    - A driver you pay for the ride
    - A patient who knows the risks and joins a trial
    Merely a tool:
    - A patient who is tested on without being told
    - A friend you only call to get homework
  replies:
  - piece: A driver you pay for the ride
    note: You need the driver, and the driver agrees to it.
  - piece: A friend you only call to get homework
    note: Would the friend agree, if they knew?
  prompt: 'You use other people every day: the baker, the bus driver. Who’s treated **merely** as a tool here?'
  reference_answer: Could the person agree, if they knew what’s going on?
  difficulty: 2
- key: tool-or-partner-2
  concept: deontology
  kind: check
  dimension: application
  format: sort
  groups:
    Treated as a partner:
    - A tester who’s told that the app records clicks
    - An actor who plays a villain on stage
    Merely a tool:
    - A user who’s tricked into clicking “yes”
    - A guest invited only so that others will come
  replies:
  - piece: A user who’s tricked into clicking “yes”
    note: The button hides what it does, because people would say no.
  prompt: 'Again: who’s treated merely as a tool?'
  reference_answer: Hiding the real purpose is a good sign that the other person wouldn’t agree.
  difficulty: 2
  case_of: tool-or-partner
- key: not-about-bad-effects
  concept: deontology
  kind: check
  dimension: application
  format: steps
  code:
  - 1 You will be found out
  - 2 Your friend will be sad
  - 3 It can’t be a rule for all
  - 4 People will trust less
  solved:
  - Kant doesn’t ask how bad it would be. He asks whether the rule can hold for everybody at all.
  - Look for the word that talks about results.
  - 'Smaller case: “Don’t lie, or you’ll get caught” is about getting caught.'
  parts:
  - kind: line
    ask: Tap Kant’s reason.
    right: 3
    miss: Three of them talk about what comes of it. Which one talks about the rule?
    reply: The promise and the rule can’t both stand.
  - kind: choice
    ask: Suppose the lie is never found out, and everybody’s happier. What does Kant say?
    right:
    - It’s still wrong
    wrong:
    - t: Then it’s fine
      note: A utilitarian might say so.
    - t: Then it depends on the sum
      note: Kant doesn’t count happiness here.
    reply: The rule is the same, found out or not.
  prompt: Four people give reasons against a false promise. Only one of them thinks like Kant.
  reference_answer: 'Many people think that Kant warns of a world full of lies. He says more: nobody can even *want*
    this rule for all and still make use of promises.'
  difficulty: 2
- key: not-about-bad-effects-2
  concept: deontology
  kind: check
  dimension: application
  format: steps
  code:
  - 1 The clinic will lose money
  - 2 The patients never agreed
  - 3 Someone could get very ill
  - 4 The papers would write it
  solved:
  - Kant doesn’t ask how bad it would be. He asks whether the rule can hold for everybody at all.
  - Look for the word that talks about results.
  - 'Smaller case: “Don’t lie, or you’ll get caught” is about getting caught.'
  parts:
  - kind: line
    ask: Tap Kant’s reason.
    right: 2
    miss: Which one would hold even if nothing bad came of it?
    reply: They were used, and nobody asked them.
  - kind: choice
    ask: The drug works, and all the patients get well. Does that change Kant’s answer?
    right:
    - No, they still weren’t asked
    wrong:
    - t: Yes, since it turned out well
      note: He doesn’t judge by how it turned out.
    - t: Yes, since they’d say thank you
      note: Maybe. But nobody gave them the choice.
    reply: It’s about how they were treated, not how it ended.
  prompt: Four people say why the clinic mustn’t test a drug in secret. Only one of them thinks like Kant.
  reference_answer: Good luck doesn’t turn a trick into a fair deal.
  difficulty: 2
  case_of: not-about-bad-effects
- key: duty-recall-1
  concept: deontology
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: How do you run Kant’s first test?
  reference_answer: He called it the categorical imperative.
  difficulty: 1
  text: Write down the {{rule}} you’re acting on. Imagine that {{everybody}} lives by it. If it only works as long
    as others {{don’t follow it}}, don’t do it.
  decoys:
  - feeling
  - nobody
  - agree with you
- key: duty-recall-2
  concept: deontology
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put the false promise through the test, in order.
  reference_answer: The rule defeats itself.
  difficulty: 1
  items:
  - “When I need money, I promise what I can’t keep”
  - Now everybody does the same
  - Nobody believes a promise any more
  - So my own promise gets me nothing
- key: duty-recall-3
  concept: deontology
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Is the other person asked, or merely used?
  reference_answer: Hiding the purpose takes the choice away.
  difficulty: 2
  groups:
    Asked:
    - “May I quote you in my talk?”
    - “This survey is paid for by a bank. Still want to join?”
    Merely used:
    - “Just a quick chat!” (it’s a sales call)
    - A hidden camera in the changing room
  replies:
  - piece: “This survey is paid for by a bank. Still want to join?”
    note: The bank gains, and you know it. You can say no.
- key: duty-apply-1
  concept: deontology
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “I don’t vote. One vote doesn’t change anything.” How does Kant’s test go here?
  reference_answer: The excuse relies on others voting.
  difficulty: 2
  options:
  - text: If all did that, there’d be no vote
    correct: true
  - text: One vote really doesn’t change anything
    note: That’s about results. The test asks about everybody.
  - text: It depends on who wins
    note: Results again.
- key: duty-apply-2
  concept: deontology
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: A shop gives honest change only because cheating would cost it customers. What does Kant say about that?
  reference_answer: Kant uses a shopkeeper just like that. Only what you do *because it’s right* has moral worth
    for him.
  difficulty: 3
  options:
  - text: Right action, but not done from duty
    correct: true
  - text: Wrong action, because of the motive
    note: Giving honest change is right, whatever the motive.
  - text: There’s nothing to add, honest is honest
    note: The shop would cheat as soon as it paid off.
- key: duty-distinguish-1
  concept: deontology
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: 'Kant or the utilitarian: who gives that reason?'
  reference_answer: Rule and respect on one side, results on the other.
  difficulty: 3
  groups:
    Kant:
    - “You couldn’t want that as a rule for all”
    - “They didn’t get to choose”
    The utilitarian:
    - “More people will be hurt that way”
    - “In the end, it’s worth it”
  replies:
  - piece: “They didn’t get to choose”
    note: It doesn’t say whether it went badly for them.
- key: duty-transfer-1
  concept: deontology
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: An app makes “delete account” very hard to find. Nobody complains, and most people stay and are happy.
    Which fact matters most to Kant?
  reference_answer: It works only because people don’t see what’s going on.
  difficulty: 3
  options:
  - text: The app hides what people would choose
    correct: true
  - text: Most of the people who stay are happy with it
    note: That matters to the sum.
  - text: Other apps in the store do just the same thing
    note: That’s a count, and no permission.
- key: duty-connect-1
  concept: deontology
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: A student explains Kant, but one line belongs to somebody else. Fix it.
  reference_answer: “She would be sad” counts results. Kant looks at the rule.
  difficulty: 3
  lines:
  - I want to read my sister’s messages
  - 'My rule: I read what others hide from me'
  - That’s wrong, because she would be sad
  - So I don’t do it
  wrong: 2
  fix: I couldn’t want everybody to read my messages
  decoys:
  - That’s wrong, because she would find out
  - That’s fine, because she will never know
  replies:
  - piece: That’s wrong, because she would find out
    note: That’s about results as well.
  - piece: That’s fine, because she will never know
    note: Kant’s test doesn’t ask who notices.
---

## The lie that hurts nobody {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: deontology -->
<!-- short -->

Juno could tell visitors: “Only two seats left!” It isn’t true, but more people would come, and they’d have a good evening. The sum looks fine. One person on the team says no.

<!-- figure: 1 -->

### Turn it up
<!-- figure: 2 -->

### The exception
<!-- figure: 3 -->

<!-- task: test-the-rule -->

## People aren’t tools {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: deontology -->
<!-- short -->

Kant puts it in a second way: never treat a person **merely** as a means. The word “merely” does the work. You may need others, as long as they could agree.

<!-- task: tool-or-partner -->

<!-- task: not-about-bad-effects -->

### The murderer at the door
<!-- figure: 4 -->

### Tell a friend
Write down the rule you’re acting on. If it only works because others don’t do the same, stop. And ask whether the other person would agree if they knew.

Next puzzle: you don’t push anybody into the water. You just watch. Is that **better**?

## Two sides of one idea {#full-1}
<!-- locator: Full text -->

Immanuel Kant taught in Königsberg in the 18th century. He didn’t want to build morality on feelings or on results, because neither is the same for everybody. He looked for something that holds for anyone who can think.

His **first formula**: act only on a rule that you could, at the same time, want to be a law for everyone. “Could want” is meant strictly. With the false promise, you can’t even think it through: if everybody lied like that, there’d be no promises left to lie with.

His **second formula**: treat people, yourself included, never merely as a means, but always also as an end. A person has plans of their own. Whoever deceives or forces somebody uses them for a goal they had no say in.

Kant thought that both say the same thing in different words. Many readers doubt that, but the two often agree.

## What people object to {#full-2}
<!-- locator: Full text -->

- **Too strict.** In a short text from 1797, Kant held that you mustn’t lie even to a murderer. Hardly anybody follows him there.
- **Duties can clash.** You promised to be on time, and on the way somebody needs help. The test doesn’t rank the two for you.
- **Rules can be tailored.** “I lie whenever my name is Tom and it’s Tuesday” works for everybody and is still nonsense. So you have to write down the rule you’re *really* acting on.

What remains is a strong question: am I asking for an exception for myself?

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Kant’s Moral Philosophy](https://plato.stanford.edu/entries/kant-moral/) goes through both formulas and the examples.
