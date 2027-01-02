---
slug: when-the-three-views-disagree
title: When the three views disagree
objectives:
- Say which view you’re leaning on
- Name the fact that would make you drop it
concepts:
- when-moral-views-disagree
exercises:
- key: which-view-speaks
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: sort
  groups:
    The sum:
    - “He could kill somebody on the way”
    The rule:
    - “If nurses tell, no patient will have a say in who knows”
    Character:
    - “What would a good nurse do for him?”
  replies:
  - piece: “If nurses tell, no patient will have a say in who knows”
    note: It asks what happens to the promise if everyone acts like that, and about the patient’s say.
  prompt: A nurse learns that a patient plans to drive home although he can hardly see. He made her promise to tell
    nobody. Who’s speaking?
  reference_answer: Three honest people, three places to look.
  difficulty: 2
- key: which-view-speaks-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: sort
  groups:
    The sum:
    - “One small lie, and 20 families are all right”
    The rule:
    - “If everybody did it, reviews would be worthless”
    Character:
    - “I don’t want to be someone who fakes”
  replies:
  - piece: “I don’t want to be someone who fakes”
    note: It’s about the person, not about the 20 families.
  prompt: A shop could use a fake review to survive. 20 jobs depend on it. Who’s speaking?
  reference_answer: 'Listen to what they’d look at next: numbers, everybody, or themselves.'
  difficulty: 2
  case_of: which-view-speaks
- key: what-would-make-you-drop-it
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'What did they look at: results, the rule or the person?'
  - Then change exactly that, and see whether the answer turns around.
  - 'Smaller case: “I take the bus since it’s cheaper.” What would change your mind? A higher fare, not a new color.'
  parts:
  - kind: choice
    ask: What is Aya leaning on?
    right:
    - On what could happen
    wrong:
    - t: On the promise
      note: The promise speaks against telling.
    - t: On what kind of friend she is
      note: She doesn’t mention that.
    reply: She weighs the danger.
  - kind: choice
    ask: Which fact would make Aya drop her answer?
    right:
    - The friend is going to a grandmother’s
    wrong:
    - t: The promise was given in writing, with a date
      note: That makes the promise stronger. She isn’t looking at it.
    - t: Other friends know it, too
      note: That doesn’t change the danger.
    reply: No danger, no reason to tell. Now Aya could keep the promise.
  prompt: 'Your friend shows you their plan to run away from home on Friday. You promised to keep quiet. Aya says:
    “I’d tell the parents. Alone on the street, something terrible could happen.”'
  reference_answer: If you know what you lean on, you know which fact could change your mind.
  difficulty: 2
- key: what-would-make-you-drop-it-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'What did they look at: results, the rule or the person?'
  - Then change exactly that, and see whether the answer turns around.
  - 'Smaller case: “I take the bus since it’s cheaper.” What would change your mind? A higher fare, not a new color.'
  parts:
  - kind: choice
    ask: What is Bo leaning on?
    right:
    - On how the child is treated
    wrong:
    - t: On how much money comes in
      note: That speaks for the photo.
    - t: On what the donors will think
      note: He doesn’t mention them.
    reply: Used, and not asked. That’s Kant’s second question.
  - kind: choice
    ask: Which fact would make Bo drop his answer?
    right:
    - The family knows the purpose and agrees
    wrong:
    - t: It brings in three times as much money, not twice
      note: Bo isn’t counting.
    - t: Other charities do it as well
      note: That’s a count of charities.
    reply: Then the child isn’t merely a tool any more.
  prompt: 'A charity could show a photo of a crying child. It would bring in twice as much money. The child wasn’t
    asked. Bo says: “No. You can’t just use a child like that.”'
  reference_answer: More money wouldn’t move Bo. A fair “yes” would.
  difficulty: 2
  case_of: what-would-make-you-drop-it
- key: what-would-make-you-drop-it-3
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'What did they look at: results, the rule or the person?'
  - Then change exactly that, and see whether the answer turns around.
  - 'Smaller case: “I take the bus since it’s cheaper.” What would change your mind? A higher fare, not a new color.'
  parts:
  - kind: choice
    ask: What is Cleo leaning on?
    right:
    - On what a good friend does
    wrong:
    - t: On the rules of the exam
      note: 'They’d say: report it.'
    - t: On how many students are worse off
      note: She doesn’t count them.
    reply: Honest and loyal, both at once.
  - kind: choice
    ask: Which fact would make Cleo change her answer?
    right:
    - She has talked to her five times already
    wrong:
    - t: The exam is worth more points
      note: That changes the stakes. Cleo asks about friendship.
    - t: Somebody else in the room is cheating as well
      note: That one isn’t her friend.
    reply: At some point, talking again is just looking away.
  prompt: 'At the exam, Cleo sees that her best friend is cheating. She says: “I’ll talk to her. Going behind her
    back isn’t what a friend does. Saying nothing isn’t, either.”'
  reference_answer: A good character looks at the whole story, and the story can change.
  difficulty: 2
  case_of: what-would-make-you-drop-it
