---
slug: justice-and-fairness
title: Justice and fairness
objectives:
- Say which principle a claim about fairness uses
- Choose a rule as if you didn’t know which place will be yours
concepts:
- justice-as-fairness
exercises:
- key: which-principle
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: sort
  groups:
    Equal shares:
    - “A third for everybody”
    Need:
    - “Mo hasn’t eaten all day”
    What they did:
    - “Ada baked it”
    - “Ben didn’t help clean up”
  replies:
  - piece: “Ben didn’t help clean up”
    note: It takes something off for what he didn’t do.
  prompt: One cake, three children. Who’s using which idea of fair?
  reference_answer: All of them say “that’s only fair”, and mean different things.
  difficulty: 2
- key: which-principle-2
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: sort
  groups:
    Equal shares:
    - “The same for everyone, we’re a team”
    Need:
    - “Kim has three kids and high rent”
    What they did:
    - “Lee brought in the large order”
    - “Who stayed longer should get more”
  replies:
  - piece: “Who stayed longer should get more”
    note: Hours count as something they did.
  prompt: A company gives out a bonus. Who’s using which idea of fair?
  reference_answer: The same three ideas, with money in place of cake.
  difficulty: 2
  case_of: which-principle
- key: three-towns
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Largest total: add up. Best for the worst off: look only at the smallest number.'
  - Each principle looks at a different number in the same row.
  - 'Smaller case: 3, 3 or 1, 9. Total: 6 or 10. Worst off: 3 or 1.'
  parts:
  - kind: number
    ask: 'Plan B: how many buckets in all?'
    right: 21
    slips:
    - t: 11
      note: That’s only the largest group.
    - t: 7
      note: That’s the average of the three.
    reply: 1 + 9 + 11.
  - kind: choice
    ask: Which plan is best for the worst off?
    right:
    - Plan C
    wrong:
    - t: Plan A
      note: Equal, and the worst off get 4. In one plan they get more.
    - t: Plan B
      note: There, the worst off get 1.
    reply: The lowest number is 5 there, against 4 and 1.
  - kind: choice
    ask: Somebody prefers A to C. What do they care about?
    right:
    - That nobody has more than others
    wrong:
    - t: That everybody has as much as possible
      note: In C, everyone has more than in A.
    - t: That the total is as large as possible
      note: 'A has the smallest: 12.'
    reply: In C everyone is better off, and not equal. Is equal worth that much? That’s a real question.
  prompt: 'Three groups in a town get water. Plan A: 4, 4, 4 buckets a day. Plan B: 1, 9, 11. Plan C: 5, 6, 7. Nobody
    can live well on less than 3.'
  reference_answer: 'Largest total: B. Best for the worst off: C. Exactly equal: A. The same town, three answers.'
  difficulty: 2
- key: three-towns-2
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  confidence: true
  solved:
  - 'Largest total: add up. Best for the worst off: look only at the smallest number.'
  - Each principle looks at a different number in the same row.
  - 'Smaller case: 3, 3 or 1, 9. Total: 6 or 10. Worst off: 3 or 1.'
  parts:
  - kind: number
    ask: 'Plan C: how many hours in all?'
    right: 24
    slips:
    - t: 8
      note: That’s the average of the three.
    - t: 9
      note: That’s only the largest group.
    reply: 7 + 8 + 9.
  - kind: choice
    ask: Which plan has the largest total?
    right:
    - Plan B
    wrong:
    - t: Plan C
      note: 24. One has more.
    - t: Plan A
      note: 18, the smallest.
    reply: 2 + 10 + 15 = 27.
  - kind: choice
    ask: Someone who doesn’t know which group they’ll be in, and is careful, picks…
    right:
    - Plan C, since even the worst place has 7
    wrong:
    - t: Plan B, since the best place there has 15
      note: And if they end up with 2?
    - t: Plan A, since it’s the easiest to explain
      note: Each place in C is better than each in A.
    reply: That’s how Rawls wants us to look.
  prompt: 'Three groups of patients share the doctors’ time. Plan A: 6, 6, 6 hours. Plan B: 2, 10, 15. Plan C: 7,
    8, 9.'
  reference_answer: What matters isn’t only how much there is, but how it lies.
  difficulty: 2
  case_of: three-towns