- key: where-they-part
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  code:
  - fewer thefts         both yes
  - nobody was asked     both yes
  - thefts hurt people   both yes
  - total beats consent  yes / no
  solved:
  - On which point do both agree? Cross it out.
  - The premise that only one of them holds is where they part.
  - 'Smaller case: both want soup. One says “it’s cold out”, the other “it’s warm”. They part on the weather.'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 4
    miss: Both accept the first three. Which line do they answer differently?
    isLog: true
    reply: One says yes, the other no, and the rest follows.
  - kind: choice
    ask: What would be a good next question?
    right:
    - “When may we use people without asking?”
    wrong:
    - t: “How many thefts were there at school last year?”
      note: Both agree that there’d be fewer.
    - t: “Which camera is the cheapest?”
      note: Neither of them cares about the price.
    reply: Now they’re talking about what divides them.
  prompt: Should the city put cameras at the school that recognize faces? Two people argue. Numbered lines show
    what each one thinks.
  reference_answer: They share the facts. They part on whether a good total makes up for not being asked.
  difficulty: 2
- key: where-they-part-2
  concept: when-moral-views-disagree
  kind: check
  dimension: application
  format: steps
  code:
  - dog would die        both yes
  - bruises are light    both yes
  - dog counts fully     yes / no
  - brakes work well     both yes
  solved:
  - On which point do both agree? Cross it out.
  - The premise that only one of them holds is where they part.
  - 'Smaller case: both want soup. One says “it’s cold out”, the other “it’s warm”. They part on the weather.'
  parts:
  - kind: line
    ask: Tap the line where they part.
    right: 3
    miss: The facts are shared. Which line says what counts?
    isLog: true
    reply: For one of them, pain is pain, whoever feels it.
  - kind: choice
    ask: What would be a good next question?
    right:
    - “What makes somebody’s pain count?”
    wrong:
    - t: “How bad are the bruises?”
      note: 'Both agree: light ones.'
    - t: “How old is the dog?”
      note: That doesn’t touch what divides them.
    reply: That’s a question for unit 3.
  prompt: Should the self-driving van brake hard for a dog, if the passengers could get bruises? Two people argue.
  reference_answer: It looks like an argument about braking. It’s one about who counts.
  difficulty: 2
  case_of: where-they-part
- key: views-recall-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Two people judge a case differently. What do you do first?
  reference_answer: If no fact could change it, you’ve reached a basic value.
  difficulty: 1
  text: 'Find the {{premise}} on which they part. Then ask each of them: which {{fact}} would make you {{change
    your mind}}?'
  decoys:
  - winner
  - feeling
  - speak louder
- key: views-recall-2
  concept: when-moral-views-disagree
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which view asks that question?
  reference_answer: Use all of them, like three lamps on one table.
  difficulty: 1
  groups:
    The sum:
    - Who gains, who loses, how much?
    The rule:
    - What if everybody did it?
    - Would they agree if they knew?
    Character:
    - What would an honest and kind person do?
  replies:
  - piece: Would they agree if they knew?
    note: That’s Kant’s second formula.
- key: views-recall-3
  concept: when-moral-views-disagree
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Put your work on a hard case in order.
  reference_answer: The last step keeps you honest.
  difficulty: 1
  items:
  - Get the facts straight
  - Look at it in all three ways
  - Say which one you lean on
  - Name what would make you drop it
- key: views-apply-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: “I’d never report a colleague. Loyalty is everything to me.” Which case puts that to the test?
  reference_answer: Test a principle where it costs something.
  difficulty: 2
  options:
  - text: The colleague is stealing from patients
    correct: true
  - text: The colleague is often ten minutes late
    note: You can stay loyal there without any trouble.
  - text: The colleague reported somebody else
    note: Nobody is hurt by your loyalty here.