- key: behind-the-veil
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  solved:
  - Forget who you are. Which places are there?
  - Could you live with the rule in the worst one?
  - 'Smaller case: one cuts the cake, the other picks first.'
  parts:
  - kind: choice
    ask: Behind the veil of ignorance, what don’t you know?
    right:
    - Whether I’m on the team or at home with a brother
    wrong:
    - t: How many hours there are in an ordinary afternoon
      note: Facts like that you may know.
    - t: Whether sports are good for children
      note: General knowledge is allowed, too.
    reply: You know all the places, just not which is yours.
  - kind: choice
    ask: Which question do you ask then?
    right:
    - “Could I live with this as the one at home?”
    wrong:
    - t: “What do most of the students want?”
      note: That’s a count. The one at home would be outvoted.
    - t: “What did the school do last year and before?”
      note: What was done isn’t yet what’s fair.
    reply: Now the one nobody asked is at the table.
  prompt: 'A school plans its timetable. The head: “Sports in the afternoon, since our teams need the light.” Some
    children look after their little brothers then. Nobody asked them.'
  reference_answer: The veil doesn’t give you a plan. It makes sure that you look at each place.
  difficulty: 2
- key: behind-the-veil-2
  concept: justice-as-fairness
  kind: check
  dimension: application
  format: steps
  solved:
  - Forget who you are. Which places are there?
  - Could you live with the rule in the worst one?
  - 'Smaller case: one cuts the cake, the other picks first.'
  parts:
  - kind: choice
    ask: Behind the veil, which place do you look at first?
    right:
    - The one who’s worst off under the plan
    wrong:
    - t: The one who gains the most from the plan
      note: You’d be glad there anyway.
    - t: The one who drew up the plan
      note: Their place is a good one.
    reply: Would you accept it if you woke up as Mr. Diaz?
  - kind: choice
    ask: Which change would somebody behind the veil probably ask for?
    right:
    - Keep one counter open for those who need it
    wrong:
    - t: Give up on online services altogether for now
      note: Then nearly everyone loses, and Mr. Diaz gains little.
    - t: Explain to Mr. Diaz that he’s in the minority
      note: He knows. He still needs his papers.
    reply: It costs a little and makes the worst place bearable.
  prompt: A town wants all office services to be online only. “Cheaper and faster for nearly everyone.” Mr. Diaz,
    81, has no computer.
  reference_answer: Good for nearly everyone isn’t good enough if you could be the one left over.
  difficulty: 2
  case_of: behind-the-veil
- key: justice-recall-1
  concept: justice-as-fairness
  kind: end_check
  stage: recall
  dimension: application
  format: blanks
  prompt: Rawls’s thought experiment in two sentences.
  reference_answer: He calls it the veil of ignorance.
  difficulty: 1
  text: You choose the rules {{before}} you know which {{place}} will be yours. Then you’ll look hardest at the
    {{worst}} one, since it could be you.
  decoys:
  - prize
  - largest
  - after
- key: justice-recall-2
  concept: justice-as-fairness
  kind: end_check
  stage: recall
  dimension: application
  format: sort
  prompt: Which number does the principle look at? The plan gives 2, 5 and 11.
  reference_answer: The same three numbers, three ways to look.
  difficulty: 2
  groups:
    At the 18:
    - Largest total
    At the 2:
    - Best for the worst off
    At the gap between 2 and 11:
    - Equal shares
- key: justice-recall-3
  concept: justice-as-fairness
  kind: end_check
  stage: recall
  dimension: application
  format: order
  prompt: Use the veil in order.
  reference_answer: If you already know your place, it doesn’t work.
  difficulty: 1
  items:
  - List all the places in the plan
  - Forget which one is yours
  - Look at the worst place
  - Accept the plan, or change it
- key: justice-apply-1
  concept: justice-as-fairness
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A rich man says: “I’d set the taxes so that the hardworking are rewarded.” What would Rawls ask him?'
  reference_answer: The veil takes away the chance to choose for your own good.
  difficulty: 2
  options:
  - text: “And if you didn’t know that you’re rich?”
    correct: true
  - text: “How many hours a day do you work, exactly?”
    note: Then you’d be arguing about what he deserves.
  - text: “How did your parents earn their money?”
    note: Interesting, but it’s about his past, not the rule.
- key: justice-apply-2
  concept: justice-as-fairness
  kind: end_check
  stage: apply
  dimension: application
  format: choice
  prompt: 'A teacher has one free hour. Two students: one is far behind, the other is close to a prize. “The hour
    goes to where it brings the most points.” Which principle is that?'
  reference_answer: Points added up, no matter for whom. You know this from unit 2.
  difficulty: 2
  options:
  - text: The largest total
    correct: true
  - text: Equal shares
    note: Then each would get half an hour.
  - text: The greatest need
    note: Then it’d go to the one who’s far behind.
- key: justice-distinguish-1
  concept: justice-as-fairness
  kind: end_check
  stage: distinguish
  dimension: analysis
  format: sort
  prompt: Is the argument about the rule, or about whether it was kept?
  reference_answer: You can apply an unfair rule fairly, and a fair one unfairly.
  difficulty: 3
  groups:
    About the rule:
    - “Seats should go by need”
    - “Why does the eldest inherit everything?”
    Whether it was kept:
    - “She was first in line, and he got the ticket”
    - “My exam was graded by other standards”
  replies:
  - piece: “Why does the eldest inherit everything?”
    note: Even if it’s followed to the letter.
- key: justice-transfer-1
  concept: justice-as-fairness
  kind: end_check
  stage: transfer
  dimension: application
  format: choice
  prompt: Before a game, you make up the rules for it. When’s the best moment to agree on them, and why?
  reference_answer: Who doesn’t know yet what will help them, chooses for everyone.
  difficulty: 3
  options:
  - text: Before anyone knows their cards
    correct: true
  - text: After the first round, when all know the game
    note: Then those who are ahead like the rules as they are.
  - text: Once somebody has won, to be fair to them
    note: The winner won’t want to change a thing.
- key: justice-connect-1
  concept: justice-as-fairness
  kind: end_check
  stage: connect
  dimension: synthesis
  format: fix
  prompt: Someone defends a plan, but one line is no reason. Fix it.
  reference_answer: Line 3 is the veil. Line 2 has to fit with it.
  difficulty: 3
  lines:
  - The plan pays nurses more
  - It’s fair because I’m a nurse
  - I’d want it in any job
  wrong: 1
  fix: It’s fair because all of us get sick some day
  decoys:
  - It’s fair because nurses said so
  - It’s fair because it’s the plan
  replies:
  - piece: It’s fair because nurses said so
    note: Who says it isn’t a reason.
  - piece: It’s fair because it’s the plan
    note: That’s running in circles.
---

## Which village? {#part-1}
<!-- locator: Idea 1 -->
<!-- concept: justice-as-fairness -->
<!-- short -->

Juno has only 100 free laptop hours to lend each week, and 300 people want them. “Just do it fairly,” says the team. Sure. And what’s *that*?

<!-- figure: 1 -->

### Three villages
<!-- figure: 2 -->

### Twice 21
<!-- figure: 3 -->

<!-- task: which-principle -->

<!-- task: three-towns -->

## Without knowing who you are {#part-2}
<!-- locator: Idea 2 -->
<!-- concept: justice-as-fairness -->
<!-- short -->

### A dispute behind the veil
<!-- figure: 4 -->

<!-- task: behind-the-veil -->

### Tell a friend
“That’s unfair!” Ask: by which idea of fair? And would you still like the rule if you **didn’t know which place is yours**?

Next puzzle: a reminder system treats everybody by the same rule. And still, one group gets hit four times as often **for nothing**.

## Three families of answers {#full-1}
<!-- locator: Full text -->

**It’s about the pattern.** Equal shares, by need, by merit, the largest total, the best for the worst off. They all look at the result and ask whether it has the right shape.

**It’s about the history.** Nozick’s example: everybody starts with the same. Then a million people each gladly pay a quarter to watch a great basketball player. Now he’s rich. Was there a wrong step? If not, he says, the result is fair, and whoever wants to keep a pattern has to keep interfering. Critics answer: no one starts with the same, and not every step was free.

**It’s about the procedure.** Fair is what people would agree to under fair conditions. That’s Rawls. The veil is there to make the conditions fair: nobody can tailor the rule to fit themselves.

## What the veil can do, and what it can’t {#full-2}
<!-- locator: Full text -->

It’s a good tool against one certain mistake: taking your own place for the normal one. Before you launch a form, a timetable or an app, go through the places. With a wheelchair. Without a smartphone. With a name that doesn’t fit into the field.

What it can’t do is replace asking. If you imagine how someone else lives, you can be very wrong. So use the veil to notice *whom* you’ve forgotten. Then go and talk to them.

## Go deeper {#go-deeper}
<!-- locator: Sources -->

- [Original Position](https://plato.stanford.edu/entries/original-position/) on the veil, and on Harsanyi and Nozick.
- [John Rawls](https://plato.stanford.edu/entries/rawls/) on justice as fairness as a whole.