- key: views-apply-2
  concept: when-moral-views-disagree
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: All three views agree that the company shouldn’t hide the fault in its brakes. What does that tell you?
  reference_answer: Different ways of looking, one answer. That’s worth more than three times the same way.
  difficulty: 2
  options:
  - text: The answer is on firmer ground
    correct: true
  - text: That all three views are the same
    note: They agree here, each for its own reason.
  - text: That there’s no need to fix the brakes
    note: The opposite.
- key: views-distinguish-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Does this fact change the sum, or the say that people had?
  reference_answer: The first kind moves a utilitarian, the second kind moves Kant.
  difficulty: 3
  groups:
    Changes the sum:
    - Twice as many people will be hurt
    - The pain lasts only a minute
    Changes the say:
    - They were told everything and agreed
    - They signed without being shown page 2
  replies:
  - piece: They signed without being shown page 2
    note: A signature without knowing isn’t a yes.
- key: views-transfer-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Your club argues for an hour about whether to expel someone. Half say “he broke the rule”, half say “it’ll
    destroy him”. What brings it forward?
  reference_answer: Each half looks at something else. Once you know at what, you can look for a way that meets
    both.
  difficulty: 3
  options:
  - text: Ask each half what would change their mind
    correct: true
  - text: Vote now, and then never talk about it again
    note: You’d have a winner, and no idea why.
  - text: Read the rule aloud once more, a bit slower
    note: Nobody doubts that he broke it.
- key: views-connect-1
  concept: when-moral-views-disagree
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Mira explains her choice, but one line doesn’t fit the rest. Fix it.
  reference_answer: Whoever leans on results is moved by other results.
  difficulty: 3
  lines:
  - I lean on what comes of it
  - Telling them will spare them pain
  - I’d change my mind if I had promised
  wrong: 2
  fix: I’d change my mind if it hurt them more
  decoys:
  - I’d change my mind if others disagreed
  - I’d change my mind if it were forbidden
  replies:
  - piece: I’d change my mind if others disagreed
    note: Others disagreeing doesn’t change what comes of it.
  - piece: I’d change my mind if it were forbidden
    note: That’s about a rule.
---

## Friday {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: when-moral-views-disagree -->
<!-- short -->

This time it’s not about Juno. It’s about your friend, a secret, and the three ways of judging that you know by now.

<!-- figure: 1 -->

### How far would you go?
<!-- figure: 2 -->

### The one that didn’t move
<!-- figure: 3 -->

<!-- task: which-view-speaks -->

<!-- task: what-would-make-you-drop-it -->

## Arguing well {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: when-moral-views-disagree -->
<!-- short -->

### Before you act
<!-- figure: 4 -->

<!-- task: where-they-part -->

### Tell a friend
Use all three lamps: the sum, the rule, the character. Then say which one you lean on, and which fact would make you drop it.

Next puzzle: Juno reads a weak essay. The student is so proud of it. What does Juno say, if it wants to be **kind**?

## Three lamps, one table {#full-1}
<!-- locator: Full text -->

You’ve met three ways to judge. Each has a question it’s best at.

- **The sum:** whom does it touch, and how much? It sees people that nobody thought of.
- **The rule:** could everybody do it, and would those affected agree? It sees when somebody is being used, even if all goes well.
- **Character:** what would someone do here who’s honest, kind and brave? It sees the situation as a whole.

They often agree. That makes an answer firmer, because three different looks lead to the same place. When they don’t, it’s rarely because someone is stupid or bad. Mostly they look at different facts, or weigh the same facts differently.

## Is there a right answer, then? {#full-2}
<!-- locator: Full text -->

Philosophers don’t agree on that. Some think that one of the views is right, and the others are rules of thumb. Some, like W. D. Ross, think that there are several basic duties, such as keeping promises, doing no harm and helping, and that you have to weigh them anew in each case. No formula takes that off you.

What you can do is go back and forth. Take a principle, try it on a clear case, and if the result is unbearable, change the principle. Or the other way around: if the principle is well supported, change your view of the case. John Rawls called this **reflective equilibrium**.

So this lesson doesn’t tell you what to do on Friday. It tells you how to know what you’re leaning on.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Consequentialism](https://plato.stanford.edu/entries/consequentialism/) and [Virtue Ethics](https://plato.stanford.edu/entries/ethics-virtue/) both discuss how the views answer each other.
- [Reflective Equilibrium](https://plato.stanford.edu/entries/reflective-equilibrium/) on going back and forth between principles and cases.
